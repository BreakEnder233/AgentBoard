using AgentBoard.Core.Models;
using AgentBoard.Core.Vcs;
using AgentBoard.Server.Endpoints.Requests;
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
                object result = await CheckpointService
                    .ExecuteListAsync(task, ctx.VcsProvider, cancellationToken)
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
                object result = await CheckpointService
                    .ExecuteSaveAsync(task, request?.Label, ctx.VcsProvider, ctx.BoardService, cancellationToken)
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
                object result = await CheckpointService
                    .ExecuteDiffAsync(task, fromCheckpointId ?? from, maxBytes, ctx.VcsProvider, cancellationToken)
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
                object result = await CheckpointService
                    .ExecuteFingerprintAsync(task, ctx.VcsProvider, cancellationToken)
                    .ConfigureAwait(false);
                return Results.Ok(result);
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
                object result = await CheckpointService
                    .ExecuteRollbackAsync(
                        task,
                        request?.CheckpointId ?? string.Empty,
                        ctx.VcsProvider,
                        ctx.BoardService,
                        ctx.Coordinator.WorkflowStateProbe,
                        cancellationToken,
                        options,
                        expectedRevision,
                        actorChannel: "http")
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
                object result = await CheckpointService
                    .ExecuteRollbackAsync(
                        task,
                        checkpointId,
                        ctx.VcsProvider,
                        ctx.BoardService,
                        ctx.Coordinator.WorkflowStateProbe,
                        cancellationToken,
                        options,
                        resolvedRevision,
                        actorChannel: "http")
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
        catch (Exception ex) when (BoardExceptionClassifier.TryToRestResult(ex, BoardExceptionSurface.RestApi, out IResult result))
        {
            return result;
        }
    }
}
