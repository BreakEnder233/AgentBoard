using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

public sealed class ScheduleTriggerResult
{
    public required ScheduledTaskItem Schedule { get; init; }
    public bool Created { get; init; }
    public bool BlockedByUnfinishedTask { get; init; }
    public TaskItem? CreatedTask { get; init; }
    public IReadOnlyList<TaskItem> CreatedTasks { get; init; } = [];
    public long? BlockingTaskId { get; init; }
    public IReadOnlyList<long> BlockedTaskIds { get; init; } = [];
    public IReadOnlyList<string> SkippedIssueKeys { get; init; } = [];
    public Enum_PrecheckOutcome PrecheckOutcome { get; init; } = Enum_PrecheckOutcome.None;
    public string? PrecheckSummary { get; init; }
    public string Message { get; init; } = string.Empty;
}
