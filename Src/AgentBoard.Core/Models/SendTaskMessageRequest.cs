using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

public sealed class SendTaskMessageRequest
{
    public long? FromTaskId { get; set; }
    public string? FromSessionId { get; set; }
    public Enum_MessageSenderRole SenderRole { get; set; } = Enum_MessageSenderRole.Agent;
    public Enum_MessageKind Kind { get; set; } = Enum_MessageKind.Instruction;
    public string Content { get; set; } = string.Empty;
    public List<string> AttachmentIds { get; set; } = [];
    public List<string> AttachmentPaths { get; set; } = [];
}
