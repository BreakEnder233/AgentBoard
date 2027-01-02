using System.Globalization;
using System.Text.Json;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Workflow.Engine;

public enum WorkflowDirectiveKind
{
    DispatchAgent = 0,
    RequestApproval = 1,
    RunVerify = 2,
    RequestDecision = 3,
    ExecuteDeliver = 4,
    Completed = 5,
    Escalated = 6,
    Failed = 7,
    Cancelled = 8,
    ExecutePublish = 9,
    DispatchParallel = 10
}

public sealed record WorkflowParallelBranchDirective(
    string BranchId,
    string CompiledBranchId,
    string ExecutionId,
    string StepToken,
    string? AdapterName,
    string? Model);

public sealed record WorkflowStepDirective(
    WorkflowDirectiveKind Kind,
    string RunId,
    WorkflowRunStatus RunStatus,
    string? StepId,
    string? ExecutionId,
    string? StepToken,
    string? ApprovalNonce,
    string? Message,
    IReadOnlyList<WorkflowParallelBranchDirective>? ParallelBranches = null);

public sealed class WorkflowStartOptions
{
    public required WorkflowCarrierKind CarrierKind { get; init; }
    public long? TaskId { get; init; }
    public string? RepoId { get; init; }
    public string? StorageDirPath { get; init; }
    public string? SessionId { get; init; }
    public string? AdapterName { get; init; }
    public string? Model { get; init; }
    public string? CreatorSessionId { get; init; }
    public string? CreatorAdapterName { get; init; }
    public string? OrchestratorTokenHash { get; init; }
    public IReadOnlyDictionary<string, string>? Inputs { get; init; }
    public DateTimeOffset? NowUtc { get; init; }
    public IWorkflowSkillResolver? SkillResolver { get; init; }
    public int InitialRound { get; init; } = 1;
}

public sealed record WorkflowStartResult(
    bool Succeeded,
    WorkflowRunRecord? Run,
    WorkflowStepExecutionRecord? InitialExecution,
    WorkflowStepDirective? Directive,
    IReadOnlyList<WorkflowDiagnostic> Diagnostics,
    IReadOnlyList<WorkflowStepExecutionRecord>? BranchExecutions = null);

public sealed class WorkflowAdvanceRequest
{
    public required string StepToken { get; init; }
    public string? ExpectedStepId { get; init; }
    public bool Succeeded { get; init; } = true;
    public bool? Approved { get; init; }
    public string? ApprovalNonce { get; init; }
    public string? BranchName { get; init; }
    public string? Verdict { get; init; }
    public string? Summary { get; init; }
    public string? Output { get; init; }
    public string? ArtifactPath { get; init; }
    public IReadOnlyDictionary<string, string>? Artifacts { get; init; }
    public IReadOnlyDictionary<string, string>? Fields { get; init; }
    public string? CandidateFingerprint { get; init; }
    public string? TestRunId { get; init; }
    public string? SessionId { get; init; }
    public string? AdapterName { get; init; }
    public string? Model { get; init; }
    public string? Error { get; init; }
    public DateTimeOffset? NowUtc { get; init; }
    public long InputTokensDelta { get; init; }
    public long OutputTokensDelta { get; init; }
    public long CachedTokensDelta { get; init; }
    public decimal EstimatedCostUsdDelta { get; init; }
    public string? UsageSource { get; init; }
    public string? MetricsJson { get; init; }
    public string? BeforeCheckpointId { get; init; }
    public string? AfterCheckpointId { get; init; }
    public Enum_ReworkCauseKind? ReworkCauseKind { get; init; }
    public Enum_CauseConfidence? ReworkCauseConfidence { get; init; }
    public string? ReworkCauseNote { get; init; }
}

public readonly record struct WorkflowReworkCauseAttribution(
    Enum_ReworkCauseKind Kind,
    Enum_CauseConfidence Confidence,
    string? Note);

public sealed record WorkflowEscalationSummary(
    string EscalatedStepId,
    string EscalatedStepTitle,
    string EscalatedStepKind,
    string Reason,
    bool CanApproveOverride,
    string? OverrideTargetStepId,
    string? OverrideTargetStepTitle,
    string? AutoApproveApprovalStepId,
    string? FinalApproveTargetStepId,
    string? FinalApproveTargetStepTitle,
    bool CanRemediate,
    string? RemediateTargetStepId,
    string? RemediateTargetStepTitle,
    IReadOnlyList<string> ArtifactPaths);

public sealed record WorkflowEscalationOverrideResult(
    bool Succeeded,
    WorkflowRunRecord? Run,
    WorkflowStepExecutionRecord? OverrideExecution,
    WorkflowStepExecutionRecord? AutoApprovedExecution,
    WorkflowStepExecutionRecord? NextExecution,
    WorkflowStepDirective? Directive,
    IReadOnlyList<WorkflowDiagnostic> Diagnostics,
    IReadOnlyList<WorkflowStepExecutionRecord>? NextBranchExecutions = null,
    bool PassedPreDeliveryApproval = false);

public sealed record WorkflowAdvanceResult(
    bool Succeeded,
    WorkflowRunRecord Run,
    WorkflowStepExecutionRecord? CompletedExecution,
    WorkflowStepExecutionRecord? NextExecution,
    WorkflowStepDirective Directive,
    CompiledWorkflowEdge? TransitionEdge = null,
    bool LoopLimitTriggered = false,
    bool MaxTotalStepsTriggered = false,
    IReadOnlyList<string>? ResetDomains = null,
    WorkflowDiagnostic? Error = null,
    bool BudgetExceededTriggered = false,
    bool ParallelJoinPending = false,
    IReadOnlyList<WorkflowStepExecutionRecord>? NextBranchExecutions = null,
    IReadOnlyList<WorkflowStepExecutionRecord>? CancelledBranchExecutions = null);

/// <summary>
/// 纯状态机工作流运行时引擎：
/// - 启动时冻结 CompiledGraphJson + WorkflowSourceSha256；
/// - 强验 StepToken 与 ApprovalNonce 防过期回调/重放；
/// - 双计数器：StepGlobalAttempts 全 Run 单调递增；LoopDomainIterations 仅在走有界循环边时自增，从域外进入子流程时重置域内计数；
/// - 全局硬熔断 maxTotalSteps。
/// </summary>
public sealed class WorkflowRuntimeEngine
{
    public static string BuildLoopKey(string? subflowDomainId, string stepId)
    {
        return string.IsNullOrEmpty(subflowDomainId)
            ? $"__root__::{stepId}"
            : $"{subflowDomainId}::{stepId}";
    }

    public static CompiledWorkflowGraph DeserializeCompiledGraph(WorkflowRunRecord run)
    {
        ArgumentNullException.ThrowIfNull(run);
        return JsonSerializer.Deserialize<CompiledWorkflowGraph>(run.CompiledGraphJson, BoardJsonOptions.McpCompact)
            ?? throw new InvalidOperationException($"无法反序列化工作流运行 '{run.RunId}' 的 CompiledGraphJson。");
    }

    /// <summary>
    /// 解析步骤生效的最大循环次数：优先读取已冻结的 <see cref="CompiledWorkflowStep.MaxIterations"/>；
    /// 若仍存在未冻结的 <see cref="CompiledWorkflowStep.MaxIterationsTemplate"/>，则基于运行期输入逐层求值并钳位至 [1, 50]。
    /// </summary>
    public static int? ResolveEffectiveMaxIterations(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step)
    {
        ArgumentNullException.ThrowIfNull(run);
        ArgumentNullException.ThrowIfNull(graph);
        ArgumentNullException.ThrowIfNull(step);

        if (!string.IsNullOrWhiteSpace(step.MaxIterationsTemplate))
        {
            Dictionary<string, string> rootInputs = WorkflowPromptComposer.ResolveRootInputs(run, graph);
            WorkflowTemplateContext ctx = WorkflowPromptComposer.BuildInputsOnlyContextForStep(graph, step, rootInputs);
            string rendered = WorkflowTemplateRenderer.ContainsTemplateToken(step.MaxIterationsTemplate)
                ? WorkflowTemplateRenderer.Render(step.MaxIterationsTemplate, ctx).Trim()
                : step.MaxIterationsTemplate.Trim();
            if (int.TryParse(rendered, NumberStyles.Integer, CultureInfo.InvariantCulture, out int parsed))
            {
                return Math.Clamp(parsed, WorkflowLimits.MinMaxIterations, WorkflowLimits.MaxMaxIterations);
            }
        }

        return step.MaxIterations;
    }

    /// <summary>
    /// 解析步骤执行期生效的模型名：若 <see cref="CompiledWorkflowStep.Model"/> 含 <c>{{...}}</c> 模板占位符，
    /// 则结合运行期输入渲染；渲染结果为空、仍含未解析模板符或异常时安全回退至 <see cref="WorkflowRunRecord.Model"/>。
    /// </summary>
    public static string? ResolveStepExecutionModel(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step)
    {
        ArgumentNullException.ThrowIfNull(run);
        ArgumentNullException.ThrowIfNull(graph);
        ArgumentNullException.ThrowIfNull(step);

        if (string.IsNullOrWhiteSpace(step.Model))
        {
            return run.Model;
        }

        string rawModel = step.Model.Trim();
        if (!WorkflowTemplateRenderer.ContainsTemplateToken(rawModel))
        {
            return rawModel;
        }

        try
        {
            Dictionary<string, string> rootInputs = WorkflowPromptComposer.ResolveRootInputs(run, graph);
            WorkflowTemplateContext ctx = WorkflowPromptComposer.BuildInputsOnlyContextForStep(
                graph,
                step,
                rootInputs,
                Math.Max(1, run.CurrentRound));
            string rendered = WorkflowTemplateRenderer.Render(rawModel, ctx).Trim();
            if (!string.IsNullOrWhiteSpace(rendered) && !WorkflowTemplateRenderer.ContainsTemplateToken(rendered))
            {
                return rendered;
            }
        }
        catch
        {
            // 模板渲染异常时安全回退至运行级默认模型。
        }

        return run.Model;
    }

    /// <summary>
    /// 解析并行分支执行期生效的模型名（复用 <see cref="ResolveStepExecutionModel"/> 模板渲染与回退策略）。
    /// </summary>
    public static string? ResolveParallelBranchExecutionModel(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep parallelStep,
        CompiledWorkflowParallelBranch branch)
    {
        ArgumentNullException.ThrowIfNull(run);
        ArgumentNullException.ThrowIfNull(graph);
        ArgumentNullException.ThrowIfNull(parallelStep);
        ArgumentNullException.ThrowIfNull(branch);

        if (string.IsNullOrWhiteSpace(branch.Model))
        {
            return run.Model;
        }

        string rawModel = branch.Model.Trim();
        if (!WorkflowTemplateRenderer.ContainsTemplateToken(rawModel))
        {
            return rawModel;
        }

        return ResolveStepExecutionModel(run, graph, branch.ToSyntheticAgentStep(parallelStep.Next));
    }

    public WorkflowStartResult StartRun(CompiledWorkflowGraph graph, WorkflowStartOptions options)
    {
        ArgumentNullException.ThrowIfNull(graph);
        ArgumentNullException.ThrowIfNull(options);

        List<WorkflowDiagnostic> diagnostics = [];

        // Validate inputs against graph declarations
        Dictionary<string, string> normalizedInputs = new(StringComparer.Ordinal);
        if (options.Inputs is not null)
        {
            foreach ((string key, string val) in options.Inputs)
            {
                if (!graph.Inputs.ContainsKey(key))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "UNKNOWN_WORKFLOW_INPUT",
                        $"工作流 '{graph.WorkflowId}' 未声明输入参数 '{key}'。"));
                    continue;
                }

                normalizedInputs[key] = val;
            }
        }

        foreach ((string key, WorkflowInputSpec spec) in graph.Inputs)
        {
            if (!normalizedInputs.ContainsKey(key))
            {
                if (spec.Default is not null)
                {
                    normalizedInputs[key] = spec.Default;
                }
                else if (spec.Required)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "MISSING_REQUIRED_INPUT",
                        $"启动工作流 '{graph.WorkflowId}' 缺少必填输入参数 '{key}'。"));
                }
            }
        }

        if (diagnostics.Any(d => !d.IsWarning))
        {
            return new WorkflowStartResult(false, null, null, null, diagnostics);
        }

        // Bind & freeze dynamic skills and budgets on a deep-cloned graph, then re-validate
        WorkflowSkillBindResult bound = WorkflowDynamicSkillBinder.BindAndFreeze(graph, normalizedInputs, options.SkillResolver);
        diagnostics.AddRange(bound.Diagnostics);
        if (!bound.Succeeded || bound.Graph is null)
        {
            return new WorkflowStartResult(false, null, null, null, diagnostics);
        }

        CompiledWorkflowGraph effectiveGraph = bound.Graph;
        diagnostics.AddRange(WorkflowGuardEvaluator.ValidateCarrierCompatibility(effectiveGraph, options.CarrierKind));
        if (diagnostics.Any(d => !d.IsWarning))
        {
            return new WorkflowStartResult(false, null, null, null, diagnostics);
        }

        DateTimeOffset now = options.NowUtc ?? DateTimeOffset.UtcNow;
        string runId = WorkflowIdGenerator.NewRunId(options.CarrierKind);

        WorkflowRunRecord run = new()
        {
            RunId = runId,
            CarrierKind = options.CarrierKind,
            TaskId = options.TaskId,
            RepoId = options.RepoId,
            WorkflowId = effectiveGraph.WorkflowId,
            WorkflowName = effectiveGraph.Name,
            WorkflowSourceSha256 = effectiveGraph.SourceSha256,
            CompiledGraphJson = JsonSerializer.Serialize(effectiveGraph, BoardJsonOptions.McpCompact),
            InputsJson = JsonSerializer.Serialize(normalizedInputs, BoardJsonOptions.McpCompact),
            Status = WorkflowRunStatus.Running,
            TotalStepsExecuted = 0,
            CurrentRound = Math.Max(1, options.InitialRound),
            StepGlobalAttempts = new Dictionary<string, int>(StringComparer.Ordinal),
            StepDomainAttempts = new Dictionary<string, int>(StringComparer.Ordinal),
            LoopDomainIterations = new Dictionary<string, int>(StringComparer.Ordinal),
            StepOutputs = new Dictionary<string, WorkflowStepOutput>(StringComparer.Ordinal),
            ActiveParallelBranches = [],
            StorageDirPath = options.StorageDirPath,
            SessionId = options.SessionId,
            AdapterName = options.AdapterName,
            Model = options.Model,
            CreatorSessionId = string.IsNullOrWhiteSpace(options.CreatorSessionId) ? null : options.CreatorSessionId.Trim(),
            CreatorAdapterName = string.IsNullOrWhiteSpace(options.CreatorAdapterName) ? null : options.CreatorAdapterName.Trim(),
            OrchestratorTokenHash = string.IsNullOrWhiteSpace(options.OrchestratorTokenHash) ? null : options.OrchestratorTokenHash.Trim(),
            CreatedAtUtc = now,
            UpdatedAtUtc = now
        };

        (bool entered, WorkflowStepExecutionRecord? initialExec, List<WorkflowStepExecutionRecord>? branchExecs, WorkflowStepDirective? directive, WorkflowDiagnostic? enterError) =
            EnterTargetStepOnStart(run, effectiveGraph, effectiveGraph.EntryStepId, options.SessionId, now);

        if (!entered || initialExec is null || directive is null)
        {
            if (enterError is not null)
            {
                diagnostics.Add(enterError);
            }
            return new WorkflowStartResult(false, null, null, null, diagnostics);
        }

        return new WorkflowStartResult(true, run, initialExec, directive, diagnostics, branchExecs);
    }

    private (bool Succeeded, WorkflowStepExecutionRecord? Execution, List<WorkflowStepExecutionRecord>? BranchExecutions, WorkflowStepDirective? Directive, WorkflowDiagnostic? Error)
        EnterTargetStepOnStart(
            WorkflowRunRecord run,
            CompiledWorkflowGraph graph,
            string targetStepId,
            string? initialSessionId,
            DateTimeOffset now)
    {
        int sequence = 1;
        string currentTarget = targetStepId;
        int guard = 0;

        while (guard++ < 32)
        {
            CompiledWorkflowStep step = graph.GetStepRequired(currentTarget);
            if (step.Kind != WorkflowStepKind.Parallel)
            {
                if (run.TotalStepsExecuted + 1 > graph.MaxTotalSteps)
                {
                    return (false, null, null, null, new WorkflowDiagnostic(
                        "MAX_TOTAL_STEPS_EXCEEDED",
                        $"入口步骤 '{step.Id}' 超出 maxTotalSteps={graph.MaxTotalSteps}。"));
                }

                string executionId = WorkflowIdGenerator.NewExecutionId();
                string stepToken = WorkflowIdGenerator.NewStepToken();
                string? approvalNonce = step.Kind == WorkflowStepKind.Approval ? WorkflowIdGenerator.NewApprovalNonce() : null;

                run.Status = MapStepToRunStatus(step);
                run.CurrentStepId = step.Id;
                run.CurrentExecutionId = executionId;
                run.ActiveSubflowDomainId = step.SubflowDomainId;
                run.CurrentStepToken = stepToken;
                run.ApprovalNonce = approvalNonce;
                run.TotalStepsExecuted += 1;
                run.StepGlobalAttempts[step.Id] = run.StepGlobalAttempts.TryGetValue(step.Id, out int prev) ? prev + 1 : 1;
                run.StepDomainAttempts[step.Id] = run.StepDomainAttempts.TryGetValue(step.Id, out int prevDom) ? prevDom + 1 : 1;

                WorkflowStepExecutionRecord exec = new()
                {
                    ExecutionId = executionId,
                    RunId = run.RunId,
                    Sequence = sequence,
                    StepId = step.Id,
                    StepKind = step.Kind,
                    SubflowInstanceId = step.SubflowInstanceId,
                    SubflowDomainId = step.SubflowDomainId,
                    RoundIndex = Math.Max(1, run.CurrentRound),
                    GlobalAttempt = run.StepGlobalAttempts[step.Id],
                    LoopIteration = 0,
                    StepToken = stepToken,
                    Status = MapStepToExecutionStatus(step),
                    SessionId = initialSessionId,
                    AdapterName = step.Adapter ?? run.AdapterName,
                    Model = ResolveStepExecutionModel(run, graph, step),
                    StartedAtUtc = now
                };

                return (true, exec, null, BuildDirective(run, exec, step), null);
            }

            // Parallel entry step: filter active branches by `when`
            List<CompiledWorkflowParallelBranch> activeBranches = ResolveActiveParallelBranches(run, graph, step, out List<CompiledWorkflowParallelBranch> skippedBranches);
            foreach (CompiledWorkflowParallelBranch sb in skippedBranches)
            {
                run.StepOutputs[sb.CompiledBranchId] = new WorkflowStepOutput
                {
                    StepId = sb.CompiledBranchId,
                    GlobalAttempt = 0,
                    LoopIteration = 0,
                    Summary = $"并行分支 '{sb.BranchId}' 因 when 条件跳过。",
                    Verdict = "skipped"
                };
            }

            if (activeBranches.Count == 0)
            {
                run.StepOutputs[step.Id] = new WorkflowStepOutput
                {
                    StepId = step.Id,
                    GlobalAttempt = 0,
                    LoopIteration = 0,
                    Summary = "全部并行分支均因 when 条件跳过，已自动推进至下一步。",
                    Verdict = "skipped"
                };

                if (string.IsNullOrWhiteSpace(step.Next) || WorkflowTargets.IsBuiltinTerminal(step.Next) || step.Next.StartsWith("$exit:", StringComparison.Ordinal))
                {
                    return (false, null, null, null, new WorkflowDiagnostic(
                        "PARALLEL_EMPTY_NEXT_TERMINAL",
                        $"入口 parallel 步骤 '{step.Id}' 无活跃分支且无法流转到有效下一步 '{step.Next}'。"));
                }

                currentTarget = step.Next;
                continue;
            }

            int k = activeBranches.Count;
            if (run.TotalStepsExecuted + k > graph.MaxTotalSteps)
            {
                return (false, null, null, null, new WorkflowDiagnostic(
                    "MAX_TOTAL_STEPS_EXCEEDED",
                    $"入口 parallel 步骤 '{step.Id}' 包含 {k} 个活跃分支，超过上限 maxTotalSteps={graph.MaxTotalSteps}。"));
            }

            (WorkflowStepExecutionRecord parentExec, List<WorkflowStepExecutionRecord> branchExecs, WorkflowStepDirective parallelDir) =
                ActivateParallelStep(run, graph, step, activeBranches, ref sequence, now);
            return (true, parentExec, branchExecs, parallelDir, null);
        }

        return (false, null, null, null, new WorkflowDiagnostic("START_STEP_CHAIN_LIMIT", "入口跳过链超过安全深度上限。"));
    }

    public WorkflowAdvanceResult Advance(
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord currentExecution,
        CompiledWorkflowGraph graph,
        WorkflowAdvanceRequest request,
        WorkflowStepExecutionRecord? parentExecution = null,
        IReadOnlyList<WorkflowStepExecutionRecord>? siblingExecutions = null)
    {
        ArgumentNullException.ThrowIfNull(run);
        ArgumentNullException.ThrowIfNull(currentExecution);
        ArgumentNullException.ThrowIfNull(graph);
        ArgumentNullException.ThrowIfNull(request);

        DateTimeOffset now = request.NowUtc ?? DateTimeOffset.UtcNow;

        if (run.IsTerminal)
        {
            return FailAdvance(run, "RUN_ALREADY_TERMINAL", $"工作流运行 '{run.RunId}' 已终结（状态：{run.Status}），无法继续推进。");
        }

        if (string.IsNullOrWhiteSpace(run.CurrentStepId))
        {
            return FailAdvance(run, "NO_CURRENT_STEP", $"工作流运行 '{run.RunId}' 没有活跃步骤。");
        }

        CompiledWorkflowStep currentStep = graph.GetStepRequired(run.CurrentStepId);

        if (currentStep.Kind == WorkflowStepKind.Parallel)
        {
            return AdvanceParallelBranch(run, currentStep, currentExecution, graph, request, parentExecution, siblingExecutions, now);
        }

        if (!string.Equals(request.StepToken, run.CurrentStepToken, StringComparison.Ordinal))
        {
            return FailAdvance(run, "STALE_STEP_TOKEN", "StepToken 不匹配或已过期，已拒绝过时回调。");
        }

        if (!string.IsNullOrWhiteSpace(request.ExpectedStepId)
            && !string.Equals(request.ExpectedStepId, run.CurrentStepId, StringComparison.Ordinal))
        {
            return FailAdvance(run, "STEP_ID_MISMATCH", $"期望推进步骤 '{request.ExpectedStepId}'，但当前活跃步骤为 '{run.CurrentStepId}'。");
        }

        // Approval nonce validation
        if (currentStep.Kind == WorkflowStepKind.Approval)
        {
            if (string.IsNullOrWhiteSpace(request.ApprovalNonce)
                || !string.Equals(request.ApprovalNonce, run.ApprovalNonce, StringComparison.Ordinal))
            {
                return FailAdvance(run, "INVALID_APPROVAL_NONCE", "ApprovalNonce 缺失或不匹配，拒绝审批推进。");
            }
        }

        // Determine chosen outgoing edge (or terminal deliver success)
        (bool resolved, CompiledWorkflowEdge? chosenEdge, bool deliverSucceeded, string? verdict, WorkflowDiagnostic? edgeError) =
            ResolveTransitionEdge(currentStep, request);

        if (!resolved)
        {
            return FailAdvance(run, edgeError?.Code ?? "TRANSITION_ERROR", edgeError?.Message ?? "无法解析当前步骤的流转分支。");
        }

        // Apply usage, metrics & checkpoint updates
        ApplyExecutionTelemetry(run, currentExecution, request);

        // Record output of current step
        int currentGlobalAttempt = run.StepGlobalAttempts.TryGetValue(currentStep.Id, out int ga) ? ga : currentExecution.GlobalAttempt;
        string currentLoopKey = BuildLoopKey(currentStep.SubflowDomainId, currentStep.Id);
        int currentLoopCountBefore = run.LoopDomainIterations.TryGetValue(currentLoopKey, out int lc) ? lc : 0;

        WorkflowStepOutput stepOutput = new()
        {
            StepId = currentStep.Id,
            GlobalAttempt = currentGlobalAttempt,
            LoopIteration = currentLoopCountBefore,
            Summary = request.Summary,
            Output = request.Output,
            Verdict = verdict,
            Branch = request.BranchName,
            ArtifactPath = request.ArtifactPath,
            CandidateFingerprint = request.CandidateFingerprint,
            Error = request.Error,
            Artifacts = request.Artifacts is not null
                ? new Dictionary<string, string>(request.Artifacts, StringComparer.Ordinal)
                : new Dictionary<string, string>(StringComparer.Ordinal),
            Fields = request.Fields is not null
                ? new Dictionary<string, string>(request.Fields, StringComparer.Ordinal)
                : new Dictionary<string, string>(StringComparer.Ordinal)
        };
        run.StepOutputs[currentStep.Id] = stepOutput;

        currentExecution.Status = WorkflowStepExecutionStatus.Completed;
        currentExecution.Verdict = verdict;
        currentExecution.CandidateFingerprint = request.CandidateFingerprint ?? currentExecution.CandidateFingerprint;
        currentExecution.TestRunId = request.TestRunId ?? currentExecution.TestRunId;
        currentExecution.SessionId = request.SessionId ?? currentExecution.SessionId;
        currentExecution.AdapterName = request.AdapterName ?? currentExecution.AdapterName;
        currentExecution.Model = request.Model ?? currentExecution.Model;
        currentExecution.Output = stepOutput;
        currentExecution.Error = request.Error;
        currentExecution.EndedAtUtc = now;

        // Clear approval nonce once consumed
        run.ApprovalNonce = null;
        run.UpdatedAtUtc = now;

        // Handle deliver normal completion
        if (deliverSucceeded)
        {
            currentExecution.NextStepId = null;
            currentExecution.TransitionEdgeKind = "DeliverCompleted";
            run.Status = WorkflowRunStatus.Completed;
            run.CurrentStepId = null;
            run.CurrentExecutionId = null;
            run.CurrentStepToken = null;
            run.OutcomeSummary = request.Summary ?? "工作流交付完成。";
            run.CompletedAtUtc = now;

            return new WorkflowAdvanceResult(
                true,
                run,
                currentExecution,
                NextExecution: null,
                new WorkflowStepDirective(WorkflowDirectiveKind.Completed, run.RunId, run.Status, null, null, null, null, run.OutcomeSummary));
        }

        // Handle deliver failure without onMergeFail
        if (chosenEdge is null)
        {
            currentExecution.Status = WorkflowStepExecutionStatus.Failed;
            currentExecution.TransitionEdgeKind = "DeliverFailed";
            ApplyReworkCause(
                currentExecution,
                currentStep.Kind,
                isLoopEdge: false,
                explicitCauseKind: request.ReworkCauseKind,
                explicitConfidence: request.ReworkCauseConfidence,
                explicitNote: request.ReworkCauseNote,
                summary: request.Summary);
            run.Status = WorkflowRunStatus.Failed;
            run.LastError = request.Error ?? request.Summary ?? "交付步骤执行失败。";
            run.CompletedAtUtc = now;

            return new WorkflowAdvanceResult(
                true,
                run,
                currentExecution,
                NextExecution: null,
                new WorkflowStepDirective(WorkflowDirectiveKind.Failed, run.RunId, run.Status, currentStep.Id, currentExecution.ExecutionId, null, null, run.LastError));
        }

        // Dual-counter: LoopDomainIterations increments ONLY when traversing a loop edge!
        bool loopLimitTriggered = false;
        CompiledWorkflowEdge effectiveEdge = chosenEdge;
        int? effectiveMaxIterations = ResolveEffectiveMaxIterations(run, graph, currentStep);
        if (chosenEdge.IsLoopEdge)
        {
            int nextLoopCount = currentLoopCountBefore + 1;
            run.LoopDomainIterations[currentLoopKey] = nextLoopCount;

            if (effectiveMaxIterations.HasValue && nextLoopCount >= effectiveMaxIterations.Value)
            {
                loopLimitTriggered = true;
                CompiledWorkflowEdge? maxEdge = currentStep.OutgoingEdges.FirstOrDefault(e => e.Kind == WorkflowEdgeKind.OnMaxIterations);
                if (maxEdge is not null)
                {
                    effectiveEdge = maxEdge;
                }
                else
                {
                    effectiveEdge = new CompiledWorkflowEdge
                    {
                        FromStepId = currentStep.Id,
                        ToStepId = WorkflowTargets.Escalate,
                        Kind = WorkflowEdgeKind.OnMaxIterations
                    };
                }
            }
        }

        return CompleteEdgeTransition(
            run,
            currentStep,
            currentExecution,
            parentExecution: null,
            graph,
            effectiveEdge,
            request.Summary,
            request.Error,
            loopLimitTriggered,
            cancelledBranchExecs: null,
            nextSequence: currentExecution.Sequence + 1,
            now,
            explicitCauseKind: request.ReworkCauseKind,
            explicitCauseConfidence: request.ReworkCauseConfidence,
            explicitCauseNote: request.ReworkCauseNote);
    }

    private WorkflowAdvanceResult AdvanceParallelBranch(
        WorkflowRunRecord run,
        CompiledWorkflowStep parallelStep,
        WorkflowStepExecutionRecord branchExecution,
        CompiledWorkflowGraph graph,
        WorkflowAdvanceRequest request,
        WorkflowStepExecutionRecord? parentExecution,
        IReadOnlyList<WorkflowStepExecutionRecord>? siblingExecutions,
        DateTimeOffset now)
    {
        WorkflowActiveParallelBranch? activeBranch = run.ActiveParallelBranches
            .FirstOrDefault(b => string.Equals(b.StepToken, request.StepToken, StringComparison.Ordinal));
        if (activeBranch is null)
        {
            return FailAdvance(run, "STALE_STEP_TOKEN", "并行分支 StepToken 不匹配或已过期，已拒绝过时回调。");
        }

        if (activeBranch.IsTerminal)
        {
            return FailAdvance(run, "PARALLEL_BRANCH_ALREADY_COMPLETED", $"并行分支 '{activeBranch.CompiledBranchId}' 已终结（{activeBranch.Status}），禁止重复推进。");
        }

        if (!string.Equals(branchExecution.ExecutionId, activeBranch.ExecutionId, StringComparison.Ordinal))
        {
            return FailAdvance(run, "EXECUTION_ID_MISMATCH", $"并行分支执行记录 '{branchExecution.ExecutionId}' 与活跃分支 '{activeBranch.ExecutionId}' 不匹配。");
        }

        if (!string.IsNullOrWhiteSpace(request.ExpectedStepId)
            && !string.Equals(request.ExpectedStepId, activeBranch.CompiledBranchId, StringComparison.Ordinal)
            && !string.Equals(request.ExpectedStepId, activeBranch.BranchId, StringComparison.Ordinal))
        {
            return FailAdvance(run, "STEP_ID_MISMATCH", $"期望推进并行分支 '{request.ExpectedStepId}'，但 Token 对应 '{activeBranch.CompiledBranchId}'。");
        }

        ApplyExecutionTelemetry(run, branchExecution, request);

        string branchVerdict = request.Verdict ?? (request.Succeeded ? "done" : "fail");
        int branchGlobalAttempt = run.StepGlobalAttempts.TryGetValue(activeBranch.CompiledBranchId, out int ga)
            ? ga
            : branchExecution.GlobalAttempt;

        WorkflowStepOutput branchOutput = new()
        {
            StepId = activeBranch.CompiledBranchId,
            GlobalAttempt = branchGlobalAttempt,
            LoopIteration = 0,
            Summary = request.Summary,
            Output = request.Output,
            Verdict = branchVerdict,
            Branch = activeBranch.BranchId,
            ArtifactPath = request.ArtifactPath,
            CandidateFingerprint = request.CandidateFingerprint,
            Error = request.Error,
            Artifacts = request.Artifacts is not null
                ? new Dictionary<string, string>(request.Artifacts, StringComparer.Ordinal)
                : new Dictionary<string, string>(StringComparer.Ordinal),
            Fields = request.Fields is not null
                ? new Dictionary<string, string>(request.Fields, StringComparer.Ordinal)
                : new Dictionary<string, string>(StringComparer.Ordinal)
        };
        run.StepOutputs[activeBranch.CompiledBranchId] = branchOutput;

        WorkflowStepExecutionStatus branchStatus = request.Succeeded
            ? WorkflowStepExecutionStatus.Completed
            : WorkflowStepExecutionStatus.Failed;

        branchExecution.Status = branchStatus;
        branchExecution.Verdict = branchVerdict;
        branchExecution.CandidateFingerprint = request.CandidateFingerprint ?? branchExecution.CandidateFingerprint;
        branchExecution.TestRunId = request.TestRunId ?? branchExecution.TestRunId;
        branchExecution.SessionId = request.SessionId ?? branchExecution.SessionId;
        branchExecution.AdapterName = request.AdapterName ?? branchExecution.AdapterName;
        branchExecution.Model = request.Model ?? branchExecution.Model;
        branchExecution.Output = branchOutput;
        branchExecution.Error = request.Error;
        branchExecution.EndedAtUtc = now;
        ApplyReworkCause(
            branchExecution,
            WorkflowStepKind.Agent,
            isLoopEdge: false,
            explicitCauseKind: request.ReworkCauseKind,
            explicitConfidence: request.ReworkCauseConfidence,
            explicitNote: request.ReworkCauseNote,
            summary: request.Summary);

        activeBranch.Status = branchStatus;
        activeBranch.Verdict = branchVerdict;
        activeBranch.SessionId = branchExecution.SessionId ?? activeBranch.SessionId;
        activeBranch.AdapterName = branchExecution.AdapterName ?? activeBranch.AdapterName;
        activeBranch.Model = branchExecution.Model ?? activeBranch.Model;
        activeBranch.Error = request.Error;
        activeBranch.EndedAtUtc = now;
        run.UpdatedAtUtc = now;

        bool triggerFailFast = parallelStep.JoinMode == WorkflowParallelJoinMode.FailFast
            && (!request.Succeeded || IsFailFastVerdict(branchVerdict));

        List<WorkflowStepExecutionRecord>? cancelledExecs = null;
        if (triggerFailFast)
        {
            HashSet<string> cancelledIds = new(StringComparer.Ordinal);
            foreach (WorkflowActiveParallelBranch other in run.ActiveParallelBranches)
            {
                if (!other.IsTerminal)
                {
                    other.Status = WorkflowStepExecutionStatus.Cancelled;
                    other.Verdict = "cancelled";
                    other.Error = $"并行分支 '{activeBranch.BranchId}' 触发 fail_fast，已自动取消其余分支。";
                    other.EndedAtUtc = now;
                    cancelledIds.Add(other.ExecutionId);
                }
            }

            if (siblingExecutions is not null && cancelledIds.Count > 0)
            {
                cancelledExecs = [];
                foreach (WorkflowStepExecutionRecord sib in siblingExecutions)
                {
                    if (cancelledIds.Contains(sib.ExecutionId) && sib.EndedAtUtc is null)
                    {
                        sib.Status = WorkflowStepExecutionStatus.Cancelled;
                        sib.Verdict = "cancelled";
                        sib.Error = $"并行分支 '{activeBranch.BranchId}' 触发 fail_fast，已自动取消。";
                        sib.EndedAtUtc = now;
                        cancelledExecs.Add(sib);
                    }
                }
            }
        }

        bool joinComplete = triggerFailFast || run.ActiveParallelBranches.All(b => b.IsTerminal);
        if (!joinComplete)
        {
            return new WorkflowAdvanceResult(
                true,
                run,
                CompletedExecution: branchExecution,
                NextExecution: null,
                Directive: BuildParallelDirective(run, parallelStep),
                ParallelJoinPending: true);
        }

        // Atomic join: aggregate all branch verdicts into parent parallel step output
        bool anyFailed = run.ActiveParallelBranches.Any(b =>
            b.Status == WorkflowStepExecutionStatus.Failed || IsFailFastVerdict(b.Verdict));
        Dictionary<string, string> joinFields = new(StringComparer.Ordinal);
        List<string> branchSummaries = [];
        foreach (WorkflowActiveParallelBranch b in run.ActiveParallelBranches)
        {
            joinFields[$"{b.BranchId}.verdict"] = b.Verdict ?? b.Status.ToString().ToLowerInvariant();
            joinFields[$"{b.BranchId}.status"] = b.Status.ToString().ToLowerInvariant();
            branchSummaries.Add($"{b.BranchId}={b.Verdict ?? b.Status.ToString()}");
        }

        string joinVerdict = triggerFailFast ? "fail_fast" : (anyFailed ? "fail" : "pass");
        string joinSummary = $"并行汇合（joinMode={parallelStep.JoinMode}）：{string.Join(", ", branchSummaries)}";
        WorkflowStepOutput parentOutput = new()
        {
            StepId = parallelStep.Id,
            GlobalAttempt = run.StepGlobalAttempts.TryGetValue(parallelStep.Id, out int pga) ? pga : 1,
            LoopIteration = 0,
            Summary = joinSummary,
            Verdict = joinVerdict,
            Fields = joinFields
        };
        run.StepOutputs[parallelStep.Id] = parentOutput;

        int maxSeq = branchExecution.Sequence;
        if (parentExecution is not null)
        {
            maxSeq = Math.Max(maxSeq, parentExecution.Sequence);
            parentExecution.Status = WorkflowStepExecutionStatus.Completed;
            parentExecution.Verdict = joinVerdict;
            parentExecution.Output = parentOutput;
            parentExecution.EndedAtUtc = now;
        }
        if (siblingExecutions is not null)
        {
            foreach (WorkflowStepExecutionRecord sib in siblingExecutions)
            {
                maxSeq = Math.Max(maxSeq, sib.Sequence);
            }
        }

        run.ActiveParallelBranches.Clear();

        CompiledWorkflowEdge? nextEdge = parallelStep.OutgoingEdges.FirstOrDefault(e => e.Kind == WorkflowEdgeKind.Next);
        if (nextEdge is null)
        {
            return FailAdvance(run, "MISSING_NEXT_EDGE", $"parallel 步骤 '{parallelStep.Id}' 缺少 next 出边。");
        }

        return CompleteEdgeTransition(
            run,
            parallelStep,
            branchExecution,
            parentExecution,
            graph,
            nextEdge,
            joinSummary,
            request.Error,
            loopLimitTriggered: false,
            cancelledBranchExecs: cancelledExecs,
            nextSequence: maxSeq + 1,
            now,
            explicitCauseKind: request.ReworkCauseKind,
            explicitCauseConfidence: request.ReworkCauseConfidence,
            explicitCauseNote: request.ReworkCauseNote);
    }

    private WorkflowAdvanceResult CompleteEdgeTransition(
        WorkflowRunRecord run,
        CompiledWorkflowStep currentStep,
        WorkflowStepExecutionRecord completedExecution,
        WorkflowStepExecutionRecord? parentExecution,
        CompiledWorkflowGraph graph,
        CompiledWorkflowEdge effectiveEdge,
        string? summary,
        string? error,
        bool loopLimitTriggered,
        IReadOnlyList<WorkflowStepExecutionRecord>? cancelledBranchExecs,
        int nextSequence,
        DateTimeOffset now,
        Enum_ReworkCauseKind? explicitCauseKind = null,
        Enum_CauseConfidence? explicitCauseConfidence = null,
        string? explicitCauseNote = null)
    {
        // Single-latch budget check: ONLY when transitioning to a non-terminal next step!
        bool budgetTriggered = false;
        if (!run.BudgetExceededTriggered
            && graph.Budgets is not null
            && !WorkflowTargets.IsBuiltinTerminal(effectiveEdge.ToStepId)
            && !effectiveEdge.ToStepId.StartsWith("$exit:", StringComparison.Ordinal)
            && IsBudgetExceeded(run, graph.Budgets, out string? budgetReason))
        {
            run.BudgetExceededTriggered = true;
            budgetTriggered = true;
            string budgetTarget = string.IsNullOrWhiteSpace(graph.Budgets.OnBudgetExceeded)
                ? WorkflowTargets.Escalate
                : graph.Budgets.OnBudgetExceeded;
            effectiveEdge = new CompiledWorkflowEdge
            {
                FromStepId = currentStep.Id,
                ToStepId = budgetTarget,
                Kind = WorkflowEdgeKind.OnBudgetExceeded,
                IsLoopEdge = false,
                IsBoundedLoopEdge = false,
                StartsNewRound = false
            };
            summary = budgetReason;
            error = budgetReason;
        }

        completedExecution.NextStepId = effectiveEdge.ToStepId;
        completedExecution.TransitionEdgeKind = effectiveEdge.Kind.ToString();
        if (parentExecution is null)
        {
            ApplyReworkCause(
                completedExecution,
                currentStep.Kind,
                isLoopEdge: effectiveEdge.IsLoopEdge || loopLimitTriggered,
                explicitCauseKind: explicitCauseKind,
                explicitConfidence: explicitCauseConfidence,
                explicitNote: explicitCauseNote,
                summary: summary,
                errorOverride: error);
        }
        else
        {
            parentExecution.NextStepId = effectiveEdge.ToStepId;
            parentExecution.TransitionEdgeKind = effectiveEdge.Kind.ToString();
            ApplyReworkCause(
                parentExecution,
                currentStep.Kind,
                isLoopEdge: effectiveEdge.IsLoopEdge || loopLimitTriggered,
                explicitCauseKind: explicitCauseKind,
                explicitConfidence: explicitCauseConfidence,
                explicitNote: explicitCauseNote,
                summary: summary,
                errorOverride: error);
        }

        // Handle built-in terminals ($escalate / $fail) or standalone subflow exit
        int? effectiveMaxForMsg = ResolveEffectiveMaxIterations(run, graph, currentStep);
        if (string.Equals(effectiveEdge.ToStepId, WorkflowTargets.Escalate, StringComparison.Ordinal))
        {
            run.Status = WorkflowRunStatus.Escalated;
            run.CurrentStepId = null;
            run.CurrentExecutionId = null;
            run.CurrentStepToken = null;
            run.OutcomeSummary = budgetTriggered
                ? (summary ?? "工作流触发预算上限，已升级人工处理。")
                : (loopLimitTriggered
                    ? $"步骤 '{currentStep.Id}' 达到最大循环次数上限（{effectiveMaxForMsg}），已升级人工处理。"
                    : summary ?? error ?? $"步骤 '{currentStep.Id}' 触发升级人工处理（$escalate）。");
            run.LastError = run.OutcomeSummary;
            run.CompletedAtUtc = now;

            return new WorkflowAdvanceResult(
                true,
                run,
                completedExecution,
                NextExecution: null,
                new WorkflowStepDirective(WorkflowDirectiveKind.Escalated, run.RunId, run.Status, null, null, null, null, run.OutcomeSummary),
                TransitionEdge: effectiveEdge,
                LoopLimitTriggered: loopLimitTriggered,
                BudgetExceededTriggered: budgetTriggered,
                CancelledBranchExecutions: cancelledBranchExecs);
        }

        if (string.Equals(effectiveEdge.ToStepId, WorkflowTargets.Fail, StringComparison.Ordinal))
        {
            run.Status = WorkflowRunStatus.Failed;
            run.CurrentStepId = null;
            run.CurrentExecutionId = null;
            run.CurrentStepToken = null;
            run.LastError = budgetTriggered
                ? (error ?? summary ?? "工作流触发预算上限，终止失败。")
                : (loopLimitTriggered
                    ? $"步骤 '{currentStep.Id}' 达到最大循环次数上限（{effectiveMaxForMsg}），工作流终止失败。"
                    : error ?? summary ?? $"步骤 '{currentStep.Id}' 触发终止失败（$fail）。");
            run.OutcomeSummary = run.LastError;
            run.CompletedAtUtc = now;

            return new WorkflowAdvanceResult(
                true,
                run,
                completedExecution,
                NextExecution: null,
                new WorkflowStepDirective(WorkflowDirectiveKind.Failed, run.RunId, run.Status, null, null, null, null, run.LastError),
                TransitionEdge: effectiveEdge,
                LoopLimitTriggered: loopLimitTriggered,
                BudgetExceededTriggered: budgetTriggered,
                CancelledBranchExecutions: cancelledBranchExecs);
        }

        if (effectiveEdge.ToStepId.StartsWith("$exit:", StringComparison.Ordinal))
        {
            run.Status = WorkflowRunStatus.Completed;
            run.CurrentStepId = null;
            run.CurrentExecutionId = null;
            run.CurrentStepToken = null;
            run.OutcomeSummary = $"子流程通过出口 '{effectiveEdge.ToStepId["$exit:".Length..]}' 完成。";
            run.CompletedAtUtc = now;

            return new WorkflowAdvanceResult(
                true,
                run,
                completedExecution,
                NextExecution: null,
                new WorkflowStepDirective(WorkflowDirectiveKind.Completed, run.RunId, run.Status, null, null, null, null, run.OutcomeSummary),
                TransitionEdge: effectiveEdge,
                LoopLimitTriggered: loopLimitTriggered,
                BudgetExceededTriggered: budgetTriggered,
                CancelledBranchExecutions: cancelledBranchExecs);
        }

        // Increment CurrentRound ONLY when effectiveEdge.StartsNewRound == true (and reset RoundStartCheckpointId & review states)
        if (effectiveEdge.StartsNewRound)
        {
            run.CurrentRound = Math.Max(1, run.CurrentRound) + 1;
            run.RoundStartCheckpointId = null;
            run.ReviewCheckpoints.Clear();
            run.ReviewBranchStates.Clear();
            run.StepDomainAttempts.Clear();
            List<string> reviewSlotKeys = run.SessionSlots
                .Where(kv => kv.Value.IsReviewRole)
                .Select(kv => kv.Key)
                .ToList();
            foreach (string key in reviewSlotKeys)
            {
                run.SessionSlots.Remove(key);
            }
        }

        return EnterNextStepAfterEdge(
            run,
            currentStep,
            completedExecution,
            graph,
            effectiveEdge,
            loopLimitTriggered,
            budgetTriggered,
            cancelledBranchExecs,
            nextSequence,
            now);
    }

    private WorkflowAdvanceResult EnterNextStepAfterEdge(
        WorkflowRunRecord run,
        CompiledWorkflowStep previousStep,
        WorkflowStepExecutionRecord completedExecution,
        CompiledWorkflowGraph graph,
        CompiledWorkflowEdge effectiveEdge,
        bool loopLimitTriggered,
        bool budgetTriggered,
        IReadOnlyList<WorkflowStepExecutionRecord>? cancelledBranchExecs,
        int nextSequence,
        DateTimeOffset now)
    {
        string targetId = effectiveEdge.ToStepId;
        CompiledWorkflowStep prevForDomainReset = previousStep;
        List<string> allResetDomains = [];
        int chainGuard = 0;

        while (chainGuard++ < 32)
        {
            CompiledWorkflowStep nextStep = graph.GetStepRequired(targetId);
            allResetDomains.AddRange(ResetLoopIterationsForEnteredSubflowDomains(run, prevForDomainReset, nextStep));

            if (nextStep.Kind != WorkflowStepKind.Parallel)
            {
                if (run.TotalStepsExecuted >= graph.MaxTotalSteps)
                {
                    return TriggerMaxTotalStepsEscalation(run, completedExecution, effectiveEdge, loopLimitTriggered, budgetTriggered, cancelledBranchExecs, graph.MaxTotalSteps, now);
                }

                int nextGlobalAttempt = run.StepGlobalAttempts.TryGetValue(nextStep.Id, out int prevAttempt) ? prevAttempt + 1 : 1;
                run.StepGlobalAttempts[nextStep.Id] = nextGlobalAttempt;
                run.StepDomainAttempts[nextStep.Id] = run.StepDomainAttempts.TryGetValue(nextStep.Id, out int prevDomAttempt) ? prevDomAttempt + 1 : 1;
                run.TotalStepsExecuted++;

                string nextLoopKey = BuildLoopKey(nextStep.SubflowDomainId, nextStep.Id);
                int nextStepLoopIter = run.LoopDomainIterations.TryGetValue(nextLoopKey, out int nl) ? nl : 0;

                string nextExecutionId = WorkflowIdGenerator.NewExecutionId();
                string nextStepToken = WorkflowIdGenerator.NewStepToken();
                string? nextApprovalNonce = nextStep.Kind == WorkflowStepKind.Approval ? WorkflowIdGenerator.NewApprovalNonce() : null;

                run.Status = MapStepToRunStatus(nextStep);
                run.CurrentStepId = nextStep.Id;
                run.CurrentExecutionId = nextExecutionId;
                run.ActiveSubflowDomainId = nextStep.SubflowDomainId;
                run.CurrentStepToken = nextStepToken;
                run.ApprovalNonce = nextApprovalNonce;
                run.UpdatedAtUtc = now;

                WorkflowStepExecutionRecord nextExecution = new()
                {
                    ExecutionId = nextExecutionId,
                    RunId = run.RunId,
                    Sequence = nextSequence,
                    StepId = nextStep.Id,
                    StepKind = nextStep.Kind,
                    SubflowInstanceId = nextStep.SubflowInstanceId,
                    SubflowDomainId = nextStep.SubflowDomainId,
                    RoundIndex = Math.Max(1, run.CurrentRound),
                    GlobalAttempt = nextGlobalAttempt,
                    LoopIteration = nextStepLoopIter,
                    StepToken = nextStepToken,
                    Status = MapStepToExecutionStatus(nextStep),
                    AdapterName = nextStep.Adapter ?? run.AdapterName,
                    Model = ResolveStepExecutionModel(run, graph, nextStep),
                    StartedAtUtc = now
                };

                WorkflowStepDirective directive = BuildDirective(run, nextExecution, nextStep);
                return new WorkflowAdvanceResult(
                    true,
                    run,
                    completedExecution,
                    nextExecution,
                    directive,
                    TransitionEdge: effectiveEdge,
                    LoopLimitTriggered: loopLimitTriggered,
                    MaxTotalStepsTriggered: false,
                    ResetDomains: allResetDomains,
                    BudgetExceededTriggered: budgetTriggered,
                    CancelledBranchExecutions: cancelledBranchExecs);
            }

            // Entering a parallel step
            List<CompiledWorkflowParallelBranch> activeBranches = ResolveActiveParallelBranches(run, graph, nextStep, out List<CompiledWorkflowParallelBranch> skippedBranches);
            foreach (CompiledWorkflowParallelBranch sb in skippedBranches)
            {
                run.StepOutputs[sb.CompiledBranchId] = new WorkflowStepOutput
                {
                    StepId = sb.CompiledBranchId,
                    GlobalAttempt = 0,
                    LoopIteration = 0,
                    Summary = $"并行分支 '{sb.BranchId}' 因 when 条件跳过。",
                    Verdict = "skipped"
                };
            }

            if (activeBranches.Count == 0)
            {
                // 0 active branches -> auto-skip parallel step without consuming TotalStepsExecuted
                run.StepOutputs[nextStep.Id] = new WorkflowStepOutput
                {
                    StepId = nextStep.Id,
                    GlobalAttempt = run.StepGlobalAttempts.TryGetValue(nextStep.Id, out int pPrev) ? pPrev : 0,
                    LoopIteration = 0,
                    Summary = "全部并行分支均因 when 条件跳过，已自动跳过该 parallel 步骤。",
                    Verdict = "skipped"
                };

                if (string.IsNullOrWhiteSpace(nextStep.Next))
                {
                    return FailAdvance(run, "MISSING_NEXT_EDGE", $"parallel 步骤 '{nextStep.Id}' 缺少 next 出边。");
                }

                if (nextStep.Next.StartsWith("$exit:", StringComparison.Ordinal))
                {
                    run.Status = WorkflowRunStatus.Completed;
                    run.CurrentStepId = null;
                    run.CurrentExecutionId = null;
                    run.CurrentStepToken = null;
                    run.OutcomeSummary = $"子流程经全跳过 parallel 通过出口 '{nextStep.Next["$exit:".Length..]}' 完成。";
                    run.CompletedAtUtc = now;
                    return new WorkflowAdvanceResult(
                        true,
                        run,
                        completedExecution,
                        NextExecution: null,
                        new WorkflowStepDirective(WorkflowDirectiveKind.Completed, run.RunId, run.Status, null, null, null, null, run.OutcomeSummary),
                        TransitionEdge: effectiveEdge,
                        LoopLimitTriggered: loopLimitTriggered,
                        ResetDomains: allResetDomains,
                        BudgetExceededTriggered: budgetTriggered,
                        CancelledBranchExecutions: cancelledBranchExecs);
                }

                prevForDomainReset = nextStep;
                targetId = nextStep.Next;
                continue;
            }

            int k = activeBranches.Count;
            if (run.TotalStepsExecuted + k > graph.MaxTotalSteps)
            {
                return TriggerMaxTotalStepsEscalation(run, completedExecution, effectiveEdge, loopLimitTriggered, budgetTriggered, cancelledBranchExecs, graph.MaxTotalSteps, now);
            }

            int seqRef = nextSequence;
            (WorkflowStepExecutionRecord parentExec, List<WorkflowStepExecutionRecord> branchExecs, WorkflowStepDirective parallelDirective) =
                ActivateParallelStep(run, graph, nextStep, activeBranches, ref seqRef, now);

            return new WorkflowAdvanceResult(
                true,
                run,
                completedExecution,
                NextExecution: parentExec,
                parallelDirective,
                TransitionEdge: effectiveEdge,
                LoopLimitTriggered: loopLimitTriggered,
                MaxTotalStepsTriggered: false,
                ResetDomains: allResetDomains,
                BudgetExceededTriggered: budgetTriggered,
                NextBranchExecutions: branchExecs,
                CancelledBranchExecutions: cancelledBranchExecs);
        }

        return FailAdvance(run, "PARALLEL_SKIP_CHAIN_LIMIT", "连续全跳过 parallel 步骤超过安全上限。");
    }

    private static (WorkflowStepExecutionRecord ParentExec, List<WorkflowStepExecutionRecord> BranchExecs, WorkflowStepDirective Directive)
        ActivateParallelStep(
            WorkflowRunRecord run,
            CompiledWorkflowGraph graph,
            CompiledWorkflowStep parallelStep,
            IReadOnlyList<CompiledWorkflowParallelBranch> activeBranches,
            ref int sequence,
            DateTimeOffset now)
    {
        int parentAttempt = run.StepGlobalAttempts.TryGetValue(parallelStep.Id, out int pPrev) ? pPrev + 1 : 1;
        run.StepGlobalAttempts[parallelStep.Id] = parentAttempt;
        run.StepDomainAttempts[parallelStep.Id] = run.StepDomainAttempts.TryGetValue(parallelStep.Id, out int pDomPrev) ? pDomPrev + 1 : 1;

        string parentExecId = WorkflowIdGenerator.NewExecutionId();
        string parentToken = WorkflowIdGenerator.NewStepToken();

        WorkflowStepExecutionRecord parentExec = new()
        {
            ExecutionId = parentExecId,
            RunId = run.RunId,
            Sequence = sequence++,
            StepId = parallelStep.Id,
            StepKind = WorkflowStepKind.Parallel,
            SubflowInstanceId = parallelStep.SubflowInstanceId,
            SubflowDomainId = parallelStep.SubflowDomainId,
            RoundIndex = Math.Max(1, run.CurrentRound),
            GlobalAttempt = parentAttempt,
            LoopIteration = 0,
            StepToken = parentToken,
            Status = WorkflowStepExecutionStatus.Running,
            StartedAtUtc = now
        };

        List<WorkflowStepExecutionRecord> branchExecs = new(activeBranches.Count);
        run.ActiveParallelBranches = new List<WorkflowActiveParallelBranch>(activeBranches.Count);

        foreach (CompiledWorkflowParallelBranch branch in activeBranches)
        {
            int branchAttempt = run.StepGlobalAttempts.TryGetValue(branch.CompiledBranchId, out int bPrev) ? bPrev + 1 : 1;
            run.StepGlobalAttempts[branch.CompiledBranchId] = branchAttempt;
            run.StepDomainAttempts[branch.CompiledBranchId] = run.StepDomainAttempts.TryGetValue(branch.CompiledBranchId, out int bDomPrev) ? bDomPrev + 1 : 1;

            string branchExecId = WorkflowIdGenerator.NewExecutionId();
            string branchToken = WorkflowIdGenerator.NewStepToken();

            WorkflowStepExecutionRecord bExec = new()
            {
                ExecutionId = branchExecId,
                RunId = run.RunId,
                Sequence = sequence++,
                StepId = branch.CompiledBranchId,
                StepKind = WorkflowStepKind.Agent,
                SubflowInstanceId = branch.SubflowInstanceId,
                SubflowDomainId = branch.SubflowDomainId,
                ParentExecutionId = parentExecId,
                ParallelBranchId = branch.CompiledBranchId,
                RoundIndex = Math.Max(1, run.CurrentRound),
                GlobalAttempt = branchAttempt,
                LoopIteration = 0,
                StepToken = branchToken,
                Status = WorkflowStepExecutionStatus.Running,
                AdapterName = branch.Adapter ?? run.AdapterName,
                Model = ResolveParallelBranchExecutionModel(run, graph, parallelStep, branch),
                StartedAtUtc = now
            };
            branchExecs.Add(bExec);

            run.ActiveParallelBranches.Add(new WorkflowActiveParallelBranch
            {
                BranchId = branch.BranchId,
                CompiledBranchId = branch.CompiledBranchId,
                ExecutionId = branchExecId,
                StepToken = branchToken,
                Status = WorkflowStepExecutionStatus.Running,
                AdapterName = bExec.AdapterName,
                Model = bExec.Model,
                StartedAtUtc = now
            });
        }

        run.TotalStepsExecuted += activeBranches.Count;
        run.Status = WorkflowRunStatus.Running;
        run.CurrentStepId = parallelStep.Id;
        run.CurrentExecutionId = parentExecId;
        run.ActiveSubflowDomainId = parallelStep.SubflowDomainId;
        run.CurrentStepToken = parentToken;
        run.ApprovalNonce = null;
        run.UpdatedAtUtc = now;

        return (parentExec, branchExecs, BuildParallelDirective(run, parallelStep));
    }

    private static List<CompiledWorkflowParallelBranch> ResolveActiveParallelBranches(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep parallelStep,
        out List<CompiledWorkflowParallelBranch> skipped)
    {
        List<CompiledWorkflowParallelBranch> enabled = [];
        skipped = [];
        foreach (CompiledWorkflowParallelBranch branch in parallelStep.ParallelBranches)
        {
            if (!string.IsNullOrWhiteSpace(branch.When))
            {
                CompiledWorkflowStep synthetic = branch.ToSyntheticAgentStep(parallelStep.Next);
                if (!WorkflowGuardEvaluator.EvaluateWhenCondition(run, graph, synthetic))
                {
                    skipped.Add(branch);
                    continue;
                }
            }

            enabled.Add(branch);
        }

        if (!parallelStep.SkipPassedBranches || enabled.Count <= 1)
        {
            return enabled;
        }

        int nextParentAttempt = run.StepGlobalAttempts.TryGetValue(parallelStep.Id, out int pPrev) ? pPrev + 1 : 1;
        if (nextParentAttempt < 2)
        {
            return enabled;
        }

        int currentRound = Math.Max(1, run.CurrentRound);
        List<CompiledWorkflowParallelBranch> active = [];
        List<WorkflowReviewBranchState> carriedCandidates = [];
        foreach (CompiledWorkflowParallelBranch branch in enabled)
        {
            if (run.ReviewBranchStates.TryGetValue(branch.CompiledBranchId, out WorkflowReviewBranchState? prior)
                && prior.Passed
                && prior.RoundIndex == currentRound)
            {
                carriedCandidates.Add(prior);
                continue;
            }

            active.Add(branch);
        }

        // 保底：若全部启用分支都已标记通过（理论上不应回流），不空跑，全部保留执行
        if (active.Count == 0)
        {
            return enabled;
        }

        foreach (WorkflowReviewBranchState carried in carriedCandidates)
        {
            carried.CarriedForwardInParallelAttempt = nextParentAttempt;
        }

        return active;
    }

    private static WorkflowStepDirective BuildParallelDirective(WorkflowRunRecord run, CompiledWorkflowStep parallelStep)
    {
        List<WorkflowParallelBranchDirective> pendingBranches = run.ActiveParallelBranches
            .Where(b => !b.IsTerminal)
            .Select(b => new WorkflowParallelBranchDirective(
                b.BranchId,
                b.CompiledBranchId,
                b.ExecutionId,
                b.StepToken,
                b.AdapterName,
                b.Model))
            .ToList();

        return new WorkflowStepDirective(
            WorkflowDirectiveKind.DispatchParallel,
            run.RunId,
            run.Status,
            parallelStep.Id,
            run.CurrentExecutionId,
            run.CurrentStepToken,
            ApprovalNonce: null,
            parallelStep.Title ?? parallelStep.LocalStepId,
            ParallelBranches: pendingBranches);
    }

    private static WorkflowAdvanceResult TriggerMaxTotalStepsEscalation(
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord completedExecution,
        CompiledWorkflowEdge effectiveEdge,
        bool loopLimitTriggered,
        bool budgetTriggered,
        IReadOnlyList<WorkflowStepExecutionRecord>? cancelledBranchExecs,
        int maxTotalSteps,
        DateTimeOffset now)
    {
        run.Status = WorkflowRunStatus.Escalated;
        run.CurrentStepId = null;
        run.CurrentExecutionId = null;
        run.CurrentStepToken = null;
        run.ActiveParallelBranches.Clear();
        run.LastError = $"工作流触发全局硬熔断：已执行步数达到上限 maxTotalSteps={maxTotalSteps}。";
        run.OutcomeSummary = run.LastError;
        run.CompletedAtUtc = now;

        return new WorkflowAdvanceResult(
            true,
            run,
            completedExecution,
            NextExecution: null,
            new WorkflowStepDirective(WorkflowDirectiveKind.Escalated, run.RunId, run.Status, null, null, null, null, run.LastError),
            TransitionEdge: effectiveEdge,
            LoopLimitTriggered: loopLimitTriggered,
            MaxTotalStepsTriggered: true,
            BudgetExceededTriggered: budgetTriggered,
            CancelledBranchExecutions: cancelledBranchExecs);
    }

    private static void ApplyExecutionTelemetry(
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord execution,
        WorkflowAdvanceRequest request)
    {
        long addIn = Math.Max(0L, request.InputTokensDelta);
        long addOut = Math.Max(0L, request.OutputTokensDelta);
        long addCached = Math.Min(Math.Max(0L, request.CachedTokensDelta), addIn);
        decimal addCost = Math.Max(0m, request.EstimatedCostUsdDelta);

        if (addIn > 0 || addOut > 0 || addCached > 0 || addCost > 0m)
        {
            execution.InputTokens += addIn;
            execution.OutputTokens += addOut;
            execution.CachedTokens += addCached;
            execution.EstimatedCostUsd += addCost;
            run.TotalInputTokens += addIn;
            run.TotalOutputTokens += addOut;
            run.TotalCachedTokens += addCached;
            run.TotalEstimatedCostUsd += addCost;
        }

        if (!string.IsNullOrWhiteSpace(request.UsageSource))
        {
            execution.UsageSource = request.UsageSource.Trim();
        }

        if (!string.IsNullOrWhiteSpace(request.MetricsJson))
        {
            execution.MetricsJson = request.MetricsJson.Trim();
        }

        if (!string.IsNullOrWhiteSpace(request.BeforeCheckpointId))
        {
            execution.BeforeCheckpointId = request.BeforeCheckpointId.Trim();
            run.RoundStartCheckpointId ??= execution.BeforeCheckpointId;
            run.LastCheckpointId = execution.BeforeCheckpointId;
        }

        if (!string.IsNullOrWhiteSpace(request.AfterCheckpointId))
        {
            execution.AfterCheckpointId = request.AfterCheckpointId.Trim();
            run.LastCheckpointId = execution.AfterCheckpointId;
        }
    }

    private static bool IsBudgetExceeded(WorkflowRunRecord run, CompiledWorkflowBudgets budgets, out string? reason)
    {
        long totalTokens = Math.Max(0L, run.TotalInputTokens) + Math.Max(0L, run.TotalOutputTokens);
        if (budgets.MaxTotalTokens is > 0 && totalTokens >= budgets.MaxTotalTokens.Value)
        {
            reason = $"工作流触发预算上限：累计 Token 用量（{totalTokens}）已达到 maxTotalTokens={budgets.MaxTotalTokens.Value}。";
            return true;
        }

        if (budgets.MaxEstimatedCostUsd is > 0m && run.TotalEstimatedCostUsd >= budgets.MaxEstimatedCostUsd.Value)
        {
            reason = $"工作流触发预算上限：累计估算费用（${run.TotalEstimatedCostUsd:0.####}）已达到 maxEstimatedCostUsd=${budgets.MaxEstimatedCostUsd.Value:0.####}。";
            return true;
        }

        reason = null;
        return false;
    }

    private static bool IsFailFastVerdict(string? verdict)
    {
        if (string.IsNullOrWhiteSpace(verdict))
        {
            return false;
        }

        return verdict.Trim().ToLowerInvariant() is "fail" or "failed" or "error" or "reject" or "rejected" or "needs_changes" or "needschanges" or "blocked";
    }

    /// <summary>
    /// 当 agent 或 approval 步骤声明的 `when` 条件在运行期评估为 false 时，无副作用跳过当前步骤并沿显式 Skip 边推进。
    /// 纯内存、零 I/O；不消耗 LoopDomainIterations；当前执行记录标记为 Skipped 并清空 ApprovalNonce。
    /// </summary>
    public WorkflowAdvanceResult SkipCurrentStep(
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord currentExecution,
        CompiledWorkflowGraph graph,
        string? reason = null,
        DateTimeOffset? nowUtc = null)
    {
        ArgumentNullException.ThrowIfNull(run);
        ArgumentNullException.ThrowIfNull(currentExecution);
        ArgumentNullException.ThrowIfNull(graph);

        DateTimeOffset now = nowUtc ?? DateTimeOffset.UtcNow;

        if (run.IsTerminal)
        {
            return FailAdvance(run, "RUN_ALREADY_TERMINAL", $"工作流运行 '{run.RunId}' 已终结（状态：{run.Status}），无法跳过步骤。");
        }

        if (string.IsNullOrWhiteSpace(run.CurrentStepId))
        {
            return FailAdvance(run, "NO_CURRENT_STEP", $"工作流运行 '{run.RunId}' 没有活跃步骤。");
        }

        CompiledWorkflowStep currentStep = graph.GetStepRequired(run.CurrentStepId);
        if (currentStep.Kind is not (WorkflowStepKind.Agent or WorkflowStepKind.Approval)
            || string.IsNullOrWhiteSpace(currentStep.When))
        {
            return FailAdvance(
                run,
                "STEP_NOT_SKIPPABLE",
                $"步骤 '{currentStep.Id}'（类型 {currentStep.Kind}）未声明允许的 when 条件跳过。");
        }

        CompiledWorkflowEdge? skipEdge = currentStep.OutgoingEdges.FirstOrDefault(e => e.Kind == WorkflowEdgeKind.Skip);
        if (skipEdge is null)
        {
            return FailAdvance(run, "MISSING_SKIP_EDGE", $"步骤 '{currentStep.Id}' 缺少显式 Skip 出边。");
        }

        string skipSummary = string.IsNullOrWhiteSpace(reason)
            ? $"条件 when ({currentStep.When}) 评估为 false，已自动无副作用跳过。"
            : reason.Trim();

        int currentGlobalAttempt = run.StepGlobalAttempts.TryGetValue(currentStep.Id, out int ga) ? ga : currentExecution.GlobalAttempt;
        string currentLoopKey = BuildLoopKey(currentStep.SubflowDomainId, currentStep.Id);
        int currentLoopCount = run.LoopDomainIterations.TryGetValue(currentLoopKey, out int lc) ? lc : 0;

        WorkflowStepOutput skippedOutput = new()
        {
            StepId = currentStep.Id,
            GlobalAttempt = currentGlobalAttempt,
            LoopIteration = currentLoopCount,
            Summary = skipSummary,
            Verdict = "skipped"
        };
        run.StepOutputs[currentStep.Id] = skippedOutput;

        currentExecution.Status = WorkflowStepExecutionStatus.Skipped;
        currentExecution.Verdict = "skipped";
        if (string.IsNullOrWhiteSpace(currentExecution.Model)
            || WorkflowTemplateRenderer.ContainsTemplateToken(currentExecution.Model))
        {
            currentExecution.Model = ResolveStepExecutionModel(run, graph, currentStep);
        }
        currentExecution.Output = skippedOutput;
        currentExecution.NextStepId = skipEdge.ToStepId;
        currentExecution.TransitionEdgeKind = WorkflowEdgeKind.Skip.ToString();
        currentExecution.EndedAtUtc = now;

        run.ApprovalNonce = null;
        run.UpdatedAtUtc = now;

        if (skipEdge.ToStepId.StartsWith("$exit:", StringComparison.Ordinal))
        {
            run.Status = WorkflowRunStatus.Completed;
            run.CurrentStepId = null;
            run.CurrentExecutionId = null;
            run.CurrentStepToken = null;
            run.OutcomeSummary = $"子流程经条件跳过通过出口 '{skipEdge.ToStepId["$exit:".Length..]}' 完成。";
            run.CompletedAtUtc = now;

            return new WorkflowAdvanceResult(
                true,
                run,
                currentExecution,
                NextExecution: null,
                new WorkflowStepDirective(WorkflowDirectiveKind.Completed, run.RunId, run.Status, null, null, null, null, run.OutcomeSummary),
                TransitionEdge: skipEdge);
        }

        if (string.Equals(skipEdge.ToStepId, WorkflowTargets.Escalate, StringComparison.Ordinal))
        {
            run.Status = WorkflowRunStatus.Escalated;
            run.CurrentStepId = null;
            run.CurrentExecutionId = null;
            run.CurrentStepToken = null;
            run.LastError = $"步骤 '{currentStep.Id}' 条件跳过后触发升级（$escalate）。";
            run.OutcomeSummary = run.LastError;
            run.CompletedAtUtc = now;

            return new WorkflowAdvanceResult(
                true,
                run,
                currentExecution,
                NextExecution: null,
                new WorkflowStepDirective(WorkflowDirectiveKind.Escalated, run.RunId, run.Status, null, null, null, null, run.LastError),
                TransitionEdge: skipEdge);
        }

        if (string.Equals(skipEdge.ToStepId, WorkflowTargets.Fail, StringComparison.Ordinal))
        {
            run.Status = WorkflowRunStatus.Failed;
            run.CurrentStepId = null;
            run.CurrentExecutionId = null;
            run.CurrentStepToken = null;
            run.LastError = $"步骤 '{currentStep.Id}' 条件跳过后触发终止失败（$fail）。";
            run.OutcomeSummary = run.LastError;
            run.CompletedAtUtc = now;

            return new WorkflowAdvanceResult(
                true,
                run,
                currentExecution,
                NextExecution: null,
                new WorkflowStepDirective(WorkflowDirectiveKind.Failed, run.RunId, run.Status, null, null, null, null, run.LastError),
                TransitionEdge: skipEdge);
        }

        return EnterNextStepAfterEdge(
            run,
            currentStep,
            currentExecution,
            graph,
            skipEdge,
            loopLimitTriggered: false,
            budgetTriggered: false,
            cancelledBranchExecs: null,
            nextSequence: currentExecution.Sequence + 1,
            now);
    }

    public string RotateStepToken(WorkflowRunRecord run, WorkflowStepExecutionRecord currentExecution, DateTimeOffset? nowUtc = null)
    {
        ArgumentNullException.ThrowIfNull(run);
        ArgumentNullException.ThrowIfNull(currentExecution);

        string newToken = WorkflowIdGenerator.NewStepToken();
        if (!string.IsNullOrWhiteSpace(currentExecution.ParallelBranchId))
        {
            WorkflowActiveParallelBranch? branch = run.ActiveParallelBranches
                .FirstOrDefault(b => string.Equals(b.ExecutionId, currentExecution.ExecutionId, StringComparison.Ordinal));
            if (branch is not null)
            {
                branch.StepToken = newToken;
            }
        }
        else
        {
            run.CurrentStepToken = newToken;
        }

        run.UpdatedAtUtc = nowUtc ?? DateTimeOffset.UtcNow;
        currentExecution.StepToken = newToken;
        return newToken;
    }

    /// <summary>
    /// 将当前运行标记为可重试失败（不消耗 LoopDomainIterations，如手动取消测试验证或宿主异常）。
    /// </summary>
    public void MarkFailedWithoutConsumingLoop(
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord? currentExecution,
        string error,
        DateTimeOffset? nowUtc = null,
        Enum_ReworkCauseKind? reworkCauseKind = null,
        Enum_CauseConfidence? reworkCauseConfidence = null,
        string? reworkCauseNote = null)
    {
        ArgumentNullException.ThrowIfNull(run);
        DateTimeOffset now = nowUtc ?? DateTimeOffset.UtcNow;

        if (currentExecution is not null)
        {
            currentExecution.Status = WorkflowStepExecutionStatus.Failed;
            currentExecution.Error = error;
            currentExecution.EndedAtUtc = now;
            ApplyReworkCause(
                currentExecution,
                currentExecution.StepKind,
                isLoopEdge: false,
                explicitCauseKind: reworkCauseKind,
                explicitConfidence: reworkCauseConfidence,
                explicitNote: reworkCauseNote,
                summary: null,
                errorOverride: error);
        }

        run.Status = WorkflowRunStatus.Failed;
        run.CurrentStepToken = null;
        run.ApprovalNonce = null;
        run.LastError = error;
        run.UpdatedAtUtc = now;
        run.CompletedAtUtc = now;
    }

    /// <summary>
    /// 从上次失败的步骤恢复执行（ResumeFailedStep）：保留已有 LoopDomainIterations 与 StepOutputs，递增 StepGlobalAttempts 并签发全新 StepToken。
    /// </summary>
    public WorkflowStartResult ResumeFailedStep(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        int nextSequence,
        DateTimeOffset? nowUtc = null,
        string? fallbackStepId = null)
    {
        ArgumentNullException.ThrowIfNull(run);
        ArgumentNullException.ThrowIfNull(graph);

        if (run.Status is not (WorkflowRunStatus.Failed or WorkflowRunStatus.Escalated))
        {
            return new WorkflowStartResult(
                false,
                null,
                null,
                null,
                [new WorkflowDiagnostic("RUN_NOT_FAILED", $"仅 Failed 或 Escalated 状态的工作流运行支持无损恢复步骤，当前状态：{run.Status}。")]);
        }

        string? resolvedStepId = !string.IsNullOrWhiteSpace(run.CurrentStepId)
            ? run.CurrentStepId
            : ResolveEscalatedFallbackStepId(run, graph, fallbackStepId);

        if (string.IsNullOrWhiteSpace(resolvedStepId))
        {
            return new WorkflowStartResult(
                false,
                null,
                null,
                null,
                [new WorkflowDiagnostic("NO_RESUMABLE_STEP", "当前失败运行没有可恢复的步骤 ID，请改用 RestartWorkflow。")]);
        }

        if (run.TotalStepsExecuted >= graph.MaxTotalSteps)
        {
            return new WorkflowStartResult(
                false,
                null,
                null,
                null,
                [new WorkflowDiagnostic("MAX_TOTAL_STEPS_EXCEEDED", $"已达到最大步数上限 maxTotalSteps={graph.MaxTotalSteps}，无法继续恢复。")]);
        }

        DateTimeOffset now = nowUtc ?? DateTimeOffset.UtcNow;
        bool wasEscalated = run.Status == WorkflowRunStatus.Escalated;
        CompiledWorkflowStep step = graph.GetStepRequired(resolvedStepId);
        run.CurrentStepId = step.Id;
        run.ActiveSubflowDomainId = step.SubflowDomainId;

        if (wasEscalated)
        {
            // 从 Escalated（如双审/验证/交付达到 maxIterations 升级）无损恢复时：
            // 清零当前门禁循环域计数、域内步次计数与过期的审查分支/检查点状态；
            // 若为带具体失败修订目标（Verify.onFail / Deliver.onMergeFail）的节点，直接切入修订步骤续跑，保留全部工作树、分支与前轮评审报告。
            string escalatedLoopKey = BuildLoopKey(step.SubflowDomainId, step.Id);
            run.LoopDomainIterations[escalatedLoopKey] = 0;

            string? escalatedDomain = step.SubflowDomainId;
            if (!string.IsNullOrWhiteSpace(escalatedDomain))
            {
                ClearDomainReviewAndAttemptStates(run, escalatedDomain);
            }
            else
            {
                run.StepDomainAttempts.Remove(step.Id);
                run.ReviewCheckpoints.Remove(step.Id);
                List<string> rootBranchKeys = run.ReviewBranchStates
                    .Where(kv => string.IsNullOrWhiteSpace(kv.Value.SubflowDomainId))
                    .Select(kv => kv.Key)
                    .ToList();
                foreach (string key in rootBranchKeys)
                {
                    run.ReviewBranchStates.Remove(key);
                }
            }

            if (step.Kind == WorkflowStepKind.Verify
                && !string.IsNullOrWhiteSpace(step.OnFail)
                && graph.FindStep(step.OnFail) is { } remediationStep)
            {
                step = remediationStep;
                run.CurrentStepId = step.Id;
                run.ActiveSubflowDomainId = step.SubflowDomainId;
            }
            else if (step.Kind == WorkflowStepKind.Deliver
                && !string.IsNullOrWhiteSpace(step.OnMergeFail)
                && graph.FindStep(step.OnMergeFail) is { } mergeFixStep)
            {
                step = mergeFixStep;
                run.CurrentStepId = step.Id;
                run.ActiveSubflowDomainId = step.SubflowDomainId;
            }

            run.OutcomeSummary = null;
        }

        if (step.Kind == WorkflowStepKind.Parallel)
        {
            List<CompiledWorkflowParallelBranch> activeBranches = ResolveActiveParallelBranches(
                run,
                graph,
                step,
                out List<CompiledWorkflowParallelBranch> skippedBranches);
            foreach (CompiledWorkflowParallelBranch sb in skippedBranches)
            {
                run.StepOutputs[sb.CompiledBranchId] = new WorkflowStepOutput
                {
                    StepId = sb.CompiledBranchId,
                    GlobalAttempt = 0,
                    LoopIteration = 0,
                    Summary = $"并行分支 '{sb.BranchId}' 因 when 条件跳过。",
                    Verdict = "skipped"
                };
            }

            if (activeBranches.Count == 0)
            {
                return new WorkflowStartResult(
                    false,
                    null,
                    null,
                    null,
                    [new WorkflowDiagnostic("PARALLEL_NO_ACTIVE_BRANCHES", $"失败的并行步骤 '{step.Id}' 当前无活跃分支可恢复，请改用 RestartWorkflow。")]);
            }

            if (run.TotalStepsExecuted + activeBranches.Count > graph.MaxTotalSteps)
            {
                return new WorkflowStartResult(
                    false,
                    null,
                    null,
                    null,
                    [new WorkflowDiagnostic("MAX_TOTAL_STEPS_EXCEEDED", $"恢复并行步骤 '{step.Id}' 需要 {activeBranches.Count} 步，超出上限 maxTotalSteps={graph.MaxTotalSteps}。")]);
            }

            run.LastError = null;
            run.CompletedAtUtc = null;
            int seqRef = Math.Max(1, nextSequence);
            (WorkflowStepExecutionRecord parentExec, List<WorkflowStepExecutionRecord> branchExecs, WorkflowStepDirective parallelDir) =
                ActivateParallelStep(run, graph, step, activeBranches, ref seqRef, now);

            return new WorkflowStartResult(true, run, parentExec, parallelDir, [], branchExecs);
        }

        int nextAttempt = run.StepGlobalAttempts.TryGetValue(step.Id, out int prev) ? prev + 1 : 1;
        run.StepGlobalAttempts[step.Id] = nextAttempt;
        run.StepDomainAttempts[step.Id] = run.StepDomainAttempts.TryGetValue(step.Id, out int prevDomResume) ? prevDomResume + 1 : 1;
        run.TotalStepsExecuted++;

        string loopKey = BuildLoopKey(step.SubflowDomainId, step.Id);
        int loopIter = run.LoopDomainIterations.TryGetValue(loopKey, out int li) ? li : 0;

        string execId = WorkflowIdGenerator.NewExecutionId();
        string token = WorkflowIdGenerator.NewStepToken();
        string? nonce = step.Kind == WorkflowStepKind.Approval ? WorkflowIdGenerator.NewApprovalNonce() : null;

        run.Status = MapStepToRunStatus(step);
        run.CurrentExecutionId = execId;
        run.CurrentStepToken = token;
        run.ApprovalNonce = nonce;
        run.LastError = null;
        run.CompletedAtUtc = null;
        run.UpdatedAtUtc = now;

        WorkflowStepExecutionRecord execution = new()
        {
            ExecutionId = execId,
            RunId = run.RunId,
            Sequence = Math.Max(1, nextSequence),
            StepId = step.Id,
            StepKind = step.Kind,
            SubflowInstanceId = step.SubflowInstanceId,
            SubflowDomainId = step.SubflowDomainId,
            RoundIndex = Math.Max(1, run.CurrentRound),
            GlobalAttempt = nextAttempt,
            LoopIteration = loopIter,
            StepToken = token,
            Status = MapStepToExecutionStatus(step),
            AdapterName = step.Adapter ?? run.AdapterName,
            Model = ResolveStepExecutionModel(run, graph, step),
            StartedAtUtc = now
        };

        return new WorkflowStartResult(true, run, execution, BuildDirective(run, execution, step), []);
    }

    /// <summary>
    /// 解析已升级人工处理（Escalated）的工作流运行上下文，供看板 UI 展示可读的“人类批准放行”与“带意见退回精修”决策入口。
    /// </summary>
    public static WorkflowEscalationSummary? DescribeEscalation(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        IReadOnlyList<WorkflowStepExecutionRecord>? executions = null)
    {
        ArgumentNullException.ThrowIfNull(run);
        ArgumentNullException.ThrowIfNull(graph);

        if (run.Status != WorkflowRunStatus.Escalated)
        {
            return null;
        }

        string? escalatedStepId = ResolveEscalatedStepId(run, graph, executions, explicitFallbackStepId: null);
        if (string.IsNullOrWhiteSpace(escalatedStepId) || graph.FindStep(escalatedStepId) is not { } escalatedStep)
        {
            return null;
        }

        (string? overrideTargetId, _) = ResolveEscalationOverrideTarget(escalatedStep, graph);
        CompiledWorkflowStep? overrideTargetStep = !string.IsNullOrWhiteSpace(overrideTargetId)
            ? graph.FindStep(overrideTargetId)
            : null;

        string? autoApproveApprovalStepId = null;
        CompiledWorkflowStep? finalApproveTargetStep = overrideTargetStep;
        if (overrideTargetStep is not null
            && IsPreDeliveryApprovalTarget(graph, overrideTargetStep)
            && !string.IsNullOrWhiteSpace(overrideTargetStep.OnApprove)
            && graph.FindStep(overrideTargetStep.OnApprove) is { } afterApprovalStep)
        {
            autoApproveApprovalStepId = overrideTargetStep.Id;
            finalApproveTargetStep = afterApprovalStep;
        }

        string? remediateTargetId = ResolveEscalationRemediateTarget(escalatedStep, graph);
        CompiledWorkflowStep? remediateTargetStep = !string.IsNullOrWhiteSpace(remediateTargetId)
            ? graph.FindStep(remediateTargetId)
            : null;

        List<string> artifactPaths = CollectEscalationArtifactPaths(run, graph, executions, escalatedStep, overrideTargetStep);
        string reason = !string.IsNullOrWhiteSpace(run.OutcomeSummary)
            ? run.OutcomeSummary.Trim()
            : (!string.IsNullOrWhiteSpace(run.LastError)
                ? run.LastError.Trim()
                : $"步骤 '{escalatedStep.Id}' 已升级人工处理。");

        return new WorkflowEscalationSummary(
            EscalatedStepId: escalatedStep.Id,
            EscalatedStepTitle: escalatedStep.Title ?? escalatedStep.Id,
            EscalatedStepKind: escalatedStep.Kind.ToString(),
            Reason: reason,
            CanApproveOverride: overrideTargetStep is not null,
            OverrideTargetStepId: overrideTargetStep?.Id,
            OverrideTargetStepTitle: overrideTargetStep?.Title,
            AutoApproveApprovalStepId: autoApproveApprovalStepId,
            FinalApproveTargetStepId: finalApproveTargetStep?.Id,
            FinalApproveTargetStepTitle: finalApproveTargetStep?.Title,
            CanRemediate: remediateTargetStep is not null,
            RemediateTargetStepId: remediateTargetStep?.Id,
            RemediateTargetStepTitle: remediateTargetStep?.Title,
            ArtifactPaths: artifactPaths);
    }

    /// <summary>
    /// 人类在受信任 UI 审阅 Escalated 现场后显式豁免/批准放行：
    /// 记录经人类背书的门禁放行执行记录（附候选指纹与审计元数据），若紧邻下一步为交付前人工审批（如 human_visual_approval）且启用联动确认则一并完成签发并推进至交付步骤。
    /// </summary>
    public WorkflowEscalationOverrideResult OverrideEscalatedStep(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        int nextSequence,
        string? candidateFingerprint,
        string? note,
        string approvedBy,
        string approvalSource,
        bool autoApproveImmediatePreDeliveryApproval = true,
        DateTimeOffset? nowUtc = null,
        string? fallbackStepId = null,
        IReadOnlyList<WorkflowStepExecutionRecord>? executions = null)
    {
        ArgumentNullException.ThrowIfNull(run);
        ArgumentNullException.ThrowIfNull(graph);

        if (run.Status != WorkflowRunStatus.Escalated)
        {
            return new WorkflowEscalationOverrideResult(
                false,
                null,
                null,
                null,
                null,
                null,
                [new WorkflowDiagnostic("RUN_NOT_ESCALATED", $"仅 Escalated 状态的工作流运行支持人类豁免放行，当前状态：{run.Status}。")]);
        }

        string? escalatedStepId = ResolveEscalatedStepId(run, graph, executions, fallbackStepId);
        if (string.IsNullOrWhiteSpace(escalatedStepId) || graph.FindStep(escalatedStepId) is not { } escalatedStep)
        {
            return new WorkflowEscalationOverrideResult(
                false,
                null,
                null,
                null,
                null,
                null,
                [new WorkflowDiagnostic("NO_ESCALATED_STEP", "无法定位触发升级的步骤，无法执行人类豁免放行。")]);
        }

        (string? overrideTargetId, WorkflowEdgeKind overrideEdgeKind) = ResolveEscalationOverrideTarget(escalatedStep, graph);
        if (string.IsNullOrWhiteSpace(overrideTargetId) || graph.FindStep(overrideTargetId) is not { } overrideTargetStep)
        {
            return new WorkflowEscalationOverrideResult(
                false,
                null,
                null,
                null,
                null,
                null,
                [new WorkflowDiagnostic("NO_OVERRIDE_TARGET", $"已升级步骤 '{escalatedStep.Id}' 没有可放行的下游步骤。")]);
        }

        bool chainPreDeliveryApproval = autoApproveImmediatePreDeliveryApproval
            && IsPreDeliveryApprovalTarget(graph, overrideTargetStep)
            && !string.IsNullOrWhiteSpace(overrideTargetStep.OnApprove)
            && graph.FindStep(overrideTargetStep.OnApprove) is not null;

        CompiledWorkflowStep nextActiveStep = chainPreDeliveryApproval
            ? graph.GetStepRequired(overrideTargetStep.OnApprove!)
            : overrideTargetStep;

        int requiredNewExecs = 2 + (chainPreDeliveryApproval ? 1 : 0);
        // 人类显式豁免放行允许 +4 步缓冲，避免在接近 maxTotalSteps 时被硬锁死而无法交付。
        int humanOverrideStepCap = graph.MaxTotalSteps + 4;
        if (run.TotalStepsExecuted + requiredNewExecs > humanOverrideStepCap)
        {
            return new WorkflowEscalationOverrideResult(
                false,
                null,
                null,
                null,
                null,
                null,
                [new WorkflowDiagnostic("MAX_TOTAL_STEPS_EXCEEDED", $"已达到最大步数上限（含人类豁免缓冲 {humanOverrideStepCap}），无法继续放行。")]);
        }

        DateTimeOffset now = nowUtc ?? DateTimeOffset.UtcNow;
        int seq = Math.Max(1, nextSequence);
        string normalizedApprover = string.IsNullOrWhiteSpace(approvedBy) ? "user" : approvedBy.Trim();
        string normalizedSource = string.IsNullOrWhiteSpace(approvalSource) ? "user:ui" : approvalSource.Trim();
        string trimmedNote = note?.Trim() ?? string.Empty;
        string overrideSummary = string.IsNullOrWhiteSpace(trimmedNote)
            ? $"人类在升级裁决中批准放行步骤 '{escalatedStep.Id}'（→ {nextActiveStep.Id}）。"
            : $"人类在升级裁决中批准放行步骤 '{escalatedStep.Id}'：{trimmedNote}";

        // 清理该升级门禁域的循环计数与残留审查槽状态
        string escalatedLoopKey = BuildLoopKey(escalatedStep.SubflowDomainId, escalatedStep.Id);
        run.LoopDomainIterations[escalatedLoopKey] = 0;
        if (!string.IsNullOrWhiteSpace(escalatedStep.SubflowDomainId))
        {
            ClearDomainReviewAndAttemptStates(run, escalatedStep.SubflowDomainId);
        }

        int overrideAttempt = run.StepGlobalAttempts.TryGetValue(escalatedStep.Id, out int prevEsc) ? prevEsc + 1 : 1;
        run.StepGlobalAttempts[escalatedStep.Id] = overrideAttempt;
        run.TotalStepsExecuted++;

        WorkflowStepOutput overrideOutput = new()
        {
            StepId = escalatedStep.Id,
            GlobalAttempt = overrideAttempt,
            LoopIteration = 0,
            Summary = overrideSummary,
            Verdict = "human_override_pass",
            CandidateFingerprint = candidateFingerprint,
            Fields = new Dictionary<string, string>(StringComparer.Ordinal)
            {
                ["humanOverride"] = "true",
                ["approvedBy"] = normalizedApprover,
                ["approvalSource"] = normalizedSource
            }
        };
        run.StepOutputs[escalatedStep.Id] = overrideOutput;

        WorkflowStepExecutionRecord overrideExec = new()
        {
            ExecutionId = WorkflowIdGenerator.NewExecutionId(),
            RunId = run.RunId,
            Sequence = seq++,
            StepId = escalatedStep.Id,
            StepKind = escalatedStep.Kind,
            SubflowInstanceId = escalatedStep.SubflowInstanceId,
            SubflowDomainId = escalatedStep.SubflowDomainId,
            RoundIndex = Math.Max(1, run.CurrentRound),
            GlobalAttempt = overrideAttempt,
            LoopIteration = 0,
            StepToken = WorkflowIdGenerator.NewStepToken(),
            Status = WorkflowStepExecutionStatus.Completed,
            CandidateFingerprint = candidateFingerprint,
            Verdict = "human_override_pass",
            NextStepId = overrideTargetStep.Id,
            TransitionEdgeKind = overrideEdgeKind.ToString(),
            Output = overrideOutput,
            StartedAtUtc = now,
            EndedAtUtc = now
        };

        WorkflowStepExecutionRecord? autoApprovedExec = null;
        if (chainPreDeliveryApproval)
        {
            int appAttempt = run.StepGlobalAttempts.TryGetValue(overrideTargetStep.Id, out int prevApp) ? prevApp + 1 : 1;
            run.StepGlobalAttempts[overrideTargetStep.Id] = appAttempt;
            run.StepDomainAttempts[overrideTargetStep.Id] = run.StepDomainAttempts.TryGetValue(overrideTargetStep.Id, out int prevAppDom) ? prevAppDom + 1 : 1;
            run.TotalStepsExecuted++;

            string appSummary = string.IsNullOrWhiteSpace(trimmedNote)
                ? $"人类在升级裁决中联动批准交付前审批步骤 '{overrideTargetStep.Id}'。"
                : trimmedNote;
            WorkflowStepOutput appOutput = new()
            {
                StepId = overrideTargetStep.Id,
                GlobalAttempt = appAttempt,
                LoopIteration = 0,
                Summary = appSummary,
                Verdict = "approved",
                CandidateFingerprint = candidateFingerprint,
                Fields = new Dictionary<string, string>(StringComparer.Ordinal)
                {
                    ["humanOverride"] = "true",
                    ["approvedBy"] = normalizedApprover,
                    ["approvalSource"] = normalizedSource
                }
            };
            run.StepOutputs[overrideTargetStep.Id] = appOutput;

            autoApprovedExec = new WorkflowStepExecutionRecord
            {
                ExecutionId = WorkflowIdGenerator.NewExecutionId(),
                RunId = run.RunId,
                Sequence = seq++,
                StepId = overrideTargetStep.Id,
                StepKind = WorkflowStepKind.Approval,
                SubflowInstanceId = overrideTargetStep.SubflowInstanceId,
                SubflowDomainId = overrideTargetStep.SubflowDomainId,
                RoundIndex = Math.Max(1, run.CurrentRound),
                GlobalAttempt = appAttempt,
                LoopIteration = 0,
                StepToken = WorkflowIdGenerator.NewStepToken(),
                Status = WorkflowStepExecutionStatus.Completed,
                CandidateFingerprint = candidateFingerprint,
                Verdict = "approved",
                NextStepId = nextActiveStep.Id,
                TransitionEdgeKind = WorkflowEdgeKind.OnApprove.ToString(),
                Output = appOutput,
                StartedAtUtc = now,
                EndedAtUtc = now
            };
        }

        bool passedPreDeliveryApproval = chainPreDeliveryApproval
            || (escalatedStep.Kind == WorkflowStepKind.Approval && IsPreDeliveryApprovalTarget(graph, escalatedStep))
            || (escalatedStep.Kind == WorkflowStepKind.Verify && IsPreDeliveryReviewGate(escalatedStep, overrideTargetStep));

        run.CurrentStepId = nextActiveStep.Id;
        run.ActiveSubflowDomainId = nextActiveStep.SubflowDomainId;
        run.OutcomeSummary = null;
        run.LastError = null;
        run.CompletedAtUtc = null;
        run.UpdatedAtUtc = now;

        if (nextActiveStep.Kind == WorkflowStepKind.Parallel)
        {
            List<CompiledWorkflowParallelBranch> activeBranches = ResolveActiveParallelBranches(
                run,
                graph,
                nextActiveStep,
                out List<CompiledWorkflowParallelBranch> skippedBranches);
            foreach (CompiledWorkflowParallelBranch sb in skippedBranches)
            {
                run.StepOutputs[sb.CompiledBranchId] = new WorkflowStepOutput
                {
                    StepId = sb.CompiledBranchId,
                    GlobalAttempt = 0,
                    LoopIteration = 0,
                    Summary = $"并行分支 '{sb.BranchId}' 因 when 条件跳过。",
                    Verdict = "skipped"
                };
            }

            if (activeBranches.Count == 0)
            {
                return new WorkflowEscalationOverrideResult(
                    false,
                    null,
                    null,
                    null,
                    null,
                    null,
                    [new WorkflowDiagnostic("PARALLEL_NO_ACTIVE_BRANCHES", $"下游并行步骤 '{nextActiveStep.Id}' 无活跃分支，无法放行。")]);
            }

            (WorkflowStepExecutionRecord parentExec, List<WorkflowStepExecutionRecord> branchExecs, WorkflowStepDirective parallelDir) =
                ActivateParallelStep(run, graph, nextActiveStep, activeBranches, ref seq, now);

            return new WorkflowEscalationOverrideResult(
                true,
                run,
                overrideExec,
                autoApprovedExec,
                parentExec,
                parallelDir,
                [],
                branchExecs,
                passedPreDeliveryApproval);
        }

        int nextAttempt = run.StepGlobalAttempts.TryGetValue(nextActiveStep.Id, out int prevNext) ? prevNext + 1 : 1;
        run.StepGlobalAttempts[nextActiveStep.Id] = nextAttempt;
        run.StepDomainAttempts[nextActiveStep.Id] = run.StepDomainAttempts.TryGetValue(nextActiveStep.Id, out int prevNextDom) ? prevNextDom + 1 : 1;
        run.TotalStepsExecuted++;

        string nextLoopKey = BuildLoopKey(nextActiveStep.SubflowDomainId, nextActiveStep.Id);
        int nextLoopIter = run.LoopDomainIterations.TryGetValue(nextLoopKey, out int nli) ? nli : 0;

        string nextExecId = WorkflowIdGenerator.NewExecutionId();
        string nextToken = WorkflowIdGenerator.NewStepToken();
        string? nextNonce = nextActiveStep.Kind == WorkflowStepKind.Approval ? WorkflowIdGenerator.NewApprovalNonce() : null;

        run.Status = MapStepToRunStatus(nextActiveStep);
        run.CurrentExecutionId = nextExecId;
        run.CurrentStepToken = nextToken;
        run.ApprovalNonce = nextNonce;

        WorkflowStepExecutionRecord nextExec = new()
        {
            ExecutionId = nextExecId,
            RunId = run.RunId,
            Sequence = seq,
            StepId = nextActiveStep.Id,
            StepKind = nextActiveStep.Kind,
            SubflowInstanceId = nextActiveStep.SubflowInstanceId,
            SubflowDomainId = nextActiveStep.SubflowDomainId,
            RoundIndex = Math.Max(1, run.CurrentRound),
            GlobalAttempt = nextAttempt,
            LoopIteration = nextLoopIter,
            StepToken = nextToken,
            Status = MapStepToExecutionStatus(nextActiveStep),
            AdapterName = nextActiveStep.Adapter ?? run.AdapterName,
            Model = ResolveStepExecutionModel(run, graph, nextActiveStep),
            StartedAtUtc = now
        };

        return new WorkflowEscalationOverrideResult(
            true,
            run,
            overrideExec,
            autoApprovedExec,
            nextExec,
            BuildDirective(run, nextExec, nextActiveStep),
            [],
            NextBranchExecutions: null,
            PassedPreDeliveryApproval: passedPreDeliveryApproval);
    }

    private static string? ResolveEscalatedStepId(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        IReadOnlyList<WorkflowStepExecutionRecord>? executions,
        string? explicitFallbackStepId)
    {
        if (!string.IsNullOrWhiteSpace(run.CurrentStepId) && graph.FindStep(run.CurrentStepId) is not null)
        {
            return run.CurrentStepId.Trim();
        }

        if (executions is { Count: > 0 })
        {
            WorkflowStepExecutionRecord? directEscalation = executions
                .OrderByDescending(e => e.Sequence)
                .FirstOrDefault(e =>
                    string.Equals(e.NextStepId, WorkflowTargets.Escalate, StringComparison.Ordinal)
                    && !string.IsNullOrWhiteSpace(e.StepId)
                    && graph.FindStep(e.StepId) is not null);
            if (directEscalation is not null)
            {
                return directEscalation.StepId;
            }

            string? latestStep = executions
                .OrderByDescending(e => e.Sequence)
                .Select(e => e.StepId)
                .FirstOrDefault(id => !string.IsNullOrWhiteSpace(id) && graph.FindStep(id) is not null);
            if (!string.IsNullOrWhiteSpace(latestStep))
            {
                return latestStep;
            }
        }

        return ResolveEscalatedFallbackStepId(run, graph, explicitFallbackStepId);
    }

    private static (string? TargetStepId, WorkflowEdgeKind EdgeKind) ResolveEscalationOverrideTarget(
        CompiledWorkflowStep step,
        CompiledWorkflowGraph graph)
    {
        (string? rawTarget, WorkflowEdgeKind edgeKind) = step.Kind switch
        {
            WorkflowStepKind.Verify => (step.OnPass, WorkflowEdgeKind.OnPass),
            WorkflowStepKind.Approval => (step.OnApprove, WorkflowEdgeKind.OnApprove),
            WorkflowStepKind.Agent or WorkflowStepKind.Parallel => (step.Next, WorkflowEdgeKind.Next),
            WorkflowStepKind.Deliver => (step.Id, WorkflowEdgeKind.Next),
            _ => (null, WorkflowEdgeKind.Next)
        };

        if (string.IsNullOrWhiteSpace(rawTarget)
            || WorkflowTargets.IsBuiltinTerminal(rawTarget)
            || rawTarget.StartsWith("$exit:", StringComparison.Ordinal)
            || graph.FindStep(rawTarget) is null)
        {
            return (null, edgeKind);
        }

        return (rawTarget.Trim(), edgeKind);
    }

    private static string? ResolveEscalationRemediateTarget(
        CompiledWorkflowStep step,
        CompiledWorkflowGraph graph)
    {
        string? rawTarget = step.Kind switch
        {
            WorkflowStepKind.Verify => step.OnFail,
            WorkflowStepKind.Approval => step.OnReject,
            WorkflowStepKind.Deliver => step.OnMergeFail,
            _ => null
        };

        if (string.IsNullOrWhiteSpace(rawTarget)
            || WorkflowTargets.IsBuiltinTerminal(rawTarget)
            || rawTarget.StartsWith("$exit:", StringComparison.Ordinal)
            || graph.FindStep(rawTarget) is null)
        {
            return null;
        }

        return rawTarget.Trim();
    }

    private static bool IsPreDeliveryApprovalTarget(CompiledWorkflowGraph graph, CompiledWorkflowStep approvalStep)
    {
        if (approvalStep.Kind != WorkflowStepKind.Approval || string.IsNullOrWhiteSpace(approvalStep.OnApprove))
        {
            return false;
        }

        Dictionary<string, CompiledWorkflowStep> stepMap = graph.Steps.ToDictionary(s => s.Id, StringComparer.Ordinal);
        HashSet<string> visited = new(StringComparer.Ordinal);
        Queue<string> queue = new();
        queue.Enqueue(approvalStep.OnApprove.Trim());

        while (queue.Count > 0)
        {
            string curId = queue.Dequeue();
            if (!visited.Add(curId) || !stepMap.TryGetValue(curId, out CompiledWorkflowStep? cur))
            {
                continue;
            }

            if (cur.Kind == WorkflowStepKind.Deliver
                && cur.DeliverMode is WorkflowDeliverMode.Auto or WorkflowDeliverMode.MergeQueue or WorkflowDeliverMode.BranchOnly)
            {
                return true;
            }

            bool isWriteStep = cur.Kind == WorkflowStepKind.Agent
                && (cur.EvidenceKind == WorkflowEvidenceKind.Code || cur.Workspace == WorkflowWorkspaceMode.Isolated);
            if (isWriteStep)
            {
                continue;
            }

            foreach (CompiledWorkflowEdge edge in cur.OutgoingEdges)
            {
                if (edge.Kind is WorkflowEdgeKind.OnFail or WorkflowEdgeKind.OnReject or WorkflowEdgeKind.OnMaxIterations or WorkflowEdgeKind.OnMergeFail)
                {
                    continue;
                }

                if (!string.IsNullOrWhiteSpace(edge.ToStepId) && stepMap.ContainsKey(edge.ToStepId))
                {
                    queue.Enqueue(edge.ToStepId);
                }
            }
        }

        return false;
    }

    private static bool IsPreDeliveryReviewGate(CompiledWorkflowStep verifyStep, CompiledWorkflowStep overrideTargetStep)
    {
        bool hasReviewCheck = verifyStep.Checks.Any(c => c.Kind is WorkflowCheckKind.Verdict or WorkflowCheckKind.ReviewerIndependent);
        return hasReviewCheck
            && overrideTargetStep.Kind is WorkflowStepKind.Deliver or WorkflowStepKind.Approval;
    }

    private static List<string> CollectEscalationArtifactPaths(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        IReadOnlyList<WorkflowStepExecutionRecord>? executions,
        CompiledWorkflowStep escalatedStep,
        CompiledWorkflowStep? overrideTargetStep)
    {
        List<string> paths = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);

        void TryAdd(string? rawPath)
        {
            if (string.IsNullOrWhiteSpace(rawPath))
            {
                return;
            }

            string trimmed = rawPath.Trim();
            if (trimmed.Contains("{{", StringComparison.Ordinal))
            {
                return;
            }

            if (seen.Add(trimmed))
            {
                paths.Add(trimmed);
            }
        }

        if (executions is { Count: > 0 })
        {
            foreach (WorkflowStepExecutionRecord exec in executions.OrderByDescending(e => e.Sequence))
            {
                if (exec.Output is not null)
                {
                    TryAdd(exec.Output.ArtifactPath);
                    foreach (string ap in exec.Output.Artifacts.Values)
                    {
                        TryAdd(ap);
                    }
                }
            }
        }

        foreach (WorkflowStepOutput stepOut in run.StepOutputs.Values)
        {
            TryAdd(stepOut.ArtifactPath);
            foreach (string ap in stepOut.Artifacts.Values)
            {
                TryAdd(ap);
            }
        }

        if (overrideTargetStep is not null && overrideTargetStep.ArtifactPaths.Count > 0)
        {
            Dictionary<string, string> inputs;
            try
            {
                inputs = string.IsNullOrWhiteSpace(run.InputsJson)
                    ? new Dictionary<string, string>(StringComparer.Ordinal)
                    : JsonSerializer.Deserialize<Dictionary<string, string>>(run.InputsJson, BoardJsonOptions.McpCompact)
                      ?? new Dictionary<string, string>(StringComparer.Ordinal);
            }
            catch
            {
                inputs = new Dictionary<string, string>(StringComparer.Ordinal);
            }
            WorkflowTemplateContext ctx = new()
            {
                RunId = run.RunId,
                WorkflowId = run.WorkflowId,
                StorageDir = run.StorageDirPath ?? string.Empty,
                RunRound = run.CurrentRound,
                Inputs = inputs,
                Steps = run.StepOutputs
            };
            foreach (string tpl in overrideTargetStep.ArtifactPaths)
            {
                TryAdd(WorkflowTemplateRenderer.Render(tpl, ctx));
            }
        }

        _ = graph;
        _ = escalatedStep;
        return paths;
    }

    private static string? ResolveEscalatedFallbackStepId(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        string? explicitFallbackStepId)
    {
        if (!string.IsNullOrWhiteSpace(explicitFallbackStepId) && graph.FindStep(explicitFallbackStepId) is not null)
        {
            return explicitFallbackStepId.Trim();
        }

        foreach (KeyValuePair<string, int> kvp in run.LoopDomainIterations)
        {
            int sep = kvp.Key.IndexOf("::", StringComparison.Ordinal);
            string candidateId = sep >= 0 ? kvp.Key[(sep + 2)..] : kvp.Key;
            CompiledWorkflowStep? candidate = graph.FindStep(candidateId);
            int? candidateMax = candidate is not null ? ResolveEffectiveMaxIterations(run, graph, candidate) : null;
            if (candidate is not null && candidateMax.HasValue && kvp.Value >= candidateMax.Value)
            {
                return candidate.Id;
            }
        }

        return null;
    }

    public void Cancel(
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord? currentExecution,
        string reason,
        DateTimeOffset? nowUtc = null)
    {
        ArgumentNullException.ThrowIfNull(run);
        DateTimeOffset now = nowUtc ?? DateTimeOffset.UtcNow;

        if (currentExecution is not null && currentExecution.EndedAtUtc is null)
        {
            currentExecution.Status = WorkflowStepExecutionStatus.Cancelled;
            currentExecution.Error = reason;
            currentExecution.EndedAtUtc = now;
        }

        run.Status = WorkflowRunStatus.Cancelled;
        run.CurrentStepToken = null;
        run.ApprovalNonce = null;
        foreach (WorkflowActiveParallelBranch branch in run.ActiveParallelBranches)
        {
            if (!branch.IsTerminal)
            {
                branch.Status = WorkflowStepExecutionStatus.Cancelled;
                branch.Error = reason;
                branch.EndedAtUtc = now;
            }
        }
        run.ActiveParallelBranches.Clear();
        run.LastError = reason;
        run.OutcomeSummary = reason;
        run.UpdatedAtUtc = now;
        run.CompletedAtUtc = now;
    }

    public static WorkflowStepDirective BuildDirective(
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord execution,
        CompiledWorkflowStep step)
    {
        WorkflowDirectiveKind kind = step.Kind switch
        {
            WorkflowStepKind.Agent => WorkflowDirectiveKind.DispatchAgent,
            WorkflowStepKind.Approval => WorkflowDirectiveKind.RequestApproval,
            WorkflowStepKind.Verify => WorkflowDirectiveKind.RunVerify,
            WorkflowStepKind.Decision => WorkflowDirectiveKind.RequestDecision,
            WorkflowStepKind.Deliver => WorkflowDirectiveKind.ExecuteDeliver,
            WorkflowStepKind.Publish => WorkflowDirectiveKind.ExecutePublish,
            WorkflowStepKind.Parallel => WorkflowDirectiveKind.DispatchParallel,
            _ => WorkflowDirectiveKind.Failed
        };

        return new WorkflowStepDirective(
            kind,
            run.RunId,
            run.Status,
            step.Id,
            execution.ExecutionId,
            execution.StepToken,
            run.ApprovalNonce,
            step.Title ?? step.LocalStepId);
    }

    private static (bool Resolved, CompiledWorkflowEdge? Edge, bool DeliverSucceeded, string? Verdict, WorkflowDiagnostic? Error)
        ResolveTransitionEdge(CompiledWorkflowStep step, WorkflowAdvanceRequest request)
    {
        switch (step.Kind)
        {
            case WorkflowStepKind.Agent:
                CompiledWorkflowEdge? nextEdge = step.OutgoingEdges.FirstOrDefault(e => e.Kind == WorkflowEdgeKind.Next);
                if (nextEdge is null)
                {
                    return (false, null, false, null, new WorkflowDiagnostic("MISSING_NEXT_EDGE", $"agent 步骤 '{step.Id}' 缺少 next 出边。", step.Id));
                }
                return (true, nextEdge, false, request.Verdict ?? "done", null);

            case WorkflowStepKind.Approval:
                if (!request.Approved.HasValue)
                {
                    return (false, null, false, null, new WorkflowDiagnostic("APPROVAL_DECISION_REQUIRED", $"approval 步骤 '{step.Id}' 必须提供 Approved(true/false)。", step.Id));
                }

                WorkflowEdgeKind approvalKind = request.Approved.Value ? WorkflowEdgeKind.OnApprove : WorkflowEdgeKind.OnReject;
                CompiledWorkflowEdge? approvalEdge = step.OutgoingEdges.FirstOrDefault(e => e.Kind == approvalKind);
                if (approvalEdge is null)
                {
                    return (false, null, false, null, new WorkflowDiagnostic("MISSING_APPROVAL_EDGE", $"approval 步骤 '{step.Id}' 缺少 {approvalKind} 出边。", step.Id));
                }

                return (true, approvalEdge, false, request.Approved.Value ? "approved" : "rejected", null);

            case WorkflowStepKind.Verify:
                WorkflowEdgeKind verifyKind = request.Succeeded ? WorkflowEdgeKind.OnPass : WorkflowEdgeKind.OnFail;
                CompiledWorkflowEdge? verifyEdge = step.OutgoingEdges.FirstOrDefault(e => e.Kind == verifyKind);
                if (verifyEdge is null)
                {
                    return (false, null, false, null, new WorkflowDiagnostic("MISSING_VERIFY_EDGE", $"verify 步骤 '{step.Id}' 缺少 {verifyKind} 出边。", step.Id));
                }

                return (true, verifyEdge, false, request.Verdict ?? (request.Succeeded ? "pass" : "fail"), null);

            case WorkflowStepKind.Decision:
                if (string.IsNullOrWhiteSpace(request.BranchName))
                {
                    return (false, null, false, null, new WorkflowDiagnostic("DECISION_BRANCH_REQUIRED", $"decision 步骤 '{step.Id}' 推进时必须指定 branchName。", step.Id));
                }

                CompiledWorkflowEdge? branchEdge = step.OutgoingEdges.FirstOrDefault(
                    e => e.Kind == WorkflowEdgeKind.DecisionBranch
                         && string.Equals(e.BranchName, request.BranchName, StringComparison.OrdinalIgnoreCase));
                if (branchEdge is null)
                {
                    string allowed = string.Join(", ", step.Branches.Select(b => b.Name));
                    return (false, null, false, null, new WorkflowDiagnostic(
                        "DECISION_UNKNOWN_BRANCH",
                        $"decision 步骤 '{step.Id}' 不存在分支 '{request.BranchName}'，允许分支：{allowed}。",
                        step.Id));
                }

                return (true, branchEdge, false, branchEdge.BranchName, null);

            case WorkflowStepKind.Deliver:
                if (request.Succeeded)
                {
                    return (true, null, true, "delivered", null);
                }

                CompiledWorkflowEdge? mergeFailEdge = step.OutgoingEdges.FirstOrDefault(e => e.Kind == WorkflowEdgeKind.OnMergeFail);
                return (true, mergeFailEdge, false, "merge_failed", null);

            case WorkflowStepKind.Publish:
                WorkflowEdgeKind publishKind = request.Succeeded ? WorkflowEdgeKind.OnPass : WorkflowEdgeKind.OnFail;
                CompiledWorkflowEdge? publishEdge = step.OutgoingEdges.FirstOrDefault(e => e.Kind == publishKind);
                if (publishEdge is null)
                {
                    return (false, null, false, null, new WorkflowDiagnostic("MISSING_PUBLISH_EDGE", $"publish 步骤 '{step.Id}' 缺少 {publishKind} 出边。", step.Id));
                }

                return (true, publishEdge, false, request.Verdict ?? (request.Succeeded ? "published" : "publish_failed"), null);

            default:
                return (false, null, false, null, new WorkflowDiagnostic("UNSUPPORTED_STEP_KIND", $"不支持运行时执行步骤类型 {step.Kind}。", step.Id));
        }
    }

    private static List<string> ResetLoopIterationsForEnteredSubflowDomains(
        WorkflowRunRecord run,
        CompiledWorkflowStep previousStep,
        CompiledWorkflowStep nextStep)
    {
        List<string> resetDomains = [];
        if (nextStep.SubflowStack.Count == 0)
        {
            return resetDomains;
        }

        HashSet<string> previousDomains = new(previousStep.SubflowStack, StringComparer.Ordinal);
        foreach (string domainId in nextStep.SubflowStack)
        {
            if (previousDomains.Contains(domainId))
            {
                continue;
            }

            // Entering subflow domain from outside -> reset LoopDomainIterations, StepDomainAttempts & domain review states!
            resetDomains.Add(domainId);
            ClearDomainReviewAndAttemptStates(run, domainId);
        }

        return resetDomains;
    }

    private static void ClearDomainReviewAndAttemptStates(WorkflowRunRecord run, string domainId)
    {
        string exactPrefix = $"{domainId}::";
        string nestedPrefix = $"{domainId}/";
        string colonPrefix = $"{domainId}:";

        List<string> keysToRemove = run.LoopDomainIterations.Keys
            .Where(k => k.StartsWith(exactPrefix, StringComparison.Ordinal) || k.StartsWith(nestedPrefix, StringComparison.Ordinal))
            .ToList();
        foreach (string key in keysToRemove)
        {
            run.LoopDomainIterations.Remove(key);
        }

        List<string> domainAttemptKeys = run.StepDomainAttempts.Keys
            .Where(k => string.Equals(k, domainId, StringComparison.Ordinal) || k.StartsWith(nestedPrefix, StringComparison.Ordinal))
            .ToList();
        foreach (string key in domainAttemptKeys)
        {
            run.StepDomainAttempts.Remove(key);
        }

        List<string> reviewCpKeys = run.ReviewCheckpoints.Keys
            .Where(k => string.Equals(k, domainId, StringComparison.Ordinal)
                || k.StartsWith(nestedPrefix, StringComparison.Ordinal)
                || k.StartsWith(colonPrefix, StringComparison.Ordinal))
            .ToList();
        foreach (string key in reviewCpKeys)
        {
            run.ReviewCheckpoints.Remove(key);
        }

        List<string> branchStateKeys = run.ReviewBranchStates
            .Where(kv => string.Equals(kv.Value.SubflowDomainId, domainId, StringComparison.Ordinal)
                || (!string.IsNullOrEmpty(kv.Value.SubflowDomainId) && kv.Value.SubflowDomainId.StartsWith(nestedPrefix, StringComparison.Ordinal))
                || kv.Key.StartsWith(nestedPrefix, StringComparison.Ordinal))
            .Select(kv => kv.Key)
            .ToList();
        foreach (string key in branchStateKeys)
        {
            run.ReviewBranchStates.Remove(key);
        }

        List<string> reviewSlotKeys = run.SessionSlots
            .Where(kv => kv.Value.IsReviewRole
                && (string.Equals(kv.Value.SubflowDomainId, domainId, StringComparison.Ordinal)
                    || (!string.IsNullOrEmpty(kv.Value.SubflowDomainId) && kv.Value.SubflowDomainId.StartsWith(nestedPrefix, StringComparison.Ordinal))
                    || string.Equals(kv.Key, domainId, StringComparison.Ordinal)
                    || kv.Key.StartsWith(colonPrefix, StringComparison.Ordinal)
                    || kv.Key.StartsWith(nestedPrefix, StringComparison.Ordinal)
                    || string.Equals(kv.Key, "__implicit_review_readonly", StringComparison.Ordinal)))
            .Select(kv => kv.Key)
            .ToList();
        foreach (string key in reviewSlotKeys)
        {
            run.SessionSlots.Remove(key);
        }
    }

    private static WorkflowRunStatus MapStepToRunStatus(CompiledWorkflowStep step) => step.Kind switch
    {
        WorkflowStepKind.Approval => WorkflowRunStatus.WaitingApproval,
        WorkflowStepKind.Verify => WorkflowRunStatus.WaitingVerify,
        WorkflowStepKind.Deliver when step.DeliverMode != WorkflowDeliverMode.Complete => WorkflowRunStatus.WaitingMerge,
        _ => WorkflowRunStatus.Running
    };

    private static WorkflowStepExecutionStatus MapStepToExecutionStatus(CompiledWorkflowStep step) => step.Kind switch
    {
        WorkflowStepKind.Approval => WorkflowStepExecutionStatus.WaitingApproval,
        WorkflowStepKind.Verify => WorkflowStepExecutionStatus.WaitingVerify,
        WorkflowStepKind.Deliver when step.DeliverMode != WorkflowDeliverMode.Complete => WorkflowStepExecutionStatus.WaitingMerge,
        _ => WorkflowStepExecutionStatus.Running
    };

    private static WorkflowAdvanceResult FailAdvance(WorkflowRunRecord run, string code, string message)
    {
        return new WorkflowAdvanceResult(
            false,
            run,
            CompletedExecution: null,
            NextExecution: null,
            new WorkflowStepDirective(WorkflowDirectiveKind.Failed, run.RunId, run.Status, run.CurrentStepId, run.CurrentExecutionId, run.CurrentStepToken, run.ApprovalNonce, message),
            Error: new WorkflowDiagnostic(code, message, run.CurrentStepId));
    }

    public static bool TryParseReworkCauseKind(string? raw, out Enum_ReworkCauseKind kind)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            kind = Enum_ReworkCauseKind.Unknown;
            return false;
        }

        string compact = raw.Trim()
            .Replace("_", string.Empty, StringComparison.Ordinal)
            .Replace("-", string.Empty, StringComparison.Ordinal);

        if (Enum.TryParse(compact, ignoreCase: true, out Enum_ReworkCauseKind parsed)
            && Enum.IsDefined(parsed))
        {
            kind = parsed;
            return true;
        }

        kind = compact.ToLowerInvariant() switch
        {
            "tool" or "env" or "enverror" or "toolerror" or "timeout" => Enum_ReworkCauseKind.ToolOrEnvError,
            "stale" or "conflict" or "stalerevision" or "mergeconflict" => Enum_ReworkCauseKind.StaleConflict,
            "policy" or "scope" or "scopeviolation" or "policyviolation" or "gate" => Enum_ReworkCauseKind.PolicyOrScopeViolation,
            "code" or "test" or "defect" or "codedefect" or "testdefect" => Enum_ReworkCauseKind.CodeOrTestDefect,
            "human" or "intent" or "aesthetic" or "humanintent" or "humanchange" => Enum_ReworkCauseKind.HumanIntentOrAestheticChange,
            _ => Enum_ReworkCauseKind.Unknown
        };

        return kind != Enum_ReworkCauseKind.Unknown;
    }

    public static bool IsReworkExecution(WorkflowStepExecutionRecord execution, bool isLoopEdge = false)
    {
        ArgumentNullException.ThrowIfNull(execution);
        if (execution.ReworkCauseKind != Enum_ReworkCauseKind.Unknown)
        {
            return true;
        }

        return IsReworkEvent(
            execution.Status,
            execution.TransitionEdgeKind,
            execution.NextStepId,
            execution.Verdict,
            execution.AdvanceRejectionCount,
            isLoopEdge);
    }

    public static WorkflowReworkCauseAttribution ResolveReworkCause(
        WorkflowStepKind stepKind,
        WorkflowStepExecutionStatus executionStatus,
        string? transitionEdgeKind,
        string? nextStepId,
        string? verdict,
        string? error,
        string? summary,
        int advanceRejectionCount,
        Enum_ReworkCauseKind? explicitCauseKind = null,
        Enum_CauseConfidence? explicitConfidence = null,
        string? explicitNote = null,
        bool isLoopEdge = false)
    {
        if (explicitCauseKind.HasValue && explicitCauseKind.Value != Enum_ReworkCauseKind.Unknown)
        {
            Enum_CauseConfidence resolvedConfidence = explicitConfidence is null or Enum_CauseConfidence.Unknown
                ? Enum_CauseConfidence.Explicit
                : explicitConfidence.Value;
            return new WorkflowReworkCauseAttribution(
                explicitCauseKind.Value,
                resolvedConfidence,
                NormalizeCauseNote(explicitNote ?? summary ?? error));
        }

        if (!IsReworkEvent(executionStatus, transitionEdgeKind, nextStepId, verdict, advanceRejectionCount, isLoopEdge))
        {
            return new WorkflowReworkCauseAttribution(Enum_ReworkCauseKind.Unknown, Enum_CauseConfidence.Unknown, null);
        }

        string combined = string.Join(
            " | ",
            new[] { error, summary, verdict, transitionEdgeKind }
                .Where(s => !string.IsNullOrWhiteSpace(s)));
        string? defaultNote = NormalizeCauseNote(explicitNote ?? error ?? summary ?? verdict);

        // 1. Stale / concurrency / merge conflict signals
        if (string.Equals(transitionEdgeKind, WorkflowEdgeKind.OnMergeFail.ToString(), StringComparison.OrdinalIgnoreCase)
            || string.Equals(verdict?.Trim(), "merge_failed", StringComparison.OrdinalIgnoreCase)
            || ContainsAnyToken(combined,
                "STALE_REVISION", "STALE_STEP_TOKEN", "IDEMPOTENCY_KEY_CONFLICT",
                "WORKSPACE_DIVERGED", "WORKFLOW_CONFLICT", "MERGE_CONFLICT",
                "stale revision", "merge conflict", "合并冲突", "修订冲突", "陈旧", "乐观锁"))
        {
            return new WorkflowReworkCauseAttribution(Enum_ReworkCauseKind.StaleConflict, Enum_CauseConfidence.Inferred, defaultNote);
        }

        // 2. Policy / scope / exit-condition / governance gate violations
        if (advanceRejectionCount > 0
            || ContainsAnyToken(combined,
                "SCOPE_VIOLATION", "OUT_OF_SCOPE", "READ_ONLY_WORKSPACE_MUTATED",
                "EXIT_CONDITION", "POLICY_VIOLATION", "EXTENSION_FORBIDDEN", "CLI_ROLE_FORBIDDEN",
                "COMMAND_VERIFY_SAVE_FORBIDDEN", "TASK_REPO_SAVE_FORBIDDEN", "GATE_REJECTED",
                "GOVERNANCE", "FORBIDDEN", "越界", "批准修改范围", "退出门禁", "门禁", "策略违规", "只读篡改", "权限不足"))
        {
            return new WorkflowReworkCauseAttribution(Enum_ReworkCauseKind.PolicyOrScopeViolation, Enum_CauseConfidence.Inferred, defaultNote);
        }

        // 3. Tool / adapter / environment / timeout / quota failures
        if (ContainsAnyToken(combined,
                "TIMEOUT", "TIMED OUT", "ADAPTER", "HARNESS", "CONNECTION", "NETWORK",
                "CLI_ERROR", "PROCESS_EXIT", "UNAVAILABLE", "ENV_ERROR", "ENVIRONMENT",
                "RATE_LIMIT", "QUOTA", "ECONNREFUSED", "502", "503", "504",
                "SocketException", "IOException", "OnBudgetExceeded",
                "超时", "适配器", "环境异常", "环境故障", "连接失败", "不可用", "工具异常", "进程崩溃", "预算上限"))
        {
            return new WorkflowReworkCauseAttribution(Enum_ReworkCauseKind.ToolOrEnvError, Enum_CauseConfidence.Inferred, defaultNote);
        }

        // 4. Code / test / review / audit defects
        if (stepKind == WorkflowStepKind.Verify
            || IsCodeDefectVerdict(verdict)
            || string.Equals(transitionEdgeKind, WorkflowEdgeKind.OnFail.ToString(), StringComparison.OrdinalIgnoreCase)
            || string.Equals(transitionEdgeKind, "DeliverFailed", StringComparison.OrdinalIgnoreCase)
            || ContainsAnyToken(combined,
                "TEST_FAIL", "TESTS_FAILED", "BUILD_FAIL", "COMPILE", "ASSERT",
                "DEFECT", "BUG", "REGRESSION", "NEEDS_CHANGES", "AUDIT", "LINT", "TYPECHECK",
                "测试失败", "编译失败", "审查", "阻塞", "缺陷", "回归", "单测"))
        {
            return new WorkflowReworkCauseAttribution(Enum_ReworkCauseKind.CodeOrTestDefect, Enum_CauseConfidence.Inferred, defaultNote);
        }

        // 5. Approval rejections with explicit human-intent / aesthetic language
        if (stepKind == WorkflowStepKind.Approval
            && ContainsAnyToken(combined,
                "审美", "需求变更", "需求调整", "意图", "风格", "配色", "文案", "方向调整", "交互体验",
                "aesthetic", "intent", "requirement change", "direction change", "design preference", "visual polish"))
        {
            return new WorkflowReworkCauseAttribution(Enum_ReworkCauseKind.HumanIntentOrAestheticChange, Enum_CauseConfidence.Inferred, defaultNote);
        }

        return new WorkflowReworkCauseAttribution(Enum_ReworkCauseKind.Unknown, Enum_CauseConfidence.Unknown, defaultNote);
    }

    private static void ApplyReworkCause(
        WorkflowStepExecutionRecord execution,
        WorkflowStepKind stepKind,
        bool isLoopEdge,
        Enum_ReworkCauseKind? explicitCauseKind,
        Enum_CauseConfidence? explicitConfidence,
        string? explicitNote,
        string? summary,
        string? errorOverride = null)
    {
        WorkflowReworkCauseAttribution resolved = ResolveReworkCause(
            stepKind,
            execution.Status,
            execution.TransitionEdgeKind,
            execution.NextStepId,
            execution.Verdict,
            errorOverride ?? execution.Error,
            summary ?? execution.Output?.Summary,
            execution.AdvanceRejectionCount,
            explicitCauseKind,
            explicitConfidence,
            explicitNote,
            isLoopEdge);

        if (resolved.Kind != Enum_ReworkCauseKind.Unknown || resolved.Confidence != Enum_CauseConfidence.Unknown)
        {
            execution.ReworkCauseKind = resolved.Kind;
            execution.ReworkCauseConfidence = resolved.Confidence;
            execution.ReworkCauseNote = resolved.Note;
        }
        else if (!string.IsNullOrWhiteSpace(resolved.Note) && string.IsNullOrWhiteSpace(execution.ReworkCauseNote))
        {
            execution.ReworkCauseNote = resolved.Note;
        }
    }

    private static bool IsReworkEvent(
        WorkflowStepExecutionStatus status,
        string? transitionEdgeKind,
        string? nextStepId,
        string? verdict,
        int advanceRejectionCount,
        bool isLoopEdge)
    {
        if (status == WorkflowStepExecutionStatus.Failed || isLoopEdge || advanceRejectionCount > 0)
        {
            return true;
        }

        if (!string.IsNullOrWhiteSpace(transitionEdgeKind))
        {
            if (transitionEdgeKind.Equals(WorkflowEdgeKind.OnFail.ToString(), StringComparison.OrdinalIgnoreCase)
                || transitionEdgeKind.Equals(WorkflowEdgeKind.OnReject.ToString(), StringComparison.OrdinalIgnoreCase)
                || transitionEdgeKind.Equals(WorkflowEdgeKind.OnMergeFail.ToString(), StringComparison.OrdinalIgnoreCase)
                || transitionEdgeKind.Equals(WorkflowEdgeKind.OnMaxIterations.ToString(), StringComparison.OrdinalIgnoreCase)
                || transitionEdgeKind.Equals(WorkflowEdgeKind.OnBudgetExceeded.ToString(), StringComparison.OrdinalIgnoreCase)
                || transitionEdgeKind.Equals("DeliverFailed", StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }
        }

        if (string.Equals(nextStepId, WorkflowTargets.Fail, StringComparison.Ordinal)
            || string.Equals(nextStepId, WorkflowTargets.Escalate, StringComparison.Ordinal))
        {
            return true;
        }

        return IsFailFastVerdict(verdict)
            || string.Equals(verdict?.Trim(), "merge_failed", StringComparison.OrdinalIgnoreCase)
            || string.Equals(verdict?.Trim(), "publish_failed", StringComparison.OrdinalIgnoreCase)
            || string.Equals(verdict?.Trim(), "fail_fast", StringComparison.OrdinalIgnoreCase);
    }

    private static bool IsCodeDefectVerdict(string? verdict)
    {
        if (string.IsNullOrWhiteSpace(verdict))
        {
            return false;
        }

        return verdict.Trim().ToLowerInvariant() is "fail" or "failed" or "needs_changes" or "needschanges" or "blocked" or "fail_fast";
    }

    private static bool ContainsAnyToken(string text, params string[] tokens)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            return false;
        }

        foreach (string token in tokens)
        {
            if (text.Contains(token, StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }
        }

        return false;
    }

    private static string? NormalizeCauseNote(string? note)
    {
        if (string.IsNullOrWhiteSpace(note))
        {
            return null;
        }

        string trimmed = note.Trim();
        return trimmed.Length <= 240 ? trimmed : $"{trimmed[..239]}…";
    }
}
