namespace AgentBoard.Core.Enums;

/// <summary>
/// 定时任务最近一次本地前置检查的执行结论。
/// </summary>
public enum Enum_PrecheckOutcome
{
    None = 0,
    Healthy = 1,
    Triggered = 2,
    Failed = 3
}
