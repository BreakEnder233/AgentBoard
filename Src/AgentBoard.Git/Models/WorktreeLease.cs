namespace AgentBoard.Git.Models;

public sealed class WorktreeLease
{
    public required string BranchName { get; init; }
    public required string WorktreePath { get; init; }
    public required string BaseCommitHash { get; init; }
}
