using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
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
            BoardRepositoryManager repoManager) =>
        {
            TaskFilterQuery filter = ParseFilterQuery(httpContext.Request.Query);
            string? repoSelector = RepoRequestResolver.ExtractRepoSelector(httpContext);
            return Results.Ok(repoManager.BuildBoardPayload(filter, repoSelector));
        });

        app.MapPut("/api/runtime", (
            RuntimeSettingsApiRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                ctx.BoardService.Runtime.UpdateRuntimeSettings(
                    request.DispatchPaused,
                    request.MaxConcurrency,
                    request.MaxConcurrentTestRuns,
                    request.QueuesPaused,
                    request.TestMaxCpuCores,
                    request.ClearMergeLock,
                    request.MergeLockTaskId);
                if (request.MaxConcurrentTestRuns.HasValue || request.QueuesPaused == false)
                {
                    ctx.TestQueueService.NotifyConcurrencyLimitChanged();
                }

                return Results.Ok(new
                {
                    dispatchPaused = ctx.BoardService.Runtime.DispatchPaused,
                    queuesPaused = ctx.BoardService.Runtime.QueuesPaused,
                    activeMergeTaskId = ctx.BoardService.Runtime.ActiveMergeTaskId,
                    mergeLockTaskId = ctx.BoardService.Runtime.MergeLockTaskId,
                    maxConcurrency = ctx.BoardService.Runtime.EffectiveMaxConcurrency,
                    maxConcurrentTestRuns = ctx.BoardService.Runtime.EffectiveMaxConcurrentTestRuns,
                    testMaxCpuCores = ctx.BoardService.Runtime.EffectiveTestMaxCpuCores,
                    totalLogicalProcessors = ctx.BoardService.Runtime.TotalLogicalProcessors
                });
            }));

        app.MapGet("/api/tasks", (HttpContext httpContext, BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(ctx.BoardService.ListTasks(ParseFilterQuery(httpContext.Request.Query)));
            }));

        app.MapGet("/api/tasks/archived", (HttpContext httpContext, BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TaskFilterQuery filter = ParseFilterQuery(httpContext.Request.Query);
                filter.ArchivedOnly = true;
                filter.IncludeArchived = true;
                filter.Limit = Math.Clamp(filter.Limit ?? AgentBoard.Core.Constants.BoardCoreConsts.DEFAULT_ARCHIVED_PAGE_SIZE, 1, AgentBoard.Core.Constants.BoardCoreConsts.MAX_ARCHIVED_PAGE_SIZE);
                filter.Offset = Math.Max(0, filter.Offset ?? 0);
                int totalCount = ctx.BoardService.CountMatchingTasks(filter);
                IReadOnlyList<TaskItem> tasks = ctx.BoardService.ListTasks(filter);
                return Results.Ok(new { totalCount, offset = filter.Offset.Value, limit = filter.Limit.Value, tasks });
            }));

        app.MapGet("/api/tasks/{taskId:long}", async (
            long taskId,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            HarnessAdapterRegistry adapterRegistry,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TaskDetailSnapshot? detail = ctx.BoardService.GetTaskDetail(taskId);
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

                var liveStatus = await ctx.Coordinator.TryGetLiveSessionStatusFastAsync(detail.Task, cancellationToken).ConfigureAwait(false);
                return Results.Ok(new
                {
                    detail,
                    sessionOpenHint = openHint,
                    liveSessionState = liveStatus?.RunState.ToString(),
                    waiterConnected = ctx.WakeHub.HasActiveWaiter(taskId),
                    collabWaiterConnected = ctx.CollaborationWaitHub.HasActiveWaiter(taskId),
                    mergeWaiterConnected = ctx.MergeWaitHub.HasActiveWaiter(taskId),
                    pendingMergeRetry = ctx.MergeWaitHub.HasPendingRetry(taskId),
                    isStaleSession = ctx.BoardService.Runtime.IsStaleSession(taskId),
                    sessionActivity = ctx.BoardService.Runtime.GetSessionActivity(taskId),
                    latestTestRun = ctx.TestQueueService.GetLatestRunForTask(taskId)
                });
            }).ConfigureAwait(false));

        app.MapGet("/api/tasks/{taskId:long}/wait-merge", async (
            long taskId,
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
                MergeOutcomeSignal signal = await ctx.MergeWaitHub.WaitForMergeOutcomeAsync(taskId, httpContext.RequestAborted).ConfigureAwait(false);
                return Results.Ok(signal);
            }
            catch (OperationCanceledException)
            {
                return Results.StatusCode(StatusCodes.Status499ClientClosedRequest);
            }
        });

        app.MapPost("/api/tasks/archive-batch", async (
            ArchiveTasksBatchApiRequest? request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                IReadOnlyList<long> taskIds = request?.TaskIds ?? [];
                bool archived = request?.Archived ?? true;
                bool syncInBackground = !(request?.WaitForSessionSync ?? false);
                TaskArchiveResult result = await ctx.Coordinator
                    .ArchiveTasksBatchAsync(taskIds, archived, cancellationToken, syncInBackground)
                    .ConfigureAwait(false);
                return Results.Ok(result);
            }).ConfigureAwait(false));

        app.MapPost("/api/tasks/{taskId:long}/archive", async (
            long taskId,
            ArchiveTaskApiRequest? request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                bool archived = request?.Archived ?? true;
                bool includeSubtasks = request?.IncludeSubtasks ?? false;
                bool syncInBackground = !(request?.WaitForSessionSync ?? false);
                TaskArchiveResult result = await ctx.Coordinator
                    .ArchiveTaskAsync(taskId, archived, includeSubtasks, cancellationToken, syncInBackground)
                    .ConfigureAwait(false);
                return Results.Ok(result);
            }).ConfigureAwait(false));

        app.MapGet("/api/tasks/{taskId:long}/wait-dispatch", async (
            long taskId,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
        {
            BoardRepositoryContext? ctx = RepoRequestResolver.ResolveOptional(httpContext, repoManager);
            if (ctx is null)
            {
                return Results.Conflict(new { error = "当前未选择任何 Git 仓库。", code = "NO_ACTIVE_REPOSITORY" });
            }

            TaskDetailSnapshot? detail = ctx.BoardService.GetTaskDetail(taskId);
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
                SessionWakeSignal signal = await ctx.WakeHub.WaitForDispatchAsync(taskId, httpContext.RequestAborted).ConfigureAwait(false);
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
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(ctx.BoardService.BindWaitingSession(taskId, request.SessionId, request.SessionTitle));
            }));

        app.MapPost("/api/tasks/{taskId:long}/switch-new-session", (
            long taskId,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(ctx.BoardService.SwitchDispatchToNewSession(taskId));
            }));

        app.MapPost("/api/tasks", (CreateTaskRequest request, HttpContext httpContext, BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Created("/api/tasks/0", ctx.BoardService.CreateTask(request));
            }));

        app.MapPost("/api/tasks/attach-session", async (
            AttachSessionTaskRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TaskItem created = await ctx.Coordinator.AttachExistingSessionAsync(request, cancellationToken).ConfigureAwait(false);
                return Results.Created($"/api/tasks/{created.Id}", created);
            }).ConfigureAwait(false));

        app.MapPost("/api/tasks/batch", (CreateTaskBatchApiRequest request, HttpContext httpContext, BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(ctx.BoardService.CreateTaskBatch(request.Tasks));
            }));

        app.MapPut("/api/tasks/{taskId:long}", (long taskId, UpdateTaskRequest request, HttpContext httpContext, BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(ctx.BoardService.UpdateTask(taskId, request));
            }));

        app.MapPost("/api/tasks/{taskId:long}/publish", (long taskId, HttpContext httpContext, BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(ctx.BoardService.PublishTask(taskId));
            }));

        app.MapPost("/api/tasks/{taskId:long}/complete", async (
            long taskId,
            CompleteTaskApiRequest? request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TaskItem updated = await ctx.Coordinator.CompleteTaskManuallyAsync(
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
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TaskItem updated = await ctx.Coordinator.StartImplementationAsync(
                    taskId,
                    request?.LaunchNewSession ?? true,
                    cancellationToken).ConfigureAwait(false);
                return Results.Ok(updated);
            }).ConfigureAwait(false));

        app.MapPost("/api/tasks/{taskId:long}/submit-merge", async (
            long taskId,
            SubmitMergeApiRequest? request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(await ctx.Coordinator.SubmitTaskDeliverableAsync(
                    taskId,
                    request?.CompletionSummary,
                    cancellationToken,
                    request?.WalkthroughDocPath,
                    request?.WalkthroughContent).ConfigureAwait(false));
            }).ConfigureAwait(false));

        app.MapPost("/api/tasks/{taskId:long}/retry", (long taskId, HttpContext httpContext, BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(ctx.BoardService.RetryTask(taskId));
            }));

        app.MapPost("/api/tasks/{taskId:long}/start-now", (long taskId, HttpContext httpContext, BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(ctx.Coordinator.ManualStartQueuedTask(taskId));
            }));

        app.MapPost("/api/tasks/{taskId:long}/requeue", (
            long taskId,
            RequeueTaskApiRequest? request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(ctx.BoardService.RequeueActiveOrStaleTask(taskId, request?.Reason));
            }));

        app.MapPost("/api/tasks/{taskId:long}/cancel", async (
            long taskId,
            CancelTaskApiRequest? request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                CancelTaskApiRequest payload = request ?? new CancelTaskApiRequest();
                IReadOnlyList<TaskItem> cancelled = await ctx.Coordinator.CancelTaskAsync(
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

    internal static async Task<IResult> ExecuteSafeAsync(Func<Task<IResult>> action)
    {
        try
        {
            return await action().ConfigureAwait(false);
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
