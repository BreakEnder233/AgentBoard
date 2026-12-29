using System.Text.Json;
using AgentBoard.Core.Constants;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Workflow.Dsl;

/// <summary>
/// Dynamic Recipe 编译器：将 mode=chain（积木链 + onExitRetry）或 mode=extend（基座模板 + insert_after/insert_before 补丁）
/// 确定性展开为标准 WorkflowDefinition，并统一走 WorkflowCompiler + WorkflowValidator 全量校验。
/// </summary>
public sealed class RecipeCompiler
{
    public const int MinMaxRetries = 1;
    public const int MaxMaxRetries = 10;

    private static readonly JsonSerializerOptions RecipeJsonOptions = new()
    {
        PropertyNameCaseInsensitive = true,
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        ReadCommentHandling = JsonCommentHandling.Skip,
        AllowTrailingCommas = true
    };

    private readonly IWorkflowSourceResolver _sourceResolver;
    private readonly IWorkflowSkillResolver? _skillResolver;
    private readonly IWorkflowRecipeDraftResolver? _draftResolver;

    public RecipeCompiler(
        IWorkflowSourceResolver sourceResolver,
        IWorkflowSkillResolver? skillResolver = null,
        IWorkflowRecipeDraftResolver? draftResolver = null)
    {
        _sourceResolver = sourceResolver ?? throw new ArgumentNullException(nameof(sourceResolver));
        _skillResolver = skillResolver ?? sourceResolver as IWorkflowSkillResolver;
        _draftResolver = draftResolver;
    }

    public RecipeCompileResult CompileFromJson(string recipeJson)
    {
        if (string.IsNullOrWhiteSpace(recipeJson))
        {
            return Fail("RECIPE_JSON_EMPTY", "Dynamic Recipe JSON 不能为空。");
        }

        WorkflowRecipeSpec? spec;
        try
        {
            spec = JsonSerializer.Deserialize<WorkflowRecipeSpec>(recipeJson, RecipeJsonOptions);
        }
        catch (JsonException ex)
        {
            return Fail("RECIPE_JSON_INVALID", $"Dynamic Recipe JSON 解析失败：{ex.Message}");
        }

        if (spec is null)
        {
            return Fail("RECIPE_JSON_EMPTY", "Dynamic Recipe JSON 未解析出有效对象。");
        }

        return Compile(spec);
    }

    public RecipeCompileResult Compile(WorkflowRecipeSpec recipe)
    {
        ArgumentNullException.ThrowIfNull(recipe);

        List<WorkflowDiagnostic> diagnostics = [];
        if (recipe.SchemaVersion != 1)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "RECIPE_UNSUPPORTED_SCHEMA_VERSION",
                $"不支持的 Recipe schemaVersion '{recipe.SchemaVersion}'，当前仅支持 schemaVersion: 1。"));
        }

        if (!TryParseRecipeMode(recipe.Mode, out WorkflowRecipeMode mode))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "RECIPE_INVALID_MODE",
                $"不支持的 Recipe mode '{recipe.Mode}'，仅允许 'chain' 或 'extend'。"));
            return Fail(diagnostics);
        }

        Dictionary<string, WorkflowSourceDocument> overlayDraftDocuments = new(StringComparer.Ordinal);
        WorkflowSourceDocument? baseDoc = null;
        WorkflowDefinition? definition = mode switch
        {
            WorkflowRecipeMode.Chain => BuildChainDefinition(recipe, overlayDraftDocuments, diagnostics),
            WorkflowRecipeMode.Extend => BuildExtendDefinition(recipe, overlayDraftDocuments, diagnostics, out baseDoc),
            _ => null
        };

        if (diagnostics.Any(d => !d.IsWarning) || definition is null)
        {
            return Fail(diagnostics);
        }

        string canonicalRecipeJson = JsonSerializer.Serialize(recipe, BoardJsonOptions.McpCompact);
        string recipeSha = WorkflowCompiler.ComputeSha256(canonicalRecipeJson);
        string bareId = !string.IsNullOrWhiteSpace(definition.Id) && WorkflowLimits.IsValidBareWorkflowId(definition.Id)
            ? definition.Id
            : $"recipe-{recipeSha[..12]}";
        definition.Id = bareId;

        string serializedYaml = WorkflowYamlSerializer.Serialize(definition);
        WorkflowSourceDocument syntheticDoc = new(
            CanonicalRef: $"repo:{bareId}",
            BareId: bareId,
            Layer: baseDoc?.Layer ?? WorkflowSourceLayer.Repo,
            YamlContent: serializedYaml,
            SourceSha256: WorkflowCompiler.ComputeSha256(serializedYaml),
            RootDirectory: baseDoc?.RootDirectory,
            FilePath: null,
            IsReadOnly: true);

        IWorkflowSourceResolver effectiveResolver = overlayDraftDocuments.Count > 0
            ? new DraftOverlaySourceResolver(_sourceResolver, overlayDraftDocuments)
            : _sourceResolver;

        WorkflowCompiler compiler = new(effectiveResolver, _skillResolver);
        WorkflowCompileResult compileResult = compiler.CompileDefinition(syntheticDoc, definition, runValidator: true);
        diagnostics.AddRange(compileResult.Diagnostics);

        if (!compileResult.Succeeded || compileResult.Graph is null)
        {
            return Fail(diagnostics);
        }

        string compiledGraphJson = JsonSerializer.Serialize(compileResult.Graph, BoardJsonOptions.McpCompact);
        string compiledSha256 = WorkflowCompiler.ComputeSha256(compiledGraphJson);

        return new RecipeCompileResult(
            Succeeded: true,
            Definition: definition,
            Graph: compileResult.Graph,
            CanonicalRecipeJson: canonicalRecipeJson,
            CompiledGraphJson: compiledGraphJson,
            CompiledSha256: compiledSha256,
            Diagnostics: diagnostics);
    }

    private WorkflowDefinition? BuildChainDefinition(
        WorkflowRecipeSpec recipe,
        Dictionary<string, WorkflowSourceDocument> overlayDraftDocuments,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (recipe.Stages is null || recipe.Stages.Count == 0)
        {
            diagnostics.Add(new WorkflowDiagnostic("RECIPE_EMPTY_STAGES", "mode=chain 的 Recipe 至少需要声明一个 stage。"));
            return null;
        }

        WorkflowDefaultsSpec? compiledDefaults = CompileRecipeDefaults(recipe.Defaults, diagnostics);

        HashSet<string> stageIds = new(StringComparer.Ordinal);
        Dictionary<string, int> stageIndexById = new(StringComparer.Ordinal);
        for (int i = 0; i < recipe.Stages.Count; i++)
        {
            WorkflowRecipeStageSpec stage = recipe.Stages[i];
            if (stage is null || !WorkflowLimits.IsValidStepId(stage.Id))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "RECIPE_INVALID_STAGE_ID",
                    $"Recipe stage[{i}] 的 id '{stage?.Id}' 无效。",
                    stage?.Id));
                continue;
            }

            if (!stageIds.Add(stage.Id))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "RECIPE_DUPLICATE_STAGE_ID",
                    $"Recipe 中存在重复的 stage id '{stage.Id}'。",
                    stage.Id));
                continue;
            }

            stageIndexById[stage.Id] = i;
        }

        if (diagnostics.Any(d => !d.IsWarning))
        {
            return null;
        }

        List<WorkflowStepDefinition> compiledSteps = [];
        for (int i = 0; i < recipe.Stages.Count; i++)
        {
            WorkflowRecipeStageSpec stage = recipe.Stages[i];
            string? nextStageId = (i + 1 < recipe.Stages.Count) ? recipe.Stages[i + 1].Id : null;
            List<WorkflowStepDefinition> builtSteps = BuildStageSteps(
                stage,
                nextTarget: nextStageId,
                allowedReverifyTargets: stageIndexById
                    .Where(kv => kv.Value <= i)
                    .Select(kv => kv.Key)
                    .ToHashSet(StringComparer.Ordinal),
                reservedStepIds: stageIds,
                overlayDraftDocuments,
                diagnostics);
            compiledSteps.AddRange(builtSteps);
        }

        Dictionary<string, WorkflowInputSpec> inputs = new(StringComparer.Ordinal);
        if (recipe.Inputs is not null)
        {
            foreach ((string key, string value) in recipe.Inputs)
            {
                if (string.IsNullOrWhiteSpace(key))
                {
                    continue;
                }

                inputs[key.Trim()] = new WorkflowInputSpec
                {
                    Type = "string",
                    Required = false,
                    Default = value ?? string.Empty
                };
            }
        }

        return new WorkflowDefinition
        {
            SchemaVersion = 1,
            Id = string.IsNullOrWhiteSpace(recipe.Id) ? "dynamic-chain" : recipe.Id.Trim(),
            Name = string.IsNullOrWhiteSpace(recipe.Name) ? "Dynamic Recipe Workflow" : recipe.Name.Trim(),
            Description = recipe.Description?.Trim() ?? "Compiled from Dynamic Recipe (mode: chain).",
            Kind = WorkflowKind.Workflow,
            Entry = recipe.Stages[0].Id,
            MaxTotalSteps = recipe.MaxTotalSteps ?? WorkflowLimits.DefaultMaxTotalSteps,
            Inputs = inputs,
            ContextPrefix = recipe.ContextPrefix,
            Budgets = recipe.Budgets,
            Defaults = compiledDefaults,
            Steps = compiledSteps
        };
    }

    private WorkflowDefinition? BuildExtendDefinition(
        WorkflowRecipeSpec recipe,
        Dictionary<string, WorkflowSourceDocument> overlayDraftDocuments,
        List<WorkflowDiagnostic> diagnostics,
        out WorkflowSourceDocument? resolvedBaseDoc)
    {
        resolvedBaseDoc = null;
        if (string.IsNullOrWhiteSpace(recipe.Extends))
        {
            diagnostics.Add(new WorkflowDiagnostic("RECIPE_EXTENDS_REQUIRED", "mode=extend 的 Recipe 必须声明 extends 基座模板引用。"));
            return null;
        }

        WorkflowSourceDocument? baseDoc = _sourceResolver.ResolveWorkflow(recipe.Extends.Trim());
        if (baseDoc is null)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "RECIPE_BASE_WORKFLOW_NOT_FOUND",
                $"Recipe extends 引用的基座工作流 '{recipe.Extends}' 不存在。"));
            return null;
        }

        resolvedBaseDoc = baseDoc;

        WorkflowParseResult parsedBase = WorkflowYamlParser.Parse(baseDoc.YamlContent);
        if (!parsedBase.Succeeded || parsedBase.Definition is null)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "RECIPE_BASE_PARSE_FAILED",
                $"Recipe 基座工作流 '{baseDoc.CanonicalRef}' 解析失败：{parsedBase.Error?.Message}"));
            return null;
        }

        WorkflowDefinition baseDef = parsedBase.Definition;
        if (baseDef.Kind != WorkflowKind.Workflow)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "RECIPE_EXTEND_MUST_BE_WORKFLOW",
                $"Recipe extends 引用的 '{baseDoc.CanonicalRef}' 必须是 kind: workflow。"));
            return null;
        }

        if (recipe.Defaults is not null)
        {
            WorkflowDefaultsSpec? overrideDefaults = CompileRecipeDefaults(recipe.Defaults, diagnostics);
            if (overrideDefaults is not null)
            {
                baseDef.Defaults ??= new WorkflowDefaultsSpec();
                if (overrideDefaults.Adapter is not null) baseDef.Defaults.Adapter = overrideDefaults.Adapter;
                if (overrideDefaults.Model is not null) baseDef.Defaults.Model = overrideDefaults.Model;
                if (overrideDefaults.Workspace.HasValue) baseDef.Defaults.Workspace = overrideDefaults.Workspace;
                if (overrideDefaults.Session.HasValue) baseDef.Defaults.Session = overrideDefaults.Session;
                if (overrideDefaults.SessionLocalFallback.HasValue) baseDef.Defaults.SessionLocalFallback = overrideDefaults.SessionLocalFallback;
                if (overrideDefaults.MaxSlotReuseTurns.HasValue) baseDef.Defaults.MaxSlotReuseTurns = overrideDefaults.MaxSlotReuseTurns;
                if (overrideDefaults.VerifyPreset is not null) baseDef.Defaults.VerifyPreset = overrideDefaults.VerifyPreset;
                if (overrideDefaults.Skills.Count > 0) baseDef.Defaults.Skills = overrideDefaults.Skills;
                if (overrideDefaults.Knowledge is not null) baseDef.Defaults.Knowledge = overrideDefaults.Knowledge;
            }
        }

        if (recipe.Inputs is not null)
        {
            foreach ((string key, string val) in recipe.Inputs)
            {
                string trimmedKey = key.Trim();
                if (!baseDef.Inputs.TryGetValue(trimmedKey, out WorkflowInputSpec? inputSpec))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "RECIPE_UNKNOWN_INPUT",
                        $"Recipe inputs 引用了基座工作流 '{baseDoc.CanonicalRef}' 未声明的输入参数 '{trimmedKey}'。"));
                    continue;
                }

                inputSpec.Default = val ?? string.Empty;
            }
        }

        if (recipe.OverrideInputs is not null)
        {
            HashSet<string> lockedInputs = baseDef.Brick?.LockedInputs is { Count: > 0 }
                ? new HashSet<string>(baseDef.Brick.LockedInputs, StringComparer.Ordinal)
                : new HashSet<string>(StringComparer.Ordinal);

            foreach ((string key, string val) in recipe.OverrideInputs)
            {
                string trimmedKey = key.Trim();
                if (!baseDef.Inputs.TryGetValue(trimmedKey, out WorkflowInputSpec? inputSpec))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "RECIPE_OVERRIDE_UNKNOWN_INPUT",
                        $"Recipe overrideInputs 引用了基座工作流 '{baseDoc.CanonicalRef}' 未声明的输入参数 '{trimmedKey}'。"));
                    continue;
                }

                string suppliedVal = val ?? string.Empty;
                if (lockedInputs.Contains(trimmedKey)
                    && (inputSpec.Default is null
                        || !string.Equals(suppliedVal.Trim(), inputSpec.Default.Trim(), StringComparison.OrdinalIgnoreCase)))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "RECIPE_OVERRIDE_LOCKED_INPUT",
                        $"Recipe overrideInputs 试图覆盖基座工作流 '{baseDoc.CanonicalRef}' 的锁定参数 '{trimmedKey}'，已拦截。"));
                    continue;
                }

                inputSpec.Default = suppliedVal;
            }
        }

        if (!string.IsNullOrWhiteSpace(recipe.Id)) baseDef.Id = recipe.Id.Trim();
        if (!string.IsNullOrWhiteSpace(recipe.Name)) baseDef.Name = recipe.Name.Trim();
        if (!string.IsNullOrWhiteSpace(recipe.Description)) baseDef.Description = recipe.Description.Trim();
        if (recipe.MaxTotalSteps.HasValue) baseDef.MaxTotalSteps = recipe.MaxTotalSteps.Value;
        if (recipe.Budgets is not null) baseDef.Budgets = recipe.Budgets;
        if (recipe.ContextPrefix is not null) baseDef.ContextPrefix = recipe.ContextPrefix;

        HashSet<string> existingStepIds = baseDef.Steps.Select(s => s.Id).ToHashSet(StringComparer.Ordinal);

        foreach (WorkflowRecipePatchSpec patch in recipe.Patches ?? [])
        {
            if (patch is null)
            {
                continue;
            }

            if (!TryParsePatchOp(patch.Op, out WorkflowRecipePatchOp patchOp))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "RECIPE_INVALID_PATCH_OP",
                    $"不支持的 Recipe patch op '{patch.Op}'，仅允许 'insert_after'、'insert_before' 或 'replace_step'。",
                    patch.AnchorStepId));
                continue;
            }

            if (patch.Stage is null)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "RECIPE_PATCH_STAGE_REQUIRED",
                    $"Recipe patch（锚点 '{patch.AnchorStepId}'）缺少 stage 定义。",
                    patch.AnchorStepId));
                continue;
            }

            if (!WorkflowLimits.IsValidStepId(patch.Stage.Id))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "RECIPE_INVALID_STAGE_ID",
                    $"Recipe patch stage id '{patch.Stage.Id}' 无效。",
                    patch.Stage.Id));
                continue;
            }

            int anchorIndex = baseDef.Steps.FindIndex(s => string.Equals(s.Id, patch.AnchorStepId, StringComparison.Ordinal));
            if (anchorIndex < 0)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "RECIPE_ANCHOR_NOT_FOUND",
                    $"Recipe patch 锚点步骤 '{patch.AnchorStepId}' 在基座工作流中不存在。",
                    patch.AnchorStepId));
                continue;
            }

            WorkflowStepDefinition anchorStep = baseDef.Steps[anchorIndex];
            bool isInPlaceReplace = patchOp == WorkflowRecipePatchOp.Replace
                && string.Equals(patch.Stage.Id, anchorStep.Id, StringComparison.Ordinal);

            if (!isInPlaceReplace && existingStepIds.Contains(patch.Stage.Id))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "RECIPE_DUPLICATE_STAGE_ID",
                    $"Recipe patch stage id '{patch.Stage.Id}' 与基座或前置补丁步骤冲突。",
                    patch.Stage.Id));
                continue;
            }

            if (patchOp == WorkflowRecipePatchOp.Replace)
            {
                bool stageIsDeliver = string.Equals(patch.Stage.Kind?.Trim(), "deliver", StringComparison.OrdinalIgnoreCase)
                    && string.IsNullOrWhiteSpace(patch.Stage.Uses)
                    && patch.Stage.DraftRef is null;
                if (anchorStep.Kind == WorkflowStepKind.Deliver && !stageIsDeliver)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "RECIPE_REPLACE_TERMINAL_FORBIDDEN",
                        $"禁止用非 deliver 阶段替换终态 deliver 步骤 '{anchorStep.Id}'。",
                        anchorStep.Id));
                    continue;
                }

                if (!isInPlaceReplace)
                {
                    ValidateNoDanglingStepReferences(baseDef, anchorStep.Id, diagnostics);
                }

                string? passThroughTarget = ResolveReplacePassThroughTarget(anchorStep);
                HashSet<string> allowedReverify = baseDef.Steps
                    .Take(anchorIndex)
                    .Select(s => s.Id)
                    .Append(patch.Stage.Id)
                    .ToHashSet(StringComparer.Ordinal);
                HashSet<string> reservedForReplace = new(existingStepIds, StringComparer.Ordinal);
                reservedForReplace.Remove(anchorStep.Id);
                reservedForReplace.Add(patch.Stage.Id);

                List<WorkflowStepDefinition> insertedSteps = BuildStageSteps(
                    patch.Stage,
                    nextTarget: passThroughTarget,
                    allowedReverifyTargets: allowedReverify,
                    reservedStepIds: reservedForReplace,
                    overlayDraftDocuments,
                    diagnostics);

                if (insertedSteps.Count == 0)
                {
                    continue;
                }

                string insertedEntryId = insertedSteps[0].Id;
                if (!string.Equals(insertedEntryId, anchorStep.Id, StringComparison.Ordinal))
                {
                    RewireAllIncomingEdges(baseDef, anchorStep.Id, insertedEntryId);
                }

                baseDef.Steps.RemoveAt(anchorIndex);
                baseDef.Steps.InsertRange(anchorIndex, insertedSteps);

                existingStepIds.Remove(anchorStep.Id);
                foreach (WorkflowStepDefinition inserted in insertedSteps)
                {
                    existingStepIds.Add(inserted.Id);
                }

                continue;
            }

            existingStepIds.Add(patch.Stage.Id);

            if (patchOp == WorkflowRecipePatchOp.InsertBefore)
            {
                HashSet<string> allowedReverify = baseDef.Steps
                    .Take(anchorIndex)
                    .Select(s => s.Id)
                    .Append(patch.Stage.Id)
                    .ToHashSet(StringComparer.Ordinal);

                List<WorkflowStepDefinition> insertedSteps = BuildStageSteps(
                    patch.Stage,
                    nextTarget: anchorStep.Id,
                    allowedReverifyTargets: allowedReverify,
                    reservedStepIds: existingStepIds,
                    overlayDraftDocuments,
                    diagnostics);

                if (insertedSteps.Count == 0)
                {
                    continue;
                }

                string insertedEntryId = insertedSteps[0].Id;
                RewireNonLoopIncomingEdges(baseDef, anchorStep.Id, insertedEntryId);
                baseDef.Steps.InsertRange(anchorIndex, insertedSteps);
            }
            else // InsertAfter
            {
                string? originalTarget = ResolveInsertAfterOriginalTarget(anchorStep, patch, diagnostics);
                if (string.IsNullOrWhiteSpace(originalTarget))
                {
                    continue;
                }

                HashSet<string> allowedReverify = baseDef.Steps
                    .Take(anchorIndex + 1)
                    .Select(s => s.Id)
                    .Append(patch.Stage.Id)
                    .ToHashSet(StringComparer.Ordinal);

                List<WorkflowStepDefinition> insertedSteps = BuildStageSteps(
                    patch.Stage,
                    nextTarget: originalTarget,
                    allowedReverifyTargets: allowedReverify,
                    reservedStepIds: existingStepIds,
                    overlayDraftDocuments,
                    diagnostics);

                if (insertedSteps.Count == 0)
                {
                    continue;
                }

                string insertedEntryId = insertedSteps[0].Id;
                RewireInsertAfterOutgoingEdge(anchorStep, patch, insertedEntryId);
                baseDef.Steps.InsertRange(anchorIndex + 1, insertedSteps);
            }
        }

        return baseDef;
    }

    private List<WorkflowStepDefinition> BuildStageSteps(
        WorkflowRecipeStageSpec stage,
        string? nextTarget,
        HashSet<string> allowedReverifyTargets,
        HashSet<string> reservedStepIds,
        Dictionary<string, WorkflowSourceDocument> overlayDraftDocuments,
        List<WorkflowDiagnostic> diagnostics)
    {
        bool hasUses = !string.IsNullOrWhiteSpace(stage.Uses);
        bool hasDraftRef = stage.DraftRef is not null;
        bool hasKind = !string.IsNullOrWhiteSpace(stage.Kind);

        if (hasUses && hasDraftRef)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "RECIPE_STAGE_AMBIGUOUS_SOURCE",
                $"阶段 '{stage.Id}' 不能同时指定 uses 与 draftRef。",
                stage.Id));
            return [];
        }

        if ((hasUses || hasDraftRef) && hasKind && !string.Equals(stage.Kind!.Trim(), "subflow", StringComparison.OrdinalIgnoreCase))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "RECIPE_STAGE_AMBIGUOUS_KIND",
                $"阶段 '{stage.Id}' 指定了 uses/draftRef，不可同时声明非 subflow 的 kind '{stage.Kind}'。",
                stage.Id));
            return [];
        }

        if (hasUses || hasDraftRef)
        {
            return BuildSubflowBrickStageSteps(
                stage,
                nextTarget,
                allowedReverifyTargets,
                reservedStepIds,
                overlayDraftDocuments,
                diagnostics);
        }

        WorkflowStepDefinition? inlineStep = BuildInlineStageStep(stage, nextTarget, diagnostics);
        return inlineStep is null ? [] : [inlineStep];
    }

    private List<WorkflowStepDefinition> BuildSubflowBrickStageSteps(
        WorkflowRecipeStageSpec stage,
        string? nextTarget,
        HashSet<string> allowedReverifyTargets,
        HashSet<string> reservedStepIds,
        Dictionary<string, WorkflowSourceDocument> overlayDraftDocuments,
        List<WorkflowDiagnostic> diagnostics)
    {
        WorkflowSourceDocument? brickDoc;
        string usesRef;
        if (stage.DraftRef is not null)
        {
            if (_draftResolver is null)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "DRAFT_BRICK_UNAPPROVED",
                    $"阶段 '{stage.Id}' 引用了未审批草稿 Brick '{stage.DraftRef.DraftId}'（未配置审批解析器）。",
                    stage.Id));
                return [];
            }

            WorkflowRecipeDraftResolution resolution = _draftResolver.ResolveApprovedDraft(stage.DraftRef);
            if (!resolution.Approved || resolution.Document is null)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    resolution.ErrorCode ?? "DRAFT_BRICK_UNAPPROVED",
                    resolution.ErrorMessage ?? $"草稿 Brick '{stage.DraftRef.DraftId}' 未通过审批或指纹不匹配。",
                    stage.Id));
                return [];
            }

            brickDoc = resolution.Document;
            usesRef = brickDoc.CanonicalRef;
            overlayDraftDocuments[usesRef] = brickDoc;
        }
        else
        {
            usesRef = stage.Uses!.Trim();
            brickDoc = _sourceResolver.ResolveWorkflow(usesRef);
            if (brickDoc is null)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "RECIPE_BRICK_NOT_FOUND",
                    $"阶段 '{stage.Id}' 引用的 Brick/Subflow '{usesRef}' 不存在。",
                    stage.Id));
                return [];
            }
        }

        WorkflowParseResult parsedBrick = WorkflowYamlParser.Parse(brickDoc.YamlContent);
        if (!parsedBrick.Succeeded || parsedBrick.Definition is null)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "RECIPE_BRICK_PARSE_FAILED",
                $"阶段 '{stage.Id}' 引用的 Brick '{brickDoc.CanonicalRef}' 解析失败：{parsedBrick.Error?.Message}",
                stage.Id));
            return [];
        }

        WorkflowDefinition brickDef = parsedBrick.Definition;
        if (brickDef.Kind != WorkflowKind.Subflow)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "RECIPE_BRICK_NOT_SUBFLOW",
                $"阶段 '{stage.Id}' 引用的 '{brickDoc.CanonicalRef}' 必须是 kind: subflow。",
                stage.Id));
            return [];
        }

        // Anti-weakening guard: check Brick lockedInputs
        Dictionary<string, string> withMap = new(StringComparer.Ordinal);
        if (stage.With is not null)
        {
            HashSet<string> lockedSet = brickDef.Brick?.LockedInputs is { Count: > 0 }
                ? new HashSet<string>(brickDef.Brick.LockedInputs, StringComparer.Ordinal)
                : new HashSet<string>(StringComparer.Ordinal);

            foreach ((string key, string value) in stage.With)
            {
                string trimmedKey = key.Trim();
                string suppliedVal = value ?? string.Empty;

                if (lockedSet.Contains(trimmedKey))
                {
                    brickDef.Inputs.TryGetValue(trimmedKey, out WorkflowInputSpec? inputSpec);
                    string? defaultVal = inputSpec?.Default;
                    if (defaultVal is null || !string.Equals(suppliedVal.Trim(), defaultVal.Trim(), StringComparison.OrdinalIgnoreCase))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "RECIPE_LOCKED_INPUT_VIOLATION",
                            $"阶段 '{stage.Id}' 试图覆盖 Brick '{brickDoc.CanonicalRef}' 的锁定参数 '{trimmedKey}'（传入 '{suppliedVal}'，锁定默认值 '{defaultVal ?? "<none>"}'），已拦截防参数弱化。",
                            stage.Id));
                        continue;
                    }
                }

                withMap[trimmedKey] = suppliedVal;
            }
        }

        // Build exit mappings from Brick.DefaultExitMap + heuristics + stage.Exits overrides
        Dictionary<string, string> resolvedExits = new(StringComparer.Ordinal);
        foreach (string exitName in brickDef.Exits)
        {
            string? rawTarget = null;
            if (stage.Exits is not null && stage.Exits.TryGetValue(exitName, out string? explicitTarget) && !string.IsNullOrWhiteSpace(explicitTarget))
            {
                rawTarget = explicitTarget.Trim();
            }
            else if (brickDef.Brick?.DefaultExitMap is not null && brickDef.Brick.DefaultExitMap.TryGetValue(exitName, out string? defaultMapped) && !string.IsNullOrWhiteSpace(defaultMapped))
            {
                rawTarget = defaultMapped.Trim();
            }
            else
            {
                rawTarget = InferFallbackExitTarget(exitName);
            }

            if (string.Equals(rawTarget, "$next", StringComparison.Ordinal))
            {
                if (string.IsNullOrWhiteSpace(nextTarget))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "RECIPE_NEXT_STAGE_MISSING",
                        $"阶段 '{stage.Id}' 的出口 '{exitName}' 指向 $next，但后续不存在下一阶段。",
                        stage.Id));
                    continue;
                }

                resolvedExits[exitName] = nextTarget;
            }
            else if (!string.IsNullOrWhiteSpace(rawTarget))
            {
                resolvedExits[exitName] = rawTarget;
            }
        }

        List<WorkflowStepDefinition> results = [];
        WorkflowStepDefinition subflowStep = new()
        {
            Id = stage.Id,
            Title = stage.Title ?? brickDef.Name,
            Description = stage.Description,
            Kind = WorkflowStepKind.Subflow,
            Uses = usesRef,
            With = withMap,
            Exits = resolvedExits
        };
        results.Add(subflowStep);

        // Expand root-domain deterministic onExitRetry(maxRetries: K) -> MaxIterations = K + 1
        if (stage.OnExitRetry is not null)
        {
            WorkflowRecipeOnExitRetrySpec retry = stage.OnExitRetry;
            if (string.IsNullOrWhiteSpace(retry.Exit) || !brickDef.Exits.Contains(retry.Exit.Trim(), StringComparer.Ordinal))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "RECIPE_RETRY_UNKNOWN_EXIT",
                    $"阶段 '{stage.Id}' 的 onExitRetry.exit '{retry.Exit}' 不是 Brick '{brickDoc.CanonicalRef}' 声明的出口。",
                    stage.Id));
                return results;
            }

            if (string.Equals(retry.Exit.Trim(), "escalated", StringComparison.OrdinalIgnoreCase)
                && brickDef.Steps.Any(s =>
                    (s.MaxIterations.HasValue && s.MaxIterations.Value > 1)
                    || !string.IsNullOrWhiteSpace(s.MaxIterationsTemplate)))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "NESTED_ESCALATED_RETRY_WARNING",
                    $"阶段 '{stage.Id}' 在已内置有界循环的 Brick '{brickDoc.CanonicalRef}' 的 'escalated' 出口上再次套挂 onExitRetry(maxRetries={retry.MaxRetries})，可能导致内外层重试次数相乘放大；建议改挂明确业务失败出口（如 regressed/failed）或交由人工升级。",
                    stage.Id,
                    IsWarning: true));
            }

            if (retry.MaxRetries < MinMaxRetries || retry.MaxRetries > MaxMaxRetries)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "RECIPE_INVALID_MAX_RETRIES",
                    $"阶段 '{stage.Id}' 的 onExitRetry.maxRetries 必须在 {MinMaxRetries}..{MaxMaxRetries} 之间，当前值：{retry.MaxRetries}。",
                    stage.Id));
                return results;
            }

            if (string.IsNullOrWhiteSpace(retry.FixPrompt))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "RECIPE_RETRY_FIX_PROMPT_REQUIRED",
                    $"阶段 '{stage.Id}' 的 onExitRetry.fixPrompt 不能为空。",
                    stage.Id));
                return results;
            }

            string reverifyStage = retry.ReverifyFromStage?.Trim() ?? string.Empty;
            if (string.IsNullOrWhiteSpace(reverifyStage) || !allowedReverifyTargets.Contains(reverifyStage))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "RECIPE_RETRY_INVALID_REVERIFY_STAGE",
                    $"阶段 '{stage.Id}' 的 onExitRetry.reverifyFromStage '{reverifyStage}' 必须指向当前阶段或其上游已声明阶段。",
                    stage.Id));
                return results;
            }

            string gateStepId = $"{stage.Id}__retry_gate";
            string fixStepId = $"{stage.Id}__retry_fix";
            if (!reservedStepIds.Add(gateStepId) || !reservedStepIds.Add(fixStepId))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "RECIPE_SYNTHETIC_STEP_CONFLICT",
                    $"阶段 '{stage.Id}' 合成重试步骤 '{gateStepId}' / '{fixStepId}' 与现有步骤 ID 冲突。",
                    stage.Id));
                return results;
            }

            subflowStep.Exits[retry.Exit.Trim()] = gateStepId;

            // Root-domain synthetic verify(mode: check, expression: "false", maxIterations: K + 1)
            // Aligned with WorkflowRuntimeEngine.cs:521 (nextLoopCount >= MaxIterations):
            // 1..K failures loop to fixStepId, (K+1)-th failure triggers onMaxIterations -> $escalate.
            WorkflowStepDefinition retryGate = new()
            {
                Id = gateStepId,
                Title = $"{stage.Title ?? stage.Id} 重试计数门控",
                Kind = WorkflowStepKind.Verify,
                Mode = "check",
                VerifyMode = WorkflowVerifyMode.Check,
                IsSyntheticRetryGate = true,
                Match = "all",
                Checks =
                [
                    new WorkflowCheckItemSpec
                    {
                        Kind = "expression",
                        Expression = "false",
                        Description = $"合成确定性重试计数门控（允许最多 {retry.MaxRetries} 次修复回流，MaxIterations={retry.MaxRetries + 1}）"
                    }
                ],
                MaxIterations = retry.MaxRetries + 1,
                OnMaxIterations = WorkflowTargets.Escalate,
                OnPass = WorkflowTargets.Escalate,
                OnFail = fixStepId
            };

            WorkflowStepDefinition retryFix = new()
            {
                Id = fixStepId,
                Title = $"{stage.Title ?? stage.Id} 失败修复",
                Kind = WorkflowStepKind.Agent,
                Workspace = WorkflowWorkspaceMode.Isolated,
                Session = WorkflowSessionMode.Reuse,
                Adapter = string.IsNullOrWhiteSpace(retry.FixAdapter) ? null : retry.FixAdapter.Trim(),
                Model = string.IsNullOrWhiteSpace(retry.FixModel) ? null : retry.FixModel.Trim(),
                EvidenceKind = WorkflowEvidenceKind.Code,
                Prompt = retry.FixPrompt.Trim(),
                ExitConditions = new WorkflowExitConditionsSpec
                {
                    Match = "all",
                    MaxRejections = WorkflowLimits.DefaultMaxExitConditionRejections,
                    Checks =
                    [
                        new WorkflowCheckItemSpec
                        {
                            Kind = "workspace_clean",
                            Description = "修复完成后必须保持隔离工作区干净"
                        }
                    ]
                },
                Next = reverifyStage
            };

            results.Add(retryGate);
            results.Add(retryFix);
        }

        return results;
    }

    private static WorkflowStepDefinition? BuildInlineStageStep(
        WorkflowRecipeStageSpec stage,
        string? nextTarget,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (string.IsNullOrWhiteSpace(stage.Kind))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "RECIPE_STAGE_KIND_REQUIRED",
                $"内联阶段 '{stage.Id}' 必须声明 kind（或通过 uses 引用 Brick）。",
                stage.Id));
            return null;
        }

        if (!SnakeCaseEnumYamlConverter<WorkflowStepKind>.TryParse(stage.Kind, out WorkflowStepKind stepKind))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "RECIPE_INVALID_STAGE_KIND",
                $"阶段 '{stage.Id}' 的 kind '{stage.Kind}' 无效。",
                stage.Id));
            return null;
        }

        if (stage.OnExitRetry is not null)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "RECIPE_RETRY_ONLY_FOR_BRICK",
                $"阶段 '{stage.Id}' 的 onExitRetry 仅支持声明在 Brick/Subflow 阶段上。",
                stage.Id));
            return null;
        }

        // Security rule: forbid inline workspace: inherit (and require explicit read_only | isolated on agent/decision)
        WorkflowWorkspaceMode? workspace = null;
        if (!string.IsNullOrWhiteSpace(stage.Workspace))
        {
            if (!SnakeCaseEnumYamlConverter<WorkflowWorkspaceMode>.TryParse(stage.Workspace, out WorkflowWorkspaceMode parsedWs))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "RECIPE_INVALID_WORKSPACE",
                    $"阶段 '{stage.Id}' 的 workspace '{stage.Workspace}' 无效（仅允许 read_only 或 isolated）。",
                    stage.Id));
                return null;
            }

            if (parsedWs == WorkflowWorkspaceMode.Inherit)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "RECIPE_WORKSPACE_INHERIT_FORBIDDEN",
                    $"Dynamic Recipe 严禁内联阶段 '{stage.Id}' 使用 workspace: inherit，必须显式声明 read_only 或 isolated。",
                    stage.Id));
                return null;
            }

            workspace = parsedWs;
        }
        else if (stepKind is WorkflowStepKind.Agent or WorkflowStepKind.Decision)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "RECIPE_WORKSPACE_INHERIT_FORBIDDEN",
                $"Dynamic Recipe 要求内联 {stepKind} 阶段 '{stage.Id}' 显式声明 workspace（read_only 或 isolated），禁止隐式继承 workspace: inherit。",
                stage.Id));
            return null;
        }

        // Security rule: forbid inline verify(mode: command)
        string? rawMode = stepKind switch
        {
            WorkflowStepKind.Verify => stage.VerifyMode ?? stage.Mode,
            WorkflowStepKind.Deliver => stage.DeliverMode ?? stage.Mode ?? "auto",
            _ => stage.Mode
        };

        if (stepKind == WorkflowStepKind.Verify)
        {
            if (string.Equals(rawMode?.Trim(), "command", StringComparison.OrdinalIgnoreCase)
                || !string.IsNullOrWhiteSpace(stage.Command)
                || !string.IsNullOrWhiteSpace(stage.Executable))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "RECIPE_COMMAND_VERIFY_FORBIDDEN",
                    $"Dynamic Recipe 严禁内联 verify(mode: command)（阶段 '{stage.Id}'），请改用 test_queue、check 或受信任的 check_preset。",
                    stage.Id));
                return null;
            }
        }

        WorkflowSessionMode? session = ParseOptionalEnum<WorkflowSessionMode>(stage.Session, "session", stage.Id, diagnostics);
        WorkflowSessionLocalFallback? fallback = ParseOptionalEnum<WorkflowSessionLocalFallback>(stage.SessionLocalFallback, "sessionLocalFallback", stage.Id, diagnostics);
        WorkflowEvidenceKind? evidenceKind = ParseOptionalEnum<WorkflowEvidenceKind>(stage.EvidenceKind, "evidenceKind", stage.Id, diagnostics);
        WorkflowGovernanceBridge? governanceBridge = ParseOptionalEnum<WorkflowGovernanceBridge>(stage.GovernanceBridge, "governanceBridge", stage.Id, diagnostics);
        WorkflowCheckpointMode? checkpoint = ParseOptionalEnum<WorkflowCheckpointMode>(stage.Checkpoint, "checkpoint", stage.Id, diagnostics);

        WorkflowStepDefinition step = new()
        {
            Id = stage.Id,
            Title = stage.Title,
            Description = stage.Description,
            Kind = stepKind,
            When = stage.When,
            Workspace = workspace,
            Session = session,
            SessionKey = stage.SessionKey,
            MaxSlotReuseTurns = stage.MaxSlotReuseTurns,
            SessionLocalFallback = fallback,
            Adapter = stage.Adapter,
            Model = stage.Model,
            EvidenceKind = evidenceKind,
            GovernanceBridge = governanceBridge,
            GovernanceBridgeEnabled = stage.GovernanceBridgeEnabled,
            PreserveProposedScopes = stage.PreserveProposedScopes,
            Prompt = stage.Prompt,
            Skills = stage.Skills is not null ? [.. stage.Skills] : [],
            Knowledge = stage.Knowledge,
            Outputs = stage.Outputs is not null ? [.. stage.Outputs] : [],
            ExitConditions = stage.ExitConditions,
            Checkpoint = checkpoint,
            CheckpointLabel = stage.CheckpointLabel,
            IncludeDiff = stage.IncludeDiff,
            DiffMaxBytes = stage.DiffMaxBytes,
            ResourceLock = stage.ResourceLock,
            StartsNewRound = stage.StartsNewRound,
            Mode = rawMode,
            VerifyPreset = stage.VerifyPreset,
            TestTarget = stage.TestTarget,
            Filter = stage.Filter,
            TimeoutSeconds = stage.TimeoutSeconds,
            RequireCleanCandidate = stage.RequireCleanCandidate,
            CheckPreset = stage.CheckPreset,
            Check = stage.Check,
            Match = stage.Match,
            Checks = stage.Checks is not null ? [.. stage.Checks] : [],
            MaxIterations = stage.MaxIterations,
            MaxIterationsTemplate = stage.MaxIterationsTemplate,
            OnMaxIterations = stage.OnMaxIterations,
            AutoConvergeAtMaxIterations = stage.AutoConvergeAtMaxIterations,
            AutoConvergeAtMaxIterationsTemplate = stage.AutoConvergeAtMaxIterationsTemplate,
            SkipPassedBranches = stage.SkipPassedBranches,
            SkipPassedBranchesTemplate = stage.SkipPassedBranchesTemplate,
            ArtifactPaths = stage.ArtifactPaths is not null ? [.. stage.ArtifactPaths] : [],
            RequireNoteOnReject = stage.RequireNoteOnReject,
            TargetBranch = stage.TargetBranch,
            PushBranch = stage.PushBranch,
            RemoteBranch = stage.RemoteBranch,
            SummaryTemplate = stage.SummaryTemplate,
            WalkthroughPath = stage.WalkthroughPath,
            OnMergeFail = stage.OnMergeFail
        };

        switch (stepKind)
        {
            case WorkflowStepKind.Agent:
            case WorkflowStepKind.Parallel:
                if (string.IsNullOrWhiteSpace(nextTarget))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "RECIPE_NEXT_STAGE_MISSING",
                        $"内联 {stepKind} 阶段 '{stage.Id}' 缺少后续阶段目标（不能作为最后一个阶段直达结束，请以 deliver 阶段收尾）。",
                        stage.Id));
                    return null;
                }
                step.Next = nextTarget;
                break;

            case WorkflowStepKind.Verify:
                step.OnPass = string.IsNullOrWhiteSpace(stage.OnPass) ? nextTarget : stage.OnPass.Trim();
                step.OnFail = string.IsNullOrWhiteSpace(stage.OnFail) ? WorkflowTargets.Escalate : stage.OnFail.Trim();
                break;

            case WorkflowStepKind.Approval:
                step.OnApprove = string.IsNullOrWhiteSpace(stage.OnApprove) ? nextTarget : stage.OnApprove.Trim();
                step.OnReject = string.IsNullOrWhiteSpace(stage.OnReject) ? WorkflowTargets.Escalate : stage.OnReject.Trim();
                break;

            case WorkflowStepKind.Deliver:
                step.Next = null;
                break;
        }

        return step;
    }

    private static WorkflowDefaultsSpec? CompileRecipeDefaults(
        WorkflowRecipeDefaultsSpec? rawDefaults,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (rawDefaults is null)
        {
            return null;
        }

        WorkflowWorkspaceMode? ws = null;
        if (!string.IsNullOrWhiteSpace(rawDefaults.Workspace))
        {
            if (!SnakeCaseEnumYamlConverter<WorkflowWorkspaceMode>.TryParse(rawDefaults.Workspace, out WorkflowWorkspaceMode parsedWs))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "RECIPE_INVALID_WORKSPACE",
                    $"Recipe defaults.workspace '{rawDefaults.Workspace}' 无效。"));
                return null;
            }

            if (parsedWs == WorkflowWorkspaceMode.Inherit)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "RECIPE_WORKSPACE_INHERIT_FORBIDDEN",
                    "Dynamic Recipe defaults.workspace 严禁设为 inherit。"));
                return null;
            }

            ws = parsedWs;
        }

        return new WorkflowDefaultsSpec
        {
            Adapter = rawDefaults.Adapter,
            Model = rawDefaults.Model,
            Workspace = ws,
            Session = ParseOptionalEnum<WorkflowSessionMode>(rawDefaults.Session, "defaults.session", null, diagnostics),
            SessionLocalFallback = ParseOptionalEnum<WorkflowSessionLocalFallback>(rawDefaults.SessionLocalFallback, "defaults.sessionLocalFallback", null, diagnostics),
            MaxSlotReuseTurns = rawDefaults.MaxSlotReuseTurns,
            VerifyPreset = rawDefaults.VerifyPreset,
            Skills = rawDefaults.Skills is not null ? [.. rawDefaults.Skills] : [],
            Knowledge = rawDefaults.Knowledge
        };
    }

    private static string? ResolveInsertAfterOriginalTarget(
        WorkflowStepDefinition anchorStep,
        WorkflowRecipePatchSpec patch,
        List<WorkflowDiagnostic> diagnostics)
    {
        switch (anchorStep.Kind)
        {
            case WorkflowStepKind.Subflow:
                if (string.IsNullOrWhiteSpace(patch.AnchorExit))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "RECIPE_ANCHOR_EXIT_REQUIRED",
                        $"对 subflow 步骤 '{anchorStep.Id}' 执行 insert_after 补丁时必须指定 anchorExit。",
                        anchorStep.Id));
                    return null;
                }

                string exitKey = patch.AnchorExit.Trim();
                if (!anchorStep.Exits.TryGetValue(exitKey, out string? exitTarget) || string.IsNullOrWhiteSpace(exitTarget))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "RECIPE_ANCHOR_EXIT_NOT_FOUND",
                        $"subflow 锚点 '{anchorStep.Id}' 不存在出口 '{exitKey}'。",
                        anchorStep.Id));
                    return null;
                }

                return exitTarget;

            case WorkflowStepKind.Agent:
            case WorkflowStepKind.Parallel:
                return anchorStep.Next;

            case WorkflowStepKind.Verify:
            case WorkflowStepKind.Publish:
                return anchorStep.OnPass;

            case WorkflowStepKind.Approval:
                return anchorStep.OnApprove;

            case WorkflowStepKind.Decision:
                if (string.IsNullOrWhiteSpace(patch.AnchorBranch))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "RECIPE_ANCHOR_BRANCH_REQUIRED",
                        $"对 decision 步骤 '{anchorStep.Id}' 执行 insert_after 补丁时必须指定 anchorBranch。",
                        anchorStep.Id));
                    return null;
                }

                WorkflowDecisionBranch? branch = anchorStep.Branches.FirstOrDefault(
                    b => string.Equals(b.Name, patch.AnchorBranch.Trim(), StringComparison.Ordinal));
                if (branch is null || branch.Role != WorkflowDecisionRole.Pass)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "RECIPE_ANCHOR_BRANCH_INVALID",
                        $"decision 锚点 '{anchorStep.Id}' 不存在 Role=Pass 的分支 '{patch.AnchorBranch}'。",
                        anchorStep.Id));
                    return null;
                }

                return branch.Target;

            case WorkflowStepKind.Deliver:
                diagnostics.Add(new WorkflowDiagnostic(
                    "RECIPE_CANNOT_INSERT_AFTER_DELIVER",
                    $"禁止在终态 deliver 步骤 '{anchorStep.Id}' 之后执行 insert_after（请使用 insert_before）。",
                    anchorStep.Id));
                return null;

            default:
                return anchorStep.OnPass ?? anchorStep.Next;
        }
    }

    private static void RewireInsertAfterOutgoingEdge(
        WorkflowStepDefinition anchorStep,
        WorkflowRecipePatchSpec patch,
        string newTargetId)
    {
        switch (anchorStep.Kind)
        {
            case WorkflowStepKind.Subflow:
                anchorStep.Exits[patch.AnchorExit!.Trim()] = newTargetId;
                break;

            case WorkflowStepKind.Agent:
            case WorkflowStepKind.Parallel:
                anchorStep.Next = newTargetId;
                break;

            case WorkflowStepKind.Verify:
            case WorkflowStepKind.Publish:
                anchorStep.OnPass = newTargetId;
                break;

            case WorkflowStepKind.Approval:
                anchorStep.OnApprove = newTargetId;
                break;

            case WorkflowStepKind.Decision:
                WorkflowDecisionBranch? branch = anchorStep.Branches.FirstOrDefault(
                    b => string.Equals(b.Name, patch.AnchorBranch!.Trim(), StringComparison.Ordinal));
                if (branch is not null)
                {
                    branch.Target = newTargetId;
                }
                break;

            default:
                if (!string.IsNullOrWhiteSpace(anchorStep.OnPass))
                {
                    anchorStep.OnPass = newTargetId;
                }
                else
                {
                    anchorStep.Next = newTargetId;
                }
                break;
        }
    }

    private static void RewireNonLoopIncomingEdges(
        WorkflowDefinition def,
        string anchorStepId,
        string newTargetId)
    {
        if (string.Equals(def.Entry, anchorStepId, StringComparison.Ordinal))
        {
            def.Entry = newTargetId;
        }

        foreach (WorkflowStepDefinition step in def.Steps)
        {
            if (string.Equals(step.Id, newTargetId, StringComparison.Ordinal))
            {
                continue;
            }

            if (step.Kind is WorkflowStepKind.Agent or WorkflowStepKind.Parallel
                && !step.StartsNewRound
                && string.Equals(step.Next, anchorStepId, StringComparison.Ordinal))
            {
                step.Next = newTargetId;
            }

            if (step.Kind is WorkflowStepKind.Verify or WorkflowStepKind.Publish
                && string.Equals(step.OnPass, anchorStepId, StringComparison.Ordinal))
            {
                step.OnPass = newTargetId;
            }

            if (step.Kind == WorkflowStepKind.Approval
                && string.Equals(step.OnApprove, anchorStepId, StringComparison.Ordinal))
            {
                step.OnApprove = newTargetId;
            }

            if (step.Kind == WorkflowStepKind.Decision)
            {
                foreach (WorkflowDecisionBranch branch in step.Branches)
                {
                    if (branch.Role == WorkflowDecisionRole.Pass
                        && !branch.EffectiveCountsTowardLoop
                        && !branch.StartsNewRound
                        && string.Equals(branch.Target, anchorStepId, StringComparison.Ordinal))
                    {
                        branch.Target = newTargetId;
                    }
                }
            }

            if (step.Kind == WorkflowStepKind.Subflow && step.Exits.Count > 0)
            {
                foreach (string exitKey in step.Exits.Keys.ToList())
                {
                    if (string.Equals(step.Exits[exitKey], anchorStepId, StringComparison.Ordinal))
                    {
                        step.Exits[exitKey] = newTargetId;
                    }
                }
            }
        }
    }

    private static string InferFallbackExitTarget(string exitName)
    {
        return exitName.Trim().ToLowerInvariant() switch
        {
            "pass" or "passed" or "consensus" or "reproduced" or "ok" or "success" => "$next",
            "fail" or "failed" => WorkflowTargets.Fail,
            _ => WorkflowTargets.Escalate
        };
    }

    private static bool TryParseRecipeMode(string? raw, out WorkflowRecipeMode mode)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            mode = WorkflowRecipeMode.Chain;
            return true;
        }

        switch (raw.Trim().ToLowerInvariant())
        {
            case "chain":
                mode = WorkflowRecipeMode.Chain;
                return true;
            case "extend":
                mode = WorkflowRecipeMode.Extend;
                return true;
            default:
                mode = default;
                return false;
        }
    }

    private static bool TryParsePatchOp(string? raw, out WorkflowRecipePatchOp op)
    {
        switch (raw?.Trim().ToLowerInvariant())
        {
            case "insert_after":
            case "insertafter":
                op = WorkflowRecipePatchOp.InsertAfter;
                return true;
            case "insert_before":
            case "insertbefore":
                op = WorkflowRecipePatchOp.InsertBefore;
                return true;
            case "replace":
            case "replace_step":
            case "replacestep":
                op = WorkflowRecipePatchOp.Replace;
                return true;
            default:
                op = default;
                return false;
        }
    }

    private static string? ResolveReplacePassThroughTarget(WorkflowStepDefinition anchorStep)
    {
        switch (anchorStep.Kind)
        {
            case WorkflowStepKind.Agent:
            case WorkflowStepKind.Parallel:
                return anchorStep.Next;
            case WorkflowStepKind.Verify:
            case WorkflowStepKind.Publish:
                return anchorStep.OnPass;
            case WorkflowStepKind.Approval:
                return anchorStep.OnApprove;
            case WorkflowStepKind.Decision:
                return anchorStep.Branches.FirstOrDefault(b => b.Role == WorkflowDecisionRole.Pass)?.Target
                    ?? anchorStep.Branches.FirstOrDefault()?.Target;
            case WorkflowStepKind.Subflow:
                foreach (string preferred in new[] { "passed", "pass", "consensus", "ok", "success" })
                {
                    if (anchorStep.Exits.TryGetValue(preferred, out string? target) && !string.IsNullOrWhiteSpace(target))
                    {
                        return target;
                    }
                }
                return anchorStep.Exits.Values.FirstOrDefault(v => !string.IsNullOrWhiteSpace(v) && !WorkflowTargets.IsBuiltinTerminal(v));
            case WorkflowStepKind.Deliver:
                return null;
            default:
                return anchorStep.OnPass ?? anchorStep.Next;
        }
    }

    private static void RewireAllIncomingEdges(
        WorkflowDefinition def,
        string anchorStepId,
        string newTargetId)
    {
        if (string.Equals(def.Entry, anchorStepId, StringComparison.Ordinal))
        {
            def.Entry = newTargetId;
        }

        if (def.Budgets is not null
            && string.Equals(def.Budgets.OnBudgetExceeded, anchorStepId, StringComparison.Ordinal))
        {
            def.Budgets.OnBudgetExceeded = newTargetId;
        }

        foreach (WorkflowStepDefinition step in def.Steps)
        {
            if (string.Equals(step.Id, anchorStepId, StringComparison.Ordinal)
                || string.Equals(step.Id, newTargetId, StringComparison.Ordinal))
            {
                continue;
            }

            if (string.Equals(step.Next, anchorStepId, StringComparison.Ordinal))
            {
                step.Next = newTargetId;
            }
            if (string.Equals(step.OnPass, anchorStepId, StringComparison.Ordinal))
            {
                step.OnPass = newTargetId;
            }
            if (string.Equals(step.OnFail, anchorStepId, StringComparison.Ordinal))
            {
                step.OnFail = newTargetId;
            }
            if (string.Equals(step.OnApprove, anchorStepId, StringComparison.Ordinal))
            {
                step.OnApprove = newTargetId;
            }
            if (string.Equals(step.OnReject, anchorStepId, StringComparison.Ordinal))
            {
                step.OnReject = newTargetId;
            }
            if (string.Equals(step.OnMaxIterations, anchorStepId, StringComparison.Ordinal))
            {
                step.OnMaxIterations = newTargetId;
            }
            if (string.Equals(step.OnMergeFail, anchorStepId, StringComparison.Ordinal))
            {
                step.OnMergeFail = newTargetId;
            }

            foreach (WorkflowDecisionBranch branch in step.Branches)
            {
                if (string.Equals(branch.Target, anchorStepId, StringComparison.Ordinal))
                {
                    branch.Target = newTargetId;
                }
            }

            if (step.Exits.Count > 0)
            {
                foreach (string exitKey in step.Exits.Keys.ToList())
                {
                    if (string.Equals(step.Exits[exitKey], anchorStepId, StringComparison.Ordinal))
                    {
                        step.Exits[exitKey] = newTargetId;
                    }
                }
            }
        }
    }

    private static void ValidateNoDanglingStepReferences(
        WorkflowDefinition def,
        string removedStepId,
        List<WorkflowDiagnostic> diagnostics)
    {
        string exactPrefix = $"steps.{removedStepId}.";
        string subflowPrefix = $"steps.{removedStepId}/";

        void InspectTemplate(string? template, string ownerStepId)
        {
            if (string.IsNullOrEmpty(template) || !WorkflowTemplateRenderer.ContainsTemplateToken(template))
            {
                return;
            }

            foreach (WorkflowTemplateToken token in WorkflowTemplateRenderer.ExtractTokens(template))
            {
                if (!token.IsClosed)
                {
                    continue;
                }

                if (token.Expression.StartsWith(exactPrefix, StringComparison.Ordinal)
                    || token.Expression.StartsWith(subflowPrefix, StringComparison.Ordinal))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "RECIPE_DANGLING_STEP_REF",
                        $"replace_step 改名移除了步骤 '{removedStepId}'，但步骤 '{ownerStepId}' 仍引用了 '{{{{{token.Expression}}}}}'，将导致悬空引用；请原地保留原步骤 ID '{removedStepId}' 或先清理依赖。",
                        ownerStepId));
                }
            }
        }

        void InspectCheckItems(IReadOnlyList<WorkflowCheckItemSpec>? items, string ownerStepId)
        {
            if (items is null)
            {
                return;
            }

            foreach (WorkflowCheckItemSpec item in items)
            {
                if (item is null)
                {
                    continue;
                }

                InspectTemplate(item.ArtifactPath, ownerStepId);
                InspectTemplate(item.Expression, ownerStepId);
                InspectTemplate(item.VerifyPreset, ownerStepId);
                if (string.Equals(item.AgainstStepId, removedStepId, StringComparison.Ordinal)
                    || (!string.IsNullOrEmpty(item.AgainstStepId) && item.AgainstStepId.StartsWith($"{removedStepId}/", StringComparison.Ordinal)))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "RECIPE_DANGLING_STEP_REF",
                        $"replace_step 改名移除了步骤 '{removedStepId}'，但步骤 '{ownerStepId}' 的 againstStepId 仍引用 '{item.AgainstStepId}'。",
                        ownerStepId));
                }

                foreach (string refId in item.StepIds)
                {
                    if (string.Equals(refId, removedStepId, StringComparison.Ordinal)
                        || (!string.IsNullOrEmpty(refId) && refId.StartsWith($"{removedStepId}/", StringComparison.Ordinal)))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "RECIPE_DANGLING_STEP_REF",
                            $"replace_step 改名移除了步骤 '{removedStepId}'，但步骤 '{ownerStepId}' 的 stepIds 仍引用 '{refId}'。",
                            ownerStepId));
                    }
                }
            }
        }

        foreach (WorkflowStepDefinition step in def.Steps)
        {
            if (string.Equals(step.Id, removedStepId, StringComparison.Ordinal))
            {
                continue;
            }

            InspectTemplate(step.Prompt, step.Id);
            InspectTemplate(step.SummaryTemplate, step.Id);
            InspectTemplate(step.WalkthroughPath, step.Id);
            InspectTemplate(step.VerifyPreset, step.Id);
            InspectTemplate(step.TestTarget, step.Id);
            InspectTemplate(step.Filter, step.Id);
            InspectTemplate(step.CheckpointLabel, step.Id);
            InspectTemplate(step.GovernanceBridgeEnabled, step.Id);
            InspectTemplate(step.Knowledge?.Query, step.Id);
            InspectTemplate(step.Knowledge?.Category, step.Id);
            foreach (WorkflowArtifactSpec output in step.Outputs)
            {
                InspectTemplate(output.Path, step.Id);
            }
            foreach (string path in step.ArtifactPaths)
            {
                InspectTemplate(path, step.Id);
            }
            if (step.Check is not null)
            {
                InspectTemplate(step.Check.ArtifactPath, step.Id);
                InspectTemplate(step.Check.Expression, step.Id);
                InspectCheckItems(step.Check.Checks, step.Id);
            }
            InspectCheckItems(step.Checks, step.Id);
            InspectCheckItems(step.ExitConditions?.Checks, step.Id);
            foreach (string withVal in step.With.Values)
            {
                InspectTemplate(withVal, step.Id);
            }
            foreach (WorkflowParallelBranchDefinition branch in step.ParallelBranches)
            {
                if (branch is null)
                {
                    continue;
                }

                string branchOwner = $"{step.Id}/{branch.Id}";
                InspectTemplate(branch.Prompt, branchOwner);
                InspectTemplate(branch.GovernanceBridgeEnabled, branchOwner);
                InspectTemplate(branch.Knowledge?.Query, branchOwner);
                InspectTemplate(branch.Knowledge?.Category, branchOwner);
                foreach (WorkflowArtifactSpec output in branch.Outputs)
                {
                    InspectTemplate(output.Path, branchOwner);
                }
                InspectCheckItems(branch.ExitConditions?.Checks, branchOwner);
            }
        }
    }

    private static TEnum? ParseOptionalEnum<TEnum>(
        string? raw,
        string fieldName,
        string? stepId,
        List<WorkflowDiagnostic> diagnostics) where TEnum : struct, Enum
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            return null;
        }

        if (SnakeCaseEnumYamlConverter<TEnum>.TryParse(raw, out TEnum parsed))
        {
            return parsed;
        }

        diagnostics.Add(new WorkflowDiagnostic(
            "RECIPE_INVALID_ENUM_VALUE",
            $"字段 {fieldName} 的值 '{raw}' 无效。",
            stepId));
        return null;
    }

    private static RecipeCompileResult Fail(string code, string message)
    {
        return new RecipeCompileResult(false, null, null, null, null, null, [new WorkflowDiagnostic(code, message)]);
    }

    private static RecipeCompileResult Fail(IReadOnlyList<WorkflowDiagnostic> diagnostics)
    {
        return new RecipeCompileResult(false, null, null, null, null, null, diagnostics);
    }

    private sealed class DraftOverlaySourceResolver(
        IWorkflowSourceResolver inner,
        Dictionary<string, WorkflowSourceDocument> overlay) : IWorkflowSourceResolver
    {
        public WorkflowSourceDocument? ResolveWorkflow(string workflowRef)
        {
            if (overlay.TryGetValue(workflowRef, out WorkflowSourceDocument? doc))
            {
                return doc;
            }

            return inner.ResolveWorkflow(workflowRef);
        }

        public WorkflowPromptFileResult ResolvePromptFile(WorkflowSourceDocument ownerDocument, string promptFileRelativePath)
        {
            return inner.ResolvePromptFile(ownerDocument, promptFileRelativePath);
        }
    }
}
