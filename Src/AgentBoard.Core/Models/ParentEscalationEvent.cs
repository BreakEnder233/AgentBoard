namespace AgentBoard.Core.Models;

/// <summary>子工单或孤儿工单触发的协调者升级/唤醒事件，用于通知事件总线自动唤醒协调者会话进行裁决。</summary>
public sealed class ParentEscalationEvent
{
    /// <summary>父工单 ID；约定 <c>0</c> 表示无父单（孤儿工单，回退唤醒发起会话）。</summary>
    public long ParentTaskId { get; init; }
    public bool HasParentTask => ParentTaskId > 0;
    public long ChildTaskId { get; init; }
    public string ChildTaskTitle { get; init; } = string.Empty;
    public string EscalationKind { get; init; } = "Notice";
    public string Summary { get; init; } = string.Empty;
    public long? PendingScopeRevisionId { get; init; }
    public IReadOnlyList<string> RequestedPaths { get; init; } = [];
    public string? Reason { get; init; }
    public string? StepId { get; init; }
    public string? RunId { get; init; }
    public string? ArtifactPath { get; init; }
    public string? FaultKind { get; init; }
    public IReadOnlyList<string> AddedPaths { get; init; } = [];
    public string? ApprovalMode { get; init; }
    public string? EventGroup { get; init; }
    public string? CorrelationId { get; init; }
}
