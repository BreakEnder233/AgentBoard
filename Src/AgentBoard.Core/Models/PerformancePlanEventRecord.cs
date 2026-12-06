namespace AgentBoard.Core.Models;

/// <summary>
/// 性能计划单次执行记录（自动触发或手动应用预设）。
/// </summary>
public sealed class PerformancePlanEventRecord
{
    public string EventId { get; set; } = string.Empty;
    public DateTimeOffset TriggeredAtUtc { get; set; }
    public string TriggerSource { get; set; } = string.Empty;
    public string? RuleId { get; set; }
    public string? RuleName { get; set; }
    public string PresetId { get; set; } = string.Empty;
    public string PresetName { get; set; } = string.Empty;
    public bool Succeeded { get; set; }
    public string Summary { get; set; } = string.Empty;
    public string? ErrorMessage { get; set; }
}
