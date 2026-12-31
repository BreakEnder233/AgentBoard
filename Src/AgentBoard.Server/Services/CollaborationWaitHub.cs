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
            return _waiters.ContainsKey(callerTaskId);
        }
    }

    private bool IsWaiterStillRegistered(long callerTaskId, Guid waiterId)
    {
        lock (_syncRoot)
        {
            return _waiters.TryGetValue(callerTaskId, out ActiveWaitRegistration? current) && current.WaiterId == waiterId;
        }
    }

    public IReadOnlySet<long> GetConnectedCallerTaskIds()
    {
        lock (_syncRoot)
        {
            return new HashSet<long>(_waiters.Keys);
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
        if (detail is not null
            && detail.Task.Status == Enum_TaskStatus.Waiting
            && detail.Task.WaitKind == Enum_WaitKind.WorkflowApproval)
        {
            throw new InvalidOperationException($"工单 #{callerTaskId} 正在等待工作流审批（WorkflowApproval），禁止通过强制唤醒绕过审批门禁。");
        }

        ActiveWaitRegistration? registration;
        lock (_syncRoot)
        {
            _waiters.Remove(callerTaskId, out registration);
        }

        List<long> targetIds = detail?.Task.WaitingForTaskIds.ToList() ?? [];

        if (detail is not null && detail.Task.Status == Enum_TaskStatus.Waiting)
        {
            _boardService.ResumeFromWaiting(callerTaskId, wakeReason);
        }

        if (registration is not null)
        {
            CollaborationWakeSignal signal = BuildSignal("FORCE_WOKEN", callerTaskId, wakeReason, targetIds, consumeMessages: true);
            registration.CompletionSource.TrySetResult(signal);
            return new ForceWakeResult(Found: true, WokeActiveWaiter: true, WakeReason: wakeReason);
        }

        return new ForceWakeResult(Found: detail is not null, WokeActiveWaiter: false, WakeReason: wakeReason);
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

        CollaborationWakeSignal? immediate = EvaluateWakeCondition(callerTaskId);
        if (immediate is not null)
        {
            return immediate;
        }

        Guid waiterId = Guid.NewGuid();
        TaskCompletionSource<CollaborationWakeSignal> tcs = new(TaskCreationOptions.RunContinuationsAsynchronously);
        ActiveWaitRegistration? replaced = null;

        lock (_syncRoot)
        {
            if (_waiters.TryGetValue(callerTaskId, out ActiveWaitRegistration? existing))
            {
                replaced = existing;
            }

            _waiters[callerTaskId] = new ActiveWaitRegistration(waiterId, tcs);
        }

        replaced?.CompletionSource.TrySetResult(new CollaborationWakeSignal
        {
            Outcome = "REPLACED",
            CallerTaskId = callerTaskId,
            Reason = "已有新的等待连接接管该工单。"
        });

        _notifier.NotifyChanged($"collab_waiter_connected:{callerTaskId}");

        (Guid subId, var reader) = _notifier.Subscribe();
        using CancellationTokenSource loopCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);

        Task monitorTask = Task.Run(async () =>
        {
            try
            {
                while (!loopCts.Token.IsCancellationRequested && !tcs.Task.IsCompleted)
                {
                    if (!IsWaiterStillRegistered(callerTaskId, waiterId))
                    {
                        return;
                    }

                    CollaborationWakeSignal? triggered = EvaluateWakeCondition(callerTaskId);
                    if (triggered is not null)
                    {
                        // 仅当该 waiter 仍由 _waiters 持有（未被 ForceWakeWithDetails 或新连接 REPLACED 原子摘除）时才结算，
                        // 防止 ForceWake 调 ResumeFromWaiting 触发通知后 monitorTask 抢先以 RESUMED 覆盖 FORCE_WOKEN。
                        if (IsWaiterStillRegistered(callerTaskId, waiterId))
                        {
                            tcs.TrySetResult(triggered);
                        }
                        return;
                    }

                    TimeSpan delay = ComputeNextPollDelay(callerTaskId);
                    using CancellationTokenSource waitStepCts = CancellationTokenSource.CreateLinkedTokenSource(loopCts.Token);
                    waitStepCts.CancelAfter(delay);
                    try
                    {
                        await reader.WaitToReadAsync(waitStepCts.Token).ConfigureAwait(false);
                        while (reader.TryRead(out _))
                        {
                            // 排空突发通知，马上重新评估等待条件。
                        }
                    }
                    catch (OperationCanceledException) when (!loopCts.Token.IsCancellationRequested)
                    {
                        // 超时或定时检查周期到，下一轮重新评估。
                    }
                }
            }
            catch (OperationCanceledException)
            {
                // 正常取消。
            }
        }, CancellationToken.None);

        using CancellationTokenRegistration cancelReg = cancellationToken.Register(() =>
        {
            tcs.TrySetCanceled(cancellationToken);
        });

        try
        {
            return await tcs.Task.ConfigureAwait(false);
        }
        finally
        {
            loopCts.Cancel();
            _notifier.Unsubscribe(subId);

            bool removed = false;
            lock (_syncRoot)
            {
                if (_waiters.TryGetValue(callerTaskId, out ActiveWaitRegistration? current) && current.WaiterId == waiterId)
                {
                    _waiters.Remove(callerTaskId);
                    removed = true;
                }
            }

            if (removed)
            {
                _notifier.NotifyChanged($"collab_waiter_disconnected:{callerTaskId}");
            }

            try
            {
                await monitorTask.ConfigureAwait(false);
            }
            catch
            {
                // 忽略后台循环退出异常。
            }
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

    private CollaborationWakeSignal? EvaluateWakeCondition(long callerTaskId)
    {
        TaskDetailSnapshot? detail = _boardService.GetTaskDetail(callerTaskId);
        if (detail is null)
        {
            return new CollaborationWakeSignal
            {
                Outcome = "CANCELLED",
                CallerTaskId = callerTaskId,
                Reason = $"找不到工单 #{callerTaskId}。"
            };
        }

        TaskItem caller = detail.Task;
        List<long> targetIds = caller.WaitingForTaskIds.ToList();

        if (caller.Status is Enum_TaskStatus.Cancelled or Enum_TaskStatus.Done)
        {
            return BuildSignal("CANCELLED", callerTaskId, $"工单 #{callerTaskId} 已进入终态（{caller.Status}），停止等待。", targetIds, consumeMessages: true);
        }

        if (caller.Status != Enum_TaskStatus.Waiting)
        {
            return BuildSignal("RESUMED", callerTaskId, $"工单 #{callerTaskId} 当前状态已变更为 {caller.Status}，结束等待。", targetIds, consumeMessages: true);
        }

        if (caller.WaitKind == Enum_WaitKind.WorkflowApproval)
        {
            return null;
        }

        // 检查最大等待超时（超时后固定唤醒并吐出所有未读消息）。
        if (caller.WaitTimeoutAtUtc.HasValue && DateTimeOffset.UtcNow >= caller.WaitTimeoutAtUtc.Value)
        {
            string reason = "已达到设定的最大等待时间，自动超时唤醒（如信箱有未读消息已一并附带）。";
            _boardService.ResumeFromWaiting(callerTaskId, reason);
            return BuildSignal("TIMEOUT", callerTaskId, reason, targetIds, consumeMessages: true);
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
                string reason = $"收到 {actionableMessages.Count} 条待处理工单消息，提前唤醒会话处理。";
                _boardService.ResumeFromWaiting(callerTaskId, reason);
                return BuildSignal("MESSAGE_RECEIVED", callerTaskId, reason, targetIds, consumeMessages: true);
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
                string reason = $"等待目标中存在异常/已撤销工单（{failedList}），已唤醒会话决策处理。";
                _boardService.ResumeFromWaiting(callerTaskId, reason);
                return BuildSignal("TARGET_FAILED", callerTaskId, reason, targetIds, consumeMessages: true);
            }

            bool satisfied = caller.WaitMode == Enum_WaitMode.Any
                ? targets.Any(t => t.Status == Enum_TaskStatus.Done)
                : targets.Count > 0 && targets.All(t => t.Status == Enum_TaskStatus.Done);
            if (satisfied)
            {
                string reason = caller.WaitMode == Enum_WaitMode.Any
                    ? "已有目标工单完成，满足 Any 等待条件。"
                    : "全部目标工单已完成，满足 All 等待条件。";
                _boardService.ResumeFromWaiting(callerTaskId, reason);
                return BuildSignal("TARGETS_READY", callerTaskId, reason, targetIds, consumeMessages: true);
            }
        }

        return null;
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

    private sealed record ActiveWaitRegistration(Guid WaiterId, TaskCompletionSource<CollaborationWakeSignal> CompletionSource);
}
