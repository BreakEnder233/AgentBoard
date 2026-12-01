using AgentBoard.Core.Constants;

namespace AgentBoard.Core.Models;

public sealed class AttachSessionTaskRequest
{
    public string SessionId { get; set; } = string.Empty;
    public string? Title { get; set; }
    public string Description { get; set; } = string.Empty;
    public int Priority { get; set; } = BoardCoreConsts.DEFAULT_PRIORITY;
    public string? AdapterName { get; set; }
    public bool AutoCompleteOnIdlePush { get; set; }
}
