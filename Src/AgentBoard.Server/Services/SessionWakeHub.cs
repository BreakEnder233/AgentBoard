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
            return _waiters.TryGetValue(taskId, out WaiterRegistration? current) && !current.Claimed;
        }
    }

    public IReadOnlySet<long> GetConnectedTaskIds()
    {
        lock (_syncRoot)
        {
            HashSet<long> connected = [];
            foreach ((long taskId, WaiterRegistration reg) in _waiters)
            {
                if (!reg.Claimed)
                {
                    connected.Add(taskId);
                }
            }

            return connected;
        }
    }

    private bool TryClaimWaiter(long taskId, Guid? expectedWaiterId, out WaiterRegistration? claimed)
    {
        lock (_syncRoot)
        {
            if (_waiters.TryGetValue(taskId, out WaiterRegistration? current)
                && !current.Claimed
                && (!expectedWaiterId.HasValue || current.WaiterId == expectedWaiterId.Value))
            {
                current.Claimed = true;
                _waiters.Remove(taskId);
                claimed = current;
                return true;
            }
        }

        claimed = null;
        return false;
    }

    public async Task<SessionWakeSignal> WaitForDispatchAsync(
        long taskId,
        CancellationToken cancellationToken,
        Func<SessionWakeSignal?>? probeImmediateState = null)
    {
        Guid waiterId = Guid.NewGuid();
        TaskCompletionSource<SessionWakeSignal> tcs = new(TaskCreationOptions.RunContinuationsAsynchronously);
        WaiterRegistration registration = new(waiterId, tcs);
        WaiterRegistration? replaced = null;

        lock (_syncRoot)
        {
            if (_waiters.TryGetValue(taskId, out WaiterRegistration? existing) && !existing.Claimed)
            {
                existing.Claimed = true;
                existing.Replaced = true;
                replaced = existing;
            }

            _waiters[taskId] = registration;
        }

        bool connectedNotified = false;
        try
        {
            replaced?.CompletionSource.TrySetResult(new SessionWakeSignal
            {
                Outcome = "REPLACED",
                TaskId = taskId,
                Reason = "已有新的等待连接接管该工单。"
            });

            if (probeImmediateState is not null)
            {
                SessionWakeSignal? immediate = probeImmediateState();
                if (immediate is not null)
                {
                    if (TryClaimWaiter(taskId, waiterId, out _))
                    {
                        return immediate;
                    }

                    // 复核期间已被 TryDeliverDispatch / NotifyCancelled / 新连接认领，直接返回已结算信号。
                    return await tcs.Task.ConfigureAwait(false);
                }
            }

            _notifier.NotifyChanged($"waiter_connected:{taskId}");
            connectedNotified = true;

            using CancellationTokenSource observerCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
            Task? observerTask = null;
            if (probeImmediateState is not null)
            {
                (Guid subId, System.Threading.Channels.ChannelReader<string> reader) = _notifier.Subscribe();
                observerTask = Task.Run(async () =>
                {
                    try
                    {
                        while (await reader.WaitToReadAsync(observerCts.Token).ConfigureAwait(false))
                        {
                            while (reader.TryRead(out _))
                            {
                            }

                            SessionWakeSignal? probed;
                            try
                            {
                                probed = probeImmediateState();
                            }
                            catch (Exception ex)
                            {
                                if (TryClaimWaiter(taskId, waiterId, out WaiterRegistration? errClaimed))
                                {
                                    errClaimed!.CompletionSource.TrySetException(ex);
                                }
                                return;
                            }

                            if (probed is not null)
                            {
                                if (TryClaimWaiter(taskId, waiterId, out WaiterRegistration? claimed))
                                {
                                    claimed!.CompletionSource.TrySetResult(probed);
                                }
                                return;
                            }
                        }
                    }
                    catch (OperationCanceledException)
                    {
                        // 正常等待结束或调用方取消。
                    }
                    finally
                    {
                        _notifier.Unsubscribe(subId);
                    }
                }, CancellationToken.None);
            }

            try
            {
                using CancellationTokenRegistration cancelReg = cancellationToken.Register(() =>
                {
                    if (TryClaimWaiter(taskId, waiterId, out WaiterRegistration? claimed))
                    {
                        claimed!.CompletionSource.TrySetCanceled(cancellationToken);
                    }
                });

                return await tcs.Task.ConfigureAwait(false);
            }
            finally
            {
                observerCts.Cancel();
                if (observerTask is not null)
                {
                    try
                    {
                        await observerTask.ConfigureAwait(false);
                    }
                    catch
                    {
                        // ignore observer shutdown errors
                    }
                }
            }
        }
        finally
        {
            TryClaimWaiter(taskId, waiterId, out _);

            if (connectedNotified && !registration.Replaced)
            {
                _notifier.NotifyChanged($"waiter_disconnected:{taskId}");
            }
        }
    }

    public bool TryDeliverDispatch(long taskId, SessionWakeSignal signal)
    {
        if (!TryClaimWaiter(taskId, expectedWaiterId: null, out WaiterRegistration? registration) || registration is null)
        {
            return false;
        }

        return registration.CompletionSource.TrySetResult(signal);
    }

    public void NotifyCancelled(long taskId, string reason)
    {
        if (!TryClaimWaiter(taskId, expectedWaiterId: null, out WaiterRegistration? registration) || registration is null)
        {
            return;
        }

        registration.CompletionSource.TrySetResult(new SessionWakeSignal
        {
            Outcome = "CANCELLED",
            TaskId = taskId,
            Reason = reason
        });
    }

    private sealed class WaiterRegistration(Guid waiterId, TaskCompletionSource<SessionWakeSignal> completionSource)
    {
        public Guid WaiterId { get; } = waiterId;
        public TaskCompletionSource<SessionWakeSignal> CompletionSource { get; } = completionSource;
        public bool Claimed { get; set; }
        public bool Replaced { get; set; }
    }
}
