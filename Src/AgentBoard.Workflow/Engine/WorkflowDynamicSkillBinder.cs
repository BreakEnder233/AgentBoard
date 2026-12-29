using System.Globalization;
using System.Text;
using System.Text.Json;
using AgentBoard.Core.Constants;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Workflow.Engine;

public sealed record WorkflowSkillBindResult(
    bool Succeeded,
    CompiledWorkflowGraph? Graph,
    IReadOnlyList<WorkflowDiagnostic> Diagnostics);

/// <summary>
/// 运行启动/干跑期的参数化 Skill 与预算绑定冻结器：
/// - 深拷贝 CompiledWorkflowGraph（绝不污染调用方缓存实例）；
/// - 按子流程 with 逐层求值展开逗号/分号分隔的动态 Skill 模板列表并冻结进 CompiledGraphJson.Skills；
/// - 绑定冻结顶层 budgets（{{inputs.*}} -> 数值，空串/"0" 表示不限）；
/// - 若存在动态冻结项则重算 SourceSha256，并复跑 WorkflowValidator.Validate 强验上限与完整性。
/// </summary>
public static class WorkflowDynamicSkillBinder
{
    public static WorkflowSkillBindResult BindAndFreeze(
        CompiledWorkflowGraph sourceGraph,
        IReadOnlyDictionary<string, string>? resolvedRootInputs,
        IWorkflowSkillResolver? skillResolver = null)
    {
        ArgumentNullException.ThrowIfNull(sourceGraph);

        CompiledWorkflowGraph clone = DeepCloneGraph(sourceGraph);
        Dictionary<string, string> rootInputs = WorkflowPromptComposer.ResolveRootInputs(clone, resolvedRootInputs);
        List<WorkflowDiagnostic> diagnostics = [];
        SortedDictionary<string, string> dynamicHashParts = new(StringComparer.Ordinal);
        bool mutated = false;

        IWorkflowSkillResolver resolver = skillResolver ?? WorkflowSkillStore.BuiltinOnly;

        // 1. 绑定顶层 budgets
        if (clone.Budgets is not null)
        {
            BindBudgets(clone, clone.Budgets, rootInputs, diagnostics, ref mutated);
        }

        // 2. 绑定全部步骤及 parallel 分支中的动态 skills / includeDiff / requireCandidateMatchMode 模板
        foreach (CompiledWorkflowStep step in clone.Steps)
        {
            WorkflowTemplateContext? stepInputsCtx = null;
            WorkflowTemplateContext GetStepInputsCtx() =>
                stepInputsCtx ??= WorkflowPromptComposer.BuildInputsOnlyContextForStep(clone, step, rootInputs);

            if (step.DynamicSkillRefTemplates.Count > 0 || step.DefaultDynamicSkillRefTemplates.Count > 0)
            {
                BindStepSkills(
                    clone,
                    step.Id,
                    step.SkillRefs,
                    step.DefaultSkillRefs,
                    step.DynamicSkillRefTemplates,
                    step.DefaultDynamicSkillRefTemplates,
                    GetStepInputsCtx(),
                    resolver,
                    dynamicHashParts,
                    diagnostics);
                step.DynamicSkillRefTemplates.Clear();
                step.DefaultDynamicSkillRefTemplates.Clear();
                mutated = true;
            }

            if (!string.IsNullOrWhiteSpace(step.IncludeDiffTemplate))
            {
                step.IncludeDiff = BindIncludeDiff(step.IncludeDiffTemplate, step.Id, GetStepInputsCtx(), diagnostics);
                step.IncludeDiffTemplate = null;
                mutated = true;
            }

            if (BindStepStage2Templates(step, GetStepInputsCtx, diagnostics))
            {
                mutated = true;
            }

            if (BindCheckCandidateMatchModes(step.Checks, step.Id, "checks", GetStepInputsCtx, diagnostics))
            {
                mutated = true;
            }

            if (step.ExitConditions is not null
                && BindCheckCandidateMatchModes(step.ExitConditions.Checks, step.Id, "exitConditions.checks", GetStepInputsCtx, diagnostics))
            {
                mutated = true;
            }

            foreach (CompiledWorkflowParallelBranch branch in step.ParallelBranches)
            {
                WorkflowTemplateContext? branchInputsCtx = null;
                WorkflowTemplateContext GetBranchInputsCtx()
                {
                    if (branchInputsCtx is null)
                    {
                        CompiledWorkflowStep synthetic = branch.ToSyntheticAgentStep(step.Next);
                        branchInputsCtx = WorkflowPromptComposer.BuildInputsOnlyContextForStep(clone, synthetic, rootInputs);
                    }
                    return branchInputsCtx;
                }

                if (branch.DynamicSkillRefTemplates.Count > 0 || branch.DefaultDynamicSkillRefTemplates.Count > 0)
                {
                    BindStepSkills(
                        clone,
                        branch.CompiledBranchId,
                        branch.SkillRefs,
                        branch.DefaultSkillRefs,
                        branch.DynamicSkillRefTemplates,
                        branch.DefaultDynamicSkillRefTemplates,
                        GetBranchInputsCtx(),
                        resolver,
                        dynamicHashParts,
                        diagnostics);
                    branch.DynamicSkillRefTemplates.Clear();
                    branch.DefaultDynamicSkillRefTemplates.Clear();
                    mutated = true;
                }

                if (!string.IsNullOrWhiteSpace(branch.IncludeDiffTemplate))
                {
                    branch.IncludeDiff = BindIncludeDiff(branch.IncludeDiffTemplate, branch.CompiledBranchId, GetBranchInputsCtx(), diagnostics);
                    branch.IncludeDiffTemplate = null;
                    mutated = true;
                }

                if (!string.IsNullOrWhiteSpace(branch.SessionKey) && WorkflowTemplateRenderer.ContainsTemplateToken(branch.SessionKey))
                {
                    branch.SessionKey = WorkflowTemplateRenderer.Render(branch.SessionKey, GetBranchInputsCtx()).Trim();
                    mutated = true;
                }

                if (branch.ExitConditions is not null
                    && BindCheckCandidateMatchModes(branch.ExitConditions.Checks, branch.CompiledBranchId, "exitConditions.checks", GetBranchInputsCtx, diagnostics))
                {
                    mutated = true;
                }
            }
        }

        if (diagnostics.Any(d => !d.IsWarning))
        {
            return new WorkflowSkillBindResult(false, null, diagnostics);
        }

        if (mutated && dynamicHashParts.Count > 0)
        {
            StringBuilder sb = new();
            sb.Append("base=").Append(clone.SourceSha256).Append('\n');
            foreach ((string key, string hash) in dynamicHashParts)
            {
                sb.Append(key).Append('=').Append(hash).Append('\n');
            }

            clone.SourceSha256 = WorkflowCompiler.ComputeSha256(sb.ToString());
        }

        IReadOnlyList<WorkflowDiagnostic> validationDiags = WorkflowValidator.Validate(clone);
        diagnostics.AddRange(validationDiags);

        bool succeeded = !diagnostics.Any(d => !d.IsWarning);
        return new WorkflowSkillBindResult(succeeded, succeeded ? clone : null, diagnostics);
    }

    /// <summary>
    /// 仅对指定步骤子集（如 Runtime Splice 新插入的 Brick 步骤）执行参数化 Skill / includeDiff / requireCandidateMatchMode 绑定冻结：
    /// - 绝不触碰原图顶层 <see cref="CompiledWorkflowGraph.ContextPrefix"/>、<see cref="CompiledWorkflowGraph.Budgets"/>、
    ///   原已有步骤的 <see cref="CompiledWorkflowStep.DefaultSkillRefs"/> / <see cref="CompiledWorkflowStep.SkillRefs"/>
    ///   及原已有 <see cref="CompiledWorkflowGraph.Skills"/> 条目，确保原会话 <c>StablePrefix</c> 字节级不变。
    /// </summary>
    public static WorkflowSkillBindResult BindAndFreezeStepSubset(
        CompiledWorkflowGraph sourceGraph,
        IReadOnlySet<string> targetStepIds,
        IReadOnlyDictionary<string, string>? resolvedRootInputs,
        IWorkflowSkillResolver? skillResolver = null,
        bool runValidator = true)
    {
        ArgumentNullException.ThrowIfNull(sourceGraph);
        ArgumentNullException.ThrowIfNull(targetStepIds);

        CompiledWorkflowGraph clone = DeepCloneGraph(sourceGraph);
        Dictionary<string, string> rootInputs = WorkflowPromptComposer.ResolveRootInputs(clone, resolvedRootInputs);
        List<WorkflowDiagnostic> diagnostics = [];
        SortedDictionary<string, string> dynamicHashParts = new(StringComparer.Ordinal);
        bool mutated = false;

        IWorkflowSkillResolver resolver = skillResolver ?? WorkflowSkillStore.BuiltinOnly;

        foreach (CompiledWorkflowStep step in clone.Steps)
        {
            if (!targetStepIds.Contains(step.Id))
            {
                continue;
            }

            WorkflowTemplateContext? stepInputsCtx = null;
            WorkflowTemplateContext GetStepInputsCtx() =>
                stepInputsCtx ??= WorkflowPromptComposer.BuildInputsOnlyContextForStep(clone, step, rootInputs);

            if (step.DynamicSkillRefTemplates.Count > 0 || step.DefaultDynamicSkillRefTemplates.Count > 0)
            {
                BindStepSkills(
                    clone,
                    step.Id,
                    step.SkillRefs,
                    step.DefaultSkillRefs,
                    step.DynamicSkillRefTemplates,
                    step.DefaultDynamicSkillRefTemplates,
                    GetStepInputsCtx(),
                    resolver,
                    dynamicHashParts,
                    diagnostics);
                step.DynamicSkillRefTemplates.Clear();
                step.DefaultDynamicSkillRefTemplates.Clear();
                mutated = true;
            }

            if (!string.IsNullOrWhiteSpace(step.IncludeDiffTemplate))
            {
                step.IncludeDiff = BindIncludeDiff(step.IncludeDiffTemplate, step.Id, GetStepInputsCtx(), diagnostics);
                step.IncludeDiffTemplate = null;
                mutated = true;
            }

            if (BindStepStage2Templates(step, GetStepInputsCtx, diagnostics))
            {
                mutated = true;
            }

            if (BindCheckCandidateMatchModes(step.Checks, step.Id, "checks", GetStepInputsCtx, diagnostics))
            {
                mutated = true;
            }

            if (step.ExitConditions is not null
                && BindCheckCandidateMatchModes(step.ExitConditions.Checks, step.Id, "exitConditions.checks", GetStepInputsCtx, diagnostics))
            {
                mutated = true;
            }

            foreach (CompiledWorkflowParallelBranch branch in step.ParallelBranches)
            {
                WorkflowTemplateContext? branchInputsCtx = null;
                WorkflowTemplateContext GetBranchInputsCtx()
                {
                    if (branchInputsCtx is null)
                    {
                        CompiledWorkflowStep synthetic = branch.ToSyntheticAgentStep(step.Next);
                        branchInputsCtx = WorkflowPromptComposer.BuildInputsOnlyContextForStep(clone, synthetic, rootInputs);
                    }
                    return branchInputsCtx;
                }

                if (branch.DynamicSkillRefTemplates.Count > 0 || branch.DefaultDynamicSkillRefTemplates.Count > 0)
                {
                    BindStepSkills(
                        clone,
                        branch.CompiledBranchId,
                        branch.SkillRefs,
                        branch.DefaultSkillRefs,
                        branch.DynamicSkillRefTemplates,
                        branch.DefaultDynamicSkillRefTemplates,
                        GetBranchInputsCtx(),
                        resolver,
                        dynamicHashParts,
                        diagnostics);
                    branch.DynamicSkillRefTemplates.Clear();
                    branch.DefaultDynamicSkillRefTemplates.Clear();
                    mutated = true;
                }

                if (!string.IsNullOrWhiteSpace(branch.IncludeDiffTemplate))
                {
                    branch.IncludeDiff = BindIncludeDiff(branch.IncludeDiffTemplate, branch.CompiledBranchId, GetBranchInputsCtx(), diagnostics);
                    branch.IncludeDiffTemplate = null;
                    mutated = true;
                }

                if (!string.IsNullOrWhiteSpace(branch.SessionKey) && WorkflowTemplateRenderer.ContainsTemplateToken(branch.SessionKey))
                {
                    branch.SessionKey = WorkflowTemplateRenderer.Render(branch.SessionKey, GetBranchInputsCtx()).Trim();
                    mutated = true;
                }

                if (branch.ExitConditions is not null
                    && BindCheckCandidateMatchModes(branch.ExitConditions.Checks, branch.CompiledBranchId, "exitConditions.checks", GetBranchInputsCtx, diagnostics))
                {
                    mutated = true;
                }
            }
        }

        if (diagnostics.Any(d => !d.IsWarning))
        {
            return new WorkflowSkillBindResult(false, null, diagnostics);
        }

        if (mutated && dynamicHashParts.Count > 0)
        {
            StringBuilder sb = new();
            sb.Append("base=").Append(clone.SourceSha256).Append('\n');
            foreach ((string key, string hash) in dynamicHashParts)
            {
                sb.Append(key).Append('=').Append(hash).Append('\n');
            }

            clone.SourceSha256 = WorkflowCompiler.ComputeSha256(sb.ToString());
        }

        if (runValidator)
        {
            IReadOnlyList<WorkflowDiagnostic> validationDiags = WorkflowValidator.Validate(clone);
            diagnostics.AddRange(validationDiags);
        }

        bool succeeded = !diagnostics.Any(d => !d.IsWarning);
        return new WorkflowSkillBindResult(succeeded, succeeded ? clone : null, diagnostics);
    }

    public static CompiledWorkflowGraph DeepCloneGraph(CompiledWorkflowGraph source)
    {
        string json = JsonSerializer.Serialize(source, BoardJsonOptions.McpCompact);
        return JsonSerializer.Deserialize<CompiledWorkflowGraph>(json, BoardJsonOptions.McpCompact)
            ?? throw new InvalidOperationException($"无法深拷贝工作流编译图 '{source.WorkflowId}'。");
    }

    private static WorkflowDiffMode BindIncludeDiff(
        string template,
        string ownerId,
        WorkflowTemplateContext inputsCtx,
        List<WorkflowDiagnostic> diagnostics)
    {
        string rendered = WorkflowTemplateRenderer.ContainsTemplateToken(template)
            ? WorkflowTemplateRenderer.Render(template, inputsCtx).Trim()
            : template.Trim();

        if (string.IsNullOrEmpty(rendered) || string.Equals(rendered, "none", StringComparison.OrdinalIgnoreCase))
        {
            return WorkflowDiffMode.None;
        }

        if (string.Equals(rendered, "round", StringComparison.OrdinalIgnoreCase))
        {
            return WorkflowDiffMode.Round;
        }

        if (string.Equals(rendered, "cumulative", StringComparison.OrdinalIgnoreCase))
        {
            return WorkflowDiffMode.Cumulative;
        }

        if (string.Equals(rendered, "since_last_review", StringComparison.OrdinalIgnoreCase)
            || string.Equals(rendered, "sincelastreview", StringComparison.OrdinalIgnoreCase)
            || string.Equals(rendered, "since-last-review", StringComparison.OrdinalIgnoreCase))
        {
            return WorkflowDiffMode.SinceLastReview;
        }

        diagnostics.Add(new WorkflowDiagnostic(
            "INVALID_INCLUDE_DIFF",
            $"步骤 '{ownerId}' 的 includeDiff 运行期绑定结果 '{rendered}' 无效（允许值：none, round, cumulative, since_last_review）。",
            ownerId));
        return WorkflowDiffMode.None;
    }

    private static bool BindStepStage2Templates(
        CompiledWorkflowStep step,
        Func<WorkflowTemplateContext> getInputsCtx,
        List<WorkflowDiagnostic> diagnostics)
    {
        bool mutated = false;

        if (!string.IsNullOrWhiteSpace(step.MaxIterationsTemplate))
        {
            string rendered = WorkflowTemplateRenderer.ContainsTemplateToken(step.MaxIterationsTemplate)
                ? WorkflowTemplateRenderer.Render(step.MaxIterationsTemplate, getInputsCtx()).Trim()
                : step.MaxIterationsTemplate.Trim();
            if (int.TryParse(rendered, NumberStyles.Integer, CultureInfo.InvariantCulture, out int parsed)
                && parsed >= WorkflowLimits.MinMaxIterations
                && parsed <= WorkflowLimits.MaxMaxIterations)
            {
                step.MaxIterations = parsed;
            }
            else
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_MAX_ITERATIONS",
                    $"步骤 '{step.Id}' 的 maxIterations 运行期绑定结果 '{rendered}' 无效（须为 {WorkflowLimits.MinMaxIterations}..{WorkflowLimits.MaxMaxIterations} 之间的整数）。",
                    step.Id));
            }

            step.MaxIterationsTemplate = null;
            mutated = true;
        }

        if (!string.IsNullOrWhiteSpace(step.SkipPassedBranchesTemplate))
        {
            string rendered = WorkflowTemplateRenderer.ContainsTemplateToken(step.SkipPassedBranchesTemplate)
                ? WorkflowTemplateRenderer.Render(step.SkipPassedBranchesTemplate, getInputsCtx()).Trim()
                : step.SkipPassedBranchesTemplate.Trim();
            if (WorkflowCompiler.TryParseFlexibleBool(rendered, out bool parsedSkip))
            {
                step.SkipPassedBranches = parsedSkip;
            }
            else
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_SKIP_PASSED_BRANCHES",
                    $"步骤 '{step.Id}' 的 skipPassedBranches 运行期绑定结果 '{rendered}' 无效（须为 true 或 false）。",
                    step.Id));
            }

            step.SkipPassedBranchesTemplate = null;
            mutated = true;
        }

        if (!string.IsNullOrWhiteSpace(step.AutoConvergeAtMaxIterationsTemplate))
        {
            string rendered = WorkflowTemplateRenderer.ContainsTemplateToken(step.AutoConvergeAtMaxIterationsTemplate)
                ? WorkflowTemplateRenderer.Render(step.AutoConvergeAtMaxIterationsTemplate, getInputsCtx()).Trim()
                : step.AutoConvergeAtMaxIterationsTemplate.Trim();
            if (WorkflowCompiler.TryParseFlexibleBool(rendered, out bool parsedAuto))
            {
                step.AutoConvergeAtMaxIterations = parsedAuto;
            }
            else
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_AUTO_CONVERGE_VALUE",
                    $"步骤 '{step.Id}' 的 autoConvergeAtMaxIterations 运行期绑定结果 '{rendered}' 无效（须为 true 或 false）。",
                    step.Id));
            }

            step.AutoConvergeAtMaxIterationsTemplate = null;
            mutated = true;
        }

        if (!string.IsNullOrWhiteSpace(step.SessionKey) && WorkflowTemplateRenderer.ContainsTemplateToken(step.SessionKey))
        {
            step.SessionKey = WorkflowTemplateRenderer.Render(step.SessionKey, getInputsCtx()).Trim();
            mutated = true;
        }

        return mutated;
    }

    private static bool BindCheckCandidateMatchModes(
        List<CompiledWorkflowCheckItem> checks,
        string ownerId,
        string fieldLabel,
        Func<WorkflowTemplateContext> getInputsCtx,
        List<WorkflowDiagnostic> diagnostics)
    {
        bool anyMutated = false;
        for (int i = 0; i < checks.Count; i++)
        {
            CompiledWorkflowCheckItem item = checks[i];
            if (string.IsNullOrWhiteSpace(item.RequireCandidateMatchMode)
                || !WorkflowTemplateRenderer.ContainsTemplateToken(item.RequireCandidateMatchMode))
            {
                continue;
            }

            string rendered = WorkflowTemplateRenderer.Render(item.RequireCandidateMatchMode, getInputsCtx()).Trim().ToLowerInvariant();
            if (string.IsNullOrEmpty(rendered))
            {
                item.RequireCandidateMatchMode = "auto";
            }
            else if (rendered is "true" or "false" or "auto")
            {
                item.RequireCandidateMatchMode = rendered;
            }
            else
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_CHECK_CANDIDATE_MATCH_MODE",
                    $"步骤 '{ownerId}' 的 {fieldLabel}[{i}].requireCandidateMatchMode 运行期绑定结果 '{rendered}' 无效，允许值：true, false, auto。",
                    ownerId));
            }

            anyMutated = true;
        }

        return anyMutated;
    }

    private static void BindBudgets(
        CompiledWorkflowGraph graph,
        CompiledWorkflowBudgets budgets,
        Dictionary<string, string> rootInputs,
        List<WorkflowDiagnostic> diagnostics,
        ref bool mutated)
    {
        WorkflowTemplateContext rootCtx = new()
        {
            WorkflowId = graph.WorkflowId,
            Inputs = rootInputs
        };

        if (!string.IsNullOrWhiteSpace(budgets.MaxTotalTokensTemplate))
        {
            string rendered = WorkflowTemplateRenderer.ContainsTemplateToken(budgets.MaxTotalTokensTemplate)
                ? WorkflowTemplateRenderer.Render(budgets.MaxTotalTokensTemplate, rootCtx).Trim()
                : budgets.MaxTotalTokensTemplate.Trim();

            if (string.IsNullOrEmpty(rendered))
            {
                budgets.MaxTotalTokens = null;
            }
            else if (long.TryParse(rendered, NumberStyles.Integer, CultureInfo.InvariantCulture, out long parsed) && parsed >= 0)
            {
                budgets.MaxTotalTokens = parsed > 0 ? parsed : null;
            }
            else
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_BUDGET_VALUE",
                    $"budgets.maxTotalTokens 运行期绑定结果 '{rendered}' 无效（须为非负整数或空串/0）。"));
            }

            mutated = true;
        }

        if (!string.IsNullOrWhiteSpace(budgets.MaxEstimatedCostUsdTemplate))
        {
            string rendered = WorkflowTemplateRenderer.ContainsTemplateToken(budgets.MaxEstimatedCostUsdTemplate)
                ? WorkflowTemplateRenderer.Render(budgets.MaxEstimatedCostUsdTemplate, rootCtx).Trim()
                : budgets.MaxEstimatedCostUsdTemplate.Trim();

            if (string.IsNullOrEmpty(rendered))
            {
                budgets.MaxEstimatedCostUsd = null;
            }
            else if (decimal.TryParse(rendered, NumberStyles.Float, CultureInfo.InvariantCulture, out decimal parsed) && parsed >= 0m)
            {
                budgets.MaxEstimatedCostUsd = parsed > 0m ? parsed : null;
            }
            else
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_BUDGET_VALUE",
                    $"budgets.maxEstimatedCostUsd 运行期绑定结果 '{rendered}' 无效（须为非负数值或空串/0）。"));
            }

            mutated = true;
        }
    }

    private static void BindStepSkills(
        CompiledWorkflowGraph graph,
        string ownerId,
        List<string> skillRefs,
        List<string> defaultSkillRefs,
        List<string> dynamicTemplates,
        List<string> defaultDynamicTemplates,
        WorkflowTemplateContext inputsCtx,
        IWorkflowSkillResolver resolver,
        SortedDictionary<string, string> dynamicHashParts,
        List<WorkflowDiagnostic> diagnostics)
    {
        HashSet<string> defaultDynamicSet = new(defaultDynamicTemplates, StringComparer.Ordinal);
        HashSet<string> seenSkillRefs = new(skillRefs, StringComparer.Ordinal);
        HashSet<string> seenDefaultRefs = new(defaultSkillRefs, StringComparer.Ordinal);

        foreach (string template in dynamicTemplates)
        {
            bool fromDefault = defaultDynamicSet.Contains(template);
            string rendered = WorkflowTemplateRenderer.Render(template, inputsCtx);
            if (string.IsNullOrWhiteSpace(rendered))
            {
                continue;
            }

            string[] tokens = rendered.Split([',', ';'], StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);
            foreach (string rawRef in tokens)
            {
                if (string.IsNullOrWhiteSpace(rawRef))
                {
                    continue;
                }

                WorkflowSkillResolveResult resolved = resolver.ResolveSkill(rawRef);
                if (!resolved.Succeeded || resolved.Skill is null)
                {
                    WorkflowDiagnostic err = resolved.Error ?? new WorkflowDiagnostic("SKILL_NOT_FOUND", $"未找到动态引用的 Skill '{rawRef}'。");
                    diagnostics.Add(new WorkflowDiagnostic(err.Code, err.Message, ownerId, err.IsWarning));
                    continue;
                }

                WorkflowSkillDocument doc = resolved.Skill;
                if (doc.ByteLength > WorkflowLimits.MaxSkillBytes)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "SKILL_TOO_LARGE",
                        $"步骤 '{ownerId}' 动态引用的 Skill '{doc.CanonicalRef}' 体积为 {doc.ByteLength} 字节，超过单 Skill 上限 {WorkflowLimits.MaxSkillBytes} 字节。",
                        ownerId));
                    continue;
                }

                if (fromDefault && seenDefaultRefs.Add(doc.CanonicalRef))
                {
                    defaultSkillRefs.Add(doc.CanonicalRef);
                }

                if (seenSkillRefs.Add(doc.CanonicalRef))
                {
                    skillRefs.Add(doc.CanonicalRef);
                }

                if (!graph.Skills.ContainsKey(doc.CanonicalRef))
                {
                    graph.Skills[doc.CanonicalRef] = new CompiledWorkflowSkill
                    {
                        CanonicalRef = doc.CanonicalRef,
                        BareId = doc.BareId,
                        Name = doc.Name,
                        Description = doc.Description,
                        Tags = [.. doc.Tags],
                        DiscoverySource = doc.DiscoverySource,
                        ContentSha256 = doc.ContentSha256,
                        ByteLength = doc.ByteLength,
                        Content = doc.Content
                    };
                }

                dynamicHashParts[$"skill:{doc.CanonicalRef}"] = doc.ContentSha256;
            }
        }
    }
}
