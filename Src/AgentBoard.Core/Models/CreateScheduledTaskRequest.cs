using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

public sealed class CreateScheduledTaskRequest
{
    public string Name { get; set; } = string.Empty;
    public bool Enabled { get; set; } = true;
    public Enum_ScheduleKind ScheduleKind { get; set; } = Enum_ScheduleKind.Interval;
    public int IntervalMinutes { get; set; } = BoardCoreConsts.DEFAULT_SCHEDULE_INTERVAL_MINUTES;
    public string? CronExpression { get; set; }
    public string TaskTitleTemplate { get; set; } = string.Empty;
    public string TaskDescription { get; set; } = string.Empty;
    public int Priority { get; set; } = BoardCoreConsts.DEFAULT_PRIORITY;
    public Enum_ExecutionMode? ExecutionMode { get; set; }
    public string? WorkflowId { get; set; }
    public Dictionary<string, string>? WorkflowInputs { get; set; }
    public bool? AutoMerge { get; set; }
    public string? AdapterName { get; set; }
    public string? Model { get; set; }
    public string? VerifyPreset { get; set; }
    public List<long> TagIds { get; set; } = [];
    public bool PublishImmediately { get; set; } = true;
    public string? PrecheckCommand { get; set; }
    public int PrecheckTimeoutSeconds { get; set; } = BoardCoreConsts.DEFAULT_SCHEDULE_PRECHECK_TIMEOUT_SECONDS;
}
