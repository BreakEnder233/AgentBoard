namespace AgentBoard.Server.Services;

public sealed class PendingMergeRetrySnapshot
{
    public required Guid RetryToken { get; init; }
    public required long TaskId { get; init; }
    public required string OriginalSessionId { get; init; }
    public required int RetryCount { get; init; }
    public required int UpstreamConflictRetryCount { get; init; }
    public required bool CountedAsFailure { get; init; }
    public required string BaseBranch { get; init; }
    public required string FailureReason { get; init; }
    public required string RetryPrompt { get; init; }
    public required DateTimeOffset CreatedAtUtc { get; init; }
    public DateTimeOffset? FirstObservedIdleAtUtc { get; init; }
    public required MergeOutcomeSignal Signal { get; init; }
}
