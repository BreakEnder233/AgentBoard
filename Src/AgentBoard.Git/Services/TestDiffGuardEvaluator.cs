using System.Text.RegularExpressions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

public sealed record TestDiffGuardResult(
    bool Passed,
    int AddedTestFiles,
    int AddedTestLines,
    int AddedTestMethods,
    IReadOnlyList<string> Violations,
    IReadOnlyList<string> DisallowedMatches,
    bool WaiverApplied,
    Enum_GuardEnforcementMode EffectiveEnforcementMode = Enum_GuardEnforcementMode.Strict,
    bool ShouldBlock = false);

/// <summary>
/// 交付前测试改动体量与禁用模式护栏：按增量 Diff（或新增文件全文）评估测试扩张是否超出仓库配置或已获豁免阈值。
/// </summary>
public static partial class TestDiffGuardEvaluator
{
    public static Task<TestDiffGuardResult> EvaluateAsync(
        string workingDirectory,
        string? baseRef,
        IReadOnlyDictionary<string, VcsFileEntry> changedFiles,
        VerifyScalePolicyConfig policy,
        TaskScaleWaiver? activeWaiver,
        IProcessRunner processRunner,
        bool supportsGitDiff,
        CancellationToken cancellationToken = default)
        => EvaluateAsync(
            workingDirectory,
            baseRef,
            changedFiles,
            policy,
            activeWaiver,
            processRunner,
            supportsGitDiff,
            vcsProvider: null,
            task: null,
            cancellationToken);

    public static async Task<TestDiffGuardResult> EvaluateAsync(
        string workingDirectory,
        string? baseRef,
        IReadOnlyDictionary<string, VcsFileEntry> changedFiles,
        VerifyScalePolicyConfig policy,
        TaskScaleWaiver? activeWaiver,
        IProcessRunner processRunner,
        bool supportsGitDiff,
        IVcsWorkspaceProvider? vcsProvider,
        TaskItem? task,
        CancellationToken cancellationToken = default)
    {
        ArgumentNullException.ThrowIfNull(policy);
        Enum_GuardEnforcementMode effectiveMode = policy.EffectiveEnforcementMode;
        if (!policy.Enabled || changedFiles.Count == 0)
        {
            return new TestDiffGuardResult(
                Passed: true,
                AddedTestFiles: 0,
                AddedTestLines: 0,
                AddedTestMethods: 0,
                Violations: [],
                DisallowedMatches: [],
                WaiverApplied: activeWaiver is not null,
                EffectiveEnforcementMode: effectiveMode,
                ShouldBlock: false);
        }

        IReadOnlyList<string> patterns = policy.TestPathPatterns is { Count: > 0 }
            ? policy.TestPathPatterns
            : ["Tests/**", "**/*Tests.cs", "**/*Test.cs", "**/*.test.*", "**/*.spec.*"];
        IReadOnlyList<string> disallowedPatterns = policy.DisallowedPatterns ?? [];
        ScopePathMatcher.ScopeRuleSet testRules = ScopePathMatcher.Compile(patterns);

        List<VcsFileEntry> touchedTests = [];
        int addedFilesCount = 0;
        foreach (VcsFileEntry entry in changedFiles.Values)
        {
            if (entry.ChangeKind == VcsFileChangeKind.Deleted)
            {
                continue;
            }

            string norm = ScopePathMatcher.NormalizePath(entry.RelativePath, allowTrailingSlash: false);
            if (!testRules.IsMatch(norm))
            {
                continue;
            }

            touchedTests.Add(entry);
            if (entry.ChangeKind == VcsFileChangeKind.Added)
            {
                addedFilesCount++;
            }
        }

        if (touchedTests.Count == 0)
        {
            return new TestDiffGuardResult(
                Passed: true,
                AddedTestFiles: 0,
                AddedTestLines: 0,
                AddedTestMethods: 0,
                Violations: [],
                DisallowedMatches: [],
                WaiverApplied: activeWaiver is not null,
                EffectiveEnforcementMode: effectiveMode,
                ShouldBlock: false);
        }

        List<string> addedLines = await CollectAddedTestLinesAsync(
            workingDirectory,
            baseRef,
            touchedTests,
            processRunner,
            supportsGitDiff,
            vcsProvider,
            task,
            cancellationToken).ConfigureAwait(false);

        int addedLineCount = addedLines.Count;
        int addedMethodCount = 0;
        List<string> disallowedMatches = [];

        foreach (string line in addedLines)
        {
            if (TestMethodAttributeOrCallRegex().IsMatch(line))
            {
                addedMethodCount++;
            }

            foreach (string pattern in disallowedPatterns)
            {
                if (!string.IsNullOrWhiteSpace(pattern) &&
                    line.Contains(pattern, StringComparison.OrdinalIgnoreCase))
                {
                    string tag = $"{pattern} ({TruncateSample(line)})";
                    if (!disallowedMatches.Contains(tag, StringComparer.OrdinalIgnoreCase))
                    {
                        disallowedMatches.Add(tag);
                    }
                }
            }
        }

        bool waiverUnbounded = activeWaiver is { AllowUnbounded: true };
        int? effectiveMaxMethods = activeWaiver is null
            ? policy.MaxAddedTestMethods
            : (waiverUnbounded ? null : (activeWaiver.MaxAddedTestMethods ?? policy.MaxAddedTestMethods));
        int? effectiveMaxLines = activeWaiver is null
            ? policy.MaxAddedTestLines
            : (waiverUnbounded ? null : (activeWaiver.MaxAddedTestLines ?? policy.MaxAddedTestLines));
        int? effectiveMaxFiles = activeWaiver is null
            ? policy.MaxTotalAddedTestFiles
            : (waiverUnbounded ? null : (activeWaiver.MaxTotalAddedTestFiles ?? policy.MaxTotalAddedTestFiles));

        List<string> violations = [];
        if (effectiveMaxFiles is > 0 && addedFilesCount > effectiveMaxFiles.Value)
        {
            violations.Add($"新增测试文件数 {addedFilesCount} 超过上限 {effectiveMaxFiles.Value}");
        }

        if (effectiveMaxLines is > 0 && addedLineCount > effectiveMaxLines.Value)
        {
            violations.Add($"新增测试代码行数 {addedLineCount} 超过上限 {effectiveMaxLines.Value}");
        }

        if (effectiveMaxMethods is > 0 && addedMethodCount > effectiveMaxMethods.Value)
        {
            violations.Add($"新增测试方法数 {addedMethodCount} 超过上限 {effectiveMaxMethods.Value}");
        }

        if (disallowedMatches.Count > 0)
        {
            violations.Add($"命中禁用测试模式：{string.Join("；", disallowedMatches.Take(5))}");
        }

        bool passed = violations.Count == 0;
        bool shouldBlock = !passed && effectiveMode == Enum_GuardEnforcementMode.Strict;
        return new TestDiffGuardResult(
            Passed: passed,
            AddedTestFiles: addedFilesCount,
            AddedTestLines: addedLineCount,
            AddedTestMethods: addedMethodCount,
            Violations: violations,
            DisallowedMatches: disallowedMatches,
            WaiverApplied: activeWaiver is not null,
            EffectiveEnforcementMode: effectiveMode,
            ShouldBlock: shouldBlock);
    }

    private static async Task<List<string>> CollectAddedTestLinesAsync(
        string workingDirectory,
        string? baseRef,
        List<VcsFileEntry> touchedTests,
        IProcessRunner processRunner,
        bool supportsGitDiff,
        IVcsWorkspaceProvider? vcsProvider,
        TaskItem? task,
        CancellationToken cancellationToken)
    {
        List<string> result = [];
        if (supportsGitDiff &&
            !string.IsNullOrWhiteSpace(workingDirectory) &&
            Directory.Exists(workingDirectory))
        {
            bool gitDiffRan = false;
            string diffCompareRef = "HEAD";
            if (!string.IsNullOrWhiteSpace(baseRef))
            {
                CommandExecutionResult mbRes = await processRunner.RunAsync(
                    "git",
                    ["merge-base", baseRef, "HEAD"],
                    workingDirectory,
                    TimeSpan.FromSeconds(15),
                    cancellationToken).ConfigureAwait(false);
                diffCompareRef = mbRes.Succeeded && !string.IsNullOrWhiteSpace(mbRes.StandardOutput)
                    ? mbRes.StandardOutput.Trim()
                    : baseRef.Trim();
            }

            // 单次从基线合并点对比当前工作区树（git diff <mergeBase> -- <files>），同步覆盖已提交与未提交追踪改动且不重复计数
            List<string> trackedArgs = ["diff", "--unified=0", diffCompareRef, "--"];
            trackedArgs.AddRange(touchedTests.Select(t => t.RelativePath));
            CommandExecutionResult trackedDiff = await processRunner.RunAsync(
                "git",
                trackedArgs,
                workingDirectory,
                TimeSpan.FromSeconds(30),
                cancellationToken).ConfigureAwait(false);
            if (trackedDiff.Succeeded)
            {
                gitDiffRan = true;
                ParseUnifiedDiffAddedLines(trackedDiff.StandardOutput, result);
            }

            List<string> untrackedArgs = ["ls-files", "--others", "--exclude-standard", "--"];
            untrackedArgs.AddRange(touchedTests.Select(t => t.RelativePath));
            CommandExecutionResult untrackedRes = await processRunner.RunAsync(
                "git",
                untrackedArgs,
                workingDirectory,
                TimeSpan.FromSeconds(30),
                cancellationToken).ConfigureAwait(false);
            if (untrackedRes.Succeeded)
            {
                gitDiffRan = true;
                if (!string.IsNullOrWhiteSpace(untrackedRes.StandardOutput))
                {
                    using StringReader ur = new(untrackedRes.StandardOutput);
                    string? rel;
                    while ((rel = ur.ReadLine()) is not null)
                    {
                        if (!string.IsNullOrWhiteSpace(rel))
                        {
                            await AppendSafeWorkspaceFileLinesAsync(workingDirectory, rel.Trim(), result, cancellationToken).ConfigureAwait(false);
                        }
                    }
                }
            }

            if (gitDiffRan)
            {
                return result;
            }
        }

        // 非 Git 工作区或无法使用 git diff 时：优先通过 VCS 中立基线/候选导出做精确增量 Diff，避免修改既有测试数行被全文误计。
        if (vcsProvider is not null && task is not null)
        {
            const int maxFileBytes = 2 * 1024 * 1024;
            foreach (VcsFileEntry entry in touchedTests)
            {
                cancellationToken.ThrowIfCancellationRequested();
                if (string.IsNullOrWhiteSpace(entry.RelativePath) || Path.IsPathRooted(entry.RelativePath))
                {
                    continue;
                }

                byte[]? candidateBytes = await vcsProvider
                    .ExportBytesAsync(task, entry.RelativePath, cancellationToken)
                    .ConfigureAwait(false);
                if (candidateBytes is null || candidateBytes.Length > maxFileBytes)
                {
                    continue;
                }

                if (!VcsTextDiffBuilder.TryDecodeUtf8Text(candidateBytes, out string? candidateText) || candidateText is null)
                {
                    continue;
                }

                string? baselineText = null;
                if (entry.ChangeKind != VcsFileChangeKind.Added)
                {
                    byte[]? baselineBytes;
                    try
                    {
                        baselineBytes = await vcsProvider
                            .ExportBaselineBytesAsync(task, entry.RelativePath, cancellationToken)
                            .ConfigureAwait(false);
                    }
                    catch (InvalidOperationException)
                    {
                        // 截断 InPlaceBackup 等场景下基线不可信，严禁将既有测试文件伪装为全量新增而误触发规模超限。
                        continue;
                    }

                    if (baselineBytes is null || baselineBytes.Length > maxFileBytes)
                    {
                        // 既有修改文件缺少基线或基线超过单文件解码上限时，跳过增量估算，避免将候选全文误计为新增。
                        continue;
                    }

                    if (!VcsTextDiffBuilder.TryDecodeUtf8Text(baselineBytes, out string? decodedBaseline) || decodedBaseline is null)
                    {
                        continue;
                    }

                    baselineText = decodedBaseline;
                }

                IReadOnlyList<string> incrementalAdded = VcsTextDiffBuilder.ComputeAddedLines(baselineText, candidateText);
                for (int i = 0; i < incrementalAdded.Count; i++)
                {
                    result.Add(incrementalAdded[i]);
                }
            }

            return result;
        }

        // 兜底兼容未提供 vcsProvider/task 的旧调用方：严格校验根目录边界与 ReparsePoint 后读取已变更测试文件。
        if (!string.IsNullOrWhiteSpace(workingDirectory) && Directory.Exists(workingDirectory))
        {
            foreach (VcsFileEntry entry in touchedTests)
            {
                await AppendSafeWorkspaceFileLinesAsync(workingDirectory, entry.RelativePath, result, cancellationToken).ConfigureAwait(false);
            }
        }

        return result;
    }

    private static void ParseUnifiedDiffAddedLines(string? diffOutput, List<string> target)
    {
        if (string.IsNullOrWhiteSpace(diffOutput))
        {
            return;
        }

        using StringReader reader = new(diffOutput);
        string? line;
        while ((line = reader.ReadLine()) is not null)
        {
            if (line.StartsWith('+') && !line.StartsWith("+++ ", StringComparison.Ordinal))
            {
                target.Add(line[1..]);
            }
        }
    }

    private static async Task AppendSafeWorkspaceFileLinesAsync(
        string workingDirectory,
        string relativePath,
        List<string> target,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(relativePath) || Path.IsPathRooted(relativePath))
        {
            return;
        }

        string fullRoot = Path.GetFullPath(workingDirectory);
        string rootPrefix = fullRoot.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar)
            + Path.DirectorySeparatorChar;
        string fullPath = Path.GetFullPath(Path.Combine(fullRoot, relativePath.Replace('/', Path.DirectorySeparatorChar)));
        StringComparison pathCmp = OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;
        if (!fullPath.StartsWith(rootPrefix, pathCmp) || !File.Exists(fullPath))
        {
            return;
        }

        if (HasReparsePointInRelativeHierarchy(fullRoot, fullPath))
        {
            return;
        }

        FileInfo info = new(fullPath);
        if (info.Length > 2 * 1024 * 1024)
        {
            return;
        }

        foreach (string line in await File.ReadAllLinesAsync(fullPath, cancellationToken).ConfigureAwait(false))
        {
            target.Add(line);
        }
    }

    private static bool HasReparsePointInRelativeHierarchy(string fullRoot, string fullFile)
    {
        try
        {
            if ((File.GetAttributes(fullFile) & FileAttributes.ReparsePoint) != 0)
            {
                return true;
            }

            DirectoryInfo? dir = Directory.GetParent(fullFile);
            string normalizedRoot = fullRoot.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
            StringComparison cmp = OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;
            while (dir is not null && dir.FullName.Length > normalizedRoot.Length)
            {
                if ((dir.Attributes & FileAttributes.ReparsePoint) != 0)
                {
                    return true;
                }

                if (string.Equals(dir.FullName.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar), normalizedRoot, cmp))
                {
                    break;
                }

                dir = dir.Parent;
            }

            return false;
        }
        catch
        {
            return true;
        }
    }

    private static string TruncateSample(string line)
    {
        string trimmed = line.Trim();
        return trimmed.Length <= 60 ? trimmed : $"{trimmed[..60]}…";
    }

    [GeneratedRegex(@"(^\s*\[(Fact|Theory|Test|TestMethod)\b|^\s*(it|test)\s*\(|^\s*def\s+test_)", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant)]
    private static partial Regex TestMethodAttributeOrCallRegex();
}
