namespace AgentBoard.Server.Endpoints.Requests;

public sealed class ApprovePlanApiRequest
{
    public bool LaunchNewSession { get; set; } = true;
    public List<string>? ApprovedScopes { get; set; }
    public string? ApprovalText { get; set; }
    public string? ExpectedPlanSha256 { get; set; }
    public long? ExpectedRevision { get; set; }
}
