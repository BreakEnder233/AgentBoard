namespace AgentBoard.Git.Models;

public sealed class TaskCommitInspection
{
    public long TaskId { get; set; }
    public string? BranchName { get; set; }
    public string? WorktreePath { get; set; }
    public bool WorktreeExists { get; set; }
    public bool BranchExists { get; set; }
    public string? BaseRef { get; set; }
    public int AheadCount { get; set; }
    public int BehindCount { get; set; }
    public string? MergedCommitHash { get; set; }
    public string? DeliveredBranchHash { get; set; }
    public IReadOnlyList<string> DirtyFiles { get; set; } = [];
    public IReadOnlyList<TaskCommitInfo> Commits { get; set; } = [];
    public string? DiffStat { get; set; }
    public string? Note { get; set; }
    public IReadOnlyList<string> OutOfScopeFiles { get; set; } = [];
    public IReadOnlyList<string> ExcludedViolations { get; set; } = [];
    public string? CandidateFingerprint { get; set; }
}
