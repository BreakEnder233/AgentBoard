using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;

namespace AgentBoard.Core.Services;

public sealed class BoardRuntimeController
{
    private readonly BoardProjectConfig _config;
    private readonly BoardChangeNotifier _notifier;
    private readonly Lock _lock = new();
    private bool _dispatchPaused;
    private bool _queuesPaused;
    private long? _activeMergeTaskId;
    private long? _mergeLockTaskId;
    private int _effectiveMaxConcurrency;
    private int _effectiveMaxConcurrentTestRuns;
    private int _effectiveTestMaxCpuCores;
    private readonly HashSet<long> _staleSessionTaskIds = [];

    public BoardRuntimeController(BoardProjectConfig config, BoardChangeNotifier notifier)
    {
        _config = config;
        _notifier = notifier;
        _effectiveMaxConcurrency = Math.Max(1, config.MaxConcurrency);
        _effectiveMaxConcurrentTestRuns = Math.Clamp(
            config.MaxConcurrentTestRuns,
            BoardCoreConsts.MIN_CONCURRENT_TEST_RUNS,
            BoardCoreConsts.MAX_CONCURRENT_TEST_RUNS);
        _effectiveTestMaxCpuCores = NormalizeTestMaxCpuCores(config.TestMaxCpuCores);
    }

    public bool DispatchPaused
    {
        get
        {
            lock (_lock)
            {
                return _dispatchPaused;
            }
        }
    }

    public bool QueuesPaused
    {
        get
        {
            lock (_lock)
            {
                return _queuesPaused;
            }
        }
    }

    public long? ActiveMergeTaskId
    {
        get
        {
            lock (_lock)
            {
                return _activeMergeTaskId;
            }
        }
    }

    public void SetActiveMergeTaskId(long? taskId)
    {
        bool changed;
        lock (_lock)
        {
            changed = _activeMergeTaskId != taskId;
            _activeMergeTaskId = taskId;
        }

        if (changed)
        {
            _notifier.NotifyChanged("active_merge_task_changed");
        }
    }

    public long? MergeLockTaskId
    {
        get
        {
            lock (_lock)
            {
                return _mergeLockTaskId;
            }
        }
    }

    public void SetMergeLockTaskId(long? taskId)
    {
        long? normalized = taskId is > 0 ? taskId : null;
        bool changed;
        lock (_lock)
        {
            changed = _mergeLockTaskId != normalized;
            _mergeLockTaskId = normalized;
        }

        if (changed)
        {
            _notifier.NotifyChanged("merge_lock_changed");
        }
    }

    public void ClearMergeLockIfHeldBy(long taskId)
    {
        bool changed = false;
        lock (_lock)
        {
            if (_mergeLockTaskId == taskId)
            {
                _mergeLockTaskId = null;
                changed = true;
            }
        }

        if (changed)
        {
            _notifier.NotifyChanged("merge_lock_changed");
        }
    }

    public int EffectiveMaxConcurrency
    {
        get
        {
            lock (_lock)
            {
                return _effectiveMaxConcurrency;
            }
        }
    }

    public int EffectiveMaxConcurrentTestRuns
    {
        get
        {
            lock (_lock)
            {
                return _effectiveMaxConcurrentTestRuns;
            }
        }
    }

    public int EffectiveTestMaxCpuCores
    {
        get
        {
            lock (_lock)
            {
                return _effectiveTestMaxCpuCores;
            }
        }
    }

    public int TotalLogicalProcessors => Math.Max(1, Environment.ProcessorCount);

    public IReadOnlyList<long> GetStaleSessionTaskIds()
    {
        lock (_lock)
        {
            return _staleSessionTaskIds.OrderBy(id => id).ToList();
        }
    }

    public bool IsStaleSession(long taskId)
    {
        lock (_lock)
        {
            return _staleSessionTaskIds.Contains(taskId);
        }
    }

    public void UpdateRuntimeSettings(
        bool? dispatchPaused,
        int? maxConcurrency,
        int? maxConcurrentTestRuns = null,
        bool? queuesPaused = null,
        int? testMaxCpuCores = null,
        bool? clearMergeLock = null,
        long? mergeLockTaskId = null)
    {
        bool changed = false;
        lock (_lock)
        {
            if (dispatchPaused.HasValue && _dispatchPaused != dispatchPaused.Value)
            {
                _dispatchPaused = dispatchPaused.Value;
                changed = true;
            }

            if (queuesPaused.HasValue && _queuesPaused != queuesPaused.Value)
            {
                _queuesPaused = queuesPaused.Value;
                changed = true;
            }

            if (clearMergeLock == true && _mergeLockTaskId.HasValue)
            {
                _mergeLockTaskId = null;
                changed = true;
            }
            else if (mergeLockTaskId.HasValue)
            {
                long? normalizedLock = mergeLockTaskId.Value > 0 ? mergeLockTaskId.Value : null;
                if (_mergeLockTaskId != normalizedLock)
                {
                    _mergeLockTaskId = normalizedLock;
                    changed = true;
                }
            }

            if (maxConcurrency.HasValue)
            {
                int clamped = Math.Clamp(maxConcurrency.Value, 1, 32);
                if (_effectiveMaxConcurrency != clamped)
                {
                    _effectiveMaxConcurrency = clamped;
                    changed = true;
                }
            }

            if (maxConcurrentTestRuns.HasValue)
            {
                int clampedTests = Math.Clamp(
                    maxConcurrentTestRuns.Value,
                    BoardCoreConsts.MIN_CONCURRENT_TEST_RUNS,
                    BoardCoreConsts.MAX_CONCURRENT_TEST_RUNS);
                if (_effectiveMaxConcurrentTestRuns != clampedTests)
                {
                    _effectiveMaxConcurrentTestRuns = clampedTests;
                    changed = true;
                }
            }

            if (testMaxCpuCores.HasValue)
            {
                int normalizedCores = NormalizeTestMaxCpuCores(testMaxCpuCores.Value);
                if (_effectiveTestMaxCpuCores != normalizedCores)
                {
                    _effectiveTestMaxCpuCores = normalizedCores;
                    changed = true;
                }
            }
        }

        if (changed)
        {
            _notifier.NotifyChanged("runtime_settings_updated");
        }
    }

    private static int NormalizeTestMaxCpuCores(int requested)
    {
        int total = Math.Max(1, Environment.ProcessorCount);
        if (requested <= 0 || requested >= total)
        {
            return 0;
        }

        return Math.Clamp(requested, 1, Math.Min(63, total - 1));
    }

    public void ReplaceStaleSessionTaskIds(IReadOnlyCollection<long> staleIds)
    {
        bool changed;
        lock (_lock)
        {
            changed = !_staleSessionTaskIds.SetEquals(staleIds);
            if (changed)
            {
                _staleSessionTaskIds.Clear();
                foreach (long id in staleIds)
                {
                    _staleSessionTaskIds.Add(id);
                }
            }
        }

        if (changed)
        {
            _notifier.NotifyChanged("stale_sessions_updated");
        }
    }

    public void RemoveStaleSessionTaskId(long taskId)
    {
        bool removed;
        lock (_lock)
        {
            removed = _staleSessionTaskIds.Remove(taskId);
        }

        if (removed)
        {
            _notifier.NotifyChanged("stale_sessions_updated");
        }
    }
}
