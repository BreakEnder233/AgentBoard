namespace AgentBoard.Server.Endpoints.Requests;

public sealed class RequeueTaskApiRequest
{
    public string? Reason { get; set; }
}
