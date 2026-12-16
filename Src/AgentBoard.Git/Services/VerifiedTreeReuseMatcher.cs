using AgentBoard.Core.Configuration;
using AgentBoard.Core.Models;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

/// <summary>
/// 已验证代码树缓存复用匹配器：支持精确树哈希匹配、本地仅非代码文档差异匹配，
/// 以及变基后纯文档解冲突场景下的净代码集合全等且无上游代码交叉校验。
/// </summary>
public static class VerifiedTreeReuseMatcher
{
    private sealed record NonDocDiffEntry(string Status, string DstBlobHash);

    public static bool IsDocsOnlyPreset(string? verifyPreset)
    {
        return string.Equals(verifyPreset?.Trim(), GitConsts.VERIFY_PRESET_DOCS_ONLY, StringComparison.OrdinalIgnoreCase);
    }

    public static async Task<VerifiedTreeReuseDecision> TryMatchAsync(
        IProcessRunner processRunner,
        string workingDirectory,
        long taskId,
        string? verifyPreset,
        string taskTreeHash,
        string mergedTreeHash,
        string mergedHeadHash,
        string baseHeadHash,
        ITestSlotCoordinator? testSlotCoordinator,
        CancellationToken cancellationToken,
        IReadOnlyList<string>? customNonCodeDocPatterns = null,
        TimeSpan? gitCommandTimeout = null,
        SmartTestConfig? smartTestConfig = null,
        IReadOnlyCollection<string>? knownTestSuites = null,
        TestAffinityConfig? affinityConfig = null,
        BoardProjectConfig? effectiveConfig = null)
    {
        if (testSlotCoordinator is null)
        {
            return new VerifiedTreeReuseDecision(false, false, null);
        }

        string presetKey = verifyPreset ?? string.Empty;
        if (testSlotCoordinator.TryFindReusableVerifiedTree(taskId, presetKey, taskTreeHash, effectiveConfig, out string? directRunId) ||
            testSlotCoordinator.TryFindReusableVerifiedTree(taskId, presetKey, mergedTreeHash, effectiveConfig, out directRunId))
        {
            return new VerifiedTreeReuseDecision(true, false, directRunId);
        }

        if (!testSlotCoordinator.TryGetVerifiedTreeRecord(taskId, verifyPreset, effectiveConfig, out PersistedVerifiedTree? record))
        {
            return new VerifiedTreeReuseDecision(false, false, null);
        }

        if (string.Equals(taskTreeHash, record.TreeHash, StringComparison.OrdinalIgnoreCase) ||
            string.Equals(mergedTreeHash, record.TreeHash, StringComparison.OrdinalIgnoreCase))
        {
            return new VerifiedTreeReuseDecision(true, false, record.RunId);
        }

        if (IsDocsOnlyPreset(verifyPreset))
        {
            return new VerifiedTreeReuseDecision(false, false, null);
        }

        if (await AreDiffTreeChangesOnlyNonCodeDocsAsync(
                processRunner,
                workingDirectory,
                record.TreeHash,
                taskTreeHash,
                cancellationToken,
                customNonCodeDocPatterns,
                gitCommandTimeout).ConfigureAwait(false))
        {
            return new VerifiedTreeReuseDecision(true, true, record.RunId);
        }

        if (await IsRebasedDocConflictOnlyNetCodeMatchAsync(
                processRunner,
                workingDirectory,
                record.CommitHash,
                mergedHeadHash,
                baseHeadHash,
                cancellationToken,
                customNonCodeDocPatterns,
                gitCommandTimeout,
                smartTestConfig,
                knownTestSuites,
                affinityConfig).ConfigureAwait(false))
        {
            return new VerifiedTreeReuseDecision(true, true, record.RunId);
        }

        return new VerifiedTreeReuseDecision(false, false, null);
    }

    public static async Task<bool> AreDiffTreeChangesOnlyNonCodeDocsAsync(
        IProcessRunner processRunner,
        string workingDirectory,
        string oldTreeHash,
        string newTreeHash,
        CancellationToken cancellationToken,
        IReadOnlyList<string>? customNonCodeDocPatterns = null,
        TimeSpan? gitCommandTimeout = null)
    {
        if (string.IsNullOrWhiteSpace(oldTreeHash) ||
            string.IsNullOrWhiteSpace(newTreeHash) ||
            string.Equals(oldTreeHash.Trim(), newTreeHash.Trim(), StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }

        try
        {
            CommandExecutionResult result = await RunGitAsync(
                processRunner,
                ["-c", "core.quotepath=false", "diff-tree", "--no-commit-id", "--name-only", "-r", oldTreeHash.Trim(), newTreeHash.Trim()],
                workingDirectory,
                cancellationToken,
                gitCommandTimeout).ConfigureAwait(false);
            if (!result.Succeeded)
            {
                return false;
            }

            string[] paths = SplitNonEmptyLines(result.StandardOutput);
            return paths.Length > 0 && NonCodePathClassifier.AreAllNonCodeDocPaths(paths, customNonCodeDocPatterns);
        }
        catch
        {
            return false;
        }
    }

    private static async Task<bool> IsRebasedDocConflictOnlyNetCodeMatchAsync(
        IProcessRunner processRunner,
        string workingDirectory,
        string? verifiedCommitHash,
        string mergedHeadHash,
        string baseHeadHash,
        CancellationToken cancellationToken,
        IReadOnlyList<string>? customNonCodeDocPatterns = null,
        TimeSpan? gitCommandTimeout = null,
        SmartTestConfig? smartTestConfig = null,
        IReadOnlyCollection<string>? knownTestSuites = null,
        TestAffinityConfig? affinityConfig = null)
    {
        if (string.IsNullOrWhiteSpace(verifiedCommitHash) ||
            string.IsNullOrWhiteSpace(mergedHeadHash) ||
            string.IsNullOrWhiteSpace(baseHeadHash))
        {
            return false;
        }

        try
        {
            CommandExecutionResult mergeBaseResult = await RunGitAsync(
                processRunner,
                ["merge-base", verifiedCommitHash.Trim(), baseHeadHash.Trim()],
                workingDirectory,
                cancellationToken,
                gitCommandTimeout).ConfigureAwait(false);
            if (!mergeBaseResult.Succeeded)
            {
                return false;
            }

            string[] baseLines = SplitNonEmptyLines(mergeBaseResult.StandardOutput);
            if (baseLines.Length != 1)
            {
                return false;
            }

            string baseOfVerified = baseLines[0];
            Dictionary<string, NonDocDiffEntry>? verifiedNonDocEntries = await TryCollectNonDocDiffEntriesAsync(
                processRunner,
                workingDirectory,
                baseOfVerified,
                verifiedCommitHash.Trim(),
                cancellationToken,
                customNonCodeDocPatterns,
                gitCommandTimeout).ConfigureAwait(false);
            if (verifiedNonDocEntries is null)
            {
                return false;
            }

            Dictionary<string, NonDocDiffEntry>? mergedNonDocEntries = await TryCollectNonDocDiffEntriesAsync(
                processRunner,
                workingDirectory,
                baseHeadHash.Trim(),
                mergedHeadHash.Trim(),
                cancellationToken,
                customNonCodeDocPatterns,
                gitCommandTimeout).ConfigureAwait(false);
            if (mergedNonDocEntries is null)
            {
                return false;
            }

            HashSet<string>? upstreamChangedPaths = await TryCollectChangedPathsAsync(
                processRunner,
                workingDirectory,
                baseOfVerified,
                baseHeadHash.Trim(),
                cancellationToken,
                customNonCodeDocPatterns,
                gitCommandTimeout).ConfigureAwait(false);
            if (upstreamChangedPaths is null)
            {
                return false;
            }

            if (!AreSameNonDocEntries(verifiedNonDocEntries, mergedNonDocEntries))
            {
                return false;
            }

            if (mergedNonDocEntries.Keys.Any(upstreamChangedPaths.Contains))
            {
                return false;
            }

            if (smartTestConfig is not null && upstreamChangedPaths.Count > 0)
            {
                return AreRebasedSmartTestSuitesDisjoint(
                    upstreamChangedPaths,
                    mergedNonDocEntries.Keys,
                    smartTestConfig,
                    knownTestSuites,
                    affinityConfig,
                    customNonCodeDocPatterns);
            }

            return true;
        }
        catch
        {
            return false;
        }
    }

    internal static bool AreRebasedSmartTestSuitesDisjoint(
        IReadOnlyCollection<string> upstreamChangedPaths,
        IReadOnlyCollection<string> taskCodePaths,
        SmartTestConfig smartTestConfig,
        IReadOnlyCollection<string>? knownTestSuites,
        TestAffinityConfig? affinityConfig,
        IReadOnlyList<string>? customNonCodeDocPatterns)
    {
        if (upstreamChangedPaths.Count == 0 || taskCodePaths.Count == 0)
        {
            return true;
        }

        foreach (string p in upstreamChangedPaths)
        {
            string norm = NonCodePathClassifier.NormalizePath(p);
            if (norm.Equals(".agentboard.json", StringComparison.OrdinalIgnoreCase) ||
                norm.Equals("agentboard.config.json", StringComparison.OrdinalIgnoreCase) ||
                norm.EndsWith("/SmartTest.json", StringComparison.OrdinalIgnoreCase) ||
                norm.Equals("SmartTest.json", StringComparison.OrdinalIgnoreCase))
            {
                return false;
            }
        }

        HashSet<string> knownSet = knownTestSuites is not null
            ? new HashSet<string>(knownTestSuites, StringComparer.OrdinalIgnoreCase)
            : new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        TestAffinityConfig affinity = affinityConfig ?? TestAffinityConfig.Empty;

        ChangedScopeClassification upstreamScope = SmartTestScopeClassifier.ClassifyChangedPaths(
            upstreamChangedPaths.ToList(),
            knownSet,
            affinity,
            smartTestConfig,
            customNonCodeDocPatterns);
        if (upstreamScope.IsPureDocsOnly)
        {
            return true;
        }

        if (upstreamScope.FallbackToFull || upstreamScope.HasBroadTestSupportChange)
        {
            return false;
        }

        ChangedScopeClassification taskScope = SmartTestScopeClassifier.ClassifyChangedPaths(
            taskCodePaths.ToList(),
            knownSet,
            affinity,
            smartTestConfig,
            customNonCodeDocPatterns);
        if (taskScope.FallbackToFull || taskScope.HasBroadTestSupportChange)
        {
            return false;
        }

        if (upstreamScope.SelectedSuites.Overlaps(taskScope.SelectedSuites))
        {
            return false;
        }

        if (upstreamScope.MatchedExtraSteps.Count > 0 && taskScope.MatchedExtraSteps.Count > 0)
        {
            HashSet<string> upstreamExtras = upstreamScope.MatchedExtraSteps
                .Select(s => s.Label)
                .ToHashSet(StringComparer.OrdinalIgnoreCase);
            if (taskScope.MatchedExtraSteps.Any(s => upstreamExtras.Contains(s.Label)))
            {
                return false;
            }
        }

        if (knownSet.Count == 0 &&
            smartTestConfig.SuiteSharding?.PathRules.Any(r => r.MatchKnownTestDir) == true)
        {
            return false;
        }

        if (upstreamScope.MatchedDeclarativeShards.Any(s => taskScope.MatchedDeclarativeShards.Contains(s)))
        {
            return false;
        }

        return true;
    }

    private static async Task<Dictionary<string, NonDocDiffEntry>?> TryCollectNonDocDiffEntriesAsync(
        IProcessRunner processRunner,
        string workingDirectory,
        string fromCommit,
        string toCommit,
        CancellationToken cancellationToken,
        IReadOnlyList<string>? customNonCodeDocPatterns = null,
        TimeSpan? gitCommandTimeout = null)
    {
        CommandExecutionResult result = await RunGitAsync(
            processRunner,
            ["-c", "core.quotepath=false", "diff", "--raw", "--no-renames", fromCommit, toCommit],
            workingDirectory,
            cancellationToken,
            gitCommandTimeout).ConfigureAwait(false);
        if (!result.Succeeded)
        {
            return null;
        }

        Dictionary<string, NonDocDiffEntry> entries = new(StringComparer.Ordinal);
        foreach (string rawLine in SplitNonEmptyLines(result.StandardOutput))
        {
            int tabIndex = rawLine.IndexOf('\t');
            if (tabIndex <= 0)
            {
                return null;
            }

            string meta = rawLine[..tabIndex];
            string rawPath = rawLine[(tabIndex + 1)..];
            if (!meta.StartsWith(':') || rawPath.Contains('\t') || IsQuotedPath(rawPath))
            {
                return null;
            }

            string[] tokens = meta[1..].Split(' ', StringSplitOptions.RemoveEmptyEntries);
            if (tokens.Length != 5)
            {
                return null;
            }

            string dstBlobHash = tokens[3];
            string status = tokens[4];
            string normalizedPath = NonCodePathClassifier.NormalizePath(rawPath);
            if (string.IsNullOrWhiteSpace(normalizedPath))
            {
                return null;
            }

            if (!NonCodePathClassifier.IsNonCodeDocPath(normalizedPath, customNonCodeDocPatterns))
            {
                entries[normalizedPath] = new NonDocDiffEntry(status, dstBlobHash);
            }
        }

        return entries;
    }

    private static async Task<HashSet<string>?> TryCollectChangedPathsAsync(
        IProcessRunner processRunner,
        string workingDirectory,
        string fromCommit,
        string toCommit,
        CancellationToken cancellationToken,
        IReadOnlyList<string>? customNonCodeDocPatterns = null,
        TimeSpan? gitCommandTimeout = null)
    {
        CommandExecutionResult result = await RunGitAsync(
            processRunner,
            ["-c", "core.quotepath=false", "diff", "--name-only", fromCommit, toCommit],
            workingDirectory,
            cancellationToken,
            gitCommandTimeout).ConfigureAwait(false);
        if (!result.Succeeded)
        {
            return null;
        }

        HashSet<string> paths = new(StringComparer.OrdinalIgnoreCase);
        foreach (string rawLine in SplitNonEmptyLines(result.StandardOutput))
        {
            if (IsQuotedPath(rawLine))
            {
                return null;
            }

            string normalized = NonCodePathClassifier.NormalizePath(rawLine);
            if (!string.IsNullOrWhiteSpace(normalized))
            {
                paths.Add(normalized);
            }
        }

        return paths;
    }

    private static bool AreSameNonDocEntries(
        Dictionary<string, NonDocDiffEntry> first,
        Dictionary<string, NonDocDiffEntry> second)
    {
        if (first.Count != second.Count)
        {
            return false;
        }

        foreach ((string path, NonDocDiffEntry entryA) in first)
        {
            if (!second.TryGetValue(path, out NonDocDiffEntry? entryB))
            {
                return false;
            }

            if (!string.Equals(entryA.Status, entryB.Status, StringComparison.OrdinalIgnoreCase) ||
                !string.Equals(entryA.DstBlobHash, entryB.DstBlobHash, StringComparison.OrdinalIgnoreCase))
            {
                return false;
            }
        }

        return true;
    }

    private static bool IsQuotedPath(string rawPath)
    {
        string trimmed = rawPath.Trim();
        return trimmed.Length >= 2 && trimmed.StartsWith('"') && trimmed.EndsWith('"');
    }

    private static string[] SplitNonEmptyLines(string output)
    {
        if (string.IsNullOrWhiteSpace(output))
        {
            return [];
        }

        return output
            .Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries)
            .Select(line => line.Trim())
            .Where(line => !string.IsNullOrWhiteSpace(line))
            .ToArray();
    }

    private static Task<CommandExecutionResult> RunGitAsync(
        IProcessRunner processRunner,
        IReadOnlyList<string> arguments,
        string workingDirectory,
        CancellationToken cancellationToken,
        TimeSpan? gitCommandTimeout = null)
    {
        return processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            arguments,
            workingDirectory,
            gitCommandTimeout ?? Timeout.InfiniteTimeSpan,
            cancellationToken);
    }
}
