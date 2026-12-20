using System.Collections.Concurrent;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Server.Constants;

namespace AgentBoard.Server.Services;

/// <summary>
/// 后台定时任务巡检服务：按固定周期认领到期定时任务并异步派发检查/建单，不阻塞轮询主循环。
/// </summary>
public sealed class ScheduledTaskBackgroundService : BackgroundService
{
    private readonly ScheduledTaskService _scheduledTaskService;
    private readonly ILogger<ScheduledTaskBackgroundService> _logger;
    private readonly BoardRuntimeController? _runtimeController;
    private readonly ConcurrentDictionary<Task, byte> _inFlightTasks = new();

    public ScheduledTaskBackgroundService(
        ScheduledTaskService scheduledTaskService,
        ILogger<ScheduledTaskBackgroundService> logger,
        BoardRuntimeController? runtimeController = null)
    {
        _scheduledTaskService = scheduledTaskService;
        _logger = logger;
        _runtimeController = runtimeController;
    }

    public bool ShouldSkipTickForHibernate => _runtimeController is { HibernateActive: true };

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        try
        {
            while (!stoppingToken.IsCancellationRequested)
            {
                try
                {
                    if (!ShouldSkipTickForHibernate)
                    {
                        IReadOnlyList<long> dueScheduleIds = _scheduledTaskService.ClaimDueScheduleIdsForTick();
                        foreach (long scheduleId in dueScheduleIds)
                        {
                            DispatchClaimedSchedule(scheduleId, stoppingToken);
                        }
                    }
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "巡检定时任务时出现未捕获异常。");
                }

                try
                {
                    await Task.Delay(TimeSpan.FromSeconds(ServerConsts.SCHEDULED_TASK_POLL_SECONDS), stoppingToken)
                        .ConfigureAwait(false);
                }
                catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
                {
                    break;
                }
            }
        }
        finally
        {
            Task[] pending = [.. _inFlightTasks.Keys];
            if (pending.Length > 0)
            {
                try
                {
                    await Task.WhenAll(pending).ConfigureAwait(false);
                }
                catch
                {
                    // 服务关闭时忽略子检查取消或异常。
                }
            }
        }
    }

    private void DispatchClaimedSchedule(long scheduleId, CancellationToken stoppingToken)
    {
        Task runTask = ExecuteClaimedScheduleAsync(scheduleId, stoppingToken);
        if (!runTask.IsCompleted)
        {
            _inFlightTasks.TryAdd(runTask, 0);
            _ = runTask.ContinueWith(
                static (t, state) => ((ConcurrentDictionary<Task, byte>)state!).TryRemove(t, out _),
                _inFlightTasks,
                CancellationToken.None,
                TaskContinuationOptions.ExecuteSynchronously,
                TaskScheduler.Default);
        }
    }

    private async Task ExecuteClaimedScheduleAsync(long scheduleId, CancellationToken stoppingToken)
    {
        await Task.Yield();

        try
        {
            ScheduleTriggerResult? result = await _scheduledTaskService
                .ExecuteClaimedDueScheduleAsync(scheduleId, cancellationToken: stoppingToken)
                .ConfigureAwait(false);

            if (result is null)
            {
                return;
            }

            if (result.Created)
            {
                _logger.LogInformation("定时任务触发成功：{Message}", result.Message);
            }
            else if (result.BlockedByUnfinishedTask)
            {
                _logger.LogWarning("定时任务跳过触发：{Message}", result.Message);
            }
            else if (result.PrecheckOutcome == Enum_PrecheckOutcome.Healthy)
            {
                _logger.LogInformation("定时任务前置检查健康：{Message}", result.Message);
            }
            else if (result.PrecheckOutcome == Enum_PrecheckOutcome.Failed)
            {
                _logger.LogWarning("定时任务前置检查失败：{Message}", result.Message);
            }
        }
        catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
        {
            // 后台服务停止中，正常退出。
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "执行定时任务 #{ScheduleId} 时出现未捕获异常。", scheduleId);
        }
    }
}
