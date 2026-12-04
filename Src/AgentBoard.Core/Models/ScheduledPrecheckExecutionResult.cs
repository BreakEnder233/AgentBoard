namespace AgentBoard.Core.Models;

/// <summary>
/// 定时任务本地前置检查命令的原始进程执行结果。
/// </summary>
public sealed class ScheduledPrecheckExecutionResult
{
    public int ExitCode { get; init; }
    public string StandardOutput { get; init; } = string.Empty;
    public string StandardError { get; init; } = string.Empty;
    public bool TimedOut { get; init; }
    public bool StartFailed { get; init; }
    public string? ErrorMessage { get; init; }
}
