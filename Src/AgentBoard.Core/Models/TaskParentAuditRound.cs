using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

/// <summary>
/// 父工单收尾前的独立子代理审计轮次记录。
/// </summary>
public sealed class TaskParentAuditRound
{
    public long Id { get; set; }
    public long TaskId { get; set; }
    public int RoundNumber { get; set; }
    public string AuditorId { get; set; } = string.Empty;
    public string AuditorRole { get; set; } = "independent_subagent";
    public string AggregateFingerprint { get; set; } = string.Empty;
    public string? ParentCandidateFingerprint { get; set; }
    public string? AuditedCommitHash { get; set; }
    public int BlockingFindingsCount { get; set; }
    public Enum_ReviewVerdict Verdict { get; set; } = Enum_ReviewVerdict.None;
    public string? Summary { get; set; }
    public List<string> Findings { get; set; } = [];
    public string? ReportPath { get; set; }
    public string? ReportSha256 { get; set; }
    public DateTimeOffset AuditedAtUtc { get; set; }
}
