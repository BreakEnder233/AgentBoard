namespace AgentBoard.Core.Models;

public sealed class BatchUpdateTaskFailure
{
    public long TaskId { get; init; }
    public string Error { get; init; } = string.Empty;
}

public sealed class BatchUpdateTasksResult
{
    public int RequestedCount { get; init; }
    public int UpdatedCount { get; init; }
    public int SkippedCount { get; init; }
    public List<long> UpdatedTaskIds { get; init; } = [];
    public List<TaskItem> UpdatedTasks { get; init; } = [];
    public List<BatchUpdateTaskFailure> FailedTasks { get; init; } = [];
    public string Message { get; init; } = string.Empty;
}
