using AgentBoard.Workflow.Dsl;

namespace AgentBoard.Workflow.Storage;

public enum WorkflowCarrierKind
{
    SessionLocal = 0,
    TaskBound = 1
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
    public string InputsJson { get; set; } = "{}";
    public WorkflowRunStatus Status { get; set; } = WorkflowRunStatus.Running;
    public string? CurrentStepId { get; set; }
    public string? CurrentExecutionId { get; set; }
    public string? ActiveSubflowDomainId { get; set; }
    public string? CurrentStepToken { get; set; }
    public string? ApprovalNonce { get; set; }
    public int TotalStepsExecuted { get; set; }
    public Dictionary<string, int> StepGlobalAttempts { get; set; } = new(StringComparer.Ordinal);
    public Dictionary<string, int> LoopDomainIterations { get; set; } = new(StringComparer.Ordinal);
    public Dictionary<string, WorkflowStepOutput> StepOutputs { get; set; } = new(StringComparer.Ordinal);
    public string? StorageDirPath { get; set; }
    public string? SessionId { get; set; }
    public string? AdapterName { get; set; }
    public string? Model { get; set; }
    public string? LastError { get; set; }
    public string? OutcomeSummary { get; set; }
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
    public string? Error { get; set; }
    public long InputTokens { get; set; }
    public long OutputTokens { get; set; }
    public long CachedTokens { get; set; }
    public decimal EstimatedCostUsd { get; set; }
    public string? UsageSource { get; set; }
    public int AdvanceRejectionCount { get; set; }
    public DateTimeOffset StartedAtUtc { get; set; }
    public DateTimeOffset? EndedAtUtc { get; set; }
}
