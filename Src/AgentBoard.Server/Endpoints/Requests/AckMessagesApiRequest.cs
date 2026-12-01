namespace AgentBoard.Server.Endpoints.Requests;

public sealed class AckMessagesApiRequest
{
    public List<long>? MessageIds { get; set; }
}
