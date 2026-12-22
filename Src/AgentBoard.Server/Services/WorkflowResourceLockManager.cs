using AgentBoard.Core.Services;

namespace AgentBoard.Server.Services;

/// <summary>
/// 工作流跨仓宿主互斥资源锁持有者元数据（如 GPU、仿真端口、共享构建锁）。
/// </summary>
public sealed record WorkflowResourceLockOwner(
    string ResourceKey,
    string RepoId,
    long TaskId,
    string RunId,
    string ExecutionId,
    DateTimeOffset AcquiredAtUtc);

/// <summary>
/// 零死锁跨仓单例宿主资源锁管理器：
/// - 由 <see cref="BoardRepositoryManager"/> 持有并跨仓注入全部 <see cref="BoardRepositoryContext"/>；
/// - 严格遵循全局固定锁序 <c>L_inplace → L_res</c>；
/// - 内部锁仅为纯内存叶锁（锁内零外部回调/零 I/O），所有释锁通知均在锁外经共享
///   <see cref="BoardChangeNotifier"/> 广播 <c>workflow_resource_lock_released:{key}</c> 唤醒跨仓调度器。
/// </summary>
public sealed class WorkflowResourceLockManager
{
    private readonly Lock _syncRoot = new();
    private readonly Dictionary<string, WorkflowResourceLockOwner> _holders = new(StringComparer.OrdinalIgnoreCase);
    private readonly BoardChangeNotifier? _notifier;

    public WorkflowResourceLockManager(BoardChangeNotifier? notifier = null)
    {
        _notifier = notifier;
    }

    public static string? NormalizeKey(string? rawKey)
    {
        if (string.IsNullOrWhiteSpace(rawKey))
        {
            return null;
        }

        return rawKey.Trim();
    }

    /// <summary>
    /// 步级非阻塞尝试占锁：同一 <c>(RunId, ExecutionId)</c> 重入严格幂等返回 true；
    /// 已被其他执行记录占用时立即返回 false 并通过 <paramref name="owner"/> 返回当前持有者。
    /// </summary>
    public bool TryAcquire(
        string? resourceKey,
        string repoId,
        long taskId,
        string runId,
        string executionId,
        out WorkflowResourceLockOwner? owner)
    {
        string? normalizedKey = NormalizeKey(resourceKey);
        if (normalizedKey is null)
        {
            owner = null;
            return true;
        }

        string effectiveRepoId = string.IsNullOrWhiteSpace(repoId) ? "default" : repoId.Trim();
        string effectiveRunId = runId?.Trim() ?? string.Empty;
        string effectiveExecId = executionId?.Trim() ?? string.Empty;

        lock (_syncRoot)
        {
            if (_holders.TryGetValue(normalizedKey, out WorkflowResourceLockOwner? current))
            {
                if (string.Equals(current.RunId, effectiveRunId, StringComparison.Ordinal)
                    && string.Equals(current.ExecutionId, effectiveExecId, StringComparison.Ordinal))
                {
                    owner = current;
                    return true;
                }

                owner = current;
                return false;
            }

            WorkflowResourceLockOwner acquired = new(
                normalizedKey,
                effectiveRepoId,
                taskId,
                effectiveRunId,
                effectiveExecId,
                DateTimeOffset.UtcNow);
            _holders[normalizedKey] = acquired;
            owner = acquired;
            return true;
        }
    }

    /// <summary>
    /// 只读探测指定资源锁当前是否可被目标运行/执行获取（同 <c>(RunId, ExecutionId)</c> 视为可用）。
    /// </summary>
    public bool IsAvailableFor(
        string? resourceKey,
        string? runId,
        string? executionId,
        out WorkflowResourceLockOwner? holder)
    {
        string? normalizedKey = NormalizeKey(resourceKey);
        if (normalizedKey is null)
        {
            holder = null;
            return true;
        }

        lock (_syncRoot)
        {
            if (!_holders.TryGetValue(normalizedKey, out WorkflowResourceLockOwner? current))
            {
                holder = null;
                return true;
            }

            if (!string.IsNullOrWhiteSpace(runId)
                && !string.IsNullOrWhiteSpace(executionId)
                && string.Equals(current.RunId, runId.Trim(), StringComparison.Ordinal)
                && string.Equals(current.ExecutionId, executionId.Trim(), StringComparison.Ordinal))
            {
                holder = current;
                return true;
            }

            holder = current;
            return false;
        }
    }

    public bool TryGetHolder(string? resourceKey, out WorkflowResourceLockOwner? holder)
    {
        string? normalizedKey = NormalizeKey(resourceKey);
        if (normalizedKey is null)
        {
            holder = null;
            return false;
        }

        lock (_syncRoot)
        {
            return _holders.TryGetValue(normalizedKey, out holder);
        }
    }

    public bool ReleaseByExecution(string? runId, string? executionId)
    {
        if (string.IsNullOrWhiteSpace(runId) || string.IsNullOrWhiteSpace(executionId))
        {
            return false;
        }

        string trimmedRun = runId.Trim();
        string trimmedExec = executionId.Trim();
        List<string> releasedKeys = [];

        lock (_syncRoot)
        {
            foreach ((string key, WorkflowResourceLockOwner owner) in _holders)
            {
                if (string.Equals(owner.RunId, trimmedRun, StringComparison.Ordinal)
                    && string.Equals(owner.ExecutionId, trimmedExec, StringComparison.Ordinal))
                {
                    releasedKeys.Add(key);
                }
            }

            foreach (string key in releasedKeys)
            {
                _holders.Remove(key);
            }
        }

        NotifyReleasedOutsideLock(releasedKeys);
        return releasedKeys.Count > 0;
    }

    public int ReleaseAllForRun(string? runId)
    {
        if (string.IsNullOrWhiteSpace(runId))
        {
            return 0;
        }

        string trimmedRun = runId.Trim();
        List<string> releasedKeys = [];

        lock (_syncRoot)
        {
            foreach ((string key, WorkflowResourceLockOwner owner) in _holders)
            {
                if (string.Equals(owner.RunId, trimmedRun, StringComparison.Ordinal))
                {
                    releasedKeys.Add(key);
                }
            }

            foreach (string key in releasedKeys)
            {
                _holders.Remove(key);
            }
        }

        NotifyReleasedOutsideLock(releasedKeys);
        return releasedKeys.Count;
    }

    public int ReleaseAllForTask(string? repoId, long taskId)
    {
        string effectiveRepoId = string.IsNullOrWhiteSpace(repoId) ? "default" : repoId.Trim();
        List<string> releasedKeys = [];

        lock (_syncRoot)
        {
            foreach ((string key, WorkflowResourceLockOwner owner) in _holders)
            {
                if (owner.TaskId == taskId
                    && string.Equals(owner.RepoId, effectiveRepoId, StringComparison.OrdinalIgnoreCase))
                {
                    releasedKeys.Add(key);
                }
            }

            foreach (string key in releasedKeys)
            {
                _holders.Remove(key);
            }
        }

        NotifyReleasedOutsideLock(releasedKeys);
        return releasedKeys.Count;
    }

    public int ReleaseAllForRepo(string? repoId)
    {
        if (string.IsNullOrWhiteSpace(repoId))
        {
            return 0;
        }

        string trimmedRepo = repoId.Trim();
        List<string> releasedKeys = [];

        lock (_syncRoot)
        {
            foreach ((string key, WorkflowResourceLockOwner owner) in _holders)
            {
                if (string.Equals(owner.RepoId, trimmedRepo, StringComparison.OrdinalIgnoreCase))
                {
                    releasedKeys.Add(key);
                }
            }

            foreach (string key in releasedKeys)
            {
                _holders.Remove(key);
            }
        }

        NotifyReleasedOutsideLock(releasedKeys);
        return releasedKeys.Count;
    }

    public IReadOnlyList<WorkflowResourceLockOwner> Snapshot()
    {
        lock (_syncRoot)
        {
            return _holders.Values.ToList();
        }
    }

    private void NotifyReleasedOutsideLock(List<string> releasedKeys)
    {
        if (_notifier is null || releasedKeys.Count == 0)
        {
            return;
        }

        foreach (string key in releasedKeys)
        {
            _notifier.NotifyChanged($"workflow_resource_lock_released:{key}");
        }
    }
}
