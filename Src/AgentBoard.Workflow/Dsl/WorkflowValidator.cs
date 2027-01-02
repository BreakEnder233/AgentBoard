using System.Text.RegularExpressions;
using AgentBoard.Core.Vcs;

namespace AgentBoard.Workflow.Dsl;

/// <summary>
/// 严格图论静态校验器：
/// 1. agent 无分支、无终结；deliver 为唯一合法正常终结；
/// 2. decision 全部入边须来自 verify 或 agent(evidenceKind: review)；
/// 3. verify(mode: command) 禁止任何 {{...}} 模板插值且须为静态命令或无 Shell 可执行文件 + 静态参数；
/// 4. 有界环静态校验：子流程域 D 内有界循环出边严禁指向 subflow 出口（须闭合在同域 D 内），
///    剔除显式声明有限 maxIterations(1..50) + onMaxIterations 的循环出边后，剩余无界子图 G_unbounded 经 Kahn 拓扑排序必须严格无环（DAG）；
/// 5. 验证后结束校验：从 verify.onFail / decision(role: fail) / deliver.onMergeFail 到代码交付型 deliver(auto|merge_queue|branch_only) 必须重经代码验证节点 verify(test_queue|command)。
/// </summary>
public static partial class WorkflowValidator
{
    private static readonly HashSet<string> KnownBuiltInAdapters = new(StringComparer.OrdinalIgnoreCase)
    {
        "auto",
        "tier",
        "antigravity",
        "paseo",
        "claude-code",
        "codex"
    };

    [GeneratedRegex("^[A-Za-z0-9][A-Za-z0-9_-]{1,47}$", RegexOptions.CultureInvariant)]
    private static partial Regex ValidAdapterNameRegex();

    [GeneratedRegex("^[A-Za-z0-9][A-Za-z0-9._:/@-]{0,127}$", RegexOptions.CultureInvariant)]
    private static partial Regex ValidModelNameRegex();

    [GeneratedRegex("^[A-Za-z0-9][A-Za-z0-9._:-]{0,63}$", RegexOptions.CultureInvariant)]
    private static partial Regex ValidCheckPresetNameRegex();
    public static IReadOnlyList<WorkflowDiagnostic> Validate(CompiledWorkflowGraph graph)
    {
        ArgumentNullException.ThrowIfNull(graph);
        List<WorkflowDiagnostic> diagnostics = [];

        if (graph.SchemaVersion != 1)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "UNSUPPORTED_SCHEMA_VERSION",
                $"不支持的 schemaVersion '{graph.SchemaVersion}'，当前仅支持 schemaVersion: 1。"));
        }

        if (graph.Steps.Count == 0)
        {
            diagnostics.Add(new WorkflowDiagnostic("EMPTY_GRAPH", "编译后的工作流不包含任何步骤。"));
            return diagnostics;
        }

        if (graph.MaxTotalSteps < 1 || graph.MaxTotalSteps > WorkflowLimits.MaxAllowedTotalSteps)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_MAX_TOTAL_STEPS",
                $"maxTotalSteps 必须在 1..{WorkflowLimits.MaxAllowedTotalSteps} 之间。"));
        }

        Dictionary<string, CompiledWorkflowStep> stepMap = new(StringComparer.Ordinal);
        foreach (CompiledWorkflowStep step in graph.Steps)
        {
            if (!stepMap.TryAdd(step.Id, step))
            {
                diagnostics.Add(new WorkflowDiagnostic("DUPLICATE_COMPILED_STEP", $"编译图存在重复步骤 ID '{step.Id}'。", step.Id));
            }
        }

        if (!stepMap.ContainsKey(graph.EntryStepId))
        {
            diagnostics.Add(new WorkflowDiagnostic("INVALID_ENTRY_STEP", $"入口步骤 '{graph.EntryStepId}' 不存在。"));
            return diagnostics;
        }

        HashSet<string> validStepAndBranchIds = new(stepMap.Keys, StringComparer.Ordinal);
        foreach (CompiledWorkflowStep step in graph.Steps)
        {
            foreach (CompiledWorkflowParallelBranch branch in step.ParallelBranches)
            {
                if (!string.IsNullOrWhiteSpace(branch.CompiledBranchId))
                {
                    validStepAndBranchIds.Add(branch.CompiledBranchId);
                }
            }
        }

        ValidateTopLevelConfigs(graph, stepMap, diagnostics);
        ValidateBrickMetadata(graph, diagnostics);
        ValidateStepSemantics(graph, stepMap, validStepAndBranchIds, diagnostics);
        ValidateSessionSlotIsolation(graph, stepMap, diagnostics);
        ValidateStepRoutingConfigs(graph, diagnostics);
        ValidateCompiledStepTemplateReferences(graph, validStepAndBranchIds, diagnostics);
        ValidateReachabilityAndTermination(graph, stepMap, diagnostics);
        ValidateDecisionIncomingEdges(graph, stepMap, diagnostics);
        ValidateSubflowDomainLoopClosure(graph, stepMap, diagnostics);
        ValidateUnboundedSubgraphIsDag(graph, stepMap, diagnostics);
        ValidatePostVerificationDeliveryReachability(graph, stepMap, diagnostics);
        ValidatePostApprovalVerifyOnFailLoopRisk(graph, stepMap, diagnostics);

        return diagnostics;
    }

    private static void ValidateTopLevelConfigs(
        CompiledWorkflowGraph graph,
        Dictionary<string, CompiledWorkflowStep> stepMap,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (graph.ContextPrefix is not null)
        {
            if (graph.Kind == WorkflowKind.Subflow)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SUBFLOW_CONTEXT_PREFIX_FORBIDDEN",
                    $"子流程 '{graph.WorkflowId}' 不允许声明顶层 contextPrefix。"));
            }

            if (graph.ContextPrefix.Files.Count > WorkflowLimits.MaxContextPrefixFiles)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "CONTEXT_PREFIX_TOO_MANY_FILES",
                    $"contextPrefix.files 数量（{graph.ContextPrefix.Files.Count}）超过上限 {WorkflowLimits.MaxContextPrefixFiles}。"));
            }

            if (graph.ContextPrefix.MaxBytes < WorkflowLimits.MinContextPrefixMaxBytes
                || graph.ContextPrefix.MaxBytes > WorkflowLimits.MaxContextPrefixMaxBytes)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_CONTEXT_PREFIX_MAX_BYTES",
                    $"contextPrefix.maxBytes 必须在 {WorkflowLimits.MinContextPrefixMaxBytes}..{WorkflowLimits.MaxContextPrefixMaxBytes} 之间。"));
            }
        }

        if (graph.Budgets is not null)
        {
            if (graph.Kind == WorkflowKind.Subflow)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SUBFLOW_BUDGETS_FORBIDDEN",
                    $"子流程 '{graph.WorkflowId}' 不允许声明顶层 budgets。"));
            }

            ValidateBudgetTemplate(graph.Budgets.MaxTotalTokensTemplate, "budgets.maxTotalTokens", diagnostics);
            ValidateBudgetTemplate(graph.Budgets.MaxEstimatedCostUsdTemplate, "budgets.maxEstimatedCostUsd", diagnostics);

            if (!string.IsNullOrWhiteSpace(graph.Budgets.OnBudgetExceeded)
                && !IsValidGraphTarget(graph.Budgets.OnBudgetExceeded, graph, stepMap))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "UNKNOWN_BUDGET_TARGET",
                    $"budgets.onBudgetExceeded 指向不存在的目标 '{graph.Budgets.OnBudgetExceeded}'。"));
            }
        }
    }

    private static void ValidateBudgetTemplate(string? rawTemplate, string fieldName, List<WorkflowDiagnostic> diagnostics)
    {
        if (string.IsNullOrWhiteSpace(rawTemplate) || !WorkflowTemplateRenderer.ContainsTemplateToken(rawTemplate))
        {
            return;
        }

        IReadOnlyList<WorkflowTemplateToken> tokens = WorkflowTemplateRenderer.ExtractTokens(rawTemplate);
        if (tokens.Count == 0 || WorkflowTemplateRenderer.HasUnmatchedCloseDelimiter(rawTemplate))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "TEMPLATE_UNMATCHED_CLOSE",
                $"{fieldName} 存在未配对的闭合模板分隔符 '}}}}'。"));
        }

        foreach (WorkflowTemplateToken token in tokens)
        {
            if (!token.IsClosed)
            {
                diagnostics.Add(new WorkflowDiagnostic("TEMPLATE_UNCLOSED", $"{fieldName} 存在未闭合的模板占位符。"));
                continue;
            }

            if (string.IsNullOrWhiteSpace(token.Expression))
            {
                diagnostics.Add(new WorkflowDiagnostic("TEMPLATE_EMPTY", $"{fieldName} 存在空的模板占位符。"));
                continue;
            }

            if (token.Expression.StartsWith("steps.", StringComparison.Ordinal))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "BUDGET_STEP_TEMPLATE_FORBIDDEN",
                    $"{fieldName} 严禁引用 '{{{{{token.Expression}}}}}'。"));
                continue;
            }

            if (!token.Expression.StartsWith("inputs.", StringComparison.Ordinal))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "BUDGET_TEMPLATE_UNSUPPORTED_VARIABLE",
                    $"{fieldName} 仅允许静态数值或 '{{{{inputs.*}}}}'，不支持 '{{{{{token.Expression}}}}}'。"));
            }
        }
    }

    private static void ValidateStepSemantics(
        CompiledWorkflowGraph graph,
        Dictionary<string, CompiledWorkflowStep> stepMap,
        HashSet<string> validStepAndBranchIds,
        List<WorkflowDiagnostic> diagnostics)
    {
        foreach (CompiledWorkflowStep step in graph.Steps)
        {
            if (step.MaxIterations.HasValue)
            {
                if (step.MaxIterations.Value < WorkflowLimits.MinMaxIterations || step.MaxIterations.Value > WorkflowLimits.MaxMaxIterations)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "INVALID_MAX_ITERATIONS",
                        $"步骤 '{step.Id}' 的 maxIterations 必须在 {WorkflowLimits.MinMaxIterations}..{WorkflowLimits.MaxMaxIterations} 之间。",
                        step.Id));
                }

                if (string.IsNullOrWhiteSpace(step.OnMaxIterations))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "MISSING_ON_MAX_ITERATIONS",
                        $"步骤 '{step.Id}' 声明了 maxIterations 但缺少 onMaxIterations。",
                        step.Id));
                }
            }

            if (!string.IsNullOrWhiteSpace(step.MaxIterationsTemplate))
            {
                ValidateStepInputsOnlyField(
                    graph,
                    step,
                    step.Id,
                    step.MaxIterationsTemplate,
                    "maxIterations",
                    "INVALID_MAX_ITERATIONS_TEMPLATE",
                    "INVALID_MAX_ITERATIONS_TEMPLATE",
                    diagnostics);

                if (string.IsNullOrWhiteSpace(step.OnMaxIterations))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "MISSING_ON_MAX_ITERATIONS",
                        $"步骤 '{step.Id}' 声明了 maxIterations 模板但缺少 onMaxIterations。",
                        step.Id));
                }
            }

            if (step.MaxSlotReuseTurns.HasValue
                && (step.MaxSlotReuseTurns.Value < WorkflowLimits.MinMaxSlotReuseTurns || step.MaxSlotReuseTurns.Value > WorkflowLimits.MaxMaxSlotReuseTurns))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_MAX_SLOT_REUSE_TURNS",
                    $"步骤 '{step.Id}' 的 maxSlotReuseTurns 必须在 {WorkflowLimits.MinMaxSlotReuseTurns}..{WorkflowLimits.MaxMaxSlotReuseTurns} 之间。",
                    step.Id));
            }

            if ((step.SkipPassedBranches || !string.IsNullOrWhiteSpace(step.SkipPassedBranchesTemplate))
                && step.Kind != WorkflowStepKind.Parallel)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SKIP_PASSED_BRANCHES_ONLY_FOR_PARALLEL",
                    $"步骤 '{step.Id}'（类型 {step.Kind}）不支持 skipPassedBranches（仅 parallel 步骤支持）。",
                    step.Id));
            }

            if (step.AutoConvergeAtMaxIterations || !string.IsNullOrWhiteSpace(step.AutoConvergeAtMaxIterationsTemplate))
            {
                bool hasBoundedLoop = (step.MaxIterations.HasValue || !string.IsNullOrWhiteSpace(step.MaxIterationsTemplate))
                    && !string.IsNullOrWhiteSpace(step.OnMaxIterations);
                if (step.Kind != WorkflowStepKind.Verify
                    || step.VerifyMode != WorkflowVerifyMode.Check
                    || !hasBoundedLoop)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "AUTO_CONVERGE_REQUIRES_BOUNDED_CHECK_VERIFY",
                        $"步骤 '{step.Id}' 的 autoConvergeAtMaxIterations 仅允许用于带有限循环（maxIterations + onMaxIterations）的 verify(mode: check) 步骤。",
                        step.Id));
                }
            }

            switch (step.Kind)
            {
                case WorkflowStepKind.Agent:
                    if (string.IsNullOrWhiteSpace(step.Next))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "AGENT_NEXT_REQUIRED",
                            $"agent 步骤 '{step.Id}' 必须具有单向 next（不可作为终结节点）。",
                            step.Id));
                    }
                    else if (WorkflowTargets.IsBuiltinTerminal(step.Next))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "AGENT_TERMINAL_FORBIDDEN",
                            $"agent 步骤 '{step.Id}' 不可直接指向终结目标 '{step.Next}'（agent 无终结语义）。",
                            step.Id));
                    }

                    bool hasWhen = !string.IsNullOrWhiteSpace(step.When);
                    bool validAgentEdges = hasWhen
                        ? step.OutgoingEdges.Count == 2
                            && step.OutgoingEdges.Count(e => e.Kind == WorkflowEdgeKind.Next) == 1
                            && step.OutgoingEdges.Count(e => e.Kind == WorkflowEdgeKind.Skip) == 1
                            && step.OutgoingEdges.All(e => string.Equals(e.ToStepId, step.Next, StringComparison.Ordinal))
                        : step.OutgoingEdges.Count == 1
                            && step.OutgoingEdges[0].Kind == WorkflowEdgeKind.Next;
                    if (!validAgentEdges)
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "AGENT_SINGLE_NEXT_ONLY",
                            hasWhen
                                ? $"带 when 条件的 agent 步骤 '{step.Id}' 仅允许单条 next 出边与同目标 skip 出边。"
                                : $"agent 步骤 '{step.Id}' 仅允许单条 next 出边。",
                            step.Id));
                    }

                    if (step.ExitConditions is not null)
                    {
                        ValidateExitConditions(graph, step, step.Id, step.ExitConditions, validStepAndBranchIds, diagnostics);
                    }
                    foreach (CompiledWorkflowEdge edge in step.OutgoingEdges)
                    {
                        if (edge.StartsNewRound
                            && (graph.Kind == WorkflowKind.Subflow || !string.IsNullOrEmpty(step.SubflowDomainId)))
                        {
                            diagnostics.Add(new WorkflowDiagnostic(
                                "STARTS_NEW_ROUND_SUBFLOW_FORBIDDEN",
                                $"子流程中的 agent 步骤 '{step.Id}' 禁止声明 startsNewRound。",
                                step.Id));
                        }
                    }
                    ValidateStepSkillsIntegrity(graph, step, step.Id, step.SkillRefs, step.DynamicSkillRefTemplates, diagnostics);
                    break;

                case WorkflowStepKind.Approval:
                    if (!string.IsNullOrWhiteSpace(step.When))
                    {
                        bool hasSkipToApprove = step.OutgoingEdges.Any(e =>
                            e.Kind == WorkflowEdgeKind.Skip
                            && string.Equals(e.ToStepId, step.OnApprove, StringComparison.Ordinal));
                        if (!hasSkipToApprove)
                        {
                            diagnostics.Add(new WorkflowDiagnostic(
                                "APPROVAL_SKIP_EDGE_MISSING",
                                $"带 when 条件的 approval 步骤 '{step.Id}' 缺少指向 onApprove 的显式 skip 出边。",
                                step.Id));
                        }
                    }
                    break;

                case WorkflowStepKind.Verify:
                    ValidateVerifyStep(graph, step, validStepAndBranchIds, diagnostics);
                    break;

                case WorkflowStepKind.Decision:
                    if (step.Branches.Count == 0)
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "DECISION_BRANCHES_REQUIRED",
                            $"decision 步骤 '{step.Id}' 至少需要声明一个分支。",
                            step.Id));
                    }
                    foreach (CompiledWorkflowEdge edge in step.OutgoingEdges)
                    {
                        if (!edge.StartsNewRound)
                        {
                            continue;
                        }

                        if (graph.Kind == WorkflowKind.Subflow || !string.IsNullOrEmpty(step.SubflowDomainId))
                        {
                            diagnostics.Add(new WorkflowDiagnostic(
                                "STARTS_NEW_ROUND_SUBFLOW_FORBIDDEN",
                                $"子流程中的 decision 步骤 '{step.Id}' 禁止声明 startsNewRound。",
                                step.Id));
                        }
                        else if (!edge.IsBoundedLoopEdge)
                        {
                            diagnostics.Add(new WorkflowDiagnostic(
                                "STARTS_NEW_ROUND_REQUIRES_BOUNDED_LOOP",
                                $"decision 步骤 '{step.Id}' 声明 startsNewRound 的边必须为有界循环边。",
                                step.Id));
                        }
                    }
                    break;

                case WorkflowStepKind.Parallel:
                    ValidateParallelStep(graph, step, validStepAndBranchIds, diagnostics);
                    break;

                case WorkflowStepKind.Deliver:
                    if (!step.DeliverMode.HasValue)
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "DELIVER_MODE_REQUIRED",
                            $"deliver 步骤 '{step.Id}' 必须声明 mode。",
                            step.Id));
                    }
                    ValidateStepBranchConfig(graph, step, step.TargetBranch, "targetBranch", allowTaskVariables: false, diagnostics);
                    ValidateStepBranchConfig(graph, step, step.RemoteBranch, "remoteBranch", allowTaskVariables: true, diagnostics);
                    break;

                case WorkflowStepKind.Publish:
                    if (!step.PublishMode.HasValue)
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "PUBLISH_MODE_REQUIRED",
                            $"publish 步骤 '{step.Id}' 必须声明 mode（push_branch | merge_branch）。",
                            step.Id));
                    }
                    if (step.PublishMode == WorkflowPublishMode.MergeBranch && string.IsNullOrWhiteSpace(step.TargetBranch))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "PUBLISH_TARGET_BRANCH_REQUIRED",
                            $"publish(mode: merge_branch) 步骤 '{step.Id}' 必须声明 targetBranch。",
                            step.Id));
                    }
                    if (string.IsNullOrWhiteSpace(step.OnPass))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "PUBLISH_ON_PASS_REQUIRED",
                            $"publish 步骤 '{step.Id}' 必须声明 onPass。",
                            step.Id));
                    }
                    if (string.IsNullOrWhiteSpace(step.OnFail))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "PUBLISH_ON_FAIL_REQUIRED",
                            $"publish 步骤 '{step.Id}' 必须声明 onFail。",
                            step.Id));
                    }
                    ValidateStepBranchConfig(graph, step, step.TargetBranch, "targetBranch", allowTaskVariables: false, diagnostics);
                    ValidateStepBranchConfig(graph, step, step.RemoteBranch, "remoteBranch", allowTaskVariables: true, diagnostics);
                    break;
            }

            if (step.When is not null)
            {
                if (step.Kind is not (WorkflowStepKind.Agent or WorkflowStepKind.Approval))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "WHEN_STEP_KIND_FORBIDDEN",
                        $"步骤 '{step.Id}'（类型 {step.Kind}）严禁声明 when 条件跳过（仅允许 agent 与 approval 步骤，严禁绕过 verify/deliver/publish 门禁）。",
                        step.Id));
                }
                else
                {
                    ValidateStepWhenConfig(graph, step, diagnostics);
                }
            }

            if (step.Kind != WorkflowStepKind.Agent && step.ExitConditions is not null)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "EXIT_CONDITIONS_ONLY_FOR_AGENT",
                    $"步骤 '{step.Id}'（类型 {step.Kind}）不支持 exitConditions（仅 agent 步骤支持退出门禁条件）。",
                    step.Id));
            }

            if (step.Kind == WorkflowStepKind.Decision)
            {
                ValidateStepSkillsIntegrity(graph, step, step.Id, step.SkillRefs, step.DynamicSkillRefTemplates, diagnostics);
            }

            if (step.Knowledge is not null
                && string.Equals(step.Knowledge.Mode, "pinned", StringComparison.OrdinalIgnoreCase)
                && !string.Equals(step.Knowledge.SourceKind, "lesson", StringComparison.OrdinalIgnoreCase))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "KNOWLEDGE_PINNED_REQUIRES_LESSON",
                    $"步骤 '{step.Id}' 的 knowledge.mode=pinned 必须搭配 sourceKind=lesson。",
                    step.Id));
            }

            if (step.DiffMaxBytes < WorkflowLimits.MinDiffMaxBytes || step.DiffMaxBytes > WorkflowLimits.MaxDiffMaxBytes)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_DIFF_MAX_BYTES",
                    $"步骤 '{step.Id}' 的 diffMaxBytes 必须在 {WorkflowLimits.MinDiffMaxBytes}..{WorkflowLimits.MaxDiffMaxBytes} 之间。",
                    step.Id));
            }

            if (!string.IsNullOrWhiteSpace(step.ResourceLock))
            {
                ValidateStepInputsOnlyField(
                    graph,
                    step,
                    step.Id,
                    step.ResourceLock,
                    "resourceLock",
                    "RESOURCE_LOCK_STEP_TEMPLATE_FORBIDDEN",
                    "RESOURCE_LOCK_TEMPLATE_UNSUPPORTED_VARIABLE",
                    diagnostics);
            }

            // Validate every outgoing edge target exists
            foreach (CompiledWorkflowEdge edge in step.OutgoingEdges)
            {
                if (!IsValidGraphTarget(edge.ToStepId, graph, stepMap))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "UNKNOWN_EDGE_TARGET",
                        $"步骤 '{step.Id}' 的出边 ({edge.Kind}) 指向不存在的目标 '{edge.ToStepId}'。",
                        step.Id));
                }
            }
        }
    }

    private static void ValidateParallelStep(
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        HashSet<string> validStepAndBranchIds,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (step.ParallelBranches.Count == 0)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "PARALLEL_BRANCHES_REQUIRED",
                $"parallel 步骤 '{step.Id}' 必须至少包含 1 个并行分支。",
                step.Id));
        }
        else if (step.ParallelBranches.Count > WorkflowLimits.MaxParallelBranches)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "PARALLEL_BRANCH_LIMIT_EXCEEDED",
                $"parallel 步骤 '{step.Id}' 的并行分支数（{step.ParallelBranches.Count}）超过上限 {WorkflowLimits.MaxParallelBranches}。",
                step.Id));
        }

        if (string.IsNullOrWhiteSpace(step.Next))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "PARALLEL_NEXT_REQUIRED",
                $"parallel 步骤 '{step.Id}' 必须具有单向 next（不可作为终结节点）。",
                step.Id));
        }
        else if (WorkflowTargets.IsBuiltinTerminal(step.Next))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "PARALLEL_TERMINAL_FORBIDDEN",
                $"parallel 步骤 '{step.Id}' 不可直接指向终结目标 '{step.Next}'。",
                step.Id));
        }

        if (step.OutgoingEdges.Count != 1 || step.OutgoingEdges[0].Kind != WorkflowEdgeKind.Next)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "PARALLEL_SINGLE_NEXT_ONLY",
                $"parallel 步骤 '{step.Id}' 仅允许单条 next 出边。",
                step.Id));
        }

        HashSet<string> seenBranchIds = new(StringComparer.Ordinal);
        HashSet<string> seenSessionKeys = new(StringComparer.OrdinalIgnoreCase);
        string siblingPrefix = step.Id + "/";
        foreach (CompiledWorkflowParallelBranch branch in step.ParallelBranches)
        {
            if (string.IsNullOrWhiteSpace(branch.BranchId) || !seenBranchIds.Add(branch.BranchId))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "DUPLICATE_PARALLEL_BRANCH_ID",
                    $"parallel 步骤 '{step.Id}' 存在重复或空的分支 ID '{branch.BranchId}'。",
                    step.Id));
            }

            if (branch.Workspace != WorkflowWorkspaceMode.ReadOnly)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "PARALLEL_BRANCH_READ_ONLY_REQUIRED",
                    $"parallel 分支 '{branch.CompiledBranchId}' 强制要求只读工作区（workspace: read_only）。",
                    branch.CompiledBranchId));
            }

            if (branch.Session != WorkflowSessionMode.Fresh && string.IsNullOrWhiteSpace(branch.SessionKey))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "PARALLEL_BRANCH_FRESH_SESSION_REQUIRED",
                    $"parallel 分支 '{branch.CompiledBranchId}' 使用 session: reuse 时必须声明唯一的 sessionKey（否则强制要求 session: fresh）。",
                    branch.CompiledBranchId));
            }

            if (!string.IsNullOrWhiteSpace(branch.SessionKey) && !seenSessionKeys.Add(branch.SessionKey))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "PARALLEL_DUPLICATE_SESSION_KEY",
                    $"parallel 步骤 '{step.Id}' 内多个并行分支声明了重复的 sessionKey '{branch.SessionKey}'。",
                    branch.CompiledBranchId));
            }

            if (branch.MaxSlotReuseTurns.HasValue
                && (branch.MaxSlotReuseTurns.Value < WorkflowLimits.MinMaxSlotReuseTurns || branch.MaxSlotReuseTurns.Value > WorkflowLimits.MaxMaxSlotReuseTurns))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_MAX_SLOT_REUSE_TURNS",
                    $"parallel 分支 '{branch.CompiledBranchId}' 的 maxSlotReuseTurns 必须在 {WorkflowLimits.MinMaxSlotReuseTurns}..{WorkflowLimits.MaxMaxSlotReuseTurns} 之间。",
                    branch.CompiledBranchId));
            }

            if (branch.DiffMaxBytes < WorkflowLimits.MinDiffMaxBytes || branch.DiffMaxBytes > WorkflowLimits.MaxDiffMaxBytes)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_DIFF_MAX_BYTES",
                    $"parallel 分支 '{branch.CompiledBranchId}' 的 diffMaxBytes 必须在 {WorkflowLimits.MinDiffMaxBytes}..{WorkflowLimits.MaxDiffMaxBytes} 之间。",
                    branch.CompiledBranchId));
            }

            if (branch.Knowledge is not null
                && string.Equals(branch.Knowledge.Mode, "pinned", StringComparison.OrdinalIgnoreCase)
                && !string.Equals(branch.Knowledge.SourceKind, "lesson", StringComparison.OrdinalIgnoreCase))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "KNOWLEDGE_PINNED_REQUIRES_LESSON",
                    $"parallel 分支 '{branch.CompiledBranchId}' 的 knowledge.mode=pinned 必须搭配 sourceKind=lesson。",
                    branch.CompiledBranchId));
            }

            CompiledWorkflowStep syntheticStep = branch.ToSyntheticAgentStep(step.Next);
            if (branch.When is not null)
            {
                ValidateStepWhenConfig(graph, syntheticStep, diagnostics);
            }

            ValidateStepSkillsIntegrity(graph, syntheticStep, branch.CompiledBranchId, branch.SkillRefs, branch.DynamicSkillRefTemplates, diagnostics);

            if (branch.ExitConditions is not null)
            {
                ValidateExitConditions(graph, syntheticStep, branch.CompiledBranchId, branch.ExitConditions, validStepAndBranchIds, diagnostics);
            }

            void CheckNoSiblingRef(string? template)
            {
                if (string.IsNullOrEmpty(template))
                {
                    return;
                }

                foreach (WorkflowTemplateToken token in WorkflowTemplateRenderer.ExtractTokens(template))
                {
                    if (!token.IsClosed || !token.Expression.StartsWith("steps.", StringComparison.Ordinal))
                    {
                        continue;
                    }

                    string remainder = token.Expression["steps.".Length..];
                    int dotIndex = remainder.IndexOf('.');
                    if (dotIndex <= 0)
                    {
                        continue;
                    }

                    string refStepId = remainder[..dotIndex];
                    if (string.Equals(refStepId, step.Id, StringComparison.Ordinal)
                        || refStepId.StartsWith(siblingPrefix, StringComparison.Ordinal))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "PARALLEL_SIBLING_REF_FORBIDDEN",
                            $"parallel 分支 '{branch.CompiledBranchId}' 严禁引用同一 parallel 步骤或兄弟分支的输出 '{{{{{token.Expression}}}}}'。",
                            branch.CompiledBranchId));
                    }
                }
            }

            CheckNoSiblingRef(branch.Prompt);
            CheckNoSiblingRef(branch.GovernanceBridgeEnabled);
            CheckNoSiblingRef(branch.Knowledge?.Query);
            foreach (WorkflowArtifactSpec output in branch.Outputs)
            {
                CheckNoSiblingRef(output.Path);
            }
            if (branch.ExitConditions is not null)
            {
                foreach (CompiledWorkflowCheckItem chk in branch.ExitConditions.Checks)
                {
                    CheckNoSiblingRef(chk.ArtifactPath);
                    CheckNoSiblingRef(chk.Expression);
                    CheckNoSiblingRef(chk.VerifyPreset);
                }
            }
        }
    }

    private static void ValidateStepInputsOnlyField(
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        string ownerId,
        string rawValue,
        string fieldName,
        string stepForbiddenCode,
        string unsupportedVarCode,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (!WorkflowTemplateRenderer.ContainsTemplateToken(rawValue))
        {
            return;
        }

        IReadOnlyList<WorkflowTemplateToken> tokens = WorkflowTemplateRenderer.ExtractTokens(rawValue);
        if (tokens.Count == 0 || WorkflowTemplateRenderer.HasUnmatchedCloseDelimiter(rawValue))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "TEMPLATE_UNMATCHED_CLOSE",
                $"步骤 '{ownerId}' 的 {fieldName} 存在未配对的闭合模板分隔符 '}}}}'。",
                ownerId));
        }

        foreach (WorkflowTemplateToken token in tokens)
        {
            if (!token.IsClosed)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "TEMPLATE_UNCLOSED",
                    $"步骤 '{ownerId}' 的 {fieldName} 存在未闭合的模板占位符。",
                    ownerId));
                continue;
            }

            if (string.IsNullOrWhiteSpace(token.Expression))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "TEMPLATE_EMPTY",
                    $"步骤 '{ownerId}' 的 {fieldName} 存在空的模板占位符。",
                    ownerId));
                continue;
            }

            if (token.Expression.StartsWith("steps.", StringComparison.Ordinal))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    stepForbiddenCode,
                    $"步骤 '{ownerId}' 的 {fieldName} 严禁引用 '{{{{{token.Expression}}}}}'。",
                    ownerId));
                continue;
            }

            if (!token.Expression.StartsWith("inputs.", StringComparison.Ordinal))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    unsupportedVarCode,
                    $"步骤 '{ownerId}' 的 {fieldName} 仅允许 '{{{{inputs.*}}}}' 变量，不支持 '{{{{{token.Expression}}}}}'。",
                    ownerId));
                continue;
            }

            string inputKey = token.Expression["inputs.".Length..];
            if (HasTransitiveStepReferenceInSubflowInputs(graph, step, inputKey))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    stepForbiddenCode,
                    $"步骤 '{ownerId}' 的 {fieldName} 引用的输入参数 'inputs.{inputKey}' 经子流程 with 间接绑定了 '{{{{steps.*}}}}'。",
                    ownerId));
            }
        }
    }

    private static void ValidateStepSkillsIntegrity(
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        string ownerId,
        IReadOnlyList<string> skillRefs,
        IReadOnlyList<string> dynamicTemplates,
        List<WorkflowDiagnostic> diagnostics)
    {
        foreach (string dynTemplate in dynamicTemplates)
        {
            ValidateStepInputsOnlyField(
                graph,
                step,
                ownerId,
                dynTemplate,
                "skills",
                "SKILL_STEP_TEMPLATE_FORBIDDEN",
                "SKILL_TEMPLATE_UNSUPPORTED_VARIABLE",
                diagnostics);
        }

        if (skillRefs.Count == 0)
        {
            return;
        }

        if (skillRefs.Count > WorkflowLimits.MaxSkillsPerStep)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "SKILL_COUNT_EXCEEDED",
                $"步骤 '{ownerId}' 挂载的 Skill 数量（{skillRefs.Count}）超过单步上限 {WorkflowLimits.MaxSkillsPerStep} 个。",
                ownerId));
        }

        int totalBytes = 0;
        foreach (string skillRef in skillRefs)
        {
            if (!graph.Skills.TryGetValue(skillRef, out CompiledWorkflowSkill? frozen))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SKILL_NOT_FROZEN",
                    $"步骤 '{ownerId}' 引用的 Skill '{skillRef}' 未冻结在编译图 Skills 字典中。",
                    ownerId));
                continue;
            }

            int byteLen = frozen.ByteLength > 0
                ? frozen.ByteLength
                : System.Text.Encoding.UTF8.GetByteCount(frozen.Content ?? string.Empty);
            if (byteLen > WorkflowLimits.MaxSkillBytes)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SKILL_TOO_LARGE",
                    $"步骤 '{ownerId}' 引用的 Skill '{skillRef}' 体积超过 {WorkflowLimits.MaxSkillBytes} 字节上限。",
                    ownerId));
            }

            totalBytes += byteLen;
        }

        if (totalBytes > WorkflowLimits.MaxStepSkillsTotalBytes)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "SKILL_TOTAL_SIZE_EXCEEDED",
                $"步骤 '{ownerId}' 挂载的 Skill 总体积（{totalBytes} 字节）超过单步上限 {WorkflowLimits.MaxStepSkillsTotalBytes} 字节。",
                ownerId));
        }
    }

    private static void ValidateExitConditions(
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep ownerStep,
        string ownerStepId,
        CompiledWorkflowExitConditions exitConditions,
        HashSet<string> validStepAndBranchIds,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (exitConditions.MaxRejections < WorkflowLimits.MinMaxExitConditionRejections
            || exitConditions.MaxRejections > WorkflowLimits.MaxMaxExitConditionRejections)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_MAX_REJECTIONS",
                $"步骤 '{ownerStepId}' 的 exitConditions.maxRejections 必须在 {WorkflowLimits.MinMaxExitConditionRejections}..{WorkflowLimits.MaxMaxExitConditionRejections} 之间。",
                ownerStepId));
        }

        if (exitConditions.Checks.Count == 0)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "EXIT_CONDITIONS_EMPTY_CHECKS",
                $"步骤 '{ownerStepId}' 的 exitConditions 必须至少包含一条 check 规则。",
                ownerStepId));
            return;
        }

        ValidateCheckItems(graph, ownerStep, ownerStepId, exitConditions.Checks, validStepAndBranchIds, diagnostics, "exitConditions.checks");
    }

    private static void ValidateCheckItems(
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep ownerStep,
        string ownerStepId,
        IReadOnlyList<CompiledWorkflowCheckItem> checks,
        HashSet<string> validStepAndBranchIds,
        List<WorkflowDiagnostic> diagnostics,
        string fieldLabel)
    {
        for (int i = 0; i < checks.Count; i++)
        {
            CompiledWorkflowCheckItem item = checks[i];
            if (item.When is not null)
            {
                if (string.IsNullOrWhiteSpace(item.When))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "INVALID_WHEN_EXPRESSION",
                        $"步骤 '{ownerStepId}' 的 {fieldLabel}[{i}].when 表达式不能为空白。",
                        ownerStepId));
                }
                else
                {
                    bool isReviewIndependenceCheck = item.Kind == WorkflowCheckKind.ReviewerIndependent;
                    ValidateWhenExpressionTokens(
                        graph,
                        ownerStep,
                        ownerStepId,
                        item.When,
                        $"{fieldLabel}[{i}].when",
                        allowRunRound: !isReviewIndependenceCheck,
                        diagnostics);
                }
            }
            if (!string.IsNullOrWhiteSpace(item.PathScope)
                && item.PathScope is not ("storage" or "workspace" or "auto"))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_CHECK_PATH_SCOPE",
                    $"步骤 '{ownerStepId}' 的 {fieldLabel}[{i}].pathScope '{item.PathScope}' 无效，允许值：storage, workspace, auto。",
                    ownerStepId));
            }

            if (item.MinBytes.HasValue && item.MinBytes.Value < 0)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_CHECK_MIN_BYTES",
                    $"步骤 '{ownerStepId}' 的 {fieldLabel}[{i}].minBytes 不能为负数。",
                    ownerStepId));
            }

            if (item.MaxBytes.HasValue)
            {
                if (item.MaxBytes.Value < 0 || item.MaxBytes.Value > WorkflowLimits.MaxCheckArtifactBytes)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "INVALID_CHECK_MAX_BYTES",
                        $"步骤 '{ownerStepId}' 的 {fieldLabel}[{i}].maxBytes 必须在 0..{WorkflowLimits.MaxCheckArtifactBytes} 之间。",
                        ownerStepId));
                }
                else if (item.MinBytes.HasValue && item.MinBytes.Value > item.MaxBytes.Value)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "INVALID_CHECK_BYTE_RANGE",
                        $"步骤 '{ownerStepId}' 的 {fieldLabel}[{i}] 中 minBytes（{item.MinBytes.Value}）不能大于 maxBytes（{item.MaxBytes.Value}）。",
                        ownerStepId));
                }
            }

            if (item.MaxBlockingFindings.HasValue && item.MaxBlockingFindings.Value < 0)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_CHECK_MAX_BLOCKING_FINDINGS",
                    $"步骤 '{ownerStepId}' 的 {fieldLabel}[{i}].maxBlockingFindings 不能为负数。",
                    ownerStepId));
            }

            if (!string.IsNullOrWhiteSpace(item.RequireCandidateMatchMode)
                && !WorkflowTemplateRenderer.ContainsTemplateToken(item.RequireCandidateMatchMode)
                && item.RequireCandidateMatchMode.Trim().ToLowerInvariant() is not ("true" or "false" or "auto"))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_CHECK_CANDIDATE_MATCH_MODE",
                    $"步骤 '{ownerStepId}' 的 {fieldLabel}[{i}].requireCandidateMatchMode 值 '{item.RequireCandidateMatchMode}' 无效，允许值：true, false, auto。",
                    ownerStepId));
            }

            if (!string.IsNullOrWhiteSpace(item.ContainsRegex))
            {
                try
                {
                    _ = new Regex(item.ContainsRegex, RegexOptions.CultureInvariant | RegexOptions.Multiline, TimeSpan.FromMilliseconds(250));
                }
                catch (ArgumentException ex)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "INVALID_CHECK_REGEX",
                        $"步骤 '{ownerStepId}' 的 {fieldLabel}[{i}].containsRegex 正则表达式非法：{ex.Message}",
                        ownerStepId));
                }
            }

            if (!string.IsNullOrWhiteSpace(item.NotContainsRegex))
            {
                try
                {
                    _ = new Regex(item.NotContainsRegex, RegexOptions.CultureInvariant | RegexOptions.Multiline, TimeSpan.FromMilliseconds(250));
                }
                catch (ArgumentException ex)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "INVALID_CHECK_REGEX",
                        $"步骤 '{ownerStepId}' 的 {fieldLabel}[{i}].notContainsRegex 正则表达式非法：{ex.Message}",
                        ownerStepId));
                }
            }

            switch (item.Kind)
            {
                case WorkflowCheckKind.ArtifactExists:
                    if (string.IsNullOrWhiteSpace(item.ArtifactPath))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "CHECK_ARTIFACT_PATH_REQUIRED",
                            $"步骤 '{ownerStepId}' 的 {fieldLabel}[{i}]（artifact_exists）必须提供 artifactPath。",
                            ownerStepId));
                    }
                    break;

                case WorkflowCheckKind.Expression:
                    if (string.IsNullOrWhiteSpace(item.Expression))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "CHECK_EXPRESSION_REQUIRED",
                            $"步骤 '{ownerStepId}' 的 {fieldLabel}[{i}]（expression）必须提供 expression。",
                            ownerStepId));
                    }
                    break;

                case WorkflowCheckKind.ReviewerIndependent:
                    if (!string.IsNullOrWhiteSpace(item.AgainstStepId) && !validStepAndBranchIds.Contains(item.AgainstStepId))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "CHECK_UNKNOWN_AGAINST_STEP",
                            $"步骤 '{ownerStepId}' 的 {fieldLabel}[{i}]（reviewer_independent）引用的 againstStepId '{item.AgainstStepId}' 不存在。",
                            ownerStepId));
                    }
                    foreach (string refStepId in item.StepIds)
                    {
                        if (!string.IsNullOrWhiteSpace(refStepId) && !validStepAndBranchIds.Contains(refStepId))
                        {
                            diagnostics.Add(new WorkflowDiagnostic(
                                "CHECK_UNKNOWN_REVIEWER_STEP",
                                $"步骤 '{ownerStepId}' 的 {fieldLabel}[{i}]（reviewer_independent）引用的 stepIds 成员 '{refStepId}' 不存在。",
                                ownerStepId));
                        }
                    }
                    break;
            }
        }
    }

    private static void ValidateVerifyStep(
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        HashSet<string> validStepAndBranchIds,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (!step.VerifyMode.HasValue)
        {
            diagnostics.Add(new WorkflowDiagnostic("VERIFY_MODE_REQUIRED", $"verify 步骤 '{step.Id}' 缺少 mode。", step.Id));
            return;
        }

        if (step.VerifyMode == WorkflowVerifyMode.Command)
        {
            bool hasCommand = !string.IsNullOrWhiteSpace(step.Command);
            bool hasExecutable = !string.IsNullOrWhiteSpace(step.Executable);

            if (!hasCommand && !hasExecutable)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "VERIFY_COMMAND_EMPTY",
                    $"verify(mode: command) 步骤 '{step.Id}' 必须提供静态 command 或无 Shell executable。",
                    step.Id));
            }
            else if (hasCommand && hasExecutable)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "VERIFY_COMMAND_AMBIGUOUS",
                    $"verify(mode: command) 步骤 '{step.Id}' 不能同时声明 command 与 executable。",
                    step.Id));
            }

            if (hasCommand && step.Args.Count > 0)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "VERIFY_COMMAND_ARGS_CONFLICT",
                    $"verify(mode: command) 步骤 '{step.Id}' 使用 command 时不应同时声明 args（args 仅配合 executable 使用）。",
                    step.Id));
            }

            if (WorkflowTemplateRenderer.ContainsTemplateToken(step.Command))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "VERIFY_COMMAND_INTERPOLATION_FORBIDDEN",
                    $"verify(mode: command) 步骤 '{step.Id}' 的 command 严禁包含任何 '{{{{...}}}}' 模板插值。",
                    step.Id));
            }

            if (WorkflowTemplateRenderer.ContainsTemplateToken(step.Executable))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "VERIFY_COMMAND_INTERPOLATION_FORBIDDEN",
                    $"verify(mode: command) 步骤 '{step.Id}' 的 executable 严禁包含任何 '{{{{...}}}}' 模板插值。",
                    step.Id));
            }

            if (WorkflowTemplateRenderer.ContainsTemplateToken(step.WorkingDirectory))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "VERIFY_COMMAND_INTERPOLATION_FORBIDDEN",
                    $"verify(mode: command) 步骤 '{step.Id}' 的 workingDirectory 严禁包含任何 '{{{{...}}}}' 模板插值。",
                    step.Id));
            }

            for (int i = 0; i < step.Args.Count; i++)
            {
                if (WorkflowTemplateRenderer.ContainsTemplateToken(step.Args[i]))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "VERIFY_COMMAND_INTERPOLATION_FORBIDDEN",
                        $"verify(mode: command) 步骤 '{step.Id}' 的 args[{i}] 严禁包含任何 '{{{{...}}}}' 模板插值。",
                        step.Id));
                }
            }
        }
        else if (step.VerifyMode == WorkflowVerifyMode.Check)
        {
            bool hasLegacyCheck = step.Check is not null
                && (!string.IsNullOrWhiteSpace(step.Check.ArtifactPath)
                    || !string.IsNullOrWhiteSpace(step.Check.Expression)
                    || !string.IsNullOrWhiteSpace(step.Check.VerdictField)
                    || step.Check.RequireCleanCandidate
                    || step.Check.RequireCandidateMatch);
            bool hasComposableChecks = step.Checks.Count > 0;

            if (!hasLegacyCheck && !hasComposableChecks)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "VERIFY_CHECK_SPEC_REQUIRED",
                    $"verify(mode: check) 步骤 '{step.Id}' 必须配置 check 规则或 checks[] 列表（至少一项）。",
                    step.Id));
            }

            if (hasComposableChecks)
            {
                ValidateCheckItems(graph, step, step.Id, step.Checks, validStepAndBranchIds, diagnostics, "checks");
            }
        }
        else if (step.VerifyMode == WorkflowVerifyMode.CheckPreset)
        {
            if (string.IsNullOrWhiteSpace(step.CheckPreset))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "VERIFY_CHECK_PRESET_REQUIRED",
                    $"verify(mode: check_preset) 步骤 '{step.Id}' 必须提供 checkPreset 预设名（静态名或 '{{{{inputs.*}}}}'）。",
                    step.Id));
            }
            else
            {
                string trimmedPreset = step.CheckPreset.Trim();
                if (WorkflowTemplateRenderer.ContainsTemplateToken(trimmedPreset))
                {
                    IReadOnlyList<WorkflowTemplateToken> presetTokens = WorkflowTemplateRenderer.ExtractTokens(trimmedPreset);
                    if (presetTokens.Count == 0 || WorkflowTemplateRenderer.HasUnmatchedCloseDelimiter(trimmedPreset))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "TEMPLATE_UNMATCHED_CLOSE",
                            $"步骤 '{step.Id}' 的 checkPreset 存在未配对的闭合模板分隔符 '}}}}'。",
                            step.Id));
                    }

                    foreach (WorkflowTemplateToken token in presetTokens)
                    {
                        if (!token.IsClosed)
                        {
                            diagnostics.Add(new WorkflowDiagnostic(
                                "TEMPLATE_UNCLOSED",
                                $"步骤 '{step.Id}' 的 checkPreset 存在未闭合的模板占位符。",
                                step.Id));
                            continue;
                        }

                        if (string.IsNullOrWhiteSpace(token.Expression))
                        {
                            diagnostics.Add(new WorkflowDiagnostic(
                                "TEMPLATE_EMPTY",
                                $"步骤 '{step.Id}' 的 checkPreset 存在空的模板占位符。",
                                step.Id));
                            continue;
                        }

                        if (token.Expression.StartsWith("steps.", StringComparison.Ordinal))
                        {
                            diagnostics.Add(new WorkflowDiagnostic(
                                "CHECK_PRESET_STEP_TEMPLATE_FORBIDDEN",
                                $"步骤 '{step.Id}' 的 checkPreset 严禁引用 '{{{{{token.Expression}}}}}'。",
                                step.Id));
                            continue;
                        }

                        if (!token.Expression.StartsWith("inputs.", StringComparison.Ordinal))
                        {
                            diagnostics.Add(new WorkflowDiagnostic(
                                "CHECK_PRESET_TEMPLATE_UNSUPPORTED_VARIABLE",
                                $"步骤 '{step.Id}' 的 checkPreset 仅允许静态预设名或 '{{{{inputs.*}}}}'，不支持 '{{{{{token.Expression}}}}}'。",
                                step.Id));
                            continue;
                        }

                        string inputKey = token.Expression["inputs.".Length..];
                        if (HasTransitiveStepReferenceInSubflowInputs(graph, step, inputKey))
                        {
                            diagnostics.Add(new WorkflowDiagnostic(
                                "CHECK_PRESET_STEP_TEMPLATE_FORBIDDEN",
                                $"步骤 '{step.Id}' 的 checkPreset 引用的输入参数 'inputs.{inputKey}' 经子流程 with 间接绑定了 '{{{{steps.*}}}}'，禁止动态输出切换校验预设。",
                                step.Id));
                        }
                    }
                }
                else if (!ValidCheckPresetNameRegex().IsMatch(trimmedPreset))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "INVALID_CHECK_PRESET_NAME",
                        $"步骤 '{step.Id}' 的 checkPreset '{trimmedPreset}' 格式非法（仅允许字母、数字、连字符、下划线、点号与冒号，长度 1-64）。",
                        step.Id));
                }
            }

            if (!string.IsNullOrWhiteSpace(step.Command)
                || !string.IsNullOrWhiteSpace(step.Executable)
                || step.Args.Count > 0
                || !string.IsNullOrWhiteSpace(step.WorkingDirectory))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "VERIFY_CHECK_PRESET_INLINE_COMMAND_FORBIDDEN",
                    $"verify(mode: check_preset) 步骤 '{step.Id}' 严禁内联声明 command / executable / args / workingDirectory（必须引用主仓管理员白名单 CheckPresets）。",
                    step.Id));
            }
        }
    }

    private static void ValidateReachabilityAndTermination(
        CompiledWorkflowGraph graph,
        Dictionary<string, CompiledWorkflowStep> stepMap,
        List<WorkflowDiagnostic> diagnostics)
    {
        HashSet<string> visited = new(StringComparer.Ordinal);
        Queue<string> queue = new();
        visited.Add(graph.EntryStepId);
        queue.Enqueue(graph.EntryStepId);

        if (!string.IsNullOrWhiteSpace(graph.Budgets?.OnBudgetExceeded)
            && stepMap.ContainsKey(graph.Budgets.OnBudgetExceeded)
            && visited.Add(graph.Budgets.OnBudgetExceeded))
        {
            queue.Enqueue(graph.Budgets.OnBudgetExceeded);
        }

        while (queue.Count > 0)
        {
            string currentId = queue.Dequeue();
            if (!stepMap.TryGetValue(currentId, out CompiledWorkflowStep? current))
            {
                continue;
            }

            foreach (CompiledWorkflowEdge edge in current.OutgoingEdges)
            {
                if (stepMap.ContainsKey(edge.ToStepId) && visited.Add(edge.ToStepId))
                {
                    queue.Enqueue(edge.ToStepId);
                }
            }
        }

        foreach (CompiledWorkflowStep step in graph.Steps)
        {
            if (!visited.Contains(step.Id))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "UNREACHABLE_STEP",
                    $"步骤 '{step.Id}' 从入口 '{graph.EntryStepId}' 不可达。",
                    step.Id));
            }
        }

        if (graph.Kind == WorkflowKind.Workflow)
        {
            bool hasReachableDeliver = graph.Steps.Any(s => s.Kind == WorkflowStepKind.Deliver && visited.Contains(s.Id));
            if (!hasReachableDeliver)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "DELIVER_STEP_REQUIRED",
                    "顶层 workflow 必须至少包含一个可达的 deliver 步骤作为合法正常终结节点。"));
            }
        }
    }

    private static void ValidateDecisionIncomingEdges(
        CompiledWorkflowGraph graph,
        Dictionary<string, CompiledWorkflowStep> stepMap,
        List<WorkflowDiagnostic> diagnostics)
    {
        Dictionary<string, List<CompiledWorkflowStep>> incomingSources = new(StringComparer.Ordinal);
        foreach (CompiledWorkflowStep step in graph.Steps)
        {
            foreach (CompiledWorkflowEdge edge in step.OutgoingEdges)
            {
                if (!stepMap.ContainsKey(edge.ToStepId))
                {
                    continue;
                }

                if (!incomingSources.TryGetValue(edge.ToStepId, out List<CompiledWorkflowStep>? list))
                {
                    list = [];
                    incomingSources[edge.ToStepId] = list;
                }

                list.Add(step);
            }
        }

        foreach (CompiledWorkflowStep step in graph.Steps)
        {
            if (step.Kind != WorkflowStepKind.Decision)
            {
                continue;
            }

            if (string.Equals(step.Id, graph.EntryStepId, StringComparison.Ordinal))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "DECISION_CANNOT_BE_ENTRY",
                    $"decision 步骤 '{step.Id}' 不能作为流程入口（全部入边必须来自 verify 或 agent(evidenceKind: review)）。",
                    step.Id));
            }

            if (!incomingSources.TryGetValue(step.Id, out List<CompiledWorkflowStep>? sources) || sources.Count == 0)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "DECISION_REQUIRES_EVIDENCE_PREDECESSOR",
                    $"decision 步骤 '{step.Id}' 缺少来自 verify 或 agent(evidenceKind: review) 的入边。",
                    step.Id));
                continue;
            }

            foreach (CompiledWorkflowStep source in sources)
            {
                bool isValidPredecessor = source.Kind == WorkflowStepKind.Verify
                    || (source.Kind == WorkflowStepKind.Agent && source.EvidenceKind == WorkflowEvidenceKind.Review)
                    || (source.Kind == WorkflowStepKind.Parallel
                        && source.ParallelBranches.Count > 0
                        && source.ParallelBranches.All(b => b.EvidenceKind == WorkflowEvidenceKind.Review));
                if (!isValidPredecessor)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "DECISION_INVALID_INCOMING_EDGE",
                        $"decision 步骤 '{step.Id}' 存在非法入边：来自步骤 '{source.Id}'（类型 {source.Kind}，evidenceKind={source.EvidenceKind}）。decision 全部入边须来自 verify、agent(evidenceKind: review) 或全 review 分支的 parallel。",
                        step.Id));
                }
                else if (source.OutgoingEdges.Any(e => e.Kind == WorkflowEdgeKind.Skip && string.Equals(e.ToStepId, step.Id, StringComparison.Ordinal)))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "DECISION_SKIPPABLE_PREDECESSOR_FORBIDDEN",
                        $"decision 步骤 '{step.Id}' 的前驱步骤 '{source.Id}' 配置了 when 条件跳过，跳过后无法提供审查证据，禁止直连 decision。",
                        step.Id));
                }
            }
        }
    }

    private static void ValidateSubflowDomainLoopClosure(
        CompiledWorkflowGraph graph,
        Dictionary<string, CompiledWorkflowStep> stepMap,
        List<WorkflowDiagnostic> diagnostics)
    {
        foreach (CompiledWorkflowStep step in graph.Steps)
        {
            if (string.IsNullOrEmpty(step.SubflowDomainId))
            {
                continue;
            }

            foreach (CompiledWorkflowEdge edge in step.OutgoingEdges)
            {
                if (!edge.IsBoundedLoopEdge)
                {
                    continue;
                }

                if (edge.CrossesSubflowExit)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "BOUNDED_LOOP_CROSSES_SUBFLOW_EXIT",
                        $"子流程域 '{step.SubflowDomainId}' 内的有界循环出边 '{step.Id} -> {edge.ToStepId}'（{edge.Kind}）严禁指向 subflow 出口，必须闭合在同域 '{step.SubflowDomainId}' 内。",
                        step.Id));
                    continue;
                }

                if (WorkflowTargets.IsBuiltinTerminal(edge.ToStepId) || edge.ToStepId.StartsWith("$exit:", StringComparison.Ordinal))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "BOUNDED_LOOP_EXITS_DOMAIN",
                        $"子流程域 '{step.SubflowDomainId}' 内的有界循环出边 '{step.Id} -> {edge.ToStepId}' 必须闭合在同域 '{step.SubflowDomainId}' 内。",
                        step.Id));
                    continue;
                }

                if (stepMap.TryGetValue(edge.ToStepId, out CompiledWorkflowStep? targetStep)
                    && !IsInsideDomain(targetStep, step.SubflowDomainId))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "BOUNDED_LOOP_EXITS_DOMAIN",
                        $"子流程域 '{step.SubflowDomainId}' 内的有界循环出边 '{step.Id} -> {edge.ToStepId}' 越出了所属子流程域。",
                        step.Id));
                }
            }
        }
    }

    private static bool IsInsideDomain(CompiledWorkflowStep targetStep, string domainId)
    {
        if (string.Equals(targetStep.SubflowDomainId, domainId, StringComparison.Ordinal))
        {
            return true;
        }

        return targetStep.SubflowStack.Any(d => string.Equals(d, domainId, StringComparison.Ordinal));
    }

    private static void ValidateUnboundedSubgraphIsDag(
        CompiledWorkflowGraph graph,
        Dictionary<string, CompiledWorkflowStep> stepMap,
        List<WorkflowDiagnostic> diagnostics)
    {
        Dictionary<string, int> inDegree = new(StringComparer.Ordinal);
        Dictionary<string, List<string>> adjacency = new(StringComparer.Ordinal);

        foreach (CompiledWorkflowStep step in graph.Steps)
        {
            inDegree[step.Id] = 0;
            adjacency[step.Id] = [];
        }

        // Build G_unbounded: include ALL edges EXCEPT explicitly bounded loop edges
        // (i.e., loop edges on steps with valid finite maxIterations 1..50 AND valid onMaxIterations).
        // NOTE: onMaxIterations edges and subflow exit edges STAY in G_unbounded!
        foreach (CompiledWorkflowStep step in graph.Steps)
        {
            foreach (CompiledWorkflowEdge edge in step.OutgoingEdges)
            {
                if (edge.IsBoundedLoopEdge)
                {
                    continue;
                }

                if (!stepMap.ContainsKey(edge.ToStepId))
                {
                    continue;
                }

                adjacency[step.Id].Add(edge.ToStepId);
                inDegree[edge.ToStepId]++;
            }
        }

        Queue<string> zeroInDegree = new();
        foreach ((string stepId, int deg) in inDegree)
        {
            if (deg == 0)
            {
                zeroInDegree.Enqueue(stepId);
            }
        }

        int visitedCount = 0;
        while (zeroInDegree.Count > 0)
        {
            string u = zeroInDegree.Dequeue();
            visitedCount++;

            foreach (string v in adjacency[u])
            {
                inDegree[v]--;
                if (inDegree[v] == 0)
                {
                    zeroInDegree.Enqueue(v);
                }
            }
        }

        if (visitedCount < graph.Steps.Count)
        {
            List<string> cycleNodes = inDegree
                .Where(kv => kv.Value > 0)
                .Select(kv => kv.Key)
                .OrderBy(id => id, StringComparer.Ordinal)
                .ToList();
            diagnostics.Add(new WorkflowDiagnostic(
                "UNBOUNDED_CYCLE_DETECTED",
                $"无界子图 G_unbounded 存在未声明合法有界循环（maxIterations + onMaxIterations）的环路，涉及步骤：{string.Join(", ", cycleNodes)}。",
                cycleNodes.FirstOrDefault()));
        }
    }

    private static void ValidatePostVerificationDeliveryReachability(
        CompiledWorkflowGraph graph,
        Dictionary<string, CompiledWorkflowStep> stepMap,
        List<WorkflowDiagnostic> diagnostics)
    {
        static bool IsCodeVerifyStep(CompiledWorkflowStep s) =>
            s.Kind == WorkflowStepKind.Verify
            && s.VerifyMode is WorkflowVerifyMode.TestQueue or WorkflowVerifyMode.Command or WorkflowVerifyMode.CheckPreset;

        static bool IsCodeDeliverStep(CompiledWorkflowStep s) =>
            (s.Kind == WorkflowStepKind.Deliver
                && s.DeliverMode is WorkflowDeliverMode.Auto or WorkflowDeliverMode.MergeQueue or WorkflowDeliverMode.BranchOnly)
            || s.Kind == WorkflowStepKind.Publish;

        // If the graph has no code-delivery deliver steps, nothing to violate
        if (!graph.Steps.Any(IsCodeDeliverStep))
        {
            return;
        }

        // Check every failure edge: verify.onFail, decision(role: fail), deliver.onMergeFail,
        // and onMaxIterations on any step that has such a failure loop edge.
        foreach (CompiledWorkflowStep sourceStep in graph.Steps)
        {
            bool stepHasFailureLoop = sourceStep.OutgoingEdges.Any(e =>
                e.Kind == WorkflowEdgeKind.OnFail
                || e.Kind == WorkflowEdgeKind.OnReject
                || e.Kind == WorkflowEdgeKind.OnMergeFail
                || (e.Kind == WorkflowEdgeKind.DecisionBranch && e.DecisionRole == WorkflowDecisionRole.Fail));

            foreach (CompiledWorkflowEdge edge in sourceStep.OutgoingEdges)
            {
                bool isFailureEdge = edge.Kind == WorkflowEdgeKind.OnFail
                    || edge.Kind == WorkflowEdgeKind.OnReject
                    || edge.Kind == WorkflowEdgeKind.OnMergeFail
                    || (edge.Kind == WorkflowEdgeKind.DecisionBranch && edge.DecisionRole == WorkflowDecisionRole.Fail)
                    || (stepHasFailureLoop && edge.Kind == WorkflowEdgeKind.OnMaxIterations);
                if (!isFailureEdge)
                {
                    continue;
                }

                if (!stepMap.TryGetValue(edge.ToStepId, out CompiledWorkflowStep? startNode))
                {
                    continue;
                }

                // BFS/DFS from startNode without traversing past any code-verification step verify(test_queue | command)
                HashSet<string> visited = new(StringComparer.Ordinal);
                Queue<CompiledWorkflowStep> queue = new();
                if (!IsCodeVerifyStep(startNode))
                {
                    visited.Add(startNode.Id);
                    queue.Enqueue(startNode);
                }

                while (queue.Count > 0)
                {
                    CompiledWorkflowStep current = queue.Dequeue();
                    if (IsCodeDeliverStep(current))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "DELIVER_WITHOUT_REVERIFICATION",
                            $"失败恢复边 '{sourceStep.Id} --({edge.Kind})--> {startNode.Id}' 存在未重新经过代码验证节点 verify(test_queue|command|check_preset) 即直达代码交付节点 '{current.Id}' 的路径。",
                            sourceStep.Id));
                        break;
                    }

                    foreach (CompiledWorkflowEdge nextEdge in current.OutgoingEdges)
                    {
                        if (!stepMap.TryGetValue(nextEdge.ToStepId, out CompiledWorkflowStep? nextStep))
                        {
                            continue;
                        }

                        if (IsCodeVerifyStep(nextStep))
                        {
                            // Passing through a code verification node satisfies the re-verification barrier!
                            continue;
                        }

                        if (visited.Add(nextStep.Id))
                        {
                            queue.Enqueue(nextStep);
                        }
                    }
                }
            }
        }
        // Also treat budgets.onBudgetExceeded as a failure interruption edge:
        // it must not bypass code verification to reach a code-delivery step!
        if (!string.IsNullOrWhiteSpace(graph.Budgets?.OnBudgetExceeded)
            && stepMap.TryGetValue(graph.Budgets.OnBudgetExceeded, out CompiledWorkflowStep? budgetTarget)
            && !IsCodeVerifyStep(budgetTarget))
        {
            HashSet<string> visited = new(StringComparer.Ordinal) { budgetTarget.Id };
            Queue<CompiledWorkflowStep> queue = new();
            queue.Enqueue(budgetTarget);

            while (queue.Count > 0)
            {
                CompiledWorkflowStep current = queue.Dequeue();
                if (IsCodeDeliverStep(current))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "DELIVER_WITHOUT_REVERIFICATION",
                        $"预算超限中断边 'budgets.onBudgetExceeded --> {budgetTarget.Id}' 存在未重新经过代码验证节点 verify(test_queue|command|check_preset) 即直达代码交付节点 '{current.Id}' 的路径。",
                        budgetTarget.Id));
                    break;
                }

                foreach (CompiledWorkflowEdge nextEdge in current.OutgoingEdges)
                {
                    if (!stepMap.TryGetValue(nextEdge.ToStepId, out CompiledWorkflowStep? nextStep)
                        || IsCodeVerifyStep(nextStep))
                    {
                        continue;
                    }

                    if (visited.Add(nextStep.Id))
                    {
                        queue.Enqueue(nextStep);
                    }
                }
            }
        }
    }

    private static void ValidatePostApprovalVerifyOnFailLoopRisk(
        CompiledWorkflowGraph graph,
        Dictionary<string, CompiledWorkflowStep> stepMap,
        List<WorkflowDiagnostic> diagnostics)
    {
        HashSet<(string ApprovalId, string VerifyId)> reported = [];

        foreach (CompiledWorkflowStep approval in graph.Steps)
        {
            if (approval.Kind != WorkflowStepKind.Approval || string.IsNullOrWhiteSpace(approval.OnApprove))
            {
                continue;
            }

            Queue<string> postApprovalQueue = new();
            HashSet<string> postApprovalVisited = new(StringComparer.Ordinal);
            if (stepMap.ContainsKey(approval.OnApprove) && postApprovalVisited.Add(approval.OnApprove))
            {
                postApprovalQueue.Enqueue(approval.OnApprove);
            }

            while (postApprovalQueue.Count > 0)
            {
                string candidateId = postApprovalQueue.Dequeue();
                if (!stepMap.TryGetValue(candidateId, out CompiledWorkflowStep? candidate))
                {
                    continue;
                }

                if (candidate.Kind == WorkflowStepKind.Verify && candidate.VerifyMode == WorkflowVerifyMode.TestQueue)
                {
                    if (!string.IsNullOrWhiteSpace(candidate.OnFail)
                        && CanVerifyOnFailReachApproval(candidate, approval.Id, stepMap)
                        && reported.Add((approval.Id, candidate.Id)))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "POST_APPROVAL_VERIFY_ONFAIL_LOOP_RISK",
                            $"审批步骤 '{approval.Id}' 的 onApprove 指向托管测试验证步骤 '{candidate.Id}'，但 '{candidate.Id}.onFail'（-> '{candidate.OnFail}'）可回环到达审批步骤 '{approval.Id}'，测试失败或抖动时将误触发二次人工审批。建议改用专用修复步骤 `fix_tests_after_waiver`（修复后直接 next 回到 '{candidate.Id}'，如 `confirm_tests_after_waiver`），避免绕回 '{approval.Id}'。",
                            candidate.Id,
                            IsWarning: true));
                    }

                    continue;
                }

                // 仅穿透 approval 后的轻量非写代码门禁（如 verify(check/command/check_preset)、decision、publish），
                // 遇到写代码 agent / parallel / 其他 approval / deliver 即停止，避免误报常规方案审批 -> implement -> verify 拓扑。
                if (candidate.Kind is WorkflowStepKind.Agent or WorkflowStepKind.Parallel or WorkflowStepKind.Approval or WorkflowStepKind.Deliver)
                {
                    continue;
                }

                foreach (CompiledWorkflowEdge edge in candidate.OutgoingEdges)
                {
                    if (edge.Kind is WorkflowEdgeKind.OnFail or WorkflowEdgeKind.OnReject or WorkflowEdgeKind.OnMaxIterations or WorkflowEdgeKind.OnMergeFail)
                    {
                        continue;
                    }

                    if (stepMap.ContainsKey(edge.ToStepId) && postApprovalVisited.Add(edge.ToStepId))
                    {
                        postApprovalQueue.Enqueue(edge.ToStepId);
                    }
                }
            }
        }
    }

    private static bool CanVerifyOnFailReachApproval(
        CompiledWorkflowStep verifyStep,
        string approvalStepId,
        Dictionary<string, CompiledWorkflowStep> stepMap)
    {
        if (string.IsNullOrWhiteSpace(verifyStep.OnFail) || !stepMap.ContainsKey(verifyStep.OnFail))
        {
            return false;
        }

        if (string.Equals(verifyStep.OnFail, approvalStepId, StringComparison.Ordinal))
        {
            return true;
        }

        Queue<string> queue = new();
        HashSet<string> visited = new(StringComparer.Ordinal) { verifyStep.Id };
        if (visited.Add(verifyStep.OnFail))
        {
            queue.Enqueue(verifyStep.OnFail);
        }

        while (queue.Count > 0)
        {
            string currentId = queue.Dequeue();
            if (string.Equals(currentId, approvalStepId, StringComparison.Ordinal))
            {
                return true;
            }

            if (!stepMap.TryGetValue(currentId, out CompiledWorkflowStep? current))
            {
                continue;
            }

            if (current.Kind == WorkflowStepKind.Deliver)
            {
                continue;
            }

            foreach (CompiledWorkflowEdge edge in current.OutgoingEdges)
            {
                if (string.Equals(edge.ToStepId, approvalStepId, StringComparison.Ordinal))
                {
                    return true;
                }

                // 若 onFail 路径直接闭环回到 verifyStep 本身，说明失败修复已收敛于该验证步，不再穿过 onPass 向外扩散。
                if (string.Equals(edge.ToStepId, verifyStep.Id, StringComparison.Ordinal))
                {
                    continue;
                }

                if (stepMap.ContainsKey(edge.ToStepId) && visited.Add(edge.ToStepId))
                {
                    queue.Enqueue(edge.ToStepId);
                }
            }
        }

        return false;
    }

    private static bool IsValidGraphTarget(
        string targetId,
        CompiledWorkflowGraph graph,
        Dictionary<string, CompiledWorkflowStep> stepMap)
    {
        if (WorkflowTargets.IsBuiltinTerminal(targetId))
        {
            return true;
        }

        if (stepMap.ContainsKey(targetId))
        {
            return true;
        }

        if (graph.Kind == WorkflowKind.Subflow && targetId.StartsWith("$exit:", StringComparison.Ordinal))
        {
            string exitName = targetId["$exit:".Length..];
            return graph.Exits.Contains(exitName, StringComparer.Ordinal);
        }

        return false;
    }

    private static void ValidateCompiledStepTemplateReferences(
        CompiledWorkflowGraph graph,
        HashSet<string> validStepAndBranchIds,
        List<WorkflowDiagnostic> diagnostics)
    {
        void InspectTemplate(string? template, string ownerStepId)
        {
            if (string.IsNullOrEmpty(template))
            {
                return;
            }

            foreach (WorkflowTemplateToken token in WorkflowTemplateRenderer.ExtractTokens(template))
            {
                if (!token.IsClosed || !token.Expression.StartsWith("steps.", StringComparison.Ordinal))
                {
                    continue;
                }

                string remainder = token.Expression["steps.".Length..];
                int dotIndex = remainder.IndexOf('.');
                if (dotIndex <= 0 || dotIndex >= remainder.Length - 1)
                {
                    continue;
                }

                string refStepId = remainder[..dotIndex];
                if (!validStepAndBranchIds.Contains(refStepId))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "TEMPLATE_UNKNOWN_COMPILED_STEP",
                        $"步骤 '{ownerStepId}' 引用的模板变量 '{{{{{token.Expression}}}}}' 指向不存在的展平步骤或并行分支 '{refStepId}'。",
                        ownerStepId));
                }
            }
        }

        foreach (CompiledWorkflowStep step in graph.Steps)
        {
            InspectTemplate(step.Prompt, step.Id);
            InspectTemplate(step.VerifyPreset, step.Id);
            InspectTemplate(step.TestTarget, step.Id);
            InspectTemplate(step.Filter, step.Id);
            InspectTemplate(step.SummaryTemplate, step.Id);
            InspectTemplate(step.WalkthroughPath, step.Id);
            InspectTemplate(step.GovernanceBridgeEnabled, step.Id);
            InspectTemplate(step.CheckpointLabel, step.Id);
            InspectTemplate(step.Knowledge?.Query, step.Id);
            InspectTemplate(step.Knowledge?.Category, step.Id);
            foreach (WorkflowArtifactSpec output in step.Outputs)
            {
                InspectTemplate(output.Path, step.Id);
            }
            foreach (string artifactPath in step.ArtifactPaths)
            {
                InspectTemplate(artifactPath, step.Id);
            }
            if (step.Check is not null)
            {
                InspectTemplate(step.Check.ArtifactPath, step.Id);
                InspectTemplate(step.Check.Expression, step.Id);
            }
            foreach (CompiledWorkflowCheckItem checkItem in step.Checks)
            {
                InspectTemplate(checkItem.ArtifactPath, step.Id);
                InspectTemplate(checkItem.Expression, step.Id);
                InspectTemplate(checkItem.VerifyPreset, step.Id);
            }
            if (step.ExitConditions is not null)
            {
                foreach (CompiledWorkflowCheckItem exitItem in step.ExitConditions.Checks)
                {
                    InspectTemplate(exitItem.ArtifactPath, step.Id);
                    InspectTemplate(exitItem.Expression, step.Id);
                    InspectTemplate(exitItem.VerifyPreset, step.Id);
                }
            }
            foreach (CompiledWorkflowParallelBranch branch in step.ParallelBranches)
            {
                InspectTemplate(branch.Prompt, branch.CompiledBranchId);
                InspectTemplate(branch.GovernanceBridgeEnabled, branch.CompiledBranchId);
                InspectTemplate(branch.Knowledge?.Query, branch.CompiledBranchId);
                InspectTemplate(branch.Knowledge?.Category, branch.CompiledBranchId);
                foreach (WorkflowArtifactSpec output in branch.Outputs)
                {
                    InspectTemplate(output.Path, branch.CompiledBranchId);
                }
                if (branch.ExitConditions is not null)
                {
                    foreach (CompiledWorkflowCheckItem exitItem in branch.ExitConditions.Checks)
                    {
                        InspectTemplate(exitItem.ArtifactPath, branch.CompiledBranchId);
                        InspectTemplate(exitItem.Expression, branch.CompiledBranchId);
                        InspectTemplate(exitItem.VerifyPreset, branch.CompiledBranchId);
                    }
                }
            }
        }

        foreach (CompiledSubflowDomain domain in graph.SubflowDomains.Values)
        {
            foreach (string bindingExpr in domain.InputBindings.Values)
            {
                InspectTemplate(bindingExpr, domain.DomainId);
            }
        }
    }

    private static void ValidateStepRoutingConfigs(
        CompiledWorkflowGraph graph,
        List<WorkflowDiagnostic> diagnostics)
    {
        foreach (CompiledWorkflowStep step in graph.Steps)
        {
            if (step.Adapter is not null)
            {
                ValidateRoutingValue(graph, step, step.Adapter, isAdapter: true, diagnostics);
            }

            if (step.Model is not null)
            {
                ValidateRoutingValue(graph, step, step.Model, isAdapter: false, diagnostics);
            }

            foreach (CompiledWorkflowParallelBranch branch in step.ParallelBranches)
            {
                CompiledWorkflowStep synthetic = branch.ToSyntheticAgentStep(step.Next);
                if (branch.Adapter is not null)
                {
                    ValidateRoutingValue(graph, synthetic, branch.Adapter, isAdapter: true, diagnostics);
                }

                if (branch.Model is not null)
                {
                    ValidateRoutingValue(graph, synthetic, branch.Model, isAdapter: false, diagnostics);
                }
            }
        }
    }

    private static void ValidateRoutingValue(
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        string rawValue,
        bool isAdapter,
        List<WorkflowDiagnostic> diagnostics)
    {
        string fieldName = isAdapter ? "adapter" : "model";
        string invalidCode = isAdapter ? "INVALID_STEP_ADAPTER" : "INVALID_STEP_MODEL";

        if (string.IsNullOrWhiteSpace(rawValue))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                invalidCode,
                $"步骤 '{step.Id}' 的 {fieldName} 不能为空白。",
                step.Id));
            return;
        }

        string trimmed = rawValue.Trim();
        if (WorkflowTemplateRenderer.ContainsTemplateToken(trimmed))
        {
            IReadOnlyList<WorkflowTemplateToken> tokens = WorkflowTemplateRenderer.ExtractTokens(trimmed);
            if (tokens.Count == 0 || WorkflowTemplateRenderer.HasUnmatchedCloseDelimiter(trimmed))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "TEMPLATE_UNMATCHED_CLOSE",
                    $"步骤 '{step.Id}' 的 {fieldName} 存在未配对的闭合模板分隔符 '}}}}'。",
                    step.Id));
            }

            foreach (WorkflowTemplateToken token in tokens)
            {
                if (!token.IsClosed)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "TEMPLATE_UNCLOSED",
                        $"步骤 '{step.Id}' 的 {fieldName} 存在未闭合的模板占位符。",
                        step.Id));
                    continue;
                }

                if (string.IsNullOrWhiteSpace(token.Expression))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "TEMPLATE_EMPTY",
                        $"步骤 '{step.Id}' 的 {fieldName} 存在空的模板占位符。",
                        step.Id));
                    continue;
                }

                if (token.Expression.StartsWith("steps.", StringComparison.Ordinal))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "ROUTING_STEP_TEMPLATE_FORBIDDEN",
                        $"步骤 '{step.Id}' 的 {fieldName} 严禁引用 '{{{{{token.Expression}}}}}'。",
                        step.Id));
                    continue;
                }

                if (!token.Expression.StartsWith("inputs.", StringComparison.Ordinal))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "ROUTING_TEMPLATE_UNSUPPORTED_VARIABLE",
                        $"步骤 '{step.Id}' 的 {fieldName} 仅允许使用 '{{{{inputs.*}}}}' 参数化模板，不支持 '{{{{{token.Expression}}}}}'。",
                        step.Id));
                    continue;
                }

                // 跨子流程 with 透传防劫持校验：若上游通过 with 将 {{steps.*}} 传入子流程用于 adapter/model，静态拦截
                string inputKey = token.Expression["inputs.".Length..];
                if (HasTransitiveStepReferenceInSubflowInputs(graph, step, inputKey))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "ROUTING_STEP_TEMPLATE_FORBIDDEN",
                        $"步骤 '{step.Id}' 的 {fieldName} 引用的输入参数 'inputs.{inputKey}' 经子流程 with 间接绑定了 '{{{{steps.*}}}}'，禁止动态输出劫持路由。",
                        step.Id));
                }
            }

            return;
        }

        if (isAdapter)
        {
            if (!ValidAdapterNameRegex().IsMatch(trimmed))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    invalidCode,
                    $"步骤 '{step.Id}' 的 adapter '{trimmed}' 格式非法（仅允许字母、数字、连字符与下划线，长度 2-48 且须以字母或数字开头）。",
                    step.Id));
                return;
            }

            if (step.Kind is WorkflowStepKind.Agent or WorkflowStepKind.Decision
                && !KnownBuiltInAdapters.Contains(trimmed))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "UNKNOWN_STEP_ADAPTER",
                    $"步骤 '{step.Id}' 指定了非内置适配器 '{trimmed}'（若是动态注册的远程插件适配器如 dsh 请忽略，否则请检查名称拼写）。",
                    step.Id,
                    IsWarning: true));
            }
        }
        else
        {
            if (!ValidModelNameRegex().IsMatch(trimmed)
                || trimmed.Contains("//", StringComparison.Ordinal)
                || trimmed.EndsWith('/'))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    invalidCode,
                    $"步骤 '{step.Id}' 的 model '{trimmed}' 格式非法（禁止空白、控制字符、非法路径或命令行开关前缀）。",
                    step.Id));
            }
        }
    }

    private static void ValidateStepWhenConfig(
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (string.IsNullOrWhiteSpace(step.When))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_WHEN_EXPRESSION",
                $"步骤 '{step.Id}' 的 when 表达式不能为空白。",
                step.Id));
            return;
        }

        bool isGovernanceOrReviewStep = step.Kind == WorkflowStepKind.Approval
            || step.EvidenceKind == WorkflowEvidenceKind.Review
            || step.GovernanceBridge is WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit;
        ValidateWhenExpressionTokens(
            graph,
            step,
            step.Id,
            step.When,
            "when",
            allowRunRound: !isGovernanceOrReviewStep,
            diagnostics);
    }

    private static void ValidateWhenExpressionTokens(
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        string ownerId,
        string rawWhen,
        string fieldName,
        bool allowRunRound,
        List<WorkflowDiagnostic> diagnostics)
    {
        string trimmed = rawWhen.Trim();
        IReadOnlyList<WorkflowTemplateToken> tokens = WorkflowTemplateRenderer.ExtractTokens(trimmed);
        if (WorkflowTemplateRenderer.ContainsTemplateToken(trimmed)
            && (tokens.Count == 0 || WorkflowTemplateRenderer.HasUnmatchedCloseDelimiter(trimmed)))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "TEMPLATE_UNMATCHED_CLOSE",
                $"步骤 '{ownerId}' 的 {fieldName} 表达式存在未配对的闭合模板分隔符 '}}}}'。",
                ownerId));
        }

        foreach (WorkflowTemplateToken token in tokens)
        {
            if (!token.IsClosed)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "TEMPLATE_UNCLOSED",
                    $"步骤 '{ownerId}' 的 {fieldName} 表达式存在未闭合的模板占位符。",
                    ownerId));
                continue;
            }

            if (string.IsNullOrWhiteSpace(token.Expression))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "TEMPLATE_EMPTY",
                    $"步骤 '{ownerId}' 的 {fieldName} 表达式存在空的模板占位符。",
                    ownerId));
                continue;
            }

            if (token.Expression.StartsWith("steps.", StringComparison.Ordinal))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "WHEN_STEP_TEMPLATE_FORBIDDEN",
                    $"步骤 '{ownerId}' 的 {fieldName} 表达式严禁引用 '{{{{{token.Expression}}}}}'。",
                    ownerId));
                continue;
            }

            if (string.Equals(token.Expression, "run.round", StringComparison.Ordinal))
            {
                if (!allowRunRound)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "WHEN_RUN_ROUND_GOVERNANCE_FORBIDDEN",
                        $"步骤 '{ownerId}' 属于审批或独立评审治理节点，其 {fieldName} 表达式严禁引用 '{{{{run.round}}}}'，防止在后续轮次绕过强制审批或评审。",
                        ownerId));
                }
                continue;
            }

            if (!token.Expression.StartsWith("inputs.", StringComparison.Ordinal))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "WHEN_TEMPLATE_UNSUPPORTED_VARIABLE",
                    $"步骤 '{ownerId}' 的 {fieldName} 表达式仅允许 '{{{{inputs.*}}}}' 或只读整型 '{{{{run.round}}}}' 变量，不支持 '{{{{{token.Expression}}}}}'。",
                    ownerId));
                continue;
            }

            string inputKey = token.Expression["inputs.".Length..];
            if (HasTransitiveStepReferenceInSubflowInputs(graph, step, inputKey))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "WHEN_STEP_TEMPLATE_FORBIDDEN",
                    $"步骤 '{ownerId}' 的 {fieldName} 表达式引用的输入参数 'inputs.{inputKey}' 经子流程 with 间接绑定了 '{{{{steps.*}}}}'，禁止动态输出绕过条件门禁。",
                    ownerId));
            }
        }
    }

    private static void ValidateStepBranchConfig(
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        string? rawBranch,
        string fieldName,
        bool allowTaskVariables,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (string.IsNullOrWhiteSpace(rawBranch))
        {
            return;
        }

        string trimmed = rawBranch.Trim();
        if (WorkflowTemplateRenderer.ContainsTemplateToken(trimmed))
        {
            IReadOnlyList<WorkflowTemplateToken> branchTokens = WorkflowTemplateRenderer.ExtractTokens(trimmed);
            if (branchTokens.Count == 0 || WorkflowTemplateRenderer.HasUnmatchedCloseDelimiter(trimmed))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "TEMPLATE_UNMATCHED_CLOSE",
                    $"步骤 '{step.Id}' 的 {fieldName} 存在未配对的闭合模板分隔符 '}}}}'。",
                    step.Id));
            }

            foreach (WorkflowTemplateToken token in branchTokens)
            {
                if (!token.IsClosed)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "TEMPLATE_UNCLOSED",
                        $"步骤 '{step.Id}' 的 {fieldName} 存在未闭合的模板占位符。",
                        step.Id));
                    continue;
                }

                if (string.IsNullOrWhiteSpace(token.Expression))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "TEMPLATE_EMPTY",
                        $"步骤 '{step.Id}' 的 {fieldName} 存在空的模板占位符。",
                        step.Id));
                    continue;
                }

                if (token.Expression.StartsWith("steps.", StringComparison.Ordinal))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "BRANCH_STEP_TEMPLATE_FORBIDDEN",
                        $"步骤 '{step.Id}' 的 {fieldName} 严禁引用 '{{{{{token.Expression}}}}}'。",
                        step.Id));
                    continue;
                }

                if (token.Expression.StartsWith("inputs.", StringComparison.Ordinal))
                {
                    string inputKey = token.Expression["inputs.".Length..];
                    if (HasTransitiveStepReferenceInSubflowInputs(graph, step, inputKey))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "BRANCH_STEP_TEMPLATE_FORBIDDEN",
                            $"步骤 '{step.Id}' 的 {fieldName} 引用的输入参数 'inputs.{inputKey}' 经子流程 with 间接绑定了 '{{{{steps.*}}}}'，禁止动态输出劫持分支。",
                            step.Id));
                    }
                    continue;
                }

                if (allowTaskVariables && token.Expression is "task.branch" or "task.id")
                {
                    continue;
                }

                diagnostics.Add(new WorkflowDiagnostic(
                    "BRANCH_TEMPLATE_UNSUPPORTED_VARIABLE",
                    $"步骤 '{step.Id}' 的 {fieldName} 不支持变量 '{{{{{token.Expression}}}}}'。",
                    step.Id));
            }

            return;
        }

        if (!VcsBranchRefValidator.IsValidBranchName(trimmed, out string? refError))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_BRANCH_REF",
                $"步骤 '{step.Id}' 的 {fieldName} '{trimmed}' 格式非法：{refError}",
                step.Id));
        }
    }

    private static bool HasTransitiveStepReferenceInSubflowInputs(
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        string inputKey)
    {
        if (step.SubflowStack.Count == 0 || string.IsNullOrWhiteSpace(inputKey))
        {
            return false;
        }

        HashSet<string> trackedKeys = new(StringComparer.Ordinal) { inputKey };
        for (int i = step.SubflowStack.Count - 1; i >= 0; i--)
        {
            string domainId = step.SubflowStack[i];
            if (!graph.SubflowDomains.TryGetValue(domainId, out CompiledSubflowDomain? domain))
            {
                break;
            }

            HashSet<string> nextKeys = new(StringComparer.Ordinal);
            foreach (string key in trackedKeys)
            {
                if (!domain.InputBindings.TryGetValue(key, out string? expr) || string.IsNullOrEmpty(expr))
                {
                    continue;
                }

                foreach (WorkflowTemplateToken token in WorkflowTemplateRenderer.ExtractTokens(expr))
                {
                    if (!token.IsClosed)
                    {
                        continue;
                    }

                    if (token.Expression.StartsWith("steps.", StringComparison.Ordinal))
                    {
                        return true;
                    }

                    if (token.Expression.StartsWith("inputs.", StringComparison.Ordinal))
                    {
                        string parentKey = token.Expression["inputs.".Length..];
                        if (!string.IsNullOrWhiteSpace(parentKey))
                        {
                            nextKeys.Add(parentKey);
                        }
                    }
                }
            }

            if (nextKeys.Count == 0)
            {
                break;
            }

            trackedKeys = nextKeys;
        }

        return false;
    }

    private static void ValidateSessionSlotIsolation(
        CompiledWorkflowGraph graph,
        Dictionary<string, CompiledWorkflowStep> stepMap,
        List<WorkflowDiagnostic> diagnostics)
    {
        // 收集所有被 reviewer_independent.StepIds 引用的独立评审步骤/分支
        HashSet<string> multiReviewerStepIds = new(StringComparer.Ordinal);
        void CollectReviewerIds(IReadOnlyList<CompiledWorkflowCheckItem>? checks)
        {
            if (checks is null)
            {
                return;
            }

            foreach (CompiledWorkflowCheckItem item in checks)
            {
                if (item.Kind == WorkflowCheckKind.ReviewerIndependent && item.StepIds.Count > 0)
                {
                    foreach (string revId in item.StepIds)
                    {
                        if (!string.IsNullOrWhiteSpace(revId))
                        {
                            multiReviewerStepIds.Add(revId);
                        }
                    }
                }
            }
        }

        foreach (CompiledWorkflowStep step in graph.Steps)
        {
            CollectReviewerIds(step.Checks);
            CollectReviewerIds(step.ExitConditions?.Checks);
            foreach (CompiledWorkflowParallelBranch branch in step.ParallelBranches)
            {
                CollectReviewerIds(branch.ExitConditions?.Checks);
            }
        }

        // 精准收集独立评审角色槽位（仅限 ReadOnly + Review 或被 reviewer_independent.StepIds 显式引用）
        // 不误杀 quick-bugfix/self_review（isolated）与 parent-wrapup-audit/record_audit_consensus
        List<(string SlotKey, string StepId)> reviewRoleSlots = [];
        Dictionary<string, string> authorRoleSlots = new(StringComparer.OrdinalIgnoreCase);
        Dictionary<string, (List<string> ReadOnlySteps, List<string> IsolatedSteps)> slotWorkspaceGroups =
            new(StringComparer.OrdinalIgnoreCase);

        void TrackSlotWorkspace(string slotKey, string stepId, WorkflowWorkspaceMode workspace, WorkflowSessionMode session)
        {
            // 注意：即使显式声明 session: fresh，只要同时配置了 sessionKey，运行期仍会写入对应槽位；
            // 因此显式 sessionKey 步骤均须纳入读写乒乓校验。
            _ = session;
            if (workspace is not (WorkflowWorkspaceMode.ReadOnly or WorkflowWorkspaceMode.Isolated))
            {
                return;
            }

            if (!slotWorkspaceGroups.TryGetValue(slotKey, out (List<string> ReadOnlySteps, List<string> IsolatedSteps) group))
            {
                group = ([], []);
                slotWorkspaceGroups[slotKey] = group;
            }

            if (workspace == WorkflowWorkspaceMode.ReadOnly)
            {
                group.ReadOnlySteps.Add(stepId);
            }
            else
            {
                group.IsolatedSteps.Add(stepId);
            }
        }

        foreach (CompiledWorkflowStep step in graph.Steps)
        {
            if (!string.IsNullOrWhiteSpace(step.SessionKey))
            {
                string key = step.SessionKey.Trim();
                bool isIndependentReviewer =
                    (step.Workspace == WorkflowWorkspaceMode.ReadOnly
                        && (step.EvidenceKind == WorkflowEvidenceKind.Review
                            || step.GovernanceBridge is WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit))
                    || multiReviewerStepIds.Contains(step.Id);
                bool isAuthorRole =
                    step.Workspace == WorkflowWorkspaceMode.Isolated
                    || step.EvidenceKind is WorkflowEvidenceKind.Code or WorkflowEvidenceKind.Plan;

                if (isIndependentReviewer)
                {
                    reviewRoleSlots.Add((key, step.Id));
                }

                if (isAuthorRole && !authorRoleSlots.ContainsKey(key))
                {
                    authorRoleSlots[key] = step.Id;
                }

                if (step.Kind is WorkflowStepKind.Agent or WorkflowStepKind.Decision)
                {
                    TrackSlotWorkspace(key, step.Id, step.Workspace, step.Session);
                }
            }

            foreach (CompiledWorkflowParallelBranch branch in step.ParallelBranches)
            {
                if (string.IsNullOrWhiteSpace(branch.SessionKey))
                {
                    continue;
                }

                string key = branch.SessionKey.Trim();
                bool isIndependentReviewer =
                    (branch.Workspace == WorkflowWorkspaceMode.ReadOnly && branch.EvidenceKind == WorkflowEvidenceKind.Review)
                    || multiReviewerStepIds.Contains(branch.CompiledBranchId);
                if (isIndependentReviewer)
                {
                    reviewRoleSlots.Add((key, branch.CompiledBranchId));
                }

                TrackSlotWorkspace(key, step.Id, branch.Workspace, branch.Session);
            }
        }

        foreach ((string slotKey, string reviewStepId) in reviewRoleSlots)
        {
            if (authorRoleSlots.TryGetValue(slotKey, out string? authorStepId))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "REVIEW_SLOT_SHARES_AUTHOR_KEY",
                    $"独立评审步骤 '{reviewStepId}' 声明的 sessionKey '{slotKey}' 与作者/写入步骤 '{authorStepId}' 冲突，违反独立评审隔离约束。",
                    reviewStepId));
            }
        }

        // 检测同一轮环路内 read_only 与 isolated 步骤共用同一 sessionKey（乒乓覆写风险告警）
        foreach ((string slotKey, (List<string> readOnlySteps, List<string> isolatedSteps)) in slotWorkspaceGroups)
        {
            if (readOnlySteps.Count == 0 || isolatedSteps.Count == 0)
            {
                continue;
            }

            HashSet<string> isolatedSet = new(isolatedSteps, StringComparer.Ordinal);
            HashSet<string> readOnlySet = new(readOnlySteps, StringComparer.Ordinal);

            // 计算所有可从任一 isolated 步骤不跨轮（!StartsNewRound）到达的节点
            HashSet<string> reachableFromIsolated = CollectIntraRoundReachable(isolatedSteps, stepMap);
            HashSet<string> reportedReadOnlySteps = new(StringComparer.Ordinal);

            foreach (string roStepId in readOnlySteps)
            {
                if (!reachableFromIsolated.Contains(roStepId) || !reportedReadOnlySteps.Add(roStepId))
                {
                    continue;
                }

                // 若该 read_only 步骤也可在不跨轮的路径上回达任一共享同 slotKey 的 isolated 步骤，则存在环路乒乓风险
                HashSet<string> reachableFromRo = CollectIntraRoundReachable([roStepId], stepMap);
                string? targetIsoStepId = isolatedSet.FirstOrDefault(reachableFromRo.Contains);
                if (targetIsoStepId is not null)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "SESSION_SLOT_WORKSPACE_MODE_PINGPONG",
                        $"步骤 '{roStepId}'（workspace: read_only）与可写步骤 '{targetIsoStepId}'（workspace: isolated）在同一循环内共用了 sessionKey '{slotKey}'；读写模式切换无法复用同一会话（运行期将自动隔离至只读伴生槽 '{slotKey}::readonly' 防覆写），建议为只读步骤显式分配独立 sessionKey。",
                        roStepId,
                        IsWarning: true));
                }
            }
        }
    }

    private static HashSet<string> CollectIntraRoundReachable(
        IEnumerable<string> startStepIds,
        Dictionary<string, CompiledWorkflowStep> stepMap)
    {
        HashSet<string> visited = new(StringComparer.Ordinal);
        Queue<string> queue = new();

        foreach (string startId in startStepIds)
        {
            if (!stepMap.TryGetValue(startId, out CompiledWorkflowStep? startStep))
            {
                continue;
            }

            foreach (CompiledWorkflowEdge edge in startStep.OutgoingEdges)
            {
                if (!edge.StartsNewRound
                    && stepMap.ContainsKey(edge.ToStepId)
                    && visited.Add(edge.ToStepId))
                {
                    queue.Enqueue(edge.ToStepId);
                }
            }
        }

        while (queue.Count > 0)
        {
            string currentId = queue.Dequeue();
            if (!stepMap.TryGetValue(currentId, out CompiledWorkflowStep? current))
            {
                continue;
            }

            foreach (CompiledWorkflowEdge edge in current.OutgoingEdges)
            {
                if (!edge.StartsNewRound
                    && stepMap.ContainsKey(edge.ToStepId)
                    && visited.Add(edge.ToStepId))
                {
                    queue.Enqueue(edge.ToStepId);
                }
            }
        }

        return visited;
    }

    private static void ValidateBrickMetadata(
        CompiledWorkflowGraph graph,
        List<WorkflowDiagnostic> diagnostics)
    {
        WorkflowBrickMetadata? brick = graph.Brick;
        if (brick is null)
        {
            return;
        }

        if (brick.Enabled && graph.Kind != WorkflowKind.Subflow)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "BRICK_MUST_BE_SUBFLOW",
                $"声明 brick 元数据的定义 '{graph.WorkflowId}' 必须是 kind: subflow。"));
        }

        foreach (string lockedInput in brick.LockedInputs)
        {
            if (string.IsNullOrWhiteSpace(lockedInput) || !graph.Inputs.ContainsKey(lockedInput))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "BRICK_LOCKED_INPUT_UNKNOWN",
                    $"Brick '{graph.WorkflowId}' 的 lockedInputs 引用了未声明参数 '{lockedInput}'。"));
            }
        }

        HashSet<string> exitSet = new(graph.Exits, StringComparer.Ordinal);
        foreach ((string exitName, string target) in brick.DefaultExitMap)
        {
            if (!exitSet.Contains(exitName))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "BRICK_DEFAULT_EXIT_UNKNOWN",
                    $"Brick '{graph.WorkflowId}' 的 defaultExitMap 引用了未声明出口 '{exitName}'。"));
            }

            if (string.IsNullOrWhiteSpace(target)
                || (!string.Equals(target, "$next", StringComparison.Ordinal)
                    && !WorkflowTargets.IsBuiltinTerminal(target)))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "BRICK_DEFAULT_EXIT_TARGET_INVALID",
                    $"Brick '{graph.WorkflowId}' 的 defaultExitMap['{exitName}'] 目标 '{target}' 无效（仅允许 $next / $escalate / $fail）。"));
            }
        }
    }
}
