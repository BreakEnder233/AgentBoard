using System.Text;
using System.Text.RegularExpressions;
using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Services;

public sealed record MergeConflictDiagnostic(
    string FilePath,
    string? Reason,
    string? ConflictBlock);

public sealed record TestFailureDiagnostic(
    string TestName,
    string? ErrorSummary,
    string? SourceLocation);

public sealed record MergeFailureDiagnostics(
    Enum_MergeFailureKind FailureKind,
    IReadOnlyList<MergeConflictDiagnostic> Conflicts,
    IReadOnlyList<TestFailureDiagnostic> FailedTests,
    IReadOnlyList<string> BuildErrors,
    string? FullLogFilePath,
    string SummaryMarkdown)
{
    public bool HasStructuredDiagnostics =>
        Conflicts.Count > 0 || FailedTests.Count > 0 || BuildErrors.Count > 0;
}

/// <summary>
/// 合并/验证失败结构化预诊断提取器（全 VCS 中立）：
/// 1) 针对 Git <c>RebaseConflict</c> 与非 Git（SVN/Directory）基线漂移冲突，提取冲突文件清单与有界冲突块（≤3KB）；
/// 2) 针对测试与构建失败，提取失败测试用例名、首个断言/异常摘要、源码/测试文件路径与行号及编译错误摘要；
/// 3) 供 <c>MergeRetryCoordinator</c> 与 <c>TaskPromptBuilder.BuildMergeRetryPrompt</c> 直接内联，避免注入数万字节原始大日志。
/// </summary>
public static partial class MergeFailureDiagnosticsExtractor
{
    public const int DEFAULT_MAX_CONFLICT_BLOCK_BYTES = 3072;
    private const int MAX_FAILED_TESTS = 20;
    private const int MAX_BUILD_ERRORS = 12;
    private const int MAX_CONFLICT_FILES = 20;
    private const int TEST_CONTEXT_SCAN_LINES = 18;

    [GeneratedRegex(@"^\s*(?:Failed|失败)\s+(?<name>[^\s\[\(]+(?:\([^\r\n]*\))?)", RegexOptions.Multiline | RegexOptions.CultureInvariant)]
    private static partial Regex DotnetFailedTestRegex();

    [GeneratedRegex(@"^\s*\[FAIL\]\s+(?<name>[^\r\n]+)$", RegexOptions.Multiline | RegexOptions.CultureInvariant)]
    private static partial Regex XunitConsoleFailRegex();

    [GeneratedRegex(@"^\s*(?:✕|×|FAIL)\s+(?<name>[^\r\n]+)$", RegexOptions.Multiline | RegexOptions.CultureInvariant)]
    private static partial Regex JsFailedTestRegex();

    [GeneratedRegex(@"^\s*FAILED\s+(?<name>[^\s]+::[^\s]+)", RegexOptions.Multiline | RegexOptions.CultureInvariant)]
    private static partial Regex PytestFailedTestRegex();

    [GeneratedRegex(@"CONFLICT\s*\((?<kind>[^)]+)\):\s*(?:Merge conflict in\s+)?(?<path>[^\r\n]+)", RegexOptions.CultureInvariant)]
    private static partial Regex GitConflictLineRegex();

    [GeneratedRegex(@"^\s*\[ConflictFile\]\s*(?<path>[^|\r\n]+?)(?:\s*\|\s*(?<reason>[^\r\n]+))?$", RegexOptions.CultureInvariant)]
    private static partial Regex StructuredConflictFileRegex();

    [GeneratedRegex(@"^(?<path>[^（\(\r\n]+?)\s*（(?<reason>[^）\r\n]+)）\s*$", RegexOptions.CultureInvariant)]
    private static partial Regex NonGitConflictLineRegex();

    [GeneratedRegex(@"(?:in\s+)?(?<file>(?:[A-Za-z]:[\\/]|/)?[^\s:()<>""]+?\.(?:cs|fs|vb|ts|tsx|js|jsx|py|go|rs|java|kt|cpp|c|h|hpp|gd)):line\s+(?<line>\d+)", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant)]
    private static partial Regex DotnetStackLocationRegex();

    [GeneratedRegex(@"(?<file>(?:[A-Za-z]:[\\/]|/)?[^\s:()<>""]+?\.(?:cs|fs|vb|ts|tsx|js|jsx|py|go|rs|java|kt|cpp|c|h|hpp|gd))\((?<line>\d+)(?:,\d+)?\)\s*:\s*error\s+(?<code>[A-Za-z0-9_]+)?\s*:\s*(?<msg>[^\r\n]+)", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant)]
    private static partial Regex CompilerErrorLocationRegex();

    [GeneratedRegex(@"(?<file>(?:[A-Za-z]:[\\/]|/)?[^\s:()<>""]+?\.(?:cs|fs|vb|ts|tsx|js|jsx|py|go|rs|java|kt|cpp|c|h|hpp|gd)):(?<line>\d+)(?::\d+)?", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant)]
    private static partial Regex GenericFileLineRegex();

    public static IReadOnlyList<string> ExtractFailedTestNames(string? outputLog)
    {
        return ExtractTestFailures(outputLog)
            .Select(static t => t.TestName)
            .ToList();
    }

    public static MergeFailureDiagnostics Extract(
        Enum_MergeFailureKind failureKind,
        string? failureReason,
        string? outputLog,
        IReadOnlyList<string>? explicitConflicts = null,
        string? fullLogFilePath = null,
        int maxConflictBlockBytes = DEFAULT_MAX_CONFLICT_BLOCK_BYTES)
    {
        int effectiveConflictBudget = Math.Max(256, maxConflictBlockBytes);
        IReadOnlyList<MergeConflictDiagnostic> conflicts = ExtractConflicts(
            failureKind,
            failureReason,
            outputLog,
            explicitConflicts,
            effectiveConflictBudget);

        IReadOnlyList<TestFailureDiagnostic> failedTests = failureKind is Enum_MergeFailureKind.PushRejected or Enum_MergeFailureKind.TransientNetworkFailed
            ? []
            : ExtractTestFailures(outputLog);

        IReadOnlyList<string> buildErrors = failureKind is Enum_MergeFailureKind.PushRejected or Enum_MergeFailureKind.TransientNetworkFailed
            ? []
            : ExtractBuildErrors(outputLog);

        string summaryMarkdown = RenderSummaryMarkdown(
            conflicts,
            failedTests,
            buildErrors,
            fullLogFilePath,
            effectiveConflictBudget);

        return new MergeFailureDiagnostics(
            failureKind,
            conflicts,
            failedTests,
            buildErrors,
            string.IsNullOrWhiteSpace(fullLogFilePath) ? null : fullLogFilePath.Trim(),
            summaryMarkdown);
    }

    public static IReadOnlyList<TestFailureDiagnostic> ExtractTestFailures(string? outputLog)
    {
        if (string.IsNullOrWhiteSpace(outputLog))
        {
            return [];
        }

        string[] lines = SplitLines(outputLog);
        List<TestFailureDiagnostic> results = [];
        HashSet<string> seen = new(StringComparer.Ordinal);

        for (int i = 0; i < lines.Length && results.Count < MAX_FAILED_TESTS; i++)
        {
            if (!TryMatchFailedTestHeader(lines[i], out string? testName) || string.IsNullOrWhiteSpace(testName))
            {
                continue;
            }

            if (!seen.Add(testName))
            {
                continue;
            }

            (string? errorSummary, string? sourceLocation) = ExtractFailureDetailsAfterHeader(lines, i + 1);
            results.Add(new TestFailureDiagnostic(testName, errorSummary, sourceLocation));
        }

        return results;
    }

    private static IReadOnlyList<MergeConflictDiagnostic> ExtractConflicts(
        Enum_MergeFailureKind failureKind,
        string? failureReason,
        string? outputLog,
        IReadOnlyList<string>? explicitConflicts,
        int maxConflictBlockBytes)
    {
        Dictionary<string, (string? Reason, StringBuilder Block)> byPath = new(StringComparer.OrdinalIgnoreCase);
        List<string> pathOrder = [];

        void AddOrUpdate(string rawPath, string? reason)
        {
            string normalized = NormalizeConflictPath(rawPath);
            if (string.IsNullOrEmpty(normalized))
            {
                return;
            }

            if (!byPath.TryGetValue(normalized, out var existing))
            {
                if (pathOrder.Count >= MAX_CONFLICT_FILES)
                {
                    return;
                }

                byPath[normalized] = (string.IsNullOrWhiteSpace(reason) ? null : reason.Trim(), new StringBuilder());
                pathOrder.Add(normalized);
            }
            else if (string.IsNullOrWhiteSpace(existing.Reason) && !string.IsNullOrWhiteSpace(reason))
            {
                byPath[normalized] = (reason.Trim(), existing.Block);
            }
        }

        if (explicitConflicts is not null)
        {
            foreach (string rawConflict in explicitConflicts)
            {
                ParseNonGitOrRawConflictEntry(rawConflict, AddOrUpdate);
            }
        }

        if (!string.IsNullOrWhiteSpace(outputLog))
        {
            string[] lines = SplitLines(outputLog);
            string? activeFile = null;
            bool insideConflictBlock = false;
            bool insideUnifiedDiffBlock = false;

            for (int i = 0; i < lines.Length; i++)
            {
                string line = lines[i];

                Match structuredFile = StructuredConflictFileRegex().Match(line);
                if (structuredFile.Success)
                {
                    string file = NormalizeConflictPath(structuredFile.Groups["path"].Value);
                    string? reason = structuredFile.Groups["reason"].Success ? structuredFile.Groups["reason"].Value.Trim() : null;
                    AddOrUpdate(file, reason);
                    activeFile = file;
                    insideConflictBlock = false;
                    insideUnifiedDiffBlock = false;
                    continue;
                }

                Match gitConflict = GitConflictLineRegex().Match(line);
                if (gitConflict.Success)
                {
                    string kind = gitConflict.Groups["kind"].Value.Trim();
                    string rawTail = gitConflict.Groups["path"].Value.Trim();
                    string path = ExtractPathFromGitConflictTail(rawTail);
                    AddOrUpdate(path, $"Git {kind}");
                    activeFile = NormalizeConflictPath(path);
                    continue;
                }

                if (line.StartsWith("--- a/", StringComparison.Ordinal) ||
                    line.StartsWith("--- /dev/null", StringComparison.Ordinal))
                {
                    if (i + 1 < lines.Length)
                    {
                        string nextLine = lines[i + 1];
                        string? rawDiffPath = null;
                        if (nextLine.StartsWith("+++ b/", StringComparison.Ordinal))
                        {
                            rawDiffPath = nextLine["+++ b/".Length..];
                        }
                        else if (nextLine.StartsWith("+++ /dev/null", StringComparison.Ordinal) &&
                            line.StartsWith("--- a/", StringComparison.Ordinal))
                        {
                            rawDiffPath = line["--- a/".Length..];
                        }

                        if (!string.IsNullOrWhiteSpace(rawDiffPath))
                        {
                            string diffPath = NormalizeConflictPath(rawDiffPath);
                            if (!string.IsNullOrEmpty(diffPath) &&
                                (byPath.ContainsKey(diffPath) || failureKind is Enum_MergeFailureKind.RebaseConflict or Enum_MergeFailureKind.DeliveryVerificationFailed))
                            {
                                AddOrUpdate(diffPath, reason: null);
                                if (byPath.TryGetValue(diffPath, out var initialDiffEntry))
                                {
                                    activeFile = diffPath;
                                    insideUnifiedDiffBlock = true;
                                    initialDiffEntry.Block.AppendLine(line);
                                }
                                else
                                {
                                    activeFile = null;
                                    insideUnifiedDiffBlock = false;
                                }
                                continue;
                            }
                        }
                    }
                }

                if (insideUnifiedDiffBlock && activeFile is not null && byPath.TryGetValue(activeFile, out var diffEntry))
                {
                    if (line.StartsWith("+++ ", StringComparison.Ordinal) ||
                        line.StartsWith("@@ ", StringComparison.Ordinal) ||
                        line.StartsWith('+') ||
                        line.StartsWith('-') ||
                        line.StartsWith(' '))
                    {
                        diffEntry.Block.AppendLine(line);
                        continue;
                    }

                    insideUnifiedDiffBlock = false;
                }

                if (line.StartsWith("<<<<<<<", StringComparison.Ordinal))
                {
                    string target = activeFile ?? (pathOrder.Count > 0 ? pathOrder[^1] : "(conflict)");
                    AddOrUpdate(target, reason: null);
                    string normalizedTarget = NormalizeConflictPath(target);
                    if (!string.IsNullOrEmpty(normalizedTarget) &&
                        byPath.TryGetValue(normalizedTarget, out var initialConflictEntry))
                    {
                        activeFile = normalizedTarget;
                        insideConflictBlock = true;
                        initialConflictEntry.Block.AppendLine(line);
                    }
                    else
                    {
                        activeFile = null;
                        insideConflictBlock = false;
                    }
                    continue;
                }

                if (insideConflictBlock && activeFile is not null && byPath.TryGetValue(activeFile, out var markerEntry))
                {
                    markerEntry.Block.AppendLine(line);
                    if (line.StartsWith(">>>>>>>", StringComparison.Ordinal))
                    {
                        insideConflictBlock = false;
                    }
                    continue;
                }

                if (failureKind == Enum_MergeFailureKind.DeliveryVerificationFailed ||
                    (!string.IsNullOrWhiteSpace(failureReason) && failureReason.Contains("漂移冲突", StringComparison.Ordinal)))
                {
                    Match nonGit = NonGitConflictLineRegex().Match(line.Trim());
                    if (nonGit.Success)
                    {
                        string candidatePath = nonGit.Groups["path"].Value.Trim();
                        string reason = nonGit.Groups["reason"].Value.Trim();
                        if (reason.Contains("漂移", StringComparison.Ordinal) ||
                            reason.Contains("冲突", StringComparison.Ordinal) ||
                            reason.Contains("目标目录", StringComparison.Ordinal))
                        {
                            AddOrUpdate(candidatePath, reason);
                        }
                    }
                }
            }
        }

        if (pathOrder.Count == 0)
        {
            return [];
        }

        // 将所有冲突块总字节严格控制在 maxConflictBlockBytes（默认 ≤3KB）内
        int remainingBlockBytes = maxConflictBlockBytes;
        List<MergeConflictDiagnostic> results = new(pathOrder.Count);
        foreach (string path in pathOrder)
        {
            (string? reason, StringBuilder blockSb) = byPath[path];
            string rawBlock = blockSb.ToString().TrimEnd('\r', '\n');
            string? boundedBlock = null;
            if (!string.IsNullOrWhiteSpace(rawBlock) && remainingBlockBytes > 64)
            {
                int blockBytes = Encoding.UTF8.GetByteCount(rawBlock);
                if (blockBytes <= remainingBlockBytes)
                {
                    boundedBlock = rawBlock;
                    remainingBlockBytes -= blockBytes;
                }
                else
                {
                    const string clipSuffix = "\n... (conflict block truncated)";
                    int suffixBytes = Encoding.UTF8.GetByteCount(clipSuffix);
                    int allowBytes = Math.Max(32, remainingBlockBytes - suffixBytes);
                    boundedBlock = VcsTextDiffBuilder.TakeUtf8Prefix(rawBlock, allowBytes).TrimEnd('\r', '\n') + clipSuffix;
                    remainingBlockBytes = 0;
                }
            }

            results.Add(new MergeConflictDiagnostic(path, reason, boundedBlock));
        }

        return results;
    }

    private static IReadOnlyList<string> ExtractBuildErrors(string? outputLog)
    {
        if (string.IsNullOrWhiteSpace(outputLog))
        {
            return [];
        }

        List<string> errors = [];
        HashSet<string> seen = new(StringComparer.Ordinal);
        foreach (string rawLine in SplitLines(outputLog))
        {
            if (errors.Count >= MAX_BUILD_ERRORS)
            {
                break;
            }

            string line = rawLine.Trim();
            if (string.IsNullOrEmpty(line))
            {
                continue;
            }

            Match m = CompilerErrorLocationRegex().Match(line);
            if (m.Success)
            {
                string file = m.Groups["file"].Value.Trim();
                string lineNo = m.Groups["line"].Value;
                string code = m.Groups["code"].Success ? m.Groups["code"].Value.Trim() : "ERR";
                string msg = TruncateSingleLine(m.Groups["msg"].Value, 180);
                string formatted = $"{file}:{lineNo} [{code}] {msg}";
                if (seen.Add(formatted))
                {
                    errors.Add(formatted);
                }
            }
        }

        return errors;
    }

    private static string RenderSummaryMarkdown(
        IReadOnlyList<MergeConflictDiagnostic> conflicts,
        IReadOnlyList<TestFailureDiagnostic> failedTests,
        IReadOnlyList<string> buildErrors,
        string? fullLogFilePath,
        int maxConflictBlockBytes)
    {
        StringBuilder sb = new();

        if (conflicts.Count > 0)
        {
            sb.AppendLine("## 冲突文件与冲突块预诊断");
            foreach (MergeConflictDiagnostic conflict in conflicts)
            {
                string reasonSuffix = string.IsNullOrWhiteSpace(conflict.Reason) ? string.Empty : $"（{conflict.Reason}）";
                sb.AppendLine($"- `{conflict.FilePath}`{reasonSuffix}");
            }

            StringBuilder blocksSb = new();
            foreach (MergeConflictDiagnostic conflict in conflicts)
            {
                if (string.IsNullOrWhiteSpace(conflict.ConflictBlock))
                {
                    continue;
                }

                blocksSb.AppendLine($"# {conflict.FilePath}");
                blocksSb.AppendLine(conflict.ConflictBlock);
            }

            string combinedBlocks = blocksSb.ToString().TrimEnd('\r', '\n');
            if (!string.IsNullOrWhiteSpace(combinedBlocks))
            {
                if (Encoding.UTF8.GetByteCount(combinedBlocks) > maxConflictBlockBytes)
                {
                    const string suffix = "\n... (conflict diagnostics truncated)";
                    int budget = Math.Max(64, maxConflictBlockBytes - Encoding.UTF8.GetByteCount(suffix));
                    combinedBlocks = VcsTextDiffBuilder.TakeUtf8Prefix(combinedBlocks, budget).TrimEnd('\r', '\n') + suffix;
                }

                sb.AppendLine("```diff");
                sb.AppendLine(combinedBlocks);
                sb.AppendLine("```");
            }
        }

        if (failedTests.Count > 0)
        {
            if (sb.Length > 0)
            {
                sb.AppendLine();
            }

            sb.AppendLine("## 失败测试用例速览");
            foreach (TestFailureDiagnostic test in failedTests)
            {
                string locPart = string.IsNullOrWhiteSpace(test.SourceLocation) ? string.Empty : $" @ `{test.SourceLocation}`";
                string errPart = string.IsNullOrWhiteSpace(test.ErrorSummary) ? string.Empty : $" — {test.ErrorSummary}";
                sb.AppendLine($"- `{test.TestName}`{locPart}{errPart}");
            }
            sb.AppendLine("- 核对失败用例：旧测试预期过时则同步更新，新代码回归则修生产代码，严禁删测试或放宽断言。");
        }

        if (buildErrors.Count > 0)
        {
            if (sb.Length > 0)
            {
                sb.AppendLine();
            }

            sb.AppendLine("## 构建/编译错误预诊断");
            foreach (string err in buildErrors)
            {
                sb.AppendLine($"- `{err}`");
            }
        }

        if (!string.IsNullOrWhiteSpace(fullLogFilePath))
        {
            if (sb.Length > 0)
            {
                sb.AppendLine();
            }

            sb.AppendLine($"- 完整原始日志：`{fullLogFilePath.Trim()}`（按需分段读取）。");
        }

        return sb.ToString().TrimEnd();
    }

    private static bool TryMatchFailedTestHeader(string line, out string? testName)
    {
        testName = null;
        if (string.IsNullOrWhiteSpace(line))
        {
            return false;
        }

        foreach (Regex regex in new[] { DotnetFailedTestRegex(), XunitConsoleFailRegex(), PytestFailedTestRegex(), JsFailedTestRegex() })
        {
            Match m = regex.Match(line);
            if (!m.Success)
            {
                continue;
            }

            string raw = m.Groups["name"].Value.Trim();
            if (string.IsNullOrWhiteSpace(raw) || raw.EndsWith(':') || int.TryParse(raw, out _))
            {
                continue;
            }

            // 排除测试运行器汇总行
            if (raw.StartsWith("Total", StringComparison.OrdinalIgnoreCase) ||
                raw.StartsWith("Test Run", StringComparison.OrdinalIgnoreCase))
            {
                continue;
            }

            testName = raw;
            return true;
        }

        return false;
    }

    private static (string? ErrorSummary, string? SourceLocation) ExtractFailureDetailsAfterHeader(string[] lines, int startIndex)
    {
        string? errorSummary = null;
        string? sourceLocation = null;
        bool expectingErrorLine = false;

        int end = Math.Min(lines.Length, startIndex + TEST_CONTEXT_SCAN_LINES);
        for (int i = startIndex; i < end; i++)
        {
            string line = lines[i];
            if (TryMatchFailedTestHeader(line, out _))
            {
                break;
            }

            string trimmed = line.Trim();
            if (string.IsNullOrEmpty(trimmed))
            {
                continue;
            }

            if (sourceLocation is null)
            {
                Match dotnetLoc = DotnetStackLocationRegex().Match(trimmed);
                if (dotnetLoc.Success)
                {
                    sourceLocation = $"{dotnetLoc.Groups["file"].Value.Trim()}:{dotnetLoc.Groups["line"].Value}";
                }
                else
                {
                    Match genericLoc = GenericFileLineRegex().Match(trimmed);
                    if (genericLoc.Success)
                    {
                        sourceLocation = $"{genericLoc.Groups["file"].Value.Trim()}:{genericLoc.Groups["line"].Value}";
                    }
                }
            }

            if (errorSummary is null)
            {
                if (trimmed.Equals("Error Message:", StringComparison.OrdinalIgnoreCase) ||
                    trimmed.Equals("错误消息:", StringComparison.OrdinalIgnoreCase) ||
                    trimmed.Equals("错误消息：", StringComparison.OrdinalIgnoreCase))
                {
                    expectingErrorLine = true;
                    continue;
                }

                if (expectingErrorLine)
                {
                    errorSummary = TruncateSingleLine(trimmed, 200);
                    expectingErrorLine = false;
                    continue;
                }

                if (trimmed.StartsWith("Assert.", StringComparison.Ordinal) ||
                    trimmed.StartsWith("Expected:", StringComparison.OrdinalIgnoreCase) ||
                    trimmed.StartsWith("AssertionError", StringComparison.OrdinalIgnoreCase) ||
                    trimmed.Contains("Exception:", StringComparison.Ordinal) ||
                    trimmed.StartsWith("E       ", StringComparison.Ordinal))
                {
                    errorSummary = TruncateSingleLine(trimmed, 200);
                }
            }

            if (errorSummary is not null && sourceLocation is not null)
            {
                break;
            }
        }

        return (errorSummary, sourceLocation);
    }

    private static void ParseNonGitOrRawConflictEntry(string rawConflict, Action<string, string?> addOrUpdate)
    {
        if (string.IsNullOrWhiteSpace(rawConflict))
        {
            return;
        }

        string trimmed = rawConflict.Trim();
        Match nonGit = NonGitConflictLineRegex().Match(trimmed);
        if (nonGit.Success)
        {
            addOrUpdate(nonGit.Groups["path"].Value.Trim(), nonGit.Groups["reason"].Value.Trim());
            return;
        }

        addOrUpdate(trimmed, null);
    }

    private static string ExtractPathFromGitConflictTail(string rawTail)
    {
        string trimmed = rawTail.Trim();
        // 处理如 "Src/Foo.cs deleted in HEAD and modified in ..." 的场景
        int deletedIdx = trimmed.IndexOf(" deleted in ", StringComparison.OrdinalIgnoreCase);
        if (deletedIdx > 0)
        {
            return trimmed[..deletedIdx].Trim();
        }

        int modifiedIdx = trimmed.IndexOf(" modified in ", StringComparison.OrdinalIgnoreCase);
        if (modifiedIdx > 0)
        {
            return trimmed[..modifiedIdx].Trim();
        }

        return trimmed;
    }

    private static string NormalizeConflictPath(string? rawPath)
    {
        if (string.IsNullOrWhiteSpace(rawPath))
        {
            return string.Empty;
        }

        string normalized = ScopePathMatcher.NormalizePath(rawPath, allowTrailingSlash: false);
        return string.IsNullOrEmpty(normalized) ? rawPath.Trim().Replace('\\', '/') : normalized;
    }

    private static string[] SplitLines(string text)
    {
        List<string> lines = [];
        using StringReader reader = new(text);
        string? line;
        while ((line = reader.ReadLine()) is not null)
        {
            lines.Add(line);
        }

        return [.. lines];
    }

    private static string TruncateSingleLine(string text, int maxChars)
    {
        string single = text.Trim().Replace("\r\n", " ").Replace('\n', ' ');
        return single.Length <= maxChars ? single : $"{single[..maxChars]}…";
    }
}
