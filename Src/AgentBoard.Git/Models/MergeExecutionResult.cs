namespace AgentBoard.Git.Models;

public sealed class MergeExecutionResult
{
    public bool Succeeded { get; init; }
    public string? MergedCommitHash { get; init; }
    public string? FailureReason { get; init; }
    public string OutputLog { get; init; } = string.Empty;
    public bool PushedToRemote { get; init; }
    public bool LocalBaseBranchUpdated { get; init; }
    public string? LocalBaseBranchSyncMessage { get; init; }
}
