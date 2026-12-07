using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

public sealed class TaskMessage
{
    public long Id { get; set; }
    public long TaskId { get; set; }
    public long? FromTaskId { get; set; }
    public string? FromSessionId { get; set; }
    public Enum_MessageSenderRole SenderRole { get; set; } = Enum_MessageSenderRole.Agent;
    public Enum_MessageKind Kind { get; set; } = Enum_MessageKind.Instruction;
    public string Content { get; set; } = string.Empty;
    public List<TaskAttachment> Attachments { get; set; } = [];
    public DateTimeOffset CreatedAtUtc { get; set; }
    public DateTimeOffset? ReadAtUtc { get; set; }
    public DateTimeOffset? AckedAtUtc { get; set; }
}
