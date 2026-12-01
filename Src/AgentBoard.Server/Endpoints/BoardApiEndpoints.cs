using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Server.Constants;
using AgentBoard.Server.Endpoints.Requests;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Endpoints;

public static class BoardApiEndpoints
{
    public static void MapBoardApi(this WebApplication app)
    {
        app.MapGet("/api/board", (TaskBoardService boardService, HarnessAdapterRegistry adapterRegistry, SessionWakeHub wakeHub) =>
        {
            BoardSnapshot snapshot = boardService.GetBoardSnapshot();
            var adapters = adapterRegistry.GetAll().Select(adapter => new
            {
                name = adapter.Name,
                isAvailable = adapter.IsAvailable,
                statusSummary = adapter.StatusSummary
            });

            return Results.Ok(new
            {
                snapshot,
                adapters,
                connectedWaiterTaskIds = wakeHub.GetConnectedTaskIds().ToList(),
                config = new
                {
                    boardService.Config.DefaultAdapter,
                    boardService.Config.DefaultModel,
                    boardService.Config.AutoMergeByDefault,
                    boardService.Config.AutoPush,
                    verifyPresets = boardService.Config.VerifyPresets.Keys.ToList()
                }
            });
        });

        app.MapGet("/api/tasks", (TaskBoardService boardService) =>
            Results.Ok(boardService.ListTasks()));

        app.MapGet("/api/tasks/{taskId:long}", async (
            long taskId,
            TaskBoardService boardService,
            HarnessAdapterRegistry adapterRegistry,
            TaskExecutionCoordinator coordinator,
            SessionWakeHub wakeHub,
            CancellationToken cancellationToken) =>
        {
            TaskDetailSnapshot? detail = boardService.GetTaskDetail(taskId);
            if (detail is null)
            {
                return Results.NotFound(new { error = $"找不到工单 #{taskId}。" });
            }

            string openHint = string.Empty;
            if (!string.IsNullOrWhiteSpace(detail.Task.SessionId))
            {
                try
                {
                    openHint = adapterRegistry.Resolve(detail.Task.AdapterName).BuildSessionOpenHint(detail.Task.SessionId);
                }
                catch
                {
                    openHint = detail.Task.SessionId;
                }
            }

            var liveStatus = await coordinator.TryGetLiveSessionStatusAsync(detail.Task, cancellationToken).ConfigureAwait(false);
            return Results.Ok(new
            {
                detail,
                sessionOpenHint = openHint,
                liveSessionState = liveStatus?.RunState.ToString(),
                waiterConnected = wakeHub.HasActiveWaiter(taskId)
            });
        });

        app.MapGet("/api/tasks/{taskId:long}/wait-dispatch", async (
            long taskId,
            TaskBoardService boardService,
            SessionWakeHub wakeHub,
            HttpContext httpContext) =>
        {
            TaskDetailSnapshot? detail = boardService.GetTaskDetail(taskId);
            if (detail is null)
            {
                return Results.NotFound(new { error = $"找不到工单 #{taskId}。" });
            }

            if (detail.Task.Status == AgentBoard.Core.Enums.Enum_TaskStatus.Cancelled)
            {
                return Results.Ok(new SessionWakeSignal
                {
                    Outcome = "CANCELLED",
                    TaskId = taskId,
                    Reason = detail.Task.LastError ?? "工单已撤销"
                });
            }

            try
            {
                SessionWakeSignal signal = await wakeHub.WaitForDispatchAsync(taskId, httpContext.RequestAborted).ConfigureAwait(false);
                return Results.Ok(signal);
            }
            catch (OperationCanceledException)
            {
                return Results.StatusCode(StatusCodes.Status499ClientClosedRequest);
            }
        });

        app.MapPost("/api/tasks/{taskId:long}/bind-wait-session", (
            long taskId,
            BindWaitSessionApiRequest request,
            TaskBoardService boardService) =>
            ExecuteSafe(() => Results.Ok(boardService.BindWaitingSession(taskId, request.SessionId, request.SessionTitle))));

        app.MapPost("/api/tasks/{taskId:long}/switch-new-session", (
            long taskId,
            TaskBoardService boardService) =>
            ExecuteSafe(() => Results.Ok(boardService.SwitchDispatchToNewSession(taskId))));

        app.MapPost("/api/tasks", (CreateTaskRequest request, TaskBoardService boardService) =>
            ExecuteSafe(() => Results.Created($"/api/tasks/0", boardService.CreateTask(request))));

        app.MapPost("/api/tasks/attach-session", async (
            AttachSessionTaskRequest request,
            TaskExecutionCoordinator coordinator,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                TaskItem created = await coordinator.AttachExistingSessionAsync(request, cancellationToken).ConfigureAwait(false);
                return Results.Created($"/api/tasks/{created.Id}", created);
            }).ConfigureAwait(false));

        app.MapPost("/api/tasks/batch", (CreateTaskBatchApiRequest request, TaskBoardService boardService) =>
            ExecuteSafe(() => Results.Ok(boardService.CreateTaskBatch(request.Tasks))));

        app.MapPut("/api/tasks/{taskId:long}", (long taskId, UpdateTaskRequest request, TaskBoardService boardService) =>
            ExecuteSafe(() => Results.Ok(boardService.UpdateTask(taskId, request))));

        app.MapPost("/api/tasks/{taskId:long}/publish", (long taskId, TaskBoardService boardService) =>
            ExecuteSafe(() => Results.Ok(boardService.PublishTask(taskId))));

        app.MapPost("/api/tasks/{taskId:long}/complete", async (
            long taskId,
            CompleteTaskApiRequest? request,
            TaskExecutionCoordinator coordinator,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                TaskItem updated = await coordinator.CompleteTaskManuallyAsync(
                    taskId,
                    request?.CommitHash,
                    request?.CompletionSummary,
                    autoDetected: false,
                    cancellationToken).ConfigureAwait(false);
                return Results.Ok(updated);
            }).ConfigureAwait(false));

        app.MapPost("/api/tasks/{taskId:long}/approve-plan", async (
            long taskId,
            ApprovePlanApiRequest? request,
            TaskExecutionCoordinator coordinator,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                TaskItem updated = await coordinator.StartImplementationAsync(
                    taskId,
                    request?.LaunchNewSession ?? true,
                    cancellationToken).ConfigureAwait(false);
                return Results.Ok(updated);
            }).ConfigureAwait(false));

        app.MapPost("/api/tasks/{taskId:long}/submit-merge", (
            long taskId,
            SubmitMergeApiRequest? request,
            TaskBoardService boardService) =>
            ExecuteSafe(() => Results.Ok(boardService.MarkSubmittedForMerge(taskId, request?.CompletionSummary))));

        app.MapPost("/api/tasks/{taskId:long}/retry", (long taskId, TaskBoardService boardService) =>
            ExecuteSafe(() => Results.Ok(boardService.RetryTask(taskId))));

        app.MapPost("/api/tasks/{taskId:long}/cancel", async (
            long taskId,
            CancelTaskApiRequest? request,
            TaskExecutionCoordinator coordinator,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                CancelTaskApiRequest payload = request ?? new CancelTaskApiRequest();
                IReadOnlyList<TaskItem> cancelled = await coordinator.CancelTaskAsync(
                    taskId,
                    payload.CascadePolicy,
                    payload.CleanupWorktree,
                    payload.Reason,
                    cancellationToken).ConfigureAwait(false);
                return Results.Ok(new { cancelled });
            }).ConfigureAwait(false));

        app.MapPost(ServerConsts.ROUTE_ANTIGRAVITY_HANDSHAKE, (
            AntigravityHandshakeRequest request,
            AntigravityConnectionStore connectionStore,
            BoardChangeNotifier notifier) =>
            ExecuteSafe(() =>
            {
                connectionStore.Update(request.LsAddress, request.CsrfToken, request.ProjectId, request.EnvironmentId);
                notifier.NotifyChanged("antigravity_handshake");
                return Results.Ok(new { connected = true, lsAddress = request.LsAddress, projectId = request.ProjectId });
            }));

        app.MapGet(ServerConsts.ROUTE_SSE_EVENTS, async (
            HttpContext httpContext,
            BoardChangeNotifier notifier,
            CancellationToken cancellationToken) =>
        {
            httpContext.Response.Headers.ContentType = "text/event-stream";
            httpContext.Response.Headers.CacheControl = "no-cache";
            httpContext.Response.Headers.Connection = "keep-alive";

            (Guid subId, var reader) = notifier.Subscribe();
            try
            {
                await httpContext.Response.WriteAsync("event: connected\ndata: {}\n\n", cancellationToken).ConfigureAwait(false);
                await httpContext.Response.Body.FlushAsync(cancellationToken).ConfigureAwait(false);

                await foreach (string reason in reader.ReadAllAsync(cancellationToken).ConfigureAwait(false))
                {
                    string payload = JsonSerializer.Serialize(new { reason, atUtc = DateTimeOffset.UtcNow });
                    await httpContext.Response.WriteAsync($"event: board_changed\ndata: {payload}\n\n", cancellationToken).ConfigureAwait(false);
                    await httpContext.Response.Body.FlushAsync(cancellationToken).ConfigureAwait(false);
                }
            }
            catch (OperationCanceledException)
            {
                // 客户端关闭连接。
            }
            finally
            {
                notifier.Unsubscribe(subId);
            }
        });
    }

    private static IResult ExecuteSafe(Func<IResult> action)
    {
        try
        {
            return action();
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

    private static async Task<IResult> ExecuteSafeAsync(Func<Task<IResult>> action)
    {
        try
        {
            return await action().ConfigureAwait(false);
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
