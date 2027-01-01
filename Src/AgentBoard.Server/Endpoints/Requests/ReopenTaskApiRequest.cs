namespace AgentBoard.Server.Endpoints.Requests;

public sealed class ReopenTaskApiRequest
{
    public string? Reason { get; set; }
    public bool? ResumePreviousSession { get; set; }
    public long? FromTaskId { get; set; }
    public long? ExpectedRevision { get; set; }
}
