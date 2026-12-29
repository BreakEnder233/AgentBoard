namespace AgentBoard.Core.Enums;

/// <summary>
/// 交付质量护栏分级执行模式：Strict（违规阻断）或 Advisory（仅输出结构化告警，不阻断合入）。
/// </summary>
public enum Enum_GuardEnforcementMode
{
    Strict = 0,
    Advisory = 1
}
