namespace AgentBoard.Core.Models;

/// <summary>
/// 合并队列中等待合入的单个工单顺位与复用预期快照。
/// </summary>
public sealed class MergeQueueEntrySnapshot
{
    public required long TaskId { get; init; }
    public required string TaskTitle { get; init; }
    public required int QueuePosition { get; init; }
    public required int Priority { get; init; }
    public DateTimeOffset? EnqueuedAtUtc { get; init; }
    public int RetryCount { get; init; }
    public int UpstreamConflictRetryCount { get; init; }
    public bool BlockedByMergeLock { get; init; }
    public bool LikelyReusableVerification { get; init; }
    public long? EstimatedWaitMs { get; init; }
}
