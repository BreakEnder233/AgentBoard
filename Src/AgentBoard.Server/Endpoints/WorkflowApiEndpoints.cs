using System.Text.Json;
using System.Text.Json.Nodes;
using System.Text.Json.Serialization;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Protocol;
using AgentBoard.Server.Endpoints.Requests;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Endpoints;

/// <summary>
/// 工作流库与 session_local / delegated / task_bound 运行态与审批 HTTP API 端点（零仓库模式可用）。
/// </summary>
public static class WorkflowApiEndpoints
{
    public static void MapWorkflowApi(this WebApplication app)
    {
        DelegatedWorkflowService? delegatedService = app.Services.GetService<DelegatedWorkflowService>();
        WorkflowApplicationService workflowApp = app.Services.GetService<WorkflowApplicationService>()
            ?? new WorkflowApplicationService(
                app.Services.GetRequiredService<BoardRepositoryManager>(),
                app.Services.GetRequiredService<SessionLocalWorkflowService>(),
                delegatedService);
        if (delegatedService is not null)
        {
            workflowApp.AttachDelegatedWorkflowService(delegatedService);
        }

        app.MapGet("/api/workflows", (
            string? layer,
            string? kind,
            bool? includeShadowed,
            HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                return Results.Ok(workflowApp.ListWorkflows(layer, kind, includeShadowed ?? false, repoSelector));
            }));

        app.MapGet("/api/workflows/bricks", (
            string? layer,
            string? tag,
            string? phase,
            string? capability,
            string? carrier,
            bool? includeShadowed,
            bool? includeDisabled,
            HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                return Results.Ok(workflowApp.ListBricks(
                    layer,
                    tag,
                    phase,
                    capability,
                    carrier,
                    includeShadowed ?? false,
                    includeDisabled ?? false,
                    repoSelector));
            }));

        app.MapGet("/api/workflows/bricks/item", (HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string brickRef = (httpContext.Request.Query["ref"].ToString() is { Length: > 0 } r
                    ? r
                    : httpContext.Request.Query["brick"].ToString() is { Length: > 0 } b
                        ? b
                        : httpContext.Request.Query["workflowId"].ToString()).Trim();
                if (string.IsNullOrWhiteSpace(brickRef))
                {
                    throw new ArgumentException("缺少必填查询参数：ref / brick / workflowId。");
                }

                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                return Results.Ok(workflowApp.GetBrick(brickRef, repoSelector));
            }));

        app.MapGet("/api/workflows/drafts", (
            string? assetKind,
            string? status,
            long? sourceTaskId,
            string? sourceRunId,
            int? limit,
            int? offset,
            HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                return Results.Ok(workflowApp.ListDrafts(
                    assetKind,
                    status,
                    sourceTaskId,
                    sourceRunId,
                    limit ?? 100,
                    offset ?? 0,
                    repoSelector));
            }));

        app.MapGet("/api/workflows/drafts/{draftId}", (
            string draftId,
            HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                return Results.Ok(workflowApp.GetDraft(draftId, repoSelector));
            }));

        app.MapPost("/api/workflows/drafts", (
            SubmitWorkflowDraftApiRequest request,
            HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                return Results.Ok(workflowApp.SubmitDraft(
                    request.AssetKind,
                    request.BareId,
                    request.ContentText,
                    request.SourceTaskId,
                    request.SourceRunId,
                    repoSelector));
            }));

        app.MapPost("/api/workflows/drafts/{draftId}/approve-trial", (
            string draftId,
            ApproveWorkflowDraftTrialApiRequest request,
            HttpContext httpContext,
            ILoggerFactory loggerFactory) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                string approvalSource = string.IsNullOrWhiteSpace(request.ApprovalSource)
                    ? "user:http_api"
                    : request.ApprovalSource.Trim();
                string approvedBy = string.IsNullOrWhiteSpace(request.ApprovedBy)
                    ? "user"
                    : request.ApprovedBy.Trim();
                object res = workflowApp.ApproveDraftForTrial(
                    draftId,
                    request.ExpectedContentSha256,
                    approvedBy,
                    approvalSource,
                    repoSelector);
                loggerFactory.CreateLogger("WorkflowDraftApprovalAudit").LogInformation(
                    "WorkflowDraftAudit action=approve_trial draftId={DraftId} approvedBy={ApprovedBy} source={Source}",
                    draftId,
                    approvedBy,
                    approvalSource);
                return Results.Ok(res);
            }));

        app.MapPost("/api/workflows/drafts/{draftId}/promote", (
            string draftId,
            PromoteWorkflowDraftApiRequest request,
            HttpContext httpContext,
            ILoggerFactory loggerFactory) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                string approvalSource = string.IsNullOrWhiteSpace(request.ApprovalSource)
                    ? "user:http_api"
                    : request.ApprovalSource.Trim();
                string approvedBy = string.IsNullOrWhiteSpace(request.ApprovedBy)
                    ? "user"
                    : request.ApprovedBy.Trim();
                object res = workflowApp.PromoteDraft(
                    draftId,
                    request.ExpectedContentSha256,
                    request.TargetLayer,
                    approvedBy,
                    approvalSource,
                    repoSelector);
                loggerFactory.CreateLogger("WorkflowDraftApprovalAudit").LogInformation(
                    "WorkflowDraftAudit action=promote draftId={DraftId} targetLayer={TargetLayer} approvedBy={ApprovedBy} source={Source}",
                    draftId,
                    request.TargetLayer ?? "repo",
                    approvedBy,
                    approvalSource);
                return Results.Ok(res);
            }));

        app.MapPost("/api/workflows/drafts/{draftId}/reject", (
            string draftId,
            RejectWorkflowDraftApiRequest? request,
            HttpContext httpContext,
            ILoggerFactory loggerFactory) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                string approvalSource = string.IsNullOrWhiteSpace(request?.ApprovalSource)
                    ? "user:http_api"
                    : request.ApprovalSource.Trim();
                string rejectedBy = string.IsNullOrWhiteSpace(request?.RejectedBy)
                    ? "user"
                    : request.RejectedBy.Trim();
                object res = workflowApp.RejectDraft(
                    draftId,
                    rejectedBy,
                    approvalSource,
                    repoSelector);
                loggerFactory.CreateLogger("WorkflowDraftApprovalAudit").LogInformation(
                    "WorkflowDraftAudit action=reject draftId={DraftId} rejectedBy={RejectedBy} source={Source}",
                    draftId,
                    rejectedBy,
                    approvalSource);
                return Results.Ok(res);
            }));

        app.MapPost("/api/workflows/runs/{runId}/splice", async (
            string runId,
            SpliceWorkflowRunApiRequest request,
            HttpContext httpContext,
            CancellationToken cancellationToken) =>
        {
            if (!UiTrustGuard.TryResolveHighRiskHttpCaller(
                httpContext,
                out OrchestratorCallerIdentity? caller,
                out IResult? forbiddenResult))
            {
                return forbiddenResult!;
            }

            return await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                long? expectedRevision = BoardApiEndpoints.ResolveExpectedRevision(httpContext, request.ExpectedTaskRevision ?? request.IfRevision);
                string? headerKey = httpContext.Request.Headers[AgentBoard.Protocol.ProtocolConsts.HEADER_IDEMPOTENCY_KEY].FirstOrDefault();
                string effectiveKey = !string.IsNullOrWhiteSpace(request.IdempotencyKey)
                    ? request.IdempotencyKey.Trim()
                    : (headerKey?.Trim() ?? string.Empty);

                WorkflowDraftRef? draftRef = request.DraftRef is not null
                    ? new WorkflowDraftRef(request.DraftRef.DraftId, request.DraftRef.Sha256)
                    : null;

                object res = await workflowApp.SpliceWorkflowRunAsync(
                    runId,
                    new WorkflowSpliceRequest
                    {
                        ExpectedGraphVersion = request.ExpectedGraphVersion ?? request.IfGraphVersion ?? 0,
                        ExpectedTaskRevision = expectedRevision,
                        Operation = request.Op ?? request.Operation ?? string.Empty,
                        AnchorStepId = request.AnchorStepId ?? request.AnchorStep ?? string.Empty,
                        AnchorExit = request.AnchorExit ?? request.Exit,
                        AnchorBranch = request.AnchorBranch ?? request.Branch,
                        BrickRef = request.BrickRef ?? request.Brick,
                        DraftRef = draftRef,
                        With = request.With,
                        Exits = request.Exits,
                        Reason = request.Reason ?? string.Empty,
                        IdempotencyKey = effectiveKey,
                        Actor = request.Actor ?? (caller!.IsTrustedUiChannel ? "user" : "http_api")
                    },
                    repoSelector,
                    caller,
                    cancellationToken).ConfigureAwait(false);
                return Results.Ok(res);
            }).ConfigureAwait(false);
        });

        app.MapPost("/api/workflows/runs/{runId}/retry-step", async (
            string runId,
            RetryWorkflowStepApiRequest? request,
            HttpContext httpContext,
            CancellationToken cancellationToken) =>
        {
            if (!UiTrustGuard.TryResolveHighRiskHttpCaller(
                httpContext,
                out OrchestratorCallerIdentity? caller,
                out IResult? forbiddenResult))
            {
                return forbiddenResult!;
            }

            return await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                long? expectedRevision = BoardApiEndpoints.ResolveExpectedRevision(
                    httpContext,
                    request?.ExpectedTaskRevision ?? request?.IfRevision);
                object res = await workflowApp.RetryStepAsync(
                    runId,
                    new WorkflowRetryStepRequest
                    {
                        StepId = request?.StepId,
                        Reason = request?.Reason,
                        Caller = caller,
                        ExpectedTaskRevision = expectedRevision
                    },
                    repoSelector,
                    cancellationToken).ConfigureAwait(false);
                return Results.Ok(res);
            }).ConfigureAwait(false);
        });

        app.MapPost("/api/workflows/runs/{runId}/resolve-approval-orchestrator", async (
            string runId,
            ResolveWorkflowApprovalByOrchestratorApiRequest request,
            HttpContext httpContext,
            CancellationToken cancellationToken) =>
        {
            if (!UiTrustGuard.TryResolveHighRiskHttpCaller(
                httpContext,
                out OrchestratorCallerIdentity? caller,
                out IResult? forbiddenResult))
            {
                return forbiddenResult!;
            }

            return await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                long? expectedRevision = BoardApiEndpoints.ResolveExpectedRevision(
                    httpContext,
                    request.ExpectedTaskRevision ?? request.IfRevision);
                object res = await workflowApp.ResolveApprovalByOrchestratorAsync(
                    runId,
                    new WorkflowOrchestratorApprovalRequest
                    {
                        Approved = request.Approved,
                        Note = request.Note,
                        ApprovedScopes = request.ApprovedScopes,
                        Caller = caller!,
                        ExpectedTaskRevision = expectedRevision
                    },
                    repoSelector,
                    cancellationToken).ConfigureAwait(false);
                return Results.Ok(res);
            }).ConfigureAwait(false);
        });

        app.MapGet("/api/workflows/item", (
            HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string workflowRef = (httpContext.Request.Query["ref"].ToString() is { Length: > 0 } r
                    ? r
                    : httpContext.Request.Query["workflowId"].ToString()).Trim();
                if (string.IsNullOrWhiteSpace(workflowRef))
                {
                    throw new ArgumentException("缺少必填查询参数：ref 或 workflowId。");
                }

                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                object item = workflowApp.GetWorkflowItem(workflowRef, repoSelector);
                return Results.Ok(item);
            }));

        app.MapPost("/api/workflows/parse", (
            ParseWorkflowApiRequest request,
            HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                object result = workflowApp.ParseWorkflow(
                    request.YamlContent,
                    request.WorkflowId,
                    request.Layer ?? request.Scope,
                    repoSelector);
                return Results.Ok(result);
            }));

        app.MapPost("/api/workflows/serialize", (
            SerializeWorkflowApiRequest request,
            HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                if (!request.Definition.HasValue || request.Definition.Value.ValueKind is JsonValueKind.Null or JsonValueKind.Undefined)
                {
                    throw new ArgumentException("缺少必填参数：definition。");
                }

                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                object result = workflowApp.SerializeWorkflow(
                    request.Definition.Value,
                    request.WorkflowId,
                    request.Layer ?? request.Scope,
                    repoSelector);
                return Results.Ok(result);
            }));

        app.MapPost("/api/workflows/validate", (
            ValidateWorkflowApiRequest request,
            HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                BoardRepositoryContext? ctx = workflowApp.ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
                return Results.Ok(workflowApp.ValidateWorkflow(
                    request.YamlContent,
                    request.WorkflowId,
                    request.Layer ?? request.Scope,
                    ctx));
            }));

        app.MapPost("/api/workflows/validate-recipe", (
            ValidateRecipeApiRequest request,
            HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                BoardRepositoryContext? ctx = workflowApp.ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
                return Results.Ok(workflowApp.ValidateRecipe(
                    request.RecipeJson,
                    request.Recipe,
                    request.Batch,
                    request.AllowedScopes,
                    request.TagIds,
                    request.VerifyPreset,
                    request.AllowUnapprovedDrafts ?? false,
                    request.InlineDrafts,
                    ctx));
            }));

        app.MapPost("/api/workflows/preview-graph", (
            ValidateWorkflowApiRequest request,
            HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                BoardRepositoryContext? ctx = workflowApp.ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
                return Results.Ok(workflowApp.PreviewGraph(
                    request.YamlContent,
                    request.WorkflowId,
                    request.Layer ?? request.Scope,
                    ctx));
            }));

        app.MapGet("/api/skills", (
            string? layer,
            bool? includeShadowed,
            string? tag,
            HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                object result = workflowApp.ListSkills(layer, includeShadowed ?? false, tag, repoSelector);
                return Results.Ok(result);
            }));

        app.MapGet("/api/workflows/schema", (HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                WorkflowSchemaDescription schema = workflowApp.DescribeSchema(repoSelector);
                return Results.Ok(schema);
            }));

        app.MapPost("/api/workflows/simulate", (
            SimulateWorkflowApiRequest request,
            HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                Dictionary<string, IReadOnlyList<WorkflowScriptedOutcome>>? scripted = request.ScriptedOutcomes.HasValue
                    ? WorkflowApplicationService.ParseScriptedOutcomesElement(request.ScriptedOutcomes.Value)
                    : null;
                WorkflowSimulationResult simResult = workflowApp.SimulateWorkflow(
                    request.WorkflowId,
                    request.YamlContent,
                    request.Layer ?? request.Scope,
                    request.Carrier,
                    request.Inputs,
                    scripted,
                    repoSelector);
                return Results.Ok(simResult);
            }));

        app.MapGet("/api/workflows/analytics", (
            string? workflowId,
            string? runId,
            int? limit,
            string? carrier,
            bool? includeRounds,
            bool? includeLessonLifecycle,
            HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                WorkflowAnalyticsResult analytics = workflowApp.GetAnalytics(
                    workflowId,
                    limit ?? 50,
                    carrier,
                    repoSelector,
                    runId,
                    includeRounds ?? false,
                    includeLessonLifecycle ?? false);
                return Results.Ok(analytics);
            }));

        app.MapGet("/api/workflows/lessons/lifecycle", (
            bool? persist,
            int? minDistinctTasks,
            int? minInjections,
            double? baselineReworkRate,
            int? staleUnusedDays,
            HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                object result = workflowApp.EvaluateLessonLifecycle(
                    repoSelector,
                    new RepoLessonLifecycleOptions
                    {
                        MinDistinctTasksForPromotion = minDistinctTasks ?? 3,
                        MinInjectionsForRetirementCheck = minInjections ?? 5,
                        BaselineReworkRate = baselineReworkRate ?? 0.35,
                        StaleUnusedDays = staleUnusedDays ?? 30,
                        PersistStatusTransitions = persist ?? false
                    });
                return Results.Ok(result);
            }));

        app.MapPost("/api/workflows/lessons/{lessonId:long}/lifecycle", (
            long lessonId,
            UpdateLessonLifecycleApiRequest request,
            HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? rawStatus = !string.IsNullOrWhiteSpace(request.Status) ? request.Status : request.Action;
                if (string.IsNullOrWhiteSpace(rawStatus))
                {
                    throw new ArgumentException("缺少必填参数：status 或 action（如 mark_promoted / retire）。");
                }

                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                object result = workflowApp.UpdateLessonLifecycle(
                    lessonId,
                    rawStatus,
                    request.PromotedTargetRef ?? request.TargetRef,
                    repoSelector);
                return Results.Ok(result);
            }));

        app.MapGet("/api/workflows/trace", (
            long? taskId,
            string? runId,
            int? budgetBytes,
            HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                WorkflowTraceResult trace = workflowApp.ExportTrace(taskId, runId, budgetBytes, repoSelector);
                return Results.Ok(trace);
            }));

        app.MapPost("/api/workflows/save", async (
            SaveWorkflowApiRequest request,
            HttpContext httpContext,
            ILoggerFactory loggerFactory,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                string? rawScope = request.Scope ?? request.Layer;
                string normalizedScope = (rawScope ?? string.Empty).Trim().ToLowerInvariant();
                bool isTaskWorktreeScope = normalizedScope is "task_worktree" or "taskworktree" or "worktree";
                bool allowCommandVerify = request.TrustCommandVerify == true
                    && !request.TaskId.HasValue
                    && !isTaskWorktreeScope;

                object result = await workflowApp.SaveWorkflowAsync(
                    request.WorkflowId,
                    request.YamlContent,
                    rawScope,
                    request.TaskId,
                    repoSelector,
                    rejectCommandVerify: !allowCommandVerify,
                    cancellationToken,
                    request.ExpectedSourceSha256).ConfigureAwait(false);

                if (allowCommandVerify)
                {
                    ILogger logger = loggerFactory.CreateLogger("WorkflowTrustAudit");
                    string remoteIp = httpContext.Connection.RemoteIpAddress?.ToString() ?? "<local>";
                    string userAgent = httpContext.Request.Headers.UserAgent.FirstOrDefault() ?? "<unknown>";
                    logger.LogInformation(
                        "WorkflowCommandVerifyTrustAudit action=save_trusted_command_verify source=user:http_api workflowId={WorkflowId} scope={Scope} remoteIp={RemoteIp} userAgent={UserAgent}",
                        request.WorkflowId,
                        rawScope ?? "<default>",
                        remoteIp,
                        userAgent);
                }

                return Results.Ok(result);
            }).ConfigureAwait(false));

        app.MapDelete("/api/workflows/item", (
            string? layer,
            string? scope,
            long? taskId,
            HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string workflowRef = (httpContext.Request.Query["ref"].ToString() is { Length: > 0 } r
                    ? r
                    : httpContext.Request.Query["workflowId"].ToString()).Trim();
                if (string.IsNullOrWhiteSpace(workflowRef))
                {
                    throw new ArgumentException("缺少必填查询参数：ref 或 workflowId。");
                }

                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                object result = workflowApp.DeleteWorkflow(
                    workflowRef,
                    layer ?? scope,
                    taskId,
                    repoSelector);
                return Results.Ok(result);
            }));

        app.MapGet("/api/workflows/runs", (
            string? status,
            bool? activeOnly,
            int? limit,
            int? offset,
            string? carrier,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            SessionLocalWorkflowService workflowService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                WorkflowRunStatus? statusFilter = null;
                if (!string.IsNullOrWhiteSpace(status))
                {
                    if (!Enum.TryParse(status.Trim(), ignoreCase: true, out WorkflowRunStatus parsed))
                    {
                        throw new ArgumentException($"无效的工作流运行状态：{status}");
                    }

                    statusFilter = parsed;
                }

                string normalizedCarrier = (carrier ?? "session_local").Trim().ToLowerInvariant();
                if (normalizedCarrier is "delegated" or "wfd")
                {
                    return Results.Ok(workflowApp.ListDelegations(
                        status,
                        activeOnly ?? false,
                        rootRunId: httpContext.Request.Query["rootRunId"].FirstOrDefault(),
                        limit: limit ?? 50,
                        offset: offset ?? 0));
                }

                if (normalizedCarrier is "task_bound" or "taskbound")
                {
                    BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                    IReadOnlyList<WorkflowRunRecord> taskRuns = ctx.WorkflowCoordinator.ListRuns(
                        status: statusFilter,
                        activeOnly: activeOnly ?? false,
                        limit: limit ?? 50,
                        offset: offset ?? 0);

                    return Results.Ok(new
                    {
                        carrierKind = WorkflowCarrierKind.TaskBound,
                        repoId = ctx.RepoId,
                        runs = taskRuns.Select(WorkflowApplicationService.BuildSanitizedRunSummary).ToList()
                    });
                }

                IReadOnlyList<WorkflowRunRecord> runs = workflowService.ListRuns(
                    status: statusFilter,
                    activeOnly: activeOnly ?? false,
                    limit: limit ?? 50,
                    offset: offset ?? 0);

                return Results.Ok(new
                {
                    carrierKind = WorkflowCarrierKind.SessionLocal,
                    runs = runs.Select(WorkflowApplicationService.BuildSanitizedRunSummary).ToList()
                });
            }));

        app.MapPost("/api/workflows/runs", (
            StartSessionLocalWorkflowApiRequest request,
            HttpContext httpContext,
            SessionLocalWorkflowService workflowService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                BoardRepositoryContext? ctx = workflowApp.ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
                SessionLocalWorkflowOperationResult started = workflowService.StartRun(new SessionLocalWorkflowStartRequest
                {
                    WorkflowRef = request.WorkflowId,
                    RepoId = ctx?.RepoId,
                    RepoRoot = ctx?.Config.RepositoryRoot,
                    Inputs = request.Inputs,
                    SessionId = request.SessionId,
                    AdapterName = request.AdapterName,
                    Model = request.Model
                });

                if (!started.Succeeded)
                {
                    throw new InvalidOperationException(WorkflowApplicationService.FormatDiagnostics(started.Diagnostics));
                }

                return Results.Ok(WorkflowApplicationService.BuildSanitizedOperationPayload(started));
            }));

        app.MapPost(ProtocolConsts.ROUTE_WF_DELEGATIONS, async (
            CliWorkflowDelegateRequest request,
            HttpContext httpContext,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                string? fallbackSessionId = BoardApiEndpoints.ExtractOptionalHeaderOrQuery(
                    httpContext.Request,
                    ProtocolConsts.HEADER_SESSION,
                    ProtocolConsts.QUERY_SESSION_ID);
                string? fallbackAdapterName = BoardApiEndpoints.ExtractOptionalHeaderOrQuery(
                    httpContext.Request,
                    ProtocolConsts.HEADER_ADAPTER,
                    ProtocolConsts.QUERY_ADAPTER);
                DelegatedWorkflowStartRequest startReq = BuildDelegatedStartRequest(
                    request,
                    fallbackSessionId,
                    fallbackAdapterName,
                    out string? issuedOrchestratorToken);
                object result = await workflowApp
                    .StartDelegationAsync(startReq, repoSelector, cancellationToken)
                    .ConfigureAwait(false);
                return Results.Ok(AttachOrchestratorTokenToPayload(result, issuedOrchestratorToken));
            }).ConfigureAwait(false));

        app.MapGet(ProtocolConsts.ROUTE_WF_DELEGATIONS, (
            string? status,
            bool? activeOnly,
            string? rootRunId,
            int? limit,
            int? offset) =>
            BoardApiEndpoints.ExecuteSafe(() => Results.Ok(
                workflowApp.ListDelegations(status, activeOnly ?? false, rootRunId, limit ?? 100, offset ?? 0))));

        app.MapGet($"{ProtocolConsts.ROUTE_WF_DELEGATIONS}/{{runId}}", (string runId) =>
            BoardApiEndpoints.ExecuteSafe(() => Results.Ok(workflowApp.GetDelegationSnapshot(runId.Trim()))));

        app.MapPost($"{ProtocolConsts.ROUTE_WF_DELEGATIONS}/{{runId}}/steer", async (
            string runId,
            SteerDelegationApiRequest request,
            HttpContext httpContext,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                string message = !string.IsNullOrWhiteSpace(request.Message)
                    ? request.Message
                    : (!string.IsNullOrWhiteSpace(request.Summary) ? request.Summary : (request.Output ?? string.Empty));
                OrchestratorCallerIdentity? caller = UiTrustGuard.ExtractOptionalCallerIdentity(httpContext);
                object result = await workflowApp
                    .SteerDelegationAsync(
                        runId.Trim(),
                        message,
                        request.Live ?? false,
                        request.Actor,
                        caller,
                        cancellationToken)
                    .ConfigureAwait(false);
                return Results.Ok(result);
            }).ConfigureAwait(false));

        app.MapPost($"{ProtocolConsts.ROUTE_WF_DELEGATIONS}/{{runId}}/cancel", async (
            string runId,
            CliWorkflowDelegateCancelRequest? request,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
                Results.Ok(await workflowApp
                    .CancelDelegationAsync(runId.Trim(), request?.Reason, cancellationToken)
                    .ConfigureAwait(false))).ConfigureAwait(false));

        app.MapGet($"{ProtocolConsts.ROUTE_WF_DELEGATIONS}/{{runId}}/wait", (
            string runId,
            int? timeoutSeconds,
            int? timeout,
            HttpContext httpContext) =>
            WaitDelegatedRunAsync(workflowApp, runId, timeoutSeconds ?? timeout, httpContext));

        app.MapGet("/api/workflows/runs/{runId}/wait", (
            string runId,
            int? timeoutSeconds,
            int? timeout,
            HttpContext httpContext) =>
            WaitDelegatedRunAsync(workflowApp, runId, timeoutSeconds ?? timeout, httpContext));

        app.MapGet("/api/workflows/runs/{runId}", (
            string runId,
            HttpContext httpContext,
            SessionLocalWorkflowService workflowService,
            ILoggerFactory loggerFactory) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string normalizedRunId = runId.Trim();
                ILogger logger = loggerFactory.CreateLogger("WorkflowApprovalAudit");
                const string auditSource = "user:http_api";

                if (normalizedRunId.StartsWith(WorkflowCoordinator.TaskBoundRunIdPrefix, StringComparison.Ordinal))
                {
                    string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                    BoardRepositoryContext ctx = workflowApp.ResolveTaskBoundContext(normalizedRunId, repoSelector);
                    WorkflowTaskRunSnapshot snapshot = ctx.WorkflowCoordinator.GetRunSnapshot(normalizedRunId)
                        ?? throw new KeyNotFoundException($"找不到 task_bound 工作流运行 '{normalizedRunId}'。");
                    WorkflowPendingApprovalSnapshot? pending = ctx.WorkflowCoordinator.GetPendingApproval(normalizedRunId);
                    if (pending is not null)
                    {
                        LogHttpApprovalAudit(logger, "issue_nonce", "GET /api/workflows/runs/{runId}", httpContext, normalizedRunId, pending.TaskId, pending.StepId, approved: null, succeeded: true);
                    }

                    return Results.Ok(WorkflowApplicationService.BuildHttpTaskBoundRunDetailPayload(snapshot, pending, ctx.RepoId, auditSource));
                }

                if (normalizedRunId.StartsWith(DelegatedWorkflowService.DelegatedRunIdPrefix, StringComparison.Ordinal))
                {
                    return Results.Ok(workflowApp.GetDelegationSnapshot(normalizedRunId));
                }

                if (normalizedRunId.StartsWith(SessionLocalWorkflowService.SessionLocalRunIdPrefix, StringComparison.Ordinal))
                {
                    SessionLocalWorkflowRunSnapshot snapshot = workflowService.GetRunSnapshotRequired(normalizedRunId);
                    SessionLocalPendingApproval? pending = workflowService.GetPendingApproval(normalizedRunId);
                    if (pending is not null)
                    {
                        LogHttpApprovalAudit(logger, "issue_nonce", "GET /api/workflows/runs/{runId}", httpContext, normalizedRunId, taskId: null, pending.StepId, approved: null, succeeded: true);
                    }

                    return Results.Ok(WorkflowApplicationService.BuildHttpRunDetailPayload(snapshot, pending, auditSource));
                }

                throw new ArgumentException($"无效的工作流运行 ID '{normalizedRunId}'。");
            }));

        app.MapGet("/api/workflows/runs/{runId}/trace", (
            string runId,
            int? budgetBytes,
            HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                WorkflowTraceResult trace = workflowApp.ExportTrace(taskId: null, runId, budgetBytes, repoSelector);
                return Results.Ok(trace);
            }));

        app.MapGet("/api/workflows/runs/{runId}/prompt", (
            string runId,
            HttpContext httpContext,
            SessionLocalWorkflowService workflowService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string normalizedRunId = runId.Trim();
                if (normalizedRunId.StartsWith(WorkflowCoordinator.TaskBoundRunIdPrefix, StringComparison.Ordinal))
                {
                    string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                    BoardRepositoryContext ctx = workflowApp.ResolveTaskBoundContext(normalizedRunId, repoSelector);
                    WorkflowTaskRunSnapshot snapshot = ctx.WorkflowCoordinator.GetRunSnapshot(normalizedRunId)
                        ?? throw new KeyNotFoundException($"找不到 task_bound 工作流运行 '{normalizedRunId}'。");
                    return Results.Ok(WorkflowApplicationService.BuildSanitizedTaskBoundCurrentPromptPayload(snapshot, ctx.RepoId));
                }

                if (normalizedRunId.StartsWith(DelegatedWorkflowService.DelegatedRunIdPrefix, StringComparison.Ordinal))
                {
                    return Results.Ok(workflowApp.GetDelegationCurrentPrompt(normalizedRunId));
                }

                SessionLocalWorkflowRunSnapshot localSnapshot = workflowService.GetRunSnapshotRequired(normalizedRunId);
                return Results.Ok(WorkflowApplicationService.BuildSanitizedCurrentPromptPayload(localSnapshot));
            }));

        app.MapPost("/api/workflows/runs/{runId}/advance", async (
            string runId,
            AdvanceSessionLocalWorkflowApiRequest request,
            HttpContext httpContext,
            SessionLocalWorkflowService workflowService,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                string normalizedRunId = runId.Trim();
                if (normalizedRunId.StartsWith(WorkflowCoordinator.TaskBoundRunIdPrefix, StringComparison.Ordinal))
                {
                    string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                    BoardRepositoryContext ctx = workflowApp.ResolveTaskBoundContext(normalizedRunId, repoSelector);
                    WorkflowTaskOperationResult taskAdvanced = await ctx.WorkflowCoordinator
                        .AdvanceFromAgentAsync(
                            normalizedRunId,
                            new WorkflowAdvanceRequest
                            {
                                StepToken = request.StepToken,
                                ExpectedStepId = request.StepId,
                                Succeeded = request.Succeeded ?? true,
                                BranchName = request.BranchName,
                                Verdict = request.Verdict,
                                Summary = request.Summary,
                                Output = request.Output,
                                ArtifactPath = request.ArtifactPath,
                                Artifacts = request.Artifacts,
                                Fields = request.Fields,
                                Error = request.Error,
                                SessionId = request.SessionId,
                                AdapterName = request.AdapterName,
                                Model = request.Model,
                                ReworkCauseKind = WorkflowApplicationService.ParseReworkCauseKindOptional(request.ReworkCauseKind),
                                ReworkCauseNote = request.ReworkCauseNote
                            },
                            request.FaultKind,
                            cancellationToken)
                        .ConfigureAwait(false);

                    if (!taskAdvanced.Succeeded)
                    {
                        throw new InvalidOperationException(WorkflowApplicationService.FormatDiagnostics(taskAdvanced.Diagnostics));
                    }

                    return Results.Ok(WorkflowApplicationService.BuildSanitizedTaskBoundOperationPayload(taskAdvanced, ctx.RepoId));
                }

                if (normalizedRunId.StartsWith(DelegatedWorkflowService.DelegatedRunIdPrefix, StringComparison.Ordinal))
                {
                    object delegatedRes = await workflowApp.AdvanceDelegationAsync(
                        normalizedRunId,
                        new DelegatedWorkflowAdvanceRequest
                        {
                            StepToken = request.StepToken,
                            ExpectedStepId = request.StepId,
                            Succeeded = request.Succeeded ?? true,
                            BranchName = request.BranchName,
                            Verdict = request.Verdict,
                            Summary = request.Summary,
                            Output = request.Output,
                            ArtifactPath = request.ArtifactPath,
                            Artifacts = request.Artifacts,
                            Fields = request.Fields,
                            Error = request.Error,
                            SessionId = request.SessionId,
                            AdapterName = request.AdapterName,
                            Model = request.Model
                        },
                        cancellationToken).ConfigureAwait(false);
                    return Results.Ok(delegatedRes);
                }

                SessionLocalWorkflowOperationResult advanced = workflowService.AdvanceFromAgent(
                    normalizedRunId,
                    new SessionLocalWorkflowAdvanceRequest
                    {
                        StepToken = request.StepToken,
                        ExpectedStepId = request.StepId,
                        Succeeded = request.Succeeded ?? true,
                        BranchName = request.BranchName,
                        Verdict = request.Verdict,
                        Summary = request.Summary,
                        Output = request.Output,
                        ArtifactPath = request.ArtifactPath,
                        Artifacts = request.Artifacts,
                        Fields = request.Fields,
                        Error = request.Error,
                        SessionId = request.SessionId,
                        AdapterName = request.AdapterName,
                        Model = request.Model
                    });

                if (!advanced.Succeeded)
                {
                    throw new InvalidOperationException(WorkflowApplicationService.FormatDiagnostics(advanced.Diagnostics));
                }

                return Results.Ok(WorkflowApplicationService.BuildSanitizedOperationPayload(advanced));
            }).ConfigureAwait(false));

        app.MapPost("/api/workflows/runs/{runId}/cancel", async (
            string runId,
            CancelWorkflowRunApiRequest? request,
            SessionLocalWorkflowService workflowService,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                string normalizedRunId = runId.Trim();
                if (normalizedRunId.StartsWith(DelegatedWorkflowService.DelegatedRunIdPrefix, StringComparison.Ordinal))
                {
                    object cancelledDelegation = await workflowApp
                        .CancelDelegationAsync(normalizedRunId, request?.Reason, cancellationToken)
                        .ConfigureAwait(false);
                    return Results.Ok(cancelledDelegation);
                }

                SessionLocalWorkflowOperationResult cancelled = workflowService.CancelRun(normalizedRunId, request?.Reason);
                if (!cancelled.Succeeded)
                {
                    throw new InvalidOperationException(WorkflowApplicationService.FormatDiagnostics(cancelled.Diagnostics));
                }

                return Results.Ok(WorkflowApplicationService.BuildSanitizedOperationPayload(cancelled));
            }).ConfigureAwait(false));

        app.MapGet("/api/workflows/runs/{runId}/approval", (
            string runId,
            HttpContext httpContext,
            SessionLocalWorkflowService workflowService,
            ILoggerFactory loggerFactory) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string normalizedRunId = runId.Trim();
                ILogger logger = loggerFactory.CreateLogger("WorkflowApprovalAudit");
                const string auditSource = "user:http_api";

                if (normalizedRunId.StartsWith(WorkflowCoordinator.TaskBoundRunIdPrefix, StringComparison.Ordinal))
                {
                    string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                    BoardRepositoryContext ctx = workflowApp.ResolveTaskBoundContext(normalizedRunId, repoSelector);
                    WorkflowPendingApprovalSnapshot? taskPending = ctx.WorkflowCoordinator.GetPendingApproval(normalizedRunId);
                    LogHttpApprovalAudit(logger, "issue_nonce", "GET /api/workflows/runs/{runId}/approval", httpContext, normalizedRunId, taskPending?.TaskId, taskPending?.StepId, approved: null, succeeded: taskPending is not null);
                    if (taskPending is null)
                    {
                        return Results.Ok(new
                        {
                            runId = normalizedRunId,
                            repoId = ctx.RepoId,
                            waitingApproval = false,
                            auditSource
                        });
                    }

                    return Results.Ok(WorkflowApplicationService.BuildPendingApprovalPayload(taskPending, ctx.RepoId, auditSource));
                }

                SessionLocalPendingApproval? pending = workflowService.GetPendingApproval(normalizedRunId);
                LogHttpApprovalAudit(logger, "issue_nonce", "GET /api/workflows/runs/{runId}/approval", httpContext, normalizedRunId, taskId: null, pending?.StepId, approved: null, succeeded: pending is not null);
                if (pending is null)
                {
                    return Results.Ok(new
                    {
                        runId = normalizedRunId,
                        waitingApproval = false,
                        auditSource
                    });
                }

                return Results.Ok(WorkflowApplicationService.BuildPendingApprovalPayload(pending, auditSource));
            }));

        app.MapPost("/api/workflows/runs/{runId}/approval", async (
            string runId,
            ResolveWorkflowApprovalApiRequest request,
            HttpContext httpContext,
            SessionLocalWorkflowService workflowService,
            ILoggerFactory loggerFactory,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                string normalizedRunId = runId.Trim();
                ILogger logger = loggerFactory.CreateLogger("WorkflowApprovalAudit");
                const string auditSource = "user:http_api";
                Enum_ReworkCauseKind? explicitCauseKind = WorkflowApplicationService.ParseReworkCauseKindOptional(request.ReworkCauseKind);

                if (normalizedRunId.StartsWith(WorkflowCoordinator.TaskBoundRunIdPrefix, StringComparison.Ordinal))
                {
                    string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                    BoardRepositoryContext ctx = workflowApp.ResolveTaskBoundContext(normalizedRunId, repoSelector);
                    long? expectedTaskRevision = BoardApiEndpoints.ResolveExpectedRevision(httpContext, request.ExpectedTaskRevision);
                    string? approvalExecutionId = ctx.WorkflowRunRepository.GetRun(normalizedRunId)?.CurrentExecutionId;
                    WorkflowTaskOperationResult taskResolved = await ctx.WorkflowCoordinator
                        .ResolveApprovalAsync(
                            normalizedRunId,
                            request.Approved,
                            request.ApprovalNonce,
                            request.Note,
                            request.ApprovedScopes,
                            approvedBy: "user",
                            approvalSource: auditSource,
                            cancellationToken: cancellationToken,
                            expectedTaskRevision: expectedTaskRevision)
                        .ConfigureAwait(false);

                    LogHttpApprovalAudit(logger, "resolve_approval", "POST /api/workflows/runs/{runId}/approval", httpContext, normalizedRunId, taskResolved.Run?.TaskId, taskResolved.Run?.CurrentStepId, request.Approved, taskResolved.Succeeded);

                    if (!taskResolved.Succeeded)
                    {
                        throw new InvalidOperationException(WorkflowApplicationService.FormatDiagnostics(taskResolved.Diagnostics));
                    }

                    if (!request.Approved
                        && explicitCauseKind.HasValue
                        && explicitCauseKind.Value != Enum_ReworkCauseKind.Unknown
                        && !string.IsNullOrWhiteSpace(approvalExecutionId))
                    {
                        ctx.WorkflowRunRepository.UpdateStepReworkCause(
                            approvalExecutionId,
                            explicitCauseKind.Value,
                            Enum_CauseConfidence.Explicit,
                            request.ReworkCauseNote ?? request.Note);
                        taskResolved = taskResolved with
                        {
                            Executions = ctx.WorkflowRunRepository.GetStepExecutions(normalizedRunId)
                        };
                    }

                    return Results.Ok(WorkflowApplicationService.BuildSanitizedTaskBoundOperationPayload(taskResolved, ctx.RepoId));
                }

                string? localApprovalExecutionId = workflowService.GetRunSnapshot(normalizedRunId)?.Run.CurrentExecutionId;
                SessionLocalWorkflowOperationResult resolved = workflowService.ResolveApproval(
                    normalizedRunId,
                    request.Approved,
                    request.ApprovalNonce,
                    request.Note);

                LogHttpApprovalAudit(logger, "resolve_approval", "POST /api/workflows/runs/{runId}/approval", httpContext, normalizedRunId, taskId: null, resolved.Run?.CurrentStepId, request.Approved, resolved.Succeeded);

                if (!resolved.Succeeded)
                {
                    throw new InvalidOperationException(WorkflowApplicationService.FormatDiagnostics(resolved.Diagnostics));
                }

                if (!request.Approved
                    && explicitCauseKind.HasValue
                    && explicitCauseKind.Value != Enum_ReworkCauseKind.Unknown
                    && !string.IsNullOrWhiteSpace(localApprovalExecutionId))
                {
                    SqliteWorkflowRunRepository localRepo = new(workflowService.DatabasePath);
                    localRepo.UpdateStepReworkCause(
                        localApprovalExecutionId,
                        explicitCauseKind.Value,
                        Enum_CauseConfidence.Explicit,
                        request.ReworkCauseNote ?? request.Note);
                    SessionLocalWorkflowRunSnapshot refreshed = workflowService.GetRunSnapshotRequired(normalizedRunId);
                    resolved = resolved with { Executions = refreshed.Executions };
                }

                return Results.Ok(WorkflowApplicationService.BuildSanitizedOperationPayload(resolved));
            }).ConfigureAwait(false));

        app.MapPost("/api/workflows/runs/{runId}/resolve-escalation", async (
            string runId,
            ResolveWorkflowEscalationApiRequest request,
            HttpContext httpContext,
            ILoggerFactory loggerFactory,
            CancellationToken cancellationToken) =>
        {
            if (!UiTrustGuard.TryResolveHighRiskHttpCaller(
                httpContext,
                out OrchestratorCallerIdentity? caller,
                out IResult? forbiddenResult))
            {
                return forbiddenResult!;
            }

            if (caller is null || !caller.IsTrustedUiChannel)
            {
                return Results.Json(
                    new
                    {
                        error = "工作流升级人工裁决（resolve-escalation）仅允许人类通过受信任本机 UI 通道操作，禁止代理或未授权会话绕过。",
                        code = AgentBoard.Protocol.CliErrorCodes.APPROVAL_REQUIRES_HUMAN
                    },
                    statusCode: StatusCodes.Status403Forbidden);
            }

            return await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                string normalizedRunId = runId.Trim();
                if (!normalizedRunId.StartsWith(WorkflowCoordinator.TaskBoundRunIdPrefix, StringComparison.Ordinal))
                {
                    throw new ArgumentException($"仅 task_bound 工作流运行支持升级人工裁决（runId='{normalizedRunId}'）。");
                }

                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                BoardRepositoryContext ctx = workflowApp.ResolveTaskBoundContext(normalizedRunId, repoSelector);
                long? expectedRevision = BoardApiEndpoints.ResolveExpectedRevision(
                    httpContext,
                    request.ExpectedTaskRevision ?? request.IfRevision);

                const string auditSource = "user:http_api";
                WorkflowTaskOperationResult resolved = await ctx.WorkflowCoordinator
                    .ResolveEscalationAsync(
                        normalizedRunId,
                        decision: request.Decision,
                        note: request.Note,
                        approvedBy: "user",
                        approvalSource: auditSource,
                        autoApprovePreDeliveryApproval: request.AutoApprovePreDeliveryApproval ?? true,
                        cancellationToken: cancellationToken,
                        expectedTaskRevision: expectedRevision)
                    .ConfigureAwait(false);

                ILogger logger = loggerFactory.CreateLogger("WorkflowApprovalAudit");
                LogHttpApprovalAudit(
                    logger,
                    $"resolve_escalation:{request.Decision}",
                    "POST /api/workflows/runs/{runId}/resolve-escalation",
                    httpContext,
                    normalizedRunId,
                    resolved.Run?.TaskId,
                    resolved.Run?.CurrentStepId,
                    approved: string.Equals(request.Decision?.Trim(), "approve", StringComparison.OrdinalIgnoreCase),
                    succeeded: resolved.Succeeded);

                if (!resolved.Succeeded)
                {
                    throw new InvalidOperationException(WorkflowApplicationService.FormatDiagnostics(resolved.Diagnostics));
                }

                return Results.Ok(WorkflowApplicationService.BuildSanitizedTaskBoundOperationPayload(resolved, ctx.RepoId));
            }).ConfigureAwait(false);
        });

        app.MapGet("/api/workflows/runs/{runId}/executions/{executionId}/wait", async (
            string runId,
            string executionId,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            SessionLocalWorkflowService workflowService) =>
        {
            string normalizedRunId = runId.Trim();
            string normalizedExecId = executionId.Trim();

            try
            {
                if (normalizedRunId.StartsWith(WorkflowCoordinator.TaskBoundRunIdPrefix, StringComparison.Ordinal))
                {
                    var (routedCtx, routing) = RepoRequestResolver.ResolveWithFiveTierRouting(httpContext, repoManager);
                    if (routing.HasError)
                    {
                        return Results.Conflict(routing.ErrorPayload ?? new { error = routing.ErrorMessage, code = routing.ErrorCode });
                    }

                    BoardRepositoryContext? ctx = !string.IsNullOrWhiteSpace(routing.RepoSelector)
                        ? routedCtx
                        : repoManager.FindContextOwningWorkflowRun(normalizedRunId) ?? routedCtx;

                    if (ctx is null)
                    {
                        return Results.NotFound(new { error = $"找不到工作流运行 '{normalizedRunId}' 或对应仓库不可用。" });
                    }

                    WorkflowStepWaitSignal? signal = await ctx.WorkflowCoordinator
                        .WaitForStepExecutionAsync(normalizedRunId, normalizedExecId, httpContext.RequestAborted)
                        .ConfigureAwait(false);
                    return signal is null
                        ? Results.NotFound(new { error = $"找不到工作流运行 '{normalizedRunId}' 的步骤执行记录 '{normalizedExecId}'。" })
                        : Results.Ok(signal);
                }

                if (normalizedRunId.StartsWith(DelegatedWorkflowService.DelegatedRunIdPrefix, StringComparison.Ordinal))
                {
                    return Results.Ok(workflowApp.GetDelegationSnapshot(normalizedRunId));
                }

                if (normalizedRunId.StartsWith(SessionLocalWorkflowService.SessionLocalRunIdPrefix, StringComparison.Ordinal))
                {
                    SessionLocalWorkflowRunSnapshot? snapshot = workflowService.GetRunSnapshot(normalizedRunId);
                    if (snapshot is null)
                    {
                        return Results.NotFound(new { error = $"找不到 session_local 工作流运行 '{normalizedRunId}'。" });
                    }

                    WorkflowStepExecutionRecord? targetExec = snapshot.Executions
                        .FirstOrDefault(e => string.Equals(e.ExecutionId, normalizedExecId, StringComparison.Ordinal));
                    if (targetExec is null)
                    {
                        return Results.NotFound(new { error = $"找不到步骤执行记录 '{normalizedExecId}'。" });
                    }

                    bool IsStillActive(SessionLocalWorkflowRunSnapshot snap, WorkflowStepExecutionRecord exec) =>
                        !snap.Run.IsTerminal
                        && string.Equals(snap.Run.CurrentExecutionId, normalizedExecId, StringComparison.Ordinal)
                        && !exec.EndedAtUtc.HasValue;

                    if (!IsStillActive(snapshot, targetExec))
                    {
                        return Results.Ok(WorkflowCoordinator.BuildStepWaitSignal(snapshot.Run, targetExec, snapshot.Graph));
                    }

                    (Guid subId, var reader) = repoManager.Notifier.Subscribe();
                    try
                    {
                        while (!httpContext.RequestAborted.IsCancellationRequested)
                        {
                            SessionLocalWorkflowRunSnapshot? latest = workflowService.GetRunSnapshot(normalizedRunId);
                            if (latest is null)
                            {
                                return Results.NotFound(new { error = $"找不到工作流运行 '{normalizedRunId}'。" });
                            }

                            WorkflowStepExecutionRecord? latestExec = latest.Executions
                                .FirstOrDefault(e => string.Equals(e.ExecutionId, normalizedExecId, StringComparison.Ordinal))
                                ?? targetExec;
                            if (!IsStillActive(latest, latestExec))
                            {
                                return Results.Ok(WorkflowCoordinator.BuildStepWaitSignal(latest.Run, latestExec, latest.Graph));
                            }

                            using CancellationTokenSource delayCts = CancellationTokenSource.CreateLinkedTokenSource(httpContext.RequestAborted);
                            delayCts.CancelAfter(TimeSpan.FromSeconds(5));
                            try
                            {
                                await reader.WaitToReadAsync(delayCts.Token).ConfigureAwait(false);
                                while (reader.TryRead(out _)) { }
                            }
                            catch (OperationCanceledException) when (!httpContext.RequestAborted.IsCancellationRequested)
                            {
                                // 定时重检
                            }
                        }

                        return Results.StatusCode(StatusCodes.Status499ClientClosedRequest);
                    }
                    finally
                    {
                        repoManager.Notifier.Unsubscribe(subId);
                    }
                }

                return Results.BadRequest(new { error = $"无效的工作流运行 ID '{normalizedRunId}'。" });
            }
            catch (OperationCanceledException)
            {
                return Results.StatusCode(StatusCodes.Status499ClientClosedRequest);
            }
        });
    }

    private static readonly JsonSerializerOptions PayloadMutationJsonOptions = new(JsonSerializerDefaults.Web)
    {
        Converters = { new JsonStringEnumConverter() }
    };

    internal static object AttachOrchestratorTokenToPayload(object payload, string? orchestratorToken)
    {
        if (string.IsNullOrWhiteSpace(orchestratorToken))
        {
            return payload;
        }

        if (JsonSerializer.SerializeToNode(payload, PayloadMutationJsonOptions) is JsonObject obj)
        {
            obj["orchestratorToken"] = orchestratorToken;
            return obj;
        }

        return payload;
    }

    internal static DelegatedWorkflowStartRequest BuildDelegatedStartRequest(CliWorkflowDelegateRequest request)
        => BuildDelegatedStartRequest(request, fallbackCreatorSessionId: null, fallbackCreatorAdapterName: null, out _);

    internal static DelegatedWorkflowStartRequest BuildDelegatedStartRequest(
        CliWorkflowDelegateRequest request,
        string? fallbackCreatorSessionId,
        string? fallbackCreatorAdapterName,
        out string? issuedOrchestratorToken)
    {
        ArgumentNullException.ThrowIfNull(request);
        string workflowRef = !string.IsNullOrWhiteSpace(request.Workflow)
            ? request.Workflow.Trim()
            : (request.WorkflowId?.Trim() ?? string.Empty);
        if (string.IsNullOrWhiteSpace(workflowRef))
        {
            throw new ArgumentException("缺少必填参数：workflow（或 workflowId）。");
        }

        string dispatchMode = string.IsNullOrWhiteSpace(request.DispatchMode)
            ? "managed"
            : request.DispatchMode.Trim().ToLowerInvariant();
        if (dispatchMode is not ("managed" or "caller_driven"))
        {
            throw new ArgumentException($"不支持的 dispatchMode '{request.DispatchMode}'（仅支持 managed 或 caller_driven）。");
        }

        if (request.BudgetTokens is <= 0 || request.MaxTokens is <= 0)
        {
            throw new ArgumentException("budgetTokens / maxTokens 必须为正整数。");
        }

        if (request.BudgetCost is <= 0m || request.MaxCostUsd is <= 0m)
        {
            throw new ArgumentException("budgetCost / maxCostUsd 必须为正数。");
        }

        if (request.TimeoutSeconds is <= 0)
        {
            throw new ArgumentException("timeoutSeconds 必须为正整数。");
        }

        Dictionary<string, string>? mergedInputs = null;
        if (request.Inputs is { Count: > 0 } || request.With is { Count: > 0 })
        {
            mergedInputs = new Dictionary<string, string>(StringComparer.Ordinal);
            if (request.Inputs is not null)
            {
                foreach ((string k, string v) in request.Inputs)
                {
                    mergedInputs[k] = v;
                }
            }
            if (request.With is not null)
            {
                foreach ((string k, string v) in request.With)
                {
                    mergedInputs[k] = v;
                }
            }
        }

        bool forceCallerDriven = string.Equals(dispatchMode, "caller_driven", StringComparison.Ordinal);
        string? effectiveCreatorSessionId = !string.IsNullOrWhiteSpace(request.CreatorSessionId)
            ? request.CreatorSessionId.Trim()
            : (!string.IsNullOrWhiteSpace(fallbackCreatorSessionId) ? fallbackCreatorSessionId.Trim() : null);
        string? effectiveCreatorAdapterName = !string.IsNullOrWhiteSpace(request.CreatorAdapterName)
            ? request.CreatorAdapterName.Trim()
            : (!string.IsNullOrWhiteSpace(fallbackCreatorAdapterName) ? fallbackCreatorAdapterName.Trim() : null);
        (string plaintextToken, string tokenHash) = OrchestratorTokenHelper.IssueToken();
        issuedOrchestratorToken = plaintextToken;

        return new DelegatedWorkflowStartRequest
        {
            WorkflowRef = workflowRef,
            RepoId = string.IsNullOrWhiteSpace(request.RepoId) ? null : request.RepoId.Trim(),
            ParentRunId = string.IsNullOrWhiteSpace(request.ParentRunId) ? null : request.ParentRunId.Trim(),
            Inputs = mergedInputs,
            MaxTokens = request.BudgetTokens ?? request.MaxTokens,
            MaxCostUsd = request.BudgetCost ?? request.MaxCostUsd,
            AllowDirtyInPlace = request.AllowDirtyInPlace,
            ForceCallerDriven = forceCallerDriven,
            CallerDrivenFallback = true,
            AdapterName = string.IsNullOrWhiteSpace(request.AdapterName) ? null : request.AdapterName.Trim(),
            Model = string.IsNullOrWhiteSpace(request.Model) ? null : request.Model.Trim(),
            SessionId = string.IsNullOrWhiteSpace(request.SessionId) ? null : request.SessionId.Trim(),
            CreatorSessionId = effectiveCreatorSessionId,
            CreatorAdapterName = effectiveCreatorAdapterName,
            OrchestratorTokenHash = tokenHash,
            HardTimeout = request.TimeoutSeconds is > 0 ? TimeSpan.FromSeconds(request.TimeoutSeconds.Value) : null
        };
    }

    private static async Task<IResult> WaitDelegatedRunAsync(
        WorkflowApplicationService workflowApp,
        string runId,
        int? timeoutSeconds,
        HttpContext httpContext)
    {
        string normalizedRunId = runId.Trim();
        if (!normalizedRunId.StartsWith(DelegatedWorkflowService.DelegatedRunIdPrefix, StringComparison.Ordinal))
        {
            return Results.BadRequest(new
            {
                error = $"wait wf-run 目前仅支持 delegated 运行（以 '{DelegatedWorkflowService.DelegatedRunIdPrefix}' 开头），实际收到：'{normalizedRunId}'。",
                code = CliErrorCodes.INVALID_ARGUMENTS
            });
        }

        if (timeoutSeconds is <= 0)
        {
            return Results.BadRequest(new
            {
                error = $"timeoutSeconds 必须为正整数，实际收到：{timeoutSeconds}",
                code = CliErrorCodes.INVALID_ARGUMENTS
            });
        }

        using CancellationTokenSource? timeoutCts = timeoutSeconds is > 0
            ? CancellationTokenSource.CreateLinkedTokenSource(httpContext.RequestAborted)
            : null;
        if (timeoutCts is not null)
        {
            timeoutCts.CancelAfter(TimeSpan.FromSeconds(timeoutSeconds!.Value));
        }

        CancellationToken effectiveCt = timeoutCts?.Token ?? httpContext.RequestAborted;
        try
        {
            DelegatedRunWaitSignal signal = await workflowApp
                .WaitForDelegationTerminalAsync(normalizedRunId, effectiveCt)
                .ConfigureAwait(false);
            return Results.Ok(signal);
        }
        catch (KeyNotFoundException ex)
        {
            return Results.NotFound(new { error = ex.Message, code = CliErrorCodes.NOT_FOUND });
        }
        catch (ArgumentException ex)
        {
            return Results.BadRequest(new { error = ex.Message, code = CliErrorCodes.INVALID_ARGUMENTS });
        }
        catch (OperationCanceledException) when (!httpContext.RequestAborted.IsCancellationRequested && timeoutSeconds is > 0)
        {
            return Results.Json(
                new
                {
                    error = $"等待委派运行 '{normalizedRunId}' 终结超时（>{timeoutSeconds.Value}s）。",
                    code = "WAIT_TIMEOUT",
                    runId = normalizedRunId,
                    timeoutSeconds = timeoutSeconds.Value
                },
                statusCode: StatusCodes.Status408RequestTimeout);
        }
        catch (OperationCanceledException)
        {
            return Results.StatusCode(StatusCodes.Status499ClientClosedRequest);
        }
    }

    private static void LogHttpApprovalAudit(
        ILogger logger,
        string action,
        string endpoint,
        HttpContext httpContext,
        string runId,
        long? taskId,
        string? stepId,
        bool? approved,
        bool succeeded)
    {
        string remoteIp = httpContext.Connection.RemoteIpAddress?.ToString() ?? "<local>";
        string userAgent = httpContext.Request.Headers.UserAgent.FirstOrDefault() ?? "<unknown>";
        logger.LogInformation(
            "WorkflowApprovalAudit action={Action} source=user:http_api endpoint={Endpoint} runId={RunId} taskId={TaskId} stepId={StepId} approved={Approved} succeeded={Succeeded} remoteIp={RemoteIp} userAgent={UserAgent}",
            action,
            endpoint,
            runId,
            taskId,
            stepId ?? string.Empty,
            approved,
            succeeded,
            remoteIp,
            userAgent);
    }
}
