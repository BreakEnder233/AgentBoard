using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Storage;

public interface ITaskRepository
{
    void Initialize();
    IReadOnlyList<TaskItem> GetAllTasks();
    TaskItem? GetTask(long taskId);
    IReadOnlyList<TaskEvent> GetTaskEvents(long taskId, int limit);
    long InsertTask(TaskItem item);
    void UpdateTask(TaskItem item);
    void ReplaceDependencies(long taskId, IReadOnlyList<long> dependencyIds);
    void RemoveDependencyEdge(long taskId, long dependsOnTaskId);
    void AppendEvent(long taskId, Enum_EventKind kind, string message, string? detail = null);
    void ExecuteInTransaction(Action action);
}
