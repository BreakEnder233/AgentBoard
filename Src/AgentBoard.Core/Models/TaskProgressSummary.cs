namespace AgentBoard.Core.Models;

public sealed class TaskProgressSummary
{
    public long TaskId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Status { get; set; } = string.Empty;
    public int PlanVersion { get; set; }
    public int ScopeRevision { get; set; }
    public string ScopeStatus { get; set; } = "unscoped";
    public int OutOfScopeCount { get; set; }
    public int ExcludedCount { get; set; }
    public string ReviewStatus { get; set; } = "none";
    public string VerifyStatus { get; set; } = "none";
    public string DeliveryStatus { get; set; } = "pending";
    public List<string> Unresolved { get; set; } = [];
    public string NextAction { get; set; } = string.Empty;
    public ProgressSubtaskRollup? SubtaskRollup { get; set; }
    public List<string> SampleOutOfScope { get; set; } = [];
    public List<string> RecentEvents { get; set; } = [];
    public bool Truncated { get; set; }
    public int OmittedEventsCount { get; set; }
    public List<string> Pointers { get; set; } = [];
}

public sealed class ProgressSubtaskRollup
{
    public int Total { get; set; }
    public int Done { get; set; }
    public int Running { get; set; }
    public int Queued { get; set; }
    public int Blocked { get; set; }
    public int Failed { get; set; }
    public int PlanReady { get; set; }
    public int Other { get; set; }
    public List<ProgressAttentionSubtask> AttentionItems { get; set; } = [];
}

public sealed class ProgressAttentionSubtask
{
    public long TaskId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Status { get; set; } = string.Empty;
    public string? Issue { get; set; }
}
