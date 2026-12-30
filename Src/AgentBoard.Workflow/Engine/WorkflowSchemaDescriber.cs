using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Workflow.Engine;

public sealed class WorkflowSchemaContext
{
    public required WorkflowLibraryStore Library { get; init; }
    public WorkflowSkillStore? SkillStore { get; init; }
    public string? RepoId { get; init; }
    public IReadOnlyDictionary<string, WorkflowSchemaModelTier>? ModelTiers { get; init; }
    public IReadOnlyList<string>? AvailableAdapters { get; init; }
    public IReadOnlyList<string>? VerifyPresets { get; init; }
    public IReadOnlyList<WorkflowSchemaCheckPreset>? CheckPresets { get; init; }
}

public sealed record WorkflowSchemaModelTier(string? Adapter, string? Model);

public sealed record WorkflowSchemaCheckPreset(
    string Name,
    string? Description,
    int? TimeoutSeconds);

public sealed record WorkflowSchemaTemplateSummary(
    string Ref,
    string Kind,
    string Name,
    IReadOnlyDictionary<string, string> Inputs,
    IReadOnlyList<string> Exits);

public sealed record WorkflowSchemaSkillSummary(
    string Ref,
    string Name,
    string Source,
    IReadOnlyList<string> Tags,
    int Bytes);

public sealed record WorkflowSchemaDescription(
    int SchemaVersion,
    string? RepoId,
    object Limits,
    IReadOnlyDictionary<string, string> StepKinds,
    IReadOnlyDictionary<string, IReadOnlyList<string>> Enums,
    IReadOnlyDictionary<string, string> ExitConditionPrimitives,
    IReadOnlyList<string> TemplateVariables,
    IReadOnlyList<WorkflowSchemaTemplateSummary> BuiltinTemplates,
    IReadOnlyList<WorkflowSchemaSkillSummary> AvailableSkills,
    int TotalAvailableSkills,
    IReadOnlyDictionary<string, WorkflowSchemaModelTier> ModelTiers,
    IReadOnlyList<string> AvailableAdapters,
    IReadOnlyList<string> VerifyPresets,
    IReadOnlyList<WorkflowSchemaCheckPreset> CheckPresets);

/// <summary>
/// 生成紧凑（约 5 KB）且权威的 Workflow DSL 编排元数据描述，供 AI 编排工作流与前端 Studio 选择器使用。
/// </summary>
public static class WorkflowSchemaDescriber
{
    public const int MaxInlineSkills = 24;

    public static WorkflowSchemaDescription Describe(WorkflowSchemaContext context)
    {
        ArgumentNullException.ThrowIfNull(context);
        ArgumentNullException.ThrowIfNull(context.Library);

        WorkflowSkillStore skillStore = context.SkillStore ?? context.Library.SkillStore;

        object limits = new
        {
            maxYamlBytes = WorkflowLimits.MaxYamlBytes,
            maxTotalSteps = WorkflowLimits.MaxAllowedTotalSteps,
            defaultMaxTotalSteps = WorkflowLimits.DefaultMaxTotalSteps,
            maxSubflowDepth = WorkflowLimits.MaxSubflowDepth,
            maxIterations = WorkflowLimits.MaxMaxIterations,
            defaultMaxSlotReuseTurns = WorkflowLimits.DefaultMaxSlotReuseTurns,
            maxSlotReuseTurns = WorkflowLimits.MaxMaxSlotReuseTurns,
            maxExitRejections = WorkflowLimits.MaxMaxExitConditionRejections,
            maxSkillBytes = WorkflowLimits.MaxSkillBytes,
            maxStepSkillsBytes = WorkflowLimits.MaxStepSkillsTotalBytes,
            maxSkillsPerStep = WorkflowLimits.MaxSkillsPerStep,
            maxParallelBranches = WorkflowLimits.MaxParallelBranches,
            maxContextPrefixFiles = WorkflowLimits.MaxContextPrefixFiles,
            maxContextPrefixBytes = WorkflowLimits.MaxContextPrefixMaxBytes,
            knowledgeMaxItems = WorkflowLimits.MaxKnowledgeMaxItems,
            knowledgeMaxBytes = WorkflowLimits.MaxKnowledgeMaxBytes
        };

        Dictionary<string, string> stepKinds = new(StringComparer.Ordinal)
        {
            ["agent"] = "AI步骤:next*,startsNewRound?,when?,workspace,session,adapter,model,prompt/promptFile,skills[],knowledge{},checkpoint,includeDiff,resourceLock,evidenceKind,governanceBridge,outputs[],exitConditions{}",
            ["parallel"] = "只读扇出:parallelBranches[](read_only+fresh,1..6),joinMode(all|fail_fast),next",
            ["approval"] = "人工审批:onApprove,onReject,when?,approvalMode?(required_human|orchestrator_or_human),artifactPaths[],requireNoteOnReject,maxIterations/onMaxIterations",
            ["verify"] = "托管验证:mode(test_queue|check|check_preset|command),onPass,onFail,verifyPreset/checkPreset/checks[],match,maxIterations/onMaxIterations",
            ["decision"] = "分支决策:branches[{name,target,role,countsTowardLoop,startsNewRound}],maxIterations/onMaxIterations",
            ["publish"] = "分支交付(task_bound):mode(push_branch|merge_branch),targetBranch,remoteBranch,onPass,onFail",
            ["deliver"] = "终态交付:mode(auto|merge_queue|branch_only|complete),targetBranch,pushBranch,remoteBranch,summaryTemplate,walkthroughPath,onMergeFail",
            ["subflow"] = "子流程:uses,with{},exits{}"
        };

        Dictionary<string, IReadOnlyList<string>> enums = new(StringComparer.Ordinal)
        {
            ["workspace"] = ["inherit", "read_only", "isolated"],
            ["approvalMode"] = ["required_human", "orchestrator_or_human"],
            ["session"] = ["reuse", "fresh"],
            ["sessionLocalFallback"] = ["same_session", "subagent", "error"],
            ["parallelJoinMode"] = ["all", "fail_fast"],
            ["checkpointMode"] = ["none", "before", "after", "both"],
            ["diffMode"] = ["none", "round", "cumulative", "since_last_review"],
            ["verifyMode"] = ["test_queue", "check", "check_preset", "command"],
            ["checkMatch"] = ["all", "any"],
            ["deliverMode"] = ["auto", "merge_queue", "branch_only", "complete"],
            ["publishMode"] = ["push_branch", "merge_branch"],
            ["decisionRole"] = ["pass", "fail", "escalate"],
            ["evidenceKind"] = ["none", "plan", "review", "code", "walkthrough", "artifact"],
            ["governanceBridge"] = ["none", "submit_plan", "update_plan", "record_review", "record_parent_audit", "record_lesson"],
            ["knowledgeSourceKind"] = ["lesson", "task", "audit", "workflow", "all"],
            ["knowledgeScope"] = ["repo", "task", "task_first"],
            ["knowledgeMode"] = ["search", "pinned"],
            ["modelTier"] = ["lite", "flash", "pro"]
        };

        Dictionary<string, string> exitPrimitives = new(StringComparer.Ordinal)
        {
            ["artifact_exists"] = "artifactPath,pathScope?,nonEmpty?,minBytes?,maxBytes?,containsRegex?,notContainsRegex?,requiredJsonKeys[]?,requiredJsonArrayKeys[]?",
            ["required_outputs"] = "required outputs[] exist & non-empty",
            ["verdict"] = "artifactPath?,verdictField?,passValues[],failValues[],maxBlockingFindings?",
            ["reviewer_independent"] = "againstStepId?,stepIds[]?,requireDistinctReviewers?,requireCandidateMatchMode?",
            ["test_passed"] = "verifyPreset?(default)",
            ["workspace_clean"] = "no uncommitted changes",
            ["has_changes"] = "has commits/changes vs baseline",
            ["scope_compliant"] = "within AllowedScopes & not ExcludedScopes",
            ["expression"] = "safe boolean expression"
        };

        List<string> templateVars =
        [
            "inputs.<name>",
            "steps.<stepId>.{summary|output|verdict|branch|artifactPath|artifacts.<k>|fields.<k>|candidateFingerprint|error}",
            "run.{id|workflowId|storageDir|round|totalTokens|estimatedCostUsd|cacheHitRate|roundStartCheckpointId|lastCheckpointId}",
            "task.{id|title|description|branch|worktreePath}",
            "step.{id|localId|globalAttempt|loopIteration}",
            "harness.{auditSubagentGuidance|subagentGuidance}"
        ];

        List<WorkflowSchemaTemplateSummary> builtins = [];
        foreach (WorkflowLibrarySummary summary in context.Library.List(layerFilter: WorkflowSourceLayer.Builtin, includeShadowed: true))
        {
            if (!context.Library.TryGet(summary.CanonicalRef, out WorkflowSourceDocument? doc, out _) || doc is null)
            {
                continue;
            }

            WorkflowParseResult parsed = WorkflowYamlParser.Parse(doc.YamlContent);
            if (!parsed.Succeeded || parsed.Definition is null)
            {
                continue;
            }

            Dictionary<string, string> inputSigs = new(StringComparer.Ordinal);
            foreach ((string key, WorkflowInputSpec spec) in parsed.Definition.Inputs)
            {
                string shortType = spec.Type switch
                {
                    "string" => "str",
                    "boolean" => "bool",
                    "integer" => "int",
                    "number" => "num",
                    _ => spec.Type
                };
                string? compactDefault = !string.IsNullOrEmpty(spec.Default)
                    ? (spec.Default.Length > 12 ? spec.Default[..12] + "…" : spec.Default)
                    : null;
                string sig = compactDefault is not null
                    ? $"{shortType}={compactDefault}"
                    : (spec.Required ? $"{shortType}*" : shortType);
                inputSigs[key] = sig;
            }

            builtins.Add(new WorkflowSchemaTemplateSummary(
                summary.CanonicalRef,
                summary.Kind.ToString().ToLowerInvariant(),
                summary.Name,
                inputSigs,
                [.. parsed.Definition.Exits]));
        }

        IReadOnlyList<WorkflowSkillSummary> allSkills = skillStore.List(includeShadowed: false);
        List<WorkflowSchemaSkillSummary> skillSummaries = allSkills
            .Take(MaxInlineSkills)
            .Select(s => new WorkflowSchemaSkillSummary(
                s.CanonicalRef,
                s.Name,
                s.DiscoverySource,
                s.Tags,
                s.ByteLength))
            .ToList();

        return new WorkflowSchemaDescription(
            SchemaVersion: 1,
            RepoId: context.RepoId,
            Limits: limits,
            StepKinds: stepKinds,
            Enums: enums,
            ExitConditionPrimitives: exitPrimitives,
            TemplateVariables: templateVars,
            BuiltinTemplates: builtins,
            AvailableSkills: skillSummaries,
            TotalAvailableSkills: allSkills.Count,
            ModelTiers: context.ModelTiers ?? new Dictionary<string, WorkflowSchemaModelTier>(StringComparer.Ordinal),
            AvailableAdapters: context.AvailableAdapters ?? [],
            VerifyPresets: context.VerifyPresets ?? [],
            CheckPresets: context.CheckPresets ?? []);
    }
}
