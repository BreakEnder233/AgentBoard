using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Models;
using AgentBoard.Server.Endpoints.Requests;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Endpoints;

public static class CollaborationApiEndpoints
{
    public static void MapCollaborationApi(this WebApplication app)
    {
        app.MapGet("/api/analytics/timeline", (HttpContext httpContext, TimelineAnalyticsService analyticsService) =>
        {
            TaskFilterQuery filter = BoardApiEndpoints.ParseFilterQuery(httpContext.Request.Query);
            TimelineReport report = analyticsService.BuildReport(
                filter.FromUtc,
                filter.ToUtc,
                filter.TagIds,
                filter.IncludeChildTags,
                filter.IncludeArchived);
            return Results.Ok(report);
        });

        app.MapGet("/api/tasks/{taskId:long}/commits", async (
            long taskId,
            int? maxCommits,
            bool? includeDiffStat,
            TaskExecutionCoordinator coordinator,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                TaskCommitInspection inspection = await coordinator.InspectTaskCommitsAsync(
                    taskId,
                    maxCommits ?? BoardCoreConsts.DEFAULT_COMMIT_INSPECT_LIMIT,
                    includeDiffStat ?? true,
                    cancellationToken).ConfigureAwait(false);
                return Results.Ok(inspection);
            }).ConfigureAwait(false));

        app.MapGet("/api/tasks/{taskId:long}/messages", (
            long taskId,
            bool? unreadOnly,
            TaskMessageService messageService) =>
            Results.Ok(messageService.GetMessages(taskId, unreadOnly ?? false)));

        app.MapPost("/api/tasks/{taskId:long}/messages", (
            long taskId,
            SendTaskMessageRequest request,
            TaskMessageService messageService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                TaskMessage created = messageService.SendMessage(taskId, request);
                return Results.Created($"/api/tasks/{taskId}/messages/{created.Id}", created);
            }));

        app.MapPost("/api/tasks/{taskId:long}/messages/ack", (
            long taskId,
            AckMessagesApiRequest? request,
            TaskMessageService messageService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                int acked = messageService.AcknowledgeMessages(taskId, request?.MessageIds);
                return Results.Ok(new { taskId, acked });
            }));

        app.MapPost("/api/tasks/{taskId:long}/start-wait", (
            long taskId,
            StartWaitApiRequest request,
            TaskBoardService boardService) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                TaskItem updated = boardService.BeginWaitingForTasks(
                    taskId,
                    request.TargetTaskIds,
                    request.Mode,
                    request.TimeoutSeconds,
                    request.Reason);
                return Results.Ok(updated);
            }));

        app.MapGet("/api/tasks/{taskId:long}/wait-collaboration", async (
            long taskId,
            CollaborationWaitHub collabWakeHub,
            HttpContext httpContext) =>
        {
            try
            {
                CollaborationWakeSignal signal = await collabWakeHub.WaitAsync(taskId, httpContext.RequestAborted).ConfigureAwait(false);
                return Results.Ok(signal);
            }
            catch (OperationCanceledException)
            {
                return Results.StatusCode(StatusCodes.Status499ClientClosedRequest);
            }
        });

        app.MapPost("/api/tasks/{taskId:long}/force-wake", (
            long taskId,
            ForceWakeApiRequest? request,
            CollaborationWaitHub collabWakeHub) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                bool woke = collabWakeHub.ForceWake(taskId, request?.Reason);
                if (!woke)
                {
                    return Results.NotFound(new { error = $"找不到工单 #{taskId}。" });
                }
                return Results.Ok(new { taskId, woken = true });
            }));

        app.MapGet("/api/maintenance/worktrees", async (
            TaskExecutionCoordinator coordinator,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                IReadOnlyList<OrphanWorktreeInfo> orphans = await coordinator.ListOrphanWorktreesAsync(cancellationToken).ConfigureAwait(false);
                return Results.Ok(orphans);
            }).ConfigureAwait(false));

        app.MapPost("/api/maintenance/worktrees/cleanup", async (
            CleanupWorktreesApiRequest? request,
            TaskExecutionCoordinator coordinator,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                int cleaned = await coordinator.CleanupOrphanWorktreesAsync(
                    request?.WorktreePaths,
                    request?.DeleteBranches ?? false,
                    cancellationToken).ConfigureAwait(false);
                return Results.Ok(new { cleaned });
            }).ConfigureAwait(false));

        app.MapPost("/api/maintenance/fast-forward-main", async (
            FastForwardMainApiRequest? request,
            TaskExecutionCoordinator coordinator,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                FastForwardMainResult result = await coordinator.ForceFastForwardLocalMainAsync(
                    request?.CleanUntracked ?? false,
                    cancellationToken).ConfigureAwait(false);
                return result.Succeeded
                    ? Results.Ok(result)
                    : Results.BadRequest(new { error = result.Message, result });
            }).ConfigureAwait(false));
    }
}
