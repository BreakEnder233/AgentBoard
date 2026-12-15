using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Endpoints;

public sealed class ValidateWorkflowApiRequest
{
    public string? WorkflowId { get; set; }
    public string? YamlContent { get; set; }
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
}

public sealed class ResolveWorkflowApprovalApiRequest
{
    public bool Approved { get; set; }
    public string ApprovalNonce { get; set; } = string.Empty;
    public string? Note { get; set; }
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
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            SessionLocalWorkflowService workflowService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string workflowRef = (httpContext.Request.Query["ref"].ToString() is { Length: > 0 } r
                    ? r
                    : httpContext.Request.Query["workflowId"].ToString()).Trim();
                if (string.IsNullOrWhiteSpace(workflowRef))
                {
                    throw new ArgumentException("缺少必填查询参数：ref 或 workflowId。");
                }

                BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(httpContext, repoManager);
                WorkflowLibraryStore library = workflowService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
                if (!library.TryGet(workflowRef, out WorkflowSourceDocument? doc, out string? error) || doc is null)
                {
                    throw new KeyNotFoundException(error ?? $"未找到工作流 '{workflowRef}'。");
                }

                WorkflowCompileResult compiled = library.LoadAndCompile(doc.CanonicalRef);
                return Results.Ok(new
                {
                    canonicalRef = doc.CanonicalRef,
                    bareId = doc.BareId,
                    layer = doc.Layer,
                    isReadOnly = doc.IsReadOnly,
                    sourceSha256 = doc.SourceSha256,
                    filePath = doc.FilePath,
                    yamlContent = doc.YamlContent,
                    valid = compiled.Succeeded,
                    hasCommandVerify = compiled.Graph?.HasCommandVerify ?? false,
                    diagnostics = compiled.Diagnostics
                });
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
                List<WorkflowDiagnostic> sessionLocalDiagnostics = [];
                if (compileResult.Succeeded && compileResult.Graph is not null)
                {
                    if (compileResult.Graph.HasCommandVerify)
                    {
                        sessionLocalDiagnostics.Add(new WorkflowDiagnostic(
                            "SESSION_LOCAL_COMMAND_VERIFY_UNSUPPORTED",
                            "包含 verify(mode: command) 的工作流不支持在 session_local 模式运行。"));
                    }

                    sessionLocalDiagnostics.AddRange(
                        WorkflowGuardEvaluator.ValidateCarrierCompatibility(compileResult.Graph, WorkflowCarrierKind.SessionLocal));
                }

                bool sessionLocalCompatible = compileResult.Succeeded
                    && compileResult.Graph is not null
                    && !sessionLocalDiagnostics.Any(d => !d.IsWarning);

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
                return Results.Ok(new
                {
                    valid = compileResult.Succeeded,
                    hasCommandVerify = compileResult.Graph?.HasCommandVerify ?? false,
                    diagnostics = compileResult.Diagnostics,
                    graph = compileResult.Graph?.BuildPreview()
                });
            }));

        app.MapPost("/api/workflows/save", (
            SaveWorkflowApiRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            SessionLocalWorkflowService workflowService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
                BoardMcpWorkflowHandler handler = new(repoManager, workflowService);
                object result = handler.SaveWorkflowInternal(
                    request.WorkflowId,
                    request.YamlContent,
                    request.Scope ?? request.Layer,
                    request.TaskId,
                    repoSelector,
                    rejectCommandVerify: true);
                return Results.Ok(result);
            }));

        app.MapDelete("/api/workflows/item", (
            string? layer,
            string? scope,
            long? taskId,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            SessionLocalWorkflowService workflowService) =>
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
                BoardMcpWorkflowHandler handler = new(repoManager, workflowService);
                object result = handler.DeleteWorkflowInternal(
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
            SessionLocalWorkflowService workflowService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                SessionLocalWorkflowRunSnapshot snapshot = workflowService.GetRunSnapshotRequired(runId.Trim());
                return Results.Ok(BoardMcpWorkflowHandler.BuildSanitizedRunSnapshotPayload(snapshot));
            }));

        app.MapGet("/api/workflows/runs/{runId}/prompt", (
            string runId,
            SessionLocalWorkflowService workflowService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                SessionLocalWorkflowRunSnapshot snapshot = workflowService.GetRunSnapshotRequired(runId.Trim());
                return Results.Ok(BoardMcpWorkflowHandler.BuildSanitizedCurrentPromptPayload(snapshot));
            }));

        app.MapPost("/api/workflows/runs/{runId}/advance", (
            string runId,
            AdvanceSessionLocalWorkflowApiRequest request,
            SessionLocalWorkflowService workflowService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                SessionLocalWorkflowOperationResult advanced = workflowService.AdvanceFromAgent(
                    runId.Trim(),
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
            }));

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
            SessionLocalWorkflowService workflowService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                SessionLocalPendingApproval? pending = workflowService.GetPendingApproval(runId.Trim());
                if (pending is null)
                {
                    return Results.Ok(new
                    {
                        runId = runId.Trim(),
                        waitingApproval = false
                    });
                }

                return Results.Ok(new
                {
                    runId = pending.RunId,
                    waitingApproval = true,
                    workflowId = pending.WorkflowId,
                    workflowName = pending.WorkflowName,
                    stepId = pending.StepId,
                    stepTitle = pending.StepTitle,
                    prompt = pending.Prompt,
                    artifactPaths = pending.ArtifactPaths,
                    storageDirPath = pending.StorageDirPath,
                    requireNoteOnReject = pending.RequireNoteOnReject,
                    approvalNonce = pending.ApprovalNonce,
                    createdAtUtc = pending.CreatedAtUtc,
                    updatedAtUtc = pending.UpdatedAtUtc
                });
            }));

        app.MapPost("/api/workflows/runs/{runId}/approval", (
            string runId,
            ResolveWorkflowApprovalApiRequest request,
            SessionLocalWorkflowService workflowService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                SessionLocalWorkflowOperationResult resolved = workflowService.ResolveApproval(
                    runId.Trim(),
                    request.Approved,
                    request.ApprovalNonce,
                    request.Note);

                if (!resolved.Succeeded)
                {
                    throw new InvalidOperationException(BoardMcpWorkflowHandler.FormatDiagnostics(resolved.Diagnostics));
                }

                return Results.Ok(BoardMcpWorkflowHandler.BuildSanitizedOperationPayload(resolved));
            }));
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
