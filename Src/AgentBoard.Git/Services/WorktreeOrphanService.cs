using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Vcs;

namespace AgentBoard.Git.Services;

/// <summary>
/// 孤儿工作树巡检与清理服务：区分保护活跃池槽位与有效闲置池槽，
/// 精准识别隔离态、损坏、超容池槽以及历史遗留 t-* 目录并安全清理。
/// </summary>
internal sealed class WorktreeOrphanService
{
    private readonly BoardProjectConfig _config;
    private readonly IProcessRunner _processRunner;
    private readonly WorktreePoolMetadataStore _metadataStore;
    private readonly ITestSlotCoordinator? _testSlotCoordinator;

    private TimeSpan GitTimeout => ProcessTimeoutHelper.Resolve(_config.GitCommandTimeoutSeconds);

    public WorktreeOrphanService(
        BoardProjectConfig config,
        IProcessRunner processRunner,
        WorktreePoolMetadataStore metadataStore,
        ITestSlotCoordinator? testSlotCoordinator)
    {
        _config = config;
        _processRunner = processRunner;
        _metadataStore = metadataStore;
        _testSlotCoordinator = testSlotCoordinator;
    }

    public async Task<IReadOnlyList<OrphanWorktreeInfo>> ListOrphansAsync(
        IReadOnlyDictionary<long, TaskItem> taskById,
        HashSet<string> occupiedPaths,
        int maxPoolSize,
        CancellationToken cancellationToken)
    {
        List<OrphanWorktreeInfo> orphans = [];
        string worktreeRoot = _config.ResolveWorktreeRootPath();
        if (!Directory.Exists(worktreeRoot))
        {
            return orphans;
        }

        string normalizedRoot = WorktreeGitCommandHelper.NormalizePath(worktreeRoot);
        Dictionary<string, string?> branchByPath = await WorktreeGitCommandHelper
            .LoadRegisteredWorktreeBranchesAsync(_processRunner, _config.RepositoryRoot, cancellationToken, GitTimeout)
            .ConfigureAwait(false);

        int occupiedPoolCount = 0;
        List<(int Index, string SlotName, string FullPath, string? BranchName)> healthyIdlePoolSlots = [];

        foreach (string dir in Directory.GetDirectories(normalizedRoot))
        {
            string folderName = Path.GetFileName(dir);
            if (string.Equals(folderName, GitConsts.MERGE_WORKTREE_FOLDER, StringComparison.OrdinalIgnoreCase) ||
                string.Equals(folderName, WorktreePoolConsts.POOL_META_FOLDER, StringComparison.OrdinalIgnoreCase))
            {
                continue;
            }

            string fullPath = WorktreeGitCommandHelper.NormalizePath(dir);
            if (RepositorySizeProber.IsSameOrAncestorPath(fullPath, _config.RepositoryRoot))
            {
                continue;
            }
            branchByPath.TryGetValue(fullPath, out string? branchName);

            if (folderName.StartsWith(WorktreePoolConsts.POOL_FOLDER_PREFIX, StringComparison.OrdinalIgnoreCase))
            {
                await InspectPoolSlotAsync(
                    normalizedRoot,
                    folderName,
                    fullPath,
                    branchName,
                    taskById,
                    occupiedPaths,
                    branchByPath,
                    orphans,
                    healthyIdlePoolSlots,
                    () => occupiedPoolCount++,
                    cancellationToken).ConfigureAwait(false);
                continue;
            }

            if (folderName.StartsWith(WorktreePoolConsts.BROKEN_MERGE_FOLDER_PREFIX, StringComparison.OrdinalIgnoreCase))
            {
                orphans.Add(new OrphanWorktreeInfo
                {
                    WorktreePath = fullPath,
                    BranchName = branchName,
                    Reason = "残留的损坏合并工作树备份目录"
                });
                continue;
            }

            if (folderName.StartsWith(BoardCoreConsts.WORKTREE_FOLDER_PREFIX, StringComparison.OrdinalIgnoreCase))
            {
                AddLegacyTaskOrphan(orphans, folderName, fullPath, branchName, taskById);
            }
        }

        int allowedIdleCount = Math.Max(0, maxPoolSize - occupiedPoolCount);
        foreach ((int _, string slotName, string fullPath, string? branchName) in healthyIdlePoolSlots
                     .OrderBy(item => item.Index)
                     .Skip(allowedIdleCount))
        {
            orphans.Add(new OrphanWorktreeInfo
            {
                WorktreePath = fullPath,
                BranchName = branchName,
                Reason = $"闲置池槽位 {slotName} 超出池容量上限（上限 {maxPoolSize}）"
            });
        }

        return orphans
            .OrderBy(o => o.ParsedTaskId ?? long.MaxValue)
            .ThenBy(o => o.WorktreePath, StringComparer.OrdinalIgnoreCase)
            .ToList();
    }

    public Task<int> CleanupOrphansAsync(
        IReadOnlyList<OrphanWorktreeInfo> targets,
        bool deleteBranches,
        Action<string> untrackLease,
        CancellationToken cancellationToken)
        => CleanupOrphansAsync(targets, deleteBranches, untrackLease, taskById: null, occupiedPaths: null, cancellationToken);

    public Task<int> CleanupOrphansAsync(
        IReadOnlyList<OrphanWorktreeInfo> targets,
        bool deleteBranches,
        Action<string> untrackLease,
        IReadOnlyDictionary<long, TaskItem>? taskById,
        CancellationToken cancellationToken)
        => CleanupOrphansAsync(targets, deleteBranches, untrackLease, taskById, occupiedPaths: null, cancellationToken);

    public async Task<int> CleanupOrphansAsync(
        IReadOnlyList<OrphanWorktreeInfo> targets,
        bool deleteBranches,
        Action<string> untrackLease,
        IReadOnlyDictionary<long, TaskItem>? taskById,
        HashSet<string>? occupiedPaths,
        CancellationToken cancellationToken)
    {
        string worktreeRoot = WorktreeGitCommandHelper.NormalizePath(_config.ResolveWorktreeRootPath());
        int cleaned = 0;

        foreach (OrphanWorktreeInfo target in targets)
        {
            string normalizedTarget = WorktreeGitCommandHelper.NormalizePath(target.WorktreePath);
            if (RepositorySizeProber.IsSameOrAncestorPath(normalizedTarget, _config.RepositoryRoot))
            {
                continue;
            }

            // 锁内二次复核占用集与活跃测试槽位：防止 ListOrphans -> CleanupOrphans 间隙内被并发派发认领的槽位遭误删。
            if (IsTargetProtectedInCleanup(worktreeRoot, normalizedTarget, target, occupiedPaths))
            {
                continue;
            }

            untrackLease(normalizedTarget);

            if (target.ResetPoolSlotToDetached &&
                Directory.Exists(normalizedTarget) &&
                WorktreeGitCommandHelper.IsPoolSlotPath(worktreeRoot, normalizedTarget))
            {
                string slotName = Path.GetFileName(normalizedTarget);
                bool resetSucceeded = await TryResetPoolSlotToDetachedAsync(
                    worktreeRoot,
                    normalizedTarget,
                    slotName,
                    cancellationToken).ConfigureAwait(false);
                if (resetSucceeded)
                {
                    cleaned++;
                }
            }
            else
            {
                if (Directory.Exists(normalizedTarget))
                {
                    await WorktreeGitCommandHelper
                        .RemoveWorktreePathUnsafeAsync(_processRunner, _config.RepositoryRoot, normalizedTarget, cancellationToken, GitTimeout)
                        .ConfigureAwait(false);
                    if (!Directory.Exists(normalizedTarget))
                    {
                        cleaned++;
                    }
                }

                if (!Directory.Exists(normalizedTarget) && WorktreeGitCommandHelper.IsPoolSlotPath(worktreeRoot, normalizedTarget))
                {
                    _metadataStore.Delete(worktreeRoot, Path.GetFileName(normalizedTarget));
                }
            }

            if (deleteBranches &&
                !string.IsNullOrWhiteSpace(target.BranchName) &&
                !target.ProtectUnmergedBranch &&
                await CanSafelyDeleteTaskBranchAsync(target.BranchName, taskById, cancellationToken).ConfigureAwait(false))
            {
                await WorktreeGitCommandHelper
                    .RunGitAsync(_processRunner, ["branch", "-D", target.BranchName], _config.RepositoryRoot, cancellationToken, GitTimeout)
                    .ConfigureAwait(false);
            }
        }

        await WorktreeGitCommandHelper
            .RunGitAsync(_processRunner, ["worktree", "prune"], _config.RepositoryRoot, cancellationToken, GitTimeout)
            .ConfigureAwait(false);
        return cleaned;
    }

    private bool IsTargetProtectedInCleanup(
        string worktreeRoot,
        string normalizedTarget,
        OrphanWorktreeInfo target,
        HashSet<string>? occupiedPaths)
    {
        if (occupiedPaths is not null && occupiedPaths.Contains(normalizedTarget))
        {
            return true;
        }

        if (target.ParsedTaskId.HasValue &&
            _testSlotCoordinator?.HasActiveOrQueuedRunForTask(target.ParsedTaskId.Value) == true)
        {
            return true;
        }

        if (!string.IsNullOrWhiteSpace(target.BranchName) &&
            TryParseTaskIdFromBranch(target.BranchName, out long branchTaskId) &&
            _testSlotCoordinator?.HasActiveOrQueuedRunForTask(branchTaskId) == true)
        {
            return true;
        }

        if (WorktreeGitCommandHelper.IsPoolSlotPath(worktreeRoot, normalizedTarget))
        {
            WorktreePoolSlotMetadata meta = _metadataStore.Read(worktreeRoot, Path.GetFileName(normalizedTarget));
            if (meta.Quarantined &&
                meta.QuarantinedTaskId.HasValue &&
                _testSlotCoordinator?.HasActiveOrQueuedRunForTask(meta.QuarantinedTaskId.Value) == true)
            {
                return true;
            }
        }

        return false;
    }

    /// <summary>
    /// 列出无活跃工单且已确认可安全删除的孤儿 <c>task/t-*</c> 本地分支（已合入主干或已撤销）。
    /// 红线：严禁列出或删除尚未合入主干的分支交付成果或活跃工单分支。
    /// </summary>
    public async Task<IReadOnlyList<string>> ListOrphanTaskBranchesAsync(
        IReadOnlyDictionary<long, TaskItem> taskById,
        CancellationToken cancellationToken)
    {
        CommandExecutionResult refsRes = await WorktreeGitCommandHelper
            .RunGitAsync(
                _processRunner,
                ["for-each-ref", "--format=%(refname:short)", $"refs/heads/{BoardCoreConsts.TASK_BRANCH_PREFIX}*"],
                _config.RepositoryRoot,
                cancellationToken,
                GitTimeout)
            .ConfigureAwait(false);
        if (!refsRes.Succeeded || string.IsNullOrWhiteSpace(refsRes.StandardOutput))
        {
            return [];
        }

        Dictionary<string, string?> branchByPath = await WorktreeGitCommandHelper
            .LoadRegisteredWorktreeBranchesAsync(_processRunner, _config.RepositoryRoot, cancellationToken, GitTimeout)
            .ConfigureAwait(false);
        HashSet<string> checkedOutBranches = branchByPath.Values
            .Where(static b => !string.IsNullOrWhiteSpace(b))
            .Select(static b => b!.Trim())
            .ToHashSet(StringComparer.OrdinalIgnoreCase);

        List<string> candidates = [];
        foreach (string rawLine in refsRes.StandardOutput.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
        {
            string branch = rawLine.Trim();
            if (string.IsNullOrEmpty(branch) || checkedOutBranches.Contains(branch))
            {
                continue;
            }

            if (await CanSafelyDeleteTaskBranchAsync(branch, taskById, cancellationToken).ConfigureAwait(false))
            {
                candidates.Add(branch);
            }
        }

        return candidates.OrderBy(b => b, StringComparer.OrdinalIgnoreCase).ToList();
    }

    public async Task<int> CleanupOrphanTaskBranchesAsync(
        IReadOnlyDictionary<long, TaskItem> taskById,
        CancellationToken cancellationToken)
    {
        IReadOnlyList<string> orphanBranches = await ListOrphanTaskBranchesAsync(taskById, cancellationToken).ConfigureAwait(false);
        int deleted = 0;
        foreach (string branch in orphanBranches)
        {
            CommandExecutionResult delRes = await WorktreeGitCommandHelper
                .RunGitAsync(_processRunner, ["branch", "-D", branch], _config.RepositoryRoot, cancellationToken, GitTimeout)
                .ConfigureAwait(false);
            if (delRes.Succeeded)
            {
                deleted++;
            }
        }

        return deleted;
    }

    public async Task<bool> DeleteTaskBranchIfNotCheckedOutAsync(
        string branchName,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(branchName) ||
            !branchName.StartsWith(BoardCoreConsts.TASK_BRANCH_PREFIX, StringComparison.Ordinal))
        {
            return false;
        }

        string trimmed = branchName.Trim();
        Dictionary<string, string?> branchByPath = await WorktreeGitCommandHelper
            .LoadRegisteredWorktreeBranchesAsync(_processRunner, _config.RepositoryRoot, cancellationToken, GitTimeout)
            .ConfigureAwait(false);
        if (branchByPath.Values.Any(b => string.Equals(b?.Trim(), trimmed, StringComparison.OrdinalIgnoreCase)))
        {
            return false;
        }

        CommandExecutionResult delRes = await WorktreeGitCommandHelper
            .RunGitAsync(_processRunner, ["branch", "-D", trimmed], _config.RepositoryRoot, cancellationToken, GitTimeout)
            .ConfigureAwait(false);
        return delRes.Succeeded;
    }

    private async Task<bool> TryResetPoolSlotToDetachedAsync(
        string worktreeRoot,
        string slotPath,
        string slotName,
        CancellationToken cancellationToken)
    {
        try
        {
            WorktreePoolMetadataStore.RemoveSlotIndexLock(_config.RepositoryRoot, slotPath, slotName);
            await WorktreeGitCommandHelper
                .AbortPendingGitOperationsAsync(_processRunner, slotPath, cancellationToken, GitTimeout)
                .ConfigureAwait(false);
            await WorktreeGitCommandHelper
                .RequireGitAsync(_processRunner, ["checkout", "--detach", "--force", WorktreePoolConsts.DETACHED_HEAD_MARKER], slotPath, cancellationToken, GitTimeout)
                .ConfigureAwait(false);
            await WorktreeGitCommandHelper
                .RequireGitAsync(_processRunner, ["reset", "--hard", WorktreePoolConsts.DETACHED_HEAD_MARKER], slotPath, cancellationToken, GitTimeout)
                .ConfigureAwait(false);
            await WorktreeGitCommandHelper
                .RequireGitAsync(_processRunner, ["clean", "-fd"], slotPath, cancellationToken, GitTimeout)
                .ConfigureAwait(false);
            string? headHash = await WorktreeGitCommandHelper
                .TryGetHeadHashAsync(_processRunner, slotPath, cancellationToken, GitTimeout)
                .ConfigureAwait(false);
            _metadataStore.Write(worktreeRoot, new WorktreePoolSlotMetadata
            {
                SlotName = slotName,
                LastCommitHash = headHash,
                Dirty = false,
                Quarantined = false,
                LastUpdatedUtc = DateTimeOffset.UtcNow
            });
            return true;
        }
        catch (Exception ex)
        {
            _metadataStore.MarkQuarantined(worktreeRoot, slotName, taskId: null, $"回收残留分支槽位重置失败：{ex.Message}");
            return false;
        }
    }

    private async Task<bool> CanSafelyDeleteTaskBranchAsync(
        string branchName,
        IReadOnlyDictionary<long, TaskItem>? taskById,
        CancellationToken cancellationToken)
    {
        if (!branchName.StartsWith(BoardCoreConsts.TASK_BRANCH_PREFIX, StringComparison.Ordinal))
        {
            return false;
        }

        if (TryParseTaskIdFromBranch(branchName, out long parsedTaskId) &&
            taskById is not null &&
            taskById.TryGetValue(parsedTaskId, out TaskItem? task))
        {
            if (!TaskStateMachine.IsTerminal(task.Status))
            {
                return false;
            }

            if (task.Status == Enum_TaskStatus.Cancelled)
            {
                return true;
            }

            if (IsUnmergedBranchDelivery(task))
            {
                // 严格红线：绝不删除尚未合入主干的分支交付成果。
                return false;
            }

            if (task.Status == Enum_TaskStatus.Done && !string.IsNullOrWhiteSpace(task.MergedCommitHash))
            {
                return true;
            }
        }

        // 无工单记录或无 MergedCommitHash 时，仅当分支提交已完全合入基线主干才允许删除。
        return await IsBranchMergedIntoBaseAsync(branchName, cancellationToken).ConfigureAwait(false);
    }

    private async Task<bool> IsBranchMergedIntoBaseAsync(string branchName, CancellationToken cancellationToken)
    {
        string baseBranch = string.IsNullOrWhiteSpace(_config.BaseBranch)
            ? BoardCoreConsts.DEFAULT_BASE_BRANCH
            : _config.BaseBranch.Trim();

        CommandExecutionResult localAncestor = await WorktreeGitCommandHelper
            .RunGitAsync(_processRunner, ["merge-base", "--is-ancestor", branchName, baseBranch], _config.RepositoryRoot, cancellationToken, GitTimeout)
            .ConfigureAwait(false);
        if (localAncestor.Succeeded)
        {
            return true;
        }

        if (!string.IsNullOrWhiteSpace(_config.RemoteName))
        {
            CommandExecutionResult remoteAncestor = await WorktreeGitCommandHelper
                .RunGitAsync(_processRunner, ["merge-base", "--is-ancestor", branchName, $"{_config.RemoteName}/{baseBranch}"], _config.RepositoryRoot, cancellationToken, GitTimeout)
                .ConfigureAwait(false);
            if (remoteAncestor.Succeeded)
            {
                return true;
            }
        }

        return false;
    }

    private async Task InspectPoolSlotAsync(
        string worktreeRoot,
        string folderName,
        string fullPath,
        string? branchName,
        IReadOnlyDictionary<long, TaskItem> taskById,
        HashSet<string> occupiedPaths,
        Dictionary<string, string?> branchByPath,
        List<OrphanWorktreeInfo> orphans,
        List<(int Index, string SlotName, string FullPath, string? BranchName)> healthyIdlePoolSlots,
        Action incrementOccupiedCount,
        CancellationToken cancellationToken)
    {
        if (occupiedPaths.Contains(fullPath))
        {
            incrementOccupiedCount();
            return;
        }

        if (!WorktreeGitCommandHelper.TryParsePoolSlotIndex(folderName, out int slotIndex))
        {
            orphans.Add(new OrphanWorktreeInfo
            {
                WorktreePath = fullPath,
                BranchName = branchName,
                Reason = $"池槽位目录名 {folderName} 格式无效"
            });
            return;
        }

        WorktreePoolSlotMetadata meta = _metadataStore.Read(worktreeRoot, folderName);
        if (meta.Quarantined)
        {
            if (meta.QuarantinedTaskId.HasValue &&
                _testSlotCoordinator?.HasActiveOrQueuedRunForTask(meta.QuarantinedTaskId.Value) == true)
            {
                return;
            }

            string reasonDetail = string.IsNullOrWhiteSpace(meta.QuarantineReason)
                ? "文件锁或重置异常"
                : meta.QuarantineReason;
            orphans.Add(new OrphanWorktreeInfo
            {
                WorktreePath = fullPath,
                BranchName = branchName,
                Reason = $"池槽位 {folderName} 处于隔离态（{reasonDetail}）"
            });
            return;
        }

        bool isValid = await WorktreeGitCommandHelper
                           .IsValidGitWorktreeAsync(_processRunner, fullPath, cancellationToken, GitTimeout)
                           .ConfigureAwait(false)
                       && branchByPath.ContainsKey(fullPath);
        if (!isValid)
        {
            orphans.Add(new OrphanWorktreeInfo
            {
                WorktreePath = fullPath,
                BranchName = branchName,
                Reason = $"池槽位 {folderName} 的 .git 状态已损坏或未注册"
            });
            return;
        }

        // 盲区补齐：未隔离、未占用但仍检出在已终态/已归档/不存在工单 task/t-* 分支上的 pool-* 槽位，归类为可回收孤儿（归还至 detached HEAD）。
        if (!string.IsNullOrWhiteSpace(branchName) && TryParseTaskIdFromBranch(branchName, out long branchTaskId))
        {
            if (_testSlotCoordinator?.HasActiveOrQueuedRunForTask(branchTaskId) == true)
            {
                incrementOccupiedCount();
                return;
            }

            bool hasTask = taskById.TryGetValue(branchTaskId, out TaskItem? branchTask);
            if (!hasTask || branchTask!.IsArchived || TaskStateMachine.IsTerminal(branchTask.Status))
            {
                bool protectUnmerged = IsUnmergedBranchDelivery(branchTask);
                string statusDesc = !hasTask
                    ? "已不存在于当前看板数据库"
                    : branchTask!.IsArchived
                        ? $"已归档（{branchTask.Status}）"
                        : $"已终态（{branchTask.Status}）";
                orphans.Add(new OrphanWorktreeInfo
                {
                    WorktreePath = fullPath,
                    BranchName = branchName,
                    ParsedTaskId = branchTaskId,
                    ResetPoolSlotToDetached = true,
                    ProtectUnmergedBranch = protectUnmerged,
                    Reason = $"池槽位 {folderName} 仍检出在{statusDesc}工单 #{branchTaskId} 的分支 {branchName}（可归还至 detached HEAD）"
                });
                return;
            }
        }

        healthyIdlePoolSlots.Add((slotIndex, folderName, fullPath, branchName));
    }

    internal static bool IsUnmergedBranchDelivery(TaskItem? task)
    {
        if (task is null || task.Status != Enum_TaskStatus.Done)
        {
            return false;
        }

        if (!string.IsNullOrWhiteSpace(task.MergedCommitHash))
        {
            return false;
        }

        return !task.AutoMerge || !string.IsNullOrWhiteSpace(task.DeliveredBranchHash);
    }

    private static bool TryParseTaskIdFromBranch(string branchName, out long taskId)
    {
        taskId = 0;
        if (!branchName.StartsWith(BoardCoreConsts.TASK_BRANCH_PREFIX, StringComparison.Ordinal))
        {
            return false;
        }

        string suffix = branchName[BoardCoreConsts.TASK_BRANCH_PREFIX.Length..];
        return long.TryParse(suffix, out taskId) && taskId > 0;
    }

    private static void AddLegacyTaskOrphan(
        List<OrphanWorktreeInfo> orphans,
        string folderName,
        string fullPath,
        string? branchName,
        IReadOnlyDictionary<long, TaskItem> taskById)
    {
        string idPart = folderName[BoardCoreConsts.WORKTREE_FOLDER_PREFIX.Length..];
        long? parsedTaskId = long.TryParse(idPart, out long tid) ? tid : null;
        if (!parsedTaskId.HasValue)
        {
            orphans.Add(new OrphanWorktreeInfo
            {
                WorktreePath = fullPath,
                BranchName = branchName,
                Reason = "目录名不对应有效工单编号"
            });
            return;
        }

        if (!taskById.TryGetValue(parsedTaskId.Value, out TaskItem? task))
        {
            orphans.Add(new OrphanWorktreeInfo
            {
                WorktreePath = fullPath,
                BranchName = branchName ?? $"{BoardCoreConsts.TASK_BRANCH_PREFIX}{parsedTaskId.Value}",
                ParsedTaskId = parsedTaskId.Value,
                Reason = $"对应工单 #{parsedTaskId.Value} 已不存在于当前看板数据库"
            });
            return;
        }

        if (TaskStateMachine.IsTerminal(task.Status))
        {
            string reason = task.Status == Enum_TaskStatus.Cancelled
                ? $"工单 #{task.Id} 已撤销但残留工作树"
                : !task.AutoMerge && !string.IsNullOrWhiteSpace(task.DeliveredBranchHash)
                    ? $"工单 #{task.Id} 为分支交付模式（验收完后可清理）"
                    : $"工单 #{task.Id} 已完成合入但残留工作树";

            orphans.Add(new OrphanWorktreeInfo
            {
                WorktreePath = fullPath,
                BranchName = branchName ?? task.BranchName,
                ParsedTaskId = task.Id,
                ProtectUnmergedBranch = IsUnmergedBranchDelivery(task),
                Reason = reason
            });
        }
    }
}
