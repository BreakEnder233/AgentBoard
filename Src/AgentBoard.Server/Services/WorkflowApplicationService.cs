using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Protocol;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Services;

public sealed class WorkflowConflictException : InvalidOperationException
{
    public string ExpectedSourceSha256 { get; }
    public string ActualSourceSha256 { get; }

    public WorkflowConflictException(string expectedSourceSha256, string actualSourceSha256, string message)
        : base($"[WORKFLOW_CONFLICT] {message}")
    {
        ExpectedSourceSha256 = expectedSourceSha256;
        ActualSourceSha256 = actualSourceSha256;
    }
}

/// <summary>
/// 工作流库与运行态共享应用编排服务（供 HTTP <c>WorkflowApiEndpoints</c> 与 MCP <c>BoardMcpWorkflowHandler</c> 同级调用），
/// 彻底消除 HTTP Endpoints 对 MCP 层的反向依赖。
/// </summary>
public sealed class WorkflowApplicationService
{
    public const string TaskBoundRunIdPrefix = "wft_";
    public const string DelegatedRunIdPrefix = DelegatedWorkflowService.DelegatedRunIdPrefix;

    private static readonly JsonSerializerOptions DefinitionJsonOptions = new()
    {
        PropertyNameCaseInsensitive = true,
        Converters = { new FlexibleSnakeCaseEnumConverterFactory() }
    };

    private readonly BoardRepositoryManager _repoManager;
    private readonly SessionLocalWorkflowService _sessionLocalService;
    private DelegatedWorkflowService? _delegatedService;

    public WorkflowApplicationService(
        BoardRepositoryManager repoManager,
        SessionLocalWorkflowService sessionLocalService,
        DelegatedWorkflowService? delegatedService = null)
    {
        _repoManager = repoManager ?? throw new ArgumentNullException(nameof(repoManager));
        _sessionLocalService = sessionLocalService ?? throw new ArgumentNullException(nameof(sessionLocalService));
        _delegatedService = delegatedService;
    }

    public BoardRepositoryManager RepositoryManager => _repoManager;
    public SessionLocalWorkflowService SessionLocalService => _sessionLocalService;
    public DelegatedWorkflowService? DelegatedService => _delegatedService;

    public void AttachDelegatedWorkflowService(DelegatedWorkflowService delegatedService)
    {
        ArgumentNullException.ThrowIfNull(delegatedService);
        _delegatedService = delegatedService;
    }

    public DelegatedWorkflowService RequireDelegatedService()
    {
        return _delegatedService
            ?? throw new InvalidOperationException("Delegated 工作流服务（DelegatedWorkflowService）尚未初始化。");
    }

    public async Task<object> StartDelegationAsync(
        DelegatedWorkflowStartRequest request,
        string? repoSelector,
        CancellationToken cancellationToken = default)
    {
        ArgumentNullException.ThrowIfNull(request);
        DelegatedWorkflowService delegatedService = RequireDelegatedService();

        string? effectiveSelector = !string.IsNullOrWhiteSpace(request.RepoId)
            ? request.RepoId.Trim()
            : repoSelector;
        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(effectiveSelector);

        string? defaultRepoAdapter = !string.IsNullOrWhiteSpace(ctx?.Config.DefaultAdapter)
            && !string.Equals(ctx.Config.DefaultAdapter, "auto", StringComparison.OrdinalIgnoreCase)
            ? ctx.Config.DefaultAdapter.Trim()
            : null;
        string? effectiveAdapterName = !string.IsNullOrWhiteSpace(request.AdapterName)
            ? request.AdapterName.Trim()
            : defaultRepoAdapter;
        string? effectiveModel = !string.IsNullOrWhiteSpace(request.Model)
            ? request.Model.Trim()
            : (!string.IsNullOrWhiteSpace(ctx?.Config.DefaultModel) ? ctx.Config.DefaultModel.Trim() : null);

        DelegatedWorkflowStartRequest effectiveRequest = new()
        {
            WorkflowRef = request.WorkflowRef,
            RepoId = ctx?.RepoId ?? request.RepoId,
            RepoRoot = ctx?.Config.RepositoryRoot ?? request.RepoRoot,
            ParentRunId = request.ParentRunId,
            Inputs = request.Inputs,
            AdapterName = effectiveAdapterName,
            Model = effectiveModel,
            SessionId = request.SessionId,
            CreatorSessionId = request.CreatorSessionId,
            CreatorAdapterName = request.CreatorAdapterName,
            OrchestratorTokenHash = request.OrchestratorTokenHash,
            MaxTokens = request.MaxTokens,
            MaxCostUsd = request.MaxCostUsd,
            AllowDirtyInPlace = request.AllowDirtyInPlace,
            CallerDrivenFallback = request.CallerDrivenFallback,
            ForceCallerDriven = request.ForceCallerDriven,
            HardTimeout = request.HardTimeout,
            NowUtc = request.NowUtc
        };

        DelegatedWorkflowOperationResult started = await delegatedService
            .StartDelegationAsync(effectiveRequest, cancellationToken)
            .ConfigureAwait(false);
        if (!started.Succeeded)
        {
            throw new InvalidOperationException(FormatDiagnostics(started.Diagnostics));
        }

        return BuildSanitizedDelegatedOperationPayload(started);
    }

    public object ListDelegations(
        string? rawStatus,
        bool activeOnly,
        string? rootRunId,
        int limit = 100,
        int offset = 0)
    {
        DelegatedWorkflowService delegatedService = RequireDelegatedService();
        WorkflowRunStatus? statusFilter = null;
        if (!string.IsNullOrWhiteSpace(rawStatus))
        {
            if (!Enum.TryParse(rawStatus.Trim(), ignoreCase: true, out WorkflowRunStatus parsed))
            {
                throw new ArgumentException($"无效的工作流运行状态：{rawStatus}");
            }

            statusFilter = parsed;
        }

        IReadOnlyList<WorkflowRunRecord> runs;
        string? normalizedRoot = string.IsNullOrWhiteSpace(rootRunId) ? null : rootRunId.Trim();
        if (normalizedRoot is not null)
        {
            runs = delegatedService.ListTreeRuns(normalizedRoot, activeOnly);
            if (statusFilter.HasValue)
            {
                runs = runs.Where(r => r.Status == statusFilter.Value).ToList();
            }
        }
        else
        {
            runs = delegatedService.ListRuns(statusFilter, activeOnly, Math.Clamp(limit, 1, 500), Math.Max(0, offset));
        }

        return new
        {
            carrierKind = WorkflowCarrierKind.Delegated,
            activeOnly,
            rootRunId = normalizedRoot,
            count = runs.Count,
            runs = runs.Select(BuildSanitizedRunSummary).ToList()
        };
    }

    public object GetDelegationSnapshot(string runId)
    {
        DelegatedWorkflowService delegatedService = RequireDelegatedService();
        DelegatedWorkflowRunSnapshot snapshot = delegatedService.GetRunSnapshot(runId)
            ?? throw new KeyNotFoundException($"找不到 delegated 工作流运行 '{runId}'。");
        return BuildSanitizedDelegatedRunSnapshotPayload(snapshot);
    }

    public object GetDelegationCurrentPrompt(string runId)
    {
        DelegatedWorkflowService delegatedService = RequireDelegatedService();
        DelegatedWorkflowRunSnapshot snapshot = delegatedService.GetRunSnapshot(runId)
            ?? throw new KeyNotFoundException($"找不到 delegated 工作流运行 '{runId}'。");
        return BuildSanitizedDelegatedCurrentPromptPayload(snapshot);
    }

    public async Task<object> AdvanceDelegationAsync(
        string runId,
        DelegatedWorkflowAdvanceRequest request,
        CancellationToken cancellationToken = default)
    {
        ArgumentNullException.ThrowIfNull(request);
        DelegatedWorkflowService delegatedService = RequireDelegatedService();
        DelegatedWorkflowOperationResult advanced = await delegatedService
            .AdvanceStepAsync(runId, request, cancellationToken)
            .ConfigureAwait(false);
        if (!advanced.Succeeded)
        {
            throw new InvalidOperationException(FormatDiagnostics(advanced.Diagnostics));
        }

        return BuildSanitizedDelegatedOperationPayload(advanced);
    }

    public async Task<object> CancelDelegationAsync(
        string runId,
        string? reason,
        CancellationToken cancellationToken = default)
    {
        DelegatedWorkflowService delegatedService = RequireDelegatedService();
        DelegatedWorkflowService.ValidateDelegatedRunId(runId);
        if (delegatedService.GetRun(runId) is null)
        {
            throw new KeyNotFoundException($"找不到 delegated 工作流运行 '{runId}'。");
        }

        IReadOnlyList<string> cancelledIds = await delegatedService
            .CancelRunAsync(runId, reason, cancellationToken)
            .ConfigureAwait(false);
        DelegatedWorkflowRunSnapshot? refreshed = delegatedService.GetRunSnapshot(runId);

        return new
        {
            succeeded = true,
            runId = runId.Trim(),
            cancelledRunIds = cancelledIds,
            cancelledCount = cancelledIds.Count,
            run = refreshed is null ? null : BuildSanitizedRunSummary(refreshed.Run),
            descendants = refreshed?.Descendants.Select(BuildSanitizedRunSummary).ToList() ?? []
        };
    }

    public Task<DelegatedRunWaitSignal> WaitForDelegationTerminalAsync(
        string runId,
        CancellationToken cancellationToken = default)
    {
        DelegatedWorkflowService delegatedService = RequireDelegatedService();
        return delegatedService.WaitForTerminalAsync(runId, cancellationToken);
    }

    public async Task<object> SteerDelegationAsync(
        string runId,
        string message,
        bool live = false,
        string? actor = null,
        OrchestratorCallerIdentity? caller = null,
        CancellationToken cancellationToken = default)
    {
        if (caller is not null
            && !caller.IsTrustedUiChannel
            && string.Equals(caller.CallerRole?.Trim(), ProtocolConsts.ROLE_WORKER, StringComparison.OrdinalIgnoreCase))
        {
            throw new GovernanceGateException(
                CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN,
                0,
                "施工子会话（role=worker）禁止向只读委派运行发起热插话（wf steer）。");
        }

        DelegatedWorkflowService delegatedService = RequireDelegatedService();
        string effectiveActor = !string.IsNullOrWhiteSpace(actor)
            ? actor.Trim()
            : (caller?.IsTrustedUiChannel == true
                ? "user:ui"
                : (!string.IsNullOrWhiteSpace(caller?.CallerSessionId)
                    ? $"orchestrator:{caller.CallerSessionId.Trim()}"
                    : "orchestrator"));

        DelegatedWorkflowSteerResult steerResult = await delegatedService
            .SteerDelegationAsync(runId, message, live, effectiveActor, cancellationToken)
            .ConfigureAwait(false);

        return new
        {
            succeeded = steerResult.Succeeded,
            runId = steerResult.RunId,
            amendmentSequence = steerResult.AmendmentSequence,
            amendmentsFilePath = steerResult.AmendmentsFilePath,
            liveRequested = steerResult.LiveRequested,
            deliveredLive = steerResult.DeliveredLive,
            deliveryMode = steerResult.DeliveryMode,
            degradedReason = steerResult.DegradedReason,
            targetSessionId = steerResult.TargetSessionId,
            targetAdapterName = steerResult.TargetAdapterName
        };
    }

    public object ListWorkflows(
        string? rawLayer,
        string? rawKind,
        bool includeShadowed,
        string? repoSelector)
    {
        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
        return ListWorkflows(rawLayer, rawKind, includeShadowed, ctx);
    }

    public object ListWorkflows(
        string? rawLayer,
        string? rawKind,
        bool includeShadowed,
        BoardRepositoryContext? ctx)
    {
        WorkflowSourceLayer? layerFilter = ParseSourceLayerOptional(rawLayer);
        WorkflowKind? kindFilter = ParseWorkflowKindOptional(rawKind);

        WorkflowLibraryStore library = _sessionLocalService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
        IReadOnlyList<WorkflowLibrarySummary> items = library.List(layerFilter, kindFilter, includeShadowed);

        return new
        {
            repoId = ctx?.RepoId,
            hasRepoLibrary = ctx is not null,
            globalWorkflowsRoot = library.GlobalWorkflowsRoot,
            repoWorkflowsRoot = library.RepoWorkflowsRoot,
            workflows = items
        };
    }

    public object ListBricks(
        string? rawLayer,
        string? tag,
        string? phase,
        string? capability,
        string? carrier,
        bool includeShadowed,
        bool includeDisabled,
        string? repoSelector)
    {
        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
        return ListBricks(rawLayer, tag, phase, capability, carrier, includeShadowed, includeDisabled, ctx);
    }

    public object ListBricks(
        string? rawLayer,
        string? tag,
        string? phase,
        string? capability,
        string? carrier,
        bool includeShadowed,
        bool includeDisabled,
        BoardRepositoryContext? ctx)
    {
        WorkflowSourceLayer? layerFilter = ParseSourceLayerOptional(rawLayer);
        WorkflowLibraryStore library = _sessionLocalService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
        IReadOnlyList<WorkflowBrickSummary> bricks = library.ListBricks(
            tagFilter: tag,
            phaseFilter: phase,
            capabilityFilter: capability,
            carrierFilter: carrier,
            layerFilter: layerFilter,
            includeDisabled: includeDisabled,
            includeShadowed: includeShadowed);

        Dictionary<string, WorkflowBrickAnalytics> statsByRef = new(StringComparer.OrdinalIgnoreCase);
        try
        {
            WorkflowAnalyticsResult analytics = GetAnalytics(
                workflowId: null,
                limit: 100,
                carrier: "all",
                ctx: ctx,
                includeRounds: false,
                includeLessonLifecycle: false);
            if (analytics.Bricks is { Count: > 0 })
            {
                foreach (WorkflowBrickAnalytics b in analytics.Bricks)
                {
                    statsByRef[b.BrickRef] = b;
                }
            }
        }
        catch
        {
            // 聚合统计不可用时降级为空指标，不阻断 Brick 目录浏览
        }

        var enriched = bricks.Select(b =>
        {
            statsByRef.TryGetValue(b.CanonicalRef, out WorkflowBrickAnalytics? metrics);
            return new
            {
                canonicalRef = b.CanonicalRef,
                bareId = b.BareId,
                layer = b.Layer,
                trustLevel = b.TrustLevel,
                name = b.Name,
                description = b.Description,
                isReadOnly = b.IsReadOnly,
                sourceSha256 = b.SourceSha256,
                hasCommandVerify = b.HasCommandVerify,
                brick = b.Brick,
                inputs = b.Inputs,
                exits = b.Exits,
                shadowedBy = b.ShadowedBy,
                filePath = b.FilePath,
                analytics = metrics
            };
        }).ToList();

        return new
        {
            repoId = ctx?.RepoId,
            hasRepoLibrary = ctx is not null,
            count = enriched.Count,
            bricks = enriched
        };
    }

    public object GetBrick(string brickRef, string? repoSelector)
    {
        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
        return GetBrick(brickRef, ctx);
    }

    public object GetBrick(string brickRef, BoardRepositoryContext? ctx)
    {
        if (string.IsNullOrWhiteSpace(brickRef))
        {
            throw new ArgumentException("缺少必填参数：brickRef / workflowId。");
        }

        WorkflowLibraryStore library = _sessionLocalService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
        if (!library.TryGet(brickRef.Trim(), out WorkflowSourceDocument? doc, out string? error) || doc is null)
        {
            throw new KeyNotFoundException(error ?? $"未找到 Brick '{brickRef}'。");
        }

        WorkflowParseResult parsed = WorkflowYamlParser.Parse(doc.YamlContent);
        if (!parsed.Succeeded || parsed.Definition is null)
        {
            throw new InvalidOperationException($"Brick '{doc.CanonicalRef}' 解析失败：{parsed.Error?.Message}");
        }

        if (parsed.Definition.Kind != WorkflowKind.Subflow)
        {
            throw new ArgumentException($"'{doc.CanonicalRef}' 不是 kind: subflow（无法作为 Brick 获取）。");
        }

        WorkflowCompileResult compiled = library.LoadAndCompile(doc.CanonicalRef);
        WorkflowBrickAnalytics? brickStats = null;
        try
        {
            WorkflowAnalyticsResult analytics = GetAnalytics(null, 100, "all", ctx, false, false);
            brickStats = analytics.Bricks?.FirstOrDefault(
                b => string.Equals(b.BrickRef, doc.CanonicalRef, StringComparison.OrdinalIgnoreCase));
        }
        catch
        {
            // ignore stats error
        }

        return new
        {
            canonicalRef = doc.CanonicalRef,
            bareId = doc.BareId,
            layer = doc.Layer,
            trustLevel = doc.Layer == WorkflowSourceLayer.Builtin ? "builtin" : "verified",
            name = string.IsNullOrWhiteSpace(parsed.Definition.Name) ? doc.BareId : parsed.Definition.Name,
            description = parsed.Definition.Description ?? string.Empty,
            isReadOnly = doc.IsReadOnly,
            sourceSha256 = doc.SourceSha256,
            filePath = doc.FilePath,
            brick = parsed.Definition.Brick,
            inputs = parsed.Definition.Inputs,
            exits = parsed.Definition.Exits,
            yamlContent = doc.YamlContent,
            valid = compiled.Succeeded,
            hasCommandVerify = compiled.Graph?.HasCommandVerify ?? false,
            diagnostics = compiled.Diagnostics,
            preview = compiled.Graph?.BuildPreview(),
            analytics = brickStats
        };
    }

    public object SubmitDraft(
        string? rawAssetKind,
        string bareId,
        string contentText,
        long? sourceTaskId,
        string? sourceRunId,
        string? repoSelector)
    {
        BoardRepositoryContext ctx = _repoManager.ResolveRequiredContext(repoSelector);
        WorkflowDraftAssetKind assetKind = ParseDraftAssetKind(rawAssetKind);
        WorkflowDraftSubmissionResult submitted = ctx.WorkflowDraftService.SubmitDraft(new SubmitWorkflowDraftRequest
        {
            AssetKind = assetKind,
            BareId = bareId,
            ContentText = contentText,
            SourceTaskId = sourceTaskId,
            SourceRunId = sourceRunId,
            RepoId = ctx.RepoId
        });

        return new
        {
            repoId = ctx.RepoId,
            draft = submitted.Draft,
            mirrorFilePath = submitted.MirrorFilePath,
            promotedTargetRef = submitted.PromotedTargetRef,
            savedFilePath = submitted.SavedFilePath,
            workflowDraftApprovalPolicy = ctx.Config.WorkflowDraftApprovalPolicy.ToString()
        };
    }

    public object ListDrafts(
        string? rawAssetKind,
        string? rawApprovalStatus,
        long? sourceTaskId,
        string? sourceRunId,
        int limit,
        int offset,
        string? repoSelector)
    {
        BoardRepositoryContext ctx = _repoManager.ResolveRequiredContext(repoSelector);
        WorkflowDraftAssetKind? kindFilter = string.IsNullOrWhiteSpace(rawAssetKind)
            ? null
            : ParseDraftAssetKind(rawAssetKind);
        WorkflowDraftApprovalStatus? statusFilter = string.IsNullOrWhiteSpace(rawApprovalStatus)
            ? null
            : ParseDraftApprovalStatus(rawApprovalStatus);

        IReadOnlyList<WorkflowDraftAssetRecord> drafts = ctx.WorkflowDraftService.ListDrafts(
            repoId: ctx.RepoId,
            assetKind: kindFilter,
            approvalStatus: statusFilter,
            sourceTaskId: sourceTaskId,
            sourceRunId: sourceRunId,
            limit: limit,
            offset: offset);

        return new
        {
            repoId = ctx.RepoId,
            count = drafts.Count,
            drafts
        };
    }

    public object GetDraft(string draftId, string? repoSelector)
    {
        if (string.IsNullOrWhiteSpace(draftId))
        {
            throw new ArgumentException("缺少必填参数：draftId。");
        }

        BoardRepositoryContext ctx = _repoManager.ResolveRequiredContext(repoSelector);
        WorkflowDraftAssetRecord draft = ctx.WorkflowDraftService.GetDraft(draftId.Trim())
            ?? throw new KeyNotFoundException($"找不到工作流草稿 '{draftId}'。");
        return new
        {
            repoId = ctx.RepoId,
            draft
        };
    }

    public object ApproveDraftForTrial(
        string draftId,
        string expectedContentSha256,
        string approvedBy,
        string approvalSource,
        string? repoSelector)
    {
        BoardRepositoryContext ctx = _repoManager.ResolveRequiredContext(repoSelector);
        WorkflowDraftAssetRecord approved = ctx.WorkflowDraftService.ApproveForTrial(
            draftId,
            expectedContentSha256,
            approvedBy,
            approvalSource);
        return new
        {
            repoId = ctx.RepoId,
            approved = true,
            draft = approved
        };
    }

    public object PromoteDraft(
        string draftId,
        string expectedContentSha256,
        string? rawTargetLayer,
        string approvedBy,
        string approvalSource,
        string? repoSelector)
    {
        BoardRepositoryContext ctx = _repoManager.ResolveRequiredContext(repoSelector);
        WorkflowSourceLayer targetLayer = ParseSourceLayerOptional(rawTargetLayer) ?? WorkflowSourceLayer.Repo;
        PromoteWorkflowDraftResult promoted = ctx.WorkflowDraftService.PromoteDraft(
            draftId,
            expectedContentSha256,
            targetLayer,
            approvedBy,
            approvalSource);
        return new
        {
            repoId = ctx.RepoId,
            promoted = true,
            promotedTargetRef = promoted.PromotedTargetRef,
            savedFilePath = promoted.SavedFilePath,
            draft = promoted.Draft
        };
    }

    public object RejectDraft(
        string draftId,
        string rejectedBy,
        string approvalSource,
        string? repoSelector)
    {
        BoardRepositoryContext ctx = _repoManager.ResolveRequiredContext(repoSelector);
        WorkflowDraftAssetRecord rejected = ctx.WorkflowDraftService.RejectDraft(
            draftId,
            rejectedBy,
            approvalSource);
        return new
        {
            repoId = ctx.RepoId,
            rejected = true,
            draft = rejected
        };
    }

    public Task<object> SpliceWorkflowRunAsync(
        string runId,
        WorkflowSpliceRequest request,
        string? repoSelector,
        CancellationToken cancellationToken)
    {
        return SpliceWorkflowRunAsync(runId, request, repoSelector, caller: null, cancellationToken);
    }

    public async Task<object> SpliceWorkflowRunAsync(
        string runId,
        WorkflowSpliceRequest request,
        string? repoSelector,
        OrchestratorCallerIdentity? caller,
        CancellationToken cancellationToken = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(runId);
        ArgumentNullException.ThrowIfNull(request);

        string normalizedRunId = runId.Trim();
        if (!normalizedRunId.StartsWith(TaskBoundRunIdPrefix, StringComparison.Ordinal))
        {
            throw new ArgumentException($"运行期热插桩（wf splice）目前仅支持 task_bound 运行（以 '{TaskBoundRunIdPrefix}' 开头），实际收到：'{normalizedRunId}'。");
        }

        BoardRepositoryContext ctx = ResolveTaskBoundContext(normalizedRunId, repoSelector);
        WorkflowSpliceOperationResult result = await ctx.WorkflowCoordinator
            .SpliceAsync(normalizedRunId, request, caller, cancellationToken)
            .ConfigureAwait(false);

        if (!result.Succeeded)
        {
            string primaryCode = result.Diagnostics.FirstOrDefault(d => !d.IsWarning)?.Code ?? "WORKFLOW_SPLICE_FAILED";
            throw new GovernanceGateException(
                primaryCode,
                result.TaskId ?? 0,
                FormatDiagnostics(result.Diagnostics));
        }

        return new
        {
            succeeded = true,
            replayed = result.Replayed,
            repoId = ctx.RepoId,
            spliceId = result.SpliceId,
            runId = result.RunId,
            taskId = result.TaskId,
            graphVersionBefore = result.GraphVersionBefore,
            graphVersionAfter = result.GraphVersionAfter,
            brickRef = result.CanonicalBrickRef,
            insertedDomainId = result.InsertedDomainId,
            insertedEntryStepId = result.InsertedEntryStepId,
            insertedStepIds = result.InsertedStepIds,
            anchorIsSubflowDomain = result.AnchorIsSubflowDomain,
            autoAttachedBeforeCheckpoint = result.AutoAttachedBeforeCheckpoint,
            diagnostics = result.Diagnostics,
            run = result.Run is null ? null : BuildSanitizedRunSummary(result.Run)
        };
    }

    public async Task<object> RetryStepAsync(
        string runId,
        WorkflowRetryStepRequest request,
        string? repoSelector,
        CancellationToken cancellationToken = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(runId);
        ArgumentNullException.ThrowIfNull(request);

        string normalizedRunId = runId.Trim();
        if (!normalizedRunId.StartsWith(TaskBoundRunIdPrefix, StringComparison.Ordinal))
        {
            throw new ArgumentException($"步骤重试（wf retry-step）仅支持 task_bound 运行（以 '{TaskBoundRunIdPrefix}' 开头），实际收到：'{normalizedRunId}'。");
        }

        BoardRepositoryContext ctx = ResolveTaskBoundContext(normalizedRunId, repoSelector);
        WorkflowTaskOperationResult result = await ctx.WorkflowCoordinator
            .RetryStepAsync(normalizedRunId, request, cancellationToken)
            .ConfigureAwait(false);

        if (!result.Succeeded)
        {
            string primaryCode = result.Diagnostics.FirstOrDefault(d => !d.IsWarning)?.Code ?? "RETRY_STEP_FAILED";
            throw new GovernanceGateException(
                primaryCode,
                result.Run?.TaskId ?? 0,
                FormatDiagnostics(result.Diagnostics));
        }

        return BuildSanitizedTaskBoundOperationPayload(result, ctx.RepoId);
    }

    public async Task<object> ResolveApprovalByOrchestratorAsync(
        string runId,
        WorkflowOrchestratorApprovalRequest request,
        string? repoSelector,
        CancellationToken cancellationToken = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(runId);
        ArgumentNullException.ThrowIfNull(request);

        string normalizedRunId = runId.Trim();
        if (!normalizedRunId.StartsWith(TaskBoundRunIdPrefix, StringComparison.Ordinal))
        {
            throw new ArgumentException($"协调者审批（wf resolve-approval）仅支持 task_bound 运行（以 '{TaskBoundRunIdPrefix}' 开头），实际收到：'{normalizedRunId}'。");
        }

        BoardRepositoryContext ctx = ResolveTaskBoundContext(normalizedRunId, repoSelector);
        WorkflowTaskOperationResult result = await ctx.WorkflowCoordinator
            .ResolveApprovalByOrchestratorAsync(normalizedRunId, request, cancellationToken)
            .ConfigureAwait(false);

        if (!result.Succeeded)
        {
            string primaryCode = result.Diagnostics.FirstOrDefault(d => !d.IsWarning)?.Code ?? "APPROVAL_FAILED";
            throw new GovernanceGateException(
                primaryCode,
                result.Run?.TaskId ?? 0,
                FormatDiagnostics(result.Diagnostics));
        }

        return BuildSanitizedTaskBoundOperationPayload(result, ctx.RepoId);
    }

    private static WorkflowDraftAssetKind ParseDraftAssetKind(string? rawKind)
    {
        if (string.IsNullOrWhiteSpace(rawKind))
        {
            return WorkflowDraftAssetKind.Brick;
        }

        return rawKind.Trim().ToLowerInvariant() switch
        {
            "brick" or "subflow" => WorkflowDraftAssetKind.Brick,
            "check_preset" or "checkpreset" or "check_preset_proposal" or "checkpresetproposal" => WorkflowDraftAssetKind.CheckPresetProposal,
            _ => throw new ArgumentException($"不支持的草稿资产类型 '{rawKind}'（支持 brick / check_preset_proposal）。")
        };
    }

    private static WorkflowDraftApprovalStatus ParseDraftApprovalStatus(string rawStatus)
    {
        return rawStatus.Trim().ToLowerInvariant() switch
        {
            "pending" => WorkflowDraftApprovalStatus.Pending,
            "trial_approved" or "trialapproved" => WorkflowDraftApprovalStatus.TrialApproved,
            "promoted" => WorkflowDraftApprovalStatus.Promoted,
            "rejected" => WorkflowDraftApprovalStatus.Rejected,
            _ => throw new ArgumentException($"不支持的草稿审批状态 '{rawStatus}'（支持 pending / trial_approved / promoted / rejected）。")
        };
    }

    public object GetWorkflowItem(string workflowRef, string? repoSelector)
    {
        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
        return GetWorkflowItem(workflowRef, ctx);
    }

    public object GetWorkflowItem(string workflowRef, BoardRepositoryContext? ctx)
    {
        WorkflowLibraryStore library = _sessionLocalService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
        if (!library.TryGet(workflowRef, out WorkflowSourceDocument? doc, out string? error) || doc is null)
        {
            throw new KeyNotFoundException(error ?? $"未找到工作流 '{workflowRef}'。");
        }

        WorkflowParseResult parsed = WorkflowYamlParser.Parse(doc.YamlContent);
        WorkflowCompileResult compiled = library.LoadAndCompile(doc.CanonicalRef);
        bool hasComments = WorkflowYamlSerializer.HasYamlComments(doc.YamlContent);
        WorkflowGraphPreview? preview = compiled.Graph?.BuildPreview();
        (List<WorkflowDiagnostic> sessionLocalDiagnostics, bool sessionLocalCompatible) = EvaluateSessionLocalDiagnostics(compiled);

        return new
        {
            canonicalRef = doc.CanonicalRef,
            bareId = doc.BareId,
            layer = doc.Layer,
            isReadOnly = doc.IsReadOnly,
            sourceSha256 = doc.SourceSha256,
            filePath = doc.FilePath,
            yamlContent = doc.YamlContent,
            definition = parsed.Succeeded ? parsed.Definition : null,
            hasComments,
            valid = compiled.Succeeded,
            hasCommandVerify = compiled.Graph?.HasCommandVerify ?? HasCommandVerifyInDefinition(parsed.Definition),
            hasCheckPresetVerify = compiled.Graph?.HasCheckPresetVerify ?? HasCheckPresetVerifyInDefinition(parsed.Definition),
            sessionLocalCompatible,
            sessionLocalDiagnostics,
            diagnostics = compiled.Diagnostics,
            preview
        };
    }

    public object ParseWorkflow(
        string? yamlContent,
        string? workflowId,
        string? rawLayer,
        string? repoSelector)
    {
        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
        return ParseWorkflow(yamlContent, workflowId, rawLayer, ctx);
    }

    public object ParseWorkflow(
        string? yamlContent,
        string? workflowId,
        string? rawLayer,
        BoardRepositoryContext? ctx)
    {
        WorkflowLibraryStore library = _sessionLocalService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
        string effectiveYaml = yamlContent ?? string.Empty;
        bool hasComments = WorkflowYamlSerializer.HasYamlComments(effectiveYaml);
        WorkflowParseResult parsed = WorkflowYamlParser.Parse(effectiveYaml);

        WorkflowCompileResult compileResult;
        if (!parsed.Succeeded)
        {
            compileResult = new WorkflowCompileResult(
                false,
                null,
                parsed.Error is not null
                    ? [parsed.Error]
                    : [new WorkflowDiagnostic("YAML_PARSE_ERROR", "工作流 YAML 解析失败。")]);
        }
        else if (!TryResolveValidationTarget(
            workflowId,
            rawLayer,
            fallbackBareId: WorkflowLimits.IsValidBareWorkflowId(parsed.Definition?.Id) ? parsed.Definition!.Id : "inline",
            out string bareId,
            out WorkflowSourceLayer targetLayer,
            out WorkflowDiagnostic? idError))
        {
            compileResult = new WorkflowCompileResult(false, null, [idError!]);
        }
        else
        {
            compileResult = library.ValidateYaml(effectiveYaml, bareId, targetLayer);
        }

        (List<WorkflowDiagnostic> sessionLocalDiagnostics, bool sessionLocalCompatible) = EvaluateSessionLocalDiagnostics(compileResult);
        return new
        {
            valid = compileResult.Succeeded,
            definition = parsed.Succeeded ? parsed.Definition : null,
            hasComments,
            hasCommandVerify = compileResult.Graph?.HasCommandVerify ?? HasCommandVerifyInDefinition(parsed.Definition),
            hasCheckPresetVerify = compileResult.Graph?.HasCheckPresetVerify ?? HasCheckPresetVerifyInDefinition(parsed.Definition),
            sessionLocalCompatible,
            diagnostics = compileResult.Diagnostics,
            sessionLocalDiagnostics,
            preview = compileResult.Graph?.BuildPreview()
        };
    }

    public object SerializeWorkflow(
        JsonElement definitionElement,
        string? workflowId,
        string? rawLayer,
        string? repoSelector)
    {
        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
        return SerializeWorkflow(definitionElement, workflowId, rawLayer, ctx);
    }

    public object SerializeWorkflow(
        JsonElement definitionElement,
        string? workflowId,
        string? rawLayer,
        BoardRepositoryContext? ctx)
    {
        WorkflowDefinition definition = ParseWorkflowDefinitionFromJson(definitionElement);
        string yamlContent = WorkflowYamlSerializer.Serialize(definition);

        WorkflowLibraryStore library = _sessionLocalService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
        WorkflowCompileResult compileResult = TryResolveValidationTarget(
            workflowId,
            rawLayer,
            fallbackBareId: WorkflowLimits.IsValidBareWorkflowId(definition.Id) ? definition.Id.Trim() : "inline",
            out string bareId,
            out WorkflowSourceLayer targetLayer,
            out WorkflowDiagnostic? idError)
            ? library.ValidateYaml(yamlContent, bareId, targetLayer)
            : new WorkflowCompileResult(false, null, [idError!]);

        (List<WorkflowDiagnostic> sessionLocalDiagnostics, bool sessionLocalCompatible) = EvaluateSessionLocalDiagnostics(compileResult);
        return new
        {
            valid = compileResult.Succeeded,
            yamlContent,
            hasCommandVerify = compileResult.Graph?.HasCommandVerify ?? HasCommandVerifyInDefinition(definition),
            hasCheckPresetVerify = compileResult.Graph?.HasCheckPresetVerify ?? HasCheckPresetVerifyInDefinition(definition),
            sessionLocalCompatible,
            diagnostics = compileResult.Diagnostics,
            sessionLocalDiagnostics,
            preview = compileResult.Graph?.BuildPreview()
        };
    }

    public WorkflowCompileResult CompileWorkflow(
        string? yamlContent,
        string? workflowId,
        string? rawLayer,
        BoardRepositoryContext? ctx)
    {
        WorkflowLibraryStore library = _sessionLocalService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
        string? trimmedId = workflowId?.Trim();

        if (!string.IsNullOrWhiteSpace(yamlContent))
        {
            string bareId = "inline";
            WorkflowSourceLayer targetLayer = ParseSourceLayerOptional(rawLayer) ?? WorkflowSourceLayer.Global;

            if (!string.IsNullOrWhiteSpace(trimmedId))
            {
                if (!WorkflowLibraryStore.TryParseWorkflowRef(trimmedId, out WorkflowSourceLayer? explicitLayer, out string parsedBareId, out string? parseError))
                {
                    return new WorkflowCompileResult(false, null, [new WorkflowDiagnostic("INVALID_WORKFLOW_ID", parseError ?? "无效的工作流 ID。")]);
                }

                bareId = parsedBareId;
                if (explicitLayer.HasValue)
                {
                    targetLayer = explicitLayer.Value;
                }
            }

            return library.ValidateYaml(yamlContent, bareId, targetLayer);
        }

        if (!string.IsNullOrWhiteSpace(trimmedId))
        {
            return library.LoadAndCompile(trimmedId);
        }

        throw new ArgumentException("需要提供 yamlContent 或 workflowId。");
    }

    public object ValidateWorkflow(
        string? yamlContent,
        string? workflowId,
        string? rawLayer,
        BoardRepositoryContext? ctx)
    {
        WorkflowCompileResult compileResult = CompileWorkflow(yamlContent, workflowId, rawLayer, ctx);
        (List<WorkflowDiagnostic> sessionLocalDiagnostics, bool sessionLocalCompatible) = EvaluateSessionLocalDiagnostics(compileResult);

        return new
        {
            valid = compileResult.Succeeded,
            hasCommandVerify = compileResult.Graph?.HasCommandVerify ?? false,
            hasCheckPresetVerify = compileResult.Graph?.HasCheckPresetVerify ?? false,
            sessionLocalCompatible,
            diagnostics = compileResult.Diagnostics,
            sessionLocalDiagnostics,
            preview = compileResult.Graph?.BuildPreview()
        };
    }

    public object ValidateRecipe(
        string? recipeJson,
        JsonElement? recipeElement,
        JsonElement? batchElement,
        IReadOnlyList<string>? allowedScopes,
        IReadOnlyList<long>? tagIds,
        string? verifyPreset,
        bool allowUnapprovedDrafts,
        IReadOnlyDictionary<string, string>? inlineDrafts,
        BoardRepositoryContext? ctx)
    {
        WorkflowLibraryStore library = _sessionLocalService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
        if (batchElement.HasValue && batchElement.Value.ValueKind != JsonValueKind.Undefined && batchElement.Value.ValueKind != JsonValueKind.Null)
        {
            return ValidateRecipeBatchInternal(batchElement.Value, allowUnapprovedDrafts, inlineDrafts, library, ctx);
        }

        string? effectiveRecipeJson = !string.IsNullOrWhiteSpace(recipeJson)
            ? recipeJson
            : (recipeElement.HasValue && recipeElement.Value.ValueKind == JsonValueKind.Object
                ? recipeElement.Value.GetRawText()
                : null);

        if (string.IsNullOrWhiteSpace(effectiveRecipeJson))
        {
            throw new ArgumentException("需要提供 recipe / recipeJson 或 batch（--recipe-file / --batch-file）。");
        }

        RecipeValidationItemResult single = ValidateSingleRecipeInternal(
            effectiveRecipeJson,
            allowedScopes ?? [],
            tagIds ?? [],
            verifyPreset,
            allowUnapprovedDrafts,
            inlineDrafts,
            library,
            ctx);

        return new
        {
            mode = "single",
            repoId = ctx?.RepoId,
            valid = single.Valid,
            compileValid = single.CompileValid,
            policyValid = single.PolicyValid,
            hasCommandVerify = single.HasCommandVerify,
            hasCheckPresetVerify = single.HasCheckPresetVerify,
            compiledSha256 = single.CompiledSha256,
            nodeCount = single.NodeCount,
            derivedCapabilities = single.DerivedCapabilities,
            missingCapabilities = single.MissingCapabilities,
            diagnostics = single.Diagnostics,
            policyDiagnostics = single.PolicyDiagnostics,
            preview = single.Preview
        };
    }

    private object ValidateRecipeBatchInternal(
        JsonElement batchElement,
        bool allowUnapprovedDrafts,
        IReadOnlyDictionary<string, string>? inlineDrafts,
        WorkflowLibraryStore library,
        BoardRepositoryContext? ctx)
    {
        JsonElement tasksElement;
        if (batchElement.ValueKind == JsonValueKind.Array)
        {
            tasksElement = batchElement;
        }
        else if (batchElement.ValueKind == JsonValueKind.Object
            && (batchElement.TryGetProperty("tasks", out tasksElement) || batchElement.TryGetProperty("Tasks", out tasksElement))
            && tasksElement.ValueKind == JsonValueKind.Array)
        {
            // ok
        }
        else
        {
            throw new ArgumentException("batch 参数必须为包含 tasks 数组的 JSON 对象或任务数组。");
        }

        List<object> itemPayloads = [];
        int taskCount = 0;
        int validatedRecipeCount = 0;
        bool allValid = true;

        foreach (JsonElement taskEl in tasksElement.EnumerateArray())
        {
            taskCount++;
            if (taskEl.ValueKind != JsonValueKind.Object)
            {
                continue;
            }

            string? tempKey = TryGetJsonStringProperty(taskEl, "tempKey", "TempKey");
            string? title = TryGetJsonStringProperty(taskEl, "title", "Title");
            string? verifyPreset = TryGetJsonStringProperty(taskEl, "verifyPreset", "VerifyPreset");
            List<string> scopes = TryGetJsonStringListProperty(taskEl, "allowedScopes", "AllowedScopes");
            List<long> taskTags = TryGetJsonLongListProperty(taskEl, "tagIds", "TagIds");

            if (!TryGetJsonObjectProperty(taskEl, out JsonElement recipeEl, "workflowRecipe", "WorkflowRecipe"))
            {
                itemPayloads.Add(new
                {
                    index = taskCount - 1,
                    tempKey,
                    title,
                    hasRecipe = false,
                    valid = true,
                    skippedReason = "未声明 workflowRecipe"
                });
                continue;
            }

            validatedRecipeCount++;
            RecipeValidationItemResult itemResult = ValidateSingleRecipeInternal(
                recipeEl.GetRawText(),
                scopes,
                taskTags,
                verifyPreset,
                allowUnapprovedDrafts,
                inlineDrafts,
                library,
                ctx);

            if (!itemResult.Valid)
            {
                allValid = false;
            }

            itemPayloads.Add(new
            {
                index = taskCount - 1,
                tempKey,
                title,
                hasRecipe = true,
                valid = itemResult.Valid,
                compileValid = itemResult.CompileValid,
                policyValid = itemResult.PolicyValid,
                hasCommandVerify = itemResult.HasCommandVerify,
                hasCheckPresetVerify = itemResult.HasCheckPresetVerify,
                compiledSha256 = itemResult.CompiledSha256,
                nodeCount = itemResult.NodeCount,
                derivedCapabilities = itemResult.DerivedCapabilities,
                missingCapabilities = itemResult.MissingCapabilities,
                diagnostics = itemResult.Diagnostics,
                policyDiagnostics = itemResult.PolicyDiagnostics,
                preview = itemResult.Preview
            });
        }

        return new
        {
            mode = "batch",
            repoId = ctx?.RepoId,
            valid = allValid,
            taskCount,
            validatedRecipeCount,
            results = itemPayloads
        };
    }

    private sealed record RecipeValidationItemResult(
        bool Valid,
        bool CompileValid,
        bool PolicyValid,
        bool HasCommandVerify,
        bool HasCheckPresetVerify,
        string? CompiledSha256,
        int NodeCount,
        IReadOnlyList<string> DerivedCapabilities,
        IReadOnlyList<string> MissingCapabilities,
        IReadOnlyList<WorkflowDiagnostic> Diagnostics,
        IReadOnlyList<WorkflowDiagnostic> PolicyDiagnostics,
        WorkflowGraphPreview? Preview);

    private static RecipeValidationItemResult ValidateSingleRecipeInternal(
        string recipeJson,
        IReadOnlyList<string> allowedScopes,
        IReadOnlyList<long> tagIds,
        string? verifyPreset,
        bool allowUnapprovedDrafts,
        IReadOnlyDictionary<string, string>? inlineDrafts,
        WorkflowLibraryStore library,
        BoardRepositoryContext? ctx)
    {
        List<WorkflowDiagnostic> dryRunWarnings = [];
        DryRunRecipeDraftResolver draftResolver = new(
            ctx?.WorkflowDraftService,
            allowUnapprovedDrafts,
            inlineDrafts,
            dryRunWarnings);

        RecipeCompiler compiler = new(library, library, draftResolver);
        RecipeCompileResult compiled = compiler.CompileFromJson(recipeJson);

        List<WorkflowDiagnostic> combinedDiagnostics = [.. dryRunWarnings, .. compiled.Diagnostics];
        if (!compiled.Succeeded || compiled.Graph is null)
        {
            return new RecipeValidationItemResult(
                Valid: false,
                CompileValid: false,
                PolicyValid: false,
                HasCommandVerify: false,
                HasCheckPresetVerify: false,
                CompiledSha256: null,
                NodeCount: 0,
                DerivedCapabilities: [],
                MissingCapabilities: [],
                Diagnostics: combinedDiagnostics,
                PolicyDiagnostics: [],
                Preview: null);
        }

        CompiledWorkflowGraph graph = compiled.Graph;
        WorkflowGraphPreview preview = graph.BuildPreview();
        bool policyValid = true;
        List<WorkflowDiagnostic> policyDiagnostics = [];
        List<string> derivedCapabilities = [];
        List<string> missingCapabilities = [];

        if (ctx is not null)
        {
            List<string> tagNames = ResolveTagNames(ctx, tagIds);
            WorkflowPolicyContext policyCtx = new()
            {
                Config = ctx.Config,
                Stage = WorkflowPolicyEvaluationStage.CreateOrUpdate,
                AllowedScopes = allowedScopes,
                TaskTags = tagNames,
                TaskVerifyPreset = verifyPreset,
                ExecutionMode = Enum_ExecutionMode.Workflow,
                DefaultModel = ctx.Config.DefaultModel
            };

            WorkflowPolicyEvaluationResult policyEval = WorkflowPolicyEvaluator.EvaluateGraph(graph, policyCtx);
            policyValid = policyEval.Passed;
            derivedCapabilities = policyEval.DerivedCapabilities.OrderBy(c => c, StringComparer.Ordinal).ToList();
            missingCapabilities = policyEval.MissingCapabilities.ToList();
            policyDiagnostics = policyEval.ToDiagnostics().ToList();
        }

        return new RecipeValidationItemResult(
            Valid: compiled.Succeeded && policyValid,
            CompileValid: compiled.Succeeded,
            PolicyValid: policyValid,
            HasCommandVerify: graph.HasCommandVerify,
            HasCheckPresetVerify: graph.HasCheckPresetVerify,
            CompiledSha256: compiled.CompiledSha256,
            NodeCount: graph.Steps.Count,
            DerivedCapabilities: derivedCapabilities,
            MissingCapabilities: missingCapabilities,
            Diagnostics: combinedDiagnostics,
            PolicyDiagnostics: policyDiagnostics,
            Preview: preview);
    }

    private static List<string> ResolveTagNames(BoardRepositoryContext ctx, IReadOnlyList<long> tagIds)
    {
        if (tagIds.Count == 0)
        {
            return [];
        }

        HashSet<long> idSet = [.. tagIds];
        return ctx.TagService.GetAllTags()
            .Where(t => idSet.Contains(t.Id))
            .Select(t => t.Name)
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .ToList();
    }

    private static string? TryGetJsonStringProperty(JsonElement obj, params string[] names)
    {
        foreach (string name in names)
        {
            if (obj.TryGetProperty(name, out JsonElement val) && val.ValueKind == JsonValueKind.String)
            {
                return val.GetString();
            }
        }

        return null;
    }

    private static bool TryGetJsonObjectProperty(JsonElement obj, out JsonElement value, params string[] names)
    {
        foreach (string name in names)
        {
            if (obj.TryGetProperty(name, out JsonElement val) && val.ValueKind == JsonValueKind.Object)
            {
                value = val;
                return true;
            }
        }

        value = default;
        return false;
    }

    private static List<string> TryGetJsonStringListProperty(JsonElement obj, params string[] names)
    {
        foreach (string name in names)
        {
            if (obj.TryGetProperty(name, out JsonElement val) && val.ValueKind == JsonValueKind.Array)
            {
                List<string> list = [];
                foreach (JsonElement item in val.EnumerateArray())
                {
                    if (item.ValueKind == JsonValueKind.String && !string.IsNullOrWhiteSpace(item.GetString()))
                    {
                        list.Add(item.GetString()!.Trim());
                    }
                }

                return list;
            }
        }

        return [];
    }

    private static List<long> TryGetJsonLongListProperty(JsonElement obj, params string[] names)
    {
        foreach (string name in names)
        {
            if (obj.TryGetProperty(name, out JsonElement val) && val.ValueKind == JsonValueKind.Array)
            {
                List<long> list = [];
                foreach (JsonElement item in val.EnumerateArray())
                {
                    if (item.ValueKind == JsonValueKind.Number && item.TryGetInt64(out long id))
                    {
                        list.Add(id);
                    }
                }

                return list;
            }
        }

        return [];
    }

    private sealed class DryRunRecipeDraftResolver(
        WorkflowDraftService? draftService,
        bool allowUnapprovedDrafts,
        IReadOnlyDictionary<string, string>? inlineDrafts,
        List<WorkflowDiagnostic> warnings) : IWorkflowRecipeDraftResolver
    {
        public WorkflowRecipeDraftResolution ResolveApprovedDraft(WorkflowRecipeDraftRef draftRef)
        {
            string draftId = draftRef.DraftId?.Trim() ?? string.Empty;
            if (inlineDrafts is not null && !string.IsNullOrWhiteSpace(draftId)
                && inlineDrafts.TryGetValue(draftId, out string? inlineYaml))
            {
                string actualSha = WorkflowCompiler.ComputeSha256(inlineYaml);
                warnings.Add(new WorkflowDiagnostic(
                    "DRY_RUN_INLINE_DRAFT",
                    $"草稿 '{draftId}' 正在通过 --inline-draft 本地文件执行只读预检（sha256={actualSha}），正式建单前仍须提交并通过独立审批。",
                    IsWarning: true));
                if (!string.IsNullOrWhiteSpace(draftRef.Sha256)
                    && !draftRef.Sha256.Contains('<', StringComparison.Ordinal)
                    && !string.Equals(draftRef.Sha256.Trim(), actualSha, StringComparison.OrdinalIgnoreCase))
                {
                    warnings.Add(new WorkflowDiagnostic(
                        "DRY_RUN_DRAFT_SHA_MISMATCH",
                        $"草稿 '{draftId}' 在配方中声明的 sha256 与本地文件内容不一致（实际：{actualSha}）。",
                        IsWarning: true));
                }

                string safeBare = WorkflowLimits.IsValidBareWorkflowId(draftId)
                    ? draftId
                    : $"bricks/inline-{actualSha[..12]}";
                WorkflowSourceDocument inlineDoc = new(
                    CanonicalRef: $"draft:{draftId}",
                    BareId: safeBare,
                    Layer: WorkflowSourceLayer.Repo,
                    YamlContent: inlineYaml,
                    SourceSha256: actualSha,
                    RootDirectory: null,
                    FilePath: null,
                    IsReadOnly: true);
                return new WorkflowRecipeDraftResolution(Approved: true, Document: inlineDoc);
            }

            if (draftService is null)
            {
                return new WorkflowRecipeDraftResolution(
                    Approved: false,
                    Document: null,
                    ErrorCode: "DRAFT_RESOLVER_UNAVAILABLE",
                    ErrorMessage: $"当前未绑定仓库草稿库，无法解析 draftRef '{draftId}'（可使用 --inline-draft <id>=<yamlPath> 传入本地草稿预检）。");
            }

            WorkflowDraftTrialVerificationResult check = draftService.VerifyApprovedForTrial(
                new WorkflowDraftRef(draftId, draftRef.Sha256 ?? string.Empty),
                expectedKind: WorkflowDraftAssetKind.Brick,
                throwOnViolation: false);
            if (check.Approved && check.Draft is not null)
            {
                WorkflowSourceDocument approvedDoc = new(
                    CanonicalRef: $"draft:{check.Draft.DraftId}",
                    BareId: check.Draft.BareId,
                    Layer: WorkflowSourceLayer.Repo,
                    YamlContent: check.Draft.ContentText,
                    SourceSha256: check.Draft.ContentSha256,
                    RootDirectory: null,
                    FilePath: null,
                    IsReadOnly: true);
                return new WorkflowRecipeDraftResolution(Approved: true, Document: approvedDoc);
            }

            if (allowUnapprovedDrafts)
            {
                WorkflowDraftAssetRecord? pending = draftService.GetDraft(draftId);
                if (pending is not null && pending.AssetKind == WorkflowDraftAssetKind.Brick)
                {
                    warnings.Add(new WorkflowDiagnostic(
                        "DRY_RUN_UNAPPROVED_DRAFT",
                        $"草稿 '{draftId}' 当前状态为 {pending.ApprovalStatus}，已按 --allow-unapproved-drafts 放行只读预检；正式建单前仍须经独立审批。",
                        IsWarning: true));
                    WorkflowSourceDocument pendingDoc = new(
                        CanonicalRef: $"draft:{pending.DraftId}",
                        BareId: pending.BareId,
                        Layer: WorkflowSourceLayer.Repo,
                        YamlContent: pending.ContentText,
                        SourceSha256: pending.ContentSha256,
                        RootDirectory: null,
                        FilePath: null,
                        IsReadOnly: true);
                    return new WorkflowRecipeDraftResolution(Approved: true, Document: pendingDoc);
                }
            }

            return new WorkflowRecipeDraftResolution(
                Approved: false,
                Document: null,
                ErrorCode: check.ErrorCode ?? "DRAFT_BRICK_UNAPPROVED",
                ErrorMessage: check.Reason ?? $"草稿 '{draftId}' 尚未获批试用或指纹不匹配。");
        }
    }

    public object PreviewGraph(
        string? yamlContent,
        string? workflowId,
        string? rawLayer,
        BoardRepositoryContext? ctx)
    {
        WorkflowCompileResult compileResult = CompileWorkflow(yamlContent, workflowId, rawLayer, ctx);
        WorkflowGraphPreview? preview = compileResult.Graph?.BuildPreview();
        return new
        {
            valid = compileResult.Succeeded,
            hasCommandVerify = compileResult.Graph?.HasCommandVerify ?? false,
            hasCheckPresetVerify = compileResult.Graph?.HasCheckPresetVerify ?? false,
            diagnostics = compileResult.Diagnostics,
            mermaid = preview?.Mermaid,
            graph = preview
        };
    }

    public async Task<object> SaveWorkflowAsync(
        string workflowId,
        string yamlContent,
        string? rawScope,
        long? taskId,
        string? repoSelector,
        bool rejectCommandVerify,
        CancellationToken cancellationToken = default,
        string? expectedSourceSha256 = null)
    {
        if (string.IsNullOrWhiteSpace(workflowId))
        {
            throw new ArgumentException("缺少必填字符串参数：workflowId");
        }

        if (string.IsNullOrWhiteSpace(yamlContent))
        {
            throw new ArgumentException("缺少必填字符串参数：yamlContent");
        }

        if (!WorkflowLibraryStore.TryParseWorkflowRef(
                workflowId,
                out WorkflowSourceLayer? explicitLayer,
                out string bareId,
                out string? parseError))
        {
            throw new ArgumentException(parseError ?? $"无效的工作流 ID：{workflowId}");
        }

        if (explicitLayer == WorkflowSourceLayer.Builtin)
        {
            throw new InvalidOperationException("[BUILTIN_READ_ONLY] builtin:* 为只读内置工作流，严禁修改或覆盖。");
        }

        WorkflowSaveScope scope = ParseSaveScope(rawScope, explicitLayer);

        // V4 铁律：只要传入 taskId（无论是否 InPlaceBackup）一律拒绝 scope="repo"！
        if (taskId.HasValue && scope == WorkflowSaveScope.Repo)
        {
            throw new InvalidOperationException(
                "[TASK_REPO_SAVE_FORBIDDEN] 传入 taskId 时严禁使用 scope=\"repo\" 直接写入主仓库，请改用 scope=\"task_worktree\" 写入工单隔离工作区，或使用 scope=\"global\"。");
        }

        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
        string? worktreeRoot = null;

        if (scope == WorkflowSaveScope.Repo)
        {
            ctx ??= _repoManager.ResolveRequiredContext(repoSelector);
        }
        else if (scope == WorkflowSaveScope.TaskWorktree)
        {
            if (!taskId.HasValue)
            {
                throw new ArgumentException("scope=\"task_worktree\" 必须提供 taskId。");
            }

            ctx ??= _repoManager.ResolveRequiredContext(repoSelector);
            TaskDetailSnapshot detail = ctx.BoardService.GetTaskDetail(taskId.Value)
                ?? throw new KeyNotFoundException($"找不到工单 #{taskId.Value}。");

            if (detail.Task.Status is Enum_TaskStatus.Done or Enum_TaskStatus.Cancelled)
            {
                throw new InvalidOperationException($"[WORKSPACE_NOT_ACTIVE] 工单 #{taskId.Value} 已终结（{detail.Task.Status}），不存在活跃工作区。");
            }

            if (string.IsNullOrWhiteSpace(detail.Task.WorktreePath) || !Directory.Exists(detail.Task.WorktreePath))
            {
                throw new InvalidOperationException($"[WORKSPACE_NOT_ACTIVE] 工单 #{taskId.Value} 尚未创建或不存在活跃隔离工作区（Worktree），无法写入 scope=\"task_worktree\"。");
            }

            if (ctx.VcsProvider.Capabilities.UsesInPlaceWorkspace
                && ctx.BoardService.HasActiveInPlaceWorkspaceHolder(taskId.Value, out long holderTaskId))
            {
                throw new InvalidOperationException(
                    $"[WORKSPACE_NOT_ACTIVE] 当前原地工作区正被工单 #{holderTaskId} 持有，工单 #{taskId.Value} 没有活跃工作区写入权限。");
            }

            bool hasActiveWorkspace = await ctx.VcsProvider
                .HasActiveWorkspaceAsync(detail.Task, cancellationToken)
                .ConfigureAwait(false);
            if (!hasActiveWorkspace)
            {
                throw new InvalidOperationException(
                    $"[WORKSPACE_NOT_ACTIVE] 工单 #{taskId.Value} 当前未持有有效活跃隔离工作区，无法写入 scope=\"task_worktree\"。");
            }

            string targetRelativePath = $"{WorkflowLibraryStore.RepoRelativeWorkflowsDir}/{bareId}.yaml";
            ScopeEvaluationResult scopeCheck = ctx.GovernanceService.CheckPathsPreview(taskId.Value, [targetRelativePath]);
            if (scopeCheck.IsViolation)
            {
                throw new InvalidOperationException(
                    $"[SCOPE_VIOLATION] 目标路径 '{targetRelativePath}' 超出工单 #{taskId.Value} 批准修改范围（AllowedScopes）或命中黑名单（ExcludedScopes），请先执行 `agentboard scope expand {taskId.Value} --paths \"...\"` 申请扩范围。");
            }

            worktreeRoot = detail.Task.WorktreePath;
        }

        WorkflowLibraryStore library = _sessionLocalService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
        if (!string.IsNullOrWhiteSpace(expectedSourceSha256))
        {
            WorkflowSourceLayer targetLayer = scope == WorkflowSaveScope.Global
                ? WorkflowSourceLayer.Global
                : WorkflowSourceLayer.Repo;
            if (explicitLayer.HasValue && explicitLayer.Value != targetLayer)
            {
                throw new InvalidOperationException(
                    $"[SCOPE_PREFIX_MISMATCH] 显式前缀 '{explicitLayer.Value}' 与保存范围 '{scope}' 不匹配。");
            }

            string? targetRoot = scope switch
            {
                WorkflowSaveScope.Global => library.GlobalWorkflowsRoot,
                WorkflowSaveScope.Repo => library.RepoWorkflowsRoot,
                WorkflowSaveScope.TaskWorktree => string.IsNullOrWhiteSpace(worktreeRoot)
                    ? null
                    : Path.Combine(Path.GetFullPath(worktreeRoot), ".agentboard", "workflows"),
                _ => null
            };

            WorkflowCompileResult precheck = library.ValidateYaml(yamlContent, bareId, targetLayer, targetRoot);
            if (!precheck.Succeeded || precheck.Graph is null)
            {
                throw new InvalidOperationException(FormatDiagnostics(precheck.Diagnostics));
            }

            if (rejectCommandVerify && precheck.Graph.HasCommandVerify)
            {
                throw new InvalidOperationException(
                    "[COMMAND_VERIFY_SAVE_FORBIDDEN] 当前保存策略禁止写入包含 verify(mode: command) 的工作流定义。");
            }

            WorkflowLibraryStore checkStore = scope == WorkflowSaveScope.TaskWorktree
                ? new WorkflowLibraryStore(library.GlobalWorkflowsRoot, worktreeRoot)
                : library;
            string targetRef = $"{(targetLayer == WorkflowSourceLayer.Global ? "global" : "repo")}:{bareId}";
            if (checkStore.TryGet(targetRef, out WorkflowSourceDocument? existingDoc, out _)
                && existingDoc is not null)
            {
                string expected = expectedSourceSha256.Trim();
                if (!string.Equals(existingDoc.SourceSha256, expected, StringComparison.OrdinalIgnoreCase))
                {
                    throw new WorkflowConflictException(
                        expected,
                        existingDoc.SourceSha256,
                        $"工作流 '{targetRef}' 已被并发修改（当前 SHA-256：{existingDoc.SourceSha256}，预期：{expected}），请刷新后重试。");
                }
            }
        }

        WorkflowSaveResult saveResult = library.Save(
            workflowId,
            yamlContent,
            scope,
            new WorkflowSaveOptions
            {
                RejectCommandVerify = rejectCommandVerify,
                WorktreeRoot = worktreeRoot
            });

        if (!saveResult.Succeeded || saveResult.Document is null)
        {
            throw new InvalidOperationException(FormatDiagnostics(saveResult.Diagnostics));
        }

        _repoManager.Notifier.NotifyChanged($"workflow_saved:{saveResult.Document.CanonicalRef}");

        return new
        {
            saved = true,
            scope,
            canonicalRef = saveResult.Document.CanonicalRef,
            bareId = saveResult.Document.BareId,
            layer = saveResult.Document.Layer,
            filePath = saveResult.Document.FilePath,
            sourceSha256 = saveResult.Document.SourceSha256,
            hasCommandVerify = saveResult.CompiledGraph?.HasCommandVerify ?? false,
            hasCheckPresetVerify = saveResult.CompiledGraph?.HasCheckPresetVerify ?? false,
            diagnostics = saveResult.Diagnostics
        };
    }

    public object DeleteWorkflow(
        string workflowId,
        string? rawLayer,
        long? taskId,
        string? repoSelector)
    {
        if (string.IsNullOrWhiteSpace(workflowId))
        {
            throw new ArgumentException("缺少必填字符串参数：workflowId");
        }

        if (!WorkflowLibraryStore.TryParseWorkflowRef(
                workflowId,
                out WorkflowSourceLayer? explicitLayer,
                out _,
                out string? parseError))
        {
            throw new ArgumentException(parseError ?? $"无效的工作流 ID：{workflowId}");
        }

        WorkflowSourceLayer targetLayer = ParseSourceLayerOptional(rawLayer)
            ?? explicitLayer
            ?? WorkflowSourceLayer.Global;

        if (targetLayer == WorkflowSourceLayer.Builtin || explicitLayer == WorkflowSourceLayer.Builtin)
        {
            throw new InvalidOperationException("[BUILTIN_READ_ONLY] builtin:* 为只读内置工作流，严禁删除。");
        }

        if (taskId.HasValue && targetLayer == WorkflowSourceLayer.Repo)
        {
            throw new InvalidOperationException("[TASK_REPO_DELETE_FORBIDDEN] 传入 taskId 时严禁删除主仓库工作流定义。");
        }

        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
        if (targetLayer == WorkflowSourceLayer.Repo)
        {
            ctx ??= _repoManager.ResolveRequiredContext(repoSelector);
        }

        WorkflowLibraryStore library = _sessionLocalService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
        if (!library.Delete(workflowId, targetLayer, out string? error))
        {
            throw new InvalidOperationException(error ?? $"删除工作流 '{workflowId}' 失败。");
        }

        _repoManager.Notifier.NotifyChanged($"workflow_deleted:{workflowId}");
        return new
        {
            deleted = true,
            workflowId,
            layer = targetLayer
        };
    }

    public object ListSkills(
        string? rawLayer,
        bool includeShadowed,
        string? tag,
        string? repoSelector)
    {
        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
        return ListSkills(rawLayer, includeShadowed, tag, ctx);
    }

    public object ListSkills(
        string? rawLayer,
        bool includeShadowed,
        string? tag,
        BoardRepositoryContext? ctx)
    {
        WorkflowSkillLayer? layerFilter = ParseSkillLayerOptional(rawLayer);
        WorkflowSkillStore skillStore = _sessionLocalService.CreateSkillStore(ctx?.Config.RepositoryRoot);
        IReadOnlyList<WorkflowSkillSummary> skills = skillStore.List(layerFilter, includeShadowed, tag);
        return new
        {
            repoId = ctx?.RepoId,
            hasRepoLibrary = ctx is not null,
            globalSkillsRoot = skillStore.GlobalSkillsRoot,
            repoSkillsRoot = skillStore.RepoSkillsRoot,
            skills
        };
    }

    public WorkflowSchemaDescription DescribeSchema(string? repoSelector)
    {
        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
        return DescribeSchema(ctx);
    }

    public WorkflowSchemaDescription DescribeSchema(BoardRepositoryContext? ctx)
    {
        WorkflowLibraryStore library = _sessionLocalService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
        AgentBoard.Core.Configuration.UserModelTiersConfig tiersConfig = ctx?.Config.UserModelTiers
            ?? _repoManager.UserConfigStore.Load().ModelTiers;
        Dictionary<string, WorkflowSchemaModelTier> tiers = new(StringComparer.Ordinal)
        {
            ["lite"] = new WorkflowSchemaModelTier(
                string.IsNullOrWhiteSpace(tiersConfig.Lite.AdapterName) ? null : tiersConfig.Lite.AdapterName,
                string.IsNullOrWhiteSpace(tiersConfig.Lite.Model) ? null : tiersConfig.Lite.Model),
            ["flash"] = new WorkflowSchemaModelTier(
                string.IsNullOrWhiteSpace(tiersConfig.Flash.AdapterName) ? null : tiersConfig.Flash.AdapterName,
                string.IsNullOrWhiteSpace(tiersConfig.Flash.Model) ? null : tiersConfig.Flash.Model),
            ["pro"] = new WorkflowSchemaModelTier(
                string.IsNullOrWhiteSpace(tiersConfig.Pro.AdapterName) ? null : tiersConfig.Pro.AdapterName,
                string.IsNullOrWhiteSpace(tiersConfig.Pro.Model) ? null : tiersConfig.Pro.Model)
        };

        List<string> availableAdapters = _repoManager.AdapterRegistry
            .GetAll()
            .Where(a => a.IsAvailable)
            .Select(a => a.Name)
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .OrderBy(n => n, StringComparer.OrdinalIgnoreCase)
            .ToList();

        List<string> verifyPresets = [];
        List<WorkflowSchemaCheckPreset> checkPresets = [];
        if (ctx is not null)
        {
            verifyPresets = ctx.Config.VerifyPresets.Keys
                .OrderBy(k => k, StringComparer.OrdinalIgnoreCase)
                .ToList();
            if (!verifyPresets.Contains("default", StringComparer.OrdinalIgnoreCase)
                && ctx.Config.VerifyCommands.Count > 0)
            {
                verifyPresets.Insert(0, "default");
            }

            checkPresets = ctx.Config.CheckPresets
                .OrderBy(kv => kv.Key, StringComparer.OrdinalIgnoreCase)
                .Select(kv => new WorkflowSchemaCheckPreset(
                    kv.Key,
                    string.IsNullOrWhiteSpace(kv.Value.Description) ? null : kv.Value.Description.Trim(),
                    kv.Value.TimeoutSeconds))
                .ToList();
        }

        return WorkflowSchemaDescriber.Describe(new WorkflowSchemaContext
        {
            Library = library,
            SkillStore = library.SkillStore,
            RepoId = ctx?.RepoId,
            ModelTiers = tiers,
            AvailableAdapters = availableAdapters,
            VerifyPresets = verifyPresets,
            CheckPresets = checkPresets
        });
    }

    public WorkflowSimulationResult SimulateWorkflow(
        string? workflowId,
        string? yamlContent,
        string? rawLayer,
        string? rawCarrier,
        IReadOnlyDictionary<string, string>? inputs,
        IReadOnlyDictionary<string, IReadOnlyList<WorkflowScriptedOutcome>>? scriptedOutcomes,
        string? repoSelector)
    {
        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
        return SimulateWorkflow(workflowId, yamlContent, rawLayer, rawCarrier, inputs, scriptedOutcomes, ctx);
    }

    public WorkflowSimulationResult SimulateWorkflow(
        string? workflowId,
        string? yamlContent,
        string? rawLayer,
        string? rawCarrier,
        IReadOnlyDictionary<string, string>? inputs,
        IReadOnlyDictionary<string, IReadOnlyList<WorkflowScriptedOutcome>>? scriptedOutcomes,
        BoardRepositoryContext? ctx)
    {
        WorkflowCarrierKind carrier = ParseCarrierKindOptional(rawCarrier)
            ?? (ctx is not null ? WorkflowCarrierKind.TaskBound : WorkflowCarrierKind.SessionLocal);

        WorkflowLibraryStore library = _sessionLocalService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
        WorkflowCompileResult compileResult;
        if (!string.IsNullOrWhiteSpace(yamlContent))
        {
            string bareId = "inline";
            WorkflowSourceLayer targetLayer = ParseSourceLayerOptional(rawLayer) ?? WorkflowSourceLayer.Global;
            if (!string.IsNullOrWhiteSpace(workflowId))
            {
                if (!WorkflowLibraryStore.TryParseWorkflowRef(
                        workflowId,
                        out WorkflowSourceLayer? explicitLayer,
                        out string parsedBareId,
                        out string? parseError))
                {
                    return new WorkflowSimulationResult(
                        Succeeded: false,
                        WorkflowId: workflowId,
                        WorkflowName: workflowId,
                        CarrierKind: carrier,
                        FinalStatus: null,
                        OutcomeSummary: null,
                        TotalStepsExecuted: 0,
                        MaxTotalStepsTriggered: false,
                        LoopTriggers: [],
                        Steps: [],
                        ResolvedRouting: [],
                        GovernancePrecheck: [],
                        Diagnostics: [new WorkflowDiagnostic("INVALID_WORKFLOW_ID", parseError ?? "无效的工作流 ID。")]);
                }

                bareId = parsedBareId;
                if (explicitLayer.HasValue)
                {
                    targetLayer = explicitLayer.Value;
                }
            }

            compileResult = library.ValidateYaml(yamlContent, bareId, targetLayer);
        }
        else if (!string.IsNullOrWhiteSpace(workflowId))
        {
            compileResult = library.LoadAndCompile(workflowId.Trim());
        }
        else
        {
            throw new ArgumentException("simulate 需要提供 workflowId 或 yamlContent。");
        }

        if (!compileResult.Succeeded || compileResult.Graph is null)
        {
            return new WorkflowSimulationResult(
                Succeeded: false,
                WorkflowId: workflowId ?? "inline",
                WorkflowName: workflowId ?? "inline",
                CarrierKind: carrier,
                FinalStatus: null,
                OutcomeSummary: null,
                TotalStepsExecuted: 0,
                MaxTotalStepsTriggered: false,
                LoopTriggers: [],
                Steps: [],
                ResolvedRouting: [],
                GovernancePrecheck: [],
                Diagnostics: compileResult.Diagnostics);
        }

        CompiledWorkflowGraph graph = compileResult.Graph;
        Func<CompiledWorkflowStep, string?, string?, WorkflowSimulatedRouting>? routingResolver = ctx is not null
            ? (step, adapter, model) => ctx.WorkflowCoordinator.ResolveSimulatedRouting(step, adapter, model)
            : null;
        IReadOnlyList<WorkflowDiagnostic>? extraPrecheck = ctx is not null && carrier == WorkflowCarrierKind.TaskBound
            ? ctx.WorkflowCoordinator.BuildSimulationGovernancePrecheck(graph, inputs)
            : null;

        return WorkflowSimulator.Simulate(new WorkflowSimulationRequest
        {
            Graph = graph,
            CarrierKind = carrier,
            Inputs = inputs,
            ScriptedOutcomes = scriptedOutcomes,
            StepRoutingResolver = routingResolver,
            AdditionalGovernancePrecheck = extraPrecheck,
            SkillResolver = library.SkillStore
        });
    }

    public object EvaluateLessonLifecycle(
        string? repoSelector,
        RepoLessonLifecycleOptions? options = null)
    {
        BoardRepositoryContext ctx = _repoManager.ResolveRequiredContext(repoSelector);
        RepoLessonLifecycleReport report = ctx.KnowledgeService.EvaluateLessonLifecycle(options);
        return new
        {
            repoId = ctx.RepoId,
            report
        };
    }

    public object UpdateLessonLifecycle(
        long lessonId,
        string status,
        string? promotedRef,
        string? repoSelector)
    {
        BoardRepositoryContext ctx = _repoManager.ResolveRequiredContext(repoSelector);
        RepoLessonUsageStats stats = ctx.KnowledgeService.UpdateLessonLifecycle(lessonId, status, promotedRef);
        return new
        {
            repoId = ctx.RepoId,
            updated = true,
            stats
        };
    }

    public WorkflowAnalyticsResult GetAnalytics(
        string? workflowId,
        int limit,
        string? carrier,
        string? repoSelector,
        string? runId = null,
        bool includeRounds = false,
        bool includeLessonLifecycle = false)
    {
        string? normalizedRunId = string.IsNullOrWhiteSpace(runId) ? null : runId.Trim();
        if (normalizedRunId is not null)
        {
            return GetSingleRunAnalytics(normalizedRunId, workflowId, carrier, repoSelector, includeRounds, includeLessonLifecycle);
        }

        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
        return GetAnalytics(workflowId, limit, carrier, ctx, includeRounds, includeLessonLifecycle);
    }

    public WorkflowAnalyticsResult GetAnalytics(
        string? workflowId,
        int limit,
        string? carrier,
        BoardRepositoryContext? ctx,
        bool includeRounds = false,
        bool includeLessonLifecycle = false)
    {
        int clampedLimit = Math.Clamp(limit <= 0 ? 50 : limit, 1, 500);
        string normalizedCarrier = (carrier ?? "all").Trim().ToLowerInvariant();
        bool includeTaskBound = normalizedCarrier is "all" or "task_bound" or "taskbound";
        bool includeSessionLocal = normalizedCarrier is "all" or "session_local" or "sessionlocal";
        if (!includeTaskBound && !includeSessionLocal)
        {
            throw new ArgumentException($"无效的 carrier 参数：{carrier}（允许值：all / task_bound / session_local）。");
        }

        List<WorkflowRunAnalyticsInput> combined = [];
        string? normalizedFilter = string.IsNullOrWhiteSpace(workflowId) ? null : workflowId.Trim();

        if (includeTaskBound && ctx is not null)
        {
            int fetchLimit = normalizedFilter is null ? clampedLimit : Math.Min(1000, clampedLimit * 4);
            IReadOnlyList<WorkflowRunRecord> taskRuns = ctx.WorkflowCoordinator.ListRuns(
                status: null,
                activeOnly: false,
                limit: fetchLimit,
                offset: 0);
            foreach (WorkflowRunRecord run in taskRuns)
            {
                if (normalizedFilter is not null
                    && !WorkflowAnalyticsAggregator.MatchesWorkflowFilter(run.WorkflowId, normalizedFilter))
                {
                    continue;
                }

                IReadOnlyList<WorkflowStepExecutionRecord> executions = ctx.WorkflowRunRepository.GetStepExecutions(run.RunId);
                combined.Add(new WorkflowRunAnalyticsInput(run, executions));
            }
        }

        if (includeSessionLocal)
        {
            combined.AddRange(_sessionLocalService.CollectAnalyticsInputs(normalizedFilter, clampedLimit));
        }

        List<WorkflowRunAnalyticsInput> ordered = combined
            .OrderByDescending(i => i.Run.CreatedAtUtc)
            .Take(clampedLimit)
            .ToList();

        WorkflowAnalyticsResult aggregated = WorkflowAnalyticsAggregator.Aggregate(
            ordered,
            workflowIdFilter: normalizedFilter,
            runIdFilter: null,
            includeRounds: includeRounds);

        if (includeLessonLifecycle && ctx is not null)
        {
            RepoLessonLifecycleReport lifecycle = ctx.KnowledgeService.EvaluateLessonLifecycle(
                new RepoLessonLifecycleOptions { PersistStatusTransitions = false });
            return aggregated with { LessonLifecycle = lifecycle };
        }

        return aggregated;
    }

    public WorkflowTraceResult ExportTrace(
        long? taskId,
        string? runId,
        int? budgetBytes,
        string? repoSelector)
    {
        string? normalizedRunId = string.IsNullOrWhiteSpace(runId) ? null : runId.Trim();
        if (!taskId.HasValue && normalizedRunId is null)
        {
            throw new ArgumentException("export_trace 需要提供 taskId 或 runId。");
        }

        int resolvedBudget = budgetBytes ?? WorkflowTraceExporter.DefaultBudgetBytes;

        if (normalizedRunId is not null)
        {
            if (normalizedRunId.StartsWith(SessionLocalWorkflowService.SessionLocalRunIdPrefix, StringComparison.Ordinal))
            {
                if (taskId.HasValue)
                {
                    throw new ArgumentException($"session_local 运行 '{normalizedRunId}' 不绑定工单，不能同时指定 taskId=#{taskId.Value}。");
                }

                SessionLocalWorkflowRunSnapshot snapshot = _sessionLocalService.GetRunSnapshotRequired(normalizedRunId);
                return WorkflowTraceExporter.Export(new WorkflowTraceExportInput
                {
                    RepoId = snapshot.Run.RepoId,
                    WorkflowRun = snapshot.Run,
                    StepExecutions = snapshot.Executions,
                    BudgetBytes = resolvedBudget
                });
            }

            if (normalizedRunId.StartsWith(TaskBoundRunIdPrefix, StringComparison.Ordinal))
            {
                BoardRepositoryContext runCtx = ResolveTaskBoundContext(normalizedRunId, repoSelector);
                WorkflowTaskRunSnapshot snapshot = runCtx.WorkflowCoordinator.GetRunSnapshot(normalizedRunId)
                    ?? throw new KeyNotFoundException($"找不到 task_bound 工作流运行 '{normalizedRunId}'。");

                if (taskId.HasValue && snapshot.Run.TaskId != taskId.Value)
                {
                    throw new ArgumentException($"工作流运行 '{normalizedRunId}' 属于工单 #{snapshot.Run.TaskId}，与指定的 taskId=#{taskId.Value} 不一致。");
                }

                long? resolvedTaskId = taskId ?? snapshot.Run.TaskId;
                TaskDetailSnapshot? detail = resolvedTaskId.HasValue ? runCtx.BoardService.GetTaskDetail(resolvedTaskId.Value) : null;
                TaskGovernanceDetail? gov = resolvedTaskId.HasValue && detail is not null
                    ? runCtx.GovernanceService.GetGovernanceDetail(resolvedTaskId.Value)
                    : null;
                IReadOnlyList<TestRunSpan> testSpans = resolvedTaskId.HasValue
                    ? runCtx.TimelineRepository.GetAllTestRunSpans().Where(s => s.TaskId == resolvedTaskId.Value).ToList()
                    : [];

                return WorkflowTraceExporter.Export(new WorkflowTraceExportInput
                {
                    RepoId = runCtx.RepoId,
                    TaskDetail = detail,
                    Governance = gov,
                    TestRunSpans = testSpans,
                    WorkflowRun = snapshot.Run,
                    StepExecutions = snapshot.Executions,
                    BudgetBytes = resolvedBudget
                });
            }

            throw new ArgumentException($"无效的工作流运行 ID '{normalizedRunId}'：须以 '{SessionLocalWorkflowService.SessionLocalRunIdPrefix}' 或 '{TaskBoundRunIdPrefix}' 开头。");
        }

        BoardRepositoryContext taskCtx = _repoManager.ResolveRequiredContext(repoSelector);
        TaskDetailSnapshot taskDetail = taskCtx.BoardService.GetTaskDetail(taskId!.Value)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId.Value}。");
        TaskGovernanceDetail taskGov = taskCtx.GovernanceService.GetGovernanceDetail(taskId.Value);
        IReadOnlyList<TestRunSpan> taskTestSpans = taskCtx.TimelineRepository
            .GetAllTestRunSpans()
            .Where(s => s.TaskId == taskId.Value)
            .ToList();

        WorkflowRunRecord? linkedRun = !string.IsNullOrWhiteSpace(taskDetail.Task.WorkflowRunId)
            ? taskCtx.WorkflowRunRepository.GetRun(taskDetail.Task.WorkflowRunId)
            : taskCtx.WorkflowRunRepository.GetLatestRunByTaskId(taskId.Value);
        IReadOnlyList<WorkflowStepExecutionRecord> stepExecutions = linkedRun is not null
            ? taskCtx.WorkflowRunRepository.GetStepExecutions(linkedRun.RunId)
            : [];

        return WorkflowTraceExporter.Export(new WorkflowTraceExportInput
        {
            RepoId = taskCtx.RepoId,
            TaskDetail = taskDetail,
            Governance = taskGov,
            TestRunSpans = taskTestSpans,
            WorkflowRun = linkedRun,
            StepExecutions = stepExecutions,
            BudgetBytes = resolvedBudget
        });
    }

    public BoardRepositoryContext? ResolveOptionalOrThrowIfExplicitMissing(string? repoSelector)
    {
        if (!string.IsNullOrWhiteSpace(repoSelector))
        {
            return _repoManager.TryGetContext(repoSelector)
                ?? throw new NoActiveRepositoryException($"找不到指定仓库 '{repoSelector}'（或该仓库目录不可用）。");
        }

        return _repoManager.TryGetContext(null);
    }

    public BoardRepositoryContext ResolveTaskBoundContext(string runId, string? repoSelector)
    {
        if (!string.IsNullOrWhiteSpace(repoSelector))
        {
            BoardRepositoryContext explicitCtx = _repoManager.TryGetContext(repoSelector)
                ?? throw new NoActiveRepositoryException($"找不到指定仓库 '{repoSelector}'（或该仓库目录不可用）。");
            if (explicitCtx.WorkflowRunRepository.GetRun(runId) is null)
            {
                throw new KeyNotFoundException($"在指定仓库 '{explicitCtx.RepoId}' 中找不到 task_bound 工作流运行 '{runId}'。");
            }

            return explicitCtx;
        }

        BoardRepositoryContext? ownerCtx = _repoManager.FindContextOwningWorkflowRun(runId);
        if (ownerCtx is null)
        {
            throw new KeyNotFoundException($"找不到 task_bound 工作流运行 '{runId}'（已跨全部仓库反查）。");
        }

        return ownerCtx;
    }

    public static (List<WorkflowDiagnostic> Diagnostics, bool Compatible) EvaluateSessionLocalDiagnostics(WorkflowCompileResult compileResult)
    {
        List<WorkflowDiagnostic> sessionLocalDiagnostics = [];
        if (compileResult.Succeeded && compileResult.Graph is not null)
        {
            if (compileResult.Graph.HasCommandVerify)
            {
                sessionLocalDiagnostics.Add(new WorkflowDiagnostic(
                    "SESSION_LOCAL_COMMAND_VERIFY_UNSUPPORTED",
                    "包含 verify(mode: command) 的工作流不支持在 session_local 模式运行。"));
            }

            if (compileResult.Graph.HasParallel)
            {
                sessionLocalDiagnostics.Add(new WorkflowDiagnostic(
                    "SESSION_LOCAL_PARALLEL_DEGRADED",
                    "包含 kind: parallel 步骤的工作流在 session_local 模式下将降级为同会话多 Token 串行分支推进（无法跨会话并发）。",
                    IsWarning: true));
            }

            sessionLocalDiagnostics.AddRange(
                WorkflowGuardEvaluator.ValidateCarrierCompatibility(compileResult.Graph, WorkflowCarrierKind.SessionLocal));
        }

        bool sessionLocalCompatible = compileResult.Succeeded
            && compileResult.Graph is not null
            && !sessionLocalDiagnostics.Any(d => !d.IsWarning);

        return (sessionLocalDiagnostics, sessionLocalCompatible);
    }

    public static bool ShouldSuppressStepToken(WorkflowRunRecord run, CompiledWorkflowStep? currentStep = null)
    {
        if (run.IsTerminal
            || run.Status is WorkflowRunStatus.WaitingApproval or WorkflowRunStatus.WaitingVerify or WorkflowRunStatus.WaitingMerge)
        {
            return true;
        }

        CompiledWorkflowStep? resolvedStep = currentStep;
        if (resolvedStep is null && !string.IsNullOrWhiteSpace(run.CurrentStepId) && !string.IsNullOrWhiteSpace(run.CompiledGraphJson))
        {
            try
            {
                CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
                resolvedStep = graph.FindStep(run.CurrentStepId);
            }
            catch
            {
                // Ignore deserialization error for summary sanitization; treat non-AI conservatively only when known.
            }
        }

        if (resolvedStep is not null
            && resolvedStep.Kind is WorkflowStepKind.Approval or WorkflowStepKind.Verify or WorkflowStepKind.Deliver or WorkflowStepKind.Publish or WorkflowStepKind.Parallel)
        {
            return true;
        }

        return false;
    }

    public static object BuildSanitizedRunSummary(WorkflowRunRecord run) => BuildSanitizedRunSummary(run, currentStep: null);

    public static object BuildSanitizedRunSummary(WorkflowRunRecord run, CompiledWorkflowStep? currentStep)
    {
        bool waitingApproval = run.Status == WorkflowRunStatus.WaitingApproval;
        bool suppressToken = ShouldSuppressStepToken(run, currentStep);
        List<WorkflowSpliceHistoryEntry>? spliceHistory = null;
        if (!string.IsNullOrWhiteSpace(run.SpliceHistoryJson))
        {
            try
            {
                spliceHistory = JsonSerializer.Deserialize<List<WorkflowSpliceHistoryEntry>>(
                    run.SpliceHistoryJson,
                    BoardJsonOptions.McpCompact);
            }
            catch (JsonException)
            {
                spliceHistory = null;
            }
        }

        return new
        {
            runId = run.RunId,
            carrierKind = run.CarrierKind,
            taskId = run.TaskId,
            repoId = run.RepoId,
            parentRunId = run.ParentRunId,
            rootRunId = run.RootRunId,
            delegationDepth = run.DelegationDepth,
            allocatedMaxTokens = run.AllocatedMaxTokens,
            allocatedMaxCostUsd = run.AllocatedMaxCostUsd,
            effectiveDispatchMode = run.EffectiveDispatchMode,
            isolationGuarantee = run.IsolationGuarantee,
            adapterName = run.AdapterName,
            model = run.Model,
            totalInputTokens = run.TotalInputTokens,
            totalOutputTokens = run.TotalOutputTokens,
            totalCachedTokens = run.TotalCachedTokens,
            totalEstimatedCostUsd = run.TotalEstimatedCostUsd,
            budgetExceededTriggered = run.BudgetExceededTriggered,
            workflowId = run.WorkflowId,
            workflowName = run.WorkflowName,
            workflowSourceSha256 = run.WorkflowSourceSha256,
            graphVersion = Math.Max(1, run.GraphVersion),
            spliceCount = spliceHistory?.Count ?? 0,
            spliceHistory,
            status = run.Status,
            isTerminal = run.IsTerminal,
            waitingApproval,
            currentStepId = run.CurrentStepId,
            currentExecutionId = run.CurrentExecutionId,
            activeSubflowDomainId = run.ActiveSubflowDomainId,
            currentStepToken = suppressToken ? null : run.CurrentStepToken,
            totalStepsExecuted = run.TotalStepsExecuted,
            stepGlobalAttempts = run.StepGlobalAttempts,
            loopDomainIterations = run.LoopDomainIterations,
            storageDirPath = run.StorageDirPath,
            outcomeSummary = run.OutcomeSummary,
            lastError = run.LastError,
            createdAtUtc = run.CreatedAtUtc,
            updatedAtUtc = run.UpdatedAtUtc,
            completedAtUtc = run.CompletedAtUtc
        };
    }

    public static object BuildSanitizedExecutionSummary(WorkflowStepExecutionRecord exec)
    {
        return new
        {
            executionId = exec.ExecutionId,
            sequence = exec.Sequence,
            stepId = exec.StepId,
            stepKind = exec.StepKind,
            subflowInstanceId = exec.SubflowInstanceId,
            subflowDomainId = exec.SubflowDomainId,
            globalAttempt = exec.GlobalAttempt,
            loopIteration = exec.LoopIteration,
            status = exec.Status,
            adapterName = exec.AdapterName,
            model = exec.Model,
            verdict = exec.Verdict,
            nextStepId = exec.NextStepId,
            transitionEdgeKind = exec.TransitionEdgeKind,
            summary = exec.Output?.Summary,
            artifactPath = exec.Output?.ArtifactPath,
            advanceRejectionCount = exec.AdvanceRejectionCount,
            reworkCauseKind = exec.ReworkCauseKind,
            reworkCauseConfidence = exec.ReworkCauseConfidence,
            reworkCauseNote = exec.ReworkCauseNote,
            error = exec.Error,
            inputTokens = exec.InputTokens,
            outputTokens = exec.OutputTokens,
            cachedTokens = exec.CachedTokens,
            estimatedCostUsd = exec.EstimatedCostUsd,
            usageSource = exec.UsageSource,
            startedAtUtc = exec.StartedAtUtc,
            endedAtUtc = exec.EndedAtUtc
        };
    }

    public static object BuildSanitizedCurrentPromptPayload(SessionLocalWorkflowRunSnapshot snapshot)
    {
        WorkflowRunRecord run = snapshot.Run;
        bool waitingApproval = run.Status == WorkflowRunStatus.WaitingApproval;
        CompiledWorkflowStep? currentStep = !run.IsTerminal && !string.IsNullOrWhiteSpace(run.CurrentStepId)
            ? snapshot.Graph.FindStep(run.CurrentStepId)
            : null;
        bool suppressToken = ShouldSuppressStepToken(run, currentStep);
        ComposedWorkflowStepPrompt? prompt = snapshot.CurrentPrompt;

        return new
        {
            runId = run.RunId,
            workflowId = run.WorkflowId,
            workflowName = run.WorkflowName,
            status = run.Status,
            isTerminal = run.IsTerminal,
            waitingApproval,
            storageDirPath = run.StorageDirPath,
            stepId = currentStep?.Id,
            stepTitle = prompt?.StepTitle,
            stepKind = currentStep?.Kind,
            globalAttempt = prompt?.GlobalAttempt,
            loopIteration = prompt?.LoopIteration,
            stepToken = suppressToken ? null : run.CurrentStepToken,
            effectiveSessionMode = prompt?.EffectiveSessionMode,
            appliedSessionLocalFallback = prompt?.AppliedSessionLocalFallback,
            prompt = prompt?.RenderedPrompt,
            fullPrompt = waitingApproval
                ? "当前步骤正在等待人工审批（Approval），AI 不可直接推进；请等待用户在看板或 HTTP 审批接口完成审批。"
                : suppressToken && currentStep?.Kind != WorkflowStepKind.Parallel
                    ? $"当前步骤（{currentStep?.Kind}）由服务端托管执行，AI 不可直接推进。"
                    : prompt?.FullPrompt,
            outputs = prompt?.RenderedOutputs,
            artifactPaths = prompt?.RenderedArtifactPaths,
            branches = currentStep?.Kind == WorkflowStepKind.Decision
                ? currentStep.Branches.Select(b => new
                {
                    name = b.Name,
                    target = b.Target,
                    role = b.Role,
                    countsTowardLoop = b.EffectiveCountsTowardLoop,
                    description = b.Description
                }).ToList()
                : null,
            outcomeSummary = run.OutcomeSummary,
            lastError = run.LastError
        };
    }

    public static object BuildSanitizedRunSnapshotPayload(SessionLocalWorkflowRunSnapshot snapshot)
    {
        return new
        {
            run = BuildSanitizedRunSummary(snapshot.Run),
            maxTotalSteps = snapshot.Graph.MaxTotalSteps,
            currentPrompt = snapshot.Run.IsTerminal ? null : BuildSanitizedCurrentPromptPayload(snapshot),
            executions = snapshot.Executions.Select(BuildSanitizedExecutionSummary).ToList()
        };
    }

    public static object BuildHttpRunDetailPayload(
        SessionLocalWorkflowRunSnapshot snapshot,
        SessionLocalPendingApproval? pendingApproval,
        string auditSource = "user:http_api")
    {
        return new
        {
            run = BuildSanitizedRunSummary(snapshot.Run),
            maxTotalSteps = snapshot.Graph.MaxTotalSteps,
            currentPrompt = snapshot.Run.IsTerminal ? null : BuildSanitizedCurrentPromptPayload(snapshot),
            pendingApproval = pendingApproval is null ? null : BuildPendingApprovalPayload(pendingApproval, auditSource),
            executions = snapshot.Executions.Select(BuildSanitizedExecutionSummary).ToList()
        };
    }

    public static object BuildSanitizedTaskBoundCurrentPromptPayload(WorkflowTaskRunSnapshot snapshot, string? repoId = null)
    {
        WorkflowRunRecord run = snapshot.Run;
        bool waitingApproval = run.Status == WorkflowRunStatus.WaitingApproval;
        CompiledWorkflowStep? currentStep = !run.IsTerminal && !string.IsNullOrWhiteSpace(run.CurrentStepId)
            ? snapshot.Graph.FindStep(run.CurrentStepId)
            : null;
        bool suppressToken = ShouldSuppressStepToken(run, currentStep);
        ComposedWorkflowStepPrompt? prompt = snapshot.CurrentPrompt;

        return new
        {
            runId = run.RunId,
            taskId = run.TaskId,
            repoId = repoId ?? run.RepoId,
            workflowId = run.WorkflowId,
            workflowName = run.WorkflowName,
            status = run.Status,
            isTerminal = run.IsTerminal,
            waitingApproval,
            storageDirPath = run.StorageDirPath,
            stepId = currentStep?.Id,
            stepTitle = prompt?.StepTitle,
            stepKind = currentStep?.Kind,
            globalAttempt = prompt?.GlobalAttempt,
            loopIteration = prompt?.LoopIteration,
            stepToken = suppressToken ? null : run.CurrentStepToken,
            effectiveSessionMode = prompt?.EffectiveSessionMode,
            prompt = prompt?.RenderedPrompt,
            fullPrompt = waitingApproval
                ? "当前步骤正在等待人工审批（Approval），AI 不可直接推进；请等待用户在看板或 HTTP 审批接口完成审批。"
                : suppressToken
                    ? $"当前步骤（{currentStep?.Kind}）由服务端托管执行，AI 不可直接推进。"
                    : prompt?.FullPrompt,
            outputs = prompt?.RenderedOutputs,
            artifactPaths = prompt?.RenderedArtifactPaths,
            branches = currentStep?.Kind == WorkflowStepKind.Decision
                ? currentStep.Branches.Select(b => new
                {
                    name = b.Name,
                    target = b.Target,
                    role = b.Role,
                    countsTowardLoop = b.EffectiveCountsTowardLoop,
                    description = b.Description
                }).ToList()
                : null,
            outcomeSummary = run.OutcomeSummary,
            lastError = run.LastError
        };
    }

    public static object? BuildEscalationPayload(WorkflowTaskRunSnapshot snapshot)
    {
        WorkflowEscalationSummary? summary = WorkflowRuntimeEngine.DescribeEscalation(
            snapshot.Run,
            snapshot.Graph,
            snapshot.Executions);
        if (summary is null)
        {
            return null;
        }

        return new
        {
            escalatedStepId = summary.EscalatedStepId,
            escalatedStepTitle = summary.EscalatedStepTitle,
            escalatedStepKind = summary.EscalatedStepKind,
            reason = summary.Reason,
            canApproveOverride = summary.CanApproveOverride,
            overrideTargetStepId = summary.OverrideTargetStepId,
            overrideTargetStepTitle = summary.OverrideTargetStepTitle,
            autoApproveApprovalStepId = summary.AutoApproveApprovalStepId,
            finalApproveTargetStepId = summary.FinalApproveTargetStepId,
            finalApproveTargetStepTitle = summary.FinalApproveTargetStepTitle,
            canRemediate = summary.CanRemediate,
            remediateTargetStepId = summary.RemediateTargetStepId,
            remediateTargetStepTitle = summary.RemediateTargetStepTitle,
            artifactPaths = summary.ArtifactPaths,
            storageDirPath = snapshot.Run.StorageDirPath
        };
    }

    public static object BuildSanitizedTaskBoundRunSnapshotPayload(WorkflowTaskRunSnapshot snapshot, string? repoId = null)
    {
        return new
        {
            repoId = repoId ?? snapshot.Run.RepoId,
            run = BuildSanitizedRunSummary(snapshot.Run),
            maxTotalSteps = snapshot.Graph.MaxTotalSteps,
            graphPreview = snapshot.Graph.BuildPreview(),
            currentPrompt = snapshot.Run.IsTerminal ? null : BuildSanitizedTaskBoundCurrentPromptPayload(snapshot, repoId),
            escalation = BuildEscalationPayload(snapshot),
            executions = snapshot.Executions.Select(BuildSanitizedExecutionSummary).ToList()
        };
    }

    public static object BuildHttpTaskBoundRunDetailPayload(
        WorkflowTaskRunSnapshot snapshot,
        WorkflowPendingApprovalSnapshot? pendingApproval,
        string? repoId = null,
        string auditSource = "user:http_api")
    {
        return new
        {
            repoId = repoId ?? snapshot.Run.RepoId,
            run = BuildSanitizedRunSummary(snapshot.Run),
            maxTotalSteps = snapshot.Graph.MaxTotalSteps,
            graphPreview = snapshot.Graph.BuildPreview(),
            currentPrompt = snapshot.Run.IsTerminal ? null : BuildSanitizedTaskBoundCurrentPromptPayload(snapshot, repoId),
            pendingApproval = pendingApproval is null ? null : BuildPendingApprovalPayload(pendingApproval, repoId ?? snapshot.Run.RepoId, auditSource),
            escalation = BuildEscalationPayload(snapshot),
            executions = snapshot.Executions.Select(BuildSanitizedExecutionSummary).ToList()
        };
    }

    public static object BuildSanitizedTaskBoundOperationPayload(WorkflowTaskOperationResult result, string? repoId = null)
    {
        if (result.Run is null || result.Graph is null)
        {
            return new
            {
                succeeded = result.Succeeded,
                bouncedToQueuedForInPlace = result.BouncedToQueuedForInPlace,
                diagnostics = result.Diagnostics
            };
        }

        WorkflowTaskRunSnapshot snapshot = new(
            result.Run,
            result.Graph,
            result.Executions,
            result.CurrentPrompt);

        return new
        {
            succeeded = result.Succeeded,
            repoId = repoId ?? result.Run.RepoId,
            bouncedToQueuedForInPlace = result.BouncedToQueuedForInPlace,
            run = BuildSanitizedRunSummary(result.Run),
            maxTotalSteps = result.Graph.MaxTotalSteps,
            currentPrompt = result.Run.IsTerminal ? null : BuildSanitizedTaskBoundCurrentPromptPayload(snapshot, repoId),
            executions = result.Executions.Select(BuildSanitizedExecutionSummary).ToList(),
            diagnostics = result.Diagnostics
        };
    }

    public static object BuildPendingApprovalPayload(SessionLocalPendingApproval pending, string auditSource)
    {
        return new
        {
            runId = pending.RunId,
            carrierKind = WorkflowCarrierKind.SessionLocal,
            waitingApproval = true,
            workflowId = pending.WorkflowId,
            workflowName = pending.WorkflowName,
            stepId = pending.StepId,
            stepTitle = pending.StepTitle,
            prompt = pending.Prompt,
            artifactPaths = pending.ArtifactPaths,
            storageDirPath = pending.StorageDirPath,
            requireNoteOnReject = pending.RequireNoteOnReject,
            approvalMode = pending.ApprovalMode,
            approvalNonce = pending.ApprovalNonce,
            auditSource,
            createdAtUtc = pending.CreatedAtUtc,
            updatedAtUtc = pending.UpdatedAtUtc
        };
    }

    public static object BuildPendingApprovalPayload(WorkflowPendingApprovalSnapshot pending, string? repoId, string auditSource)
    {
        return new
        {
            runId = pending.RunId,
            carrierKind = WorkflowCarrierKind.TaskBound,
            taskId = pending.TaskId,
            taskRevision = pending.TaskRevision,
            repoId,
            waitingApproval = true,
            workflowId = pending.WorkflowId,
            workflowName = pending.WorkflowName,
            stepId = pending.StepId,
            stepTitle = pending.StepTitle,
            prompt = pending.Prompt,
            artifactPaths = pending.ArtifactPaths,
            storageDirPath = pending.StorageDirPath,
            requireNoteOnReject = pending.RequireNoteOnReject,
            approvalMode = pending.ApprovalMode,
            approvalNonce = pending.ApprovalNonce,
            auditSource,
            createdAtUtc = pending.CreatedAtUtc,
            updatedAtUtc = pending.UpdatedAtUtc
        };
    }

    public static object BuildSanitizedDelegatedCurrentPromptPayload(DelegatedWorkflowRunSnapshot snapshot)
    {
        WorkflowRunRecord run = snapshot.Run;
        bool waitingApproval = run.Status == WorkflowRunStatus.WaitingApproval;
        CompiledWorkflowStep? currentStep = !run.IsTerminal && !string.IsNullOrWhiteSpace(run.CurrentStepId)
            ? snapshot.Graph.FindStep(run.CurrentStepId)
            : null;
        bool suppressToken = ShouldSuppressStepToken(run, currentStep);
        ComposedWorkflowStepPrompt? prompt = snapshot.CurrentPrompt;

        return new
        {
            runId = run.RunId,
            rootRunId = run.RootRunId,
            parentRunId = run.ParentRunId,
            delegationDepth = run.DelegationDepth,
            repoId = run.RepoId,
            workflowId = run.WorkflowId,
            workflowName = run.WorkflowName,
            status = run.Status,
            isTerminal = run.IsTerminal,
            waitingApproval,
            workspacePath = snapshot.WorkspacePath,
            storageDirPath = run.StorageDirPath,
            dirtyWorkspaceWarning = snapshot.DirtyWorkspaceWarning,
            effectiveDispatchMode = run.EffectiveDispatchMode,
            isolationGuarantee = run.IsolationGuarantee,
            stepId = currentStep?.Id,
            stepTitle = prompt?.StepTitle,
            stepKind = currentStep?.Kind,
            globalAttempt = prompt?.GlobalAttempt,
            loopIteration = prompt?.LoopIteration,
            stepToken = suppressToken ? null : run.CurrentStepToken,
            effectiveSessionMode = prompt?.EffectiveSessionMode,
            prompt = prompt?.RenderedPrompt,
            fullPrompt = waitingApproval
                ? "当前步骤正在等待人工审批（Approval），AI 不可直接推进。"
                : suppressToken
                    ? $"当前步骤（{currentStep?.Kind}）由服务端托管执行，AI 不可直接推进。"
                    : prompt?.FullPrompt,
            outputs = prompt?.RenderedOutputs,
            artifactPaths = prompt?.RenderedArtifactPaths,
            outcomeSummary = run.OutcomeSummary,
            lastError = run.LastError
        };
    }

    public const int DECISION_BRIEF_MAX_PREVIEW_BYTES = 16 * 1024;

    public static object? BuildBoundedDecisionBriefPreview(
        string? storageDirPath,
        int maxPreviewBytes = DECISION_BRIEF_MAX_PREVIEW_BYTES)
    {
        if (string.IsNullOrWhiteSpace(storageDirPath) || !Directory.Exists(storageDirPath))
        {
            return null;
        }

        int boundedLimit = Math.Clamp(maxPreviewBytes, 256, 64 * 1024);
        (bool hasMd, string? mdPreview, long? mdBytes, bool mdTruncated) = TryReadBoundedArtifactText(
            storageDirPath,
            "decision-brief.md",
            boundedLimit);
        (bool hasJson, string? jsonPreview, long? jsonBytes, bool jsonTruncated) = TryReadBoundedArtifactText(
            storageDirPath,
            "decision-brief.json",
            boundedLimit);

        if (!hasMd && !hasJson)
        {
            return null;
        }

        JsonElement? parsedJson = null;
        if (hasJson && !jsonTruncated && !string.IsNullOrWhiteSpace(jsonPreview))
        {
            try
            {
                using JsonDocument doc = JsonDocument.Parse(jsonPreview);
                parsedJson = doc.RootElement.Clone();
            }
            catch (JsonException)
            {
                parsedJson = null;
            }
        }

        return new
        {
            hasMarkdown = hasMd,
            hasJson,
            markdownPath = hasMd ? "decision-brief.md" : null,
            jsonPath = hasJson ? "decision-brief.json" : null,
            markdownPreview = mdPreview,
            markdownBytes = mdBytes,
            markdownTruncated = mdTruncated,
            jsonPreview,
            jsonBytes,
            jsonTruncated,
            parsedJson
        };
    }

    private static (bool Exists, string? Preview, long? TotalBytes, bool Truncated) TryReadBoundedArtifactText(
        string storageDirPath,
        string relativeFileName,
        int maxBytes)
    {
        try
        {
            if (!WorkflowLibraryStore.TryResolveSandboxedPath(storageDirPath, relativeFileName, out string? resolvedPath, out _)
                || string.IsNullOrWhiteSpace(resolvedPath))
            {
                return (false, null, null, false);
            }

            if (!File.Exists(resolvedPath))
            {
                return (false, null, null, false);
            }

            if (!WorkflowLibraryStore.EnsureNoSymlinkEscape(storageDirPath, resolvedPath, out _))
            {
                return (false, null, null, false);
            }

            FileInfo info = new(resolvedPath);
            if ((info.Attributes & FileAttributes.ReparsePoint) != 0)
            {
                return (false, null, null, false);
            }

            long totalBytes = info.Length;
            int toRead = (int)Math.Min(totalBytes, maxBytes);
            byte[] buffer = new byte[toRead];
            int totalRead = 0;
            using (FileStream fs = new(resolvedPath, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete))
            {
                while (totalRead < toRead)
                {
                    int read = fs.Read(buffer, totalRead, toRead - totalRead);
                    if (read <= 0)
                    {
                        break;
                    }

                    totalRead += read;
                }
            }

            bool truncated = totalBytes > maxBytes;
            string text = System.Text.Encoding.UTF8.GetString(buffer, 0, totalRead);
            return (true, text, totalBytes, truncated);
        }
        catch
        {
            return (false, null, null, false);
        }
    }

    public static object BuildSanitizedDelegatedRunSnapshotPayload(DelegatedWorkflowRunSnapshot snapshot)
    {
        return new
        {
            runId = snapshot.Run.RunId,
            rootRunId = snapshot.Run.RootRunId,
            parentRunId = snapshot.Run.ParentRunId,
            delegationDepth = snapshot.Run.DelegationDepth,
            repoId = snapshot.Run.RepoId,
            workspacePath = snapshot.WorkspacePath,
            storageDirPath = snapshot.Run.StorageDirPath,
            artifactsDirectory = snapshot.Run.StorageDirPath,
            dirtyWorkspaceWarning = snapshot.DirtyWorkspaceWarning,
            effectiveDispatchMode = snapshot.Run.EffectiveDispatchMode,
            isolationGuarantee = snapshot.Run.IsolationGuarantee,
            run = BuildSanitizedRunSummary(snapshot.Run),
            maxTotalSteps = snapshot.Graph.MaxTotalSteps,
            graphPreview = snapshot.Graph.BuildPreview(),
            decisionBrief = BuildBoundedDecisionBriefPreview(snapshot.Run.StorageDirPath),
            currentPrompt = snapshot.Run.IsTerminal ? null : BuildSanitizedDelegatedCurrentPromptPayload(snapshot),
            executions = snapshot.Executions.Select(BuildSanitizedExecutionSummary).ToList(),
            descendants = snapshot.Descendants.Select(BuildSanitizedRunSummary).ToList()
        };
    }

    public static object BuildSanitizedDelegatedOperationPayload(DelegatedWorkflowOperationResult result)
    {
        if (result.Run is null || result.Graph is null)
        {
            return new
            {
                succeeded = result.Succeeded,
                diagnostics = result.Diagnostics
            };
        }

        DelegatedWorkflowRunSnapshot snapshot = new(
            result.Run,
            result.Graph,
            result.Executions,
            result.CurrentPrompt,
            result.WorkspacePath,
            result.DirtyWorkspaceWarning,
            Descendants: []);

        return new
        {
            succeeded = result.Succeeded,
            runId = result.Run.RunId,
            rootRunId = result.Run.RootRunId,
            parentRunId = result.Run.ParentRunId,
            delegationDepth = result.Run.DelegationDepth,
            repoId = result.Run.RepoId,
            workspacePath = result.WorkspacePath,
            storageDirPath = result.Run.StorageDirPath,
            artifactsDirectory = result.Run.StorageDirPath,
            dirtyWorkspaceWarning = result.DirtyWorkspaceWarning,
            effectiveDispatchMode = result.EffectiveDispatchMode ?? result.Run.EffectiveDispatchMode,
            isolationGuarantee = result.IsolationGuarantee ?? result.Run.IsolationGuarantee,
            cascadeCancelledRunIds = result.CascadeCancelledRunIds,
            run = BuildSanitizedRunSummary(result.Run),
            maxTotalSteps = result.Graph.MaxTotalSteps,
            currentPrompt = result.Run.IsTerminal ? null : BuildSanitizedDelegatedCurrentPromptPayload(snapshot),
            autoAdvancedSteps = result.AutoAdvancedExecutions.Select(BuildSanitizedExecutionSummary).ToList(),
            executions = result.Executions.Select(BuildSanitizedExecutionSummary).ToList(),
            diagnostics = result.Diagnostics
        };
    }

    public static object BuildSanitizedOperationPayload(SessionLocalWorkflowOperationResult result)
    {
        if (result.Run is null || result.Graph is null)
        {
            return new
            {
                succeeded = result.Succeeded,
                diagnostics = result.Diagnostics
            };
        }

        SessionLocalWorkflowRunSnapshot snapshot = new(
            result.Run,
            result.Graph,
            result.Executions,
            result.CurrentPrompt);

        return new
        {
            succeeded = result.Succeeded,
            run = BuildSanitizedRunSummary(result.Run),
            maxTotalSteps = result.Graph.MaxTotalSteps,
            currentPrompt = result.Run.IsTerminal ? null : BuildSanitizedCurrentPromptPayload(snapshot),
            autoAdvancedSteps = result.AutoAdvancedExecutions.Select(BuildSanitizedExecutionSummary).ToList(),
            executions = result.Executions.Select(BuildSanitizedExecutionSummary).ToList(),
            diagnostics = result.Diagnostics
        };
    }

    public static string FormatDiagnostics(IReadOnlyList<WorkflowDiagnostic> diagnostics)
    {
        if (diagnostics.Count == 0)
        {
            return "工作流操作失败。";
        }

        return string.Join("；", diagnostics.Select(d => $"[{d.Code}] {d.Message}"));
    }

    public static Dictionary<string, IReadOnlyList<WorkflowScriptedOutcome>>? ParseScriptedOutcomesFromJson(
        JsonElement container,
        string propertyName)
    {
        if (container.ValueKind != JsonValueKind.Object || !container.TryGetProperty(propertyName, out JsonElement prop))
        {
            return null;
        }

        return ParseScriptedOutcomesElement(prop);
    }

    public static Dictionary<string, IReadOnlyList<WorkflowScriptedOutcome>>? ParseScriptedOutcomesElement(JsonElement prop)
    {
        if (prop.ValueKind != JsonValueKind.Object)
        {
            return null;
        }

        Dictionary<string, IReadOnlyList<WorkflowScriptedOutcome>> map = new(StringComparer.Ordinal);
        foreach (JsonProperty entry in prop.EnumerateObject())
        {
            List<WorkflowScriptedOutcome> outcomes = [];
            if (entry.Value.ValueKind == JsonValueKind.Array)
            {
                foreach (JsonElement elem in entry.Value.EnumerateArray())
                {
                    WorkflowScriptedOutcome? parsed = ParseSingleScriptedOutcome(elem);
                    if (parsed is not null)
                    {
                        outcomes.Add(parsed);
                    }
                }
            }
            else
            {
                WorkflowScriptedOutcome? parsed = ParseSingleScriptedOutcome(entry.Value);
                if (parsed is not null)
                {
                    outcomes.Add(parsed);
                }
            }

            if (outcomes.Count > 0)
            {
                map[entry.Name] = outcomes;
            }
        }

        return map;
    }

    public static Enum_ReworkCauseKind? ParseReworkCauseKindOptional(string? rawCause)
    {
        if (string.IsNullOrWhiteSpace(rawCause))
        {
            return null;
        }

        if (!WorkflowRuntimeEngine.TryParseReworkCauseKind(rawCause, out Enum_ReworkCauseKind parsed))
        {
            throw new ArgumentException(
                $"无效的返工因果归因标签 '{rawCause}'（允许值：Unknown / ToolOrEnvError / StaleConflict / PolicyOrScopeViolation / CodeOrTestDefect / HumanIntentOrAestheticChange）。");
        }

        return parsed;
    }

    public static WorkflowSourceLayer? ParseSourceLayerOptional(string? rawLayer)
    {
        if (string.IsNullOrWhiteSpace(rawLayer))
        {
            return null;
        }

        return rawLayer.Trim().ToLowerInvariant() switch
        {
            "builtin" => WorkflowSourceLayer.Builtin,
            "global" => WorkflowSourceLayer.Global,
            "repo" => WorkflowSourceLayer.Repo,
            _ => throw new ArgumentException($"不支持的工作流层级 '{rawLayer}'（支持 builtin / global / repo）。")
        };
    }

    public static WorkflowKind? ParseWorkflowKindOptional(string? rawKind)
    {
        if (string.IsNullOrWhiteSpace(rawKind))
        {
            return null;
        }

        return rawKind.Trim().ToLowerInvariant() switch
        {
            "workflow" => WorkflowKind.Workflow,
            "subflow" => WorkflowKind.Subflow,
            _ => throw new ArgumentException($"不支持的工作流类型 '{rawKind}'（支持 workflow / subflow）。")
        };
    }

    public static WorkflowDefinition ParseWorkflowDefinitionFromJson(JsonElement element)
    {
        if (element.ValueKind != JsonValueKind.Object)
        {
            throw new ArgumentException("definition 必须是有效的 JSON 对象。");
        }

        WorkflowDefinition? definition;
        try
        {
            definition = element.Deserialize<WorkflowDefinition>(DefinitionJsonOptions);
        }
        catch (JsonException ex)
        {
            throw new ArgumentException($"definition JSON 反序列化失败：{ex.Message}", ex);
        }

        if (definition is null)
        {
            throw new ArgumentException("definition 不能为空。");
        }

        definition.Inputs ??= new Dictionary<string, WorkflowInputSpec>(StringComparer.Ordinal);
        definition.Exits ??= [];
        definition.Steps ??= [];
        if (definition.Defaults is not null)
        {
            definition.Defaults.Skills ??= [];
        }

        foreach (WorkflowStepDefinition step in definition.Steps)
        {
            step.Skills ??= [];
            step.Outputs ??= [];
            step.ArtifactPaths ??= [];
            step.Args ??= [];
            step.Checks ??= [];
            step.Branches ??= [];
            step.ParallelBranches ??= [];
            foreach (WorkflowParallelBranchDefinition parallelBranch in step.ParallelBranches)
            {
                parallelBranch.Skills ??= [];
                parallelBranch.Outputs ??= [];
            }
            step.With ??= new Dictionary<string, string>(StringComparer.Ordinal);
            step.Exits ??= new Dictionary<string, string>(StringComparer.Ordinal);
            if (step.Check is not null)
            {
                step.Check.PassValues ??= [];
                step.Check.FailValues ??= [];
                step.Check.Checks ??= [];
            }

            if (step.ExitConditions is not null)
            {
                step.ExitConditions.Checks ??= [];
            }
        }

        return definition;
    }

    private WorkflowAnalyticsResult GetSingleRunAnalytics(
        string normalizedRunId,
        string? workflowId,
        string? carrier,
        string? repoSelector,
        bool includeRounds,
        bool includeLessonLifecycle)
    {
        string normalizedCarrier = (carrier ?? "all").Trim().ToLowerInvariant();
        bool includeTaskBound = normalizedCarrier is "all" or "task_bound" or "taskbound";
        bool includeSessionLocal = normalizedCarrier is "all" or "session_local" or "sessionlocal";
        if (!includeTaskBound && !includeSessionLocal)
        {
            throw new ArgumentException($"无效的 carrier 参数：{carrier}（允许值：all / task_bound / session_local）。");
        }

        string? normalizedFilter = string.IsNullOrWhiteSpace(workflowId) ? null : workflowId.Trim();
        List<WorkflowRunAnalyticsInput> inputs = [];
        BoardRepositoryContext? resolvedRepoCtx = null;

        if (normalizedRunId.StartsWith(SessionLocalWorkflowService.SessionLocalRunIdPrefix, StringComparison.Ordinal))
        {
            if (includeSessionLocal)
            {
                SessionLocalWorkflowRunSnapshot snapshot = _sessionLocalService.GetRunSnapshotRequired(normalizedRunId);
                inputs.Add(new WorkflowRunAnalyticsInput(snapshot.Run, snapshot.Executions));
            }
        }
        else if (normalizedRunId.StartsWith(TaskBoundRunIdPrefix, StringComparison.Ordinal))
        {
            if (includeTaskBound)
            {
                resolvedRepoCtx = ResolveTaskBoundContext(normalizedRunId, repoSelector);
                WorkflowRunRecord run = resolvedRepoCtx.WorkflowRunRepository.GetRun(normalizedRunId)
                    ?? throw new KeyNotFoundException($"找不到 task_bound 工作流运行 '{normalizedRunId}'。");
                IReadOnlyList<WorkflowStepExecutionRecord> executions = resolvedRepoCtx.WorkflowRunRepository.GetStepExecutions(normalizedRunId);
                inputs.Add(new WorkflowRunAnalyticsInput(run, executions));
            }
        }
        else
        {
            throw new ArgumentException($"无效的工作流运行 ID '{normalizedRunId}'：须以 '{SessionLocalWorkflowService.SessionLocalRunIdPrefix}' 或 '{TaskBoundRunIdPrefix}' 开头。");
        }

        WorkflowAnalyticsResult aggregated = WorkflowAnalyticsAggregator.Aggregate(
            inputs,
            workflowIdFilter: normalizedFilter,
            runIdFilter: normalizedRunId,
            includeRounds: includeRounds);

        if (includeLessonLifecycle)
        {
            resolvedRepoCtx ??= ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
            if (resolvedRepoCtx is not null)
            {
                RepoLessonLifecycleReport lifecycle = resolvedRepoCtx.KnowledgeService.EvaluateLessonLifecycle(
                    new RepoLessonLifecycleOptions { PersistStatusTransitions = false });
                return aggregated with { LessonLifecycle = lifecycle };
            }
        }

        return aggregated;
    }

    private static bool TryResolveValidationTarget(
        string? workflowId,
        string? rawLayer,
        string fallbackBareId,
        out string bareId,
        out WorkflowSourceLayer targetLayer,
        out WorkflowDiagnostic? errorDiagnostic)
    {
        bareId = fallbackBareId;
        targetLayer = ParseSourceLayerOptional(rawLayer) ?? WorkflowSourceLayer.Global;
        errorDiagnostic = null;

        if (string.IsNullOrWhiteSpace(workflowId))
        {
            return true;
        }

        if (!WorkflowLibraryStore.TryParseWorkflowRef(
                workflowId,
                out WorkflowSourceLayer? explicitLayer,
                out string parsedBareId,
                out string? parseError))
        {
            errorDiagnostic = new WorkflowDiagnostic("INVALID_WORKFLOW_ID", parseError ?? "无效的工作流 ID。");
            return false;
        }

        bareId = parsedBareId;
        if (explicitLayer.HasValue)
        {
            targetLayer = explicitLayer.Value;
        }

        return true;
    }

    private static bool HasCommandVerifyInDefinition(WorkflowDefinition? definition)
    {
        return definition?.Steps.Any(s =>
            s.Kind == WorkflowStepKind.Verify
            && (s.VerifyMode == WorkflowVerifyMode.Command
                || string.Equals(s.Mode?.Trim(), "command", StringComparison.OrdinalIgnoreCase))) ?? false;
    }

    private static bool HasCheckPresetVerifyInDefinition(WorkflowDefinition? definition)
    {
        return definition?.Steps.Any(s =>
            s.Kind == WorkflowStepKind.Verify
            && (s.VerifyMode == WorkflowVerifyMode.CheckPreset
                || string.Equals(s.Mode?.Trim(), "check_preset", StringComparison.OrdinalIgnoreCase)
                || string.Equals(s.Mode?.Trim(), "checkpreset", StringComparison.OrdinalIgnoreCase))) ?? false;
    }

    private static WorkflowSaveScope ParseSaveScope(string? rawScope, WorkflowSourceLayer? explicitLayer)
    {
        if (string.IsNullOrWhiteSpace(rawScope))
        {
            return explicitLayer == WorkflowSourceLayer.Repo
                ? WorkflowSaveScope.Repo
                : WorkflowSaveScope.Global;
        }

        return rawScope.Trim().ToLowerInvariant() switch
        {
            "global" => WorkflowSaveScope.Global,
            "repo" => WorkflowSaveScope.Repo,
            "task_worktree" or "taskworktree" or "worktree" => WorkflowSaveScope.TaskWorktree,
            _ => throw new ArgumentException($"不支持的保存范围 '{rawScope}'（支持 global / repo / task_worktree）。")
        };
    }

    private static WorkflowSkillLayer? ParseSkillLayerOptional(string? rawLayer)
    {
        if (string.IsNullOrWhiteSpace(rawLayer))
        {
            return null;
        }

        return rawLayer.Trim().ToLowerInvariant() switch
        {
            "repo" => WorkflowSkillLayer.Repo,
            "global" => WorkflowSkillLayer.Global,
            "user" => WorkflowSkillLayer.User,
            "builtin" => WorkflowSkillLayer.Builtin,
            _ => throw new ArgumentException($"无效的 Skill 层级：{rawLayer}（支持 repo / global / user / builtin）。")
        };
    }

    private static WorkflowCarrierKind? ParseCarrierKindOptional(string? rawCarrier)
    {
        if (string.IsNullOrWhiteSpace(rawCarrier))
        {
            return null;
        }

        return rawCarrier.Trim().ToLowerInvariant() switch
        {
            "session_local" or "sessionlocal" => WorkflowCarrierKind.SessionLocal,
            "task_bound" or "taskbound" => WorkflowCarrierKind.TaskBound,
            _ => throw new ArgumentException($"无效的 carrier 参数：{rawCarrier}（支持 session_local / task_bound）。")
        };
    }

    private static WorkflowScriptedOutcome? ParseSingleScriptedOutcome(JsonElement elem)
    {
        if (elem.ValueKind == JsonValueKind.String)
        {
            string val = elem.GetString()?.Trim() ?? string.Empty;
            if (string.IsNullOrEmpty(val))
            {
                return null;
            }

            string lower = val.ToLowerInvariant();
            bool? succeeded = lower switch
            {
                "pass" or "passed" or "ok" or "approve" or "approved" or "true" => true,
                "fail" or "failed" or "error" or "reject" or "rejected" or "false" => false,
                _ => null
            };
            bool? approved = lower switch
            {
                "approve" or "approved" => true,
                "reject" or "rejected" => false,
                _ => null
            };
            return new WorkflowScriptedOutcome
            {
                Succeeded = succeeded,
                Approved = approved,
                Verdict = val
            };
        }

        if (elem.ValueKind == JsonValueKind.True || elem.ValueKind == JsonValueKind.False)
        {
            bool b = elem.GetBoolean();
            return new WorkflowScriptedOutcome { Succeeded = b, Approved = b, Verdict = b ? "pass" : "fail" };
        }

        if (elem.ValueKind == JsonValueKind.Object)
        {
            return new WorkflowScriptedOutcome
            {
                Succeeded = TryGetJsonBool(elem, "succeeded"),
                Approved = TryGetJsonBool(elem, "approved"),
                BranchName = TryGetJsonString(elem, "branchName") ?? TryGetJsonString(elem, "branch"),
                Verdict = TryGetJsonString(elem, "verdict"),
                Summary = TryGetJsonString(elem, "summary"),
                Error = TryGetJsonString(elem, "error")
            };
        }

        return null;
    }

    private static string? TryGetJsonString(JsonElement element, string propertyName)
    {
        if (element.ValueKind != JsonValueKind.Object || !element.TryGetProperty(propertyName, out JsonElement prop))
        {
            return null;
        }

        return prop.ValueKind == JsonValueKind.String ? prop.GetString() : null;
    }

    private static bool? TryGetJsonBool(JsonElement element, string propertyName)
    {
        if (element.ValueKind == JsonValueKind.Object
            && element.TryGetProperty(propertyName, out JsonElement prop)
            && prop.ValueKind is JsonValueKind.True or JsonValueKind.False)
        {
            return prop.GetBoolean();
        }

        return null;
    }

    private sealed class FlexibleSnakeCaseEnumConverterFactory : JsonConverterFactory
    {
        public override bool CanConvert(Type typeToConvert)
        {
            Type effective = Nullable.GetUnderlyingType(typeToConvert) ?? typeToConvert;
            return effective.IsEnum;
        }

        public override JsonConverter CreateConverter(Type typeToConvert, JsonSerializerOptions options)
        {
            Type? underlying = Nullable.GetUnderlyingType(typeToConvert);
            Type enumType = underlying ?? typeToConvert;
            Type converterType = underlying is not null
                ? typeof(NullableFlexibleEnumConverter<>).MakeGenericType(enumType)
                : typeof(FlexibleEnumConverter<>).MakeGenericType(enumType);
            return (JsonConverter)Activator.CreateInstance(converterType)!;
        }

        private static TEnum ParseEnum<TEnum>(ref Utf8JsonReader reader) where TEnum : struct, Enum
        {
            if (reader.TokenType == JsonTokenType.Number && reader.TryGetInt32(out int numVal) && Enum.IsDefined(typeof(TEnum), numVal))
            {
                return (TEnum)Enum.ToObject(typeof(TEnum), numVal);
            }

            if (reader.TokenType != JsonTokenType.String)
            {
                throw new JsonException($"枚举 {typeof(TEnum).Name} 需要字符串值。");
            }

            string raw = reader.GetString()?.Trim() ?? string.Empty;
            string compact = raw.Replace("_", string.Empty, StringComparison.Ordinal)
                .Replace("-", string.Empty, StringComparison.Ordinal);
            if (Enum.TryParse(compact, ignoreCase: true, out TEnum parsed))
            {
                return parsed;
            }

            throw new JsonException($"无效的 {typeof(TEnum).Name} 枚举值 '{raw}'。");
        }

        private sealed class FlexibleEnumConverter<TEnum> : JsonConverter<TEnum> where TEnum : struct, Enum
        {
            public override TEnum Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
                => ParseEnum<TEnum>(ref reader);

            public override void Write(Utf8JsonWriter writer, TEnum value, JsonSerializerOptions options)
                => writer.WriteStringValue(value.ToString());
        }

        private sealed class NullableFlexibleEnumConverter<TEnum> : JsonConverter<TEnum?> where TEnum : struct, Enum
        {
            public override TEnum? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
            {
                if (reader.TokenType == JsonTokenType.Null)
                {
                    return null;
                }

                if (reader.TokenType == JsonTokenType.String && string.IsNullOrWhiteSpace(reader.GetString()))
                {
                    return null;
                }

                return ParseEnum<TEnum>(ref reader);
            }

            public override void Write(Utf8JsonWriter writer, TEnum? value, JsonSerializerOptions options)
            {
                if (value.HasValue)
                {
                    writer.WriteStringValue(value.Value.ToString());
                }
                else
                {
                    writer.WriteNullValue();
                }
            }
        }
    }
}
