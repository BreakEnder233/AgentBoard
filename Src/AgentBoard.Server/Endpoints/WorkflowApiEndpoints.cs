using System.Text.Json;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Endpoints;

public sealed class SimulateWorkflowApiRequest
{
    public string? WorkflowId { get; set; }
    public string? YamlContent { get; set; }
    public string? Layer { get; set; }
    public string? Scope { get; set; }
    public string? Carrier { get; set; }
    public Dictionary<string, string>? Inputs { get; set; }
    public JsonElement? ScriptedOutcomes { get; set; }
}

public sealed class ValidateWorkflowApiRequest
{
    public string? WorkflowId { get; set; }
    public string? YamlContent { get; set; }
    public string? Layer { get; set; }
    public string? Scope { get; set; }
}

public sealed class ParseWorkflowApiRequest
{
    public string? YamlContent { get; set; }
    public string? WorkflowId { get; set; }
    public string? Layer { get; set; }
    public string? Scope { get; set; }
}

public sealed class SerializeWorkflowApiRequest
{
    public JsonElement? Definition { get; set; }
    public string? WorkflowId { get; set; }
    public string? Layer { get; set; }
    public string? Scope { get; set; }
}

public sealed class SaveWorkflowApiRequest
{
    public string WorkflowId { get; set; } = string.Empty;
    public string YamlContent { get; set; } = string.Empty;
    public string? Scope { get; set; }
    public string? Layer { get; set; }
    public long? TaskId { get; set; }
    public bool? TrustCommandVerify { get; set; }
    public string? ExpectedSourceSha256 { get; set; }
}

public sealed class StartSessionLocalWorkflowApiRequest
{
    public string WorkflowId { get; set; } = string.Empty;
    public Dictionary<string, string>? Inputs { get; set; }
    public string? SessionId { get; set; }
    public string? AdapterName { get; set; }
    public string? Model { get; set; }
}

public sealed class AdvanceSessionLocalWorkflowApiRequest
{
    public string StepToken { get; set; } = string.Empty;
    public string? StepId { get; set; }
    public bool? Succeeded { get; set; }
    public string? BranchName { get; set; }
    public string? Verdict { get; set; }
    public string? Summary { get; set; }
    public string? Output { get; set; }
    public string? ArtifactPath { get; set; }
    public Dictionary<string, string>? Artifacts { get; set; }
    public Dictionary<string, string>? Fields { get; set; }
    public string? Error { get; set; }
    public string? SessionId { get; set; }
    public string? AdapterName { get; set; }
    public string? Model { get; set; }
    public string? ReworkCauseKind { get; set; }
    public string? ReworkCauseNote { get; set; }
}

public sealed class ResolveWorkflowApprovalApiRequest
{
    public bool Approved { get; set; }
    public string ApprovalNonce { get; set; } = string.Empty;
    public string? Note { get; set; }
    public List<string>? ApprovedScopes { get; set; }
    public long? ExpectedTaskRevision { get; set; }
    public string? ReworkCauseKind { get; set; }
    public string? ReworkCauseNote { get; set; }
}

public sealed class UpdateLessonLifecycleApiRequest
{
    public string? Action { get; set; }
    public string? Status { get; set; }
    public string? PromotedTargetRef { get; set; }
    public string? TargetRef { get; set; }
}

public sealed class CancelWorkflowRunApiRequest
{
    public string? Reason { get; set; }
}

/// <summary>
/// 工作流库与 session_local 运行态/审批 HTTP API 端点（零仓库模式可用）。
/// </summary>
public static class WorkflowApiEndpoints
{
    public static void MapWorkflowApi(this WebApplication app)
    {
        BoardMcpWorkflowHandler sharedWorkflowHandler = app.Services.GetService<BoardMcpWorkflowHandler>()
            ?? new BoardMcpWorkflowHandler(
                app.Services.GetRequiredService<BoardRepositoryManager>(),
                app.Services.GetRequiredService<SessionLocalWorkflowService>(),
                logger: app.Services.GetService<ILogger<BoardMcpWorkflowHandler>>());

        app.MapGet("/api/workflows", (
            string? layer,
            string? kind,
            bool? includeShadowed,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            SessionLocalWorkflowService workflowService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(httpContext, repoManager);
                WorkflowSourceLayer? layerFilter = ParseLayerOptional(layer);
                WorkflowKind? kindFilter = ParseKindOptional(kind);
                WorkflowLibraryStore library = workflowService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
                IReadOnlyList<WorkflowLibrarySummary> items = library.List(layerFilter, kindFilter, includeShadowed ?? false);

                return Results.Ok(new
                {
                    repoId = ctx?.RepoId,
                    hasRepoLibrary = ctx is not null,
                    globalWorkflowsRoot = library.GlobalWorkflowsRoot,
                    repoWorkflowsRoot = library.RepoWorkflowsRoot,
                    workflows = items
                });
            }));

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
                object item = sharedWorkflowHandler.GetWorkflowItemInternal(workflowRef, repoSelector);
                return Results.Ok(item);
            }));

        app.MapPost("/api/workflows/parse", (
            ParseWorkflowApiRequest request,
            HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                object result = sharedWorkflowHandler.ParseWorkflowInternal(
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
                object result = sharedWorkflowHandler.SerializeWorkflowInternal(
                    request.Definition.Value,
                    request.WorkflowId,
                    request.Layer ?? request.Scope,
                    repoSelector);
                return Results.Ok(result);
            }));

        app.MapPost("/api/workflows/validate", (
            ValidateWorkflowApiRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            SessionLocalWorkflowService workflowService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(httpContext, repoManager);
                WorkflowCompileResult compileResult = CompileFromRequest(request, ctx, workflowService);
                (List<WorkflowDiagnostic> sessionLocalDiagnostics, bool sessionLocalCompatible) =
                    BoardMcpWorkflowHandler.EvaluateSessionLocalDiagnostics(compileResult);

                return Results.Ok(new
                {
                    valid = compileResult.Succeeded,
                    hasCommandVerify = compileResult.Graph?.HasCommandVerify ?? false,
                    sessionLocalCompatible,
                    diagnostics = compileResult.Diagnostics,
                    sessionLocalDiagnostics,
                    preview = compileResult.Graph?.BuildPreview()
                });
            }));

        app.MapPost("/api/workflows/preview-graph", (
            ValidateWorkflowApiRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            SessionLocalWorkflowService workflowService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(httpContext, repoManager);
                WorkflowCompileResult compileResult = CompileFromRequest(request, ctx, workflowService);
                WorkflowGraphPreview? preview = compileResult.Graph?.BuildPreview();
                return Results.Ok(new
                {
                    valid = compileResult.Succeeded,
                    hasCommandVerify = compileResult.Graph?.HasCommandVerify ?? false,
                    diagnostics = compileResult.Diagnostics,
                    mermaid = preview?.Mermaid,
                    graph = preview
                });
            }));

        app.MapGet("/api/skills", (
            string? layer,
            bool? includeShadowed,
            string? tag,
            HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                object result = sharedWorkflowHandler.ListSkillsInternal(layer, includeShadowed ?? false, tag, repoSelector);
                return Results.Ok(result);
            }));

        app.MapGet("/api/workflows/schema", (HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                WorkflowSchemaDescription schema = sharedWorkflowHandler.DescribeSchemaInternal(repoSelector);
                return Results.Ok(schema);
            }));

        app.MapPost("/api/workflows/simulate", (
            SimulateWorkflowApiRequest request,
            HttpContext httpContext) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                Dictionary<string, IReadOnlyList<WorkflowScriptedOutcome>>? scripted = request.ScriptedOutcomes.HasValue
                    ? BoardMcpWorkflowHandler.ParseScriptedOutcomesElement(request.ScriptedOutcomes.Value)
                    : null;
                WorkflowSimulationResult simResult = sharedWorkflowHandler.SimulateWorkflowInternal(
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
                WorkflowAnalyticsResult analytics = sharedWorkflowHandler.GetAnalyticsInternal(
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
                object result = sharedWorkflowHandler.EvaluateLessonLifecycleInternal(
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
                object result = sharedWorkflowHandler.UpdateLessonLifecycleInternal(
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
                WorkflowTraceResult trace = sharedWorkflowHandler.ExportTraceInternal(taskId, runId, budgetBytes, repoSelector);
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

                try
                {
                    object result = await sharedWorkflowHandler.SaveWorkflowInternalAsync(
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
                }
                catch (WorkflowConflictException ex)
                {
                    return Results.Conflict(new
                    {
                        error = ex.Message,
                        code = "WORKFLOW_CONFLICT",
                        expectedSourceSha256 = ex.ExpectedSourceSha256,
                        actualSourceSha256 = ex.ActualSourceSha256
                    });
                }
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
                object result = sharedWorkflowHandler.DeleteWorkflowInternal(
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
                        runs = taskRuns.Select(BoardMcpWorkflowHandler.BuildSanitizedRunSummary).ToList()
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
                    runs = runs.Select(BoardMcpWorkflowHandler.BuildSanitizedRunSummary).ToList()
                });
            }));

        app.MapPost("/api/workflows/runs", (
            StartSessionLocalWorkflowApiRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            SessionLocalWorkflowService workflowService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(httpContext, repoManager);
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
                    throw new InvalidOperationException(BoardMcpWorkflowHandler.FormatDiagnostics(started.Diagnostics));
                }

                return Results.Ok(BoardMcpWorkflowHandler.BuildSanitizedOperationPayload(started));
            }));

        app.MapGet("/api/workflows/runs/{runId}", (
            string runId,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            SessionLocalWorkflowService workflowService,
            ILoggerFactory loggerFactory) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string normalizedRunId = runId.Trim();
                ILogger logger = loggerFactory.CreateLogger("WorkflowApprovalAudit");
                const string auditSource = "user:http_api";

                if (normalizedRunId.StartsWith(WorkflowCoordinator.TaskBoundRunIdPrefix, StringComparison.Ordinal))
                {
                    BoardRepositoryContext ctx = ResolveTaskBoundContext(httpContext, repoManager, normalizedRunId);
                    WorkflowTaskRunSnapshot snapshot = ctx.WorkflowCoordinator.GetRunSnapshot(normalizedRunId)
                        ?? throw new KeyNotFoundException($"找不到 task_bound 工作流运行 '{normalizedRunId}'。");
                    WorkflowPendingApprovalSnapshot? pending = ctx.WorkflowCoordinator.GetPendingApproval(normalizedRunId);
                    if (pending is not null)
                    {
                        LogHttpApprovalAudit(logger, "issue_nonce", "GET /api/workflows/runs/{runId}", httpContext, normalizedRunId, pending.TaskId, pending.StepId, approved: null, succeeded: true);
                    }

                    return Results.Ok(BoardMcpWorkflowHandler.BuildHttpTaskBoundRunDetailPayload(snapshot, pending, ctx.RepoId, auditSource));
                }

                if (normalizedRunId.StartsWith(SessionLocalWorkflowService.SessionLocalRunIdPrefix, StringComparison.Ordinal))
                {
                    SessionLocalWorkflowRunSnapshot snapshot = workflowService.GetRunSnapshotRequired(normalizedRunId);
                    SessionLocalPendingApproval? pending = workflowService.GetPendingApproval(normalizedRunId);
                    if (pending is not null)
                    {
                        LogHttpApprovalAudit(logger, "issue_nonce", "GET /api/workflows/runs/{runId}", httpContext, normalizedRunId, taskId: null, pending.StepId, approved: null, succeeded: true);
                    }

                    return Results.Ok(BoardMcpWorkflowHandler.BuildHttpRunDetailPayload(snapshot, pending, auditSource));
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
                WorkflowTraceResult trace = sharedWorkflowHandler.ExportTraceInternal(taskId: null, runId, budgetBytes, repoSelector);
                return Results.Ok(trace);
            }));

        app.MapGet("/api/workflows/runs/{runId}/prompt", (
            string runId,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            SessionLocalWorkflowService workflowService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string normalizedRunId = runId.Trim();
                if (normalizedRunId.StartsWith(WorkflowCoordinator.TaskBoundRunIdPrefix, StringComparison.Ordinal))
                {
                    BoardRepositoryContext ctx = ResolveTaskBoundContext(httpContext, repoManager, normalizedRunId);
                    WorkflowTaskRunSnapshot snapshot = ctx.WorkflowCoordinator.GetRunSnapshot(normalizedRunId)
                        ?? throw new KeyNotFoundException($"找不到 task_bound 工作流运行 '{normalizedRunId}'。");
                    return Results.Ok(BoardMcpWorkflowHandler.BuildSanitizedTaskBoundCurrentPromptPayload(snapshot, ctx.RepoId));
                }

                SessionLocalWorkflowRunSnapshot localSnapshot = workflowService.GetRunSnapshotRequired(normalizedRunId);
                return Results.Ok(BoardMcpWorkflowHandler.BuildSanitizedCurrentPromptPayload(localSnapshot));
            }));

        app.MapPost("/api/workflows/runs/{runId}/advance", async (
            string runId,
            AdvanceSessionLocalWorkflowApiRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            SessionLocalWorkflowService workflowService,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                string normalizedRunId = runId.Trim();
                if (normalizedRunId.StartsWith(WorkflowCoordinator.TaskBoundRunIdPrefix, StringComparison.Ordinal))
                {
                    BoardRepositoryContext ctx = ResolveTaskBoundContext(httpContext, repoManager, normalizedRunId);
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
                                ReworkCauseKind = BoardMcpWorkflowHandler.ParseReworkCauseKindOptional(request.ReworkCauseKind),
                                ReworkCauseNote = request.ReworkCauseNote
                            },
                            cancellationToken)
                        .ConfigureAwait(false);

                    if (!taskAdvanced.Succeeded)
                    {
                        throw new InvalidOperationException(BoardMcpWorkflowHandler.FormatDiagnostics(taskAdvanced.Diagnostics));
                    }

                    return Results.Ok(BoardMcpWorkflowHandler.BuildSanitizedTaskBoundOperationPayload(taskAdvanced, ctx.RepoId));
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
                    throw new InvalidOperationException(BoardMcpWorkflowHandler.FormatDiagnostics(advanced.Diagnostics));
                }

                return Results.Ok(BoardMcpWorkflowHandler.BuildSanitizedOperationPayload(advanced));
            }).ConfigureAwait(false));

        app.MapPost("/api/workflows/runs/{runId}/cancel", (
            string runId,
            CancelWorkflowRunApiRequest? request,
            SessionLocalWorkflowService workflowService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                SessionLocalWorkflowOperationResult cancelled = workflowService.CancelRun(runId.Trim(), request?.Reason);
                if (!cancelled.Succeeded)
                {
                    throw new InvalidOperationException(BoardMcpWorkflowHandler.FormatDiagnostics(cancelled.Diagnostics));
                }

                return Results.Ok(BoardMcpWorkflowHandler.BuildSanitizedOperationPayload(cancelled));
            }));

        app.MapGet("/api/workflows/runs/{runId}/approval", (
            string runId,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            SessionLocalWorkflowService workflowService,
            ILoggerFactory loggerFactory) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string normalizedRunId = runId.Trim();
                ILogger logger = loggerFactory.CreateLogger("WorkflowApprovalAudit");
                const string auditSource = "user:http_api";

                if (normalizedRunId.StartsWith(WorkflowCoordinator.TaskBoundRunIdPrefix, StringComparison.Ordinal))
                {
                    BoardRepositoryContext ctx = ResolveTaskBoundContext(httpContext, repoManager, normalizedRunId);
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

                    return Results.Ok(BoardMcpWorkflowHandler.BuildPendingApprovalPayload(taskPending, ctx.RepoId, auditSource));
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

                return Results.Ok(BoardMcpWorkflowHandler.BuildPendingApprovalPayload(pending, auditSource));
            }));

        app.MapPost("/api/workflows/runs/{runId}/approval", async (
            string runId,
            ResolveWorkflowApprovalApiRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            SessionLocalWorkflowService workflowService,
            ILoggerFactory loggerFactory,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                string normalizedRunId = runId.Trim();
                ILogger logger = loggerFactory.CreateLogger("WorkflowApprovalAudit");
                const string auditSource = "user:http_api";
                Enum_ReworkCauseKind? explicitCauseKind = BoardMcpWorkflowHandler.ParseReworkCauseKindOptional(request.ReworkCauseKind);

                if (normalizedRunId.StartsWith(WorkflowCoordinator.TaskBoundRunIdPrefix, StringComparison.Ordinal))
                {
                    BoardRepositoryContext ctx = ResolveTaskBoundContext(httpContext, repoManager, normalizedRunId);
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
                        throw new InvalidOperationException(BoardMcpWorkflowHandler.FormatDiagnostics(taskResolved.Diagnostics));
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

                    return Results.Ok(BoardMcpWorkflowHandler.BuildSanitizedTaskBoundOperationPayload(taskResolved, ctx.RepoId));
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
                    throw new InvalidOperationException(BoardMcpWorkflowHandler.FormatDiagnostics(resolved.Diagnostics));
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

                return Results.Ok(BoardMcpWorkflowHandler.BuildSanitizedOperationPayload(resolved));
            }).ConfigureAwait(false));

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

    private static BoardRepositoryContext? ResolveOptionalOrThrowIfExplicitMissing(
        HttpContext httpContext,
        BoardRepositoryManager repoManager)
    {
        string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
        if (!string.IsNullOrWhiteSpace(repoSelector))
        {
            return repoManager.TryGetContext(repoSelector)
                ?? throw new NoActiveRepositoryException($"找不到指定仓库 '{repoSelector}'（或该仓库目录不可用）。");
        }

        return repoManager.TryGetContext(null);
    }

    private static BoardRepositoryContext ResolveTaskBoundContext(
        HttpContext httpContext,
        BoardRepositoryManager repoManager,
        string runId)
    {
        string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
        if (!string.IsNullOrWhiteSpace(repoSelector))
        {
            BoardRepositoryContext explicitCtx = repoManager.TryGetContext(repoSelector)
                ?? throw new NoActiveRepositoryException($"找不到指定仓库 '{repoSelector}'（或该仓库目录不可用）。");
            if (explicitCtx.WorkflowRunRepository.GetRun(runId) is null)
            {
                throw new KeyNotFoundException($"在指定仓库 '{explicitCtx.RepoId}' 中找不到 task_bound 工作流运行 '{runId}'。");
            }

            return explicitCtx;
        }

        return repoManager.FindContextOwningWorkflowRun(runId)
            ?? throw new KeyNotFoundException($"找不到 task_bound 工作流运行 '{runId}'（已跨全部仓库反查）。");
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

    private static WorkflowCompileResult CompileFromRequest(
        ValidateWorkflowApiRequest request,
        BoardRepositoryContext? ctx,
        SessionLocalWorkflowService workflowService)
    {
        WorkflowLibraryStore library = workflowService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
        if (!string.IsNullOrWhiteSpace(request.YamlContent))
        {
            string bareId = "inline";
            WorkflowSourceLayer targetLayer = ParseLayerOptional(request.Layer ?? request.Scope) ?? WorkflowSourceLayer.Global;
            if (!string.IsNullOrWhiteSpace(request.WorkflowId))
            {
                if (!WorkflowLibraryStore.TryParseWorkflowRef(
                        request.WorkflowId,
                        out WorkflowSourceLayer? explicitLayer,
                        out string parsedBareId,
                        out string? parseError))
                {
                    return new WorkflowCompileResult(false, null, [new WorkflowDiagnostic("INVALID_WORKFLOW_ID", parseError ?? "无效的工作流 ID。")]);
                }

                bareId = parsedBareId;
                if (explicitLayer.HasValue)
                {
                    targetLayer = explicitLayer.Value;
                }
            }

            return library.ValidateYaml(request.YamlContent, bareId, targetLayer);
        }

        if (!string.IsNullOrWhiteSpace(request.WorkflowId))
        {
            return library.LoadAndCompile(request.WorkflowId.Trim());
        }

        throw new ArgumentException("需要提供 yamlContent 或 workflowId。");
    }

    private static WorkflowSourceLayer? ParseLayerOptional(string? raw)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            return null;
        }

        return raw.Trim().ToLowerInvariant() switch
        {
            "builtin" => WorkflowSourceLayer.Builtin,
            "global" => WorkflowSourceLayer.Global,
            "repo" => WorkflowSourceLayer.Repo,
            _ => throw new ArgumentException($"不支持的工作流层级 '{raw}'（支持 builtin / global / repo）。")
        };
    }

    private static WorkflowKind? ParseKindOptional(string? raw)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            return null;
        }

        return raw.Trim().ToLowerInvariant() switch
        {
            "workflow" => WorkflowKind.Workflow,
            "subflow" => WorkflowKind.Subflow,
            _ => throw new ArgumentException($"不支持的工作流类型 '{raw}'（支持 workflow / subflow）。")
        };
    }
}
