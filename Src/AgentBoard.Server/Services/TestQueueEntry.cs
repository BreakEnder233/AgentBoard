using System.Text;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;

namespace AgentBoard.Server.Services;

internal sealed class TestQueueEntry
{
    private const long MIN_OVERRUN_REMAINING_MS = 2_000;
    private int _yieldCount;
    private readonly List<TestRunStepResult> _stepResults = [];
    private readonly HashSet<int> _activeStepIndices = [];
    private readonly Lock _cancellationLock = new();
    private bool _cancellationRequested;
    private bool _cancelCallbacksScheduled;
    private int _activeCancelCalls;
    private bool _cancellationDisposed;
    private bool _ctsDisposed;
    private string? _cancelReason;

    public string RunId { get; }
    public long TaskId { get; }
    public string TaskTitle { get; }
    public Enum_TestRunKind Kind { get; }
    public string VerifyPreset { get; }
    public string? Filter { get; }
    public string? TestTarget { get; }
    public string WorkingDirectory { get; }
    public string? ExpectedBranchName { get; }
    public CancellationTokenSource RunCancellation { get; } = new();
    public int Priority { get; }
    public IReadOnlyList<TestRunStepSpec> Steps { get; private set; }
    public bool StepsExpanded { get; private set; }
    public bool IsFullSuiteRun { get; set; }
    public IReadOnlyList<StepLabelRule>? StepLabelRules { get; }
    public DateTimeOffset EnqueuedAtUtc { get; }
    public bool IsExternalSlotLease { get; }
    public bool IsWorkflowManaged { get; }
    public bool IsFastFilteredSlot { get; init; }
    public TaskCompletionSource<bool>? SlotGrantedTcs { get; }
    public TaskCompletionSource<TestRunRecord> CompletionTcs { get; } = new(TaskCreationOptions.RunContinuationsAsynchronously);

    public string SpanRunId { get; private set; }
    public int NextStepIndex { get; set; }
    public bool PreStateCaptured { get; set; }
    public bool PreClean { get; set; }
    public List<TestRunStepResult> AccumulatedStepResults { get; } = [];
    public List<TestDiagnosticItem> Diagnostics { get; } = [];
    public TestRunProfileSummary? Profile { get; set; }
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
        string? testTarget = null,
        bool stepsExpanded = false,
        IReadOnlyList<StepLabelRule>? stepLabelRules = null,
        bool isWorkflowManaged = false,
        string? expectedBranchName = null)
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
        ExpectedBranchName = string.IsNullOrWhiteSpace(expectedBranchName) ? null : expectedBranchName.Trim();
        Priority = priority;
        Steps = steps;
        StepsExpanded = stepsExpanded;
        StepLabelRules = stepLabelRules;
        TotalStepCount = steps.Count;
        EnqueuedAtUtc = enqueuedAtUtc;
        IsExternalSlotLease = isExternalSlotLease;
        IsWorkflowManaged = isWorkflowManaged;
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

    public void AddDiagnostics(IEnumerable<TestDiagnosticItem> items)
    {
        foreach (TestDiagnosticItem item in items)
        {
            if (!Diagnostics.Any(existing =>
                string.Equals(existing.Code, item.Code, StringComparison.OrdinalIgnoreCase) &&
                string.Equals(existing.StepCommand, item.StepCommand, StringComparison.OrdinalIgnoreCase)))
            {
                Diagnostics.Add(item);
            }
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
            int batchEnd = FindBatchEndIndex(idx);
            int batchSize = batchEnd - idx + 1;
            _activeStepIndices.Clear();
            for (int k = idx; k <= batchEnd; k++)
            {
                _activeStepIndices.Add(k + 1);
            }

            CurrentStepIndex = idx + 1;
            CurrentStepCommand = batchSize > 1
                ? $"并行批次 ({batchSize} 项进行中)"
                : Steps[idx].DisplayCommand;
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
        _activeStepIndices.Clear();
        CurrentStepCommand = string.IsNullOrWhiteSpace(waitReason) ? null : waitReason.Trim();
        CurrentStepStartedAtUtc = null;
        return previousSpanId;
    }

    public void UpdateProgress(
        int completedSteps,
        int totalSteps,
        string? currentStepCommand,
        IReadOnlyCollection<int>? activeStepNumbers = null)
    {
        int prevIndex = CurrentStepIndex;
        string? prevCommand = CurrentStepCommand;
        TotalStepCount = Math.Max(0, totalSteps);
        CompletedStepCount = Math.Clamp(completedSteps, 0, Math.Max(0, TotalStepCount));

        _activeStepIndices.Clear();
        if (activeStepNumbers is { Count: > 0 })
        {
            foreach (int num in activeStepNumbers)
            {
                if (num > 0 && num <= TotalStepCount)
                {
                    _activeStepIndices.Add(num);
                }
            }
            CurrentStepIndex = _activeStepIndices.Count > 0 ? _activeStepIndices.Min() : TotalStepCount;
        }
        else
        {
            CurrentStepIndex = TotalStepCount > 0 && CompletedStepCount < TotalStepCount
                ? CompletedStepCount + 1
                : TotalStepCount;
            if (TotalStepCount > 0 && CompletedStepCount < TotalStepCount)
            {
                _activeStepIndices.Add(CurrentStepIndex);
            }
        }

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
        _activeStepIndices.Clear();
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
        _activeStepIndices.Clear();
        CurrentStepIndex = 0;
        CurrentStepCommand = null;
        CurrentStepStartedAtUtc = null;
        Summary = summary;
        ErrorMessage = errorMessage;
        ReusableForMerge = reusableForMerge;
    }

    public string? CancelReason
    {
        get
        {
            lock (_cancellationLock)
            {
                return _cancelReason;
            }
        }
    }

    public bool IsRunCancellationRequested
    {
        get
        {
            lock (_cancellationLock)
            {
                if (_cancellationRequested)
                {
                    return true;
                }

                if (_cancellationDisposed)
                {
                    return !string.IsNullOrWhiteSpace(_cancelReason);
                }

                return RunCancellation.IsCancellationRequested;
            }
        }
    }

    public CancellationToken GetRunCancellationToken()
    {
        lock (_cancellationLock)
        {
            return (_cancellationDisposed || _cancellationRequested)
                ? new CancellationToken(canceled: true)
                : RunCancellation.Token;
        }
    }

    /// <summary>
    /// 在锁内登记取消状态并预占回调执行权（不调用 <see cref="CancellationTokenSource.Cancel()"/>，严禁在持锁时触发外部取消回调）。
    /// 返回 <c>true</c> 表示调用方须在释放外层锁后调用 <see cref="TriggerCancellationCallbacks"/>。
    /// </summary>
    internal bool ReserveCancellation(string? reason = null)
    {
        lock (_cancellationLock)
        {
            if (!string.IsNullOrWhiteSpace(reason) && string.IsNullOrWhiteSpace(_cancelReason))
            {
                _cancelReason = reason.Trim();
            }

            _cancellationRequested = true;
            if (_cancellationDisposed || _cancelCallbacksScheduled)
            {
                return false;
            }

            _cancelCallbacksScheduled = true;
            _activeCancelCalls++;
            return true;
        }
    }

    /// <summary>
    /// 在锁外触发 <see cref="CancellationTokenSource.Cancel()"/>（须与返回 <c>true</c> 的 <see cref="ReserveCancellation"/> 成对调用）。
    /// </summary>
    internal void TriggerCancellationCallbacks()
    {
        try
        {
            RunCancellation.Cancel();
        }
        catch (ObjectDisposedException)
        {
        }
        finally
        {
            bool disposeNow = false;
            lock (_cancellationLock)
            {
                if (_activeCancelCalls > 0)
                {
                    _activeCancelCalls--;
                }

                if (_cancellationDisposed && _activeCancelCalls == 0 && !_ctsDisposed)
                {
                    _ctsDisposed = true;
                    disposeNow = true;
                }
            }

            if (disposeNow)
            {
                try
                {
                    RunCancellation.Dispose();
                }
                catch
                {
                }
            }
        }
    }

    public void RequestCancellation(string? reason = null)
    {
        if (ReserveCancellation(reason))
        {
            TriggerCancellationCallbacks();
        }
    }

    public void DisposeCancellation()
    {
        bool disposeNow = false;
        lock (_cancellationLock)
        {
            if (_cancellationDisposed)
            {
                return;
            }

            _cancellationDisposed = true;
            if (_activeCancelCalls == 0 && !_ctsDisposed)
            {
                _ctsDisposed = true;
                disposeNow = true;
            }
        }

        if (disposeNow)
        {
            try
            {
                RunCancellation.Dispose();
            }
            catch
            {
            }
        }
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
            PlannedSteps = planned,
            Diagnostics = Diagnostics.ToList(),
            Profile = Profile
        };
    }

    private int FindBatchEndIndex(int startIndex)
    {
        string? batchId = Steps[startIndex].ParallelBatchId;
        if (string.IsNullOrWhiteSpace(batchId))
        {
            return startIndex;
        }

        int endIndex = startIndex;
        while (endIndex + 1 < Steps.Count
            && string.Equals(Steps[endIndex + 1].ParallelBatchId, batchId, StringComparison.Ordinal))
        {
            endIndex++;
        }

        return endIndex;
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
            string? batchId = i < Steps.Count ? Steps[i].ParallelBatchId : null;
            int? overrideMaxCores = i < Steps.Count ? Steps[i].OverrideMaxCpuCores : null;
            int? overrideStartOffset = i < Steps.Count ? Steps[i].OverrideCoreStartOffset : null;

            string stepStatus;
            if (done is not null)
            {
                stepStatus = done.Succeeded ? "Succeeded" : "Failed";
            }
            else if (Status == Enum_TestRunStatus.Running
                && (_activeStepIndices.Contains(i + 1) || (_activeStepIndices.Count == 0 && CurrentStepIndex == i + 1)))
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
                ShortLabel = TestStepLabelHelper.BuildShortLabel(cmd, StepLabelRules),
                Status = stepStatus,
                ActualDurationMs = done?.DurationMs,
                EstimatedDurationMs = estMs,
                ExitCode = done?.ExitCode,
                ParallelBatchId = batchId,
                OverrideMaxCpuCores = overrideMaxCores,
                OverrideCoreStartOffset = overrideStartOffset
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

        int index = 0;
        while (index < planned.Count)
        {
            int batchEnd = FindPlannedBatchEndIndex(planned, index);
            long? batchTotalMs = null;
            long? batchRemainingMs = null;

            for (int k = index; k <= batchEnd; k++)
            {
                TestRunStepPlanItem step = planned[k];
                long? stepDurationMs = step.ActualDurationMs ?? step.EstimatedDurationMs;
                if (stepDurationMs.HasValue)
                {
                    hasAnyEstimate = true;
                    batchTotalMs = batchTotalMs.HasValue
                        ? Math.Max(batchTotalMs.Value, stepDurationMs.Value)
                        : stepDurationMs.Value;
                }

                if (step.ActualDurationMs.HasValue || !step.EstimatedDurationMs.HasValue)
                {
                    continue;
                }

                long est = step.EstimatedDurationMs.Value;
                if (step.Status == "Running")
                {
                    long elapsed = CurrentStepStartedAtUtc.HasValue
                        ? Math.Max(0, (long)(now - CurrentStepStartedAtUtc.Value).TotalMilliseconds)
                        : 0;
                    // 若已超时但未结束，至少保留少量剩余避免倒计时归零误导。
                    long stepRemaining = Math.Max(MIN_OVERRUN_REMAINING_MS, est - elapsed);
                    batchRemainingMs = batchRemainingMs.HasValue
                        ? Math.Max(batchRemainingMs.Value, stepRemaining)
                        : stepRemaining;
                }
                else if (step.Status == "Pending")
                {
                    batchRemainingMs = batchRemainingMs.HasValue
                        ? Math.Max(batchRemainingMs.Value, est)
                        : est;
                }
            }

            if (batchTotalMs.HasValue)
            {
                totalMs += batchTotalMs.Value;
            }
            if (batchRemainingMs.HasValue)
            {
                remainingRunMs += batchRemainingMs.Value;
            }

            index = batchEnd + 1;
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

    private static int FindPlannedBatchEndIndex(List<TestRunStepPlanItem> planned, int startIndex)
    {
        string? batchId = planned[startIndex].ParallelBatchId;
        if (string.IsNullOrWhiteSpace(batchId))
        {
            return startIndex;
        }

        int endIndex = startIndex;
        while (endIndex + 1 < planned.Count
            && string.Equals(planned[endIndex + 1].ParallelBatchId, batchId, StringComparison.Ordinal))
        {
            endIndex++;
        }

        return endIndex;
    }
}
