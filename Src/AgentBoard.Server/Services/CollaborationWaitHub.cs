using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;

namespace AgentBoard.Server.Services;

public sealed class CollaborationWaitHub
{
    private readonly TaskBoardService _boardService;
    private readonly TaskMessageService _messageService;
    private readonly BoardChangeNotifier _notifier;
    private readonly Lock _syncRoot = new();
    private readonly Dictionary<long, ActiveWaitRegistration> _waiters = [];

    public CollaborationWaitHub(
        TaskBoardService boardService,
        TaskMessageService messageService,
        BoardChangeNotifier notifier)
    {
        _boardService = boardService;
        _messageService = messageService;
        _notifier = notifier;
    }

    public bool HasActiveWaiter(long callerTaskId)
    {
        lock (_syncRoot)
        {
            return _waiters.TryGetValue(callerTaskId, out ActiveWaitRegistration? current) && !current.Claimed;
        }
    }

    private bool IsWaiterStillRegistered(long callerTaskId, Guid waiterId)
    {
        lock (_syncRoot)
        {
            return _waiters.TryGetValue(callerTaskId, out ActiveWaitRegistration? current)
                && !current.Claimed
                && current.WaiterId == waiterId;
        }
    }

    private bool TryClaimWaiter(long callerTaskId, Guid? expectedWaiterId, out ActiveWaitRegistration? claimed)
    {
        lock (_syncRoot)
        {
            if (_waiters.TryGetValue(callerTaskId, out ActiveWaitRegistration? current)
                && !current.Claimed
                && (!expectedWaiterId.HasValue || current.WaiterId == expectedWaiterId.Value))
            {
                current.Claimed = true;
                _waiters.Remove(callerTaskId);
                claimed = current;
                return true;
            }
        }

        claimed = null;
        return false;
    }

    public IReadOnlySet<long> GetConnectedCallerTaskIds()
    {
        lock (_syncRoot)
        {
            HashSet<long> connected = [];
            foreach ((long taskId, ActiveWaitRegistration reg) in _waiters)
            {
                if (!reg.Claimed)
                {
                    connected.Add(taskId);
                }
            }

            return connected;
        }
    }

    public readonly record struct ForceWakeResult(bool Found, bool WokeActiveWaiter, string WakeReason);

    public bool ForceWake(long callerTaskId, string? reason = null)
    {
        return ForceWakeWithDetails(callerTaskId, reason).Found;
    }

    public ForceWakeResult ForceWakeWithDetails(long callerTaskId, string? reason = null)
    {
        string wakeReason = string.IsNullOrWhiteSpace(reason) ? "用户从看板强制唤醒了等待中的会话。" : reason.Trim();
        TaskDetailSnapshot? detail = _boardService.GetTaskDetail(callerTaskId);
        ThrowIfForceWakeForbidden(callerTaskId, detail);

        TryClaimWaiter(callerTaskId, expectedWaiterId: null, out ActiveWaitRegistration? registration);

        try
        {
            // 认领后重新检查 DB 状态，防止认领窗口内并发切入 WorkflowApproval / UserPaused。
            TaskDetailSnapshot? latestDetail = _boardService.GetTaskDetail(callerTaskId);
            ThrowIfForceWakeForbidden(callerTaskId, latestDetail);

            List<long> targetIds = latestDetail?.Task.WaitingForTaskIds.ToList() ?? [];

            if (latestDetail is not null && latestDetail.Task.Status == Enum_TaskStatus.Waiting)
            {
                _boardService.ResumeFromWaiting(callerTaskId, wakeReason);
            }

            if (registration is not null)
            {
                CollaborationWakeSignal signal = BuildSignal("FORCE_WOKEN", callerTaskId, wakeReason, targetIds, consumeMessages: true);
                bool woke = registration.CompletionSource.TrySetResult(signal);
                return new ForceWakeResult(Found: true, WokeActiveWaiter: woke, WakeReason: wakeReason);
            }

            return new ForceWakeResult(Found: latestDetail is not null, WokeActiveWaiter: false, WakeReason: wakeReason);
        }
        catch (Exception ex)
        {
            registration?.CompletionSource.TrySetException(ex);
            throw;
        }
    }

    public async Task<CollaborationWakeSignal> WaitAsync(long callerTaskId, CancellationToken cancellationToken)
    {
        TaskDetailSnapshot? initialDetail = _boardService.GetTaskDetail(callerTaskId);
        if (initialDetail is null)
        {
            return new CollaborationWakeSignal
            {
                Outcome = "CANCELLED",
                CallerTaskId = callerTaskId,
                Reason = $"找不到工单 #{callerTaskId}。"
            };
        }

        if (initialDetail.Task.Status == Enum_TaskStatus.Waiting
            && initialDetail.Task.WaitKind == Enum_WaitKind.WorkflowApproval)
        {
            throw new InvalidOperationException($"工单 #{callerTaskId} 正在等待工作流审批（WorkflowApproval），不支持通过协作等待监听或唤醒。");
        }

        if (initialDetail.Task.Status == Enum_TaskStatus.Waiting
            && initialDetail.Task.WaitKind == Enum_WaitKind.UserPaused)
        {
            throw new InvalidOperationException($"工单 #{callerTaskId} 当前处于休眠挂起状态（UserPaused），不支持通过协作等待监听或唤醒。");
        }

        WakeProbeResult? immediateProbe = ProbeWakeTrigger(callerTaskId);
        if (immediateProbe is not null)
        {
            return CommitAndBuildSignal(immediateProbe, consumeMessages: true);
        }

        Guid waiterId = Guid.NewGuid();
        TaskCompletionSource<CollaborationWakeSignal> tcs = new(TaskCreationOptions.RunContinuationsAsynchronously);
        ActiveWaitRegistration registration = new(waiterId, tcs);
        ActiveWaitRegistration? replaced = null;

        lock (_syncRoot)
        {
            if (_waiters.TryGetValue(callerTaskId, out ActiveWaitRegistration? existing) && !existing.Claimed)
            {
                existing.Claimed = true;
                existing.Replaced = true;
                replaced = existing;
            }

            _waiters[callerTaskId] = registration;
        }

        Guid? subId = null;
        CancellationTokenSource? loopCts = null;
        CancellationTokenRegistration cancelReg = default;
        Task? monitorTask = null;
        bool connectedNotified = false;

        try
        {
            replaced?.CompletionSource.TrySetResult(new CollaborationWakeSignal
            {
                Outcome = "REPLACED",
                CallerTaskId = callerTaskId,
                Reason = "已有新的等待连接接管该工单。"
            });

            _notifier.NotifyChanged($"collab_waiter_connected:{callerTaskId}");
            connectedNotified = true;

            (Guid subscribedId, var reader) = _notifier.Subscribe();
            subId = subscribedId;
            loopCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);

            // 先注册取消回调再启动 monitorTask，并在取消瞬间同步认领摘除 _waiters 保证 HasActiveWaiter 立即为 false。
            cancelReg = cancellationToken.Register(() =>
            {
                if (TryClaimWaiter(callerTaskId, waiterId, out ActiveWaitRegistration? claimed))
                {
                    claimed!.CompletionSource.TrySetCanceled(cancellationToken);
                }
            });

            if (!tcs.Task.IsCompleted)
            {
                CancellationToken loopToken = loopCts.Token;
                monitorTask = Task.Run(async () =>
                {
                    try
                    {
                        while (!loopToken.IsCancellationRequested && !tcs.Task.IsCompleted)
                        {
                            if (!IsWaiterStillRegistered(callerTaskId, waiterId))
                            {
                                return;
                            }

                            WakeProbeResult? probe = ProbeWakeTrigger(callerTaskId);
                            if (probe is not null)
                            {
                                // 单一认领协议：在 _syncRoot 下原子认领并摘除 _waiters 后再写库、消费消息与结算，
                                // 防止与 ForceWakeWithDetails / cancelReg / REPLACED 并发重复消费或覆盖信号。
                                if (TryClaimWaiter(callerTaskId, waiterId, out ActiveWaitRegistration? claimed))
                                {
                                    try
                                    {
                                        CollaborationWakeSignal signal = CommitAndBuildSignal(probe, consumeMessages: true);
                                        claimed!.CompletionSource.TrySetResult(signal);
                                    }
                                    catch (Exception ex)
                                    {
                                        claimed!.CompletionSource.TrySetException(ex);
                                        throw;
                                    }
                                }
                                return;
                            }

                            TimeSpan delay = ComputeNextPollDelay(callerTaskId);
                            using CancellationTokenSource waitStepCts = CancellationTokenSource.CreateLinkedTokenSource(loopToken);
                            waitStepCts.CancelAfter(delay);
                            try
                            {
                                await reader.WaitToReadAsync(waitStepCts.Token).ConfigureAwait(false);
                                while (reader.TryRead(out _))
                                {
                                    // 排空突发通知，马上重新评估等待条件。
                                }
                            }
                            catch (OperationCanceledException) when (!loopToken.IsCancellationRequested)
                            {
                                // 超时或定时检查周期到，下一轮重新评估。
                            }
                        }
                    }
                    catch (OperationCanceledException)
                    {
                        // 正常取消。
                    }
                    catch (Exception ex)
                    {
                        if (TryClaimWaiter(callerTaskId, waiterId, out ActiveWaitRegistration? failed))
                        {
                            failed!.CompletionSource.TrySetException(ex);
                        }
                    }
                }, CancellationToken.None);
            }

            return await tcs.Task.ConfigureAwait(false);
        }
        finally
        {
            if (loopCts is not null)
            {
                try
                {
                    loopCts.Cancel();
                }
                catch (ObjectDisposedException)
                {
                }
            }

            if (subId.HasValue)
            {
                _notifier.Unsubscribe(subId.Value);
            }

            cancelReg.Dispose();

            TryClaimWaiter(callerTaskId, waiterId, out _);

            if (connectedNotified && !registration.Replaced)
            {
                _notifier.NotifyChanged($"collab_waiter_disconnected:{callerTaskId}");
            }

            if (monitorTask is not null)
            {
                try
                {
                    await monitorTask.ConfigureAwait(false);
                }
                catch
                {
                    // 忽略后台循环退出异常。
                }
            }

            loopCts?.Dispose();
        }
    }

    private static void ThrowIfForceWakeForbidden(long callerTaskId, TaskDetailSnapshot? detail)
    {
        if (detail is null || detail.Task.Status != Enum_TaskStatus.Waiting)
        {
            return;
        }

        if (detail.Task.WaitKind == Enum_WaitKind.WorkflowApproval)
        {
            throw new InvalidOperationException($"工单 #{callerTaskId} 正在等待工作流审批（WorkflowApproval），禁止通过强制唤醒绕过审批门禁。");
        }

        if (detail.Task.WaitKind == Enum_WaitKind.UserPaused)
        {
            throw new InvalidOperationException($"工单 #{callerTaskId} 当前处于休眠挂起状态（UserPaused），禁止通过强制唤醒绕过休眠恢复流程。");
        }
    }

    private TimeSpan ComputeNextPollDelay(long callerTaskId)
    {
        TaskDetailSnapshot? detail = _boardService.GetTaskDetail(callerTaskId);
        if (detail?.Task.WaitTimeoutAtUtc is DateTimeOffset deadline)
        {
            TimeSpan remaining = deadline - DateTimeOffset.UtcNow;
            if (remaining <= TimeSpan.Zero)
            {
                return TimeSpan.FromMilliseconds(50);
            }

            return remaining < TimeSpan.FromSeconds(5) ? remaining : TimeSpan.FromSeconds(5);
        }

        return TimeSpan.FromSeconds(5);
    }

    /// <summary>
    /// 纯只读探测唤醒条件：严禁在认领 waiter 前执行 ResumeFromWaiting 或消费未读消息。
    /// </summary>
    private WakeProbeResult? ProbeWakeTrigger(long callerTaskId)
    {
        TaskDetailSnapshot? detail = _boardService.GetTaskDetail(callerTaskId);
        if (detail is null)
        {
            return new WakeProbeResult(
                Outcome: "CANCELLED",
                CallerTaskId: callerTaskId,
                Reason: $"找不到工单 #{callerTaskId}。",
                TargetIds: [],
                NeedsResume: false,
                TaskMissing: true);
        }

        TaskItem caller = detail.Task;
        List<long> targetIds = caller.WaitingForTaskIds.ToList();

        if (caller.Status is Enum_TaskStatus.Cancelled or Enum_TaskStatus.Done)
        {
            return new WakeProbeResult(
                Outcome: "CANCELLED",
                CallerTaskId: callerTaskId,
                Reason: $"工单 #{callerTaskId} 已进入终态（{caller.Status}），停止等待。",
                TargetIds: targetIds,
                NeedsResume: false,
                TaskMissing: false);
        }

        if (caller.Status != Enum_TaskStatus.Waiting)
        {
            return new WakeProbeResult(
                Outcome: "RESUMED",
                CallerTaskId: callerTaskId,
                Reason: $"工单 #{callerTaskId} 当前状态已变更为 {caller.Status}，结束等待。",
                TargetIds: targetIds,
                NeedsResume: false,
                TaskMissing: false);
        }

        if (caller.WaitKind is Enum_WaitKind.WorkflowApproval or Enum_WaitKind.UserPaused)
        {
            return null;
        }

        // 检查最大等待超时（超时后固定唤醒并吐出所有未读消息）。
        if (caller.WaitTimeoutAtUtc.HasValue && DateTimeOffset.UtcNow >= caller.WaitTimeoutAtUtc.Value)
        {
            return new WakeProbeResult(
                Outcome: "TIMEOUT",
                CallerTaskId: callerTaskId,
                Reason: "已达到设定的最大等待时间，自动超时唤醒（如信箱有未读消息已一并附带）。",
                TargetIds: targetIds,
                NeedsResume: true,
                TaskMissing: false);
        }

        // 未超时前收到新消息立即唤醒；当 WaitMode.All 等待特定子单时，忽略例行系统自身通知，避免提前打断。
        IReadOnlyList<TaskMessage> unreadMessages = _messageService.GetMessages(callerTaskId, unreadOnly: true);
        if (unreadMessages.Count > 0)
        {
            bool filterRoutineSystemNotices = targetIds.Count > 0 && caller.WaitMode == Enum_WaitMode.All;
            List<TaskMessage> actionableMessages = filterRoutineSystemNotices
                ? unreadMessages.Where(IsActionableWakeMessage).ToList()
                : [.. unreadMessages];
            if (actionableMessages.Count > 0)
            {
                return new WakeProbeResult(
                    Outcome: "MESSAGE_RECEIVED",
                    CallerTaskId: callerTaskId,
                    Reason: $"收到 {actionableMessages.Count} 条待处理工单消息，提前唤醒会话处理。",
                    TargetIds: targetIds,
                    NeedsResume: true,
                    TaskMissing: false);
            }
        }

        // 检查目标工单进度。
        if (targetIds.Count > 0)
        {
            Dictionary<long, TaskItem> allById = _boardService.ListTasks().ToDictionary(t => t.Id);
            List<TaskItem> targets = targetIds
                .Where(allById.ContainsKey)
                .Select(id => allById[id])
                .ToList();

            List<TaskItem> failedOrCancelled = targets
                .Where(t => t.Status is Enum_TaskStatus.Failed or Enum_TaskStatus.Cancelled)
                .ToList();
            if (failedOrCancelled.Count > 0)
            {
                string failedList = string.Join(", ", failedOrCancelled.Select(t => $"#{t.Id}({t.Status})"));
                return new WakeProbeResult(
                    Outcome: "TARGET_FAILED",
                    CallerTaskId: callerTaskId,
                    Reason: $"等待目标中存在异常/已撤销工单（{failedList}），已唤醒会话决策处理。",
                    TargetIds: targetIds,
                    NeedsResume: true,
                    TaskMissing: false);
            }

            bool satisfied = caller.WaitMode == Enum_WaitMode.Any
                ? targets.Any(t => t.Status == Enum_TaskStatus.Done)
                : targets.Count > 0 && targets.All(t => t.Status == Enum_TaskStatus.Done);
            if (satisfied)
            {
                string reason = caller.WaitMode == Enum_WaitMode.Any
                    ? "已有目标工单完成，满足 Any 等待条件。"
                    : "全部目标工单已完成，满足 All 等待条件。";
                return new WakeProbeResult(
                    Outcome: "TARGETS_READY",
                    CallerTaskId: callerTaskId,
                    Reason: reason,
                    TargetIds: targetIds,
                    NeedsResume: true,
                    TaskMissing: false);
            }
        }

        return null;
    }

    private CollaborationWakeSignal CommitAndBuildSignal(WakeProbeResult probe, bool consumeMessages)
    {
        if (probe.TaskMissing)
        {
            return new CollaborationWakeSignal
            {
                Outcome = probe.Outcome,
                CallerTaskId = probe.CallerTaskId,
                Reason = probe.Reason
            };
        }

        if (probe.NeedsResume)
        {
            _boardService.ResumeFromWaiting(probe.CallerTaskId, probe.Reason);
        }

        return BuildSignal(probe.Outcome, probe.CallerTaskId, probe.Reason, probe.TargetIds, consumeMessages);
    }

    private CollaborationWakeSignal BuildSignal(
        string outcome,
        long callerTaskId,
        string reason,
        IReadOnlyList<long> targetIds,
        bool consumeMessages)
    {
        IReadOnlyList<TaskMessage> messages = consumeMessages
            ? _messageService.ConsumeUnreadMessages(callerTaskId, markAcked: false)
            : _messageService.GetMessages(callerTaskId, unreadOnly: true);

        Dictionary<long, TaskItem> allById = _boardService.ListTasks().ToDictionary(t => t.Id);
        List<CollaborationWaitTargetSummary> targetSummaries = [];
        foreach (long targetId in targetIds)
        {
            if (allById.TryGetValue(targetId, out TaskItem? target))
            {
                targetSummaries.Add(new CollaborationWaitTargetSummary
                {
                    TaskId = target.Id,
                    Title = target.Title,
                    Status = target.Status.ToString(),
                    BranchName = target.BranchName,
                    MergedCommitHash = target.MergedCommitHash,
                    DeliveredBranchHash = target.DeliveredBranchHash,
                    CompletionSummary = target.CompletionSummary,
                    LastError = target.LastError
                });
            }
        }

        return new CollaborationWakeSignal
        {
            Outcome = outcome,
            CallerTaskId = callerTaskId,
            Reason = reason,
            WokenAtUtc = DateTimeOffset.UtcNow,
            Targets = targetSummaries,
            UnreadMessages = messages
        };
    }

    internal static bool IsActionableWakeMessage(TaskMessage message)
    {
        if (message.Kind is Enum_MessageKind.Instruction or Enum_MessageKind.Question or Enum_MessageKind.Reply)
        {
            return true;
        }

        if (message.SenderRole == Enum_MessageSenderRole.User)
        {
            return true;
        }

        return message.Kind == Enum_MessageKind.Notice && message.FromTaskId.HasValue;
    }

    private sealed record WakeProbeResult(
        string Outcome,
        long CallerTaskId,
        string Reason,
        IReadOnlyList<long> TargetIds,
        bool NeedsResume,
        bool TaskMissing);

    private sealed class ActiveWaitRegistration(Guid waiterId, TaskCompletionSource<CollaborationWakeSignal> completionSource)
    {
        public Guid WaiterId { get; } = waiterId;
        public TaskCompletionSource<CollaborationWakeSignal> CompletionSource { get; } = completionSource;
        public bool Claimed { get; set; }
        public bool Replaced { get; set; }
    }
}
