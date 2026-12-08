using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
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
        app.MapGet("/api/board", (
            HttpContext httpContext,
            BoardSnapshotPayloadBuilder payloadBuilder) =>
        {
            TaskFilterQuery filter = ParseFilterQuery(httpContext.Request.Query);
            return Results.Ok(payloadBuilder.Build(filter));
        });

        app.MapPut("/api/runtime", (
            RuntimeSettingsApiRequest request,
            TaskBoardService boardService,
            TestExecutionQueueService testQueueService) =>
            ExecuteSafe(() =>
            {
                boardService.Runtime.UpdateRuntimeSettings(
                    request.DispatchPaused,
                    request.MaxConcurrency,
                    request.MaxConcurrentTestRuns,
                    request.QueuesPaused,
                    request.TestMaxCpuCores,
                    request.ClearMergeLock,
                    request.MergeLockTaskId);
                if (request.MaxConcurrentTestRuns.HasValue || request.QueuesPaused == false)
                {
                    testQueueService.NotifyConcurrencyLimitChanged();
                }

                return Results.Ok(new
                {
                    dispatchPaused = boardService.Runtime.DispatchPaused,
                    queuesPaused = boardService.Runtime.QueuesPaused,
                    activeMergeTaskId = boardService.Runtime.ActiveMergeTaskId,
                    mergeLockTaskId = boardService.Runtime.MergeLockTaskId,
                    maxConcurrency = boardService.Runtime.EffectiveMaxConcurrency,
                    maxConcurrentTestRuns = boardService.Runtime.EffectiveMaxConcurrentTestRuns,
                    testMaxCpuCores = boardService.Runtime.EffectiveTestMaxCpuCores,
                    totalLogicalProcessors = boardService.Runtime.TotalLogicalProcessors
                });
            }));

        app.MapGet("/api/tasks", (HttpContext httpContext, TaskBoardService boardService) =>
            Results.Ok(boardService.ListTasks(ParseFilterQuery(httpContext.Request.Query))));

        app.MapGet("/api/tasks/archived", (HttpContext httpContext, TaskBoardService boardService) =>
        {
            TaskFilterQuery filter = ParseFilterQuery(httpContext.Request.Query);
            filter.ArchivedOnly = true;
            filter.IncludeArchived = true;
            filter.Limit = Math.Clamp(filter.Limit ?? AgentBoard.Core.Constants.BoardCoreConsts.DEFAULT_ARCHIVED_PAGE_SIZE, 1, AgentBoard.Core.Constants.BoardCoreConsts.MAX_ARCHIVED_PAGE_SIZE);
            filter.Offset = Math.Max(0, filter.Offset ?? 0);
            int totalCount = boardService.CountMatchingTasks(filter);
            IReadOnlyList<TaskItem> tasks = boardService.ListTasks(filter);
            return Results.Ok(new { totalCount, offset = filter.Offset.Value, limit = filter.Limit.Value, tasks });
        });

        app.MapGet("/api/tasks/{taskId:long}", async (
            long taskId,
            TaskBoardService boardService,
            HarnessAdapterRegistry adapterRegistry,
            TaskExecutionCoordinator coordinator,
            SessionWakeHub wakeHub,
            CollaborationWaitHub collabWakeHub,
            MergeWaitHub mergeWaitHub,
            TestExecutionQueueService testQueueService,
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
                waiterConnected = wakeHub.HasActiveWaiter(taskId),
                collabWaiterConnected = collabWakeHub.HasActiveWaiter(taskId),
                mergeWaiterConnected = mergeWaitHub.HasActiveWaiter(taskId),
                pendingMergeRetry = mergeWaitHub.HasPendingRetry(taskId),
                isStaleSession = boardService.Runtime.IsStaleSession(taskId),
                sessionActivity = boardService.Runtime.GetSessionActivity(taskId),
                latestTestRun = testQueueService.GetLatestRunForTask(taskId)
            });
        });

        app.MapGet("/api/tasks/{taskId:long}/wait-merge", async (
            long taskId,
            MergeWaitHub mergeWaitHub,
            HttpContext httpContext) =>
        {
            try
            {
                MergeOutcomeSignal signal = await mergeWaitHub.WaitForMergeOutcomeAsync(taskId, httpContext.RequestAborted).ConfigureAwait(false);
                return Results.Ok(signal);
            }
            catch (OperationCanceledException)
            {
                return Results.StatusCode(StatusCodes.Status499ClientClosedRequest);
            }
        });

        app.MapPost("/api/tasks/archive-batch", async (
            ArchiveTasksBatchApiRequest? request,
            TaskExecutionCoordinator coordinator,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                IReadOnlyList<long> taskIds = request?.TaskIds ?? [];
                bool archived = request?.Archived ?? true;
                bool syncInBackground = !(request?.WaitForSessionSync ?? false);
                TaskArchiveResult result = await coordinator
                    .ArchiveTasksBatchAsync(taskIds, archived, cancellationToken, syncInBackground)
                    .ConfigureAwait(false);
                return Results.Ok(result);
            }).ConfigureAwait(false));

        app.MapPost("/api/tasks/{taskId:long}/archive", async (
            long taskId,
            ArchiveTaskApiRequest? request,
            TaskExecutionCoordinator coordinator,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                bool archived = request?.Archived ?? true;
                bool includeSubtasks = request?.IncludeSubtasks ?? false;
                bool syncInBackground = !(request?.WaitForSessionSync ?? false);
                TaskArchiveResult result = await coordinator
                    .ArchiveTaskAsync(taskId, archived, includeSubtasks, cancellationToken, syncInBackground)
                    .ConfigureAwait(false);
                return Results.Ok(result);
            }).ConfigureAwait(false));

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
                    cancellationToken,
                    request?.WalkthroughDocPath,
                    request?.WalkthroughContent).ConfigureAwait(false);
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

        app.MapPost("/api/tasks/{taskId:long}/submit-merge", async (
            long taskId,
            SubmitMergeApiRequest? request,
            TaskExecutionCoordinator coordinator,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
                Results.Ok(await coordinator.SubmitTaskDeliverableAsync(
                    taskId,
                    request?.CompletionSummary,
                    cancellationToken,
                    request?.WalkthroughDocPath,
                    request?.WalkthroughContent).ConfigureAwait(false))).ConfigureAwait(false));

        app.MapPost("/api/tasks/{taskId:long}/retry", (long taskId, TaskBoardService boardService) =>
            ExecuteSafe(() => Results.Ok(boardService.RetryTask(taskId))));

        app.MapPost("/api/tasks/{taskId:long}/start-now", (long taskId, TaskExecutionCoordinator coordinator) =>
            ExecuteSafe(() => Results.Ok(coordinator.ManualStartQueuedTask(taskId))));

        app.MapPost("/api/tasks/{taskId:long}/requeue", (
            long taskId,
            RequeueTaskApiRequest? request,
            TaskBoardService boardService) =>
            ExecuteSafe(() => Results.Ok(boardService.RequeueActiveOrStaleTask(taskId, request?.Reason))));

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
                connectionStore.Update(request.LsAddress, request.CsrfToken, request.ProjectId, request.EnvironmentId, request.Models);
                notifier.NotifyChanged("antigravity_handshake");
                return Results.Ok(new { connected = true, lsAddress = request.LsAddress, projectId = request.ProjectId });
            }));

        app.MapPost(ServerConsts.ROUTE_ANTIGRAVITY_PROBE, async (
            HarnessAdapterRegistry adapterRegistry,
            BoardChangeNotifier notifier,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                if (adapterRegistry.Resolve(AdapterConsts.ADAPTER_ANTIGRAVITY) is not AntigravityHarnessAdapter antigravityAdapter)
                {
                    return Results.NotFound(new { error = "未注册 Antigravity 适配器。" });
                }

                AntigravityProbeResult result = await antigravityAdapter.ProbeConnectionAsync(clearOnFailure: true, cancellationToken).ConfigureAwait(false);
                notifier.NotifyChanged("antigravity_probe");
                return Results.Ok(result);
            }).ConfigureAwait(false));

        app.MapPost(ServerConsts.ROUTE_ANTIGRAVITY_CONNECT, async (
            AntigravityHandshakeRequest request,
            HarnessAdapterRegistry adapterRegistry,
            BoardChangeNotifier notifier,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                if (adapterRegistry.Resolve(AdapterConsts.ADAPTER_ANTIGRAVITY) is not AntigravityHarnessAdapter antigravityAdapter)
                {
                    return Results.NotFound(new { error = "未注册 Antigravity 适配器。" });
                }

                AntigravityProbeResult result = await antigravityAdapter.ConnectAndProbeAsync(
                    request.LsAddress,
                    request.CsrfToken,
                    request.ProjectId,
                    request.EnvironmentId,
                    cancellationToken).ConfigureAwait(false);
                if (result.Connected)
                {
                    notifier.NotifyChanged("antigravity_connect");
                }
                return Results.Ok(result);
            }).ConfigureAwait(false));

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

    internal static TaskFilterQuery ParseFilterQuery(IQueryCollection query)
    {
        TaskFilterQuery filter = new();
        if (DateTimeOffset.TryParse(query["fromUtc"].FirstOrDefault(), out DateTimeOffset fromUtc))
        {
            filter.FromUtc = fromUtc;
        }
        if (DateTimeOffset.TryParse(query["toUtc"].FirstOrDefault(), out DateTimeOffset toUtc))
        {
            filter.ToUtc = toUtc;
        }
        if (bool.TryParse(query["activeOnly"].FirstOrDefault(), out bool activeOnly))
        {
            filter.ActiveOnly = activeOnly;
        }
        if (bool.TryParse(query["filterTerminalOnly"].FirstOrDefault(), out bool terminalOnly))
        {
            filter.FilterTerminalOnly = terminalOnly;
        }
        if (bool.TryParse(query["includeChildTags"].FirstOrDefault(), out bool includeChildren))
        {
            filter.IncludeChildTags = includeChildren;
        }
        if (bool.TryParse(query["includeArchived"].FirstOrDefault(), out bool includeArchived))
        {
            filter.IncludeArchived = includeArchived;
        }
        if (bool.TryParse(query["archivedOnly"].FirstOrDefault(), out bool archivedOnly))
        {
            filter.ArchivedOnly = archivedOnly;
        }
        if (int.TryParse(query["limit"].FirstOrDefault(), out int limit) && limit >= 0)
        {
            filter.Limit = limit;
        }
        if (int.TryParse(query["offset"].FirstOrDefault(), out int offset) && offset >= 0)
        {
            filter.Offset = offset;
        }
        string? search = query["search"].FirstOrDefault();
        if (!string.IsNullOrWhiteSpace(search))
        {
            filter.SearchText = search;
        }
        if (long.TryParse(query["parentTaskId"].FirstOrDefault(), out long parentId))
        {
            filter.ParentTaskId = parentId;
        }
        string? rawStatus = query["status"].FirstOrDefault();
        if (!string.IsNullOrWhiteSpace(rawStatus) && Enum.TryParse(rawStatus, ignoreCase: true, out AgentBoard.Core.Enums.Enum_TaskStatus parsedStatus))
        {
            filter.Status = parsedStatus;
        }
        string? rawTagIds = query["tagIds"].FirstOrDefault();
        if (!string.IsNullOrWhiteSpace(rawTagIds))
        {
            List<long> ids = [];
            foreach (string part in rawTagIds.Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries))
            {
                if (long.TryParse(part, out long tid))
                {
                    ids.Add(tid);
                }
            }
            if (ids.Count > 0)
            {
                filter.TagIds = ids;
            }
        }
        return filter;
    }

    internal static IResult ExecuteSafe(Func<IResult> action)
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

    internal static async Task<IResult> ExecuteSafeAsync(Func<Task<IResult>> action)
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
