namespace AgentBoard.Server.Endpoints.Requests;

public sealed class BindWaitSessionApiRequest
{
    public string SessionId { get; set; } = string.Empty;
    public string? SessionTitle { get; set; }
    public string? AdapterName { get; set; }
}
