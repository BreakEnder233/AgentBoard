using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Server.Constants;

namespace AgentBoard.Server.Services;

public sealed class MergeQueueBackgroundService : BackgroundService
{
    private readonly TaskBoardService _boardService;
    private readonly TaskExecutionCoordinator _coordinator;
    private readonly BoardChangeNotifier _notifier;
    private readonly ILogger<MergeQueueBackgroundService> _logger;
    private readonly TestExecutionQueueService? _testQueueService;

    public MergeQueueBackgroundService(
        TaskBoardService boardService,
        TaskExecutionCoordinator coordinator,
        BoardChangeNotifier notifier,
        ILogger<MergeQueueBackgroundService> logger,
        TestExecutionQueueService? testQueueService = null)
    {
        _boardService = boardService;
        _coordinator = coordinator;
        _notifier = notifier;
        _logger = logger;
        _testQueueService = testQueueService;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        (Guid subId, var reader) = _notifier.Subscribe();
        try
        {
            while (!stoppingToken.IsCancellationRequested)
            {
                await DrainMergeQueueAsync(stoppingToken).ConfigureAwait(false);

                using CancellationTokenSource waitCts = CancellationTokenSource.CreateLinkedTokenSource(stoppingToken);
                waitCts.CancelAfter(TimeSpan.FromSeconds(ServerConsts.MERGE_QUEUE_POLL_SECONDS));
                try
                {
                    await reader.WaitToReadAsync(waitCts.Token).ConfigureAwait(false);
                    while (reader.TryRead(out _))
                    {
                        // 排空积压事件通知。
                    }
                }
                catch (OperationCanceledException) when (!stoppingToken.IsCancellationRequested)
                {
                    // 巡检周期到期。
                }
            }
        }
        finally
        {
            _notifier.Unsubscribe(subId);
        }
    }

    private async Task DrainMergeQueueAsync(CancellationToken cancellationToken)
    {
        while (!cancellationToken.IsCancellationRequested)
        {
            if (_boardService.Runtime.QueuesPaused)
            {
                break;
            }

            TaskItem? nextMergeTask = _boardService.PeekNextMergeTask();
            if (nextMergeTask is null)
            {
                break;
            }

            _boardService.Runtime.SetActiveMergeTaskId(nextMergeTask.Id);
            try
            {
                await _coordinator.ProcessMergeAsync(nextMergeTask, cancellationToken).ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "串行合并队列处理工单 #{TaskId} 时出现未捕获异常", nextMergeTask.Id);
                _boardService.MarkBlockedOrFailed(nextMergeTask.Id, $"合并队列内部异常：{ex.Message}", isBlockedReport: false);
            }
            finally
            {
                _boardService.Runtime.SetActiveMergeTaskId(null);
            }
        }

        // 每次合并循环结束（可能已排空或独占锁刚变动）立即唤醒托管测试队列，避免开发测试空等。
        _testQueueService?.NotifyConcurrencyLimitChanged();
    }
}
