using AgentBoard.Core.Models;

namespace AgentBoard.Server.Services;

public sealed class TaskArchiveResult
{
    public required TaskItem Task { get; init; }
    public bool SessionArchived { get; init; }
    public bool SessionSyncPending { get; init; }
    public int ArchivedSessionCount { get; init; }
    public int TotalSessionCount { get; init; }
    public IReadOnlyList<string> ArchivedSessionIds { get; init; } = [];
    public int ArchivedTaskCount { get; init; } = 1;
    public IReadOnlyList<long> ArchivedTaskIds { get; init; } = [];
    public string Message { get; init; } = string.Empty;
}
