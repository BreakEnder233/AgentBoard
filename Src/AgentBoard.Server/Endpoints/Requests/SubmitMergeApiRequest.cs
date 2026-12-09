namespace AgentBoard.Server.Endpoints.Requests;

public sealed class SubmitMergeApiRequest
{
    public string? CompletionSummary { get; set; }
    public string? WalkthroughDocPath { get; set; }
    public string? WalkthroughContent { get; set; }
    public List<string>? Unresolved { get; set; }
}
