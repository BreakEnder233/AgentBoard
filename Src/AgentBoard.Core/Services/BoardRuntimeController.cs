using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Services;

public sealed class BoardRuntimeController
{
    public const string RUNTIME_STATE_FILE_NAME = "runtime-state.json";

    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        WriteIndented = true,
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase
    };

    private readonly BoardProjectConfig _config;
    private readonly BoardChangeNotifier _notifier;
    private readonly string? _stateFilePath;
    private readonly Lock _lock = new();
    private bool _dispatchPaused;
    private bool? _persistedDispatchPaused;
    private bool? _persistedQueuesPaused;
    private bool? _persistedHibernateActive;
    private Action<BoardRuntimeController>? _manualRuntimeSettingsReconciler;
    private bool _queuesPaused;
    private bool _hibernateActive;
    private long? _activeMergeTaskId;
    private long? _mergeWaitingExternalReviewTaskId;
    private long? _mergeLockTaskId;
    private int _effectiveMaxConcurrency;
    private int _effectiveMaxConcurrentTestRuns;
    private int _effectiveTestMaxCpuCores;
    private Enum_WorkspaceIsolationMode _effectiveIsolationMode = Enum_WorkspaceIsolationMode.Isolated;
    private bool _usesInPlaceWorkspace;
    private string? _isolationModeReason;
    private readonly HashSet<long> _staleSessionTaskIds = [];
    private readonly Dictionary<long, SessionActivityStatus> _sessionActivities = [];

    public BoardRuntimeController(
        BoardProjectConfig config,
        BoardChangeNotifier notifier,
        string? stateFilePath = null)
    {
        _config = config;
        _notifier = notifier;
        _stateFilePath = string.IsNullOrWhiteSpace(stateFilePath) ? null : stateFilePath;
        _effectiveMaxConcurrency = Math.Max(1, config.MaxConcurrency);
        _effectiveMaxConcurrentTestRuns = Math.Clamp(
            config.MaxConcurrentTestRuns,
            BoardCoreConsts.MIN_CONCURRENT_TEST_RUNS,
            BoardCoreConsts.MAX_CONCURRENT_TEST_RUNS);
        _effectiveTestMaxCpuCores = NormalizeTestMaxCpuCores(config.TestMaxCpuCores);

        PersistedRuntimeState? persisted = LoadPersistedState(_stateFilePath);
        if (persisted?.DispatchPaused is bool savedDispatchPaused)
        {
            _dispatchPaused = savedDispatchPaused;
            _persistedDispatchPaused = savedDispatchPaused;
        }

        if (persisted?.QueuesPaused is bool savedQueuesPaused)
        {
            _queuesPaused = savedQueuesPaused;
            _persistedQueuesPaused = savedQueuesPaused;
        }

        if (persisted?.HibernateActive is bool savedHibernateActive)
        {
            _hibernateActive = savedHibernateActive;
            _persistedHibernateActive = savedHibernateActive;
        }
    }

    public void SetManualRuntimeSettingsReconciler(Action<BoardRuntimeController>? reconciler)
    {
        lock (_lock)
        {
            _manualRuntimeSettingsReconciler = reconciler;
        }
    }

    public readonly record struct RuntimeSettingsSnapshot(
        bool DispatchPaused,
        bool HibernateActive,
        int EffectiveMaxConcurrency,
        int EffectiveMaxConcurrentTestRuns,
        int EffectiveTestMaxCpuCores);

    public RuntimeSettingsSnapshot GetRuntimeSettingsSnapshot()
    {
        lock (_lock)
        {
            return new RuntimeSettingsSnapshot(
                _dispatchPaused,
                _hibernateActive,
                _effectiveMaxConcurrency,
                _effectiveMaxConcurrentTestRuns,
                _effectiveTestMaxCpuCores);
        }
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

    public bool HibernateActive
    {
        get
        {
            lock (_lock)
            {
                return _hibernateActive;
            }
        }
    }

    public void SetHibernateState(
        bool hibernateActive,
        bool? dispatchPaused = null,
        bool? queuesPaused = null,
        bool persist = true,
        bool reconcileWithPerformancePlan = true)
    {
        bool changed = false;
        Action<BoardRuntimeController>? reconciler = null;
        lock (_lock)
        {
            if (_hibernateActive != hibernateActive)
            {
                _hibernateActive = hibernateActive;
                changed = true;
            }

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

            if (persist && !string.IsNullOrWhiteSpace(_stateFilePath))
            {
                bool? nextPersistedDispatch = dispatchPaused.HasValue ? _dispatchPaused : _persistedDispatchPaused;
                bool? nextPersistedQueues = queuesPaused.HasValue ? _queuesPaused : _persistedQueuesPaused;
                bool? nextPersistedHibernate = _hibernateActive;

                if (nextPersistedDispatch != _persistedDispatchPaused ||
                    nextPersistedQueues != _persistedQueuesPaused ||
                    nextPersistedHibernate != _persistedHibernateActive)
                {
                    SavePersistedStateLocked(nextPersistedDispatch, nextPersistedQueues, nextPersistedHibernate);
                }
            }

            if (reconcileWithPerformancePlan)
            {
                reconciler = _manualRuntimeSettingsReconciler;
            }
        }

        if (changed)
        {
            _notifier.NotifyChanged("hibernate_state_updated");
        }

        reconciler?.Invoke(this);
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

    public bool IsMergeWaitingExternalReview
    {
        get
        {
            lock (_lock)
            {
                return _activeMergeTaskId.HasValue
                    && _mergeWaitingExternalReviewTaskId.HasValue
                    && _mergeWaitingExternalReviewTaskId.Value == _activeMergeTaskId.Value;
            }
        }
    }

    public void SetMergeWaitingExternalReview(long taskId, bool waiting)
    {
        bool changed;
        lock (_lock)
        {
            long? next = waiting && _activeMergeTaskId == taskId ? taskId : null;
            changed = _mergeWaitingExternalReviewTaskId != next;
            _mergeWaitingExternalReviewTaskId = next;
        }

        if (changed)
        {
            _notifier.NotifyChanged("merge_external_review_wait_changed");
        }
    }

    public void SetActiveMergeTaskId(long? taskId)
    {
        bool changed;
        lock (_lock)
        {
            changed = _activeMergeTaskId != taskId;
            _activeMergeTaskId = taskId;
            if (!taskId.HasValue || _mergeWaitingExternalReviewTaskId != taskId)
            {
                _mergeWaitingExternalReviewTaskId = null;
            }
        }

        if (changed)
        {
            _notifier.NotifyChanged("active_merge_task_changed");
        }
    }

    /// <summary>
    /// 原子申请启动单仓串行合并：仅在队列未暂停、未进入休眠且当前无活跃在途合并时置位 <see cref="ActiveMergeTaskId"/>。
    /// 彻底关闭休眠冻结或并发队列排空与启动新合并之间的竞态窗口。
    /// </summary>
    public bool TryBeginActiveMerge(long taskId)
    {
        bool changed;
        lock (_lock)
        {
            if (_queuesPaused || _hibernateActive || _activeMergeTaskId.HasValue)
            {
                return false;
            }

            changed = _activeMergeTaskId != taskId;
            _activeMergeTaskId = taskId;
            _mergeWaitingExternalReviewTaskId = null;
        }

        if (changed)
        {
            _notifier.NotifyChanged("active_merge_task_changed");
        }

        return true;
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
        long? mergeLockTaskId = null,
        bool persist = true)
    {
        ApplyRuntimeSettingsInternal(
            dispatchPaused,
            maxConcurrency,
            maxConcurrentTestRuns,
            queuesPaused,
            testMaxCpuCores,
            clearMergeLock,
            mergeLockTaskId,
            persistDispatchPaused: persist,
            reconcileWithPerformancePlan: true);
    }

    /// <summary>
    /// 由性能计划应用或静默回放运行期参数：不触发人工修改与性能预设的对账脱钩。
    /// </summary>
    public void ApplyPresetRuntimeSettings(
        bool? dispatchPaused,
        int? maxConcurrency,
        int? maxConcurrentTestRuns,
        int? testMaxCpuCores,
        bool persistDispatchPaused)
    {
        ApplyRuntimeSettingsInternal(
            dispatchPaused,
            maxConcurrency,
            maxConcurrentTestRuns,
            queuesPaused: null,
            testMaxCpuCores,
            clearMergeLock: null,
            mergeLockTaskId: null,
            persistDispatchPaused: persistDispatchPaused,
            reconcileWithPerformancePlan: false);
    }

    private void ApplyRuntimeSettingsInternal(
        bool? dispatchPaused,
        int? maxConcurrency,
        int? maxConcurrentTestRuns,
        bool? queuesPaused,
        int? testMaxCpuCores,
        bool? clearMergeLock,
        long? mergeLockTaskId,
        bool persistDispatchPaused,
        bool reconcileWithPerformancePlan)
    {
        bool changed = false;
        Action<BoardRuntimeController>? reconciler = null;
        bool touchedPresetControlledField = dispatchPaused.HasValue
            || maxConcurrency.HasValue
            || maxConcurrentTestRuns.HasValue
            || testMaxCpuCores.HasValue;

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

            if (persistDispatchPaused &&
                (dispatchPaused.HasValue || queuesPaused.HasValue) &&
                !string.IsNullOrWhiteSpace(_stateFilePath))
            {
                bool? nextPersistedDispatch = dispatchPaused.HasValue ? _dispatchPaused : _persistedDispatchPaused;
                bool? nextPersistedQueues = queuesPaused.HasValue ? _queuesPaused : _persistedQueuesPaused;
                if (nextPersistedDispatch != _persistedDispatchPaused ||
                    nextPersistedQueues != _persistedQueuesPaused)
                {
                    SavePersistedStateLocked(nextPersistedDispatch, nextPersistedQueues, _persistedHibernateActive);
                }
            }

            if (reconcileWithPerformancePlan && touchedPresetControlledField)
            {
                reconciler = _manualRuntimeSettingsReconciler;
            }
        }

        if (changed)
        {
            _notifier.NotifyChanged("runtime_settings_updated");
        }

        reconciler?.Invoke(this);
    }

    public static int NormalizeTestMaxCpuCores(int requested)
    {
        int total = Math.Max(1, Environment.ProcessorCount);
        if (requested <= 0 || requested >= total)
        {
            return 0;
        }

        return Math.Clamp(requested, 1, Math.Min(63, total - 1));
    }

    private static PersistedRuntimeState? LoadPersistedState(string? path)
    {
        if (string.IsNullOrWhiteSpace(path) || !File.Exists(path))
        {
            return null;
        }

        try
        {
            string json = File.ReadAllText(path);
            return JsonSerializer.Deserialize<PersistedRuntimeState>(json, JsonOptions);
        }
        catch
        {
            return null;
        }
    }

    private void SavePersistedStateLocked(
        bool? dispatchPaused,
        bool? queuesPaused,
        bool? hibernateActive)
    {
        if (string.IsNullOrWhiteSpace(_stateFilePath))
        {
            return;
        }

        string? dir = Path.GetDirectoryName(_stateFilePath);
        if (!string.IsNullOrWhiteSpace(dir))
        {
            Directory.CreateDirectory(dir);
        }

        PersistedRuntimeState state = new()
        {
            DispatchPaused = dispatchPaused,
            QueuesPaused = queuesPaused,
            HibernateActive = hibernateActive,
            UpdatedAtUtc = DateTimeOffset.UtcNow
        };
        string tmpPath = $"{_stateFilePath}.{Guid.NewGuid():N}.tmp";
        string json = JsonSerializer.Serialize(state, JsonOptions);
        try
        {
            File.WriteAllText(tmpPath, json);
            File.Move(tmpPath, _stateFilePath, overwrite: true);
            _persistedDispatchPaused = dispatchPaused;
            _persistedQueuesPaused = queuesPaused;
            _persistedHibernateActive = hibernateActive;
        }
        finally
        {
            if (File.Exists(tmpPath))
            {
                try
                {
                    File.Delete(tmpPath);
                }
                catch
                {
                    // 忽略临时文件清理失败。
                }
            }
        }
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
