using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

public sealed class ScheduledTaskItem
{
    public long Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public bool Enabled { get; set; } = true;
    public Enum_ScheduleKind ScheduleKind { get; set; } = Enum_ScheduleKind.Interval;
    public int IntervalMinutes { get; set; } = BoardCoreConsts.DEFAULT_SCHEDULE_INTERVAL_MINUTES;
    public string? CronExpression { get; set; }
    public string TaskTitleTemplate { get; set; } = string.Empty;
    public string TaskDescription { get; set; } = string.Empty;
    public int Priority { get; set; } = BoardCoreConsts.DEFAULT_PRIORITY;
    public Enum_ExecutionMode ExecutionMode { get; set; } = Enum_ExecutionMode.AutoImplement;
    public string? WorkflowId { get; set; }
    public Dictionary<string, string>? WorkflowInputs { get; set; }
    public bool AutoMerge { get; set; } = true;
    public string AdapterName { get; set; } = BoardCoreConsts.DEFAULT_ADAPTER_NAME;
    public string Model { get; set; } = BoardCoreConsts.DEFAULT_MODEL_NAME;
    public string VerifyPreset { get; set; } = BoardCoreConsts.VERIFY_PRESET_DEFAULT;
    public List<long> TagIds { get; set; } = [];
    public bool PublishImmediately { get; set; } = true;
    public string? PrecheckCommand { get; set; }
    public int PrecheckTimeoutSeconds { get; set; } = BoardCoreConsts.DEFAULT_SCHEDULE_PRECHECK_TIMEOUT_SECONDS;
    public DateTimeOffset? LastPrecheckAtUtc { get; set; }
    public Enum_PrecheckOutcome LastPrecheckOutcome { get; set; } = Enum_PrecheckOutcome.None;
    public string? LastPrecheckSummary { get; set; }
    public int HealthySkipCount { get; set; }
    public long? LastTaskId { get; set; }
    public Enum_TaskStatus? LastTaskStatus { get; set; }
    public DateTimeOffset? LastTriggeredAtUtc { get; set; }
    public DateTimeOffset? NextRunAtUtc { get; set; }
    public int TriggerCount { get; set; }
    public bool HasOverlapWarning { get; set; }
    public string? OverlapWarningMessage { get; set; }
    public DateTimeOffset? OverlapWarningAtUtc { get; set; }
    public int SkippedCount { get; set; }
    public DateTimeOffset CreatedAtUtc { get; set; }
    public DateTimeOffset UpdatedAtUtc { get; set; }
}
