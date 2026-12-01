using AgentBoard.Core.Services;

namespace AgentBoard.Server.Services;

public sealed class SessionWakeHub
{
    private readonly BoardChangeNotifier _notifier;
    private readonly Lock _syncRoot = new();
    private readonly Dictionary<long, WaiterRegistration> _waiters = [];

    public SessionWakeHub(BoardChangeNotifier notifier)
    {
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

    public async Task<SessionWakeSignal> WaitForDispatchAsync(long taskId, CancellationToken cancellationToken)
    {
        Guid waiterId = Guid.NewGuid();
        TaskCompletionSource<SessionWakeSignal> tcs = new(TaskCreationOptions.RunContinuationsAsynchronously);
        WaiterRegistration? replaced = null;

        lock (_syncRoot)
        {
            if (_waiters.TryGetValue(taskId, out WaiterRegistration? existing))
            {
                replaced = existing;
            }

            _waiters[taskId] = new WaiterRegistration(waiterId, tcs);
        }

        replaced?.CompletionSource.TrySetResult(new SessionWakeSignal
        {
            Outcome = "REPLACED",
            TaskId = taskId,
            Reason = "已有新的等待连接接管该工单。"
        });

        _notifier.NotifyChanged($"waiter_connected:{taskId}");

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
                _notifier.NotifyChanged($"waiter_disconnected:{taskId}");
            }
        }
    }

    public bool TryDeliverDispatch(long taskId, SessionWakeSignal signal)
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

    public void NotifyCancelled(long taskId, string reason)
    {
        WaiterRegistration? registration;
        lock (_syncRoot)
        {
            if (!_waiters.Remove(taskId, out registration))
            {
                return;
            }
        }

        registration.CompletionSource.TrySetResult(new SessionWakeSignal
        {
            Outcome = "CANCELLED",
            TaskId = taskId,
            Reason = reason
        });
    }

    private sealed record WaiterRegistration(Guid WaiterId, TaskCompletionSource<SessionWakeSignal> CompletionSource);
}
