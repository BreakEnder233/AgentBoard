namespace AgentBoard.Server.Endpoints.Requests;

public sealed class ApprovePlanApiRequest
{
    public bool LaunchNewSession { get; set; } = true;
}
