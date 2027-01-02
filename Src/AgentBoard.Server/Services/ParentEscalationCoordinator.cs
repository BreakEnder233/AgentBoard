using System.Collections.Concurrent;
using System.Diagnostics;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Protocol;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Services;

/// <summary>
/// 统一协调者会话解析结果（支持父单常驻主管会话、孤儿工单发起会话与兼容仲裁会话）。
/// </summary>
public sealed record OrchestratorSessionResolution(
    string SessionId,
    string AdapterName,
    IHarnessAdapter Adapter,
    string SourceKind,
    long? ParentTaskId,
    bool IsPersistentOrchestrator);

/// <summary>
/// 事件驱动主管唤醒总线、父单设计师升级仲裁与离线/施工会话唤醒协调器：
/// 1) 统一承接扩范围申请、审批挂起、终态失败、工具故障转交、空闲看门狗停滞、全子单终态与请示消息，
///    通过 ResolveOrchestratorSession（父单优先 / 孤儿回退 CreatorSessionId）、10s 事件防抖去重与 Running 态 LiveSteering 通道区分实现零 Token 按需唤醒；
/// 2) 扩范围审批水合后自动唤醒空闲/活跃施工会话（不具备追发能力时安全降级为 NextStepBoundary 补充指令与系统通知）；
/// 3) 当离线 Waiting 工单收到可唤醒消息、挂起工单收到用户指令或执行 ForceWake 且无在线 waiter 时，
///    自动向绑定会话追发唤醒提示。
/// </summary>
public sealed class ParentEscalationCoordinator : IDisposable
{
    private static readonly TimeSpan DedupeWindow = TimeSpan.FromSeconds(30);
    private const int MAX_ARBITRATION_TURNS_CACHE_SIZE = 512;
    public const int MAX_ARBITRATION_CONTEXT_BYTES = 2560;
    public const int MAX_OFFLINE_WAKE_UNREAD_BYTES = 4096;
    public const int MAX_EVENT_WAKE_PROMPT_BYTES = 600;
    public const int MAX_SCOPE_APPROVED_WORKER_WAKE_BYTES = 260;

    private readonly TaskBoardService _boardService;
    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly CollaborationWaitHub _collaborationWaitHub;
    private readonly ILogger _logger;
    private readonly TaskMessageService? _messageService;
    private readonly TaskGovernanceService? _governanceService;
    private readonly TaskStorageService? _storageService;
    private readonly IVcsWorkspaceProvider? _vcsProvider;
    private readonly TaskLedgerService? _ledgerService;
    private readonly IWorkflowRunRepository? _workflowRunRepository;
    private readonly TaskSteeringService? _steeringService;
    private readonly string? _userHomeDirectory;
    private readonly CancellationTokenSource _disposeCts = new();
    private readonly CancellationToken _disposeToken;
    private int _disposed;
    private readonly Lock _recentDispatchesLock = new();
    private readonly Dictionary<string, DateTimeOffset> _recentDispatches = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, DateTimeOffset> _recentOrchestratorEvents = new(StringComparer.OrdinalIgnoreCase);
    private readonly Lock _parentArbitrationLocksSync = new();
    private readonly Dictionary<long, RefCountedAsyncLock> _parentArbitrationLocks = [];
    private readonly ConcurrentDictionary<(long ParentTaskId, long ChildTaskId), DateTimeOffset> _lastArbitrationWakeByPair = new();
    private readonly ConcurrentDictionary<long, DateTimeOffset> _lastWokenPendingRevisionAt = new();
    private readonly Lock _arbitrationTurnsLock = new();
    private readonly Dictionary<string, (int Turns, DateTimeOffset LastUpdatedUtc)> _arbitrationTurnsBySession = new(StringComparer.OrdinalIgnoreCase);
    private readonly Lock _deferredWakeLock = new();
    private readonly Dictionary<long, DeferredWakeParentQueue> _deferredWakeQueues = [];
    private readonly AsyncLocal<(long LockKey, long ChildTaskId, string EventGroup, int NextAttempt)?> _currentDeferredRetryContext = new();
    private readonly Lock _sessionWakeDedupeLock = new();
    private readonly Dictionary<(long TaskId, string SessionId), RecentSessionWakeRecord> _recentSessionWakes = new(SessionWakeKeyComparer.Instance);

    private sealed class DeferredWakeParentQueue
    {
        public Dictionary<(long ChildTaskId, string EventGroup), DeferredWakeItem> Items { get; } = new(DeferredWakeItemKeyComparer.Instance);
        public bool WorkerActive { get; set; }
    }

    private sealed record DeferredWakeItem(
        ParentEscalationEvent Escalation,
        DateTimeOffset DueAtUtc,
        TimeSpan Delay,
        int AttemptCount);

    private sealed class DeferredWakeItemKeyComparer : IEqualityComparer<(long ChildTaskId, string EventGroup)>
    {
        public static readonly DeferredWakeItemKeyComparer Instance = new();
        public bool Equals((long ChildTaskId, string EventGroup) x, (long ChildTaskId, string EventGroup) y) =>
            x.ChildTaskId == y.ChildTaskId && string.Equals(x.EventGroup, y.EventGroup, StringComparison.OrdinalIgnoreCase);
        public int GetHashCode((long ChildTaskId, string EventGroup) obj) =>
            HashCode.Combine(obj.ChildTaskId, StringComparer.OrdinalIgnoreCase.GetHashCode(obj.EventGroup));
    }

    private sealed record RecentSessionWakeRecord(
        Guid ReservationToken,
        DateTimeOffset WokenAtUtc,
        long CoveredMaxMessageId,
        bool IsScopeApprovedWake,
        string? Reason);

    private bool IsDisposed => Volatile.Read(ref _disposed) != 0;

    public int ActiveArbitrationLockCount
    {
        get
        {
            lock (_parentArbitrationLocksSync)
            {
                return _parentArbitrationLocks.Count;
            }
        }
    }

    internal int ArbitrationTurnTrackingCount
    {
        get
        {
            lock (_arbitrationTurnsLock)
            {
                return _arbitrationTurnsBySession.Count;
            }
        }
    }

    private sealed class SessionWakeKeyComparer : IEqualityComparer<(long TaskId, string SessionId)>
    {
        public static readonly SessionWakeKeyComparer Instance = new();
        public bool Equals((long TaskId, string SessionId) x, (long TaskId, string SessionId) y) =>
            x.TaskId == y.TaskId && string.Equals(x.SessionId, y.SessionId, StringComparison.OrdinalIgnoreCase);
        public int GetHashCode((long TaskId, string SessionId) obj) =>
            HashCode.Combine(obj.TaskId, StringComparer.OrdinalIgnoreCase.GetHashCode(obj.SessionId));
    }

    internal HarnessAdapterRegistry AdapterRegistry => _adapterRegistry;

    public Func<DateTimeOffset> UtcNowProvider { get; set; } = static () => DateTimeOffset.UtcNow;

    public TimeSpan SessionWakeDedupeWindowDuration { get; set; } = TimeSpan.FromSeconds(5);

    public Func<TimeSpan, CancellationToken, Task> DispatchRetryDelayAsync { get; set; } =
        static (delay, ct) => Task.Delay(delay, ct);

    public Func<TimeSpan, CancellationToken, Task> DeferredWakeDelayAsync { get; set; } =
        static (delay, ct) => Task.Delay(delay, ct);

    public TimeSpan DeferredWakePollDelay { get; set; } = TimeSpan.FromSeconds(3);

    public int MaxDeferredWakeAttempts { get; set; } = 20;

    public ParentEscalationCoordinator(
        TaskBoardService boardService,
        HarnessAdapterRegistry adapterRegistry,
        CollaborationWaitHub collaborationWaitHub,
        SessionWakeHub wakeHub,
        ILogger logger,
        TaskMessageService? messageService = null,
        TaskGovernanceService? governanceService = null,
        TaskStorageService? storageService = null,
        IVcsWorkspaceProvider? vcsProvider = null,
        TaskLedgerService? ledgerService = null,
        IWorkflowRunRepository? workflowRunRepository = null,
        TaskSteeringService? steeringService = null,
        string? userHomeDirectory = null)
    {
        _ = wakeHub;
        _boardService = boardService;
        _adapterRegistry = adapterRegistry;
        _collaborationWaitHub = collaborationWaitHub;
        _logger = logger;
        _messageService = messageService;
        _governanceService = governanceService;
        _storageService = storageService;
        _vcsProvider = vcsProvider;
        _ledgerService = ledgerService;
        _workflowRunRepository = workflowRunRepository;
        _steeringService = steeringService;
        _userHomeDirectory = string.IsNullOrWhiteSpace(userHomeDirectory) ? null : Path.GetFullPath(userHomeDirectory.Trim());
        _disposeToken = _disposeCts.Token;
    }

    public void Dispose()
    {
        if (Interlocked.Exchange(ref _disposed, 1) != 0)
        {
            return;
        }

        // 严禁在锁内触发 CancellationTokenSource.Cancel()
        try
        {
            _disposeCts.Cancel();
        }
        catch (ObjectDisposedException)
        {
        }

        lock (_deferredWakeLock)
        {
            _deferredWakeQueues.Clear();
        }

        List<RefCountedAsyncLock> locksToRetire;
        lock (_parentArbitrationLocksSync)
        {
            locksToRetire = [.. _parentArbitrationLocks.Values];
            _parentArbitrationLocks.Clear();
        }

        foreach (RefCountedAsyncLock gate in locksToRetire)
        {
            gate.RetireAndDisposeIfUnreferenced();
        }

        try
        {
            _disposeCts.Dispose();
        }
        catch
        {
        }
    }

    private CancellationTokenSource CreateLinkedDisposeCts(CancellationToken cancellationToken)
    {
        if (IsDisposed || _disposeToken.IsCancellationRequested)
        {
            CancellationTokenSource cancelled = new();
            cancelled.Cancel();
            return cancelled;
        }

        try
        {
            return CancellationTokenSource.CreateLinkedTokenSource(cancellationToken, _disposeToken);
        }
        catch (ObjectDisposedException)
        {
            CancellationTokenSource cancelled = new();
            cancelled.Cancel();
            return cancelled;
        }
    }

    public void OnParentEscalationRaised(ParentEscalationEvent escalation)
    {
        if (escalation is null || IsDisposed || _boardService.Runtime.HibernateActive || !ShouldAutoWakeDesigner(escalation.EscalationKind))
        {
            return;
        }

        string eventGroup = ResolveEventGroup(escalation);
        string correlationId = ResolveCorrelationId(escalation, eventGroup);
        int debounceSeconds = Math.Max(0, _boardService.Config.OrchestratorEventDebounceSeconds);
        TimeSpan dedupeWindow = debounceSeconds > 0
            ? TimeSpan.FromSeconds(debounceSeconds)
            : TimeSpan.Zero;
        string dedupeKey = $"{escalation.ParentTaskId}:{escalation.ChildTaskId}:{eventGroup}:{correlationId}";
        if (!TryAcquireRecentDispatchSlot(dedupeKey, dedupeWindow, out DateTimeOffset acquiredAt))
        {
            return;
        }

        _ = Task.Run(async () =>
        {
            bool succeeded = false;
            try
            {
                if (IsDisposed || _disposeToken.IsCancellationRequested || _boardService.Runtime.HibernateActive)
                {
                    return;
                }

                succeeded = await TryWakeParentDesignerAsync(escalation, _disposeToken).ConfigureAwait(false);
            }
            catch (OperationCanceledException) when (_disposeToken.IsCancellationRequested)
            {
                return;
            }
            catch (Exception ex)
            {
                _logger.LogWarning(
                    ex,
                    "自动唤醒协调者会话评估工单 #{ChildTaskId}（Parent=#{ParentTaskId}, Kind={Kind}）失败",
                    escalation.ChildTaskId,
                    escalation.ParentTaskId,
                    escalation.EscalationKind);
            }
            finally
            {
                if (!succeeded && dedupeWindow > TimeSpan.Zero)
                {
                    RollbackRecentDispatchSlot(dedupeKey, acquiredAt);
                }
            }
        });
    }

    public void OnTaskMessageSent(TaskMessage message, TaskItem targetTask)
    {
        if (IsDisposed || _boardService.Runtime.HibernateActive || TaskStateMachine.IsTerminal(targetTask.Status))
        {
            return;
        }

        // 若目标工单当前已有在线协作等待连接（agentboard wait collab），CollaborationWaitHub 会实时唤醒，无需额外追发。
        if (_collaborationWaitHub.HasActiveWaiter(targetTask.Id))
        {
            return;
        }

        // 场景 1：子工单向父单发送非系统请示/指令消息（Question/Instruction）-> 自动升级唤醒父单设计师会话。
        if (message.FromTaskId.HasValue &&
            message.SenderRole != Enum_MessageSenderRole.System &&
            message.Kind is Enum_MessageKind.Question or Enum_MessageKind.Instruction)
        {
            TaskItem? senderTask = _boardService.GetTaskDetail(message.FromTaskId.Value)?.Task;
            if (senderTask is not null && senderTask.ParentTaskId == targetTask.Id)
            {
                string preview = TruncateForSummary(message.Content, 300);
                OnParentEscalationRaised(new ParentEscalationEvent
                {
                    ParentTaskId = targetTask.Id,
                    ChildTaskId = senderTask.Id,
                    ChildTaskTitle = senderTask.Title,
                    EscalationKind = "ChildQuestion",
                    Summary = $"子工单 #{senderTask.Id}《{senderTask.Title}》向父单发送请示消息（#{message.Id}）：{preview}",
                    Reason = message.Content
                });
                return;
            }
        }

        // 若当前异步流正由上层（例如 approve-expand 水合后的单点唤醒协调器）统一接管工单唤醒，
        // 跳过消息触发的自动离线唤醒，根治双路唤醒竞态。
        if (TaskGovernanceService.IsOfflineMessageWakeSuppressed)
        {
            return;
        }

        if (!CollaborationWaitHub.IsActionableWakeMessage(message))
        {
            return;
        }

        // 场景 2：目标工单处于 Waiting 但无在线 waiter（如服务端重启/长连接断开）收到可唤醒消息 -> 恢复并追发原会话；
        // 注意：WaitKind=WorkflowApproval / HumanAction 严禁经由消息自动恢复或离开等待门禁。
        // 场景 3：用户（SenderRole=User）向暂停/挂起中的非终态工单（Blocked/PlanReady/Failed）发送消息 -> 追发原会话提醒处理。
        bool isOfflineWaitingWake = targetTask.Status == Enum_TaskStatus.Waiting
            && targetTask.WaitKind is not (Enum_WaitKind.WorkflowApproval or Enum_WaitKind.HumanAction);
        bool isUserPokeToPausedTask =
            message.SenderRole == Enum_MessageSenderRole.User &&
            targetTask.Status is Enum_TaskStatus.Blocked or Enum_TaskStatus.PlanReady or Enum_TaskStatus.Failed;

        if (!isOfflineWaitingWake && !isUserPokeToPausedTask)
        {
            return;
        }

        string dedupeKey = $"msg-wake:{targetTask.Id}:{(isOfflineWaitingWake ? "waiting" : "user")}";
        if (!TryAcquireRecentDispatchSlot(dedupeKey, DedupeWindow, out DateTimeOffset acquiredAt))
        {
            return;
        }

        _ = Task.Run(async () =>
        {
            bool succeeded = false;
            try
            {
                if (IsDisposed || _disposeToken.IsCancellationRequested || _boardService.Runtime.HibernateActive)
                {
                    return;
                }

                succeeded = await TryHandleOfflineMessageWakeAsync(message, targetTask, isOfflineWaitingWake, _disposeToken).ConfigureAwait(false);
            }
            catch (OperationCanceledException) when (_disposeToken.IsCancellationRequested)
            {
                return;
            }
            catch (Exception ex)
            {
                _logger.LogWarning(
                    ex,
                    "处理工单 #{TaskId} 的离线消息唤醒失败（消息 #{MessageId}）",
                    targetTask.Id,
                    message.Id);
            }
            finally
            {
                if (!succeeded)
                {
                    RollbackRecentDispatchSlot(dedupeKey, acquiredAt);
                }
            }
        });
    }

    private bool TryAcquireRecentDispatchSlot(string dedupeKey, TimeSpan dedupeWindow, out DateTimeOffset acquiredAt)
    {
        DateTimeOffset now = UtcNowProvider();
        acquiredAt = now;
        if (dedupeWindow <= TimeSpan.Zero)
        {
            return true;
        }

        lock (_recentDispatchesLock)
        {
            if (_recentDispatches.TryGetValue(dedupeKey, out DateTimeOffset previous) &&
                (now - previous) < dedupeWindow)
            {
                return false;
            }

            _recentDispatches[dedupeKey] = now;
            PruneExpiredRecentDispatchesUnderLock(now, dedupeWindow);
            return true;
        }
    }

    private void RollbackRecentDispatchSlot(string dedupeKey, DateTimeOffset acquiredAt)
    {
        lock (_recentDispatchesLock)
        {
            if (_recentDispatches.TryGetValue(dedupeKey, out DateTimeOffset current) &&
                current == acquiredAt)
            {
                _recentDispatches.Remove(dedupeKey);
            }
        }
    }

    private void PruneExpiredRecentDispatchesUnderLock(DateTimeOffset now, TimeSpan? window = null)
    {
        TimeSpan effectiveWindow = window ?? DedupeWindow;
        if (_recentDispatches.Count < 128)
        {
            return;
        }

        List<string> expired = [];
        foreach (KeyValuePair<string, DateTimeOffset> kv in _recentDispatches)
        {
            if (now - kv.Value >= effectiveWindow)
            {
                expired.Add(kv.Key);
            }
        }

        foreach (string key in expired)
        {
            _recentDispatches.Remove(key);
        }

        if (_recentDispatches.Count >= 512)
        {
            _recentDispatches.Clear();
        }
    }

    private void PruneExpiredOrchestratorEvents(DateTimeOffset now, TimeSpan window)
    {
        if (_recentOrchestratorEvents.Count < 128)
        {
            return;
        }

        TimeSpan expiry = window > TimeSpan.FromSeconds(30) ? window : TimeSpan.FromSeconds(30);
        foreach ((string key, DateTimeOffset ts) in _recentOrchestratorEvents)
        {
            if (now - ts >= expiry)
            {
                _recentOrchestratorEvents.TryRemove(key, out _);
            }
        }

        if (_recentOrchestratorEvents.Count >= 512)
        {
            _recentOrchestratorEvents.Clear();
        }
    }

    public async Task<bool> TryHandleOfflineMessageWakeAsync(
        TaskMessage message,
        TaskItem targetTask,
        bool resumeFromWaiting,
        CancellationToken cancellationToken)
    {
        if (IsDisposed || _boardService.Runtime.HibernateActive)
        {
            return false;
        }

        if (_collaborationWaitHub.HasActiveWaiter(targetTask.Id))
        {
            return false;
        }

        TaskItem? latest = _boardService.GetTaskDetail(targetTask.Id)?.Task;
        if (latest is null || TaskStateMachine.IsTerminal(latest.Status))
        {
            return false;
        }

        if (latest.Status == Enum_TaskStatus.Waiting &&
            latest.WaitKind is Enum_WaitKind.WorkflowApproval or Enum_WaitKind.HumanAction)
        {
            return false;
        }

        if (resumeFromWaiting && latest.Status == Enum_TaskStatus.Waiting)
        {
            _boardService.ResumeFromWaiting(
                latest.Id,
                $"收到待处理工单消息（#{message.Id}），原等待连接已离线，已自动恢复并向原会话追发提醒。");
        }

        string senderLabel = message.SenderRole == Enum_MessageSenderRole.User
            ? "人工/看板用户"
            : message.FromTaskId.HasValue ? $"工单 #{message.FromTaskId.Value}" : "协作方";
        string compactReason = $"收到来自 {senderLabel} 的新消息（#{message.Id} / {message.Kind}）";
        string fullReason = $"{compactReason}：{TruncateForSummary(message.Content, 400)}";
        return await TryWakeOfflineSessionCoreAsync(
            latest.Id,
            fullReason,
            compactReasonWhenInlined: compactReason,
            cancellationToken).ConfigureAwait(false);
    }

    public Task<bool> TryWakeOfflineSessionAsync(long taskId, string reason, CancellationToken cancellationToken)
        => TryWakeOfflineSessionCoreAsync(taskId, reason, compactReasonWhenInlined: null, cancellationToken);

    private async Task<bool> TryWakeOfflineSessionCoreAsync(
        long taskId,
        string reason,
        string? compactReasonWhenInlined,
        CancellationToken cancellationToken)
    {
        if (IsDisposed || _boardService.Runtime.HibernateActive)
        {
            return false;
        }

        TaskItem? task = _boardService.GetTaskDetail(taskId)?.Task;
        if (task is null || TaskStateMachine.IsTerminal(task.Status))
        {
            return false;
        }

        if (task.Status == Enum_TaskStatus.Waiting &&
            task.WaitKind is Enum_WaitKind.WorkflowApproval or Enum_WaitKind.HumanAction)
        {
            return false;
        }

        string? sessionId = ResolveDesignerSessionId(task, expectedAdapterName: null, preferArbitrationSession: false);
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return false;
        }

        if (!IsSessionStillActiveForCurrentStep(task.Id, sessionId))
        {
            _logger.LogDebug(
                "工单 #{TaskId} 目标离线唤醒会话 {SessionId} 已不属于当前活跃工作流步骤，跳过旧步骤唤醒。",
                task.Id,
                sessionId);
            return false;
        }

        string resolvedAdapterName = TaskBoardService.ResolveCurrentSessionAdapter(task, sessionId);
        IHarnessAdapter adapter;
        try
        {
            adapter = _adapterRegistry.Resolve(resolvedAdapterName);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "工单 #{TaskId} 适配器 {Adapter} 解析失败，无法追发唤醒消息", task.Id, resolvedAdapterName);
            return false;
        }

        if (!adapter.IsAvailable)
        {
            return false;
        }

        using CancellationTokenSource linkedCts = CreateLinkedDisposeCts(cancellationToken);
        AdapterSessionStatus? status = await TryGetSessionStatusSafeAsync(adapter, sessionId, linkedCts.Token).ConfigureAwait(false);
        if (IsDisposed || _boardService.Runtime.HibernateActive || !IsSessionStillActiveForCurrentStep(task.Id, sessionId))
        {
            return false;
        }

        bool useLiveSteering = false;
        if (status?.RunState == Enum_SessionRunState.NotFound)
        {
            _logger.LogDebug(
                "工单 #{TaskId} 离线唤醒会话 {SessionId} 远端状态为 NotFound，跳过唤醒。",
                task.Id,
                sessionId);
            return false;
        }

        if (status?.RunState == Enum_SessionRunState.Running)
        {
            if (!adapter.Capabilities.SupportsLiveSteering)
            {
                _logger.LogDebug(
                    "工单 #{TaskId} 会话 {SessionId}（Adapter={Adapter}）处于 Running 且不支持 SupportsLiveSteering，跳过并发追发防双启。",
                    task.Id,
                    sessionId,
                    adapter.Name);
                return false;
            }

            useLiveSteering = true;
        }
        else if (!adapter.Capabilities.SupportsSessionResume)
        {
            _logger.LogDebug(
                "工单 #{TaskId} 会话 {SessionId}（Adapter={Adapter}）不支持 SupportsSessionResume，跳过离线唤醒。",
                task.Id,
                sessionId,
                adapter.Name);
            return false;
        }

        long currentMaxUnreadId = GetMaxUnreadMessageId(task.Id);
        if (!TryReserveSessionWakeSlot(
            task.Id,
            sessionId,
            isScopeApprovedWake: false,
            coveredMaxMessageId: currentMaxUnreadId,
            wakeReason: reason,
            out Guid reservationToken))
        {
            _logger.LogDebug(
                "工单 #{TaskId} 会话 {SessionId} 命中 {Seconds:0.#}s 唤醒去重窗口，跳过重复离线唤醒。",
                task.Id,
                sessionId,
                SessionWakeDedupeWindowDuration.TotalSeconds);
            return false;
        }

        string prompt = BuildOfflineSessionWakePrompt(
            task,
            reason,
            adapter.Capabilities.PromptProfile,
            out bool allUnreadInlined,
            out IReadOnlyList<long> inlinedMessageIds,
            compactReasonWhenInlined: compactReasonWhenInlined);
        bool sent = false;
        try
        {
            sent = useLiveSteering
                ? await adapter.SendLiveSteeringPromptAsync(sessionId, prompt, linkedCts.Token).ConfigureAwait(false)
                : await adapter.SendPromptToSessionAsync(sessionId, prompt, linkedCts.Token).ConfigureAwait(false);
        }
        finally
        {
            if (!sent)
            {
                ReleaseSessionWakeSlotOnFailure(task.Id, sessionId, reservationToken);
            }
        }

        if (sent)
        {
            if (allUnreadInlined && _messageService is not null && inlinedMessageIds.Count > 0)
            {
                try
                {
                    _messageService.MarkMessagesRead(task.Id, inlinedMessageIds);
                }
                catch (Exception ex)
                {
                    _logger.LogDebug(ex, "离线唤醒工单 #{TaskId} 后标记已读失败（忽略非致命异常）", task.Id);
                }
            }

            string channelLabel = useLiveSteering ? "实时插话" : "直接追发";
            _boardService.AppendTaskNotice(
                task.Id,
                $"无在线等待监听连接，已通过 {adapter.Name}（{channelLabel}）向原会话（{sessionId}）发送唤醒通知。");
            _logger.LogInformation(
                "已通过 {Adapter}（{Channel}）向工单 #{TaskId} 离线会话 {SessionId} 发送唤醒通知",
                adapter.Name,
                channelLabel,
                task.Id,
                sessionId);
        }

        return sent;
    }

    /// <summary>
    /// 统一解析指定工单对应的协调者唤醒会话：
    /// 1) 若存在非终态父单：优先匹配父单的常驻主管会话（<c>OrchestratorBindWait</c> / <c>SourceDesign</c> / <c>CreatorSessionId</c>），
    ///    严格按记录自身 <c>AdapterName</c> 解析适配器并校验 <c>IsAvailable &amp;&amp; (SupportsSessionResume || SupportsLiveSteering)</c>；
    ///    未命中则回退父单历史 <c>Arbitration</c> 会话、主 <c>SessionId</c> 与传统关联会话；
    /// 2) 若无父单（孤儿工单）：回退 <c>task.CreatorSessionId</c> / <c>task.CreatorAdapterName</c>（同样执行严格适配器能力校验）；
    /// 3) 严禁向已终态父单或与子单当前活跃施工会话相同的会话投递主管唤醒。
    /// </summary>
    public OrchestratorSessionResolution? ResolveOrchestratorSession(TaskItem task)
        => ResolveOrchestratorSession(task, preloadedParent: null, out _);

    internal OrchestratorSessionResolution? ResolveOrchestratorSession(
        TaskItem task,
        TaskItem? preloadedParent,
        out string? degradedReason)
    {
        ArgumentNullException.ThrowIfNull(task);
        degradedReason = null;

        HashSet<string> forbiddenChildSessions = CollectActiveChildWorkerSessionIds(task);
        long? resolvedParentId = null;

        if (task.ParentTaskId.HasValue)
        {
            TaskItem? parent = preloadedParent is not null && preloadedParent.Id == task.ParentTaskId.Value
                ? preloadedParent
                : _boardService.GetTaskDetail(task.ParentTaskId.Value)?.Task;
            if (parent is null || TaskStateMachine.IsTerminal(parent.Status))
            {
                degradedReason = "ParentTerminalOrMissing";
                return null;
            }

            resolvedParentId = parent.Id;

            // 1a. 父单常驻主管会话（OrchestratorBindWait / SourceDesign）：严格按记录自身 AdapterName 解析并校验追发/插话能力
            for (int i = parent.SessionRecords.Count - 1; i >= 0; i--)
            {
                TaskSessionRecord rec = parent.SessionRecords[i];
                if (string.IsNullOrWhiteSpace(rec.SessionId) || !IsPersistentOrchestratorPurpose(rec.Purpose))
                {
                    continue;
                }

                string sid = rec.SessionId.Trim();
                if (forbiddenChildSessions.Contains(sid))
                {
                    continue;
                }

                string candidateAdapterName = !string.IsNullOrWhiteSpace(rec.AdapterName)
                    ? rec.AdapterName.Trim()
                    : parent.AdapterName;
                if (TryResolveAdapterForCandidate(candidateAdapterName, strictCapabilityCheck: true, out IHarnessAdapter? resolvedAdapter, out string? skipReason))
                {
                    return new OrchestratorSessionResolution(
                        SessionId: sid,
                        AdapterName: resolvedAdapter!.Name,
                        Adapter: resolvedAdapter,
                        SourceKind: rec.Purpose!.Trim(),
                        ParentTaskId: parent.Id,
                        IsPersistentOrchestrator: true);
                }

                degradedReason ??= skipReason;
            }

            // 1b. 父单发起会话（parent.CreatorSessionId）：严格按 CreatorAdapterName 解析并校验能力
            if (!string.IsNullOrWhiteSpace(parent.CreatorSessionId))
            {
                string creatorSid = parent.CreatorSessionId.Trim();
                if (!forbiddenChildSessions.Contains(creatorSid))
                {
                    string creatorAdapterName = !string.IsNullOrWhiteSpace(parent.CreatorAdapterName)
                        ? parent.CreatorAdapterName.Trim()
                        : _boardService.Config.DefaultAdapter;
                    if (TryResolveAdapterForCandidate(creatorAdapterName, strictCapabilityCheck: true, out IHarnessAdapter? creatorAdapter, out string? skipReason))
                    {
                        return new OrchestratorSessionResolution(
                            SessionId: creatorSid,
                            AdapterName: creatorAdapter!.Name,
                            Adapter: creatorAdapter,
                            SourceKind: "ParentCreator",
                            ParentTaskId: parent.Id,
                            IsPersistentOrchestrator: true);
                    }

                    degradedReason ??= skipReason;
                }
            }

            // 1c. 兼容既有父单专用仲裁会话（Purpose == "Arbitration"），最新优先
            for (int i = parent.SessionIds.Count - 1; i >= 0; i--)
            {
                string? rawSid = parent.SessionIds[i]?.Trim();
                if (string.IsNullOrWhiteSpace(rawSid) || forbiddenChildSessions.Contains(rawSid))
                {
                    continue;
                }

                TaskSessionRecord? rec = FindSessionRecord(parent, rawSid);
                if (rec is null || !string.Equals(rec.Purpose, "Arbitration", StringComparison.OrdinalIgnoreCase))
                {
                    continue;
                }

                string arbAdapterName = !string.IsNullOrWhiteSpace(rec.AdapterName)
                    ? rec.AdapterName.Trim()
                    : parent.AdapterName;
                if (TryResolveAdapterForCandidate(arbAdapterName, strictCapabilityCheck: false, out IHarnessAdapter? arbAdapter, out _))
                {
                    return new OrchestratorSessionResolution(
                        SessionId: rawSid,
                        AdapterName: arbAdapter!.Name,
                        Adapter: arbAdapter,
                        SourceKind: "Arbitration",
                        ParentTaskId: parent.Id,
                        IsPersistentOrchestrator: false);
                }
            }

            // 1d. 父单当前主 SessionId（跳过不可追发的常驻记录与已处理记录）
            if (!string.IsNullOrWhiteSpace(parent.SessionId))
            {
                string primarySid = parent.SessionId.Trim();
                if (!forbiddenChildSessions.Contains(primarySid))
                {
                    TaskSessionRecord? primaryRec = FindSessionRecord(parent, primarySid);
                    if (primaryRec is null || !IsPersistentOrchestratorPurpose(primaryRec.Purpose))
                    {
                        string primaryAdapterName = TaskBoardService.ResolveCurrentSessionAdapter(parent, primarySid);
                        if (TryResolveAdapterForCandidate(primaryAdapterName, strictCapabilityCheck: false, out IHarnessAdapter? primaryAdapter, out _))
                        {
                            string sourceKind = string.Equals(primaryRec?.Purpose, "Arbitration", StringComparison.OrdinalIgnoreCase)
                                ? "Arbitration"
                                : "ParentSession";
                            return new OrchestratorSessionResolution(
                                SessionId: primarySid,
                                AdapterName: primaryAdapter!.Name,
                                Adapter: primaryAdapter,
                                SourceKind: sourceKind,
                                ParentTaskId: parent.Id,
                                IsPersistentOrchestrator: false);
                        }
                    }
                }
            }

            // 1e. 兼容传统关联会话（RegisterAssociatedSession，Purpose == null）
            for (int i = parent.SessionIds.Count - 1; i >= 0; i--)
            {
                string? rawSid = parent.SessionIds[i]?.Trim();
                if (string.IsNullOrWhiteSpace(rawSid) || forbiddenChildSessions.Contains(rawSid))
                {
                    continue;
                }

                TaskSessionRecord? rec = FindSessionRecord(parent, rawSid);
                if (rec is not null &&
                    (IsPersistentOrchestratorPurpose(rec.Purpose) ||
                     string.Equals(rec.Purpose, "Arbitration", StringComparison.OrdinalIgnoreCase)))
                {
                    continue;
                }

                string legacyAdapterName = TaskBoardService.ResolveCurrentSessionAdapter(parent, rawSid);
                if (TryResolveAdapterForCandidate(legacyAdapterName, strictCapabilityCheck: false, out IHarnessAdapter? legacyAdapter, out _))
                {
                    return new OrchestratorSessionResolution(
                        SessionId: rawSid,
                        AdapterName: legacyAdapter!.Name,
                        Adapter: legacyAdapter,
                        SourceKind: "LegacyAssociated",
                        ParentTaskId: parent.Id,
                        IsPersistentOrchestrator: false);
                }
            }

            // 父单未绑定或绑定适配器不可用时，回退至子单自身发起会话（task.CreatorSessionId）以防派发/执行失败静默失联
        }

        // 2. 无父单（孤儿工单）或父单无可用会话：回退 task.CreatorSessionId / task.CreatorAdapterName
        if (!string.IsNullOrWhiteSpace(task.CreatorSessionId))
        {
            string creatorSid = task.CreatorSessionId.Trim();
            if (forbiddenChildSessions.Contains(creatorSid))
            {
                degradedReason ??= "SelfSessionGuard";
                return null;
            }

            string creatorAdapterName = !string.IsNullOrWhiteSpace(task.CreatorAdapterName)
                ? task.CreatorAdapterName.Trim()
                : _boardService.Config.DefaultAdapter;
            if (TryResolveAdapterForCandidate(creatorAdapterName, strictCapabilityCheck: true, out IHarnessAdapter? creatorAdapter, out string? skipReason))
            {
                return new OrchestratorSessionResolution(
                    SessionId: creatorSid,
                    AdapterName: creatorAdapter!.Name,
                    Adapter: creatorAdapter,
                    SourceKind: "TaskCreator",
                    ParentTaskId: resolvedParentId,
                    IsPersistentOrchestrator: true);
            }

            degradedReason ??= skipReason;
        }

        return null;
    }

    private HashSet<string> CollectActiveChildWorkerSessionIds(TaskItem childTask)
    {
        HashSet<string> ids = new(StringComparer.OrdinalIgnoreCase);
        if (!string.IsNullOrWhiteSpace(childTask.SessionId))
        {
            ids.Add(childTask.SessionId.Trim());
        }

        if (_workflowRunRepository is not null)
        {
            try
            {
                WorkflowRunRecord? activeRun = _workflowRunRepository.GetActiveRunByTaskId(childTask.Id);
                if (activeRun is not null)
                {
                    if (!string.IsNullOrWhiteSpace(activeRun.SessionId))
                    {
                        ids.Add(activeRun.SessionId.Trim());
                    }

                    foreach (WorkflowActiveParallelBranch branch in activeRun.ActiveParallelBranches)
                    {
                        if (!branch.IsTerminal && !string.IsNullOrWhiteSpace(branch.SessionId))
                        {
                            ids.Add(branch.SessionId.Trim());
                        }
                    }
                }
            }
            catch
            {
                // 忽略只读探测异常
            }
        }

        return ids;
    }

    private bool TryResolveAdapterForCandidate(
        string? adapterName,
        bool strictCapabilityCheck,
        out IHarnessAdapter? adapter,
        out string? skipReason)
    {
        adapter = null;
        skipReason = null;

        string effectiveName = string.IsNullOrWhiteSpace(adapterName)
            ? _boardService.Config.DefaultAdapter
            : adapterName.Trim();
        if (string.IsNullOrWhiteSpace(effectiveName))
        {
            skipReason = "AdapterMissing";
            return false;
        }

        IHarnessAdapter resolved;
        try
        {
            resolved = _adapterRegistry.Resolve(effectiveName);
        }
        catch
        {
            skipReason = "AdapterNotRegistered";
            return false;
        }

        if (!resolved.IsAvailable)
        {
            skipReason = "AdapterUnavailable";
            return false;
        }

        if (strictCapabilityCheck &&
            !resolved.Capabilities.SupportsSessionResume &&
            !resolved.Capabilities.SupportsLiveSteering)
        {
            skipReason = "AdapterNoResume";
            return false;
        }

        adapter = resolved;
        return true;
    }

    private static bool IsPersistentOrchestratorPurpose(string? purpose) =>
        string.Equals(purpose, "OrchestratorBindWait", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(purpose, "SourceDesign", StringComparison.OrdinalIgnoreCase);

    /// <summary>
    /// 扩范围审批通过并完成 VCS 水合后，自动唤醒工单当前活跃施工会话（含并行活跃分支）：
    /// - 遵守 Running 态仅 SupportsLiveSteering 走 SendLiveSteeringPromptAsync、Idle 态 SupportsSessionResume 走 SendPromptToSessionAsync；
    /// - 对不支持追发的适配器（如 Antigravity）或无法即时投递的 Running 态一次性 CLI（Claude Code/Codex），
    ///   安全降级写入 NextStepBoundary 补充指令并记 SystemNotice。
    /// </summary>
    public Task<bool> TryWakeWorkerAfterScopeApprovedAsync(
        long taskId,
        TaskScopeRevision revision,
        IReadOnlyList<string> newlyAddedPaths,
        CancellationToken cancellationToken = default)
        => TryWakeWorkerAfterScopeApprovedAsync(taskId, revision, newlyAddedPaths, notificationMessageId: null, cancellationToken);

    public Task<bool> TryWakeWorkerAfterScopeApprovedAsync(
        long taskId,
        TaskScopeRevision revision,
        IReadOnlyList<string> newlyAddedPaths,
        long? notificationMessageId,
        CancellationToken cancellationToken = default)
    {
        ArgumentNullException.ThrowIfNull(revision);
        IReadOnlyList<string> paths = newlyAddedPaths is { Count: > 0 }
            ? newlyAddedPaths
            : revision.AddedPaths;
        return TryWakeWorkerAfterScopeApprovedCoreAsync(
            taskId,
            paths,
            revision.Revision,
            approvalSummary: revision.ApprovalText,
            notificationMessageId: notificationMessageId,
            cancellationToken: cancellationToken);
    }

    public Task<bool> TryWakeWorkerAfterScopeApprovedAsync(
        long taskId,
        IReadOnlyList<string> approvedPaths,
        int scopeRevision,
        CancellationToken cancellationToken = default)
        => TryWakeWorkerAfterScopeApprovedCoreAsync(
            taskId,
            approvedPaths,
            scopeRevision,
            approvalSummary: null,
            notificationMessageId: null,
            cancellationToken: cancellationToken);

    private async Task<bool> TryWakeWorkerAfterScopeApprovedCoreAsync(
        long taskId,
        IReadOnlyList<string> approvedPaths,
        int scopeRevision,
        string? approvalSummary,
        long? notificationMessageId,
        CancellationToken cancellationToken = default)
    {
        if (IsDisposed || _boardService.Runtime.HibernateActive)
        {
            return false;
        }

        TaskItem? task = _boardService.GetTaskDetail(taskId)?.Task;
        if (task is null || task.IsArchived || TaskStateMachine.IsTerminal(task.Status))
        {
            return false;
        }

        if (task.Status == Enum_TaskStatus.Waiting &&
            task.WaitKind is Enum_WaitKind.WorkflowApproval or Enum_WaitKind.HumanAction or Enum_WaitKind.UserPaused)
        {
            return false;
        }

        if (_collaborationWaitHub.HasActiveWaiter(task.Id))
        {
            return false;
        }

        if (task.Status == Enum_TaskStatus.Waiting)
        {
            try
            {
                task = _boardService.ResumeFromWaiting(
                    task.Id,
                    $"扩范围 Rev.{scopeRevision} 已批准并水合，自动恢复等待中的施工会话继续执行。");
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "扩范围批准后恢复工单 #{TaskId} Waiting 状态失败（忽略非致命异常）", task.Id);
            }
        }

        WorkflowRunRecord? activeRun = null;
        if (_workflowRunRepository is not null)
        {
            try
            {
                activeRun = _workflowRunRepository.GetActiveRunByTaskId(task.Id);
            }
            catch
            {
                activeRun = null;
            }
        }

        List<(string SessionId, string AdapterName)> targets = [];
        HashSet<string> seenSessions = new(StringComparer.OrdinalIgnoreCase);
        if (activeRun is not null && activeRun.ActiveParallelBranches.Count > 0)
        {
            foreach (WorkflowActiveParallelBranch branch in activeRun.ActiveParallelBranches)
            {
                if (branch.IsTerminal || string.IsNullOrWhiteSpace(branch.SessionId))
                {
                    continue;
                }

                string sid = branch.SessionId.Trim();
                if (seenSessions.Add(sid))
                {
                    string adapterName = !string.IsNullOrWhiteSpace(branch.AdapterName)
                        ? branch.AdapterName.Trim()
                        : TaskBoardService.ResolveCurrentSessionAdapter(task, sid);
                    targets.Add((sid, adapterName));
                }
            }
        }
        else if (activeRun is not null)
        {
            string? activeStepSessionId = ResolveCurrentStepSessionId(activeRun);
            if (!string.IsNullOrWhiteSpace(activeStepSessionId) && seenSessions.Add(activeStepSessionId))
            {
                string adapterName = !string.IsNullOrWhiteSpace(activeRun.AdapterName)
                    ? activeRun.AdapterName.Trim()
                    : TaskBoardService.ResolveCurrentSessionAdapter(task, activeStepSessionId);
                targets.Add((activeStepSessionId, adapterName));
            }
        }

        if (targets.Count == 0 && !string.IsNullOrWhiteSpace(task.SessionId))
        {
            string sid = task.SessionId.Trim();
            if (seenSessions.Add(sid))
            {
                targets.Add((sid, TaskBoardService.ResolveCurrentSessionAdapter(task, sid)));
            }
        }

        string wakePrompt = BuildScopeApprovedWorkerWakePrompt(task.Id, scopeRevision, approvedPaths, approvalSummary);
        if (targets.Count == 0)
        {
            DegradeScopeApprovedWake(task.Id, activeRun?.RunId, scopeRevision, wakePrompt, "NoActiveSession");
            return false;
        }

        long coveredMsgId = Math.Max(notificationMessageId ?? 0, GetMaxUnreadMessageId(task.Id));
        int wokenCount = 0;
        int dedupedCount = 0;
        string? lastDegradeReason = null;
        foreach ((string sessionId, string adapterName) in targets)
        {
            if (!IsSessionStillActiveForCurrentStep(task.Id, sessionId))
            {
                lastDegradeReason ??= "SessionStepAdvanced";
                continue;
            }

            IHarnessAdapter adapter;
            try
            {
                adapter = _adapterRegistry.Resolve(adapterName);
            }
            catch
            {
                lastDegradeReason ??= "AdapterNotRegistered";
                continue;
            }

            if (!adapter.IsAvailable)
            {
                lastDegradeReason ??= "AdapterUnavailable";
                continue;
            }

            AdapterSessionStatus? status = await TryGetSessionStatusSafeAsync(adapter, sessionId, cancellationToken).ConfigureAwait(false);
            if (!IsSessionStillActiveForCurrentStep(task.Id, sessionId))
            {
                lastDegradeReason ??= "SessionStepAdvanced";
                continue;
            }

            if (status?.RunState == Enum_SessionRunState.Running)
            {
                if (adapter.Capabilities.SupportsLiveSteering)
                {
                    if (!TryReserveSessionWakeSlot(task.Id, sessionId, isScopeApprovedWake: true, coveredMsgId, out Guid reservationToken))
                    {
                        dedupedCount++;
                        continue;
                    }

                    bool steered = false;
                    try
                    {
                        steered = await adapter
                            .SendLiveSteeringPromptAsync(sessionId, wakePrompt, cancellationToken)
                            .ConfigureAwait(false);
                    }
                    finally
                    {
                        if (!steered)
                        {
                            ReleaseSessionWakeSlotOnFailure(task.Id, sessionId, reservationToken);
                        }
                    }

                    if (steered)
                    {
                        wokenCount++;
                        continue;
                    }

                    lastDegradeReason ??= "LiveSteeringFailed";
                }
                else
                {
                    lastDegradeReason ??= "RunningNoLiveSteering";
                }
            }
            else if (status?.RunState == Enum_SessionRunState.NotFound)
            {
                lastDegradeReason ??= "SessionNotFound";
            }
            else
            {
                if (adapter.Capabilities.SupportsSessionResume)
                {
                    if (!TryReserveSessionWakeSlot(task.Id, sessionId, isScopeApprovedWake: true, coveredMsgId, out Guid reservationToken))
                    {
                        dedupedCount++;
                        continue;
                    }

                    bool resumed = false;
                    try
                    {
                        resumed = await adapter
                            .SendPromptToSessionAsync(sessionId, wakePrompt, cancellationToken)
                            .ConfigureAwait(false);
                    }
                    finally
                    {
                        if (!resumed)
                        {
                            ReleaseSessionWakeSlotOnFailure(task.Id, sessionId, reservationToken);
                        }
                    }

                    if (resumed)
                    {
                        wokenCount++;
                        continue;
                    }

                    lastDegradeReason ??= "SendPromptFailed";
                }
                else
                {
                    lastDegradeReason ??= "AdapterNoResume";
                }
            }
        }

        if (wokenCount > 0)
        {
            MarkScopeApprovedNotificationRead(task.Id, scopeRevision, notificationMessageId);
            _boardService.AppendTaskNotice(
                task.Id,
                $"扩范围 Rev.{scopeRevision} 批准并水合后已自动唤醒 {wokenCount} 个施工会话继续执行。",
                detail: $"ScopeApprovedWakeSent; ScopeRevision={scopeRevision}; WokenSessions={wokenCount}");
            return true;
        }

        if (dedupedCount > 0)
        {
            MarkScopeApprovedNotificationRead(task.Id, scopeRevision, notificationMessageId);
            _logger.LogDebug(
                "工单 #{TaskId} 扩范围 Rev.{ScopeRevision} 唤醒命中短去重窗口（DedupedSessions={Count}），跳过重复唤醒。",
                task.Id,
                scopeRevision,
                dedupedCount);
            return false;
        }

        DegradeScopeApprovedWake(task.Id, activeRun?.RunId, scopeRevision, wakePrompt, lastDegradeReason ?? "AdapterNoResume");
        return false;
    }

    private void MarkScopeApprovedNotificationRead(long taskId, int scopeRevision, long? notificationMessageId)
    {
        if (_messageService is null)
        {
            return;
        }

        try
        {
            if (notificationMessageId.HasValue && notificationMessageId.Value > 0)
            {
                _messageService.MarkMessagesRead(taskId, [notificationMessageId.Value]);
                return;
            }

            string revMarker = $"Scope Rev.{scopeRevision}";
            List<long> matchedIds = _messageService
                .GetMessages(taskId, unreadOnly: true)
                .Where(m => m.Kind == Enum_MessageKind.Reply &&
                            m.Content.Contains(revMarker, StringComparison.Ordinal))
                .Select(m => m.Id)
                .ToList();
            if (matchedIds.Count > 0)
            {
                _messageService.MarkMessagesRead(taskId, matchedIds);
            }
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "扩范围批准唤醒后标记工单 #{TaskId} Reply 通知已读失败（非致命）", taskId);
        }
    }

    private long GetMaxUnreadMessageId(long taskId)
    {
        if (_messageService is null)
        {
            return 0;
        }

        try
        {
            IReadOnlyList<TaskMessage> unread = _messageService.GetMessages(taskId, unreadOnly: true);
            return unread.Count > 0 ? unread.Max(m => m.Id) : 0;
        }
        catch
        {
            return 0;
        }
    }

    private string? ResolveCurrentStepSessionId(WorkflowRunRecord activeRun)
    {
        if (!string.IsNullOrWhiteSpace(activeRun.CurrentExecutionId) && _workflowRunRepository is not null)
        {
            try
            {
                WorkflowStepExecutionRecord? currentExec = _workflowRunRepository.GetStepExecution(activeRun.CurrentExecutionId);
                if (currentExec is not null)
                {
                    if (currentExec.EndedAtUtc.HasValue)
                    {
                        return null;
                    }

                    if (!string.IsNullOrWhiteSpace(currentExec.SessionId))
                    {
                        return currentExec.SessionId.Trim();
                    }
                }
            }
            catch
            {
                // 回退到 activeRun.SessionId
            }
        }

        return string.IsNullOrWhiteSpace(activeRun.SessionId) ? null : activeRun.SessionId.Trim();
    }

    private bool IsSessionStillActiveForCurrentStep(long taskId, string sessionId)
    {
        if (_workflowRunRepository is null || string.IsNullOrWhiteSpace(sessionId))
        {
            return true;
        }

        WorkflowRunRecord? activeRun;
        try
        {
            activeRun = _workflowRunRepository.GetActiveRunByTaskId(taskId);
        }
        catch
        {
            return true;
        }

        if (activeRun is null)
        {
            return true;
        }

        string trimmedSid = sessionId.Trim();
        if (activeRun.ActiveParallelBranches.Count > 0)
        {
            List<string> branchSessions = activeRun.ActiveParallelBranches
                .Where(b => !b.IsTerminal && !string.IsNullOrWhiteSpace(b.SessionId))
                .Select(b => b.SessionId!.Trim())
                .ToList();
            return branchSessions.Count == 0 ||
                   branchSessions.Contains(trimmedSid, StringComparer.OrdinalIgnoreCase);
        }

        if (!string.IsNullOrWhiteSpace(activeRun.CurrentExecutionId))
        {
            try
            {
                WorkflowStepExecutionRecord? currentExec = _workflowRunRepository.GetStepExecution(activeRun.CurrentExecutionId);
                if (currentExec is not null)
                {
                    if (currentExec.EndedAtUtc.HasValue)
                    {
                        return false;
                    }

                    if (!string.IsNullOrWhiteSpace(currentExec.SessionId))
                    {
                        return string.Equals(currentExec.SessionId.Trim(), trimmedSid, StringComparison.OrdinalIgnoreCase);
                    }
                }
            }
            catch
            {
                // 忽略异常回退 activeRun.SessionId
            }
        }

        if (!string.IsNullOrWhiteSpace(activeRun.SessionId))
        {
            return string.Equals(activeRun.SessionId.Trim(), trimmedSid, StringComparison.OrdinalIgnoreCase);
        }

        return true;
    }

    private bool TryReserveSessionWakeSlot(
        long taskId,
        string sessionId,
        bool isScopeApprovedWake,
        long coveredMaxMessageId,
        out Guid reservationToken)
        => TryReserveSessionWakeSlot(taskId, sessionId, isScopeApprovedWake, coveredMaxMessageId, wakeReason: null, out reservationToken);

    private bool TryReserveSessionWakeSlot(
        long taskId,
        string sessionId,
        bool isScopeApprovedWake,
        long coveredMaxMessageId,
        string? wakeReason,
        out Guid reservationToken)
    {
        TimeSpan window = SessionWakeDedupeWindowDuration;
        DateTimeOffset now = UtcNowProvider();
        reservationToken = Guid.NewGuid();
        if (window <= TimeSpan.Zero)
        {
            return true;
        }

        string normalizedSid = sessionId.Trim();
        string? normalizedReason = string.IsNullOrWhiteSpace(wakeReason) ? null : wakeReason.Trim();
        (long, string) key = (taskId, normalizedSid);
        lock (_sessionWakeDedupeLock)
        {
            if (_recentSessionWakes.TryGetValue(key, out RecentSessionWakeRecord? existing) &&
                (now - existing.WokenAtUtc) < window)
            {
                bool isDistinctExplicitWake =
                    !existing.IsScopeApprovedWake &&
                    !isScopeApprovedWake &&
                    normalizedReason is not null &&
                    !string.Equals(existing.Reason, normalizedReason, StringComparison.Ordinal);

                // 扩范围批准唤醒在短窗口内严格去重（含后续并发离线消息唤醒）；
                // 普通离线唤醒在收到更新未读消息或显式不同原因（如人工 ForceWake）时放行。
                if (!isDistinctExplicitWake &&
                    (isScopeApprovedWake || existing.IsScopeApprovedWake || coveredMaxMessageId <= existing.CoveredMaxMessageId))
                {
                    return false;
                }
            }

            long nextCoveredId = Math.Max(coveredMaxMessageId, existing?.CoveredMaxMessageId ?? 0);
            _recentSessionWakes[key] = new RecentSessionWakeRecord(reservationToken, now, nextCoveredId, isScopeApprovedWake, normalizedReason);
            if (_recentSessionWakes.Count >= 256)
            {
                List<(long, string)> expired = _recentSessionWakes
                    .Where(kv => (now - kv.Value.WokenAtUtc) >= window)
                    .Select(kv => kv.Key)
                    .ToList();
                foreach ((long, string) k in expired)
                {
                    _recentSessionWakes.Remove(k);
                }
            }

            return true;
        }
    }

    private void ReleaseSessionWakeSlotOnFailure(long taskId, string sessionId, Guid reservationToken)
    {
        string normalizedSid = sessionId.Trim();
        (long, string) key = (taskId, normalizedSid);
        lock (_sessionWakeDedupeLock)
        {
            if (_recentSessionWakes.TryGetValue(key, out RecentSessionWakeRecord? current) &&
                current.ReservationToken == reservationToken)
            {
                _recentSessionWakes.Remove(key);
            }
        }
    }

    private void DegradeScopeApprovedWake(
        long taskId,
        string? workflowRunId,
        int scopeRevision,
        string wakePrompt,
        string reason)
    {
        if (_steeringService is not null)
        {
            try
            {
                _steeringService.EnqueueNote(taskId, new EnqueueSteeringNoteRequest
                {
                    Content = wakePrompt,
                    Author = "system:scope_approved",
                    DeliveryMode = Enum_SteeringDeliveryMode.NextStepBoundary,
                    WorkflowRunId = workflowRunId,
                    DeliveryChannel = SteeringDeliveryChannels.DEGRADED_TO_STEP_BOUNDARY
                });
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "扩范围批准降级写入 TaskSteeringNote 失败（TaskId=#{TaskId}，非致命）", taskId);
            }
        }

        _boardService.AppendTaskNotice(
            taskId,
            $"扩范围 Rev.{scopeRevision} 已批准水合，当前施工会话不支持直接唤醒（{reason}），已安全降级排队等待下一步恢复。",
            detail: $"ScopeApprovedWakeDegraded; ScopeRevision={scopeRevision}; Reason={reason}");
    }

    internal static string BuildScopeApprovedWorkerWakePrompt(
        long taskId,
        int scopeRevision,
        IReadOnlyList<string>? approvedPaths,
        string? approvalSummary = null)
    {
        List<string> cleanPaths = approvedPaths is null
            ? []
            : approvedPaths.Where(p => !string.IsNullOrWhiteSpace(p)).Select(p => p.Trim()).ToList();
        string pathsPreview = cleanPaths.Count > 0
            ? string.Join(", ", cleanPaths.Take(4)) + (cleanPaths.Count > 4 ? $" +{cleanPaths.Count - 4}" : string.Empty)
            : "(已更新)";
        string trimmedApproval = TruncateForSummary(approvalSummary, 400);
        if (!string.IsNullOrWhiteSpace(trimmedApproval))
        {
            return $"[AgentBoard 扩范围已批] #{taskId} Rev.{scopeRevision} 已放行并水合：{pathsPreview}。审批意见：{trimmedApproval}。请继续当前步骤。";
        }

        string raw = $"[AgentBoard 扩范围已批] #{taskId} Rev.{scopeRevision} 已放行并水合：{pathsPreview}。请继续当前步骤。";
        if (Encoding.UTF8.GetByteCount(raw) <= MAX_SCOPE_APPROVED_WORKER_WAKE_BYTES)
        {
            return raw;
        }

        const string suffix = "…。请继续当前步骤。";
        int budget = MAX_SCOPE_APPROVED_WORKER_WAKE_BYTES - Encoding.UTF8.GetByteCount(suffix);
        return VcsTextDiffBuilder.TakeUtf8Prefix(raw, Math.Max(64, budget)).TrimEnd() + suffix;
    }

    public async Task<bool> TryWakeParentDesignerAsync(ParentEscalationEvent escalation, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(escalation);
        if (IsDisposed || _boardService.Runtime.HibernateActive)
        {
            return false;
        }

        using CancellationTokenSource linkedCts = CreateLinkedDisposeCts(cancellationToken);
        long lockKey = ResolveEscalationLockKey(escalation);
        RefCountedAsyncLock parentLock = AcquireParentArbitrationLock(lockKey);
        bool entered = false;
        try
        {
            await parentLock.WaitAsync(linkedCts.Token).ConfigureAwait(false);
            entered = true;
            if (IsDisposed || _boardService.Runtime.HibernateActive)
            {
                return false;
            }

            return await TryWakeParentDesignerUnderLockAsync(escalation, lockKey, linkedCts.Token).ConfigureAwait(false);
        }
        finally
        {
            if (entered)
            {
                parentLock.ReleaseSemaphore();
            }

            ReleaseParentArbitrationLock(lockKey, parentLock);
        }
    }

    private RefCountedAsyncLock AcquireParentArbitrationLock(long lockKey)
    {
        lock (_parentArbitrationLocksSync)
        {
            if (!_parentArbitrationLocks.TryGetValue(lockKey, out RefCountedAsyncLock? gate) || !gate.TryAddRef())
            {
                gate = new RefCountedAsyncLock();
                gate.TryAddRef();
                _parentArbitrationLocks[lockKey] = gate;
            }

            return gate;
        }
    }

    private void ReleaseParentArbitrationLock(long lockKey, RefCountedAsyncLock gate)
    {
        bool shouldDispose = false;
        lock (_parentArbitrationLocksSync)
        {
            gate.ReleaseRef();
            if (gate.RefCount == 0)
            {
                if (_parentArbitrationLocks.TryGetValue(lockKey, out RefCountedAsyncLock? current) &&
                    ReferenceEquals(current, gate))
                {
                    _parentArbitrationLocks.Remove(lockKey);
                }

                gate.MarkRetired();
                shouldDispose = true;
            }
        }

        if (shouldDispose)
        {
            gate.RetireAndDisposeIfUnreferenced();
        }
    }

    private int GetArbitrationTurnsForSession(string sessionId)
    {
        lock (_arbitrationTurnsLock)
        {
            return _arbitrationTurnsBySession.TryGetValue(sessionId, out (int Turns, DateTimeOffset LastUpdatedUtc) entry)
                ? entry.Turns
                : 0;
        }
    }

    private void IncrementArbitrationTurnsForSession(string sessionId)
    {
        DateTimeOffset now = UtcNowProvider();
        lock (_arbitrationTurnsLock)
        {
            int nextTurns = _arbitrationTurnsBySession.TryGetValue(sessionId, out (int Turns, DateTimeOffset LastUpdatedUtc) existing)
                ? existing.Turns + 1
                : 1;
            _arbitrationTurnsBySession[sessionId] = (nextTurns, now);
            TrimArbitrationTurnsCacheUnderLock();
        }
    }

    private void SetArbitrationTurnsForSession(string sessionId, int turns)
    {
        DateTimeOffset now = UtcNowProvider();
        lock (_arbitrationTurnsLock)
        {
            _arbitrationTurnsBySession[sessionId] = (turns, now);
            TrimArbitrationTurnsCacheUnderLock();
        }
    }

    private void TrimArbitrationTurnsCacheUnderLock()
    {
        if (_arbitrationTurnsBySession.Count <= MAX_ARBITRATION_TURNS_CACHE_SIZE)
        {
            return;
        }

        int removeCount = _arbitrationTurnsBySession.Count - (MAX_ARBITRATION_TURNS_CACHE_SIZE / 2);
        List<string> oldestKeys = _arbitrationTurnsBySession
            .OrderBy(kv => kv.Value.LastUpdatedUtc)
            .Take(removeCount)
            .Select(kv => kv.Key)
            .ToList();
        foreach (string key in oldestKeys)
        {
            _arbitrationTurnsBySession.Remove(key);
        }
    }

    private static long ResolveEscalationLockKey(ParentEscalationEvent escalation)
        => escalation.HasParentTask ? escalation.ParentTaskId : -Math.Max(1L, escalation.ChildTaskId);

    private async Task<bool> TryWakeParentDesignerUnderLockAsync(
        ParentEscalationEvent escalation,
        long lockKey,
        CancellationToken cancellationToken)
    {
        TaskItem? parent = null;
        if (escalation.HasParentTask)
        {
            parent = _boardService.GetTaskDetail(escalation.ParentTaskId)?.Task;
            if (parent is null || TaskStateMachine.IsTerminal(parent.Status))
            {
                return false;
            }

            // 仅当父单存在活跃的 CollaborationWaitHub（agentboard wait collab）监听时才由其实时接收信箱唤醒；
            // 注意：SessionWakeHub（agentboard wait task）只监听前置工单全部完成派发，不会因信箱消息唤醒，严禁据此跳过追发！
            if (_collaborationWaitHub.HasActiveWaiter(parent.Id))
            {
                _boardService.AppendTaskNotice(
                    parent.Id,
                    $"子工单 #{escalation.ChildTaskId} 升级事件已投递至在线等待中的父单会话。");
                return true;
            }
        }

        TaskItem? childTask = _boardService.GetTaskDetail(escalation.ChildTaskId)?.Task;
        if (parent is null && childTask is null)
        {
            return false;
        }

        // 锁内二次复核：若携带 PendingScopeRevisionId 且该申请已被裁决（Approved/Rejected/Superseded），直接跳过重复唤醒。
        if (escalation.PendingScopeRevisionId.HasValue && _governanceService is not null)
        {
            TaskScopeRevision? rev = _governanceService
                .GetGovernanceDetail(escalation.ChildTaskId)
                .ScopeRevisions
                .FirstOrDefault(r => r.Id == escalation.PendingScopeRevisionId.Value);
            if (rev is not null && rev.Status != Enum_ScopeRevisionStatus.Pending)
            {
                _logger.LogInformation(
                    "工单 #{ChildTaskId} 扩范围申请 #{RevId} 在锁内复核已裁决为 {Status}，跳过重复唤醒。",
                    escalation.ChildTaskId,
                    rev.Id,
                    rev.Status);
                return true;
            }
        }
        else if (IsFailureEscalationKind(escalation.EscalationKind))
        {
            if (childTask is not null &&
                childTask.Status is Enum_TaskStatus.Done or Enum_TaskStatus.Cancelled or Enum_TaskStatus.Running or Enum_TaskStatus.Queued or Enum_TaskStatus.MergeQueued)
            {
                _logger.LogInformation(
                    "工单 #{ChildTaskId}（{Kind}）在锁内复核已恢复为 {Status}，跳过重复唤醒。",
                    escalation.ChildTaskId,
                    escalation.EscalationKind,
                    childTask.Status);
                return true;
            }
        }

        BoardConfigHotReloader.TryRefreshMainConfigInPlace(_boardService.Config);
        if (parent is not null &&
            _boardService.Config.EnableFastScopeArbiter &&
            _governanceService is not null &&
            escalation.PendingScopeRevisionId.HasValue &&
            (string.Equals(escalation.EscalationKind, "ScopeExpandPending", StringComparison.OrdinalIgnoreCase) ||
             string.Equals(escalation.EscalationKind, "CHILD_SCOPE_EXPAND_REQUESTED", StringComparison.OrdinalIgnoreCase)))
        {
            if (await TryRunFastScopeArbiterAsync(parent, escalation, cancellationToken).ConfigureAwait(false))
            {
                return true;
            }
        }

        // 解析统一协调者会话（父单常驻主管优先，无父单回退 CreatorSessionId）
        TaskItem targetChildForResolve = childTask ?? new TaskItem
        {
            Id = escalation.ChildTaskId,
            ParentTaskId = parent?.Id,
            Title = escalation.ChildTaskTitle
        };
        OrchestratorSessionResolution? resolved = ResolveOrchestratorSession(
            targetChildForResolve,
            parent,
            out string? resolveDegradedReason);

        // 事件总线 10s 防抖与同组去重：按 (targetSessionId, childTaskId, eventGroup, correlationId) 去重
        DateTimeOffset now = UtcNowProvider();
        string eventGroup = ResolveEventGroup(escalation);
        string correlationId = ResolveCorrelationId(escalation, eventGroup);
        string targetSessionKey = resolved?.SessionId
            ?? (parent is not null ? $"parent:{parent.Id}" : $"orphan:{escalation.ChildTaskId}");
        string eventDedupeKey = $"{targetSessionKey}|{escalation.ChildTaskId}|{eventGroup}|{correlationId}";
        int debounceSeconds = Math.Max(0, _boardService.Config.OrchestratorEventDebounceSeconds);
        if (debounceSeconds > 0)
        {
            TimeSpan debounceWindow = TimeSpan.FromSeconds(debounceSeconds);
            if (_recentOrchestratorEvents.TryGetValue(eventDedupeKey, out DateTimeOffset lastEventAt) &&
                (now - lastEventAt) < debounceWindow)
            {
                _logger.LogInformation(
                    "协调者事件命中 {DebounceSeconds}s 去重防抖窗口（Target={Target}, Child=#{ChildTaskId}, Group={Group}, Correlation={Correlation}），跳过重复唤醒。",
                    debounceSeconds,
                    targetSessionKey,
                    escalation.ChildTaskId,
                    eventGroup,
                    correlationId);
                return false;
            }
        }

        // 智能冷却抑制唤醒风暴（仅作用于父单仲裁冷却窗口）：
        // - 不携带新 PendingScopeRevisionId 的事件按 (ParentTaskId, ChildTaskId) 冷却，依赖未读信箱抑制短时重复唤醒；
        // - 携带新 PendingScopeRevisionId 的事件允许进锁复核仍为 Pending 后唤醒（仅对同一 PendingScopeRevisionId 去重冷却），防止漏批。
        int burstCooldownSeconds = Math.Max(0, _boardService.Config.ArbitrationBurstCooldownSeconds);
        (long ParentTaskId, long ChildTaskId) pairKey = (parent?.Id ?? 0, escalation.ChildTaskId);
        if (parent is not null && burstCooldownSeconds > 0)
        {
            TimeSpan cooldown = TimeSpan.FromSeconds(burstCooldownSeconds);
            if (!escalation.PendingScopeRevisionId.HasValue)
            {
                if (_lastArbitrationWakeByPair.TryGetValue(pairKey, out DateTimeOffset lastPairWake) &&
                    (now - lastPairWake) < cooldown)
                {
                    TimeSpan remaining = cooldown - (now - lastPairWake) + TimeSpan.FromMilliseconds(150);
                    _logger.LogInformation(
                        "父单 #{ParentTaskId} ← 子单 #{ChildTaskId}（{Kind}）命中 {Cooldown}s 仲裁冷却窗口，已安排 {DelayMs}ms 后延后复核补唤醒。",
                        parent.Id,
                        escalation.ChildTaskId,
                        escalation.EscalationKind,
                        burstCooldownSeconds,
                        (int)remaining.TotalMilliseconds);
                    ScheduleDeferredWake(lockKey, escalation, remaining);
                    return false;
                }
            }
            else if (_lastWokenPendingRevisionAt.TryGetValue(escalation.PendingScopeRevisionId.Value, out DateTimeOffset lastRevWake) &&
                     (now - lastRevWake) < cooldown)
            {
                TimeSpan remaining = cooldown - (now - lastRevWake) + TimeSpan.FromMilliseconds(150);
                _logger.LogInformation(
                    "父单 #{ParentTaskId} ← 子单 #{ChildTaskId} 同一待审扩范围申请 #{RevId} 命中 {Cooldown}s 冷却窗口，已安排 {DelayMs}ms 后延后复核补唤醒。",
                    parent.Id,
                    escalation.ChildTaskId,
                    escalation.PendingScopeRevisionId.Value,
                    burstCooldownSeconds,
                    (int)remaining.TotalMilliseconds);
                ScheduleDeferredWake(lockKey, escalation, remaining);
                return false;
            }
        }

        int maxTurnsPerSession = _boardService.Config.MaxArbitrationTurnsPerSession;
        bool rotatedDueToTurnLimit = false;
        int previousTurnCount = 0;
        string? existingSessionId = resolved?.SessionId;

        if (resolved is not null)
        {
            AdapterSessionStatus? preStatus = await TryGetSessionStatusSafeAsync(
                resolved.Adapter,
                resolved.SessionId,
                cancellationToken).ConfigureAwait(false);

            // Running 态严格通道区分：
            // - 支持 SupportsLiveSteering -> 调 SendLiveSteeringPromptAsync；
            // - 仅支持 SupportsSessionResume（如 Claude Code / Codex）-> 绝不调 SendPromptToSessionAsync 并发双启，转延后补唤醒并记事件。
            if (preStatus?.RunState == Enum_SessionRunState.Running)
            {
                if (resolved.Adapter.Capabilities.SupportsLiveSteering)
                {
                    string livePrompt = await BuildOrchestratorWakePromptAsync(
                        parent,
                        targetChildForResolve,
                        escalation,
                        resolved.Adapter.Capabilities.PromptProfile,
                        cancellationToken).ConfigureAwait(false);
                    bool steered = await resolved.Adapter
                        .SendLiveSteeringPromptAsync(resolved.SessionId, livePrompt, cancellationToken)
                        .ConfigureAwait(false);
                    if (steered)
                    {
                        if (string.Equals(resolved.SourceKind, "Arbitration", StringComparison.OrdinalIgnoreCase))
                        {
                            IncrementArbitrationTurnsForSession(resolved.SessionId);
                        }

                        RecordOrchestratorEventDispatched(eventDedupeKey, parent, pairKey, escalation.PendingScopeRevisionId, debounceSeconds, burstCooldownSeconds);
                        AppendOrchestratorWakeSuccessNotices(parent, escalation.ChildTaskId, resolved, escalation.EscalationKind, liveSteered: true);
                        return true;
                    }
                }

                long noticeTaskId = parent?.Id ?? escalation.ChildTaskId;
                _boardService.AppendTaskNotice(
                    noticeTaskId,
                    $"协调者会话（{resolved.SessionId}，适配器：{resolved.AdapterName}）正在运行中（Running）且未执行即时插话，已跳过并发追发/双开并登记延后补唤醒；工单 #{escalation.ChildTaskId} 的{FormatKindLabel(escalation.EscalationKind)}待空闲后补投。",
                    detail: $"OrchestratorWakeDeferred; SessionId={resolved.SessionId}; Adapter={resolved.AdapterName}; SupportsLiveSteering={resolved.Adapter.Capabilities.SupportsLiveSteering}");
                _logger.LogInformation(
                    "协调者会话 {SessionId}（适配器 {Adapter}）仍为 Running 且未即时插话，跳过并发追发/双开并登记延后补唤醒（子单 #{ChildTaskId}）",
                    resolved.SessionId,
                    resolved.AdapterName,
                    escalation.ChildTaskId);
                ScheduleDeferredWake(lockKey, escalation, DeferredWakePollDelay);
                return false;
            }

            // R1-P0-3：MaxArbitrationTurnsPerSession 轮换严格限定 Purpose == "Arbitration"，永不对常驻主管会话触发轮换！
            bool isArbitrationSession = string.Equals(resolved.SourceKind, "Arbitration", StringComparison.OrdinalIgnoreCase);
            if (isArbitrationSession)
            {
                previousTurnCount = GetArbitrationTurnsForSession(resolved.SessionId);
                rotatedDueToTurnLimit = maxTurnsPerSession > 0 && previousTurnCount >= maxTurnsPerSession;
            }

            // 对常驻主管会话，Idle 态追发要求适配器支持 SupportsSessionResume；不支持（如 Antigravity）则安全降级并允许父单回退仲裁。
            if (resolved.IsPersistentOrchestrator && !resolved.Adapter.Capabilities.SupportsSessionResume)
            {
                long noticeTaskId = parent?.Id ?? escalation.ChildTaskId;
                _boardService.AppendTaskNotice(
                    noticeTaskId,
                    $"协调者会话（{resolved.SessionId}，适配器：{resolved.AdapterName}）处于空闲且不支持会话续跑，已安全降级处理。",
                    detail: $"OrchestratorWakeDegraded; Reason=AdapterNoResume; SessionId={resolved.SessionId}; Adapter={resolved.AdapterName}");
                resolveDegradedReason ??= "AdapterNoResume";
                if (parent is null)
                {
                    return false;
                }
            }
            else if (!rotatedDueToTurnLimit && preStatus?.RunState != Enum_SessionRunState.NotFound)
            {
                string sessionPrompt = await BuildOrchestratorWakePromptAsync(
                    parent,
                    targetChildForResolve,
                    escalation,
                    resolved.Adapter.Capabilities.PromptProfile,
                    cancellationToken).ConfigureAwait(false);
                bool sent = await resolved.Adapter
                    .SendPromptToSessionAsync(resolved.SessionId, sessionPrompt, cancellationToken)
                    .ConfigureAwait(false);
                if (sent)
                {
                    if (isArbitrationSession)
                    {
                        IncrementArbitrationTurnsForSession(resolved.SessionId);
                    }

                    RecordOrchestratorEventDispatched(eventDedupeKey, parent, pairKey, escalation.PendingScopeRevisionId, debounceSeconds, burstCooldownSeconds);
                    AppendOrchestratorWakeSuccessNotices(parent, escalation.ChildTaskId, resolved, escalation.EscalationKind, liveSteered: false);
                    return true;
                }

                // 追发失败后再次探测状态：若确认会话已转入 Running，仍不双开第二个仲裁会话。
                AdapterSessionStatus? postStatus = await TryGetSessionStatusSafeAsync(
                    resolved.Adapter,
                    resolved.SessionId,
                    cancellationToken).ConfigureAwait(false);
                if (postStatus?.RunState == Enum_SessionRunState.Running)
                {
                    long noticeTaskId = parent?.Id ?? escalation.ChildTaskId;
                    _boardService.AppendTaskNotice(
                        noticeTaskId,
                        $"向协调者会话（{resolved.SessionId}）追发未成功但探测其仍为 Running，跳过双开新会话并已登记延后补唤醒；工单 #{escalation.ChildTaskId} 升级事件已留存。",
                        detail: $"OrchestratorWakeDeferred; SessionId={resolved.SessionId}; Reason=PostSendRunning");
                    _logger.LogInformation(
                        "协调者会话 {SessionId} 追发失败后确认仍为 Running，跳过双开并登记延后补唤醒",
                        resolved.SessionId);
                    ScheduleDeferredWake(lockKey, escalation, DeferredWakePollDelay);
                    return false;
                }

                if (parent is null)
                {
                    _boardService.AppendTaskNotice(
                        escalation.ChildTaskId,
                        $"向发起会话（{resolved.SessionId}）追发事件通知未成功，已安全降级留存待看板 UI 处理。",
                        detail: $"OrchestratorWakeDegraded; Reason=SendPromptFailed; SessionId={resolved.SessionId}");
                    return false;
                }
            }
            else if (parent is null)
            {
                _boardService.AppendTaskNotice(
                    escalation.ChildTaskId,
                    $"发起会话（{resolved.SessionId}）远端不存在（NotFound），已安全降级留存待看板 UI 处理。",
                    detail: $"OrchestratorWakeDegraded; Reason=SessionNotFound; SessionId={resolved.SessionId}");
                return false;
            }
        }

        // 无父单（孤儿工单）且无法唤醒发起会话 -> 安全降级并写入结构化 SystemNotice，零异常阻断
        if (parent is null)
        {
            string reasonCode = resolveDegradedReason ?? "NoWakeableOrchestratorSession";
            _boardService.AppendTaskNotice(
                escalation.ChildTaskId,
                $"孤儿工单 #{escalation.ChildTaskId} 的协调者唤醒已安全降级（{reasonCode}），请通过看板 UI 处置 {FormatKindLabel(escalation.EscalationKind)}。",
                detail: $"OrchestratorWakeDegraded; Reason={reasonCode}; Kind={escalation.EscalationKind}");
            return false;
        }

        IHarnessAdapter adapter;
        try
        {
            adapter = _adapterRegistry.Resolve(parent.AdapterName);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "父单 #{ParentTaskId} 适配器 {Adapter} 解析失败，无法自动唤醒设计师", parent.Id, parent.AdapterName);
            return false;
        }

        if (!adapter.IsAvailable)
        {
            _boardService.AppendTaskNotice(
                parent.Id,
                $"收到子工单 #{escalation.ChildTaskId} 升级请求，但适配器 {adapter.Name} 当前不可用，请人工或手动唤醒设计师处理。",
                detail: $"OrchestratorWakeDegraded; Reason=AdapterUnavailable; Adapter={adapter.Name}");
            return false;
        }

        if (string.Equals(resolveDegradedReason, "AdapterNoResume", StringComparison.Ordinal)
            && !adapter.Capabilities.SupportsSessionResume
            && !adapter.Capabilities.SupportsLiveSteering)
        {
            _boardService.AppendTaskNotice(
                parent.Id,
                $"收到子工单 #{escalation.ChildTaskId} 升级请求，但适配器 {adapter.Name} 不支持会话续发或实时插话，已安全降级待人工或看板 UI 处理。",
                detail: $"OrchestratorWakeDegraded; Reason=AdapterNoResume; Adapter={adapter.Name}");
            if (escalation.ChildTaskId > 0 && escalation.ChildTaskId != parent.Id)
            {
                _boardService.AppendTaskNotice(
                    escalation.ChildTaskId,
                    $"父单 #{parent.Id} 的协调者会话适配器 {adapter.Name} 不支持会话续发/实时插话，已安全降级待人工或看板 UI 处置。",
                    detail: $"OrchestratorWakeDegraded; Reason=AdapterNoResume; Adapter={adapter.Name}; ParentTaskId={parent.Id}");
            }
            return false;
        }

        string prompt = await BuildOrchestratorWakePromptAsync(
            parent,
            targetChildForResolve,
            escalation,
            adapter.Capabilities.PromptProfile,
            cancellationToken).ConfigureAwait(false);
        string arbitrationTitle = $"[#{parent.Id}][仲裁 #{escalation.ChildTaskId}] {parent.Title}";
        AdapterLaunchRequest launchRequest = new()
        {
            Task = parent,
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            RepositoryRoot = _boardService.Config.RepositoryRoot,
            WorktreePath = _boardService.Config.RepositoryRoot,
            RepositoryId = _boardService.Config.RepositoryId,
            ToolProfile = null,
            SessionTitle = arbitrationTitle,
            Prompt = prompt,
            Tags = [AdapterConsts.TAG_AGENT_BOARD, $"task-{parent.Id}", "parent-arbitration"]
        };

        AdapterLaunchResult launched = await TransientHarnessFailureClassifier.LaunchWithRetryAsync(
            adapter,
            launchRequest,
            _boardService.Config.DispatchLaunchTimeoutSeconds,
            _boardService.Config.ResolveTransientDispatchMaxRetries(),
            _boardService.Config.DispatchLaunchRetryBaseDelayMs,
            timeoutMessagePrefix: $"调用 {adapter.Name} 拉起父单仲裁会话超时",
            onRetrying: (retryAttempt, maxRetries, delay, ex) =>
            {
                _logger.LogWarning(
                    ex,
                    "父单 #{ParentTaskId} 通过 {Adapter} 拉起仲裁会话（子单 #{ChildTaskId}）遇瞬时异常，将在 {DelayMs}ms 后进行第 {RetryAttempt}/{MaxRetries} 次重试",
                    parent.Id,
                    adapter.Name,
                    escalation.ChildTaskId,
                    (int)delay.TotalMilliseconds,
                    retryAttempt,
                    maxRetries);
            },
            delayAsync: DispatchRetryDelayAsync,
            cancellationToken: cancellationToken).ConfigureAwait(false);

        SetArbitrationTurnsForSession(launched.SessionId, 1);
        RecordOrchestratorEventDispatched(eventDedupeKey, parent, pairKey, escalation.PendingScopeRevisionId, debounceSeconds, burstCooldownSeconds);

        string launchNotice = rotatedDueToTurnLimit
            ? $"原仲裁会话（{existingSessionId}）已达单会话仲裁轮次上限（{previousTurnCount}/{maxTurnsPerSession}），已自动轮换干净新仲裁会话（{launched.SessionId}）评估子工单 #{escalation.ChildTaskId}。"
            : string.IsNullOrWhiteSpace(existingSessionId)
                ? $"已自动拉起父单仲裁会话（{launched.SessionId}，适配器：{adapter.Name}）评估子工单 #{escalation.ChildTaskId}。"
                : $"原设计师会话不可直接追发，已自动拉起父单仲裁会话（{launched.SessionId}）评估子工单 #{escalation.ChildTaskId}。";

        (string arbPlaintextToken, string arbTokenHash) = OrchestratorTokenHelper.IssueToken();
        _boardService.RegisterAssociatedSession(
            parent.Id,
            launched.SessionId,
            launchNotice,
            adapterName: adapter.Name,
            purpose: "Arbitration",
            orchestratorTokenHash: arbTokenHash);
        TryProvisionLocalArbitrationOrchestratorToken(
            launched.SessionId,
            _boardService.Config.RepositoryId,
            parent.Id,
            arbPlaintextToken);
        _boardService.AppendTaskNotice(
            escalation.ChildTaskId,
            $"已自动拉起父单 #{parent.Id} 仲裁会话进行评估裁决，请等待裁决结果。");
        _logger.LogInformation(
            "已通过 {Adapter} 为父单 #{ParentTaskId} 拉起仲裁会话 {SessionId}（子单 #{ChildTaskId}）",
            adapter.Name,
            parent.Id,
            launched.SessionId,
            escalation.ChildTaskId);
        return true;
    }

    private static readonly Lock ArbitrationTokenStoreLock = new();

    private void TryProvisionLocalArbitrationOrchestratorToken(
        string sessionId,
        string repoId,
        long parentTaskId,
        string plaintextToken)
    {
        if (string.IsNullOrWhiteSpace(sessionId) || string.IsNullOrWhiteSpace(plaintextToken))
        {
            return;
        }

        try
        {
            string? explicitHome = _userHomeDirectory;
            if (string.IsNullOrWhiteSpace(explicitHome))
            {
                explicitHome = Environment.GetEnvironmentVariable(ProtocolConsts.ENV_USER_HOME);
            }
            if (string.IsNullOrWhiteSpace(explicitHome))
            {
                explicitHome = Environment.GetEnvironmentVariable(ProtocolConsts.ENV_HOME);
            }
            if (string.IsNullOrWhiteSpace(explicitHome))
            {
                return;
            }

            string userHome = Path.GetFullPath(explicitHome.Trim());
            string storePath = Path.Combine(userHome, ProtocolConsts.ORCHESTRATOR_TOKENS_FILE_NAME);

            lock (ArbitrationTokenStoreLock)
            {
                Directory.CreateDirectory(userHome);
                CliOrchestratorTokenStoreDto store = new();
                if (File.Exists(storePath))
                {
                    try
                    {
                        string existingJson = File.ReadAllText(storePath, Encoding.UTF8);
                        store = JsonSerializer.Deserialize(existingJson, CliProtocolJsonContext.Default.CliOrchestratorTokenStoreDto)
                            ?? new CliOrchestratorTokenStoreDto();
                        store.BySession ??= new Dictionary<string, List<CliOrchestratorTokenEntryDto>>(StringComparer.OrdinalIgnoreCase);
                    }
                    catch
                    {
                        store = new CliOrchestratorTokenStoreDto();
                    }
                }

                string sessionKey = sessionId.Trim();
                List<CliOrchestratorTokenEntryDto> entries;
                if (store.BySession.TryGetValue(sessionKey, out List<CliOrchestratorTokenEntryDto>? existingBucket)
                    && existingBucket is not null)
                {
                    entries = existingBucket;
                }
                else
                {
                    entries = [];
                    store.BySession[sessionKey] = entries;
                }

                entries.RemoveAll(e =>
                    string.Equals(e.Token, plaintextToken, StringComparison.Ordinal)
                    || e.TaskId == parentTaskId);
                entries.Add(new CliOrchestratorTokenEntryDto
                {
                    Token = plaintextToken,
                    RepoId = repoId,
                    TaskId = parentTaskId,
                    UpdatedAtUtc = DateTimeOffset.UtcNow
                });
                if (entries.Count > 64)
                {
                    entries.RemoveRange(0, entries.Count - 64);
                }

                string serialized = JsonSerializer.Serialize(store, CliProtocolJsonContext.Default.CliOrchestratorTokenStoreDto);
                string tmpPath = $"{storePath}.{Guid.NewGuid():N}.tmp";
                File.WriteAllText(tmpPath, serialized, new UTF8Encoding(false));
                File.Move(tmpPath, storePath, overwrite: true);
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "为父单 #{ParentTaskId} 仲裁会话 {SessionId} 写入本机协调者令牌缓存失败（不影响服务端哈希登记）", parentTaskId, sessionId);
        }
    }

    private void RecordOrchestratorEventDispatched(
        string eventDedupeKey,
        TaskItem? parent,
        (long ParentTaskId, long ChildTaskId) pairKey,
        long? pendingScopeRevisionId,
        int debounceSeconds,
        int burstCooldownSeconds)
    {
        DateTimeOffset now = UtcNowProvider();
        if (debounceSeconds > 0)
        {
            _recentOrchestratorEvents[eventDedupeKey] = now;
            PruneExpiredOrchestratorEvents(now, TimeSpan.FromSeconds(debounceSeconds));
        }

        if (parent is not null)
        {
            RecordArbitrationWakeTimestamp(pairKey, pendingScopeRevisionId, now, burstCooldownSeconds);
        }
    }

    private void AppendOrchestratorWakeSuccessNotices(
        TaskItem? parent,
        long childTaskId,
        OrchestratorSessionResolution resolved,
        string escalationKind,
        bool liveSteered)
    {
        string modeLabel = liveSteered ? "实时插话唤醒" : "自动唤醒";
        if (parent is not null)
        {
            _boardService.AppendTaskNotice(
                parent.Id,
                $"已{modeLabel}协调者会话（{resolved.SessionId} / {resolved.SourceKind}）评估子工单 #{childTaskId} 的{FormatKindLabel(escalationKind)}。");
            _boardService.AppendTaskNotice(
                childTaskId,
                $"已自动通知父单 #{parent.Id} 的协调者会话进行评估裁决，请等待裁决结果。");
            _logger.LogInformation(
                "已通过 {Adapter}（{Mode}）向父单 #{ParentTaskId} 会话 {SessionId}（{SourceKind}）投递事件（子单 #{ChildTaskId}, Kind={Kind}）",
                resolved.AdapterName,
                modeLabel,
                parent.Id,
                resolved.SessionId,
                resolved.SourceKind,
                childTaskId,
                escalationKind);
        }
        else
        {
            _boardService.AppendTaskNotice(
                childTaskId,
                $"已{modeLabel}发起会话（{resolved.SessionId} / {resolved.AdapterName}）处理{FormatKindLabel(escalationKind)}。");
            _logger.LogInformation(
                "已通过 {Adapter}（{Mode}）向孤儿工单 #{ChildTaskId} 发起会话 {SessionId} 投递事件（Kind={Kind}）",
                resolved.AdapterName,
                modeLabel,
                childTaskId,
                resolved.SessionId,
                escalationKind);
        }
    }

    private async Task<AdapterSessionStatus?> TryGetSessionStatusSafeAsync(
        IHarnessAdapter adapter,
        string sessionId,
        CancellationToken cancellationToken)
    {
        try
        {
            return await adapter.GetSessionStatusAsync(sessionId, cancellationToken).ConfigureAwait(false);
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "探测仲裁会话 {SessionId}（适配器 {Adapter}）状态失败（按可尝试追发处理）", sessionId, adapter.Name);
            return null;
        }
    }

    private static bool IsFailureEscalationKind(string? escalationKind)
        => string.Equals(escalationKind, "MergeFailed", StringComparison.OrdinalIgnoreCase) ||
           string.Equals(escalationKind, "DispatchFailed", StringComparison.OrdinalIgnoreCase) ||
           string.Equals(escalationKind, "DeliveryVerificationFailed", StringComparison.OrdinalIgnoreCase);

    private void ScheduleDeferredWake(long parentLockKey, ParentEscalationEvent escalation, TimeSpan delay)
    {
        if (IsDisposed || _boardService.Runtime.HibernateActive || MaxDeferredWakeAttempts <= 0)
        {
            return;
        }

        TimeSpan effectiveDelay = delay < TimeSpan.FromMilliseconds(20)
            ? TimeSpan.FromMilliseconds(20)
            : delay;
        string eventGroup = ResolveEventGroup(escalation);
        (long ChildTaskId, string EventGroup) itemKey = (escalation.ChildTaskId, eventGroup);

        int attemptCount = 0;
        (long LockKey, long ChildTaskId, string EventGroup, int NextAttempt)? retryCtx = _currentDeferredRetryContext.Value;
        if (retryCtx.HasValue &&
            retryCtx.Value.LockKey == parentLockKey &&
            retryCtx.Value.ChildTaskId == itemKey.ChildTaskId &&
            string.Equals(retryCtx.Value.EventGroup, itemKey.EventGroup, StringComparison.OrdinalIgnoreCase))
        {
            attemptCount = retryCtx.Value.NextAttempt;
            if (attemptCount >= MaxDeferredWakeAttempts)
            {
                return;
            }
        }

        DateTimeOffset dueAt = UtcNowProvider() + effectiveDelay;
        bool shouldStartWorker = false;
        lock (_deferredWakeLock)
        {
            if (IsDisposed || _boardService.Runtime.HibernateActive)
            {
                return;
            }

            if (!_deferredWakeQueues.TryGetValue(parentLockKey, out DeferredWakeParentQueue? queue))
            {
                queue = new DeferredWakeParentQueue();
                _deferredWakeQueues[parentLockKey] = queue;
            }

            if (queue.Items.TryGetValue(itemKey, out DeferredWakeItem? existing))
            {
                // 同 (ChildTaskId, EventGroup) 合并：优先保留携带 PendingScopeRevisionId 的事件及更早截止时间
                ParentEscalationEvent chosen = escalation.PendingScopeRevisionId.HasValue || !existing.Escalation.PendingScopeRevisionId.HasValue
                    ? escalation
                    : existing.Escalation;
                DateTimeOffset chosenDueAt = dueAt < existing.DueAtUtc ? dueAt : existing.DueAtUtc;
                TimeSpan chosenDelay = effectiveDelay < existing.Delay ? effectiveDelay : existing.Delay;
                int chosenAttempt = Math.Min(attemptCount, existing.AttemptCount);
                queue.Items[itemKey] = new DeferredWakeItem(chosen, chosenDueAt, chosenDelay, chosenAttempt);
            }
            else
            {
                queue.Items[itemKey] = new DeferredWakeItem(escalation, dueAt, effectiveDelay, attemptCount);
            }

            if (!queue.WorkerActive)
            {
                queue.WorkerActive = true;
                shouldStartWorker = true;
            }
        }

        if (shouldStartWorker)
        {
            StartDeferredWakeWorkerTask(parentLockKey);
        }
    }

    private void StartDeferredWakeWorkerTask(long parentLockKey)
    {
        _ = Task.Run(async () =>
        {
            try
            {
                while (!IsDisposed && !_disposeToken.IsCancellationRequested)
                {
                    (long ChildTaskId, string EventGroup) nextKey;
                    DeferredWakeItem nextItem;
                    TimeSpan waitDelay;
                    lock (_deferredWakeLock)
                    {
                        if (IsDisposed ||
                            _disposeToken.IsCancellationRequested ||
                            !_deferredWakeQueues.TryGetValue(parentLockKey, out DeferredWakeParentQueue? queue))
                        {
                            return;
                        }

                        if (_boardService.Runtime.HibernateActive)
                        {
                            queue.Items.Clear();
                            queue.WorkerActive = false;
                            _deferredWakeQueues.Remove(parentLockKey);
                            return;
                        }

                        if (queue.Items.Count == 0)
                        {
                            queue.WorkerActive = false;
                            _deferredWakeQueues.Remove(parentLockKey);
                            return;
                        }

                        KeyValuePair<(long ChildTaskId, string EventGroup), DeferredWakeItem> earliest = default;
                        bool hasEarliest = false;
                        foreach (KeyValuePair<(long ChildTaskId, string EventGroup), DeferredWakeItem> kv in queue.Items)
                        {
                            if (!hasEarliest || kv.Value.DueAtUtc < earliest.Value.DueAtUtc)
                            {
                                earliest = kv;
                                hasEarliest = true;
                            }
                        }

                        nextKey = earliest.Key;
                        nextItem = earliest.Value;
                        queue.Items.Remove(nextKey);
                        TimeSpan remaining = nextItem.DueAtUtc - UtcNowProvider();
                        waitDelay = remaining > TimeSpan.Zero ? remaining : TimeSpan.Zero;
                    }

                    if (waitDelay > TimeSpan.Zero)
                    {
                        await DeferredWakeDelayAsync(waitDelay, _disposeToken).ConfigureAwait(false);
                    }

                    if (IsDisposed || _disposeToken.IsCancellationRequested || _boardService.Runtime.HibernateActive)
                    {
                        break;
                    }

                    _currentDeferredRetryContext.Value = (parentLockKey, nextKey.ChildTaskId, nextKey.EventGroup, nextItem.AttemptCount + 1);
                    try
                    {
                        await TryWakeParentDesignerAsync(nextItem.Escalation, _disposeToken).ConfigureAwait(false);
                    }
                    catch (OperationCanceledException) when (_disposeToken.IsCancellationRequested)
                    {
                        break;
                    }
                    catch (Exception ex)
                    {
                        _logger.LogDebug(
                            ex,
                            "父单锁键 {ParentLockKey} 延后补唤醒子单 #{ChildTaskId}（Group={Group}）单次执行异常（继续处理队列剩余项）",
                            parentLockKey,
                            nextKey.ChildTaskId,
                            nextKey.EventGroup);
                    }
                    finally
                    {
                        _currentDeferredRetryContext.Value = null;
                    }
                }
            }
            catch (OperationCanceledException) when (_disposeToken.IsCancellationRequested)
            {
                // 协调器释放期间正常取消退出
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "父单锁键 {ParentLockKey} 延后补唤醒调度异常退出（非致命）", parentLockKey);
            }
            finally
            {
                _currentDeferredRetryContext.Value = null;
                bool shouldRestart = false;
                lock (_deferredWakeLock)
                {
                    if (_deferredWakeQueues.TryGetValue(parentLockKey, out DeferredWakeParentQueue? queue))
                    {
                        if (IsDisposed || _disposeToken.IsCancellationRequested || _boardService.Runtime.HibernateActive || queue.Items.Count == 0)
                        {
                            if (IsDisposed || _disposeToken.IsCancellationRequested || _boardService.Runtime.HibernateActive)
                            {
                                queue.Items.Clear();
                            }

                            queue.WorkerActive = false;
                            if (queue.Items.Count == 0)
                            {
                                _deferredWakeQueues.Remove(parentLockKey);
                            }
                        }
                        else
                        {
                            queue.WorkerActive = true;
                            shouldRestart = true;
                        }
                    }
                }

                if (shouldRestart)
                {
                    StartDeferredWakeWorkerTask(parentLockKey);
                }
            }
        });
    }

    private void RecordArbitrationWakeTimestamp(
        (long ParentTaskId, long ChildTaskId) pairKey,
        long? pendingScopeRevisionId,
        DateTimeOffset nowUtc,
        int cooldownSeconds)
    {
        _lastArbitrationWakeByPair[pairKey] = nowUtc;
        if (pendingScopeRevisionId.HasValue)
        {
            _lastWokenPendingRevisionAt[pendingScopeRevisionId.Value] = nowUtc;
        }

        TimeSpan expiry = TimeSpan.FromSeconds(Math.Max(60, cooldownSeconds * 4));
        if (_lastArbitrationWakeByPair.Count >= 256)
        {
            foreach (KeyValuePair<(long ParentTaskId, long ChildTaskId), DateTimeOffset> kv in _lastArbitrationWakeByPair)
            {
                if (nowUtc - kv.Value >= expiry)
                {
                    _lastArbitrationWakeByPair.TryRemove(kv.Key, out _);
                }
            }
        }

        if (_lastWokenPendingRevisionAt.Count >= 256)
        {
            foreach (KeyValuePair<long, DateTimeOffset> kv in _lastWokenPendingRevisionAt)
            {
                if (nowUtc - kv.Value >= expiry)
                {
                    _lastWokenPendingRevisionAt.TryRemove(kv.Key, out _);
                }
            }
        }
    }

    private async Task<bool> TryRunFastScopeArbiterAsync(
        TaskItem parent,
        ParentEscalationEvent escalation,
        CancellationToken cancellationToken)
    {
        long pendingRevisionId = escalation.PendingScopeRevisionId!.Value;
        UserModelTierConfig? flashTier = _boardService.Config.UserModelTiers.Flash;
        (string arbiterAdapterName, string arbiterModel) = flashTier is not null && flashTier.IsConfigured
            ? _boardService.Config.UserModelTiers.ResolveAdapterAndModel(
                requestedAdapter: null,
                requestedModel: UserConfigConsts.MODEL_TIER_FLASH,
                inheritedTagModel: null,
                defaultAdapter: parent.AdapterName,
                defaultModel: _boardService.Config.DefaultModel,
                unconfiguredTierFallback: (adapterName, tierKey, fallback) =>
                {
                    try
                    {
                        IHarnessAdapter resolved = _adapterRegistry.Resolve(adapterName);
                        return resolved.ResolveUnconfiguredTierFallback(tierKey, fallback);
                    }
                    catch
                    {
                        return fallback;
                    }
                })
            : (parent.AdapterName, string.Empty);

        IHarnessAdapter arbiterAdapter;
        try
        {
            arbiterAdapter = _adapterRegistry.Resolve(arbiterAdapterName);
        }
        catch
        {
            try
            {
                arbiterAdapter = _adapterRegistry.Resolve(parent.AdapterName);
            }
            catch
            {
                return false;
            }
        }

        if (!arbiterAdapter.IsAvailable)
        {
            return false;
        }

        TaskDetailSnapshot? parentDetail = _boardService.GetTaskDetail(parent.Id);
        TaskDetailSnapshot? childDetail = _boardService.GetTaskDetail(escalation.ChildTaskId);
        if (parentDetail is null || childDetail is null)
        {
            return false;
        }

        string storageDir = _storageService is not null
            ? _storageService.GetTaskStorageDir(parent.Id, createIfMissing: true)
            : _boardService.Config.ResolveTaskStoragePath(parent.Id);
        string runNonce = Guid.NewGuid().ToString("N")[..8];
        string outputJsonPath = Path.Combine(storageDir, $"arbiter-scope-{pendingRevisionId}-{runNonce}.json");
        try
        {
            if (File.Exists(outputJsonPath))
            {
                File.Delete(outputJsonPath);
            }
        }
        catch
        {
            // 忽略旧文件清理异常
        }

        string prompt = BuildFastScopeArbiterPrompt(parent, parentDetail, childDetail.Task, escalation, outputJsonPath);
        string? launchedSessionId = null;
        AdapterSessionStatus? lastStatus = null;
        Stopwatch arbiterStopwatch = Stopwatch.StartNew();
        int timeoutSeconds = Math.Max(1, _boardService.Config.FastScopeArbiterTimeoutSeconds);
        using CancellationTokenSource timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        timeoutCts.CancelAfter(TimeSpan.FromSeconds(timeoutSeconds));

        try
        {
            AdapterLaunchResult launched = await TransientHarnessFailureClassifier.LaunchWithRetryAsync(
                arbiterAdapter,
                new AdapterLaunchRequest
                {
                    Task = parent,
                    SessionTitle = $"[#{parent.Id}][FastArbiter #{escalation.ChildTaskId}] {parent.Title}",
                    Prompt = prompt,
                    ExecutionMode = Enum_ExecutionMode.PlanOnly,
                    RepositoryRoot = _boardService.Config.RepositoryRoot,
                    WorktreePath = _boardService.Config.RepositoryRoot,
                    ModelOverride = string.IsNullOrWhiteSpace(arbiterModel) ? null : arbiterModel,
                    ReadOnlyModeKind = Enum_ReadOnlyModeKind.StrictNoNetwork,
                    PromptTempDirectory = storageDir,
                    RepositoryId = _boardService.Config.RepositoryId,
                    ToolProfile = AdapterConsts.TOOL_PROFILE_WORKER,
                    Tags = [AdapterConsts.TAG_AGENT_BOARD, $"task-{parent.Id}", "fast-scope-arbiter"]
                },
                launchTimeoutSeconds: _boardService.Config.DispatchLaunchTimeoutSeconds,
                maxRetries: _boardService.Config.ResolveTransientDispatchMaxRetries(),
                baseDelayMs: _boardService.Config.DispatchLaunchRetryBaseDelayMs,
                timeoutMessagePrefix: $"调用 {arbiterAdapter.Name} 拉起快速范围仲裁会话超时",
                onRetrying: (retryAttempt, maxRetries, delay, ex) =>
                {
                    _logger.LogWarning(
                        ex,
                        "父单 #{ParentTaskId} 通过 {Adapter} 拉起 FastScopeArbiter（申请 #{RevId}）遇瞬时异常，将在 {DelayMs}ms 后进行第 {RetryAttempt}/{MaxRetries} 次重试",
                        parent.Id,
                        arbiterAdapter.Name,
                        pendingRevisionId,
                        (int)delay.TotalMilliseconds,
                        retryAttempt,
                        maxRetries);
                },
                delayAsync: DispatchRetryDelayAsync,
                cancellationToken: timeoutCts.Token).ConfigureAwait(false);
            launchedSessionId = launched.SessionId;

            while (!timeoutCts.IsCancellationRequested)
            {
                if (TryParseArbiterDecision(outputJsonPath, lastStatus?.Summary, out string? decision, out string? reason))
                {
                    return await ApplyArbiterDecisionAsync(parent, escalation, pendingRevisionId, decision!, reason, cancellationToken).ConfigureAwait(false);
                }

                lastStatus = await arbiterAdapter
                    .GetSessionStatusAsync(launchedSessionId, timeoutCts.Token)
                    .ConfigureAwait(false);
                if (TryParseArbiterDecision(outputJsonPath, lastStatus.Summary, out decision, out reason))
                {
                    return await ApplyArbiterDecisionAsync(parent, escalation, pendingRevisionId, decision!, reason, cancellationToken).ConfigureAwait(false);
                }

                if (lastStatus.RunState is Enum_SessionRunState.Idle or Enum_SessionRunState.Exited or Enum_SessionRunState.NotFound)
                {
                    break;
                }

                await Task.Delay(150, timeoutCts.Token).ConfigureAwait(false);
            }

            if (TryParseArbiterDecision(outputJsonPath, lastStatus?.Summary, out string? finalDecision, out string? finalReason))
            {
                return await ApplyArbiterDecisionAsync(parent, escalation, pendingRevisionId, finalDecision!, finalReason, cancellationToken).ConfigureAwait(false);
            }

            return false;
        }
        catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
        {
            _logger.LogInformation(
                "FastScopeArbiter 评估父单 #{ParentTaskId} 扩范围申请 #{RevId} 超时（{TimeoutSeconds}s），回退标准设计师仲裁。",
                parent.Id,
                pendingRevisionId,
                timeoutSeconds);
            return false;
        }
        catch (Exception ex)
        {
            _logger.LogWarning(
                ex,
                "FastScopeArbiter 评估父单 #{ParentTaskId} 扩范围申请 #{RevId} 失败，回退标准设计师仲裁。",
                parent.Id,
                pendingRevisionId);
            return false;
        }
        finally
        {
            arbiterStopwatch.Stop();
            if (!string.IsNullOrWhiteSpace(launchedSessionId))
            {
                bool isTerminal = lastStatus?.RunState is Enum_SessionRunState.Idle
                    or Enum_SessionRunState.Exited
                    or Enum_SessionRunState.NotFound;
                if (!isTerminal)
                {
                    try
                    {
                        await arbiterAdapter.CancelSessionAsync(launchedSessionId, CancellationToken.None).ConfigureAwait(false);
                    }
                    catch
                    {
                        // 忽略终止清理异常
                    }
                }

                await SessionUsageLedgerCollector.TryCollectAndRecordAsync(
                    _ledgerService,
                    arbiterAdapter,
                    _logger,
                    parent.Id,
                    launchedSessionId,
                    string.IsNullOrWhiteSpace(arbiterModel) ? parent.Model : arbiterModel,
                    "fast_scope_arbiter",
                    arbiterStopwatch.ElapsedMilliseconds,
                    CancellationToken.None,
                    repoId: _boardService.Config.RepositoryId,
                    backfillShutdownToken: _disposeToken).ConfigureAwait(false);

                try
                {
                    await arbiterAdapter.ArchiveSessionAsync(launchedSessionId, true, CancellationToken.None).ConfigureAwait(false);
                }
                catch
                {
                    // 忽略归档异常
                }
            }
        }
    }

    private async Task<bool> ApplyArbiterDecisionAsync(
        TaskItem parent,
        ParentEscalationEvent escalation,
        long pendingRevisionId,
        string decision,
        string? reason,
        CancellationToken cancellationToken)
    {
        if (string.Equals(decision, "escalate", StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }

        string effectiveReason = string.IsNullOrWhiteSpace(reason)
            ? $"FastScopeArbiter 裁决：{decision}"
            : reason.Trim();

        try
        {
            if (string.Equals(decision, "approve", StringComparison.OrdinalIgnoreCase))
            {
                var (approvedRevision, newlyAdded, notificationMsgId) = _governanceService!.ApproveExpandScopeWithNotification(
                    escalation.ChildTaskId,
                    pendingRevisionId: pendingRevisionId,
                    approvalText: effectiveReason,
                    approvedBy: "arbiter:flash",
                    approvalSource: "agent:fast_scope_arbiter",
                    callerFromTaskId: parent.Id,
                    suppressOfflineWake: true);
                if (newlyAdded.Count > 0 && _vcsProvider is not null)
                {
                    TaskItem? updatedChild = _boardService.GetTaskDetail(escalation.ChildTaskId)?.Task;
                    if (updatedChild is not null)
                    {
                        await _vcsProvider.HydrateExpandedScopesAsync(updatedChild, newlyAdded, cancellationToken).ConfigureAwait(false);
                    }
                }

                await TryWakeWorkerAfterScopeApprovedAsync(
                    escalation.ChildTaskId,
                    approvedRevision,
                    newlyAdded,
                    notificationMsgId,
                    cancellationToken).ConfigureAwait(false);
                return true;
            }

            if (string.Equals(decision, "reject", StringComparison.OrdinalIgnoreCase))
            {
                _governanceService!.RejectExpandScope(
                    escalation.ChildTaskId,
                    pendingRevisionId: pendingRevisionId,
                    reason: effectiveReason,
                    rejectedBy: "arbiter:flash",
                    rejectionSource: "agent:fast_scope_arbiter",
                    callerFromTaskId: parent.Id);
                return true;
            }
        }
        catch (InvalidOperationException ex)
        {
            // Pending 记录可能已被人工或其他通道并发裁决；视为已处理避免重复唤醒。
            _logger.LogInformation(ex, "FastScopeArbiter 写入申请 #{RevId} 时状态已变更，跳过后续仲裁。", pendingRevisionId);
            return true;
        }

        return false;
    }

    private static string BuildFastScopeArbiterPrompt(
        TaskItem parent,
        TaskDetailSnapshot parentDetail,
        TaskItem child,
        ParentEscalationEvent escalation,
        string outputJsonPath)
    {
        StringBuilder sb = new();
        sb.AppendLine($"[FastScopeArbiter 只读裁决] 父工单 #{parent.Id}《{parent.Title}》");
        if (!string.IsNullOrWhiteSpace(parent.PlanSummary))
        {
            sb.AppendLine($"- 父单方案摘要：{TruncateForSummary(parent.PlanSummary, 400)}");
        }
        else if (!string.IsNullOrWhiteSpace(parent.Description))
        {
            sb.AppendLine($"- 父单说明：{TruncateForSummary(parent.Description, 400)}");
        }
        sb.AppendLine();
        sb.AppendLine($"- 子工单 #{child.Id}《{child.Title}》");
        sb.AppendLine($"- 子单当前 AllowedScopes：{(child.AllowedScopes.Count > 0 ? string.Join("、", child.AllowedScopes) : "(无)")}");
        sb.AppendLine($"- 子单 ExcludedScopes：{(child.ExcludedScopes.Count > 0 ? string.Join("、", child.ExcludedScopes) : "(无)")}");
        sb.AppendLine($"- 本次申请扩展路径（#{escalation.PendingScopeRevisionId}）：{string.Join("、", escalation.RequestedPaths)}");
        if (!string.IsNullOrWhiteSpace(escalation.Reason))
        {
            sb.AppendLine($"- 子单申请理由：{TruncateForSummary(escalation.Reason, 400)}");
        }

        List<TaskItem> activeSiblings = parentDetail.Subtasks
            .Where(s => s.Id != child.Id && !TaskStateMachine.IsTerminal(s.Status) && s.AllowedScopes.Count > 0)
            .Take(8)
            .ToList();
        if (activeSiblings.Count > 0)
        {
            sb.AppendLine("- 活跃兄弟子单 AllowedScopes：");
            foreach (TaskItem sib in activeSiblings)
            {
                sb.AppendLine($"  - #{sib.Id}《{sib.Title}》: {string.Join("、", sib.AllowedScopes)}");
            }
        }

        sb.AppendLine();
        sb.AppendLine($"你处于只读评估模式，禁止修改仓库代码或调用审批命令。请仅评估是否安全允许该扩范围请求，将严格 JSON 写入 `{outputJsonPath}`（或在只读禁写沙箱中直接在最终回复输出下方严格 JSON 代码块）：");
        sb.AppendLine("```json");
        sb.AppendLine("{\"decision\":\"approve|reject|escalate\",\"reason\":\"一句话裁决依据\"}");
        sb.AppendLine("```");
        sb.AppendLine("若申请涉及架构重设计、跨模块耦合冲突或你无法确信是否安全放行，请返回 `\"decision\":\"escalate\"` 交由原父单设计师详细仲裁。");
        return sb.ToString();
    }

    public static bool TryParseArbiterDecision(
        string jsonPath,
        string? statusSummary,
        out string? decision,
        out string? reason)
    {
        decision = null;
        reason = null;

        if (!string.IsNullOrWhiteSpace(jsonPath) && File.Exists(jsonPath))
        {
            try
            {
                string raw = File.ReadAllText(jsonPath, Encoding.UTF8);
                if (TryParseArbiterDecisionText(raw, out decision, out reason))
                {
                    return true;
                }
            }
            catch
            {
                // 回退解析会话输出摘要。
            }
        }

        if (!string.IsNullOrWhiteSpace(statusSummary) &&
            TryParseArbiterDecisionText(statusSummary, out decision, out reason))
        {
            return true;
        }

        if (ReviewVerdictJsonParser.TryLoadFromFileOrSummary(jsonPath, statusSummary, out ParsedReviewVerdict parsed))
        {
            decision = parsed.Verdict switch
            {
                Enum_ReviewVerdict.Passed => "approve",
                Enum_ReviewVerdict.NeedsChanges => "reject",
                Enum_ReviewVerdict.Blocked => "escalate",
                _ => null
            };
            if (!string.IsNullOrWhiteSpace(decision))
            {
                reason = string.IsNullOrWhiteSpace(parsed.Summary)
                    ? (parsed.Findings.Count > 0 ? string.Join("；", parsed.Findings) : null)
                    : parsed.Summary;
                return true;
            }
        }

        return false;
    }

    private static bool TryParseArbiterDecisionText(string? rawText, out string? decision, out string? reason)
    {
        if (StructuredJsonExtractor.TryExtract(rawText, TryExtractArbiterDecisionObject, out (string Decision, string? Reason) parsed))
        {
            decision = parsed.Decision;
            reason = parsed.Reason;
            return true;
        }

        decision = null;
        reason = null;
        return false;
    }

    private static bool TryExtractArbiterDecisionObject(JsonElement element, out (string Decision, string? Reason) parsed)
    {
        parsed = default;
        if (!StructuredJsonExtractor.TryGetPropertyIgnoreCase(element, "decision", out JsonElement decisionEl) ||
            decisionEl.ValueKind != JsonValueKind.String)
        {
            return false;
        }

        string? normalizedDecision = decisionEl.GetString()?.Trim().ToLowerInvariant();
        if (normalizedDecision is not ("approve" or "reject" or "escalate"))
        {
            return false;
        }

        string? reason = null;
        if (StructuredJsonExtractor.TryGetPropertyIgnoreCase(element, "reason", out JsonElement reasonEl) &&
            reasonEl.ValueKind == JsonValueKind.String)
        {
            reason = reasonEl.GetString();
        }
        else if (StructuredJsonExtractor.TryGetPropertyIgnoreCase(element, "summary", out JsonElement summaryEl) &&
                 summaryEl.ValueKind == JsonValueKind.String)
        {
            reason = summaryEl.GetString();
        }

        parsed = (normalizedDecision, reason);
        return true;
    }

    public static bool ShouldAutoWakeDesigner(string? escalationKind) =>
        string.Equals(escalationKind, "ScopeExpandPending", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "CHILD_SCOPE_EXPAND_REQUESTED", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "ChildBlocked", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "ChildQuestion", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "ChildFailed", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "CHILD_FAILED", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "ChildEscalated", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "CHILD_ESCALATED", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "DeliveryVerificationFailed", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "MergeFailed", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "DispatchFailed", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "ChildWaitingApproval", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "CHILD_WAITING_APPROVAL", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "ChildToolFaultHandoff", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "CHILD_TOOL_FAULT_HANDOFF", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "ChildSessionIdleStall", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "CHILD_SESSION_IDLE_STALL", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "AllChildrenTerminal", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "ALL_CHILDREN_TERMINAL", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "RootTaskCompleted", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "ROOT_TASK_COMPLETED", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "RootTaskFailed", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "ROOT_TASK_FAILED", StringComparison.OrdinalIgnoreCase);

    internal static string ResolveEventGroup(ParentEscalationEvent escalation)
    {
        if (!string.IsNullOrWhiteSpace(escalation.EventGroup))
        {
            return escalation.EventGroup.Trim().ToLowerInvariant();
        }

        return (escalation.EscalationKind ?? string.Empty).Trim().ToLowerInvariant() switch
        {
            "scopeexpandpending" or "child_scope_expand_requested" => "scope_expand",
            "childwaitingapproval" or "child_waiting_approval" => "waiting_approval",
            "childfailed" or "child_failed" or "childescalated" or "child_escalated"
                or "mergefailed" or "dispatchfailed" or "deliveryverificationfailed" => "terminal_failure",
            "childtoolfaulthandoff" or "child_tool_fault_handoff" => "tool_fault",
            "childsessionidlestall" or "child_session_idle_stall" => "idle_stall",
            "allchildrenterminal" or "all_children_terminal" => "all_children_terminal",
            "roottaskcompleted" or "root_task_completed" or "roottaskfailed" or "root_task_failed" => "root_terminal",
            "childblocked" => "child_blocked",
            "childquestion" => "child_question",
            _ => string.IsNullOrWhiteSpace(escalation.EscalationKind)
                ? "notice"
                : escalation.EscalationKind.Trim().ToLowerInvariant()
        };
    }

    internal static string ResolveCorrelationId(ParentEscalationEvent escalation, string eventGroup)
    {
        if (!string.IsNullOrWhiteSpace(escalation.CorrelationId))
        {
            return escalation.CorrelationId.Trim();
        }

        if (escalation.PendingScopeRevisionId.HasValue)
        {
            return $"scope-rev:{escalation.PendingScopeRevisionId.Value}";
        }

        if (string.Equals(eventGroup, "terminal_failure", StringComparison.OrdinalIgnoreCase))
        {
            return !string.IsNullOrWhiteSpace(escalation.RunId) ? escalation.RunId.Trim() : "-";
        }

        if (!string.IsNullOrWhiteSpace(escalation.RunId))
        {
            return !string.IsNullOrWhiteSpace(escalation.StepId)
                ? $"{escalation.RunId.Trim()}:{escalation.StepId.Trim()}"
                : escalation.RunId.Trim();
        }

        return !string.IsNullOrWhiteSpace(escalation.StepId) ? escalation.StepId.Trim() : "-";
    }

    private Task<string> BuildOrchestratorWakePromptAsync(
        TaskItem? parent,
        TaskItem child,
        ParentEscalationEvent escalation,
        HarnessPromptProfile? promptProfile,
        CancellationToken cancellationToken)
    {
        bool isLegacyArbitrationKind =
            parent is not null &&
            (string.Equals(escalation.EscalationKind, "ScopeExpandPending", StringComparison.OrdinalIgnoreCase) ||
             string.Equals(escalation.EscalationKind, "ChildBlocked", StringComparison.OrdinalIgnoreCase) ||
             string.Equals(escalation.EscalationKind, "ChildQuestion", StringComparison.OrdinalIgnoreCase) ||
             string.Equals(escalation.EscalationKind, "ChildFailed", StringComparison.OrdinalIgnoreCase) ||
             string.Equals(escalation.EscalationKind, "DeliveryVerificationFailed", StringComparison.OrdinalIgnoreCase) ||
             string.Equals(escalation.EscalationKind, "MergeFailed", StringComparison.OrdinalIgnoreCase));

        if (isLegacyArbitrationKind)
        {
            return BuildDesignerArbitrationPromptAsync(parent!, escalation, promptProfile, cancellationToken);
        }

        return Task.FromResult(BuildCompactEventBusWakePrompt(parent, child, escalation, promptProfile));
    }

    internal string BuildCompactEventBusWakePrompt(
        TaskItem? parent,
        TaskItem child,
        ParentEscalationEvent escalation,
        HarnessPromptProfile? promptProfile = null)
    {
        HarnessPromptProfile profile = promptProfile ?? HarnessPromptProfile.Generic;
        string repoId = _boardService.Config.RepositoryId;
        string repoFlag = profile.SupportsPerSessionContextBinding || string.IsNullOrWhiteSpace(repoId)
            ? string.Empty
            : $" --repo {repoId}";
        string parentTag = parent is not null ? $" (父单 #{parent.Id})" : string.Empty;
        string fromFlag = parent is not null ? $" --from-task-id {parent.Id}" : string.Empty;
        string runIdOrTask = !string.IsNullOrWhiteSpace(escalation.RunId)
            ? escalation.RunId.Trim()
            : (!string.IsNullOrWhiteSpace(child.WorkflowRunId) ? child.WorkflowRunId.Trim() : "<wftId>");

        StringBuilder sb = new();
        sb.AppendLine($"[AgentBoard:{escalation.EscalationKind}] #{child.Id}《{TruncateForSummary(child.Title, 40)}》{parentTag}");
        if (!string.IsNullOrWhiteSpace(escalation.Summary))
        {
            sb.AppendLine($"- {TruncateForSummary(escalation.Summary, 160)}");
        }
        else if (!string.IsNullOrWhiteSpace(escalation.Reason))
        {
            sb.AppendLine($"- {TruncateForSummary(escalation.Reason, 160)}");
        }

        IReadOnlyList<string> paths = escalation.AddedPaths.Count > 0 ? escalation.AddedPaths : escalation.RequestedPaths;
        if (paths.Count > 0)
        {
            sb.AppendLine($"- 路径：{TruncateForSummary(string.Join(", ", paths.Take(4)), 100)}");
        }

        if (!string.IsNullOrWhiteSpace(escalation.ArtifactPath))
        {
            sb.AppendLine($"- 产物：{TruncateForSummary(escalation.ArtifactPath, 90)}");
        }

        string cmdLine = ResolveCompactActionCommand(escalation, child.Id, parent?.Id, runIdOrTask, fromFlag, repoFlag);
        if (!string.IsNullOrWhiteSpace(cmdLine))
        {
            sb.AppendLine($"- 操作：{cmdLine}");
        }

        string text = sb.ToString().TrimEnd();
        if (Encoding.UTF8.GetByteCount(text) <= MAX_EVENT_WAKE_PROMPT_BYTES)
        {
            return text;
        }

        const string suffix = "…";
        int budget = MAX_EVENT_WAKE_PROMPT_BYTES - Encoding.UTF8.GetByteCount(suffix);
        return VcsTextDiffBuilder.TakeUtf8Prefix(text, Math.Max(64, budget)).TrimEnd() + suffix;
    }

    private static string ResolveCompactActionCommand(
        ParentEscalationEvent escalation,
        long childTaskId,
        long? parentTaskId,
        string runIdOrTask,
        string fromFlag,
        string repoFlag)
    {
        string kind = (escalation.EscalationKind ?? string.Empty).Trim().ToUpperInvariant();
        return kind switch
        {
            "SCOPEEXPANDPENDING" or "CHILD_SCOPE_EXPAND_REQUESTED" => escalation.PendingScopeRevisionId.HasValue
                ? $"agentboard gov approve-expand {childTaskId} --revision-id {escalation.PendingScopeRevisionId.Value}{fromFlag} --approval-text \"...\"{repoFlag}"
                : $"agentboard gov approve-expand {childTaskId}{fromFlag} --approval-text \"...\"{repoFlag}",
            "CHILD_WAITING_APPROVAL" or "CHILDWAITINGAPPROVAL" =>
                (string.Equals(escalation.ApprovalMode, "orchestrator_or_human", StringComparison.OrdinalIgnoreCase)
                 || string.Equals(escalation.ApprovalMode, "OrchestratorOrHuman", StringComparison.OrdinalIgnoreCase))
                    ? $"agentboard wf resolve-approval {runIdOrTask} --approved true --note \"...\"{repoFlag}"
                    : $"需人工 UI 审批（mode={escalation.ApprovalMode ?? "required_human"}）",
            "CHILD_TOOL_FAULT_HANDOFF" or "CHILDTOOLFAULTHANDOFF" =>
                $"agentboard wf retry-step {runIdOrTask} --reason \"...\"{repoFlag} 或 agentboard wf splice {runIdOrTask}",
            "CHILD_SESSION_IDLE_STALL" or "CHILDSESSIONIDLESTALL" =>
                $"agentboard task progress {childTaskId}{repoFlag} 或 agentboard wf retry-step {runIdOrTask} --reason \"idle stall\"{repoFlag}",
            "ALL_CHILDREN_TERMINAL" or "ALLCHILDRENTERMINAL" =>
                parentTaskId.HasValue
                    ? $"agentboard task get {parentTaskId.Value}{repoFlag}"
                    : $"agentboard task get {childTaskId}{repoFlag}",
            "ROOT_TASK_COMPLETED" or "ROOTTASKCOMPLETED" or "ROOT_TASK_FAILED" or "ROOTTASKFAILED" =>
                $"agentboard task get {childTaskId}{repoFlag}",
            _ => $"agentboard wf retry-step {runIdOrTask} --reason \"...\"{repoFlag} 或 agentboard task retry {childTaskId}{fromFlag} --reason \"...\"{repoFlag}"
        };
    }

    public static string? ResolveDesignerSessionId(TaskItem parent)
        => ResolveDesignerSessionId(parent, expectedAdapterName: null, preferArbitrationSession: true);

    public static string? ResolveDesignerSessionId(TaskItem parent, string? expectedAdapterName)
        => ResolveDesignerSessionId(parent, expectedAdapterName, preferArbitrationSession: true);

    public static string? ResolveDesignerSessionId(TaskItem parent, string? expectedAdapterName, bool preferArbitrationSession)
    {
        string? targetAdapter = string.IsNullOrWhiteSpace(expectedAdapterName)
            ? parent.AdapterName
            : expectedAdapterName.Trim();

        // 1. 仲裁入口优先复用最新登记的 Arbitration 专用会话，确保轮换后优先命中新仲裁会话；
        //    普通离线唤醒（preferArbitrationSession=false）则跳过此步，优先投递当前活跃主会话（如 [收尾] 会话）。
        if (preferArbitrationSession)
        {
            for (int i = parent.SessionIds.Count - 1; i >= 0; i--)
            {
                string? sid = parent.SessionIds[i]?.Trim();
                if (string.IsNullOrWhiteSpace(sid))
                {
                    continue;
                }

                TaskSessionRecord? rec = FindSessionRecord(parent, sid);
                if (rec is not null && string.Equals(rec.Purpose, "Arbitration", StringComparison.OrdinalIgnoreCase))
                {
                    return sid;
                }
            }
        }

        // 2. 其次检查当前主 SessionId（跳过不可追发的 SourceDesign 会话）。
        if (!string.IsNullOrWhiteSpace(parent.SessionId))
        {
            string primaryId = parent.SessionId.Trim();
            if (IsEligibleDesignerSession(parent, primaryId, targetAdapter))
            {
                return primaryId;
            }
        }

        // 3. 倒序扫描历史关联会话（兼容 RegisterAssociatedSession 默认 Purpose=null，跳过 SourceDesign）。
        for (int i = parent.SessionIds.Count - 1; i >= 0; i--)
        {
            string? sid = parent.SessionIds[i]?.Trim();
            if (string.IsNullOrWhiteSpace(sid))
            {
                continue;
            }

            if (IsEligibleDesignerSession(parent, sid, targetAdapter))
            {
                return sid;
            }
        }

        return null;
    }

    private static TaskSessionRecord? FindSessionRecord(TaskItem task, string sessionId)
    {
        for (int i = task.SessionRecords.Count - 1; i >= 0; i--)
        {
            TaskSessionRecord rec = task.SessionRecords[i];
            if (string.Equals(rec.SessionId, sessionId, StringComparison.OrdinalIgnoreCase))
            {
                return rec;
            }
        }

        return null;
    }

    private static bool IsEligibleDesignerSession(TaskItem parent, string sessionId, string? targetAdapter)
    {
        TaskSessionRecord? rec = FindSessionRecord(parent, sessionId);
        if (rec is not null && string.Equals(rec.Purpose, "SourceDesign", StringComparison.OrdinalIgnoreCase))
        {
            if (parent.DispatchMode != Enum_SessionDispatchMode.WakeBoundSession)
            {
                return false;
            }

            if (!string.IsNullOrWhiteSpace(rec.AdapterName) &&
                !string.IsNullOrWhiteSpace(targetAdapter) &&
                !string.Equals(rec.AdapterName, targetAdapter, StringComparison.OrdinalIgnoreCase))
            {
                return false;
            }
        }

        return true;
    }

    internal string BuildDesignerArbitrationPrompt(
        TaskItem parent,
        ParentEscalationEvent escalation,
        HarnessPromptProfile? promptProfile = null)
    {
        return BuildDesignerArbitrationPromptCore(parent, escalation, promptProfile, precollectedVcsSummary: null);
    }

    public async Task<string> BuildDesignerArbitrationPromptAsync(
        TaskItem parent,
        ParentEscalationEvent escalation,
        HarnessPromptProfile? promptProfile = null,
        CancellationToken cancellationToken = default)
    {
        TaskItem? childTask = _boardService.GetTaskDetail(escalation.ChildTaskId)?.Task;
        string? vcsSummary = childTask is not null
            ? await TryCollectChildVcsSummaryAsync(childTask, cancellationToken).ConfigureAwait(false)
            : null;
        return BuildDesignerArbitrationPromptCore(parent, escalation, promptProfile, vcsSummary);
    }

    private string BuildDesignerArbitrationPromptCore(
        TaskItem parent,
        ParentEscalationEvent escalation,
        HarnessPromptProfile? promptProfile,
        string? precollectedVcsSummary)
    {
        HarnessPromptProfile profile = promptProfile ?? HarnessPromptProfile.Generic;
        string repoId = _boardService.Config.RepositoryId;
        string repoFlag = profile.SupportsPerSessionContextBinding || string.IsNullOrWhiteSpace(repoId)
            ? string.Empty
            : $" --repo {repoId}";
        string prepackedContext = BuildBoundedArbitrationContext(parent, escalation, precollectedVcsSummary);
        bool contextHasUnreadMessages = prepackedContext.Contains("- 未读请示/消息原文", StringComparison.Ordinal);

        StringBuilder sb = new();
        sb.AppendLine($"[父单设计师仲裁] 父单 #{parent.Id}《{parent.Title}》← 子单 #{escalation.ChildTaskId}《{escalation.ChildTaskTitle}》（{FormatKindLabel(escalation.EscalationKind)}）");
        if (escalation.PendingScopeRevisionId.HasValue)
        {
            // 扩范围申请仅输出 1 份结构化摘要（申请 ID + 路径 + 1 份原因），不再与 Summary/未读请示三重复读。
            sb.AppendLine($"- 待审批 ID：`{escalation.PendingScopeRevisionId.Value}`");
            if (escalation.RequestedPaths.Count > 0)
            {
                sb.AppendLine($"- 申请路径：{string.Join("、", escalation.RequestedPaths.Select(p => $"`{p}`"))}");
            }
            if (!string.IsNullOrWhiteSpace(escalation.Reason))
            {
                sb.AppendLine($"- 说明：{TruncateForSummary(escalation.Reason, 320)}");
            }
            else if (!string.IsNullOrWhiteSpace(escalation.Summary))
            {
                sb.AppendLine($"- 摘要：{TruncateForSummary(escalation.Summary, 320)}");
            }
        }
        else if (string.Equals(escalation.EscalationKind, "ChildQuestion", StringComparison.OrdinalIgnoreCase) && contextHasUnreadMessages)
        {
            // 请示原文已内联在下方上下文中，头部仅保留 1 行事件元信息避免正文重复粘贴。
            sb.AppendLine($"- 摘要：子工单 #{escalation.ChildTaskId} 发送协作请示（原文已内联见下）。");
        }
        else
        {
            if (!string.IsNullOrWhiteSpace(escalation.Summary))
            {
                sb.AppendLine($"- 摘要：{TruncateForSummary(escalation.Summary, 320)}");
            }
            if (escalation.RequestedPaths.Count > 0)
            {
                sb.AppendLine($"- 申请路径：{string.Join("、", escalation.RequestedPaths.Select(p => $"`{p}`"))}");
            }
            if (!string.IsNullOrWhiteSpace(escalation.Reason) &&
                (string.IsNullOrWhiteSpace(escalation.Summary) ||
                 !escalation.Summary.Contains(escalation.Reason.Trim(), StringComparison.OrdinalIgnoreCase)))
            {
                sb.AppendLine($"- 说明：{TruncateForSummary(escalation.Reason, 320)}");
            }
        }

        if (!string.IsNullOrWhiteSpace(prepackedContext))
        {
            sb.AppendLine();
            sb.AppendLine("## 预打包仲裁上下文");
            sb.AppendLine(prepackedContext);
        }

        sb.AppendLine();
        sb.AppendLine("## 裁决步骤");
        if (escalation.PendingScopeRevisionId.HasValue)
        {
            sb.AppendLine("1. 审慎评估（勿盲目放开配置/预算/基线权限，优先合并/精简/拆单）：");
            sb.AppendLine($"   - 同意：`agentboard gov approve-expand {escalation.ChildTaskId} --revision-id {escalation.PendingScopeRevisionId.Value} --from-task-id {parent.Id} --approval-text \"...\"{repoFlag}`");
            sb.AppendLine($"   - 驳回：`agentboard gov reject-expand {escalation.ChildTaskId} --revision-id {escalation.PendingScopeRevisionId.Value} --from-task-id {parent.Id} --reason \"...\"{repoFlag}`");
        }
        else if (string.Equals(escalation.EscalationKind, "ChildQuestion", StringComparison.OrdinalIgnoreCase))
        {
            sb.AppendLine($"1. 评估回复（涉黑名单改用兼容方案）：`agentboard msg send {escalation.ChildTaskId} --from-task-id {parent.Id} --kind Reply -m \"...\"{repoFlag}`。");
        }
        else if (string.Equals(escalation.EscalationKind, "DeliveryVerificationFailed", StringComparison.OrdinalIgnoreCase))
        {
            sb.AppendLine($"1. 核查交付校验失败（可用 `agentboard task commits {escalation.ChildTaskId}{repoFlag}` 核对提交）：活跃则 `agentboard msg send {escalation.ChildTaskId} --from-task-id {parent.Id} --kind Instruction -m \"...\"{repoFlag}`；");
            sb.AppendLine($"   若已 `Failed` 且根因已排除，执行 `agentboard gov retry-child {escalation.ChildTaskId} --from-task-id {parent.Id} --reason \"<原因>\" -m \"<修复指导>\"{repoFlag}`（或 `agentboard task retry {escalation.ChildTaskId} --from-task-id {parent.Id} --reason \"<原因>\"{repoFlag}`）。");
        }
        else
        {
            sb.AppendLine($"1. 核查根因（可查 `agentboard task commits {escalation.ChildTaskId}{repoFlag}`）：活跃则 `agentboard msg send {escalation.ChildTaskId} --from-task-id {parent.Id} --kind Instruction -m \"...\"{repoFlag}`；");
            sb.AppendLine($"   若已 `Failed` 且根因已排除/瞬时故障，执行 `agentboard gov retry-child {escalation.ChildTaskId} --from-task-id {parent.Id} --reason \"<原因>\" -m \"<修复指导>\"{repoFlag}`（或 `agentboard task retry {escalation.ChildTaskId} --from-task-id {parent.Id} --reason \"<原因>\"{repoFlag}`，受重试上限保护）。");
        }
        sb.AppendLine($"2. 顺手查兄弟未读：`agentboard msg list {parent.Id} --unread{repoFlag}`；**禁止修改主仓库代码**，需人工拍板时列明权衡后结束本轮。");
        return sb.ToString();
    }

    public string BuildBoundedArbitrationContext(
        TaskItem parent,
        ParentEscalationEvent escalation,
        string? precollectedVcsSummary = null)
    {
        TaskDetailSnapshot? parentDetail = _boardService.GetTaskDetail(parent.Id);
        TaskDetailSnapshot? childDetail = _boardService.GetTaskDetail(escalation.ChildTaskId);
        TaskItem? child = childDetail?.Task;

        StringBuilder ctx = new();
        if (child is not null)
        {
            ctx.AppendLine($"- 子单状态：`{child.Status}`｜Scope Rev.{child.CurrentScopeRevision}｜评审：`{child.LatestReviewVerdict}`｜重试：{child.RetryCount}（冲突：{child.UpstreamConflictRetryCount}）");
            if (!string.IsNullOrWhiteSpace(child.LastError))
            {
                ctx.AppendLine($"- 最近错误：{TruncateForSummary(child.LastError, 220)}");
            }

            string vcsLine = !string.IsNullOrWhiteSpace(precollectedVcsSummary)
                ? precollectedVcsSummary
                : FormatStaticChangedFilesSummary(child);
            ctx.AppendLine($"- 改动文件/DiffStat：{vcsLine}");

            string allowedText = child.AllowedScopes.Count > 0
                ? string.Join("、", child.AllowedScopes.Take(3).Select(s => $"`{s}`")) + (child.AllowedScopes.Count > 3 ? $" 等共 {child.AllowedScopes.Count} 项" : string.Empty)
                : "（未限定）";
            ctx.AppendLine($"- 当前批准范围：{allowedText}");
            if (child.ExcludedScopes.Count > 0)
            {
                string excludedText = string.Join("、", child.ExcludedScopes.Take(4).Select(s => $"`{s}`")) + (child.ExcludedScopes.Count > 4 ? $" 等共 {child.ExcludedScopes.Count} 项" : string.Empty);
                ctx.AppendLine($"- 当前排除范围：{excludedText}");
            }
        }

        // 待审扩范围路径与活跃兄弟子单 AllowedScopes 冲突预检
        List<string> requestedPaths = escalation.RequestedPaths.Where(p => !string.IsNullOrWhiteSpace(p)).ToList();
        if (requestedPaths.Count == 0 && _governanceService is not null && child is not null)
        {
            TaskGovernanceDetail govDetail = _governanceService.GetGovernanceDetail(child.Id);
            TaskScopeRevision? pendingRev = govDetail.ScopeRevisions
                .Where(r => r.Status == Enum_ScopeRevisionStatus.Pending)
                .OrderByDescending(r => r.Id)
                .FirstOrDefault();
            if (pendingRev is not null)
            {
                requestedPaths = pendingRev.AddedPaths.Where(p => !string.IsNullOrWhiteSpace(p)).ToList();
            }
        }

        if (requestedPaths.Count > 0 && parentDetail is not null)
        {
            List<string> conflicts = DetectSiblingScopeConflicts(parentDetail.Subtasks, escalation.ChildTaskId, requestedPaths);
            if (conflicts.Count > 0)
            {
                ctx.AppendLine($"- ⚠️ 活跃兄弟范围冲突预检（命中 {conflicts.Count} 处）：");
                foreach (string conflict in conflicts.Take(6))
                {
                    ctx.AppendLine($"  - {conflict}");
                }
            }
            else
            {
                int activeSiblingCount = parentDetail.Subtasks.Count(s => s.Id != escalation.ChildTaskId && !TaskStateMachine.IsTerminal(s.Status));
                ctx.AppendLine($"- ✅ 活跃兄弟范围冲突预检：已比对 {activeSiblingCount} 个活跃兄弟子单，无范围重叠。");
            }
        }

        // 未读请示原文内联（扩范围申请时跳过与头部完全重复的系统自动摘要，避免 3 遍复读）
        if (_messageService is not null)
        {
            IReadOnlyList<TaskMessage> unreadParentMsgs = _messageService.GetMessages(parent.Id, unreadOnly: true);
            List<TaskMessage> relevantUnread = unreadParentMsgs
                .Where(m => m.FromTaskId == escalation.ChildTaskId)
                .OrderBy(m => m.Id)
                .ToList();
            if (relevantUnread.Count == 0 && unreadParentMsgs.Count > 0)
            {
                relevantUnread = unreadParentMsgs.OrderByDescending(m => m.Id).Take(2).OrderBy(m => m.Id).ToList();
            }

            if (escalation.PendingScopeRevisionId.HasValue && relevantUnread.Count > 0)
            {
                string trimmedSummary = escalation.Summary?.Trim() ?? string.Empty;
                string trimmedReason = escalation.Reason?.Trim() ?? string.Empty;
                string revTag = $"申请 #{escalation.PendingScopeRevisionId.Value}";
                relevantUnread = relevantUnread
                    .Where(m =>
                    {
                        string content = m.Content?.Trim() ?? string.Empty;
                        if (string.IsNullOrEmpty(content))
                        {
                            return m.Attachments.Count > 0;
                        }

                        if ((!string.IsNullOrEmpty(trimmedSummary) && string.Equals(content, trimmedSummary, StringComparison.OrdinalIgnoreCase)) ||
                            (!string.IsNullOrEmpty(trimmedReason) && string.Equals(content, trimmedReason, StringComparison.OrdinalIgnoreCase)) ||
                            (content.Contains(revTag, StringComparison.Ordinal) && content.Contains("申请扩大修改范围", StringComparison.Ordinal)))
                        {
                            return false;
                        }

                        return true;
                    })
                    .ToList();
            }

            if (relevantUnread.Count > 0)
            {
                ctx.AppendLine($"- 未读请示/消息原文（{relevantUnread.Count} 条）：");
                foreach (TaskMessage msg in relevantUnread.Take(4))
                {
                    string sender = msg.SenderRole == Enum_MessageSenderRole.User
                        ? "用户"
                        : msg.FromTaskId.HasValue ? $"工单 #{msg.FromTaskId.Value}" : msg.SenderRole.ToString();
                    string body = string.IsNullOrWhiteSpace(msg.Content) ? "（仅附件）" : msg.Content.Trim();
                    ctx.AppendLine($"  - [#{msg.Id}][{sender}/{msg.Kind}] {body}");
                    foreach (TaskAttachment att in msg.Attachments.Take(3))
                    {
                        ctx.AppendLine($"    - 附件 `{att.FileName}` — `{att.StoragePath}`");
                    }
                }
            }
        }

        // 最近 3~5 条父单裁决摘要（供轮换新会话快速接续上下文，严格受 2.5KB 预算约束）
        List<string> recentDecisions = CollectRecentArbitrationDecisionSummaries(parent, parentDetail, childDetail);
        if (recentDecisions.Count > 0)
        {
            ctx.AppendLine($"- 最近裁决摘要（{recentDecisions.Count} 条）：");
            foreach (string summaryLine in recentDecisions)
            {
                ctx.AppendLine($"  - {summaryLine}");
            }
        }

        string raw = ctx.ToString().TrimEnd();
        if (string.IsNullOrEmpty(raw))
        {
            return string.Empty;
        }

        const string truncSuffix = "\n…（仲裁上下文已按 2.5KB 预算截断）";
        if (Encoding.UTF8.GetByteCount(raw) <= MAX_ARBITRATION_CONTEXT_BYTES)
        {
            return raw;
        }

        int budget = MAX_ARBITRATION_CONTEXT_BYTES - Encoding.UTF8.GetByteCount(truncSuffix);
        return VcsTextDiffBuilder.TakeUtf8Prefix(raw, Math.Max(128, budget)).TrimEnd('\r', '\n') + truncSuffix;
    }

    private async Task<string?> TryCollectChildVcsSummaryAsync(TaskItem child, CancellationToken cancellationToken)
    {
        if (_vcsProvider is null || string.IsNullOrWhiteSpace(child.WorktreePath) || !Directory.Exists(child.WorktreePath))
        {
            return FormatStaticChangedFilesSummary(child);
        }

        try
        {
            VcsCandidateSnapshot snap = await _vcsProvider.CaptureCandidateAsync(child, cancellationToken).ConfigureAwait(false);
            if (snap.Files.Count > 0)
            {
                int added = snap.Files.Values.Count(f => f.ChangeKind == VcsFileChangeKind.Added);
                int modified = snap.Files.Values.Count(f => f.ChangeKind == VcsFileChangeKind.Modified);
                int deleted = snap.Files.Values.Count(f => f.ChangeKind == VcsFileChangeKind.Deleted);
                string cleanState = snap.IsClean ? "干净" : $"未提交脏文件 {snap.DirtyFiles.Count} 个";
                List<string> paths = snap.Files.Keys.OrderBy(p => p, StringComparer.OrdinalIgnoreCase).Take(8).ToList();
                string filePreview = string.Join("、", paths.Select(p => $"`{p}`"));
                string more = snap.Files.Count > paths.Count ? $" 等共 {snap.Files.Count} 个" : string.Empty;
                return $"{_vcsProvider.Capabilities.VcsKind}：+{added} / ~{modified} / -{deleted}（{cleanState}）；{filePreview}{more}";
            }

            if (snap.ChangedPaths.Count > 0)
            {
                List<string> paths = snap.ChangedPaths.OrderBy(p => p, StringComparer.OrdinalIgnoreCase).Take(8).ToList();
                string filePreview = string.Join("、", paths.Select(p => $"`{p}`"));
                string more = snap.ChangedPaths.Count > paths.Count ? $" 等共 {snap.ChangedPaths.Count} 个" : string.Empty;
                return $"{_vcsProvider.Capabilities.VcsKind}：共 {snap.ChangedPaths.Count} 个改动文件；{filePreview}{more}";
            }

            return $"{_vcsProvider.Capabilities.VcsKind}：当前无改动（{(snap.IsClean ? "干净" : $"脏文件 {snap.DirtyFiles.Count} 个")}）";
        }
        catch
        {
            try
            {
                IReadOnlySet<string>? paths = await _vcsProvider.ListChangedPathsAsync(child, cancellationToken).ConfigureAwait(false);
                if (paths is { Count: > 0 })
                {
                    List<string> top = paths.OrderBy(p => p, StringComparer.OrdinalIgnoreCase).Take(8).ToList();
                    string more = paths.Count > top.Count ? $" 等共 {paths.Count} 个" : string.Empty;
                    return $"{_vcsProvider.Capabilities.VcsKind}：共 {paths.Count} 个改动文件；{string.Join("、", top.Select(p => $"`{p}`"))}{more}";
                }
            }
            catch
            {
                // 回退到静态已记录文件列表
            }

            return FormatStaticChangedFilesSummary(child);
        }
    }

    private static string FormatStaticChangedFilesSummary(TaskItem child)
    {
        if (child.ChangedFiles.Count == 0)
        {
            return "当前暂无已记录改动文件";
        }

        List<string> top = child.ChangedFiles.OrderBy(p => p, StringComparer.OrdinalIgnoreCase).Take(8).ToList();
        string more = child.ChangedFiles.Count > top.Count ? $" 等共 {child.ChangedFiles.Count} 个" : string.Empty;
        return $"共 {child.ChangedFiles.Count} 个改动文件；{string.Join("、", top.Select(p => $"`{p}`"))}{more}";
    }

    internal static List<string> DetectSiblingScopeConflicts(
        IReadOnlyList<TaskItem> subtasks,
        long childTaskId,
        IReadOnlyList<string> requestedPaths)
    {
        List<string> conflicts = [];
        List<TaskItem> activeSiblings = subtasks
            .Where(s => s.Id != childTaskId && !TaskStateMachine.IsTerminal(s.Status) && s.AllowedScopes.Count > 0)
            .OrderBy(s => s.Id)
            .ToList();
        if (activeSiblings.Count == 0 || requestedPaths.Count == 0)
        {
            return conflicts;
        }

        foreach (string req in requestedPaths)
        {
            if (string.IsNullOrWhiteSpace(req))
            {
                continue;
            }

            foreach (TaskItem sib in activeSiblings)
            {
                List<string> matchedScopes = sib.AllowedScopes
                    .Where(sibScope => AreScopePatternsOverlapping(req, sibScope))
                    .Take(3)
                    .ToList();
                if (matchedScopes.Count > 0)
                {
                    conflicts.Add($"`{req}` 与活跃兄弟 #{sib.Id}《{sib.Title}》范围 {string.Join("、", matchedScopes.Select(s => $"`{s}`"))} 重叠");
                }
            }
        }

        return conflicts;
    }

    internal static bool AreScopePatternsOverlapping(string? patternA, string? patternB)
    {
        string normA = ScopePathMatcher.NormalizePath(patternA, allowTrailingSlash: true);
        string normB = ScopePathMatcher.NormalizePath(patternB, allowTrailingSlash: true);
        if (string.IsNullOrEmpty(normA) || string.IsNullOrEmpty(normB))
        {
            return false;
        }

        if (string.Equals(normA.TrimEnd('/'), normB.TrimEnd('/'), StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        ScopePathMatcher.ScopeRuleSet rulesA = ScopePathMatcher.Compile([normA]);
        ScopePathMatcher.ScopeRuleSet rulesB = ScopePathMatcher.Compile([normB]);

        foreach (string probe in BuildScopeProbePaths(normB))
        {
            if (rulesA.IsMatch(probe))
            {
                return true;
            }
        }

        foreach (string probe in BuildScopeProbePaths(normA))
        {
            if (rulesB.IsMatch(probe))
            {
                return true;
            }
        }

        return false;
    }

    private static IEnumerable<string> BuildScopeProbePaths(string normalizedPattern)
    {
        string trimmed = normalizedPattern.TrimEnd('/');
        if (!trimmed.Contains('*') && !trimmed.Contains('?'))
        {
            yield return trimmed;
            if (normalizedPattern.EndsWith('/'))
            {
                yield return $"{trimmed}/__probe__.cs";
                yield return $"{trimmed}/sub/__probe__.cs";
            }
            yield break;
        }

        // 将通配符替换为典型探针段以检测目录包含或同前缀通配重叠
        string probe1 = trimmed.Replace("**", "sub/nested", StringComparison.Ordinal)
            .Replace("*", "sample", StringComparison.Ordinal)
            .Replace("?", "x", StringComparison.Ordinal);
        yield return probe1;

        string probe2 = trimmed.Replace("/**", "/__probe__.cs", StringComparison.Ordinal)
            .Replace("**", "__probe__", StringComparison.Ordinal)
            .Replace("*", "__probe__", StringComparison.Ordinal)
            .Replace("?", "a", StringComparison.Ordinal);
        if (!string.Equals(probe2, probe1, StringComparison.Ordinal))
        {
            yield return probe2;
        }

        int wildIdx = trimmed.IndexOfAny(['*', '?']);
        if (wildIdx > 0)
        {
            int lastSlash = trimmed.LastIndexOf('/', wildIdx - 1);
            if (lastSlash > 0)
            {
                string dirPrefix = trimmed[..lastSlash];
                yield return $"{dirPrefix}/__probe__.cs";
            }
        }
    }

    internal string BuildOfflineSessionWakePrompt(
        TaskItem task,
        string reason,
        HarnessPromptProfile? promptProfile = null)
    {
        return BuildOfflineSessionWakePrompt(task, reason, promptProfile, out _, out IReadOnlyList<long> _);
    }

    internal string BuildOfflineSessionWakePrompt(
        TaskItem task,
        string reason,
        HarnessPromptProfile? promptProfile,
        out bool allUnreadInlined,
        out IReadOnlyList<long> inlinedMessageIds,
        string? compactReasonWhenInlined = null)
    {
        allUnreadInlined = false;
        inlinedMessageIds = [];

        HarnessPromptProfile profile = promptProfile ?? HarnessPromptProfile.Generic;
        string repoId = _boardService.Config.RepositoryId;
        string repoFlag = profile.SupportsPerSessionContextBinding || string.IsNullOrWhiteSpace(repoId)
            ? string.Empty
            : $" --repo {repoId}";

        bool truncated = false;
        int unreadCount = 0;
        string? unreadSectionText = null;
        if (_messageService is not null)
        {
            IReadOnlyList<TaskMessage> unread = _messageService
                .GetMessages(task.Id, unreadOnly: true)
                .OrderBy(m => m.Id)
                .ToList();
            unreadCount = unread.Count;
            if (unreadCount > 0)
            {
                StringBuilder unreadSb = new();
                foreach (TaskMessage msg in unread)
                {
                    string sender = msg.SenderRole == Enum_MessageSenderRole.User
                        ? "用户"
                        : msg.FromTaskId.HasValue ? $"工单 #{msg.FromTaskId.Value}" : msg.SenderRole.ToString();
                    string contentText = string.IsNullOrWhiteSpace(msg.Content) ? "（仅附带附件）" : msg.Content.Trim();
                    unreadSb.AppendLine($"- [#{msg.Id}][{sender}/{msg.Kind}] {contentText}");
                    foreach (TaskAttachment att in msg.Attachments)
                    {
                        string kindTag = att.IsImage ? "图片" : "文件";
                        unreadSb.AppendLine($"  - 附件[{kindTag}] `{att.FileName}` — `{att.StoragePath}`");
                    }
                }

                string fullUnreadText = unreadSb.ToString().TrimEnd('\r', '\n');
                int unreadBytes = Encoding.UTF8.GetByteCount(fullUnreadText);
                if (unreadBytes <= MAX_OFFLINE_WAKE_UNREAD_BYTES)
                {
                    unreadSectionText = fullUnreadText;
                    allUnreadInlined = true;
                    inlinedMessageIds = unread.Select(m => m.Id).ToList();
                }
                else
                {
                    const string truncMarker = "\n…（未读消息超过 4KB 预算已截断，其余消息保持未读）";
                    int budget = MAX_OFFLINE_WAKE_UNREAD_BYTES - Encoding.UTF8.GetByteCount(truncMarker);
                    string clipped = VcsTextDiffBuilder.TakeUtf8Prefix(fullUnreadText, Math.Max(128, budget)).TrimEnd('\r', '\n');
                    unreadSectionText = clipped + truncMarker;
                    truncated = true;
                }
            }
        }

        string effectiveReason = allUnreadInlined
            ? (!string.IsNullOrWhiteSpace(compactReasonWhenInlined)
                ? compactReasonWhenInlined
                : CompactDuplicateMessageReasonIfInlined(reason))
            : reason;

        StringBuilder sb = new();
        sb.AppendLine($"[AgentBoard 会话唤醒] 工单 #{task.Id}《{task.Title}》");
        sb.AppendLine($"- 原因：{effectiveReason}");
        if (unreadCount > 0 && unreadSectionText is not null)
        {
            sb.AppendLine($"- 未读消息（共 {unreadCount} 条）：");
            sb.AppendLine(unreadSectionText);
        }

        if (truncated)
        {
            string listMsgCmd = profile.SupportsPerSessionContextBinding
                ? "agentboard msg list --unread"
                : $"agentboard msg list {task.Id} --unread{repoFlag}";
            sb.AppendLine($"请按需执行 `{listMsgCmd}` 查看完整未读消息并继续推进。");
        }
        else if (unreadCount > 0)
        {
            sb.AppendLine("以上全部未读消息已完整内联并标记已读，请直接继续推进。");
        }
        else
        {
            sb.AppendLine("请直接继续推进当前工单。");
        }

        return sb.ToString();
    }

    private List<string> CollectRecentArbitrationDecisionSummaries(
        TaskItem parent,
        TaskDetailSnapshot? parentDetail,
        TaskDetailSnapshot? childDetail)
    {
        List<(DateTimeOffset Timestamp, string Line)> entries = [];
        IReadOnlyList<TaskItem> subtasks = parentDetail?.Subtasks ?? [];

        if (_governanceService is not null && subtasks.Count > 0)
        {
            foreach (TaskItem sub in subtasks)
            {
                try
                {
                    TaskGovernanceDetail govDetail = _governanceService.GetGovernanceDetail(sub.Id);
                    foreach (TaskScopeRevision rev in govDetail.ScopeRevisions)
                    {
                        if (rev.Status is not (Enum_ScopeRevisionStatus.Approved or Enum_ScopeRevisionStatus.Rejected))
                        {
                            continue;
                        }

                        DateTimeOffset ts = rev.CreatedAtUtc;
                        string note = TruncateForSummary(
                            !string.IsNullOrWhiteSpace(rev.ApprovalText) ? rev.ApprovalText : rev.Reason,
                            72);
                        string pathsText = rev.AddedPaths.Count > 0
                            ? string.Join(",", rev.AddedPaths.Take(2))
                            : string.Empty;
                        string detailPart = string.IsNullOrWhiteSpace(pathsText) ? note : $"{pathsText} — {note}";
                        entries.Add((ts, $"[子单#{sub.Id} 扩范围#{rev.Id} {rev.Status}] {detailPart}"));
                    }
                }
                catch
                {
                    // 忽略单个子单治理摘要读取异常
                }
            }
        }

        if (_messageService is not null && subtasks.Count > 0)
        {
            foreach (TaskItem sub in subtasks)
            {
                try
                {
                    IReadOnlyList<TaskMessage> subMsgs = _messageService.GetMessages(sub.Id, unreadOnly: false);
                    foreach (TaskMessage msg in subMsgs
                        .Where(m => m.FromTaskId == parent.Id && m.Kind is Enum_MessageKind.Reply or Enum_MessageKind.Instruction)
                        .OrderByDescending(m => m.Id)
                        .Take(2))
                    {
                        string content = TruncateForSummary(msg.Content, 72);
                        if (!string.IsNullOrWhiteSpace(content))
                        {
                            entries.Add((msg.CreatedAtUtc, $"[子单#{sub.Id} {msg.Kind}] {content}"));
                        }
                    }
                }
                catch
                {
                    // 忽略消息读取异常
                }
            }
        }

        if (childDetail is not null)
        {
            foreach (TaskEvent ev in childDetail.Events
                .Where(e => e.Kind == Enum_EventKind.Retried &&
                            !string.IsNullOrWhiteSpace(e.Detail) &&
                            e.Detail.Contains(BoardCoreConsts.PARENT_ARBITRATION_RETRY_MARKER, StringComparison.OrdinalIgnoreCase))
                .OrderByDescending(e => e.Id)
                .Take(2))
            {
                entries.Add((ev.CreatedAtUtc, $"[子单#{childDetail.Task.Id} 受控重试] {TruncateForSummary(ev.Message, 72)}"));
            }
        }

        return entries
            .OrderByDescending(e => e.Timestamp)
            .Select(e => e.Line)
            .Distinct(StringComparer.Ordinal)
            .Take(5)
            .Reverse()
            .ToList();
    }

    private static string CompactDuplicateMessageReasonIfInlined(string reason)
    {
        if (string.IsNullOrWhiteSpace(reason))
        {
            return reason;
        }

        // 当未读消息原文已完整内联时，剥离 "收到来自 XXX 的新消息（#802 / Reply）：<正文>" 中重复的正文部分，仅保留 1 行元信息。
        if (reason.StartsWith("收到来自 ", StringComparison.Ordinal))
        {
            int splitIdx = reason.IndexOf("）：", StringComparison.Ordinal);
            if (splitIdx > 0)
            {
                return reason[..(splitIdx + 1)];
            }
        }

        return reason;
    }

    private static string TruncateForSummary(string? text, int maxChars)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            return string.Empty;
        }

        string singleLine = text.Trim().Replace("\r\n", " ").Replace('\n', ' ');
        return singleLine.Length <= maxChars ? singleLine : $"{singleLine[..maxChars]}…";
    }

    /// <summary>
    /// 独立 Diff 审查 / 父单独立审计超过软超时阈值时，在不截断审查会话的前提下向开单会话发送轻量提醒，
    /// 让开单/编排会话及时感知超时情况并在后续自行调节单工单或仓库超时配置：
    /// 1) 优先投递工单直接开单会话（<c>task.CreatorSessionId</c>），若不可达再回退非终态父单常驻主管会话；
    /// 2) 严格遵循全 5 大 Harness 能力边界（Running 态仅 <c>SupportsLiveSteering</c> 走插话，Idle 态仅 <c>SupportsSessionResume</c> 走续发），
    ///    严禁双开并发会话，亦绝不为此类轻量提醒额外拉起父单 Arbitration 仲裁会话；
    /// 3) 全候选不可追发时安全降级为工单 SystemNotice（及无唤醒副作用的父单系统 Notice 留存），绝不抛异常阻断审查流程。
    /// </summary>
    public async Task<bool> TryNotifyCreatorReviewTimeoutAsync(
        ReviewTimeoutNotification notification,
        CancellationToken cancellationToken = default)
    {
        ArgumentNullException.ThrowIfNull(notification);
        if (IsDisposed || _boardService.Runtime.HibernateActive)
        {
            return false;
        }

        TaskItem? task = _boardService.GetTaskDetail(notification.TaskId)?.Task;
        if (task is null)
        {
            return false;
        }

        TaskItem? parent = task.ParentTaskId.HasValue
            ? _boardService.GetTaskDetail(task.ParentTaskId.Value)?.Task
            : null;
        if (parent is not null && TaskStateMachine.IsTerminal(parent.Status))
        {
            parent = null;
        }

        HashSet<string> forbiddenSessions = CollectActiveChildWorkerSessionIds(task);
        if (!string.IsNullOrWhiteSpace(notification.ReviewSessionId))
        {
            forbiddenSessions.Add(notification.ReviewSessionId.Trim());
        }

        List<(string SessionId, string AdapterName, string SourceKind)> candidates = [];
        HashSet<string> seenSessionIds = new(StringComparer.OrdinalIgnoreCase);

        void AddCandidate(string? rawSid, string? rawAdapterName, string sourceKind)
        {
            if (string.IsNullOrWhiteSpace(rawSid))
            {
                return;
            }

            string sid = rawSid.Trim();
            if (forbiddenSessions.Contains(sid) || !seenSessionIds.Add(sid))
            {
                return;
            }

            string adapterName = !string.IsNullOrWhiteSpace(rawAdapterName)
                ? rawAdapterName.Trim()
                : _boardService.Config.DefaultAdapter;
            candidates.Add((sid, adapterName, sourceKind));
        }

        // 1. 优先工单自身开单会话（CreatorSessionId）
        AddCandidate(task.CreatorSessionId, task.CreatorAdapterName, "TaskCreator");

        // 2. 回退非终态父单的常驻主管会话（OrchestratorBindWait / SourceDesign / ParentCreator / 非 Arbitration 主会话）
        if (parent is not null)
        {
            for (int i = parent.SessionRecords.Count - 1; i >= 0; i--)
            {
                TaskSessionRecord rec = parent.SessionRecords[i];
                if (IsPersistentOrchestratorPurpose(rec.Purpose))
                {
                    AddCandidate(
                        rec.SessionId,
                        !string.IsNullOrWhiteSpace(rec.AdapterName) ? rec.AdapterName : parent.AdapterName,
                        rec.Purpose!.Trim());
                }
            }

            AddCandidate(parent.CreatorSessionId, parent.CreatorAdapterName, "ParentCreator");

            if (!string.IsNullOrWhiteSpace(parent.SessionId))
            {
                TaskSessionRecord? primaryRec = FindSessionRecord(parent, parent.SessionId.Trim());
                if (primaryRec is null || !string.Equals(primaryRec.Purpose, "Arbitration", StringComparison.OrdinalIgnoreCase))
                {
                    AddCandidate(
                        parent.SessionId,
                        TaskBoardService.ResolveCurrentSessionAdapter(parent, parent.SessionId.Trim()),
                        "ParentSession");
                }
            }
        }

        using CancellationTokenSource linkedCts = CreateLinkedDisposeCts(cancellationToken);
        string? degradedReason = null;

        foreach ((string sid, string adapterName, string sourceKind) in candidates)
        {
            if (!TryResolveAdapterForCandidate(adapterName, strictCapabilityCheck: true, out IHarnessAdapter? adapter, out string? skipReason) ||
                adapter is null)
            {
                degradedReason ??= skipReason;
                continue;
            }

            AdapterSessionStatus? status = await TryGetSessionStatusSafeAsync(adapter, sid, linkedCts.Token).ConfigureAwait(false);
            if (IsDisposed || _boardService.Runtime.HibernateActive)
            {
                return false;
            }

            if (status?.RunState == Enum_SessionRunState.NotFound)
            {
                degradedReason ??= "SessionNotFound";
                continue;
            }

            bool isRunning = status?.RunState == Enum_SessionRunState.Running;
            if (isRunning && !adapter.Capabilities.SupportsLiveSteering)
            {
                degradedReason ??= "SessionRunningNoLiveSteering";
                continue;
            }

            if (!isRunning && !adapter.Capabilities.SupportsSessionResume)
            {
                degradedReason ??= "AdapterNoResume";
                continue;
            }

            string prompt = BuildReviewTimeoutCreatorPrompt(notification, adapter.Capabilities.PromptProfile);
            bool sent = false;
            try
            {
                sent = isRunning
                    ? await adapter.SendLiveSteeringPromptAsync(sid, prompt, linkedCts.Token).ConfigureAwait(false)
                    : await adapter.SendPromptToSessionAsync(sid, prompt, linkedCts.Token).ConfigureAwait(false);
            }
            catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested || _disposeToken.IsCancellationRequested)
            {
                throw;
            }
            catch (Exception ex)
            {
                _logger.LogWarning(
                    ex,
                    "向开单/协调者会话 {SessionId}（Adapter={Adapter}, Source={Source}）发送工单 #{TaskId} 审查超时提醒失败",
                    sid,
                    adapter.Name,
                    sourceKind,
                    notification.TaskId);
                degradedReason ??= "SendPromptException";
                continue;
            }

            if (sent)
            {
                string channelLabel = isRunning ? "实时插话" : "直接追发";
                _boardService.AppendTaskNotice(
                    notification.TaskId,
                    $"已通过 {adapter.Name}（{channelLabel}）向开单/协调者会话（{sid} / {sourceKind}）发送审查超时提醒（已运行 {notification.ElapsedSeconds}s / 阈值 {notification.TimeoutSeconds}s，{(notification.CancelledByTimeout ? "已按配置截断" : "未截断，继续等待审查完成")}）。");
                _logger.LogInformation(
                    "已通过 {Adapter}（{Channel}）向开单/协调者会话 {SessionId}（{Source}）发送工单 #{TaskId} 审查超时提醒（Phase={Phase}, Elapsed={Elapsed}s, Threshold={Threshold}s, Cancelled={Cancelled}）",
                    adapter.Name,
                    channelLabel,
                    sid,
                    sourceKind,
                    notification.TaskId,
                    notification.Phase,
                    notification.ElapsedSeconds,
                    notification.TimeoutSeconds,
                    notification.CancelledByTimeout);
                return true;
            }

            degradedReason ??= "SendPromptFailed";
        }

        // 所有外部开单会话均不可直达 -> 绝不新拉起 Arbitration 会话，安全降级写入留存通知（非唤醒父单 Notice + 本单 SystemNotice）
        string effectiveDegradedReason = degradedReason ?? (candidates.Count == 0 ? "NoCreatorSession" : "NoReachableCreatorSession");
        string fallbackNoticeText = BuildReviewTimeoutCreatorPrompt(notification, HarnessPromptProfile.Generic);

        if (parent is not null && _messageService is not null)
        {
            try
            {
                _messageService.SendMessage(parent.Id, new SendTaskMessageRequest
                {
                    FromTaskId = null,
                    SenderRole = Enum_MessageSenderRole.System,
                    Kind = Enum_MessageKind.Notice,
                    Content = fallbackNoticeText
                });
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "向父单 #{ParentTaskId} 写入审查超时留存 Notice 失败（忽略非致命异常）", parent.Id);
            }
        }

        _boardService.AppendTaskNotice(
            notification.TaskId,
            $"工单 #{notification.TaskId} 审查超时提醒未能直达开单会话（已安全降级：{effectiveDegradedReason}，{(notification.CancelledByTimeout ? "已按配置截断" : "未截断审查会话，继续等待完成")}）。",
            detail: $"ReviewTimeoutNoticeDegraded; Reason={effectiveDegradedReason}; Phase={notification.Phase}; Elapsed={notification.ElapsedSeconds}s; Threshold={notification.TimeoutSeconds}s");
        _logger.LogInformation(
            "工单 #{TaskId} 审查超时提醒安全降级留存（Reason={Reason}, Phase={Phase}, Elapsed={Elapsed}s, Threshold={Threshold}s）",
            notification.TaskId,
            effectiveDegradedReason,
            notification.Phase,
            notification.ElapsedSeconds,
            notification.TimeoutSeconds);
        return false;
    }

    internal string BuildReviewTimeoutCreatorPrompt(
        ReviewTimeoutNotification notification,
        HarnessPromptProfile? promptProfile = null)
    {
        HarnessPromptProfile profile = promptProfile ?? HarnessPromptProfile.Generic;
        string repoId = _boardService.Config.RepositoryId;
        string repoFlag = profile.SupportsPerSessionContextBinding || string.IsNullOrWhiteSpace(repoId)
            ? string.Empty
            : $" --repo {repoId}";
        string phaseLabel = string.Equals(notification.Phase, "parent_independent_audit", StringComparison.OrdinalIgnoreCase)
            ? (notification.RoundNumber.HasValue && notification.MaxRounds.HasValue
                ? $"父单第 {notification.RoundNumber}/{notification.MaxRounds} 轮独立审计"
                : "父单独立审计")
            : "独立 Diff 审查";
        string parentTag = notification.ParentTaskId.HasValue ? $" (父单 #{notification.ParentTaskId.Value})" : string.Empty;
        int suggestedSec = ReviewTimeoutPolicy.SuggestNextTimeoutSeconds(notification.TimeoutSeconds, notification.ElapsedSeconds);
        string diffKbText = notification.DiffBytes >= 1024
            ? $"{notification.DiffBytes / 1024.0:0.#} KB"
            : $"{notification.DiffBytes} B";
        string visualPart = notification.HasVisualAssets
            ? (notification.VisualEvidenceCount > 0 ? $"，含视觉资产与 {notification.VisualEvidenceCount} 张实图" : "，含视觉资产")
            : string.Empty;
        string sessionPart = !string.IsNullOrWhiteSpace(notification.ReviewSessionId)
            ? $"Session={notification.ReviewSessionId}，"
            : string.Empty;
        string modelPart = !string.IsNullOrWhiteSpace(notification.Model)
            ? $"Model={notification.Model}"
            : $"Adapter={notification.AdapterName}";

        StringBuilder sb = new();
        sb.AppendLine($"[AgentBoard:ReviewTimeoutNotice] #{notification.TaskId}《{TruncateForSummary(notification.TaskTitle, 44)}》{parentTag}");
        sb.AppendLine($"- {phaseLabel}已运行 {notification.ElapsedSeconds}s，超过软超时阈值 {notification.TimeoutSeconds}s（{notification.TimeoutReason}；{sessionPart}{modelPart}）。");
        sb.AppendLine(notification.CancelledByTimeout
            ? "- 当前处理：已按仓库 `cancelOnTimeout=true` 策略中止本轮审查。"
            : "- 当前处理：**未截断/未强杀审查会话**，系统将继续等待其完整产出结论，无需人工打断。");
        sb.AppendLine($"- 本单规模：{notification.ChangedFileCount} 个文件，Diff {diffKbText}{visualPart}。");
        sb.AppendLine($"- 后续自助调节：如需为本单或同类大单单独延长超时，可执行 `agentboard task update {notification.TaskId} --review-timeout-seconds {suggestedSec}{repoFlag}`（开单时亦支持 `--review-timeout-seconds`），或按需调整 `.agentboard.json` 中的 `independentDiffReview.timeoutSeconds` / `auditTimeoutSeconds`（支持热重载）。");
        return sb.ToString().TrimEnd();
    }

    private static string FormatKindLabel(string? kind) =>
        (kind ?? string.Empty).Trim().ToUpperInvariant() switch
        {
            "SCOPEEXPANDPENDING" or "CHILD_SCOPE_EXPAND_REQUESTED" => "扩大修改范围申请",
            "CHILDBLOCKED" => "阻塞上报",
            "CHILDQUESTION" => "协作请示消息",
            "CHILDFAILED" or "CHILD_FAILED" => "执行失败",
            "CHILDESCALATED" or "CHILD_ESCALATED" => "工作流升级失败",
            "DELIVERYVERIFICATIONFAILED" => "交付校验失败",
            "MERGEFAILED" => "合并失败",
            "DISPATCHFAILED" => "派发失败",
            "CHILD_WAITING_APPROVAL" or "CHILDWAITINGAPPROVAL" => "等待审批",
            "CHILD_TOOL_FAULT_HANDOFF" or "CHILDTOOLFAULTHANDOFF" => "工具故障转交",
            "CHILD_SESSION_IDLE_STALL" or "CHILDSESSIONIDLESTALL" => "会话空闲停滞",
            "ALL_CHILDREN_TERMINAL" or "ALLCHILDRENTERMINAL" => "全子单终态收尾",
            "ROOT_TASK_COMPLETED" or "ROOTTASKCOMPLETED" => "顶层工单完成",
            "ROOT_TASK_FAILED" or "ROOTTASKFAILED" => "顶层工单失败",
            _ => "治理升级事件"
        };
}
