namespace AgentBoard.Core.Models;

public sealed class TaskLedgerEntry
{
    public long Id { get; set; }
    public long TaskId { get; set; }
    public string SessionId { get; set; } = string.Empty;
    public string AdapterName { get; set; } = string.Empty;
    public string Model { get; set; } = string.Empty;
    public string Phase { get; set; } = "execution";
    public long InputTokens { get; set; }
    public long OutputTokens { get; set; }
    public long CachedTokens { get; set; }
    public decimal EstimatedCostUsd { get; set; }
    public long DurationMs { get; set; }
    public string UsageSource { get; set; } = "none";
    public DateTimeOffset RecordedAtUtc { get; set; }
}

public sealed class TaskLedgerBucket
{
    public string Key { get; set; } = string.Empty;
    public int EntryCount { get; set; }
    public long InputTokens { get; set; }
    public long OutputTokens { get; set; }
    public long CachedTokens { get; set; }
    public long TotalTokens => InputTokens + OutputTokens;
    public decimal EstimatedCostUsd { get; set; }
    public long DurationMs { get; set; }
}

public sealed class TaskLedgerTaskSummary
{
    public long TaskId { get; set; }
    public string TaskTitle { get; set; } = string.Empty;
    public int EntryCount { get; set; }
    public long InputTokens { get; set; }
    public long OutputTokens { get; set; }
    public long CachedTokens { get; set; }
    public long TotalTokens => InputTokens + OutputTokens;
    public decimal EstimatedCostUsd { get; set; }
    public long DurationMs { get; set; }
}

public sealed class TaskLedgerSummaryReport
{
    public DateTimeOffset? FromUtc { get; set; }
    public DateTimeOffset? ToUtc { get; set; }
    public long? FilterTaskId { get; set; }
    public int TotalEntries { get; set; }
    public int DistinctTaskCount { get; set; }
    public long TotalInputTokens { get; set; }
    public long TotalOutputTokens { get; set; }
    public long TotalCachedTokens { get; set; }
    public long TotalTokens => TotalInputTokens + TotalOutputTokens;
    public decimal TotalEstimatedCostUsd { get; set; }
    public long TotalDurationMs { get; set; }
    public List<TaskLedgerBucket> ByModel { get; set; } = [];
    public List<TaskLedgerBucket> ByAdapter { get; set; } = [];
    public List<TaskLedgerBucket> ByPhase { get; set; } = [];
    public List<TaskLedgerTaskSummary> TopTasks { get; set; } = [];
}
