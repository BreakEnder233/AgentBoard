using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;

namespace AgentBoard.Git.Vcs;

/// <summary>
/// 全 6-VCS 原地备份公共引擎：统一体量探测缓存、预备份范围拼装、并行基线备份拷贝、
/// 候选交付门禁校验、写后逐字节 SHA-256 校验以及 PreExistingDirty 通用评估与还原骨架。
/// </summary>
internal static class InPlaceWorkspaceEngine
{
    public enum RestoreOutcome
    {
        None = 0,
        Restored = 1,
        Deleted = 2
    }

    /// <summary>
    /// 30s TTL 仓库体量探测与原地模式锁定缓存（支持同步/异步探测与活跃原地持有者钉选）。
    /// </summary>
    internal sealed class IsolationModeProbeCache
    {
        private static readonly TimeSpan ProbeCacheTtl = TimeSpan.FromSeconds(30);

        private readonly Lock _probeLock = new();
        private WorkspaceSizeProbeResult? _cachedProbe;
        private DateTimeOffset _cachedProbeAtUtc;

        public void Invalidate()
        {
            lock (_probeLock)
            {
                _cachedProbe = null;
            }
        }

        public void Update(WorkspaceSizeProbeResult probe)
        {
            lock (_probeLock)
            {
                _cachedProbe = probe;
                _cachedProbeAtUtc = DateTimeOffset.UtcNow;
            }
        }

        public WorkspaceSizeProbeResult GetOrProbeSync(
            BoardProjectConfig config,
            bool forceRefresh,
            Func<long?> activeHolderResolver,
            Func<long, string> activeHolderReasonFormatter,
            Func<WorkspaceSizeProbeResult> probeFunc,
            string? isolatedPinnedReason = null,
            string? inPlacePinnedReason = null)
        {
            if (TryGetPinnedOrCached(
                config,
                forceRefresh,
                activeHolderResolver,
                activeHolderReasonFormatter,
                isolatedPinnedReason,
                inPlacePinnedReason,
                out WorkspaceSizeProbeResult? cached))
            {
                return cached!;
            }

            WorkspaceSizeProbeResult fresh = probeFunc();
            if (config.WorkspaceIsolationMode == Enum_WorkspaceIsolationMode.Auto)
            {
                Update(fresh);
            }
            return fresh;
        }

        public async Task<WorkspaceSizeProbeResult> GetOrProbeAsync(
            BoardProjectConfig config,
            bool forceRefresh,
            Func<long?> activeHolderResolver,
            Func<long, string> activeHolderReasonFormatter,
            Func<CancellationToken, Task<WorkspaceSizeProbeResult>> probeFuncAsync,
            CancellationToken cancellationToken,
            string? isolatedPinnedReason = null,
            string? inPlacePinnedReason = null)
        {
            if (TryGetPinnedOrCached(
                config,
                forceRefresh,
                activeHolderResolver,
                activeHolderReasonFormatter,
                isolatedPinnedReason,
                inPlacePinnedReason,
                out WorkspaceSizeProbeResult? cached))
            {
                return cached!;
            }

            WorkspaceSizeProbeResult fresh = await probeFuncAsync(cancellationToken).ConfigureAwait(false);
            if (config.WorkspaceIsolationMode == Enum_WorkspaceIsolationMode.Auto)
            {
                Update(fresh);
            }
            return fresh;
        }

        private bool TryGetPinnedOrCached(
            BoardProjectConfig config,
            bool forceRefresh,
            Func<long?> activeHolderResolver,
            Func<long, string> activeHolderReasonFormatter,
            string? isolatedPinnedReason,
            string? inPlacePinnedReason,
            out WorkspaceSizeProbeResult? result)
        {
            if (config.WorkspaceIsolationMode == Enum_WorkspaceIsolationMode.Isolated &&
                !string.IsNullOrEmpty(isolatedPinnedReason))
            {
                result = new WorkspaceSizeProbeResult(
                    Enum_WorkspaceIsolationMode.Isolated,
                    ExceededLimit: false,
                    SampledFiles: 0,
                    SampledBytes: 0,
                    isolatedPinnedReason);
                return true;
            }

            if (config.WorkspaceIsolationMode == Enum_WorkspaceIsolationMode.InPlaceBackup &&
                !string.IsNullOrEmpty(inPlacePinnedReason))
            {
                result = new WorkspaceSizeProbeResult(
                    Enum_WorkspaceIsolationMode.InPlaceBackup,
                    ExceededLimit: false,
                    SampledFiles: 0,
                    SampledBytes: 0,
                    inPlacePinnedReason);
                return true;
            }

            if (config.WorkspaceIsolationMode != Enum_WorkspaceIsolationMode.Auto)
            {
                result = null;
                return false;
            }

            lock (_probeLock)
            {
                long? holderTaskId = activeHolderResolver();
                if (holderTaskId.HasValue)
                {
                    result = _cachedProbe?.EffectiveMode == Enum_WorkspaceIsolationMode.InPlaceBackup
                        ? _cachedProbe
                        : new WorkspaceSizeProbeResult(
                            Enum_WorkspaceIsolationMode.InPlaceBackup,
                            ExceededLimit: true,
                            SampledFiles: 0,
                            SampledBytes: 0,
                            activeHolderReasonFormatter(holderTaskId.Value));
                    _cachedProbe ??= result;
                    return true;
                }

                if (!forceRefresh &&
                    _cachedProbe is not null &&
                    DateTimeOffset.UtcNow - _cachedProbeAtUtc < ProbeCacheTtl)
                {
                    result = _cachedProbe;
                    return true;
                }
            }

            result = null;
            return false;
        }
    }

    public static List<string> BuildPreBackupPatterns(TaskItem task)
    {
        List<string> patterns = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);

        foreach (string scope in task.AllowedScopes)
        {
            if (!string.IsNullOrWhiteSpace(scope) && seen.Add(scope.Trim()))
            {
                patterns.Add(scope.Trim());
            }
        }

        foreach (string refPath in RepositorySizeProber.ExtractContextRefPaths(task.ContextRefs))
        {
            if (seen.Add(refPath))
            {
                patterns.Add(refPath);
            }
        }

        return patterns;
    }

    public static List<string> NormalizeExpandedScopePaths(
        IReadOnlyList<string> addedPaths,
        string repoRoot,
        string? worktreePath)
    {
        return addedPaths
            .Where(p => !string.IsNullOrWhiteSpace(p))
            .Select(p => ScopePathMatcher.NormalizeAndValidateScopePattern(p, repoRoot, worktreePath))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .ToList();
    }

    public static void CopyFilesToBackupMap(
        IReadOnlyList<ProbedFileInfo> files,
        string backupRoot,
        Dictionary<string, DirectorySnapshotWorkspaceProvider.BaselineEntry> targetMap,
        CancellationToken cancellationToken)
    {
        if (files.Count == 0)
        {
            return;
        }

        DirectorySnapshotWorkspaceProvider.BaselineEntry[] entries = new DirectorySnapshotWorkspaceProvider.BaselineEntry[files.Count];
        Parallel.For(
            0,
            files.Count,
            new ParallelOptions { MaxDegreeOfParallelism = Math.Min(Environment.ProcessorCount, 8), CancellationToken = cancellationToken },
            i =>
            {
                ProbedFileInfo src = files[i];
                string dstPath = Path.Combine(backupRoot, src.RelativePath.Replace('/', Path.DirectorySeparatorChar));
                VcsFileSystemHelper.CopyFilePreservingTimestamp(src.FullPath, dstPath, src.LastWriteTicksUtc);

                entries[i] = new DirectorySnapshotWorkspaceProvider.BaselineEntry
                {
                    RelativePath = src.RelativePath,
                    SizeBytes = src.SizeBytes,
                    LastWriteTicksUtc = src.LastWriteTicksUtc,
                    Sha256 = TaskGovernanceService.ComputeFileSha256(dstPath),
                    BackupRelativePath = src.RelativePath
                };
            });

        foreach (DirectorySnapshotWorkspaceProvider.BaselineEntry entry in entries)
        {
            targetMap[entry.RelativePath] = entry;
        }
    }

    public static async Task<VcsPrepareCandidateResult> RunPrepareCandidateScopeCheckAsync(
        BoardProjectConfig config,
        TaskItem task,
        Func<CancellationToken, Task<IReadOnlySet<string>?>> listChangedPathsAsync,
        IReadOnlyList<string>? allowedScopes,
        IReadOnlyList<string>? excludedScopes,
        IReadOnlyList<string>? approvedExcludedExemptions,
        CancellationToken cancellationToken)
    {
        IReadOnlySet<string>? changedPaths = await listChangedPathsAsync(cancellationToken).ConfigureAwait(false);
        if (changedPaths is null || changedPaths.Count == 0)
        {
            return VcsPrepareCandidateResult.NoOp;
        }

        VcsPrepareCandidateScopeValidator.ThrowIfBlocked(
            task,
            changedPaths,
            allowedScopes,
            excludedScopes,
            approvedExcludedExemptions,
            config,
            "候选预处理");
        return VcsPrepareCandidateResult.NoOp;
    }

    public static async Task<VcsApplyResult?> ValidateCandidateForApplyAsync(
        TaskItem task,
        VcsCandidateSnapshot candidate,
        VcsCandidateSnapshot? expectedSubmittedCandidate,
        Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
        string emptyChangeMessage,
        string driftMessage,
        CancellationToken cancellationToken)
    {
        if (candidate.Files.Count == 0)
        {
            return FailResult(Enum_MergeFailureKind.WorkspaceInvalid, emptyChangeMessage);
        }

        if (expectedSubmittedCandidate is not null &&
            !string.Equals(candidate.Fingerprint, expectedSubmittedCandidate.Fingerprint, StringComparison.OrdinalIgnoreCase))
        {
            return FailResult(Enum_MergeFailureKind.DeliveryVerificationFailed, driftMessage);
        }

        if (preCommitGuard is not null)
        {
            VcsPreCommitGuardContext guardCtx = new()
            {
                TaskId = task.Id,
                CandidateFiles = candidate.Files,
                IsGitRebase = false
            };
            string? guardError = await preCommitGuard(guardCtx).ConfigureAwait(false);
            if (!string.IsNullOrWhiteSpace(guardError))
            {
                return FailResult(Enum_MergeFailureKind.DeliveryVerificationFailed, guardError);
            }
        }

        return null;
    }

    public static VcsApplyResult? VerifyInPlaceEntriesByteByByte(
        string repoRoot,
        VcsCandidateSnapshot candidate,
        string workspaceNoun,
        out Dictionary<string, VcsFileEntry> verifiedEntries)
    {
        verifiedEntries = new Dictionary<string, VcsFileEntry>(StringComparer.OrdinalIgnoreCase);

        foreach (VcsFileEntry entry in candidate.Files.Values)
        {
            string targetPath = VcsFileSystemHelper.ResolveSafeTargetPath(repoRoot, entry.RelativePath);
            if (entry.ChangeKind == VcsFileChangeKind.Deleted)
            {
                if (File.Exists(targetPath))
                {
                    return FailResult(
                        Enum_MergeFailureKind.DeliveryVerificationFailed,
                        $"原地交付校验失败：待删除文件 {entry.RelativePath} 在{workspaceNoun}中仍存在。");
                }
                verifiedEntries[entry.RelativePath] = entry;
            }
            else
            {
                if (!File.Exists(targetPath))
                {
                    return FailResult(
                        Enum_MergeFailureKind.DeliveryVerificationFailed,
                        $"原地交付校验失败：目标文件 {entry.RelativePath} 不存在。");
                }

                string actualSha = TaskGovernanceService.ComputeFileSha256(targetPath);
                if (!string.Equals(actualSha, entry.Sha256, StringComparison.OrdinalIgnoreCase))
                {
                    return FailResult(
                        Enum_MergeFailureKind.DeliveryVerificationFailed,
                        $"原地交付逐字节校验失败：{entry.RelativePath} 期望 {entry.Sha256}，实测 {actualSha}。");
                }

                FileInfo fi = new(targetPath);
                verifiedEntries[entry.RelativePath] = new VcsFileEntry
                {
                    RelativePath = entry.RelativePath,
                    ChangeKind = entry.ChangeKind,
                    Sha256 = actualSha,
                    BaselineSha256 = entry.BaselineSha256,
                    SizeBytes = fi.Length
                };
            }
        }

        return null;
    }

    public static Dictionary<string, VcsFileEntry> VerifyWrittenEntriesByteByByteOrThrow(
        string repoRoot,
        VcsCandidateSnapshot candidate)
    {
        Dictionary<string, VcsFileEntry> verifiedEntries = new(StringComparer.OrdinalIgnoreCase);
        foreach (VcsFileEntry entry in candidate.Files.Values)
        {
            string targetPath = VcsFileSystemHelper.ResolveSafeTargetPath(repoRoot, entry.RelativePath);
            if (entry.ChangeKind == VcsFileChangeKind.Deleted)
            {
                if (File.Exists(targetPath))
                {
                    throw new InvalidOperationException($"写回校验失败：待删除文件 {entry.RelativePath} 在目标目录中仍存在。");
                }
                verifiedEntries[entry.RelativePath] = entry;
            }
            else
            {
                if (!File.Exists(targetPath))
                {
                    throw new InvalidOperationException($"写回校验失败：目标文件 {entry.RelativePath} 未成功写入。");
                }

                string actualSha = TaskGovernanceService.ComputeFileSha256(targetPath);
                if (!string.Equals(actualSha, entry.Sha256, StringComparison.OrdinalIgnoreCase))
                {
                    throw new InvalidOperationException($"写回逐字节校验失败：{entry.RelativePath} 期望 {entry.Sha256}，实测 {actualSha}。");
                }

                FileInfo fi = new(targetPath);
                verifiedEntries[entry.RelativePath] = new VcsFileEntry
                {
                    RelativePath = entry.RelativePath,
                    ChangeKind = entry.ChangeKind,
                    Sha256 = actualSha,
                    BaselineSha256 = entry.BaselineSha256,
                    SizeBytes = fi.Length
                };
            }
        }

        return verifiedEntries;
    }

    public static bool TryEvaluatePreExistingDirtyChange(
        string fullPath,
        string relativePath,
        bool existedOnDiskAtBaseline,
        long baselineSizeBytes,
        long baselineLastWriteTicksUtc,
        string? baselineSha256,
        out VcsFileEntry? changedEntry)
    {
        bool existsOnDisk = File.Exists(fullPath);
        if (!existsOnDisk && !existedOnDiskAtBaseline)
        {
            changedEntry = null;
            return false;
        }

        if (!existsOnDisk && existedOnDiskAtBaseline)
        {
            changedEntry = new VcsFileEntry
            {
                RelativePath = relativePath,
                ChangeKind = VcsFileChangeKind.Deleted,
                Sha256 = null,
                BaselineSha256 = baselineSha256,
                SizeBytes = 0
            };
            return true;
        }

        FileInfo fi = new(fullPath);
        if (existedOnDiskAtBaseline && fi.Length == baselineSizeBytes && fi.LastWriteTimeUtc.Ticks == baselineLastWriteTicksUtc)
        {
            changedEntry = null;
            return false;
        }

        string curSha = TaskGovernanceService.ComputeFileSha256(fullPath);
        if (existedOnDiskAtBaseline && string.Equals(curSha, baselineSha256, StringComparison.OrdinalIgnoreCase))
        {
            changedEntry = null;
            return false;
        }

        changedEntry = new VcsFileEntry
        {
            RelativePath = relativePath,
            ChangeKind = existedOnDiskAtBaseline ? VcsFileChangeKind.Modified : VcsFileChangeKind.Added,
            Sha256 = curSha,
            BaselineSha256 = baselineSha256,
            SizeBytes = fi.Length
        };
        return true;
    }

    public static RestoreOutcome RestorePreExistingDirtyFile(
        string repoRoot,
        string? backupRoot,
        string relativePath,
        bool existedOnDiskAtBaseline,
        string? backupRelativePath,
        long lastWriteTicksUtc,
        bool pruneEmptyParentsOnDelete = true)
    {
        string targetPath = VcsFileSystemHelper.ResolveSafeTargetPath(repoRoot, relativePath);
        if (existedOnDiskAtBaseline &&
            !string.IsNullOrWhiteSpace(backupRoot) &&
            !string.IsNullOrWhiteSpace(backupRelativePath))
        {
            string backupPath = VcsFileSystemHelper.ResolveSafeTargetPath(backupRoot, backupRelativePath);
            if (File.Exists(backupPath))
            {
                VcsFileSystemHelper.CopyFilePreservingTimestamp(backupPath, targetPath, lastWriteTicksUtc);
                return RestoreOutcome.Restored;
            }
        }
        else if (!existedOnDiskAtBaseline && File.Exists(targetPath))
        {
            if (pruneEmptyParentsOnDelete)
            {
                VcsFileSystemHelper.DeleteFileAndPruneEmptyParents(targetPath, repoRoot);
            }
            else
            {
                VcsFileSystemHelper.ClearReadOnlyAttribute(targetPath);
                File.Delete(targetPath);
            }
            return RestoreOutcome.Deleted;
        }

        return RestoreOutcome.None;
    }

    public static void RestoreScopeBackupIfNeeded(
        string targetPath,
        string? backupRoot,
        DirectorySnapshotWorkspaceProvider.BaselineEntry scopeEntry,
        bool checkShaFirst)
    {
        if (!string.IsNullOrWhiteSpace(backupRoot) && !string.IsNullOrWhiteSpace(scopeEntry.BackupRelativePath))
        {
            string backupPath = VcsFileSystemHelper.ResolveSafeTargetPath(backupRoot, scopeEntry.BackupRelativePath);
            if (File.Exists(backupPath))
            {
                bool needCopy = !checkShaFirst ||
                    !File.Exists(targetPath) ||
                    !string.Equals(TaskGovernanceService.ComputeFileSha256(targetPath), scopeEntry.Sha256, StringComparison.OrdinalIgnoreCase);
                if (needCopy)
                {
                    VcsFileSystemHelper.CopyFilePreservingTimestamp(backupPath, targetPath, scopeEntry.LastWriteTicksUtc);
                    return;
                }
            }
        }

        if (File.Exists(targetPath) && scopeEntry.LastWriteTicksUtc > 0)
        {
            File.SetLastWriteTimeUtc(targetPath, new DateTime(scopeEntry.LastWriteTicksUtc, DateTimeKind.Utc));
        }
    }

    public static VcsApplyResult FailResult(Enum_MergeFailureKind kind, string reason) => new()
    {
        Succeeded = false,
        FailureKind = kind,
        FailureReason = reason,
        OutputLog = reason
    };
}
