using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

/// <summary>
/// 附挂在 board_get_task 中的紧凑治理摘要（固定仅含少量标量，避免上下文膨胀）。
/// </summary>
public sealed class TaskGovernanceSummary
{
    public long TaskRevision { get; set; } = 1;
    public int PlanVersion { get; set; }
    public string? PlanSha256 { get; set; }
    public int ScopeRevision { get; set; }
    public int AllowedScopeCount { get; set; }
    public int ExcludedScopeCount { get; set; }
    public int PendingExpandCount { get; set; }
    public Enum_ReviewVerdict LatestReviewVerdict { get; set; } = Enum_ReviewVerdict.None;
    public string? LatestReviewReviewer { get; set; }
    public string? LatestReviewReviewerRole { get; set; }
    public bool LatestReviewIsIndependent { get; set; }
    public string? LatestReviewReportPath { get; set; }
    public bool LatestReviewStale { get; set; }
    public bool DeliveredByteVerified { get; set; }
    public bool RequireParentAuditRound { get; set; }
    public int ParentAuditRoundCount { get; set; }
    public Enum_ReviewVerdict LatestParentAuditVerdict { get; set; } = Enum_ReviewVerdict.None;
    public string? LatestParentAuditorId { get; set; }
    public string? LatestParentAuditReportPath { get; set; }
    public string? LatestParentAuditCommitHash { get; set; }
    public int LatestParentAuditBlockingCount { get; set; }
    public List<string> LatestParentAuditFindings { get; set; } = [];
    public bool ParentAuditStale { get; set; }
}

public sealed class TaskGovernanceDetail
{
    public long TaskId { get; set; }
    public long TaskRevision { get; set; } = 1;
    public Enum_ScopeEnforcementMode ScopeEnforcement { get; set; }
    public Enum_ReviewPolicy ReviewPolicy { get; set; }
    public bool AllowAgentSelfExpandScope { get; set; }
    public TaskPlanVersion? LatestPlanVersion { get; set; }
    public IReadOnlyList<TaskPlanVersion> PlanVersions { get; set; } = [];
    public List<string> CumulativeAllowedScopes { get; set; } = [];
    public List<string> ExcludedScopes { get; set; } = [];
    public IReadOnlyList<TaskScopeRevision> ScopeRevisions { get; set; } = [];
    public TaskReviewRecord? LatestReview { get; set; }
    public IReadOnlyList<TaskReviewRecord> Reviews { get; set; } = [];
    public TaskDeliveredChangeSet? LatestDelivery { get; set; }
    public IReadOnlyList<TaskRoundRecord> Rounds { get; set; } = [];
    public bool RequireParentAuditRound { get; set; } = true;
    public TaskParentAuditRound? LatestParentAudit { get; set; }
    public IReadOnlyList<TaskParentAuditRound> ParentAuditRounds { get; set; } = [];
    public bool ParentAuditSatisfied { get; set; }
    public bool ParentAuditStale { get; set; }
}

public sealed class TaskScaleWaiver
{
    public long Id { get; set; }
    public long TaskId { get; set; }
    public string? CandidateFingerprint { get; set; }
    public int? MaxAddedTestMethods { get; set; }
    public int? MaxAddedTestLines { get; set; }
    public int? MaxTotalAddedTestFiles { get; set; }
    public bool AllowUnbounded { get; set; }
    public string Reason { get; set; } = string.Empty;
    public string GrantedBy { get; set; } = "user";
    public DateTimeOffset GrantedAtUtc { get; set; }
}
