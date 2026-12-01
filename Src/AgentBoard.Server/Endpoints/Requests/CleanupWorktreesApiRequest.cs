namespace AgentBoard.Server.Endpoints.Requests;

public sealed class CleanupWorktreesApiRequest
{
    public List<string>? WorktreePaths { get; set; }
    public bool DeleteBranches { get; set; }
}
