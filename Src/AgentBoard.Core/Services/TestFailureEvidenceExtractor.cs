using System.Text.RegularExpressions;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Services;

/// <summary>
/// 托管测试失败因果证据提取器：
/// - Tier 1：从测试报告（TRX/JUnit/go-json）与步骤日志中提取堆栈或编译报错直接命中的文件；
/// - Tier 2：在同测试项目根内检查 Tier 1 失败测试文件正文是否按词边界直接引用候选文件主类型/词干标识符（如 TestContentIds）。
/// </summary>
public static partial class TestFailureEvidenceExtractor
{
    private const int MAX_LOG_CHARS_TO_SCAN = 256 * 1024;
    private const int MIN_IDENTIFIER_LENGTH = 4;

    public static TestFailureEvidence Extract(
        string runId,
        long taskId,
        string? treeHash,
        string? workingDirectory,
        string? repoRoot,
        IReadOnlyList<TestRunStepResult>? stepResults,
        string? fullLogText,
        IReadOnlyList<string>? testProjectRoots = null)
    {
        HashSet<string> directFiles = new(StringComparer.OrdinalIgnoreCase);
        HashSet<string> failedSuites = new(StringComparer.OrdinalIgnoreCase);

        if (stepResults is not null)
        {
            foreach (TestRunStepResult step in stepResults)
            {
                if (step.CollectedReport is not null)
                {
                    foreach (ParsedTestCaseResult tc in step.CollectedReport.Cases)
                    {
                        if (!string.Equals(tc.Outcome, "Failed", StringComparison.OrdinalIgnoreCase))
                        {
                            continue;
                        }

                        if (!string.IsNullOrWhiteSpace(tc.SuiteKey) &&
                            !string.Equals(tc.SuiteKey, "default", StringComparison.OrdinalIgnoreCase))
                        {
                            failedSuites.Add(tc.SuiteKey.Trim());
                        }

                        ScanTextForFilePaths(tc.StackTrace, workingDirectory, repoRoot, testProjectRoots, directFiles);
                        ScanTextForFilePaths(tc.ErrorSummary, workingDirectory, repoRoot, testProjectRoots, directFiles);
                    }
                }

                if (!step.Succeeded && !string.IsNullOrWhiteSpace(step.OutputSnippet))
                {
                    ScanTextForFilePaths(step.OutputSnippet, workingDirectory, repoRoot, testProjectRoots, directFiles);
                }
            }
        }

        if (!string.IsNullOrWhiteSpace(fullLogText))
        {
            string logSlice = fullLogText.Length <= MAX_LOG_CHARS_TO_SCAN
                ? fullLogText
                : fullLogText[^MAX_LOG_CHARS_TO_SCAN..];
            ScanTextForFilePaths(logSlice, workingDirectory, repoRoot, testProjectRoots, directFiles);
        }

        HashSet<string> failedRoots = new(StringComparer.OrdinalIgnoreCase);
        if (testProjectRoots is { Count: > 0 })
        {
            foreach (string file in directFiles)
            {
                string? root = TestAssetClassifier.FindOwningTestProjectRoot(file, testProjectRoots);
                if (!string.IsNullOrWhiteSpace(root))
                {
                    failedRoots.Add(root);
                }
            }
        }

        return new TestFailureEvidence
        {
            RunId = runId,
            TaskId = taskId,
            TreeHash = treeHash,
            WorkingDirectory = workingDirectory,
            DirectFailedFiles = directFiles,
            FailedTestRoots = failedRoots,
            FailedSuites = failedSuites,
            CapturedAtUtc = DateTimeOffset.UtcNow
        };
    }

    public static TestFailureEvidenceMatch EvaluateCandidateEvidence(
        TestFailureEvidence? evidence,
        string candidateRelativePath,
        IReadOnlyList<string> testProjectRoots,
        string? workingDirectory,
        string? repoRoot = null,
        int maxTier1FilesToInspect = 20,
        int maxFileBytesToRead = 256 * 1024)
    {
        if (evidence is null)
        {
            return new TestFailureEvidenceMatch(false, 0, null, "该工单尚无最近失败的托管测试证据。");
        }

        string candidatePath = ScopePathMatcher.NormalizePath(candidateRelativePath);
        if (string.IsNullOrEmpty(candidatePath))
        {
            return new TestFailureEvidenceMatch(false, 0, null, "候选文件路径无效。");
        }

        // Tier 1：失败堆栈或编译报错直接命中候选文件
        if (evidence.DirectFailedFiles.Contains(candidatePath))
        {
            return new TestFailureEvidenceMatch(
                true,
                1,
                candidatePath,
                $"Tier 1：失败测试堆栈或编译报错直接命中 {candidatePath}（RunId={evidence.RunId}）。");
        }

        // Tier 2：同测试项目根内 Tier 1 失败测试文件正文按词边界直接引用候选文件主类型/词干
        string? candidateRoot = TestAssetClassifier.FindOwningTestProjectRoot(candidatePath, testProjectRoots);
        if (string.IsNullOrWhiteSpace(candidateRoot))
        {
            return new TestFailureEvidenceMatch(
                false,
                0,
                null,
                $"候选文件 {candidatePath} 不属于任何已识别的测试项目根，无法建立 Tier 2 因果证据。");
        }

        List<string> identifiers = ExtractCandidateIdentifiers(candidatePath, workingDirectory, repoRoot, maxFileBytesToRead);
        if (identifiers.Count == 0)
        {
            return new TestFailureEvidenceMatch(
                false,
                0,
                null,
                $"候选文件 {candidatePath} 缺少长度 ≥ {MIN_IDENTIFIER_LENGTH} 的有效主类型/文件名标识符，无法进行 Tier 2 引用校验。");
        }

        int inspected = 0;
        int inspectCap = Math.Max(1, maxTier1FilesToInspect);
        foreach (string directFile in evidence.DirectFailedFiles)
        {
            if (inspected >= inspectCap)
            {
                break;
            }

            if (!directFile.StartsWith(candidateRoot, StringComparison.OrdinalIgnoreCase))
            {
                continue;
            }

            string? fullPath = ResolveExistingFile(directFile, workingDirectory, repoRoot);
            if (fullPath is null)
            {
                continue;
            }

            try
            {
                FileInfo fi = new(fullPath);
                if (fi.Length > maxFileBytesToRead)
                {
                    continue;
                }

                inspected++;
                string text = File.ReadAllText(fullPath);
                foreach (string ident in identifiers)
                {
                    if (ContainsIdentifierWord(text, ident))
                    {
                        return new TestFailureEvidenceMatch(
                            true,
                            2,
                            directFile,
                            $"Tier 2：同测试项目根（{candidateRoot}）内失败测试文件 {directFile} 直接引用了标识符 `{ident}`（{candidatePath}，RunId={evidence.RunId}）。");
                    }
                }
            }
            catch
            {
                // 忽略不可读文件，继续检查下一个 Tier 1 证据文件。
            }
        }

        return new TestFailureEvidenceMatch(
            false,
            0,
            null,
            $"最近失败测试（RunId={evidence.RunId}）未直接命中 {candidatePath}，且同测试项目根内失败测试文件未引用其标识符。");
    }

    private static void ScanTextForFilePaths(
        string? text,
        string? workingDirectory,
        string? repoRoot,
        IReadOnlyList<string>? testProjectRoots,
        HashSet<string> sink)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            return;
        }

        foreach (Match m in DotnetStackTracePathRegex().Matches(text))
        {
            TryAddNormalized(m.Groups["path"].Value, projectHintPath: null, workingDirectory, repoRoot, testProjectRoots, sink);
        }

        foreach (Match m in MsBuildErrorPathRegex().Matches(text))
        {
            string? projHint = m.Groups["proj"].Success ? m.Groups["proj"].Value : null;
            TryAddNormalized(m.Groups["path"].Value, projHint, workingDirectory, repoRoot, testProjectRoots, sink);
        }

        foreach (Match m in JsTsTestPathRegex().Matches(text))
        {
            TryAddNormalized(m.Groups["path"].Value, projectHintPath: null, workingDirectory, repoRoot, testProjectRoots, sink);
        }

        foreach (Match m in TscErrorPathRegex().Matches(text))
        {
            TryAddNormalized(m.Groups["path"].Value, projectHintPath: null, workingDirectory, repoRoot, testProjectRoots, sink);
        }

        foreach (Match m in PythonTracebackPathRegex().Matches(text))
        {
            TryAddNormalized(m.Groups["path"].Value, projectHintPath: null, workingDirectory, repoRoot, testProjectRoots, sink);
        }

        foreach (Match m in PytestLinePathRegex().Matches(text))
        {
            TryAddNormalized(m.Groups["path"].Value, projectHintPath: null, workingDirectory, repoRoot, testProjectRoots, sink);
        }

        foreach (Match m in PytestFailedNodePathRegex().Matches(text))
        {
            TryAddNormalized(m.Groups["path"].Value, projectHintPath: null, workingDirectory, repoRoot, testProjectRoots, sink);
        }

        foreach (Match m in GoTestPathRegex().Matches(text))
        {
            TryAddNormalized(m.Groups["path"].Value, projectHintPath: null, workingDirectory, repoRoot, testProjectRoots, sink);
        }

        foreach (Match m in RustPathRegex().Matches(text))
        {
            TryAddNormalized(m.Groups["path"].Value, projectHintPath: null, workingDirectory, repoRoot, testProjectRoots, sink);
        }

        foreach (Match m in GenericCodePathRegex().Matches(text))
        {
            TryAddNormalized(m.Groups["path"].Value, projectHintPath: null, workingDirectory, repoRoot, testProjectRoots, sink);
        }
    }

    private static void TryAddNormalized(
        string rawPath,
        string? projectHintPath,
        string? workingDirectory,
        string? repoRoot,
        IReadOnlyList<string>? testProjectRoots,
        HashSet<string> sink)
    {
        string? normalized = TryNormalizeExtractedPath(rawPath, projectHintPath, workingDirectory, repoRoot, testProjectRoots);
        if (!string.IsNullOrEmpty(normalized))
        {
            sink.Add(normalized);
        }
    }

    internal static string? TryNormalizeExtractedPath(
        string? rawPath,
        string? projectHintPath,
        string? workingDirectory,
        string? repoRoot,
        IReadOnlyList<string>? testProjectRoots)
    {
        if (string.IsNullOrWhiteSpace(rawPath))
        {
            return null;
        }

        string cleaned = rawPath.Trim().Trim('"', '\'', '(', ')', '[', ']', ',');
        if (cleaned.StartsWith("file:///", StringComparison.OrdinalIgnoreCase))
        {
            cleaned = cleaned[8..];
        }
        else if (cleaned.StartsWith("file://", StringComparison.OrdinalIgnoreCase))
        {
            cleaned = cleaned[7..];
        }

        cleaned = cleaned.Replace('\\', '/');
        if (string.IsNullOrWhiteSpace(cleaned))
        {
            return null;
        }

        bool isAbsolute = cleaned.StartsWith('/') ||
                          (cleaned.Length >= 2 && char.IsAsciiLetter(cleaned[0]) && cleaned[1] == ':');

        if (isAbsolute)
        {
            string? stripped = TryStripRootPrefix(cleaned, workingDirectory)
                ?? TryStripRootPrefix(cleaned, repoRoot);
            if (string.IsNullOrEmpty(stripped))
            {
                return null;
            }

            return IsSafeRelativePath(stripped) ? stripped : null;
        }

        string norm = ScopePathMatcher.NormalizePath(cleaned);
        if (string.IsNullOrEmpty(norm) || !IsSafeRelativePath(norm))
        {
            return null;
        }

        // 若是 MSBuild 相对项目目录的路径（如 `FooTests.cs` + `[D:/repo/Tests/My.Tests/My.Tests.csproj]`），优先按项目目录反推仓根相对路径。
        if (!string.IsNullOrWhiteSpace(projectHintPath))
        {
            string? normProj = TryNormalizeExtractedPath(projectHintPath, null, workingDirectory, repoRoot, null);
            if (!string.IsNullOrEmpty(normProj))
            {
                int lastSlash = normProj.LastIndexOf('/');
                if (lastSlash > 0)
                {
                    string projDir = normProj[..(lastSlash + 1)];
                    string combined = ScopePathMatcher.NormalizePath(projDir + norm);
                    if (IsSafeRelativePath(combined) &&
                        (ResolveExistingFile(combined, workingDirectory, repoRoot) is not null ||
                         ResolveExistingFile(norm, workingDirectory, repoRoot) is null))
                    {
                        return combined;
                    }
                }
            }
        }

        if (ResolveExistingFile(norm, workingDirectory, repoRoot) is not null)
        {
            return norm;
        }

        if (testProjectRoots is { Count: > 0 } && !norm.Contains('/'))
        {
            List<string> matches = [];
            foreach (string rawRoot in testProjectRoots)
            {
                string? rootPrefix = TestAssetClassifier.NormalizeRootPrefix(rawRoot);
                if (rootPrefix is null)
                {
                    continue;
                }

                string candidate = rootPrefix + norm;
                if (ResolveExistingFile(candidate, workingDirectory, repoRoot) is not null)
                {
                    matches.Add(candidate);
                }
            }

            if (matches.Count == 1)
            {
                return matches[0];
            }
        }

        return norm;
    }

    private static string? TryStripRootPrefix(string normalizedAbsPath, string? rootDir)
    {
        if (string.IsNullOrWhiteSpace(rootDir))
        {
            return null;
        }

        string normRoot;
        try
        {
            normRoot = Path.GetFullPath(rootDir).Replace('\\', '/').TrimEnd('/') + "/";
        }
        catch
        {
            normRoot = rootDir.Trim().Replace('\\', '/').TrimEnd('/') + "/";
        }

        if (normalizedAbsPath.StartsWith(normRoot, StringComparison.OrdinalIgnoreCase) &&
            normalizedAbsPath.Length > normRoot.Length)
        {
            return ScopePathMatcher.NormalizePath(normalizedAbsPath[normRoot.Length..]);
        }

        return null;
    }

    private static bool IsSafeRelativePath(string normalizedPath)
    {
        if (string.IsNullOrWhiteSpace(normalizedPath))
        {
            return false;
        }

        foreach (string seg in normalizedPath.Split('/'))
        {
            if (seg is "." or "..")
            {
                return false;
            }
        }

        return true;
    }

    private static List<string> ExtractCandidateIdentifiers(
        string candidateRelativePath,
        string? workingDirectory,
        string? repoRoot,
        int maxFileBytesToRead)
    {
        List<string> result = [];
        HashSet<string> seen = new(StringComparer.Ordinal);

        void TryAdd(string? ident)
        {
            if (string.IsNullOrWhiteSpace(ident))
            {
                return;
            }

            string trimmed = ident.Trim();
            if (trimmed.Length >= MIN_IDENTIFIER_LENGTH &&
                ValidIdentifierRegex().IsMatch(trimmed) &&
                seen.Add(trimmed))
            {
                result.Add(trimmed);
            }
        }

        string stem = Path.GetFileNameWithoutExtension(candidateRelativePath);
        if (stem.EndsWith(".test", StringComparison.OrdinalIgnoreCase))
        {
            stem = stem[..^5];
        }
        else if (stem.EndsWith(".spec", StringComparison.OrdinalIgnoreCase))
        {
            stem = stem[..^5];
        }
        TryAdd(stem);

        string? fullPath = ResolveExistingFile(candidateRelativePath, workingDirectory, repoRoot);
        if (fullPath is not null)
        {
            try
            {
                FileInfo fi = new(fullPath);
                if (fi.Length <= maxFileBytesToRead)
                {
                    string text = File.ReadAllText(fullPath);
                    foreach (Match m in PrimaryTypeDeclarationRegex().Matches(text))
                    {
                        TryAdd(m.Groups["name"].Value);
                        if (result.Count >= 8)
                        {
                            break;
                        }
                    }
                }
            }
            catch
            {
                // 仅保留文件名词干。
            }
        }

        return result;
    }

    private static bool ContainsIdentifierWord(string sourceText, string identifier)
    {
        int startIndex = 0;
        while (startIndex <= sourceText.Length - identifier.Length)
        {
            int idx = sourceText.IndexOf(identifier, startIndex, StringComparison.Ordinal);
            if (idx < 0)
            {
                return false;
            }

            bool leftOk = idx == 0 || !IsIdentifierChar(sourceText[idx - 1]);
            int afterIdx = idx + identifier.Length;
            bool rightOk = afterIdx >= sourceText.Length || !IsIdentifierChar(sourceText[afterIdx]);
            if (leftOk && rightOk)
            {
                return true;
            }

            startIndex = idx + 1;
        }

        return false;
    }

    private static bool IsIdentifierChar(char c) =>
        char.IsAsciiLetterOrDigit(c) || c == '_';

    private static string? ResolveExistingFile(string normalizedRelPath, string? workingDirectory, string? repoRoot)
    {
        string osRel = normalizedRelPath.Replace('/', Path.DirectorySeparatorChar);
        if (!string.IsNullOrWhiteSpace(workingDirectory))
        {
            string candidate = Path.Combine(workingDirectory, osRel);
            if (File.Exists(candidate))
            {
                return candidate;
            }
        }

        if (!string.IsNullOrWhiteSpace(repoRoot))
        {
            string candidate = Path.Combine(repoRoot, osRel);
            if (File.Exists(candidate))
            {
                return candidate;
            }
        }

        return null;
    }

    [GeneratedRegex(@"\bin\s+(?<path>(?:[A-Za-z]:[\\/]|/)?[^\r\n:*?""<>|]+?\.(?:cs|fs|vb)):line\s+\d+", RegexOptions.IgnoreCase)]
    private static partial Regex DotnetStackTracePathRegex();

    [GeneratedRegex(@"(?:^|[\r\n])\s*(?<path>(?:[A-Za-z]:[\\/]|/)?[^\r\n:*?""<>|()]+?\.(?:cs|fs|vb))\(\d+(?:,\d+(?:,\d+,\d+)?)?\)\s*:\s*(?:fatal\s+)?error\b[^\r\n]*?(?:\[(?<proj>[^\r\n\[\]]+\.(?:cs|fs|vb)proj)\])?", RegexOptions.IgnoreCase)]
    private static partial Regex MsBuildErrorPathRegex();

    [GeneratedRegex(@"(?:at\s+[^\r\n(]*\(|at\s+|❯\s+|FAIL\s+)(?<path>(?:file:///)?(?:[A-Za-z]:[\\/]|/)?[^\r\n:*?""<>|()]+?\.(?:ts|tsx|js|jsx|mjs|cjs))(?::\d+(?::\d+)?)?", RegexOptions.IgnoreCase)]
    private static partial Regex JsTsTestPathRegex();

    [GeneratedRegex(@"(?:^|[\r\n])\s*(?<path>(?:[A-Za-z]:[\\/]|/)?[^\r\n:*?""<>|()]+?\.(?:ts|tsx|js|jsx))\(\d+,\d+\)\s*:\s*error\b", RegexOptions.IgnoreCase)]
    private static partial Regex TscErrorPathRegex();

    [GeneratedRegex(@"File\s+""(?<path>[^""\r\n]+\.py)"",\s+line\s+\d+", RegexOptions.IgnoreCase)]
    private static partial Regex PythonTracebackPathRegex();

    [GeneratedRegex(@"(?:^|[\r\n\s])(?<path>(?:[A-Za-z]:[\\/]|/)?[^\s:*?""<>|()]+?\.py):\d+:", RegexOptions.IgnoreCase)]
    private static partial Regex PytestLinePathRegex();

    [GeneratedRegex(@"\bFAILED\s+(?<path>[^\s:*?""<>|]+?\.py)::", RegexOptions.IgnoreCase)]
    private static partial Regex PytestFailedNodePathRegex();

    [GeneratedRegex(@"(?:^|[\r\n\s])(?<path>(?:[A-Za-z]:[\\/]|/)?[^\s:*?""<>|()]+?\.go):\d+:", RegexOptions.IgnoreCase)]
    private static partial Regex GoTestPathRegex();

    [GeneratedRegex(@"(?:-->|at)\s+(?<path>(?:[A-Za-z]:[\\/]|/)?[^\r\n:*?""<>|()]+?\.rs):\d+(?::\d+)?", RegexOptions.IgnoreCase)]
    private static partial Regex RustPathRegex();

    [GeneratedRegex(@"(?:^|[\r\n\s(])(?<path>(?:[A-Za-z]:[\\/]|/)?[^\s:*?""<>|()]+?\.(?:java|kt|kts|cpp|cc|cxx|c|h|hpp))(?::\d+|\(\d+(?:,\d+)?\))", RegexOptions.IgnoreCase)]
    private static partial Regex GenericCodePathRegex();

    [GeneratedRegex(@"^[A-Za-z_][A-Za-z0-9_]*$")]
    private static partial Regex ValidIdentifierRegex();

    [GeneratedRegex(@"\b(?:class|struct|record|interface|enum)\s+(?<name>[A-Za-z_][A-Za-z0-9_]*)\b")]
    private static partial Regex PrimaryTypeDeclarationRegex();
}
