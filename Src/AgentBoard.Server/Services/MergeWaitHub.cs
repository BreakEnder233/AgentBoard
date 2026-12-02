using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;

namespace AgentBoard.Server.Services;

/// <summary>
/// 合并结果等待中心：允许原会话在提交合并后零消耗等待，合入 main 成功/重试/失败/取消时立即唤醒通知；
/// 当合并快速失败（例如变基冲突）且原会话尚未连上监听时，先缓存修复指令等待原会话接取，避免误开多余 Fix 会话。
/// </summary>
public sealed class MergeWaitHub
{
    private readonly TaskBoardService _boardService;
    private readonly BoardChangeNotifier _notifier;
    private readonly Lock _syncRoot = new();
    private readonly Dictionary<long, WaiterRegistration> _waiters = [];
    private readonly Dictionary<long, PendingMergeRetryEntry> _pendingRetries = [];

    public MergeWaitHub(TaskBoardService boardService, BoardChangeNotifier notifier)
    {
        _boardService = boardService;
        _notifier = notifier;
    }

    public bool HasActiveWaiter(long taskId)
    {
        lock (_syncRoot)
        {
            return _waiters.ContainsKey(taskId);
        }
    }

    public bool HasPendingRetry(long taskId)
    {
        lock (_syncRoot)
        {
            return _pendingRetries.ContainsKey(taskId);
        }
    }

    public IReadOnlySet<long> GetConnectedTaskIds()
    {
        lock (_syncRoot)
        {
            return new HashSet<long>(_waiters.Keys);
        }
    }

    public IReadOnlySet<long> GetPendingRetryTaskIds()
    {
        lock (_syncRoot)
        {
            return new HashSet<long>(_pendingRetries.Keys);
        }
    }

    public IReadOnlyList<PendingMergeRetrySnapshot> GetPendingRetrySnapshots()
    {
        lock (_syncRoot)
        {
            return _pendingRetries.Values
                .Select(entry => entry.ToSnapshot())
                .ToList();
        }
    }

    public void MarkPendingRetryIdleObservation(long taskId, Guid retryToken, DateTimeOffset? observedIdleAtUtc)
    {
        lock (_syncRoot)
        {
            if (!_pendingRetries.TryGetValue(taskId, out PendingMergeRetryEntry? entry) ||
                entry.RetryToken != retryToken)
            {
                return;
            }

            if (observedIdleAtUtc is null)
            {
                entry.FirstObservedIdleAtUtc = null;
            }
            else if (!entry.FirstObservedIdleAtUtc.HasValue)
            {
                entry.FirstObservedIdleAtUtc = observedIdleAtUtc;
            }
        }
    }

    public bool TryConsumePendingRetry(long taskId, Guid retryToken, out PendingMergeRetrySnapshot? snapshot)
    {
        bool removed = false;
        snapshot = null;
        lock (_syncRoot)
        {
            if (_pendingRetries.TryGetValue(taskId, out PendingMergeRetryEntry? entry) &&
                entry.RetryToken == retryToken)
            {
                _pendingRetries.Remove(taskId);
                snapshot = entry.ToSnapshot();
                removed = true;
            }
        }

        if (removed)
        {
            _notifier.NotifyChanged($"merge_retry_pending_cleared:{taskId}");
        }

        return removed;
    }

    public void ClearPendingRetry(long taskId)
    {
        bool removed;
        lock (_syncRoot)
        {
            removed = _pendingRetries.Remove(taskId);
        }

        if (removed)
        {
            _notifier.NotifyChanged($"merge_retry_pending_cleared:{taskId}");
        }
    }

    public async Task<MergeOutcomeSignal> WaitForMergeOutcomeAsync(long taskId, CancellationToken cancellationToken)
    {
        PendingMergeRetrySnapshot? pendingBeforeLock = TryTakeValidPendingRetry(taskId);
        if (pendingBeforeLock is not null)
        {
            _boardService.AppendTaskNotice(taskId, "原会话已接入合并等待连接，已将合并冲突/验证失败修复指令直接投递回原会话。");
            _notifier.NotifyChanged($"merge_retry_delivered_original:{taskId}");
            return pendingBeforeLock.Signal;
        }

        MergeOutcomeSignal? immediate = TryBuildImmediateSignal(taskId);
        if (immediate is not null)
        {
            return immediate;
        }

        Guid waiterId = Guid.NewGuid();
        TaskCompletionSource<MergeOutcomeSignal> tcs = new(TaskCreationOptions.RunContinuationsAsynchronously);
        WaiterRegistration? replaced = null;
        PendingMergeRetrySnapshot? pendingUnderLock = null;

        lock (_syncRoot)
        {
            if (TryTakeValidPendingRetryUnderLock(taskId, out PendingMergeRetrySnapshot? taken))
            {
                pendingUnderLock = taken;
            }
            else
            {
                // 在加锁后再检查一次，避免登记前瞬间已合并完成造成遗漏。
                MergeOutcomeSignal? doubleCheck = TryBuildImmediateSignal(taskId);
                if (doubleCheck is not null)
                {
                    return doubleCheck;
                }

                if (_waiters.TryGetValue(taskId, out WaiterRegistration? existing))
                {
                    replaced = existing;
                }

                _waiters[taskId] = new WaiterRegistration(waiterId, tcs);
            }
        }

        if (pendingUnderLock is not null)
        {
            _boardService.AppendTaskNotice(taskId, "原会话已接入合并等待连接，已将合并冲突/验证失败修复指令直接投递回原会话。");
            _notifier.NotifyChanged($"merge_retry_delivered_original:{taskId}");
            return pendingUnderLock.Signal;
        }

        replaced?.CompletionSource.TrySetResult(new MergeOutcomeSignal
        {
            Outcome = "REPLACED",
            TaskId = taskId,
            Message = "已有新的合并结果监听连接接管该工单，本监听退出。"
        });

        _notifier.NotifyChanged($"merge_waiter_connected:{taskId}");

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
            bool removed = false;
            lock (_syncRoot)
            {
                if (_waiters.TryGetValue(taskId, out WaiterRegistration? current) && current.WaiterId == waiterId)
                {
                    _waiters.Remove(taskId);
                    removed = true;
                }
            }

            if (removed)
            {
                _notifier.NotifyChanged($"merge_waiter_disconnected:{taskId}");
            }
        }
    }

    public bool NotifyMerged(long taskId, string? mergedCommitHash, string baseBranch, string message)
    {
        return Deliver(taskId, new MergeOutcomeSignal
        {
            Outcome = "MERGED",
            TaskId = taskId,
            Status = Enum_TaskStatus.Done.ToString(),
            BaseBranch = baseBranch,
            MergedCommitHash = mergedCommitHash,
            Message = message
        });
    }

    public bool NotifyMergeRetry(long taskId, string baseBranch, string failureReason, string retryPrompt)
    {
        Enum_MergeRetryDeliveryStatus status = DeliverOrQueueMergeRetry(
            taskId,
            baseBranch,
            failureReason,
            retryPrompt,
            originalSessionId: null,
            retryCount: 0,
            queueIfNoWaiter: false);
        return status == Enum_MergeRetryDeliveryStatus.DeliveredImmediately;
    }

    public Enum_MergeRetryDeliveryStatus DeliverOrQueueMergeRetry(
        long taskId,
        string baseBranch,
        string failureReason,
        string retryPrompt,
        string? originalSessionId,
        int retryCount,
        bool queueIfNoWaiter,
        DateTimeOffset? createdAtUtc = null,
        int upstreamConflictRetryCount = 0,
        bool countedAsFailure = true)
    {
        MergeOutcomeSignal signal = new()
        {
            Outcome = "MERGE_RETRY",
            TaskId = taskId,
            Status = Enum_TaskStatus.Running.ToString(),
            BaseBranch = baseBranch,
            Message = countedAsFailure
                ? $"合并验证失败，请直接在当前会话中修复后重新提交：{failureReason}"
                : $"上游主干推进导致合并冲突（不计入失败次数），请在当前会话中变基解决后重新提交：{failureReason}",
            RetryPrompt = retryPrompt
        };

        WaiterRegistration? registration = null;
        bool queued = false;
        Guid retryToken = Guid.NewGuid();
        lock (_syncRoot)
        {
            if (_waiters.Remove(taskId, out registration))
            {
                _pendingRetries.Remove(taskId);
            }
            else if (queueIfNoWaiter && !string.IsNullOrWhiteSpace(originalSessionId))
            {
                _pendingRetries[taskId] = new PendingMergeRetryEntry(
                    retryToken,
                    taskId,
                    originalSessionId.Trim(),
                    retryCount,
                    upstreamConflictRetryCount,
                    countedAsFailure,
                    baseBranch,
                    failureReason,
                    retryPrompt,
                    createdAtUtc ?? DateTimeOffset.UtcNow,
                    signal);
                queued = true;
            }
        }

        if (registration is not null)
        {
            if (registration.CompletionSource.TrySetResult(signal))
            {
                return Enum_MergeRetryDeliveryStatus.DeliveredImmediately;
            }

            // 极端并发下监听连接在投递瞬间刚取消，改存入待接取队列以免丢失。
            if (queueIfNoWaiter && !string.IsNullOrWhiteSpace(originalSessionId))
            {
                lock (_syncRoot)
                {
                    _pendingRetries[taskId] = new PendingMergeRetryEntry(
                        retryToken,
                        taskId,
                        originalSessionId.Trim(),
                        retryCount,
                        upstreamConflictRetryCount,
                        countedAsFailure,
                        baseBranch,
                        failureReason,
                        retryPrompt,
                        createdAtUtc ?? DateTimeOffset.UtcNow,
                        signal);
                }
                _notifier.NotifyChanged($"merge_retry_pending:{taskId}");
                return Enum_MergeRetryDeliveryStatus.QueuedForOriginalSession;
            }

            return Enum_MergeRetryDeliveryStatus.NotDelivered;
        }

        if (queued)
        {
            _notifier.NotifyChanged($"merge_retry_pending:{taskId}");
            return Enum_MergeRetryDeliveryStatus.QueuedForOriginalSession;
        }

        return Enum_MergeRetryDeliveryStatus.NotDelivered;
    }

    public bool NotifyMergeFailed(long taskId, string baseBranch, string failureReason)
    {
        return Deliver(taskId, new MergeOutcomeSignal
        {
            Outcome = "MERGE_FAILED",
            TaskId = taskId,
            Status = Enum_TaskStatus.Failed.ToString(),
            BaseBranch = baseBranch,
            Message = $"合入 {baseBranch} 失败（已转需人工介入）：{failureReason}"
        });
    }

    public bool NotifyCancelled(long taskId, string reason)
    {
        return Deliver(taskId, new MergeOutcomeSignal
        {
            Outcome = "CANCELLED",
            TaskId = taskId,
            Status = Enum_TaskStatus.Cancelled.ToString(),
            Message = reason
        });
    }

    private bool Deliver(long taskId, MergeOutcomeSignal signal)
    {
        WaiterRegistration? registration;
        lock (_syncRoot)
        {
            _pendingRetries.Remove(taskId);
            if (!_waiters.Remove(taskId, out registration))
            {
                return false;
            }
        }

        return registration.CompletionSource.TrySetResult(signal);
    }

    private PendingMergeRetrySnapshot? TryTakeValidPendingRetry(long taskId)
    {
        lock (_syncRoot)
        {
            return TryTakeValidPendingRetryUnderLock(taskId, out PendingMergeRetrySnapshot? taken)
                ? taken
                : null;
        }
    }

    private bool TryTakeValidPendingRetryUnderLock(long taskId, out PendingMergeRetrySnapshot? snapshot)
    {
        snapshot = null;
        if (!_pendingRetries.TryGetValue(taskId, out PendingMergeRetryEntry? entry))
        {
            return false;
        }

        TaskDetailSnapshot? detail = _boardService.GetTaskDetail(taskId);
        if (detail is null ||
            detail.Task.Status != Enum_TaskStatus.Running ||
            detail.Task.RetryCount != entry.RetryCount ||
            detail.Task.UpstreamConflictRetryCount != entry.UpstreamConflictRetryCount)
        {
            _pendingRetries.Remove(taskId);
            return false;
        }

        _pendingRetries.Remove(taskId);
        snapshot = entry.ToSnapshot();
        return true;
    }

    private MergeOutcomeSignal? TryBuildImmediateSignal(long taskId)
    {
        TaskDetailSnapshot? detail = _boardService.GetTaskDetail(taskId);
        if (detail is null)
        {
            return new MergeOutcomeSignal
            {
                Outcome = "CANCELLED",
                TaskId = taskId,
                Message = $"找不到工单 #{taskId}。"
            };
        }

        TaskItem task = detail.Task;
        string baseBranch = _boardService.Config.BaseBranch;
        if (task.Status == Enum_TaskStatus.MergeQueued)
        {
            return null;
        }

        if (task.Status == Enum_TaskStatus.Done)
        {
            string commitText = !string.IsNullOrWhiteSpace(task.MergedCommitHash)
                ? task.MergedCommitHash[..Math.Min(12, task.MergedCommitHash.Length)]
                : task.DeliveredBranchHash ?? "-";
            return new MergeOutcomeSignal
            {
                Outcome = "MERGED",
                TaskId = taskId,
                Status = task.Status.ToString(),
                BaseBranch = baseBranch,
                MergedCommitHash = task.MergedCommitHash,
                DeliveredBranchHash = task.DeliveredBranchHash,
                Message = $"工单 #{taskId} 已合入 {baseBranch}（提交：{commitText}），任务全部完成。"
            };
        }

        if (task.Status == Enum_TaskStatus.Cancelled)
        {
            return new MergeOutcomeSignal
            {
                Outcome = "CANCELLED",
                TaskId = taskId,
                Status = task.Status.ToString(),
                BaseBranch = baseBranch,
                Message = task.LastError ?? $"工单 #{taskId} 已撤销。"
            };
        }

        if (task.Status == Enum_TaskStatus.Failed)
        {
            return new MergeOutcomeSignal
            {
                Outcome = "MERGE_FAILED",
                TaskId = taskId,
                Status = task.Status.ToString(),
                BaseBranch = baseBranch,
                Message = task.LastError ?? $"工单 #{taskId} 合入失败，请人工介入。"
            };
        }

        return new MergeOutcomeSignal
        {
            Outcome = "STATE_CHANGED",
            TaskId = taskId,
            Status = task.Status.ToString(),
            BaseBranch = baseBranch,
            Message = $"工单 #{taskId} 当前状态已变为 {task.Status}（不再等待合入）。"
        };
    }

    private sealed record WaiterRegistration(Guid WaiterId, TaskCompletionSource<MergeOutcomeSignal> CompletionSource);

    private sealed class PendingMergeRetryEntry(
        Guid retryToken,
        long taskId,
        string originalSessionId,
        int retryCount,
        int upstreamConflictRetryCount,
        bool countedAsFailure,
        string baseBranch,
        string failureReason,
        string retryPrompt,
        DateTimeOffset createdAtUtc,
        MergeOutcomeSignal signal)
    {
        public Guid RetryToken { get; } = retryToken;
        public long TaskId { get; } = taskId;
        public string OriginalSessionId { get; } = originalSessionId;
        public int RetryCount { get; } = retryCount;
        public int UpstreamConflictRetryCount { get; } = upstreamConflictRetryCount;
        public bool CountedAsFailure { get; } = countedAsFailure;
        public string BaseBranch { get; } = baseBranch;
        public string FailureReason { get; } = failureReason;
        public string RetryPrompt { get; } = retryPrompt;
        public DateTimeOffset CreatedAtUtc { get; } = createdAtUtc;
        public DateTimeOffset? FirstObservedIdleAtUtc { get; set; }
        public MergeOutcomeSignal Signal { get; } = signal;

        public PendingMergeRetrySnapshot ToSnapshot() => new()
        {
            RetryToken = RetryToken,
            TaskId = TaskId,
            OriginalSessionId = OriginalSessionId,
            RetryCount = RetryCount,
            UpstreamConflictRetryCount = UpstreamConflictRetryCount,
            CountedAsFailure = CountedAsFailure,
            BaseBranch = BaseBranch,
            FailureReason = FailureReason,
            RetryPrompt = RetryPrompt,
            CreatedAtUtc = CreatedAtUtc,
            FirstObservedIdleAtUtc = FirstObservedIdleAtUtc,
            Signal = Signal
        };
    }
}
