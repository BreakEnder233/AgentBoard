using AgentBoard.Core.Enums;
using AgentBoard.Core.Vcs;

namespace AgentBoard.Core.Models;

public sealed class TaskRoundRecord
{
    public long Id { get; set; }
    public long TaskId { get; set; }
    public int RoundNumber { get; set; }
    public string TriggerEvent { get; set; } = string.Empty;
    public int PlanVersion { get; set; }
    public int ScopeRevision { get; set; }
    public string? CandidateFingerprint { get; set; }
    public string? SubmittedBaselineId { get; set; }
    public Dictionary<string, VcsFileEntry> SubmittedCandidateFiles { get; set; } = new(StringComparer.OrdinalIgnoreCase);
    public int OutOfScopeCount { get; set; }
    public Enum_ReviewVerdict ReviewVerdict { get; set; } = Enum_ReviewVerdict.None;
    public string? TestRunId { get; set; }
    public string? TestStatus { get; set; }
    public string? DeliveredRef { get; set; }
    public List<string> Unresolved { get; set; } = [];
    public DateTimeOffset OpenedAtUtc { get; set; }
    public DateTimeOffset? ClosedAtUtc { get; set; }
}
