using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

public sealed class SessionActivityStatus
{
    public long TaskId { get; init; }
    public Enum_SessionActivityKind Kind { get; init; }
    public DateTimeOffset? LastUpdateTimeUtc { get; init; }
    public int SubagentCount { get; init; }
    public int RunningSubagentCount { get; init; }
    public string? Detail { get; init; }
}
