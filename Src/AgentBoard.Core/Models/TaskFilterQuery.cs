using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

public sealed class TaskFilterQuery
{
    public Enum_TaskStatus? Status { get; set; }
    public bool ActiveOnly { get; set; }
    public DateTimeOffset? FromUtc { get; set; }
    public DateTimeOffset? ToUtc { get; set; }
    public bool FilterTerminalOnly { get; set; } = true;
    public string? SearchText { get; set; }
    public List<long>? TagIds { get; set; }
    public bool IncludeChildTags { get; set; } = true;
    public long? ParentTaskId { get; set; }
    public bool IncludeArchived { get; set; }
    public bool ArchivedOnly { get; set; }
    public int? Limit { get; set; }
    public int? Offset { get; set; }
}
