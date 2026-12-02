using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;

namespace AgentBoard.Server.Services;

/// <summary>
/// 合并结果等待中心：允许原会话在提交合并后零消耗等待，合入 main 成功/重试/失败/取消时立即唤醒通知。
/// </summary>
public sealed class MergeWaitHub
{
    private readonly TaskBoardService _boardService;
    private readonly BoardChangeNotifier _notifier;
    private readonly Lock _syncRoot = new();
    private readonly Dictionary<long, WaiterRegistration> _waiters = [];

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

    public IReadOnlySet<long> GetConnectedTaskIds()
    {
        lock (_syncRoot)
        {
            return new HashSet<long>(_waiters.Keys);
        }
    }

    public async Task<MergeOutcomeSignal> WaitForMergeOutcomeAsync(long taskId, CancellationToken cancellationToken)
    {
        MergeOutcomeSignal? immediate = TryBuildImmediateSignal(taskId);
        if (immediate is not null)
        {
            return immediate;
        }

        Guid waiterId = Guid.NewGuid();
        TaskCompletionSource<MergeOutcomeSignal> tcs = new(TaskCreationOptions.RunContinuationsAsynchronously);
        WaiterRegistration? replaced = null;

        lock (_syncRoot)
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
        return Deliver(taskId, new MergeOutcomeSignal
        {
            Outcome = "MERGE_RETRY",
            TaskId = taskId,
            Status = Enum_TaskStatus.Running.ToString(),
            BaseBranch = baseBranch,
            Message = $"合并验证失败，请直接在当前会话中修复后重新提交：{failureReason}",
            RetryPrompt = retryPrompt
        });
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
            if (!_waiters.Remove(taskId, out registration))
            {
                return false;
            }
        }

        return registration.CompletionSource.TrySetResult(signal);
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
}
