namespace AgentBoard.Core.Models;

public sealed class ScheduleTriggerResult
{
    public required ScheduledTaskItem Schedule { get; init; }
    public bool Created { get; init; }
    public bool BlockedByUnfinishedTask { get; init; }
    public TaskItem? CreatedTask { get; init; }
    public long? BlockingTaskId { get; init; }
    public string Message { get; init; } = string.Empty;
}
