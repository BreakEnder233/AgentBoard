using AgentBoard.Core.Models;
using AgentBoard.Server.Endpoints.Requests;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Endpoints;

public static class ScheduledTaskApiEndpoints
{
    public static void MapScheduledTaskApi(this WebApplication app)
    {
        app.MapGet("/api/schedules", (HttpContext httpContext, BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(ctx.ScheduledTaskService.GetAllSchedules());
            }));

        app.MapGet("/api/schedules/{scheduleId:long}", (long scheduleId, HttpContext httpContext, BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                ScheduledTaskItem? item = ctx.ScheduledTaskService.GetSchedule(scheduleId);
                return item is null
                    ? Results.NotFound(new { error = $"找不到定时任务 #{scheduleId}。" })
                    : Results.Ok(item);
            }));

        app.MapPost("/api/schedules", (CreateScheduledTaskRequest request, HttpContext httpContext, BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                ScheduledTaskItem created = ctx.ScheduledTaskService.CreateSchedule(request);
                return Results.Created($"/api/schedules/{created.Id}", created);
            }));

        app.MapPut("/api/schedules/{scheduleId:long}", (long scheduleId, UpdateScheduledTaskRequest request, HttpContext httpContext, BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(ctx.ScheduledTaskService.UpdateSchedule(scheduleId, request));
            }));

        app.MapDelete("/api/schedules/{scheduleId:long}", (long scheduleId, HttpContext httpContext, BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                bool deleted = ctx.ScheduledTaskService.DeleteSchedule(scheduleId);
                return Results.Ok(new { deleted, scheduleId });
            }));

        app.MapPost("/api/schedules/{scheduleId:long}/toggle", (long scheduleId, ToggleScheduleApiRequest request, HttpContext httpContext, BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(ctx.ScheduledTaskService.SetEnabled(scheduleId, request.Enabled));
            }));

        app.MapPost("/api/schedules/{scheduleId:long}/trigger", async (
            long scheduleId,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(await ctx.ScheduledTaskService.TriggerNowAsync(scheduleId, cancellationToken: cancellationToken).ConfigureAwait(false));
            }).ConfigureAwait(false));

        app.MapPost("/api/schedules/{scheduleId:long}/clear-warning", (long scheduleId, HttpContext httpContext, BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(ctx.ScheduledTaskService.ClearOverlapWarning(scheduleId));
            }));
    }
}
