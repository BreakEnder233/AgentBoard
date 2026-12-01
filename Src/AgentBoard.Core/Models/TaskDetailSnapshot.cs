namespace AgentBoard.Core.Models;

public sealed class TaskDetailSnapshot
{
    public required TaskItem Task { get; init; }
    public required IReadOnlyList<PrerequisiteHandoff> Prerequisites { get; init; }
    public required IReadOnlyList<TaskItem> Dependents { get; init; }
    public required IReadOnlyList<TaskEvent> Events { get; init; }
}
