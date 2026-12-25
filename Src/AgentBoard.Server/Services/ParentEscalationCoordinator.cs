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

namespace AgentBoard.Server.Services;

/// <summary>
/// 父单设计师升级仲裁与离线会话唤醒协调器：
/// 1) 当子工单申请扩大修改范围、主动上报阻塞、向父单发送请示消息（Question/Instruction）或交付/合并/执行失败需介入时，
///    优先唤醒父单已登记的设计师会话进行评估裁决，避免直接升级到人工介入或造成等待死锁；
/// 2) 当离线 Waiting 工单收到可唤醒消息、挂起工单收到用户指令或执行 ForceWake 且无在线 waiter 时，
///    自动向绑定会话追发唤醒提示。
/// </summary>
public sealed class ParentEscalationCoordinator
{
    private static readonly TimeSpan DedupeWindow = TimeSpan.FromSeconds(30);
    public const int MAX_ARBITRATION_CONTEXT_BYTES = 2560;
    public const int MAX_OFFLINE_WAKE_UNREAD_BYTES = 4096;

    private readonly TaskBoardService _boardService;
    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly CollaborationWaitHub _collaborationWaitHub;
    private readonly ILogger _logger;
    private readonly TaskMessageService? _messageService;
    private readonly TaskGovernanceService? _governanceService;
    private readonly TaskStorageService? _storageService;
    private readonly IVcsWorkspaceProvider? _vcsProvider;
    private readonly TaskLedgerService? _ledgerService;
    private readonly ConcurrentDictionary<string, DateTimeOffset> _recentDispatches = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<long, SemaphoreSlim> _parentArbitrationLocks = new();
    private readonly ConcurrentDictionary<(long ParentTaskId, long ChildTaskId), DateTimeOffset> _lastArbitrationWakeByPair = new();
    private readonly ConcurrentDictionary<long, DateTimeOffset> _lastWokenPendingRevisionAt = new();
    private readonly ConcurrentDictionary<string, int> _arbitrationTurnsBySession = new(StringComparer.OrdinalIgnoreCase);
    private readonly ConcurrentDictionary<long, DeferredWakeRequest> _deferredWakeByParent = new();
    private readonly ConcurrentDictionary<long, int> _deferredWakeWorkerActive = new();

    private sealed record DeferredWakeRequest(ParentEscalationEvent Escalation, TimeSpan Delay);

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
        TaskLedgerService? ledgerService = null)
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
    }

    public void OnParentEscalationRaised(ParentEscalationEvent escalation)
    {
        if (!ShouldAutoWakeDesigner(escalation.EscalationKind))
        {
            return;
        }

        string dedupeKey = $"{escalation.ParentTaskId}:{escalation.ChildTaskId}:{escalation.EscalationKind}:{escalation.PendingScopeRevisionId?.ToString() ?? "-"}";
        DateTimeOffset now = DateTimeOffset.UtcNow;
        if (_recentDispatches.TryGetValue(dedupeKey, out DateTimeOffset previous) && (now - previous) < DedupeWindow)
        {
            return;
        }

        _recentDispatches[dedupeKey] = now;
        PruneExpiredRecentDispatches(now);
        _ = Task.Run(async () =>
        {
            try
            {
                await TryWakeParentDesignerAsync(escalation, CancellationToken.None).ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(
                    ex,
                    "自动唤醒父单 #{ParentTaskId} 设计师会话评估子工单 #{ChildTaskId} 失败",
                    escalation.ParentTaskId,
                    escalation.ChildTaskId);
            }
        });
    }

    public void OnTaskMessageSent(TaskMessage message, TaskItem targetTask)
    {
        if (TaskStateMachine.IsTerminal(targetTask.Status))
        {
            return;
        }

        // 若目标工单当前已有在线协作等待连接（--wait-collab），CollaborationWaitHub 会实时唤醒，无需额外追发。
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
        DateTimeOffset now = DateTimeOffset.UtcNow;
        if (_recentDispatches.TryGetValue(dedupeKey, out DateTimeOffset previous) && (now - previous) < DedupeWindow)
        {
            return;
        }

        _recentDispatches[dedupeKey] = now;
        PruneExpiredRecentDispatches(now);
        _ = Task.Run(async () =>
        {
            try
            {
                await TryHandleOfflineMessageWakeAsync(message, targetTask, isOfflineWaitingWake, CancellationToken.None).ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(
                    ex,
                    "处理工单 #{TaskId} 的离线消息唤醒失败（消息 #{MessageId}）",
                    targetTask.Id,
                    message.Id);
            }
        });
    }

    private void PruneExpiredRecentDispatches(DateTimeOffset now)
    {
        if (_recentDispatches.Count < 128)
        {
            return;
        }

        foreach ((string key, DateTimeOffset ts) in _recentDispatches)
        {
            if (now - ts >= DedupeWindow)
            {
                _recentDispatches.TryRemove(key, out _);
            }
        }

        if (_recentDispatches.Count >= 512)
        {
            _recentDispatches.Clear();
        }
    }

    public async Task<bool> TryHandleOfflineMessageWakeAsync(
        TaskMessage message,
        TaskItem targetTask,
        bool resumeFromWaiting,
        CancellationToken cancellationToken)
    {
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
        string wakeReason = $"收到来自 {senderLabel} 的新消息（#{message.Id} / {message.Kind}）：{TruncateForSummary(message.Content, 400)}";
        return await TryWakeOfflineSessionAsync(latest.Id, wakeReason, cancellationToken).ConfigureAwait(false);
    }

    public async Task<bool> TryWakeOfflineSessionAsync(long taskId, string reason, CancellationToken cancellationToken)
    {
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

        string prompt = BuildOfflineSessionWakePrompt(
            task,
            reason,
            adapter.Capabilities.PromptProfile,
            out bool allUnreadInlined,
            out long? maxInlinedMessageId);
        bool sent = await adapter.SendPromptToSessionAsync(sessionId, prompt, cancellationToken).ConfigureAwait(false);
        if (sent)
        {
            if (allUnreadInlined && _messageService is not null && maxInlinedMessageId.HasValue)
            {
                try
                {
                    IReadOnlyList<TaskMessage> currentUnread = _messageService.GetMessages(task.Id, unreadOnly: true);
                    if (currentUnread.Count > 0 && currentUnread.All(m => m.Id <= maxInlinedMessageId.Value))
                    {
                        _messageService.MarkAllMessagesRead(task.Id);
                    }
                }
                catch (Exception ex)
                {
                    _logger.LogDebug(ex, "离线唤醒工单 #{TaskId} 后标记已读失败（忽略非致命异常）", task.Id);
                }
            }

            _boardService.AppendTaskNotice(
                task.Id,
                $"无在线等待监听连接，已通过 {adapter.Name} 直接向原会话（{sessionId}）追发唤醒通知。");
            _logger.LogInformation(
                "已通过 {Adapter} 向工单 #{TaskId} 离线会话 {SessionId} 追发唤醒通知",
                adapter.Name,
                task.Id,
                sessionId);
        }

        return sent;
    }

    public async Task<bool> TryWakeParentDesignerAsync(ParentEscalationEvent escalation, CancellationToken cancellationToken)
    {
        SemaphoreSlim parentLock = _parentArbitrationLocks.GetOrAdd(
            escalation.ParentTaskId,
            static _ => new SemaphoreSlim(1, 1));
        await parentLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            return await TryWakeParentDesignerUnderLockAsync(escalation, cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            parentLock.Release();
        }
    }

    private async Task<bool> TryWakeParentDesignerUnderLockAsync(
        ParentEscalationEvent escalation,
        CancellationToken cancellationToken)
    {
        TaskItem? parent = _boardService.GetTaskDetail(escalation.ParentTaskId)?.Task;
        if (parent is null || TaskStateMachine.IsTerminal(parent.Status))
        {
            return false;
        }

        // 仅当父单存在活跃的 CollaborationWaitHub（--wait-collab）监听时才由其实时接收信箱唤醒；
        // 注意：SessionWakeHub（--wait-task）只监听前置工单全部完成派发，不会因信箱消息唤醒，严禁据此跳过追发！
        if (_collaborationWaitHub.HasActiveWaiter(parent.Id))
        {
            _boardService.AppendTaskNotice(
                parent.Id,
                $"子工单 #{escalation.ChildTaskId} 升级事件已投递至在线等待中的父单会话。");
            return true;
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
                    "父单 #{ParentTaskId} 收到子单 #{ChildTaskId} 扩范围申请 #{RevId} 唤醒，但锁内复核已裁决为 {Status}，跳过重复唤醒。",
                    parent.Id,
                    escalation.ChildTaskId,
                    rev.Id,
                    rev.Status);
                return true;
            }
        }
        else if (IsFailureEscalationKind(escalation.EscalationKind))
        {
            TaskItem? childSnapshot = _boardService.GetTaskDetail(escalation.ChildTaskId)?.Task;
            if (childSnapshot is not null &&
                childSnapshot.Status is Enum_TaskStatus.Done or Enum_TaskStatus.Cancelled or Enum_TaskStatus.Running or Enum_TaskStatus.Queued or Enum_TaskStatus.MergeQueued)
            {
                _logger.LogInformation(
                    "父单 #{ParentTaskId} 收到子单 #{ChildTaskId}（{Kind}）唤醒，但锁内复核子单已恢复为 {Status}，跳过重复唤醒。",
                    parent.Id,
                    escalation.ChildTaskId,
                    escalation.EscalationKind,
                    childSnapshot.Status);
                return true;
            }
        }

        BoardConfigHotReloader.TryRefreshMainConfigInPlace(_boardService.Config);
        if (_boardService.Config.EnableFastScopeArbiter &&
            _governanceService is not null &&
            escalation.PendingScopeRevisionId.HasValue &&
            string.Equals(escalation.EscalationKind, "ScopeExpandPending", StringComparison.OrdinalIgnoreCase))
        {
            if (await TryRunFastScopeArbiterAsync(parent, escalation, cancellationToken).ConfigureAwait(false))
            {
                return true;
            }
        }

        // 智能冷却抑制唤醒风暴：
        // - 不携带新 PendingScopeRevisionId 的事件按 (ParentTaskId, ChildTaskId) 冷却，依赖未读信箱抑制短时重复唤醒；
        // - 携带新 PendingScopeRevisionId 的事件允许进锁复核仍为 Pending 后唤醒（仅对同一 PendingScopeRevisionId 去重冷却），防止漏批。
        int burstCooldownSeconds = Math.Max(0, _boardService.Config.ArbitrationBurstCooldownSeconds);
        DateTimeOffset now = DateTimeOffset.UtcNow;
        (long ParentTaskId, long ChildTaskId) pairKey = (parent.Id, escalation.ChildTaskId);
        if (burstCooldownSeconds > 0)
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
                    ScheduleDeferredWake(parent.Id, escalation, remaining);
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
                ScheduleDeferredWake(parent.Id, escalation, remaining);
                return false;
            }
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
                $"收到子工单 #{escalation.ChildTaskId} 升级请求，但适配器 {adapter.Name} 当前不可用，请人工或手动唤醒设计师处理。");
            return false;
        }

        int maxTurnsPerSession = _boardService.Config.MaxArbitrationTurnsPerSession;
        bool rotatedDueToTurnLimit = false;
        int previousTurnCount = 0;

        string? existingDesignerSessionId = ResolveDesignerSessionId(parent, adapter.Name);
        if (!string.IsNullOrWhiteSpace(existingDesignerSessionId))
        {
            string sessionAdapterName = TaskBoardService.ResolveCurrentSessionAdapter(parent, existingDesignerSessionId);
            IHarnessAdapter? sessionAdapter = adapter;
            if (!string.Equals(sessionAdapterName, adapter.Name, StringComparison.OrdinalIgnoreCase))
            {
                try
                {
                    sessionAdapter = _adapterRegistry.Resolve(sessionAdapterName);
                }
                catch
                {
                    sessionAdapter = null;
                }
            }

            if (sessionAdapter is not null && sessionAdapter.IsAvailable)
            {
                // 追发前区分 Busy 与 Dead：若当前仲裁会话仍在 Running，不打断、不双开第二个仲裁会话。
                AdapterSessionStatus? preStatus = await TryGetSessionStatusSafeAsync(
                    sessionAdapter,
                    existingDesignerSessionId,
                    cancellationToken).ConfigureAwait(false);
                if (preStatus?.RunState == Enum_SessionRunState.Running)
                {
                    _boardService.AppendTaskNotice(
                        parent.Id,
                        $"父单仲裁会话（{existingDesignerSessionId}）正在运行中（Running），跳过本次重复追发/双开，并已登记延后补唤醒；子工单 #{escalation.ChildTaskId} 的{FormatKindLabel(escalation.EscalationKind)}已留在信箱待处理。");
                    _logger.LogInformation(
                        "父单 #{ParentTaskId} 仲裁会话 {SessionId} 仍为 Running，跳过对子单 #{ChildTaskId} 的重复唤醒并登记延后补唤醒",
                        parent.Id,
                        existingDesignerSessionId,
                        escalation.ChildTaskId);
                    ScheduleDeferredWake(parent.Id, escalation, DeferredWakePollDelay);
                    return false;
                }

                previousTurnCount = _arbitrationTurnsBySession.TryGetValue(existingDesignerSessionId, out int recordedTurns)
                    ? recordedTurns
                    : 0;
                rotatedDueToTurnLimit = maxTurnsPerSession > 0 && previousTurnCount >= maxTurnsPerSession;

                if (!rotatedDueToTurnLimit && preStatus?.RunState != Enum_SessionRunState.NotFound)
                {
                    string sessionPrompt = await BuildDesignerArbitrationPromptAsync(
                        parent,
                        escalation,
                        sessionAdapter.Capabilities.PromptProfile,
                        cancellationToken).ConfigureAwait(false);
                    bool sent = await sessionAdapter
                        .SendPromptToSessionAsync(existingDesignerSessionId, sessionPrompt, cancellationToken)
                        .ConfigureAwait(false);
                    if (sent)
                    {
                        _arbitrationTurnsBySession.AddOrUpdate(existingDesignerSessionId, 1, static (_, c) => c + 1);
                        RecordArbitrationWakeTimestamp(pairKey, escalation.PendingScopeRevisionId, DateTimeOffset.UtcNow, burstCooldownSeconds);
                        _boardService.AppendTaskNotice(
                            parent.Id,
                            $"已自动唤醒原设计师会话（{existingDesignerSessionId}）评估子工单 #{escalation.ChildTaskId} 的{FormatKindLabel(escalation.EscalationKind)}。");
                        _boardService.AppendTaskNotice(
                            escalation.ChildTaskId,
                            $"已自动通知父单 #{parent.Id} 的原设计师会话进行评估裁决，请等待裁决结果。");
                        _logger.LogInformation(
                            "已通过 {Adapter} 向父单 #{ParentTaskId} 原设计师会话 {SessionId} 投递仲裁请求（子单 #{ChildTaskId}）",
                            sessionAdapter.Name,
                            parent.Id,
                            existingDesignerSessionId,
                            escalation.ChildTaskId);
                        return true;
                    }

                    // 追发失败后再次探测状态：若确认会话已转入 Running，仍不双开第二个仲裁会话。
                    AdapterSessionStatus? postStatus = await TryGetSessionStatusSafeAsync(
                        sessionAdapter,
                        existingDesignerSessionId,
                        cancellationToken).ConfigureAwait(false);
                    if (postStatus?.RunState == Enum_SessionRunState.Running)
                    {
                        _boardService.AppendTaskNotice(
                            parent.Id,
                            $"向父单仲裁会话（{existingDesignerSessionId}）追发未成功但探测其仍为 Running，跳过双开新仲裁会话并已登记延后补唤醒；子工单 #{escalation.ChildTaskId} 升级事件已留在信箱。");
                        _logger.LogInformation(
                            "父单 #{ParentTaskId} 仲裁会话 {SessionId} 追发失败后确认仍为 Running，跳过双开并登记延后补唤醒",
                            parent.Id,
                            existingDesignerSessionId);
                        ScheduleDeferredWake(parent.Id, escalation, DeferredWakePollDelay);
                        return false;
                    }
                }
            }
        }

        string prompt = await BuildDesignerArbitrationPromptAsync(
            parent,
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

        _arbitrationTurnsBySession[launched.SessionId] = 1;
        RecordArbitrationWakeTimestamp(pairKey, escalation.PendingScopeRevisionId, DateTimeOffset.UtcNow, burstCooldownSeconds);

        string launchNotice = rotatedDueToTurnLimit
            ? $"原仲裁会话（{existingDesignerSessionId}）已达单会话仲裁轮次上限（{previousTurnCount}/{maxTurnsPerSession}），已自动轮换干净新仲裁会话（{launched.SessionId}）评估子工单 #{escalation.ChildTaskId}。"
            : string.IsNullOrWhiteSpace(existingDesignerSessionId)
                ? $"已自动拉起父单仲裁会话（{launched.SessionId}，适配器：{adapter.Name}）评估子工单 #{escalation.ChildTaskId}。"
                : $"原设计师会话不可直接追发，已自动拉起父单仲裁会话（{launched.SessionId}）评估子工单 #{escalation.ChildTaskId}。";

        _boardService.RegisterAssociatedSession(
            parent.Id,
            launched.SessionId,
            launchNotice,
            adapterName: adapter.Name,
            purpose: "Arbitration");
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

    private void ScheduleDeferredWake(long parentTaskId, ParentEscalationEvent escalation, TimeSpan delay)
    {
        if (MaxDeferredWakeAttempts <= 0)
        {
            return;
        }

        TimeSpan effectiveDelay = delay < TimeSpan.FromMilliseconds(20)
            ? TimeSpan.FromMilliseconds(20)
            : delay;

        _deferredWakeByParent.AddOrUpdate(
            parentTaskId,
            new DeferredWakeRequest(escalation, effectiveDelay),
            (_, existing) =>
            {
                // 优先保留携带 PendingScopeRevisionId 的事件；同级保留最新事件。
                ParentEscalationEvent chosen = escalation.PendingScopeRevisionId.HasValue || !existing.Escalation.PendingScopeRevisionId.HasValue
                    ? escalation
                    : existing.Escalation;
                TimeSpan chosenDelay = effectiveDelay < existing.Delay ? effectiveDelay : existing.Delay;
                return new DeferredWakeRequest(chosen, chosenDelay);
            });

        StartDeferredWakeWorkerIfNeeded(parentTaskId);
    }

    private void StartDeferredWakeWorkerIfNeeded(long parentTaskId)
    {
        if (!_deferredWakeWorkerActive.TryAdd(parentTaskId, 1))
        {
            return;
        }

        _ = Task.Run(async () =>
        {
            bool exhausted = false;
            try
            {
                int remainingAttempts = Math.Max(1, MaxDeferredWakeAttempts);
                while (remainingAttempts-- > 0)
                {
                    if (!_deferredWakeByParent.TryRemove(parentTaskId, out DeferredWakeRequest? request))
                    {
                        break;
                    }

                    await DeferredWakeDelayAsync(request.Delay, CancellationToken.None).ConfigureAwait(false);
                    bool handled = await TryWakeParentDesignerAsync(request.Escalation, CancellationToken.None)
                        .ConfigureAwait(false);
                    if (handled && !_deferredWakeByParent.ContainsKey(parentTaskId))
                    {
                        break;
                    }
                }

                if (remainingAttempts < 0)
                {
                    exhausted = true;
                }
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "父单 #{ParentTaskId} 延后补唤醒调度退出（非致命）", parentTaskId);
            }
            finally
            {
                if (exhausted)
                {
                    _deferredWakeByParent.TryRemove(parentTaskId, out _);
                }
                _deferredWakeWorkerActive.TryRemove(parentTaskId, out _);
                if (!exhausted && _deferredWakeByParent.ContainsKey(parentTaskId))
                {
                    StartDeferredWakeWorkerIfNeeded(parentTaskId);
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
                    CancellationToken.None).ConfigureAwait(false);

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
                var (_, newlyAdded) = _governanceService!.ApproveExpandScope(
                    escalation.ChildTaskId,
                    pendingRevisionId: pendingRevisionId,
                    approvalText: effectiveReason,
                    approvedBy: "arbiter:flash",
                    approvalSource: "agent:fast_scope_arbiter",
                    callerFromTaskId: parent.Id);
                if (newlyAdded.Count > 0 && _vcsProvider is not null)
                {
                    TaskItem? updatedChild = _boardService.GetTaskDetail(escalation.ChildTaskId)?.Task;
                    if (updatedChild is not null)
                    {
                        await _vcsProvider.HydrateExpandedScopesAsync(updatedChild, newlyAdded, cancellationToken).ConfigureAwait(false);
                    }
                }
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
                if (TryParseArbiterDecisionText(raw, depth: 0, out decision, out reason))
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
            TryParseArbiterDecisionText(statusSummary, depth: 0, out decision, out reason))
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

    private static readonly string[] ArbiterEnvelopeProperties =
        ["item", "result", "message", "content", "text", "output", "response"];

    private static bool TryParseArbiterDecisionText(string? rawText, int depth, out string? decision, out string? reason)
    {
        decision = null;
        reason = null;
        if (depth > ReviewVerdictJsonParser.MaxParseDepth || string.IsNullOrWhiteSpace(rawText))
        {
            return false;
        }

        string trimmed = rawText.Trim();
        if (trimmed.StartsWith('{') && trimmed.EndsWith('}') &&
            TryParseArbiterJsonDocument(trimmed, depth, out decision, out reason))
        {
            return true;
        }

        // 反向扫描 fenced 代码块
        List<(int Start, int End)> fences = [];
        int searchPos = 0;
        while (searchPos < trimmed.Length)
        {
            int openIdx = trimmed.IndexOf("```", searchPos, StringComparison.Ordinal);
            if (openIdx < 0)
            {
                break;
            }

            int afterOpen = openIdx + 3;
            int newlineIdx = trimmed.IndexOf('\n', afterOpen);
            int inlineCloseIdx = trimmed.IndexOf("```", afterOpen, StringComparison.Ordinal);
            if (inlineCloseIdx >= 0 && (newlineIdx < 0 || inlineCloseIdx < newlineIdx))
            {
                fences.Add((afterOpen, inlineCloseIdx));
                searchPos = inlineCloseIdx + 3;
                continue;
            }

            if (newlineIdx < 0)
            {
                break;
            }

            int contentStart = newlineIdx + 1;
            int closeIdx = trimmed.IndexOf("```", contentStart, StringComparison.Ordinal);
            if (closeIdx < 0)
            {
                break;
            }

            fences.Add((contentStart, closeIdx));
            searchPos = closeIdx + 3;
        }

        for (int i = fences.Count - 1; i >= 0; i--)
        {
            string block = trimmed[fences[i].Start..fences[i].End].Trim();
            if (!string.IsNullOrWhiteSpace(block) &&
                TryParseArbiterDecisionText(block, depth + 1, out decision, out reason))
            {
                return true;
            }
        }

        // 反向扫描 JSONL 事件流（兼容 Codex exec --json / Claude stream-json）
        if (trimmed.IndexOf('\n') >= 0)
        {
            string[] lines = trimmed.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries);
            for (int i = lines.Length - 1; i >= 0; i--)
            {
                string line = lines[i].Trim();
                if (line.Length >= 2 && line[0] == '{' && line[^1] == '}' &&
                    TryParseArbiterJsonDocument(line, depth, out decision, out reason))
                {
                    return true;
                }
            }
        }

        // 反向扫描平衡花括号 JSON 对象（兼容单行输出中同时包含多段 JSON 的场景）
        for (int end = trimmed.Length - 1; end >= 0; end--)
        {
            if (trimmed[end] != '}')
            {
                continue;
            }

            int braceDepth = 0;
            bool inString = false;
            for (int start = end; start >= 0; start--)
            {
                char ch = trimmed[start];
                if (ch == '"')
                {
                    int bs = 0;
                    for (int k = start - 1; k >= 0 && trimmed[k] == '\\'; k--)
                    {
                        bs++;
                    }

                    if ((bs & 1) == 0)
                    {
                        inString = !inString;
                    }
                }

                if (inString)
                {
                    continue;
                }

                if (ch == '}')
                {
                    braceDepth++;
                }
                else if (ch == '{')
                {
                    braceDepth--;
                    if (braceDepth == 0)
                    {
                        if (TryParseArbiterJsonDocument(trimmed[start..(end + 1)], depth, out decision, out reason))
                        {
                            return true;
                        }

                        end = start;
                        break;
                    }
                }
            }
        }

        int firstBrace = trimmed.IndexOf('{');
        int lastBrace = trimmed.LastIndexOf('}');
        if (firstBrace >= 0 && lastBrace > firstBrace &&
            TryParseArbiterJsonDocument(trimmed[firstBrace..(lastBrace + 1)], depth, out decision, out reason))
        {
            return true;
        }

        return false;
    }

    private static bool TryParseArbiterJsonDocument(string jsonText, int depth, out string? decision, out string? reason)
    {
        decision = null;
        reason = null;
        try
        {
            using JsonDocument doc = JsonDocument.Parse(jsonText);
            return TryExtractArbiterDecisionFromElement(doc.RootElement, depth, out decision, out reason);
        }
        catch
        {
            return false;
        }
    }

    private static bool TryExtractArbiterDecisionFromElement(JsonElement element, int depth, out string? decision, out string? reason)
    {
        decision = null;
        reason = null;
        if (depth > ReviewVerdictJsonParser.MaxParseDepth)
        {
            return false;
        }

        if (element.ValueKind == JsonValueKind.String)
        {
            return TryParseArbiterDecisionText(element.GetString(), depth + 1, out decision, out reason);
        }

        if (element.ValueKind == JsonValueKind.Array)
        {
            for (int i = element.GetArrayLength() - 1; i >= 0; i--)
            {
                if (TryExtractArbiterDecisionFromElement(element[i], depth + 1, out decision, out reason))
                {
                    return true;
                }
            }

            return false;
        }

        if (element.ValueKind != JsonValueKind.Object)
        {
            return false;
        }

        foreach (JsonProperty prop in element.EnumerateObject())
        {
            if (string.Equals(prop.Name, "decision", StringComparison.OrdinalIgnoreCase) &&
                prop.Value.ValueKind == JsonValueKind.String)
            {
                string? parsedDecision = prop.Value.GetString()?.Trim().ToLowerInvariant();
                if (parsedDecision is "approve" or "reject" or "escalate")
                {
                    decision = parsedDecision;
                    foreach (JsonProperty rProp in element.EnumerateObject())
                    {
                        if ((string.Equals(rProp.Name, "reason", StringComparison.OrdinalIgnoreCase) ||
                             string.Equals(rProp.Name, "summary", StringComparison.OrdinalIgnoreCase)) &&
                            rProp.Value.ValueKind == JsonValueKind.String)
                        {
                            reason = rProp.Value.GetString();
                            break;
                        }
                    }

                    return true;
                }
            }
        }

        foreach (string envProp in ArbiterEnvelopeProperties)
        {
            foreach (JsonProperty prop in element.EnumerateObject())
            {
                if (string.Equals(prop.Name, envProp, StringComparison.OrdinalIgnoreCase) &&
                    TryExtractArbiterDecisionFromElement(prop.Value, depth + 1, out decision, out reason))
                {
                    return true;
                }
            }
        }

        return false;
    }

    public static bool ShouldAutoWakeDesigner(string? escalationKind) =>
        string.Equals(escalationKind, "ScopeExpandPending", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "ChildBlocked", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "ChildQuestion", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "ChildFailed", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "DeliveryVerificationFailed", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(escalationKind, "MergeFailed", StringComparison.OrdinalIgnoreCase);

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
        StringBuilder sb = new();
        sb.AppendLine($"[父单设计师仲裁] 父单 #{parent.Id}《{parent.Title}》← 子单 #{escalation.ChildTaskId}《{escalation.ChildTaskTitle}》（{FormatKindLabel(escalation.EscalationKind)}）");
        sb.AppendLine($"- 摘要：{escalation.Summary}");
        if (escalation.PendingScopeRevisionId.HasValue)
        {
            sb.AppendLine($"- 待审批 ID：`{escalation.PendingScopeRevisionId.Value}`");
        }
        if (escalation.RequestedPaths.Count > 0)
        {
            sb.AppendLine($"- 申请路径：{string.Join("、", escalation.RequestedPaths.Select(p => $"`{p}`"))}");
        }
        if (!string.IsNullOrWhiteSpace(escalation.Reason))
        {
            sb.AppendLine($"- 说明：{escalation.Reason}");
        }

        string prepackedContext = BuildBoundedArbitrationContext(parent, escalation, precollectedVcsSummary);
        if (!string.IsNullOrWhiteSpace(prepackedContext))
        {
            sb.AppendLine();
            sb.AppendLine("## 预打包仲裁上下文（≤2.5KB，已由服务端自动聚合）");
            sb.AppendLine(prepackedContext);
        }

        sb.AppendLine();
        sb.AppendLine("## 裁决步骤");
        if (escalation.PendingScopeRevisionId.HasValue)
        {
            sb.AppendLine("1. 基于上方预打包上下文与兄弟冲突预检审慎评估：勿盲目放开配置/预算/基线权限，优先指导子单合并用例、精简改动或拆分任务。");
            sb.AppendLine("2. 执行裁决：");
            sb.AppendLine($"   - 同意：`agentboard gov approve-expand {escalation.ChildTaskId} --revision-id {escalation.PendingScopeRevisionId.Value} --from-task-id {parent.Id} --approval-text \"...\"{repoFlag}`");
            sb.AppendLine($"   - 驳回并给替代方案：`agentboard gov reject-expand {escalation.ChildTaskId} --revision-id {escalation.PendingScopeRevisionId.Value} --from-task-id {parent.Id} --reason \"...\"{repoFlag}`");
        }
        else if (string.Equals(escalation.EscalationKind, "ChildQuestion", StringComparison.OrdinalIgnoreCase))
        {
            sb.AppendLine("1. 基于上方预打包请示原文与范围摘要评估回复：若涉 `ExcludedScopes` 黑名单（不可直接移除），指导兼容过渡方案或明确边界。");
            sb.AppendLine($"2. 裁决回复：`agentboard msg send {escalation.ChildTaskId} --from-task-id {parent.Id} --kind Reply -m \"...\"{repoFlag}`（按需配合 `agentboard gov approve-expand`/`reject-expand` 或 `agentboard task create`）。");
        }
        else if (string.Equals(escalation.EscalationKind, "DeliveryVerificationFailed", StringComparison.OrdinalIgnoreCase))
        {
            sb.AppendLine("1. 基于上方预打包改动与失败状态核查交付校验失败（未评审改动、范围/黑名单违规或快照不一致），勿盲目重试。");
            sb.AppendLine($"2. 若子单仍活跃/等待中，发指令修复：`agentboard msg send {escalation.ChildTaskId} --from-task-id {parent.Id} --kind Instruction -m \"...\"{repoFlag}`；");
            sb.AppendLine($"   若子单已处于 `Failed` 且根因已修复/属瞬时异常，请先发修复指令 `agentboard msg send {escalation.ChildTaskId} --from-task-id {parent.Id} --kind Instruction -m \"<修复指导>\"{repoFlag}`（重派发会自动内联未读消息），再执行 `agentboard task retry {escalation.ChildTaskId} --from-task-id {parent.Id} --reason \"<仲裁重激活原因>\"{repoFlag}`（或等价命令 `agentboard gov retry-child {escalation.ChildTaskId} --from-task-id {parent.Id} --reason \"<仲裁重激活原因>\" -m \"<修复指导>\"{repoFlag}`，受父单重试上限保护，达上限或需人工拍板时停止并说明权衡）。");
        }
        else
        {
            sb.AppendLine("1. 基于上方预打包状态与改动摘要核查失败根因，区分可修复/瞬时派发故障与任务拆分边界调整。");
            sb.AppendLine($"2. 若子单处于 `Failed` 且根因已排除或属瞬时派发异常，请先发指令补充上下文：`agentboard msg send {escalation.ChildTaskId} --from-task-id {parent.Id} --kind Instruction -m \"<给子单新会话的执行/修复指导>\"{repoFlag}`（重派发时服务端会自动内联未读消息），再执行 `agentboard task retry {escalation.ChildTaskId} --from-task-id {parent.Id} --reason \"<仲裁重激活原因>\"{repoFlag}`（或等价命令 `agentboard gov retry-child {escalation.ChildTaskId} --from-task-id {parent.Id} --reason \"<仲裁重激活原因>\" -m \"<给子单新会话的执行/修复指导>\"{repoFlag}`，受父单重试上限保护，达上限或需人工拍板时列明权衡后结束本轮）；");
            sb.AppendLine($"   若子单仍活跃/等待中，则发指令指导：`agentboard msg send {escalation.ChildTaskId} --from-task-id {parent.Id} --kind Instruction -m \"...\"{repoFlag}`。");
        }
        sb.AppendLine($"3. 结束前请顺手核查是否还有其他兄弟子单的未读升级：`agentboard msg list {parent.Id} --unread{repoFlag}`（按需补查 `agentboard task commits {escalation.ChildTaskId}{repoFlag}` / `agentboard task progress {escalation.ChildTaskId}{repoFlag}`）。");
        sb.AppendLine("4. 仅做评估调度，**禁止修改主仓库代码**；确需人工拍板时在回复中列明权衡后结束本轮。");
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
            ctx.AppendLine($"- 子单状态：`{child.Status}`｜Scope Rev.{child.CurrentScopeRevision}｜评审：`{child.LatestReviewVerdict}`｜重试：{child.RetryCount}（上游冲突：{child.UpstreamConflictRetryCount}）");
            if (!string.IsNullOrWhiteSpace(child.LastError))
            {
                ctx.AppendLine($"- 最近错误：{TruncateForSummary(child.LastError, 260)}");
            }

            string vcsLine = !string.IsNullOrWhiteSpace(precollectedVcsSummary)
                ? precollectedVcsSummary
                : FormatStaticChangedFilesSummary(child);
            ctx.AppendLine($"- 改动文件/DiffStat：{vcsLine}");

            string allowedText = child.AllowedScopes.Count > 0
                ? string.Join("、", child.AllowedScopes.Take(12).Select(s => $"`{s}`")) + (child.AllowedScopes.Count > 12 ? $" 等 {child.AllowedScopes.Count} 项" : string.Empty)
                : "（未限定）";
            ctx.AppendLine($"- 当前批准范围：{allowedText}");
            if (child.ExcludedScopes.Count > 0)
            {
                string excludedText = string.Join("、", child.ExcludedScopes.Take(8).Select(s => $"`{s}`")) + (child.ExcludedScopes.Count > 8 ? $" 等 {child.ExcludedScopes.Count} 项" : string.Empty);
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

        // 未读请示原文内联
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
        return BuildOfflineSessionWakePrompt(task, reason, promptProfile, out _, out _);
    }

    internal string BuildOfflineSessionWakePrompt(
        TaskItem task,
        string reason,
        HarnessPromptProfile? promptProfile,
        out bool allUnreadInlined,
        out long? maxInlinedMessageId)
    {
        allUnreadInlined = false;
        maxInlinedMessageId = null;

        HarnessPromptProfile profile = promptProfile ?? HarnessPromptProfile.Generic;
        string repoId = _boardService.Config.RepositoryId;
        string repoFlag = profile.SupportsPerSessionContextBinding || string.IsNullOrWhiteSpace(repoId)
            ? string.Empty
            : $" --repo {repoId}";
        StringBuilder sb = new();
        sb.AppendLine($"[AgentBoard 会话唤醒] 工单 #{task.Id}《{task.Title}》");
        sb.AppendLine($"- 原因：{reason}");

        bool truncated = false;
        int unreadCount = 0;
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
                sb.AppendLine($"- 未读消息（共 {unreadCount} 条）：");
                if (unreadBytes <= MAX_OFFLINE_WAKE_UNREAD_BYTES)
                {
                    sb.AppendLine(fullUnreadText);
                    allUnreadInlined = true;
                    maxInlinedMessageId = unread[^1].Id;
                }
                else
                {
                    const string truncMarker = "\n…（未读消息超过 4KB 预算已截断，其余消息保持未读）";
                    int budget = MAX_OFFLINE_WAKE_UNREAD_BYTES - Encoding.UTF8.GetByteCount(truncMarker);
                    string clipped = VcsTextDiffBuilder.TakeUtf8Prefix(fullUnreadText, Math.Max(128, budget)).TrimEnd('\r', '\n');
                    sb.AppendLine(clipped + truncMarker);
                    truncated = true;
                }
            }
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

    private static string TruncateForSummary(string? text, int maxChars)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            return string.Empty;
        }

        string singleLine = text.Trim().Replace("\r\n", " ").Replace('\n', ' ');
        return singleLine.Length <= maxChars ? singleLine : $"{singleLine[..maxChars]}…";
    }

    private static string FormatKindLabel(string? kind) =>
        kind switch
        {
            "ScopeExpandPending" => "扩大修改范围申请",
            "ChildBlocked" => "阻塞上报",
            "ChildQuestion" => "协作请示消息",
            "ChildFailed" => "执行失败",
            "DeliveryVerificationFailed" => "交付校验失败",
            "MergeFailed" => "合并失败",
            _ => "治理升级事件"
        };
}
