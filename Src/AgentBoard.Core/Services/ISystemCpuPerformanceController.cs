namespace AgentBoard.Core.Services;

/// <summary>
/// 操作系统级最大 CPU 性能控制器（例如 Windows 电源方案的最大处理器状态百分比）。
/// </summary>
public interface ISystemCpuPerformanceController
{
    bool IsSupported { get; }
    Task<int?> GetMaxCpuPerformancePercentAsync(CancellationToken cancellationToken);
    Task<(bool Succeeded, string? ErrorMessage)> SetMaxCpuPerformancePercentAsync(int percent, CancellationToken cancellationToken);
}
