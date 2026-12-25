using System.Text;
using System.Text.Json;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Workflow.Engine;

public sealed class WorkflowTraceExportInput
{
    public string? RepoId { get; init; }
    public TaskDetailSnapshot? TaskDetail { get; init; }
    public TaskGovernanceDetail? Governance { get; init; }
    public IReadOnlyList<TestRunSpan> TestRunSpans { get; init; } = [];
    public WorkflowRunRecord? WorkflowRun { get; init; }
    public IReadOnlyList<WorkflowStepExecutionRecord> StepExecutions { get; init; } = [];
    public int BudgetBytes { get; init; } = WorkflowTraceExporter.DefaultBudgetBytes;
}

public sealed class WorkflowTraceResult
{
    public string SourceKind { get; set; } = string.Empty;
    public string? RepoId { get; set; }
    public long? TaskId { get; set; }
    public string? RunId { get; set; }
    public string? WorkflowId { get; set; }
    public string? WorkflowName { get; set; }
    public string? TaskTitle { get; set; }
    public string? TaskStatus { get; set; }
    public string? ExecutionMode { get; set; }
    public string? RunStatus { get; set; }
    public long? ParentTaskId { get; set; }
    public int SubtaskCount { get; set; }
    public int BudgetBytes { get; set; }
    public int ActualBytes { get; set; }
    public bool Truncated { get; set; }
    public WorkflowTraceOmittedCounts OmittedCounts { get; set; } = new();
    public List<WorkflowTraceStage> KeyStages { get; set; } = [];
    public List<WorkflowTraceEvent> TaskEvents { get; set; } = [];
    public List<WorkflowTraceRound> TaskRoundRecords { get; set; } = [];
    public List<WorkflowTraceParentAuditRound> TaskParentAuditRounds { get; set; } = [];
    public List<WorkflowTraceStepExecution> WorkflowStepExecutions { get; set; } = [];
    public List<WorkflowTraceTestRunSpan> TestRunSpans { get; set; } = [];
    public List<WorkflowTraceArtifact> Artifacts { get; set; } = [];
    public WorkflowReworkBreakdown? ReworkBreakdown { get; set; }
    public List<string> DistillationHints { get; set; } = [];
}

public sealed class WorkflowTraceOmittedCounts
{
    public int KeyStages { get; set; }
    public int TaskEvents { get; set; }
    public int TaskRoundRecords { get; set; }
    public int TaskParentAuditRounds { get; set; }
    public int WorkflowStepExecutions { get; set; }
    public int TestRunSpans { get; set; }
    public int Artifacts { get; set; }
}

public sealed class WorkflowTraceStage
{
    public string Source { get; set; } = string.Empty;
    public string Stage { get; set; } = string.Empty;
    public string? Status { get; set; }
    public int Attempt { get; set; } = 1;
    public string? Detail { get; set; }
    public DateTimeOffset StartedAtUtc { get; set; }
    public DateTimeOffset? EndedAtUtc { get; set; }
    public double? DurationSeconds { get; set; }
}

public sealed class WorkflowTraceEvent
{
    public long Id { get; set; }
    public string Kind { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
    public string? Detail { get; set; }
    public DateTimeOffset CreatedAtUtc { get; set; }
}

public sealed class WorkflowTraceRound
{
    public int RoundNumber { get; set; }
    public string TriggerEvent { get; set; } = string.Empty;
    public int PlanVersion { get; set; }
    public int ScopeRevision { get; set; }
    public int OutOfScopeCount { get; set; }
    public string ReviewVerdict { get; set; } = string.Empty;
    public string? TestRunId { get; set; }
    public string? TestStatus { get; set; }
    public string? DeliveredRef { get; set; }
    public List<string> Unresolved { get; set; } = [];
    public DateTimeOffset OpenedAtUtc { get; set; }
    public DateTimeOffset? ClosedAtUtc { get; set; }
}

public sealed class WorkflowTraceParentAuditRound
{
    public int RoundNumber { get; set; }
    public string AuditorId { get; set; } = string.Empty;
    public string AuditorRole { get; set; } = string.Empty;
    public string Verdict { get; set; } = string.Empty;
    public string? Summary { get; set; }
    public List<string> Findings { get; set; } = [];
    public string? ReportPath { get; set; }
    public DateTimeOffset AuditedAtUtc { get; set; }
}

public sealed class WorkflowTraceStepExecution
{
    public int Sequence { get; set; }
    public string ExecutionId { get; set; } = string.Empty;
    public string StepId { get; set; } = string.Empty;
    public WorkflowStepKind StepKind { get; set; }
    public string? SubflowInstanceId { get; set; }
    public string? SubflowDomainId { get; set; }
    public int GlobalAttempt { get; set; }
    public int LoopIteration { get; set; }
    public WorkflowStepExecutionStatus Status { get; set; }
    public string? AdapterName { get; set; }
    public string? Model { get; set; }
    public double? DurationSeconds { get; set; }
    public long InputTokens { get; set; }
    public long OutputTokens { get; set; }
    public long CachedTokens { get; set; }
    public decimal EstimatedCostUsd { get; set; }
    public List<string> SkillsUsed { get; set; } = [];
    public int AdvanceRejectionCount { get; set; }
    public Enum_ReworkCauseKind ReworkCauseKind { get; set; } = Enum_ReworkCauseKind.Unknown;
    public Enum_CauseConfidence ReworkCauseConfidence { get; set; } = Enum_CauseConfidence.Unknown;
    public string? ReworkCauseNote { get; set; }
    public string? Verdict { get; set; }
    public string? NextStepId { get; set; }
    public string? TransitionEdgeKind { get; set; }
    public string? Summary { get; set; }
    public string? ArtifactPath { get; set; }
    public string? Error { get; set; }
    public DateTimeOffset StartedAtUtc { get; set; }
    public DateTimeOffset? EndedAtUtc { get; set; }
}

public sealed class WorkflowTraceTestRunSpan
{
    public string RunId { get; set; } = string.Empty;
    public string Kind { get; set; } = string.Empty;
    public string VerifyPreset { get; set; } = string.Empty;
    public string Status { get; set; } = string.Empty;
    public DateTimeOffset EnqueuedAtUtc { get; set; }
    public DateTimeOffset? StartedAtUtc { get; set; }
    public DateTimeOffset? EndedAtUtc { get; set; }
}

public sealed class WorkflowTraceArtifact
{
    public string Path { get; set; } = string.Empty;
    public string Source { get; set; } = string.Empty;
    public string? Role { get; set; }
    public long? SizeBytes { get; set; }
    public string? Description { get; set; }
}

/// <summary>
/// AI 流程沉淀轨迹提炼器：
/// 从工单过程账本（StageSpans / TaskEvents / TaskRoundRecords / TaskParentAuditRounds / TestRunSpans / 产物）
/// 及工作流运行记录（WorkflowStepExecutions / 输出产物）中按字节预算提炼结构化轨迹，供 AI 归纳并生成可复用 YAML 工作流。
/// </summary>
public static class WorkflowTraceExporter
{
    public const int DefaultBudgetBytes = 16384;
    public const int MinBudgetBytes = 1024;
    public const int MaxBudgetBytes = 65536;

    public static WorkflowTraceResult Export(WorkflowTraceExportInput input)
    {
        ArgumentNullException.ThrowIfNull(input);

        if (input.TaskDetail is null && input.WorkflowRun is null)
        {
            throw new ArgumentException("导出轨迹需要至少提供工单快照（TaskDetail）或工作流运行记录（WorkflowRun）。");
        }

        int clampedBudget = Math.Clamp(
            input.BudgetBytes <= 0 ? DefaultBudgetBytes : input.BudgetBytes,
            MinBudgetBytes,
            MaxBudgetBytes);

        TaskItem? task = input.TaskDetail?.Task;
        WorkflowRunRecord? run = input.WorkflowRun;

        string sourceKind = run is not null
            ? (run.CarrierKind == WorkflowCarrierKind.SessionLocal ? "session_local_run" : "task_bound_run")
            : "task";

        List<WorkflowTraceStage> keyStages = BuildKeyStages(input.TaskDetail, input.StepExecutions);
        List<WorkflowTraceEvent> events = BuildEvents(input.TaskDetail);
        List<WorkflowTraceRound> rounds = BuildRounds(input.Governance);
        List<WorkflowTraceParentAuditRound> parentAudits = BuildParentAuditRounds(input.Governance);
        List<WorkflowTraceStepExecution> stepExecutions = BuildStepExecutions(input.StepExecutions, TryDeserializeCompiledGraph(run));
        List<WorkflowTraceTestRunSpan> testSpans = BuildTestRunSpans(input.TestRunSpans);
        List<WorkflowTraceArtifact> artifacts = BuildArtifacts(input.TaskDetail, input.Governance, run, input.StepExecutions);
        WorkflowReworkBreakdown reworkBreakdown = WorkflowAnalyticsAggregator.ComputeReworkBreakdown(input.StepExecutions);
        List<string> hints = BuildDistillationHints(input.TaskDetail, input.Governance, run, stepExecutions, testSpans, artifacts, reworkBreakdown);

        WorkflowTraceResult trace = new()
        {
            SourceKind = sourceKind,
            RepoId = input.RepoId ?? run?.RepoId,
            TaskId = task?.Id ?? run?.TaskId,
            RunId = run?.RunId ?? task?.WorkflowRunId,
            WorkflowId = run?.WorkflowId ?? task?.WorkflowId,
            WorkflowName = run?.WorkflowName,
            TaskTitle = task is null ? null : TruncateChars(task.Title, 120),
            TaskStatus = task?.Status.ToString(),
            ExecutionMode = task?.ExecutionMode.ToString(),
            RunStatus = run?.Status.ToString(),
            ParentTaskId = task?.ParentTaskId,
            SubtaskCount = input.TaskDetail?.Subtasks.Count ?? 0,
            BudgetBytes = clampedBudget,
            KeyStages = keyStages,
            TaskEvents = events,
            TaskRoundRecords = rounds,
            TaskParentAuditRounds = parentAudits,
            WorkflowStepExecutions = stepExecutions,
            TestRunSpans = testSpans,
            Artifacts = artifacts,
            ReworkBreakdown = reworkBreakdown,
            DistillationHints = hints
        };

        return EnforceBudget(trace, clampedBudget);
    }

    private static List<WorkflowTraceStage> BuildKeyStages(
        TaskDetailSnapshot? detail,
        IReadOnlyList<WorkflowStepExecutionRecord> stepExecutions)
    {
        List<WorkflowTraceStage> stages = [];

        if (detail is not null)
        {
            foreach (TaskStageSpan span in detail.StageSpans.OrderBy(s => s.StartedAtUtc))
            {
                stages.Add(new WorkflowTraceStage
                {
                    Source = "task_stage",
                    Stage = span.Status.ToString(),
                    Status = span.EndedAtUtc.HasValue ? "Completed" : "Active",
                    Attempt = span.Attempt,
                    Detail = TruncateNullable(span.Note, 120),
                    StartedAtUtc = span.StartedAtUtc,
                    EndedAtUtc = span.EndedAtUtc,
                    DurationSeconds = span.EndedAtUtc.HasValue
                        ? Math.Round(Math.Max(0, (span.EndedAtUtc.Value - span.StartedAtUtc).TotalSeconds), 2)
                        : null
                });
            }
        }

        foreach (WorkflowStepExecutionRecord exec in stepExecutions.OrderBy(e => e.Sequence))
        {
            string? detailText = !string.IsNullOrWhiteSpace(exec.Verdict)
                ? $"verdict={exec.Verdict}" + (string.IsNullOrWhiteSpace(exec.NextStepId) ? string.Empty : $" -> {exec.NextStepId}")
                : (!string.IsNullOrWhiteSpace(exec.NextStepId) ? $"-> {exec.NextStepId}" : TruncateNullable(exec.Output?.Summary, 100));

            stages.Add(new WorkflowTraceStage
            {
                Source = "workflow_step",
                Stage = $"{exec.StepId} ({exec.StepKind})",
                Status = exec.Status.ToString(),
                Attempt = exec.GlobalAttempt,
                Detail = TruncateNullable(detailText, 120),
                StartedAtUtc = exec.StartedAtUtc,
                EndedAtUtc = exec.EndedAtUtc,
                DurationSeconds = exec.EndedAtUtc.HasValue
                    ? Math.Round(Math.Max(0, (exec.EndedAtUtc.Value - exec.StartedAtUtc).TotalSeconds), 2)
                    : null
            });
        }

        return stages;
    }

    private static List<WorkflowTraceEvent> BuildEvents(TaskDetailSnapshot? detail)
    {
        if (detail is null || detail.Events.Count == 0)
        {
            return [];
        }

        return detail.Events
            .OrderBy(e => e.CreatedAtUtc)
            .ThenBy(e => e.Id)
            .Select(e => new WorkflowTraceEvent
            {
                Id = e.Id,
                Kind = e.Kind.ToString(),
                Message = TruncateChars(e.Message, 160),
                Detail = TruncateNullable(e.Detail, 160),
                CreatedAtUtc = e.CreatedAtUtc
            })
            .ToList();
    }

    private static List<WorkflowTraceRound> BuildRounds(TaskGovernanceDetail? gov)
    {
        if (gov is null || gov.Rounds.Count == 0)
        {
            return [];
        }

        return gov.Rounds
            .OrderBy(r => r.RoundNumber)
            .Select(r => new WorkflowTraceRound
            {
                RoundNumber = r.RoundNumber,
                TriggerEvent = TruncateChars(r.TriggerEvent, 64),
                PlanVersion = r.PlanVersion,
                ScopeRevision = r.ScopeRevision,
                OutOfScopeCount = r.OutOfScopeCount,
                ReviewVerdict = r.ReviewVerdict.ToString(),
                TestRunId = r.TestRunId,
                TestStatus = r.TestStatus,
                DeliveredRef = r.DeliveredRef,
                Unresolved = r.Unresolved.Take(6).Select(u => TruncateChars(u, 100)).ToList(),
                OpenedAtUtc = r.OpenedAtUtc,
                ClosedAtUtc = r.ClosedAtUtc
            })
            .ToList();
    }

    private static List<WorkflowTraceParentAuditRound> BuildParentAuditRounds(TaskGovernanceDetail? gov)
    {
        if (gov is null || gov.ParentAuditRounds.Count == 0)
        {
            return [];
        }

        return gov.ParentAuditRounds
            .OrderBy(a => a.RoundNumber)
            .Select(a => new WorkflowTraceParentAuditRound
            {
                RoundNumber = a.RoundNumber,
                AuditorId = a.AuditorId,
                AuditorRole = a.AuditorRole,
                Verdict = a.Verdict.ToString(),
                Summary = TruncateNullable(a.Summary, 160),
                Findings = a.Findings.Take(6).Select(f => TruncateChars(f, 120)).ToList(),
                ReportPath = a.ReportPath,
                AuditedAtUtc = a.AuditedAtUtc
            })
            .ToList();
    }

    private static CompiledWorkflowGraph? TryDeserializeCompiledGraph(WorkflowRunRecord? run)
    {
        if (run is null || string.IsNullOrWhiteSpace(run.CompiledGraphJson))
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

    private static List<WorkflowTraceStepExecution> BuildStepExecutions(
        IReadOnlyList<WorkflowStepExecutionRecord> executions,
        CompiledWorkflowGraph? graph)
    {
        if (executions.Count == 0)
        {
            return [];
        }

        return executions
            .OrderBy(e => e.Sequence)
            .Select(e =>
            {
                bool hasCause = WorkflowAnalyticsAggregator.TryResolveEffectiveReworkCause(
                    e,
                    out Enum_ReworkCauseKind causeKind,
                    out Enum_CauseConfidence causeConfidence);
                string? causeNote = !string.IsNullOrWhiteSpace(e.ReworkCauseNote)
                    ? e.ReworkCauseNote
                    : (hasCause ? (e.Error ?? e.Output?.Summary) : null);

                return new WorkflowTraceStepExecution
                {
                    Sequence = e.Sequence,
                    ExecutionId = e.ExecutionId,
                    StepId = e.StepId,
                    StepKind = e.StepKind,
                    SubflowInstanceId = e.SubflowInstanceId,
                    SubflowDomainId = e.SubflowDomainId,
                    GlobalAttempt = e.GlobalAttempt,
                    LoopIteration = e.LoopIteration,
                    Status = e.Status,
                    AdapterName = e.AdapterName,
                    Model = e.Model,
                    DurationSeconds = e.EndedAtUtc.HasValue
                        ? Math.Round(Math.Max(0, (e.EndedAtUtc.Value - e.StartedAtUtc).TotalSeconds), 2)
                        : null,
                    InputTokens = e.InputTokens,
                    OutputTokens = e.OutputTokens,
                    CachedTokens = e.CachedTokens,
                    EstimatedCostUsd = e.EstimatedCostUsd,
                    SkillsUsed = graph?.FindStep(e.StepId)?.SkillRefs.ToList() ?? [],
                    AdvanceRejectionCount = e.AdvanceRejectionCount,
                    ReworkCauseKind = hasCause ? causeKind : Enum_ReworkCauseKind.Unknown,
                    ReworkCauseConfidence = hasCause ? causeConfidence : Enum_CauseConfidence.Unknown,
                    ReworkCauseNote = TruncateNullable(causeNote, 160),
                    Verdict = e.Verdict,
                    NextStepId = e.NextStepId,
                    TransitionEdgeKind = e.TransitionEdgeKind,
                    Summary = TruncateNullable(e.Output?.Summary, 160),
                    ArtifactPath = e.Output?.ArtifactPath,
                    Error = TruncateNullable(e.Error, 160),
                    StartedAtUtc = e.StartedAtUtc,
                    EndedAtUtc = e.EndedAtUtc
                };
            })
            .ToList();
    }

    private static List<WorkflowTraceTestRunSpan> BuildTestRunSpans(IReadOnlyList<TestRunSpan> spans)
    {
        if (spans.Count == 0)
        {
            return [];
        }

        return spans
            .OrderBy(s => s.EnqueuedAtUtc)
            .Select(s => new WorkflowTraceTestRunSpan
            {
                RunId = s.RunId,
                Kind = s.Kind.ToString(),
                VerifyPreset = s.VerifyPreset,
                Status = s.Status.ToString(),
                EnqueuedAtUtc = s.EnqueuedAtUtc,
                StartedAtUtc = s.StartedAtUtc,
                EndedAtUtc = s.EndedAtUtc
            })
            .ToList();
    }

    private static List<WorkflowTraceArtifact> BuildArtifacts(
        TaskDetailSnapshot? detail,
        TaskGovernanceDetail? gov,
        WorkflowRunRecord? run,
        IReadOnlyList<WorkflowStepExecutionRecord> stepExecutions)
    {
        Dictionary<string, WorkflowTraceArtifact> byPath = new(StringComparer.OrdinalIgnoreCase);

        void Upsert(string? path, string source, string? role, long? sizeBytes, string? description)
        {
            if (string.IsNullOrWhiteSpace(path))
            {
                return;
            }

            string normalized = path.Replace('\\', '/').Trim();
            if (!byPath.TryGetValue(normalized, out WorkflowTraceArtifact? existing))
            {
                byPath[normalized] = new WorkflowTraceArtifact
                {
                    Path = normalized,
                    Source = source,
                    Role = role,
                    SizeBytes = sizeBytes,
                    Description = TruncateNullable(description, 100)
                };
                return;
            }

            existing.Role ??= role;
            existing.SizeBytes ??= sizeBytes;
            existing.Description ??= TruncateNullable(description, 100);
        }

        if (detail is not null)
        {
            if (!string.IsNullOrWhiteSpace(detail.Task.PlanDocPath))
            {
                Upsert(detail.Task.PlanDocPath, "task_plan", "plan", null, "工单方案文档");
            }

            if (!string.IsNullOrWhiteSpace(detail.Task.WalkthroughDocPath))
            {
                Upsert(detail.Task.WalkthroughDocPath, "task_walkthrough", "walkthrough", null, "工单 Walkthrough");
            }

            foreach (TaskStorageFileInfo file in detail.WorkspaceFiles)
            {
                Upsert(file.RelativePath, "task_storage", file.Role, file.SizeBytes, file.Caption);
            }

            foreach (TaskAttachment att in detail.Attachments)
            {
                Upsert(att.RelativePath ?? att.FileName, "task_attachment", att.OwnerKind.ToString(), att.SizeBytes, att.Caption);
            }
        }

        if (gov is not null)
        {
            foreach (TaskParentAuditRound audit in gov.ParentAuditRounds)
            {
                if (!string.IsNullOrWhiteSpace(audit.ReportPath))
                {
                    Upsert(audit.ReportPath, "parent_audit", "audit_report", null, $"第 {audit.RoundNumber} 轮审计报告");
                }
            }
        }

        foreach (WorkflowStepExecutionRecord exec in stepExecutions)
        {
            if (exec.Output is null)
            {
                continue;
            }

            if (!string.IsNullOrWhiteSpace(exec.Output.ArtifactPath))
            {
                Upsert(exec.Output.ArtifactPath, "workflow_step", exec.StepId, null, exec.Output.Summary);
            }

            foreach ((string key, string val) in exec.Output.Artifacts)
            {
                Upsert(val, "workflow_step", $"{exec.StepId}:{key}", null, null);
            }
        }

        if (run is not null
            && run.CarrierKind == WorkflowCarrierKind.SessionLocal
            && !string.IsNullOrWhiteSpace(run.StorageDirPath)
            && Directory.Exists(run.StorageDirPath))
        {
            foreach (string fullPath in Directory.EnumerateFiles(run.StorageDirPath, "*", SearchOption.AllDirectories).OrderBy(p => p, StringComparer.OrdinalIgnoreCase).Take(64))
            {
                string rel = Path.GetRelativePath(run.StorageDirPath, fullPath).Replace('\\', '/');
                long? len = null;
                try { len = new FileInfo(fullPath).Length; } catch { /* ignore */ }
                Upsert(rel, "session_local_storage", null, len, null);
            }
        }

        return byPath.Values.OrderBy(a => a.Path, StringComparer.OrdinalIgnoreCase).ToList();
    }

    private static List<string> BuildDistillationHints(
        TaskDetailSnapshot? detail,
        TaskGovernanceDetail? gov,
        WorkflowRunRecord? run,
        List<WorkflowTraceStepExecution> stepExecutions,
        List<WorkflowTraceTestRunSpan> testSpans,
        List<WorkflowTraceArtifact> artifacts,
        WorkflowReworkBreakdown reworkBreakdown)
    {
        List<string> hints = [];

        if (detail?.Subtasks.Count > 0)
        {
            hints.Add($"包含 {detail.Subtasks.Count} 个子工单，可参考 builtin:parent-wrapup-audit 编排汇总与独立审计闭单阶段。");
        }

        int distinctTestRuns = testSpans
            .Select(s => s.RunId.Split('#')[0])
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .Count();
        if (distinctTestRuns > 1)
        {
            hints.Add($"检测到 {distinctTestRuns} 次托管测试运行，建议在工作流中复用 builtin:test-verify-loop 或 builtin:code-verify-review-loop。");
        }

        if (gov?.ParentAuditRounds.Count > 0)
        {
            hints.Add($"包含 {gov.ParentAuditRounds.Count} 轮父单独立审计，建议嵌入 builtin:independent-review-loop 与 governanceBridge=record_parent_audit。");
        }
        else if (gov?.Reviews.Count > 0)
        {
            hints.Add("包含评审记录，建议在代码交付前配置 evidenceKind=review 与 governanceBridge=record_review。");
        }

        List<string> subflows = stepExecutions
            .Where(s => !string.IsNullOrWhiteSpace(s.SubflowInstanceId))
            .Select(s => s.SubflowInstanceId!)
            .Distinct(StringComparer.Ordinal)
            .ToList();
        if (subflows.Count > 0)
        {
            hints.Add($"运行已展开子流程实例：{string.Join(", ", subflows)}。");
        }

        if (run is not null && run.LoopDomainIterations.Count > 0)
        {
            hints.Add($"触发过有界循环：{string.Join(", ", run.LoopDomainIterations.Select(kv => $"{kv.Key}={kv.Value}"))}。");
        }

        if (artifacts.Count > 0)
        {
            hints.Add($"共采集 {artifacts.Count} 项产物，可用于定义工作流 steps[].outputs 与 check.artifactPath。");
        }

        if (reworkBreakdown.TotalReworkCount > 0)
        {
            string topCauses = string.Join(
                ", ",
                reworkBreakdown.ByCause.Take(3).Select(c => $"{c.CauseKind}={c.Count}"));
            hints.Add($"SET 返工归因：总返工 {reworkBreakdown.TotalReworkCount} 次（技术返工 {reworkBreakdown.TechnicalReworkCount}，人工意图/审美微调 {reworkBreakdown.HumanIntentChangeCount}；分布：{topCauses}）。");
        }

        hints.Add("沉淀流程标准闭环：编写 YAML → `agentboard wf validate` → `agentboard wf preview` → `agentboard wf save --scope global|repo|task_worktree`。");
        return hints;
    }

    private static WorkflowTraceResult EnforceBudget(WorkflowTraceResult trace, int budgetBytes)
    {
        trace.ActualBytes = budgetBytes;

        if (MeasureBytes(trace) <= budgetBytes)
        {
            return FinalizeActualBytes(trace, budgetBytes);
        }

        // 1. Drop distillation hints first
        while (trace.DistillationHints.Count > 0 && MeasureBytes(trace) > budgetBytes)
        {
            trace.DistillationHints.RemoveAt(trace.DistillationHints.Count - 1);
            trace.Truncated = true;
        }

        // 2. Strip verbose text details on individual items before dropping records
        if (MeasureBytes(trace) > budgetBytes)
        {
            foreach (WorkflowTraceEvent ev in trace.TaskEvents)
            {
                ev.Detail = null;
                ev.Message = TruncateChars(ev.Message, 80);
            }
            foreach (WorkflowTraceStepExecution step in trace.WorkflowStepExecutions)
            {
                step.Summary = TruncateNullable(step.Summary, 64);
                step.Error = TruncateNullable(step.Error, 64);
                step.ReworkCauseNote = TruncateNullable(step.ReworkCauseNote, 64);
            }
            foreach (WorkflowTraceArtifact art in trace.Artifacts)
            {
                art.Description = null;
            }
            foreach (WorkflowTraceParentAuditRound audit in trace.TaskParentAuditRounds)
            {
                audit.Findings = audit.Findings.Take(2).Select(f => TruncateChars(f, 64)).ToList();
                audit.Summary = TruncateNullable(audit.Summary, 64);
            }
            foreach (WorkflowTraceRound round in trace.TaskRoundRecords)
            {
                round.Unresolved = round.Unresolved.Take(2).Select(u => TruncateChars(u, 64)).ToList();
            }
            foreach (WorkflowTraceStage st in trace.KeyStages)
            {
                st.Detail = TruncateNullable(st.Detail, 64);
            }
            trace.Truncated = true;
        }

        // 3. Trim lists in priority order (keep most recent / highest value items)
        while (trace.TaskEvents.Count > 0 && MeasureBytes(trace) > budgetBytes)
        {
            // Keep latest events, drop oldest
            trace.TaskEvents.RemoveAt(0);
            trace.OmittedCounts.TaskEvents++;
            trace.Truncated = true;
        }

        while (trace.Artifacts.Count > 0 && MeasureBytes(trace) > budgetBytes)
        {
            trace.Artifacts.RemoveAt(trace.Artifacts.Count - 1);
            trace.OmittedCounts.Artifacts++;
            trace.Truncated = true;
        }

        while (trace.TestRunSpans.Count > 0 && MeasureBytes(trace) > budgetBytes)
        {
            trace.TestRunSpans.RemoveAt(0);
            trace.OmittedCounts.TestRunSpans++;
            trace.Truncated = true;
        }

        while (trace.TaskRoundRecords.Count > 0 && MeasureBytes(trace) > budgetBytes)
        {
            trace.TaskRoundRecords.RemoveAt(0);
            trace.OmittedCounts.TaskRoundRecords++;
            trace.Truncated = true;
        }

        while (trace.TaskParentAuditRounds.Count > 0 && MeasureBytes(trace) > budgetBytes)
        {
            trace.TaskParentAuditRounds.RemoveAt(0);
            trace.OmittedCounts.TaskParentAuditRounds++;
            trace.Truncated = true;
        }

        while (trace.WorkflowStepExecutions.Count > 0 && MeasureBytes(trace) > budgetBytes)
        {
            trace.WorkflowStepExecutions.RemoveAt(0);
            trace.OmittedCounts.WorkflowStepExecutions++;
            trace.Truncated = true;
        }

        while (trace.KeyStages.Count > 0 && MeasureBytes(trace) > budgetBytes)
        {
            trace.KeyStages.RemoveAt(0);
            trace.OmittedCounts.KeyStages++;
            trace.Truncated = true;
        }

        if (MeasureBytes(trace) > budgetBytes)
        {
            trace.ReworkBreakdown = null;
            trace.TaskTitle = TruncateNullable(trace.TaskTitle, 32);
            trace.WorkflowName = TruncateNullable(trace.WorkflowName, 32);
        }

        if (MeasureBytes(trace) > budgetBytes)
        {
            trace = new WorkflowTraceResult
            {
                SourceKind = trace.SourceKind,
                RepoId = trace.RepoId,
                TaskId = trace.TaskId,
                RunId = trace.RunId,
                WorkflowId = trace.WorkflowId,
                TaskStatus = trace.TaskStatus,
                RunStatus = trace.RunStatus,
                BudgetBytes = budgetBytes,
                ActualBytes = budgetBytes,
                Truncated = true,
                OmittedCounts = trace.OmittedCounts
            };
        }

        return FinalizeActualBytes(trace, budgetBytes);
    }

    private static WorkflowTraceResult FinalizeActualBytes(WorkflowTraceResult trace, int budgetBytes)
    {
        for (int pass = 0; pass < 3; pass++)
        {
            int measured = MeasureBytes(trace);
            if (measured <= budgetBytes)
            {
                trace.ActualBytes = measured;
                int reMeasured = MeasureBytes(trace);
                if (reMeasured <= budgetBytes)
                {
                    trace.ActualBytes = reMeasured;
                    if (MeasureBytes(trace) == reMeasured)
                    {
                        break;
                    }
                }
            }
            else
            {
                trace.ActualBytes = measured;
            }
        }

        return trace;
    }

    private static int MeasureBytes(WorkflowTraceResult trace)
    {
        string json = JsonSerializer.Serialize(trace, BoardJsonOptions.McpCompact);
        return Encoding.UTF8.GetByteCount(json);
    }

    private static string TruncateChars(string text, int maxChars)
    {
        if (string.IsNullOrEmpty(text) || text.Length <= maxChars)
        {
            return text;
        }

        return maxChars <= 1 ? text[..maxChars] : $"{text[..(maxChars - 1)]}…";
    }

    private static string? TruncateNullable(string? text, int maxChars)
    {
        return string.IsNullOrWhiteSpace(text) ? null : TruncateChars(text.Trim(), maxChars);
    }
}
