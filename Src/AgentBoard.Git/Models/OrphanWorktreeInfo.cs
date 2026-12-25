namespace AgentBoard.Git.Models;

public sealed class OrphanWorktreeInfo
{
    public string WorktreePath { get; set; } = string.Empty;
    public string? BranchName { get; set; }
    public long? ParsedTaskId { get; set; }
    public string Reason { get; set; } = string.Empty;
    public bool ResetPoolSlotToDetached { get; set; }
    public bool ProtectUnmergedBranch { get; set; }
}
