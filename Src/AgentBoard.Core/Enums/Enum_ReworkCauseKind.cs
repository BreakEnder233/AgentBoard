namespace AgentBoard.Core.Enums;

/// <summary>
/// SET（结构化执行轨迹）返工/驳回/失败的因果归因类别。
/// 显式区分工具/环境抖动、陈旧冲突、策略/范围越界、代码/测试缺陷与人工意图/审美微调，
/// 避免将人类主动需求/审美微调误算为 AI 失误率。
/// </summary>
public enum Enum_ReworkCauseKind
{
    Unknown = 0,
    ToolOrEnvError = 1,
    StaleConflict = 2,
    PolicyOrScopeViolation = 3,
    CodeOrTestDefect = 4,
    HumanIntentOrAestheticChange = 5
}

/// <summary>
/// 因果归因标签的置信度来源：未知、引擎自动推断或人工/调用方显式标注。
/// </summary>
public enum Enum_CauseConfidence
{
    Unknown = 0,
    Inferred = 1,
    Explicit = 2
}
