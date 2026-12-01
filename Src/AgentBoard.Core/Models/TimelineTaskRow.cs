using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

public sealed class TimelineTaskRow
{
    public long TaskId { get; set; }
    public long? ParentTaskId { get; set; }
    public string Title { get; set; } = string.Empty;
    public Enum_TaskStatus CurrentStatus { get; set; }
    public string Model { get; set; } = string.Empty;
    public List<long> TagIds { get; set; } = [];
    public DateTimeOffset CreatedAtUtc { get; set; }
    public DateTimeOffset? CompletedAtUtc { get; set; }
    public IReadOnlyList<TaskStageSpan> Spans { get; set; } = [];
}
