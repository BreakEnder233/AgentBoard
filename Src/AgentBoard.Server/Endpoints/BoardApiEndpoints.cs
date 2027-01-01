using System.Globalization;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Protocol;
using AgentBoard.Server.Constants;
using AgentBoard.Server.Endpoints.Requests;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Endpoints;

public static class BoardApiEndpoints
{
    private static readonly JsonSerializerOptions SseJsonOptions = new(JsonSerializerDefaults.Web);
    private static readonly JsonSerializerOptions TaskPayloadJsonOptions = new(JsonSerializerDefaults.Web)
    {
        Converters = { new JsonStringEnumConverter() }
    };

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
                    request.MergeLockTaskId,
                    persist: request.Persist ?? true);
                if (request.MaxConcurrentTestRuns.HasValue || request.QueuesPaused == false)
                {
                    ctx.TestQueueService.NotifyConcurrencyLimitChanged();
                }

                return Results.Ok(new
                {
                    dispatchPaused = ctx.BoardService.Runtime.DispatchPaused,
                    queuesPaused = ctx.BoardService.Runtime.QueuesPaused,
                    hibernateActive = ctx.BoardService.Runtime.HibernateActive,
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

                object payload = await TaskDetailPayloadBuilder.BuildAsync(
                    ctx,
                    detail,
                    adapterRegistry,
                    includeFull: true,
                    includeCompactEnvelope: false,
                    cancellationToken).ConfigureAwait(false);
                return Results.Ok(payload);
            }).ConfigureAwait(false));

        app.MapGet("/api/tasks/{taskId:long}/wait-merge", async (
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
                return Results.Conflict(new { error = "当前未选择任何 Git 仓库。", code = CliErrorCodes.NO_ACTIVE_REPOSITORY });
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
            var (ctx, routing) = RepoRequestResolver.ResolveWithFiveTierRouting(httpContext, repoManager);
            if (routing.HasError)
            {
                return Results.Conflict(routing.ErrorPayload ?? new { error = routing.ErrorMessage, code = routing.ErrorCode });
            }

            if (ctx is null)
            {
                return Results.Conflict(new { error = "当前未选择任何 Git 仓库。", code = CliErrorCodes.NO_ACTIVE_REPOSITORY });
            }

            TaskDetailSnapshot? detail = ctx.BoardService.GetTaskDetail(taskId);
            if (detail is null)
            {
                return Results.NotFound(new { error = $"找不到工单 #{taskId}。" });
            }

            SessionWakeSignal? immediateSignal = TryBuildImmediateDispatchWaitSignal(detail, taskId);
            if (immediateSignal is not null)
            {
                return Results.Ok(immediateSignal);
            }

            try
            {
                SessionWakeSignal signal = await ctx.WakeHub.WaitForDispatchAsync(
                    taskId,
                    httpContext.RequestAborted,
                    probeImmediateState: () => TryBuildImmediateDispatchWaitSignal(ctx.BoardService.GetTaskDetail(taskId), taskId))
                    .ConfigureAwait(false);
                return Results.Ok(signal);
            }
            catch (OperationCanceledException)
            {
                return Results.StatusCode(StatusCodes.Status499ClientClosedRequest);
            }
        });

        app.MapPost("/api/tasks/{taskId:long}/bind-wait-session", async (
            long taskId,
            BindWaitSessionApiRequest? request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            HarnessAdapterRegistry adapterRegistry,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                string? sessionId = !string.IsNullOrWhiteSpace(request?.SessionId)
                    ? request!.SessionId.Trim()
                    : ExtractOptionalHeaderOrQuery(httpContext.Request, ProtocolConsts.HEADER_SESSION, ProtocolConsts.QUERY_SESSION_ID);
                if (string.IsNullOrWhiteSpace(sessionId))
                {
                    throw new ArgumentException("缺少 sessionId，且请求头或查询参数中未提供当前会话 ID。", "sessionId");
                }

                string? adapterName = !string.IsNullOrWhiteSpace(request?.AdapterName)
                    ? request!.AdapterName.Trim()
                    : ExtractOptionalHeaderOrQuery(httpContext.Request, ProtocolConsts.HEADER_ADAPTER, ProtocolConsts.QUERY_ADAPTER);

                TaskItem? existingTask = ctx.BoardService.GetTask(taskId);
                string? lookupWarning = null;
                if (existingTask is not null)
                {
                    string targetAdapterName = ResolveBindWaitTargetAdapterName(
                        existingTask,
                        adapterName,
                        sessionId,
                        ctx.BoardService.Config.DefaultAdapter);
                    ILogger? logger = httpContext.RequestServices
                        .GetService<ILoggerFactory>()
                        ?.CreateLogger("AgentBoard.Server.Endpoints.BoardApiEndpoints");
                    lookupWarning = await ValidateBindWaitSessionExistenceAsync(
                        adapterRegistry,
                        targetAdapterName,
                        sessionId,
                        logger,
                        cancellationToken).ConfigureAwait(false);
                }

                TaskItem updated = ctx.BoardService.BindWaitingSession(
                    taskId,
                    sessionId,
                    request?.SessionTitle,
                    adapterName,
                    out string? issuedOrchestratorToken,
                    out string? warning);
                string? combinedWarning = CombineBindWaitWarnings(warning, lookupWarning);
                return Results.Ok(BuildTaskPayloadWithExtras(updated, issuedOrchestratorToken, combinedWarning));
            }).ConfigureAwait(false));

        app.MapPost("/api/tasks/{taskId:long}/switch-new-session", (
            long taskId,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(ctx.BoardService.SwitchDispatchToNewSession(taskId));
            }));

        app.MapPost("/api/tasks", (CreateTaskRequest request, HttpContext httpContext, BoardRepositoryManager repoManager, HarnessAdapterRegistry adapterRegistry) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                string? explicitAdapterName = request.AdapterName;
                if (string.IsNullOrWhiteSpace(request.CreatorSessionId))
                {
                    request.CreatorSessionId = ExtractOptionalHeaderOrQuery(
                        httpContext.Request,
                        ProtocolConsts.HEADER_SESSION,
                        ProtocolConsts.QUERY_SESSION_ID);
                }

                if (string.IsNullOrWhiteSpace(request.CreatorAdapterName))
                {
                    request.CreatorAdapterName = ExtractOptionalHeaderOrQuery(
                        httpContext.Request,
                        ProtocolConsts.HEADER_ADAPTER,
                        ProtocolConsts.QUERY_ADAPTER);
                }

                TaskItem created = ctx.BoardService.CreateTask(request, out string? issuedOrchestratorToken);
                string? preflightWarning = BuildAdapterPreflightWarning(
                    adapterRegistry,
                    created,
                    explicitAdapterName,
                    request.CreatorAdapterName);
                return Results.Created(
                    $"/api/tasks/{created.Id}",
                    BuildTaskPayloadWithExtras(created, issuedOrchestratorToken, warning: preflightWarning));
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

        app.MapPost("/api/tasks/batch", (CreateTaskBatchApiRequest request, HttpContext httpContext, BoardRepositoryManager repoManager, HarnessAdapterRegistry adapterRegistry) =>
            ExecuteSafe(() =>
            {
                request.ValidateTopLevelFields();
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                string? creatorSessionId = !string.IsNullOrWhiteSpace(request.CreatorSessionId)
                    ? request.CreatorSessionId.Trim()
                    : ExtractOptionalHeaderOrQuery(httpContext.Request, ProtocolConsts.HEADER_SESSION, ProtocolConsts.QUERY_SESSION_ID);
                string? creatorAdapterName = !string.IsNullOrWhiteSpace(request.CreatorAdapterName)
                    ? request.CreatorAdapterName.Trim()
                    : ExtractOptionalHeaderOrQuery(httpContext.Request, ProtocolConsts.HEADER_ADAPTER, ProtocolConsts.QUERY_ADAPTER);
                IReadOnlyList<TaskItem> created = ctx.BoardService.CreateTaskBatch(
                    request.Tasks,
                    request.ParentTaskId,
                    out string? issuedOrchestratorToken,
                    creatorSessionId,
                    creatorAdapterName);
                string? batchWarning = BuildBatchAdapterPreflightWarning(
                    adapterRegistry,
                    created,
                    request.Tasks.Select(s => s.AdapterName).ToList(),
                    creatorAdapterName);
                return Results.Ok(new
                {
                    count = created.Count,
                    tasks = created,
                    orchestratorToken = issuedOrchestratorToken,
                    warning = batchWarning
                });
            }));

        app.MapPut("/api/tasks/{taskId:long}", (long taskId, UpdateTaskRequest request, HttpContext httpContext, BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                request.ExpectedRevision = ResolveExpectedRevision(httpContext, request.ExpectedRevision);
                return Results.Ok(ctx.BoardService.UpdateTask(taskId, request));
            }));

        app.MapPost("/api/tasks/batch-update", (BatchUpdateTasksRequest request, HttpContext httpContext, BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(ctx.BoardService.BatchUpdateTasks(request));
            }));

        app.MapPut("/api/tasks/batch", (BatchUpdateTasksRequest request, HttpContext httpContext, BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(ctx.BoardService.BatchUpdateTasks(request));
            }));

        app.MapPost("/api/tasks/{taskId:long}/publish", (long taskId, HttpContext httpContext, BoardRepositoryManager repoManager, HarnessAdapterRegistry adapterRegistry) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TaskItem published = ctx.BoardService.PublishTask(taskId, out string? warning);
                string? preflightWarning = BuildAdapterPreflightWarning(
                    adapterRegistry,
                    published,
                    explicitAdapterName: published.AdapterName,
                    creatorAdapterName: published.CreatorAdapterName);
                string? combined = CombinePreflightWarnings(warning, preflightWarning);
                return Results.Ok(BuildTaskPayloadWithExtras(published, orchestratorToken: null, combined));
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

        app.MapPost("/api/tasks/{taskId:long}/launch-assist-session", async (
            long taskId,
            LaunchManualAssistSessionApiRequest? request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                ManualAssistSessionLaunchResult launched = await ctx.Coordinator.LaunchManualAssistSessionAsync(
                    taskId,
                    request?.Instruction,
                    request?.AdapterName,
                    request?.Model,
                    cancellationToken).ConfigureAwait(false);
                return Results.Ok(new
                {
                    task = launched.Task,
                    sessionId = launched.SessionId,
                    sessionTitle = launched.SessionTitle,
                    adapterName = launched.AdapterName,
                    model = launched.Model,
                    sessionOpenHint = launched.SessionOpenHint
                });
            }).ConfigureAwait(false));

        app.MapPost("/api/tasks/{taskId:long}/submit-plan", (
            long taskId,
            SubmitPlanApiRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                long? expectedRevision = ResolveExpectedRevision(httpContext, request.ExpectedRevision);
                return Results.Ok(ctx.BoardService.MarkPlanSubmitted(
                    taskId,
                    request.Summary,
                    request.PlanDocPath,
                    request.PlanContent,
                    request.ProposedScopes,
                    expectedRevision: expectedRevision));
            }));

        app.MapPost("/api/tasks/{taskId:long}/approve-plan", async (
            long taskId,
            ApprovePlanApiRequest? request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                long? expectedRevision = ResolveExpectedRevision(httpContext, request?.ExpectedRevision);
                ctx.BoardService.EnsureExpectedRevision(taskId, expectedRevision, "approve_plan");
                TaskItem updated = await ctx.Coordinator.StartImplementationAsync(
                    taskId,
                    request?.LaunchNewSession ?? true,
                    cancellationToken,
                    request?.ApprovedScopes,
                    request?.ApprovalText,
                    request?.ExpectedPlanSha256,
                    approvedBy: "user",
                    approvalSource: ProtocolConsts.CHANNEL_APPROVAL_SOURCE_USER_UI).ConfigureAwait(false);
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
                bool ackMessages = request?.AcknowledgeMessages ?? false;
                IReadOnlyList<TaskMessage> unackedInstructions = ctx.MessageService.GetUnackedInstructions(taskId);
                if (unackedInstructions.Count > 0 && !ackMessages)
                {
                    ctx.MessageService.ConsumeUnreadMessages(taskId, markAcked: false);
                    return Results.Ok(new
                    {
                        id = taskId,
                        blockedByUnreadMessages = true,
                        unreadInstructions = unackedInstructions,
                        message = "检测到发给本工单的未确认紧急指令，已暂缓提交。请先阅读上述指令并确认是否需要调整；确认无误后带 acknowledgeMessages=true 再次提交。"
                    });
                }

                if (ackMessages)
                {
                    ctx.BoardService.AcknowledgeTaskMessages(taskId);
                }

                string? completionSummary = !string.IsNullOrWhiteSpace(request?.CompletionSummary)
                    ? request.CompletionSummary
                    : request?.Summary;
                SubmitTaskDeliverableOutcome outcome = await ctx.Coordinator.SubmitTaskDeliverableWithOutcomeAsync(
                    taskId,
                    completionSummary,
                    cancellationToken,
                    request?.WalkthroughDocPath,
                    request?.WalkthroughContent,
                    request?.Unresolved,
                    skipTestCheck: request?.SkipTestCheck ?? false,
                    selfReviewSummary: request?.SelfReviewSummary,
                    reviewFindings: request?.ReviewFindings,
                    autoMergeOverride: request?.AutoMerge).ConfigureAwait(false);
                if (outcome.AdvisoryWarnings.Count > 0)
                {
                    string encodedWarnings = EncodeAdvisoryWarningsHeaderValue(outcome.AdvisoryWarnings);
                    if (!string.IsNullOrEmpty(encodedWarnings))
                    {
                        httpContext.Response.Headers[HEADER_ADVISORY_WARNINGS] = encodedWarnings;
                    }
                }

                return Results.Ok(outcome.Task);
            }).ConfigureAwait(false));

        app.MapPost("/api/tasks/{taskId:long}/retry", async (
            long taskId,
            RetryTaskApiRequest? request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TaskItem updated = await ctx.Coordinator.RetryTaskAsync(
                    taskId,
                    request?.RetryMode ?? AgentBoard.Core.Enums.Enum_WorkflowRetryMode.ResumeFailedStep,
                    cancellationToken).ConfigureAwait(false);
                return Results.Ok(updated);
            }).ConfigureAwait(false));

        app.MapPost("/api/tasks/{taskId:long}/reopen", async (
            long taskId,
            ReopenTaskApiRequest? request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                long? expectedRevision = ResolveExpectedRevision(httpContext, request?.ExpectedRevision);
                TaskItem updated = await ctx.Coordinator.ReopenTaskAsync(
                    taskId,
                    reason: request?.Reason ?? string.Empty,
                    resumePreviousSession: request?.ResumePreviousSession ?? true,
                    fromTaskId: request?.FromTaskId,
                    expectedRevision: expectedRevision,
                    actor: "user:ui",
                    cancellationToken: cancellationToken).ConfigureAwait(false);
                return Results.Ok(updated);
            }).ConfigureAwait(false));

        app.MapPost("/api/tasks/{taskId:long}/start-now", (long taskId, HttpContext httpContext, BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(ctx.Coordinator.ManualStartQueuedTask(taskId));
            }));

        app.MapPost("/api/tasks/{taskId:long}/requeue", async (
            long taskId,
            RequeueTaskApiRequest? request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TaskItem updated = await ctx.Coordinator.RequeueTaskAsync(
                    taskId,
                    request?.Reason,
                    cancellationToken).ConfigureAwait(false);
                return Results.Ok(updated);
            }).ConfigureAwait(false));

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
                string? callerSessionId = !string.IsNullOrWhiteSpace(payload.CallerSessionId)
                    ? payload.CallerSessionId.Trim()
                    : ExtractOptionalHeaderOrQuery(httpContext.Request, ProtocolConsts.HEADER_SESSION, ProtocolConsts.QUERY_SESSION_ID);
                IReadOnlyList<TaskItem> cancelled = await ctx.Coordinator.CancelTaskAsync(
                    taskId,
                    payload.CascadePolicy,
                    payload.CleanupWorktree,
                    payload.Reason,
                    cancellationToken,
                    callerSessionId).ConfigureAwait(false);
                return Results.Ok(new { cancelled });
            }).ConfigureAwait(false));

        app.MapGet("/api/tasks/{taskId:long}/governance", (
            long taskId,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(ctx.GovernanceService.GetGovernanceDetail(taskId));
            }));

        app.MapPost("/api/tasks/{taskId:long}/governance/check-scope", (
            long taskId,
            CheckScopeApiRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                return Results.Ok(ctx.GovernanceService.CheckPathsPreview(taskId, request.Paths));
            }));

        app.MapPost("/api/tasks/{taskId:long}/governance/request-expand", async (
            long taskId,
            RequestExpandScopeApiRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                long? expectedRevision = ResolveExpectedRevision(httpContext, request.ExpectedRevision);
                var (revision, autoApproved, newlyAdded) = ctx.GovernanceService.RequestExpandScope(
                    taskId,
                    request.Paths,
                    request.Reason,
                    request.PlanVersion,
                    expectedRevision: expectedRevision);
                IReadOnlyList<string> pathsToHydrate = TaskGovernanceService.ResolvePathsToHydrateAfterExpand(
                    revision,
                    autoApproved,
                    newlyAdded);
                if (pathsToHydrate.Count > 0)
                {
                    TaskItem? t = ctx.BoardService.GetTaskDetail(taskId)?.Task;
                    if (t is not null)
                    {
                        await ctx.VcsProvider.HydrateExpandedScopesAsync(t, pathsToHydrate, cancellationToken).ConfigureAwait(false);
                    }
                }
                return Results.Ok(new { autoApproved, newlyAddedPaths = newlyAdded, revision });
            }).ConfigureAwait(false));

        app.MapPost("/api/tasks/{taskId:long}/governance/expand-scope", async (
            long taskId,
            ApproveExpandScopeApiRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
        {
            if (!UiTrustGuard.TryResolveHighRiskHttpCaller(
                httpContext,
                out OrchestratorCallerIdentity? caller,
                out IResult? forbiddenResult))
            {
                return forbiddenResult!;
            }

            return await ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TaskItem targetTask = ctx.BoardService.GetTask(taskId)
                    ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
                TaskItem? parentTask = targetTask.ParentTaskId.HasValue
                    ? ctx.BoardService.GetTask(targetTask.ParentTaskId.Value)
                    : null;
                IReadOnlyList<TaskItem> allTasks = ctx.TaskRepository.GetAllTasks();
                OrchestratorIdentity identity = OrchestratorAccessGuard.AuthorizeOrchestratorAction(
                    targetTask,
                    parentTask,
                    caller!,
                    allTasksInRepo: allTasks,
                    repositoryRoot: ctx.Config.RepositoryRoot,
                    stepExecutions: null,
                    runTokenHash: null,
                    requireHumanApproval: false,
                    actionName: "governance/expand-scope");

                long? expectedRevision = ResolveExpectedRevision(httpContext, request.ExpectedRevision);
                var (revision, newlyAdded) = ctx.GovernanceService.ApproveExpandScope(
                    taskId,
                    request.PendingRevisionId,
                    request.Paths,
                    request.Reason,
                    request.ApprovalText,
                    approvedBy: identity.Actor,
                    approvalSource: identity.ApprovalSource,
                    callerFromTaskId: identity.IsUi ? null : identity.ParentTaskId,
                    expectedRevision: expectedRevision,
                    allowExcludedOverride: request.AllowExcludedOverride);
                IReadOnlyList<string> pathsToHydrate = TaskGovernanceService.ResolvePathsToHydrateAfterExpand(
                    revision,
                    autoApproved: true,
                    newlyAdded);
                if (pathsToHydrate.Count > 0)
                {
                    TaskItem? t = ctx.BoardService.GetTaskDetail(taskId)?.Task;
                    if (t is not null)
                    {
                        await ctx.VcsProvider.HydrateExpandedScopesAsync(t, pathsToHydrate, cancellationToken).ConfigureAwait(false);
                    }
                }

                bool workerWoken = await ctx.ParentEscalationCoordinator
                    .TryWakeWorkerAfterScopeApprovedAsync(taskId, revision, newlyAdded, cancellationToken)
                    .ConfigureAwait(false);
                return Results.Ok(new { revision, newlyAddedPaths = newlyAdded, workerWoken });
            }).ConfigureAwait(false);
        });

        app.MapPost("/api/tasks/{taskId:long}/governance/grant-scale-waiver", (
            long taskId,
            GrantScaleWaiverApiRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TaskScaleWaiver waiver = ctx.GovernanceService.GrantScaleWaiver(
                    taskId,
                    request.Reason,
                    grantedBy: "user",
                    candidateFingerprint: request.CandidateFingerprint,
                    maxAddedTestMethods: request.MaxAddedTestMethods,
                    maxAddedTestLines: request.MaxAddedTestLines,
                    maxTotalAddedTestFiles: request.MaxTotalAddedTestFiles,
                    allowUnbounded: request.AllowUnbounded,
                    approvalSource: ProtocolConsts.CHANNEL_APPROVAL_SOURCE_USER_UI);
                return Results.Ok(new { waiver });
            }));

        app.MapPost("/api/tasks/{taskId:long}/governance/review", async (
            long taskId,
            RecordReviewApiRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                string? fingerprint = request.CandidateFingerprint;
                string? baseRef = request.BaseRef;
                IReadOnlyDictionary<string, AgentBoard.Core.Vcs.VcsFileEntry>? candidateFiles = null;
                TaskItem t = ctx.BoardService.GetTaskDetail(taskId)?.Task
                    ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
                AgentBoard.Core.Vcs.VcsCandidateSnapshot snap = await ctx.VcsProvider
                    .CaptureCandidateAsync(t, cancellationToken)
                    .ConfigureAwait(false);
                if (string.IsNullOrWhiteSpace(fingerprint))
                {
                    fingerprint = snap.Fingerprint;
                }
                if (string.IsNullOrWhiteSpace(baseRef))
                {
                    baseRef = snap.BaselineId;
                }
                candidateFiles = snap.Files;
                if (string.IsNullOrWhiteSpace(fingerprint))
                {
                    throw new ArgumentException("缺少 candidateFingerprint 且无法从工作区自动采集。");
                }
                TaskReviewRecord record = ctx.GovernanceService.RecordReview(
                    taskId,
                    request.Verdict,
                    baseRef,
                    fingerprint,
                    candidateFiles,
                    request.ReportPath,
                    request.ReportContent,
                    request.Findings,
                    request.Reviewer ?? "user",
                    reviewerRole: "user");
                return Results.Ok(record);
            }).ConfigureAwait(false));

        app.MapPost("/api/tasks/{taskId:long}/governance/parent-audit", async (
            long taskId,
            RecordParentAuditApiRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                TaskDetailSnapshot detail = ctx.BoardService.GetTaskDetail(taskId)
                    ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
                string? parentCandidateFingerprint = null;
                if (!string.IsNullOrWhiteSpace(detail.Task.WorktreePath))
                {
                    AgentBoard.Core.Vcs.VcsCandidateSnapshot snap = await ctx.VcsProvider
                        .CaptureCandidateAsync(detail.Task, cancellationToken)
                        .ConfigureAwait(false);
                    if (!string.IsNullOrWhiteSpace(snap.Fingerprint))
                    {
                        parentCandidateFingerprint = snap.Fingerprint;
                    }
                }

                string auditorId = string.IsNullOrWhiteSpace(request.AuditorId)
                    ? $"{ProtocolConsts.CHANNEL_APPROVAL_SOURCE_USER_UI}-{DateTimeOffset.UtcNow:yyyyMMddHHmmssfff}"
                    : request.AuditorId.Trim();
                TaskParentAuditRound auditRound = ctx.GovernanceService.RecordParentAuditRound(
                    detail.Task,
                    detail.Subtasks,
                    request.Verdict,
                    auditorId,
                    auditorRole: "user",
                    parentCandidateFingerprint: parentCandidateFingerprint,
                    summary: request.Summary,
                    findings: request.Findings,
                    reportPath: request.ReportPath,
                    reportContent: request.ReportContent);
                return Results.Ok(new
                {
                    auditRound,
                    consensusReached = auditRound.Verdict == Enum_ReviewVerdict.Passed
                });
            }).ConfigureAwait(false));

        app.MapPost("/api/tasks/{taskId:long}/governance/export-report", (
            long taskId,
            ExportReportApiRequest? request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                var (reportFile, walkthroughFile) = ctx.ReportExportService.ExportReport(
                    taskId,
                    request?.OutputPath,
                    request?.WriteWalkthroughSkeleton ?? false,
                    request?.TestSummary);
                return Results.Ok(new { reportFile, walkthroughSkeletonFile = walkthroughFile });
            }));

        app.MapGet("/api/tasks/{taskId:long}/progress", async (
            long taskId,
            int? budgetBytes,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                IReadOnlySet<string>? liveChangedPaths = null;
                TaskDetailSnapshot? detail = ctx.BoardService.GetTaskDetail(taskId);
                if (detail is not null && !string.IsNullOrWhiteSpace(detail.Task.WorktreePath))
                {
                    try
                    {
                        liveChangedPaths = await ctx.VcsProvider.ListChangedPathsAsync(detail.Task, cancellationToken).ConfigureAwait(false);
                    }
                    catch
                    {
                        // 降级使用账本缓存数据。
                    }
                }
                string? latestVerifyStatus = ctx.TestQueueService.GetLatestRunForTask(taskId) is { } latestRun
                    ? $"{latestRun.VerifyPreset}:{latestRun.Status}"
                    : null;
                TaskProgressSummary summary = ctx.ProgressSummaryService.BuildProgress(
                    taskId,
                    budgetBytes ?? ProgressSummaryService.DEFAULT_BUDGET_BYTES,
                    liveChangedPaths,
                    liveCandidateFingerprint: null,
                    latestVerifyStatus);
                return Results.Ok(summary);
            }).ConfigureAwait(false));

        app.MapGet("/api/knowledge/search", (
            string? q,
            string? query,
            string? sourceKind,
            int? limit,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                string searchQuery = !string.IsNullOrWhiteSpace(query) ? query : (q ?? string.Empty);
                return Results.Ok(ctx.KnowledgeService.Search(searchQuery, sourceKind, limit ?? 15));
            }));

        app.MapGet("/api/knowledge/lessons", (
            string? category,
            int? limit,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                IReadOnlyList<RepoLesson> lessons = ctx.KnowledgeService.ListLessons(category, limit ?? 50);
                return Results.Ok(new { count = lessons.Count, lessons });
            }));

        app.MapPost("/api/knowledge/lessons", (
            RecordRepoLessonRequest request,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                RepoLesson lesson = ctx.KnowledgeService.RecordLesson(request);
                return Results.Ok(new { lesson });
            }));

        app.MapGet("/api/analytics/ledger", (
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                IQueryCollection q = httpContext.Request.Query;
                DateTimeOffset? fromUtc = DateTimeOffset.TryParse(q["fromUtc"].FirstOrDefault(), out DateTimeOffset f) ? f : null;
                DateTimeOffset? toUtc = DateTimeOffset.TryParse(q["toUtc"].FirstOrDefault(), out DateTimeOffset t) ? t : null;
                long? taskId = long.TryParse(q["taskId"].FirstOrDefault(), out long tid) ? tid : null;
                return Results.Ok(ctx.TaskLedgerService.BuildAnalyticsReport(fromUtc, toUtc, taskId));
            }));

        app.MapPost("/api/maintenance/compact", (
            double? minFreelistRatio,
            HttpContext httpContext,
            BoardRepositoryManager repoManager) =>
            ExecuteSafe(() =>
            {
                BoardRepositoryContext ctx = RepoRequestResolver.ResolveRequired(httpContext, repoManager);
                BoardLogCleanupResult logCleanup = ctx.LogStore.RunRetentionCleanup();
                int prunedFlaky = ctx.TestQueueStateRepository.PruneNeverFailedFlakyRecords();
                SqliteCompactionResult? dbCompaction = (ctx.TaskRepository as SqliteTaskRepository)?.RunMaintenanceCompaction(
                    minFreelistRatio ?? 0.20);
                return Results.Ok(new
                {
                    logCleanup,
                    prunedFlakyRecords = prunedFlaky,
                    dbCompaction
                });
            }));

        app.MapPost(ServerConsts.ROUTE_ANTIGRAVITY_HANDSHAKE, (
            AntigravityHandshakeRequest request,
            AntigravityConnectionStore connectionStore,
            BoardChangeNotifier notifier) =>
            ExecuteSafe(() =>
            {
                bool changed = connectionStore.Update(request.LsAddress, request.CsrfToken, request.ProjectId, request.EnvironmentId, request.Models);
                if (changed)
                {
                    notifier.NotifyChanged("antigravity_handshake");
                }

                return Results.Ok(new { connected = true, changed, lsAddress = request.LsAddress, projectId = request.ProjectId });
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

        app.MapBoardEventsApi();
    }

    public static void MapBoardEventsApi(this WebApplication app)
    {
        app.MapGet("/api/events/recent", (
            HttpContext httpContext,
            BoardChangeNotifier notifier) =>
        {
            string? repoId = httpContext.Request.Query["repoId"].FirstOrDefault();
            long? sinceSeq = TryParseSseSinceSeq(httpContext);
            int limit = int.TryParse(httpContext.Request.Query["limit"].FirstOrDefault(), NumberStyles.Integer, CultureInfo.InvariantCulture, out int parsedLimit)
                ? Math.Clamp(parsedLimit, 1, notifier.ActivityBufferCapacity)
                : 30;

            if (sinceSeq.HasValue)
            {
                BoardActivityReplayResult replay = notifier.GetActivitiesSince(sinceSeq.Value, repoId);
                IReadOnlyList<BoardActivityEvent> limited = replay.Events.Count > limit
                    ? replay.Events.Skip(replay.Events.Count - limit).ToList()
                    : replay.Events;
                return Results.Ok(new
                {
                    protocol = ProtocolConsts.COLLAB_PROTOCOL_VERSION,
                    latestSeq = replay.LatestSeq,
                    oldestBufferedSeq = replay.OldestBufferedSeq,
                    resyncRequired = replay.ResyncRequired,
                    events = limited
                });
            }

            IReadOnlyList<BoardActivityEvent> recent = notifier.GetRecentActivities(repoId, limit);
            return Results.Ok(new
            {
                protocol = ProtocolConsts.COLLAB_PROTOCOL_VERSION,
                latestSeq = notifier.CurrentSeq,
                oldestBufferedSeq = recent.Count > 0 ? recent[0].Seq : 0,
                resyncRequired = false,
                events = recent
            });
        });

        app.MapGet(ServerConsts.ROUTE_SSE_EVENTS, async (
            HttpContext httpContext,
            BoardChangeNotifier notifier,
            IHostApplicationLifetime lifetime,
            CancellationToken cancellationToken) =>
        {
            httpContext.Response.Headers.ContentType = "text/event-stream";
            httpContext.Response.Headers.CacheControl = "no-cache";
            httpContext.Response.Headers.Connection = "keep-alive";
            httpContext.Response.Headers[ProtocolConsts.HEADER_PROTOCOL] = ProtocolConsts.COLLAB_PROTOCOL_VERSION;

            using CancellationTokenSource linkedCts = CancellationTokenSource.CreateLinkedTokenSource(
                cancellationToken,
                lifetime.ApplicationStopping);
            CancellationToken effectiveCt = linkedCts.Token;

            long? sinceSeq = TryParseSseSinceSeq(httpContext);
            string? repoId = httpContext.Request.Query["repoId"].FirstOrDefault();
            (Guid subId, BoardActivityReplayResult? replay, long latestSeq, var reader) = notifier.SubscribeSse(sinceSeq, repoId);
            long lastSentSeq = 0;

            try
            {
                string connectedPayload = JsonSerializer.Serialize(new
                {
                    protocol = ProtocolConsts.COLLAB_PROTOCOL_VERSION,
                    latestSeq,
                    atUtc = DateTimeOffset.UtcNow
                }, SseJsonOptions);
                await httpContext.Response.WriteAsync($"event: connected\ndata: {connectedPayload}\n\n", effectiveCt).ConfigureAwait(false);

                if (replay is not null)
                {
                    if (replay.ResyncRequired)
                    {
                        string resyncPayload = JsonSerializer.Serialize(new
                        {
                            reason = "cursor_out_of_range",
                            sinceSeq = sinceSeq!.Value,
                            oldestBufferedSeq = replay.OldestBufferedSeq,
                            latestSeq = replay.LatestSeq,
                            atUtc = DateTimeOffset.UtcNow
                        }, SseJsonOptions);
                        await httpContext.Response.WriteAsync($"event: resync_required\ndata: {resyncPayload}\n\n", effectiveCt).ConfigureAwait(false);
                        lastSentSeq = replay.LatestSeq;
                    }
                    else
                    {
                        foreach (BoardActivityEvent evt in replay.Events)
                        {
                            string activityPayload = JsonSerializer.Serialize(evt, SseJsonOptions);
                            await httpContext.Response.WriteAsync($"id: {evt.Seq}\nevent: board_activity\ndata: {activityPayload}\n\n", effectiveCt).ConfigureAwait(false);
                            if (evt.Seq > lastSentSeq)
                            {
                                lastSentSeq = evt.Seq;
                            }
                        }
                    }
                }

                await httpContext.Response.Body.FlushAsync(effectiveCt).ConfigureAwait(false);

                await foreach (BoardSseMessage msg in reader.ReadAllAsync(effectiveCt).ConfigureAwait(false))
                {
                    if (msg.Activity is not null)
                    {
                        if (msg.Activity.Seq <= lastSentSeq)
                        {
                            continue;
                        }

                        lastSentSeq = msg.Activity.Seq;
                        string activityPayload = JsonSerializer.Serialize(msg.Activity, SseJsonOptions);
                        await httpContext.Response.WriteAsync($"id: {msg.Activity.Seq}\nevent: board_activity\ndata: {activityPayload}\n\n", effectiveCt).ConfigureAwait(false);

                        string changedPayload = JsonSerializer.Serialize(new
                        {
                            reason = msg.LegacyReason,
                            seq = msg.Activity.Seq,
                            taskId = msg.Activity.TaskId,
                            revision = msg.Activity.Revision,
                            atUtc = msg.AtUtc
                        }, SseJsonOptions);
                        await httpContext.Response.WriteAsync($"event: board_changed\ndata: {changedPayload}\n\n", effectiveCt).ConfigureAwait(false);
                    }
                    else
                    {
                        string payload = JsonSerializer.Serialize(new { reason = msg.LegacyReason, atUtc = msg.AtUtc }, SseJsonOptions);
                        await httpContext.Response.WriteAsync($"event: board_changed\ndata: {payload}\n\n", effectiveCt).ConfigureAwait(false);
                    }

                    await httpContext.Response.Body.FlushAsync(effectiveCt).ConfigureAwait(false);
                }
            }
            catch (OperationCanceledException)
            {
                // 客户端关闭连接或服务端优雅停机。
            }
            finally
            {
                notifier.UnsubscribeSse(subId);
            }
        });
    }

    internal static long? TryParseSseSinceSeq(HttpContext httpContext)
    {
        string? rawSince = httpContext.Request.Query["since"].FirstOrDefault();
        if (!string.IsNullOrWhiteSpace(rawSince)
            && long.TryParse(rawSince.Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out long parsedSince))
        {
            return parsedSince;
        }

        string? rawLastEventId = httpContext.Request.Headers["Last-Event-ID"].FirstOrDefault();
        if (!string.IsNullOrWhiteSpace(rawLastEventId)
            && long.TryParse(rawLastEventId.Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out long parsedLastEventId))
        {
            return parsedLastEventId;
        }

        return null;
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

    internal static long? ResolveExpectedRevision(HttpContext httpContext, long? bodyExpectedRevision)
    {
        long? headerRevision = null;
        string? rawHeader = httpContext.Request.Headers[ProtocolConsts.HEADER_IF_REVISION].FirstOrDefault();
        if (!string.IsNullOrWhiteSpace(rawHeader))
        {
            if (!long.TryParse(rawHeader.Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out long parsed) || parsed <= 0)
            {
                throw new ArgumentException($"请求头 {ProtocolConsts.HEADER_IF_REVISION} 必须为正整数，实际收到：{rawHeader}");
            }

            headerRevision = parsed;
        }

        if (headerRevision.HasValue && bodyExpectedRevision.HasValue && headerRevision.Value != bodyExpectedRevision.Value)
        {
            throw new ArgumentException(
                $"请求头 {ProtocolConsts.HEADER_IF_REVISION} ({headerRevision.Value}) 与请求体 expectedRevision ({bodyExpectedRevision.Value}) 不一致。");
        }

        long? resolved = bodyExpectedRevision ?? headerRevision;
        if (resolved.HasValue && resolved.Value <= 0)
        {
            throw new ArgumentException($"expectedRevision 必须为正整数，实际收到：{resolved.Value}");
        }

        return resolved;
    }

    public const string HEADER_ADVISORY_WARNINGS = "X-AgentBoard-Advisory-Warnings";
    public const int MAX_ADVISORY_WARNINGS_HEADER_BYTES = 2048;

    /// <summary>
    /// 将交卷期非阻断告警编码为纯 ASCII 且长度不超过 <paramref name="maxEncodedBytes"/> 字节的响应头值，
    /// 避免中文字符触发 Kestrel 非 ASCII 响应头异常，并保证 <see cref="Uri.UnescapeDataString"/> 可无损解码。
    /// </summary>
    public static string EncodeAdvisoryWarningsHeaderValue(
        IReadOnlyList<string> warnings,
        int maxEncodedBytes = MAX_ADVISORY_WARNINGS_HEADER_BYTES)
    {
        if (warnings is null || warnings.Count == 0 || maxEncodedBytes <= 0)
        {
            return string.Empty;
        }

        string joined = string.Join(" | ", warnings.Where(w => !string.IsNullOrWhiteSpace(w)).Select(w => w.Trim()));
        if (string.IsNullOrEmpty(joined))
        {
            return string.Empty;
        }

        string fullEncoded = Uri.EscapeDataString(joined);
        if (fullEncoded.Length <= maxEncodedBytes)
        {
            return fullEncoded;
        }

        const string ellipsis = "...";
        if (ellipsis.Length >= maxEncodedBytes)
        {
            return ellipsis[..maxEncodedBytes];
        }

        int low = 0;
        int high = joined.Length;
        string bestEncoded = ellipsis;
        while (low <= high)
        {
            int mid = low + ((high - low) / 2);
            int safeLen = mid;
            if (safeLen > 0 && safeLen < joined.Length && char.IsHighSurrogate(joined[safeLen - 1]))
            {
                safeLen--;
            }

            string candidate = Uri.EscapeDataString(string.Concat(joined.AsSpan(0, safeLen), ellipsis));
            if (candidate.Length <= maxEncodedBytes)
            {
                bestEncoded = candidate;
                low = mid + 1;
            }
            else
            {
                high = mid - 1;
            }
        }

        return bestEncoded;
    }

    internal static string ResolveBindWaitTargetAdapterName(
        TaskItem task,
        string? explicitAdapterName,
        string sessionId,
        string? defaultAdapter)
    {
        if (!string.IsNullOrWhiteSpace(explicitAdapterName))
        {
            return explicitAdapterName.Trim();
        }

        string resolved = TaskBoardService.ResolveCurrentSessionAdapter(task, sessionId);
        if (!string.IsNullOrWhiteSpace(resolved))
        {
            return resolved.Trim();
        }

        return string.IsNullOrWhiteSpace(defaultAdapter) ? string.Empty : defaultAdapter.Trim();
    }

    internal static string? CombineBindWaitWarnings(string? primaryWarning, string? secondaryWarning)
    {
        bool hasPrimary = !string.IsNullOrWhiteSpace(primaryWarning);
        bool hasSecondary = !string.IsNullOrWhiteSpace(secondaryWarning);
        if (hasPrimary && hasSecondary)
        {
            return $"{primaryWarning!.Trim()}\n{secondaryWarning!.Trim()}";
        }

        return hasPrimary
            ? primaryWarning!.Trim()
            : (hasSecondary ? secondaryWarning!.Trim() : null);
    }

    /// <summary>
    /// 在目标适配器满足 <c>IsAvailable &amp;&amp; Capabilities.SupportsAuthoritativeSessionLookup</c> 时，
    /// 执行有界 5s 的 <see cref="IHarnessAdapter.GetSessionStatusAsync"/> 会话存在性核验：
    /// <list type="bullet">
    ///   <item><see cref="Enum_SessionRunState.NotFound"/>：硬拒抛出 <see cref="ArgumentException"/>（400 INVALID_ARGUMENTS）；</item>
    ///   <item><see cref="Enum_SessionRunState.Unknown"/>、查询超时/异常、适配器离线或不支持权威会话查询（如 ClaudeCode/Codex）：安全降级放行并返回结构化告警。</item>
    /// </list>
    /// </summary>
    internal static async Task<string?> ValidateBindWaitSessionExistenceAsync(
        HarnessAdapterRegistry? adapterRegistry,
        string? targetAdapterName,
        string sessionId,
        ILogger? logger,
        CancellationToken cancellationToken,
        TimeSpan? lookupTimeoutOverride = null)
    {
        if (adapterRegistry is null || string.IsNullOrWhiteSpace(targetAdapterName) || string.IsNullOrWhiteSpace(sessionId))
        {
            return null;
        }

        string trimmedAdapter = targetAdapterName.Trim();
        if (!adapterRegistry.TryResolve(trimmedAdapter, out IHarnessAdapter? adapter) || adapter is null)
        {
            return null;
        }

        string trimmedSessionId = sessionId.Trim();
        if (!adapter.Capabilities.SupportsAuthoritativeSessionLookup)
        {
            string warning = $"目标适配器 '{adapter.Name}' 不支持权威会话存在性查询（SupportsAuthoritativeSessionLookup=false），已跳过存在性核验并安全降级放行会话 '{trimmedSessionId}'。";
            logger?.LogInformation(
                "session bind-wait 跳过会话存在性核验（Adapter={Adapter}, SessionId={SessionId}, SupportsAuthoritativeSessionLookup=false）",
                adapter.Name,
                trimmedSessionId);
            return warning;
        }

        if (!adapter.IsAvailable)
        {
            string warning = $"目标适配器 '{adapter.Name}' 当前不可用（{adapter.StatusSummary}），无法核验会话 '{trimmedSessionId}' 是否存在，已安全降级放行。";
            logger?.LogWarning(
                "session bind-wait 跳过会话存在性核验（Adapter={Adapter}, SessionId={SessionId}, IsAvailable=false, Status={Status}）",
                adapter.Name,
                trimmedSessionId,
                adapter.StatusSummary);
            return warning;
        }

        TimeSpan timeout = lookupTimeoutOverride is { Ticks: > 0 } customTimeout
            ? customTimeout
            : TimeSpan.FromSeconds(5);

        using CancellationTokenSource timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        timeoutCts.CancelAfter(timeout);

        AdapterSessionStatus status;
        try
        {
            status = await adapter.GetSessionStatusAsync(trimmedSessionId, timeoutCts.Token).ConfigureAwait(false);
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (OperationCanceledException)
        {
            string warning = $"向适配器 '{adapter.Name}' 核验会话 '{trimmedSessionId}' 存在性超时（>{timeout.TotalSeconds:0.#}s），已安全降级放行。";
            logger?.LogWarning(
                "session bind-wait 会话存在性核验超时（Adapter={Adapter}, SessionId={SessionId}, TimeoutMs={TimeoutMs}）",
                adapter.Name,
                trimmedSessionId,
                (int)timeout.TotalMilliseconds);
            return warning;
        }
        catch (Exception ex)
        {
            string warning = $"向适配器 '{adapter.Name}' 核验会话 '{trimmedSessionId}' 存在性发生异常（{ex.GetType().Name}: {ex.Message}），已安全降级放行。";
            logger?.LogWarning(
                ex,
                "session bind-wait 会话存在性核验异常（Adapter={Adapter}, SessionId={SessionId}），安全降级放行",
                adapter.Name,
                trimmedSessionId);
            return warning;
        }

        if (status.RunState == Enum_SessionRunState.NotFound)
        {
            string detail = string.IsNullOrWhiteSpace(status.Summary) ? string.Empty : $"（{status.Summary.Trim()}）";
            throw new ArgumentException(
                $"目标适配器 '{adapter.Name}' 中不存在会话 '{trimmedSessionId}'（RunState=NotFound）{detail}。请确认会话 ID 正确，或省略 sessionId 自动检测当前宿主会话。",
                "sessionId");
        }

        if (status.RunState == Enum_SessionRunState.Unknown)
        {
            string detail = string.IsNullOrWhiteSpace(status.Summary) ? string.Empty : $"（{status.Summary.Trim()}）";
            string warning = $"适配器 '{adapter.Name}' 对会话 '{trimmedSessionId}' 返回 Unknown{detail}，无法确认会话存在性，已安全降级放行。";
            logger?.LogWarning(
                "session bind-wait 会话存在性核验返回 Unknown（Adapter={Adapter}, SessionId={SessionId}），安全降级放行",
                adapter.Name,
                trimmedSessionId);
            return warning;
        }

        return null;
    }

    internal static JsonObject BuildTaskPayloadWithExtras(
        TaskItem task,
        string? orchestratorToken,
        string? warning)
    {
        JsonObject node = JsonSerializer.SerializeToNode(task, TaskPayloadJsonOptions)?.AsObject()
            ?? new JsonObject();
        if (!string.IsNullOrWhiteSpace(orchestratorToken))
        {
            node["orchestratorToken"] = orchestratorToken;
        }

        if (!string.IsNullOrWhiteSpace(warning))
        {
            node["warning"] = warning;
        }

        return node;
    }

    public static string? BuildAdapterPreflightWarning(
        HarnessAdapterRegistry? adapterRegistry,
        TaskItem task,
        string? explicitAdapterName,
        string? creatorAdapterName)
    {
        if (adapterRegistry is null
            || task is null
            || task.ExecutionMode is Enum_ExecutionMode.Manual or Enum_ExecutionMode.ExternalSession
            || task.DispatchMode == Enum_SessionDispatchMode.WakeBoundSession)
        {
            return null;
        }

        string targetAdapterName = task.AdapterName?.Trim() ?? string.Empty;
        if (string.IsNullOrWhiteSpace(targetAdapterName))
        {
            return null;
        }

        List<string> availableAdapters = adapterRegistry.GetAll()
            .Where(a => a.IsAvailable)
            .Select(a => a.Name)
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .ToList();
        string availableHint = availableAdapters.Count > 0
            ? string.Join(", ", availableAdapters)
            : "无在线适配器";

        if (!adapterRegistry.TryResolve(targetAdapterName, out IHarnessAdapter? adapter) || adapter is null)
        {
            return $"适配器预检提醒：工单 #{task.Id} 目标执行环境 '{targetAdapterName}' 未注册（当前在线：{availableHint}），发布后将无法自动拉起；请显式指定 --adapter 或更新仓库默认适配器。";
        }

        if (!adapter.IsAvailable)
        {
            return $"适配器预检提醒：工单 #{task.Id} 目标执行环境 '{adapter.Name}' 当前离线/不可用（当前在线：{availableHint}），发布后将无法自动拉起；请检查连接或显式指定 --adapter。";
        }

        if (string.IsNullOrWhiteSpace(explicitAdapterName)
            && !string.IsNullOrWhiteSpace(creatorAdapterName)
            && !string.Equals(adapter.Name, creatorAdapterName.Trim(), StringComparison.OrdinalIgnoreCase))
        {
            string creatorTrimmed = creatorAdapterName.Trim();
            return $"适配器预检提醒：当前创建会话来自 '{creatorTrimmed}'，但未显式传 --adapter，工单 #{task.Id} 已按仓库默认配置落到 '{adapter.Name}'；如需在当前环境执行请传 --adapter {creatorTrimmed} 或调整仓库默认适配器。";
        }

        return null;
    }

    internal static string? BuildBatchAdapterPreflightWarning(
        HarnessAdapterRegistry? adapterRegistry,
        IReadOnlyList<TaskItem> createdTasks,
        IReadOnlyList<string?> explicitAdapterNames,
        string? creatorAdapterName)
    {
        if (adapterRegistry is null || createdTasks.Count == 0)
        {
            return null;
        }

        List<string> warnings = [];
        HashSet<string> seen = new(StringComparer.Ordinal);
        for (int i = 0; i < createdTasks.Count; i++)
        {
            string? explicitAdapter = i < explicitAdapterNames.Count ? explicitAdapterNames[i] : null;
            string? warning = BuildAdapterPreflightWarning(adapterRegistry, createdTasks[i], explicitAdapter, creatorAdapterName);
            if (!string.IsNullOrWhiteSpace(warning) && seen.Add(warning))
            {
                warnings.Add(warning);
                if (warnings.Count >= 3)
                {
                    break;
                }
            }
        }

        return warnings.Count > 0 ? string.Join("；", warnings) : null;
    }

    internal static string? CombinePreflightWarnings(params string?[] warnings)
    {
        List<string> parts = [];
        HashSet<string> seen = new(StringComparer.Ordinal);
        foreach (string? item in warnings)
        {
            if (!string.IsNullOrWhiteSpace(item))
            {
                string trimmed = item.Trim();
                if (seen.Add(trimmed))
                {
                    parts.Add(trimmed);
                }
            }
        }

        return parts.Count > 0 ? string.Join("；", parts) : null;
    }

    public static SessionWakeSignal? TryBuildImmediateDispatchWaitSignal(TaskDetailSnapshot? detail, long taskId)
    {
        if (detail is null)
        {
            return new SessionWakeSignal
            {
                Outcome = "CANCELLED",
                TaskId = taskId,
                Reason = $"找不到工单 #{taskId}。"
            };
        }

        TaskItem task = detail.Task;
        if (task.Status == AgentBoard.Core.Enums.Enum_TaskStatus.Cancelled)
        {
            return new SessionWakeSignal
            {
                Outcome = "CANCELLED",
                TaskId = taskId,
                Reason = task.LastError ?? "工单已撤销"
            };
        }

        if (task.Status == AgentBoard.Core.Enums.Enum_TaskStatus.Done)
        {
            return new SessionWakeSignal
            {
                Outcome = "CANCELLED",
                TaskId = taskId,
                Reason = $"工单 #{taskId} 已完成，停止等待派发。"
            };
        }

        if (task.Status == AgentBoard.Core.Enums.Enum_TaskStatus.Failed)
        {
            return new SessionWakeSignal
            {
                Outcome = "CANCELLED",
                TaskId = taskId,
                Reason = task.LastError ?? $"工单 #{taskId} 已进入失败状态，停止等待派发。"
            };
        }

        if (task.DispatchMode == AgentBoard.Core.Enums.Enum_SessionDispatchMode.CreateNewSession
            && task.Status == AgentBoard.Core.Enums.Enum_TaskStatus.Running)
        {
            return new SessionWakeSignal
            {
                Outcome = "REPLACED",
                TaskId = taskId,
                Reason = $"工单 #{taskId} 已切换为新建会话模式并开始执行，停止等待派发。"
            };
        }

        return null;
    }

    internal static string? ExtractOptionalHeaderOrQuery(HttpRequest request, string headerName, string queryName)
    {
        string? fromQuery = request.Query[queryName].FirstOrDefault();
        if (!string.IsNullOrWhiteSpace(fromQuery))
        {
            return fromQuery.Trim();
        }

        string? fromHeader = request.Headers[headerName].FirstOrDefault();
        return string.IsNullOrWhiteSpace(fromHeader) ? null : fromHeader.Trim();
    }

    internal static IResult ExecuteSafe(Func<IResult> action)
    {
        try
        {
            return action();
        }
        catch (Exception ex) when (BoardExceptionClassifier.TryToRestResult(ex, BoardExceptionSurface.RestApi, out IResult result))
        {
            return result;
        }
    }

    internal static async Task<IResult> ExecuteSafeAsync(Func<Task<IResult>> action)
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
