namespace AgentBoard.Core.Vcs;

public sealed class VcsWorkspaceLease
{
    public required string WorkspacePath { get; init; }
    public required string BaselineId { get; init; }
    public string? BranchName { get; init; }
    public string? MetadataPath { get; init; }
    public bool IsInPlace { get; init; }
    public string? BackupPath { get; init; }
    public string? IsolationReason { get; init; }
}
