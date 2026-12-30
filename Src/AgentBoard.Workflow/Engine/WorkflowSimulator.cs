using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Workflow.Engine;

public sealed class WorkflowScriptedOutcome
{
    public bool? Succeeded { get; init; }
    public bool? Approved { get; init; }
    public string? BranchName { get; init; }
    public string? Verdict { get; init; }
    public string? Summary { get; init; }
    public string? Error { get; init; }
    public long InputTokensDelta { get; init; }
    public long OutputTokensDelta { get; init; }
    public long CachedTokensDelta { get; init; }
    public decimal EstimatedCostUsdDelta { get; init; }
}

public sealed record WorkflowSimulatedRouting(
    string StepId,
    WorkflowStepKind StepKind,
    string? Adapter,
    string? Model,
    IReadOnlyList<string> SkillsUsed,
    string? Note = null);

public sealed record WorkflowSimulationStep(
    int Sequence,
    string StepId,
    WorkflowStepKind StepKind,
    int GlobalAttempt,
    int LoopIteration,
    WorkflowStepExecutionStatus Status,
    string? Verdict,
    string? BranchName,
    string? TransitionEdgeKind,
    string? NextStepId,
    bool LoopLimitTriggered,
    bool MaxTotalStepsTriggered,
    string? Adapter,
    string? Model,
    IReadOnlyList<string> SkillsUsed,
    bool? WhenEvaluatedTo = null,
    string? Summary = null);

public sealed record WorkflowSimulationLoopTrigger(
    string StepId,
    int MaxIterations,
    int TriggeredAtSequence,
    string? RedirectedTo);

public sealed class WorkflowSimulationRequest
{
    public required CompiledWorkflowGraph Graph { get; init; }
    public WorkflowCarrierKind CarrierKind { get; init; } = WorkflowCarrierKind.TaskBound;
    public IReadOnlyDictionary<string, string>? Inputs { get; init; }
    public IReadOnlyDictionary<string, IReadOnlyList<WorkflowScriptedOutcome>>? ScriptedOutcomes { get; init; }
    public Func<CompiledWorkflowStep, string?, string?, WorkflowSimulatedRouting>? StepRoutingResolver { get; init; }
    public IReadOnlyList<WorkflowDiagnostic>? AdditionalGovernancePrecheck { get; init; }
    public IWorkflowSkillResolver? SkillResolver { get; init; }
}

public sealed record WorkflowSimulationResult(
    bool Succeeded,
    string WorkflowId,
    string WorkflowName,
    WorkflowCarrierKind CarrierKind,
    WorkflowRunStatus? FinalStatus,
    string? OutcomeSummary,
    int TotalStepsExecuted,
    bool MaxTotalStepsTriggered,
    IReadOnlyList<WorkflowSimulationLoopTrigger> LoopTriggers,
    IReadOnlyList<WorkflowSimulationStep> Steps,
    IReadOnlyList<WorkflowSimulatedRouting> ResolvedRouting,
    IReadOnlyList<WorkflowDiagnostic> GovernancePrecheck,
    IReadOnlyList<WorkflowDiagnostic> Diagnostics,
    bool BudgetExceededTriggered = false,
    int FinalRound = 1);

/// <summary>
/// 基于纯 WorkflowRuntimeEngine 的无副作用工作流干跑演练器（simulate）：
/// 零 SQLite 写入、零目录创建、零外部进程/适配器调用；
/// 模拟步骤转移、when 条件跳过、有界循环/熔断触发、模型路由解析与治理/载体预检。
/// 严禁输出 ApprovalNonce 或 StepToken。
/// </summary>
public static class WorkflowSimulator
{
    public static WorkflowSimulationResult Simulate(WorkflowSimulationRequest request)
    {
        ArgumentNullException.ThrowIfNull(request);
        ArgumentNullException.ThrowIfNull(request.Graph);

        CompiledWorkflowGraph graph = request.Graph;
        List<WorkflowDiagnostic> precheck = [.. WorkflowGuardEvaluator.ValidateCarrierCompatibility(graph, request.CarrierKind)];
        if (request.CarrierKind == WorkflowCarrierKind.SessionLocal)
        {
            if (graph.HasCommandVerify)
            {
                precheck.Add(new WorkflowDiagnostic(
                    "SESSION_LOCAL_COMMAND_VERIFY_UNSUPPORTED",
                    "包含 verify(mode: command) 的工作流不支持在 session_local 模式运行。"));
            }
            if (graph.HasCheckPresetVerify)
            {
                precheck.Add(new WorkflowDiagnostic(
                    "SESSION_LOCAL_CHECK_PRESET_UNSUPPORTED",
                    "包含 verify(mode: check_preset) 的工作流不支持在 session_local 模式运行。"));
            }
            if (graph.HasPublish)
            {
                precheck.Add(new WorkflowDiagnostic(
                    "SESSION_LOCAL_PUBLISH_UNSUPPORTED",
                    "包含 kind: publish 的工作流不支持在 session_local 模式运行。"));
            }
        }

        if (request.AdditionalGovernancePrecheck is { Count: > 0 })
        {
            precheck.AddRange(request.AdditionalGovernancePrecheck);
        }

        WorkflowRuntimeEngine engine = new();
        DateTimeOffset syntheticClock = DateTimeOffset.UtcNow;
        WorkflowStartResult startResult = engine.StartRun(graph, new WorkflowStartOptions
        {
            CarrierKind = request.CarrierKind,
            Inputs = request.Inputs,
            NowUtc = syntheticClock,
            SkillResolver = request.SkillResolver
        });

        CompiledWorkflowGraph effectiveGraph = startResult.Succeeded && startResult.Run is not null
            ? WorkflowRuntimeEngine.DeserializeCompiledGraph(startResult.Run)
            : graph;

        Dictionary<string, string> rootInputs = WorkflowPromptComposer.ResolveRootInputs(effectiveGraph, request.Inputs);
        List<WorkflowSimulatedRouting> resolvedRouting = [];
        foreach (CompiledWorkflowStep s in effectiveGraph.Steps)
        {
            if (s.Kind is WorkflowStepKind.Agent or WorkflowStepKind.Decision)
            {
                (string? renderedAdapter, string? renderedModel) =
                    WorkflowPromptComposer.RenderStepRoutingFromInputs(effectiveGraph, s, rootInputs);
                WorkflowSimulatedRouting routing = request.StepRoutingResolver is not null
                    ? request.StepRoutingResolver(s, renderedAdapter, renderedModel)
                    : new WorkflowSimulatedRouting(
                        s.Id,
                        s.Kind,
                        renderedAdapter,
                        renderedModel,
                        [.. s.SkillRefs]);
                resolvedRouting.Add(routing);
            }
            else if (s.Kind == WorkflowStepKind.Parallel)
            {
                foreach (CompiledWorkflowParallelBranch branch in s.ParallelBranches)
                {
                    CompiledWorkflowStep synthetic = branch.ToSyntheticAgentStep(s.Next);
                    (string? renderedAdapter, string? renderedModel) =
                        WorkflowPromptComposer.RenderStepRoutingFromInputs(effectiveGraph, synthetic, rootInputs);
                    WorkflowSimulatedRouting routing = request.StepRoutingResolver is not null
                        ? request.StepRoutingResolver(synthetic, renderedAdapter, renderedModel)
                        : new WorkflowSimulatedRouting(
                            branch.CompiledBranchId,
                            WorkflowStepKind.Agent,
                            renderedAdapter,
                            renderedModel,
                            [.. branch.SkillRefs]);
                    resolvedRouting.Add(routing);
                }
            }
        }

        if (!startResult.Succeeded || startResult.Run is null || startResult.InitialExecution is null)
        {
            return new WorkflowSimulationResult(
                Succeeded: false,
                WorkflowId: graph.WorkflowId,
                WorkflowName: graph.Name,
                CarrierKind: request.CarrierKind,
                FinalStatus: null,
                OutcomeSummary: null,
                TotalStepsExecuted: 0,
                MaxTotalStepsTriggered: false,
                LoopTriggers: [],
                Steps: [],
                ResolvedRouting: resolvedRouting,
                GovernancePrecheck: precheck,
                Diagnostics: startResult.Diagnostics);
        }

        graph = effectiveGraph;
        Dictionary<string, WorkflowSimulatedRouting> routingByStep = resolvedRouting
            .ToDictionary(r => r.StepId, StringComparer.Ordinal);
        WorkflowRunRecord run = startResult.Run;
        WorkflowStepExecutionRecord? currentExec = startResult.InitialExecution;
        IReadOnlyList<WorkflowStepExecutionRecord>? currentBranchExecs = startResult.BranchExecutions;

        List<WorkflowSimulationStep> simulatedSteps = [];
        List<WorkflowSimulationLoopTrigger> loopTriggers = [];
        List<WorkflowDiagnostic> diagnostics = [.. startResult.Diagnostics];
        Dictionary<string, int> stepVisitCount = new(StringComparer.Ordinal);
        bool maxTotalTriggered = false;
        bool budgetTriggered = false;

        int safetyGuard = Math.Max(graph.MaxTotalSteps + 10, 64);
        int iterations = 0;

        while (!run.IsTerminal && currentExec is not null && !string.IsNullOrWhiteSpace(run.CurrentStepId))
        {
            if (++iterations > safetyGuard)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SIMULATION_SAFETY_LIMIT",
                    $"干跑演练步数超过安全上限 ({safetyGuard})，已提前中止。"));
                break;
            }

            syntheticClock = syntheticClock.AddSeconds(1);
            CompiledWorkflowStep step = graph.GetStepRequired(run.CurrentStepId);

            if (step.Kind == WorkflowStepKind.Parallel && currentBranchExecs is { Count: > 0 })
            {
                WorkflowStepExecutionRecord parentExec = currentExec;
                List<WorkflowStepExecutionRecord> branchList = [.. currentBranchExecs];
                WorkflowStepExecutionRecord? joinedNextExec = null;
                IReadOnlyList<WorkflowStepExecutionRecord>? joinedNextBranches = null;
                bool failedParallel = false;

                foreach (WorkflowStepExecutionRecord bExec in branchList)
                {
                    WorkflowActiveParallelBranch? activeState = run.ActiveParallelBranches
                        .FirstOrDefault(b => string.Equals(b.ExecutionId, bExec.ExecutionId, StringComparison.Ordinal));
                    if (activeState is null || activeState.IsTerminal)
                    {
                        continue;
                    }

                    CompiledWorkflowParallelBranch? branchDef = graph.FindBranch(bExec.StepId);
                    CompiledWorkflowStep syntheticStep = branchDef?.ToSyntheticAgentStep(step.Next)
                        ?? new CompiledWorkflowStep { Id = bExec.StepId, LocalStepId = activeState.BranchId, Kind = WorkflowStepKind.Agent };
                    routingByStep.TryGetValue(bExec.StepId, out WorkflowSimulatedRouting? branchRouting);

                    int bVisitIdx = stepVisitCount.TryGetValue(bExec.StepId, out int bPrev) ? bPrev : 0;
                    stepVisitCount[bExec.StepId] = bVisitIdx + 1;
                    WorkflowScriptedOutcome? bScripted = ResolveScriptedOutcome(request.ScriptedOutcomes, syntheticStep, bVisitIdx);

                    WorkflowAdvanceRequest bReq = new()
                    {
                        StepToken = activeState.StepToken,
                        ExpectedStepId = bExec.StepId,
                        Succeeded = bScripted?.Succeeded ?? true,
                        Verdict = bScripted?.Verdict ?? ((bScripted?.Succeeded ?? true) ? "pass" : "fail"),
                        Summary = bScripted?.Summary ?? $"[simulate] {bExec.StepId}",
                        Error = bScripted?.Error,
                        AdapterName = branchRouting?.Adapter,
                        Model = branchRouting?.Model,
                        NowUtc = syntheticClock,
                        InputTokensDelta = bScripted?.InputTokensDelta ?? 0,
                        OutputTokensDelta = bScripted?.OutputTokensDelta ?? 0,
                        CachedTokensDelta = bScripted?.CachedTokensDelta ?? 0,
                        EstimatedCostUsdDelta = bScripted?.EstimatedCostUsdDelta ?? 0m
                    };

                    WorkflowAdvanceResult bAdv = engine.Advance(run, bExec, graph, bReq, parentExec, branchList);
                    if (!bAdv.Succeeded)
                    {
                        if (bAdv.Error is not null)
                        {
                            diagnostics.Add(bAdv.Error);
                        }
                        failedParallel = true;
                        break;
                    }

                    simulatedSteps.Add(new WorkflowSimulationStep(
                        bExec.Sequence,
                        bExec.StepId,
                        bExec.StepKind,
                        bExec.GlobalAttempt,
                        bExec.LoopIteration,
                        bExec.Status,
                        bExec.Verdict,
                        BranchName: activeState.BranchId,
                        bExec.TransitionEdgeKind,
                        bExec.NextStepId,
                        LoopLimitTriggered: false,
                        MaxTotalStepsTriggered: bAdv.MaxTotalStepsTriggered,
                        Adapter: branchRouting?.Adapter ?? bExec.AdapterName,
                        Model: branchRouting?.Model ?? bExec.Model,
                        SkillsUsed: branchDef is not null ? [.. branchDef.SkillRefs] : [],
                        WhenEvaluatedTo: !string.IsNullOrWhiteSpace(branchDef?.When) ? true : null,
                        Summary: bExec.Output?.Summary));

                    if (bAdv.CancelledBranchExecutions is { Count: > 0 })
                    {
                        foreach (WorkflowStepExecutionRecord cancelled in bAdv.CancelledBranchExecutions)
                        {
                            simulatedSteps.Add(new WorkflowSimulationStep(
                                cancelled.Sequence,
                                cancelled.StepId,
                                cancelled.StepKind,
                                cancelled.GlobalAttempt,
                                cancelled.LoopIteration,
                                cancelled.Status,
                                cancelled.Verdict,
                                BranchName: null,
                                cancelled.TransitionEdgeKind,
                                cancelled.NextStepId,
                                LoopLimitTriggered: false,
                                MaxTotalStepsTriggered: false,
                                Adapter: cancelled.AdapterName,
                                Model: cancelled.Model,
                                SkillsUsed: [],
                                WhenEvaluatedTo: null,
                                Summary: cancelled.Error));
                        }
                    }

                    if (bAdv.MaxTotalStepsTriggered)
                    {
                        maxTotalTriggered = true;
                    }
                    if (bAdv.BudgetExceededTriggered)
                    {
                        budgetTriggered = true;
                    }

                    if (!bAdv.ParallelJoinPending)
                    {
                        joinedNextExec = bAdv.NextExecution;
                        joinedNextBranches = bAdv.NextBranchExecutions;
                        break;
                    }
                }

                if (failedParallel)
                {
                    break;
                }

                currentExec = joinedNextExec;
                currentBranchExecs = joinedNextBranches;
                continue;
            }

            routingByStep.TryGetValue(step.Id, out WorkflowSimulatedRouting? stepRouting);

            // Evaluate `when` condition for agent & approval steps
            if (step.Kind is WorkflowStepKind.Agent or WorkflowStepKind.Approval
                && !string.IsNullOrWhiteSpace(step.When))
            {
                WorkflowTemplateContext inputsCtx = WorkflowPromptComposer.BuildInputsOnlyContextForStep(
                    graph,
                    step,
                    rootInputs,
                    Math.Max(1, run.CurrentRound));
                bool shouldRun = WorkflowGuardEvaluator.EvaluateWhenCondition(step, inputsCtx);
                if (!shouldRun)
                {
                    WorkflowAdvanceResult skipAdv = engine.SkipCurrentStep(run, currentExec, graph, reason: null, syntheticClock);
                    if (!skipAdv.Succeeded)
                    {
                        if (skipAdv.Error is not null)
                        {
                            diagnostics.Add(skipAdv.Error);
                        }
                        break;
                    }

                    WorkflowStepExecutionRecord? doneExec = skipAdv.CompletedExecution;
                    if (doneExec is not null)
                    {
                        simulatedSteps.Add(new WorkflowSimulationStep(
                            doneExec.Sequence,
                            doneExec.StepId,
                            doneExec.StepKind,
                            doneExec.GlobalAttempt,
                            doneExec.LoopIteration,
                            doneExec.Status,
                            doneExec.Verdict,
                            BranchName: null,
                            doneExec.TransitionEdgeKind,
                            doneExec.NextStepId,
                            LoopLimitTriggered: false,
                            MaxTotalStepsTriggered: skipAdv.MaxTotalStepsTriggered,
                            Adapter: stepRouting?.Adapter,
                            Model: stepRouting?.Model,
                            SkillsUsed: [.. step.SkillRefs],
                            WhenEvaluatedTo: false,
                            Summary: doneExec.Output?.Summary));
                    }

                    if (skipAdv.MaxTotalStepsTriggered)
                    {
                        maxTotalTriggered = true;
                    }

                    currentExec = skipAdv.NextExecution;
                    currentBranchExecs = skipAdv.NextBranchExecutions;
                    continue;
                }
            }

            int visitIdx = stepVisitCount.TryGetValue(step.Id, out int prevVisits) ? prevVisits : 0;
            stepVisitCount[step.Id] = visitIdx + 1;

            WorkflowScriptedOutcome? scripted = ResolveScriptedOutcome(request.ScriptedOutcomes, step, visitIdx);
            WorkflowAdvanceRequest advReq = BuildAdvanceRequest(run, step, scripted, stepRouting, syntheticClock);

            WorkflowAdvanceResult adv = engine.Advance(run, currentExec, graph, advReq);
            if (!adv.Succeeded)
            {
                if (adv.Error is not null)
                {
                    diagnostics.Add(adv.Error);
                }
                break;
            }

            WorkflowStepExecutionRecord? completed = adv.CompletedExecution;
            if (completed is not null)
            {
                simulatedSteps.Add(new WorkflowSimulationStep(
                    completed.Sequence,
                    completed.StepId,
                    completed.StepKind,
                    completed.GlobalAttempt,
                    completed.LoopIteration,
                    completed.Status,
                    completed.Verdict,
                    BranchName: advReq.BranchName,
                    completed.TransitionEdgeKind,
                    completed.NextStepId,
                    adv.LoopLimitTriggered,
                    adv.MaxTotalStepsTriggered,
                    Adapter: stepRouting?.Adapter ?? completed.AdapterName,
                    Model: stepRouting?.Model ?? completed.Model,
                    SkillsUsed: [.. step.SkillRefs],
                    WhenEvaluatedTo: !string.IsNullOrWhiteSpace(step.When) ? true : null,
                    Summary: completed.Output?.Summary));

                if (adv.LoopLimitTriggered)
                {
                    loopTriggers.Add(new WorkflowSimulationLoopTrigger(
                        step.Id,
                        WorkflowRuntimeEngine.ResolveEffectiveMaxIterations(run, graph, step) ?? 0,
                        completed.Sequence,
                        completed.NextStepId));
                }
            }

            if (adv.MaxTotalStepsTriggered)
            {
                maxTotalTriggered = true;
            }
            if (adv.BudgetExceededTriggered)
            {
                budgetTriggered = true;
            }

            currentExec = adv.NextExecution;
            currentBranchExecs = adv.NextBranchExecutions;
        }

        bool succeeded = run.IsTerminal && !diagnostics.Any(d => !d.IsWarning);
        return new WorkflowSimulationResult(
            Succeeded: succeeded,
            WorkflowId: graph.WorkflowId,
            WorkflowName: graph.Name,
            CarrierKind: request.CarrierKind,
            FinalStatus: run.Status,
            OutcomeSummary: run.OutcomeSummary ?? run.LastError,
            TotalStepsExecuted: run.TotalStepsExecuted,
            MaxTotalStepsTriggered: maxTotalTriggered,
            LoopTriggers: loopTriggers,
            Steps: simulatedSteps,
            ResolvedRouting: resolvedRouting,
            GovernancePrecheck: precheck,
            Diagnostics: diagnostics,
            BudgetExceededTriggered: budgetTriggered,
            FinalRound: Math.Max(1, run.CurrentRound));
    }

    private static WorkflowScriptedOutcome? ResolveScriptedOutcome(
        IReadOnlyDictionary<string, IReadOnlyList<WorkflowScriptedOutcome>>? scriptedOutcomes,
        CompiledWorkflowStep step,
        int visitIndex)
    {
        if (scriptedOutcomes is null || scriptedOutcomes.Count == 0)
        {
            return null;
        }

        if (!scriptedOutcomes.TryGetValue(step.Id, out IReadOnlyList<WorkflowScriptedOutcome>? list)
            && !scriptedOutcomes.TryGetValue(step.LocalStepId, out list))
        {
            return null;
        }

        if (list is null || list.Count == 0)
        {
            return null;
        }

        int clampedIdx = Math.Min(visitIndex, list.Count - 1);
        return list[clampedIdx];
    }

    private static WorkflowAdvanceRequest BuildAdvanceRequest(
        WorkflowRunRecord run,
        CompiledWorkflowStep step,
        WorkflowScriptedOutcome? scripted,
        WorkflowSimulatedRouting? routing,
        DateTimeOffset nowUtc)
    {
        bool? approved = null;
        string? approvalNonce = null;
        string? branchName = scripted?.BranchName;
        bool succeeded = scripted?.Succeeded ?? true;
        string? verdict = scripted?.Verdict;

        switch (step.Kind)
        {
            case WorkflowStepKind.Approval:
                approvalNonce = run.ApprovalNonce;
                if (scripted?.Approved.HasValue == true)
                {
                    approved = scripted.Approved.Value;
                }
                else if (!string.IsNullOrWhiteSpace(verdict))
                {
                    approved = !verdict.Trim().ToLowerInvariant()
                        .Equals("reject", StringComparison.Ordinal)
                        && !verdict.Trim().ToLowerInvariant().Equals("rejected", StringComparison.Ordinal)
                        && !verdict.Trim().ToLowerInvariant().Equals("fail", StringComparison.Ordinal);
                }
                else
                {
                    approved = scripted?.Succeeded ?? true;
                }
                succeeded = approved.Value;
                verdict ??= approved.Value ? "approved" : "rejected";
                break;

            case WorkflowStepKind.Decision:
                if (string.IsNullOrWhiteSpace(branchName))
                {
                    if (!string.IsNullOrWhiteSpace(verdict))
                    {
                        WorkflowDecisionBranch? matchedByName = step.Branches.FirstOrDefault(
                            b => string.Equals(b.Name, verdict.Trim(), StringComparison.OrdinalIgnoreCase));
                        if (matchedByName is not null)
                        {
                            branchName = matchedByName.Name;
                        }
                        else if (verdict.Trim().ToLowerInvariant() is "fail" or "failed" or "reject" or "needs_changes")
                        {
                            branchName = step.Branches.FirstOrDefault(b => b.Role == WorkflowDecisionRole.Fail)?.Name;
                        }
                        else if (verdict.Trim().ToLowerInvariant() is "escalate")
                        {
                            branchName = step.Branches.FirstOrDefault(b => b.Role == WorkflowDecisionRole.Escalate)?.Name;
                        }
                    }

                    branchName ??= step.Branches.FirstOrDefault(b => b.Role == WorkflowDecisionRole.Pass)?.Name
                        ?? step.Branches.FirstOrDefault()?.Name;
                }
                verdict ??= branchName;
                break;

            case WorkflowStepKind.Verify:
            case WorkflowStepKind.Publish:
            case WorkflowStepKind.Deliver:
                if (scripted?.Succeeded.HasValue == false && !string.IsNullOrWhiteSpace(verdict))
                {
                    succeeded = verdict.Trim().ToLowerInvariant() is not ("fail" or "failed" or "error" or "reject" or "rejected");
                }
                verdict ??= succeeded ? "pass" : "fail";
                break;

            default:
                verdict ??= succeeded ? "pass" : "fail";
                break;
        }

        return new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            ExpectedStepId = step.Id,
            Succeeded = succeeded,
            Approved = approved,
            ApprovalNonce = approvalNonce,
            BranchName = branchName,
            Verdict = verdict,
            Summary = scripted?.Summary ?? $"[simulate] {step.Id} -> {verdict}",
            Error = scripted?.Error,
            AdapterName = routing?.Adapter,
            Model = routing?.Model,
            NowUtc = nowUtc,
            InputTokensDelta = scripted?.InputTokensDelta ?? 0,
            OutputTokensDelta = scripted?.OutputTokensDelta ?? 0,
            CachedTokensDelta = scripted?.CachedTokensDelta ?? 0,
            EstimatedCostUsdDelta = scripted?.EstimatedCostUsdDelta ?? 0m
        };
    }
}
