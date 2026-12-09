using AgentBoard.Core.Enums;
using AgentBoard.Core.Vcs;

namespace AgentBoard.Core.Models;

public sealed class TaskReviewRecord
{
    public long Id { get; set; }
    public long TaskId { get; set; }
    public int ScopeRevision { get; set; }
    public string? BaseRef { get; set; }
    public string CandidateFingerprint { get; set; } = string.Empty;
    public Dictionary<string, VcsFileEntry> CandidateFiles { get; set; } = new(StringComparer.OrdinalIgnoreCase);
    public string? PlanSha256 { get; set; }
    public Enum_ReviewVerdict Verdict { get; set; } = Enum_ReviewVerdict.None;
    public string? ReportPath { get; set; }
    public string? ReportSha256 { get; set; }
    public string Reviewer { get; set; } = string.Empty;
    public string ReviewerRole { get; set; } = "agent";
    public List<string> Findings { get; set; } = [];
    public DateTimeOffset ReviewedAtUtc { get; set; }
}
