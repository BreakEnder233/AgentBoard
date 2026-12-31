using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;

namespace AgentBoard.Git.Services;

/// <summary>
/// 工作树占用事实源跟踪器：以数据库 TaskItem.WorktreePath 为唯一权威事实源（未终态任务与未归档分支交付任务），
/// 并保护 CreateTaskWorktreeAsync 锁外 SetupCommands 期间的未落盘瞬态租约。
/// </summary>
internal sealed class WorktreeOccupancyTracker
{
    private readonly TaskBoardService? _boardService;
    private readonly Func<IReadOnlyCollection<string>>? _occupiedWorktreePathsProvider;
    private readonly Lock _leaseTrackLock = new();
    private readonly Dictionary<string, long> _creatingSlotOwners = new(StringComparer.OrdinalIgnoreCase);
    private readonly Dictionary<string, long> _pendingOrUnboundLeases = new(StringComparer.OrdinalIgnoreCase);

    public WorktreeOccupancyTracker(
        TaskBoardService? boardService,
        Func<IReadOnlyCollection<string>>? occupiedWorktreePathsProvider)
    {
        _boardService = boardService;
        _occupiedWorktreePathsProvider = occupiedWorktreePathsProvider;
    }

    public static bool IsTaskHoldingWorktree(TaskItem task)
    {
        if (string.IsNullOrWhiteSpace(task.WorktreePath))
        {
            return false;
        }

        if (!TaskStateMachine.IsTerminal(task.Status))
        {
            return true;
        }

        return task.Status == Enum_TaskStatus.Done
               && string.IsNullOrWhiteSpace(task.MergedCommitHash)
               && !string.IsNullOrWhiteSpace(task.DeliveredBranchHash)
               && !task.IsArchived;
    }

    public HashSet<string> BuildOccupiedPathSet()
    {
        HashSet<string> occupied = new(StringComparer.OrdinalIgnoreCase);

        if (_occupiedWorktreePathsProvider is not null)
        {
            foreach (string path in _occupiedWorktreePathsProvider())
            {
                if (!string.IsNullOrWhiteSpace(path))
                {
                    occupied.Add(WorktreeGitCommandHelper.NormalizePath(path));
                }
            }
        }
        else if (_boardService is not null)
        {
            IReadOnlyList<TaskItem> allTasks = _boardService.ListTasks(new TaskFilterQuery { IncludeArchived = true });
            Dictionary<long, TaskItem> byId = new();
            foreach (TaskItem task in allTasks)
            {
                byId[task.Id] = task;
                if (IsTaskHoldingWorktree(task))
                {
                    occupied.Add(WorktreeGitCommandHelper.NormalizePath(task.WorktreePath!));
                }
            }
            PruneAndApplyPendingLeases(occupied, byId);
        }
        else
        {
            lock (_leaseTrackLock)
            {
                foreach (string path in _pendingOrUnboundLeases.Keys)
                {
                    occupied.Add(path);
                }
            }
        }

        lock (_leaseTrackLock)
        {
            foreach (string creatingPath in _creatingSlotOwners.Keys)
            {
                occupied.Add(creatingPath);
            }
        }

        return occupied;
    }

    public HashSet<string> BuildOccupiedPathSetForOrphanScan(IReadOnlyDictionary<long, TaskItem> taskById)
    {
        HashSet<string> occupied = BuildOccupiedPathSet();
        foreach (TaskItem task in taskById.Values)
        {
            if (IsTaskHoldingWorktree(task))
            {
                occupied.Add(WorktreeGitCommandHelper.NormalizePath(task.WorktreePath!));
            }
        }
        return occupied;
    }

    public string? TryFindOwnBoundPoolPath(long taskId, string worktreeRoot, HashSet<string> occupiedPaths)
    {
        if (_boardService is null)
        {
            return null;
        }

        TaskItem? task = _boardService.GetTaskDetail(taskId)?.Task;
        if (task is null || string.IsNullOrWhiteSpace(task.WorktreePath))
        {
            return null;
        }

        string candidate = WorktreeGitCommandHelper.NormalizePath(task.WorktreePath);
        if (!WorktreeGitCommandHelper.IsPoolSlotPath(worktreeRoot, candidate) || !Directory.Exists(candidate))
        {
            return null;
        }

        foreach (TaskItem other in _boardService.ListTasks(new TaskFilterQuery { IncludeArchived = true }))
        {
            if (other.Id != taskId &&
                IsTaskHoldingWorktree(other) &&
                string.Equals(WorktreeGitCommandHelper.NormalizePath(other.WorktreePath!), candidate, StringComparison.OrdinalIgnoreCase))
            {
                return null;
            }
        }

        occupiedPaths.Remove(candidate);
        return candidate;
    }

    public bool IsOccupiedByOtherTask(long currentTaskId, string targetPath)
    {
        string normalizedTarget = WorktreeGitCommandHelper.NormalizePath(targetPath);
        if (_boardService is not null)
        {
            foreach (TaskItem task in _boardService.ListTasks(new TaskFilterQuery { IncludeArchived = true }))
            {
                if (task.Id != currentTaskId &&
                    IsTaskHoldingWorktree(task) &&
                    string.Equals(WorktreeGitCommandHelper.NormalizePath(task.WorktreePath!), normalizedTarget, StringComparison.OrdinalIgnoreCase))
                {
                    return true;
                }
            }
        }

        lock (_leaseTrackLock)
        {
            if (_creatingSlotOwners.TryGetValue(normalizedTarget, out long creatingOwner) && creatingOwner != currentTaskId)
            {
                return true;
            }

            if (_pendingOrUnboundLeases.TryGetValue(normalizedTarget, out long ownerTaskId) && ownerTaskId != currentTaskId)
            {
                return true;
            }
        }

        return false;
    }

    public void TrackActiveLease(string slotPath, long taskId)
    {
        string normalized = WorktreeGitCommandHelper.NormalizePath(slotPath);
        lock (_leaseTrackLock)
        {
            _creatingSlotOwners[normalized] = taskId;
            _pendingOrUnboundLeases[normalized] = taskId;
        }
    }

    public void MarkLeaseSetupCompleted(string worktreePath)
    {
        string normalized = WorktreeGitCommandHelper.NormalizePath(worktreePath);
        lock (_leaseTrackLock)
        {
            _creatingSlotOwners.Remove(normalized);
        }
    }

    public void UntrackLease(string slotPath)
    {
        string normalized = WorktreeGitCommandHelper.NormalizePath(slotPath);
        lock (_leaseTrackLock)
        {
            _creatingSlotOwners.Remove(normalized);
            _pendingOrUnboundLeases.Remove(normalized);
        }
    }

    private void PruneAndApplyPendingLeases(HashSet<string> occupied, Dictionary<long, TaskItem> byId)
    {
        lock (_leaseTrackLock)
        {
            List<string> staleKeys = [];
            foreach (KeyValuePair<string, long> kvp in _pendingOrUnboundLeases)
            {
                bool canPrune = !_creatingSlotOwners.ContainsKey(kvp.Key) &&
                                byId.TryGetValue(kvp.Value, out TaskItem? task) &&
                                (TaskStateMachine.IsTerminal(task.Status) ||
                                 (!string.IsNullOrWhiteSpace(task.WorktreePath) &&
                                  string.Equals(
                                      WorktreeGitCommandHelper.NormalizePath(task.WorktreePath),
                                      kvp.Key,
                                      StringComparison.OrdinalIgnoreCase)));
                if (canPrune)
                {
                    staleKeys.Add(kvp.Key);
                }
                else
                {
                    occupied.Add(kvp.Key);
                }
            }

            foreach (string stale in staleKeys)
            {
                _pendingOrUnboundLeases.Remove(stale);
            }
        }
    }
}
