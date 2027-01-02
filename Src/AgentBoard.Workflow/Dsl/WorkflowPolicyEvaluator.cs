using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Services;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Workflow.Dsl;

/// <summary>
/// L4 三阶段 Fail-Closed 治理不变量评估器：
/// 1) 严格确定性能力推导（严禁轻信 YAML 声称的 code_verify / independent_review，禁止 check_preset 冒充与孤立 agent(review)）；
/// 2) 修正写节点集合 W = { s | s.Kind ∈ {Agent, Decision} ∧ (s.Workspace != ReadOnly ∨ s.EvidenceKind == Code) }（含并行分支防线）；
/// 3) 完整控制流图（含 Skip 与 OnBudgetExceeded）Post-Last-Write 边能力支配校验（W 非空时 deliver(complete) 亦纳入交付终结集 D）；
/// 4) 面向 B1-4 的单调热插桩校验 ValidateMonotonicSplice(oldGraph, mutatedGraph, policy)；
/// 5) 面向 Stage 3 的真实 6-VCS changedPaths 与最终 CandidateFingerprint 步骤账本终验。
/// </summary>
public static class WorkflowPolicyEvaluator
{
    private static readonly HashSet<string> NonPassingSubflowExits = new(StringComparer.OrdinalIgnoreCase)
    {
        "fail",
        "failed",
        "escalate",
        "escalated",
        "reject",
        "rejected",
        "regressed",
        "error",
        "abort",
        "aborted",
        "cancelled",
        "canceled"
    };

    private static readonly HashSet<string> WeakenedLockedInputValues = new(StringComparer.OrdinalIgnoreCase)
    {
        "false",
        "0",
        "no",
        "off",
        "none",
        "skip",
        "docs-only",
        "disabled"
    };

    private readonly record struct CfgEdge(
        string FromStepId,
        string ToStepId,
        WorkflowEdgeKind Kind,
        bool CrossesSubflowExit = false,
        string? SourceSubflowExit = null);

    /// <summary>
    /// 按当前阶段解析所有命中的 WorkflowPolicyRule 并合并为有效不变量集合。
    /// </summary>
    public static EffectiveWorkflowPolicy ResolveEffectivePolicy(WorkflowPolicyContext context)
    {
        ArgumentNullException.ThrowIfNull(context);
        ArgumentNullException.ThrowIfNull(context.Config);

        List<WorkflowPolicyRule> rules = context.Config.WorkflowPolicies ?? [];
        if (rules.Count == 0)
        {
            return EmptyEffectivePolicy();
        }

        HashSet<string> taskTagSet = new(
            (context.TaskTags ?? []).Where(t => !string.IsNullOrWhiteSpace(t)).Select(t => t.Trim()),
            StringComparer.OrdinalIgnoreCase);

        bool isDeliveryStage = context.Stage == WorkflowPolicyEvaluationStage.Delivery;
        List<string> normalizedChangedPaths = isDeliveryStage
            ? NormalizePaths(context.ChangedPaths)
            : [];
        bool isDocsOnlyDelivery = isDeliveryStage
            && normalizedChangedPaths.Count > 0
            && AreAllNonCodeDocPaths(normalizedChangedPaths, context.Config.NonCodeDocPatterns);

        bool isWorstCaseScope = !isDeliveryStage
            && (context.Config.ScopeEnforcement == Enum_ScopeEnforcementMode.WarnOnly
                || context.AllowedScopes is null
                || context.AllowedScopes.Count == 0);

        List<WorkflowPolicyRule> matchedRules = [];
        HashSet<string> requiredCaps = new(StringComparer.OrdinalIgnoreCase);
        bool forbidVerifyFilter = false;
        bool forbidSkipPreset = false;
        bool forbidAutoImplementDowngrade = false;
        bool enforceNewTestAntiCheat = false;
        string? highestReviewTier = null;
        int highestReviewTierRank = 0;
        bool usedWorstCaseUnion = false;

        foreach (WorkflowPolicyRule rule in rules)
        {
            if (rule is null || !rule.Enabled)
            {
                continue;
            }

            WorkflowPolicyMatch match = rule.Match ?? new WorkflowPolicyMatch();

            // 1) Tag 过滤（若规则声明了 tags，则工单必须命中至少一个 tag）
            List<string> ruleTags = (match.Tags ?? [])
                .Where(t => !string.IsNullOrWhiteSpace(t))
                .Select(t => t.Trim())
                .ToList();
            if (ruleTags.Count > 0 && !ruleTags.Any(taskTagSet.Contains))
            {
                continue;
            }

            // 2) PathGlob 过滤 + ExcludeDocsOnlyAtDelivery（仅 Stage 3 交付期评估纯文档豁免）
            List<string> ruleGlobs = (match.PathGlobs ?? [])
                .Where(g => !string.IsNullOrWhiteSpace(g))
                .Select(g => g.Trim())
                .ToList();

            if (isDeliveryStage)
            {
                if (match.ExcludeDocsOnlyAtDelivery && isDocsOnlyDelivery)
                {
                    continue;
                }

                if (ruleGlobs.Count > 0)
                {
                    if (normalizedChangedPaths.Count == 0)
                    {
                        continue;
                    }

                    ScopePathMatcher.ScopeRuleSet globSet = ScopePathMatcher.Compile(ruleGlobs);
                    if (!normalizedChangedPaths.Any(globSet.IsMatch))
                    {
                        continue;
                    }
                }
            }
            else
            {
                // Stage 1 / Stage 2 / Splice：excludeDocsOnlyAtDelivery 永不豁免
                if (ruleGlobs.Count > 0)
                {
                    if (isWorstCaseScope)
                    {
                        usedWorstCaseUnion = true;
                    }
                    else if (!AnyScopeCouldIntersectAnyPolicyGlob(context.AllowedScopes!, ruleGlobs))
                    {
                        continue;
                    }
                }
            }

            matchedRules.Add(rule);

            if (rule.RequireCapabilities is { Count: > 0 })
            {
                foreach (string cap in rule.RequireCapabilities)
                {
                    if (!string.IsNullOrWhiteSpace(cap))
                    {
                        requiredCaps.Add(cap.Trim());
                    }
                }
            }

            forbidVerifyFilter |= rule.ForbidVerifyFilter;
            forbidSkipPreset |= rule.ForbidSkipPreset;
            forbidAutoImplementDowngrade |= rule.ForbidAutoImplementDowngrade;
            enforceNewTestAntiCheat |= rule.EnforceNewTestAntiCheat;

            if (!string.IsNullOrWhiteSpace(rule.MinReviewModelTier))
            {
                int rank = ResolveModelTierRank(rule.MinReviewModelTier, context.Config.UserModelTiers);
                if (rank > highestReviewTierRank)
                {
                    highestReviewTierRank = rank;
                    highestReviewTier = NormalizeTierLabel(rule.MinReviewModelTier);
                }
            }
        }

        return new EffectiveWorkflowPolicy(
            MatchedRules: matchedRules,
            RequiredCapabilities: requiredCaps,
            ForbidVerifyFilter: forbidVerifyFilter,
            ForbidSkipPreset: forbidSkipPreset,
            MinReviewModelTier: highestReviewTier,
            ForbidAutoImplementDowngrade: forbidAutoImplementDowngrade,
            EnforceNewTestAntiCheat: enforceNewTestAntiCheat,
            UsedWorstCaseScopeUnion: usedWorstCaseUnion);
    }

    /// <summary>
    /// 对编译后工作流图执行静态能力推导、完整 CFG Post-Last-Write 支配校验与策略合规检查。
    /// </summary>
    public static WorkflowPolicyEvaluationResult EvaluateGraph(
        CompiledWorkflowGraph graph,
        WorkflowPolicyContext context,
        EffectiveWorkflowPolicy? precomputedPolicy = null)
    {
        ArgumentNullException.ThrowIfNull(graph);
        ArgumentNullException.ThrowIfNull(context);

        EffectiveWorkflowPolicy effectivePolicy = precomputedPolicy ?? ResolveEffectivePolicy(context);
        Dictionary<string, CompiledWorkflowStep> stepMap = graph.Steps.ToDictionary(s => s.Id, StringComparer.Ordinal);
        Dictionary<string, string> rootInputs = BuildEffectiveRootInputs(graph, context.WorkflowInputs, context.TaskVerifyPreset);

        // 1) 构建完整 CFG（纳入全部 OutgoingEdges，含 Skip；并显式注入 OnBudgetExceeded 边）
        Dictionary<string, List<CfgEdge>> cfg = BuildCompleteCfg(graph, stepMap);

        // 2) 计算写节点集合 W 与交付终结集合 D
        HashSet<string> writeSteps = ComputeWriteStepIds(graph, rootInputs);
        HashSet<string> deliveryTerminals = ComputeDeliveryTerminalStepIds(graph, writeSteps);
        bool hasCodeDelivery = writeSteps.Count > 0
            || graph.Steps.Any(s =>
                (s.Kind == WorkflowStepKind.Deliver && s.DeliverMode is WorkflowDeliverMode.Auto or WorkflowDeliverMode.MergeQueue or WorkflowDeliverMode.BranchOnly)
                || s.Kind == WorkflowStepKind.Publish);

        // 3) 计算从 EntryStepId 在完整 CFG 下可达的节点集合
        HashSet<string> reachableFromEntry = ComputeReachableNodes(graph.EntryStepId, cfg);

        // 4) 确定 Post-Last-Write 起点集合 S0
        List<string> dominanceStarts = writeSteps.Count > 0
            ? writeSteps.Where(reachableFromEntry.Contains).OrderBy(id => id, StringComparer.Ordinal).ToList()
            : (stepMap.ContainsKey(graph.EntryStepId) ? [graph.EntryStepId] : []);

        // 5) 严格确定性边能力推导（记录显式违规，如 skip preset / filter / lockedInputs / minReviewModelTier）
        List<WorkflowPolicyViolation> structuralViolations = [];
        ValidateLockedInputs(graph, rootInputs, effectivePolicy, structuralViolations);

        Dictionary<CfgEdge, HashSet<string>> edgeCapabilities = DeriveEdgeCapabilities(
            graph,
            stepMap,
            cfg,
            writeSteps,
            deliveryTerminals,
            dominanceStarts,
            hasCodeDelivery,
            rootInputs,
            context,
            effectivePolicy,
            structuralViolations);

        // 6) 收集全部候选能力并按 Post-Last-Write 支配定理推导图真正保证的能力集合 DerivedCapabilities
        HashSet<string> candidateCaps = new(StringComparer.OrdinalIgnoreCase)
        {
            WorkflowPolicyCapabilities.CodeVerify,
            WorkflowPolicyCapabilities.IndependentReview
        };
        foreach (HashSet<string> caps in edgeCapabilities.Values)
        {
            foreach (string c in caps)
            {
                candidateCaps.Add(c);
            }
        }
        foreach (string req in effectivePolicy.RequiredCapabilities)
        {
            candidateCaps.Add(req);
        }

        bool hasReachableDelivery = dominanceStarts.Count > 0
            && deliveryTerminals.Any(reachableFromEntry.Contains);

        HashSet<string> derivedCapabilities = new(StringComparer.OrdinalIgnoreCase);
        Dictionary<string, List<string>> counterexamples = new(StringComparer.OrdinalIgnoreCase);
        HashSet<string> preImplDomainCapabilities = ComputePreImplDomainCapabilities(graph);

        foreach (string capability in candidateCaps)
        {
            if (!hasReachableDelivery)
            {
                // 若图中无可达交付终结节点，不凭空声称具备能力
                continue;
            }

            List<string>? counterexamplePath = preImplDomainCapabilities.Contains(capability)
                ? FindUncoveredEntryToDeliveryPath(
                    capability,
                    graph.EntryStepId,
                    deliveryTerminals,
                    cfg,
                    edgeCapabilities)
                : FindUncoveredPostLastWritePath(
                    capability,
                    dominanceStarts,
                    writeSteps,
                    deliveryTerminals,
                    cfg,
                    edgeCapabilities);

            if (counterexamplePath is null)
            {
                derivedCapabilities.Add(capability);
            }
            else
            {
                counterexamples[capability] = counterexamplePath;
            }
        }

        // 7) 聚合最终违规清单（仅当存在命中策略时拦截；无策略时仍返回准确 DerivedCapabilities 供单调 Splice 使用）
        List<WorkflowPolicyViolation> violations = [];
        List<string> missingCapabilities = [];

        if (effectivePolicy.HasActivePolicies)
        {
            violations.AddRange(structuralViolations);

            foreach (string requiredCap in effectivePolicy.RequiredCapabilities.OrderBy(c => c, StringComparer.OrdinalIgnoreCase))
            {
                if (derivedCapabilities.Contains(requiredCap))
                {
                    continue;
                }

                missingCapabilities.Add(requiredCap);
                string pathHint = counterexamples.TryGetValue(requiredCap, out List<string>? cex) && cex.Count > 0
                    ? $"存在绕过路径：{string.Join(" -> ", cex)}"
                    : "工作流未包含满足 Post-Last-Write 支配条件的受信任能力节点";
                violations.Add(new WorkflowPolicyViolation(
                    Code: "POLICY_MISSING_CAPABILITY",
                    Message: $"工作流 '{graph.WorkflowId}' 缺少策略必需能力 '{requiredCap}'（{pathHint}）。",
                    MissingCapability: requiredCap));
            }
        }

        return new WorkflowPolicyEvaluationResult(
            Passed: violations.Count == 0,
            EffectivePolicy: effectivePolicy,
            DerivedCapabilities: derivedCapabilities,
            MissingCapabilities: missingCapabilities,
            Violations: violations,
            WriteStepIds: writeSteps,
            DeliveryTerminalStepIds: deliveryTerminals);
    }

    /// <summary>
    /// Stage 1 / Stage 2 针对 AutoImplement 模式的策略校验：
    /// 若命中 forbidAutoImplementDowngrade 直接拦截；否则强制要求 RequireTestBeforeSubmit + IndependentDiffReview.Enabled 且不缺领域能力。
    /// </summary>
    public static WorkflowPolicyEvaluationResult EvaluateAutoImplement(
        WorkflowPolicyContext context,
        EffectiveWorkflowPolicy? precomputedPolicy = null)
    {
        ArgumentNullException.ThrowIfNull(context);
        EffectiveWorkflowPolicy effectivePolicy = precomputedPolicy ?? ResolveEffectivePolicy(context);

        HashSet<string> derived = new(StringComparer.OrdinalIgnoreCase);
        List<WorkflowPolicyViolation> violations = [];
        List<string> missingCapabilities = [];

        if (!effectivePolicy.HasActivePolicies)
        {
            return new WorkflowPolicyEvaluationResult(
                Passed: true,
                EffectivePolicy: effectivePolicy,
                DerivedCapabilities: derived,
                MissingCapabilities: missingCapabilities,
                Violations: violations,
                WriteStepIds: new HashSet<string>(StringComparer.Ordinal),
                DeliveryTerminalStepIds: new HashSet<string>(StringComparer.Ordinal));
        }

        if (effectivePolicy.ForbidAutoImplementDowngrade)
        {
            violations.Add(new WorkflowPolicyViolation(
                Code: "POLICY_AUTO_IMPLEMENT_FORBIDDEN",
                Message: "命中的工作流治理策略已开启 forbidAutoImplementDowngrade，禁止降级使用 AutoImplement 模式，请改用满足策略能力的 Workflow 或 Dynamic Recipe。"));
            missingCapabilities.AddRange(effectivePolicy.RequiredCapabilities.OrderBy(c => c, StringComparer.OrdinalIgnoreCase));
            return new WorkflowPolicyEvaluationResult(
                Passed: false,
                EffectivePolicy: effectivePolicy,
                DerivedCapabilities: derived,
                MissingCapabilities: missingCapabilities,
                Violations: violations,
                WriteStepIds: new HashSet<string>(StringComparer.Ordinal),
                DeliveryTerminalStepIds: new HashSet<string>(StringComparer.Ordinal));
        }

        bool isSkipPreset = IsSkipOrDocsOnlyPreset(context.TaskVerifyPreset);
        if (effectivePolicy.ForbidSkipPreset && isSkipPreset)
        {
            violations.Add(new WorkflowPolicyViolation(
                Code: "POLICY_SKIP_PRESET_FORBIDDEN",
                Message: $"命中的工作流治理策略禁止使用 '{context.TaskVerifyPreset}' 测试跳过预设。"));
        }

        // 未禁用降级时，AutoImplement 必须同时启用 RequireTestBeforeSubmit 与 IndependentDiffReview.Enabled
        if (!context.Config.RequireTestBeforeSubmit)
        {
            violations.Add(new WorkflowPolicyViolation(
                Code: "POLICY_AUTO_IMPLEMENT_REQUIRES_TEST",
                Message: "命中治理策略的 AutoImplement 工单强制要求仓库启用 RequireTestBeforeSubmit=true。",
                MissingCapability: WorkflowPolicyCapabilities.CodeVerify));
        }
        else if (!isSkipPreset)
        {
            derived.Add(WorkflowPolicyCapabilities.CodeVerify);
        }

        bool hasIndependentDiffReview = context.Config.IndependentDiffReview?.Enabled == true;
        if (!hasIndependentDiffReview)
        {
            violations.Add(new WorkflowPolicyViolation(
                Code: "POLICY_AUTO_IMPLEMENT_REQUIRES_INDEPENDENT_REVIEW",
                Message: "命中治理策略的 AutoImplement 工单强制要求仓库启用 IndependentDiffReview.Enabled=true。",
                MissingCapability: WorkflowPolicyCapabilities.IndependentReview));
        }
        else
        {
            if (!string.IsNullOrWhiteSpace(effectivePolicy.MinReviewModelTier))
            {
                string? configuredReviewModel = context.Config.IndependentDiffReview?.Model;
                if (!MeetsMinModelTier(configuredReviewModel, effectivePolicy.MinReviewModelTier, context.Config.UserModelTiers, context.DefaultModel))
                {
                    violations.Add(new WorkflowPolicyViolation(
                        Code: "POLICY_REVIEW_MODEL_TIER_TOO_LOW",
                        Message: $"AutoImplement 独立评审模型 '{configuredReviewModel ?? "(default)"}' 低于策略最低档位要求 '{effectivePolicy.MinReviewModelTier}'。",
                        MissingCapability: WorkflowPolicyCapabilities.IndependentReview));
                }
                else
                {
                    derived.Add(WorkflowPolicyCapabilities.IndependentReview);
                }
            }
            else
            {
                derived.Add(WorkflowPolicyCapabilities.IndependentReview);
            }
        }

        foreach (string reqCap in effectivePolicy.RequiredCapabilities.OrderBy(c => c, StringComparer.OrdinalIgnoreCase))
        {
            if (!derived.Contains(reqCap))
            {
                missingCapabilities.Add(reqCap);
                if (!violations.Any(v => string.Equals(v.MissingCapability, reqCap, StringComparison.OrdinalIgnoreCase)))
                {
                    violations.Add(new WorkflowPolicyViolation(
                        Code: "POLICY_MISSING_CAPABILITY",
                        Message: $"AutoImplement 模式无法提供策略必需能力 '{reqCap}'，请改用包含对应 Verified Brick 的 Workflow / Dynamic Recipe。",
                        MissingCapability: reqCap));
                }
            }
        }

        return new WorkflowPolicyEvaluationResult(
            Passed: violations.Count == 0,
            EffectivePolicy: effectivePolicy,
            DerivedCapabilities: derived,
            MissingCapabilities: missingCapabilities,
            Violations: violations,
            WriteStepIds: new HashSet<string>(StringComparer.Ordinal),
            DeliveryTerminalStepIds: new HashSet<string>(StringComparer.Ordinal));
    }

    /// <summary>
    /// 供 B1-4 Runtime Splice 调用的单调热插桩校验：
    /// 1) 严禁丢失原图已具备的任何派生能力（oldDerived ⊆ newDerived）；
    /// 2) 变更后的新图必须完整满足当前有效 Policy（含完整 Post-Last-Write 支配校验）。
    /// </summary>
    public static WorkflowMonotonicSpliceResult ValidateMonotonicSplice(
        CompiledWorkflowGraph oldGraph,
        CompiledWorkflowGraph mutatedGraph,
        WorkflowPolicyContext context,
        EffectiveWorkflowPolicy? precomputedPolicy = null)
    {
        ArgumentNullException.ThrowIfNull(oldGraph);
        ArgumentNullException.ThrowIfNull(mutatedGraph);
        ArgumentNullException.ThrowIfNull(context);

        WorkflowPolicyContext spliceContext = new()
        {
            Config = context.Config,
            Stage = WorkflowPolicyEvaluationStage.Splice,
            AllowedScopes = context.AllowedScopes,
            ChangedPaths = context.ChangedPaths,
            TaskTags = context.TaskTags,
            WorkflowInputs = context.WorkflowInputs,
            TaskVerifyPreset = context.TaskVerifyPreset,
            ExecutionMode = Enum_ExecutionMode.Workflow,
            DefaultModel = context.DefaultModel
        };

        EffectiveWorkflowPolicy effectivePolicy = precomputedPolicy ?? ResolveEffectivePolicy(spliceContext);
        WorkflowPolicyEvaluationResult oldEval = EvaluateGraph(oldGraph, spliceContext, effectivePolicy);
        WorkflowPolicyEvaluationResult newEval = EvaluateGraph(mutatedGraph, spliceContext, effectivePolicy);

        List<string> lostCapabilities = oldEval.DerivedCapabilities
            .Where(cap => !newEval.DerivedCapabilities.Contains(cap))
            .OrderBy(cap => cap, StringComparer.OrdinalIgnoreCase)
            .ToList();

        List<WorkflowPolicyViolation> violations = [];
        foreach (string lost in lostCapabilities)
        {
            violations.Add(new WorkflowPolicyViolation(
                Code: "POLICY_SPLICE_NON_MONOTONIC",
                Message: $"运行期热插桩违背单调加严不变量：插桩后丢失了原工作流已保证的能力 '{lost}'。",
                MissingCapability: lost));
        }

        violations.AddRange(newEval.Violations);

        return new WorkflowMonotonicSpliceResult(
            Passed: violations.Count == 0,
            EffectivePolicy: effectivePolicy,
            OldDerivedCapabilities: oldEval.DerivedCapabilities,
            NewDerivedCapabilities: newEval.DerivedCapabilities,
            LostCapabilities: lostCapabilities,
            MissingCapabilities: newEval.MissingCapabilities,
            Violations: violations);
    }

    /// <summary>
    /// Stage 3 交付期终验：基于 6-VCS 真实 changedPaths（此时评估 excludeDocsOnlyAtDelivery）与对应最终 CandidateFingerprint
    /// 的真实已通过步骤账本校验策略合规。
    /// </summary>
    public static WorkflowPolicyEvaluationResult EvaluateDeliveryLedger(
        WorkflowPolicyContext context,
        WorkflowDeliveryLedgerContext ledger)
    {
        ArgumentNullException.ThrowIfNull(context);
        ArgumentNullException.ThrowIfNull(ledger);

        WorkflowPolicyContext deliveryCtx = new()
        {
            Config = context.Config,
            Stage = WorkflowPolicyEvaluationStage.Delivery,
            AllowedScopes = context.AllowedScopes,
            ChangedPaths = context.ChangedPaths,
            TaskTags = context.TaskTags,
            WorkflowInputs = context.WorkflowInputs,
            TaskVerifyPreset = context.TaskVerifyPreset,
            ExecutionMode = context.ExecutionMode,
            DefaultModel = context.DefaultModel
        };

        EffectiveWorkflowPolicy effectivePolicy = ResolveEffectivePolicy(deliveryCtx);
        if (!effectivePolicy.HasActivePolicies)
        {
            return new WorkflowPolicyEvaluationResult(
                Passed: true,
                EffectivePolicy: effectivePolicy,
                DerivedCapabilities: new HashSet<string>(StringComparer.OrdinalIgnoreCase),
                MissingCapabilities: [],
                Violations: [],
                WriteStepIds: new HashSet<string>(StringComparer.Ordinal),
                DeliveryTerminalStepIds: new HashSet<string>(StringComparer.Ordinal));
        }

        if (deliveryCtx.ExecutionMode == Enum_ExecutionMode.AutoImplement)
        {
            return EvaluateAutoImplementDeliveryLedger(deliveryCtx, effectivePolicy, ledger);
        }

        if (ledger.Graph is null)
        {
            return new WorkflowPolicyEvaluationResult(
                Passed: false,
                EffectivePolicy: effectivePolicy,
                DerivedCapabilities: new HashSet<string>(StringComparer.OrdinalIgnoreCase),
                MissingCapabilities: effectivePolicy.RequiredCapabilities.OrderBy(c => c, StringComparer.OrdinalIgnoreCase).ToList(),
                Violations:
                [
                    new WorkflowPolicyViolation(
                        "POLICY_DELIVERY_GRAPH_MISSING",
                        "交付期策略终验失败（Fail-Closed）：未能加载工单的工作流编译图快照。")
                ],
                WriteStepIds: new HashSet<string>(StringComparer.Ordinal),
                DeliveryTerminalStepIds: new HashSet<string>(StringComparer.Ordinal));
        }

        CompiledWorkflowGraph graph = ledger.Graph;
        WorkflowPolicyEvaluationResult staticEval = EvaluateGraph(graph, deliveryCtx, effectivePolicy);
        List<WorkflowPolicyViolation> violations = [.. staticEval.Violations];
        HashSet<string> verifiedCapabilities = new(StringComparer.OrdinalIgnoreCase);

        bool hasRealChanges = NormalizePaths(deliveryCtx.ChangedPaths).Count > 0;
        string? finalFingerprint = string.IsNullOrWhiteSpace(ledger.FinalCandidateFingerprint)
            ? null
            : ledger.FinalCandidateFingerprint.Trim();

        if (hasRealChanges && string.IsNullOrWhiteSpace(finalFingerprint))
        {
            violations.Add(new WorkflowPolicyViolation(
                "POLICY_DELIVERY_FINGERPRINT_MISSING",
                "交付期策略终验失败（Fail-Closed）：存在实际代码改动但缺少最终 CandidateFingerprint。"));
        }
        else if (effectivePolicy.RequiredCapabilities.Count > 0)
        {
            Dictionary<string, CompiledWorkflowStep> stepMap = graph.Steps.ToDictionary(s => s.Id, StringComparer.Ordinal);
            Dictionary<string, string> rootInputs = BuildEffectiveRootInputs(graph, deliveryCtx.WorkflowInputs, deliveryCtx.TaskVerifyPreset);
            Dictionary<string, List<CfgEdge>> cfg = BuildCompleteCfg(graph, stepMap);
            HashSet<string> reachable = ComputeReachableNodes(graph.EntryStepId, cfg);
            List<string> starts = staticEval.WriteStepIds.Count > 0
                ? staticEval.WriteStepIds.Where(reachable.Contains).ToList()
                : (stepMap.ContainsKey(graph.EntryStepId) ? [graph.EntryStepId] : []);
            bool hasCodeDelivery = staticEval.WriteStepIds.Count > 0
                || graph.Steps.Any(s =>
                    (s.Kind == WorkflowStepKind.Deliver && s.DeliverMode is WorkflowDeliverMode.Auto or WorkflowDeliverMode.MergeQueue or WorkflowDeliverMode.BranchOnly)
                    || s.Kind == WorkflowStepKind.Publish);

            Dictionary<CfgEdge, HashSet<string>> edgeCaps = DeriveEdgeCapabilities(
                graph,
                stepMap,
                cfg,
                staticEval.WriteStepIds,
                staticEval.DeliveryTerminalStepIds,
                starts,
                hasCodeDelivery,
                rootInputs,
                deliveryCtx,
                effectivePolicy,
                []);

            List<WorkflowStepExecutionRecord> orderedExecs = (ledger.StepExecutions ?? [])
                .OrderBy(e => e.Sequence)
                .ToList();

            HashSet<string> preImplDomainCapabilities = ComputePreImplDomainCapabilities(graph);

            // 定位最后一次实际执行（非 Skipped）的写节点 Sequence
            int lastWriteSeq = 0;
            foreach (WorkflowStepExecutionRecord exec in orderedExecs)
            {
                if (exec.Status == WorkflowStepExecutionStatus.Skipped)
                {
                    continue;
                }

                if (staticEval.WriteStepIds.Contains(exec.StepId))
                {
                    lastWriteSeq = Math.Max(lastWriteSeq, exec.Sequence);
                }
            }

            foreach (WorkflowStepExecutionRecord exec in orderedExecs)
            {
                if (exec.Status != WorkflowStepExecutionStatus.Completed)
                {
                    continue;
                }

                if (!stepMap.TryGetValue(exec.StepId, out CompiledWorkflowStep? step))
                {
                    continue;
                }

                bool isAfterLastWrite = exec.Sequence > lastWriteSeq;
                bool matchesFinalFingerprint = string.IsNullOrWhiteSpace(finalFingerprint)
                    || string.Equals(exec.CandidateFingerprint?.Trim(), finalFingerprint, StringComparison.OrdinalIgnoreCase);

                // 核验该完成执行记录走过的真实出边是否授予对应能力
                foreach (KeyValuePair<CfgEdge, HashSet<string>> kv in edgeCaps)
                {
                    CfgEdge edge = kv.Key;
                    if (!string.Equals(edge.FromStepId, exec.StepId, StringComparison.Ordinal))
                    {
                        continue;
                    }

                    if (!ExecutionMatchesGrantedEdge(exec, edge))
                    {
                        continue;
                    }

                    foreach (string cap in kv.Value)
                    {
                        bool isPreImplCap = preImplDomainCapabilities.Contains(cap);
                        if (!isPreImplCap && (!isAfterLastWrite || !matchesFinalFingerprint))
                        {
                            continue;
                        }

                        if (string.Equals(cap, WorkflowPolicyCapabilities.IndependentReview, StringComparison.OrdinalIgnoreCase))
                        {
                            // 额外强验：上游确有对应同一 CandidateFingerprint 的真实已完成只读独立审查执行记录
                            if (!HasCompletedQualifyingReviewAfterWrite(graph, stepMap, step, orderedExecs, lastWriteSeq, finalFingerprint))
                            {
                                continue;
                            }
                        }

                        verifiedCapabilities.Add(cap);
                    }
                }
            }

            foreach (string requiredCap in effectivePolicy.RequiredCapabilities.OrderBy(c => c, StringComparer.OrdinalIgnoreCase))
            {
                if (!verifiedCapabilities.Contains(requiredCap))
                {
                    string message = preImplDomainCapabilities.Contains(requiredCap)
                        ? $"交付期账本终验失败：最终候选指纹 '{finalFingerprint ?? "-"}' 在交付前缺少真实已通过的 pre_impl 能力 '{requiredCap}' 步骤执行证据。"
                        : $"交付期账本终验失败：最终候选指纹 '{finalFingerprint ?? "-"}' 在最后一次代码写入（seq={lastWriteSeq}）之后缺少真实已通过的 '{requiredCap}' 步骤执行证据。";
                    violations.Add(new WorkflowPolicyViolation(
                        Code: "POLICY_DELIVERY_EVIDENCE_MISSING",
                        Message: message,
                        MissingCapability: requiredCap));
                }
            }
        }

        List<string> missingCaps = effectivePolicy.RequiredCapabilities
            .Where(c => !verifiedCapabilities.Contains(c))
            .OrderBy(c => c, StringComparer.OrdinalIgnoreCase)
            .ToList();

        return new WorkflowPolicyEvaluationResult(
            Passed: violations.Count == 0,
            EffectivePolicy: effectivePolicy,
            DerivedCapabilities: verifiedCapabilities,
            MissingCapabilities: missingCaps,
            Violations: violations,
            WriteStepIds: staticEval.WriteStepIds,
            DeliveryTerminalStepIds: staticEval.DeliveryTerminalStepIds);
    }

    private static WorkflowPolicyEvaluationResult EvaluateAutoImplementDeliveryLedger(
        WorkflowPolicyContext deliveryCtx,
        EffectiveWorkflowPolicy effectivePolicy,
        WorkflowDeliveryLedgerContext ledger)
    {
        WorkflowPolicyEvaluationResult baseEval = EvaluateAutoImplement(deliveryCtx, effectivePolicy);
        List<WorkflowPolicyViolation> violations = [.. baseEval.Violations];
        HashSet<string> verified = new(StringComparer.OrdinalIgnoreCase);

        if (!effectivePolicy.ForbidAutoImplementDowngrade)
        {
            bool isSkipPreset = IsSkipOrDocsOnlyPreset(deliveryCtx.TaskVerifyPreset);
            if (ledger.HasPassedManagedTestForCandidate && !isSkipPreset)
            {
                verified.Add(WorkflowPolicyCapabilities.CodeVerify);
            }
            else if (effectivePolicy.RequiredCapabilities.Contains(WorkflowPolicyCapabilities.CodeVerify)
                || deliveryCtx.Config.RequireTestBeforeSubmit)
            {
                violations.Add(new WorkflowPolicyViolation(
                    Code: "POLICY_DELIVERY_EVIDENCE_MISSING",
                    Message: $"AutoImplement 交付终验失败：最终候选指纹 '{ledger.FinalCandidateFingerprint ?? "-"}' 缺少已通过的托管测试验证证据（code_verify）。",
                    MissingCapability: WorkflowPolicyCapabilities.CodeVerify));
            }

            if (ledger.HasPassedIndependentReviewForCandidate)
            {
                verified.Add(WorkflowPolicyCapabilities.IndependentReview);
            }
            else if (effectivePolicy.RequiredCapabilities.Contains(WorkflowPolicyCapabilities.IndependentReview)
                || deliveryCtx.Config.IndependentDiffReview?.Enabled == true)
            {
                violations.Add(new WorkflowPolicyViolation(
                    Code: "POLICY_DELIVERY_EVIDENCE_MISSING",
                    Message: $"AutoImplement 交付终验失败：最终候选指纹 '{ledger.FinalCandidateFingerprint ?? "-"}' 缺少已通过的独立代码评审证据（independent_review）。",
                    MissingCapability: WorkflowPolicyCapabilities.IndependentReview));
            }
        }

        List<string> missing = effectivePolicy.RequiredCapabilities
            .Where(c => !verified.Contains(c))
            .OrderBy(c => c, StringComparer.OrdinalIgnoreCase)
            .ToList();

        return new WorkflowPolicyEvaluationResult(
            Passed: violations.Count == 0,
            EffectivePolicy: effectivePolicy,
            DerivedCapabilities: verified,
            MissingCapabilities: missing,
            Violations: violations,
            WriteStepIds: new HashSet<string>(StringComparer.Ordinal),
            DeliveryTerminalStepIds: new HashSet<string>(StringComparer.Ordinal));
    }

    private static bool ExecutionMatchesGrantedEdge(WorkflowStepExecutionRecord exec, CfgEdge edge)
    {
        if (!string.IsNullOrWhiteSpace(exec.TransitionEdgeKind))
        {
            if (!string.Equals(exec.TransitionEdgeKind, edge.Kind.ToString(), StringComparison.OrdinalIgnoreCase))
            {
                return false;
            }
        }
        else
        {
            // 若历史记录未写 TransitionEdgeKind，保守要求不能是 fail/reject 裁决
            if (IsFailingVerdict(exec.Verdict))
            {
                return false;
            }
        }

        if (!string.IsNullOrWhiteSpace(exec.NextStepId)
            && !string.Equals(exec.NextStepId, edge.ToStepId, StringComparison.Ordinal))
        {
            return false;
        }

        return true;
    }

    private static bool HasCompletedQualifyingReviewAfterWrite(
        CompiledWorkflowGraph graph,
        Dictionary<string, CompiledWorkflowStep> stepMap,
        CompiledWorkflowStep checkStep,
        List<WorkflowStepExecutionRecord> orderedExecs,
        int lastWriteSeq,
        string? finalFingerprint)
    {
        List<CompiledWorkflowCheckItem> reviewerChecks = checkStep.Checks
            .Where(c => c.Kind == WorkflowCheckKind.ReviewerIndependent)
            .ToList();

        HashSet<string> expectedStepOrBranchIds = new(StringComparer.Ordinal);
        foreach (CompiledWorkflowCheckItem rc in reviewerChecks)
        {
            foreach (string sid in rc.StepIds ?? [])
            {
                if (!string.IsNullOrWhiteSpace(sid))
                {
                    expectedStepOrBranchIds.Add(ResolveCompiledStepOrBranchId(graph, checkStep, sid.Trim()));
                }
            }
        }

        if (expectedStepOrBranchIds.Count > 0)
        {
            foreach (string targetId in expectedStepOrBranchIds)
            {
                bool matched = orderedExecs.Any(e =>
                    e.Sequence > lastWriteSeq
                    && e.Status == WorkflowStepExecutionStatus.Completed
                    && (string.Equals(e.StepId, targetId, StringComparison.Ordinal)
                        || string.Equals(e.ParallelBranchId, targetId, StringComparison.Ordinal))
                    && (string.IsNullOrWhiteSpace(finalFingerprint)
                        || string.IsNullOrWhiteSpace(e.CandidateFingerprint)
                        || string.Equals(e.CandidateFingerprint.Trim(), finalFingerprint, StringComparison.OrdinalIgnoreCase)));
                if (!matched)
                {
                    return false;
                }
            }

            return true;
        }

        // 未显式指定 stepIds 时，要求 lastWriteSeq 之后存在至少一个已完成的只读 fresh 审查步骤或并行审查步骤
        return orderedExecs.Any(e =>
        {
            if (e.Sequence <= lastWriteSeq || e.Status != WorkflowStepExecutionStatus.Completed)
            {
                return false;
            }

            if (!string.IsNullOrWhiteSpace(finalFingerprint)
                && !string.IsNullOrWhiteSpace(e.CandidateFingerprint)
                && !string.Equals(e.CandidateFingerprint.Trim(), finalFingerprint, StringComparison.OrdinalIgnoreCase))
            {
                return false;
            }

            if (!stepMap.TryGetValue(e.StepId, out CompiledWorkflowStep? s))
            {
                return false;
            }

            if (s.Kind == WorkflowStepKind.Agent)
            {
                return s.Workspace == WorkflowWorkspaceMode.ReadOnly
                    && HasIsolatedReviewSession(stepMap.Values, s.Session, s.SessionKey)
                    && (s.EvidenceKind == WorkflowEvidenceKind.Review
                        || s.GovernanceBridge is WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit);
            }

            if (s.Kind == WorkflowStepKind.Parallel)
            {
                return s.ParallelBranches.Any(b =>
                    b.Workspace == WorkflowWorkspaceMode.ReadOnly
                    && HasIsolatedReviewSession(stepMap.Values, b.Session, b.SessionKey)
                    && (b.EvidenceKind == WorkflowEvidenceKind.Review
                        || b.GovernanceBridge is WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit));
            }

            return false;
        });
    }

    private static Dictionary<string, List<CfgEdge>> BuildCompleteCfg(
        CompiledWorkflowGraph graph,
        Dictionary<string, CompiledWorkflowStep> stepMap)
    {
        Dictionary<string, List<CfgEdge>> cfg = new(StringComparer.Ordinal);
        foreach (CompiledWorkflowStep step in graph.Steps)
        {
            List<CfgEdge> edges = [];
            foreach (CompiledWorkflowEdge e in step.OutgoingEdges)
            {
                edges.Add(new CfgEdge(
                    e.FromStepId,
                    e.ToStepId,
                    e.Kind,
                    e.CrossesSubflowExit,
                    e.SourceSubflowExit));
            }

            cfg[step.Id] = edges;
        }

        // 显式注入 OnBudgetExceeded 边：若 budgets.onBudgetExceeded 指向图内某一步骤（非 $escalate/$fail），
        // 则任一非终结步骤触发预算上限时都可能直接跳转至该目标步骤。
        string? budgetTarget = graph.Budgets?.OnBudgetExceeded?.Trim();
        if (!string.IsNullOrWhiteSpace(budgetTarget)
            && !WorkflowTargets.IsBuiltinTerminal(budgetTarget)
            && stepMap.ContainsKey(budgetTarget))
        {
            foreach (CompiledWorkflowStep step in graph.Steps)
            {
                if (step.Kind == WorkflowStepKind.Deliver)
                {
                    continue;
                }

                if (string.Equals(step.Id, budgetTarget, StringComparison.Ordinal))
                {
                    continue;
                }

                List<CfgEdge> list = cfg[step.Id];
                if (!list.Any(e => e.Kind == WorkflowEdgeKind.OnBudgetExceeded && string.Equals(e.ToStepId, budgetTarget, StringComparison.Ordinal)))
                {
                    list.Add(new CfgEdge(step.Id, budgetTarget, WorkflowEdgeKind.OnBudgetExceeded));
                }
            }
        }

        return cfg;
    }

    /// <summary>
    /// 修正写节点集合：
    /// W = { s | s.Kind ∈ {Agent, Decision} ∧ (s.Workspace != ReadOnly ∨ s.EvidenceKind == Code) }
    /// （同时防御性纳入任何存在非 ReadOnly 或 Code 证据分支的 Parallel 节点）。
    /// </summary>
    public static HashSet<string> ComputeWriteStepIds(
        CompiledWorkflowGraph graph,
        IReadOnlyDictionary<string, string>? rootInputs = null)
    {
        ArgumentNullException.ThrowIfNull(graph);
        HashSet<string> writeSteps = new(StringComparer.Ordinal);
        IReadOnlyDictionary<string, string> effectiveRootInputs = rootInputs ?? WorkflowPromptComposer.ResolveRootInputs(graph, null);

        foreach (CompiledWorkflowStep step in graph.Steps)
        {
            if (step.Kind is WorkflowStepKind.Agent or WorkflowStepKind.Decision)
            {
                if (step.Workspace != WorkflowWorkspaceMode.ReadOnly
                    || step.EvidenceKind == WorkflowEvidenceKind.Code)
                {
                    // 若带静态 when 且不依赖 {{run.round}}，且在当前冻结 inputs 下明确为 false，则步骤跳过不会执行；
                    // 若 when 依赖 {{run.round}}（如 "{{run.round}} > 1"），保守纳入写节点集合 W（Fail-Closed，防止后轮写步绕过 Post-Last-Write 验审）
                    if (!string.IsNullOrWhiteSpace(step.When)
                        && !WorkflowGuardEvaluator.WhenDependsOnRunRound(step.When)
                        && !WorkflowGuardEvaluator.EvaluateWhenConditionFromInputs(graph, step, effectiveRootInputs))
                    {
                        continue;
                    }

                    writeSteps.Add(step.Id);
                }
            }
            else if (step.Kind == WorkflowStepKind.Parallel)
            {
                bool hasWritableBranch = step.ParallelBranches.Any(b =>
                    b.Workspace != WorkflowWorkspaceMode.ReadOnly
                    || b.EvidenceKind == WorkflowEvidenceKind.Code);
                if (hasWritableBranch)
                {
                    writeSteps.Add(step.Id);
                }
            }
        }

        return writeSteps;
    }

    /// <summary>
    /// 交付终结集 D：所有 Deliver 与 Publish 节点（W 非空时 deliver(complete) 亦无条件纳入 D）。
    /// </summary>
    public static HashSet<string> ComputeDeliveryTerminalStepIds(
        CompiledWorkflowGraph graph,
        IReadOnlySet<string> writeStepIds)
    {
        ArgumentNullException.ThrowIfNull(graph);
        HashSet<string> terminals = new(StringComparer.Ordinal);
        bool hasWriteSteps = writeStepIds.Count > 0;

        foreach (CompiledWorkflowStep step in graph.Steps)
        {
            if (step.Kind == WorkflowStepKind.Publish)
            {
                terminals.Add(step.Id);
            }
            else if (step.Kind == WorkflowStepKind.Deliver)
            {
                if (hasWriteSteps || step.DeliverMode != WorkflowDeliverMode.Complete)
                {
                    terminals.Add(step.Id);
                }
                else
                {
                    // W 为空时 deliver(complete) 仍是唯一正常终结节点，纳入 D 以支持针对只读/方案流的策略能力检查
                    terminals.Add(step.Id);
                }
            }
        }

        return terminals;
    }

    private static void ValidateLockedInputs(
        CompiledWorkflowGraph graph,
        Dictionary<string, string> rootInputs,
        EffectiveWorkflowPolicy effectivePolicy,
        List<WorkflowPolicyViolation> violations)
    {
        if (!effectivePolicy.HasActivePolicies)
        {
            return;
        }

        foreach (CompiledSubflowDomain domain in graph.SubflowDomains.Values)
        {
            if (domain.Brick?.LockedInputs is not { Count: > 0 })
            {
                continue;
            }

            foreach (string lockedKey in domain.Brick.LockedInputs)
            {
                if (string.IsNullOrWhiteSpace(lockedKey))
                {
                    continue;
                }

                if (!domain.InputBindings.TryGetValue(lockedKey, out string? rawBinding) || rawBinding is null)
                {
                    continue;
                }

                // 若通过 inputs.* 间接绑定了锁定参数，渲染最终有效值校验是否被弱化
                string rendered = WorkflowTemplateRenderer.ContainsTemplateToken(rawBinding)
                    ? RenderBindingWithRootInputs(graph, domain, rawBinding, rootInputs)
                    : rawBinding;

                if (WeakenedLockedInputValues.Contains(rendered.Trim()))
                {
                    violations.Add(new WorkflowPolicyViolation(
                        Code: "POLICY_LOCKED_INPUT_VIOLATION",
                        Message: $"子流程域 '{domain.DomainId}'（{domain.SubflowRef}）的锁定参数 '{lockedKey}' 被弱化为 '{rendered.Trim()}'，已触发 Fail-Closed 拦截。",
                        StepId: domain.EntryStepId));
                }
            }
        }
    }

    private static string RenderBindingWithRootInputs(
        CompiledWorkflowGraph graph,
        CompiledSubflowDomain domain,
        string template,
        Dictionary<string, string> rootInputs)
    {
        CompiledWorkflowStep? entry = graph.FindStep(domain.EntryStepId);
        if (entry is null)
        {
            return template;
        }

        WorkflowTemplateContext ctx = WorkflowPromptComposer.BuildInputsOnlyContextForStep(graph, entry, rootInputs);
        return WorkflowTemplateRenderer.Render(template, ctx).Trim();
    }

    private static Dictionary<CfgEdge, HashSet<string>> DeriveEdgeCapabilities(
        CompiledWorkflowGraph graph,
        Dictionary<string, CompiledWorkflowStep> stepMap,
        Dictionary<string, List<CfgEdge>> cfg,
        IReadOnlySet<string> writeSteps,
        IReadOnlySet<string> deliveryTerminals,
        List<string> dominanceStarts,
        bool hasCodeDelivery,
        Dictionary<string, string> rootInputs,
        WorkflowPolicyContext context,
        EffectiveWorkflowPolicy effectivePolicy,
        List<WorkflowPolicyViolation> violations)
    {
        Dictionary<CfgEdge, HashSet<string>> edgeCaps = new();

        void Grant(CfgEdge edge, string capability)
        {
            if (string.IsNullOrWhiteSpace(capability))
            {
                return;
            }

            if (!edgeCaps.TryGetValue(edge, out HashSet<string>? set))
            {
                set = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
                edgeCaps[edge] = set;
            }

            set.Add(capability.Trim());
        }

        foreach (CompiledWorkflowStep step in graph.Steps)
        {
            if (!cfg.TryGetValue(step.Id, out List<CfgEdge>? outgoing))
            {
                continue;
            }

            WorkflowTemplateContext stepCtx = WorkflowPromptComposer.BuildInputsOnlyContextForStep(graph, step, rootInputs);

            // 1) verify(mode: test_queue) -> code_verify（仅沿 OnPass 边授予）
            if (step.Kind == WorkflowStepKind.Verify && step.VerifyMode == WorkflowVerifyMode.TestQueue)
            {
                string renderedPreset = !string.IsNullOrWhiteSpace(step.VerifyPreset)
                    ? WorkflowTemplateRenderer.Render(step.VerifyPreset, stepCtx).Trim()
                    : string.Empty;
                if (string.IsNullOrWhiteSpace(renderedPreset))
                {
                    renderedPreset = !string.IsNullOrWhiteSpace(context.TaskVerifyPreset)
                        ? context.TaskVerifyPreset.Trim()
                        : BoardCoreConsts.VERIFY_PRESET_DEFAULT;
                }

                string renderedFilter = !string.IsNullOrWhiteSpace(step.Filter)
                    ? WorkflowTemplateRenderer.Render(step.Filter, stepCtx).Trim()
                    : string.Empty;

                bool isSkipOrDocsOnly = IsSkipOrDocsOnlyPreset(renderedPreset);
                bool hasForbiddenFilter = effectivePolicy.ForbidVerifyFilter && !string.IsNullOrWhiteSpace(renderedFilter);

                if (isSkipOrDocsOnly && effectivePolicy.ForbidSkipPreset)
                {
                    violations.Add(new WorkflowPolicyViolation(
                        Code: "POLICY_SKIP_PRESET_FORBIDDEN",
                        Message: $"步骤 '{step.Id}' 的 verifyPreset 解析为 '{renderedPreset}'，触犯策略 forbidSkipPreset。",
                        StepId: step.Id,
                        MissingCapability: WorkflowPolicyCapabilities.CodeVerify));
                }

                if (hasForbiddenFilter)
                {
                    violations.Add(new WorkflowPolicyViolation(
                        Code: "POLICY_VERIFY_FILTER_FORBIDDEN",
                        Message: $"步骤 '{step.Id}' 设置了测试过滤表达式 filter='{renderedFilter}'，触犯策略 forbidVerifyFilter。",
                        StepId: step.Id,
                        MissingCapability: WorkflowPolicyCapabilities.CodeVerify));
                }

                if (!isSkipOrDocsOnly && !hasForbiddenFilter)
                {
                    foreach (CfgEdge edge in outgoing.Where(e => e.Kind == WorkflowEdgeKind.OnPass))
                    {
                        Grant(edge, WorkflowPolicyCapabilities.CodeVerify);
                    }
                }
            }

            // 2) verify(mode: check_preset) -> 仅认主仓管理员 CheckPresets[name].GrantsCapabilities 显式授权
            if (step.Kind == WorkflowStepKind.Verify && step.VerifyMode == WorkflowVerifyMode.CheckPreset)
            {
                string renderedPresetName = !string.IsNullOrWhiteSpace(step.CheckPreset)
                    ? WorkflowTemplateRenderer.Render(step.CheckPreset, stepCtx).Trim()
                    : string.Empty;

                if (!string.IsNullOrWhiteSpace(renderedPresetName)
                    && context.Config.TryGetCheckPreset(renderedPresetName, out WorkflowCheckPresetConfig? presetCfg)
                    && presetCfg?.GrantsCapabilities is { Count: > 0 })
                {
                    foreach (CfgEdge edge in outgoing.Where(e => e.Kind == WorkflowEdgeKind.OnPass))
                    {
                        foreach (string cap in presetCfg.GrantsCapabilities)
                        {
                            if (!string.IsNullOrWhiteSpace(cap))
                            {
                                Grant(edge, cap.Trim());
                            }
                        }
                    }
                }
            }

            // 3) verify(mode: check) -> independent_review 严格结构闭环推导
            if (step.Kind == WorkflowStepKind.Verify && step.VerifyMode == WorkflowVerifyMode.Check)
            {
                if (TryValidateIndependentReviewGate(
                    graph,
                    stepMap,
                    cfg,
                    step,
                    stepCtx,
                    writeSteps,
                    deliveryTerminals,
                    dominanceStarts,
                    hasCodeDelivery,
                    rootInputs,
                    context,
                    effectivePolicy,
                    violations))
                {
                    foreach (CfgEdge edge in outgoing.Where(e => e.Kind == WorkflowEdgeKind.OnPass))
                    {
                        Grant(edge, WorkflowPolicyCapabilities.IndependentReview);
                    }
                }
            }

            // 3.5) kind: approval -> human_approval（仅沿 OnApprove 边授予）
            if (step.Kind == WorkflowStepKind.Approval)
            {
                foreach (CfgEdge edge in outgoing.Where(e => e.Kind == WorkflowEdgeKind.OnApprove))
                {
                    Grant(edge, WorkflowPolicyCapabilities.HumanApproval);
                }
            }

            // 4) 领域能力（排除 code_verify / independent_review / human_approval）：仅认 trustLevel ∈ {builtin, verified} Subflow 的非失败出口边
            if (!string.IsNullOrWhiteSpace(step.SubflowDomainId)
                && graph.SubflowDomains.TryGetValue(step.SubflowDomainId, out CompiledSubflowDomain? domain)
                && domain.Brick?.Capabilities is { Count: > 0 }
                && IsTrustedBrickSubflowRef(domain.SubflowRef))
            {
                List<string> domainCaps = domain.Brick.Capabilities
                    .Where(c => !string.IsNullOrWhiteSpace(c) && !WorkflowPolicyCapabilities.IsStrictlyDerivedCoreCapability(c))
                    .Select(c => c.Trim())
                    .Distinct(StringComparer.OrdinalIgnoreCase)
                    .ToList();

                if (domainCaps.Count > 0)
                {
                    foreach (CfgEdge edge in outgoing)
                    {
                        if (!edge.CrossesSubflowExit)
                        {
                            continue;
                        }

                        if (edge.Kind is WorkflowEdgeKind.OnFail or WorkflowEdgeKind.OnReject or WorkflowEdgeKind.OnMaxIterations or WorkflowEdgeKind.OnBudgetExceeded or WorkflowEdgeKind.Skip)
                        {
                            continue;
                        }

                        if (!string.IsNullOrWhiteSpace(edge.SourceSubflowExit)
                            && NonPassingSubflowExits.Contains(edge.SourceSubflowExit.Trim()))
                        {
                            continue;
                        }

                        foreach (string cap in domainCaps)
                        {
                            Grant(edge, cap);
                        }
                    }
                }
            }
        }

        return edgeCaps;
    }

    private static bool TryValidateIndependentReviewGate(
        CompiledWorkflowGraph graph,
        Dictionary<string, CompiledWorkflowStep> stepMap,
        Dictionary<string, List<CfgEdge>> cfg,
        CompiledWorkflowStep checkStep,
        WorkflowTemplateContext checkStepCtx,
        IReadOnlySet<string> writeSteps,
        IReadOnlySet<string> deliveryTerminals,
        List<string> dominanceStarts,
        bool hasCodeDelivery,
        Dictionary<string, string> rootInputs,
        WorkflowPolicyContext context,
        EffectiveWorkflowPolicy effectivePolicy,
        List<WorkflowPolicyViolation> violations)
    {
        // 必须是 match: all，严禁 match: any 绕过
        if (checkStep.CheckMatch != WorkflowCheckMatchMode.All)
        {
            return false;
        }

        // 1) 必须包含恒激活（不依赖 {{run.round}}）的 verdict 检查项
        bool hasVerdictCheck = checkStep.Checks.Any(c =>
                c.Kind == WorkflowCheckKind.Verdict && !WorkflowGuardEvaluator.WhenDependsOnRunRound(c.When))
            || (checkStep.Check is not null
                && (!string.IsNullOrWhiteSpace(checkStep.Check.VerdictField)
                    || !string.IsNullOrWhiteSpace(checkStep.Check.ArtifactPath)));
        if (!hasVerdictCheck)
        {
            return false;
        }

        // 2) 必须包含恒激活（不依赖 {{run.round}}）的 reviewer_independent 检查项且 requireCandidateMatch != false
        List<CompiledWorkflowCheckItem> reviewerItems = checkStep.Checks
            .Where(c => c.Kind == WorkflowCheckKind.ReviewerIndependent && !WorkflowGuardEvaluator.WhenDependsOnRunRound(c.When))
            .ToList();
        if (reviewerItems.Count == 0)
        {
            return false;
        }

        // 写节点之前的方案/设计评审（必须经过后续写节点才能到达交付节点）不属于 Post-Last-Write 代码独立审查门禁，
        // 直接返回 false，避免对 plan_review 等写前评审误报 POLICY_INDEPENDENT_REVIEW_WEAKENED 或 POLICY_REVIEW_MODEL_TIER_TOO_LOW。
        bool isPostLastWriteGate = writeSteps.Count == 0
            || CanReachDeliveryWithoutWrite(checkStep.Id, writeSteps, deliveryTerminals, cfg, excludeStepId: string.Empty);
        if (!isPostLastWriteGate)
        {
            return false;
        }

        foreach (CompiledWorkflowCheckItem item in reviewerItems)
        {
            if (!item.RequireCandidateMatch)
            {
                return false;
            }

            if (!string.IsNullOrWhiteSpace(item.RequireCandidateMatchMode))
            {
                string renderedMode = WorkflowTemplateRenderer.Render(item.RequireCandidateMatchMode, checkStepCtx).Trim();
                if (string.Equals(renderedMode, "false", StringComparison.OrdinalIgnoreCase)
                    || string.Equals(renderedMode, "0", StringComparison.Ordinal))
                {
                    if (effectivePolicy.HasActivePolicies)
                    {
                        violations.Add(new WorkflowPolicyViolation(
                            Code: "POLICY_INDEPENDENT_REVIEW_WEAKENED",
                            Message: $"步骤 '{checkStep.Id}' 的 reviewer_independent.requireCandidateMatchMode 解析为 '{renderedMode}'，已弱化候选指纹匹配。",
                            StepId: checkStep.Id,
                            MissingCapability: WorkflowPolicyCapabilities.IndependentReview));
                    }

                    return false;
                }
            }
        }

        // 3) onFail 不得直达交付终结节点（也不得在不经过写节点/人工升级的情况下直通交付）
        if (!string.IsNullOrWhiteSpace(checkStep.OnFail)
            && !WorkflowTargets.IsBuiltinTerminal(checkStep.OnFail))
        {
            if (deliveryTerminals.Contains(checkStep.OnFail)
                || CanReachDeliveryWithoutWrite(checkStep.OnFail, writeSteps, deliveryTerminals, cfg, excludeStepId: checkStep.Id))
            {
                return false;
            }
        }

        // 4) 核验上游只读 + session:fresh 审查步骤（含代码交付 record_review 与 minReviewModelTier）
        HashSet<string> qualifyingReviewStepIds = new(StringComparer.Ordinal);
        bool hasExplicitStepIds = reviewerItems.Any(i => i.StepIds is { Count: > 0 });

        if (hasExplicitStepIds)
        {
            foreach (CompiledWorkflowCheckItem item in reviewerItems)
            {
                foreach (string rawId in item.StepIds ?? [])
                {
                    if (string.IsNullOrWhiteSpace(rawId))
                    {
                        continue;
                    }

                    string resolvedId = ResolveCompiledStepOrBranchId(graph, checkStep, rawId.Trim());
                    CompiledWorkflowParallelBranch? branch = graph.FindBranch(resolvedId);
                    if (branch is not null)
                    {
                        CompiledWorkflowStep? parentParallel = graph.FindParentStepOfBranch(resolvedId);
                        if (parentParallel is null)
                        {
                            return false;
                        }

                        if (!IsQualifyingParallelReviewStep(graph, parentParallel, hasCodeDelivery, rootInputs, context, effectivePolicy, violations))
                        {
                            return false;
                        }

                        qualifyingReviewStepIds.Add(parentParallel.Id);
                    }
                    else if (stepMap.TryGetValue(resolvedId, out CompiledWorkflowStep? targetStep))
                    {
                        if (!IsQualifyingAgentReviewStep(graph, targetStep, hasCodeDelivery, rootInputs, context, effectivePolicy, violations))
                        {
                            return false;
                        }

                        qualifyingReviewStepIds.Add(targetStep.Id);
                    }
                    else
                    {
                        return false;
                    }
                }
            }
        }
        else
        {
            foreach (CompiledWorkflowStep candidate in graph.Steps)
            {
                if (candidate.Kind == WorkflowStepKind.Agent
                    && IsQualifyingAgentReviewStep(graph, candidate, hasCodeDelivery, rootInputs, context, effectivePolicy, violations))
                {
                    qualifyingReviewStepIds.Add(candidate.Id);
                }
                else if (candidate.Kind == WorkflowStepKind.Parallel
                    && IsQualifyingParallelReviewStep(graph, candidate, hasCodeDelivery, rootInputs, context, effectivePolicy, violations))
                {
                    qualifyingReviewStepIds.Add(candidate.Id);
                }
            }
        }

        if (qualifyingReviewStepIds.Count == 0)
        {
            return false;
        }

        // 5) 强验：从任一 Post-Last-Write 起点出发到达 checkStep（不跨其他写节点）的全部路径，
        // 都必须先经过至少一个 qualifyingReviewStep（防挂名 verdict_gate 旁路或 when 跳过审查步骤）
        if (dominanceStarts.Count > 0
            && CanReachTargetWithoutPassingNodes(dominanceStarts, checkStep.Id, writeSteps, qualifyingReviewStepIds, cfg))
        {
            return false;
        }

        return true;
    }

    private static bool IsQualifyingAgentReviewStep(
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        bool hasCodeDelivery,
        Dictionary<string, string> rootInputs,
        WorkflowPolicyContext context,
        EffectiveWorkflowPolicy effectivePolicy,
        List<WorkflowPolicyViolation> violations)
    {
        if (step.Kind != WorkflowStepKind.Agent)
        {
            return false;
        }

        // 严禁可跳过（带 when 条件）
        if (!string.IsNullOrWhiteSpace(step.When))
        {
            return false;
        }

        // 必须独立会话（session: fresh 或 session: reuse + 独立于写步骤的角色 sessionKey）+ workspace: read_only
        if (!HasIsolatedReviewSession(graph.Steps, step.Session, step.SessionKey) || step.Workspace != WorkflowWorkspaceMode.ReadOnly)
        {
            return false;
        }

        // 必须属于审查语义（evidenceKind: review 或 record_review/record_parent_audit）
        if (step.EvidenceKind != WorkflowEvidenceKind.Review
            && step.GovernanceBridge is not (WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit))
        {
            return false;
        }

        WorkflowTemplateContext stepCtx = WorkflowPromptComposer.BuildInputsOnlyContextForStep(graph, step, rootInputs);

        // 代码交付必须启用 record_review / record_parent_audit 治理桥接
        if (hasCodeDelivery)
        {
            if (step.GovernanceBridge is not (WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit)
                || !WorkflowGuardEvaluator.IsGovernanceBridgeEnabled(step, stepCtx))
            {
                return false;
            }
        }

        // 检查 minReviewModelTier
        if (!string.IsNullOrWhiteSpace(effectivePolicy.MinReviewModelTier))
        {
            (_, string? renderedModel) = WorkflowPromptComposer.RenderStepRoutingFromInputs(graph, step, rootInputs);
            if (!MeetsMinModelTier(renderedModel, effectivePolicy.MinReviewModelTier, context.Config.UserModelTiers, context.DefaultModel))
            {
                if (effectivePolicy.HasActivePolicies)
                {
                    violations.Add(new WorkflowPolicyViolation(
                        Code: "POLICY_REVIEW_MODEL_TIER_TOO_LOW",
                        Message: $"审查步骤 '{step.Id}' 的模型 '{renderedModel ?? context.DefaultModel ?? "(default)"}' 低于策略最低档位要求 '{effectivePolicy.MinReviewModelTier}'。",
                        StepId: step.Id,
                        MissingCapability: WorkflowPolicyCapabilities.IndependentReview));
                }

                return false;
            }
        }

        return true;
    }

    private static bool IsQualifyingParallelReviewStep(
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep parallelStep,
        bool hasCodeDelivery,
        Dictionary<string, string> rootInputs,
        WorkflowPolicyContext context,
        EffectiveWorkflowPolicy effectivePolicy,
        List<WorkflowPolicyViolation> violations)
    {
        if (parallelStep.Kind != WorkflowStepKind.Parallel || parallelStep.ParallelBranches.Count == 0)
        {
            return false;
        }

        if (!string.IsNullOrWhiteSpace(parallelStep.When))
        {
            return false;
        }

        List<CompiledWorkflowParallelBranch> activeReviewBranches = [];
        bool anyEnabledRecordReviewBridge = false;
        bool anyBranchMeetsModelTier = string.IsNullOrWhiteSpace(effectivePolicy.MinReviewModelTier);

        foreach (CompiledWorkflowParallelBranch branch in parallelStep.ParallelBranches)
        {
            CompiledWorkflowStep synthetic = branch.ToSyntheticAgentStep(parallelStep.Next);
            // Fail-Closed：若分支 when 依赖 {{run.round}}（如 "{{run.round}} == 1"），
            // 保守跳过不计入每轮必跑的合格评审分支（防绕过 independent_review / minReviewModelTier）
            if (!string.IsNullOrWhiteSpace(branch.When)
                && (WorkflowGuardEvaluator.WhenDependsOnRunRound(branch.When)
                    || !WorkflowGuardEvaluator.EvaluateWhenConditionFromInputs(graph, synthetic, rootInputs)))
            {
                continue;
            }

            if (branch.Workspace != WorkflowWorkspaceMode.ReadOnly
                || !HasIsolatedReviewSession(graph.Steps, branch.Session, branch.SessionKey))
            {
                return false;
            }

            if (branch.EvidenceKind != WorkflowEvidenceKind.Review
                && branch.GovernanceBridge is not (WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit))
            {
                continue;
            }

            activeReviewBranches.Add(branch);

            WorkflowTemplateContext branchCtx = WorkflowPromptComposer.BuildInputsOnlyContextForStep(graph, synthetic, rootInputs);
            if (branch.GovernanceBridge is WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit
                && WorkflowGuardEvaluator.IsGovernanceBridgeEnabled(synthetic, branchCtx))
            {
                anyEnabledRecordReviewBridge = true;
            }

            if (!anyBranchMeetsModelTier && !string.IsNullOrWhiteSpace(effectivePolicy.MinReviewModelTier))
            {
                (_, string? renderedModel) = WorkflowPromptComposer.RenderStepRoutingFromInputs(graph, synthetic, rootInputs);
                if (MeetsMinModelTier(renderedModel, effectivePolicy.MinReviewModelTier, context.Config.UserModelTiers, context.DefaultModel))
                {
                    anyBranchMeetsModelTier = true;
                }
            }
        }

        if (activeReviewBranches.Count == 0)
        {
            return false;
        }

        if (hasCodeDelivery && !anyEnabledRecordReviewBridge)
        {
            return false;
        }

        if (!anyBranchMeetsModelTier)
        {
            if (effectivePolicy.HasActivePolicies)
            {
                violations.Add(new WorkflowPolicyViolation(
                    Code: "POLICY_REVIEW_MODEL_TIER_TOO_LOW",
                    Message: $"并行审查步骤 '{parallelStep.Id}' 中没有任何活跃评审分支满足策略最低模型档位要求 '{effectivePolicy.MinReviewModelTier}'。",
                    StepId: parallelStep.Id,
                    MissingCapability: WorkflowPolicyCapabilities.IndependentReview));
            }

            return false;
        }

        return true;
    }

    private static bool HasIsolatedReviewSession(
        IEnumerable<CompiledWorkflowStep> allSteps,
        WorkflowSessionMode session,
        string? sessionKey)
    {
        if (session == WorkflowSessionMode.Fresh)
        {
            return true;
        }

        if (session != WorkflowSessionMode.Reuse || string.IsNullOrWhiteSpace(sessionKey))
        {
            return false;
        }

        string normalizedKey = sessionKey.Trim();
        foreach (CompiledWorkflowStep other in allSteps)
        {
            if (other.Kind == WorkflowStepKind.Agent
                && (other.Workspace == WorkflowWorkspaceMode.Isolated || other.EvidenceKind == WorkflowEvidenceKind.Code)
                && !string.IsNullOrWhiteSpace(other.SessionKey)
                && string.Equals(other.SessionKey.Trim(), normalizedKey, StringComparison.OrdinalIgnoreCase))
            {
                return false;
            }
        }

        return true;
    }

    private static string ResolveCompiledStepOrBranchId(
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep ownerStep,
        string rawId)
    {
        if (graph.FindStep(rawId) is not null || graph.FindBranch(rawId) is not null)
        {
            return rawId;
        }

        if (!string.IsNullOrWhiteSpace(ownerStep.SubflowInstanceId))
        {
            string prefixed = $"{ownerStep.SubflowInstanceId}/{rawId}";
            if (graph.FindStep(prefixed) is not null || graph.FindBranch(prefixed) is not null)
            {
                return prefixed;
            }
        }

        return rawId;
    }

    private static bool CanReachDeliveryWithoutWrite(
        string startStepId,
        IReadOnlySet<string> writeSteps,
        IReadOnlySet<string> deliveryTerminals,
        Dictionary<string, List<CfgEdge>> cfg,
        string excludeStepId)
    {
        if (deliveryTerminals.Contains(startStepId))
        {
            return true;
        }

        if (writeSteps.Contains(startStepId) || string.Equals(startStepId, excludeStepId, StringComparison.Ordinal))
        {
            return false;
        }

        HashSet<string> visited = new(StringComparer.Ordinal) { startStepId };
        Queue<string> queue = new();
        queue.Enqueue(startStepId);

        while (queue.Count > 0)
        {
            string cur = queue.Dequeue();
            if (!cfg.TryGetValue(cur, out List<CfgEdge>? edges))
            {
                continue;
            }

            foreach (CfgEdge edge in edges)
            {
                if (WorkflowTargets.IsBuiltinTerminal(edge.ToStepId)
                    || string.Equals(edge.ToStepId, excludeStepId, StringComparison.Ordinal))
                {
                    continue;
                }

                if (deliveryTerminals.Contains(edge.ToStepId))
                {
                    return true;
                }

                if (writeSteps.Contains(edge.ToStepId))
                {
                    continue;
                }

                if (visited.Add(edge.ToStepId))
                {
                    queue.Enqueue(edge.ToStepId);
                }
            }
        }

        return false;
    }

    private static bool CanReachTargetWithoutPassingNodes(
        List<string> starts,
        string targetStepId,
        IReadOnlySet<string> writeSteps,
        IReadOnlySet<string> requiredPassNodes,
        Dictionary<string, List<CfgEdge>> cfg)
    {
        foreach (string start in starts)
        {
            if (string.Equals(start, targetStepId, StringComparison.Ordinal))
            {
                return true;
            }

            if (requiredPassNodes.Contains(start))
            {
                continue;
            }

            HashSet<string> visited = new(StringComparer.Ordinal) { start };
            Queue<string> queue = new();
            queue.Enqueue(start);

            while (queue.Count > 0)
            {
                string cur = queue.Dequeue();
                if (!cfg.TryGetValue(cur, out List<CfgEdge>? edges))
                {
                    continue;
                }

                foreach (CfgEdge edge in edges)
                {
                    if (WorkflowTargets.IsBuiltinTerminal(edge.ToStepId))
                    {
                        continue;
                    }

                    // 只有沿非 Skip 边离开 requiredPassNodes 才算经过该审查节点
                    if (requiredPassNodes.Contains(cur) && edge.Kind != WorkflowEdgeKind.Skip)
                    {
                        continue;
                    }

                    if (string.Equals(edge.ToStepId, targetStepId, StringComparison.Ordinal))
                    {
                        return true;
                    }

                    if (writeSteps.Contains(edge.ToStepId))
                    {
                        continue;
                    }

                    if (requiredPassNodes.Contains(edge.ToStepId))
                    {
                        // 只有当 edge.ToStepId 没有 Skip 出边时才会被真正执行（已保证 qualifyingReviewStep 无 When）
                        continue;
                    }

                    if (visited.Add(edge.ToStepId))
                    {
                        queue.Enqueue(edge.ToStepId);
                    }
                }
            }
        }

        return false;
    }

    /// <summary>
    /// 精确 Post-Last-Write 支配检测：
    /// 若存在任一从 s0 ∈ S0 出发、不经过其他写节点 w' ∈ W、且未经过任何授予 capability 的边的路径直达交付终结集 D，
    /// 返回该反例路径；若全部后缀路径均受 capability 支配，返回 null。
    /// </summary>
    private static List<string>? FindUncoveredPostLastWritePath(
        string capability,
        List<string> dominanceStarts,
        HashSet<string> writeSteps,
        HashSet<string> deliveryTerminals,
        Dictionary<string, List<CfgEdge>> cfg,
        Dictionary<CfgEdge, HashSet<string>> edgeCapabilities)
    {
        foreach (string start in dominanceStarts)
        {
            if (deliveryTerminals.Contains(start))
            {
                return [start];
            }

            Dictionary<string, string?> parent = new(StringComparer.Ordinal) { [start] = null };
            Queue<string> queue = new();
            queue.Enqueue(start);

            while (queue.Count > 0)
            {
                string cur = queue.Dequeue();
                if (!cfg.TryGetValue(cur, out List<CfgEdge>? edges))
                {
                    continue;
                }

                foreach (CfgEdge edge in edges)
                {
                    // 该边授予了目标能力 -> 本分支已受支配保护，剪枝
                    if (edgeCapabilities.TryGetValue(edge, out HashSet<string>? granted)
                        && granted.Contains(capability))
                    {
                        continue;
                    }

                    if (WorkflowTargets.IsBuiltinTerminal(edge.ToStepId))
                    {
                        continue;
                    }

                    if (deliveryTerminals.Contains(edge.ToStepId))
                    {
                        List<string> path = [edge.ToStepId];
                        string? p = cur;
                        while (p is not null)
                        {
                            path.Add(p);
                            parent.TryGetValue(p, out p);
                        }

                        path.Reverse();
                        return path;
                    }

                    // 遇到后续写节点 w' ∈ W -> start 不再是本续段的最后一次写入，交由 w' 作为独立起点校验
                    if (writeSteps.Contains(edge.ToStepId))
                    {
                        continue;
                    }

                    if (parent.TryAdd(edge.ToStepId, cur))
                    {
                        queue.Enqueue(edge.ToStepId);
                    }
                }
            }
        }

        return null;
    }

    /// <summary>
    /// 收集仅由受信任 pre_impl 阶段 Brick 授予的非核心领域能力（例如 builtin:bricks/bug-repro-gate 授予的 bug_repro）。
    /// 此类能力在实现写入前执行，静态图须校验 Entry-to-Delivery 全路径支配而非 Post-Last-Write 支配。
    /// </summary>
    private static HashSet<string> ComputePreImplDomainCapabilities(CompiledWorkflowGraph graph)
    {
        HashSet<string> preImplCaps = new(StringComparer.OrdinalIgnoreCase);
        HashSet<string> nonPreImplCaps = new(StringComparer.OrdinalIgnoreCase);

        foreach (CompiledSubflowDomain domain in graph.SubflowDomains.Values)
        {
            if (domain.Brick?.Capabilities is not { Count: > 0 }
                || !IsTrustedBrickSubflowRef(domain.SubflowRef))
            {
                continue;
            }

            bool isPreImpl = string.Equals(domain.Brick.Phase?.Trim(), "pre_impl", StringComparison.OrdinalIgnoreCase);
            foreach (string rawCap in domain.Brick.Capabilities)
            {
                if (string.IsNullOrWhiteSpace(rawCap))
                {
                    continue;
                }

                string cap = rawCap.Trim();
                if (WorkflowPolicyCapabilities.IsStrictlyDerivedCoreCapability(cap))
                {
                    continue;
                }

                if (isPreImpl)
                {
                    preImplCaps.Add(cap);
                }
                else
                {
                    nonPreImplCaps.Add(cap);
                }
            }
        }

        preImplCaps.ExceptWith(nonPreImplCaps);
        return preImplCaps;
    }

    /// <summary>
    /// Entry-to-Delivery 支配检测（面向 pre_impl 领域能力）：
    /// 若存在任一从 EntryStepId 出发、未经过任何授予 capability 的受信任出口边直达交付终结集 D 的路径，
    /// 返回该反例路径；否则返回 null。
    /// </summary>
    private static List<string>? FindUncoveredEntryToDeliveryPath(
        string capability,
        string entryStepId,
        HashSet<string> deliveryTerminals,
        Dictionary<string, List<CfgEdge>> cfg,
        Dictionary<CfgEdge, HashSet<string>> edgeCapabilities)
    {
        if (string.IsNullOrWhiteSpace(entryStepId) || !cfg.ContainsKey(entryStepId))
        {
            return [entryStepId];
        }

        if (deliveryTerminals.Contains(entryStepId))
        {
            return [entryStepId];
        }

        Dictionary<string, string?> parent = new(StringComparer.Ordinal) { [entryStepId] = null };
        Queue<string> queue = new();
        queue.Enqueue(entryStepId);

        while (queue.Count > 0)
        {
            string cur = queue.Dequeue();
            if (!cfg.TryGetValue(cur, out List<CfgEdge>? edges))
            {
                continue;
            }

            foreach (CfgEdge edge in edges)
            {
                if (edgeCapabilities.TryGetValue(edge, out HashSet<string>? granted)
                    && granted.Contains(capability))
                {
                    continue;
                }

                if (WorkflowTargets.IsBuiltinTerminal(edge.ToStepId))
                {
                    continue;
                }

                if (deliveryTerminals.Contains(edge.ToStepId))
                {
                    List<string> path = [edge.ToStepId];
                    string? p = cur;
                    while (p is not null)
                    {
                        path.Add(p);
                        parent.TryGetValue(p, out p);
                    }

                    path.Reverse();
                    return path;
                }

                if (parent.TryAdd(edge.ToStepId, cur))
                {
                    queue.Enqueue(edge.ToStepId);
                }
            }
        }

        return null;
    }

    private static HashSet<string> ComputeReachableNodes(string entryStepId, Dictionary<string, List<CfgEdge>> cfg)
    {
        HashSet<string> visited = new(StringComparer.Ordinal);
        if (string.IsNullOrWhiteSpace(entryStepId) || !cfg.ContainsKey(entryStepId))
        {
            return visited;
        }

        Queue<string> queue = new();
        visited.Add(entryStepId);
        queue.Enqueue(entryStepId);

        while (queue.Count > 0)
        {
            string cur = queue.Dequeue();
            if (!cfg.TryGetValue(cur, out List<CfgEdge>? edges))
            {
                continue;
            }

            foreach (CfgEdge edge in edges)
            {
                if (!WorkflowTargets.IsBuiltinTerminal(edge.ToStepId)
                    && cfg.ContainsKey(edge.ToStepId)
                    && visited.Add(edge.ToStepId))
                {
                    queue.Enqueue(edge.ToStepId);
                }
            }
        }

        return visited;
    }

    private static Dictionary<string, string> BuildEffectiveRootInputs(
        CompiledWorkflowGraph graph,
        IReadOnlyDictionary<string, string>? providedInputs,
        string? taskVerifyPreset)
    {
        Dictionary<string, string> merged = providedInputs is { Count: > 0 }
            ? new Dictionary<string, string>(providedInputs, StringComparer.Ordinal)
            : new Dictionary<string, string>(StringComparer.Ordinal);

        if (graph.Inputs.ContainsKey("verifyPreset")
            && !merged.ContainsKey("verifyPreset")
            && !string.IsNullOrWhiteSpace(taskVerifyPreset))
        {
            merged["verifyPreset"] = taskVerifyPreset.Trim();
        }

        return WorkflowPromptComposer.ResolveRootInputs(graph, merged);
    }

    private static bool IsTrustedBrickSubflowRef(string? subflowRef)
    {
        if (string.IsNullOrWhiteSpace(subflowRef))
        {
            return false;
        }

        string trimmed = subflowRef.Trim();
        if (trimmed.StartsWith("draft:", StringComparison.OrdinalIgnoreCase)
            || trimmed.StartsWith("draft_", StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }

        return trimmed.StartsWith("builtin:", StringComparison.OrdinalIgnoreCase)
            || trimmed.StartsWith("repo:", StringComparison.OrdinalIgnoreCase)
            || trimmed.StartsWith("global:", StringComparison.OrdinalIgnoreCase);
    }

    private static bool IsSkipOrDocsOnlyPreset(string? verifyPreset)
    {
        if (string.IsNullOrWhiteSpace(verifyPreset))
        {
            return false;
        }

        string trimmed = verifyPreset.Trim();
        return string.Equals(trimmed, BoardCoreConsts.VERIFY_PRESET_SKIP, StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, "docs-only", StringComparison.OrdinalIgnoreCase);
    }

    private static bool IsFailingVerdict(string? verdict)
    {
        if (string.IsNullOrWhiteSpace(verdict))
        {
            return false;
        }

        string trimmed = verdict.Trim();
        return string.Equals(trimmed, "fail", StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, "failed", StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, "needs_changes", StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, "rejected", StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, "error", StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, "merge_failed", StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, "publish_failed", StringComparison.OrdinalIgnoreCase);
    }

    private static bool MeetsMinModelTier(
        string? rawModel,
        string minTier,
        UserModelTiersConfig? userTiers,
        string? fallbackDefaultModel)
    {
        int requiredRank = ResolveModelTierRank(minTier, userTiers);
        if (requiredRank <= 0)
        {
            return true;
        }

        string? effectiveModel = !string.IsNullOrWhiteSpace(rawModel) ? rawModel.Trim() : fallbackDefaultModel?.Trim();
        int actualRank = ResolveModelTierRank(effectiveModel, userTiers);
        return actualRank >= requiredRank;
    }

    private static int ResolveModelTierRank(string? modelOrTier, UserModelTiersConfig? userTiers)
    {
        if (string.IsNullOrWhiteSpace(modelOrTier))
        {
            return 0;
        }

        string trimmed = modelOrTier.Trim();
        if (UserModelTiersConfig.TryNormalizeTierKey(trimmed, out string tierKey))
        {
            return tierKey switch
            {
                UserConfigConsts.MODEL_TIER_PRO => 3,
                UserConfigConsts.MODEL_TIER_FLASH => 2,
                UserConfigConsts.MODEL_TIER_LITE => 1,
                _ => 0
            };
        }

        if (userTiers is not null)
        {
            if (!string.IsNullOrWhiteSpace(userTiers.Pro?.Model)
                && string.Equals(userTiers.Pro.Model.Trim(), trimmed, StringComparison.OrdinalIgnoreCase))
            {
                return 3;
            }

            if (!string.IsNullOrWhiteSpace(userTiers.Flash?.Model)
                && string.Equals(userTiers.Flash.Model.Trim(), trimmed, StringComparison.OrdinalIgnoreCase))
            {
                return 2;
            }

            if (!string.IsNullOrWhiteSpace(userTiers.Lite?.Model)
                && string.Equals(userTiers.Lite.Model.Trim(), trimmed, StringComparison.OrdinalIgnoreCase))
            {
                return 1;
            }
        }

        string lower = trimmed.ToLowerInvariant();
        if (lower.Contains("opus", StringComparison.Ordinal)
            || lower.Contains("pro", StringComparison.Ordinal)
            || lower.Contains("o3", StringComparison.Ordinal)
            || lower.Contains("reasoner", StringComparison.Ordinal)
            || lower.Contains("sonnet", StringComparison.Ordinal)
            || lower.Contains("high", StringComparison.Ordinal))
        {
            return 3;
        }

        if (lower.Contains("lite", StringComparison.Ordinal)
            || lower.Contains("mini", StringComparison.Ordinal)
            || lower.Contains("haiku", StringComparison.Ordinal)
            || lower.Contains("nano", StringComparison.Ordinal))
        {
            return 1;
        }

        if (lower.Contains("flash", StringComparison.Ordinal))
        {
            return 2;
        }

        return 0;
    }

    private static string NormalizeTierLabel(string rawTier)
    {
        return UserModelTiersConfig.TryNormalizeTierKey(rawTier, out string normalized)
            ? normalized
            : rawTier.Trim().ToLowerInvariant();
    }

    /// <summary>
    /// 保守 Glob-vs-Glob 交集判定（Fail-Closed：绝不产生假阴性漏检，同时避免明显不相交目录或后缀的误报）。
    /// </summary>
    public static bool AnyScopeCouldIntersectAnyPolicyGlob(
        IReadOnlyList<string> allowedScopes,
        IReadOnlyList<string> policyGlobs)
    {
        if (allowedScopes is null || allowedScopes.Count == 0 || policyGlobs is null || policyGlobs.Count == 0)
        {
            return true;
        }

        ScopePathMatcher.ScopeRuleSet policyRuleSet = ScopePathMatcher.Compile(policyGlobs);
        ScopePathMatcher.ScopeRuleSet allowedRuleSet = ScopePathMatcher.Compile(allowedScopes);

        foreach (string rawAllowed in allowedScopes)
        {
            if (string.IsNullOrWhiteSpace(rawAllowed))
            {
                continue;
            }

            string allowedNorm = ScopePathMatcher.NormalizePath(rawAllowed, allowTrailingSlash: true);
            if (string.IsNullOrEmpty(allowedNorm))
            {
                continue;
            }

            if (IsUniversalGlob(allowedNorm))
            {
                return true;
            }

            if (policyRuleSet.IsMatch(allowedNorm))
            {
                return true;
            }

            bool allowedNoWildcardNoSlash = !HasWildcard(allowedNorm) && !allowedNorm.EndsWith('/');

            foreach (string rawPolicy in policyGlobs)
            {
                if (string.IsNullOrWhiteSpace(rawPolicy))
                {
                    continue;
                }

                string policyNorm = ScopePathMatcher.NormalizePath(rawPolicy, allowTrailingSlash: true);
                if (string.IsNullOrEmpty(policyNorm))
                {
                    continue;
                }

                if (IsUniversalGlob(policyNorm))
                {
                    return true;
                }

                if (allowedRuleSet.IsMatch(policyNorm))
                {
                    return true;
                }

                bool policyNoWildcardNoSlash = !HasWildcard(policyNorm) && !policyNorm.EndsWith('/');

                // 双侧均无通配符且无尾斜杠时，ScopePathMatcher 的双向 IsMatch 已精确覆盖相等与父子目录包含关系（避免同目录不同具体文件假阳性）。
                if (allowedNoWildcardNoSlash && policyNoWildcardNoSlash)
                {
                    continue;
                }

                // ScopePathMatcher.Compile 会将无通配符路径（如裸目录 "Src/Auth" 或 "Src/AgentBoard.Core"）同时注册为目录前缀树，
                // 因此不能直接当成单文件早退跳过；若其可能代表目录（无已知具体文件扩展名，或另一侧静态目录前缀位于其下），按目录 glob 参与保守交集判定。
                string effectiveAllowed = allowedNoWildcardNoSlash
                    ? ExpandBarePathForConservativeIntersection(allowedNorm, policyNorm)
                    : allowedNorm;
                if (string.IsNullOrEmpty(effectiveAllowed))
                {
                    continue;
                }

                string effectivePolicy = policyNoWildcardNoSlash
                    ? ExpandBarePathForConservativeIntersection(policyNorm, allowedNorm)
                    : policyNorm;
                if (string.IsNullOrEmpty(effectivePolicy))
                {
                    continue;
                }

                if (TwoGlobPatternsCouldIntersect(effectiveAllowed, effectivePolicy))
                {
                    return true;
                }
            }
        }

        return false;
    }

    private static readonly HashSet<string> KnownConcreteFileExtensions = new(StringComparer.OrdinalIgnoreCase)
    {
        ".cs", ".fs", ".vb", ".csproj", ".fsproj", ".vbproj", ".sln", ".props", ".targets",
        ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".vue", ".svelte",
        ".py", ".pyi", ".go", ".rs", ".java", ".kt", ".kts", ".scala", ".swift",
        ".c", ".cc", ".cpp", ".cxx", ".h", ".hh", ".hpp",
        ".md", ".txt", ".rst", ".adoc", ".json", ".jsonc", ".yaml", ".yml", ".toml", ".xml", ".ini", ".cfg", ".conf",
        ".html", ".htm", ".css", ".scss", ".sass", ".less", ".svg", ".sql", ".graphql", ".proto",
        ".sh", ".bash", ".zsh", ".ps1", ".psm1", ".cmd", ".bat", ".dockerfile", ".lock"
    };

    private static string ExpandBarePathForConservativeIntersection(string barePath, string otherPattern)
    {
        string asDirPrefix = barePath + "/";
        string otherPrefix = ExtractStaticDirectoryPrefix(otherPattern);

        // 若对方静态目录前缀明确位于 barePath 之下（如 barePath="Src/AgentBoard.Core", other="Src/AgentBoard.Core/**"），一定按目录展开。
        if (otherPrefix.Length > 0 && otherPrefix.StartsWith(asDirPrefix, StringComparison.OrdinalIgnoreCase))
        {
            return asDirPrefix + "**";
        }

        // 若 barePath 尾部带有明确源码/文档文件后缀（如 "Src/Readme.md"、"Src/Auth/Login.cs"），
        // 且已通过双侧 IsMatch 判定未命中对方规则，则不再伪装成目录，避免 "Src/Readme.md" vs "Src/**/*.cs" 假阳性。
        string? ext = ExtractTrailingLiteralExtension(barePath);
        if (ext is not null && KnownConcreteFileExtensions.Contains(ext))
        {
            return string.Empty;
        }

        // 无后缀或非已知文件后缀（如 "Src/Auth"、"Src/AgentBoard.Core"）保守视为目录前缀，防止裸目录绕过策略。
        return asDirPrefix + "**";
    }

    private static bool TwoGlobPatternsCouldIntersect(string a, string b)
    {
        string prefixA = ExtractStaticDirectoryPrefix(a);
        string prefixB = ExtractStaticDirectoryPrefix(b);

        if (prefixA.Length > 0 && prefixB.Length > 0)
        {
            bool aContainsB = prefixB.StartsWith(prefixA, StringComparison.OrdinalIgnoreCase);
            bool bContainsA = prefixA.StartsWith(prefixB, StringComparison.OrdinalIgnoreCase);
            if (!aContainsB && !bContainsA)
            {
                return false;
            }
        }

        string? extA = ExtractTrailingLiteralExtension(a);
        string? extB = ExtractTrailingLiteralExtension(b);
        if (extA is not null && extB is not null && !string.Equals(extA, extB, StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }

        return true;
    }

    private static bool IsUniversalGlob(string normalized)
    {
        return normalized is "*" or "**" or "**/*" or "/" or ".";
    }

    private static bool HasWildcard(string pattern)
    {
        return pattern.IndexOfAny(['*', '?']) >= 0;
    }

    private static string ExtractStaticDirectoryPrefix(string normalizedPattern)
    {
        if (string.IsNullOrEmpty(normalizedPattern))
        {
            return string.Empty;
        }

        string[] segments = normalizedPattern.Split('/', StringSplitOptions.RemoveEmptyEntries);
        List<string> staticSegs = [];
        for (int i = 0; i < segments.Length; i++)
        {
            string seg = segments[i];
            if (HasWildcard(seg))
            {
                break;
            }

            bool isLast = i == segments.Length - 1;
            if (isLast && !normalizedPattern.EndsWith('/') && seg.Contains('.'))
            {
                // 可能是静态文件名，目录前缀截止到上一级
                break;
            }

            staticSegs.Add(seg);
        }

        return staticSegs.Count == 0 ? string.Empty : string.Join('/', staticSegs) + "/";
    }

    private static string? ExtractTrailingLiteralExtension(string normalizedPattern)
    {
        if (string.IsNullOrEmpty(normalizedPattern) || normalizedPattern.EndsWith('/'))
        {
            return null;
        }

        int lastSlash = normalizedPattern.LastIndexOf('/');
        string filePart = lastSlash >= 0 ? normalizedPattern[(lastSlash + 1)..] : normalizedPattern;
        int lastDot = filePart.LastIndexOf('.');
        if (lastDot < 0 || lastDot == filePart.Length - 1)
        {
            return null;
        }

        string ext = filePart[lastDot..];
        if (HasWildcard(ext))
        {
            return null;
        }

        return ext;
    }

    private static List<string> NormalizePaths(IReadOnlyList<string>? paths)
    {
        if (paths is null || paths.Count == 0)
        {
            return [];
        }

        List<string> result = new(paths.Count);
        foreach (string raw in paths)
        {
            string norm = ScopePathMatcher.NormalizePath(raw, allowTrailingSlash: false);
            if (!string.IsNullOrEmpty(norm))
            {
                result.Add(norm);
            }
        }

        return result;
    }

    /// <summary>
    /// 与 AgentBoard.Git.NonCodePathClassifier 完全一致的纯文档改动判定（Docs/**、Temp/**、**/*.md 或自定义 NonCodeDocPatterns）。
    /// </summary>
    public static bool AreAllNonCodeDocPaths(IEnumerable<string> paths, IReadOnlyList<string>? customPatterns = null)
    {
        ArgumentNullException.ThrowIfNull(paths);
        ScopePathMatcher.ScopeRuleSet? customRules = customPatterns is { Count: > 0 }
            ? ScopePathMatcher.Compile(customPatterns)
            : null;
        bool hasAny = false;
        foreach (string raw in paths)
        {
            string normalized = ScopePathMatcher.NormalizePath(raw, allowTrailingSlash: false);
            if (string.IsNullOrWhiteSpace(normalized))
            {
                continue;
            }

            if (normalized.EndsWith('/'))
            {
                return false;
            }

            hasAny = true;
            bool match = customRules is not null
                ? customRules.IsMatch(normalized)
                : normalized.StartsWith("Docs/", StringComparison.OrdinalIgnoreCase)
                  || normalized.StartsWith("Temp/", StringComparison.OrdinalIgnoreCase)
                  || normalized.EndsWith(".md", StringComparison.OrdinalIgnoreCase);
            if (!match)
            {
                return false;
            }
        }

        return hasAny;
    }

    private static EffectiveWorkflowPolicy EmptyEffectivePolicy() => new(
        MatchedRules: [],
        RequiredCapabilities: new HashSet<string>(StringComparer.OrdinalIgnoreCase),
        ForbidVerifyFilter: false,
        ForbidSkipPreset: false,
        MinReviewModelTier: null,
        ForbidAutoImplementDowngrade: false,
        EnforceNewTestAntiCheat: false,
        UsedWorstCaseScopeUnion: false);
}
