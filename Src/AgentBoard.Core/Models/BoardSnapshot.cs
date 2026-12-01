namespace AgentBoard.Core.Models;

public sealed class BoardSnapshot
{
    public required string RepositoryName { get; init; }
    public required string RepositoryRoot { get; init; }
    public required string BaseBranch { get; init; }
    public required int MaxConcurrency { get; init; }
    public required int ActiveSlotCount { get; init; }
    public required IReadOnlyList<TaskItem> Tasks { get; init; }
    public required DateTimeOffset GeneratedAtUtc { get; init; }
}
