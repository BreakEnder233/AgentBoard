using System.Text;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;

namespace AgentBoard.Server.Services;

/// <summary>
/// 有界 Git Diff 构建结果。
/// </summary>
public sealed record BoundedGitDiffResult(
    string DiffText,
    int TotalBytes,
    bool WasTruncated);

/// <summary>
/// 统一有界 VCS Diff 构建器（供 <see cref="IndependentDiffReviewService"/> 与
/// <see cref="ParentIndependentAuditService"/> 共用）：
/// 1) Git 仓库下统一执行 <c>git diff --no-color</c> 并按 UTF-8 字节预算安全截断；
/// 2) 非 Git（SVN / Directory）仓库下安全导出/读取 UTF-8 文本、推断变更类型并调用
///    <see cref="VcsTextDiffBuilder.BuildBoundedUnifiedDiff"/> 生成有界 Unified Diff。
/// </summary>
public static class BoundedVcsDiffBuilder
{
    public const int DefaultSingleFileMaxBytes = 2 * 1024 * 1024;
    public const long DefaultTotalReadMaxBytes = 32 * 1024 * 1024;
    public const int DefaultMaxFilesToInspect = 200;

    /// <summary>
    /// 按 UTF-8 字节预算截断 Diff 文本并在超限时附带截断提示。
    /// </summary>
    public static string TruncateDiffText(
        string rawDiff,
        int maxBytes,
        out int totalBytes,
        out bool wasTruncated,
        bool appendNotice = true)
    {
        if (string.IsNullOrEmpty(rawDiff))
        {
            totalBytes = 0;
            wasTruncated = false;
            return string.Empty;
        }

        string trimmed = rawDiff.TrimEnd();
        totalBytes = Encoding.UTF8.GetByteCount(trimmed);
        if (maxBytes <= 0 || totalBytes <= maxBytes)
        {
            wasTruncated = false;
            return trimmed;
        }

        wasTruncated = true;
        if (!appendNotice)
        {
            return VcsTextDiffBuilder.TakeUtf8Prefix(trimmed, maxBytes).TrimEnd('\r', '\n');
        }

        string notice = $"\n... (diff truncated from {totalBytes} bytes)";
        int noticeBytes = Encoding.UTF8.GetByteCount(notice);
        if (maxBytes <= noticeBytes)
        {
            return VcsTextDiffBuilder.TakeUtf8Prefix(trimmed, maxBytes).TrimEnd('\r', '\n');
        }

        return VcsTextDiffBuilder.TakeUtf8Prefix(trimmed, maxBytes - noticeBytes).TrimEnd('\r', '\n') + notice;
    }

    /// <summary>
    /// 执行 <c>git diff --no-color</c> 并按 <paramref name="maxBytes"/> 截断。
    /// </summary>
    public static async Task<BoundedGitDiffResult> BuildGitDiffAsync(
        IProcessRunner processRunner,
        string workingDir,
        string diffRange,
        IReadOnlyList<string>? pathFilters,
        TimeSpan timeout,
        int maxBytes,
        bool appendInlineNotice,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(processRunner);

        if (string.IsNullOrWhiteSpace(workingDir) || !Directory.Exists(workingDir) || string.IsNullOrWhiteSpace(diffRange))
        {
            return new BoundedGitDiffResult(string.Empty, 0, false);
        }

        List<string> args = ["-c", "core.quotepath=false", "diff", "--no-color", diffRange];
        if (pathFilters is { Count: > 0 })
        {
            args.Add("--");
            args.AddRange(pathFilters);
        }

        CommandExecutionResult diffRes = await processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            args,
            workingDir,
            timeout,
            cancellationToken).ConfigureAwait(false);

        if (!diffRes.Succeeded || string.IsNullOrWhiteSpace(diffRes.StandardOutput))
        {
            return new BoundedGitDiffResult(string.Empty, 0, false);
        }

        string bounded = TruncateDiffText(
            diffRes.StandardOutput,
            maxBytes,
            out int totalBytes,
            out bool wasTruncated,
            appendInlineNotice);

        return new BoundedGitDiffResult(bounded, totalBytes, wasTruncated);
    }

    /// <summary>
    /// 为单工单候选变更构建包含文件清单与有界 Diff 代码块的 Markdown 摘要（Git 与非 Git 通用）。
    /// </summary>
    public static async Task<string> BuildCandidateDiffSectionAsync(
        IVcsWorkspaceProvider vcsProvider,
        IProcessRunner processRunner,
        BoardProjectConfig config,
        TaskItem task,
        VcsCandidateSnapshot candidate,
        int maxBytes,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(vcsProvider);
        ArgumentNullException.ThrowIfNull(processRunner);
        ArgumentNullException.ThrowIfNull(config);
        ArgumentNullException.ThrowIfNull(task);
        ArgumentNullException.ThrowIfNull(candidate);

        StringBuilder sb = new();
        sb.AppendLine($"改动文件数：{candidate.ChangedPaths.Count}");
        foreach (string p in candidate.ChangedPaths.Take(40))
        {
            sb.AppendLine($"- {p}");
        }

        if (vcsProvider.Capabilities.SupportsLocalCommit &&
            !string.IsNullOrWhiteSpace(task.WorktreePath) &&
            Directory.Exists(task.WorktreePath))
        {
            TimeSpan timeout = ProcessTimeoutHelper.Resolve(config.GitCommandTimeoutSeconds);
            string baseRef = await GitTaskChangedPathsCollector.ResolveLocalBaseRefAsync(
                    processRunner,
                    config,
                    task.BaseBranchOverride,
                    cancellationToken).ConfigureAwait(false)
                ?? task.BaselineCommitHash
                ?? config.BaseBranch;

            BoundedGitDiffResult gitDiff = await BuildGitCandidateDiffAsync(
                vcsProvider,
                processRunner,
                config,
                task,
                candidate,
                baseRef,
                timeout,
                maxBytes,
                cancellationToken).ConfigureAwait(false);

            if (!string.IsNullOrWhiteSpace(gitDiff.DiffText))
            {
                sb.AppendLine();
                sb.AppendLine("```diff");
                sb.AppendLine(gitDiff.DiffText);
                sb.AppendLine("```");
                if (gitDiff.WasTruncated)
                {
                    sb.AppendLine($"> Diff 共 {gitDiff.TotalBytes} 字节，已按 {maxBytes} 字节截断。");
                }
            }
        }
        else if (!vcsProvider.Capabilities.SupportsLocalCommit)
        {
            (string unifiedDiff, List<string> baselineUnavailableFiles) = await BuildNonGitCandidateDiffAsync(
                    vcsProvider,
                    task,
                    candidate,
                    maxBytes,
                    cancellationToken)
                .ConfigureAwait(false);
            if (!string.IsNullOrWhiteSpace(unifiedDiff))
            {
                sb.AppendLine();
                sb.AppendLine("```diff");
                sb.AppendLine(unifiedDiff.TrimEnd());
                sb.AppendLine("```");
            }

            if (baselineUnavailableFiles.Count > 0)
            {
                sb.AppendLine($"> 注意：以下 {baselineUnavailableFiles.Count} 个文件基线缺失/不可信，未生成全量合成新增 Diff：{string.Join(", ", baselineUnavailableFiles.Take(20))}");
            }
        }

        return sb.ToString();
    }

    /// <summary>
    /// 基于候选快照构建非 Git（SVN / Directory）单工单有界 Unified Diff。
    /// </summary>
    public static async Task<(string UnifiedDiff, List<string> BaselineUnavailableFiles)> BuildNonGitCandidateDiffAsync(
        IVcsWorkspaceProvider vcsProvider,
        TaskItem task,
        VcsCandidateSnapshot candidate,
        int maxBytes,
        CancellationToken cancellationToken,
        int maxSingleFileBytes = DefaultSingleFileMaxBytes,
        long maxTotalReadBytes = DefaultTotalReadMaxBytes,
        int maxFilesToInspect = DefaultMaxFilesToInspect)
    {
        ArgumentNullException.ThrowIfNull(vcsProvider);
        ArgumentNullException.ThrowIfNull(task);
        ArgumentNullException.ThrowIfNull(candidate);

        IEnumerable<VcsFileEntry> entries = candidate.Files.Count > 0
            ? candidate.Files.Values.OrderBy(static f => f.RelativePath, StringComparer.OrdinalIgnoreCase)
            : candidate.ChangedPaths
                .OrderBy(static p => p, StringComparer.OrdinalIgnoreCase)
                .Select(static p => new VcsFileEntry
                {
                    RelativePath = p,
                    ChangeKind = VcsFileChangeKind.Modified
                });

        List<(string RelativePath, string? BaselineText, string? CandidateText, VcsFileChangeKind ChangeKind)> diffInputs = [];
        List<string> baselineUnavailableFiles = [];
        long totalReadBytes = 0;
        int inspected = 0;

        foreach (VcsFileEntry entry in entries)
        {
            cancellationToken.ThrowIfCancellationRequested();
            if (string.IsNullOrWhiteSpace(entry.RelativePath))
            {
                continue;
            }

            if (inspected >= maxFilesToInspect || totalReadBytes >= maxTotalReadBytes)
            {
                break;
            }

            inspected++;

            byte[]? baselineBytes = null;
            bool baselineUnavailable = false;
            if (entry.ChangeKind != VcsFileChangeKind.Added)
            {
                try
                {
                    baselineBytes = await vcsProvider
                        .ExportBaselineBytesAsync(task, entry.RelativePath, cancellationToken)
                        .ConfigureAwait(false);
                }
                catch (InvalidOperationException)
                {
                    baselineBytes = null;
                    baselineUnavailable = true;
                    baselineUnavailableFiles.Add(entry.RelativePath);
                }

                if (!baselineUnavailable && baselineBytes is null && candidate.Files.Count > 0)
                {
                    baselineUnavailable = true;
                    baselineUnavailableFiles.Add(entry.RelativePath);
                }
            }

            byte[]? candidateBytes = entry.ChangeKind == VcsFileChangeKind.Deleted
                ? null
                : await vcsProvider.ExportBytesAsync(task, entry.RelativePath, cancellationToken).ConfigureAwait(false);

            if (baselineBytes is not null)
            {
                totalReadBytes += baselineBytes.Length;
                if (baselineBytes.Length > maxSingleFileBytes)
                {
                    continue;
                }
            }

            if (candidateBytes is not null)
            {
                totalReadBytes += candidateBytes.Length;
                if (candidateBytes.Length > maxSingleFileBytes)
                {
                    continue;
                }
            }

            if (!VcsTextDiffBuilder.TryDecodeUtf8Text(baselineBytes, out string? baselineText) ||
                !VcsTextDiffBuilder.TryDecodeUtf8Text(candidateBytes, out string? candidateText))
            {
                continue;
            }

            VcsFileChangeKind effectiveKind = ResolveEffectiveChangeKind(
                entry.ChangeKind,
                inferFromNullBaseline: candidate.Files.Count == 0 && !baselineUnavailable,
                baselineText,
                candidateText);

            diffInputs.Add((entry.RelativePath, baselineText, candidateText, effectiveKind));
        }

        return (VcsTextDiffBuilder.BuildBoundedUnifiedDiff(diffInputs, maxBytes), baselineUnavailableFiles);
    }

    /// <summary>
    /// 基于文件集合与可选上轮文本快照构建非 Git 聚合/增量有界 Unified Diff（供父单多轮审计使用）。
    /// </summary>
    public static async Task<string> BuildNonGitAggregatedIncrementalDiffAsync(
        IVcsWorkspaceProvider vcsProvider,
        TaskItem parent,
        IReadOnlyList<TaskItem> effectiveSubtasks,
        IReadOnlyList<string> aggregatedFiles,
        string activeRoot,
        IReadOnlyDictionary<string, string?>? previousSnapshot,
        IDictionary<string, string?> currentSnapshotOut,
        int maxDiffBytes,
        CancellationToken cancellationToken,
        int maxSingleFileBytes = 1024 * 1024,
        int maxFiles = 120)
    {
        ArgumentNullException.ThrowIfNull(vcsProvider);
        ArgumentNullException.ThrowIfNull(parent);
        ArgumentNullException.ThrowIfNull(effectiveSubtasks);
        ArgumentNullException.ThrowIfNull(aggregatedFiles);
        ArgumentNullException.ThrowIfNull(currentSnapshotOut);

        string fullRoot = Path.GetFullPath(activeRoot);
        string activeRootPrefix = fullRoot.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar) + Path.DirectorySeparatorChar;
        StringComparison pathComparison = OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;

        List<(string RelativePath, string? BaselineText, string? CandidateText, VcsFileChangeKind ChangeKind)> diffInputs = [];
        int inspected = 0;

        foreach (string relPath in aggregatedFiles)
        {
            cancellationToken.ThrowIfCancellationRequested();
            if (inspected >= maxFiles)
            {
                break;
            }

            inspected++;

            string fullPath = Path.GetFullPath(Path.Combine(fullRoot, relPath.Replace('/', Path.DirectorySeparatorChar)));
            if (!fullPath.StartsWith(activeRootPrefix, pathComparison))
            {
                continue;
            }

            byte[]? currentBytes = null;
            if (File.Exists(fullPath) && new FileInfo(fullPath).Length <= maxSingleFileBytes)
            {
                currentBytes = await File.ReadAllBytesAsync(fullPath, cancellationToken).ConfigureAwait(false);
            }

            if (!VcsTextDiffBuilder.TryDecodeUtf8Text(currentBytes, out string? currentText))
            {
                continue;
            }

            currentSnapshotOut[relPath] = currentText;

            string? baselineText = null;
            bool baselineKnown = false;
            if (previousSnapshot is not null)
            {
                if (previousSnapshot.TryGetValue(relPath, out string? prevText))
                {
                    baselineText = prevText;
                    baselineKnown = true;
                }
            }
            else
            {
                TaskItem? ownerSubtask = effectiveSubtasks.FirstOrDefault(s =>
                    s.ChangedFiles.Contains(relPath, StringComparer.OrdinalIgnoreCase));
                bool parentHasIsolatedWorkspace = !string.IsNullOrWhiteSpace(parent.WorktreePath);
                IEnumerable<TaskItem> probeTasks = ownerSubtask is not null
                    ? (parentHasIsolatedWorkspace ? new[] { ownerSubtask, parent } : new[] { ownerSubtask })
                    : (parentHasIsolatedWorkspace ? new[] { parent } : Array.Empty<TaskItem>());
                foreach (TaskItem probeTask in probeTasks)
                {
                    try
                    {
                        byte[]? baseBytes = await vcsProvider
                            .ExportBaselineBytesAsync(probeTask, relPath, cancellationToken)
                            .ConfigureAwait(false);
                        if (baseBytes is not null && baseBytes.Length <= maxSingleFileBytes &&
                            VcsTextDiffBuilder.TryDecodeUtf8Text(baseBytes, out string? decodedBase))
                        {
                            baselineText = decodedBase;
                            baselineKnown = true;
                            break;
                        }
                    }
                    catch
                    {
                        // 忽略已释放子单的基线导出异常
                    }
                }
            }

            if (previousSnapshot is not null && baselineKnown && string.Equals(baselineText, currentText, StringComparison.Ordinal))
            {
                continue;
            }

            VcsFileChangeKind kind = ResolveEffectiveChangeKind(
                VcsFileChangeKind.Modified,
                inferFromNullBaseline: true,
                baselineText,
                currentText);

            diffInputs.Add((relPath, baselineText, currentText, kind));
        }

        if (diffInputs.Count == 0)
        {
            return string.Empty;
        }

        return VcsTextDiffBuilder.BuildBoundedUnifiedDiff(diffInputs, maxDiffBytes);
    }

    public static VcsFileChangeKind ResolveEffectiveChangeKind(
        VcsFileChangeKind declaredKind,
        bool inferFromNullBaseline,
        string? baselineText,
        string? candidateText)
    {
        if (!inferFromNullBaseline)
        {
            return declaredKind;
        }

        if (baselineText is null && candidateText is not null)
        {
            return VcsFileChangeKind.Added;
        }

        if (baselineText is not null && candidateText is null)
        {
            return VcsFileChangeKind.Deleted;
        }

        return declaredKind;
    }

    private static async Task<BoundedGitDiffResult> BuildGitCandidateDiffAsync(
        IVcsWorkspaceProvider vcsProvider,
        IProcessRunner processRunner,
        BoardProjectConfig config,
        TaskItem task,
        VcsCandidateSnapshot candidate,
        string? baseRef,
        TimeSpan timeout,
        int maxBytes,
        CancellationToken cancellationToken)
    {
        string workDir = task.WorktreePath!;
        CommandExecutionResult statusRes = await processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            ["-c", "core.quotepath=false", "status", "--porcelain", "-uall"],
            workDir,
            timeout,
            cancellationToken).ConfigureAwait(false);

        string effectiveStatus = string.Empty;
        if (statusRes.Succeeded && !string.IsNullOrWhiteSpace(statusRes.StandardOutput))
        {
            effectiveStatus = vcsProvider.FilterInPlacePorcelainStatus(task.Id, statusRes.StandardOutput);
        }
        else if (!candidate.IsClean && candidate.DirtyFiles.Count > 0)
        {
            effectiveStatus = string.Join(Environment.NewLine, candidate.DirtyFiles);
        }

        bool isInPlace = vcsProvider.Capabilities.EffectiveIsolationMode == Enum_WorkspaceIsolationMode.InPlaceBackup;
        bool hasWorkingTreeChanges = !candidate.IsClean || !string.IsNullOrWhiteSpace(effectiveStatus);
        if (!isInPlace && !hasWorkingTreeChanges)
        {
            return await BuildGitDiffAsync(
                processRunner,
                workDir,
                $"{baseRef}...HEAD",
                pathFilters: null,
                timeout,
                maxBytes,
                appendInlineNotice: false,
                cancellationToken).ConfigureAwait(false);
        }

        string? diffBase = null;
        if (!string.IsNullOrWhiteSpace(baseRef))
        {
            CommandExecutionResult mbRes = await processRunner.RunAsync(
                GitConsts.GIT_EXECUTABLE,
                ["merge-base", baseRef, "HEAD"],
                workDir,
                timeout,
                cancellationToken).ConfigureAwait(false);
            if (mbRes.Succeeded && !string.IsNullOrWhiteSpace(mbRes.StandardOutput))
            {
                diffBase = mbRes.StandardOutput.Trim();
            }
        }

        if (string.IsNullOrWhiteSpace(diffBase) && !string.IsNullOrWhiteSpace(task.BaselineCommitHash))
        {
            diffBase = task.BaselineCommitHash.Trim();
        }

        diffBase ??= baseRef;

        string trackedRawDiff = string.Empty;
        if (!string.IsNullOrWhiteSpace(diffBase))
        {
            CommandExecutionResult wtDiffRes = await processRunner.RunAsync(
                GitConsts.GIT_EXECUTABLE,
                ["-c", "core.quotepath=false", "diff", "--no-color", diffBase],
                workDir,
                timeout,
                cancellationToken).ConfigureAwait(false);
            if (wtDiffRes.Succeeded)
            {
                trackedRawDiff = wtDiffRes.StandardOutput ?? string.Empty;
            }
            else if (!string.IsNullOrWhiteSpace(baseRef))
            {
                CommandExecutionResult fallbackRes = await processRunner.RunAsync(
                    GitConsts.GIT_EXECUTABLE,
                    ["-c", "core.quotepath=false", "diff", "--no-color", $"{baseRef}...HEAD"],
                    workDir,
                    timeout,
                    cancellationToken).ConfigureAwait(false);
                if (fallbackRes.Succeeded)
                {
                    trackedRawDiff = fallbackRes.StandardOutput ?? string.Empty;
                }
            }
        }

        string untrackedRawDiff = await BuildUntrackedFilesUnifiedDiffAsync(
            workDir,
            config,
            effectiveStatus,
            maxBytes,
            cancellationToken).ConfigureAwait(false);

        string combined;
        if (string.IsNullOrWhiteSpace(trackedRawDiff))
        {
            combined = untrackedRawDiff;
        }
        else if (string.IsNullOrWhiteSpace(untrackedRawDiff))
        {
            combined = trackedRawDiff;
        }
        else
        {
            combined = $"{trackedRawDiff.TrimEnd()}\n{untrackedRawDiff}";
        }

        if (string.IsNullOrWhiteSpace(combined))
        {
            return new BoundedGitDiffResult(string.Empty, 0, false);
        }

        string bounded = TruncateDiffText(
            combined,
            maxBytes,
            out int totalBytes,
            out bool wasTruncated,
            appendNotice: false);
        return new BoundedGitDiffResult(bounded, totalBytes, wasTruncated);
    }

    private static async Task<string> BuildUntrackedFilesUnifiedDiffAsync(
        string workDir,
        BoardProjectConfig config,
        string effectivePorcelainStatus,
        int maxBytes,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(effectivePorcelainStatus))
        {
            return string.Empty;
        }

        string fullWorkDir = Path.GetFullPath(workDir);
        string workDirPrefix = fullWorkDir.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar) + Path.DirectorySeparatorChar;
        StringComparison pathCmp = OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;

        string? dataDirRelPrefix = null;
        string dataDirFull = Path.GetFullPath(config.ResolveDataDirectoryPath());
        if (dataDirFull.StartsWith(workDirPrefix, pathCmp))
        {
            string rel = ScopePathMatcher.NormalizePath(Path.GetRelativePath(fullWorkDir, dataDirFull), allowTrailingSlash: false);
            if (!string.IsNullOrEmpty(rel))
            {
                dataDirRelPrefix = rel;
            }
        }

        HashSet<string> untrackedPaths = new(StringComparer.OrdinalIgnoreCase);
        foreach (string rawLine in effectivePorcelainStatus.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
        {
            if (rawLine.Length <= 3 || !rawLine.StartsWith("?? ", StringComparison.Ordinal))
            {
                continue;
            }

            string unquoted = UnquotePorcelainPath(rawLine[3..]);
            string norm = ScopePathMatcher.NormalizePath(unquoted, allowTrailingSlash: false);
            if (string.IsNullOrEmpty(norm) ||
                ScopePathMatcher.HasParentTraversalSegment(norm) ||
                IsIgnoredInternalGitPath(norm, dataDirRelPrefix))
            {
                continue;
            }

            untrackedPaths.Add(norm);
        }

        if (untrackedPaths.Count == 0)
        {
            return string.Empty;
        }

        List<(string RelativePath, string? BaselineText, string? CandidateText, VcsFileChangeKind ChangeKind)> diffInputs = [];
        long totalReadBytes = 0;
        int inspected = 0;
        foreach (string relPath in untrackedPaths.OrderBy(static p => p, StringComparer.OrdinalIgnoreCase))
        {
            cancellationToken.ThrowIfCancellationRequested();
            if (inspected >= DefaultMaxFilesToInspect || totalReadBytes >= DefaultTotalReadMaxBytes)
            {
                break;
            }

            string fullPath = Path.GetFullPath(Path.Combine(fullWorkDir, relPath.Replace('/', Path.DirectorySeparatorChar)));
            if (!fullPath.StartsWith(workDirPrefix, pathCmp) || !File.Exists(fullPath))
            {
                continue;
            }

            FileInfo fi = new(fullPath);
            if (fi.Length > DefaultSingleFileMaxBytes)
            {
                continue;
            }

            inspected++;
            byte[] bytes = await File.ReadAllBytesAsync(fullPath, cancellationToken).ConfigureAwait(false);
            totalReadBytes += bytes.Length;
            if (!VcsTextDiffBuilder.TryDecodeUtf8Text(bytes, out string? text))
            {
                continue;
            }

            diffInputs.Add((relPath, null, text, VcsFileChangeKind.Added));
        }

        if (diffInputs.Count == 0)
        {
            return string.Empty;
        }

        int untrackedBudget = maxBytes > 0 ? Math.Max(maxBytes * 2, 128 * 1024) : int.MaxValue / 4;
        return VcsTextDiffBuilder.BuildBoundedUnifiedDiff(diffInputs, untrackedBudget);
    }

    private static string UnquotePorcelainPath(string raw)
    {
        string trimmed = raw.Trim();
        if (trimmed.Length >= 2 && trimmed[0] == '"' && trimmed[^1] == '"')
        {
            trimmed = trimmed[1..^1].Replace("\\\"", "\"").Replace("\\\\", "\\");
        }
        return trimmed;
    }

    private static bool IsIgnoredInternalGitPath(string normalizedPath, string? dataDirRelPrefix)
    {
        if (string.Equals(normalizedPath, ".git", StringComparison.OrdinalIgnoreCase) ||
            normalizedPath.StartsWith(".git/", StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        if (!string.IsNullOrEmpty(dataDirRelPrefix) &&
            (string.Equals(normalizedPath, dataDirRelPrefix, StringComparison.OrdinalIgnoreCase) ||
             normalizedPath.StartsWith(dataDirRelPrefix + "/", StringComparison.OrdinalIgnoreCase)))
        {
            return true;
        }

        return false;
    }
}
