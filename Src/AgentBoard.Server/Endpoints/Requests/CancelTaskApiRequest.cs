using AgentBoard.Core.Enums;

namespace AgentBoard.Server.Endpoints.Requests;

public sealed class CancelTaskApiRequest
{
    public Enum_CancelCascadePolicy CascadePolicy { get; set; } = Enum_CancelCascadePolicy.KeepDependentsBlocked;
    public bool CleanupWorktree { get; set; }
    public string? Reason { get; set; }
    public string? CallerSessionId { get; set; }
}
