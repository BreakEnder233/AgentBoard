using System.Text.Json;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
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

public sealed record WorkflowRoundAnalytics(
    int RoundIndex,
    int StepExecutionCount,
    double? DurationSeconds,
    long InputTokens,
    long OutputTokens,
    long CachedTokens,
    decimal EstimatedCostUsd,
    double? CacheHitRate,
    IReadOnlyDictionary<string, double> Metrics,
    IReadOnlyDictionary<string, double> MetricDeltas,
    IReadOnlyDictionary<string, double?> MetricGainPerMillionTokens,
    string? StartCheckpointId = null,
    string? EndCheckpointId = null);

public sealed record WorkflowReworkCauseSummary(
    Enum_ReworkCauseKind CauseKind,
    int Count,
    double Share,
    int ExplicitCount,
    int InferredCount,
    long TotalInputTokens,
    long TotalOutputTokens,
    long TotalCachedTokens,
    long TotalTokens,
    decimal TotalEstimatedCostUsd,
    double? AverageDurationSeconds);

public sealed record WorkflowReworkBreakdown(
    int TotalReworkCount,
    int TechnicalReworkCount,
    int HumanIntentChangeCount,
    int UnknownCauseCount,
    double TechnicalReworkRate,
    long TotalReworkTokens,
    decimal TotalReworkCostUsd,
    double? AverageReworkDurationSeconds,
    IReadOnlyList<WorkflowReworkCauseSummary> ByCause);

public sealed record WorkflowBrickAnalytics(
    string BrickRef,
    int RunCount,
    int InvocationCount,
    int PassedCount,
    int EscalatedCount,
    int FailedCount,
    double PassRate,
    double EscalationRate,
    double TechnicalReworkRate,
    double? AverageDurationSeconds,
    long TotalInputTokens,
    long TotalOutputTokens,
    long TotalCachedTokens,
    decimal TotalEstimatedCostUsd);

public sealed record WorkflowSplicePromotionCandidate(
    string BrickRef,
    string Operation,
    string AnchorStepId,
    string? AnchorExit,
    int SpliceCount,
    int DistinctRunCount,
    int DistinctTaskCount,
    int PostSpliceCompletedRunCount,
    double PostSpliceCompletionRate,
    IReadOnlyList<string> WorkflowIds,
    IReadOnlyList<string> SampleReasons,
    string Recommendation);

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
    IReadOnlyList<WorkflowModelUsageSummary> ModelUsage,
    IReadOnlyList<WorkflowRoundAnalytics>? Rounds = null,
    WorkflowReworkBreakdown? ReworkBreakdown = null,
    RepoLessonLifecycleReport? LessonLifecycle = null,
    IReadOnlyList<WorkflowBrickAnalytics>? Bricks = null,
    IReadOnlyList<WorkflowSplicePromotionCandidate>? SplicePromotionCandidates = null);

/// <summary>
/// 多运行聚合分析器（analytics）：
/// 按步骤统计通过率、平均尝试次数、循环触发率、升级率、均耗时、分模型 Token/成本汇总与分轮次 KPI/缓存命中率分析。
/// </summary>
public static class WorkflowAnalyticsAggregator
{
    public static WorkflowAnalyticsResult Aggregate(
        IReadOnlyList<WorkflowRunAnalyticsInput> runs,
        string? workflowIdFilter = null,
        string? runIdFilter = null,
        bool includeRounds = false)
    {
        ArgumentNullException.ThrowIfNull(runs);

        string? normalizedFilter = string.IsNullOrWhiteSpace(workflowIdFilter) ? null : workflowIdFilter.Trim();
        string? normalizedRunId = string.IsNullOrWhiteSpace(runIdFilter) ? null : runIdFilter.Trim();
        bool shouldIncludeRounds = includeRounds || normalizedRunId is not null;

        IEnumerable<WorkflowRunAnalyticsInput> query = runs;
        if (normalizedFilter is not null)
        {
            query = query.Where(r => MatchesWorkflowFilter(r.Run.WorkflowId, normalizedFilter));
        }
        if (normalizedRunId is not null)
        {
            query = query.Where(r => string.Equals(r.Run.RunId, normalizedRunId, StringComparison.OrdinalIgnoreCase));
        }

        List<WorkflowRunAnalyticsInput> filtered = query.ToList();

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
        List<WorkflowStepExecutionRecord> nonSyntheticExecutions = [];

        foreach (WorkflowRunAnalyticsInput item in filtered)
        {
            CompiledWorkflowGraph? graph = TryDeserializeGraph(item.Run);
            foreach (WorkflowStepExecutionRecord exec in item.Executions)
            {
                if (IsSyntheticRetryGateExecution(exec, graph))
                {
                    continue;
                }

                nonSyntheticExecutions.Add(exec);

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

        IReadOnlyList<WorkflowRoundAnalytics>? rounds = shouldIncludeRounds
            ? AggregateRounds(filtered)
            : null;

        WorkflowReworkBreakdown reworkBreakdown = ComputeReworkBreakdown(nonSyntheticExecutions);
        IReadOnlyList<WorkflowBrickAnalytics> brickAnalytics = AggregateBricks(filtered);
        IReadOnlyList<WorkflowSplicePromotionCandidate> splicePromotionCandidates = AggregateSplicePromotionCandidates(filtered);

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
            modelUsage,
            rounds,
            reworkBreakdown,
            Bricks: brickAnalytics,
            SplicePromotionCandidates: splicePromotionCandidates);
    }

    /// <summary>
    /// 独立聚合运行期热插桩（Runtime Splice）高频模式，产出推荐沉淀到模板/Recipe 的 <c>SplicePromotionCandidates</c>（不污染文本教训表）。
    /// </summary>
    public static IReadOnlyList<WorkflowSplicePromotionCandidate> AggregateSplicePromotionCandidates(
        IReadOnlyList<WorkflowRunAnalyticsInput> runs,
        int minSpliceCount = 2)
    {
        ArgumentNullException.ThrowIfNull(runs);
        int threshold = Math.Max(1, minSpliceCount);

        Dictionary<(string BrickRef, string Op, string Anchor, string Exit), SpliceCandidateAccumulator> accMap =
            new(SpliceCandidateKeyComparer.Instance);

        foreach (WorkflowRunAnalyticsInput item in runs)
        {
            if (string.IsNullOrWhiteSpace(item.Run.SpliceHistoryJson))
            {
                continue;
            }

            List<WorkflowSpliceHistoryEntry>? history;
            try
            {
                history = JsonSerializer.Deserialize<List<WorkflowSpliceHistoryEntry>>(
                    item.Run.SpliceHistoryJson,
                    BoardJsonOptions.McpCompact);
            }
            catch (JsonException)
            {
                continue;
            }

            if (history is null || history.Count == 0)
            {
                continue;
            }

            foreach (WorkflowSpliceHistoryEntry entry in history)
            {
                if (string.IsNullOrWhiteSpace(entry.BrickRef) || string.IsNullOrWhiteSpace(entry.AnchorStepId))
                {
                    continue;
                }

                string brickRef = entry.BrickRef.Trim();
                string op = string.IsNullOrWhiteSpace(entry.Operation) ? "insert_before" : entry.Operation.Trim().ToLowerInvariant();
                string anchor = entry.AnchorStepId.Trim();
                string exit = string.IsNullOrWhiteSpace(entry.AnchorExit) ? string.Empty : entry.AnchorExit.Trim();

                (string, string, string, string) key = (brickRef, op, anchor, exit);
                if (!accMap.TryGetValue(key, out SpliceCandidateAccumulator? acc))
                {
                    acc = new SpliceCandidateAccumulator(brickRef, op, anchor, string.IsNullOrEmpty(exit) ? null : exit);
                    accMap[key] = acc;
                }

                acc.SpliceCount++;
                acc.RunIds.Add(item.Run.RunId);
                if (item.Run.TaskId is > 0)
                {
                    acc.TaskIds.Add(item.Run.TaskId.Value);
                }

                if (!string.IsNullOrWhiteSpace(item.Run.WorkflowId))
                {
                    acc.WorkflowIds.Add(item.Run.WorkflowId.Trim());
                }

                if (item.Run.Status == WorkflowRunStatus.Completed)
                {
                    acc.CompletedRunIds.Add(item.Run.RunId);
                }

                if (item.Run.IsTerminal)
                {
                    acc.TerminalRunIds.Add(item.Run.RunId);
                }

                if (!string.IsNullOrWhiteSpace(entry.Reason) && acc.SampleReasons.Count < 3)
                {
                    string reason = entry.Reason.Trim();
                    if (!acc.SampleReasons.Contains(reason, StringComparer.Ordinal))
                    {
                        acc.SampleReasons.Add(reason);
                    }
                }
            }
        }

        return accMap.Values
            .Where(a => a.SpliceCount >= threshold)
            .OrderByDescending(a => a.DistinctRunCount)
            .ThenByDescending(a => a.SpliceCount)
            .ThenBy(a => a.BrickRef, StringComparer.OrdinalIgnoreCase)
            .Select(a =>
            {
                double completionRate = a.TerminalRunIds.Count > 0
                    ? Math.Round((double)a.CompletedRunIds.Count / a.TerminalRunIds.Count, 4)
                    : 0d;
                string anchorDesc = string.IsNullOrWhiteSpace(a.AnchorExit)
                    ? $"{a.Operation} {a.AnchorStepId}"
                    : $"{a.Operation} {a.AnchorStepId}[exit:{a.AnchorExit}]";
                string rec = $"高频热插桩模式（{a.SpliceCount} 次 / {a.DistinctRunCount} 次运行）：建议将 '{a.BrickRef}'（{anchorDesc}）固化为仓库 Dynamic Recipe 或常驻模板。";
                return new WorkflowSplicePromotionCandidate(
                    BrickRef: a.BrickRef,
                    Operation: a.Operation,
                    AnchorStepId: a.AnchorStepId,
                    AnchorExit: a.AnchorExit,
                    SpliceCount: a.SpliceCount,
                    DistinctRunCount: a.DistinctRunCount,
                    DistinctTaskCount: a.TaskIds.Count,
                    PostSpliceCompletedRunCount: a.CompletedRunIds.Count,
                    PostSpliceCompletionRate: completionRate,
                    WorkflowIds: a.WorkflowIds.OrderBy(w => w, StringComparer.OrdinalIgnoreCase).ToList(),
                    SampleReasons: [.. a.SampleReasons],
                    Recommendation: rec);
            })
            .ToList();
    }

    public static IReadOnlyList<WorkflowBrickAnalytics> AggregateBricks(
        IReadOnlyList<WorkflowRunAnalyticsInput> runs,
        string? brickRefFilter = null)
    {
        ArgumentNullException.ThrowIfNull(runs);

        string? normalizedBrickFilter = string.IsNullOrWhiteSpace(brickRefFilter) ? null : brickRefFilter.Trim();
        Dictionary<string, BrickAccumulator> brickAccMap = new(StringComparer.OrdinalIgnoreCase);

        foreach (WorkflowRunAnalyticsInput item in runs)
        {
            CompiledWorkflowGraph? graph = TryDeserializeGraph(item.Run);
            if (graph is null)
            {
                continue;
            }

            List<(string BrickRef, HashSet<string> StepIdSet)> invocations = [];
            if (graph.SubflowDomains.Count > 0)
            {
                foreach (CompiledSubflowDomain domain in graph.SubflowDomains.Values)
                {
                    if (string.IsNullOrWhiteSpace(domain.SubflowRef))
                    {
                        continue;
                    }

                    HashSet<string> stepSet = new(domain.StepIds, StringComparer.Ordinal);
                    invocations.Add((domain.SubflowRef.Trim(), stepSet));
                }
            }
            else if (graph.Kind == WorkflowKind.Subflow && graph.Brick is not null && !string.IsNullOrWhiteSpace(graph.WorkflowId))
            {
                HashSet<string> stepSet = graph.Steps.Select(s => s.Id).ToHashSet(StringComparer.Ordinal);
                invocations.Add((graph.WorkflowId.Trim(), stepSet));
            }

            foreach ((string brickRef, HashSet<string> stepSet) in invocations)
            {
                if (normalizedBrickFilter is not null && !MatchesWorkflowFilter(brickRef, normalizedBrickFilter))
                {
                    continue;
                }

                List<WorkflowStepExecutionRecord> domainExecs = item.Executions
                    .Where(e => stepSet.Contains(e.StepId) && !IsSyntheticRetryGateExecution(e, graph))
                    .OrderBy(e => e.Sequence)
                    .ToList();
                if (domainExecs.Count == 0)
                {
                    continue;
                }

                if (!brickAccMap.TryGetValue(brickRef, out BrickAccumulator? acc))
                {
                    acc = new BrickAccumulator(brickRef);
                    brickAccMap[brickRef] = acc;
                }

                acc.RunIds.Add(item.Run.RunId);
                acc.InvocationCount++;

                double invDuration = 0d;
                bool hasDur = false;
                foreach (WorkflowStepExecutionRecord exec in domainExecs)
                {
                    acc.TotalInputTokens += Math.Max(0L, exec.InputTokens);
                    acc.TotalOutputTokens += Math.Max(0L, exec.OutputTokens);
                    acc.TotalCachedTokens += Math.Max(0L, exec.CachedTokens);
                    acc.TotalEstimatedCostUsd += Math.Max(0m, exec.EstimatedCostUsd);
                    acc.NonSyntheticStepCount++;

                    if (exec.EndedAtUtc.HasValue)
                    {
                        invDuration += Math.Max(0d, (exec.EndedAtUtc.Value - exec.StartedAtUtc).TotalSeconds);
                        hasDur = true;
                    }

                    if (TryResolveEffectiveReworkCause(exec, out Enum_ReworkCauseKind causeKind, out _)
                        && causeKind != Enum_ReworkCauseKind.HumanIntentOrAestheticChange
                        && causeKind != Enum_ReworkCauseKind.Unknown)
                    {
                        acc.TechnicalReworkCount++;
                    }
                }

                if (hasDur)
                {
                    acc.DurationsSeconds.Add(invDuration);
                }

                WorkflowStepExecutionRecord lastExec = domainExecs[^1];
                bool escalated = string.Equals(lastExec.NextStepId, WorkflowTargets.Escalate, StringComparison.Ordinal)
                    || string.Equals(lastExec.TransitionEdgeKind, WorkflowEdgeKind.OnMaxIterations.ToString(), StringComparison.OrdinalIgnoreCase)
                    || (item.Run.Status == WorkflowRunStatus.Escalated
                        && string.Equals(item.Executions.LastOrDefault()?.ExecutionId, lastExec.ExecutionId, StringComparison.Ordinal));
                bool failed = !escalated && (lastExec.Status == WorkflowStepExecutionStatus.Failed
                    || string.Equals(lastExec.NextStepId, WorkflowTargets.Fail, StringComparison.Ordinal)
                    || (item.Run.Status == WorkflowRunStatus.Failed
                        && string.Equals(item.Executions.LastOrDefault()?.ExecutionId, lastExec.ExecutionId, StringComparison.Ordinal)));

                if (escalated)
                {
                    acc.EscalatedCount++;
                }
                else if (failed)
                {
                    acc.FailedCount++;
                }
                else if (lastExec.Status == WorkflowStepExecutionStatus.Completed && IsPassingExecution(lastExec))
                {
                    acc.PassedCount++;
                }
            }
        }

        return brickAccMap.Values
            .OrderByDescending(a => a.InvocationCount)
            .ThenBy(a => a.BrickRef, StringComparer.OrdinalIgnoreCase)
            .Select(a =>
            {
                int terminal = a.PassedCount + a.EscalatedCount + a.FailedCount;
                double passRate = terminal > 0 ? Math.Round((double)a.PassedCount / terminal, 4) : 0d;
                double escRate = terminal > 0 ? Math.Round((double)a.EscalatedCount / terminal, 4) : 0d;
                double techReworkRate = a.NonSyntheticStepCount > 0
                    ? Math.Round((double)a.TechnicalReworkCount / a.NonSyntheticStepCount, 4)
                    : 0d;
                double? avgDur = a.DurationsSeconds.Count > 0 ? Math.Round(a.DurationsSeconds.Average(), 2) : null;

                return new WorkflowBrickAnalytics(
                    a.BrickRef,
                    a.RunIds.Count,
                    a.InvocationCount,
                    a.PassedCount,
                    a.EscalatedCount,
                    a.FailedCount,
                    passRate,
                    escRate,
                    techReworkRate,
                    avgDur,
                    a.TotalInputTokens,
                    a.TotalOutputTokens,
                    a.TotalCachedTokens,
                    Math.Round(a.TotalEstimatedCostUsd, 6));
            })
            .ToList();
    }

    public static bool IsSyntheticRetryGateExecution(
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph? graph = null)
    {
        ArgumentNullException.ThrowIfNull(exec);

        if (graph?.FindStep(exec.StepId)?.IsSyntheticRetryGate == true)
        {
            return true;
        }

        return !string.IsNullOrWhiteSpace(exec.StepId)
            && exec.StepId.EndsWith("__retry_gate", StringComparison.OrdinalIgnoreCase);
    }

    private static CompiledWorkflowGraph? TryDeserializeGraph(WorkflowRunRecord run)
    {
        if (string.IsNullOrWhiteSpace(run.CompiledGraphJson))
        {
            return null;
        }

        try
        {
            return WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
        }
        catch
        {
            return null;
        }
    }

    public static WorkflowReworkBreakdown ComputeReworkBreakdown(
        IReadOnlyList<WorkflowStepExecutionRecord> executions)
    {
        ArgumentNullException.ThrowIfNull(executions);

        Dictionary<Enum_ReworkCauseKind, ReworkCauseAccumulator> byCause = [];
        List<double> allReworkDurations = [];
        int totalReworkCount = 0;
        int technicalReworkCount = 0;
        int humanIntentCount = 0;
        int unknownCount = 0;
        long totalReworkTokens = 0;
        decimal totalReworkCostUsd = 0m;

        foreach (WorkflowStepExecutionRecord exec in executions)
        {
            if (!TryResolveEffectiveReworkCause(exec, out Enum_ReworkCauseKind causeKind, out Enum_CauseConfidence confidence))
            {
                continue;
            }

            totalReworkCount++;
            if (causeKind == Enum_ReworkCauseKind.HumanIntentOrAestheticChange)
            {
                humanIntentCount++;
            }
            else if (causeKind == Enum_ReworkCauseKind.Unknown)
            {
                unknownCount++;
            }
            else
            {
                technicalReworkCount++;
            }

            if (!byCause.TryGetValue(causeKind, out ReworkCauseAccumulator? acc))
            {
                acc = new ReworkCauseAccumulator(causeKind);
                byCause[causeKind] = acc;
            }

            acc.Count++;
            if (confidence == Enum_CauseConfidence.Explicit)
            {
                acc.ExplicitCount++;
            }
            else if (confidence == Enum_CauseConfidence.Inferred)
            {
                acc.InferredCount++;
            }

            long inTok = Math.Max(0L, exec.InputTokens);
            long outTok = Math.Max(0L, exec.OutputTokens);
            long cachedTok = Math.Max(0L, exec.CachedTokens);
            decimal cost = Math.Max(0m, exec.EstimatedCostUsd);

            acc.InputTokens += inTok;
            acc.OutputTokens += outTok;
            acc.CachedTokens += cachedTok;
            acc.EstimatedCostUsd += cost;

            totalReworkTokens += inTok + outTok;
            totalReworkCostUsd += cost;

            if (exec.EndedAtUtc.HasValue)
            {
                double dur = Math.Max(0d, (exec.EndedAtUtc.Value - exec.StartedAtUtc).TotalSeconds);
                acc.DurationsSeconds.Add(dur);
                allReworkDurations.Add(dur);
            }
        }

        List<WorkflowReworkCauseSummary> summaries = byCause.Values
            .OrderByDescending(a => a.Count)
            .ThenBy(a => (int)a.CauseKind)
            .Select(a => new WorkflowReworkCauseSummary(
                CauseKind: a.CauseKind,
                Count: a.Count,
                Share: totalReworkCount > 0 ? Math.Round((double)a.Count / totalReworkCount, 4) : 0d,
                ExplicitCount: a.ExplicitCount,
                InferredCount: a.InferredCount,
                TotalInputTokens: a.InputTokens,
                TotalOutputTokens: a.OutputTokens,
                TotalCachedTokens: a.CachedTokens,
                TotalTokens: a.InputTokens + a.OutputTokens,
                TotalEstimatedCostUsd: Math.Round(a.EstimatedCostUsd, 6),
                AverageDurationSeconds: a.DurationsSeconds.Count > 0
                    ? Math.Round(a.DurationsSeconds.Average(), 2)
                    : null))
            .ToList();

        double technicalReworkRate = executions.Count > 0
            ? Math.Round((double)technicalReworkCount / executions.Count, 4)
            : 0d;

        return new WorkflowReworkBreakdown(
            TotalReworkCount: totalReworkCount,
            TechnicalReworkCount: technicalReworkCount,
            HumanIntentChangeCount: humanIntentCount,
            UnknownCauseCount: unknownCount,
            TechnicalReworkRate: technicalReworkRate,
            TotalReworkTokens: totalReworkTokens,
            TotalReworkCostUsd: Math.Round(totalReworkCostUsd, 6),
            AverageReworkDurationSeconds: allReworkDurations.Count > 0
                ? Math.Round(allReworkDurations.Average(), 2)
                : null,
            ByCause: summaries);
    }

    internal static bool TryResolveEffectiveReworkCause(
        WorkflowStepExecutionRecord exec,
        out Enum_ReworkCauseKind causeKind,
        out Enum_CauseConfidence confidence)
    {
        if (exec.ReworkCauseKind != Enum_ReworkCauseKind.Unknown)
        {
            causeKind = exec.ReworkCauseKind;
            confidence = exec.ReworkCauseConfidence == Enum_CauseConfidence.Unknown
                ? Enum_CauseConfidence.Explicit
                : exec.ReworkCauseConfidence;
            return true;
        }

        if (!WorkflowRuntimeEngine.IsReworkExecution(exec))
        {
            causeKind = Enum_ReworkCauseKind.Unknown;
            confidence = Enum_CauseConfidence.Unknown;
            return false;
        }

        WorkflowReworkCauseAttribution inferred = WorkflowRuntimeEngine.ResolveReworkCause(
            exec.StepKind,
            exec.Status,
            exec.TransitionEdgeKind,
            exec.NextStepId,
            exec.Verdict,
            exec.Error,
            exec.Output?.Summary,
            exec.AdvanceRejectionCount);
        causeKind = inferred.Kind;
        confidence = inferred.Confidence;
        return true;
    }

    private static IReadOnlyList<WorkflowRoundAnalytics> AggregateRounds(IReadOnlyList<WorkflowRunAnalyticsInput> runs)
    {
        SortedDictionary<int, List<WorkflowStepExecutionRecord>> byRound = new();
        foreach (WorkflowRunAnalyticsInput item in runs)
        {
            foreach (WorkflowStepExecutionRecord exec in item.Executions.OrderBy(e => e.Sequence))
            {
                int roundIdx = Math.Max(1, exec.RoundIndex);
                if (!byRound.TryGetValue(roundIdx, out List<WorkflowStepExecutionRecord>? list))
                {
                    list = [];
                    byRound[roundIdx] = list;
                }

                list.Add(exec);
            }
        }

        if (byRound.Count == 0)
        {
            return [];
        }

        List<WorkflowRoundAnalytics> results = new(byRound.Count);
        Dictionary<string, double> previousMetrics = new(StringComparer.Ordinal);

        foreach ((int roundIdx, List<WorkflowStepExecutionRecord> execs) in byRound)
        {
            long inputTokens = 0;
            long outputTokens = 0;
            long cachedTokens = 0;
            decimal costUsd = 0m;
            double totalDuration = 0d;
            bool hasDuration = false;
            string? startCp = null;
            string? endCp = null;
            Dictionary<string, double> roundMetrics = new(StringComparer.Ordinal);

            foreach (WorkflowStepExecutionRecord exec in execs)
            {
                inputTokens += Math.Max(0L, exec.InputTokens);
                outputTokens += Math.Max(0L, exec.OutputTokens);
                cachedTokens += Math.Max(0L, exec.CachedTokens);
                costUsd += Math.Max(0m, exec.EstimatedCostUsd);

                if (exec.EndedAtUtc.HasValue)
                {
                    totalDuration += Math.Max(0d, (exec.EndedAtUtc.Value - exec.StartedAtUtc).TotalSeconds);
                    hasDuration = true;
                }

                if (startCp is null && !string.IsNullOrWhiteSpace(exec.BeforeCheckpointId))
                {
                    startCp = exec.BeforeCheckpointId.Trim();
                }

                if (!string.IsNullOrWhiteSpace(exec.AfterCheckpointId))
                {
                    endCp = exec.AfterCheckpointId.Trim();
                }

                ExtractNumericMetrics(exec.MetricsJson, roundMetrics);
            }

            double? cacheHitRate = ComputeSafeCacheHitRate(inputTokens, cachedTokens);

            Dictionary<string, double> metricDeltas = new(StringComparer.Ordinal);
            Dictionary<string, double?> metricGainPerMillionTokens = new(StringComparer.Ordinal);
            long roundTotalTokens = inputTokens + outputTokens;

            foreach ((string key, double currentVal) in roundMetrics)
            {
                if (previousMetrics.TryGetValue(key, out double prevVal))
                {
                    double delta = currentVal - prevVal;
                    if (double.IsFinite(delta))
                    {
                        metricDeltas[key] = Math.Round(delta, 6);
                        if (roundTotalTokens > 0)
                        {
                            double gain = delta / (roundTotalTokens / 1_000_000d);
                            metricGainPerMillionTokens[key] = double.IsFinite(gain) ? Math.Round(gain, 4) : null;
                        }
                        else
                        {
                            metricGainPerMillionTokens[key] = null;
                        }
                    }
                }

                previousMetrics[key] = currentVal;
            }

            results.Add(new WorkflowRoundAnalytics(
                RoundIndex: roundIdx,
                StepExecutionCount: execs.Count,
                DurationSeconds: hasDuration ? Math.Round(totalDuration, 2) : null,
                InputTokens: inputTokens,
                OutputTokens: outputTokens,
                CachedTokens: cachedTokens,
                EstimatedCostUsd: Math.Round(costUsd, 6),
                CacheHitRate: cacheHitRate,
                Metrics: roundMetrics,
                MetricDeltas: metricDeltas,
                MetricGainPerMillionTokens: metricGainPerMillionTokens,
                StartCheckpointId: startCp,
                EndCheckpointId: endCp));
        }

        return results;
    }

    private static double? ComputeSafeCacheHitRate(long inputTokens, long cachedTokens)
    {
        if (inputTokens <= 0 && cachedTokens <= 0)
        {
            return null;
        }

        if (inputTokens <= 0)
        {
            // Historical edge case where only cachedTokens was recorded
            return null;
        }

        long effectiveTotalInput = cachedTokens > inputTokens
            ? inputTokens + cachedTokens
            : inputTokens;
        if (effectiveTotalInput <= 0)
        {
            return null;
        }

        double ratio = (double)cachedTokens / effectiveTotalInput;
        if (!double.IsFinite(ratio))
        {
            return null;
        }

        return Math.Round(Math.Clamp(ratio, 0d, 1d), 4);
    }

    private static void ExtractNumericMetrics(string? metricsJson, Dictionary<string, double> target)
    {
        if (string.IsNullOrWhiteSpace(metricsJson))
        {
            return;
        }

        try
        {
            using JsonDocument doc = JsonDocument.Parse(metricsJson);
            if (doc.RootElement.ValueKind != JsonValueKind.Object)
            {
                return;
            }

            foreach (JsonProperty prop in doc.RootElement.EnumerateObject())
            {
                if (prop.Value.ValueKind == JsonValueKind.Number
                    && prop.Value.TryGetDouble(out double num)
                    && double.IsFinite(num))
                {
                    target[prop.Name] = num;
                }
            }
        }
        catch (JsonException)
        {
            // Ignore malformed metrics JSON
        }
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

    private sealed class ReworkCauseAccumulator(Enum_ReworkCauseKind causeKind)
    {
        public Enum_ReworkCauseKind CauseKind { get; } = causeKind;
        public int Count { get; set; }
        public int ExplicitCount { get; set; }
        public int InferredCount { get; set; }
        public long InputTokens { get; set; }
        public long OutputTokens { get; set; }
        public long CachedTokens { get; set; }
        public decimal EstimatedCostUsd { get; set; }
        public List<double> DurationsSeconds { get; } = [];
    }

    private sealed class BrickAccumulator(string brickRef)
    {
        public string BrickRef { get; } = brickRef;
        public HashSet<string> RunIds { get; } = new(StringComparer.Ordinal);
        public int InvocationCount { get; set; }
        public int PassedCount { get; set; }
        public int EscalatedCount { get; set; }
        public int FailedCount { get; set; }
        public int NonSyntheticStepCount { get; set; }
        public int TechnicalReworkCount { get; set; }
        public List<double> DurationsSeconds { get; } = [];
        public long TotalInputTokens { get; set; }
        public long TotalOutputTokens { get; set; }
        public long TotalCachedTokens { get; set; }
        public decimal TotalEstimatedCostUsd { get; set; }
    }

    private sealed class SpliceCandidateAccumulator(
        string brickRef,
        string operation,
        string anchorStepId,
        string? anchorExit)
    {
        public string BrickRef { get; } = brickRef;
        public string Operation { get; } = operation;
        public string AnchorStepId { get; } = anchorStepId;
        public string? AnchorExit { get; } = anchorExit;
        public int SpliceCount { get; set; }
        public HashSet<string> RunIds { get; } = new(StringComparer.Ordinal);
        public HashSet<long> TaskIds { get; } = [];
        public HashSet<string> WorkflowIds { get; } = new(StringComparer.OrdinalIgnoreCase);
        public HashSet<string> CompletedRunIds { get; } = new(StringComparer.Ordinal);
        public HashSet<string> TerminalRunIds { get; } = new(StringComparer.Ordinal);
        public List<string> SampleReasons { get; } = [];
        public int DistinctRunCount => RunIds.Count;
    }

    private sealed class SpliceCandidateKeyComparer : IEqualityComparer<(string BrickRef, string Op, string Anchor, string Exit)>
    {
        public static SpliceCandidateKeyComparer Instance { get; } = new();

        public bool Equals((string BrickRef, string Op, string Anchor, string Exit) x, (string BrickRef, string Op, string Anchor, string Exit) y)
        {
            return string.Equals(x.BrickRef, y.BrickRef, StringComparison.OrdinalIgnoreCase)
                && string.Equals(x.Op, y.Op, StringComparison.OrdinalIgnoreCase)
                && string.Equals(x.Anchor, y.Anchor, StringComparison.Ordinal)
                && string.Equals(x.Exit, y.Exit, StringComparison.Ordinal);
        }

        public int GetHashCode((string BrickRef, string Op, string Anchor, string Exit) obj)
        {
            return HashCode.Combine(
                StringComparer.OrdinalIgnoreCase.GetHashCode(obj.BrickRef),
                StringComparer.OrdinalIgnoreCase.GetHashCode(obj.Op),
                StringComparer.Ordinal.GetHashCode(obj.Anchor),
                StringComparer.Ordinal.GetHashCode(obj.Exit));
        }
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
