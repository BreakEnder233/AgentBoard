namespace AgentBoard.Core.Models;

public sealed class BoardSnapshot
{
    public required string RepositoryName { get; init; }
    public required string RepositoryRoot { get; init; }
    public required string BaseBranch { get; init; }
    public required int MaxConcurrency { get; init; }
    public int MaxConcurrentTestRuns { get; init; }
    public int TestMaxCpuCores { get; init; }
    public int TotalLogicalProcessors { get; init; }
    public required int ActiveSlotCount { get; init; }
    public bool DispatchPaused { get; init; }
    public bool QueuesPaused { get; init; }
    public bool HibernateActive { get; init; }
    public int UserPausedTaskCount { get; init; }
    public long? ActiveMergeTaskId { get; init; }
    public long? MergeLockTaskId { get; init; }
    public required int TotalTaskCount { get; init; }
    public int ActiveTotalTaskCount { get; init; }
    public int ArchivedTaskCount { get; init; }
    public required IReadOnlyList<TaskItem> Tasks { get; init; }
    public IReadOnlyList<TagItem> Tags { get; init; } = [];
    public IReadOnlyList<ScheduledTaskItem> ScheduledTasks { get; init; } = [];
    public IReadOnlyDictionary<long, int> UnreadMessageCounts { get; init; } = new Dictionary<long, int>();
    public IReadOnlyDictionary<long, int> AttachmentCounts { get; init; } = new Dictionary<long, int>();
    public IReadOnlyDictionary<long, SubtaskProgressSummary> SubtaskProgressByTaskId { get; init; } = new Dictionary<long, SubtaskProgressSummary>();
    public IReadOnlyList<long> StaleSessionTaskIds { get; init; } = [];
    public IReadOnlyDictionary<long, SessionActivityStatus> SessionActivities { get; init; } = new Dictionary<long, SessionActivityStatus>();
    public IReadOnlyDictionary<long, DateTimeOffset> StatusEnteredAtUtcByTaskId { get; init; } = new Dictionary<long, DateTimeOffset>();
    public required DateTimeOffset GeneratedAtUtc { get; init; }
}
