using AgentBoard.Core.Models;

namespace AgentBoard.Core.Services;

/// <summary>
/// 定时任务本地前置检查执行器接口（在定时任务服务锁外异步运行外部检查命令）。
/// </summary>
public interface IScheduledPrecheckRunner
{
    Task<ScheduledPrecheckExecutionResult> RunAsync(
        string command,
        string workingDirectory,
        TimeSpan timeout,
        CancellationToken cancellationToken);
}
