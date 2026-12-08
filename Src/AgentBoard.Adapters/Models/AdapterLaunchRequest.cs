using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Adapters.Models;

public sealed class AdapterLaunchRequest
{
    public required TaskItem Task { get; init; }
    public required string SessionTitle { get; init; }
    public required string Prompt { get; init; }
    public required Enum_ExecutionMode ExecutionMode { get; init; }
    public string? RepositoryRoot { get; init; }
    public string? WorktreePath { get; init; }
    public IReadOnlyList<string> Tags { get; init; } = [];
}
