using System.Text.Json;
using AgentBoard.Core.Constants;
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
    ExecutePublish = 9
}

public sealed record WorkflowStepDirective(
    WorkflowDirectiveKind Kind,
    string RunId,
    WorkflowRunStatus RunStatus,
    string? StepId,
    string? ExecutionId,
    string? StepToken,
    string? ApprovalNonce,
    string? Message);

public sealed class WorkflowStartOptions
{
    public required WorkflowCarrierKind CarrierKind { get; init; }
    public long? TaskId { get; init; }
    public string? RepoId { get; init; }
    public string? StorageDirPath { get; init; }
    public string? SessionId { get; init; }
    public string? AdapterName { get; init; }
    public string? Model { get; init; }
    public IReadOnlyDictionary<string, string>? Inputs { get; init; }
    public DateTimeOffset? NowUtc { get; init; }
}

public sealed record WorkflowStartResult(
    bool Succeeded,
    WorkflowRunRecord? Run,
    WorkflowStepExecutionRecord? InitialExecution,
    WorkflowStepDirective? Directive,
    IReadOnlyList<WorkflowDiagnostic> Diagnostics);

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
}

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
    WorkflowDiagnostic? Error = null);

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

    public WorkflowStartResult StartRun(CompiledWorkflowGraph graph, WorkflowStartOptions options)
    {
        ArgumentNullException.ThrowIfNull(graph);
        ArgumentNullException.ThrowIfNull(options);

        List<WorkflowDiagnostic> diagnostics = [.. WorkflowValidator.Validate(graph)];
        diagnostics.AddRange(WorkflowGuardEvaluator.ValidateCarrierCompatibility(graph, options.CarrierKind));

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

        DateTimeOffset now = options.NowUtc ?? DateTimeOffset.UtcNow;
        CompiledWorkflowStep entryStep = graph.GetStepRequired(graph.EntryStepId);
        string runId = WorkflowIdGenerator.NewRunId(options.CarrierKind);
        string executionId = WorkflowIdGenerator.NewExecutionId();
        string stepToken = WorkflowIdGenerator.NewStepToken();
        string? approvalNonce = entryStep.Kind == WorkflowStepKind.Approval ? WorkflowIdGenerator.NewApprovalNonce() : null;
        WorkflowRunStatus initialRunStatus = MapStepToRunStatus(entryStep);
        WorkflowStepExecutionStatus initialExecStatus = MapStepToExecutionStatus(entryStep);

        WorkflowRunRecord run = new()
        {
            RunId = runId,
            CarrierKind = options.CarrierKind,
            TaskId = options.TaskId,
            RepoId = options.RepoId,
            WorkflowId = graph.WorkflowId,
            WorkflowName = graph.Name,
            WorkflowSourceSha256 = graph.SourceSha256,
            CompiledGraphJson = JsonSerializer.Serialize(graph, BoardJsonOptions.McpCompact),
            InputsJson = JsonSerializer.Serialize(normalizedInputs, BoardJsonOptions.McpCompact),
            Status = initialRunStatus,
            CurrentStepId = entryStep.Id,
            CurrentExecutionId = executionId,
            ActiveSubflowDomainId = entryStep.SubflowDomainId,
            CurrentStepToken = stepToken,
            ApprovalNonce = approvalNonce,
            TotalStepsExecuted = 1,
            StepGlobalAttempts = new Dictionary<string, int>(StringComparer.Ordinal) { [entryStep.Id] = 1 },
            LoopDomainIterations = new Dictionary<string, int>(StringComparer.Ordinal),
            StepOutputs = new Dictionary<string, WorkflowStepOutput>(StringComparer.Ordinal),
            StorageDirPath = options.StorageDirPath,
            SessionId = options.SessionId,
            AdapterName = options.AdapterName,
            Model = options.Model,
            CreatedAtUtc = now,
            UpdatedAtUtc = now
        };

        WorkflowStepExecutionRecord execution = new()
        {
            ExecutionId = executionId,
            RunId = runId,
            Sequence = 1,
            StepId = entryStep.Id,
            StepKind = entryStep.Kind,
            SubflowInstanceId = entryStep.SubflowInstanceId,
            SubflowDomainId = entryStep.SubflowDomainId,
            GlobalAttempt = 1,
            LoopIteration = 0,
            StepToken = stepToken,
            Status = initialExecStatus,
            SessionId = options.SessionId,
            AdapterName = entryStep.Adapter ?? options.AdapterName,
            Model = entryStep.Model ?? options.Model,
            StartedAtUtc = now
        };

        WorkflowStepDirective directive = BuildDirective(run, execution, entryStep);
        return new WorkflowStartResult(true, run, execution, directive, diagnostics);
    }

    public WorkflowAdvanceResult Advance(
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord currentExecution,
        CompiledWorkflowGraph graph,
        WorkflowAdvanceRequest request)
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

        if (!string.Equals(request.StepToken, run.CurrentStepToken, StringComparison.Ordinal))
        {
            return FailAdvance(run, "STALE_STEP_TOKEN", "StepToken 不匹配或已过期，已拒绝过时回调。");
        }

        if (!string.IsNullOrWhiteSpace(request.ExpectedStepId)
            && !string.Equals(request.ExpectedStepId, run.CurrentStepId, StringComparison.Ordinal))
        {
            return FailAdvance(run, "STEP_ID_MISMATCH", $"期望推进步骤 '{request.ExpectedStepId}'，但当前活跃步骤为 '{run.CurrentStepId}'。");
        }

        CompiledWorkflowStep currentStep = graph.GetStepRequired(run.CurrentStepId);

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
        if (chosenEdge.IsLoopEdge)
        {
            int nextLoopCount = currentLoopCountBefore + 1;
            run.LoopDomainIterations[currentLoopKey] = nextLoopCount;

            if (currentStep.MaxIterations.HasValue && nextLoopCount >= currentStep.MaxIterations.Value)
            {
                loopLimitTriggered = true;
                CompiledWorkflowEdge? maxEdge = currentStep.OutgoingEdges.FirstOrDefault(e => e.Kind == WorkflowEdgeKind.OnMaxIterations);
                if (maxEdge is not null)
                {
                    effectiveEdge = maxEdge;
                }
                else
                {
                    // Fallback escalation if somehow missing
                    effectiveEdge = new CompiledWorkflowEdge
                    {
                        FromStepId = currentStep.Id,
                        ToStepId = WorkflowTargets.Escalate,
                        Kind = WorkflowEdgeKind.OnMaxIterations
                    };
                }
            }
        }

        currentExecution.NextStepId = effectiveEdge.ToStepId;
        currentExecution.TransitionEdgeKind = effectiveEdge.Kind.ToString();

        // Handle built-in terminals ($escalate / $fail) or standalone subflow exit
        if (string.Equals(effectiveEdge.ToStepId, WorkflowTargets.Escalate, StringComparison.Ordinal))
        {
            run.Status = WorkflowRunStatus.Escalated;
            run.CurrentStepId = null;
            run.CurrentExecutionId = null;
            run.CurrentStepToken = null;
            run.OutcomeSummary = loopLimitTriggered
                ? $"步骤 '{currentStep.Id}' 达到最大循环次数上限（{currentStep.MaxIterations}），已升级人工处理。"
                : request.Summary ?? request.Error ?? $"步骤 '{currentStep.Id}' 触发升级人工处理（$escalate）。";
            run.LastError = run.OutcomeSummary;
            run.CompletedAtUtc = now;

            return new WorkflowAdvanceResult(
                true,
                run,
                currentExecution,
                NextExecution: null,
                new WorkflowStepDirective(WorkflowDirectiveKind.Escalated, run.RunId, run.Status, null, null, null, null, run.OutcomeSummary),
                TransitionEdge: effectiveEdge,
                LoopLimitTriggered: loopLimitTriggered);
        }

        if (string.Equals(effectiveEdge.ToStepId, WorkflowTargets.Fail, StringComparison.Ordinal))
        {
            run.Status = WorkflowRunStatus.Failed;
            run.CurrentStepId = null;
            run.CurrentExecutionId = null;
            run.CurrentStepToken = null;
            run.LastError = loopLimitTriggered
                ? $"步骤 '{currentStep.Id}' 达到最大循环次数上限（{currentStep.MaxIterations}），工作流终止失败。"
                : request.Error ?? request.Summary ?? $"步骤 '{currentStep.Id}' 触发终止失败（$fail）。";
            run.OutcomeSummary = run.LastError;
            run.CompletedAtUtc = now;

            return new WorkflowAdvanceResult(
                true,
                run,
                currentExecution,
                NextExecution: null,
                new WorkflowStepDirective(WorkflowDirectiveKind.Failed, run.RunId, run.Status, null, null, null, null, run.LastError),
                TransitionEdge: effectiveEdge,
                LoopLimitTriggered: loopLimitTriggered);
        }

        if (effectiveEdge.ToStepId.StartsWith("$exit:", StringComparison.Ordinal))
        {
            // Standalone subflow reached an exit
            run.Status = WorkflowRunStatus.Completed;
            run.CurrentStepId = null;
            run.CurrentExecutionId = null;
            run.CurrentStepToken = null;
            run.OutcomeSummary = $"子流程通过出口 '{effectiveEdge.ToStepId["$exit:".Length..]}' 完成。";
            run.CompletedAtUtc = now;

            return new WorkflowAdvanceResult(
                true,
                run,
                currentExecution,
                NextExecution: null,
                new WorkflowStepDirective(WorkflowDirectiveKind.Completed, run.RunId, run.Status, null, null, null, null, run.OutcomeSummary),
                TransitionEdge: effectiveEdge,
                LoopLimitTriggered: loopLimitTriggered);
        }

        // Global hard circuit breaker: maxTotalSteps
        if (run.TotalStepsExecuted >= graph.MaxTotalSteps)
        {
            run.Status = WorkflowRunStatus.Escalated;
            run.CurrentStepId = null;
            run.CurrentExecutionId = null;
            run.CurrentStepToken = null;
            run.LastError = $"工作流触发全局硬熔断：已执行步数达到上限 maxTotalSteps={graph.MaxTotalSteps}。";
            run.OutcomeSummary = run.LastError;
            run.CompletedAtUtc = now;

            return new WorkflowAdvanceResult(
                true,
                run,
                currentExecution,
                NextExecution: null,
                new WorkflowStepDirective(WorkflowDirectiveKind.Escalated, run.RunId, run.Status, null, null, null, null, run.LastError),
                TransitionEdge: effectiveEdge,
                LoopLimitTriggered: loopLimitTriggered,
                MaxTotalStepsTriggered: true);
        }

        CompiledWorkflowStep nextStep = graph.GetStepRequired(effectiveEdge.ToStepId);

        // Reset LoopDomainIterations for any subflow domain entered from outside!
        // StepGlobalAttempts is NEVER reset.
        List<string> resetDomains = ResetLoopIterationsForEnteredSubflowDomains(run, currentStep, nextStep);

        int nextGlobalAttempt = run.StepGlobalAttempts.TryGetValue(nextStep.Id, out int prevAttempt) ? prevAttempt + 1 : 1;
        run.StepGlobalAttempts[nextStep.Id] = nextGlobalAttempt;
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
            Sequence = currentExecution.Sequence + 1,
            StepId = nextStep.Id,
            StepKind = nextStep.Kind,
            SubflowInstanceId = nextStep.SubflowInstanceId,
            SubflowDomainId = nextStep.SubflowDomainId,
            GlobalAttempt = nextGlobalAttempt,
            LoopIteration = nextStepLoopIter,
            StepToken = nextStepToken,
            Status = MapStepToExecutionStatus(nextStep),
            AdapterName = nextStep.Adapter ?? run.AdapterName,
            Model = nextStep.Model ?? run.Model,
            StartedAtUtc = now
        };

        WorkflowStepDirective directive = BuildDirective(run, nextExecution, nextStep);
        return new WorkflowAdvanceResult(
            true,
            run,
            currentExecution,
            nextExecution,
            directive,
            TransitionEdge: effectiveEdge,
            LoopLimitTriggered: loopLimitTriggered,
            MaxTotalStepsTriggered: false,
            ResetDomains: resetDomains);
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

        if (run.TotalStepsExecuted >= graph.MaxTotalSteps)
        {
            run.Status = WorkflowRunStatus.Escalated;
            run.CurrentStepId = null;
            run.CurrentExecutionId = null;
            run.CurrentStepToken = null;
            run.LastError = $"工作流触发全局硬熔断：已执行步数达到上限 maxTotalSteps={graph.MaxTotalSteps}。";
            run.OutcomeSummary = run.LastError;
            run.CompletedAtUtc = now;

            return new WorkflowAdvanceResult(
                true,
                run,
                currentExecution,
                NextExecution: null,
                new WorkflowStepDirective(WorkflowDirectiveKind.Escalated, run.RunId, run.Status, null, null, null, null, run.LastError),
                TransitionEdge: skipEdge,
                MaxTotalStepsTriggered: true);
        }

        CompiledWorkflowStep nextStep = graph.GetStepRequired(skipEdge.ToStepId);
        List<string> resetDomains = ResetLoopIterationsForEnteredSubflowDomains(run, currentStep, nextStep);

        int nextGlobalAttempt = run.StepGlobalAttempts.TryGetValue(nextStep.Id, out int prevAttempt) ? prevAttempt + 1 : 1;
        run.StepGlobalAttempts[nextStep.Id] = nextGlobalAttempt;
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
            Sequence = currentExecution.Sequence + 1,
            StepId = nextStep.Id,
            StepKind = nextStep.Kind,
            SubflowInstanceId = nextStep.SubflowInstanceId,
            SubflowDomainId = nextStep.SubflowDomainId,
            GlobalAttempt = nextGlobalAttempt,
            LoopIteration = nextStepLoopIter,
            StepToken = nextStepToken,
            Status = MapStepToExecutionStatus(nextStep),
            AdapterName = nextStep.Adapter ?? run.AdapterName,
            Model = nextStep.Model ?? run.Model,
            StartedAtUtc = now
        };

        return new WorkflowAdvanceResult(
            true,
            run,
            currentExecution,
            nextExecution,
            BuildDirective(run, nextExecution, nextStep),
            TransitionEdge: skipEdge,
            ResetDomains: resetDomains);
    }

    public string RotateStepToken(WorkflowRunRecord run, WorkflowStepExecutionRecord currentExecution, DateTimeOffset? nowUtc = null)
    {
        ArgumentNullException.ThrowIfNull(run);
        ArgumentNullException.ThrowIfNull(currentExecution);

        string newToken = WorkflowIdGenerator.NewStepToken();
        run.CurrentStepToken = newToken;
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
        DateTimeOffset? nowUtc = null)
    {
        ArgumentNullException.ThrowIfNull(run);
        DateTimeOffset now = nowUtc ?? DateTimeOffset.UtcNow;

        if (currentExecution is not null)
        {
            currentExecution.Status = WorkflowStepExecutionStatus.Failed;
            currentExecution.Error = error;
            currentExecution.EndedAtUtc = now;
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
        DateTimeOffset? nowUtc = null)
    {
        ArgumentNullException.ThrowIfNull(run);
        ArgumentNullException.ThrowIfNull(graph);

        if (run.Status != WorkflowRunStatus.Failed)
        {
            return new WorkflowStartResult(
                false,
                null,
                null,
                null,
                [new WorkflowDiagnostic("RUN_NOT_FAILED", $"仅 Failed 状态的工作流运行支持恢复当前步骤，当前状态：{run.Status}。")]);
        }

        if (string.IsNullOrWhiteSpace(run.CurrentStepId))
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
        CompiledWorkflowStep step = graph.GetStepRequired(run.CurrentStepId);
        int nextAttempt = run.StepGlobalAttempts.TryGetValue(step.Id, out int prev) ? prev + 1 : 1;
        run.StepGlobalAttempts[step.Id] = nextAttempt;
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
            GlobalAttempt = nextAttempt,
            LoopIteration = loopIter,
            StepToken = token,
            Status = MapStepToExecutionStatus(step),
            AdapterName = step.Adapter ?? run.AdapterName,
            Model = step.Model ?? run.Model,
            StartedAtUtc = now
        };

        return new WorkflowStartResult(true, run, execution, BuildDirective(run, execution, step), []);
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

            // Entering subflow domain from outside -> reset LoopDomainIterations inside this domain!
            resetDomains.Add(domainId);
            string exactPrefix = $"{domainId}::";
            string nestedPrefix = $"{domainId}/";
            List<string> keysToRemove = run.LoopDomainIterations.Keys
                .Where(k => k.StartsWith(exactPrefix, StringComparison.Ordinal) || k.StartsWith(nestedPrefix, StringComparison.Ordinal))
                .ToList();
            foreach (string key in keysToRemove)
            {
                run.LoopDomainIterations.Remove(key);
            }
        }

        return resetDomains;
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
}
