using System.Globalization;
using System.Security.Cryptography;
using System.Text;
using AgentBoard.Core.Vcs;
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
public sealed class WorkflowCompiler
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
            Inputs = new Dictionary<string, WorkflowInputSpec>(rootDef.Inputs, StringComparer.Ordinal),
            Exits = [.. rootDef.Exits],
            ContextPrefix = compiledContextPrefix,
            Budgets = compiledBudgets,
            Steps = compiledSteps,
            SubflowDomains = domains,
            Skills = compiledSkills
        };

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
                activeSubflowStack.Add(pending.SourceDocument.CanonicalRef);
                string? flattenedEntry = FlattenDocument(
                    pending.SourceDocument,
                    pending.Definition,
                    pending.InstanceId,
                    parentDomainId: instancePrefix,
                    subflowStack: nextStack,
                    callerExitTargets: exitMap,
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
                        ExitMappings = exitMap.ToDictionary(kv => kv.Key, kv => kv.Value.TargetStepId, StringComparer.Ordinal)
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

    private PendingSubflowInvocation? PrepareSubflowInvocation(
        WorkflowSourceDocument callerDoc,
        WorkflowDefinition callerDef,
        WorkflowStepDefinition subflowStep,
        string childInstanceId,
        string? callerInstancePrefix,
        HashSet<string> callerLocalStepIds,
        int childDepth,
        HashSet<string> activeSubflowStack,
        SortedDictionary<string, string> hashParts,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (childDepth > WorkflowLimits.MaxSubflowDepth)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "SUBFLOW_DEPTH_EXCEEDED",
                $"子流程调用 '{childInstanceId}' 超过最大嵌套深度限制（{WorkflowLimits.MaxSubflowDepth} 层）。",
                childInstanceId));
            return null;
        }

        if (string.IsNullOrWhiteSpace(subflowStep.Uses))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "SUBFLOW_USES_REQUIRED",
                $"subflow 步骤 '{childInstanceId}' 必须声明 uses 引用目标。",
                childInstanceId));
            return null;
        }

        if (_sourceResolver is null)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "SUBFLOW_RESOLVER_MISSING",
                $"无法解析子流程 '{subflowStep.Uses}'：未配置工作流源解析器。",
                childInstanceId));
            return null;
        }

        WorkflowSourceDocument? subflowDoc = _sourceResolver.ResolveWorkflow(subflowStep.Uses);
        if (subflowDoc is null)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "SUBFLOW_NOT_FOUND",
                $"subflow 步骤 '{childInstanceId}' 引用的子流程 '{subflowStep.Uses}' 不存在。",
                childInstanceId));
            return null;
        }

        if (activeSubflowStack.Contains(subflowDoc.CanonicalRef))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "SUBFLOW_RECURSION_DETECTED",
                $"检测到子流程递归循环调用：'{subflowDoc.CanonicalRef}' 已在当前调用栈中。",
                childInstanceId));
            return null;
        }

        WorkflowParseResult parsedSubflow = WorkflowYamlParser.Parse(subflowDoc.YamlContent);
        if (!parsedSubflow.Succeeded || parsedSubflow.Definition is null)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "SUBFLOW_PARSE_FAILED",
                $"子流程 '{subflowDoc.CanonicalRef}' 解析失败：{parsedSubflow.Error?.Message}",
                childInstanceId));
            return null;
        }

        WorkflowDefinition subDef = parsedSubflow.Definition;
        if (subDef.SchemaVersion != 1)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "UNSUPPORTED_SCHEMA_VERSION",
                $"子流程 '{subflowDoc.CanonicalRef}' 使用了不支持的 schemaVersion '{subDef.SchemaVersion}'，当前仅支持 schemaVersion: 1。",
                childInstanceId));
            return null;
        }

        if (subDef.Kind != WorkflowKind.Subflow)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "SUBFLOW_WRONG_KIND",
                $"subflow 步骤 '{childInstanceId}' 引用的 '{subflowDoc.CanonicalRef}' 必须声明 kind: subflow。",
                childInstanceId));
            return null;
        }

        hashParts[$"workflow:{subflowDoc.CanonicalRef}"] = subflowDoc.SourceSha256;

        // Validate `with` inputs (unknown inputs & missing required inputs)
        Dictionary<string, string> rewrittenWith = new(StringComparer.Ordinal);
        foreach ((string key, string rawExpr) in subflowStep.With)
        {
            if (!subDef.Inputs.ContainsKey(key))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SUBFLOW_UNKNOWN_INPUT",
                    $"subflow 步骤 '{childInstanceId}' 传入了子流程 '{subflowDoc.CanonicalRef}' 未声明的参数 '{key}'。",
                    childInstanceId));
                continue;
            }

            string rewritten = ValidateAndRewriteTemplate(
                rawExpr,
                callerDef,
                callerInstancePrefix,
                callerLocalStepIds,
                childInstanceId,
                diagnostics);
            rewrittenWith[key] = rewritten;
        }

        foreach ((string inputName, WorkflowInputSpec spec) in subDef.Inputs)
        {
            if (!rewrittenWith.ContainsKey(inputName))
            {
                if (spec.Required && spec.Default is null)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "SUBFLOW_MISSING_REQUIRED_INPUT",
                        $"subflow 步骤 '{childInstanceId}' 缺少必填参数 '{inputName}'。",
                        childInstanceId));
                }
                else if (spec.Default is not null)
                {
                    rewrittenWith[inputName] = spec.Default;
                }
            }
        }

        // Validate `exits` mappings
        HashSet<string> declaredExits = new(subDef.Exits, StringComparer.Ordinal);
        foreach (string requiredExit in declaredExits)
        {
            if (!subflowStep.Exits.TryGetValue(requiredExit, out string? mapped) || string.IsNullOrWhiteSpace(mapped))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SUBFLOW_UNMAPPED_EXIT",
                    $"subflow 步骤 '{childInstanceId}' 必须映射子流程 '{subflowDoc.CanonicalRef}' 声明的出口 '{requiredExit}'。",
                    childInstanceId));
            }
        }

        foreach (string providedExit in subflowStep.Exits.Keys)
        {
            if (!declaredExits.Contains(providedExit))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SUBFLOW_UNKNOWN_EXIT",
                    $"subflow 步骤 '{childInstanceId}' 映射了子流程 '{subflowDoc.CanonicalRef}' 未声明的出口 '{providedExit}'。",
                    childInstanceId));
            }
        }

        // Reject unsupported fields on subflow step
        if (!string.IsNullOrWhiteSpace(subflowStep.Next))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "SUBFLOW_NEXT_NOT_ALLOWED",
                $"subflow 步骤 '{childInstanceId}' 应通过 exits 映射出口，不可使用 next。",
                childInstanceId));
        }

        if (!string.IsNullOrWhiteSpace(subflowStep.When))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "WHEN_STEP_KIND_FORBIDDEN",
                $"subflow 步骤 '{childInstanceId}' 不允许声明 when 条件跳过（仅 agent 与 approval 步骤支持 when）。",
                childInstanceId));
        }

        if (subflowStep.Skills.Count > 0)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "SKILLS_STEP_KIND_FORBIDDEN",
                $"subflow 步骤 '{childInstanceId}' 不允许声明 skills（请在具体 agent/decision 步骤或子流程 defaults 中声明）。",
                childInstanceId));
        }

        if (subflowStep.Knowledge is not null)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "KNOWLEDGE_STEP_KIND_FORBIDDEN",
                $"subflow 步骤 '{childInstanceId}' 不允许声明 knowledge（请在具体 agent/decision 步骤或子流程 defaults 中声明）。",
                childInstanceId));
        }

        return new PendingSubflowInvocation(childInstanceId, subflowDoc, subDef, rewrittenWith);
    }

    private string? ResolveEntryStepIdForSubflow(
        PendingSubflowInvocation pending,
        int depth,
        HashSet<string> activeSubflowStack,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (depth > WorkflowLimits.MaxSubflowDepth)
        {
            return null;
        }

        WorkflowStepDefinition? entryStep = pending.Definition.Steps.FirstOrDefault(
            s => string.Equals(s.Id, pending.Definition.Entry, StringComparison.Ordinal));
        if (entryStep is null)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_ENTRY_STEP",
                $"子流程 '{pending.SourceDocument.CanonicalRef}' 的入口步骤 '{pending.Definition.Entry}' 不存在。",
                pending.InstanceId));
            return null;
        }

        if (entryStep.Kind != WorkflowStepKind.Subflow)
        {
            return PrefixStepId(pending.InstanceId, entryStep.Id);
        }

        // Nested subflow as entry: follow down the chain
        if (string.IsNullOrWhiteSpace(entryStep.Uses) || _sourceResolver is null)
        {
            return null;
        }

        WorkflowSourceDocument? nestedDoc = _sourceResolver.ResolveWorkflow(entryStep.Uses);
        if (nestedDoc is null || activeSubflowStack.Contains(nestedDoc.CanonicalRef))
        {
            return null;
        }

        WorkflowParseResult parsed = WorkflowYamlParser.Parse(nestedDoc.YamlContent);
        if (!parsed.Succeeded || parsed.Definition is null)
        {
            return null;
        }

        string nestedInstanceId = PrefixStepId(pending.InstanceId, entryStep.Id);
        PendingSubflowInvocation nestedPending = new(nestedInstanceId, nestedDoc, parsed.Definition, new Dictionary<string, string>(StringComparer.Ordinal));
        activeSubflowStack.Add(pending.SourceDocument.CanonicalRef);
        string? resolved = ResolveEntryStepIdForSubflow(nestedPending, depth + 1, activeSubflowStack, diagnostics);
        activeSubflowStack.Remove(pending.SourceDocument.CanonicalRef);
        return resolved;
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
        Func<string, string, (string? TargetId, bool CrossesSubflowExit, string? ExitName)> resolveTarget,
        Dictionary<string, CompiledWorkflowSkill> compiledSkills,
        SortedDictionary<string, string> hashParts,
        List<WorkflowDiagnostic> diagnostics)
    {
        string compiledId = PrefixStepId(instancePrefix, step.Id);
        string? domainId = instancePrefix ?? (def.Kind == WorkflowKind.Subflow ? document.BareId : null);

        // Resolve prompt + promptFile
        string? rawPrompt = step.Prompt;
        if (!string.IsNullOrWhiteSpace(step.PromptFile))
        {
            if (_sourceResolver is null)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "PROMPT_FILE_RESOLVER_MISSING",
                    $"步骤 '{compiledId}' 引用了 promptFile '{step.PromptFile}'，但未配置解析器。",
                    compiledId));
            }
            else
            {
                WorkflowPromptFileResult promptResult = _sourceResolver.ResolvePromptFile(document, step.PromptFile);
                if (!promptResult.Succeeded || promptResult.Content is null)
                {
                    diagnostics.Add(promptResult.Error ?? new WorkflowDiagnostic(
                        "PROMPT_FILE_ERROR",
                        $"无法加载 promptFile '{step.PromptFile}'。",
                        compiledId));
                }
                else
                {
                    hashParts[$"prompt:{document.CanonicalRef}:{step.PromptFile}"] = promptResult.Sha256 ?? ComputeSha256(promptResult.Content);
                    rawPrompt = string.IsNullOrWhiteSpace(rawPrompt)
                        ? promptResult.Content
                        : $"{promptResult.Content}\n\n{rawPrompt}";
                }
            }
        }

        // Validate loop bounds syntax
        bool hasBoundedLoopConfig = false;
        string? resolvedOnMaxIterations = null;
        bool onMaxCrossesExit = false;
        string? onMaxExitName = null;

        if (step.MaxIterations.HasValue)
        {
            if (step.MaxIterations.Value < WorkflowLimits.MinMaxIterations || step.MaxIterations.Value > WorkflowLimits.MaxMaxIterations)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_MAX_ITERATIONS",
                    $"步骤 '{compiledId}' 的 maxIterations 必须在 {WorkflowLimits.MinMaxIterations}..{WorkflowLimits.MaxMaxIterations} 之间，当前值：{step.MaxIterations.Value}。",
                    compiledId));
            }

            if (string.IsNullOrWhiteSpace(step.OnMaxIterations))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "MISSING_ON_MAX_ITERATIONS",
                    $"步骤 '{compiledId}' 声明了 maxIterations={step.MaxIterations.Value}，必须同时声明合法的 onMaxIterations 目标。",
                    compiledId));
            }
            else
            {
                (resolvedOnMaxIterations, onMaxCrossesExit, onMaxExitName) = resolveTarget(step.OnMaxIterations, compiledId);
                if (!string.IsNullOrWhiteSpace(resolvedOnMaxIterations))
                {
                    hasBoundedLoopConfig = step.MaxIterations.Value is >= WorkflowLimits.MinMaxIterations and <= WorkflowLimits.MaxMaxIterations;
                }
            }
        }
        else if (!string.IsNullOrWhiteSpace(step.OnMaxIterations))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "ORPHAN_ON_MAX_ITERATIONS",
                $"步骤 '{compiledId}' 声明了 onMaxIterations 但未声明 maxIterations。",
                compiledId));
        }

        // Parse VerifyMode / DeliverMode / PublishMode
        WorkflowVerifyMode? verifyMode = step.VerifyMode;
        WorkflowDeliverMode? deliverMode = step.DeliverMode;
        WorkflowPublishMode? publishMode = step.PublishMode;
        if (!string.IsNullOrWhiteSpace(step.Mode))
        {
            if (step.Kind == WorkflowStepKind.Verify)
            {
                if (TryParseVerifyMode(step.Mode, out WorkflowVerifyMode parsedVerify))
                {
                    verifyMode = parsedVerify;
                }
                else
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "INVALID_VERIFY_MODE",
                        $"verify 步骤 '{compiledId}' 的 mode '{step.Mode}' 无效，允许值：test_queue, command, check, check_preset。",
                        compiledId));
                }
            }
            else if (step.Kind == WorkflowStepKind.Deliver)
            {
                if (TryParseDeliverMode(step.Mode, out WorkflowDeliverMode parsedDeliver))
                {
                    deliverMode = parsedDeliver;
                }
                else
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "INVALID_DELIVER_MODE",
                        $"deliver 步骤 '{compiledId}' 的 mode '{step.Mode}' 无效，允许值：auto, merge_queue, branch_only, complete。",
                        compiledId));
                }
            }
            else if (step.Kind == WorkflowStepKind.Publish)
            {
                if (TryParsePublishMode(step.Mode, out WorkflowPublishMode parsedPublish))
                {
                    publishMode = parsedPublish;
                }
                else
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "INVALID_PUBLISH_MODE",
                        $"publish 步骤 '{compiledId}' 的 mode '{step.Mode}' 无效，允许值：push_branch, merge_branch。",
                        compiledId));
                }
            }
            else
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "UNEXPECTED_MODE_FIELD",
                    $"步骤 '{compiledId}'（类型 {step.Kind}）不支持 mode 字段。",
                    compiledId));
            }
        }

        // Validate conditional skip `when` (strictly restricted to agent & approval; forbidden on verify/deliver/publish/decision)
        string? validatedWhen = null;
        if (step.When is not null)
        {
            if (step.Kind is not (WorkflowStepKind.Agent or WorkflowStepKind.Approval))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "WHEN_STEP_KIND_FORBIDDEN",
                    $"步骤 '{compiledId}'（类型 {step.Kind}）严禁声明 when 条件跳过（仅允许 agent 与 approval 步骤，严禁绕过 verify/deliver/publish 门禁）。",
                    compiledId));
            }
            else if (string.IsNullOrWhiteSpace(step.When))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_WHEN_EXPRESSION",
                    $"步骤 '{compiledId}' 的 when 条件表达式不能为空白。",
                    compiledId));
            }
            else
            {
                validatedWhen = ValidateWhenTemplate(step.When.Trim(), def, compiledId, diagnostics);
            }
        }

        // Validate deliver / publish branch fields
        string? validatedTargetBranch = null;
        if (step.TargetBranch is not null)
        {
            if (step.Kind is not (WorkflowStepKind.Deliver or WorkflowStepKind.Publish))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "UNEXPECTED_TARGET_BRANCH_FIELD",
                    $"步骤 '{compiledId}'（类型 {step.Kind}）不支持 targetBranch 字段（仅 deliver 与 publish 支持）。",
                    compiledId));
            }
            else
            {
                validatedTargetBranch = ValidateBranchTemplate(step.TargetBranch, def, "targetBranch", allowTaskVariables: false, compiledId, diagnostics);
            }
        }

        string? validatedRemoteBranch = null;
        if (step.RemoteBranch is not null)
        {
            if (step.Kind is not (WorkflowStepKind.Deliver or WorkflowStepKind.Publish))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "UNEXPECTED_REMOTE_BRANCH_FIELD",
                    $"步骤 '{compiledId}'（类型 {step.Kind}）不支持 remoteBranch 字段（仅 deliver 与 publish 支持）。",
                    compiledId));
            }
            else
            {
                validatedRemoteBranch = ValidateBranchTemplate(step.RemoteBranch, def, "remoteBranch", allowTaskVariables: true, compiledId, diagnostics);
            }
        }

        if (step.PushBranch.HasValue && step.Kind != WorkflowStepKind.Deliver)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "UNEXPECTED_PUSH_BRANCH_FIELD",
                $"步骤 '{compiledId}'（类型 {step.Kind}）不支持 pushBranch 字段（仅 deliver 支持）。",
                compiledId));
        }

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

        WorkflowCheckSpec? rewrittenCheck = null;
        if (step.Check is not null)
        {
            rewrittenCheck = new WorkflowCheckSpec
            {
                ArtifactPath = step.Check.ArtifactPath is not null
                    ? ValidateAndRewriteTemplate(step.Check.ArtifactPath, def, instancePrefix, localStepIds, compiledId, diagnostics)
                    : null,
                VerdictField = step.Check.VerdictField,
                PassValues = [.. (step.Check.PassValues ?? [])],
                FailValues = [.. (step.Check.FailValues ?? [])],
                Expression = step.Check.Expression is not null
                    ? ValidateAndRewriteTemplate(step.Check.Expression, def, instancePrefix, localStepIds, compiledId, diagnostics)
                    : null,
                RequireCleanCandidate = step.Check.RequireCleanCandidate,
                RequireCandidateMatch = step.Check.RequireCandidateMatch
            };
        }

        string? rawCheckMatch = !string.IsNullOrWhiteSpace(step.Match) ? step.Match : step.Check?.Match;
        WorkflowCheckMatchMode compiledCheckMatch = ParseCheckMatchMode(rawCheckMatch, compiledId, "match", diagnostics);
        List<WorkflowCheckItemSpec> combinedRawChecks = [];
        if (step.Checks is { Count: > 0 })
        {
            combinedRawChecks.AddRange(step.Checks);
        }
        if (step.Check?.Checks is { Count: > 0 })
        {
            combinedRawChecks.AddRange(step.Check.Checks);
        }
        List<CompiledWorkflowCheckItem> compiledChecks = CompileCheckItems(
            combinedRawChecks,
            def,
            instancePrefix,
            localStepIds,
            compiledId,
            "checks",
            diagnostics);

        CompiledWorkflowExitConditions? compiledExitConditions = null;
        if (step.ExitConditions is not null)
        {
            if (step.Kind != WorkflowStepKind.Agent)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "EXIT_CONDITIONS_ONLY_FOR_AGENT",
                    $"步骤 '{compiledId}'（类型 {step.Kind}）不支持 exitConditions（仅 agent 步骤支持退出门禁条件）。",
                    compiledId));
            }
            else
            {
                WorkflowCheckMatchMode exitMatch = ParseCheckMatchMode(step.ExitConditions.Match, compiledId, "exitConditions.match", diagnostics);
                int maxRejections = step.ExitConditions.MaxRejections ?? WorkflowLimits.DefaultMaxExitConditionRejections;
                if (maxRejections < WorkflowLimits.MinMaxExitConditionRejections || maxRejections > WorkflowLimits.MaxMaxExitConditionRejections)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "INVALID_MAX_REJECTIONS",
                        $"步骤 '{compiledId}' 的 exitConditions.maxRejections 必须在 {WorkflowLimits.MinMaxExitConditionRejections}..{WorkflowLimits.MaxMaxExitConditionRejections} 之间，当前值：{maxRejections}。",
                        compiledId));
                }

                List<CompiledWorkflowCheckItem> exitChecks = CompileCheckItems(
                    step.ExitConditions.Checks ?? [],
                    def,
                    instancePrefix,
                    localStepIds,
                    compiledId,
                    "exitConditions.checks",
                    diagnostics);

                if (exitChecks.Count == 0)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "EXIT_CONDITIONS_EMPTY_CHECKS",
                        $"步骤 '{compiledId}' 声明了 exitConditions，必须至少包含一条 check 规则。",
                        compiledId));
                }

                compiledExitConditions = new CompiledWorkflowExitConditions
                {
                    Match = exitMatch,
                    MaxRejections = maxRejections,
                    Checks = exitChecks
                };
            }
        }

        string? validatedCheckPreset = step.CheckPreset is not null
            ? ValidateCheckPresetTemplate(step.CheckPreset, def, compiledId, diagnostics)
            : null;

        string? validatedStepAdapter = step.Adapter is not null
            ? ValidateRoutingTemplate(step.Adapter, def, "adapter", compiledId, diagnostics)
            : validatedDefaultAdapter;
        string? validatedStepModel = step.Model is not null
            ? ValidateRoutingTemplate(step.Model, def, "model", compiledId, diagnostics)
            : validatedDefaultModel;

        // Resolve and freeze Skills (static + defaults + dynamic {{inputs.*}} templates)
        CompiledSkillsPartition compiledStepSkills = CompileStepSkills(
            def,
            step,
            compiledId,
            compiledSkills,
            hashParts,
            diagnostics);

        // Compile Knowledge retrieval config (defaults + step override)
        CompiledWorkflowKnowledgeConfig? compiledKnowledge = CompileStepKnowledge(
            def,
            step,
            instancePrefix,
            localStepIds,
            compiledId,
            diagnostics);

        // Compile checkpoint, diff injection, and resourceLock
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
            MaxIterations = step.MaxIterations,
            OnMaxIterations = resolvedOnMaxIterations,
            Checkpoint = compiledCheckpoint,
            CheckpointLabel = rewrittenCheckpointLabel,
            IncludeDiff = compiledIncludeDiff,
            IncludeDiffTemplate = compiledIncludeDiffTemplate,
            DiffMaxBytes = Math.Clamp(compiledDiffMaxBytes, WorkflowLimits.MinDiffMaxBytes, WorkflowLimits.MaxDiffMaxBytes),
            ResourceLock = validatedResourceLock,
            JoinMode = step.JoinMode ?? WorkflowParallelJoinMode.All,
            Workspace = step.Workspace ?? def.Defaults?.Workspace ?? WorkflowWorkspaceMode.Inherit,
            Session = step.Session ?? def.Defaults?.Session ?? WorkflowSessionMode.Reuse,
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
            VerifyMode = verifyMode,
            VerifyPreset = rewrittenVerifyPreset,
            TestTarget = rewrittenTestTarget,
            Filter = rewrittenFilter,
            Command = step.Command,
            Executable = step.Executable,
            Args = [.. step.Args],
            WorkingDirectory = step.WorkingDirectory,
            TimeoutSeconds = step.TimeoutSeconds,
            RequireCleanCandidate = step.RequireCleanCandidate ?? (verifyMode is WorkflowVerifyMode.TestQueue or WorkflowVerifyMode.Command or WorkflowVerifyMode.CheckPreset),
            CheckPreset = validatedCheckPreset,
            Check = rewrittenCheck,
            CheckMatch = compiledCheckMatch,
            Checks = compiledChecks,
            DeliverMode = deliverMode,
            PublishMode = publishMode,
            TargetBranch = validatedTargetBranch,
            PushBranch = step.PushBranch ?? false,
            RemoteBranch = validatedRemoteBranch,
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

        // Wire outgoing edges according to step kind
        switch (step.Kind)
        {
            case WorkflowStepKind.Agent:
                if (!string.IsNullOrWhiteSpace(step.OnPass) || !string.IsNullOrWhiteSpace(step.OnFail)
                    || !string.IsNullOrWhiteSpace(step.OnApprove) || !string.IsNullOrWhiteSpace(step.OnReject)
                    || !string.IsNullOrWhiteSpace(step.OnMergeFail) || step.Branches.Count > 0)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "AGENT_BRANCHES_FORBIDDEN",
                        $"agent 步骤 '{compiledId}' 不允许声明分支（仅允许单向 next）。",
                        compiledId));
                }

                if (string.IsNullOrWhiteSpace(step.Next))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "AGENT_NEXT_REQUIRED",
                        $"agent 步骤 '{compiledId}' 不能作为终结节点，必须声明单向 next。",
                        compiledId));
                }
                else
                {
                    (string? nextTarget, bool crossesExit, string? exitName) = resolveTarget(step.Next, compiledId);
                    if (!string.IsNullOrWhiteSpace(nextTarget))
                    {
                        if (step.StartsNewRound)
                        {
                            if (def.Kind == WorkflowKind.Subflow || !string.IsNullOrEmpty(instancePrefix))
                            {
                                diagnostics.Add(new WorkflowDiagnostic(
                                    "STARTS_NEW_ROUND_SUBFLOW_FORBIDDEN",
                                    $"子流程中的 agent 步骤 '{compiledId}' 禁止声明 startsNewRound（仅顶层 workflow 允许）。",
                                    compiledId));
                            }
                            else if (WorkflowTargets.IsBuiltinTerminal(nextTarget) || nextTarget.StartsWith("$exit:", StringComparison.Ordinal))
                            {
                                diagnostics.Add(new WorkflowDiagnostic(
                                    "STARTS_NEW_ROUND_TERMINAL_FORBIDDEN",
                                    $"agent 步骤 '{compiledId}' 声明 startsNewRound 时 next 不可指向终结目标 '{nextTarget}'。",
                                    compiledId));
                            }
                        }

                        compiled.Next = nextTarget;
                        compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
                        {
                            FromStepId = compiledId,
                            ToStepId = nextTarget,
                            Kind = WorkflowEdgeKind.Next,
                            IsLoopEdge = false,
                            IsBoundedLoopEdge = false,
                            CrossesSubflowExit = crossesExit,
                            SourceSubflowExit = exitName,
                            StartsNewRound = step.StartsNewRound
                        });

                        if (!string.IsNullOrWhiteSpace(validatedWhen))
                        {
                            compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
                            {
                                FromStepId = compiledId,
                                ToStepId = nextTarget,
                                Kind = WorkflowEdgeKind.Skip,
                                IsLoopEdge = false,
                                IsBoundedLoopEdge = false,
                                CrossesSubflowExit = crossesExit,
                                SourceSubflowExit = exitName
                            });
                        }
                    }
                }
                break;

            case WorkflowStepKind.Approval:
                if (string.IsNullOrWhiteSpace(step.OnApprove))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "APPROVAL_ON_APPROVE_REQUIRED",
                        $"approval 步骤 '{compiledId}' 必须声明 onApprove。",
                        compiledId));
                }
                else
                {
                    (string? approveTarget, bool crossesExit, string? exitName) = resolveTarget(step.OnApprove, compiledId);
                    if (!string.IsNullOrWhiteSpace(approveTarget))
                    {
                        compiled.OnApprove = approveTarget;
                        compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
                        {
                            FromStepId = compiledId,
                            ToStepId = approveTarget,
                            Kind = WorkflowEdgeKind.OnApprove,
                            IsLoopEdge = false,
                            IsBoundedLoopEdge = false,
                            CrossesSubflowExit = crossesExit,
                            SourceSubflowExit = exitName
                        });

                        if (!string.IsNullOrWhiteSpace(validatedWhen))
                        {
                            compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
                            {
                                FromStepId = compiledId,
                                ToStepId = approveTarget,
                                Kind = WorkflowEdgeKind.Skip,
                                IsLoopEdge = false,
                                IsBoundedLoopEdge = false,
                                CrossesSubflowExit = crossesExit,
                                SourceSubflowExit = exitName
                            });
                        }
                    }
                }

                if (string.IsNullOrWhiteSpace(step.OnReject))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "APPROVAL_ON_REJECT_REQUIRED",
                        $"approval 步骤 '{compiledId}' 必须声明 onReject。",
                        compiledId));
                }
                else
                {
                    (string? rejectTarget, bool crossesExit, string? exitName) = resolveTarget(step.OnReject, compiledId);
                    if (!string.IsNullOrWhiteSpace(rejectTarget))
                    {
                        compiled.OnReject = rejectTarget;
                        compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
                        {
                            FromStepId = compiledId,
                            ToStepId = rejectTarget,
                            Kind = WorkflowEdgeKind.OnReject,
                            IsLoopEdge = true,
                            IsBoundedLoopEdge = hasBoundedLoopConfig,
                            CrossesSubflowExit = crossesExit,
                            SourceSubflowExit = exitName
                        });
                    }
                }
                break;

            case WorkflowStepKind.Verify:
                if (!verifyMode.HasValue)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "VERIFY_MODE_REQUIRED",
                        $"verify 步骤 '{compiledId}' 必须声明 mode（test_queue | command | check | check_preset）。",
                        compiledId));
                }

                if (string.IsNullOrWhiteSpace(step.OnPass))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "VERIFY_ON_PASS_REQUIRED",
                        $"verify 步骤 '{compiledId}' 必须声明 onPass。",
                        compiledId));
                }
                else
                {
                    (string? passTarget, bool crossesExit, string? exitName) = resolveTarget(step.OnPass, compiledId);
                    if (!string.IsNullOrWhiteSpace(passTarget))
                    {
                        compiled.OnPass = passTarget;
                        compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
                        {
                            FromStepId = compiledId,
                            ToStepId = passTarget,
                            Kind = WorkflowEdgeKind.OnPass,
                            IsLoopEdge = false,
                            IsBoundedLoopEdge = false,
                            CrossesSubflowExit = crossesExit,
                            SourceSubflowExit = exitName
                        });
                    }
                }

                if (string.IsNullOrWhiteSpace(step.OnFail))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "VERIFY_ON_FAIL_REQUIRED",
                        $"verify 步骤 '{compiledId}' 必须声明 onFail。",
                        compiledId));
                }
                else
                {
                    (string? failTarget, bool crossesExit, string? exitName) = resolveTarget(step.OnFail, compiledId);
                    if (!string.IsNullOrWhiteSpace(failTarget))
                    {
                        compiled.OnFail = failTarget;
                        compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
                        {
                            FromStepId = compiledId,
                            ToStepId = failTarget,
                            Kind = WorkflowEdgeKind.OnFail,
                            IsLoopEdge = true,
                            IsBoundedLoopEdge = hasBoundedLoopConfig,
                            CrossesSubflowExit = crossesExit,
                            SourceSubflowExit = exitName
                        });
                    }
                }
                break;

            case WorkflowStepKind.Decision:
                if (step.Branches.Count == 0)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "DECISION_BRANCHES_REQUIRED",
                        $"decision 步骤 '{compiledId}' 至少需要声明一个结构化分支。",
                        compiledId));
                }

                HashSet<string> branchNames = new(StringComparer.OrdinalIgnoreCase);
                foreach (WorkflowDecisionBranch branch in step.Branches)
                {
                    if (string.IsNullOrWhiteSpace(branch.Name))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "DECISION_BRANCH_NAME_REQUIRED",
                            $"decision 步骤 '{compiledId}' 存在空名称的分支。",
                            compiledId));
                        continue;
                    }

                    if (!branchNames.Add(branch.Name))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "DECISION_DUPLICATE_BRANCH",
                            $"decision 步骤 '{compiledId}' 存在重复分支名 '{branch.Name}'。",
                            compiledId));
                        continue;
                    }

                    if (string.IsNullOrWhiteSpace(branch.Target))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "DECISION_BRANCH_TARGET_REQUIRED",
                            $"decision 步骤 '{compiledId}' 的分支 '{branch.Name}' 必须声明 target。",
                            compiledId));
                        continue;
                    }

                    (string? branchTarget, bool crossesExit, string? exitName) = resolveTarget(branch.Target, compiledId);
                    if (!string.IsNullOrWhiteSpace(branchTarget))
                    {
                        bool countsTowardLoop = branch.EffectiveCountsTowardLoop;
                        bool isBoundedLoopEdge = countsTowardLoop && hasBoundedLoopConfig;
                        if (branch.StartsNewRound)
                        {
                            if (def.Kind == WorkflowKind.Subflow || !string.IsNullOrEmpty(instancePrefix))
                            {
                                diagnostics.Add(new WorkflowDiagnostic(
                                    "STARTS_NEW_ROUND_SUBFLOW_FORBIDDEN",
                                    $"子流程中的 decision 步骤 '{compiledId}' 分支 '{branch.Name}' 禁止声明 startsNewRound（仅顶层 workflow 有界循环边允许）。",
                                    compiledId));
                            }
                            else if (!isBoundedLoopEdge)
                            {
                                diagnostics.Add(new WorkflowDiagnostic(
                                    "STARTS_NEW_ROUND_REQUIRES_BOUNDED_LOOP",
                                    $"decision 步骤 '{compiledId}' 分支 '{branch.Name}' 声明了 startsNewRound，必须同时为有界循环边（countsTowardLoop=true 且步骤配置合法 maxIterations + onMaxIterations）。",
                                    compiledId));
                            }
                        }

                        compiled.Branches.Add(new WorkflowDecisionBranch
                        {
                            Name = branch.Name,
                            Target = branchTarget,
                            Role = branch.Role,
                            CountsTowardLoop = countsTowardLoop,
                            StartsNewRound = branch.StartsNewRound,
                            Description = branch.Description
                        });
                        compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
                        {
                            FromStepId = compiledId,
                            ToStepId = branchTarget,
                            Kind = WorkflowEdgeKind.DecisionBranch,
                            BranchName = branch.Name,
                            DecisionRole = branch.Role,
                            IsLoopEdge = countsTowardLoop,
                            IsBoundedLoopEdge = isBoundedLoopEdge,
                            CrossesSubflowExit = crossesExit,
                            SourceSubflowExit = exitName,
                            StartsNewRound = branch.StartsNewRound
                        });
                    }
                }
                break;

            case WorkflowStepKind.Deliver:
                if (!deliverMode.HasValue)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "DELIVER_MODE_REQUIRED",
                        $"deliver 步骤 '{compiledId}' 必须声明 mode（auto | merge_queue | branch_only | complete）。",
                        compiledId));
                }

                if (!string.IsNullOrWhiteSpace(step.Next))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "DELIVER_NEXT_NOT_ALLOWED",
                        $"deliver 步骤 '{compiledId}' 是正常终结节点，不允许声明 next。",
                        compiledId));
                }

                if (!string.IsNullOrWhiteSpace(step.OnMergeFail))
                {
                    if (deliverMode is WorkflowDeliverMode.Complete or WorkflowDeliverMode.BranchOnly)
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "DELIVER_ON_MERGE_FAIL_INVALID_MODE",
                            $"deliver 步骤 '{compiledId}' 的 mode={deliverMode} 不支持 onMergeFail（仅 auto / merge_queue 支持）。",
                            compiledId));
                    }
                    else
                    {
                        (string? mergeFailTarget, bool crossesExit, string? exitName) = resolveTarget(step.OnMergeFail, compiledId);
                        if (!string.IsNullOrWhiteSpace(mergeFailTarget))
                        {
                            compiled.OnMergeFail = mergeFailTarget;
                            compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
                            {
                                FromStepId = compiledId,
                                ToStepId = mergeFailTarget,
                                Kind = WorkflowEdgeKind.OnMergeFail,
                                IsLoopEdge = true,
                                IsBoundedLoopEdge = hasBoundedLoopConfig,
                                CrossesSubflowExit = crossesExit,
                                SourceSubflowExit = exitName
                            });
                        }
                    }
                }
                break;

            case WorkflowStepKind.Parallel:
                if (!string.IsNullOrWhiteSpace(step.OnPass) || !string.IsNullOrWhiteSpace(step.OnFail)
                    || !string.IsNullOrWhiteSpace(step.OnApprove) || !string.IsNullOrWhiteSpace(step.OnReject)
                    || !string.IsNullOrWhiteSpace(step.OnMergeFail) || step.Branches.Count > 0)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "PARALLEL_BRANCHES_FORBIDDEN",
                        $"parallel 步骤 '{compiledId}' 仅允许声明 parallelBranches 与单向 next，不允许声明 decision branches 或审批/验证分支。",
                        compiledId));
                }

                if (step.ParallelBranches.Count == 0)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "PARALLEL_BRANCHES_REQUIRED",
                        $"parallel 步骤 '{compiledId}' 必须至少声明 1 个并行分支（parallelBranches）。",
                        compiledId));
                }
                else if (step.ParallelBranches.Count > WorkflowLimits.MaxParallelBranches)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "PARALLEL_BRANCH_LIMIT_EXCEEDED",
                        $"parallel 步骤 '{compiledId}' 的并行分支数（{step.ParallelBranches.Count}）超过上限 {WorkflowLimits.MaxParallelBranches}。",
                        compiledId));
                }

                HashSet<string> seenBranchIds = new(StringComparer.Ordinal);
                foreach (WorkflowParallelBranchDefinition rawBranch in step.ParallelBranches)
                {
                    if (rawBranch is null || !WorkflowLimits.IsValidStepId(rawBranch.Id))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "INVALID_PARALLEL_BRANCH_ID",
                            $"parallel 步骤 '{compiledId}' 包含无效的分支 ID '{rawBranch?.Id}'。",
                            compiledId));
                        continue;
                    }

                    if (!seenBranchIds.Add(rawBranch.Id))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "DUPLICATE_PARALLEL_BRANCH_ID",
                            $"parallel 步骤 '{compiledId}' 中存在重复的分支 ID '{rawBranch.Id}'。",
                            compiledId));
                        continue;
                    }

                    CompiledWorkflowParallelBranch compiledBranch = CompileParallelBranch(
                        document,
                        def,
                        step,
                        rawBranch,
                        compiledId,
                        domainId,
                        instancePrefix,
                        subflowStack,
                        localStepIds,
                        validatedDefaultAdapter,
                        validatedDefaultModel,
                        compiledSkills,
                        hashParts,
                        diagnostics);
                    compiled.ParallelBranches.Add(compiledBranch);
                }

                if (string.IsNullOrWhiteSpace(step.Next))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "PARALLEL_NEXT_REQUIRED",
                        $"parallel 步骤 '{compiledId}' 不能作为终结节点，必须声明单向 next。",
                        compiledId));
                }
                else
                {
                    (string? nextTarget, bool crossesExit, string? exitName) = resolveTarget(step.Next, compiledId);
                    if (!string.IsNullOrWhiteSpace(nextTarget))
                    {
                        compiled.Next = nextTarget;
                        compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
                        {
                            FromStepId = compiledId,
                            ToStepId = nextTarget,
                            Kind = WorkflowEdgeKind.Next,
                            IsLoopEdge = false,
                            IsBoundedLoopEdge = false,
                            CrossesSubflowExit = crossesExit,
                            SourceSubflowExit = exitName
                        });
                    }
                }
                break;

            case WorkflowStepKind.Publish:
                if (!publishMode.HasValue)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "PUBLISH_MODE_REQUIRED",
                        $"publish 步骤 '{compiledId}' 必须声明 mode（push_branch | merge_branch）。",
                        compiledId));
                }

                if (publishMode == WorkflowPublishMode.MergeBranch && string.IsNullOrWhiteSpace(validatedTargetBranch))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "PUBLISH_TARGET_BRANCH_REQUIRED",
                        $"publish(mode: merge_branch) 步骤 '{compiledId}' 必须声明 targetBranch（如 dev 或 '{{{{inputs.stageBranch}}}}'）。",
                        compiledId));
                }

                if (!string.IsNullOrWhiteSpace(step.Next))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "PUBLISH_NEXT_NOT_ALLOWED",
                        $"publish 步骤 '{compiledId}' 应通过 onPass / onFail 流转，不允许声明 next。",
                        compiledId));
                }

                if (string.IsNullOrWhiteSpace(step.OnPass))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "PUBLISH_ON_PASS_REQUIRED",
                        $"publish 步骤 '{compiledId}' 必须声明 onPass。",
                        compiledId));
                }
                else
                {
                    (string? passTarget, bool crossesExit, string? exitName) = resolveTarget(step.OnPass, compiledId);
                    if (!string.IsNullOrWhiteSpace(passTarget))
                    {
                        compiled.OnPass = passTarget;
                        compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
                        {
                            FromStepId = compiledId,
                            ToStepId = passTarget,
                            Kind = WorkflowEdgeKind.OnPass,
                            IsLoopEdge = false,
                            IsBoundedLoopEdge = false,
                            CrossesSubflowExit = crossesExit,
                            SourceSubflowExit = exitName
                        });
                    }
                }

                if (string.IsNullOrWhiteSpace(step.OnFail))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "PUBLISH_ON_FAIL_REQUIRED",
                        $"publish 步骤 '{compiledId}' 必须声明 onFail。",
                        compiledId));
                }
                else
                {
                    (string? failTarget, bool crossesExit, string? exitName) = resolveTarget(step.OnFail, compiledId);
                    if (!string.IsNullOrWhiteSpace(failTarget))
                    {
                        compiled.OnFail = failTarget;
                        compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
                        {
                            FromStepId = compiledId,
                            ToStepId = failTarget,
                            Kind = WorkflowEdgeKind.OnFail,
                            IsLoopEdge = true,
                            IsBoundedLoopEdge = hasBoundedLoopConfig,
                            CrossesSubflowExit = crossesExit,
                            SourceSubflowExit = exitName
                        });
                    }
                }
                break;
        }

        if (!string.IsNullOrWhiteSpace(resolvedOnMaxIterations))
        {
            compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
            {
                FromStepId = compiledId,
                ToStepId = resolvedOnMaxIterations,
                Kind = WorkflowEdgeKind.OnMaxIterations,
                IsLoopEdge = false,
                IsBoundedLoopEdge = false,
                CrossesSubflowExit = onMaxCrossesExit,
                SourceSubflowExit = onMaxExitName
            });
        }

        return compiled;
    }

    private CompiledWorkflowParallelBranch CompileParallelBranch(
        WorkflowSourceDocument document,
        WorkflowDefinition def,
        WorkflowStepDefinition parentStep,
        WorkflowParallelBranchDefinition branch,
        string parentCompiledId,
        string? domainId,
        string? instancePrefix,
        IReadOnlyList<string> subflowStack,
        HashSet<string> localStepIds,
        string? validatedDefaultAdapter,
        string? validatedDefaultModel,
        Dictionary<string, CompiledWorkflowSkill> compiledSkills,
        SortedDictionary<string, string> hashParts,
        List<WorkflowDiagnostic> diagnostics)
    {
        string compiledBranchId = $"{parentCompiledId}/{branch.Id}";

        if (branch.Workspace.HasValue && branch.Workspace.Value != WorkflowWorkspaceMode.ReadOnly)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "PARALLEL_BRANCH_READ_ONLY_REQUIRED",
                $"parallel 分支 '{compiledBranchId}' 强制要求只读工作区（workspace: read_only），不允许 '{branch.Workspace.Value}'。",
                compiledBranchId));
        }

        if (branch.Session.HasValue && branch.Session.Value != WorkflowSessionMode.Fresh)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "PARALLEL_BRANCH_FRESH_SESSION_REQUIRED",
                $"parallel 分支 '{compiledBranchId}' 强制要求独立新会话（session: fresh），不允许 '{branch.Session.Value}'。",
                compiledBranchId));
        }

        string? rawPrompt = branch.Prompt;
        if (!string.IsNullOrWhiteSpace(branch.PromptFile))
        {
            if (_sourceResolver is null)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "PROMPT_FILE_RESOLVER_MISSING",
                    $"parallel 分支 '{compiledBranchId}' 引用了 promptFile '{branch.PromptFile}'，但未配置解析器。",
                    compiledBranchId));
            }
            else
            {
                WorkflowPromptFileResult promptResult = _sourceResolver.ResolvePromptFile(document, branch.PromptFile);
                if (!promptResult.Succeeded || promptResult.Content is null)
                {
                    diagnostics.Add(promptResult.Error ?? new WorkflowDiagnostic(
                        "PROMPT_FILE_ERROR",
                        $"无法加载 promptFile '{branch.PromptFile}'。",
                        compiledBranchId));
                }
                else
                {
                    hashParts[$"prompt:{document.CanonicalRef}:{branch.PromptFile}"] = promptResult.Sha256 ?? ComputeSha256(promptResult.Content);
                    rawPrompt = string.IsNullOrWhiteSpace(rawPrompt)
                        ? promptResult.Content
                        : $"{promptResult.Content}\n\n{rawPrompt}";
                }
            }
        }

        string? validatedWhen = null;
        if (branch.When is not null)
        {
            if (string.IsNullOrWhiteSpace(branch.When))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_WHEN_EXPRESSION",
                    $"parallel 分支 '{compiledBranchId}' 的 when 条件表达式不能为空白。",
                    compiledBranchId));
            }
            else
            {
                validatedWhen = ValidateWhenTemplate(branch.When.Trim(), def, compiledBranchId, diagnostics);
            }
        }

        string? rewrittenPrompt = rawPrompt is not null
            ? ValidateAndRewriteTemplate(rawPrompt, def, instancePrefix, localStepIds, compiledBranchId, diagnostics)
            : null;
        CheckNoParallelSiblingTemplateRef(rewrittenPrompt, parentCompiledId, compiledBranchId, diagnostics);

        List<WorkflowArtifactSpec> rewrittenOutputs = branch.Outputs.Select(o =>
        {
            string rewrittenPath = ValidateAndRewriteTemplate(o.Path, def, instancePrefix, localStepIds, compiledBranchId, diagnostics);
            CheckNoParallelSiblingTemplateRef(rewrittenPath, parentCompiledId, compiledBranchId, diagnostics);
            return new WorkflowArtifactSpec
            {
                Path = rewrittenPath,
                Required = o.Required,
                Role = o.Role,
                Description = o.Description
            };
        }).ToList();

        string? rewrittenGovBridgeEnabled = branch.GovernanceBridgeEnabled is not null
            ? ValidateAndRewriteTemplate(branch.GovernanceBridgeEnabled, def, instancePrefix, localStepIds, compiledBranchId, diagnostics)
            : null;
        CheckNoParallelSiblingTemplateRef(rewrittenGovBridgeEnabled, parentCompiledId, compiledBranchId, diagnostics);

        CompiledWorkflowExitConditions? compiledExitConditions = null;
        if (branch.ExitConditions is not null)
        {
            WorkflowCheckMatchMode exitMatch = ParseCheckMatchMode(branch.ExitConditions.Match, compiledBranchId, "exitConditions.match", diagnostics);
            int maxRejections = branch.ExitConditions.MaxRejections ?? WorkflowLimits.DefaultMaxExitConditionRejections;
            if (maxRejections < WorkflowLimits.MinMaxExitConditionRejections || maxRejections > WorkflowLimits.MaxMaxExitConditionRejections)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_MAX_REJECTIONS",
                    $"parallel 分支 '{compiledBranchId}' 的 exitConditions.maxRejections 必须在 {WorkflowLimits.MinMaxExitConditionRejections}..{WorkflowLimits.MaxMaxExitConditionRejections} 之间。",
                    compiledBranchId));
            }

            List<CompiledWorkflowCheckItem> exitChecks = CompileCheckItems(
                branch.ExitConditions.Checks ?? [],
                def,
                instancePrefix,
                localStepIds,
                compiledBranchId,
                "exitConditions.checks",
                diagnostics);
            foreach (CompiledWorkflowCheckItem chk in exitChecks)
            {
                CheckNoParallelSiblingTemplateRef(chk.ArtifactPath, parentCompiledId, compiledBranchId, diagnostics);
                CheckNoParallelSiblingTemplateRef(chk.Expression, parentCompiledId, compiledBranchId, diagnostics);
                CheckNoParallelSiblingTemplateRef(chk.VerifyPreset, parentCompiledId, compiledBranchId, diagnostics);
            }

            if (exitChecks.Count == 0)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "EXIT_CONDITIONS_EMPTY_CHECKS",
                    $"parallel 分支 '{compiledBranchId}' 声明了 exitConditions，必须至少包含一条 check 规则。",
                    compiledBranchId));
            }

            compiledExitConditions = new CompiledWorkflowExitConditions
            {
                Match = exitMatch,
                MaxRejections = maxRejections,
                Checks = exitChecks
            };
        }

        string? validatedAdapter = branch.Adapter is not null
            ? ValidateRoutingTemplate(branch.Adapter, def, "adapter", compiledBranchId, diagnostics)
            : (parentStep.Adapter is not null
                ? ValidateRoutingTemplate(parentStep.Adapter, def, "adapter", compiledBranchId, diagnostics)
                : validatedDefaultAdapter);
        string? validatedModel = branch.Model is not null
            ? ValidateRoutingTemplate(branch.Model, def, "model", compiledBranchId, diagnostics)
            : (parentStep.Model is not null
                ? ValidateRoutingTemplate(parentStep.Model, def, "model", compiledBranchId, diagnostics)
                : validatedDefaultModel);

        CompiledSkillsPartition compiledBranchSkills = CompileSkillsCore(
            def,
            branch.Skills,
            compiledBranchId,
            compiledSkills,
            hashParts,
            diagnostics);

        CompiledWorkflowKnowledgeConfig? compiledKnowledge = CompileKnowledgeCore(
            def,
            branch.Knowledge,
            instancePrefix,
            localStepIds,
            compiledBranchId,
            diagnostics);
        if (compiledKnowledge is not null)
        {
            CheckNoParallelSiblingTemplateRef(compiledKnowledge.Query, parentCompiledId, compiledBranchId, diagnostics);
        }

        int diffMaxBytes = branch.DiffMaxBytes ?? parentStep.DiffMaxBytes ?? WorkflowLimits.DefaultDiffMaxBytes;
        if (branch.DiffMaxBytes.HasValue
            && (branch.DiffMaxBytes.Value < WorkflowLimits.MinDiffMaxBytes || branch.DiffMaxBytes.Value > WorkflowLimits.MaxDiffMaxBytes))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_DIFF_MAX_BYTES",
                $"parallel 分支 '{compiledBranchId}' 的 diffMaxBytes 必须在 {WorkflowLimits.MinDiffMaxBytes}..{WorkflowLimits.MaxDiffMaxBytes} 之间。",
                compiledBranchId));
        }

        (WorkflowDiffMode branchIncludeDiff, string? branchIncludeDiffTemplate) =
            !string.IsNullOrWhiteSpace(branch.IncludeDiff)
                ? CompileIncludeDiff(branch.IncludeDiff, def, compiledBranchId, diagnostics)
                : CompileIncludeDiff(parentStep.IncludeDiff, def, compiledBranchId, diagnostics);

        return new CompiledWorkflowParallelBranch
        {
            BranchId = branch.Id,
            CompiledBranchId = compiledBranchId,
            ParentStepId = parentCompiledId,
            Title = branch.Title,
            Description = branch.Description,
            When = validatedWhen,
            SourceWorkflowId = document.CanonicalRef,
            SubflowInstanceId = instancePrefix,
            SubflowDomainId = domainId,
            SubflowStack = [.. subflowStack],
            Workspace = WorkflowWorkspaceMode.ReadOnly,
            Session = WorkflowSessionMode.Fresh,
            SessionLocalFallback = branch.SessionLocalFallback ?? def.Defaults?.SessionLocalFallback ?? WorkflowSessionLocalFallback.Subagent,
            Adapter = validatedAdapter,
            Model = validatedModel,
            Prompt = rewrittenPrompt,
            SkillRefs = compiledBranchSkills.StaticSkillRefs,
            DefaultSkillRefs = compiledBranchSkills.StaticDefaultSkillRefs,
            DynamicSkillRefTemplates = compiledBranchSkills.DynamicSkillRefTemplates,
            DefaultDynamicSkillRefTemplates = compiledBranchSkills.DefaultDynamicSkillRefTemplates,
            Knowledge = compiledKnowledge,
            EvidenceKind = branch.EvidenceKind ?? WorkflowEvidenceKind.None,
            GovernanceBridge = branch.GovernanceBridge ?? WorkflowGovernanceBridge.None,
            GovernanceBridgeEnabled = rewrittenGovBridgeEnabled,
            Outputs = rewrittenOutputs,
            ExitConditions = compiledExitConditions,
            IncludeDiff = branchIncludeDiff,
            IncludeDiffTemplate = branchIncludeDiffTemplate,
            DiffMaxBytes = Math.Clamp(diffMaxBytes, WorkflowLimits.MinDiffMaxBytes, WorkflowLimits.MaxDiffMaxBytes)
        };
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

        diagnostics.Add(new WorkflowDiagnostic(
            "INVALID_INCLUDE_DIFF",
            $"步骤 '{ownerId}' 的 includeDiff 值 '{rawIncludeDiff}' 无效（允许值：none, round, cumulative 或 {{{{inputs.*}}}} 模板）。",
            ownerId));
        return (WorkflowDiffMode.None, null);
    }

    private static void CheckNoParallelSiblingTemplateRef(
        string? template,
        string parentCompiledId,
        string branchCompiledId,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (string.IsNullOrEmpty(template))
        {
            return;
        }

        string siblingPrefix = parentCompiledId + "/";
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
            if (string.Equals(refStepId, parentCompiledId, StringComparison.Ordinal)
                || refStepId.StartsWith(siblingPrefix, StringComparison.Ordinal))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "PARALLEL_SIBLING_REF_FORBIDDEN",
                    $"parallel 分支 '{branchCompiledId}' 严禁引用同一 parallel 步骤或兄弟分支的输出 '{{{{{token.Expression}}}}}'。",
                    branchCompiledId));
            }
        }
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

    private static CompiledWorkflowKnowledgeConfig? CompileStepKnowledge(
        WorkflowDefinition def,
        WorkflowStepDefinition step,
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

        return CompileKnowledgeCore(def, step.Knowledge, instancePrefix, localStepIds, compiledId, diagnostics);
    }

    private static CompiledWorkflowKnowledgeConfig? CompileKnowledgeCore(
        WorkflowDefinition def,
        WorkflowKnowledgeSpec? stepSpec,
        string? instancePrefix,
        HashSet<string> localStepIds,
        string compiledId,
        List<WorkflowDiagnostic> diagnostics)
    {
        WorkflowKnowledgeSpec? defaultSpec = def.Defaults?.Knowledge;
        if (defaultSpec is null && stepSpec is null)
        {
            return null;
        }

        bool enabled = stepSpec?.Enabled ?? defaultSpec?.Enabled ?? true;
        string rawSourceKind = (stepSpec?.SourceKind ?? defaultSpec?.SourceKind ?? "lesson").Trim().ToLowerInvariant();
        if (rawSourceKind is not ("lesson" or "task" or "audit" or "workflow" or "all"))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_KNOWLEDGE_SOURCE_KIND",
                $"步骤 '{compiledId}' 的 knowledge.sourceKind 值 '{rawSourceKind}' 无效，允许值：lesson, task, audit, workflow, all。",
                compiledId));
            rawSourceKind = "lesson";
        }

        string rawScope = (stepSpec?.Scope ?? defaultSpec?.Scope ?? "repo").Trim().ToLowerInvariant();
        if (rawScope is not ("repo" or "task" or "task_first"))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_KNOWLEDGE_SCOPE",
                $"步骤 '{compiledId}' 的 knowledge.scope 值 '{rawScope}' 无效，允许值：repo, task, task_first。",
                compiledId));
            rawScope = "repo";
        }

        string rawMode = (stepSpec?.Mode ?? defaultSpec?.Mode ?? "search").Trim().ToLowerInvariant();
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

        string? rawCategory = stepSpec?.Category ?? defaultSpec?.Category;
        string? rewrittenCategory = !string.IsNullOrWhiteSpace(rawCategory)
            ? ValidateAndRewriteTemplate(rawCategory.Trim(), def, instancePrefix, localStepIds, compiledId, diagnostics)
            : null;

        int maxItems = stepSpec?.MaxItems ?? defaultSpec?.MaxItems ?? WorkflowLimits.DefaultKnowledgeMaxItems;
        if (maxItems < 1 || maxItems > WorkflowLimits.MaxKnowledgeMaxItems)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_KNOWLEDGE_MAX_ITEMS",
                $"步骤 '{compiledId}' 的 knowledge.maxItems 必须在 1..{WorkflowLimits.MaxKnowledgeMaxItems} 之间，当前值：{maxItems}。",
                compiledId));
        }

        int maxBytes = stepSpec?.MaxBytes ?? defaultSpec?.MaxBytes ?? WorkflowLimits.DefaultKnowledgeMaxBytes;
        if (maxBytes < WorkflowLimits.MinKnowledgeMaxBytes || maxBytes > WorkflowLimits.MaxKnowledgeMaxBytes)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_KNOWLEDGE_MAX_BYTES",
                $"步骤 '{compiledId}' 的 knowledge.maxBytes 必须在 {WorkflowLimits.MinKnowledgeMaxBytes}..{WorkflowLimits.MaxKnowledgeMaxBytes} 之间，当前值：{maxBytes}。",
                compiledId));
        }

        string? rawQuery = stepSpec?.Query ?? defaultSpec?.Query;
        string? rewrittenQuery = !string.IsNullOrWhiteSpace(rawQuery)
            ? ValidateAndRewriteTemplate(rawQuery, def, instancePrefix, localStepIds, compiledId, diagnostics)
            : null;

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
                ArtifactPath = rewrittenArtifactPath,
                PathScope = string.IsNullOrWhiteSpace(raw.PathScope) ? null : raw.PathScope.Trim().ToLowerInvariant(),
                NonEmpty = raw.NonEmpty ?? true,
                MinBytes = raw.MinBytes,
                MaxBytes = raw.MaxBytes,
                ContainsRegex = raw.ContainsRegex,
                NotContainsRegex = raw.NotContainsRegex,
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
        List<WorkflowDiagnostic> diagnostics)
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
                    $"步骤 '{ownerStepId}' 的 when 表达式严禁引用 '{{{{{token.Expression}}}}}'（仅允许基于 inputs.* 的静态安全布尔条件）。",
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
                        $"步骤 '{ownerStepId}' 的 when 表达式引用了当前流程未声明的输入变量 '{{{{{token.Expression}}}}}'。",
                        ownerStepId));
                }
                continue;
            }

            diagnostics.Add(new WorkflowDiagnostic(
                "WHEN_TEMPLATE_UNSUPPORTED_VARIABLE",
                $"步骤 '{ownerStepId}' 的 when 表达式仅允许使用 '{{{{inputs.*}}}}' 变量，不支持 '{{{{{token.Expression}}}}}'。",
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

    private sealed record PendingSubflowInvocation(
        string InstanceId,
        WorkflowSourceDocument SourceDocument,
        WorkflowDefinition Definition,
        Dictionary<string, string> RewrittenWithBindings);
}
