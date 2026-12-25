namespace AgentBoard.Server.Endpoints.Requests;

public sealed class SubmitMergeApiRequest
{
    public string? CompletionSummary { get; set; }
    public string? Summary { get; set; }
    public bool AcknowledgeMessages { get; set; }
    public bool SkipTestCheck { get; set; }
    public string? WalkthroughDocPath { get; set; }
    public string? WalkthroughContent { get; set; }
    public string? SelfReviewSummary { get; set; }
    public List<string>? ReviewFindings { get; set; }
    public List<string>? Unresolved { get; set; }
    public bool? AutoMerge { get; set; }
}
