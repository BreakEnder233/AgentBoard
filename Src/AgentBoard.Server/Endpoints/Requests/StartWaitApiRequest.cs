using AgentBoard.Core.Enums;

namespace AgentBoard.Server.Endpoints.Requests;

public sealed class StartWaitApiRequest
{
    public List<long> TargetTaskIds { get; set; } = [];
    public Enum_WaitMode Mode { get; set; } = Enum_WaitMode.All;
    public int? TimeoutSeconds { get; set; }
    public string? Reason { get; set; }
}
