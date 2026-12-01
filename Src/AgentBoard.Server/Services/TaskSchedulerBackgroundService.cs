using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Server.Constants;

namespace AgentBoard.Server.Services;

public sealed class TaskSchedulerBackgroundService : BackgroundService
{
    private readonly TaskBoardService _boardService;
    private readonly TaskExecutionCoordinator _coordinator;
    private readonly BoardChangeNotifier _notifier;
    private readonly ILogger<TaskSchedulerBackgroundService> _logger;

    public TaskSchedulerBackgroundService(
        TaskBoardService boardService,
        TaskExecutionCoordinator coordinator,
        BoardChangeNotifier notifier,
        ILogger<TaskSchedulerBackgroundService> logger)
    {
        _boardService = boardService;
        _coordinator = coordinator;
        _notifier = notifier;
        _logger = logger;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        (Guid subId, var reader) = _notifier.Subscribe();
        try
        {
            while (!stoppingToken.IsCancellationRequested)
            {
                await DispatchAvailableTasksAsync(stoppingToken).ConfigureAwait(false);

                using CancellationTokenSource waitCts = CancellationTokenSource.CreateLinkedTokenSource(stoppingToken);
                waitCts.CancelAfter(TimeSpan.FromSeconds(ServerConsts.SCHEDULER_POLL_SECONDS));
                try
                {
                    await reader.WaitToReadAsync(waitCts.Token).ConfigureAwait(false);
                    while (reader.TryRead(out _))
                    {
                        // 合并短时间内的多次状态变更事件，避免重复扫描。
                    }
                }
                catch (OperationCanceledException) when (!stoppingToken.IsCancellationRequested)
                {
                    // 定期巡检周期到期，进入下一轮。
                }
            }
        }
        finally
        {
            _notifier.Unsubscribe(subId);
        }
    }

    private async Task DispatchAvailableTasksAsync(CancellationToken cancellationToken)
    {
        while (!cancellationToken.IsCancellationRequested)
        {
            TaskItem? claimed = _boardService.TryClaimNextQueuedTask(_coordinator.IsAdapterAvailable);
            if (claimed is null)
            {
                break;
            }

            try
            {
                await _coordinator.DispatchClaimedTaskAsync(claimed, cancellationToken).ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "后台调度工单 #{TaskId} 时出现未捕获异常", claimed.Id);
            }
        }
    }
}
