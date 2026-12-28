namespace AgentBoard.Core.Services;

/// <summary>
/// 纯内存叶级原地只读租约注册表：
/// - 挂于 <c>BoardRepositoryContext</c>（并关联至 <see cref="TaskBoardService"/>）；
/// - 严格遵循全局单向锁序：<c>_inPlaceAcquireGate → TaskBoardService._mutationLock → InPlaceReadLeaseRegistry._sync → WorkflowResourceLockManager._syncRoot</c>；
/// - 内部 <c>_sync</c> 锁内零外部回调、零 SQLite I/O；末位读租约释放后在锁外通过 <see cref="BoardChangeNotifier"/>
///   广播 <c>inplace_read_lease_released</c> 唤醒排队中的原地写工单；
/// - 纯内存态，服务重启零残留。
/// </summary>
public sealed class InPlaceReadLeaseRegistry
{
    public const string LEASE_RELEASED_NOTIFICATION_REASON = "inplace_read_lease_released";

    private readonly Lock _sync = new();
    private readonly HashSet<string> _activeReaderRunIds = new(StringComparer.Ordinal);
    private readonly BoardChangeNotifier? _notifier;

    public InPlaceReadLeaseRegistry(BoardChangeNotifier? notifier = null)
    {
        _notifier = notifier;
    }

    public bool HasActiveReaders
    {
        get
        {
            lock (_sync)
            {
                return _activeReaderRunIds.Count > 0;
            }
        }
    }

    public int ActiveReaderCount
    {
        get
        {
            lock (_sync)
            {
                return _activeReaderRunIds.Count;
            }
        }
    }

    public bool Contains(string runId)
    {
        if (string.IsNullOrWhiteSpace(runId))
        {
            return false;
        }

        string normalized = runId.Trim();
        lock (_sync)
        {
            return _activeReaderRunIds.Contains(normalized);
        }
    }

    public IReadOnlyCollection<string> GetActiveReaderRunIds()
    {
        lock (_sync)
        {
            if (_activeReaderRunIds.Count == 0)
            {
                return [];
            }

            return _activeReaderRunIds.ToArray();
        }
    }

    /// <summary>
    /// 登记活跃只读租约（幂等）；调用方须在 <c>_inPlaceAcquireGate → TaskBoardService._mutationLock</c> 保护下
    /// 确认无活跃原地写工单后再调用本方法。
    /// </summary>
    public bool Register(string runId)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(runId);
        string normalized = runId.Trim();
        lock (_sync)
        {
            return _activeReaderRunIds.Add(normalized);
        }
    }

    /// <summary>
    /// 释放指定只读委派租约；当且仅当释放后活跃读者集合由非空变为空时，在锁外发送唤醒通知。
    /// </summary>
    public bool Release(string runId)
    {
        if (string.IsNullOrWhiteSpace(runId))
        {
            return false;
        }

        string normalized = runId.Trim();
        bool removed;
        bool becameEmpty;
        lock (_sync)
        {
            removed = _activeReaderRunIds.Remove(normalized);
            becameEmpty = removed && _activeReaderRunIds.Count == 0;
        }

        if (becameEmpty)
        {
            _notifier?.NotifyChanged(LEASE_RELEASED_NOTIFICATION_REASON);
        }

        return removed;
    }

    /// <summary>
    /// 批量释放全部只读租约（用于仓库上下文卸载/停机清理）；若原先存在活跃读者，在锁外广播唤醒。
    /// </summary>
    public int ReleaseAll()
    {
        int releasedCount;
        lock (_sync)
        {
            releasedCount = _activeReaderRunIds.Count;
            _activeReaderRunIds.Clear();
        }

        if (releasedCount > 0)
        {
            _notifier?.NotifyChanged(LEASE_RELEASED_NOTIFICATION_REASON);
        }

        return releasedCount;
    }
}
