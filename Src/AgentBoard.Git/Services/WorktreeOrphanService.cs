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

    public async Task<int> CleanupOrphansAsync(
        IReadOnlyList<OrphanWorktreeInfo> targets,
        bool deleteBranches,
        Action<string> untrackLease,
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
            untrackLease(normalizedTarget);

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

            if (deleteBranches && !string.IsNullOrWhiteSpace(target.BranchName))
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

    private async Task InspectPoolSlotAsync(
        string worktreeRoot,
        string folderName,
        string fullPath,
        string? branchName,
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

        healthyIdlePoolSlots.Add((slotIndex, folderName, fullPath, branchName));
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
                Reason = reason
            });
        }
    }
}
