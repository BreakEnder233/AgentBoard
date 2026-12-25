using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;
using AgentBoard.Git.Models;
using AgentBoard.Server.Endpoints.Requests;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Endpoints;

public static class CollaborationApiEndpoints
{
    public static void MapCollaborationApi(this WebApplication app)
    {
        app.MapGet("/api/analytics/timeline", (HttpContext httpContext, BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TaskFilterQuery filter = BoardApiEndpoints.ParseFilterQuery(httpContext.Request.Query);
                TimelineReport report = ctx.TimelineService.BuildReport(
                    filter.FromUtc,
                    filter.ToUtc,
                    filter.TagIds,
                    filter.IncludeChildTags,
                    filter.IncludeArchived);
                return Results.Ok(report);
            }));

        app.MapGet("/api/tasks/{taskId:long}/commits", async (
            long taskId,
            int? maxCommits,
            bool? includeDiffStat,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TaskCommitInspection inspection = await ctx.Coordinator.InspectTaskCommitsAsync(
                    taskId,
                    maxCommits ?? BoardCoreConsts.DEFAULT_COMMIT_INSPECT_LIMIT,
                    includeDiffStat ?? true,
                    cancellationToken).ConfigureAwait(false);
                return Results.Ok(inspection);
            }).ConfigureAwait(false));

        app.MapGet("/api/tasks/{taskId:long}/messages", (
            long taskId,
            bool? unreadOnly,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(ctx.MessageService.GetMessages(taskId, unreadOnly ?? false));
            }));

        app.MapPost("/api/tasks/{taskId:long}/messages", (
            long taskId,
            SendTaskMessageRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TaskMessage created = ctx.MessageService.SendMessage(taskId, request);
                return Results.Created($"/api/tasks/{taskId}/messages/{created.Id}", created);
            }));

        app.MapPost("/api/tasks/{taskId:long}/messages/ack", (
            long taskId,
            AckMessagesApiRequest? request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                int acked = ctx.MessageService.AcknowledgeMessages(taskId, request?.MessageIds);
                return Results.Ok(new { taskId, acked });
            }));

        app.MapGet("/api/tasks/{taskId:long}/steering", (
            long taskId,
            bool? pendingOnly,
            string? workflowRunId,
            int? limit,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                IReadOnlyList<TaskSteeringNote> notes = ctx.SteeringService.GetNotes(
                    taskId,
                    pendingOnly ?? false,
                    workflowRunId,
                    limit ?? 200);
                int pendingCount = ctx.SteeringService.GetPendingCount(taskId, workflowRunId);
                (string adapterName, bool supportsLiveSteering, string? steeringDegradationReason) =
                    ctx.Coordinator.GetTaskSteeringCapabilities(taskId);
                return Results.Ok(new
                {
                    taskId,
                    adapterName,
                    supportsLiveSteering,
                    steeringDegradationReason,
                    pendingCount,
                    totalCount = notes.Count,
                    notes
                });
            }));

        app.MapPost("/api/tasks/{taskId:long}/steer", async (
            long taskId,
            SteerTaskApiRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                try
                {
                    BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                    long? expectedRevision = BoardApiEndpoints.ResolveExpectedRevision(httpContext, request.ExpectedRevision);
                    Enum_SteeringDeliveryMode deliveryMode = request.Live == true
                        ? Enum_SteeringDeliveryMode.LiveIfSupported
                        : ParseSteeringDeliveryMode(request.DeliveryMode);
                    SteeringEnqueueResult result = await ctx.Coordinator.SteerTaskAsync(
                        taskId,
                        new EnqueueSteeringNoteRequest
                        {
                            Content = request.Content,
                            Author = request.Author,
                            DeliveryMode = deliveryMode,
                            WorkflowRunId = request.WorkflowRunId,
                            ExpectedRevision = expectedRevision
                        },
                        cancellationToken).ConfigureAwait(false);
                    return Results.Created($"/api/tasks/{taskId}/steering/{result.Note.Id}", new
                    {
                        note = result.Note,
                        revisionBefore = result.RevisionBefore,
                        revisionAfter = result.RevisionAfter,
                        liveDelivered = result.LiveDelivered,
                        degradedToQueue = result.DegradedToQueue,
                        degradationReason = result.DegradationReason,
                        adapterName = result.AdapterName,
                        supportsLiveSteering = result.SupportsLiveSteering
                    });
                }
                catch (SteeringRejectedException ex)
                {
                    return Results.Json(ex.ToPayload(), statusCode: StatusCodes.Status409Conflict);
                }
            }).ConfigureAwait(false));

        app.MapPost("/api/tasks/{taskId:long}/start-wait", (
            long taskId,
            StartWaitApiRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            BoardApiEndpoints.ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TaskItem updated = ctx.BoardService.BeginWaitingForTasks(
                    taskId,
                    request.TargetTaskIds,
                    request.Mode,
                    request.TimeoutSeconds,
                    request.Reason);
                return Results.Ok(updated);
            }));

        app.MapGet("/api/tasks/{taskId:long}/wait-collaboration", async (
            long taskId,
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
                CollaborationWakeSignal signal = await ctx.CollaborationWaitHub.WaitAsync(taskId, httpContext.RequestAborted).ConfigureAwait(false);
                return Results.Ok(signal);
            }
            catch (OperationCanceledException)
            {
                return Results.StatusCode(StatusCodes.Status499ClientClosedRequest);
            }
        });

        app.MapPost("/api/tasks/{taskId:long}/force-wake", async (
            long taskId,
            ForceWakeApiRequest? request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                CollaborationWaitHub.ForceWakeResult result = ctx.CollaborationWaitHub.ForceWakeWithDetails(taskId, request?.Reason);
                if (!result.Found)
                {
                    return Results.NotFound(new { error = $"找不到工单 #{taskId}。" });
                }

                bool sessionWokenDirectly = false;
                if (!result.WokeActiveWaiter)
                {
                    sessionWokenDirectly = await ctx.ParentEscalationCoordinator
                        .TryWakeOfflineSessionAsync(taskId, result.WakeReason, cancellationToken)
                        .ConfigureAwait(false);
                }

                return Results.Ok(new
                {
                    taskId,
                    woken = true,
                    wokeActiveWaiter = result.WokeActiveWaiter,
                    sessionWokenDirectly
                });
            }).ConfigureAwait(false));

        app.MapGet("/api/maintenance/worktrees", async (
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                IReadOnlyList<OrphanWorktreeInfo> orphans = await ctx.Coordinator.ListOrphanWorktreesAsync(cancellationToken).ConfigureAwait(false);
                return Results.Ok(orphans);
            }).ConfigureAwait(false));

        app.MapPost("/api/maintenance/worktrees/cleanup", async (
            CleanupWorktreesApiRequest? request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                int cleaned = await ctx.Coordinator.CleanupOrphanWorktreesAsync(
                    request?.WorktreePaths,
                    request?.DeleteBranches ?? false,
                    cancellationToken).ConfigureAwait(false);
                return Results.Ok(new { cleaned });
            }).ConfigureAwait(false));

        app.MapPost("/api/maintenance/fast-forward-main", async (
            FastForwardMainApiRequest? request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                FastForwardMainResult result = await ctx.Coordinator.ForceFastForwardLocalMainAsync(
                    request?.CleanUntracked ?? false,
                    cancellationToken).ConfigureAwait(false);
                return result.Succeeded
                    ? Results.Ok(result)
                    : Results.BadRequest(new { error = result.Message, result });
            }).ConfigureAwait(false));
    }

    private static Enum_SteeringDeliveryMode ParseSteeringDeliveryMode(string? raw)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            return Enum_SteeringDeliveryMode.NextStepBoundary;
        }

        string trimmed = raw.Trim();
        if (string.Equals(trimmed, "live", StringComparison.OrdinalIgnoreCase) ||
            string.Equals(trimmed, "live_if_supported", StringComparison.OrdinalIgnoreCase) ||
            string.Equals(trimmed, "LiveIfSupported", StringComparison.OrdinalIgnoreCase))
        {
            return Enum_SteeringDeliveryMode.LiveIfSupported;
        }

        if (string.Equals(trimmed, "next_step_boundary", StringComparison.OrdinalIgnoreCase) ||
            string.Equals(trimmed, "NextStepBoundary", StringComparison.OrdinalIgnoreCase) ||
            string.Equals(trimmed, "queue", StringComparison.OrdinalIgnoreCase))
        {
            return Enum_SteeringDeliveryMode.NextStepBoundary;
        }

        throw new ArgumentException($"不支持的补充指令投递模式：{raw}（仅支持 NextStepBoundary | LiveIfSupported）。");
    }
}

public sealed record SteerTaskApiRequest(
    string Content,
    string? Author = null,
    string? DeliveryMode = null,
    bool? Live = null,
    string? WorkflowRunId = null,
    long? ExpectedRevision = null);
