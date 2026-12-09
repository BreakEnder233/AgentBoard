namespace AgentBoard.Core.Models;

public sealed class TaskDetailSnapshot
{
    public required TaskItem Task { get; init; }
    public TaskItem? ParentTask { get; init; }
    public ParentContextSnapshot? ParentContext { get; init; }
    public IReadOnlyList<TaskItem> Subtasks { get; init; } = [];
    public SubtaskProgressSummary? SubtaskProgress { get; init; }
    public IReadOnlyList<TagItem> Tags { get; init; } = [];
    public required IReadOnlyList<PrerequisiteHandoff> Prerequisites { get; init; }
    public required IReadOnlyList<TaskItem> Dependents { get; init; }
    public required IReadOnlyList<TaskEvent> Events { get; init; }
    public IReadOnlyList<TaskStageSpan> StageSpans { get; init; } = [];
    public IReadOnlyList<TaskMessage> Messages { get; init; } = [];
    public IReadOnlyList<TaskAttachment> Attachments { get; init; } = [];
    public string StorageDirPath { get; init; } = string.Empty;
    public IReadOnlyList<TaskStorageFileInfo> WorkspaceFiles { get; init; } = [];
    public int UnreadMessageCount { get; init; }
    public TaskGovernanceSummary? Governance { get; init; }
}
