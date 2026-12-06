using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Server.Constants;

namespace AgentBoard.Server.Services;

/// <summary>
/// 后台性能计划巡检服务：启动时刷新当前系统最大 CPU 性能并周期性触发到期的性能计划规则。
/// </summary>
public sealed class PerformancePlanBackgroundService : BackgroundService
{
    private readonly PerformancePlanService _planService;
    private readonly ILogger<PerformancePlanBackgroundService> _logger;

    public PerformancePlanBackgroundService(
        PerformancePlanService planService,
        ILogger<PerformancePlanBackgroundService> logger)
    {
        _planService = planService;
        _logger = logger;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        try
        {
            await _planService.RefreshCurrentCpuPerformanceAsync(stoppingToken).ConfigureAwait(false);
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            _logger.LogWarning(ex, "启动时读取当前系统最大 CPU 性能失败。");
        }

        int tickCount = 0;
        while (!stoppingToken.IsCancellationRequested)
        {
            try
            {
                IReadOnlyList<PerformancePlanEventRecord> triggered = await _planService
                    .EvaluateAndTriggerDueRulesAsync(stoppingToken)
                    .ConfigureAwait(false);
                foreach (PerformancePlanEventRecord record in triggered)
                {
                    if (record.Succeeded)
                    {
                        _logger.LogInformation(
                            "性能计划自动触发成功：{PresetName}（{Summary}）",
                            record.PresetName,
                            record.Summary);
                    }
                    else
                    {
                        _logger.LogWarning(
                            "性能计划自动触发存在部分失败：{PresetName}（{Summary} | {Error}）",
                            record.PresetName,
                            record.Summary,
                            record.ErrorMessage);
                    }
                }

                // 每 6 个周期（约 1 分钟）轻量同步一次系统当前最大 CPU 性能，以便感知外部电源计划改动。
                tickCount++;
                if (tickCount % 6 == 0)
                {
                    await _planService.RefreshCurrentCpuPerformanceAsync(stoppingToken).ConfigureAwait(false);
                }
            }
            catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
            {
                break;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "巡检性能计划时出现未捕获异常。");
            }

            try
            {
                await Task.Delay(TimeSpan.FromSeconds(ServerConsts.PERFORMANCE_PLAN_POLL_SECONDS), stoppingToken)
                    .ConfigureAwait(false);
            }
            catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
            {
                break;
            }
        }
    }
}
