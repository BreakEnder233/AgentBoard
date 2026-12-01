using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

public sealed class TaskStageSpan
{
    public long Id { get; set; }
    public long TaskId { get; set; }
    public Enum_TaskStatus Status { get; set; }
    public DateTimeOffset StartedAtUtc { get; set; }
    public DateTimeOffset? EndedAtUtc { get; set; }
    public int Attempt { get; set; } = 1;
    public string? Note { get; set; }
}
