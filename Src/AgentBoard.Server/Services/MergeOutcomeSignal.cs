namespace AgentBoard.Server.Services;

public sealed class MergeOutcomeSignal
{
    public required string Outcome { get; init; }
    public required long TaskId { get; init; }
    public string Status { get; init; } = string.Empty;
    public string BaseBranch { get; init; } = string.Empty;
    public string? MergedCommitHash { get; init; }
    public string? DeliveredBranchHash { get; init; }
    public string Message { get; init; } = string.Empty;
    public string? RetryPrompt { get; init; }
    public DateTimeOffset OccurredAtUtc { get; init; } = DateTimeOffset.UtcNow;
}
