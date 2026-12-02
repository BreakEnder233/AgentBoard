using AgentBoard.Core.Models;

namespace AgentBoard.Server.Services;

public sealed class TaskArchiveResult
{
    public required TaskItem Task { get; init; }
    public bool SessionArchived { get; init; }
    public string Message { get; init; } = string.Empty;
}
