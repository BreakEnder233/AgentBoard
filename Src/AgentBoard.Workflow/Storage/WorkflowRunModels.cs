using System.Text.Json.Serialization;
using AgentBoard.Core.Enums;
using AgentBoard.Workflow.Dsl;

namespace AgentBoard.Workflow.Storage;

public enum WorkflowCarrierKind
{
    SessionLocal = 0,
    TaskBound = 1,
    Delegated = 2
}

public enum WorkflowRunStatus
{
    Running = 0,
    WaitingApproval = 1,
    WaitingVerify = 2,
    WaitingMerge = 3,
    Completed = 4,
    Failed = 5,
    Escalated = 6,
    Cancelled = 7
}

public enum WorkflowStepExecutionStatus
{
    Pending = 0,
    Running = 1,
    WaitingApproval = 2,
    WaitingVerify = 3,
    WaitingMerge = 4,
    Completed = 5,
    Failed = 6,
    Skipped = 7,
    Cancelled = 8
}

public sealed class WorkflowActiveParallelBranch
{
    public string BranchId { get; set; } = string.Empty;
    public string CompiledBranchId { get; set; } = string.Empty;
    public string ExecutionId { get; set; } = string.Empty;
    public string StepToken { get; set; } = string.Empty;
    public WorkflowStepExecutionStatus Status { get; set; } = WorkflowStepExecutionStatus.Running;
    public string? SessionId { get; set; }
    public string? AdapterName { get; set; }
    public string? Model { get; set; }
    public string? Verdict { get; set; }
    public string? Error { get; set; }
    public DateTimeOffset StartedAtUtc { get; set; }
    public DateTimeOffset? EndedAtUtc { get; set; }

    public bool IsTerminal => Status is WorkflowStepExecutionStatus.Completed
        or WorkflowStepExecutionStatus.Failed
        or WorkflowStepExecutionStatus.Skipped
        or WorkflowStepExecutionStatus.Cancelled;
}

public sealed class WorkflowSessionSlot
{
    public string SlotKey { get; set; } = string.Empty;
    public string SessionId { get; set; } = string.Empty;
    public string AdapterName { get; set; } = string.Empty;
    public string WorkingDir { get; set; } = string.Empty;
    public WorkflowWorkspaceMode WorkspaceMode { get; set; }
    public string Model { get; set; } = string.Empty;
    public int TurnCount { get; set; } = 1;
    public string? StablePrefixSha256 { get; set; }
    public bool IsReviewRole { get; set; }
    public string? SubflowDomainId { get; set; }
    public DateTimeOffset CreatedAtUtc { get; set; }
    public DateTimeOffset LastUsedAtUtc { get; set; }
}

public sealed class WorkflowReviewBranchState
{
    public string CompiledBranchId { get; set; } = string.Empty;
    public string? SubflowDomainId { get; set; }
    public int RoundIndex { get; set; } = 1;
    public int LastGlobalAttempt { get; set; }
    public int CarriedForwardInParallelAttempt { get; set; }
    public bool Passed { get; set; }
    public string? Verdict { get; set; }
    public string? SessionId { get; set; }
    public string? ArtifactPath { get; set; }
    public string? CandidateFingerprint { get; set; }
}

public sealed class WorkflowRunRecord
{
    public string RunId { get; set; } = string.Empty;
    public WorkflowCarrierKind CarrierKind { get; set; }
    public long? TaskId { get; set; }
    public string? RepoId { get; set; }
    public string WorkflowId { get; set; } = string.Empty;
    public string WorkflowName { get; set; } = string.Empty;
    public string WorkflowSourceSha256 { get; set; } = string.Empty;
    public string CompiledGraphJson { get; set; } = string.Empty;
    public int GraphVersion { get; set; } = 1;
    public string? SpliceHistoryJson { get; set; }
    public string InputsJson { get; set; } = "{}";
    public WorkflowRunStatus Status { get; set; } = WorkflowRunStatus.Running;
    public string? CurrentStepId { get; set; }
    public string? CurrentExecutionId { get; set; }
    public string? ActiveSubflowDomainId { get; set; }
    public string? CurrentStepToken { get; set; }
    public string? ApprovalNonce { get; set; }
    public int TotalStepsExecuted { get; set; }
    public Dictionary<string, int> StepGlobalAttempts { get; set; } = new(StringComparer.Ordinal);
    public Dictionary<string, int> StepDomainAttempts { get; set; } = new(StringComparer.Ordinal);
    public Dictionary<string, int> LoopDomainIterations { get; set; } = new(StringComparer.Ordinal);
    public Dictionary<string, WorkflowStepOutput> StepOutputs { get; set; } = new(StringComparer.Ordinal);
    public List<WorkflowActiveParallelBranch> ActiveParallelBranches { get; set; } = [];
    public Dictionary<string, WorkflowSessionSlot> SessionSlots { get; set; } = new(StringComparer.Ordinal);
    public Dictionary<string, string> ReviewCheckpoints { get; set; } = new(StringComparer.Ordinal);
    [JsonIgnore]
    public Dictionary<string, string> ReviewDomainCheckpoints
    {
        get => ReviewCheckpoints;
        set => ReviewCheckpoints = value ?? new Dictionary<string, string>(StringComparer.Ordinal);
    }
    public Dictionary<string, WorkflowReviewBranchState> ReviewBranchStates { get; set; } = new(StringComparer.Ordinal);
    public long TotalInputTokens { get; set; }
    public long TotalOutputTokens { get; set; }
    public long TotalCachedTokens { get; set; }
    public decimal TotalEstimatedCostUsd { get; set; }
    public bool BudgetExceededTriggered { get; set; }
    public int CurrentRound { get; set; } = 1;
    public string? RoundStartCheckpointId { get; set; }
    public string? LastCheckpointId { get; set; }
    public string? StorageDirPath { get; set; }
    public string? SessionId { get; set; }
    public string? AdapterName { get; set; }
    public string? Model { get; set; }
    public string? CreatorSessionId { get; set; }
    public string? CreatorAdapterName { get; set; }
    [JsonIgnore]
    public string? OrchestratorTokenHash { get; set; }
    public string? LastError { get; set; }
    public string? OutcomeSummary { get; set; }
    public string? ParentRunId { get; set; }
    public string? RootRunId { get; set; }
    public int DelegationDepth { get; set; }
    public long? AllocatedMaxTokens { get; set; }
    public decimal? AllocatedMaxCostUsd { get; set; }
    public string? EffectiveDispatchMode { get; set; }
    public string? IsolationGuarantee { get; set; }
    public DateTimeOffset CreatedAtUtc { get; set; }
    public DateTimeOffset UpdatedAtUtc { get; set; }
    public DateTimeOffset? CompletedAtUtc { get; set; }

    public bool IsTerminal => Status is WorkflowRunStatus.Completed
        or WorkflowRunStatus.Failed
        or WorkflowRunStatus.Escalated
        or WorkflowRunStatus.Cancelled;
}

public sealed class WorkflowStepExecutionRecord
{
    public string ExecutionId { get; set; } = string.Empty;
    public string RunId { get; set; } = string.Empty;
    public int Sequence { get; set; }
    public string StepId { get; set; } = string.Empty;
    public WorkflowStepKind StepKind { get; set; }
    public string? SubflowInstanceId { get; set; }
    public string? SubflowDomainId { get; set; }
    public string? ParentExecutionId { get; set; }
    public string? ParallelBranchId { get; set; }
    public int RoundIndex { get; set; } = 1;
    public int GlobalAttempt { get; set; }
    public int LoopIteration { get; set; }
    public string StepToken { get; set; } = string.Empty;
    public WorkflowStepExecutionStatus Status { get; set; }
    public string? SessionId { get; set; }
    public string? AdapterName { get; set; }
    public string? Model { get; set; }
    public string? TestRunId { get; set; }
    public string? CandidateFingerprint { get; set; }
    public string? Verdict { get; set; }
    public string? NextStepId { get; set; }
    public string? TransitionEdgeKind { get; set; }
    public WorkflowStepOutput? Output { get; set; }
    public string? MetricsJson { get; set; }
    public string? BeforeCheckpointId { get; set; }
    public string? AfterCheckpointId { get; set; }
    public string? Error { get; set; }
    public long InputTokens { get; set; }
    public long OutputTokens { get; set; }
    public long CachedTokens { get; set; }
    public decimal EstimatedCostUsd { get; set; }
    public string? UsageSource { get; set; }
    public int AdvanceRejectionCount { get; set; }
    public Enum_ReworkCauseKind ReworkCauseKind { get; set; } = Enum_ReworkCauseKind.Unknown;
    public Enum_CauseConfidence ReworkCauseConfidence { get; set; } = Enum_CauseConfidence.Unknown;
    public string? ReworkCauseNote { get; set; }
    public bool FlakyAutoRetried { get; set; }
    public DateTimeOffset? IdleNudgedAtUtc { get; set; }
    public DateTimeOffset? IdleEscalatedAtUtc { get; set; }
    public DateTimeOffset StartedAtUtc { get; set; }
    public DateTimeOffset? EndedAtUtc { get; set; }
}

/// <summary>
/// 运行期热插桩审计历史条目（序列化存入 <see cref="WorkflowRunRecord.SpliceHistoryJson"/>）。
/// </summary>
public sealed class WorkflowSpliceHistoryEntry
{
    public string SpliceId { get; set; } = string.Empty;
    public int GraphVersionBefore { get; set; }
    public int GraphVersionAfter { get; set; }
    public string Operation { get; set; } = string.Empty;
    public string AnchorStepId { get; set; } = string.Empty;
    public string? AnchorExit { get; set; }
    public string? AnchorBranch { get; set; }
    public bool AnchorIsSubflowDomain { get; set; }
    public string BrickRef { get; set; } = string.Empty;
    public string? DraftId { get; set; }
    public string InsertedDomainId { get; set; } = string.Empty;
    public string InsertedEntryStepId { get; set; } = string.Empty;
    public List<string> InsertedStepIds { get; set; } = [];
    public string? Reason { get; set; }
    public string? IdempotencyKey { get; set; }
    public string? Actor { get; set; }
    public DateTimeOffset CreatedAtUtc { get; set; }
}

/// <summary>
/// 独立 SQLite 幂等表 <c>WorkflowSpliceOperations</c> 记录（UNIQUE(RunId, IdempotencyKey)）。
/// </summary>
public sealed class WorkflowSpliceOperationRecord
{
    public string SpliceId { get; set; } = string.Empty;
    public string RunId { get; set; } = string.Empty;
    public int GraphVersionBefore { get; set; }
    public int GraphVersionAfter { get; set; }
    public string IdempotencyKey { get; set; } = string.Empty;
    public string RequestSha256 { get; set; } = string.Empty;
    public string ResponseJson { get; set; } = string.Empty;
    public DateTimeOffset CreatedAtUtc { get; set; }
}
