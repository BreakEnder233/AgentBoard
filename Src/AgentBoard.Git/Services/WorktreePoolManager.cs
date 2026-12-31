using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Vcs;

namespace AgentBoard.Git.Services;

/// <summary>
/// 常驻 _merge 与工单 Worktree 复用池管理器：
/// 负责按数据库占用事实源安全租借/归还 pool-k 槽位、隔离文件锁异常槽位、复用与降级重建 _merge、
/// 并在 worktree 根目录外的 .pool-meta 目录维护槽位元数据。
/// </summary>
public sealed class WorktreePoolManager
{
    private readonly BoardProjectConfig _config;
    private readonly IProcessRunner _processRunner;
    private readonly WorktreeArtifactSanitizer _sanitizer;
    private readonly WorktreePoolMetadataStore _metadataStore = new();
    private readonly WorktreeOrphanService _orphanService;
    private readonly WorktreeOccupancyTracker _occupancyTracker;
    private readonly ITestSlotCoordinator? _testSlotCoordinator;
    private readonly BoardRuntimeController? _runtimeController;

    private TimeSpan GitTimeout => ProcessTimeoutHelper.Resolve(_config.GitCommandTimeoutSeconds);

    public WorktreePoolManager(
        BoardProjectConfig config,
        IProcessRunner processRunner,
        WorktreeArtifactSanitizer sanitizer,
        ITestSlotCoordinator? testSlotCoordinator = null,
        BoardRuntimeController? runtimeController = null,
        TaskBoardService? boardService = null,
        Func<IReadOnlyCollection<string>>? occupiedWorktreePathsProvider = null)
    {
        _config = config;
        _processRunner = processRunner;
        _sanitizer = sanitizer;
        _testSlotCoordinator = testSlotCoordinator;
        _runtimeController = runtimeController;
        _occupancyTracker = new WorktreeOccupancyTracker(boardService, occupiedWorktreePathsProvider);
        _orphanService = new WorktreeOrphanService(config, processRunner, _metadataStore, testSlotCoordinator);
    }

    public int GetMaxPoolSize()
    {
        if (_config.WorktreePoolMaxSize > 0)
        {
            return _config.WorktreePoolMaxSize;
        }

        int effectiveConcurrency = Math.Max(
            _config.MaxConcurrency,
            _runtimeController?.EffectiveMaxConcurrency ?? 0);
        return Math.Max(
            effectiveConcurrency + WorktreePoolConsts.AUTO_POOL_EXTRA_SLOTS,
            WorktreePoolConsts.MIN_AUTO_POOL_SIZE);
    }

    public WorktreePoolSlotMetadata ReadMetadata(string slotName)
    {
        return _metadataStore.Read(WorktreeGitCommandHelper.NormalizePath(_config.ResolveWorktreeRootPath()), slotName);
    }

    public async Task<string> AcquireTaskWorktreeAsync(
        long taskId,
        string branchName,
        string baseRef,
        string baseHeadHash,
        CancellationToken cancellationToken)
    {
        string worktreeRoot = EnsureWorktreeRootAndMetaDir();
        HashSet<string> occupiedPaths = _occupancyTracker.BuildOccupiedPathSet();

        string? ownBoundPoolPath = _occupancyTracker.TryFindOwnBoundPoolPath(taskId, worktreeRoot, occupiedPaths);
        if (ownBoundPoolPath is not null)
        {
            string ownSlotName = Path.GetFileName(ownBoundPoolPath);
            WorktreePoolSlotMetadata ownMeta = _metadataStore.Read(worktreeRoot, ownSlotName);
            bool ownBusyTesting = _testSlotCoordinator?.HasActiveOrQueuedRunForTask(taskId) == true;
            if (!ownMeta.Quarantined && !ownBusyTesting &&
                await TryPreparePoolSlotAsync(worktreeRoot, ownBoundPoolPath, ownSlotName, branchName, baseRef, baseHeadHash, ownMeta, cancellationToken).ConfigureAwait(false))
            {
                _occupancyTracker.TrackActiveLease(ownBoundPoolPath, taskId);
                return ownBoundPoolPath;
            }
        }

        List<(int Index, string SlotName, string FullPath)> existingSlots = EnumeratePoolSlots(worktreeRoot);
        foreach ((int _, string slotName, string slotPath) in existingSlots)
        {
            if (occupiedPaths.Contains(slotPath))
            {
                continue;
            }

            WorktreePoolSlotMetadata meta = _metadataStore.Read(worktreeRoot, slotName);
            if (!meta.Quarantined &&
                await TryPreparePoolSlotAsync(worktreeRoot, slotPath, slotName, branchName, baseRef, baseHeadHash, meta, cancellationToken).ConfigureAwait(false))
            {
                _occupancyTracker.TrackActiveLease(slotPath, taskId);
                return slotPath;
            }
        }

        int nextIndex = FindNextAvailableSlotIndex(worktreeRoot, existingSlots);
        string newSlotName = $"{WorktreePoolConsts.POOL_FOLDER_PREFIX}{nextIndex}";
        string newSlotPath = WorktreeGitCommandHelper.NormalizePath(Path.Combine(worktreeRoot, newSlotName));

        await WorktreeGitCommandHelper.RunGitAsync(_processRunner, ["worktree", "prune"], _config.RepositoryRoot, cancellationToken, GitTimeout).ConfigureAwait(false);
        CommandExecutionResult addResult = await WorktreeGitCommandHelper
            .RunGitAsync(_processRunner, ["worktree", "add", "-B", branchName, newSlotPath, baseRef], _config.RepositoryRoot, cancellationToken, GitTimeout)
            .ConfigureAwait(false);
        if (!addResult.Succeeded)
        {
            throw new InvalidOperationException($"创建 Worktree 失败（分支 {branchName}）：{addResult.CombinedOutput}");
        }

        _metadataStore.Write(worktreeRoot, new WorktreePoolSlotMetadata
        {
            SlotName = newSlotName,
            LastCommitHash = baseHeadHash,
            Dirty = false,
            Quarantined = false,
            LastUpdatedUtc = DateTimeOffset.UtcNow
        });

        _occupancyTracker.TrackActiveLease(newSlotPath, taskId);
        return newSlotPath;
    }

    public void MarkLeaseSetupCompleted(string worktreePath)
    {
        _occupancyTracker.MarkLeaseSetupCompleted(worktreePath);
    }

    public async Task ReleaseTaskWorktreeAsync(
        long taskId,
        string? branchName,
        string? worktreePath,
        bool deleteBranch,
        CancellationToken cancellationToken)
    {
        string worktreeRoot = WorktreeGitCommandHelper.NormalizePath(_config.ResolveWorktreeRootPath());
        string targetPath = string.IsNullOrWhiteSpace(worktreePath)
            ? Path.Combine(worktreeRoot, $"{BoardCoreConsts.WORKTREE_FOLDER_PREFIX}{taskId}")
            : WorktreeGitCommandHelper.NormalizePath(worktreePath);

        _occupancyTracker.UntrackLease(targetPath);

        if (!WorktreeGitCommandHelper.IsPoolSlotPath(worktreeRoot, targetPath))
        {
            if (RepositorySizeProber.IsSameOrAncestorPath(targetPath, _config.RepositoryRoot))
            {
                return;
            }

            if (Directory.Exists(targetPath))
            {
                await GitWorkspaceHookGuard
                    .RemoveFromWorktreeAsync(_processRunner, _config, targetPath, taskId, cancellationToken)
                    .ConfigureAwait(false);
                await WorktreeGitCommandHelper
                    .RemoveWorktreePathUnsafeAsync(_processRunner, _config.RepositoryRoot, targetPath, cancellationToken, GitTimeout)
                    .ConfigureAwait(false);
            }
            else
            {
                await GitWorkspaceHookGuard
                    .RemoveFromWorktreeAsync(_processRunner, _config, worktreePath: null, taskId, cancellationToken)
                    .ConfigureAwait(false);
            }
            await PruneAndOptionallyDeleteBranchAsync(branchName, deleteBranch, cancellationToken).ConfigureAwait(false);
            return;
        }

        string slotName = Path.GetFileName(targetPath);
        if (_occupancyTracker.IsOccupiedByOtherTask(taskId, targetPath))
        {
            return;
        }

        if (_testSlotCoordinator?.HasActiveOrQueuedRunForTask(taskId) == true)
        {
            if (Directory.Exists(targetPath))
            {
                _metadataStore.MarkQuarantined(worktreeRoot, slotName, taskId, $"工单 #{taskId} 仍有活跃或排队中的托管测试，延迟回收");
            }
            return;
        }

        if (!Directory.Exists(targetPath))
        {
            _metadataStore.Delete(worktreeRoot, slotName);
            await PruneAndOptionallyDeleteBranchAsync(branchName, deleteBranch, cancellationToken).ConfigureAwait(false);
            return;
        }

        string currentBranch = await WorktreeGitCommandHelper.GetCurrentBranchNameAsync(_processRunner, targetPath, cancellationToken, GitTimeout).ConfigureAwait(false);
        string expectedBranch = string.IsNullOrWhiteSpace(branchName) ? $"{BoardCoreConsts.TASK_BRANCH_PREFIX}{taskId}" : branchName;
        if (!string.IsNullOrWhiteSpace(currentBranch) &&
            !string.Equals(currentBranch, WorktreePoolConsts.DETACHED_HEAD_MARKER, StringComparison.Ordinal) &&
            currentBranch.StartsWith(BoardCoreConsts.TASK_BRANCH_PREFIX, StringComparison.Ordinal) &&
            !string.Equals(currentBranch, expectedBranch, StringComparison.Ordinal))
        {
            return;
        }

        if (ShouldDestroyOnReleaseDueToCapacity(worktreeRoot, targetPath))
        {
            await GitWorkspaceHookGuard
                .RemoveFromWorktreeAsync(_processRunner, _config, targetPath, taskId, cancellationToken)
                .ConfigureAwait(false);
            await DestroyExcessPoolSlotAsync(worktreeRoot, targetPath, slotName, branchName, deleteBranch, cancellationToken).ConfigureAwait(false);
            return;
        }

        await GitWorkspaceHookGuard
            .RemoveFromWorktreeAsync(_processRunner, _config, targetPath, taskId, cancellationToken)
            .ConfigureAwait(false);
        await ReturnHealthyPoolSlotAsync(worktreeRoot, targetPath, slotName, branchName, deleteBranch, cancellationToken).ConfigureAwait(false);
    }

    public async Task<string> PrepareMergeWorktreeAsync(
        string branchName,
        string taskHeadHash,
        string baseHeadHash,
        CancellationToken cancellationToken)
    {
        string worktreeRoot = EnsureWorktreeRootAndMetaDir();
        string mergePath = WorktreeGitCommandHelper.NormalizePath(Path.Combine(worktreeRoot, WorktreePoolConsts.MERGE_SLOT_NAME));

        if (Directory.Exists(mergePath) &&
            await WorktreeGitCommandHelper.IsValidGitWorktreeAsync(_processRunner, mergePath, cancellationToken, GitTimeout).ConfigureAwait(false))
        {
            WorktreePoolSlotMetadata prevMeta = _metadataStore.Read(worktreeRoot, WorktreePoolConsts.MERGE_SLOT_NAME);
            _metadataStore.Write(worktreeRoot, new WorktreePoolSlotMetadata
            {
                SlotName = WorktreePoolConsts.MERGE_SLOT_NAME,
                LastCommitHash = prevMeta.LastCommitHash,
                Dirty = true,
                Quarantined = false,
                LastUpdatedUtc = DateTimeOffset.UtcNow
            });

            try
            {
                WorktreePoolMetadataStore.RemoveSlotIndexLock(_config.RepositoryRoot, mergePath, WorktreePoolConsts.MERGE_SLOT_NAME);
                await WorktreeGitCommandHelper.AbortPendingGitOperationsAsync(_processRunner, mergePath, cancellationToken, GitTimeout).ConfigureAwait(false);
                await _sanitizer.SanitizeBeforeSwitchAsync(mergePath, prevMeta.LastCommitHash, prevMeta.Dirty, [taskHeadHash, baseHeadHash], cancellationToken).ConfigureAwait(false);
                await WorktreeGitCommandHelper.RequireGitAsync(_processRunner, ["checkout", "--detach", "--force", branchName], mergePath, cancellationToken, GitTimeout).ConfigureAwait(false);
                await WorktreeGitCommandHelper.RequireGitAsync(_processRunner, ["reset", "--hard", taskHeadHash], mergePath, cancellationToken, GitTimeout).ConfigureAwait(false);
                await WorktreeGitCommandHelper.RequireGitAsync(_processRunner, ["clean", "-fd"], mergePath, cancellationToken, GitTimeout).ConfigureAwait(false);
                return mergePath;
            }
            catch
            {
                // 复用过程遭遇文件锁或 Git 状态损毁时，安全降级为删掉重建 _merge。
            }
        }

        await RebuildMergeWorktreeAsync(worktreeRoot, mergePath, branchName, cancellationToken).ConfigureAwait(false);
        return mergePath;
    }

    public async Task FinalizeMergeWorktreeAsync(bool mergeSucceeded, string? mergedCommitHash, CancellationToken cancellationToken)
    {
        string worktreeRoot = WorktreeGitCommandHelper.NormalizePath(_config.ResolveWorktreeRootPath());
        string mergePath = WorktreeGitCommandHelper.NormalizePath(Path.Combine(worktreeRoot, WorktreePoolConsts.MERGE_SLOT_NAME));
        if (!Directory.Exists(mergePath))
        {
            return;
        }

        try
        {
            await WorktreeGitCommandHelper.AbortPendingGitOperationsAsync(_processRunner, mergePath, cancellationToken, GitTimeout).ConfigureAwait(false);
            CommandExecutionResult symRef = await WorktreeGitCommandHelper
                .RunGitAsync(_processRunner, ["symbolic-ref", "--quiet", WorktreePoolConsts.DETACHED_HEAD_MARKER], mergePath, cancellationToken, GitTimeout)
                .ConfigureAwait(false);
            if (symRef.Succeeded)
            {
                await WorktreeGitCommandHelper
                    .RunGitAsync(_processRunner, ["checkout", "--detach", "--force", WorktreePoolConsts.DETACHED_HEAD_MARKER], mergePath, cancellationToken, GitTimeout)
                    .ConfigureAwait(false);
            }

            _sanitizer.CleanRuntimeArtifacts(mergePath);
            WorktreePoolSlotMetadata updated = _metadataStore.Read(worktreeRoot, WorktreePoolConsts.MERGE_SLOT_NAME);
            updated.SlotName = WorktreePoolConsts.MERGE_SLOT_NAME;
            updated.Quarantined = false;
            updated.LastUpdatedUtc = DateTimeOffset.UtcNow;
            if (mergeSucceeded && !string.IsNullOrWhiteSpace(mergedCommitHash))
            {
                updated.LastCommitHash = mergedCommitHash;
                updated.Dirty = false;
            }
            else
            {
                updated.Dirty = true;
            }
            _metadataStore.Write(worktreeRoot, updated);
        }
        catch
        {
            WorktreePoolSlotMetadata fallback = _metadataStore.Read(worktreeRoot, WorktreePoolConsts.MERGE_SLOT_NAME);
            fallback.SlotName = WorktreePoolConsts.MERGE_SLOT_NAME;
            fallback.Dirty = true;
            fallback.LastUpdatedUtc = DateTimeOffset.UtcNow;
            _metadataStore.Write(worktreeRoot, fallback);
        }
    }

    public Task<IReadOnlyList<OrphanWorktreeInfo>> ListOrphanWorktreesAsync(
        IReadOnlyDictionary<long, TaskItem> taskById,
        CancellationToken cancellationToken)
    {
        HashSet<string> occupiedPaths = _occupancyTracker.BuildOccupiedPathSetForOrphanScan(taskById);
        return _orphanService.ListOrphansAsync(taskById, occupiedPaths, GetMaxPoolSize(), cancellationToken);
    }

    public Task<int> CleanupOrphanWorktreesAsync(
        IReadOnlyList<OrphanWorktreeInfo> targets,
        bool deleteBranches,
        CancellationToken cancellationToken)
        => CleanupOrphanWorktreesAsync(targets, deleteBranches, taskById: null, cancellationToken);

    public Task<int> CleanupOrphanWorktreesAsync(
        IReadOnlyList<OrphanWorktreeInfo> targets,
        bool deleteBranches,
        IReadOnlyDictionary<long, TaskItem>? taskById,
        CancellationToken cancellationToken)
    {
        HashSet<string> occupiedPaths = taskById is not null
            ? _occupancyTracker.BuildOccupiedPathSetForOrphanScan(taskById)
            : _occupancyTracker.BuildOccupiedPathSet();
        return _orphanService.CleanupOrphansAsync(targets, deleteBranches, _occupancyTracker.UntrackLease, taskById, occupiedPaths, cancellationToken);
    }

    public Task<IReadOnlyList<string>> ListOrphanTaskBranchesAsync(
        IReadOnlyDictionary<long, TaskItem> taskById,
        CancellationToken cancellationToken)
    {
        return _orphanService.ListOrphanTaskBranchesAsync(taskById, cancellationToken);
    }

    public Task<int> CleanupOrphanTaskBranchesAsync(
        IReadOnlyDictionary<long, TaskItem> taskById,
        CancellationToken cancellationToken)
    {
        return _orphanService.CleanupOrphanTaskBranchesAsync(taskById, cancellationToken);
    }

    public Task<bool> DeleteTaskBranchIfNotCheckedOutAsync(
        string branchName,
        CancellationToken cancellationToken)
    {
        return _orphanService.DeleteTaskBranchIfNotCheckedOutAsync(branchName, cancellationToken);
    }

    private async Task<bool> TryPreparePoolSlotAsync(
        string worktreeRoot,
        string slotPath,
        string slotName,
        string branchName,
        string baseRef,
        string baseHeadHash,
        WorktreePoolSlotMetadata previousMeta,
        CancellationToken cancellationToken)
    {
        bool isValid = await WorktreeGitCommandHelper.IsValidGitWorktreeAsync(_processRunner, slotPath, cancellationToken, GitTimeout).ConfigureAwait(false);
        if (!isValid)
        {
            try
            {
                await WorktreeGitCommandHelper.RemoveWorktreePathUnsafeAsync(_processRunner, _config.RepositoryRoot, slotPath, cancellationToken, GitTimeout).ConfigureAwait(false);
                await WorktreeGitCommandHelper.RunGitAsync(_processRunner, ["worktree", "prune"], _config.RepositoryRoot, cancellationToken, GitTimeout).ConfigureAwait(false);
                await WorktreeGitCommandHelper.RequireGitAsync(_processRunner, ["worktree", "add", "-B", branchName, slotPath, baseRef], _config.RepositoryRoot, cancellationToken, GitTimeout).ConfigureAwait(false);
                _metadataStore.Write(worktreeRoot, new WorktreePoolSlotMetadata
                {
                    SlotName = slotName,
                    LastCommitHash = baseHeadHash,
                    Dirty = false,
                    Quarantined = false,
                    LastUpdatedUtc = DateTimeOffset.UtcNow
                });
                return true;
            }
            catch (Exception ex)
            {
                _metadataStore.MarkQuarantined(worktreeRoot, slotName, taskId: null, $"重建损坏槽位失败：{ex.Message}");
                return false;
            }
        }

        _metadataStore.Write(worktreeRoot, new WorktreePoolSlotMetadata
        {
            SlotName = slotName,
            LastCommitHash = previousMeta.LastCommitHash,
            Dirty = true,
            Quarantined = false,
            LastUpdatedUtc = DateTimeOffset.UtcNow
        });

        try
        {
            WorktreePoolMetadataStore.RemoveSlotIndexLock(_config.RepositoryRoot, slotPath, slotName);
            await WorktreeGitCommandHelper.AbortPendingGitOperationsAsync(_processRunner, slotPath, cancellationToken, GitTimeout).ConfigureAwait(false);
            await _sanitizer.SanitizeBeforeSwitchAsync(slotPath, previousMeta.LastCommitHash, previousMeta.Dirty, [baseHeadHash], cancellationToken).ConfigureAwait(false);
            await WorktreeGitCommandHelper.RunGitAsync(_processRunner, ["worktree", "prune"], _config.RepositoryRoot, cancellationToken, GitTimeout).ConfigureAwait(false);
            await WorktreeGitCommandHelper.RequireGitAsync(_processRunner, ["checkout", "--force", "-B", branchName, baseRef], slotPath, cancellationToken, GitTimeout).ConfigureAwait(false);
            await WorktreeGitCommandHelper.RequireGitAsync(_processRunner, ["reset", "--hard", baseRef], slotPath, cancellationToken, GitTimeout).ConfigureAwait(false);
            await WorktreeGitCommandHelper.RequireGitAsync(_processRunner, ["clean", "-fd"], slotPath, cancellationToken, GitTimeout).ConfigureAwait(false);

            _metadataStore.Write(worktreeRoot, new WorktreePoolSlotMetadata
            {
                SlotName = slotName,
                LastCommitHash = baseHeadHash,
                Dirty = false,
                Quarantined = false,
                LastUpdatedUtc = DateTimeOffset.UtcNow
            });
            return true;
        }
        catch (Exception ex)
        {
            _metadataStore.MarkQuarantined(worktreeRoot, slotName, taskId: null, ex.Message);
            return false;
        }
    }

    private async Task DestroyExcessPoolSlotAsync(
        string worktreeRoot,
        string targetPath,
        string slotName,
        string? branchName,
        bool deleteBranch,
        CancellationToken cancellationToken)
    {
        try
        {
            await WorktreeGitCommandHelper.RemoveWorktreePathUnsafeAsync(_processRunner, _config.RepositoryRoot, targetPath, cancellationToken, GitTimeout).ConfigureAwait(false);
            if (!Directory.Exists(targetPath))
            {
                _metadataStore.Delete(worktreeRoot, slotName);
            }
            else
            {
                _metadataStore.MarkQuarantined(worktreeRoot, slotName, taskId: null, "超容销毁槽位时目录仍存在（可能文件句柄被占用）");
            }
            await PruneAndOptionallyDeleteBranchAsync(branchName, deleteBranch, cancellationToken).ConfigureAwait(false);
        }
        catch (Exception ex)
        {
            _metadataStore.MarkQuarantined(worktreeRoot, slotName, taskId: null, $"超容清理失败：{ex.Message}");
        }
    }

    private async Task ReturnHealthyPoolSlotAsync(
        string worktreeRoot,
        string targetPath,
        string slotName,
        string? branchName,
        bool deleteBranch,
        CancellationToken cancellationToken)
    {
        WorktreePoolSlotMetadata meta = _metadataStore.Read(worktreeRoot, slotName);
        meta.Dirty = true;
        meta.LastUpdatedUtc = DateTimeOffset.UtcNow;
        _metadataStore.Write(worktreeRoot, meta);

        try
        {
            WorktreePoolMetadataStore.RemoveSlotIndexLock(_config.RepositoryRoot, targetPath, slotName);
            await WorktreeGitCommandHelper.AbortPendingGitOperationsAsync(_processRunner, targetPath, cancellationToken, GitTimeout).ConfigureAwait(false);

            CommandExecutionResult statusBefore = await WorktreeGitCommandHelper.RunGitAsync(_processRunner, ["status", "--porcelain"], targetPath, cancellationToken, GitTimeout).ConfigureAwait(false);
            bool workspaceHadUncommittedChanges = !statusBefore.Succeeded || !string.IsNullOrWhiteSpace(statusBefore.StandardOutput);
            string? headHash = await WorktreeGitCommandHelper.TryGetHeadHashAsync(_processRunner, targetPath, cancellationToken, GitTimeout).ConfigureAwait(false);

            await WorktreeGitCommandHelper.RequireGitAsync(_processRunner, ["checkout", "--detach", "--force", WorktreePoolConsts.DETACHED_HEAD_MARKER], targetPath, cancellationToken, GitTimeout).ConfigureAwait(false);
            await WorktreeGitCommandHelper.RequireGitAsync(_processRunner, ["reset", "--hard", WorktreePoolConsts.DETACHED_HEAD_MARKER], targetPath, cancellationToken, GitTimeout).ConfigureAwait(false);
            await WorktreeGitCommandHelper.RequireGitAsync(_processRunner, ["clean", "-fd"], targetPath, cancellationToken, GitTimeout).ConfigureAwait(false);
            _sanitizer.CleanRuntimeArtifacts(targetPath);

            _metadataStore.Write(worktreeRoot, new WorktreePoolSlotMetadata
            {
                SlotName = slotName,
                LastCommitHash = headHash,
                Dirty = workspaceHadUncommittedChanges,
                Quarantined = false,
                LastUpdatedUtc = DateTimeOffset.UtcNow
            });

            if (deleteBranch && !string.IsNullOrWhiteSpace(branchName))
            {
                await WorktreeGitCommandHelper.RunGitAsync(_processRunner, ["branch", "-D", branchName], _config.RepositoryRoot, cancellationToken, GitTimeout).ConfigureAwait(false);
            }
        }
        catch (Exception ex)
        {
            _metadataStore.MarkQuarantined(worktreeRoot, slotName, taskId: null, $"归还重置失败：{ex.Message}");
        }
    }

    private async Task PruneAndOptionallyDeleteBranchAsync(string? branchName, bool deleteBranch, CancellationToken cancellationToken)
    {
        await WorktreeGitCommandHelper.RunGitAsync(_processRunner, ["worktree", "prune"], _config.RepositoryRoot, cancellationToken, GitTimeout).ConfigureAwait(false);
        if (deleteBranch && !string.IsNullOrWhiteSpace(branchName))
        {
            await WorktreeGitCommandHelper.RunGitAsync(_processRunner, ["branch", "-D", branchName], _config.RepositoryRoot, cancellationToken, GitTimeout).ConfigureAwait(false);
        }
    }

    private async Task RebuildMergeWorktreeAsync(string worktreeRoot, string mergePath, string branchName, CancellationToken cancellationToken)
    {
        _metadataStore.Write(worktreeRoot, new WorktreePoolSlotMetadata
        {
            SlotName = WorktreePoolConsts.MERGE_SLOT_NAME,
            LastCommitHash = null,
            Dirty = true,
            Quarantined = false,
            LastUpdatedUtc = DateTimeOffset.UtcNow
        });

        if (Directory.Exists(mergePath))
        {
            await WorktreeGitCommandHelper.RemoveWorktreePathUnsafeAsync(_processRunner, _config.RepositoryRoot, mergePath, cancellationToken, GitTimeout).ConfigureAwait(false);
            if (Directory.Exists(mergePath))
            {
                string brokenBackup = Path.Combine(worktreeRoot, $"{WorktreePoolConsts.BROKEN_MERGE_FOLDER_PREFIX}{Guid.NewGuid():N}");
                Directory.Move(mergePath, brokenBackup);
            }
        }

        await WorktreeGitCommandHelper.RunGitAsync(_processRunner, ["worktree", "prune"], _config.RepositoryRoot, cancellationToken, GitTimeout).ConfigureAwait(false);
        CommandExecutionResult checkoutResult = await WorktreeGitCommandHelper
            .RunGitAsync(_processRunner, ["worktree", "add", "--detach", mergePath, branchName], _config.RepositoryRoot, cancellationToken, GitTimeout)
            .ConfigureAwait(false);
        if (!checkoutResult.Succeeded)
        {
            throw new InvalidOperationException($"创建独立合并 Worktree 失败：{checkoutResult.CombinedOutput}");
        }
    }

    private string EnsureWorktreeRootAndMetaDir()
    {
        string worktreeRoot = WorktreeGitCommandHelper.NormalizePath(_config.ResolveWorktreeRootPath());
        Directory.CreateDirectory(worktreeRoot);
        _metadataStore.EnsureMetadataRoot(worktreeRoot);
        return worktreeRoot;
    }

    private bool ShouldDestroyOnReleaseDueToCapacity(string worktreeRoot, string returningSlotPath)
    {
        int maxPoolSize = GetMaxPoolSize();
        HashSet<string> occupiedPaths = _occupancyTracker.BuildOccupiedPathSet();
        occupiedPaths.Remove(WorktreeGitCommandHelper.NormalizePath(returningSlotPath));

        int occupiedPoolCount = 0;
        int otherHealthyIdleCount = 0;

        foreach ((int _, string slotName, string slotPath) in EnumeratePoolSlots(worktreeRoot))
        {
            if (string.Equals(slotPath, returningSlotPath, StringComparison.OrdinalIgnoreCase))
            {
                continue;
            }

            if (occupiedPaths.Contains(slotPath))
            {
                occupiedPoolCount++;
                continue;
            }

            WorktreePoolSlotMetadata meta = _metadataStore.Read(worktreeRoot, slotName);
            if (!meta.Quarantined && File.Exists(Path.Combine(slotPath, WorktreePoolConsts.GIT_FILE_NAME)))
            {
                otherHealthyIdleCount++;
            }
        }

        return occupiedPoolCount + otherHealthyIdleCount + 1 > maxPoolSize;
    }

    private static List<(int Index, string SlotName, string FullPath)> EnumeratePoolSlots(string worktreeRoot)
    {
        List<(int Index, string SlotName, string FullPath)> slots = [];
        if (!Directory.Exists(worktreeRoot))
        {
            return slots;
        }

        foreach (string dir in Directory.GetDirectories(worktreeRoot))
        {
            string folderName = Path.GetFileName(dir);
            if (WorktreeGitCommandHelper.TryParsePoolSlotIndex(folderName, out int index))
            {
                slots.Add((index, folderName, WorktreeGitCommandHelper.NormalizePath(dir)));
            }
        }

        slots.Sort((a, b) => a.Index.CompareTo(b.Index));
        return slots;
    }

    private static int FindNextAvailableSlotIndex(string worktreeRoot, List<(int Index, string SlotName, string FullPath)> existingSlots)
    {
        HashSet<int> usedIndices = existingSlots.Select(s => s.Index).ToHashSet();
        int candidate = 0;
        while (usedIndices.Contains(candidate) ||
               Directory.Exists(Path.Combine(worktreeRoot, $"{WorktreePoolConsts.POOL_FOLDER_PREFIX}{candidate}")))
        {
            candidate++;
        }
        return candidate;
    }
}
