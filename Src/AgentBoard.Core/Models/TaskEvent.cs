using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

public sealed class TaskEvent
{
    public long Id { get; set; }
    public long TaskId { get; set; }
    public Enum_EventKind Kind { get; set; }
    public string Message { get; set; } = string.Empty;
    public string? Detail { get; set; }
    public DateTimeOffset CreatedAtUtc { get; set; }
}
