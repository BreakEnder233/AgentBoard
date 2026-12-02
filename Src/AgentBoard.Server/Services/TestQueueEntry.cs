using System.Text;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Server.Services;

internal sealed class TestQueueEntry
{
    private int _yieldCount;

    public string RunId { get; }
    public long TaskId { get; }
    public string TaskTitle { get; }
    public Enum_TestRunKind Kind { get; }
    public string VerifyPreset { get; }
    public string? Filter { get; }
    public string? TestTarget { get; }
    public string WorkingDirectory { get; }
    public int Priority { get; }
    public IReadOnlyList<TestRunStepSpec> Steps { get; private set; }
    public bool StepsExpanded { get; private set; }
    public DateTimeOffset EnqueuedAtUtc { get; }
    public bool IsExternalSlotLease { get; }
    public TaskCompletionSource<bool>? SlotGrantedTcs { get; }
    public TaskCompletionSource<TestRunRecord> CompletionTcs { get; } = new(TaskCreationOptions.RunContinuationsAsynchronously);

    public string SpanRunId { get; private set; }
    public int NextStepIndex { get; set; }
    public bool PreStateCaptured { get; set; }
    public bool PreClean { get; set; }
    public List<TestRunStepResult> AccumulatedStepResults { get; } = [];
    public StringBuilder LogBuffer { get; } = new();

    public Enum_TestRunStatus Status { get; private set; } = Enum_TestRunStatus.Queued;
    public DateTimeOffset? StartedAtUtc { get; private set; }
    public DateTimeOffset? CompletedAtUtc { get; private set; }
    public int TotalStepCount { get; private set; }
    public int CompletedStepCount { get; private set; }
    public int CurrentStepIndex { get; private set; }
    public string? CurrentStepCommand { get; private set; }
    public string? CommitHash { get; set; }
    public string? TreeHash { get; set; }
    public bool ReusableForMerge { get; private set; }
    public string? Summary { get; private set; }
    public string? ErrorMessage { get; private set; }
    public string? LogFilePath { get; set; }
    public IReadOnlyList<TestRunStepResult> StepResults { get; set; } = [];

    public bool IsTerminal => Status is Enum_TestRunStatus.Succeeded or Enum_TestRunStatus.Failed or Enum_TestRunStatus.Cancelled;

    public TestQueueEntry(
        string runId,
        long taskId,
        string taskTitle,
        Enum_TestRunKind kind,
        string verifyPreset,
        string? filter,
        string workingDirectory,
        int priority,
        IReadOnlyList<TestRunStepSpec> steps,
        DateTimeOffset enqueuedAtUtc,
        bool isExternalSlotLease = false,
        string? testTarget = null)
    {
        RunId = runId;
        SpanRunId = runId;
        TaskId = taskId;
        TaskTitle = taskTitle;
        Kind = kind;
        VerifyPreset = verifyPreset;
        Filter = filter;
        TestTarget = testTarget;
        WorkingDirectory = workingDirectory;
        Priority = priority;
        Steps = steps;
        TotalStepCount = steps.Count;
        EnqueuedAtUtc = enqueuedAtUtc;
        IsExternalSlotLease = isExternalSlotLease;
        if (isExternalSlotLease)
        {
            SlotGrantedTcs = new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously);
        }
    }

    public void ReplaceSteps(IReadOnlyList<TestRunStepSpec> expandedSteps)
    {
        Steps = expandedSteps;
        StepsExpanded = true;
        TotalStepCount = expandedSteps.Count;
        if (CompletedStepCount > TotalStepCount)
        {
            CompletedStepCount = TotalStepCount;
        }
    }

    public void MarkRunning()
    {
        Status = Enum_TestRunStatus.Running;
        StartedAtUtc ??= DateTimeOffset.UtcNow;
    }

    public string MarkYieldedToQueue(int nextStepIndex, string waitReason)
    {
        string previousSpanId = SpanRunId;
        _yieldCount++;
        SpanRunId = $"{RunId}#r{_yieldCount}";
        NextStepIndex = Math.Max(0, nextStepIndex);
        Status = Enum_TestRunStatus.Queued;
        CurrentStepCommand = string.IsNullOrWhiteSpace(waitReason) ? null : waitReason.Trim();
        return previousSpanId;
    }

    public void UpdateProgress(int completedSteps, int totalSteps, string? currentStepCommand)
    {
        TotalStepCount = Math.Max(0, totalSteps);
        CompletedStepCount = Math.Clamp(completedSteps, 0, Math.Max(0, TotalStepCount));
        CurrentStepIndex = TotalStepCount > 0 && CompletedStepCount < TotalStepCount
            ? CompletedStepCount + 1
            : TotalStepCount;
        CurrentStepCommand = string.IsNullOrWhiteSpace(currentStepCommand) ? null : currentStepCommand.Trim();
    }

    public void MarkCancelled(string reason)
    {
        Status = Enum_TestRunStatus.Cancelled;
        CompletedAtUtc = DateTimeOffset.UtcNow;
        CurrentStepIndex = 0;
        CurrentStepCommand = null;
        Summary = reason;
        ErrorMessage = reason;
    }

    public void MarkCompleted(Enum_TestRunStatus status, string summary, string? errorMessage, bool reusableForMerge)
    {
        Status = status;
        CompletedAtUtc = DateTimeOffset.UtcNow;
        if (status == Enum_TestRunStatus.Succeeded && TotalStepCount > 0)
        {
            CompletedStepCount = TotalStepCount;
        }
        CurrentStepIndex = 0;
        CurrentStepCommand = null;
        Summary = summary;
        ErrorMessage = errorMessage;
        ReusableForMerge = reusableForMerge;
    }

    public void SignalCompleted()
    {
        CompletionTcs.TrySetResult(ToRecord(0));
    }

    public TestRunRecord ToRecord(int queuePosition) => new()
    {
        RunId = RunId,
        TaskId = TaskId,
        TaskTitle = TaskTitle,
        Kind = Kind,
        VerifyPreset = VerifyPreset,
        Filter = Filter,
        WorkingDirectory = WorkingDirectory,
        Priority = Priority,
        Status = Status,
        QueuePosition = queuePosition,
        TotalStepCount = TotalStepCount,
        CompletedStepCount = CompletedStepCount,
        CurrentStepIndex = CurrentStepIndex,
        CurrentStepCommand = CurrentStepCommand,
        CommitHash = CommitHash,
        TreeHash = TreeHash,
        ReusableForMerge = ReusableForMerge,
        EnqueuedAtUtc = EnqueuedAtUtc,
        StartedAtUtc = StartedAtUtc,
        CompletedAtUtc = CompletedAtUtc,
        Summary = Summary,
        ErrorMessage = ErrorMessage,
        LogFilePath = LogFilePath,
        Steps = StepResults
    };
}
