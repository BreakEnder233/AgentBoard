namespace AgentBoard.Server.Endpoints.Requests;

public sealed class CompleteTaskApiRequest
{
    public string? CommitHash { get; set; }
    public string? CompletionSummary { get; set; }
    public string? WalkthroughDocPath { get; set; }
    public string? WalkthroughContent { get; set; }
}
