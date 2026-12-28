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
            ["agent"] = "AI单向步骤：next(必填), startsNewRound?, when?(仅inputs.*), workspace, session, adapter, model, prompt/promptFile, skills[](支持{{inputs.*}}), knowledge{}, checkpoint, includeDiff, resourceLock, evidenceKind, governanceBridge, outputs[], exitConditions{}",
            ["parallel"] = "只读并发扇出：parallelBranches[](read_only+fresh,1..6), joinMode(all|fail_fast), next",
            ["approval"] = "人工审批门禁：onApprove, onReject, when?(仅inputs.*), artifactPaths[], requireNoteOnReject, maxIterations/onMaxIterations",
            ["verify"] = "服务端托管验证：mode(test_queue|check|check_preset|command), onPass, onFail, verifyPreset/checkPreset/checks[], match(all|any), maxIterations/onMaxIterations",
            ["decision"] = "结构化分支决策（入边须来自verify/review/全review parallel）：branches[{name,target,role,countsTowardLoop,startsNewRound}], maxIterations/onMaxIterations",
            ["publish"] = "非终态分阶段分支交付（仅task_bound）：mode(push_branch|merge_branch), targetBranch, remoteBranch, onPass, onFail",
            ["deliver"] = "唯一正常终态交付：mode(auto|merge_queue|branch_only|complete), targetBranch, pushBranch, remoteBranch, summaryTemplate, walkthroughPath, onMergeFail",
            ["subflow"] = "子流程嵌套调用：uses, with{}, exits{}"
        };

        Dictionary<string, IReadOnlyList<string>> enums = new(StringComparer.Ordinal)
        {
            ["workspace"] = ["inherit", "read_only", "isolated"],
            ["session"] = ["reuse", "fresh"],
            ["sessionLocalFallback"] = ["same_session", "subagent", "error"],
            ["parallelJoinMode"] = ["all", "fail_fast"],
            ["checkpointMode"] = ["none", "before", "after", "both"],
            ["diffMode"] = ["none", "round", "cumulative"],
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
            ["artifact_exists"] = "artifactPath, pathScope?(storage|workspace|auto), nonEmpty?, minBytes?, maxBytes?, containsRegex?, notContainsRegex?, requiredJsonKeys[]?, requiredJsonArrayKeys[]?",
            ["required_outputs"] = "检查本步全部 outputs[].required=true 产物存在且非空",
            ["verdict"] = "artifactPath?, verdictField?(默认verdict), passValues[], failValues[], maxBlockingFindings?",
            ["reviewer_independent"] = "againstStepId?, stepIds[]?, requireDistinctReviewers?(默认true), requireCandidateMatchMode?(true|false|auto)",
            ["test_passed"] = "verifyPreset?(默认default)",
            ["workspace_clean"] = "要求当前工作区无未提交脏改动",
            ["has_changes"] = "要求相对基线存在有效提交或改动",
            ["scope_compliant"] = "要求改动严格满足 AllowedScopes/ExcludedScopes",
            ["expression"] = "expression(受限安全布尔表达式)"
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
                string sig = spec.Default is not null
                    ? $"{spec.Type}={spec.Default}"
                    : (spec.Required ? $"{spec.Type}*" : spec.Type);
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
