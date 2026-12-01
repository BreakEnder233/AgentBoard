namespace AgentBoard.Server.Services;

public sealed class SessionWakeSignal
{
    public required string Outcome { get; init; }
    public long TaskId { get; init; }
    public string Title { get; init; } = string.Empty;
    public string ExecutionMode { get; init; } = string.Empty;
    public string? BranchName { get; init; }
    public string? WorktreePath { get; init; }
    public string Prompt { get; init; } = string.Empty;
    public string? Reason { get; init; }
}
