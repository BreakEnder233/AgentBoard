using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

public sealed class UpdateScheduledTaskRequest
{
    public string? Name { get; set; }
    public bool? Enabled { get; set; }
    public Enum_ScheduleKind? ScheduleKind { get; set; }
    public int? IntervalMinutes { get; set; }
    public string? CronExpression { get; set; }
    public string? TaskTitleTemplate { get; set; }
    public string? TaskDescription { get; set; }
    public int? Priority { get; set; }
    public Enum_ExecutionMode? ExecutionMode { get; set; }
    public string? WorkflowId { get; set; }
    public bool ClearWorkflowId { get; set; }
    public Dictionary<string, string>? WorkflowInputs { get; set; }
    public bool ClearWorkflowInputs { get; set; }
    public bool? AutoMerge { get; set; }
    public string? AdapterName { get; set; }
    public string? Model { get; set; }
    public string? VerifyPreset { get; set; }
    public List<long>? TagIds { get; set; }
    public bool? PublishImmediately { get; set; }
    public string? PrecheckCommand { get; set; }
    public bool ClearPrecheckCommand { get; set; }
    public int? PrecheckTimeoutSeconds { get; set; }
}
