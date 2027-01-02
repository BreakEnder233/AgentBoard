using System.Text.Json.Serialization;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Models;

public sealed class TaskItem
{
    public long Id { get; set; }
    public long Revision { get; set; } = 1;
    public long? ParentTaskId { get; set; }
    public long? ScheduledTaskId { get; set; }
    public string? ScheduledIssueKey { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public int Priority { get; set; } = BoardCoreConsts.DEFAULT_PRIORITY;
    public Enum_ExecutionMode ExecutionMode { get; set; } = Enum_ExecutionMode.AutoImplement;
    public string? WorkflowId { get; set; }
    public Dictionary<string, string>? WorkflowInputs { get; set; }
    public string? WorkflowRunId { get; set; }
    public bool HasWorkflowRecipe { get; set; }
    public string? CompiledRecipeSha256 { get; set; }
    public Enum_SessionDispatchMode DispatchMode { get; set; } = Enum_SessionDispatchMode.CreateNewSession;
    public Enum_TaskStatus Status { get; set; } = Enum_TaskStatus.Draft;
    public bool AutoMerge { get; set; } = true;
    public string AdapterName { get; set; } = BoardCoreConsts.DEFAULT_ADAPTER_NAME;
    public string Model { get; set; } = BoardCoreConsts.DEFAULT_MODEL_NAME;
    public string? ModelSource { get; set; }
    public string VerifyPreset { get; set; } = BoardCoreConsts.VERIFY_PRESET_DEFAULT;
    public int? ReviewTimeoutSeconds { get; set; }
    public string? SessionId { get; set; }
    public string? SessionTitle { get; set; }
    public string? CreatorSessionId { get; set; }
    public string? CreatorAdapterName { get; set; }
    [JsonIgnore]
    public string? OrchestratorTokenHash { get; set; }
    public bool SessionLaunchedReadOnly { get; set; }
    public List<string> SessionIds { get; set; } = [];
    public List<TaskSessionRecord> SessionRecords { get; set; } = [];
    public string? BranchName { get; set; }
    public string? BaseBranchOverride { get; set; }
    public string? WorktreePath { get; set; }
    public string? PlanSummary { get; set; }
    public string? PlanDocPath { get; set; }
    public bool RequireWalkthrough { get; set; }
    public string? WalkthroughDocPath { get; set; }
    public string? CompletionSummary { get; set; }
    public string? MergedCommitHash { get; set; }
    public string? DeliveredBranchHash { get; set; }
    public string? BaselineCommitHash { get; set; }
    public bool AutoCompleteOnIdlePush { get; set; }
    public string? LastError { get; set; }
    public int RetryCount { get; set; }
    public string? LastMergeConflictBaseHash { get; set; }
    public int UpstreamConflictRetryCount { get; set; }
    public List<long> DependencyIds { get; set; } = [];
    public List<long> TagIds { get; set; } = [];
    public List<string> ContextRefs { get; set; } = [];
    public List<string> ExcludedScopes { get; set; } = [];
    public List<string> AllowedScopes { get; set; } = [];
    public bool ScopeConfigCorrupted { get; set; }
    public string? ScopeCorruptionError { get; set; }
    public List<string> ChangedFiles { get; set; } = [];
    public int CurrentPlanVersion { get; set; }
    public string? CurrentPlanSha256 { get; set; }
    public int CurrentScopeRevision { get; set; }
    public Enum_ReviewVerdict LatestReviewVerdict { get; set; } = Enum_ReviewVerdict.None;
    public string? LatestReviewCandidateHash { get; set; }
    public DateTimeOffset? WaitingSinceUtc { get; set; }
    public DateTimeOffset? WaitTimeoutAtUtc { get; set; }
    public List<long> WaitingForTaskIds { get; set; } = [];
    public Enum_WaitMode WaitMode { get; set; } = Enum_WaitMode.All;
    public Enum_WaitKind WaitKind { get; set; } = Enum_WaitKind.None;
    public Enum_TaskStatus? WaitResumeStatus { get; set; }
    public string? WaitReason { get; set; }
    public DateTimeOffset CreatedAtUtc { get; set; }
    public DateTimeOffset UpdatedAtUtc { get; set; }
    public DateTimeOffset? CompletedAtUtc { get; set; }
    public bool IsArchived { get; set; }
    public DateTimeOffset? ArchivedAtUtc { get; set; }
    public int ReopenCount { get; set; }
    public string? ReopenReason { get; set; }
    public string? ReopenResumeSessionId { get; set; }
    public List<string> PreviousMergedCommits { get; set; } = [];
}
