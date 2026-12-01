namespace AgentBoard.Server.Services;

public sealed class CollaborationWaitTargetSummary
{
    public long TaskId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Status { get; set; } = string.Empty;
    public string? BranchName { get; set; }
    public string? MergedCommitHash { get; set; }
    public string? DeliveredBranchHash { get; set; }
    public string? CompletionSummary { get; set; }
    public string? LastError { get; set; }
}
