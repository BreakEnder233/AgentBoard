using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Server.Constants;

namespace AgentBoard.Server.Services;

/// <summary>
/// 后台定时任务巡检服务：只要服务持续运行，按周期检查到期定时任务并创建工单或记录重叠警告。
/// </summary>
public sealed class ScheduledTaskBackgroundService : BackgroundService
{
    private readonly ScheduledTaskService _scheduledTaskService;
    private readonly ILogger<ScheduledTaskBackgroundService> _logger;

    public ScheduledTaskBackgroundService(
        ScheduledTaskService scheduledTaskService,
        ILogger<ScheduledTaskBackgroundService> logger)
    {
        _scheduledTaskService = scheduledTaskService;
        _logger = logger;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        while (!stoppingToken.IsCancellationRequested)
        {
            try
            {
                IReadOnlyList<ScheduleTriggerResult> results = _scheduledTaskService.ProcessDueSchedules();
                foreach (ScheduleTriggerResult result in results)
                {
                    if (result.Created)
                    {
                        _logger.LogInformation("定时任务触发成功：{Message}", result.Message);
                    }
                    else if (result.BlockedByUnfinishedTask)
                    {
                        _logger.LogWarning("定时任务跳过触发：{Message}", result.Message);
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
}
