using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Workflow.Engine;

public sealed record WorkflowRunAnalyticsInput(
    WorkflowRunRecord Run,
    IReadOnlyList<WorkflowStepExecutionRecord> Executions);

public sealed record WorkflowStepAnalytics(
    string StepId,
    WorkflowStepKind StepKind,
    int RunCount,
    int ExecutionCount,
    int CompletedCount,
    int FailedCount,
    int SkippedCount,
    int PassCount,
    double PassRate,
    double AverageAttempts,
    int LoopTriggerCount,
    double LoopTriggerRate,
    int MaxIterationsHitCount,
    int EscalationCount,
    double EscalationRate,
    int TotalAdvanceRejections,
    double? AverageDurationSeconds,
    long TotalInputTokens,
    long TotalOutputTokens,
    long TotalCachedTokens,
    decimal TotalEstimatedCostUsd);

public sealed record WorkflowModelUsageSummary(
    string AdapterName,
    string Model,
    int StepExecutionCount,
    long InputTokens,
    long OutputTokens,
    long CachedTokens,
    decimal EstimatedCostUsd);

public sealed record WorkflowAnalyticsResult(
    string? WorkflowIdFilter,
    int TotalRuns,
    int CompletedRuns,
    int FailedRuns,
    int EscalatedRuns,
    int CancelledRuns,
    int ActiveRuns,
    double CompletionRate,
    double EscalationRate,
    double? AverageDurationSeconds,
    long TotalInputTokens,
    long TotalOutputTokens,
    long TotalCachedTokens,
    decimal TotalEstimatedCostUsd,
    IReadOnlyList<WorkflowStepAnalytics> Steps,
    IReadOnlyList<WorkflowModelUsageSummary> ModelUsage);

/// <summary>
/// 多运行聚合分析器（analytics）：
/// 按步骤统计通过率、平均尝试次数、循环触发率、升级率、均耗时与分模型 Token/成本汇总。
/// </summary>
public static class WorkflowAnalyticsAggregator
{
    public static WorkflowAnalyticsResult Aggregate(
        IReadOnlyList<WorkflowRunAnalyticsInput> runs,
        string? workflowIdFilter = null)
    {
        ArgumentNullException.ThrowIfNull(runs);

        string? normalizedFilter = string.IsNullOrWhiteSpace(workflowIdFilter) ? null : workflowIdFilter.Trim();
        List<WorkflowRunAnalyticsInput> filtered = normalizedFilter is null
            ? [.. runs]
            : runs.Where(r => MatchesWorkflowFilter(r.Run.WorkflowId, normalizedFilter)).ToList();

        int totalRuns = filtered.Count;
        int completedRuns = filtered.Count(r => r.Run.Status == WorkflowRunStatus.Completed);
        int failedRuns = filtered.Count(r => r.Run.Status == WorkflowRunStatus.Failed);
        int escalatedRuns = filtered.Count(r => r.Run.Status == WorkflowRunStatus.Escalated);
        int cancelledRuns = filtered.Count(r => r.Run.Status == WorkflowRunStatus.Cancelled);
        int activeRuns = filtered.Count(r => !r.Run.IsTerminal);

        int terminalRuns = completedRuns + failedRuns + escalatedRuns + cancelledRuns;
        double completionRate = terminalRuns > 0 ? Math.Round((double)completedRuns / terminalRuns, 4) : 0d;
        double escalationRate = terminalRuns > 0 ? Math.Round((double)escalatedRuns / terminalRuns, 4) : 0d;

        List<double> runDurations = filtered
            .Where(r => r.Run.CompletedAtUtc.HasValue)
            .Select(r => Math.Max(0, (r.Run.CompletedAtUtc!.Value - r.Run.CreatedAtUtc).TotalSeconds))
            .ToList();
        double? avgRunDuration = runDurations.Count > 0 ? Math.Round(runDurations.Average(), 2) : null;

        Dictionary<string, StepAccumulator> stepAccMap = new(StringComparer.Ordinal);
        Dictionary<(string Adapter, string Model), ModelAccumulator> modelAccMap = new(ModelKeyComparer.Instance);

        long totalInputTokens = 0;
        long totalOutputTokens = 0;
        long totalCachedTokens = 0;
        decimal totalCostUsd = 0m;

        foreach (WorkflowRunAnalyticsInput item in filtered)
        {
            foreach (WorkflowStepExecutionRecord exec in item.Executions)
            {
                if (!stepAccMap.TryGetValue(exec.StepId, out StepAccumulator? acc))
                {
                    acc = new StepAccumulator(exec.StepId, exec.StepKind);
                    stepAccMap[exec.StepId] = acc;
                }

                acc.RunIds.Add(item.Run.RunId);
                acc.ExecutionCount++;
                acc.TotalAdvanceRejections += Math.Max(0, exec.AdvanceRejectionCount);
                acc.TotalInputTokens += Math.Max(0, exec.InputTokens);
                acc.TotalOutputTokens += Math.Max(0, exec.OutputTokens);
                acc.TotalCachedTokens += Math.Max(0, exec.CachedTokens);
                acc.TotalEstimatedCostUsd += Math.Max(0m, exec.EstimatedCostUsd);

                if (exec.EndedAtUtc.HasValue)
                {
                    acc.DurationsSeconds.Add(Math.Max(0, (exec.EndedAtUtc.Value - exec.StartedAtUtc).TotalSeconds));
                }

                if (exec.Status == WorkflowStepExecutionStatus.Skipped)
                {
                    acc.SkippedCount++;
                }
                else if (exec.Status == WorkflowStepExecutionStatus.Failed)
                {
                    acc.FailedCount++;
                }
                else if (exec.Status == WorkflowStepExecutionStatus.Completed)
                {
                    acc.CompletedCount++;
                    if (IsPassingExecution(exec))
                    {
                        acc.PassCount++;
                    }
                }

                bool isLoopTriggered = exec.LoopIteration > 0
                    || IsLoopTransitionEdge(exec.TransitionEdgeKind);
                if (isLoopTriggered)
                {
                    acc.LoopTriggerCount++;
                    acc.LoopTriggeredRunIds.Add(item.Run.RunId);
                }

                if (string.Equals(exec.TransitionEdgeKind, WorkflowEdgeKind.OnMaxIterations.ToString(), StringComparison.OrdinalIgnoreCase))
                {
                    acc.MaxIterationsHitCount++;
                }

                bool escalatedHere = string.Equals(exec.NextStepId, WorkflowTargets.Escalate, StringComparison.Ordinal)
                    || (item.Run.Status == WorkflowRunStatus.Escalated
                        && exec.EndedAtUtc.HasValue
                        && string.Equals(item.Executions.LastOrDefault()?.ExecutionId, exec.ExecutionId, StringComparison.Ordinal));
                if (escalatedHere)
                {
                    acc.EscalationCount++;
                    acc.EscalatedRunIds.Add(item.Run.RunId);
                }

                bool hasTokenOrModel = exec.InputTokens > 0
                    || exec.OutputTokens > 0
                    || exec.CachedTokens > 0
                    || exec.EstimatedCostUsd > 0m
                    || !string.IsNullOrWhiteSpace(exec.Model)
                    || !string.IsNullOrWhiteSpace(exec.AdapterName);
                if (hasTokenOrModel)
                {
                    string adapterKey = string.IsNullOrWhiteSpace(exec.AdapterName) ? "(unknown)" : exec.AdapterName.Trim();
                    string modelKey = string.IsNullOrWhiteSpace(exec.Model) ? "(default)" : exec.Model.Trim();
                    if (!modelAccMap.TryGetValue((adapterKey, modelKey), out ModelAccumulator? mAcc))
                    {
                        mAcc = new ModelAccumulator(adapterKey, modelKey);
                        modelAccMap[(adapterKey, modelKey)] = mAcc;
                    }

                    mAcc.StepExecutionCount++;
                    mAcc.InputTokens += Math.Max(0, exec.InputTokens);
                    mAcc.OutputTokens += Math.Max(0, exec.OutputTokens);
                    mAcc.CachedTokens += Math.Max(0, exec.CachedTokens);
                    mAcc.EstimatedCostUsd += Math.Max(0m, exec.EstimatedCostUsd);
                }

                totalInputTokens += Math.Max(0, exec.InputTokens);
                totalOutputTokens += Math.Max(0, exec.OutputTokens);
                totalCachedTokens += Math.Max(0, exec.CachedTokens);
                totalCostUsd += Math.Max(0m, exec.EstimatedCostUsd);
            }
        }

        List<WorkflowStepAnalytics> stepAnalytics = stepAccMap.Values
            .OrderBy(a => a.StepId, StringComparer.Ordinal)
            .Select(a =>
            {
                int runCount = a.RunIds.Count;
                int attempted = a.CompletedCount + a.FailedCount;
                double passRate = attempted > 0 ? Math.Round((double)a.PassCount / attempted, 4) : 0d;
                double avgAttempts = runCount > 0 ? Math.Round((double)a.ExecutionCount / runCount, 2) : 0d;
                double loopRate = runCount > 0 ? Math.Round((double)a.LoopTriggeredRunIds.Count / runCount, 4) : 0d;
                double stepEscalationRate = runCount > 0 ? Math.Round((double)a.EscalatedRunIds.Count / runCount, 4) : 0d;
                double? avgDur = a.DurationsSeconds.Count > 0 ? Math.Round(a.DurationsSeconds.Average(), 2) : null;

                return new WorkflowStepAnalytics(
                    a.StepId,
                    a.StepKind,
                    runCount,
                    a.ExecutionCount,
                    a.CompletedCount,
                    a.FailedCount,
                    a.SkippedCount,
                    a.PassCount,
                    passRate,
                    avgAttempts,
                    a.LoopTriggerCount,
                    loopRate,
                    a.MaxIterationsHitCount,
                    a.EscalationCount,
                    stepEscalationRate,
                    a.TotalAdvanceRejections,
                    avgDur,
                    a.TotalInputTokens,
                    a.TotalOutputTokens,
                    a.TotalCachedTokens,
                    Math.Round(a.TotalEstimatedCostUsd, 6));
            })
            .ToList();

        List<WorkflowModelUsageSummary> modelUsage = modelAccMap.Values
            .OrderByDescending(m => m.InputTokens + m.OutputTokens)
            .ThenBy(m => m.AdapterName, StringComparer.OrdinalIgnoreCase)
            .ThenBy(m => m.Model, StringComparer.OrdinalIgnoreCase)
            .Select(m => new WorkflowModelUsageSummary(
                m.AdapterName,
                m.Model,
                m.StepExecutionCount,
                m.InputTokens,
                m.OutputTokens,
                m.CachedTokens,
                Math.Round(m.EstimatedCostUsd, 6)))
            .ToList();

        return new WorkflowAnalyticsResult(
            normalizedFilter,
            totalRuns,
            completedRuns,
            failedRuns,
            escalatedRuns,
            cancelledRuns,
            activeRuns,
            completionRate,
            escalationRate,
            avgRunDuration,
            totalInputTokens,
            totalOutputTokens,
            totalCachedTokens,
            Math.Round(totalCostUsd, 6),
            stepAnalytics,
            modelUsage);
    }

    public static bool MatchesWorkflowFilter(string? runWorkflowId, string filter)
    {
        if (string.IsNullOrWhiteSpace(runWorkflowId))
        {
            return false;
        }

        string trimmedRunId = runWorkflowId.Trim();
        if (string.Equals(trimmedRunId, filter, StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        // If filter has no layer prefix, match bare ID suffix (e.g. "quick-bugfix" matches "builtin:quick-bugfix")
        if (!filter.Contains(':'))
        {
            int colon = trimmedRunId.IndexOf(':');
            string bare = colon >= 0 ? trimmedRunId[(colon + 1)..] : trimmedRunId;
            return string.Equals(bare, filter, StringComparison.OrdinalIgnoreCase);
        }

        return false;
    }

    private static bool IsPassingExecution(WorkflowStepExecutionRecord exec)
    {
        if (IsFailureTransitionEdge(exec.TransitionEdgeKind))
        {
            return false;
        }

        if (string.Equals(exec.NextStepId, WorkflowTargets.Fail, StringComparison.Ordinal)
            || string.Equals(exec.NextStepId, WorkflowTargets.Escalate, StringComparison.Ordinal))
        {
            return false;
        }

        if (!string.IsNullOrWhiteSpace(exec.Verdict))
        {
            string v = exec.Verdict.Trim().ToLowerInvariant();
            if (v is "fail" or "failed" or "error" or "reject" or "rejected" or "needs_changes" or "needschanges" or "blocked")
            {
                return false;
            }
        }

        return true;
    }

    private static bool IsLoopTransitionEdge(string? edgeKind)
    {
        if (string.IsNullOrWhiteSpace(edgeKind))
        {
            return false;
        }

        return edgeKind.Equals(WorkflowEdgeKind.OnFail.ToString(), StringComparison.OrdinalIgnoreCase)
            || edgeKind.Equals(WorkflowEdgeKind.OnReject.ToString(), StringComparison.OrdinalIgnoreCase)
            || edgeKind.Equals(WorkflowEdgeKind.OnMergeFail.ToString(), StringComparison.OrdinalIgnoreCase)
            || edgeKind.Equals(WorkflowEdgeKind.OnMaxIterations.ToString(), StringComparison.OrdinalIgnoreCase);
    }

    private static bool IsFailureTransitionEdge(string? edgeKind)
    {
        if (string.IsNullOrWhiteSpace(edgeKind))
        {
            return false;
        }

        return IsLoopTransitionEdge(edgeKind)
            || edgeKind.Equals("DeliverFailed", StringComparison.OrdinalIgnoreCase);
    }

    private sealed class StepAccumulator(string stepId, WorkflowStepKind stepKind)
    {
        public string StepId { get; } = stepId;
        public WorkflowStepKind StepKind { get; } = stepKind;
        public HashSet<string> RunIds { get; } = new(StringComparer.Ordinal);
        public HashSet<string> LoopTriggeredRunIds { get; } = new(StringComparer.Ordinal);
        public HashSet<string> EscalatedRunIds { get; } = new(StringComparer.Ordinal);
        public int ExecutionCount { get; set; }
        public int CompletedCount { get; set; }
        public int FailedCount { get; set; }
        public int SkippedCount { get; set; }
        public int PassCount { get; set; }
        public int LoopTriggerCount { get; set; }
        public int MaxIterationsHitCount { get; set; }
        public int EscalationCount { get; set; }
        public int TotalAdvanceRejections { get; set; }
        public List<double> DurationsSeconds { get; } = [];
        public long TotalInputTokens { get; set; }
        public long TotalOutputTokens { get; set; }
        public long TotalCachedTokens { get; set; }
        public decimal TotalEstimatedCostUsd { get; set; }
    }

    private sealed class ModelAccumulator(string adapterName, string model)
    {
        public string AdapterName { get; } = adapterName;
        public string Model { get; } = model;
        public int StepExecutionCount { get; set; }
        public long InputTokens { get; set; }
        public long OutputTokens { get; set; }
        public long CachedTokens { get; set; }
        public decimal EstimatedCostUsd { get; set; }
    }

    private sealed class ModelKeyComparer : IEqualityComparer<(string Adapter, string Model)>
    {
        public static ModelKeyComparer Instance { get; } = new();

        public bool Equals((string Adapter, string Model) x, (string Adapter, string Model) y)
        {
            return string.Equals(x.Adapter, y.Adapter, StringComparison.OrdinalIgnoreCase)
                && string.Equals(x.Model, y.Model, StringComparison.OrdinalIgnoreCase);
        }

        public int GetHashCode((string Adapter, string Model) obj)
        {
            return HashCode.Combine(
                StringComparer.OrdinalIgnoreCase.GetHashCode(obj.Adapter),
                StringComparer.OrdinalIgnoreCase.GetHashCode(obj.Model));
        }
    }
}
