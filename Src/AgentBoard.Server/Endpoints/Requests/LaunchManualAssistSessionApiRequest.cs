namespace AgentBoard.Server.Endpoints.Requests;

public sealed class LaunchManualAssistSessionApiRequest
{
    public string? Instruction { get; set; }
    public string? AdapterName { get; set; }
    public string? Model { get; set; }
}
