namespace AgentBoard.Core.Models;

/// <summary>
/// 下一次即将触发的性能计划规则摘要。
/// </summary>
public sealed class PerformanceNextTriggerInfo
{
    public string RuleId { get; init; } = string.Empty;
    public string RuleName { get; init; } = string.Empty;
    public string PresetId { get; init; } = string.Empty;
    public string PresetName { get; init; } = string.Empty;
    public DateTimeOffset TriggerAtLocal { get; init; }
    public string DisplayText { get; init; } = string.Empty;
}
