using AgentBoard.Core.Enums;

namespace AgentBoard.Server.Endpoints.Requests;

public sealed class SubmitPlanApiRequest
{
    public string Summary { get; set; } = string.Empty;
    public string? PlanDocPath { get; set; }
    public string? PlanContent { get; set; }
    public List<string>? ProposedScopes { get; set; }
    public long? ExpectedRevision { get; set; }
}

public sealed class CheckScopeApiRequest
{
    public List<string> Paths { get; set; } = [];
}

public sealed class RequestExpandScopeApiRequest
{
    public List<string> Paths { get; set; } = [];
    public string Reason { get; set; } = string.Empty;
    public int? PlanVersion { get; set; }
    public long? ExpectedRevision { get; set; }
}

public sealed class ApproveExpandScopeApiRequest
{
    public long? PendingRevisionId { get; set; }
    public List<string>? Paths { get; set; }
    public string? Reason { get; set; }
    public string? ApprovalText { get; set; }
    public bool AllowExcludedOverride { get; set; }
    public long? ExpectedRevision { get; set; }
}

public sealed class RecordReviewApiRequest
{
    public Enum_ReviewVerdict Verdict { get; set; } = Enum_ReviewVerdict.Passed;
    public string? BaseRef { get; set; }
    public string? CandidateFingerprint { get; set; }
    public string? ReportPath { get; set; }
    public string? ReportContent { get; set; }
    public List<string>? Findings { get; set; }
    public string? Reviewer { get; set; }
}

public sealed class RecordParentAuditApiRequest
{
    public Enum_ReviewVerdict Verdict { get; set; } = Enum_ReviewVerdict.Passed;
    public string? AuditorId { get; set; }
    public string? Summary { get; set; }
    public List<string>? Findings { get; set; }
    public string? ReportPath { get; set; }
    public string? ReportContent { get; set; }
}

public sealed class ExportReportApiRequest
{
    public string? OutputPath { get; set; }
    public bool WriteWalkthroughSkeleton { get; set; }
    public string? TestSummary { get; set; }
}

public sealed class GrantScaleWaiverApiRequest
{
    public string Reason { get; set; } = string.Empty;
    public string? CandidateFingerprint { get; set; }
    public int? MaxAddedTestMethods { get; set; }
    public int? MaxAddedTestLines { get; set; }
    public int? MaxTotalAddedTestFiles { get; set; }
    public bool AllowUnbounded { get; set; }
}
