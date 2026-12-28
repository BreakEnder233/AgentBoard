using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Storage;

/// <summary>
/// Dynamic Recipe 冷表持久化记录（与热表 Tasks/TaskItem 物理分离，避免膨胀 BoardSnapshot 与 GetAllTasks）。
/// </summary>
public sealed record TaskWorkflowRecipeRecord(
    long TaskId,
    string RecipeJson,
    string CompiledGraphJson,
    string CompiledSha256,
    DateTimeOffset UpdatedAtUtc);

public interface ITaskRepository
{
    void Initialize();
    IReadOnlyList<TaskItem> GetAllTasks();
    TaskItem? GetTask(long taskId);
    IReadOnlyList<TaskEvent> GetTaskEvents(long taskId, int limit);
    long InsertTask(TaskItem item);
    void UpdateTask(TaskItem item);
    long GetTaskRevision(long taskId);
    void EnsureTaskRevision(long taskId, long expectedRevision, string? reason = null);
    long BumpTaskRevision(long taskId, long? expectedRevision = null, string? reason = null);
    void ReplaceDependencies(long taskId, IReadOnlyList<long> dependencyIds);
    void ReplaceTaskTags(long taskId, IReadOnlyList<long> tagIds);
    void RemoveDependencyEdge(long taskId, long dependsOnTaskId);
    void AppendEvent(long taskId, Enum_EventKind kind, string message, string? detail = null);
    void RecordStageTransition(long taskId, Enum_TaskStatus? newStatus, DateTimeOffset atUtc, string? note = null);
    void ExecuteInTransaction(Action action);

    TaskWorkflowRecipeRecord? GetTaskWorkflowRecipe(long taskId);
    void UpsertTaskWorkflowRecipe(TaskWorkflowRecipeRecord recipe);
    void DeleteTaskWorkflowRecipe(long taskId);
}
