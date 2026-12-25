using AgentBoard.Core.Models;
using AgentBoard.Core.Vcs;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Endpoints;

/// <summary>
/// 工单仓外检查点 HTTP API（全 6 种 VCS/隔离模式）：
/// 统一托管列表、保存、Diff、当前工作区指纹查询与诚实回滚（支持 force、expectedWorkspaceFingerprint、expectedRevision / X-AgentBoard-If-Revision），
/// 命中人工分叉冲突统一返回 HTTP 409 与结构化 <c>WORKSPACE_DIVERGED</c> 载荷。
/// </summary>
public static class CheckpointApiEndpoints
{
    public static void MapCheckpointApi(this WebApplication app)
    {
        app.MapGet("/api/tasks/{taskId:long}/checkpoints", async (
            long taskId,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await ExecuteCheckpointSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TaskItem task = ctx.BoardService.GetTaskDetail(taskId)?.Task
                    ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
                object result = await BoardMcpToolDispatcher
                    .ExecuteCheckpointListAsync(task, ctx.VcsProvider, cancellationToken)
                    .ConfigureAwait(false);
                return Results.Ok(result);
            }).ConfigureAwait(false));

        app.MapPost("/api/tasks/{taskId:long}/checkpoints", async (
            long taskId,
            SaveCheckpointApiRequest? request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await ExecuteCheckpointSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TaskItem task = ctx.BoardService.GetTaskDetail(taskId)?.Task
                    ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
                object result = await BoardMcpToolDispatcher
                    .ExecuteCheckpointSaveAsync(task, request?.Label, ctx.VcsProvider, ctx.BoardService, cancellationToken)
                    .ConfigureAwait(false);
                return Results.Ok(result);
            }).ConfigureAwait(false));

        app.MapGet("/api/tasks/{taskId:long}/checkpoints/diff", async (
            long taskId,
            string? fromCheckpointId,
            string? from,
            int? maxBytes,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await ExecuteCheckpointSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TaskItem task = ctx.BoardService.GetTaskDetail(taskId)?.Task
                    ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
                object result = await BoardMcpToolDispatcher
                    .ExecuteCheckpointDiffAsync(task, fromCheckpointId ?? from, maxBytes, ctx.VcsProvider, cancellationToken)
                    .ConfigureAwait(false);
                return Results.Ok(result);
            }).ConfigureAwait(false));

        app.MapGet("/api/tasks/{taskId:long}/checkpoints/fingerprint", async (
            long taskId,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await ExecuteCheckpointSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TaskItem task = ctx.BoardService.GetTaskDetail(taskId)?.Task
                    ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
                string fingerprint = await ctx.VcsProvider
                    .ComputeWorkspaceFingerprintAsync(task, cancellationToken)
                    .ConfigureAwait(false);
                return Results.Ok(new
                {
                    taskId = task.Id,
                    revision = task.Revision,
                    workspaceFingerprint = fingerprint
                });
            }).ConfigureAwait(false));

        app.MapPost("/api/tasks/{taskId:long}/checkpoints/rollback", async (
            long taskId,
            RollbackCheckpointApiRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await ExecuteCheckpointSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TaskItem task = ctx.BoardService.GetTaskDetail(taskId)?.Task
                    ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
                long? expectedRevision = BoardApiEndpoints.ResolveExpectedRevision(httpContext, request?.ExpectedRevision);
                VcsCheckpointRollbackOptions options = new()
                {
                    Force = request?.Force ?? false,
                    ExpectedWorkspaceFingerprint = !string.IsNullOrWhiteSpace(request?.ExpectedWorkspaceFingerprint)
                        ? request!.ExpectedWorkspaceFingerprint
                        : request?.ExpectedFingerprint
                };
                object result = await CheckpointRollbackGuard
                    .ExecuteRollbackAsync(
                        task,
                        request?.CheckpointId ?? string.Empty,
                        options,
                        expectedRevision,
                        ctx.VcsProvider,
                        ctx.BoardService,
                        ctx.Coordinator.WorkflowStateProbe,
                        actorChannel: "http",
                        cancellationToken)
                    .ConfigureAwait(false);
                return Results.Ok(result);
            }).ConfigureAwait(false));

        app.MapPost("/api/tasks/{taskId:long}/checkpoints/{checkpointId}/rollback", async (
            long taskId,
            string checkpointId,
            bool? force,
            string? expectedWorkspaceFingerprint,
            string? expectedFingerprint,
            long? expectedRevision,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await ExecuteCheckpointSafeAsync(async () =>
            {
                RollbackCheckpointApiRequest? request = null;
                if (httpContext.Request.HasJsonContentType())
                {
                    request = await httpContext.Request
                        .ReadFromJsonAsync<RollbackCheckpointApiRequest>(cancellationToken)
                        .ConfigureAwait(false);
                }

                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TaskItem task = ctx.BoardService.GetTaskDetail(taskId)?.Task
                    ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
                long? resolvedRevision = BoardApiEndpoints.ResolveExpectedRevision(
                    httpContext,
                    request?.ExpectedRevision ?? expectedRevision);
                VcsCheckpointRollbackOptions options = new()
                {
                    Force = request?.Force ?? force ?? false,
                    ExpectedWorkspaceFingerprint = !string.IsNullOrWhiteSpace(request?.ExpectedWorkspaceFingerprint)
                        ? request!.ExpectedWorkspaceFingerprint
                        : (!string.IsNullOrWhiteSpace(request?.ExpectedFingerprint)
                            ? request!.ExpectedFingerprint
                            : (!string.IsNullOrWhiteSpace(expectedWorkspaceFingerprint)
                                ? expectedWorkspaceFingerprint
                                : expectedFingerprint))
                };
                object result = await CheckpointRollbackGuard
                    .ExecuteRollbackAsync(
                        task,
                        checkpointId,
                        options,
                        resolvedRevision,
                        ctx.VcsProvider,
                        ctx.BoardService,
                        ctx.Coordinator.WorkflowStateProbe,
                        actorChannel: "http",
                        cancellationToken)
                    .ConfigureAwait(false);
                return Results.Ok(result);
            }).ConfigureAwait(false));
    }

    private static async Task<IResult> ExecuteCheckpointSafeAsync(Func<Task<IResult>> action)
    {
        try
        {
            return await action().ConfigureAwait(false);
        }
        catch (WorkspaceDivergedException ex)
        {
            return Results.Json(ex.ToPayload(), statusCode: StatusCodes.Status409Conflict);
        }
        catch (StaleRevisionException ex)
        {
            return Results.Json(ex.ToPayload(), statusCode: StatusCodes.Status409Conflict);
        }
        catch (GovernanceGateException ex)
        {
            return Results.Json(ex.ToPayload(), statusCode: StatusCodes.Status409Conflict);
        }
        catch (NoActiveRepositoryException ex)
        {
            return Results.Conflict(new { error = ex.Message, code = "NO_ACTIVE_REPOSITORY" });
        }
        catch (DirectoryNotFoundException ex)
        {
            return Results.BadRequest(new { error = ex.Message });
        }
        catch (KeyNotFoundException ex)
        {
            return Results.NotFound(new { error = ex.Message });
        }
        catch (Exception ex) when (ex is ArgumentException or InvalidOperationException)
        {
            return Results.BadRequest(new { error = ex.Message });
        }
    }
}

public sealed class SaveCheckpointApiRequest
{
    public string? Label { get; set; }
}

public sealed class RollbackCheckpointApiRequest
{
    public string? CheckpointId { get; set; }
    public bool? Force { get; set; }
    public string? ExpectedWorkspaceFingerprint { get; set; }
    public string? ExpectedFingerprint { get; set; }
    public long? ExpectedRevision { get; set; }
}
