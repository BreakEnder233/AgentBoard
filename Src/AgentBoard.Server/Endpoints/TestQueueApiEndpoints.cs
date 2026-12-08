using AgentBoard.Core.Models;
using AgentBoard.Server.Endpoints.Requests;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Endpoints;

public static class TestQueueApiEndpoints
{
    public static void MapTestQueueApi(this WebApplication app)
    {
        app.MapGet("/api/tests/queue", (HttpContext httpContext, BoardRepositoryManager repoManager) =>
        {
            BoardRepositoryContext? ctx = RepoRequestResolver.ResolveOptional(httpContext, repoManager);
            if (ctx is null)
            {
                return Results.Ok(new TestQueueSnapshot
                {
                    MaxConcurrentTestRuns = Core.Constants.BoardCoreConsts.DEFAULT_MAX_CONCURRENT_TEST_RUNS,
                    ActiveCount = 0,
                    QueuedCount = 0,
                    Running = [],
                    Queued = [],
                    RecentCompleted = []
                });
            }

            return Results.Ok(ctx.TestQueueService.GetSnapshot());
        });

        app.MapPost("/api/tests/run", async (RunTestApiRequest request, HttpContext httpContext, BoardRepositoryManager repoManager) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TestRunRecord record = await ctx.TestQueueService
                    .EnqueueTaskTestRunAsync(
                        request.TaskId,
                        request.VerifyPreset,
                        request.Filter,
                        request.TestTarget,
                        httpContext.RequestAborted)
                    .ConfigureAwait(false);
                return Results.Ok(record);
            }).ConfigureAwait(false));

        app.MapGet("/api/tests/{runId}", (string runId, HttpContext httpContext, BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TestRunRecord? record = ctx.TestQueueService.GetRun(runId);
                return record is null
                    ? Results.NotFound(new { error = $"找不到测试运行记录：{runId}" })
                    : Results.Ok(record);
            }));

        app.MapGet("/api/tests/{runId}/wait", async (
            string runId,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
        {
            BoardRepositoryContext? ctx = RepoRequestResolver.ResolveOptional(httpContext, repoManager);
            if (ctx is null)
            {
                return Results.Conflict(new { error = "当前未选择任何 Git 仓库。", code = "NO_ACTIVE_REPOSITORY" });
            }

            try
            {
                TestRunRecord? record = await ctx.TestQueueService.WaitForCompletionAsync(runId, httpContext.RequestAborted).ConfigureAwait(false);
                return record is null
                    ? Results.NotFound(new { error = $"找不到测试运行记录：{runId}" })
                    : Results.Ok(record);
            }
            catch (OperationCanceledException)
            {
                return Results.StatusCode(StatusCodes.Status499ClientClosedRequest);
            }
        });

        app.MapPost("/api/tests/{runId}/cancel", (string runId, HttpContext httpContext, BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                bool cancelled = ctx.TestQueueService.CancelQueuedRun(runId);
                return cancelled
                    ? Results.Ok(new { cancelled = true, runId })
                    : Results.BadRequest(new { error = $"测试 {runId} 不在排队中（不允许取消已开始运行的测试任务）。" });
            }));
    }
}
