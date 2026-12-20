namespace AgentBoard.Core.Models;

/// <summary>
/// 休眠操作中单个已挂起托管工单的明细条目。
/// </summary>
public sealed class HibernateSuspendedTaskItem
{
    public string RepoId { get; set; } = string.Empty;
    public string RepoName { get; set; } = string.Empty;
    public long TaskId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string AdapterName { get; set; } = string.Empty;
    public string? SessionId { get; set; }
    public string PreviousStatus { get; set; } = string.Empty;
    public string ExecutionMode { get; set; } = string.Empty;
    public string VcsKind { get; set; } = string.Empty;
    public string? WorktreePath { get; set; }
    public string? BranchName { get; set; }
    public bool SessionInterrupted { get; set; }
    public bool ManualStopRequired { get; set; }
    public string? Note { get; set; }
}

/// <summary>
/// 休眠排空超时后仍在执行原子写回的合并条目（绝不强杀，安全关机标志将置为 false）。
/// </summary>
public sealed class HibernatePendingMergeItem
{
    public string RepoId { get; set; } = string.Empty;
    public string RepoName { get; set; } = string.Empty;
    public long TaskId { get; set; }
    public string? Title { get; set; }
    public string Message { get; set; } = string.Empty;
}

/// <summary>
/// 不支持无归档中断的运行环境（如 Antigravity）需要人工停止推理的会话清单。
/// </summary>
public sealed class HibernateManualStopItem
{
    public string RepoId { get; set; } = string.Empty;
    public string RepoName { get; set; } = string.Empty;
    public long TaskId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string AdapterName { get; set; } = string.Empty;
    public string? SessionId { get; set; }
    public string? SessionOpenHint { get; set; }
    public string Reason { get; set; } = string.Empty;
}

/// <summary>
/// 全局或单仓休眠执行报告。
/// </summary>
public sealed class HibernateOperationReport
{
    public bool SafeToShutdown { get; set; }
    public bool HibernateActive { get; set; }
    public string Scope { get; set; } = "all";
    public string? RepoId { get; set; }
    public string Reason { get; set; } = string.Empty;
    public string TriggeredBy { get; set; } = string.Empty;
    public DateTimeOffset CompletedAtUtc { get; set; } = DateTimeOffset.UtcNow;
    public int PausedRepoCount { get; set; }
    public int SuspendedTaskCount { get; set; }
    public int CancelledTestRunCount { get; set; }
    public int DrainedMergeCount { get; set; }
    public List<HibernateSuspendedTaskItem> SuspendedTasks { get; set; } = [];
    public List<HibernatePendingMergeItem> PendingMerges { get; set; } = [];
    public List<HibernateManualStopItem> ManualStopRequired { get; set; } = [];
    public List<string> Errors { get; set; } = [];
}

/// <summary>
/// 休眠恢复中单个工单的恢复结果条目。
/// </summary>
public sealed class ResumeTaskResultItem
{
    public string RepoId { get; set; } = string.Empty;
    public string RepoName { get; set; } = string.Empty;
    public long TaskId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string AdapterName { get; set; } = string.Empty;
    public string? SessionId { get; set; }
    public string Mode { get; set; } = string.Empty;
    public string? Note { get; set; }
}

/// <summary>
/// 全局或单仓休眠恢复执行报告。
/// </summary>
public sealed class ResumeOperationReport
{
    public string Scope { get; set; } = "all";
    public string? RepoId { get; set; }
    public string Reason { get; set; } = string.Empty;
    public string TriggeredBy { get; set; } = string.Empty;
    public DateTimeOffset CompletedAtUtc { get; set; } = DateTimeOffset.UtcNow;
    public int ResumedRepoCount { get; set; }
    public int ResumedInPlaceCount { get; set; }
    public int ResumedFreshSessionCount { get; set; }
    public int DeferredByConcurrencyCount { get; set; }
    public List<ResumeTaskResultItem> ResumedTasks { get; set; } = [];
    public List<string> Errors { get; set; } = [];
}

/// <summary>
/// 单个仓库当前的休眠与活跃执行状态摘要。
/// </summary>
public sealed class HibernateRepoStatusItem
{
    public string RepoId { get; set; } = string.Empty;
    public string RepoName { get; set; } = string.Empty;
    public string VcsKind { get; set; } = string.Empty;
    public bool HibernateActive { get; set; }
    public bool DispatchPaused { get; set; }
    public bool QueuesPaused { get; set; }
    public int UserPausedTaskCount { get; set; }
    public int RunningTaskCount { get; set; }
    public long? ActiveMergeTaskId { get; set; }
    public int ActiveTestCount { get; set; }
}

/// <summary>
/// 全局或单仓休眠状态快照。
/// </summary>
public sealed class HibernateStatusSnapshot
{
    public string Scope { get; set; } = "all";
    public bool HibernateActive { get; set; }
    public bool AllReposHibernated { get; set; }
    public int TotalRepoCount { get; set; }
    public int HibernatedRepoCount { get; set; }
    public int UserPausedTaskCount { get; set; }
    public int RunningTaskCount { get; set; }
    public int ActiveMergeCount { get; set; }
    public int ActiveTestCount { get; set; }
    public bool SafeToShutdown { get; set; }
    public List<HibernateRepoStatusItem> Repositories { get; set; } = [];
    public List<HibernatePendingMergeItem> PendingMerges { get; set; } = [];
    public List<HibernateManualStopItem> ManualStopRequired { get; set; } = [];
    public HibernateOperationReport? LastSuspendReport { get; set; }
    public ResumeOperationReport? LastResumeReport { get; set; }
}
