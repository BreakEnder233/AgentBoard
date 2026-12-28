using System.Text;
using System.Text.Json;
using AgentBoard.Core.Constants;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Workflow.Engine;

public enum WorkflowSpliceOperationKind
{
    InsertAfter = 0,
    InsertBefore = 1
}

public sealed class WorkflowSpliceRequest
{
    public int ExpectedGraphVersion { get; init; }
    public long? ExpectedTaskRevision { get; init; }
    public string Operation { get; init; } = string.Empty;
    public string AnchorStepId { get; init; } = string.Empty;
    public string? AnchorExit { get; init; }
    public string? AnchorBranch { get; init; }
    public string? BrickRef { get; init; }
    public WorkflowDraftRef? DraftRef { get; init; }
    public Dictionary<string, string>? With { get; init; }
    public Dictionary<string, string>? Exits { get; init; }
    public string Reason { get; init; } = string.Empty;
    public string IdempotencyKey { get; init; } = string.Empty;
    public string? Actor { get; init; }

    public string ComputeCanonicalRequestSha256()
    {
        SortedDictionary<string, string> sortedWith = new(StringComparer.Ordinal);
        if (With is not null)
        {
            foreach ((string k, string v) in With)
            {
                if (!string.IsNullOrWhiteSpace(k))
                {
                    sortedWith[k.Trim()] = v ?? string.Empty;
                }
            }
        }

        SortedDictionary<string, string> sortedExits = new(StringComparer.Ordinal);
        if (Exits is not null)
        {
            foreach ((string k, string v) in Exits)
            {
                if (!string.IsNullOrWhiteSpace(k))
                {
                    sortedExits[k.Trim()] = (v ?? string.Empty).Trim();
                }
            }
        }

        var canonical = new
        {
            expectedGraphVersion = ExpectedGraphVersion,
            expectedTaskRevision = ExpectedTaskRevision,
            operation = (Operation ?? string.Empty).Trim().ToLowerInvariant(),
            anchorStepId = (AnchorStepId ?? string.Empty).Trim(),
            anchorExit = string.IsNullOrWhiteSpace(AnchorExit) ? null : AnchorExit.Trim(),
            anchorBranch = string.IsNullOrWhiteSpace(AnchorBranch) ? null : AnchorBranch.Trim(),
            brickRef = string.IsNullOrWhiteSpace(BrickRef) ? null : BrickRef.Trim(),
            draftRef = DraftRef is null
                ? null
                : new { draftId = DraftRef.DraftId.Trim(), sha256 = DraftRef.Sha256.Trim().ToLowerInvariant() },
            with = sortedWith,
            exits = sortedExits,
            reason = (Reason ?? string.Empty).Trim()
        };

        string json = JsonSerializer.Serialize(canonical, BoardJsonOptions.McpCompact);
        return WorkflowCompiler.ComputeSha256(json);
    }
}

public sealed record WorkflowSpliceResult(
    bool Succeeded,
    CompiledWorkflowGraph? MutatedGraph,
    string? CanonicalBrickRef,
    string? InsertedDomainId,
    string? InsertedEntryStepId,
    IReadOnlyList<string> InsertedStepIds,
    bool AnchorIsSubflowDomain,
    bool AutoAttachedBeforeCheckpoint,
    IReadOnlyList<WorkflowDiagnostic> Diagnostics);

/// <summary>
/// L4 运行期受控单调热插桩引擎（Runtime Splice）：
/// - 仅支持单调加严的 <c>insert_after</c> / <c>insert_before</c> 原语，覆盖顶层步骤与顶层 <see cref="CompiledWorkflowGraph.SubflowDomains"/> 外边界（<c>--exit</c>）并同步更新 <c>ExitMappings</c>；
/// - 严禁锚定 <c>CurrentStepId</c> 或历史已执行步、严禁重连 <c>IsLoopEdge</c> / <c>StartsNewRound</c> 边、严禁插入 <c>workspace: inherit</c> 或 <c>verify(mode: command)</c>；
/// - 若新插 Brick 含 <c>includeDiff: round</c> 或回滚语义且 <c>run.RoundStartCheckpointId == null</c>，自动在插桩入口步补挂 <c>checkpoint: before</c>；
/// - 仅对新插入步骤子集运行 <see cref="WorkflowDynamicSkillBinder.BindAndFreezeStepSubset"/>，确保原会话 <c>StablePrefix</c> 字节级不变；
/// - 全量复跑 <see cref="WorkflowValidator.Validate"/>、<see cref="WorkflowGuardEvaluator.ValidateCarrierCompatibility"/> 与剩余 <c>MaxTotalSteps</c> 校验。
/// </summary>
public sealed class RuntimeSpliceEngine
{
    private const string SentinelTailStepId = "splice_tail_deliver_sentinel";

    private readonly IWorkflowSourceResolver _sourceResolver;
    private readonly IWorkflowSkillResolver? _skillResolver;
    private readonly IWorkflowRecipeDraftResolver? _draftResolver;

    public RuntimeSpliceEngine(
        IWorkflowSourceResolver sourceResolver,
        IWorkflowSkillResolver? skillResolver = null,
        IWorkflowRecipeDraftResolver? draftResolver = null)
    {
        _sourceResolver = sourceResolver ?? throw new ArgumentNullException(nameof(sourceResolver));
        _skillResolver = skillResolver ?? sourceResolver as IWorkflowSkillResolver;
        _draftResolver = draftResolver;
    }

    public static bool TryParseOperation(string? rawOp, out WorkflowSpliceOperationKind op)
    {
        switch ((rawOp ?? string.Empty).Trim().ToLowerInvariant())
        {
            case "insert_after":
            case "insert-after":
            case "insertafter":
                op = WorkflowSpliceOperationKind.InsertAfter;
                return true;
            case "insert_before":
            case "insert-before":
            case "insertbefore":
                op = WorkflowSpliceOperationKind.InsertBefore;
                return true;
            default:
                op = default;
                return false;
        }
    }

    public WorkflowSpliceResult ApplySplice(
        WorkflowRunRecord run,
        CompiledWorkflowGraph oldGraph,
        IReadOnlyList<WorkflowStepExecutionRecord> executions,
        WorkflowSpliceRequest request)
    {
        ArgumentNullException.ThrowIfNull(run);
        ArgumentNullException.ThrowIfNull(oldGraph);
        ArgumentNullException.ThrowIfNull(executions);
        ArgumentNullException.ThrowIfNull(request);

        List<WorkflowDiagnostic> diagnostics = [];

        if (run.IsTerminal)
        {
            return Fail("RUN_ALREADY_TERMINAL", $"工作流运行 '{run.RunId}' 已终结（{run.Status}），无法执行运行期热插桩。");
        }

        if (!TryParseOperation(request.Operation, out WorkflowSpliceOperationKind op))
        {
            return Fail("SPLICE_INVALID_OP", $"不支持的热插桩操作 '{request.Operation}'，仅允许 insert_after 或 insert_before。");
        }

        string anchorId = (request.AnchorStepId ?? string.Empty).Trim();
        if (string.IsNullOrWhiteSpace(anchorId))
        {
            return Fail("SPLICE_ANCHOR_REQUIRED", "运行期热插桩必须提供 --anchor-step。");
        }

        bool hasBrickRef = !string.IsNullOrWhiteSpace(request.BrickRef);
        bool hasDraftRef = request.DraftRef is not null;
        if (hasBrickRef == hasDraftRef)
        {
            return Fail("SPLICE_BRICK_SOURCE_INVALID", "运行期热插桩必须且只能指定 --brick 或 draftRef 之一。");
        }

        // 1) 深拷贝原图，绝不污染调用方实例
        CompiledWorkflowGraph mutated = WorkflowDynamicSkillBinder.DeepCloneGraph(oldGraph);
        HashSet<string> executedStepIds = CollectExecutedStepIds(run, executions);
        string? currentStepId = string.IsNullOrWhiteSpace(run.CurrentStepId) ? null : run.CurrentStepId.Trim();

        // 2) 定位并校验锚点（顶层 SubflowDomains 外边界 或 顶层步骤）
        bool anchorIsSubflowDomain = mutated.SubflowDomains.TryGetValue(anchorId, out CompiledSubflowDomain? anchorDomain);
        CompiledWorkflowStep? anchorStep = anchorIsSubflowDomain ? null : mutated.FindStep(anchorId);

        if (!anchorIsSubflowDomain && anchorStep is null)
        {
            return Fail("SPLICE_ANCHOR_NOT_FOUND", $"锚点 '{anchorId}' 在当前工作流图中不存在。", anchorId);
        }

        string? downstreamTarget;
        List<(CompiledWorkflowStep Step, CompiledWorkflowEdge Edge)> incomingEdgesToRewire = [];
        List<(CompiledWorkflowStep Step, CompiledWorkflowEdge Edge)> subflowExitEdgesToRewire = [];
        string? normalizedAnchorExit = string.IsNullOrWhiteSpace(request.AnchorExit) ? null : request.AnchorExit.Trim();
        string? normalizedAnchorBranch = string.IsNullOrWhiteSpace(request.AnchorBranch) ? null : request.AnchorBranch.Trim();
        int insertIndex;

        if (anchorIsSubflowDomain)
        {
            if (!string.IsNullOrEmpty(anchorDomain!.ParentDomainId))
            {
                return Fail(
                    "SPLICE_NESTED_SUBFLOW_FORBIDDEN",
                    $"锚点子流程 '{anchorId}' 属于嵌套子流程（parent='{anchorDomain.ParentDomainId}'），仅允许锚定顶层 SubflowDomains 外边界。",
                    anchorId);
            }

            HashSet<string> domainStepSet = new(anchorDomain.StepIds, StringComparer.Ordinal);
            bool currentInsideDomain = currentStepId is not null && domainStepSet.Contains(currentStepId);
            bool domainEverEntered = domainStepSet.Any(executedStepIds.Contains);

            if (op == WorkflowSpliceOperationKind.InsertBefore)
            {
                if (currentInsideDomain)
                {
                    return Fail(
                        "SPLICE_ANCHOR_ACTIVE_FORBIDDEN",
                        $"禁止对正在执行的子流程 '{anchorId}'（当前活跃步 '{currentStepId}'）执行 insert_before。",
                        anchorId);
                }

                if (domainEverEntered)
                {
                    return Fail(
                        "SPLICE_ANCHOR_HISTORICAL_FORBIDDEN",
                        $"禁止对历史已进入的子流程 '{anchorId}' 执行 insert_before。",
                        anchorId);
                }

                foreach (CompiledWorkflowStep s in mutated.Steps)
                {
                    if (domainStepSet.Contains(s.Id))
                    {
                        continue;
                    }

                    foreach (CompiledWorkflowEdge e in s.OutgoingEdges)
                    {
                        if (!string.Equals(e.ToStepId, anchorDomain.EntryStepId, StringComparison.Ordinal))
                        {
                            continue;
                        }

                        if (e.IsLoopEdge || e.StartsNewRound)
                        {
                            return Fail(
                                "SPLICE_LOOP_EDGE_FORBIDDEN",
                                $"锚点子流程 '{anchorId}' 存在循环或跨轮入边（{s.Id} -> {e.ToStepId}），禁止重连 IsLoopEdge/StartsNewRound 边。",
                                anchorId);
                        }

                        incomingEdgesToRewire.Add((s, e));
                    }
                }

                if (incomingEdgesToRewire.Count == 0)
                {
                    return Fail(
                        "SPLICE_NO_REWIREABLE_INCOMING_EDGE",
                        $"锚点子流程 '{anchorId}' 入口 '{anchorDomain.EntryStepId}' 没有可重连的非循环外部入边（可能是工作流起始入口）。",
                        anchorId);
                }

                downstreamTarget = anchorDomain.EntryStepId;
                insertIndex = mutated.Steps.FindIndex(s => string.Equals(s.Id, anchorDomain.EntryStepId, StringComparison.Ordinal));
                if (insertIndex < 0) insertIndex = mutated.Steps.Count;
            }
            else // InsertAfter on top-level SubflowDomain outer boundary
            {
                if (string.IsNullOrWhiteSpace(normalizedAnchorExit))
                {
                    return Fail(
                        "SPLICE_SUBFLOW_EXIT_REQUIRED",
                        $"对子流程外边界 '{anchorId}' 执行 insert_after 时必须指定 --exit <exitName>（可用出口：{string.Join(", ", anchorDomain.ExitMappings.Keys)}）。",
                        anchorId);
                }

                if (!anchorDomain.ExitMappings.TryGetValue(normalizedAnchorExit, out string? mappedExitTarget)
                    || string.IsNullOrWhiteSpace(mappedExitTarget))
                {
                    return Fail(
                        "SPLICE_SUBFLOW_EXIT_NOT_FOUND",
                        $"子流程 '{anchorId}' 未声明出口 '{normalizedAnchorExit}'（可用出口：{string.Join(", ", anchorDomain.ExitMappings.Keys)}）。",
                        anchorId);
                }

                // 若该子流程已进入且当前活跃步不在域内，说明已历史穿过该子流程，禁止事后插桩
                if (domainEverEntered && !currentInsideDomain)
                {
                    return Fail(
                        "SPLICE_ANCHOR_HISTORICAL_FORBIDDEN",
                        $"子流程 '{anchorId}' 为历史已执行子流程，禁止在其出口执行 insert_after。",
                        anchorId);
                }

                foreach (CompiledWorkflowStep s in mutated.Steps)
                {
                    if (!domainStepSet.Contains(s.Id))
                    {
                        continue;
                    }

                    foreach (CompiledWorkflowEdge e in s.OutgoingEdges)
                    {
                        if (!e.CrossesSubflowExit
                            || !string.Equals(e.SourceSubflowExit, normalizedAnchorExit, StringComparison.Ordinal))
                        {
                            continue;
                        }

                        if (e.IsLoopEdge || e.StartsNewRound)
                        {
                            return Fail(
                                "SPLICE_LOOP_EDGE_FORBIDDEN",
                                $"子流程 '{anchorId}' 出口 '{normalizedAnchorExit}' 的出边（{s.Id} -> {e.ToStepId}）为循环或跨轮边，禁止重连。",
                                anchorId);
                        }

                        if (string.Equals(s.Id, currentStepId, StringComparison.Ordinal))
                        {
                            return Fail(
                                "SPLICE_ANCHOR_ACTIVE_FORBIDDEN",
                                $"子流程 '{anchorId}' 出口 '{normalizedAnchorExit}' 所在步骤 '{s.Id}' 正为当前活跃步骤（CurrentStepId），禁止热插桩重连。",
                                s.Id);
                        }

                        subflowExitEdgesToRewire.Add((s, e));
                    }
                }

                if (subflowExitEdgesToRewire.Count == 0)
                {
                    return Fail(
                        "SPLICE_SUBFLOW_EXIT_EDGES_NOT_FOUND",
                        $"子流程 '{anchorId}' 出口 '{normalizedAnchorExit}' 未找到可重连的域边界出边。",
                        anchorId);
                }

                // 核验该出口未在历史上实际触发穿过
                if (executions.Any(ex =>
                    domainStepSet.Contains(ex.StepId)
                    && ex.EndedAtUtc.HasValue
                    && string.Equals(ex.NextStepId, mappedExitTarget, StringComparison.Ordinal)))
                {
                    return Fail(
                        "SPLICE_ANCHOR_HISTORICAL_FORBIDDEN",
                        $"子流程 '{anchorId}' 出口 '{normalizedAnchorExit}' 在历史执行中已穿过，禁止重连。",
                        anchorId);
                }

                downstreamTarget = mappedExitTarget;
                int lastDomainIdx = mutated.Steps.FindLastIndex(s => domainStepSet.Contains(s.Id));
                insertIndex = lastDomainIdx >= 0 ? lastDomainIdx + 1 : mutated.Steps.Count;
            }
        }
        else
        {
            // Top-level step anchor
            if (!string.IsNullOrEmpty(anchorStep!.SubflowDomainId))
            {
                return Fail(
                    "SPLICE_SUBFLOW_INTERNAL_ANCHOR_FORBIDDEN",
                    $"步骤 '{anchorId}' 位于子流程域 '{anchorStep.SubflowDomainId}' 内部，禁止直接锚定子流程内部步骤；请锚定顶层子流程外边界 '{anchorStep.SubflowDomainId}'。",
                    anchorId);
            }

            if (string.Equals(anchorStep.Id, currentStepId, StringComparison.Ordinal))
            {
                return Fail(
                    "SPLICE_ANCHOR_ACTIVE_FORBIDDEN",
                    $"禁止锚定当前活跃步骤 '{anchorStep.Id}'（CurrentStepId）。",
                    anchorStep.Id);
            }

            if (executedStepIds.Contains(anchorStep.Id))
            {
                return Fail(
                    "SPLICE_ANCHOR_HISTORICAL_FORBIDDEN",
                    $"禁止锚定历史已执行步骤 '{anchorStep.Id}'。",
                    anchorStep.Id);
            }

            int anchorStepIndex = mutated.Steps.FindIndex(s => string.Equals(s.Id, anchorStep.Id, StringComparison.Ordinal));

            if (op == WorkflowSpliceOperationKind.InsertBefore)
            {
                foreach (CompiledWorkflowStep s in mutated.Steps)
                {
                    foreach (CompiledWorkflowEdge e in s.OutgoingEdges)
                    {
                        if (!string.Equals(e.ToStepId, anchorStep.Id, StringComparison.Ordinal))
                        {
                            continue;
                        }

                        if (e.IsLoopEdge || e.StartsNewRound)
                        {
                            return Fail(
                                "SPLICE_LOOP_EDGE_FORBIDDEN",
                                $"锚点步骤 '{anchorStep.Id}' 存在循环或跨轮入边（{s.Id} -> {e.ToStepId}），禁止重连 IsLoopEdge/StartsNewRound 边。",
                                anchorStep.Id);
                        }

                        incomingEdgesToRewire.Add((s, e));
                    }
                }

                if (incomingEdgesToRewire.Count == 0)
                {
                    return Fail(
                        "SPLICE_NO_REWIREABLE_INCOMING_EDGE",
                        $"锚点步骤 '{anchorStep.Id}' 没有可重连的非循环入边（可能是工作流入口步骤）。",
                        anchorStep.Id);
                }

                downstreamTarget = anchorStep.Id;
                insertIndex = anchorStepIndex >= 0 ? anchorStepIndex : mutated.Steps.Count;
            }
            else // InsertAfter on top-level step
            {
                if (anchorStep.Kind == WorkflowStepKind.Deliver)
                {
                    return Fail(
                        "SPLICE_DELIVER_INSERT_AFTER_FORBIDDEN",
                        $"锚点步骤 '{anchorStep.Id}' 为终结交付步骤（deliver），禁止执行 insert_after（如需在交付前补插验证/评审，请使用 insert_before）。",
                        anchorStep.Id);
                }

                (string? target, WorkflowDiagnostic? targetErr) = ResolveTopLevelInsertAfterTarget(anchorStep, normalizedAnchorBranch);
                if (targetErr is not null || string.IsNullOrWhiteSpace(target))
                {
                    return Fail(targetErr?.Code ?? "SPLICE_ANCHOR_TARGET_MISSING", targetErr?.Message ?? $"无法解析锚点 '{anchorStep.Id}' 的正常出边。", anchorStep.Id);
                }

                downstreamTarget = target;
                insertIndex = anchorStepIndex >= 0 ? anchorStepIndex + 1 : mutated.Steps.Count;
            }
        }

        // 3) 解析并校验待插入的 Brick（含 DraftRef 审批校验、lockedInputs 防弱化与禁 command）
        (WorkflowSourceDocument? brickDoc, WorkflowDefinition? brickDef, WorkflowDiagnostic? brickErr) = ResolveAndValidateBrick(request);
        if (brickErr is not null || brickDoc is null || brickDef is null)
        {
            return Fail(brickErr?.Code ?? "SPLICE_BRICK_INVALID", brickErr?.Message ?? "无法解析待插桩 Brick。");
        }

        // 4) 生成唯一不冲突的顶层子流程实例 ID，并使用 WorkflowCompiler 确定性展平
        int nextGraphVersion = Math.Max(1, run.GraphVersion) + 1;
        string spliceInstanceId = AllocateUniqueSpliceDomainId(mutated, brickDoc.BareId, nextGraphVersion);

        Dictionary<string, string> withMap = new(StringComparer.Ordinal);
        if (request.With is not null)
        {
            HashSet<string> lockedSet = brickDef.Brick?.LockedInputs is { Count: > 0 }
                ? new HashSet<string>(brickDef.Brick.LockedInputs, StringComparer.Ordinal)
                : new HashSet<string>(StringComparer.Ordinal);

            foreach ((string key, string value) in request.With)
            {
                string trimmedKey = key.Trim();
                string suppliedVal = value ?? string.Empty;
                if (lockedSet.Contains(trimmedKey))
                {
                    brickDef.Inputs.TryGetValue(trimmedKey, out WorkflowInputSpec? inputSpec);
                    string? defaultVal = inputSpec?.Default;
                    if (defaultVal is null || !string.Equals(suppliedVal.Trim(), defaultVal.Trim(), StringComparison.OrdinalIgnoreCase))
                    {
                        return Fail(
                            "SPLICE_LOCKED_INPUT_VIOLATION",
                            $"热插桩试图覆盖 Brick '{brickDoc.CanonicalRef}' 的锁定参数 '{trimmedKey}'（传入 '{suppliedVal}'，锁定默认值 '{defaultVal ?? "<none>"}'），已拦截防参数弱化。",
                            anchorId);
                    }
                }

                withMap[trimmedKey] = suppliedVal;
            }
        }

        Dictionary<string, string> wrapperExits = new(StringComparer.Ordinal);
        bool hasPassingExitToDownstream = false;
        foreach (string exitName in brickDef.Exits)
        {
            string? rawTarget = null;
            if (request.Exits is not null
                && request.Exits.TryGetValue(exitName, out string? explicitTarget)
                && !string.IsNullOrWhiteSpace(explicitTarget))
            {
                rawTarget = explicitTarget.Trim();
            }
            else if (brickDef.Brick?.DefaultExitMap is not null
                && brickDef.Brick.DefaultExitMap.TryGetValue(exitName, out string? defaultMapped)
                && !string.IsNullOrWhiteSpace(defaultMapped))
            {
                rawTarget = defaultMapped.Trim();
            }
            else
            {
                rawTarget = InferFallbackExitTarget(exitName);
            }

            if (string.Equals(rawTarget, "$next", StringComparison.Ordinal))
            {
                wrapperExits[exitName] = SentinelTailStepId;
                hasPassingExitToDownstream = true;
            }
            else if (string.Equals(rawTarget, WorkflowTargets.Escalate, StringComparison.Ordinal)
                || string.Equals(rawTarget, WorkflowTargets.Fail, StringComparison.Ordinal))
            {
                wrapperExits[exitName] = rawTarget;
            }
            else if (!string.IsNullOrWhiteSpace(rawTarget))
            {
                return Fail(
                    "SPLICE_EXIT_TARGET_FORBIDDEN",
                    $"热插桩 Brick '{brickDoc.CanonicalRef}' 的出口 '{exitName}' 仅允许映射为 $next / $escalate / $fail（实际：'{rawTarget}'），禁止任意跳转绕过下游门禁。",
                    anchorId);
            }
        }

        if (!hasPassingExitToDownstream)
        {
            return Fail(
                "SPLICE_NO_PASSING_EXIT",
                $"热插桩 Brick '{brickDoc.CanonicalRef}' 至少须有一个出口映射至 $next 以接回下游步骤 '{downstreamTarget}'。",
                anchorId);
        }

        WorkflowDefinition wrapperDef = new()
        {
            SchemaVersion = 1,
            Id = $"splice-wrapper-{spliceInstanceId}",
            Name = $"Splice Wrapper {brickDoc.CanonicalRef}",
            Kind = WorkflowKind.Workflow,
            Entry = spliceInstanceId,
            MaxTotalSteps = mutated.MaxTotalSteps,
            Inputs = mutated.Inputs.ToDictionary(
                kv => kv.Key,
                kv => new WorkflowInputSpec
                {
                    Type = kv.Value.Type,
                    Required = false,
                    Default = kv.Value.Default,
                    Description = kv.Value.Description
                },
                StringComparer.Ordinal),
            Steps =
            [
                new WorkflowStepDefinition
                {
                    Id = spliceInstanceId,
                    Title = brickDef.Name,
                    Description = brickDef.Description,
                    Kind = WorkflowStepKind.Subflow,
                    Uses = brickDoc.CanonicalRef,
                    With = withMap,
                    Exits = wrapperExits
                },
                new WorkflowStepDefinition
                {
                    Id = SentinelTailStepId,
                    Kind = WorkflowStepKind.Deliver,
                    Mode = "complete",
                    DeliverMode = WorkflowDeliverMode.Complete
                }
            ]
        };

        Dictionary<string, WorkflowSourceDocument> overlayDocs = new(StringComparer.Ordinal)
        {
            [brickDoc.CanonicalRef] = brickDoc
        };
        IWorkflowSourceResolver effectiveResolver = new SpliceOverlaySourceResolver(_sourceResolver, overlayDocs);
        WorkflowCompiler compiler = new(effectiveResolver, _skillResolver);
        WorkflowSourceDocument wrapperSourceDoc = new(
            CanonicalRef: $"repo:{wrapperDef.Id}",
            BareId: wrapperDef.Id,
            Layer: WorkflowSourceLayer.Repo,
            YamlContent: string.Empty,
            SourceSha256: brickDoc.SourceSha256,
            RootDirectory: brickDoc.RootDirectory,
            FilePath: null,
            IsReadOnly: true);

        WorkflowCompileResult compiledBrick = compiler.CompileDefinition(wrapperSourceDoc, wrapperDef, runValidator: false);
        diagnostics.AddRange(compiledBrick.Diagnostics);
        if (!compiledBrick.Succeeded || compiledBrick.Graph is null)
        {
            return new WorkflowSpliceResult(false, null, brickDoc.CanonicalRef, null, null, [], anchorIsSubflowDomain, false, diagnostics);
        }

        if (compiledBrick.Graph.HasCommandVerify)
        {
            return Fail(
                "COMMAND_VERIFY_FORBIDDEN",
                $"安全门禁拦截：运行期热插桩严禁插入包含 verify(mode: command) 的 Brick '{brickDoc.CanonicalRef}'。",
                anchorId);
        }

        List<CompiledWorkflowStep> insertedSteps = compiledBrick.Graph.Steps
            .Where(s => !string.Equals(s.Id, SentinelTailStepId, StringComparison.Ordinal))
            .ToList();
        if (insertedSteps.Count == 0)
        {
            return Fail("SPLICE_EMPTY_BRICK", $"Brick '{brickDoc.CanonicalRef}' 展平后不包含任何可执行步骤。", anchorId);
        }

        // 5) 严禁插入 workspace: inherit（含并行分支防线）
        foreach (CompiledWorkflowStep insertedStep in insertedSteps)
        {
            if (insertedStep.Kind is WorkflowStepKind.Agent or WorkflowStepKind.Decision
                && insertedStep.Workspace == WorkflowWorkspaceMode.Inherit)
            {
                return Fail(
                    "SPLICE_WORKSPACE_INHERIT_FORBIDDEN",
                    $"安全门禁拦截：热插桩 Brick '{brickDoc.CanonicalRef}' 的步骤 '{insertedStep.Id}' 使用了 workspace: inherit，必须显式声明 read_only 或 isolated。",
                    insertedStep.Id);
            }

            foreach (CompiledWorkflowParallelBranch branch in insertedStep.ParallelBranches)
            {
                if (branch.Workspace == WorkflowWorkspaceMode.Inherit)
                {
                    return Fail(
                        "SPLICE_WORKSPACE_INHERIT_FORBIDDEN",
                        $"安全门禁拦截：热插桩 Brick '{brickDoc.CanonicalRef}' 的并行分支 '{branch.CompiledBranchId}' 使用了 workspace: inherit，必须显式声明 read_only 或 isolated。",
                        branch.CompiledBranchId);
                }
            }
        }

        string insertedEntryStepId = compiledBrick.Graph.EntryStepId;
        HashSet<string> insertedStepIdSet = insertedSteps.Select(s => s.Id).ToHashSet(StringComparer.Ordinal);

        // 重写新插子图中的所有哨兵出口 -> downstreamTarget
        foreach (CompiledWorkflowStep insertedStep in insertedSteps)
        {
            RewriteStepTarget(insertedStep, SentinelTailStepId, downstreamTarget!);
        }

        foreach (CompiledSubflowDomain domain in compiledBrick.Graph.SubflowDomains.Values)
        {
            foreach (string exitKey in domain.ExitMappings.Keys.ToList())
            {
                if (string.Equals(domain.ExitMappings[exitKey], SentinelTailStepId, StringComparison.Ordinal))
                {
                    domain.ExitMappings[exitKey] = downstreamTarget!;
                }
            }
        }

        // 6) 重连锚点边
        if (anchorIsSubflowDomain)
        {
            if (op == WorkflowSpliceOperationKind.InsertBefore)
            {
                foreach ((CompiledWorkflowStep srcStep, CompiledWorkflowEdge edge) in incomingEdgesToRewire)
                {
                    RewireSpecificEdge(mutated, srcStep, edge, insertedEntryStepId);
                }
            }
            else
            {
                foreach ((CompiledWorkflowStep srcStep, CompiledWorkflowEdge edge) in subflowExitEdgesToRewire)
                {
                    RewireSpecificEdge(mutated, srcStep, edge, insertedEntryStepId);
                }

                anchorDomain!.ExitMappings[normalizedAnchorExit!] = insertedEntryStepId;
            }
        }
        else
        {
            if (op == WorkflowSpliceOperationKind.InsertBefore)
            {
                foreach ((CompiledWorkflowStep srcStep, CompiledWorkflowEdge edge) in incomingEdgesToRewire)
                {
                    RewireSpecificEdge(mutated, srcStep, edge, insertedEntryStepId);
                }
            }
            else
            {
                RewireTopLevelInsertAfter(anchorStep!, normalizedAnchorBranch, insertedEntryStepId);
            }
        }

        // 7) 合并新步骤、新 SubflowDomains 与新增 Skills（绝不修改原已有 Skills / ContextPrefix / Budgets）
        mutated.Steps.InsertRange(Math.Clamp(insertIndex, 0, mutated.Steps.Count), insertedSteps);

        foreach ((string domainKey, CompiledSubflowDomain domainVal) in compiledBrick.Graph.SubflowDomains)
        {
            if (!mutated.SubflowDomains.TryAdd(domainKey, domainVal))
            {
                return Fail("SPLICE_DOMAIN_COLLISION", $"热插桩子流程域 ID '{domainKey}' 与现有图冲突。", domainKey);
            }
        }

        foreach ((string skillRef, CompiledWorkflowSkill skillVal) in compiledBrick.Graph.Skills)
        {
            mutated.Skills.TryAdd(skillRef, skillVal);
        }

        // 8) 仅对新插入步骤子集执行 WorkflowDynamicSkillBinder，保证原会话 StablePrefix 字节级不变
        Dictionary<string, string> resolvedRootInputs = WorkflowPromptComposer.ResolveRootInputs(run, mutated);
        WorkflowSkillBindResult subsetBind = WorkflowDynamicSkillBinder.BindAndFreezeStepSubset(
            mutated,
            insertedStepIdSet,
            resolvedRootInputs,
            _skillResolver,
            runValidator: false);
        diagnostics.AddRange(subsetBind.Diagnostics);
        if (!subsetBind.Succeeded || subsetBind.Graph is null)
        {
            return new WorkflowSpliceResult(false, null, brickDoc.CanonicalRef, spliceInstanceId, insertedEntryStepId, insertedSteps.Select(s => s.Id).ToList(), anchorIsSubflowDomain, false, diagnostics);
        }

        mutated = subsetBind.Graph;

        // 9) 若新插 Brick 含 includeDiff: round 或回滚语义且 run.RoundStartCheckpointId == null，自动为插桩入口步补挂 checkpoint: before
        bool autoAttachedCheckpoint = false;
        if (string.IsNullOrWhiteSpace(run.RoundStartCheckpointId) && NeedsRoundStartCheckpoint(mutated, insertedStepIdSet, brickDef))
        {
            CompiledWorkflowStep? entryStepInMutated = mutated.FindStep(insertedEntryStepId);
            if (entryStepInMutated is not null)
            {
                if (entryStepInMutated.Checkpoint == WorkflowCheckpointMode.None)
                {
                    entryStepInMutated.Checkpoint = WorkflowCheckpointMode.Before;
                    autoAttachedCheckpoint = true;
                }
                else if (entryStepInMutated.Checkpoint == WorkflowCheckpointMode.After)
                {
                    entryStepInMutated.Checkpoint = WorkflowCheckpointMode.Both;
                    autoAttachedCheckpoint = true;
                }
            }
        }

        // 10) 更新 SourceSha256（不影响任何已有步骤的 StablePrefix）
        StringBuilder shaBuilder = new();
        shaBuilder.Append("prev=").Append(oldGraph.SourceSha256).Append('\n');
        shaBuilder.Append("splice=").Append(spliceInstanceId).Append(':').Append(brickDoc.CanonicalRef).Append(':').Append(brickDoc.SourceSha256).Append('\n');
        shaBuilder.Append("ver=").Append(nextGraphVersion).Append('\n');
        mutated.SourceSha256 = WorkflowCompiler.ComputeSha256(shaBuilder.ToString());

        // 11) 剩余 MaxTotalSteps 检查
        int minNewSteps = ComputeMinimumStepsToExitInsertedSubgraph(mutated, insertedEntryStepId, insertedStepIdSet);
        if (run.TotalStepsExecuted + minNewSteps > mutated.MaxTotalSteps)
        {
            return Fail(
                "SPLICE_MAX_TOTAL_STEPS_EXCEEDED",
                $"运行期热插桩超出剩余步数预算：已执行 {run.TotalStepsExecuted} 步 + 新插 Brick 至少需 {minNewSteps} 步 > MaxTotalSteps ({mutated.MaxTotalSteps})。",
                anchorId);
        }

        // 12) 全量重跑 WorkflowValidator + WorkflowGuardEvaluator.ValidateCarrierCompatibility
        IReadOnlyList<WorkflowDiagnostic> valDiags = WorkflowValidator.Validate(mutated);
        diagnostics.AddRange(valDiags);
        IReadOnlyList<WorkflowDiagnostic> carrierDiags = WorkflowGuardEvaluator.ValidateCarrierCompatibility(mutated, run.CarrierKind);
        diagnostics.AddRange(carrierDiags);

        if (diagnostics.Any(d => !d.IsWarning))
        {
            return new WorkflowSpliceResult(
                false,
                null,
                brickDoc.CanonicalRef,
                spliceInstanceId,
                insertedEntryStepId,
                insertedSteps.Select(s => s.Id).ToList(),
                anchorIsSubflowDomain,
                autoAttachedCheckpoint,
                diagnostics);
        }

        return new WorkflowSpliceResult(
            Succeeded: true,
            MutatedGraph: mutated,
            CanonicalBrickRef: brickDoc.CanonicalRef,
            InsertedDomainId: spliceInstanceId,
            InsertedEntryStepId: insertedEntryStepId,
            InsertedStepIds: insertedSteps.Select(s => s.Id).ToList(),
            AnchorIsSubflowDomain: anchorIsSubflowDomain,
            AutoAttachedBeforeCheckpoint: autoAttachedCheckpoint,
            Diagnostics: diagnostics);
    }

    private (WorkflowSourceDocument? Doc, WorkflowDefinition? Def, WorkflowDiagnostic? Error) ResolveAndValidateBrick(
        WorkflowSpliceRequest request)
    {
        WorkflowSourceDocument? brickDoc;
        if (request.DraftRef is not null)
        {
            if (_draftResolver is null)
            {
                return (null, null, new WorkflowDiagnostic(
                    "DRAFT_BRICK_UNAPPROVED",
                    $"草稿 Brick '{request.DraftRef.DraftId}' 未通过审批（当前环境未配置草稿审批解析器）。"));
            }

            WorkflowRecipeDraftResolution res = _draftResolver.ResolveApprovedDraft(
                new WorkflowRecipeDraftRef
                {
                    DraftId = request.DraftRef.DraftId,
                    Sha256 = request.DraftRef.Sha256
                });
            if (!res.Approved || res.Document is null)
            {
                return (null, null, new WorkflowDiagnostic(
                    res.ErrorCode ?? "DRAFT_BRICK_UNAPPROVED",
                    res.ErrorMessage ?? $"草稿 Brick '{request.DraftRef.DraftId}' 未通过独立试用审批或指纹不匹配。"));
            }

            brickDoc = res.Document;
        }
        else
        {
            string brickRef = request.BrickRef!.Trim();
            brickDoc = _sourceResolver.ResolveWorkflow(brickRef);
            if (brickDoc is null)
            {
                return (null, null, new WorkflowDiagnostic(
                    "SPLICE_BRICK_NOT_FOUND",
                    $"找不到热插桩引用的 Brick/Subflow '{brickRef}'。"));
            }
        }

        WorkflowParseResult parsed = WorkflowYamlParser.Parse(brickDoc.YamlContent);
        if (!parsed.Succeeded || parsed.Definition is null)
        {
            return (null, null, new WorkflowDiagnostic(
                "SPLICE_BRICK_PARSE_FAILED",
                $"热插桩 Brick '{brickDoc.CanonicalRef}' YAML 解析失败：{parsed.Error?.Message}"));
        }

        if (parsed.Definition.Kind != WorkflowKind.Subflow)
        {
            return (null, null, new WorkflowDiagnostic(
                "SPLICE_BRICK_MUST_BE_SUBFLOW",
                $"热插桩引用的 '{brickDoc.CanonicalRef}' 必须声明为 kind: subflow（当前为 {parsed.Definition.Kind}）。"));
        }

        return (brickDoc, parsed.Definition, null);
    }

    private static (string? Target, WorkflowDiagnostic? Error) ResolveTopLevelInsertAfterTarget(
        CompiledWorkflowStep anchorStep,
        string? branchName)
    {
        switch (anchorStep.Kind)
        {
            case WorkflowStepKind.Agent:
            case WorkflowStepKind.Parallel:
            {
                CompiledWorkflowEdge? nextEdge = anchorStep.OutgoingEdges.FirstOrDefault(e => e.Kind == WorkflowEdgeKind.Next);
                if (nextEdge is null || string.IsNullOrWhiteSpace(anchorStep.Next))
                {
                    return (null, new WorkflowDiagnostic("SPLICE_ANCHOR_NO_NEXT", $"锚点步骤 '{anchorStep.Id}' 缺少正常 next 出边。", anchorStep.Id));
                }

                if (nextEdge.IsLoopEdge || nextEdge.StartsNewRound)
                {
                    return (null, new WorkflowDiagnostic("SPLICE_LOOP_EDGE_FORBIDDEN", $"锚点步骤 '{anchorStep.Id}' 的 next 出边为循环或跨轮边，禁止重连。", anchorStep.Id));
                }

                return (anchorStep.Next, null);
            }

            case WorkflowStepKind.Verify:
            case WorkflowStepKind.Publish:
            {
                CompiledWorkflowEdge? passEdge = anchorStep.OutgoingEdges.FirstOrDefault(e => e.Kind == WorkflowEdgeKind.OnPass);
                if (passEdge is null || string.IsNullOrWhiteSpace(anchorStep.OnPass))
                {
                    return (null, new WorkflowDiagnostic("SPLICE_ANCHOR_NO_ON_PASS", $"{anchorStep.Kind.ToString().ToLowerInvariant()} 锚点步骤 '{anchorStep.Id}' 缺少 onPass 正常出边。", anchorStep.Id));
                }

                if (passEdge.IsLoopEdge || passEdge.StartsNewRound)
                {
                    return (null, new WorkflowDiagnostic("SPLICE_LOOP_EDGE_FORBIDDEN", $"verify 锚点步骤 '{anchorStep.Id}' 的 onPass 出边为循环或跨轮边，禁止重连。", anchorStep.Id));
                }

                return (anchorStep.OnPass, null);
            }

            case WorkflowStepKind.Approval:
            {
                CompiledWorkflowEdge? approveEdge = anchorStep.OutgoingEdges.FirstOrDefault(e => e.Kind == WorkflowEdgeKind.OnApprove);
                if (approveEdge is null || string.IsNullOrWhiteSpace(anchorStep.OnApprove))
                {
                    return (null, new WorkflowDiagnostic("SPLICE_ANCHOR_NO_ON_APPROVE", $"approval 锚点步骤 '{anchorStep.Id}' 缺少 onApprove 正常出边。", anchorStep.Id));
                }

                if (approveEdge.IsLoopEdge || approveEdge.StartsNewRound)
                {
                    return (null, new WorkflowDiagnostic("SPLICE_LOOP_EDGE_FORBIDDEN", $"approval 锚点步骤 '{anchorStep.Id}' 的 onApprove 出边为循环或跨轮边，禁止重连。", anchorStep.Id));
                }

                return (anchorStep.OnApprove, null);
            }

            case WorkflowStepKind.Decision:
            {
                if (string.IsNullOrWhiteSpace(branchName))
                {
                    return (null, new WorkflowDiagnostic(
                        "SPLICE_DECISION_BRANCH_REQUIRED",
                        $"对 decision 步骤 '{anchorStep.Id}' 执行 insert_after 时必须提供 --branch <branchName>（且须为 Role=Pass 分支）。",
                        anchorStep.Id));
                }

                WorkflowDecisionBranch? branch = anchorStep.Branches.FirstOrDefault(
                    b => string.Equals(b.Name, branchName, StringComparison.Ordinal));
                if (branch is null)
                {
                    return (null, new WorkflowDiagnostic(
                        "SPLICE_DECISION_BRANCH_NOT_FOUND",
                        $"decision 步骤 '{anchorStep.Id}' 不存在分支 '{branchName}'。",
                        anchorStep.Id));
                }

                if (branch.Role != WorkflowDecisionRole.Pass)
                {
                    return (null, new WorkflowDiagnostic(
                        "SPLICE_DECISION_NON_PASS_BRANCH_FORBIDDEN",
                        $"decision 步骤 '{anchorStep.Id}' 的分支 '{branchName}' 角色为 {branch.Role}，insert_after 仅允许重连 Role=Pass 分支。",
                        anchorStep.Id));
                }

                CompiledWorkflowEdge? branchEdge = anchorStep.OutgoingEdges.FirstOrDefault(e =>
                    e.Kind == WorkflowEdgeKind.DecisionBranch
                    && string.Equals(e.BranchName, branchName, StringComparison.Ordinal));
                if (branchEdge is null)
                {
                    return (null, new WorkflowDiagnostic("SPLICE_DECISION_EDGE_NOT_FOUND", $"未找到 decision 分支 '{branchName}' 的编译出边。", anchorStep.Id));
                }

                if (branchEdge.IsLoopEdge || branchEdge.StartsNewRound)
                {
                    return (null, new WorkflowDiagnostic("SPLICE_LOOP_EDGE_FORBIDDEN", $"decision 分支 '{branchName}' 为循环或跨轮边，禁止重连。", anchorStep.Id));
                }

                return (branch.Target, null);
            }

            default:
                return (null, new WorkflowDiagnostic("SPLICE_UNSUPPORTED_ANCHOR_KIND", $"不支持对 {anchorStep.Kind} 步骤 '{anchorStep.Id}' 执行 insert_after。", anchorStep.Id));
        }
    }

    private static void RewireTopLevelInsertAfter(
        CompiledWorkflowStep anchorStep,
        string? branchName,
        string newTargetStepId)
    {
        switch (anchorStep.Kind)
        {
            case WorkflowStepKind.Agent:
            case WorkflowStepKind.Parallel:
                anchorStep.Next = newTargetStepId;
                foreach (CompiledWorkflowEdge edge in anchorStep.OutgoingEdges)
                {
                    if (edge.Kind is WorkflowEdgeKind.Next or WorkflowEdgeKind.Skip)
                    {
                        edge.ToStepId = newTargetStepId;
                    }
                }
                break;

            case WorkflowStepKind.Verify:
            case WorkflowStepKind.Publish:
                anchorStep.OnPass = newTargetStepId;
                foreach (CompiledWorkflowEdge edge in anchorStep.OutgoingEdges)
                {
                    if (edge.Kind == WorkflowEdgeKind.OnPass)
                    {
                        edge.ToStepId = newTargetStepId;
                    }
                }
                break;

            case WorkflowStepKind.Approval:
                anchorStep.OnApprove = newTargetStepId;
                foreach (CompiledWorkflowEdge edge in anchorStep.OutgoingEdges)
                {
                    if (edge.Kind is WorkflowEdgeKind.OnApprove or WorkflowEdgeKind.Skip)
                    {
                        edge.ToStepId = newTargetStepId;
                    }
                }
                break;

            case WorkflowStepKind.Decision:
                foreach (WorkflowDecisionBranch branch in anchorStep.Branches)
                {
                    if (string.Equals(branch.Name, branchName, StringComparison.Ordinal))
                    {
                        branch.Target = newTargetStepId;
                    }
                }
                foreach (CompiledWorkflowEdge edge in anchorStep.OutgoingEdges)
                {
                    if (edge.Kind == WorkflowEdgeKind.DecisionBranch
                        && string.Equals(edge.BranchName, branchName, StringComparison.Ordinal))
                    {
                        edge.ToStepId = newTargetStepId;
                    }
                }
                break;
        }
    }

    private static void RewireSpecificEdge(
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep srcStep,
        CompiledWorkflowEdge edge,
        string newTargetStepId)
    {
        string oldTarget = edge.ToStepId;
        edge.ToStepId = newTargetStepId;

        switch (edge.Kind)
        {
            case WorkflowEdgeKind.Next:
                if (string.Equals(srcStep.Next, oldTarget, StringComparison.Ordinal))
                {
                    srcStep.Next = newTargetStepId;
                }
                break;
            case WorkflowEdgeKind.Skip:
                if (srcStep.Kind == WorkflowStepKind.Agent && string.Equals(srcStep.Next, oldTarget, StringComparison.Ordinal))
                {
                    srcStep.Next = newTargetStepId;
                }
                else if (srcStep.Kind == WorkflowStepKind.Approval && string.Equals(srcStep.OnApprove, oldTarget, StringComparison.Ordinal))
                {
                    srcStep.OnApprove = newTargetStepId;
                }
                break;
            case WorkflowEdgeKind.OnPass:
                if (string.Equals(srcStep.OnPass, oldTarget, StringComparison.Ordinal))
                {
                    srcStep.OnPass = newTargetStepId;
                }
                break;
            case WorkflowEdgeKind.OnFail:
                if (string.Equals(srcStep.OnFail, oldTarget, StringComparison.Ordinal))
                {
                    srcStep.OnFail = newTargetStepId;
                }
                break;
            case WorkflowEdgeKind.OnApprove:
                if (string.Equals(srcStep.OnApprove, oldTarget, StringComparison.Ordinal))
                {
                    srcStep.OnApprove = newTargetStepId;
                }
                break;
            case WorkflowEdgeKind.OnReject:
                if (string.Equals(srcStep.OnReject, oldTarget, StringComparison.Ordinal))
                {
                    srcStep.OnReject = newTargetStepId;
                }
                break;
            case WorkflowEdgeKind.OnMaxIterations:
                if (string.Equals(srcStep.OnMaxIterations, oldTarget, StringComparison.Ordinal))
                {
                    srcStep.OnMaxIterations = newTargetStepId;
                }
                break;
            case WorkflowEdgeKind.OnMergeFail:
                if (string.Equals(srcStep.OnMergeFail, oldTarget, StringComparison.Ordinal))
                {
                    srcStep.OnMergeFail = newTargetStepId;
                }
                break;
            case WorkflowEdgeKind.DecisionBranch:
                foreach (WorkflowDecisionBranch b in srcStep.Branches)
                {
                    if (string.Equals(b.Name, edge.BranchName, StringComparison.Ordinal)
                        && string.Equals(b.Target, oldTarget, StringComparison.Ordinal))
                    {
                        b.Target = newTargetStepId;
                    }
                }
                break;
        }

        // 若被重连的边恰好跨越某个 SubflowDomain 出口，同步更新该域的 ExitMappings 保持图与域元数据严格一致
        if (edge.CrossesSubflowExit
            && !string.IsNullOrWhiteSpace(edge.SourceSubflowExit)
            && !string.IsNullOrWhiteSpace(srcStep.SubflowDomainId)
            && graph.SubflowDomains.TryGetValue(srcStep.SubflowDomainId, out CompiledSubflowDomain? domain)
            && domain.ExitMappings.TryGetValue(edge.SourceSubflowExit, out string? curMapped)
            && string.Equals(curMapped, oldTarget, StringComparison.Ordinal))
        {
            domain.ExitMappings[edge.SourceSubflowExit] = newTargetStepId;
        }
    }

    private static void RewriteStepTarget(CompiledWorkflowStep step, string fromTarget, string toTarget)
    {
        if (string.Equals(step.Next, fromTarget, StringComparison.Ordinal)) step.Next = toTarget;
        if (string.Equals(step.OnPass, fromTarget, StringComparison.Ordinal)) step.OnPass = toTarget;
        if (string.Equals(step.OnFail, fromTarget, StringComparison.Ordinal)) step.OnFail = toTarget;
        if (string.Equals(step.OnApprove, fromTarget, StringComparison.Ordinal)) step.OnApprove = toTarget;
        if (string.Equals(step.OnReject, fromTarget, StringComparison.Ordinal)) step.OnReject = toTarget;
        if (string.Equals(step.OnMaxIterations, fromTarget, StringComparison.Ordinal)) step.OnMaxIterations = toTarget;
        if (string.Equals(step.OnMergeFail, fromTarget, StringComparison.Ordinal)) step.OnMergeFail = toTarget;

        foreach (WorkflowDecisionBranch branch in step.Branches)
        {
            if (string.Equals(branch.Target, fromTarget, StringComparison.Ordinal))
            {
                branch.Target = toTarget;
            }
        }

        foreach (CompiledWorkflowEdge edge in step.OutgoingEdges)
        {
            if (string.Equals(edge.ToStepId, fromTarget, StringComparison.Ordinal))
            {
                edge.ToStepId = toTarget;
            }
        }
    }

    private static bool NeedsRoundStartCheckpoint(
        CompiledWorkflowGraph graph,
        HashSet<string> insertedStepIds,
        WorkflowDefinition brickDef)
    {
        if (brickDef.Brick?.Tags is { Count: > 0 } tags
            && tags.Any(t => t.Contains("rollback", StringComparison.OrdinalIgnoreCase)))
        {
            return true;
        }

        if (brickDef.Brick?.Capabilities is { Count: > 0 } caps
            && caps.Any(c => c.Contains("rollback", StringComparison.OrdinalIgnoreCase)))
        {
            return true;
        }

        foreach (CompiledWorkflowStep step in graph.Steps)
        {
            if (!insertedStepIds.Contains(step.Id))
            {
                continue;
            }

            if (step.IncludeDiff == WorkflowDiffMode.Round)
            {
                return true;
            }

            if (PromptMentionsRoundRollback(step.Prompt))
            {
                return true;
            }

            foreach (CompiledWorkflowParallelBranch branch in step.ParallelBranches)
            {
                if (branch.IncludeDiff == WorkflowDiffMode.Round || PromptMentionsRoundRollback(branch.Prompt))
                {
                    return true;
                }
            }
        }

        return false;
    }

    private static bool PromptMentionsRoundRollback(string? prompt)
    {
        if (string.IsNullOrWhiteSpace(prompt))
        {
            return false;
        }

        return prompt.Contains("run.roundStartCheckpointId", StringComparison.OrdinalIgnoreCase)
            || prompt.Contains("checkpoint rollback", StringComparison.OrdinalIgnoreCase);
    }

    private static int ComputeMinimumStepsToExitInsertedSubgraph(
        CompiledWorkflowGraph graph,
        string entryStepId,
        HashSet<string> insertedStepIds)
    {
        Dictionary<string, CompiledWorkflowStep> stepMap = graph.Steps.ToDictionary(s => s.Id, StringComparer.Ordinal);
        Queue<(string StepId, int Depth)> queue = new();
        HashSet<string> visited = new(StringComparer.Ordinal);

        if (insertedStepIds.Contains(entryStepId) && visited.Add(entryStepId))
        {
            queue.Enqueue((entryStepId, 1));
        }

        while (queue.Count > 0)
        {
            (string currentId, int depth) = queue.Dequeue();
            if (!stepMap.TryGetValue(currentId, out CompiledWorkflowStep? current))
            {
                continue;
            }

            foreach (CompiledWorkflowEdge edge in current.OutgoingEdges)
            {
                if (!insertedStepIds.Contains(edge.ToStepId))
                {
                    return depth;
                }

                if (visited.Add(edge.ToStepId))
                {
                    queue.Enqueue((edge.ToStepId, depth + 1));
                }
            }
        }

        return Math.Max(1, insertedStepIds.Count);
    }

    private static HashSet<string> CollectExecutedStepIds(
        WorkflowRunRecord run,
        IReadOnlyList<WorkflowStepExecutionRecord> executions)
    {
        HashSet<string> set = new(StringComparer.Ordinal);
        foreach ((string stepId, int count) in run.StepGlobalAttempts)
        {
            if (count > 0 && !string.IsNullOrWhiteSpace(stepId))
            {
                set.Add(stepId);
            }
        }

        foreach (WorkflowStepExecutionRecord exec in executions)
        {
            if (!string.IsNullOrWhiteSpace(exec.StepId))
            {
                set.Add(exec.StepId);
            }
        }

        return set;
    }

    private static string AllocateUniqueSpliceDomainId(
        CompiledWorkflowGraph graph,
        string bareId,
        int nextGraphVersion)
    {
        StringBuilder sb = new();
        foreach (char c in bareId.ToLowerInvariant())
        {
            if ((c >= 'a' && c <= 'z') || (c >= '0' && c <= '9') || c == '_')
            {
                sb.Append(c);
            }
            else
            {
                sb.Append('_');
            }
        }

        string cleaned = sb.ToString().Trim('_');
        if (string.IsNullOrEmpty(cleaned))
        {
            cleaned = "brick";
        }
        if (cleaned.Length > 24)
        {
            cleaned = cleaned[..24].TrimEnd('_');
        }

        string baseId = $"splice_v{nextGraphVersion}_{cleaned}";
        string candidate = baseId;
        int suffix = 2;
        HashSet<string> usedStepIds = graph.Steps.Select(s => s.Id).ToHashSet(StringComparer.Ordinal);
        while (graph.SubflowDomains.ContainsKey(candidate) || usedStepIds.Contains(candidate))
        {
            candidate = $"{baseId}_{suffix++}";
        }

        return candidate;
    }

    private static string InferFallbackExitTarget(string exitName)
    {
        string normalized = (exitName ?? string.Empty).Trim().ToLowerInvariant();
        return normalized is "pass" or "passed" or "ok" or "approved" or "done" or "success" or "next" or "completed" or "consensus"
            ? "$next"
            : WorkflowTargets.Escalate;
    }

    private static WorkflowSpliceResult Fail(string code, string message, string? stepId = null)
    {
        return new WorkflowSpliceResult(
            Succeeded: false,
            MutatedGraph: null,
            CanonicalBrickRef: null,
            InsertedDomainId: null,
            InsertedEntryStepId: null,
            InsertedStepIds: [],
            AnchorIsSubflowDomain: false,
            AutoAttachedBeforeCheckpoint: false,
            Diagnostics: [new WorkflowDiagnostic(code, message, stepId)]);
    }

    private sealed class SpliceOverlaySourceResolver(
        IWorkflowSourceResolver inner,
        IReadOnlyDictionary<string, WorkflowSourceDocument> overlay) : IWorkflowSourceResolver
    {
        public WorkflowSourceDocument? ResolveWorkflow(string workflowRef)
        {
            if (overlay.TryGetValue(workflowRef.Trim(), out WorkflowSourceDocument? doc))
            {
                return doc;
            }

            return inner.ResolveWorkflow(workflowRef);
        }

        public WorkflowPromptFileResult ResolvePromptFile(WorkflowSourceDocument ownerDocument, string relativePath)
        {
            return inner.ResolvePromptFile(ownerDocument, relativePath);
        }
    }
}
