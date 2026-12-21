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

        app.MapGet("/api/tests/profiler", (
            int? top,
            int? recentRuns,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(ctx.TestQueueService.GetProfilerRadar(top ?? 15, recentRuns ?? 15));
            }));

        app.MapGet("/api/tests/smart-config/preview", async (
            string? preset,
            string? changedPaths,
            bool? forceFull,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                List<string>? pathsList = string.IsNullOrWhiteSpace(changedPaths)
                    ? null
                    : changedPaths
                        .Split([',', ';', '\r', '\n'], StringSplitOptions.RemoveEmptyEntries)
                        .Select(p => p.Trim())
                        .Where(p => !string.IsNullOrWhiteSpace(p))
                        .ToList();
                var preview = await ctx.TestQueueService
                    .PreviewSmartTestAsync(preset, pathsList, forceFull ?? false, httpContext.RequestAborted)
                    .ConfigureAwait(false);
                return Results.Ok(preview);
            }).ConfigureAwait(false));

        app.MapPost("/api/tests/smart-config/generate", (
            GenerateSmartTestApiRequest? request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                var draft = ctx.TestQueueService.GenerateSmartTestDraft(
                    request?.Preset,
                    request?.WriteFile ?? false,
                    request?.OutputPath);
                return Results.Ok(draft);
            }));

        app.MapGet("/api/tests/{runId}/profile", (
            string runId,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TestRunProfileSummary? profile = ctx.TestQueueService.GetRunProfile(runId);
                return profile is null
                    ? Results.NotFound(new { error = $"找不到测试运行 {runId} 的性能画像记录。" })
                    : Results.Ok(profile);
            }));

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
            var (ctx, routing) = RepoRequestResolver.ResolveWithFiveTierRouting(httpContext, repoManager);
            if (routing.HasError)
            {
                return Results.Conflict(routing.ErrorPayload ?? new { error = routing.ErrorMessage, code = routing.ErrorCode });
            }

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
