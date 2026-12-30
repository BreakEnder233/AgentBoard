using System.Globalization;
using System.Security.Cryptography;
using System.Text;
using AgentBoard.Core.Vcs;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Workflow.Dsl;

public sealed record WorkflowSourceDocument(
    string CanonicalRef,
    string BareId,
    WorkflowSourceLayer Layer,
    string YamlContent,
    string SourceSha256,
    string? RootDirectory,
    string? FilePath,
    bool IsReadOnly);

public sealed record WorkflowPromptFileResult(
    bool Succeeded,
    string? Content,
    string? Sha256,
    WorkflowDiagnostic? Error);

public interface IWorkflowSourceResolver
{
    WorkflowSourceDocument? ResolveWorkflow(string workflowRef);
    WorkflowPromptFileResult ResolvePromptFile(WorkflowSourceDocument ownerDocument, string promptFileRelativePath);
}

/// <summary>
/// 编译期工作流展平器：将嵌套 subflow 展平为 &lt;instanceId&gt;/&lt;localStepId&gt;，执行递归环与 5 层深度拦截、
/// 单遍 {{steps.&lt;local&gt;.*}} 重写、父变量隔离校验、promptFile 内联加载与源码指纹冻结。
/// </summary>
public sealed partial class WorkflowCompiler
{
    private readonly IWorkflowSourceResolver? _sourceResolver;
    private readonly IWorkflowSkillResolver? _skillResolver;

    public WorkflowCompiler(
        IWorkflowSourceResolver? sourceResolver = null,
        IWorkflowSkillResolver? skillResolver = null)
    {
        _sourceResolver = sourceResolver;
        _skillResolver = skillResolver ?? sourceResolver as IWorkflowSkillResolver;
    }

    public WorkflowCompileResult Compile(WorkflowSourceDocument rootDocument, bool runValidator = true)
    {
        ArgumentNullException.ThrowIfNull(rootDocument);

        List<WorkflowDiagnostic> diagnostics = [];
        WorkflowParseResult parseResult = WorkflowYamlParser.Parse(rootDocument.YamlContent);
        if (!parseResult.Succeeded || parseResult.Definition is null)
        {
            if (parseResult.Error is not null)
            {
                diagnostics.Add(parseResult.Error);
            }

            return new WorkflowCompileResult(false, null, diagnostics);
        }

        WorkflowDefinition rootDef = parseResult.Definition;
        return CompileDefinition(rootDocument, rootDef, runValidator);
    }

    public WorkflowCompileResult CompileDefinition(
        WorkflowSourceDocument rootDocument,
        WorkflowDefinition rootDef,
        bool runValidator = true)
    {
        ArgumentNullException.ThrowIfNull(rootDocument);
        ArgumentNullException.ThrowIfNull(rootDef);

        List<WorkflowDiagnostic> diagnostics = [];
        if (rootDef.SchemaVersion != 1)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "UNSUPPORTED_SCHEMA_VERSION",
                $"不支持的 schemaVersion '{rootDef.SchemaVersion}'，当前仅支持 schemaVersion: 1。"));
        }

        if (string.IsNullOrWhiteSpace(rootDef.Id))
        {
            rootDef.Id = rootDocument.BareId;
        }
        else if (!WorkflowLimits.IsValidBareWorkflowId(rootDef.Id))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_WORKFLOW_ID",
                $"工作流 ID '{rootDef.Id}' 不符合白名单规则 {WorkflowLimits.BareWorkflowIdRegex()}。"));
        }

        int maxTotalSteps = rootDef.MaxTotalSteps ?? WorkflowLimits.DefaultMaxTotalSteps;
        if (maxTotalSteps < 1 || maxTotalSteps > WorkflowLimits.MaxAllowedTotalSteps)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_MAX_TOTAL_STEPS",
                $"maxTotalSteps 必须在 1..{WorkflowLimits.MaxAllowedTotalSteps} 之间，当前值：{maxTotalSteps}。"));
        }

        List<CompiledWorkflowStep> compiledSteps = [];
        Dictionary<string, CompiledSubflowDomain> domains = new(StringComparer.Ordinal);
        Dictionary<string, CompiledWorkflowSkill> compiledSkills = new(StringComparer.Ordinal);
        SortedDictionary<string, string> hashParts = new(StringComparer.Ordinal)
        {
            [$"workflow:{rootDocument.CanonicalRef}"] = rootDocument.SourceSha256
        };
        HashSet<string> activeSubflowStack = new(StringComparer.Ordinal)
        {
            rootDocument.CanonicalRef
        };

        CompiledWorkflowContextPrefix? compiledContextPrefix = null;
        CompiledWorkflowBudgets? compiledBudgets = null;
        string? resolvedEntry = FlattenDocument(
            rootDocument,
            rootDef,
            instancePrefix: null,
            parentDomainId: null,
            subflowStack: [],
            callerExitTargets: null,
            inheritedDefaultKnowledge: null,
            depth: 0,
            activeSubflowStack,
            compiledSteps,
            domains,
            compiledSkills,
            hashParts,
            diagnostics,
            out compiledContextPrefix,
            out compiledBudgets);

        if (diagnostics.Any(d => !d.IsWarning) || string.IsNullOrWhiteSpace(resolvedEntry))
        {
            return new WorkflowCompileResult(false, null, diagnostics);
        }

        string compositeSha256 = ComputeCompositeSha256(hashParts);
        CompiledWorkflowGraph graph = new()
        {
            SchemaVersion = rootDef.SchemaVersion,
            WorkflowId = rootDocument.CanonicalRef,
            SourceLayer = rootDocument.Layer,
            Name = string.IsNullOrWhiteSpace(rootDef.Name) ? rootDef.Id : rootDef.Name,
            Description = rootDef.Description ?? string.Empty,
            Kind = rootDef.Kind,
            SourceSha256 = compositeSha256,
            EntryStepId = resolvedEntry,
            MaxTotalSteps = maxTotalSteps,
            Brick = CloneBrickMetadata(rootDef.Brick),
            Inputs = new Dictionary<string, WorkflowInputSpec>(rootDef.Inputs, StringComparer.Ordinal),
            Exits = [.. rootDef.Exits],
            ContextPrefix = compiledContextPrefix,
            Budgets = compiledBudgets,
            Steps = compiledSteps,
            SubflowDomains = domains,
            Skills = compiledSkills
        };

        ResolveAndValidateDefaultTemplates(graph, diagnostics);

        if (runValidator)
        {
            IReadOnlyList<WorkflowDiagnostic> validationDiagnostics = WorkflowValidator.Validate(graph);
            diagnostics.AddRange(validationDiagnostics);
        }

        bool succeeded = !diagnostics.Any(d => !d.IsWarning);
        return new WorkflowCompileResult(succeeded, succeeded ? graph : null, diagnostics);
    }

    public WorkflowCompileResult CompileFromYaml(
        string yamlContent,
        string canonicalRef = "global:inline",
        WorkflowSourceLayer layer = WorkflowSourceLayer.Global,
        string? rootDirectory = null,
        bool runValidator = true)
    {
        string bareId = StripLayerPrefix(canonicalRef);
        string sha = ComputeSha256(yamlContent ?? string.Empty);
        WorkflowSourceDocument doc = new(
            canonicalRef,
            bareId,
            layer,
            yamlContent ?? string.Empty,
            sha,
            rootDirectory,
            FilePath: null,
            IsReadOnly: layer == WorkflowSourceLayer.Builtin);
        return Compile(doc, runValidator);
    }

    private string? FlattenDocument(
        WorkflowSourceDocument document,
        WorkflowDefinition def,
        string? instancePrefix,
        string? parentDomainId,
        IReadOnlyList<string> subflowStack,
        IReadOnlyDictionary<string, (string TargetStepId, bool CrossesParentExit, string? ParentExitName)>? callerExitTargets,
        CompiledWorkflowKnowledgeConfig? inheritedDefaultKnowledge,
        int depth,
        HashSet<string> activeSubflowStack,
        List<CompiledWorkflowStep> compiledSteps,
        Dictionary<string, CompiledSubflowDomain> domains,
        Dictionary<string, CompiledWorkflowSkill> compiledSkills,
        SortedDictionary<string, string> hashParts,
        List<WorkflowDiagnostic> diagnostics,
        out CompiledWorkflowContextPrefix? compiledContextPrefix,
        out CompiledWorkflowBudgets? compiledBudgets)
    {
        compiledContextPrefix = null;
        compiledBudgets = null;
        string scopeLabel = instancePrefix ?? document.CanonicalRef;

        if (def.Steps.Count == 0)
        {
            diagnostics.Add(new WorkflowDiagnostic("EMPTY_STEPS", $"工作流 '{scopeLabel}' 至少需要包含一个步骤。"));
            return null;
        }

        HashSet<string> localStepIds = new(StringComparer.Ordinal);
        Dictionary<string, WorkflowStepDefinition> localStepMap = new(StringComparer.Ordinal);
        foreach (WorkflowStepDefinition step in def.Steps)
        {
            if (!WorkflowLimits.IsValidStepId(step.Id))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_STEP_ID",
                    $"步骤 ID '{step.Id}' 无效（仅允许字母/数字/下划线/连字符且不能以符号开头）。",
                    step.Id));
                continue;
            }

            if (!localStepIds.Add(step.Id))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "DUPLICATE_STEP_ID",
                    $"工作流 '{scopeLabel}' 中存在重复的步骤 ID '{step.Id}'。",
                    PrefixStepId(instancePrefix, step.Id)));
                continue;
            }

            localStepMap[step.Id] = step;
        }

        HashSet<string> declaredExits = new(StringComparer.Ordinal);
        if (def.Kind == WorkflowKind.Subflow)
        {
            foreach (string exitName in def.Exits)
            {
                if (!WorkflowLimits.IsValidStepId(exitName))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "INVALID_SUBFLOW_EXIT",
                        $"子流程 '{scopeLabel}' 声明了无效的出口名 '{exitName}'。"));
                    continue;
                }

                if (localStepIds.Contains(exitName))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "EXIT_CONFLICTS_WITH_STEP",
                        $"子流程 '{scopeLabel}' 的出口名 '{exitName}' 与本地步骤 ID 冲突。"));
                    continue;
                }

                declaredExits.Add(exitName);
            }
        }
        else if (def.Exits.Count > 0)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "WORKFLOW_EXITS_NOT_ALLOWED",
                $"顶层 workflow '{scopeLabel}' 不应声明 subflow exits（仅 kind: subflow 可声明 exits）。"));
        }

        if (string.IsNullOrWhiteSpace(def.Entry) || !localStepMap.ContainsKey(def.Entry))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_ENTRY_STEP",
                $"工作流 '{scopeLabel}' 的入口步骤 '{def.Entry}' 不存在。"));
            return null;
        }

        // First pass: recursively compile any child subflows so we know their resolved entry step IDs
        // Wait: to wire child subflow exits, we need target resolution for all sibling steps in this document!
        // Because a step can target a sibling subflow step, we resolve subflow entry points in two phases:
        // Phase A: flatten child subflows with placeholder exit mappings, or resolve entry IDs first!
        // Even cleaner: resolve each subflow's entry step ID lazily/deterministically! Since a subflow's entry is always
        // resolved from its own steps (and any nested subflow chain), we can first determine every local step's
        // "entry target ID" by expanding child subflows, then wire all edges!
        // To avoid circular subflow-exit-to-sibling-subflow issues, we collect unresolved edges per subflow exit and resolve after sibling entries are known.
        Dictionary<string, string> localEntryResolution = new(StringComparer.Ordinal);
        Dictionary<string, PendingSubflowInvocation> childSubflows = new(StringComparer.Ordinal);

        foreach (WorkflowStepDefinition step in def.Steps)
        {
            if (step.Kind != WorkflowStepKind.Subflow)
            {
                localEntryResolution[step.Id] = PrefixStepId(instancePrefix, step.Id);
            }
            else
            {
                string childInstanceId = PrefixStepId(instancePrefix, step.Id);
                PendingSubflowInvocation? pending = PrepareSubflowInvocation(
                    document,
                    def,
                    step,
                    childInstanceId,
                    instancePrefix,
                    localStepIds,
                    depth + 1,
                    activeSubflowStack,
                    hashParts,
                    diagnostics);
                if (pending is not null)
                {
                    childSubflows[step.Id] = pending;
                }
            }
        }

        // Resolve entry IDs for child subflows (including nested subflow entry chains)
        foreach ((string localId, PendingSubflowInvocation pending) in childSubflows)
        {
            string? childEntry = ResolveEntryStepIdForSubflow(pending, depth + 1, activeSubflowStack, diagnostics);
            if (!string.IsNullOrWhiteSpace(childEntry))
            {
                localEntryResolution[localId] = childEntry;
            }
        }

        if (diagnostics.Any(d => !d.IsWarning))
        {
            return null;
        }

        // Helper to resolve any local target within this document to a concrete compiled step ID or built-in terminal (or standalone subflow exit)
        (string? TargetId, bool CrossesSubflowExit, string? ExitName) ResolveTarget(string rawTarget, string sourceCompiledId)
        {
            if (WorkflowTargets.IsBuiltinTerminal(rawTarget))
            {
                return (rawTarget, false, null);
            }

            if (localEntryResolution.TryGetValue(rawTarget, out string? resolvedLocal))
            {
                return (resolvedLocal, false, null);
            }

            if (def.Kind == WorkflowKind.Subflow && declaredExits.Contains(rawTarget))
            {
                if (callerExitTargets is not null)
                {
                    if (callerExitTargets.TryGetValue(rawTarget, out (string TargetStepId, bool CrossesParentExit, string? ParentExitName) mapped))
                    {
                        return (mapped.TargetStepId, true, rawTarget);
                    }

                    diagnostics.Add(new WorkflowDiagnostic(
                        "UNMAPPED_SUBFLOW_EXIT",
                        $"子流程 '{scopeLabel}' 的出口 '{rawTarget}' 未被父流程映射。",
                        sourceCompiledId));
                    return (null, true, rawTarget);
                }

                // Standalone subflow compilation: exit name stays as symbolic exit sink with CrossesSubflowExit=true
                return ($"$exit:{rawTarget}", true, rawTarget);
            }

            diagnostics.Add(new WorkflowDiagnostic(
                "UNKNOWN_TARGET_STEP",
                $"步骤 '{sourceCompiledId}' 引用了不存在的目标 '{rawTarget}'。",
                sourceCompiledId));
            return (null, false, null);
        }

        string? rewrittenDefaultVerifyPreset = def.Defaults?.VerifyPreset is not null
            ? ValidateAndRewriteTemplate(def.Defaults.VerifyPreset, def, instancePrefix, localStepIds, scopeLabel, diagnostics)
            : null;
        string? validatedDefaultAdapter = def.Defaults?.Adapter is not null
            ? ValidateRoutingTemplate(def.Defaults.Adapter, def, "defaults.adapter", scopeLabel, diagnostics)
            : null;
        string? validatedDefaultModel = def.Defaults?.Model is not null
            ? ValidateRoutingTemplate(def.Defaults.Model, def, "defaults.model", scopeLabel, diagnostics)
            : null;
        if (def.Defaults?.MaxSlotReuseTurns is int defaultMaxTurns
            && (defaultMaxTurns < WorkflowLimits.MinMaxSlotReuseTurns || defaultMaxTurns > WorkflowLimits.MaxMaxSlotReuseTurns))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_MAX_SLOT_REUSE_TURNS",
                $"工作流 '{scopeLabel}' 的 defaults.maxSlotReuseTurns 必须在 {WorkflowLimits.MinMaxSlotReuseTurns}..{WorkflowLimits.MaxMaxSlotReuseTurns} 之间，当前值：{defaultMaxTurns}。"));
        }

        // 编译当前作用域的有效默认知识配置（优先级：当前层 defaults.knowledge > 父流透传 inheritedDefaultKnowledge），
        // 且绝不对父流已编译的 inheritedDefaultKnowledge.Category / Query 重跑当前作用域的 ValidateAndRewriteTemplate。
        CompiledWorkflowKnowledgeConfig? effectiveDefaultKnowledge = CompileEffectiveDefaultKnowledge(
            def,
            inheritedDefaultKnowledge,
            instancePrefix,
            localStepIds,
            scopeLabel,
            diagnostics);

        if (def.Kind == WorkflowKind.Subflow)
        {
            if (def.ContextPrefix is not null)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SUBFLOW_CONTEXT_PREFIX_FORBIDDEN",
                    $"子流程 '{scopeLabel}' 不允许声明顶层 contextPrefix（仅 kind: workflow 支持）。"));
            }

            if (def.Budgets is not null)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SUBFLOW_BUDGETS_FORBIDDEN",
                    $"子流程 '{scopeLabel}' 不允许声明顶层 budgets（仅 kind: workflow 支持）。"));
            }
        }
        else if (instancePrefix is null && def.Kind == WorkflowKind.Workflow)
        {
            compiledContextPrefix = CompileContextPrefix(def, scopeLabel, diagnostics);
            compiledBudgets = CompileBudgets(def, scopeLabel, ResolveTarget, diagnostics);
        }

        // Now flatten all local concrete steps and child subflows in declaration order
        List<string> domainStepIds = [];
        foreach (WorkflowStepDefinition step in def.Steps)
        {
            if (step.Kind == WorkflowStepKind.Subflow)
            {
                if (!childSubflows.TryGetValue(step.Id, out PendingSubflowInvocation? pending))
                {
                    continue;
                }

                Dictionary<string, (string TargetStepId, bool CrossesParentExit, string? ParentExitName)> exitMap = new(StringComparer.Ordinal);
                foreach ((string exitName, string rawTarget) in step.Exits)
                {
                    (string? resolvedTarget, bool crossesParent, string? parentExit) = ResolveTarget(rawTarget, pending.InstanceId);
                    if (!string.IsNullOrWhiteSpace(resolvedTarget))
                    {
                        exitMap[exitName] = (resolvedTarget, crossesParent, parentExit);
                    }
                }

                List<string> nextStack = [.. subflowStack, pending.InstanceId];
                int beforeCount = compiledSteps.Count;
                CompiledWorkflowKnowledgeConfig? childInheritedKnowledge =
                    ResolveInheritedKnowledgeForSubflow(effectiveDefaultKnowledge, pending.Definition);
                activeSubflowStack.Add(pending.SourceDocument.CanonicalRef);
                string? flattenedEntry = FlattenDocument(
                    pending.SourceDocument,
                    pending.Definition,
                    pending.InstanceId,
                    parentDomainId: instancePrefix,
                    subflowStack: nextStack,
                    callerExitTargets: exitMap,
                    inheritedDefaultKnowledge: childInheritedKnowledge,
                    depth: depth + 1,
                    activeSubflowStack,
                    compiledSteps,
                    domains,
                    compiledSkills,
                    hashParts,
                    diagnostics,
                    out _,
                    out _);
                activeSubflowStack.Remove(pending.SourceDocument.CanonicalRef);

                List<string> childStepIds = compiledSteps.Skip(beforeCount).Select(s => s.Id).ToList();
                domainStepIds.AddRange(childStepIds);

                if (!string.IsNullOrWhiteSpace(flattenedEntry))
                {
                    domains[pending.InstanceId] = new CompiledSubflowDomain
                    {
                        DomainId = pending.InstanceId,
                        ParentDomainId = instancePrefix,
                        SubflowRef = pending.SourceDocument.CanonicalRef,
                        EntryStepId = flattenedEntry,
                        StepIds = childStepIds,
                        InputBindings = pending.RewrittenWithBindings,
                        ExitMappings = exitMap.ToDictionary(kv => kv.Key, kv => kv.Value.TargetStepId, StringComparer.Ordinal),
                        Brick = CloneBrickMetadata(pending.Definition.Brick)
                    };
                }
            }
            else
            {
                CompiledWorkflowStep compiled = CompileConcreteStep(
                    document,
                    def,
                    step,
                    instancePrefix,
                    subflowStack,
                    localStepIds,
                    rewrittenDefaultVerifyPreset,
                    validatedDefaultAdapter,
                    validatedDefaultModel,
                    effectiveDefaultKnowledge,
                    ResolveTarget,
                    compiledSkills,
                    hashParts,
                    diagnostics);
                compiledSteps.Add(compiled);
                domainStepIds.Add(compiled.Id);
            }
        }

        if (instancePrefix is null && def.Kind == WorkflowKind.Subflow)
        {
            // Standalone subflow also registers its own root domain for validator clarity
            domains[document.BareId] = new CompiledSubflowDomain
            {
                DomainId = document.BareId,
                ParentDomainId = null,
                SubflowRef = document.CanonicalRef,
                EntryStepId = localEntryResolution[def.Entry],
                StepIds = domainStepIds,
                InputBindings = new Dictionary<string, string>(StringComparer.Ordinal),
                ExitMappings = declaredExits.ToDictionary(e => e, e => $"$exit:{e}", StringComparer.Ordinal)
            };
        }

        return localEntryResolution.TryGetValue(def.Entry, out string? entryId) ? entryId : null;
    }

    private CompiledWorkflowStep CompileConcreteStep(
        WorkflowSourceDocument document,
        WorkflowDefinition def,
        WorkflowStepDefinition step,
        string? instancePrefix,
        IReadOnlyList<string> subflowStack,
        HashSet<string> localStepIds,
        string? rewrittenDefaultVerifyPreset,
        string? validatedDefaultAdapter,
        string? validatedDefaultModel,
        CompiledWorkflowKnowledgeConfig? effectiveDefaultKnowledge,
        Func<string, string, (string? TargetId, bool CrossesSubflowExit, string? ExitName)> resolveTarget,
        Dictionary<string, CompiledWorkflowSkill> compiledSkills,
        SortedDictionary<string, string> hashParts,
        List<WorkflowDiagnostic> diagnostics)
    {
        string compiledId = PrefixStepId(instancePrefix, step.Id);
        string? domainId = instancePrefix ?? (def.Kind == WorkflowKind.Subflow ? document.BareId : null);

        string? rawPrompt = ResolveStepPromptContent(document, step.Prompt, step.PromptFile, compiledId, "步骤", hashParts, diagnostics);
        StepLoopBoundsCompilation loopBounds = CompileStepLoopBounds(step, def, compiledId, resolveTarget, diagnostics);
        StepModeCompilation stepModes = ParseStepMode(step, compiledId, diagnostics);
        string? validatedWhen = ValidateStepWhen(step, def, compiledId, diagnostics);
        StepBranchFieldsCompilation branchFields = ValidateStepBranchFields(step, def, compiledId, diagnostics);

        // Rewrite templates (except verify(command) which forbids templates completely and is checked directly)
        string? rewrittenPrompt = rawPrompt is not null
            ? ValidateAndRewriteTemplate(rawPrompt, def, instancePrefix, localStepIds, compiledId, diagnostics)
            : null;

        List<WorkflowArtifactSpec> rewrittenOutputs = step.Outputs.Select(o => new WorkflowArtifactSpec
        {
            Path = ValidateAndRewriteTemplate(o.Path, def, instancePrefix, localStepIds, compiledId, diagnostics),
            Required = o.Required,
            Role = o.Role,
            Description = o.Description
        }).ToList();

        List<string> rewrittenArtifactPaths = step.ArtifactPaths
            .Select(p => ValidateAndRewriteTemplate(p, def, instancePrefix, localStepIds, compiledId, diagnostics))
            .ToList();

        string? rewrittenVerifyPreset = step.VerifyPreset is not null
            ? ValidateAndRewriteTemplate(step.VerifyPreset, def, instancePrefix, localStepIds, compiledId, diagnostics)
            : rewrittenDefaultVerifyPreset;
        string? rewrittenGovernanceBridgeEnabled = step.GovernanceBridgeEnabled is not null
            ? ValidateAndRewriteTemplate(step.GovernanceBridgeEnabled, def, instancePrefix, localStepIds, compiledId, diagnostics)
            : null;
        string? rewrittenTestTarget = step.TestTarget is not null
            ? ValidateAndRewriteTemplate(step.TestTarget, def, instancePrefix, localStepIds, compiledId, diagnostics)
            : null;
        string? rewrittenFilter = step.Filter is not null
            ? ValidateAndRewriteTemplate(step.Filter, def, instancePrefix, localStepIds, compiledId, diagnostics)
            : null;
        string? rewrittenSummaryTemplate = step.SummaryTemplate is not null
            ? ValidateAndRewriteTemplate(step.SummaryTemplate, def, instancePrefix, localStepIds, compiledId, diagnostics)
            : null;
        string? rewrittenWalkthroughPath = step.WalkthroughPath is not null
            ? ValidateAndRewriteTemplate(step.WalkthroughPath, def, instancePrefix, localStepIds, compiledId, diagnostics)
            : null;

        StepCheckCompilation stepChecks = CompileStepChecks(step, def, instancePrefix, localStepIds, compiledId, diagnostics);
        CompiledWorkflowExitConditions? compiledExitConditions = CompileStepExitConditions(step, def, instancePrefix, localStepIds, compiledId, diagnostics);

        string? validatedCheckPreset = step.CheckPreset is not null
            ? ValidateCheckPresetTemplate(step.CheckPreset, def, compiledId, diagnostics)
            : null;
        string? validatedStepAdapter = step.Adapter is not null
            ? ValidateRoutingTemplate(step.Adapter, def, "adapter", compiledId, diagnostics)
            : validatedDefaultAdapter;
        string? validatedStepModel = step.Model is not null
            ? ValidateRoutingTemplate(step.Model, def, "model", compiledId, diagnostics)
            : validatedDefaultModel;

        CompiledSkillsPartition compiledStepSkills = CompileStepSkills(def, step, compiledId, compiledSkills, hashParts, diagnostics);
        CompiledWorkflowKnowledgeConfig? compiledKnowledge = CompileStepKnowledge(
            def,
            step,
            effectiveDefaultKnowledge,
            instancePrefix,
            localStepIds,
            compiledId,
            diagnostics);

        WorkflowCheckpointMode compiledCheckpoint = step.Checkpoint ?? WorkflowCheckpointMode.None;
        string? rewrittenCheckpointLabel = !string.IsNullOrWhiteSpace(step.CheckpointLabel)
            ? ValidateAndRewriteTemplate(step.CheckpointLabel.Trim(), def, instancePrefix, localStepIds, compiledId, diagnostics)
            : null;

        (WorkflowDiffMode compiledIncludeDiff, string? compiledIncludeDiffTemplate) =
            CompileIncludeDiff(step.IncludeDiff, def, compiledId, diagnostics);
        if ((compiledIncludeDiff != WorkflowDiffMode.None || !string.IsNullOrWhiteSpace(compiledIncludeDiffTemplate))
            && step.Kind is not (WorkflowStepKind.Agent or WorkflowStepKind.Decision))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INCLUDE_DIFF_STEP_KIND_FORBIDDEN",
                $"步骤 '{compiledId}'（类型 {step.Kind}）不支持 includeDiff（仅 agent / decision / parallel 分支支持）。",
                compiledId));
        }

        int compiledDiffMaxBytes = step.DiffMaxBytes ?? WorkflowLimits.DefaultDiffMaxBytes;
        if (step.DiffMaxBytes.HasValue
            && (step.DiffMaxBytes.Value < WorkflowLimits.MinDiffMaxBytes || step.DiffMaxBytes.Value > WorkflowLimits.MaxDiffMaxBytes))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_DIFF_MAX_BYTES",
                $"步骤 '{compiledId}' 的 diffMaxBytes 必须在 {WorkflowLimits.MinDiffMaxBytes}..{WorkflowLimits.MaxDiffMaxBytes} 之间，当前值：{step.DiffMaxBytes.Value}。",
                compiledId));
        }

        string? validatedResourceLock = !string.IsNullOrWhiteSpace(step.ResourceLock)
            ? ValidateInputsOnlyTemplate(
                step.ResourceLock.Trim(),
                def,
                "resourceLock",
                "RESOURCE_LOCK_STEP_TEMPLATE_FORBIDDEN",
                "RESOURCE_LOCK_TEMPLATE_UNSUPPORTED_VARIABLE",
                compiledId,
                diagnostics)
            : null;

        string? compiledSessionKey = CompileSessionKey(step.SessionKey, def, instancePrefix ?? document.BareId, compiledId, diagnostics);
        int? compiledMaxSlotReuseTurns = step.MaxSlotReuseTurns ?? def.Defaults?.MaxSlotReuseTurns;
        if (step.MaxSlotReuseTurns.HasValue
            && (step.MaxSlotReuseTurns.Value < WorkflowLimits.MinMaxSlotReuseTurns || step.MaxSlotReuseTurns.Value > WorkflowLimits.MaxMaxSlotReuseTurns))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_MAX_SLOT_REUSE_TURNS",
                $"步骤 '{compiledId}' 的 maxSlotReuseTurns 必须在 {WorkflowLimits.MinMaxSlotReuseTurns}..{WorkflowLimits.MaxMaxSlotReuseTurns} 之间，当前值：{step.MaxSlotReuseTurns.Value}。",
                compiledId));
        }

        (bool compiledSkipPassed, string? compiledSkipPassedTemplate) = CompileOptionalBoolOrTemplate(
            step.SkipPassedBranches,
            step.SkipPassedBranchesTemplate,
            def,
            "skipPassedBranches",
            "INVALID_SKIP_PASSED_BRANCHES",
            compiledId,
            diagnostics);
        if ((compiledSkipPassed || !string.IsNullOrWhiteSpace(compiledSkipPassedTemplate))
            && step.Kind != WorkflowStepKind.Parallel)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "SKIP_PASSED_BRANCHES_ONLY_FOR_PARALLEL",
                $"步骤 '{compiledId}'（类型 {step.Kind}）不支持 skipPassedBranches（仅 parallel 步骤支持）。",
                compiledId));
        }

        (bool compiledAutoConverge, string? compiledAutoConvergeTemplate) = CompileOptionalBoolOrTemplate(
            step.AutoConvergeAtMaxIterations,
            step.AutoConvergeAtMaxIterationsTemplate,
            def,
            "autoConvergeAtMaxIterations",
            "INVALID_AUTO_CONVERGE_VALUE",
            compiledId,
            diagnostics);
        if (compiledAutoConverge || !string.IsNullOrWhiteSpace(compiledAutoConvergeTemplate))
        {
            if (step.Kind != WorkflowStepKind.Verify
                || stepModes.VerifyMode != WorkflowVerifyMode.Check
                || !loopBounds.HasBoundedLoopConfig)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "AUTO_CONVERGE_REQUIRES_BOUNDED_CHECK_VERIFY",
                    $"步骤 '{compiledId}' 声明了 autoConvergeAtMaxIterations，但该字段仅允许用于配置了有界循环（maxIterations + onMaxIterations）的 verify(mode: check) 步骤。",
                    compiledId));
            }
        }

        CompiledWorkflowStep compiled = new()
        {
            Id = compiledId,
            LocalStepId = step.Id,
            Title = step.Title,
            Description = step.Description,
            Kind = step.Kind,
            When = validatedWhen,
            SourceWorkflowId = document.CanonicalRef,
            SubflowInstanceId = instancePrefix,
            SubflowDomainId = domainId,
            SubflowStack = [.. subflowStack],
            MaxIterations = loopBounds.ResolvedMaxIterations,
            MaxIterationsTemplate = loopBounds.ValidatedMaxIterationsTemplate,
            OnMaxIterations = loopBounds.ResolvedOnMaxIterations,
            IsSyntheticRetryGate = step.IsSyntheticRetryGate,
            AutoConvergeAtMaxIterations = compiledAutoConverge,
            AutoConvergeAtMaxIterationsTemplate = compiledAutoConvergeTemplate,
            Checkpoint = compiledCheckpoint,
            CheckpointLabel = rewrittenCheckpointLabel,
            IncludeDiff = compiledIncludeDiff,
            IncludeDiffTemplate = compiledIncludeDiffTemplate,
            DiffMaxBytes = Math.Clamp(compiledDiffMaxBytes, WorkflowLimits.MinDiffMaxBytes, WorkflowLimits.MaxDiffMaxBytes),
            ResourceLock = validatedResourceLock,
            JoinMode = step.JoinMode ?? WorkflowParallelJoinMode.All,
            SkipPassedBranches = compiledSkipPassed,
            SkipPassedBranchesTemplate = compiledSkipPassedTemplate,
            Workspace = step.Workspace ?? def.Defaults?.Workspace ?? WorkflowWorkspaceMode.Inherit,
            Session = step.Session ?? def.Defaults?.Session ?? WorkflowSessionMode.Reuse,
            SessionKey = compiledSessionKey,
            MaxSlotReuseTurns = compiledMaxSlotReuseTurns,
            SessionLocalFallback = step.SessionLocalFallback ?? def.Defaults?.SessionLocalFallback ?? WorkflowSessionLocalFallback.SameSession,
            Adapter = validatedStepAdapter,
            Model = validatedStepModel,
            Prompt = rewrittenPrompt,
            SkillRefs = compiledStepSkills.StaticSkillRefs,
            DefaultSkillRefs = compiledStepSkills.StaticDefaultSkillRefs,
            DynamicSkillRefTemplates = compiledStepSkills.DynamicSkillRefTemplates,
            DefaultDynamicSkillRefTemplates = compiledStepSkills.DefaultDynamicSkillRefTemplates,
            Knowledge = compiledKnowledge,
            EvidenceKind = step.EvidenceKind ?? WorkflowEvidenceKind.None,
            GovernanceBridge = step.GovernanceBridge ?? WorkflowGovernanceBridge.None,
            GovernanceBridgeEnabled = rewrittenGovernanceBridgeEnabled,
            PreserveProposedScopes = step.PreserveProposedScopes,
            Outputs = rewrittenOutputs,
            ExitConditions = compiledExitConditions,
            StartsNewRound = step.StartsNewRound,
            ArtifactPaths = rewrittenArtifactPaths,
            RequireNoteOnReject = step.RequireNoteOnReject,
            VerifyMode = stepModes.VerifyMode,
            VerifyPreset = rewrittenVerifyPreset,
            TestTarget = rewrittenTestTarget,
            Filter = rewrittenFilter,
            Command = step.Command,
            Executable = step.Executable,
            Args = [.. step.Args],
            WorkingDirectory = step.WorkingDirectory,
            TimeoutSeconds = step.TimeoutSeconds,
            RequireCleanCandidate = step.RequireCleanCandidate ?? (stepModes.VerifyMode is WorkflowVerifyMode.TestQueue or WorkflowVerifyMode.Command or WorkflowVerifyMode.CheckPreset),
            CheckPreset = validatedCheckPreset,
            Check = stepChecks.RewrittenCheck,
            CheckMatch = stepChecks.CheckMatch,
            Checks = stepChecks.Checks,
            DeliverMode = stepModes.DeliverMode,
            PublishMode = stepModes.PublishMode,
            TargetBranch = branchFields.TargetBranch,
            PushBranch = step.PushBranch ?? false,
            RemoteBranch = branchFields.RemoteBranch,
            SummaryTemplate = rewrittenSummaryTemplate,
            WalkthroughPath = rewrittenWalkthroughPath
        };

        if (step.StartsNewRound && step.Kind != WorkflowStepKind.Agent)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "STARTS_NEW_ROUND_UNSUPPORTED_STEP_KIND",
                $"步骤 '{compiledId}'（类型 {step.Kind}）不支持在步骤级声明 startsNewRound（仅 agent 步骤或 decision 分支支持）。",
                compiledId));
        }

        // 按步骤类型分派至高内聚出边与专属语义编译器（WorkflowCompiler.Steps.cs）
        switch (step.Kind)
        {
            case WorkflowStepKind.Agent:
                WireAgentStepEdges(def, step, compiled, compiledId, instancePrefix, validatedWhen, resolveTarget, diagnostics);
                break;

            case WorkflowStepKind.Approval:
                WireApprovalStepEdges(step, compiled, compiledId, validatedWhen, loopBounds.HasBoundedLoopConfig, resolveTarget, diagnostics);
                break;

            case WorkflowStepKind.Verify:
                WireVerifyStepEdges(step, compiled, compiledId, stepModes.VerifyMode, loopBounds.HasBoundedLoopConfig, resolveTarget, diagnostics);
                break;

            case WorkflowStepKind.Decision:
                WireDecisionStepEdges(def, step, compiled, compiledId, instancePrefix, loopBounds.HasBoundedLoopConfig, resolveTarget, diagnostics);
                break;

            case WorkflowStepKind.Deliver:
                WireDeliverStepEdges(step, compiled, compiledId, stepModes.DeliverMode, loopBounds.HasBoundedLoopConfig, resolveTarget, diagnostics);
                break;

            case WorkflowStepKind.Parallel:
                WireParallelStepEdges(
                    document,
                    def,
                    step,
                    compiled,
                    compiledId,
                    domainId,
                    instancePrefix,
                    subflowStack,
                    localStepIds,
                    validatedDefaultAdapter,
                    validatedDefaultModel,
                    effectiveDefaultKnowledge,
                    resolveTarget,
                    compiledSkills,
                    hashParts,
                    diagnostics);
                break;

            case WorkflowStepKind.Publish:
                WirePublishStepEdges(step, compiled, compiledId, stepModes.PublishMode, branchFields.TargetBranch, loopBounds.HasBoundedLoopConfig, resolveTarget, diagnostics);
                break;
        }

        if (!string.IsNullOrWhiteSpace(loopBounds.ResolvedOnMaxIterations))
        {
            compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
            {
                FromStepId = compiledId,
                ToStepId = loopBounds.ResolvedOnMaxIterations,
                Kind = WorkflowEdgeKind.OnMaxIterations,
                IsLoopEdge = false,
                IsBoundedLoopEdge = false,
                CrossesSubflowExit = loopBounds.OnMaxCrossesExit,
                SourceSubflowExit = loopBounds.OnMaxExitName
            });
        }

        return compiled;
    }

    private static (WorkflowDiffMode Mode, string? Template) CompileIncludeDiff(
        string? rawIncludeDiff,
        WorkflowDefinition def,
        string ownerId,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (string.IsNullOrWhiteSpace(rawIncludeDiff))
        {
            return (WorkflowDiffMode.None, null);
        }

        string trimmed = rawIncludeDiff.Trim();
        if (WorkflowTemplateRenderer.ContainsTemplateToken(trimmed))
        {
            string? validated = ValidateInputsOnlyTemplate(
                trimmed,
                def,
                "includeDiff",
                "INCLUDE_DIFF_STEP_TEMPLATE_FORBIDDEN",
                "INCLUDE_DIFF_TEMPLATE_UNSUPPORTED_VARIABLE",
                ownerId,
                diagnostics);
            return (WorkflowDiffMode.None, validated);
        }

        if (string.Equals(trimmed, "none", StringComparison.OrdinalIgnoreCase))
        {
            return (WorkflowDiffMode.None, null);
        }

        if (string.Equals(trimmed, "round", StringComparison.OrdinalIgnoreCase))
        {
            return (WorkflowDiffMode.Round, null);
        }

        if (string.Equals(trimmed, "cumulative", StringComparison.OrdinalIgnoreCase))
        {
            return (WorkflowDiffMode.Cumulative, null);
        }

        if (string.Equals(trimmed, "since_last_review", StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, "sincelastreview", StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, "since-last-review", StringComparison.OrdinalIgnoreCase))
        {
            return (WorkflowDiffMode.SinceLastReview, null);
        }

        diagnostics.Add(new WorkflowDiagnostic(
            "INVALID_INCLUDE_DIFF",
            $"步骤 '{ownerId}' 的 includeDiff 值 '{rawIncludeDiff}' 无效（允许值：none, round, cumulative, since_last_review 或 {{{{inputs.*}}}} 模板）。",
            ownerId));
        return (WorkflowDiffMode.None, null);
    }

    private static string? CompileSessionKey(
        string? rawSessionKey,
        WorkflowDefinition definingDoc,
        string resolvedSubflowInstanceId,
        string ownerId,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (string.IsNullOrWhiteSpace(rawSessionKey))
        {
            return null;
        }

        string trimmed = rawSessionKey.Trim();
        if (!WorkflowTemplateRenderer.ContainsTemplateToken(trimmed))
        {
            return trimmed;
        }

        IReadOnlyList<WorkflowTemplateToken> tokens = WorkflowTemplateRenderer.ExtractTokens(trimmed);
        if (tokens.Count == 0 || WorkflowTemplateRenderer.HasUnmatchedCloseDelimiter(trimmed))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "TEMPLATE_UNMATCHED_CLOSE",
                $"步骤 '{ownerId}' 的 sessionKey 存在未配对的闭合模板分隔符 '}}}}'。",
                ownerId));
        }

        foreach (WorkflowTemplateToken token in tokens)
        {
            if (!token.IsClosed)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "TEMPLATE_UNCLOSED",
                    $"步骤 '{ownerId}' 的 sessionKey 存在未闭合的模板占位符 '{{{{{token.Expression}'。",
                    ownerId));
                continue;
            }

            if (string.IsNullOrWhiteSpace(token.Expression))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "TEMPLATE_EMPTY",
                    $"步骤 '{ownerId}' 的 sessionKey 存在空的模板占位符 '{{{{}}}}'。",
                    ownerId));
                continue;
            }

            if (string.Equals(token.Expression, "subflow.instanceId", StringComparison.Ordinal))
            {
                continue;
            }

            if (token.Expression.StartsWith("steps.", StringComparison.Ordinal))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SESSION_KEY_STEP_TEMPLATE_FORBIDDEN",
                    $"步骤 '{ownerId}' 的 sessionKey 严禁引用 '{{{{{token.Expression}}}}}'。",
                    ownerId));
                continue;
            }

            if (token.Expression.StartsWith("inputs.", StringComparison.Ordinal))
            {
                string inputName = token.Expression["inputs.".Length..];
                if (string.IsNullOrWhiteSpace(inputName) || !definingDoc.Inputs.ContainsKey(inputName))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "TEMPLATE_UNDECLARED_INPUT",
                        $"步骤 '{ownerId}' 的 sessionKey 引用了当前流程未声明的输入变量 '{{{{{token.Expression}}}}}'。",
                        ownerId));
                }
                continue;
            }

            diagnostics.Add(new WorkflowDiagnostic(
                "SESSION_KEY_TEMPLATE_UNSUPPORTED_VARIABLE",
                $"步骤 '{ownerId}' 的 sessionKey 仅允许静态值、'{{{{subflow.instanceId}}}}' 或 '{{{{inputs.*}}}}'，不支持 '{{{{{token.Expression}}}}}'。",
                ownerId));
        }

        // 编译期直接展开 {{subflow.instanceId}}，确保同图多子流程实例槽位名天然隔离并可静态校验重复/越界
        return WorkflowTemplateRenderer.Render(
            trimmed,
            new WorkflowTemplateContext
            {
                SubflowInstanceId = resolvedSubflowInstanceId,
                KeepUnresolvedTokens = true
            });
    }

    private static (bool Value, string? Template) CompileOptionalBoolOrTemplate(
        bool rawBool,
        string? rawTemplate,
        WorkflowDefinition definingDoc,
        string fieldName,
        string invalidCode,
        string ownerId,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (string.IsNullOrWhiteSpace(rawTemplate))
        {
            return (rawBool, null);
        }

        string trimmed = rawTemplate.Trim();
        if (WorkflowTemplateRenderer.ContainsTemplateToken(trimmed))
        {
            string validated = ValidateInputsOnlyTemplate(
                trimmed,
                definingDoc,
                fieldName,
                invalidCode,
                invalidCode,
                ownerId,
                diagnostics);
            return (false, validated);
        }

        if (TryParseFlexibleBool(trimmed, out bool parsed))
        {
            return (parsed, null);
        }

        diagnostics.Add(new WorkflowDiagnostic(
            invalidCode,
            $"步骤 '{ownerId}' 的 {fieldName} 值 '{rawTemplate}' 无效（允许值：true, false 或 {{{{inputs.*}}}} 模板）。",
            ownerId));
        return (false, null);
    }

    internal static bool TryParseFlexibleBool(string? raw, out bool parsed)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            parsed = false;
            return false;
        }

        switch (raw.Trim().ToLowerInvariant())
        {
            case "true":
            case "1":
            case "yes":
                parsed = true;
                return true;
            case "false":
            case "0":
            case "no":
                parsed = false;
                return true;
            default:
                parsed = false;
                return false;
        }
    }

    private static void ResolveAndValidateDefaultTemplates(
        CompiledWorkflowGraph graph,
        List<WorkflowDiagnostic> diagnostics)
    {
        Dictionary<string, string> rootDefaultInputs = new(StringComparer.Ordinal);
        foreach ((string key, WorkflowInputSpec spec) in graph.Inputs)
        {
            if (spec.Default is not null)
            {
                rootDefaultInputs[key] = spec.Default;
            }
        }

        foreach (CompiledWorkflowStep step in graph.Steps)
        {
            if (!string.IsNullOrWhiteSpace(step.MaxIterationsTemplate))
            {
                WorkflowTemplateContext ctx = WorkflowPromptComposer.BuildInputsOnlyContextForStep(graph, step, rootDefaultInputs);
                string rendered = WorkflowTemplateRenderer.Render(step.MaxIterationsTemplate, ctx).Trim();
                if (!int.TryParse(rendered, NumberStyles.Integer, CultureInfo.InvariantCulture, out int parsedMax)
                    || parsedMax < WorkflowLimits.MinMaxIterations
                    || parsedMax > WorkflowLimits.MaxMaxIterations)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "INVALID_MAX_ITERATIONS_DEFAULT",
                        $"步骤 '{step.Id}' 的 maxIterations 模板 '{step.MaxIterationsTemplate}' 按默认 inputs 展开为 '{rendered}'，必须是 {WorkflowLimits.MinMaxIterations}..{WorkflowLimits.MaxMaxIterations} 之间的有效整数。",
                        step.Id));
                }
                else
                {
                    step.MaxIterations = parsedMax;
                    if (!HasRootInputDependency(graph, step, step.MaxIterationsTemplate))
                    {
                        step.MaxIterationsTemplate = null;
                    }
                }
            }

            if (!string.IsNullOrWhiteSpace(step.SkipPassedBranchesTemplate))
            {
                WorkflowTemplateContext ctx = WorkflowPromptComposer.BuildInputsOnlyContextForStep(graph, step, rootDefaultInputs);
                string rendered = WorkflowTemplateRenderer.Render(step.SkipPassedBranchesTemplate, ctx).Trim();
                if (!TryParseFlexibleBool(rendered, out bool parsedSkip))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "INVALID_SKIP_PASSED_BRANCHES",
                        $"步骤 '{step.Id}' 的 skipPassedBranches 模板 '{step.SkipPassedBranchesTemplate}' 按默认 inputs 展开为 '{rendered}'，必须为 true 或 false。",
                        step.Id));
                }
                else
                {
                    step.SkipPassedBranches = parsedSkip;
                    if (!HasRootInputDependency(graph, step, step.SkipPassedBranchesTemplate))
                    {
                        step.SkipPassedBranchesTemplate = null;
                    }
                }
            }

            if (!string.IsNullOrWhiteSpace(step.AutoConvergeAtMaxIterationsTemplate))
            {
                WorkflowTemplateContext ctx = WorkflowPromptComposer.BuildInputsOnlyContextForStep(graph, step, rootDefaultInputs);
                string rendered = WorkflowTemplateRenderer.Render(step.AutoConvergeAtMaxIterationsTemplate, ctx).Trim();
                if (!TryParseFlexibleBool(rendered, out bool parsedAuto))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "INVALID_AUTO_CONVERGE_VALUE",
                        $"步骤 '{step.Id}' 的 autoConvergeAtMaxIterations 模板 '{step.AutoConvergeAtMaxIterationsTemplate}' 按默认 inputs 展开为 '{rendered}'，必须为 true 或 false。",
                        step.Id));
                }
                else
                {
                    step.AutoConvergeAtMaxIterations = parsedAuto;
                    if (!HasRootInputDependency(graph, step, step.AutoConvergeAtMaxIterationsTemplate))
                    {
                        step.AutoConvergeAtMaxIterationsTemplate = null;
                    }
                }
            }
        }
    }

    private static bool HasRootInputDependency(
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        string template)
    {
        HashSet<string> trackedKeys = new(StringComparer.Ordinal);
        foreach (WorkflowTemplateToken token in WorkflowTemplateRenderer.ExtractTokens(template))
        {
            if (token.IsClosed && token.Expression.StartsWith("inputs.", StringComparison.Ordinal))
            {
                string key = token.Expression["inputs.".Length..];
                if (!string.IsNullOrWhiteSpace(key))
                {
                    trackedKeys.Add(key);
                }
            }
        }

        if (trackedKeys.Count == 0)
        {
            return false;
        }

        if (step.SubflowStack.Count == 0)
        {
            return true;
        }

        for (int i = step.SubflowStack.Count - 1; i >= 0; i--)
        {
            string domainId = step.SubflowStack[i];
            if (!graph.SubflowDomains.TryGetValue(domainId, out CompiledSubflowDomain? domain))
            {
                return false;
            }

            HashSet<string> nextKeys = new(StringComparer.Ordinal);
            foreach (string key in trackedKeys)
            {
                if (!domain.InputBindings.TryGetValue(key, out string? expr) || string.IsNullOrWhiteSpace(expr))
                {
                    continue;
                }

                foreach (WorkflowTemplateToken token in WorkflowTemplateRenderer.ExtractTokens(expr))
                {
                    if (token.IsClosed && token.Expression.StartsWith("inputs.", StringComparison.Ordinal))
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
                return false;
            }

            trackedKeys = nextKeys;
        }

        return trackedKeys.Count > 0;
    }

    private sealed record CompiledSkillsPartition(
        List<string> StaticSkillRefs,
        List<string> StaticDefaultSkillRefs,
        List<string> DynamicSkillRefTemplates,
        List<string> DefaultDynamicSkillRefTemplates);

    private CompiledSkillsPartition CompileStepSkills(
        WorkflowDefinition def,
        WorkflowStepDefinition step,
        string compiledId,
        Dictionary<string, CompiledWorkflowSkill> compiledSkills,
        SortedDictionary<string, string> hashParts,
        List<WorkflowDiagnostic> diagnostics)
    {
        bool isAiStep = step.Kind is WorkflowStepKind.Agent or WorkflowStepKind.Decision;
        if (!isAiStep)
        {
            if (step.Skills.Count > 0)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SKILLS_STEP_KIND_FORBIDDEN",
                    $"步骤 '{compiledId}'（类型 {step.Kind}）不支持 skills（仅 agent 与 decision 步骤支持挂载 Skill）。",
                    compiledId));
            }

            return new CompiledSkillsPartition([], [], [], []);
        }

        return CompileSkillsCore(def, step.Skills, compiledId, compiledSkills, hashParts, diagnostics);
    }

    private CompiledSkillsPartition CompileSkillsCore(
        WorkflowDefinition def,
        IReadOnlyList<string> stepSkills,
        string compiledId,
        Dictionary<string, CompiledWorkflowSkill> compiledSkills,
        SortedDictionary<string, string> hashParts,
        List<WorkflowDiagnostic> diagnostics)
    {
        List<(string RawRef, bool FromDefault)> rawEntries = [];
        if (def.Defaults?.Skills is { Count: > 0 })
        {
            foreach (string s in def.Defaults.Skills)
            {
                rawEntries.Add((s, true));
            }
        }
        if (stepSkills is { Count: > 0 })
        {
            foreach (string s in stepSkills)
            {
                rawEntries.Add((s, false));
            }
        }

        if (rawEntries.Count == 0)
        {
            return new CompiledSkillsPartition([], [], [], []);
        }

        IWorkflowSkillResolver resolver = _skillResolver ?? WorkflowSkillStore.BuiltinOnly;
        List<string> stepSkillRefs = [];
        List<string> defaultSkillRefs = [];
        List<string> dynamicTemplates = [];
        List<string> defaultDynamicTemplates = [];
        HashSet<string> seenCanonical = new(StringComparer.Ordinal);
        HashSet<string> seenDefaultCanonical = new(StringComparer.Ordinal);
        HashSet<string> seenDynamic = new(StringComparer.Ordinal);
        int totalBytes = 0;

        foreach ((string rawRef, bool fromDefault) in rawEntries)
        {
            if (string.IsNullOrWhiteSpace(rawRef))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_SKILL_REF",
                    $"步骤 '{compiledId}' 中存在空的 Skill 引用。",
                    compiledId));
                continue;
            }

            string trimmedRef = rawRef.Trim();
            if (WorkflowTemplateRenderer.ContainsTemplateToken(trimmedRef))
            {
                ValidateInputsOnlyTemplate(
                    trimmedRef,
                    def,
                    "skills",
                    "SKILL_STEP_TEMPLATE_FORBIDDEN",
                    "SKILL_TEMPLATE_UNSUPPORTED_VARIABLE",
                    compiledId,
                    diagnostics);

                if (seenDynamic.Add(trimmedRef))
                {
                    dynamicTemplates.Add(trimmedRef);
                }

                if (fromDefault && !defaultDynamicTemplates.Contains(trimmedRef, StringComparer.Ordinal))
                {
                    defaultDynamicTemplates.Add(trimmedRef);
                }

                continue;
            }

            WorkflowSkillResolveResult resolved = resolver.ResolveSkill(trimmedRef);
            if (!resolved.Succeeded || resolved.Skill is null)
            {
                WorkflowDiagnostic err = resolved.Error ?? new WorkflowDiagnostic("SKILL_NOT_FOUND", $"未找到 Skill '{trimmedRef}'。");
                diagnostics.Add(new WorkflowDiagnostic(err.Code, err.Message, compiledId, err.IsWarning));
                continue;
            }

            WorkflowSkillDocument doc = resolved.Skill;
            if (doc.ByteLength > WorkflowLimits.MaxSkillBytes)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SKILL_TOO_LARGE",
                    $"步骤 '{compiledId}' 引用的 Skill '{doc.CanonicalRef}' 大小为 {doc.ByteLength} 字节，超过单 Skill 上限 {WorkflowLimits.MaxSkillBytes} 字节（32 KB）。",
                    compiledId));
                continue;
            }

            if (fromDefault && seenDefaultCanonical.Add(doc.CanonicalRef))
            {
                defaultSkillRefs.Add(doc.CanonicalRef);
            }

            if (!seenCanonical.Add(doc.CanonicalRef))
            {
                continue;
            }

            stepSkillRefs.Add(doc.CanonicalRef);
            totalBytes += doc.ByteLength;

            if (!compiledSkills.ContainsKey(doc.CanonicalRef))
            {
                compiledSkills[doc.CanonicalRef] = new CompiledWorkflowSkill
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

            hashParts[$"skill:{doc.CanonicalRef}"] = doc.ContentSha256;
        }

        if (stepSkillRefs.Count > WorkflowLimits.MaxSkillsPerStep)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "SKILL_COUNT_EXCEEDED",
                $"步骤 '{compiledId}' 挂载的 Skill 数量（{stepSkillRefs.Count}）超过单步上限 {WorkflowLimits.MaxSkillsPerStep} 个。",
                compiledId));
        }

        if (totalBytes > WorkflowLimits.MaxStepSkillsTotalBytes)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "SKILL_TOTAL_SIZE_EXCEEDED",
                $"步骤 '{compiledId}' 挂载的 Skill 总大小（{totalBytes} 字节）超过单步上限 {WorkflowLimits.MaxStepSkillsTotalBytes} 字节（64 KB）。",
                compiledId));
        }

        return new CompiledSkillsPartition(stepSkillRefs, defaultSkillRefs, dynamicTemplates, defaultDynamicTemplates);
    }

    private static CompiledWorkflowKnowledgeConfig? CompileEffectiveDefaultKnowledge(
        WorkflowDefinition def,
        CompiledWorkflowKnowledgeConfig? inheritedDefaultKnowledge,
        string? instancePrefix,
        HashSet<string> localStepIds,
        string scopeLabel,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (def.Defaults?.Knowledge is null)
        {
            return CloneKnowledgeConfig(inheritedDefaultKnowledge);
        }

        return CompileKnowledgeCore(
            def,
            def.Defaults.Knowledge,
            inheritedDefaultKnowledge,
            instancePrefix,
            localStepIds,
            scopeLabel,
            diagnostics);
    }

    /// <summary>
    /// 计算可安全向子流程透传的默认知识配置：
    /// 若父流 defaults.knowledge 的 category 或 query 含子流程未声明的 {{inputs.*}}，
    /// 运行期子流程上下文无法解析该输入变量，故显式拦截不盲目继承（返回 null），避免语义漂移或空过滤。
    /// </summary>
    private static CompiledWorkflowKnowledgeConfig? ResolveInheritedKnowledgeForSubflow(
        CompiledWorkflowKnowledgeConfig? parentDefaultKnowledge,
        WorkflowDefinition childDef)
    {
        if (parentDefaultKnowledge is null)
        {
            return null;
        }

        if (HasUnresolvableInputTokensForSubflow(parentDefaultKnowledge.Category, childDef)
            || HasUnresolvableInputTokensForSubflow(parentDefaultKnowledge.Query, childDef))
        {
            return null;
        }

        return CloneKnowledgeConfig(parentDefaultKnowledge);
    }

    private static bool HasUnresolvableInputTokensForSubflow(string? template, WorkflowDefinition childDef)
    {
        if (string.IsNullOrWhiteSpace(template) || !WorkflowTemplateRenderer.ContainsTemplateToken(template))
        {
            return false;
        }

        foreach (WorkflowTemplateToken token in WorkflowTemplateRenderer.ExtractTokens(template))
        {
            if (!token.IsClosed || !token.Expression.StartsWith("inputs.", StringComparison.Ordinal))
            {
                continue;
            }

            string inputName = token.Expression["inputs.".Length..];
            if (string.IsNullOrWhiteSpace(inputName) || !childDef.Inputs.ContainsKey(inputName))
            {
                return true;
            }
        }

        return false;
    }

    private static CompiledWorkflowKnowledgeConfig? CloneKnowledgeConfig(CompiledWorkflowKnowledgeConfig? source)
    {
        if (source is null)
        {
            return null;
        }

        return new CompiledWorkflowKnowledgeConfig
        {
            Enabled = source.Enabled,
            SourceKind = source.SourceKind,
            Category = source.Category,
            Scope = source.Scope,
            Mode = source.Mode,
            MaxItems = source.MaxItems,
            MaxBytes = source.MaxBytes,
            Query = source.Query
        };
    }

    private static CompiledWorkflowKnowledgeConfig? CompileStepKnowledge(
        WorkflowDefinition def,
        WorkflowStepDefinition step,
        CompiledWorkflowKnowledgeConfig? effectiveDefaultKnowledge,
        string? instancePrefix,
        HashSet<string> localStepIds,
        string compiledId,
        List<WorkflowDiagnostic> diagnostics)
    {
        bool isAiStep = step.Kind is WorkflowStepKind.Agent or WorkflowStepKind.Decision;
        if (!isAiStep)
        {
            if (step.Knowledge is not null)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "KNOWLEDGE_STEP_KIND_FORBIDDEN",
                    $"步骤 '{compiledId}'（类型 {step.Kind}）不支持 knowledge 检索配置（仅 agent 与 decision 步骤支持）。",
                    compiledId));
            }

            return null;
        }

        return CompileKnowledgeCore(
            def,
            step.Knowledge,
            effectiveDefaultKnowledge,
            instancePrefix,
            localStepIds,
            compiledId,
            diagnostics);
    }

    private static CompiledWorkflowKnowledgeConfig? CompileKnowledgeCore(
        WorkflowDefinition def,
        WorkflowKnowledgeSpec? overrideSpec,
        CompiledWorkflowKnowledgeConfig? baseDefault,
        string? instancePrefix,
        HashSet<string> localStepIds,
        string compiledId,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (overrideSpec is null)
        {
            return CloneKnowledgeConfig(baseDefault);
        }

        bool enabled = overrideSpec.Enabled ?? baseDefault?.Enabled ?? true;
        string rawSourceKind = (overrideSpec.SourceKind ?? baseDefault?.SourceKind ?? "lesson").Trim().ToLowerInvariant();
        if (rawSourceKind is not ("lesson" or "task" or "audit" or "workflow" or "all"))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_KNOWLEDGE_SOURCE_KIND",
                $"步骤 '{compiledId}' 的 knowledge.sourceKind 值 '{rawSourceKind}' 无效，允许值：lesson, task, audit, workflow, all。",
                compiledId));
            rawSourceKind = "lesson";
        }

        string rawScope = (overrideSpec.Scope ?? baseDefault?.Scope ?? "repo").Trim().ToLowerInvariant();
        if (rawScope is not ("repo" or "task" or "task_first"))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_KNOWLEDGE_SCOPE",
                $"步骤 '{compiledId}' 的 knowledge.scope 值 '{rawScope}' 无效，允许值：repo, task, task_first。",
                compiledId));
            rawScope = "repo";
        }

        string rawMode = (overrideSpec.Mode ?? baseDefault?.Mode ?? "search").Trim().ToLowerInvariant();
        if (rawMode is not ("search" or "pinned"))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_KNOWLEDGE_MODE",
                $"步骤 '{compiledId}' 的 knowledge.mode 值 '{rawMode}' 无效，允许值：search, pinned。",
                compiledId));
            rawMode = "search";
        }

        if (rawMode == "pinned" && rawSourceKind != "lesson")
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "KNOWLEDGE_PINNED_REQUIRES_LESSON",
                $"步骤 '{compiledId}' 的 knowledge.mode=pinned 必须搭配 sourceKind=lesson（当前：{rawSourceKind}）。",
                compiledId));
        }

        // 仅对当前层显式声明的 category/query 运行 ValidateAndRewriteTemplate；
        // 未覆写时直接沿用已编译的 baseDefault.Category/Query，避免父流模板在子流作用域误报未声明变量。
        string? rewrittenCategory = overrideSpec.Category is not null
            ? (!string.IsNullOrWhiteSpace(overrideSpec.Category)
                ? ValidateAndRewriteTemplate(overrideSpec.Category.Trim(), def, instancePrefix, localStepIds, compiledId, diagnostics)
                : null)
            : baseDefault?.Category;

        int maxItems = overrideSpec.MaxItems ?? baseDefault?.MaxItems ?? WorkflowLimits.DefaultKnowledgeMaxItems;
        if (maxItems < 1 || maxItems > WorkflowLimits.MaxKnowledgeMaxItems)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_KNOWLEDGE_MAX_ITEMS",
                $"步骤 '{compiledId}' 的 knowledge.maxItems 必须在 1..{WorkflowLimits.MaxKnowledgeMaxItems} 之间，当前值：{maxItems}。",
                compiledId));
        }

        int maxBytes = overrideSpec.MaxBytes ?? baseDefault?.MaxBytes ?? WorkflowLimits.DefaultKnowledgeMaxBytes;
        if (maxBytes < WorkflowLimits.MinKnowledgeMaxBytes || maxBytes > WorkflowLimits.MaxKnowledgeMaxBytes)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_KNOWLEDGE_MAX_BYTES",
                $"步骤 '{compiledId}' 的 knowledge.maxBytes 必须在 {WorkflowLimits.MinKnowledgeMaxBytes}..{WorkflowLimits.MaxKnowledgeMaxBytes} 之间，当前值：{maxBytes}。",
                compiledId));
        }

        string? rewrittenQuery = overrideSpec.Query is not null
            ? (!string.IsNullOrWhiteSpace(overrideSpec.Query)
                ? ValidateAndRewriteTemplate(overrideSpec.Query, def, instancePrefix, localStepIds, compiledId, diagnostics)
                : null)
            : baseDefault?.Query;

        return new CompiledWorkflowKnowledgeConfig
        {
            Enabled = enabled,
            SourceKind = rawSourceKind,
            Category = rewrittenCategory,
            Scope = rawScope,
            Mode = rawMode,
            MaxItems = Math.Clamp(maxItems, 1, WorkflowLimits.MaxKnowledgeMaxItems),
            MaxBytes = Math.Clamp(maxBytes, WorkflowLimits.MinKnowledgeMaxBytes, WorkflowLimits.MaxKnowledgeMaxBytes),
            Query = rewrittenQuery
        };
    }

    private static CompiledWorkflowContextPrefix? CompileContextPrefix(
        WorkflowDefinition def,
        string scopeLabel,
        List<WorkflowDiagnostic> diagnostics)
    {
        WorkflowContextPrefixSpec? spec = def.ContextPrefix;
        if (spec is null)
        {
            return null;
        }

        List<string> rawFiles = spec.Files ?? [];
        if (rawFiles.Count > WorkflowLimits.MaxContextPrefixFiles)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "CONTEXT_PREFIX_TOO_MANY_FILES",
                $"工作流 '{scopeLabel}' 的 contextPrefix.files 数量（{rawFiles.Count}）超过上限 {WorkflowLimits.MaxContextPrefixFiles}。"));
        }

        int maxBytes = spec.MaxBytes ?? WorkflowLimits.DefaultContextPrefixMaxBytes;
        if (maxBytes < WorkflowLimits.MinContextPrefixMaxBytes || maxBytes > WorkflowLimits.MaxContextPrefixMaxBytes)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_CONTEXT_PREFIX_MAX_BYTES",
                $"工作流 '{scopeLabel}' 的 contextPrefix.maxBytes 必须在 {WorkflowLimits.MinContextPrefixMaxBytes}..{WorkflowLimits.MaxContextPrefixMaxBytes} 之间，当前值：{maxBytes}。"));
        }

        List<string> files = [];
        foreach (string rawFile in rawFiles)
        {
            if (string.IsNullOrWhiteSpace(rawFile))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_CONTEXT_PREFIX_PATH",
                    $"工作流 '{scopeLabel}' 的 contextPrefix.files 包含空白路径。"));
                continue;
            }

            string trimmed = rawFile.Trim();
            if (WorkflowTemplateRenderer.ContainsTemplateToken(trimmed))
            {
                ValidateInputsOnlyTemplate(
                    trimmed,
                    def,
                    "contextPrefix.files",
                    "CONTEXT_PREFIX_STEP_TEMPLATE_FORBIDDEN",
                    "CONTEXT_PREFIX_TEMPLATE_UNSUPPORTED_VARIABLE",
                    scopeLabel,
                    diagnostics);
            }
            else if (Path.IsPathRooted(trimmed) || trimmed.Contains("..", StringComparison.Ordinal))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_CONTEXT_PREFIX_PATH",
                    $"工作流 '{scopeLabel}' 的 contextPrefix 路径 '{trimmed}' 必须为安全的相对路径（禁止绝对路径或 '..'）。"));
            }

            files.Add(trimmed);
        }

        return new CompiledWorkflowContextPrefix
        {
            Files = files,
            MaxBytes = Math.Clamp(maxBytes, WorkflowLimits.MinContextPrefixMaxBytes, WorkflowLimits.MaxContextPrefixMaxBytes),
            IncludeMissingHint = spec.IncludeMissingHint ?? true
        };
    }

    private static CompiledWorkflowBudgets? CompileBudgets(
        WorkflowDefinition def,
        string scopeLabel,
        Func<string, string, (string? TargetId, bool CrossesSubflowExit, string? ExitName)> resolveTarget,
        List<WorkflowDiagnostic> diagnostics)
    {
        WorkflowBudgetsSpec? spec = def.Budgets;
        if (spec is null)
        {
            return null;
        }

        string? rawTokens = string.IsNullOrWhiteSpace(spec.MaxTotalTokens) ? null : spec.MaxTotalTokens.Trim();
        string? rawCost = string.IsNullOrWhiteSpace(spec.MaxEstimatedCostUsd) ? null : spec.MaxEstimatedCostUsd.Trim();
        string? rawTarget = string.IsNullOrWhiteSpace(spec.OnBudgetExceeded) ? null : spec.OnBudgetExceeded.Trim();

        if (rawTokens is null && rawCost is null && rawTarget is null)
        {
            return null;
        }

        long? staticMaxTokens = null;
        if (rawTokens is not null)
        {
            if (WorkflowTemplateRenderer.ContainsTemplateToken(rawTokens))
            {
                ValidateInputsOnlyTemplate(
                    rawTokens,
                    def,
                    "budgets.maxTotalTokens",
                    "BUDGET_STEP_TEMPLATE_FORBIDDEN",
                    "BUDGET_TEMPLATE_UNSUPPORTED_VARIABLE",
                    scopeLabel,
                    diagnostics);
            }
            else if (long.TryParse(rawTokens, NumberStyles.Integer, CultureInfo.InvariantCulture, out long parsedTokens) && parsedTokens >= 0)
            {
                staticMaxTokens = parsedTokens > 0 ? parsedTokens : null;
            }
            else
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_BUDGET_VALUE",
                    $"工作流 '{scopeLabel}' 的 budgets.maxTotalTokens 值 '{rawTokens}' 无效（须为非负整数或 '{{{{inputs.*}}}}'）。"));
            }
        }

        decimal? staticMaxCost = null;
        if (rawCost is not null)
        {
            if (WorkflowTemplateRenderer.ContainsTemplateToken(rawCost))
            {
                ValidateInputsOnlyTemplate(
                    rawCost,
                    def,
                    "budgets.maxEstimatedCostUsd",
                    "BUDGET_STEP_TEMPLATE_FORBIDDEN",
                    "BUDGET_TEMPLATE_UNSUPPORTED_VARIABLE",
                    scopeLabel,
                    diagnostics);
            }
            else if (decimal.TryParse(rawCost, NumberStyles.Float, CultureInfo.InvariantCulture, out decimal parsedCost) && parsedCost >= 0m)
            {
                staticMaxCost = parsedCost > 0m ? parsedCost : null;
            }
            else
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_BUDGET_VALUE",
                    $"工作流 '{scopeLabel}' 的 budgets.maxEstimatedCostUsd 值 '{rawCost}' 无效（须为非负数值或 '{{{{inputs.*}}}}'）。"));
            }
        }

        string? resolvedTarget = WorkflowTargets.Escalate;
        if (rawTarget is not null)
        {
            (string? targetId, _, _) = resolveTarget(rawTarget, scopeLabel);
            resolvedTarget = targetId;
        }

        return new CompiledWorkflowBudgets
        {
            MaxTotalTokensTemplate = rawTokens,
            MaxEstimatedCostUsdTemplate = rawCost,
            MaxTotalTokens = staticMaxTokens,
            MaxEstimatedCostUsd = staticMaxCost,
            OnBudgetExceeded = resolvedTarget
        };
    }

    private static string ValidateInputsOnlyTemplate(
        string template,
        WorkflowDefinition definingDoc,
        string fieldName,
        string stepForbiddenCode,
        string unsupportedVarCode,
        string ownerStepId,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (WorkflowTemplateRenderer.ContainsTemplateToken(template))
        {
            IReadOnlyList<WorkflowTemplateToken> tokens = WorkflowTemplateRenderer.ExtractTokens(template);
            if (tokens.Count == 0 || WorkflowTemplateRenderer.HasUnmatchedCloseDelimiter(template))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "TEMPLATE_UNMATCHED_CLOSE",
                    $"步骤 '{ownerStepId}' 的 {fieldName} 存在未配对的闭合模板分隔符 '}}}}'。",
                    ownerStepId));
            }

            foreach (WorkflowTemplateToken token in tokens)
            {
                if (!token.IsClosed)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "TEMPLATE_UNCLOSED",
                        $"步骤 '{ownerStepId}' 的 {fieldName} 中存在未闭合的模板占位符 '{{{{{token.Expression}'。",
                        ownerStepId));
                    continue;
                }

                if (string.IsNullOrWhiteSpace(token.Expression))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "TEMPLATE_EMPTY",
                        $"步骤 '{ownerStepId}' 的 {fieldName} 中存在空的模板占位符 '{{{{}}}}'。",
                        ownerStepId));
                    continue;
                }

                if (token.Expression.StartsWith("steps.", StringComparison.Ordinal))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        stepForbiddenCode,
                        $"步骤 '{ownerStepId}' 的 {fieldName} 严禁引用 '{{{{{token.Expression}}}}}'。",
                        ownerStepId));
                    continue;
                }

                if (token.Expression.StartsWith("inputs.", StringComparison.Ordinal))
                {
                    string inputName = token.Expression["inputs.".Length..];
                    if (string.IsNullOrWhiteSpace(inputName) || !definingDoc.Inputs.ContainsKey(inputName))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "TEMPLATE_UNDECLARED_INPUT",
                            $"步骤 '{ownerStepId}' 的 {fieldName} 引用了当前流程未声明的输入变量 '{{{{{token.Expression}}}}}'。",
                            ownerStepId));
                    }
                    continue;
                }

                diagnostics.Add(new WorkflowDiagnostic(
                    unsupportedVarCode,
                    $"步骤 '{ownerStepId}' 的 {fieldName} 仅允许静态值或 '{{{{inputs.*}}}}'，不支持变量 '{{{{{token.Expression}}}}}'。",
                    ownerStepId));
            }
        }

        return template;
    }

    private static List<CompiledWorkflowCheckItem> CompileCheckItems(
        IReadOnlyList<WorkflowCheckItemSpec> rawItems,
        WorkflowDefinition definingDoc,
        string? instancePrefix,
        HashSet<string> localStepIds,
        string ownerStepId,
        string fieldLabel,
        List<WorkflowDiagnostic> diagnostics)
    {
        List<CompiledWorkflowCheckItem> result = [];
        for (int i = 0; i < rawItems.Count; i++)
        {
            WorkflowCheckItemSpec raw = rawItems[i];
            if (raw is null)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_CHECK_ITEM",
                    $"步骤 '{ownerStepId}' 的 {fieldLabel}[{i}] 不能为空。",
                    ownerStepId));
                continue;
            }

            if (!TryParseCheckKind(raw.Kind, out WorkflowCheckKind parsedKind))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_CHECK_KIND",
                    $"步骤 '{ownerStepId}' 的 {fieldLabel}[{i}] 使用了无效的检查类型 '{raw.Kind}'，允许值：artifact_exists, required_outputs, verdict, reviewer_independent, test_passed, workspace_clean, has_changes, scope_compliant, expression。",
                    ownerStepId));
                continue;
            }

            string? rewrittenArtifactPath = raw.ArtifactPath is not null
                ? ValidateAndRewriteTemplate(raw.ArtifactPath, definingDoc, instancePrefix, localStepIds, ownerStepId, diagnostics)
                : null;
            string? validatedCheckWhen = null;
            if (raw.When is not null)
            {
                if (string.IsNullOrWhiteSpace(raw.When))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "INVALID_WHEN_EXPRESSION",
                        $"步骤 '{ownerStepId}' 的 {fieldLabel}[{i}].when 表达式不能为空白。",
                        ownerStepId));
                }
                else
                {
                    bool isReviewIndependenceCheck = parsedKind == WorkflowCheckKind.ReviewerIndependent;
                    validatedCheckWhen = ValidateWhenTemplate(
                        raw.When.Trim(),
                        definingDoc,
                        ownerStepId,
                        diagnostics,
                        allowRunRound: !isReviewIndependenceCheck);
                }
            }
            string? rewrittenExpression = raw.Expression is not null
                ? ValidateAndRewriteTemplate(raw.Expression, definingDoc, instancePrefix, localStepIds, ownerStepId, diagnostics)
                : null;
            string? rewrittenVerifyPreset = raw.VerifyPreset is not null
                ? ValidateAndRewriteTemplate(raw.VerifyPreset, definingDoc, instancePrefix, localStepIds, ownerStepId, diagnostics)
                : null;

            string? rewrittenAgainstStepId = null;
            if (!string.IsNullOrWhiteSpace(raw.AgainstStepId))
            {
                string trimmedAgainst = raw.AgainstStepId.Trim();
                int slashIndex = trimmedAgainst.IndexOf('/');
                string rootLocal = slashIndex >= 0 ? trimmedAgainst[..slashIndex] : trimmedAgainst;
                rewrittenAgainstStepId = !string.IsNullOrEmpty(instancePrefix) && localStepIds.Contains(rootLocal)
                    ? PrefixStepId(instancePrefix, trimmedAgainst)
                    : trimmedAgainst;
            }

            List<string> rewrittenStepIds = [];
            if (raw.StepIds is { Count: > 0 })
            {
                foreach (string rawStepId in raw.StepIds)
                {
                    if (string.IsNullOrWhiteSpace(rawStepId))
                    {
                        continue;
                    }

                    string trimmedId = rawStepId.Trim();
                    int slashIndex = trimmedId.IndexOf('/');
                    string rootLocal = slashIndex >= 0 ? trimmedId[..slashIndex] : trimmedId;
                    string rewrittenId = !string.IsNullOrEmpty(instancePrefix) && localStepIds.Contains(rootLocal)
                        ? PrefixStepId(instancePrefix, trimmedId)
                        : trimmedId;
                    rewrittenStepIds.Add(rewrittenId);
                }
            }

            string? normalizedMatchMode = null;
            if (!string.IsNullOrWhiteSpace(raw.RequireCandidateMatchMode))
            {
                string trimmedMatchMode = raw.RequireCandidateMatchMode.Trim();
                if (WorkflowTemplateRenderer.ContainsTemplateToken(trimmedMatchMode))
                {
                    normalizedMatchMode = ValidateInputsOnlyTemplate(
                        trimmedMatchMode,
                        definingDoc,
                        $"{fieldLabel}[{i}].requireCandidateMatchMode",
                        "CHECK_CANDIDATE_MATCH_STEP_TEMPLATE_FORBIDDEN",
                        "CHECK_CANDIDATE_MATCH_TEMPLATE_UNSUPPORTED_VARIABLE",
                        ownerStepId,
                        diagnostics);
                }
                else
                {
                    string candidateMode = trimmedMatchMode.ToLowerInvariant();
                    if (candidateMode is "true" or "false" or "auto")
                    {
                        normalizedMatchMode = candidateMode;
                    }
                    else
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "INVALID_CHECK_CANDIDATE_MATCH_MODE",
                            $"步骤 '{ownerStepId}' 的 {fieldLabel}[{i}].requireCandidateMatchMode 值 '{raw.RequireCandidateMatchMode}' 无效，允许值：true, false, auto。",
                            ownerStepId));
                    }
                }
            }

            result.Add(new CompiledWorkflowCheckItem
            {
                Kind = parsedKind,
                Description = raw.Description,
                When = validatedCheckWhen,
                ArtifactPath = rewrittenArtifactPath,
                PathScope = string.IsNullOrWhiteSpace(raw.PathScope) ? null : raw.PathScope.Trim().ToLowerInvariant(),
                NonEmpty = raw.NonEmpty ?? true,
                MinBytes = raw.MinBytes,
                MaxBytes = raw.MaxBytes,
                ContainsRegex = raw.ContainsRegex,
                NotContainsRegex = raw.NotContainsRegex,
                RequiredJsonKeys = (raw.RequiredJsonKeys ?? [])
                    .Where(k => !string.IsNullOrWhiteSpace(k))
                    .Select(k => k.Trim())
                    .Distinct(StringComparer.Ordinal)
                    .ToList(),
                RequiredJsonArrayKeys = (raw.RequiredJsonArrayKeys ?? [])
                    .Where(k => !string.IsNullOrWhiteSpace(k))
                    .Select(k => k.Trim())
                    .Distinct(StringComparer.Ordinal)
                    .ToList(),
                VerdictField = string.IsNullOrWhiteSpace(raw.VerdictField) ? null : raw.VerdictField.Trim(),
                PassValues = [.. (raw.PassValues ?? [])],
                FailValues = [.. (raw.FailValues ?? [])],
                MaxBlockingFindings = raw.MaxBlockingFindings,
                AgainstStepId = rewrittenAgainstStepId,
                StepIds = rewrittenStepIds,
                RequireDistinctReviewers = raw.RequireDistinctReviewers ?? true,
                RequireCandidateMatch = raw.RequireCandidateMatch ?? true,
                RequireCandidateMatchMode = normalizedMatchMode,
                VerifyPreset = rewrittenVerifyPreset,
                Expression = rewrittenExpression
            });
        }

        return result;
    }

    private static WorkflowCheckMatchMode ParseCheckMatchMode(
        string? rawMatch,
        string ownerStepId,
        string fieldName,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (string.IsNullOrWhiteSpace(rawMatch))
        {
            return WorkflowCheckMatchMode.All;
        }

        switch (rawMatch.Trim().ToLowerInvariant())
        {
            case "all":
                return WorkflowCheckMatchMode.All;
            case "any":
                return WorkflowCheckMatchMode.Any;
            default:
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_CHECK_MATCH",
                    $"步骤 '{ownerStepId}' 的 {fieldName} 值 '{rawMatch}' 无效，允许值：all, any。",
                    ownerStepId));
                return WorkflowCheckMatchMode.All;
        }
    }

    private static bool TryParseCheckKind(string? rawKind, out WorkflowCheckKind kind)
    {
        if (string.IsNullOrWhiteSpace(rawKind))
        {
            kind = default;
            return false;
        }

        switch (rawKind.Trim().ToLowerInvariant().Replace('-', '_'))
        {
            case "artifact_exists":
            case "artifactexists":
                kind = WorkflowCheckKind.ArtifactExists;
                return true;
            case "required_outputs":
            case "requiredoutputs":
                kind = WorkflowCheckKind.RequiredOutputs;
                return true;
            case "verdict":
                kind = WorkflowCheckKind.Verdict;
                return true;
            case "reviewer_independent":
            case "reviewerindependent":
                kind = WorkflowCheckKind.ReviewerIndependent;
                return true;
            case "test_passed":
            case "testpassed":
                kind = WorkflowCheckKind.TestPassed;
                return true;
            case "workspace_clean":
            case "workspaceclean":
                kind = WorkflowCheckKind.WorkspaceClean;
                return true;
            case "has_changes":
            case "haschanges":
                kind = WorkflowCheckKind.HasChanges;
                return true;
            case "scope_compliant":
            case "scopecompliant":
                kind = WorkflowCheckKind.ScopeCompliant;
                return true;
            case "expression":
                kind = WorkflowCheckKind.Expression;
                return true;
            default:
                kind = default;
                return false;
        }
    }

    private static string ValidateCheckPresetTemplate(
        string template,
        WorkflowDefinition definingDoc,
        string ownerStepId,
        List<WorkflowDiagnostic> diagnostics)
    {
        IReadOnlyList<WorkflowTemplateToken> tokens = WorkflowTemplateRenderer.ExtractTokens(template);
        foreach (WorkflowTemplateToken token in tokens)
        {
            if (!token.IsClosed)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "TEMPLATE_UNCLOSED",
                    $"步骤 '{ownerStepId}' 的 checkPreset 中存在未闭合的模板占位符 '{{{{{token.Expression}'。",
                    ownerStepId));
                continue;
            }

            if (string.IsNullOrWhiteSpace(token.Expression))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "TEMPLATE_EMPTY",
                    $"步骤 '{ownerStepId}' 的 checkPreset 中存在空的模板占位符 '{{{{}}}}'。",
                    ownerStepId));
                continue;
            }

            if (token.Expression.StartsWith("steps.", StringComparison.Ordinal))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "CHECK_PRESET_STEP_TEMPLATE_FORBIDDEN",
                    $"步骤 '{ownerStepId}' 的 checkPreset 严禁引用 '{{{{{token.Expression}}}}}'（禁止使用 steps.* 动态输出切换校验预设）。",
                    ownerStepId));
                continue;
            }

            if (token.Expression.StartsWith("inputs.", StringComparison.Ordinal))
            {
                string inputName = token.Expression["inputs.".Length..];
                if (string.IsNullOrWhiteSpace(inputName) || !definingDoc.Inputs.ContainsKey(inputName))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "TEMPLATE_UNDECLARED_INPUT",
                        $"步骤 '{ownerStepId}' 的 checkPreset 引用了当前流程未声明的输入变量 '{{{{{token.Expression}}}}}'。",
                        ownerStepId));
                }
                continue;
            }

            diagnostics.Add(new WorkflowDiagnostic(
                "CHECK_PRESET_TEMPLATE_UNSUPPORTED_VARIABLE",
                $"步骤 '{ownerStepId}' 的 checkPreset 仅允许静态预设名或 '{{{{inputs.*}}}}'，不支持变量 '{{{{{token.Expression}}}}}'。",
                ownerStepId));
        }

        return template;
    }

    private static string ValidateRoutingTemplate(
        string template,
        WorkflowDefinition definingDoc,
        string fieldName,
        string ownerStepId,
        List<WorkflowDiagnostic> diagnostics)
    {
        IReadOnlyList<WorkflowTemplateToken> tokens = WorkflowTemplateRenderer.ExtractTokens(template);
        foreach (WorkflowTemplateToken token in tokens)
        {
            if (!token.IsClosed)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "TEMPLATE_UNCLOSED",
                    $"步骤 '{ownerStepId}' 的 {fieldName} 中存在未闭合的模板占位符 '{{{{{token.Expression}'。",
                    ownerStepId));
                continue;
            }

            if (string.IsNullOrWhiteSpace(token.Expression))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "TEMPLATE_EMPTY",
                    $"步骤 '{ownerStepId}' 的 {fieldName} 中存在空的模板占位符 '{{{{}}}}'。",
                    ownerStepId));
                continue;
            }

            if (token.Expression.StartsWith("steps.", StringComparison.Ordinal))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "ROUTING_STEP_TEMPLATE_FORBIDDEN",
                    $"步骤 '{ownerStepId}' 的 {fieldName} 严禁引用 '{{{{{token.Expression}}}}}'（禁止使用 steps.* 动态输出劫持模型或适配器路由）。",
                    ownerStepId));
                continue;
            }

            if (token.Expression.StartsWith("inputs.", StringComparison.Ordinal))
            {
                string inputName = token.Expression["inputs.".Length..];
                if (string.IsNullOrWhiteSpace(inputName) || !definingDoc.Inputs.ContainsKey(inputName))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "TEMPLATE_UNDECLARED_INPUT",
                        $"步骤 '{ownerStepId}' 的 {fieldName} 引用了当前流程未声明的输入变量 '{{{{{token.Expression}}}}}'（子流程禁止读取未通过 with 显式传入的父变量）。",
                        ownerStepId));
                }
                continue;
            }

            diagnostics.Add(new WorkflowDiagnostic(
                "ROUTING_TEMPLATE_UNSUPPORTED_VARIABLE",
                $"步骤 '{ownerStepId}' 的 {fieldName} 仅允许使用 '{{{{inputs.*}}}}' 参数化模板，不支持变量 '{{{{{token.Expression}}}}}'。",
                ownerStepId));
        }

        return template;
    }

    private static string ValidateAndRewriteTemplate(
        string template,
        WorkflowDefinition definingDoc,
        string? instancePrefix,
        HashSet<string> localStepIds,
        string ownerStepId,
        List<WorkflowDiagnostic> diagnostics)
    {
        IReadOnlyList<WorkflowTemplateToken> tokens = WorkflowTemplateRenderer.ExtractTokens(template);
        foreach (WorkflowTemplateToken token in tokens)
        {
            if (!token.IsClosed)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "TEMPLATE_UNCLOSED",
                    $"步骤 '{ownerStepId}' 中存在未闭合的模板占位符 '{{{{{token.Expression}'。",
                    ownerStepId));
                continue;
            }

            if (string.IsNullOrWhiteSpace(token.Expression))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "TEMPLATE_EMPTY",
                    $"步骤 '{ownerStepId}' 中存在空的模板占位符 '{{{{}}}}'。",
                    ownerStepId));
                continue;
            }

            if (WorkflowTemplateRenderer.KnownBuiltinVariables.Contains(token.Expression))
            {
                continue;
            }

            if (token.Expression.StartsWith("inputs.", StringComparison.Ordinal))
            {
                string inputName = token.Expression["inputs.".Length..];
                if (string.IsNullOrWhiteSpace(inputName) || !definingDoc.Inputs.ContainsKey(inputName))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "TEMPLATE_UNDECLARED_INPUT",
                        $"步骤 '{ownerStepId}' 引用了当前流程未声明的输入变量 '{{{{{token.Expression}}}}}'（子流程禁止读取未通过 with 显式传入的父变量）。",
                        ownerStepId));
                }
                continue;
            }

            if (token.Expression.StartsWith("steps.", StringComparison.Ordinal))
            {
                string remainder = token.Expression["steps.".Length..];
                int dotIndex = remainder.IndexOf('.');
                if (dotIndex <= 0 || dotIndex >= remainder.Length - 1)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "TEMPLATE_INVALID_STEP_REF",
                        $"步骤 '{ownerStepId}' 的步骤变量引用 '{{{{{token.Expression}}}}}' 格式无效，应为 steps.<stepId>.<field>。",
                        ownerStepId));
                    continue;
                }

                string refStepId = remainder[..dotIndex];
                // Allow referencing a step inside a local subflow via <localSubflow>/<nestedStep> ONLY if the root segment is a local step!
                int slashIndex = refStepId.IndexOf('/');
                string rootLocalStep = slashIndex >= 0 ? refStepId[..slashIndex] : refStepId;
                if (!localStepIds.Contains(rootLocalStep))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "TEMPLATE_UNDECLARED_STEP",
                        $"步骤 '{ownerStepId}' 引用了不属于当前作用域的步骤变量 '{{{{{token.Expression}}}}}'。",
                        ownerStepId));
                }
                continue;
            }

            diagnostics.Add(new WorkflowDiagnostic(
                "TEMPLATE_UNKNOWN_VARIABLE",
                $"步骤 '{ownerStepId}' 引用了未识别的模板变量 '{{{{{token.Expression}}}}}'。",
                ownerStepId));
        }

        if (string.IsNullOrEmpty(instancePrefix))
        {
            return template;
        }

        // Single-pass rewrite of {{steps.<local>.*}} -> {{steps.<instancePrefix>/<local>.*}}
        return WorkflowTemplateRenderer.RewritePlaceholders(template, expr =>
        {
            if (expr.StartsWith("steps.", StringComparison.Ordinal))
            {
                string remainder = expr["steps.".Length..];
                return $"steps.{instancePrefix}/{remainder}";
            }

            return expr;
        });
    }

    private static string ValidateWhenTemplate(
        string expression,
        WorkflowDefinition definingDoc,
        string ownerStepId,
        List<WorkflowDiagnostic> diagnostics,
        bool allowRunRound = true,
        string? runRoundForbiddenReason = null)
    {
        IReadOnlyList<WorkflowTemplateToken> tokens = WorkflowTemplateRenderer.ExtractTokens(expression);
        foreach (WorkflowTemplateToken token in tokens)
        {
            if (!token.IsClosed)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "TEMPLATE_UNCLOSED",
                    $"步骤 '{ownerStepId}' 的 when 表达式存在未闭合的模板占位符 '{{{{{token.Expression}'。",
                    ownerStepId));
                continue;
            }

            if (string.IsNullOrWhiteSpace(token.Expression))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "TEMPLATE_EMPTY",
                    $"步骤 '{ownerStepId}' 的 when 表达式存在空的模板占位符 '{{{{}}}}'。",
                    ownerStepId));
                continue;
            }

            if (token.Expression.StartsWith("steps.", StringComparison.Ordinal))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "WHEN_STEP_TEMPLATE_FORBIDDEN",
                    $"步骤 '{ownerStepId}' 的 when 表达式严禁引用 '{{{{{token.Expression}}}}}'（仅允许基于 inputs.* 或只读整型 run.round 的安全布尔条件）。",
                    ownerStepId));
                continue;
            }

            if (string.Equals(token.Expression, "run.round", StringComparison.Ordinal))
            {
                if (!allowRunRound)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "WHEN_RUN_ROUND_GOVERNANCE_FORBIDDEN",
                        runRoundForbiddenReason
                            ?? $"步骤 '{ownerStepId}' 属于审批或独立评审治理节点，其 when 表达式严禁引用 '{{{{run.round}}}}'，防止在后续轮次绕过强制审批或评审。",
                        ownerStepId));
                }
                continue;
            }

            if (token.Expression.StartsWith("inputs.", StringComparison.Ordinal))
            {
                string inputName = token.Expression["inputs.".Length..];
                if (string.IsNullOrWhiteSpace(inputName) || !definingDoc.Inputs.ContainsKey(inputName))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "TEMPLATE_UNDECLARED_INPUT",
                        $"步骤 '{ownerStepId}' 的 when 表达式引用了当前流程未声明的输入变量 '{{{{{token.Expression}}}}}'。",
                        ownerStepId));
                }
                continue;
            }

            diagnostics.Add(new WorkflowDiagnostic(
                "WHEN_TEMPLATE_UNSUPPORTED_VARIABLE",
                $"步骤 '{ownerStepId}' 的 when 表达式仅允许使用 '{{{{inputs.*}}}}' 或只读整型 '{{{{run.round}}}}' 变量，不支持 '{{{{{token.Expression}}}}}'。",
                ownerStepId));
        }

        return expression;
    }

    private static string? ValidateBranchTemplate(
        string rawTemplate,
        WorkflowDefinition definingDoc,
        string fieldName,
        bool allowTaskVariables,
        string ownerStepId,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (string.IsNullOrWhiteSpace(rawTemplate))
        {
            return null;
        }

        string trimmed = rawTemplate.Trim();
        if (WorkflowTemplateRenderer.ContainsTemplateToken(trimmed))
        {
            IReadOnlyList<WorkflowTemplateToken> branchTokens = WorkflowTemplateRenderer.ExtractTokens(trimmed);
            if (branchTokens.Count == 0 || WorkflowTemplateRenderer.HasUnmatchedCloseDelimiter(trimmed))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "TEMPLATE_UNMATCHED_CLOSE",
                    $"步骤 '{ownerStepId}' 的 {fieldName} 存在未配对的闭合模板分隔符 '}}}}'。",
                    ownerStepId));
            }

            foreach (WorkflowTemplateToken token in branchTokens)
            {
                if (!token.IsClosed)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "TEMPLATE_UNCLOSED",
                        $"步骤 '{ownerStepId}' 的 {fieldName} 存在未闭合的模板占位符 '{{{{{token.Expression}'。",
                        ownerStepId));
                    continue;
                }

                if (string.IsNullOrWhiteSpace(token.Expression))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "TEMPLATE_EMPTY",
                        $"步骤 '{ownerStepId}' 的 {fieldName} 存在空的模板占位符 '{{{{}}}}'。",
                        ownerStepId));
                    continue;
                }

                if (token.Expression.StartsWith("steps.", StringComparison.Ordinal))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "BRANCH_STEP_TEMPLATE_FORBIDDEN",
                        $"步骤 '{ownerStepId}' 的 {fieldName} 严禁引用 '{{{{{token.Expression}}}}}'（禁止 AI 步骤输出劫持目标分支）。",
                        ownerStepId));
                    continue;
                }

                if (token.Expression.StartsWith("inputs.", StringComparison.Ordinal))
                {
                    string inputName = token.Expression["inputs.".Length..];
                    if (string.IsNullOrWhiteSpace(inputName) || !definingDoc.Inputs.ContainsKey(inputName))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "TEMPLATE_UNDECLARED_INPUT",
                            $"步骤 '{ownerStepId}' 的 {fieldName} 引用了当前流程未声明的输入变量 '{{{{{token.Expression}}}}}'。",
                            ownerStepId));
                    }
                    continue;
                }

                if (allowTaskVariables && token.Expression is "task.branch" or "task.id")
                {
                    continue;
                }

                diagnostics.Add(new WorkflowDiagnostic(
                    "BRANCH_TEMPLATE_UNSUPPORTED_VARIABLE",
                    $"步骤 '{ownerStepId}' 的 {fieldName} 不支持变量 '{{{{{token.Expression}}}}}'（仅允许静态分支名或 '{{{{inputs.*}}}}'{(allowTaskVariables ? " / '{{task.branch}}' / '{{task.id}}'" : string.Empty)}）。",
                    ownerStepId));
            }

            return trimmed;
        }

        if (!VcsBranchRefValidator.IsValidBranchName(trimmed, out string? refError))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_BRANCH_REF",
                $"步骤 '{ownerStepId}' 的 {fieldName} '{trimmed}' 格式非法：{refError}",
                ownerStepId));
        }

        return trimmed;
    }

    private static bool TryParsePublishMode(string value, out WorkflowPublishMode mode)
    {
        switch (value.Trim().ToLowerInvariant().Replace('-', '_'))
        {
            case "push_branch":
            case "pushbranch":
                mode = WorkflowPublishMode.PushBranch;
                return true;
            case "merge_branch":
            case "mergebranch":
                mode = WorkflowPublishMode.MergeBranch;
                return true;
            default:
                mode = default;
                return false;
        }
    }

    private static bool TryParseVerifyMode(string value, out WorkflowVerifyMode mode)
    {
        switch (value.Trim().ToLowerInvariant())
        {
            case "test_queue":
            case "testqueue":
                mode = WorkflowVerifyMode.TestQueue;
                return true;
            case "command":
                mode = WorkflowVerifyMode.Command;
                return true;
            case "check":
                mode = WorkflowVerifyMode.Check;
                return true;
            case "check_preset":
            case "checkpreset":
                mode = WorkflowVerifyMode.CheckPreset;
                return true;
            default:
                mode = default;
                return false;
        }
    }

    private static bool TryParseDeliverMode(string value, out WorkflowDeliverMode mode)
    {
        switch (value.Trim().ToLowerInvariant())
        {
            case "auto":
                mode = WorkflowDeliverMode.Auto;
                return true;
            case "merge_queue":
            case "mergequeue":
                mode = WorkflowDeliverMode.MergeQueue;
                return true;
            case "branch_only":
            case "branchonly":
                mode = WorkflowDeliverMode.BranchOnly;
                return true;
            case "complete":
                mode = WorkflowDeliverMode.Complete;
                return true;
            default:
                mode = default;
                return false;
        }
    }

    private static string PrefixStepId(string? prefix, string localId)
    {
        return string.IsNullOrEmpty(prefix) ? localId : $"{prefix}/{localId}";
    }

    private static string StripLayerPrefix(string workflowRef)
    {
        int colon = workflowRef.IndexOf(':');
        return colon >= 0 ? workflowRef[(colon + 1)..] : workflowRef;
    }

    public static WorkflowBrickMetadata? CloneBrickMetadata(WorkflowBrickMetadata? brick)
    {
        if (brick is null)
        {
            return null;
        }

        return new WorkflowBrickMetadata
        {
            Enabled = brick.Enabled,
            Phase = string.IsNullOrWhiteSpace(brick.Phase) ? null : brick.Phase.Trim(),
            Tags = brick.Tags?.Where(t => !string.IsNullOrWhiteSpace(t)).Select(t => t.Trim()).Distinct(StringComparer.OrdinalIgnoreCase).ToList() ?? [],
            Capabilities = brick.Capabilities?.Where(c => !string.IsNullOrWhiteSpace(c)).Select(c => c.Trim()).Distinct(StringComparer.OrdinalIgnoreCase).ToList() ?? [],
            CompatibleCarriers = brick.CompatibleCarriers?.Where(c => !string.IsNullOrWhiteSpace(c)).Select(c => c.Trim()).Distinct(StringComparer.OrdinalIgnoreCase).ToList() ?? [],
            WorkspaceRequirement = string.IsNullOrWhiteSpace(brick.WorkspaceRequirement) ? null : brick.WorkspaceRequirement.Trim(),
            LockedInputs = brick.LockedInputs?.Where(i => !string.IsNullOrWhiteSpace(i)).Select(i => i.Trim()).Distinct(StringComparer.Ordinal).ToList() ?? [],
            DefaultExitMap = brick.DefaultExitMap is null
                ? new Dictionary<string, string>(StringComparer.Ordinal)
                : new Dictionary<string, string>(brick.DefaultExitMap, StringComparer.Ordinal)
        };
    }

    public static string ComputeSha256(string content)
    {
        byte[] bytes = SHA256.HashData(Encoding.UTF8.GetBytes(content));
        return Convert.ToHexStringLower(bytes);
    }

    private static string ComputeCompositeSha256(SortedDictionary<string, string> parts)
    {
        StringBuilder sb = new();
        foreach ((string key, string hash) in parts)
        {
            sb.Append(key).Append('=').Append(hash).Append('\n');
        }

        return ComputeSha256(sb.ToString());
    }
}
