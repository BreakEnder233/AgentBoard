using AgentBoard.Core.Models;

namespace AgentBoard.Server.Services;

public sealed class CollaborationWakeSignal
{
    public string Outcome { get; set; } = string.Empty;
    public long CallerTaskId { get; set; }
    public string Reason { get; set; } = string.Empty;
    public DateTimeOffset WokenAtUtc { get; set; } = DateTimeOffset.UtcNow;
    public IReadOnlyList<CollaborationWaitTargetSummary> Targets { get; set; } = [];
    public IReadOnlyList<TaskMessage> UnreadMessages { get; set; } = [];
}
