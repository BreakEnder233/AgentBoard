using System.Text;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;

namespace AgentBoard.Server.Services;

internal sealed class TestQueueEntry
{
    private int _yieldCount;
    private readonly List<TestRunStepResult> _stepResults = [];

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
    public DateTimeOffset? CurrentStepStartedAtUtc { get; private set; }
    public string? CommitHash { get; set; }
    public string? TreeHash { get; set; }
    public bool ReusableForMerge { get; private set; }
    public string? Summary { get; private set; }
    public string? ErrorMessage { get; private set; }
    public string? LogFilePath { get; set; }
    public IReadOnlyList<TestRunStepResult> StepResults
    {
        get => _stepResults.ToList();
        set
        {
            _stepResults.Clear();
            if (value is not null)
            {
                _stepResults.AddRange(value);
            }
        }
    }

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
        DateTimeOffset now = DateTimeOffset.UtcNow;
        Status = Enum_TestRunStatus.Running;
        StartedAtUtc ??= now;
        if (Steps.Count > 0 && CurrentStepIndex <= 0)
        {
            int idx = Math.Clamp(NextStepIndex, 0, Steps.Count - 1);
            CurrentStepIndex = idx + 1;
            CurrentStepCommand = Steps[idx].DisplayCommand;
            CurrentStepStartedAtUtc = now;
        }
    }

    public string MarkYieldedToQueue(int nextStepIndex, string waitReason)
    {
        string previousSpanId = SpanRunId;
        _yieldCount++;
        SpanRunId = $"{RunId}#r{_yieldCount}";
        NextStepIndex = Math.Max(0, nextStepIndex);
        Status = Enum_TestRunStatus.Queued;
        CurrentStepCommand = string.IsNullOrWhiteSpace(waitReason) ? null : waitReason.Trim();
        CurrentStepStartedAtUtc = null;
        return previousSpanId;
    }

    public void UpdateProgress(int completedSteps, int totalSteps, string? currentStepCommand)
    {
        int prevIndex = CurrentStepIndex;
        string? prevCommand = CurrentStepCommand;
        TotalStepCount = Math.Max(0, totalSteps);
        CompletedStepCount = Math.Clamp(completedSteps, 0, Math.Max(0, TotalStepCount));
        CurrentStepIndex = TotalStepCount > 0 && CompletedStepCount < TotalStepCount
            ? CompletedStepCount + 1
            : TotalStepCount;
        CurrentStepCommand = string.IsNullOrWhiteSpace(currentStepCommand) ? null : currentStepCommand.Trim();
        if (CurrentStepIndex != prevIndex || !string.Equals(CurrentStepCommand, prevCommand, StringComparison.Ordinal))
        {
            CurrentStepStartedAtUtc = DateTimeOffset.UtcNow;
        }
    }

    public void AppendStepResult(TestRunStepResult stepResult)
    {
        _stepResults.Add(stepResult);
    }

    public void MarkCancelled(string reason)
    {
        Status = Enum_TestRunStatus.Cancelled;
        CompletedAtUtc = DateTimeOffset.UtcNow;
        CurrentStepIndex = 0;
        CurrentStepCommand = null;
        CurrentStepStartedAtUtc = null;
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
        CurrentStepStartedAtUtc = null;
        Summary = summary;
        ErrorMessage = errorMessage;
        ReusableForMerge = reusableForMerge;
    }

    public void SignalCompleted()
    {
        CompletionTcs.TrySetResult(ToRecord(0));
    }

    public TestRunRecord ToRecord(
        int queuePosition,
        TestDurationStatsService? durationStats = null,
        int cpuCores = 0,
        long? queuedWaitEstimateMs = null)
    {
        List<TestRunStepPlanItem> planned = BuildPlannedSteps(durationStats, cpuCores);
        (long? estTotalMs, long? estRemainingMs) = ComputeEstimates(planned, queuedWaitEstimateMs);

        return new TestRunRecord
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
            CurrentStepStartedAtUtc = CurrentStepStartedAtUtc,
            EstimatedTotalMs = estTotalMs,
            EstimatedRemainingMs = estRemainingMs,
            CommitHash = CommitHash,
            TreeHash = TreeHash,
            ReusableForMerge = ReusableForMerge,
            EnqueuedAtUtc = EnqueuedAtUtc,
            StartedAtUtc = StartedAtUtc,
            CompletedAtUtc = CompletedAtUtc,
            Summary = Summary,
            ErrorMessage = ErrorMessage,
            LogFilePath = LogFilePath,
            Steps = _stepResults.ToList(),
            PlannedSteps = planned
        };
    }

    private List<TestRunStepPlanItem> BuildPlannedSteps(TestDurationStatsService? durationStats, int cpuCores)
    {
        List<string> commands = Steps.Select(s => s.DisplayCommand).ToList();
        if (commands.Count == 0 && _stepResults.Count > 0)
        {
            commands = _stepResults.Select(r => r.Command).ToList();
        }
        if (commands.Count == 0 && !string.IsNullOrWhiteSpace(CurrentStepCommand))
        {
            commands = [CurrentStepCommand];
        }

        List<TestRunStepPlanItem> items = new(commands.Count);
        for (int i = 0; i < commands.Count; i++)
        {
            string cmd = commands[i];
            TestRunStepResult? done = i < _stepResults.Count ? _stepResults[i] : null;
            long? estMs = durationStats?.EstimateStepDurationMs(cmd, cpuCores);

            string stepStatus;
            if (done is not null)
            {
                stepStatus = done.Succeeded ? "Succeeded" : "Failed";
            }
            else if (Status == Enum_TestRunStatus.Running && CurrentStepIndex == i + 1)
            {
                stepStatus = "Running";
            }
            else if (Status == Enum_TestRunStatus.Succeeded && i < CompletedStepCount)
            {
                stepStatus = "Succeeded";
            }
            else if (Status is Enum_TestRunStatus.Failed or Enum_TestRunStatus.Cancelled)
            {
                stepStatus = "Skipped";
            }
            else
            {
                stepStatus = "Pending";
            }

            items.Add(new TestRunStepPlanItem
            {
                Index = i + 1,
                Command = cmd,
                ShortLabel = TestStepLabelHelper.BuildShortLabel(cmd),
                Status = stepStatus,
                ActualDurationMs = done?.DurationMs,
                EstimatedDurationMs = estMs,
                ExitCode = done?.ExitCode
            });
        }

        return items;
    }

    private (long? EstimatedTotalMs, long? EstimatedRemainingMs) ComputeEstimates(
        List<TestRunStepPlanItem> planned,
        long? queuedWaitEstimateMs)
    {
        if (planned.Count == 0)
        {
            return (null, Status == Enum_TestRunStatus.Queued ? queuedWaitEstimateMs : null);
        }

        bool hasAnyEstimate = false;
        long totalMs = 0;
        long remainingRunMs = 0;
        DateTimeOffset now = DateTimeOffset.UtcNow;

        foreach (TestRunStepPlanItem step in planned)
        {
            if (step.ActualDurationMs.HasValue)
            {
                totalMs += step.ActualDurationMs.Value;
                hasAnyEstimate = true;
                continue;
            }

            if (!step.EstimatedDurationMs.HasValue)
            {
                continue;
            }

            hasAnyEstimate = true;
            long est = step.EstimatedDurationMs.Value;
            totalMs += est;

            if (step.Status == "Running")
            {
                long elapsed = CurrentStepStartedAtUtc.HasValue
                    ? Math.Max(0, (long)(now - CurrentStepStartedAtUtc.Value).TotalMilliseconds)
                    : 0;
                // 若已超时但未结束，至少保留少量剩余避免倒计时归零误导。
                remainingRunMs += Math.Max(2_000, est - elapsed);
            }
            else if (step.Status == "Pending")
            {
                remainingRunMs += est;
            }
        }

        if (!hasAnyEstimate)
        {
            return (null, Status == Enum_TestRunStatus.Queued ? queuedWaitEstimateMs : null);
        }

        if (Status == Enum_TestRunStatus.Running)
        {
            return (totalMs, remainingRunMs);
        }

        if (Status == Enum_TestRunStatus.Queued)
        {
            return (totalMs, queuedWaitEstimateMs);
        }

        return (totalMs, 0);
    }
}
