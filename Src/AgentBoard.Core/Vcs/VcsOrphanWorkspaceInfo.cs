namespace AgentBoard.Core.Vcs;

public sealed class VcsOrphanWorkspaceInfo
{
    public string WorkspacePath { get; set; } = string.Empty;
    public string? BranchName { get; set; }
    public long? ParsedTaskId { get; set; }
    public string Reason { get; set; } = string.Empty;
    public bool ResetPoolSlotToDetached { get; set; }
    public bool ProtectUnmergedBranch { get; set; }
    public bool IsSnapshotOrphan { get; set; }
}
