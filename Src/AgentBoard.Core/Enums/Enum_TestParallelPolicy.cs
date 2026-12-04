namespace AgentBoard.Core.Enums;

/// <summary>
/// 托管测试或验证步骤的 xUnit 并发分档策略。
/// </summary>
public enum Enum_TestParallelPolicy
{
    Default = 0,
    StrictSingleThread = 1,
    ServerSafe = 2,
    LogicFast = 3
}
