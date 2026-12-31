namespace AgentBoard.Server.Services;

/// <summary>
/// 全局 Delegated（<c>wfd_*</c>）工作流后台看护服务：
/// - 启动阶段先行执行 <see cref="DelegatedWorkflowService.RecoverInterruptedRunsAsync"/>（内部对尚未就绪的可探活适配器先做有界预探活，避免冷启动抢跑误杀活跃委派），清理中断委派与残留只读 worktree；
/// - 运行期定期探活活跃委派会话、增量回填 Token 触发根超支级联取消、强制收口硬超时及父已终结的孤儿子委派。
/// </summary>
public sealed class DelegatedWorkflowMonitorBackgroundService : BackgroundService
{
    public static readonly TimeSpan DefaultPollInterval = TimeSpan.FromSeconds(5);

    private readonly DelegatedWorkflowService _delegatedService;
    private readonly ILogger<DelegatedWorkflowMonitorBackgroundService> _logger;
    private readonly TimeSpan _pollInterval;

    public DelegatedWorkflowMonitorBackgroundService(
        DelegatedWorkflowService delegatedService,
        ILogger<DelegatedWorkflowMonitorBackgroundService> logger,
        TimeSpan? pollInterval = null)
    {
        _delegatedService = delegatedService ?? throw new ArgumentNullException(nameof(delegatedService));
        _logger = logger ?? throw new ArgumentNullException(nameof(logger));
        _pollInterval = pollInterval.HasValue && pollInterval.Value > TimeSpan.Zero
            ? pollInterval.Value
            : DefaultPollInterval;
    }

    public Task<int> SweepOnceAsync(DateTimeOffset nowUtc, CancellationToken cancellationToken = default)
    {
        return _delegatedService.SweepActiveRunsForMonitorAsync(nowUtc, cancellationToken);
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        try
        {
            await _delegatedService.RecoverInterruptedRunsAsync(repoIdFilter: null, stoppingToken).ConfigureAwait(false);
        }
        catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
        {
            return;
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Delegated 工作流启动恢复执行异常，将继续后台监控循环。");
        }

        while (!stoppingToken.IsCancellationRequested)
        {
            try
            {
                await SweepOnceAsync(DateTimeOffset.UtcNow, stoppingToken).ConfigureAwait(false);
            }
            catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
            {
                break;
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "巡检 Delegated（wfd_*）工作流健康状态与硬超时时发生异常。");
            }

            try
            {
                await Task.Delay(_pollInterval, stoppingToken).ConfigureAwait(false);
            }
            catch (OperationCanceledException)
            {
                break;
            }
        }
    }
}
