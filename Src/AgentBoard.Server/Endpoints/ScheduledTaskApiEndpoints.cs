using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Server.Endpoints.Requests;

namespace AgentBoard.Server.Endpoints;

public static class ScheduledTaskApiEndpoints
{
    public static void MapScheduledTaskApi(this WebApplication app)
    {
        app.MapGet("/api/schedules", (ScheduledTaskService scheduleService) =>
            Results.Ok(scheduleService.GetAllSchedules()));

        app.MapGet("/api/schedules/{scheduleId:long}", (long scheduleId, ScheduledTaskService scheduleService) =>
        {
            ScheduledTaskItem? item = scheduleService.GetSchedule(scheduleId);
            return item is null
                ? Results.NotFound(new { error = $"找不到定时任务 #{scheduleId}。" })
                : Results.Ok(item);
        });

        app.MapPost("/api/schedules", (CreateScheduledTaskRequest request, ScheduledTaskService scheduleService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                ScheduledTaskItem created = scheduleService.CreateSchedule(request);
                return Results.Created($"/api/schedules/{created.Id}", created);
            }));

        app.MapPut("/api/schedules/{scheduleId:long}", (long scheduleId, UpdateScheduledTaskRequest request, ScheduledTaskService scheduleService) =>
            BoardApiEndpoints.ExecuteSafe(() => Results.Ok(scheduleService.UpdateSchedule(scheduleId, request))));

        app.MapDelete("/api/schedules/{scheduleId:long}", (long scheduleId, ScheduledTaskService scheduleService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                bool deleted = scheduleService.DeleteSchedule(scheduleId);
                return Results.Ok(new { deleted, scheduleId });
            }));

        app.MapPost("/api/schedules/{scheduleId:long}/toggle", (long scheduleId, ToggleScheduleApiRequest request, ScheduledTaskService scheduleService) =>
            BoardApiEndpoints.ExecuteSafe(() => Results.Ok(scheduleService.SetEnabled(scheduleId, request.Enabled))));

        app.MapPost("/api/schedules/{scheduleId:long}/trigger", async (
            long scheduleId,
            ScheduledTaskService scheduleService,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
                Results.Ok(await scheduleService.TriggerNowAsync(scheduleId, cancellationToken: cancellationToken).ConfigureAwait(false)))
            .ConfigureAwait(false));

        app.MapPost("/api/schedules/{scheduleId:long}/clear-warning", (long scheduleId, ScheduledTaskService scheduleService) =>
            BoardApiEndpoints.ExecuteSafe(() => Results.Ok(scheduleService.ClearOverlapWarning(scheduleId))));
    }
}
