namespace AgentBoard.Core.Models;

/// <summary>子工单触发的父单升级事件，用于通知调度层自动唤醒父单设计师会话进行裁决。</summary>
public sealed class ParentEscalationEvent
{
    public long ParentTaskId { get; init; }
    public long ChildTaskId { get; init; }
    public string ChildTaskTitle { get; init; } = string.Empty;
    public string EscalationKind { get; init; } = "Notice";
    public string Summary { get; init; } = string.Empty;
    public long? PendingScopeRevisionId { get; init; }
    public IReadOnlyList<string> RequestedPaths { get; init; } = [];
    public string? Reason { get; init; }
}
