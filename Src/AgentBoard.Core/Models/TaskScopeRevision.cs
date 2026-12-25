using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

public sealed class TaskScopeRevision
{
    public long Id { get; set; }
    public long TaskId { get; set; }
    public int Revision { get; set; }
    public long? PlanVersionId { get; set; }
    public List<string> AddedPaths { get; set; } = [];
    public List<string> CumulativePaths { get; set; } = [];
    public string ApprovedBy { get; set; } = string.Empty;
    public string ApprovalSource { get; set; } = string.Empty;
    public string? ApprovalText { get; set; }
    public string? Reason { get; set; }
    public Enum_ScopeRevisionStatus Status { get; set; } = Enum_ScopeRevisionStatus.Approved;
    public bool IsExcludedOverride { get; set; }
    public DateTimeOffset CreatedAtUtc { get; set; }
}
