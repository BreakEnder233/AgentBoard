using AgentBoard.Core.Constants;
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
        RecoverOrphanedTasksOnStartup();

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

    public override async Task StopAsync(CancellationToken cancellationToken)
    {
        await base.StopAsync(cancellationToken).ConfigureAwait(false);
        await _coordinator.WaitForInFlightDispatchesAsync(
            TimeSpan.FromSeconds(BoardCoreConsts.DEFAULT_SHUTDOWN_DRAIN_TIMEOUT_SECONDS),
            cancellationToken).ConfigureAwait(false);
    }

    public IReadOnlyList<TaskItem> RecoverOrphanedTasksOnStartup()
    {
        IReadOnlyList<TaskItem> recovered = _boardService.RecoverOrphanedClaimedTasks(
            "服务启动自检发现工单处于 Running/Planning 但未绑定有效会话（上次派发可能被重启或热更新中断），已自动退回排队等待重新派发。");
        if (recovered.Count > 0)
        {
            string ids = string.Join(", ", recovered.Select(item => $"#{item.Id}"));
            _logger.LogWarning("启动自检已自动恢复 {Count} 个无会话执行工单：{TaskIds}", recovered.Count, ids);
        }

        return recovered;
    }

    public Task DispatchAvailableTasksAsync(CancellationToken cancellationToken)
        => DispatchAvailableTasksCoreAsync(cancellationToken);

    private async Task DispatchAvailableTasksCoreAsync(CancellationToken cancellationToken)
    {
        if (_boardService.Runtime.HibernateActive || _boardService.Runtime.DispatchPaused)
        {
            return;
        }

        // 优先按优先级恢复因并发槽或 InPlaceBackup 限制而延后的 UserPaused 休眠工单，再认领全新排队工单。
        // 单次调度周期内记录恢复失败的工单 ID，避免单个失败工单饿死其余可恢复的延后休眠工单。
        HashSet<long> skippedResumeTaskIds = [];
        while (!cancellationToken.IsCancellationRequested &&
               !_boardService.Runtime.HibernateActive &&
               !_boardService.Runtime.DispatchPaused)
        {
            TaskResumeAttemptResult? resumed = await _coordinator
                .TryResumeNextDeferredUserPausedTaskAsync(cancellationToken, skippedResumeTaskIds)
                .ConfigureAwait(false);
            if (resumed is null)
            {
                break;
            }

            if (!resumed.Resumed)
            {
                if (resumed.TaskId > 0 && skippedResumeTaskIds.Add(resumed.TaskId))
                {
                    continue;
                }

                break;
            }
        }

        while (!cancellationToken.IsCancellationRequested)
        {
            if (_boardService.Runtime.HibernateActive || _boardService.Runtime.DispatchPaused)
            {
                break;
            }

            TaskItem? claimed = _boardService.TryClaimNextQueuedTask(
                _coordinator.CanDispatchTask,
                onClaimed: t => _coordinator.MarkDispatchInFlight(t.Id));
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
            finally
            {
                _coordinator.UnmarkDispatchInFlight(claimed.Id);
            }
        }
    }
}
