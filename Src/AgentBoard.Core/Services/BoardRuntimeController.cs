using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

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
    private Enum_WorkspaceIsolationMode _effectiveIsolationMode = Enum_WorkspaceIsolationMode.Isolated;
    private bool _usesInPlaceWorkspace;
    private string? _isolationModeReason;
    private readonly HashSet<long> _staleSessionTaskIds = [];
    private readonly Dictionary<long, SessionActivityStatus> _sessionActivities = [];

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

    public Enum_WorkspaceIsolationMode EffectiveIsolationMode
    {
        get
        {
            lock (_lock)
            {
                return _effectiveIsolationMode;
            }
        }
    }

    public bool UsesInPlaceWorkspace
    {
        get
        {
            lock (_lock)
            {
                return _usesInPlaceWorkspace;
            }
        }
    }

    public string? IsolationModeReason
    {
        get
        {
            lock (_lock)
            {
                return _isolationModeReason;
            }
        }
    }

    public void SetWorkspaceIsolationState(
        Enum_WorkspaceIsolationMode effectiveMode,
        bool usesInPlaceWorkspace,
        string? reason)
    {
        bool changed;
        lock (_lock)
        {
            changed = _effectiveIsolationMode != effectiveMode ||
                      _usesInPlaceWorkspace != usesInPlaceWorkspace ||
                      !string.Equals(_isolationModeReason, reason, StringComparison.Ordinal);
            _effectiveIsolationMode = effectiveMode;
            _usesInPlaceWorkspace = usesInPlaceWorkspace;
            _isolationModeReason = reason;
        }

        if (changed)
        {
            _notifier.NotifyChanged("workspace_isolation_changed");
        }
    }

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

    public IReadOnlyDictionary<long, SessionActivityStatus> GetSessionActivities()
    {
        lock (_lock)
        {
            return new Dictionary<long, SessionActivityStatus>(_sessionActivities);
        }
    }

    public SessionActivityStatus? GetSessionActivity(long taskId)
    {
        lock (_lock)
        {
            return _sessionActivities.TryGetValue(taskId, out SessionActivityStatus? status) ? status : null;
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

    public void ReplaceSessionActivities(IReadOnlyCollection<SessionActivityStatus> activities)
    {
        bool changed = false;
        HashSet<long> nextStaleIds = [];
        Dictionary<long, SessionActivityStatus> nextMap = new();
        foreach (SessionActivityStatus item in activities)
        {
            nextMap[item.TaskId] = item;
            if (item.Kind is Enum_SessionActivityKind.SuspectedStale or Enum_SessionActivityKind.SessionNotFound)
            {
                nextStaleIds.Add(item.TaskId);
            }
        }

        lock (_lock)
        {
            if (!_staleSessionTaskIds.SetEquals(nextStaleIds))
            {
                _staleSessionTaskIds.Clear();
                foreach (long id in nextStaleIds)
                {
                    _staleSessionTaskIds.Add(id);
                }
                changed = true;
            }

            if (!AreSessionActivitiesEqual(_sessionActivities, nextMap))
            {
                _sessionActivities.Clear();
                foreach ((long key, SessionActivityStatus value) in nextMap)
                {
                    _sessionActivities[key] = value;
                }
                changed = true;
            }
        }

        if (changed)
        {
            _notifier.NotifyChanged("session_activities_updated");
        }
    }

    public void RemoveStaleSessionTaskId(long taskId)
    {
        bool removed;
        lock (_lock)
        {
            removed = _staleSessionTaskIds.Remove(taskId);
            if (_sessionActivities.Remove(taskId))
            {
                removed = true;
            }
        }

        if (removed)
        {
            _notifier.NotifyChanged("stale_sessions_updated");
        }
    }

    private static bool AreSessionActivitiesEqual(
        IReadOnlyDictionary<long, SessionActivityStatus> left,
        IReadOnlyDictionary<long, SessionActivityStatus> right)
    {
        if (left.Count != right.Count)
        {
            return false;
        }

        foreach ((long key, SessionActivityStatus leftVal) in left)
        {
            if (!right.TryGetValue(key, out SessionActivityStatus? rightVal))
            {
                return false;
            }

            if (leftVal.Kind != rightVal.Kind ||
                leftVal.LastUpdateTimeUtc != rightVal.LastUpdateTimeUtc ||
                leftVal.SubagentCount != rightVal.SubagentCount ||
                leftVal.RunningSubagentCount != rightVal.RunningSubagentCount ||
                !string.Equals(leftVal.Detail, rightVal.Detail, StringComparison.Ordinal))
            {
                return false;
            }
        }

        return true;
    }
}
