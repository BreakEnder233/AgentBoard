using System.Diagnostics;
using System.Globalization;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Protocol;
using AgentBoard.Server.Constants;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Server.Mcp;

public sealed class BoardMcpToolDispatcher : IRepoMcpToolExecutor
{
    private static readonly AsyncLocal<long?> AmbientExpectedRevision = new();

    internal static long? CurrentAmbientExpectedRevision => AmbientExpectedRevision.Value;

    internal static IDisposable BeginExpectedRevisionScope(long? expectedRevision)
    {
        long? previous = AmbientExpectedRevision.Value;
        AmbientExpectedRevision.Value = expectedRevision;
        return new AmbientExpectedRevisionScope(previous);
    }

    private sealed class AmbientExpectedRevisionScope(long? previous) : IDisposable
    {
        private bool _disposed;
        public void Dispose()
        {
            if (_disposed)
            {
                return;
            }
            _disposed = true;
            AmbientExpectedRevision.Value = previous;
        }
    }

    internal static long? ResolveExpectedRevision(JsonElement args)
    {
        long? fromArgs = McpJsonArgReader.GetLong(args, "expectedRevision")
            ?? McpJsonArgReader.GetLong(args, "ifRevision")
            ?? McpJsonArgReader.GetLong(args, "expectedTaskRevision");
        long? ambient = AmbientExpectedRevision.Value;
        if (fromArgs.HasValue && ambient.HasValue && fromArgs.Value != ambient.Value)
        {
            throw new ArgumentException($"请求信封 ifRevision ({ambient.Value}) 与参数 expectedRevision ({fromArgs.Value}) 不一致。");
        }

        long? resolved = fromArgs ?? ambient;
        if (resolved.HasValue && resolved.Value <= 0)
        {
            throw new ArgumentException($"expectedRevision 必须为正整数，实际收到：{resolved.Value}");
        }

        return resolved;
    }

    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        WriteIndented = false,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly TaskBoardService _boardService;
    private readonly TaskExecutionCoordinator _coordinator;
    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly SessionWakeHub _wakeHub;
    private readonly TaskMessageService? _messageService;
    private readonly ModelCatalogService? _modelCatalog;
    private readonly CollaborationWaitHub? _collabWaitHub;
    private readonly MergeWaitHub? _mergeWaitHub;
    private readonly TestExecutionQueueService? _testQueueService;
    private readonly BoardSnapshotPayloadBuilder _payloadBuilder;
    private readonly AdapterPromptProfileResolver _promptProfileResolver;
    private readonly BoardMcpCollaborationHandler _collabHandler;
    private readonly BoardMcpAttachmentHandler _attachmentHandler;
    private readonly BoardMcpTestHandler _testHandler;
    private readonly BoardMcpPerformanceHandler _performanceHandler;
    private readonly BoardMcpAdapterHandler _adapterHandler;
    private readonly BoardLogStore? _logStore;
    private readonly IVcsWorkspaceProvider? _vcsProvider;
    private readonly TaskGovernanceService? _governanceService;
    private readonly ProgressSummaryService? _progressService;
    private readonly TaskReportExportService? _reportExportService;
    private readonly RepoKnowledgeService? _knowledgeService;
    private readonly ParentIndependentAuditService? _parentAuditService;
    private readonly ILogger<BoardMcpToolDispatcher> _logger;

    public BoardMcpToolDispatcher(
        TaskBoardService boardService,
        TaskExecutionCoordinator coordinator,
        HarnessAdapterRegistry adapterRegistry,
        SessionWakeHub wakeHub,
        TagService? tagService = null,
        TimelineAnalyticsService? timelineService = null,
        TaskMessageService? messageService = null,
        ModelCatalogService? modelCatalog = null,
        CollaborationWaitHub? collabWaitHub = null,
        ScheduledTaskService? scheduledTaskService = null,
        MergeWaitHub? mergeWaitHub = null,
        TestExecutionQueueService? testQueueService = null,
        MergeProgressTracker? mergeProgressTracker = null,
        PerformancePlanService? performancePlanService = null,
        TaskAttachmentService? attachmentService = null,
        AdapterPromptProfileResolver? promptProfileResolver = null,
        BoardMcpAdapterHandler? adapterHandler = null,
        BoardLogStore? logStore = null,
        ILogger<BoardMcpToolDispatcher>? logger = null,
        IVcsWorkspaceProvider? vcsProvider = null,
        TaskGovernanceService? governanceService = null,
        ProgressSummaryService? progressService = null,
        TaskReportExportService? reportExportService = null,
        ParentEscalationCoordinator? parentEscalationCoordinator = null,
        RepoKnowledgeService? knowledgeService = null,
        ParentIndependentAuditService? parentAuditService = null,
        TaskSteeringService? steeringService = null)
    {
        _boardService = boardService;
        _coordinator = coordinator;
        _adapterRegistry = adapterRegistry;
        _wakeHub = wakeHub;
        _messageService = messageService;
        _modelCatalog = modelCatalog;
        _collabWaitHub = collabWaitHub;
        _mergeWaitHub = mergeWaitHub;
        _testQueueService = testQueueService;
        _vcsProvider = vcsProvider;
        _governanceService = governanceService;
        _progressService = progressService;
        _reportExportService = reportExportService;
        _knowledgeService = knowledgeService;
        _parentAuditService = parentAuditService;
        _promptProfileResolver = promptProfileResolver ?? new AdapterPromptProfileResolver(adapterRegistry, boardService);
        _payloadBuilder = new BoardSnapshotPayloadBuilder(
            boardService,
            adapterRegistry,
            wakeHub,
            modelCatalog,
            collabWaitHub,
            mergeWaitHub,
            testQueueService,
            mergeProgressTracker,
            performancePlanService,
            vcsProvider,
            coordinator.WorkflowStateProbe);
        _collabHandler = new BoardMcpCollaborationHandler(
            boardService,
            coordinator,
            tagService,
            timelineService,
            messageService,
            modelCatalog,
            collabWaitHub,
            scheduledTaskService,
            testQueueService,
            _promptProfileResolver,
            parentEscalationCoordinator,
            steeringService);
        _attachmentHandler = new BoardMcpAttachmentHandler(attachmentService, boardService);
        _testHandler = new BoardMcpTestHandler(testQueueService, _promptProfileResolver, boardService.Config.RepositoryId);
        _performanceHandler = new BoardMcpPerformanceHandler(performancePlanService, coordinator);
        _adapterHandler = adapterHandler ?? new BoardMcpAdapterHandler(adapterRegistry, modelCatalog);
        _logStore = logStore;
        _logger = logger ?? NullLogger<BoardMcpToolDispatcher>.Instance;
    }

    public Task<string?> HandleJsonRpcAsync(string requestBody, CancellationToken cancellationToken)
        => HandleJsonRpcAsync(requestBody, cancellationToken, defaultTaskId: null);

    public async Task<string?> HandleJsonRpcAsync(string requestBody, CancellationToken cancellationToken, long? defaultTaskId)
    {
        using JsonDocument doc = JsonDocument.Parse(requestBody);
        JsonElement root = doc.RootElement;

        bool hasId = root.TryGetProperty("id", out JsonElement idElement) && idElement.ValueKind != JsonValueKind.Null;
        string method = root.TryGetProperty("method", out JsonElement methodEl) ? (methodEl.GetString() ?? string.Empty) : string.Empty;
        JsonElement paramsEl = root.TryGetProperty("params", out JsonElement p) ? p : default;

        if (!hasId && method.StartsWith("notifications/", StringComparison.Ordinal))
        {
            return null;
        }

        try
        {
            object? result = method switch
            {
                "initialize" => new
                {
                    protocolVersion = ServerConsts.MCP_PROTOCOL_VERSION,
                    capabilities = new
                    {
                        tools = new { listChanged = false },
                        resources = new { subscribe = false, listChanged = false }
                    },
                    serverInfo = new
                    {
                        name = ServerConsts.MCP_SERVER_NAME,
                        version = ServerConsts.MCP_SERVER_VERSION
                    }
                },
                "ping" => new { },
                "tools/list" => new { tools = McpToolCatalog.BuildToolDefinitions(includeMcpAppOnlyApproval: false) },
                "resources/list" => new { resources = McpToolCatalog.BuildResourceDefinitions() },
                "resources/read" => HandleResourceRead(paramsEl),
                "tools/call" => await DispatchToolCallAsync(paramsEl, cancellationToken, defaultTaskId).ConfigureAwait(false),
                _ => throw new NotSupportedException($"不支持的 MCP 方法：{method}")
            };

            return SerializeResult(idElement, result);
        }
        catch (Exception ex)
        {
            return SerializeError(hasId ? idElement : null, -32603, ex.Message);
        }
    }

    private object HandleResourceRead(JsonElement paramsEl)
    {
        string uri = McpJsonArgReader.RequireString(paramsEl, "uri");
        if (!string.Equals(uri, ServerConsts.MCP_APP_RESOURCE_URI, StringComparison.Ordinal))
        {
            throw new KeyNotFoundException($"找不到 MCP 资源：{uri}");
        }

        string html = McpAppHtmlCache.Load(fallbackHtmlWhenMissing: false);
        return new
        {
            contents = new[]
            {
                new
                {
                    uri = ServerConsts.MCP_APP_RESOURCE_URI,
                    mimeType = ServerConsts.MCP_APP_MIME_TYPE,
                    text = html,
                    _meta = new Dictionary<string, object>
                    {
                        ["ui"] = new Dictionary<string, object>
                        {
                            ["prefersBorder"] = false
                        }
                    }
                }
            }
        };
    }

    private async Task<object> DispatchToolCallAsync(JsonElement paramsEl, CancellationToken cancellationToken, long? defaultTaskId = null)
    {
        string toolName = McpJsonArgReader.GetString(paramsEl, "name") ?? throw new ArgumentException("缺少工具名 name。");
        JsonElement args = paramsEl.TryGetProperty("arguments", out JsonElement a) ? a : default;
        McpToolExecutionResult result = await ExecuteToolAsync(
            toolName,
            args,
            new McpToolCallContext(defaultTaskId),
            cancellationToken).ConfigureAwait(false);
        return result.ToProtocolResult();
    }

    public async Task<McpToolExecutionResult> ExecuteToolAsync(
        string toolName,
        JsonElement args,
        McpToolCallContext context,
        CancellationToken cancellationToken)
    {
        long? defaultTaskId = context.DefaultTaskId;
        Stopwatch sw = Stopwatch.StartNew();

        try
        {
            object payload = toolName switch
            {
                "open_agent_board" => BuildBoardSnapshotPayload(default),
                "board_get_snapshot" => BuildBoardSnapshotPayload(args),
                "board_approve_plan" => await HandleApprovePlanAsync(args, cancellationToken).ConfigureAwait(false),
                "board_retry_task" => await HandleRetryTaskAsync(args, cancellationToken).ConfigureAwait(false),
                "board_start_task_now" => await HandleStartTaskNowAsync(args, context, cancellationToken).ConfigureAwait(false),
                "board_requeue_task" => await HandleRequeueTaskAsync(args, cancellationToken).ConfigureAwait(false),
                "board_update_runtime" => _collabHandler.HandleUpdateRuntime(args),
                "board_manage_worktrees" => await _collabHandler.HandleManageWorktreesAsync(args, cancellationToken).ConfigureAwait(false),
                "board_fast_forward_main" => await _performanceHandler.HandleFastForwardMainAsync(args, cancellationToken).ConfigureAwait(false),
                "board_manage_performance_plans" => await _performanceHandler.HandleManagePerformancePlansAsync(args, cancellationToken).ConfigureAwait(false),
                "board_manage_adapter" => await _adapterHandler.HandleManageAdapterAsync(args, cancellationToken).ConfigureAwait(false),
                "board_manage_antigravity" => await _adapterHandler.HandleManageAntigravityAsync(args, cancellationToken).ConfigureAwait(false),
                "board_list_tasks" => HandleListTasks(args),
                "board_get_task" => await HandleGetTaskAsync(args, cancellationToken, defaultTaskId).ConfigureAwait(false),
                "board_create_task" => HandleCreateTask(args),
                "board_create_task_batch" => HandleCreateTaskBatch(args),
                "board_attach_session" => await HandleAttachSessionAsync(args, cancellationToken).ConfigureAwait(false),
                "board_update_task" => HandleUpdateTask(args),
                "board_complete_task" => await HandleCompleteTaskAsync(args, context, cancellationToken).ConfigureAwait(false),
                "board_bind_wait_session" => HandleBindWaitSession(args),
                "board_switch_to_new_session" => HandleSwitchToNewSession(args),
                "board_publish_task" => HandlePublishTask(args),
                "board_cancel_task" => await HandleCancelTaskAsync(args, cancellationToken).ConfigureAwait(false),
                "board_submit_plan" => HandleSubmitPlan(args, defaultTaskId),
                "board_start_implementation" => await HandleStartImplementationAsync(args, cancellationToken, defaultTaskId).ConfigureAwait(false),
                "board_submit_for_merge" => await HandleSubmitForMergeAsync(args, cancellationToken, defaultTaskId).ConfigureAwait(false),
                "board_archive_task" => await HandleArchiveTaskAsync(args, cancellationToken).ConfigureAwait(false),
                "board_report_blocked" => HandleReportBlocked(args, defaultTaskId),
                "board_manage_tags" => _collabHandler.HandleManageTags(args),
                "board_list_models" => _collabHandler.HandleListModels(args),
                "board_wait_tasks" => _collabHandler.HandleWaitTasks(args, defaultTaskId),
                "board_inspect_task_commits" => await _collabHandler.HandleInspectTaskCommitsAsync(args, cancellationToken).ConfigureAwait(false),
                "board_send_message" => await _collabHandler.HandleSendMessageAsync(args, cancellationToken, defaultTaskId).ConfigureAwait(false),
                "board_steer_task" => await _collabHandler.HandleSteerTaskAsync(args, cancellationToken, defaultTaskId).ConfigureAwait(false),
                "board_list_steering" => _collabHandler.HandleListSteering(args, defaultTaskId),
                "board_list_messages" => HandleListMessagesWithRevision(args, defaultTaskId),
                "board_manage_attachments" => HandleManageAttachmentsWithRevision(args, defaultTaskId),
                "board_force_wake" => await _collabHandler.HandleForceWakeAsync(args, cancellationToken).ConfigureAwait(false),
                "board_get_timeline" => _collabHandler.HandleGetTimeline(args),
                "board_manage_schedules" => await _collabHandler.HandleManageSchedulesAsync(args, cancellationToken).ConfigureAwait(false),
                "board_run_tests" => await _testHandler.HandleRunTestsAsync(args, cancellationToken, defaultTaskId).ConfigureAwait(false),
                "board_get_test_queue" => await _testHandler.HandleGetTestQueueAsync(args, cancellationToken).ConfigureAwait(false),
                "board_get_logs" => HandleGetLogs(args),
                "board_manage_governance" => await HandleManageGovernanceAsync(args, cancellationToken, defaultTaskId, context.Channel).ConfigureAwait(false),
                "board_manage_checkpoints" => await HandleManageCheckpointsAsync(args, cancellationToken, context).ConfigureAwait(false),
                "board_get_progress" => await HandleGetProgressAsync(args, cancellationToken, defaultTaskId).ConfigureAwait(false),
                "board_search_knowledge" => HandleSearchKnowledge(args, context.Channel),
                _ => throw new KeyNotFoundException($"未知工具：{toolName}")
            };

            sw.Stop();
            if (sw.ElapsedMilliseconds >= 1500)
            {
                _logger.LogWarning("MCP 工具 {ToolName} 执行较慢（耗时 {ElapsedMs}ms）", toolName, sw.ElapsedMilliseconds);
            }

            string textContent = string.Equals(toolName, "open_agent_board", StringComparison.Ordinal)
                ? BuildBoardSummaryText()
                : JsonSerializer.Serialize(payload, string.Equals(toolName, "board_get_progress", StringComparison.Ordinal) ? BoardJsonOptions.McpCompact : JsonOptions);

            return new McpToolExecutionResult(textContent, payload, IsError: false);
        }
        catch (StaleRevisionException srex)
        {
            sw.Stop();
            _logger.LogWarning("MCP 工具 {ToolName} 命中乐观并发冲突：Task #{TaskId} expected=r{Expected} current=r{Current}",
                toolName, srex.TaskId, srex.ExpectedRevision, srex.CurrentRevision);
            object errorPayload = srex.ToPayload();
            return new McpToolExecutionResult(
                JsonSerializer.Serialize(errorPayload, BoardJsonOptions.McpCompact),
                errorPayload,
                IsError: true,
                ErrorCode: CliErrorCodes.STALE_REVISION,
                SuggestedHttpStatusCode: StatusCodes.Status409Conflict);
        }
        catch (SteeringRejectedException steex)
        {
            sw.Stop();
            _logger.LogWarning(
                "MCP 工具 {ToolName} 拒绝运行中补充指令：Task #{TaskId} ({Reason})",
                toolName,
                steex.TaskId,
                steex.Reason);
            object errorPayload = steex.ToPayload();
            return new McpToolExecutionResult(
                JsonSerializer.Serialize(errorPayload, BoardJsonOptions.McpCompact),
                errorPayload,
                IsError: true,
                ErrorCode: CliErrorCodes.STEERING_REJECTED,
                SuggestedHttpStatusCode: StatusCodes.Status409Conflict);
        }
        catch (WorkspaceDivergedException wdex)
        {
            sw.Stop();
            _logger.LogWarning(
                "MCP 工具 {ToolName} 命中工作区人工分叉拦截：Task #{TaskId} checkpoint={CheckpointId} diverged={Count}",
                toolName,
                wdex.TaskId,
                wdex.CheckpointId,
                wdex.DivergedFiles.Count);
            object errorPayload = wdex.ToPayload();
            return new McpToolExecutionResult(
                JsonSerializer.Serialize(errorPayload, BoardJsonOptions.McpCompact),
                errorPayload,
                IsError: true,
                ErrorCode: CliErrorCodes.WORKSPACE_DIVERGED,
                SuggestedHttpStatusCode: StatusCodes.Status409Conflict);
        }
        catch (GovernanceGateException gex)
        {
            sw.Stop();
            _logger.LogWarning("MCP 工具 {ToolName} 被治理门禁拦截：{Code} - {Message}", toolName, gex.Code, gex.Message);
            object errorPayload = gex.ToPayload();
            return new McpToolExecutionResult(
                JsonSerializer.Serialize(errorPayload, BoardJsonOptions.McpCompact),
                errorPayload,
                IsError: true,
                ErrorCode: gex.Code,
                SuggestedHttpStatusCode: StatusCodes.Status409Conflict);
        }
        catch (Exception ex)
        {
            sw.Stop();
            _logger.LogWarning(ex, "MCP 工具 {ToolName} 调用失败（耗时 {ElapsedMs}ms）：{Message}", toolName, sw.ElapsedMilliseconds, ex.Message);
            (string errCode, int httpStatus) = ex switch
            {
                KeyNotFoundException => (CliErrorCodes.NOT_FOUND, StatusCodes.Status404NotFound),
                ArgumentException or FormatException or JsonException => (CliErrorCodes.INVALID_ARGUMENTS, StatusCodes.Status400BadRequest),
                UnauthorizedAccessException => (CliErrorCodes.CLI_ROLE_FORBIDDEN, StatusCodes.Status403Forbidden),
                InvalidOperationException when ex.Message.Contains($"[{CliErrorCodes.HUMAN_ACTION_REQUIRED}]", StringComparison.Ordinal)
                    => (CliErrorCodes.HUMAN_ACTION_REQUIRED, StatusCodes.Status403Forbidden),
                InvalidOperationException when ex.Message.Contains($"[{CliErrorCodes.UI_CAPABILITY_REQUIRED}]", StringComparison.Ordinal)
                    => (CliErrorCodes.UI_CAPABILITY_REQUIRED, StatusCodes.Status403Forbidden),
                InvalidOperationException => (CliErrorCodes.GOVERNANCE_GATE, StatusCodes.Status409Conflict),
                _ => (CliErrorCodes.INTERNAL_ERROR, StatusCodes.Status500InternalServerError)
            };
            return new McpToolExecutionResult(
                $"调用 {toolName} 失败：{ex.Message}",
                StructuredContent: null,
                IsError: true,
                ErrorCode: errCode,
                SuggestedHttpStatusCode: httpStatus);
        }
    }

    private object HandleListMessagesWithRevision(JsonElement args, long? defaultTaskId)
    {
        bool ackAll = McpJsonArgReader.GetBool(args, "ackAll") ?? false;
        long? taskId = McpJsonArgReader.GetLong(args, "taskId") ?? defaultTaskId;
        long? expectedRevision = ResolveExpectedRevision(args);
        if (ackAll && taskId.HasValue && taskId.Value > 0 && expectedRevision.HasValue)
        {
            _boardService.EnsureExpectedRevision(taskId.Value, expectedRevision.Value, "ack_messages");
        }

        int unackedBefore = 0;
        if (ackAll && taskId.HasValue && taskId.Value > 0 && _messageService is not null)
        {
            unackedBefore = _messageService.GetMessages(taskId.Value).Count(m => m.AckedAtUtc is null);
        }

        object result = _collabHandler.HandleListMessages(args, defaultTaskId);

        if (ackAll && unackedBefore > 0 && taskId.HasValue && taskId.Value > 0)
        {
            _boardService.ExecuteWorkflowTaskTransaction(repo =>
            {
                repo.BumpTaskRevision(taskId.Value, reason: "ack_messages");
            });
        }

        return result;
    }

    private object HandleManageAttachmentsWithRevision(JsonElement args, long? defaultTaskId)
    {
        string action = (McpJsonArgReader.GetString(args, "action") ?? "list").Trim().ToLowerInvariant();
        if (action is "write_text" or "edit_text" or "delete")
        {
            long? expectedRevision = ResolveExpectedRevision(args);
            if (expectedRevision.HasValue)
            {
                long? taskId = McpJsonArgReader.GetLong(args, "taskId") ?? defaultTaskId;
                if (taskId.HasValue && taskId.Value > 0)
                {
                    _boardService.EnsureExpectedRevision(taskId.Value, expectedRevision.Value, $"attachments:{action}");
                }
            }
        }

        return _attachmentHandler.HandleManageAttachments(args, defaultTaskId);
    }

    private object HandleGetLogs(JsonElement args)
    {
        if (_logStore is null)
        {
            throw new InvalidOperationException("日志存储服务未启用。");
        }

        string action = (McpJsonArgReader.GetString(args, "action") ?? "recent").Trim().ToLowerInvariant();
        if (action == "files")
        {
            string? kind = McpJsonArgReader.GetString(args, "kind");
            return new
            {
                logsDirectory = _logStore.LogsRootPath.Replace('\\', '/'),
                testLogsDirectory = _logStore.TestLogsRootPath.Replace('\\', '/'),
                files = _logStore.ListLogFiles(kind)
            };
        }

        if (action == "read_file")
        {
            string kind = McpJsonArgReader.GetString(args, "kind") ?? "server";
            string file = McpJsonArgReader.RequireString(args, "file");
            int tailLines = McpJsonArgReader.GetInt(args, "tailLines") ?? BoardCoreConsts.DEFAULT_LOG_TAIL_LINES;
            (BoardLogFileInfo fileInfo, string content, int totalLines, bool truncated) = _logStore.ReadLogFileTail(kind, file, tailLines);
            return new
            {
                file = fileInfo,
                content,
                totalLines,
                truncated
            };
        }

        string? level = McpJsonArgReader.GetString(args, "level");
        string? category = McpJsonArgReader.GetString(args, "category");
        string? search = McpJsonArgReader.GetString(args, "search");
        long? taskId = McpJsonArgReader.GetLong(args, "taskId");
        int limit = McpJsonArgReader.GetInt(args, "limit") ?? BoardCoreConsts.DEFAULT_LOG_QUERY_LIMIT;
        long? afterId = McpJsonArgReader.GetLong(args, "afterId");

        IReadOnlyList<BoardLogEntry> entries = _logStore.QueryEntries(level, category, search, taskId, limit, afterId);
        return new
        {
            logsDirectory = _logStore.LogsRootPath.Replace('\\', '/'),
            testLogsDirectory = _logStore.TestLogsRootPath.Replace('\\', '/'),
            count = entries.Count,
            entries
        };
    }

    private object BuildBoardSnapshotPayload(JsonElement args)
    {
        TaskFilterQuery? filter = McpFilterArgParser.ParseOrNull(args);
        return _payloadBuilder.Build(filter);
    }

    private string BuildBoardSummaryText()
    {
        BoardSnapshot snapshot = _boardService.GetBoardSnapshot();
        int total = snapshot.TotalTaskCount;
        int planReady = snapshot.Tasks.Count(t => t.Status == Enum_TaskStatus.PlanReady);
        int waiting = snapshot.Tasks.Count(t => t.Status == Enum_TaskStatus.Waiting);
        int done = snapshot.Tasks.Count(t => t.Status == Enum_TaskStatus.Done);
        int scheduleWarnings = snapshot.ScheduledTasks.Count(s => s.HasOverlapWarning);
        string warningNote = scheduleWarnings > 0 ? $"，⚠ 定时任务阻塞警告 {scheduleWarnings} 条" : string.Empty;
        return $"已打开 {snapshot.RepositoryName}（{snapshot.BaseBranch}）任务看板：共 {total} 条工单，运行槽 {snapshot.ActiveSlotCount}/{snapshot.MaxConcurrency}，等待协作 {waiting} 条，待批方案 {planReady} 条，已完成 {done} 条{warningNote}。";
    }

    private async Task<object> HandleApprovePlanAsync(JsonElement args, CancellationToken cancellationToken)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        EnsureNotWorkflowManagedForMcp(taskId, "board_approve_plan");
        long? expectedRevision = ResolveExpectedRevision(args);
        _boardService.EnsureExpectedRevision(taskId, expectedRevision, "approve_plan");
        bool launchNewSession = McpJsonArgReader.GetBool(args, "launchNewSession") ?? true;
        IReadOnlyList<string>? approvedScopes = McpJsonArgReader.HasProperty(args, "approvedScopes")
            ? McpJsonArgReader.GetStringList(args, "approvedScopes")
            : null;
        string? approvalText = McpJsonArgReader.GetString(args, "approvalText");
        string? expectedPlanSha256 = McpJsonArgReader.GetString(args, "expectedPlanSha256");
        TaskItem updated = await _coordinator.StartImplementationAsync(
            taskId,
            launchNewSession,
            cancellationToken,
            approvedScopes,
            approvalText,
            expectedPlanSha256,
            approvedBy: "user",
            approvalSource: "user:mcp_ui").ConfigureAwait(false);
        return new
        {
            updated.Id,
            updated.Revision,
            status = updated.Status.ToString(),
            updated.BranchName,
            updated.WorktreePath,
            updated.SessionId,
            updated.CurrentScopeRevision,
            updated.AllowedScopes
        };
    }

    private async Task<object> HandleRetryTaskAsync(JsonElement args, CancellationToken cancellationToken)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        Enum_WorkflowRetryMode retryMode = McpJsonArgReader.ParseOptionalEnum<Enum_WorkflowRetryMode>(
            McpJsonArgReader.GetString(args, "retryMode"),
            "retryMode") ?? Enum_WorkflowRetryMode.ResumeFailedStep;
        TaskItem updated = await _coordinator.RetryTaskAsync(taskId, retryMode, cancellationToken).ConfigureAwait(false);
        return new
        {
            updated.Id,
            status = updated.Status.ToString(),
            retryMode = retryMode.ToString(),
            updated.WorkflowId,
            updated.WorkflowRunId
        };
    }

    private async Task<object> HandleRequeueTaskAsync(JsonElement args, CancellationToken cancellationToken)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        string? reason = McpJsonArgReader.GetString(args, "reason");
        TaskItem updated = await _coordinator.RequeueTaskAsync(taskId, reason, cancellationToken).ConfigureAwait(false);
        return new
        {
            updated.Id,
            status = updated.Status.ToString(),
            updated.SessionId,
            updated.SessionIds,
            updated.WorkflowId,
            updated.WorkflowRunId
        };
    }

    private object HandleListTasks(JsonElement args)
    {
        TaskFilterQuery filter = McpFilterArgParser.ParseOrDefault(args);
        int totalCount = _boardService.CountMatchingTasks(filter);
        IReadOnlyList<TaskItem> tasks = _boardService.ListTasks(filter);
        return new
        {
            count = tasks.Count,
            totalCount,
            offset = filter.Offset ?? 0,
            limit = filter.Limit,
            tasks = tasks.Select(item => new
            {
                item.Id,
                item.ParentTaskId,
                item.ScheduledTaskId,
                item.ScheduledIssueKey,
                item.Title,
                status = item.Status.ToString(),
                executionMode = item.ExecutionMode.ToString(),
                item.WorkflowId,
                item.WorkflowInputs,
                item.WorkflowRunId,
                item.AutoMerge,
                item.RequireWalkthrough,
                storageDirPath = _boardService.Storage.GetTaskStorageDir(item.Id, createIfMissing: false),
                item.Priority,
                item.Model,
                item.TagIds,
                item.DependencyIds,
                item.SessionId,
                item.MergedCommitHash,
                item.DeliveredBranchHash,
                item.IsArchived,
                item.ArchivedAtUtc,
                item.CompletedAtUtc,
                item.UpdatedAtUtc
            }).ToList()
        };
    }

    private async Task<object> HandleGetTaskAsync(JsonElement args, CancellationToken cancellationToken, long? defaultTaskId = null)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId", defaultTaskId);
        bool includeFull = McpJsonArgReader.GetBool(args, "includeFull") ?? false;
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        string openHint = string.Empty;
        if (!string.IsNullOrWhiteSpace(detail.Task.SessionId))
        {
            try
            {
                openHint = _adapterRegistry
                    .Resolve(TaskBoardService.ResolveCurrentSessionAdapter(detail.Task))
                    .BuildSessionOpenHint(detail.Task.SessionId);
            }
            catch
            {
                openHint = detail.Task.SessionId;
            }
        }

        var liveStatus = await _coordinator.TryGetLiveSessionStatusFastAsync(detail.Task, cancellationToken).ConfigureAwait(false);
        if (includeFull)
        {
            return new
            {
                detail,
                compact = false,
                sessionOpenHint = openHint,
                liveSessionState = liveStatus?.RunState.ToString(),
                waiterConnected = _wakeHub.HasActiveWaiter(taskId),
                collabWaiterConnected = _collabWaitHub?.HasActiveWaiter(taskId) ?? false,
                mergeWaiterConnected = _mergeWaitHub?.HasActiveWaiter(taskId) ?? false,
                pendingMergeRetry = _mergeWaitHub?.HasPendingRetry(taskId) ?? false,
                isStaleSession = _boardService.Runtime.IsStaleSession(taskId),
                sessionActivity = _boardService.Runtime.GetSessionActivity(taskId),
                latestTestRun = _testQueueService?.GetLatestRunForTask(taskId)
            };
        }

        object compactDetail = new
        {
            detail.Task,
            parentTask = detail.ParentTask is null
                ? null
                : new { detail.ParentTask.Id, detail.ParentTask.Title, status = detail.ParentTask.Status.ToString() },
            detail.SubtaskProgress,
            subtasks = detail.Subtasks.Select(s => new
            {
                s.Id,
                s.Title,
                status = s.Status.ToString(),
                s.MergedCommitHash,
                s.DeliveredBranchHash
            }).ToList(),
            detail.Tags,
            detail.Prerequisites,
            dependents = detail.Dependents.Select(d => new
            {
                d.Id,
                d.Title,
                status = d.Status.ToString()
            }).ToList(),
            detail.UnreadMessageCount,
            messages = detail.Messages.Where(m => m.ReadAtUtc is null).ToList(),
            totalEventCount = detail.Events.Count,
            events = detail.Events.TakeLast(5).Reverse().ToList(),
            detail.Attachments,
            detail.StorageDirPath,
            workspaceFiles = detail.WorkspaceFiles.Select(f => new
            {
                f.RelativePath,
                f.Role,
                f.SizeBytes,
                f.MimeType
            }).ToList(),
            detail.Governance
        };

        return new
        {
            detail = compactDetail,
            compact = true,
            hint = "默认返回紧凑详情（仅含未读消息与最近 5 条事件，省略 StageSpans）；传 --full 可查看完整历史，或执行 `agentboard task progress` 获取更精简进度。",
            sessionOpenHint = openHint,
            liveSessionState = liveStatus?.RunState.ToString(),
            waiterConnected = _wakeHub.HasActiveWaiter(taskId),
            collabWaiterConnected = _collabWaitHub?.HasActiveWaiter(taskId) ?? false,
            mergeWaiterConnected = _mergeWaitHub?.HasActiveWaiter(taskId) ?? false,
            pendingMergeRetry = _mergeWaitHub?.HasPendingRetry(taskId) ?? false,
            isStaleSession = _boardService.Runtime.IsStaleSession(taskId),
            sessionActivity = _boardService.Runtime.GetSessionActivity(taskId),
            latestTestRun = _testQueueService?.GetLatestRunForTask(taskId)
        };
    }

    private object HandleBindWaitSession(JsonElement args)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        string sessionId = McpJsonArgReader.RequireString(args, "sessionId");
        string? sessionTitle = McpJsonArgReader.GetString(args, "sessionTitle");
        string? adapterName = McpJsonArgReader.GetString(args, "adapterName");
        bool wakeExistingSession = McpJsonArgReader.GetBool(args, "wakeExistingSession") ?? false;

        if (!wakeExistingSession)
        {
            TaskItem registered = _boardService.RegisterSourceSessionForWrapUp(taskId, sessionId, sessionTitle, adapterName);
            return new
            {
                registered.Id,
                status = registered.Status.ToString(),
                dispatchMode = registered.DispatchMode.ToString(),
                registered.SessionId,
                registered.SessionIds,
                waitCommand = (string?)null,
                instruction = "已将当前原设计会话登记至父工单关联会话列表（归档时将一并归档）。发布全部子单与父单后，请直接向用户汇报并结束本轮，无需运行后台等待命令（避免长时间挂起触发宿主平台空闲提醒消耗冷缓存 Token）；全部子单完成后，AgentBoard 会自动拉起干净的收尾会话并附上全部子单交付摘要，新旧会话均记录在本父单下。"
            };
        }

        TaskItem updated = _boardService.BindWaitingSession(taskId, sessionId, sessionTitle, adapterName);
        string waitCommand = ServerHostCommandResolver.FormatWaitCommand(
            "task",
            [updated.Id.ToString(CultureInfo.InvariantCulture)],
            repoId: _boardService.Config.RepositoryId);
        HarnessPromptProfile waitProfile = _promptProfileResolver.ResolveForAdapter(updated.AdapterName);

        return new
        {
            updated.Id,
            status = updated.Status.ToString(),
            dispatchMode = updated.DispatchMode.ToString(),
            updated.SessionId,
            updated.SessionIds,
            waitCommand,
            instruction = AdapterPromptProfileResolver.BuildWaitCommandInstruction(
                waitProfile,
                "waitCommand",
                "已按显式请求切换为原会话等待唤醒模式；长时间挂起后台进程可能产生额外唤醒开销，推荐使用默认自动拉起新收尾会话模式。")
        };
    }

    private object HandleSwitchToNewSession(JsonElement args)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        TaskItem updated = _boardService.SwitchDispatchToNewSession(taskId);
        return new
        {
            updated.Id,
            status = updated.Status.ToString(),
            dispatchMode = updated.DispatchMode.ToString(),
            message = "已切换为由调度器新开会话执行。"
        };
    }

    private async Task<object> HandleAttachSessionAsync(JsonElement args, CancellationToken cancellationToken)
    {
        AttachSessionTaskRequest request = new()
        {
            SessionId = McpJsonArgReader.RequireString(args, "sessionId"),
            Title = McpJsonArgReader.GetString(args, "title"),
            Description = McpJsonArgReader.GetString(args, "description") ?? string.Empty,
            Priority = McpJsonArgReader.GetInt(args, "priority") ?? BoardCoreConsts.DEFAULT_PRIORITY,
            AdapterName = McpJsonArgReader.GetString(args, "adapterName"),
            AutoCompleteOnIdlePush = McpJsonArgReader.GetBool(args, "autoCompleteOnIdlePush") ?? false
        };

        TaskItem created = await _coordinator.AttachExistingSessionAsync(request, cancellationToken).ConfigureAwait(false);
        return new
        {
            created.Id,
            created.Title,
            status = created.Status.ToString(),
            executionMode = created.ExecutionMode.ToString(),
            created.SessionId,
            created.BaselineCommitHash,
            created.AutoCompleteOnIdlePush
        };
    }

    private object HandleUpdateTask(JsonElement args)
    {
        if (McpJsonArgReader.HasProperty(args, "taskIds"))
        {
            List<long> batchIds = McpJsonArgReader.GetLongList(args, "taskIds");
            if (batchIds.Count > 0)
            {
                return HandleUpdateTaskBatch(args);
            }
        }

        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        Enum_ExecutionMode? parsedMode = McpJsonArgReader.ParseOptionalEnum<Enum_ExecutionMode>(
            McpJsonArgReader.GetString(args, "executionMode"),
            "executionMode");

        UpdateTaskRequest request = new()
        {
            Title = McpJsonArgReader.GetString(args, "title"),
            Description = McpJsonArgReader.GetString(args, "description"),
            ParentTaskId = McpJsonArgReader.GetLong(args, "parentTaskId"),
            ClearParentTaskId = McpJsonArgReader.GetBool(args, "clearParentTaskId") ?? false,
            Priority = McpJsonArgReader.GetInt(args, "priority"),
            ExecutionMode = parsedMode,
            WorkflowId = McpJsonArgReader.GetString(args, "workflowId"),
            ClearWorkflowId = McpJsonArgReader.GetBool(args, "clearWorkflowId") ?? false,
            WorkflowInputs = McpJsonArgReader.GetStringDictionary(args, "workflowInputs"),
            ClearWorkflowInputs = McpJsonArgReader.GetBool(args, "clearWorkflowInputs") ?? false,
            AutoMerge = McpJsonArgReader.GetBool(args, "autoMerge"),
            RequireWalkthrough = McpJsonArgReader.GetBool(args, "requireWalkthrough"),
            WalkthroughDocPath = McpJsonArgReader.GetString(args, "walkthroughDocPath"),
            ClearWalkthroughDocPath = McpJsonArgReader.GetBool(args, "clearWalkthroughDocPath") ?? false,
            PlanDocPath = McpJsonArgReader.GetString(args, "planDocPath"),
            AdapterName = McpJsonArgReader.GetString(args, "adapterName"),
            Model = McpJsonArgReader.GetString(args, "model"),
            UseDefaultModel = McpJsonArgReader.GetBool(args, "useDefaultModel") ?? false,
            VerifyPreset = McpJsonArgReader.GetString(args, "verifyPreset"),
            BaseBranchOverride = McpJsonArgReader.GetString(args, "baseBranchOverride"),
            ClearBaseBranchOverride = McpJsonArgReader.GetBool(args, "clearBaseBranchOverride") ?? false,
            DependencyIds = McpJsonArgReader.HasProperty(args, "dependencyIds") ? McpJsonArgReader.GetLongList(args, "dependencyIds") : null,
            TagIds = McpJsonArgReader.HasProperty(args, "tagIds") ? McpJsonArgReader.GetLongList(args, "tagIds") : null,
            AttachmentIds = McpJsonArgReader.HasProperty(args, "attachmentIds") ? McpJsonArgReader.GetStringList(args, "attachmentIds") : null,
            AddAttachmentPaths = McpJsonArgReader.HasProperty(args, "addAttachmentPaths") ? McpJsonArgReader.GetStringList(args, "addAttachmentPaths") : null,
            RemoveAttachmentIds = McpJsonArgReader.HasProperty(args, "removeAttachmentIds") ? McpJsonArgReader.GetStringList(args, "removeAttachmentIds") : null,
            ContextRefs = McpJsonArgReader.HasProperty(args, "contextRefs") ? McpJsonArgReader.GetStringList(args, "contextRefs") : null,
            ExcludedScopes = McpJsonArgReader.HasProperty(args, "excludedScopes") ? McpJsonArgReader.GetStringList(args, "excludedScopes") : null,
            AllowedScopes = McpJsonArgReader.HasProperty(args, "allowedScopes") ? McpJsonArgReader.GetStringList(args, "allowedScopes") : null,
            SharedContextContent = McpJsonArgReader.GetString(args, "sharedContextContent"),
            ExpectedRevision = ResolveExpectedRevision(args)
        };

        TaskItem updated = _boardService.UpdateTask(taskId, request);
        return new
        {
            updated.Id,
            updated.Revision,
            updated.ParentTaskId,
            updated.Title,
            status = updated.Status.ToString(),
            executionMode = updated.ExecutionMode.ToString(),
            updated.WorkflowId,
            updated.WorkflowInputs,
            updated.WorkflowRunId,
            updated.BaseBranchOverride,
            updated.Priority,
            updated.AdapterName,
            updated.Model,
            updated.ModelSource,
            updated.AutoMerge,
            updated.RequireWalkthrough,
            updated.WalkthroughDocPath,
            updated.PlanDocPath,
            updated.TagIds,
            updated.DependencyIds,
            updated.ContextRefs,
            updated.ExcludedScopes,
            updated.AllowedScopes,
            updated.CurrentScopeRevision
        };
    }

    private object HandleUpdateTaskBatch(JsonElement args)
    {
        List<long> taskIds = McpJsonArgReader.GetLongList(args, "taskIds");
        Enum_ExecutionMode? parsedMode = McpJsonArgReader.ParseOptionalEnum<Enum_ExecutionMode>(
            McpJsonArgReader.GetString(args, "executionMode"),
            "executionMode");

        BatchUpdateTasksRequest request = new()
        {
            TaskIds = taskIds,
            Priority = McpJsonArgReader.GetInt(args, "priority"),
            ExecutionMode = parsedMode,
            WorkflowId = McpJsonArgReader.GetString(args, "workflowId"),
            ClearWorkflowId = McpJsonArgReader.GetBool(args, "clearWorkflowId") ?? false,
            WorkflowInputs = McpJsonArgReader.GetStringDictionary(args, "workflowInputs"),
            ClearWorkflowInputs = McpJsonArgReader.GetBool(args, "clearWorkflowInputs") ?? false,
            AutoMerge = McpJsonArgReader.GetBool(args, "autoMerge"),
            RequireWalkthrough = McpJsonArgReader.GetBool(args, "requireWalkthrough"),
            AdapterName = McpJsonArgReader.GetString(args, "adapterName"),
            Model = McpJsonArgReader.GetString(args, "model"),
            UseDefaultModel = McpJsonArgReader.GetBool(args, "useDefaultModel") ?? false,
            VerifyPreset = McpJsonArgReader.GetString(args, "verifyPreset"),
            BaseBranchOverride = McpJsonArgReader.GetString(args, "baseBranchOverride"),
            ClearBaseBranchOverride = McpJsonArgReader.GetBool(args, "clearBaseBranchOverride") ?? false,
            ParentTaskId = McpJsonArgReader.GetLong(args, "parentTaskId"),
            ClearParentTaskId = McpJsonArgReader.GetBool(args, "clearParentTaskId") ?? false,
            TagIds = McpJsonArgReader.HasProperty(args, "tagIds") ? McpJsonArgReader.GetLongList(args, "tagIds") : null,
            AddTagIds = McpJsonArgReader.HasProperty(args, "addTagIds") ? McpJsonArgReader.GetLongList(args, "addTagIds") : null,
            RemoveTagIds = McpJsonArgReader.HasProperty(args, "removeTagIds") ? McpJsonArgReader.GetLongList(args, "removeTagIds") : null,
            DependencyIds = McpJsonArgReader.HasProperty(args, "dependencyIds") ? McpJsonArgReader.GetLongList(args, "dependencyIds") : null,
            AddDependencyIds = McpJsonArgReader.HasProperty(args, "addDependencyIds") ? McpJsonArgReader.GetLongList(args, "addDependencyIds") : null,
            RemoveDependencyIds = McpJsonArgReader.HasProperty(args, "removeDependencyIds") ? McpJsonArgReader.GetLongList(args, "removeDependencyIds") : null,
            AllowedScopes = McpJsonArgReader.HasProperty(args, "allowedScopes") ? McpJsonArgReader.GetStringList(args, "allowedScopes") : null,
            ExcludedScopes = McpJsonArgReader.HasProperty(args, "excludedScopes") ? McpJsonArgReader.GetStringList(args, "excludedScopes") : null,
            PublishDrafts = McpJsonArgReader.GetBool(args, "publishDrafts")
        };

        return _boardService.BatchUpdateTasks(request);
    }

    private async Task<object> HandleCompleteTaskAsync(JsonElement args, McpToolCallContext context, CancellationToken cancellationToken)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId", context.DefaultTaskId);
        EnsureNotWorkflowManagedForMcp(taskId, "board_complete_task");

        TaskDetailSnapshot? targetDetail = _boardService.GetTaskDetail(taskId);
        if (targetDetail?.Task.ExecutionMode == Enum_ExecutionMode.Manual &&
            context.Channel != ToolInvocationChannel.McpAppUi)
        {
            throw new InvalidOperationException(
                $"[HUMAN_ACTION_REQUIRED] 工单 #{taskId} 是【人工参与】类型工单，禁止 AI 通过 CLI/MCP 直接标记完成，请由人类在看板界面确认完成。");
        }

        string? commitHash = McpJsonArgReader.GetString(args, "commitHash");
        string? summary = McpJsonArgReader.GetString(args, "summary");
        string? walkthroughDocPath = McpJsonArgReader.GetString(args, "walkthroughDocPath");
        string? walkthroughContent = McpJsonArgReader.GetString(args, "walkthroughContent");

        TaskItem updated = await _coordinator.CompleteTaskManuallyAsync(
            taskId,
            commitHash,
            summary,
            autoDetected: false,
            cancellationToken,
            walkthroughDocPath,
            walkthroughContent).ConfigureAwait(false);

        return new
        {
            updated.Id,
            status = updated.Status.ToString(),
            updated.MergedCommitHash,
            updated.WalkthroughDocPath,
            message = "工单已标记为已完成，所有符合条件的下游工单已自动解锁。"
        };
    }

    private async Task<object> HandleStartTaskNowAsync(JsonElement args, McpToolCallContext context, CancellationToken cancellationToken)
    {
        string? mode = McpJsonArgReader.GetString(args, "mode")?.Trim();
        if (string.Equals(mode, "assist", StringComparison.OrdinalIgnoreCase))
        {
            return await HandleLaunchAssistSessionAsync(args, context, cancellationToken).ConfigureAwait(false);
        }

        return _performanceHandler.HandleStartTaskNow(args);
    }

    private async Task<object> HandleLaunchAssistSessionAsync(JsonElement args, McpToolCallContext context, CancellationToken cancellationToken)
    {
        if (context.Channel != ToolInvocationChannel.McpAppUi)
        {
            throw new InvalidOperationException(
                "[UI_CAPABILITY_REQUIRED] 人工参与工单协助会话拉起仅看板 UI 可调用，请由人类在详情页操作。");
        }

        long taskId = McpJsonArgReader.RequireLong(args, "taskId", context.DefaultTaskId);
        string? instruction = McpJsonArgReader.GetString(args, "instruction");
        string? adapterName = McpJsonArgReader.GetString(args, "adapterName");
        string? model = McpJsonArgReader.GetString(args, "model");

        ManualAssistSessionLaunchResult launched = await _coordinator.LaunchManualAssistSessionAsync(
            taskId,
            instruction,
            adapterName,
            model,
            cancellationToken).ConfigureAwait(false);

        return new
        {
            task = launched.Task,
            sessionId = launched.SessionId,
            sessionTitle = launched.SessionTitle,
            adapterName = launched.AdapterName,
            model = launched.Model,
            sessionOpenHint = launched.SessionOpenHint,
            message = $"已为人工参与工单 #{taskId} 拉起 AI 协助会话（{launched.AdapterName} / {launched.Model}）。"
        };
    }

    private object HandleCreateTask(JsonElement args)
    {
        CreateTaskRequest request = new()
        {
            Title = McpJsonArgReader.RequireString(args, "title"),
            Description = McpJsonArgReader.GetString(args, "description") ?? string.Empty,
            ParentTaskId = McpJsonArgReader.GetLong(args, "parentTaskId"),
            Priority = McpJsonArgReader.GetInt(args, "priority") ?? BoardCoreConsts.DEFAULT_PRIORITY,
            ExecutionMode = McpJsonArgReader.ParseOptionalEnum<Enum_ExecutionMode>(
                McpJsonArgReader.GetString(args, "executionMode"),
                "executionMode"),
            WorkflowId = McpJsonArgReader.GetString(args, "workflowId"),
            WorkflowInputs = McpJsonArgReader.GetStringDictionary(args, "workflowInputs"),
            AutoMerge = McpJsonArgReader.GetBool(args, "autoMerge"),
            RequireWalkthrough = McpJsonArgReader.GetBool(args, "requireWalkthrough"),
            DependencyIds = McpJsonArgReader.GetLongList(args, "dependencyIds"),
            TagIds = McpJsonArgReader.GetLongList(args, "tagIds"),
            AttachmentIds = McpJsonArgReader.GetStringList(args, "attachmentIds"),
            AttachmentPaths = McpJsonArgReader.GetStringList(args, "attachmentPaths"),
            ContextRefs = McpJsonArgReader.GetStringList(args, "contextRefs"),
            ExcludedScopes = McpJsonArgReader.GetStringList(args, "excludedScopes"),
            AllowedScopes = McpJsonArgReader.GetStringList(args, "allowedScopes"),
            SharedContextContent = McpJsonArgReader.GetString(args, "sharedContextContent"),
            PublishImmediately = McpJsonArgReader.GetBool(args, "publishImmediately") ?? false,
            AdapterName = McpJsonArgReader.GetString(args, "adapterName"),
            Model = McpJsonArgReader.GetString(args, "model"),
            VerifyPreset = McpJsonArgReader.GetString(args, "verifyPreset"),
            BaseBranchOverride = McpJsonArgReader.GetString(args, "baseBranchOverride")
        };

        TaskItem created = _boardService.CreateTask(request);
        return new
        {
            created.Id,
            created.Revision,
            created.ParentTaskId,
            created.Title,
            status = created.Status.ToString(),
            executionMode = created.ExecutionMode.ToString(),
            created.WorkflowId,
            created.WorkflowInputs,
            created.WorkflowRunId,
            created.BaseBranchOverride,
            created.AutoMerge,
            created.RequireWalkthrough,
            storageDirPath = _boardService.Storage.GetTaskStorageDir(created.Id, createIfMissing: false),
            created.Model,
            created.VerifyPreset,
            created.Priority,
            created.TagIds,
            created.DependencyIds,
            created.ContextRefs,
            created.ExcludedScopes,
            created.AllowedScopes,
            created.CurrentScopeRevision
        };
    }

    private object HandleCreateTaskBatch(JsonElement args)
    {
        if (args.ValueKind != JsonValueKind.Object || !args.TryGetProperty("tasks", out JsonElement tasksEl) || tasksEl.ValueKind != JsonValueKind.Array)
        {
            throw new ArgumentException("缺少 tasks 数组参数。");
        }

        List<BatchTaskSpec> specs = [];
        foreach (JsonElement itemEl in tasksEl.EnumerateArray())
        {
            specs.Add(new BatchTaskSpec
            {
                TempKey = McpJsonArgReader.RequireString(itemEl, "tempKey"),
                Title = McpJsonArgReader.RequireString(itemEl, "title"),
                Description = McpJsonArgReader.GetString(itemEl, "description") ?? string.Empty,
                ParentTaskId = McpJsonArgReader.GetLong(itemEl, "parentTaskId"),
                ParentTempKey = McpJsonArgReader.GetString(itemEl, "parentTempKey"),
                Priority = McpJsonArgReader.GetInt(itemEl, "priority") ?? BoardCoreConsts.DEFAULT_PRIORITY,
                ExecutionMode = McpJsonArgReader.ParseOptionalEnum<Enum_ExecutionMode>(
                    McpJsonArgReader.GetString(itemEl, "executionMode"),
                    "executionMode"),
                WorkflowId = McpJsonArgReader.GetString(itemEl, "workflowId"),
                WorkflowInputs = McpJsonArgReader.GetStringDictionary(itemEl, "workflowInputs"),
                AutoMerge = McpJsonArgReader.GetBool(itemEl, "autoMerge"),
                RequireWalkthrough = McpJsonArgReader.GetBool(itemEl, "requireWalkthrough"),
                ExistingDependencyIds = McpJsonArgReader.GetLongList(itemEl, "existingDependencyIds"),
                DependsOnTempKeys = McpJsonArgReader.GetStringList(itemEl, "dependsOnTempKeys"),
                TagIds = McpJsonArgReader.GetLongList(itemEl, "tagIds"),
                AttachmentIds = McpJsonArgReader.GetStringList(itemEl, "attachmentIds"),
                AttachmentPaths = McpJsonArgReader.GetStringList(itemEl, "attachmentPaths"),
                ContextRefs = McpJsonArgReader.GetStringList(itemEl, "contextRefs"),
                ExcludedScopes = McpJsonArgReader.GetStringList(itemEl, "excludedScopes"),
                AllowedScopes = McpJsonArgReader.GetStringList(itemEl, "allowedScopes"),
                SharedContextContent = McpJsonArgReader.GetString(itemEl, "sharedContextContent"),
                PublishImmediately = McpJsonArgReader.GetBool(itemEl, "publishImmediately") ?? false,
                AdapterName = McpJsonArgReader.GetString(itemEl, "adapterName"),
                Model = McpJsonArgReader.GetString(itemEl, "model"),
                VerifyPreset = McpJsonArgReader.GetString(itemEl, "verifyPreset"),
                BaseBranchOverride = McpJsonArgReader.GetString(itemEl, "baseBranchOverride")
            });
        }

        IReadOnlyList<TaskItem> created = _boardService.CreateTaskBatch(specs);
        return new
        {
            count = created.Count,
            tasks = created.Select(item => new
            {
                item.Id,
                item.ParentTaskId,
                item.ScheduledTaskId,
                item.ScheduledIssueKey,
                item.Title,
                status = item.Status.ToString(),
                executionMode = item.ExecutionMode.ToString(),
                item.WorkflowId,
                item.WorkflowInputs,
                item.WorkflowRunId,
                item.BaseBranchOverride,
                item.AutoMerge,
                item.RequireWalkthrough,
                storageDirPath = _boardService.Storage.GetTaskStorageDir(item.Id, createIfMissing: false),
                item.Priority,
                item.TagIds,
                item.DependencyIds,
                item.ContextRefs,
                item.ExcludedScopes,
                item.AllowedScopes,
                item.CurrentScopeRevision
            }).ToList()
        };
    }

    private object HandlePublishTask(JsonElement args)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        _boardService.EnsureExpectedRevision(taskId, ResolveExpectedRevision(args), "publish_task");
        TaskItem published = _boardService.PublishTask(taskId);
        return new { published.Id, published.Revision, status = published.Status.ToString() };
    }

    private async Task<object> HandleCancelTaskAsync(JsonElement args, CancellationToken cancellationToken)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        _boardService.EnsureExpectedRevision(taskId, ResolveExpectedRevision(args), "cancel_task");
        Enum_CancelCascadePolicy policy = McpJsonArgReader.ParseEnum(McpJsonArgReader.GetString(args, "cascadePolicy"), Enum_CancelCascadePolicy.KeepDependentsBlocked);
        bool cleanupWorktree = McpJsonArgReader.GetBool(args, "cleanupWorktree") ?? false;
        string? reason = McpJsonArgReader.GetString(args, "reason");

        IReadOnlyList<TaskItem> cancelled = await _coordinator.CancelTaskAsync(taskId, policy, cleanupWorktree, reason, cancellationToken).ConfigureAwait(false);
        return new { cancelledIds = cancelled.Select(item => item.Id).ToList() };
    }

    private object HandleSubmitPlan(JsonElement args, long? defaultTaskId = null)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId", defaultTaskId);
        EnsureNotWorkflowManagedForMcp(taskId, "board_submit_plan");
        string summary = McpJsonArgReader.RequireString(args, "summary");
        string? planDocPath = McpJsonArgReader.GetString(args, "planDocPath");
        string? planContent = McpJsonArgReader.GetString(args, "planContent");
        IReadOnlyList<string>? proposedScopes = McpJsonArgReader.HasProperty(args, "proposedScopes")
            ? McpJsonArgReader.GetStringList(args, "proposedScopes")
            : null;
        long? expectedRevision = ResolveExpectedRevision(args);
        TaskItem updated = _boardService.MarkPlanSubmitted(
            taskId,
            summary,
            planDocPath,
            planContent,
            proposedScopes,
            expectedRevision: expectedRevision);
        IReadOnlyList<TaskMessage> unread = _messageService?.GetMessages(taskId, unreadOnly: true) ?? [];
        return new
        {
            updated.Id,
            updated.Revision,
            status = updated.Status.ToString(),
            updated.PlanDocPath,
            updated.CurrentPlanVersion,
            updated.CurrentPlanSha256,
            unreadMessages = unread
        };
    }

    private async Task<object> HandleStartImplementationAsync(JsonElement args, CancellationToken cancellationToken, long? defaultTaskId = null)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId", defaultTaskId);
        EnsureNotWorkflowManagedForMcp(taskId, "board_start_implementation");
        _boardService.EnsureExpectedRevision(taskId, ResolveExpectedRevision(args), "start_implementation");
        bool wasSessionReadOnly = _boardService.GetTaskDetail(taskId)?.Task.SessionLaunchedReadOnly == true;
        IReadOnlyList<string>? approvedScopes = McpJsonArgReader.HasProperty(args, "approvedScopes")
            ? McpJsonArgReader.GetStringList(args, "approvedScopes")
            : null;
        string? approvalText = McpJsonArgReader.GetString(args, "approvalText");
        string? expectedPlanSha256 = McpJsonArgReader.GetString(args, "expectedPlanSha256");
        TaskItem updated = await _coordinator.StartImplementationAsync(
            taskId,
            launchNewSession: false,
            cancellationToken,
            approvedScopes,
            approvalText,
            expectedPlanSha256,
            approvedBy: "agent",
            approvalSource: "agent:mcp").ConfigureAwait(false);
        bool switchedToWritableSession = wasSessionReadOnly && !updated.SessionLaunchedReadOnly;
        IReadOnlyList<TaskMessage> unread = _messageService?.GetMessages(taskId, unreadOnly: true) ?? [];
        HarnessPromptProfile implProfile = _promptProfileResolver.ResolveForAdapter(updated.AdapterName);
        bool supportsLocalCommit = _vcsProvider?.Capabilities.SupportsLocalCommit ?? true;
        bool usesInPlaceWorkspace = _vcsProvider?.Capabilities.UsesInPlaceWorkspace ?? false;
        string walkthroughNote = updated.RequireWalkthrough
            ? "（本工单要求提交 Walkthrough：提交前请将 walkthrough.md 写入工单存储空间并登记）"
            : string.Empty;
        string workAction = supportsLocalCommit
            ? (usesInPlaceWorkspace
                ? $"在原地局部备份目录 {updated.WorktreePath}（分支 {updated.BranchName}）内完成开发与精准 git commit"
                : $"在 {updated.WorktreePath}（分支 {updated.BranchName}）内完成开发与 git commit")
            : (usesInPlaceWorkspace
                ? $"在原地受影响文件备份目录 {updated.WorktreePath}（VCS={_boardService.Config.VcsKind}）内完成修改（无需 git 命令）"
                : $"在隔离目录 {updated.WorktreePath}（VCS={_boardService.Config.VcsKind}）内完成修改（无需 git 命令）");
        string implInstruction = switchedToWritableSession
            ? $"方案已获批，因当前会话运行在只读方案模式（PlanOnly ReadOnly），服务端已自动拉起全新的可写开发会话（{updated.SessionTitle ?? $"[#{updated.Id}][Dev]"}，SessionId={updated.SessionId}，工作区 {updated.WorktreePath}）。请勿在当前只读会话继续写代码，直接向用户简明汇报并结束本轮即可。"
            : _boardService.Config.RequireWaitMergeAfterSubmit
                ? $"请仅{workAction}，随后执行 `agentboard submit {updated.Id} -m \"...\"`，拿到返回的 waitMergeCommand 后请{implProfile.WaitCommandGuidance}。{walkthroughNote}"
                : $"请仅{workAction}，随后执行 `agentboard submit {updated.Id} -m \"...\"` 送入交付队列即可结束本轮（如遇问题看板会自动拉起修复会话）。{walkthroughNote}";

        return new
        {
            updated.Id,
            status = updated.Status.ToString(),
            updated.BranchName,
            updated.WorktreePath,
            updated.BaselineCommitHash,
            updated.CurrentScopeRevision,
            updated.AllowedScopes,
            switchedToWritableSession,
            sessionId = updated.SessionId,
            unreadMessages = unread,
            instruction = implInstruction
        };
    }

    private async Task<object> HandleSubmitForMergeAsync(JsonElement args, CancellationToken cancellationToken, long? defaultTaskId = null)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId", defaultTaskId);
        EnsureNotWorkflowManagedForMcp(taskId, "board_submit_for_merge");
        _boardService.EnsureExpectedRevision(taskId, ResolveExpectedRevision(args), "submit_for_merge");
        string summary = McpJsonArgReader.GetString(args, "summary") ?? string.Empty;
        bool? autoMergeOverride = McpJsonArgReader.GetBool(args, "autoMerge");
        bool ackMessages = McpJsonArgReader.GetBool(args, "acknowledgeMessages") ?? false;
        bool skipTestCheck = McpJsonArgReader.GetBool(args, "skipTestCheck") ?? false;
        string? walkthroughDocPath = McpJsonArgReader.GetString(args, "walkthroughDocPath");
        string? walkthroughContent = McpJsonArgReader.GetString(args, "walkthroughContent");
        string? selfReviewSummary = McpJsonArgReader.GetString(args, "selfReviewSummary");
        IReadOnlyList<string>? reviewFindings = McpJsonArgReader.HasProperty(args, "reviewFindings")
            ? McpJsonArgReader.GetStringList(args, "reviewFindings")
            : null;
        IReadOnlyList<string>? unresolved = McpJsonArgReader.HasProperty(args, "unresolved")
            ? McpJsonArgReader.GetStringList(args, "unresolved")
            : null;

        if (_messageService is not null)
        {
            IReadOnlyList<TaskMessage> unackedInstructions = _messageService.GetUnackedInstructions(taskId);
            if (unackedInstructions.Count > 0 && !ackMessages)
            {
                _messageService.ConsumeUnreadMessages(taskId, markAcked: false);
                return new
                {
                    id = taskId,
                    blockedByUnreadMessages = true,
                    unreadInstructions = unackedInstructions,
                    message = "检测到发给本工单的未确认紧急指令，已暂缓提交。请先阅读上述指令并确认是否需要调整；确认无误后带 `--ack` 重新执行 `agentboard submit`。"
                };
            }

            if (ackMessages)
            {
                _boardService.AcknowledgeTaskMessages(taskId);
            }
        }

        TaskDetailSnapshot? preSubmitDetail = _boardService.GetTaskDetail(taskId);
        bool preEffectiveAutoMerge = autoMergeOverride ?? preSubmitDetail?.Task.AutoMerge ?? false;
        bool asyncSubmitEligible = preSubmitDetail is not null &&
            _boardService.Config.EnableAsyncSubmitVerification &&
            preEffectiveAutoMerge &&
            _boardService.Config.ReviewPolicy != Enum_ReviewPolicy.RequiredHuman;

        TaskItem updated = await _coordinator.SubmitTaskDeliverableAsync(
            taskId,
            summary,
            cancellationToken,
            walkthroughDocPath,
            walkthroughContent,
            unresolved,
            autoMergeOverride: autoMergeOverride,
            skipTestCheck: skipTestCheck,
            selfReviewSummary: selfReviewSummary,
            reviewFindings: reviewFindings).ConfigureAwait(false);
        bool effectiveAutoMerge = autoMergeOverride ?? updated.AutoMerge;
        bool asyncVerificationQueued = asyncSubmitEligible && effectiveAutoMerge && updated.Status == Enum_TaskStatus.MergeQueued;
        bool supportsLocalCommit = _vcsProvider?.Capabilities.SupportsLocalCommit ?? true;
        bool usesInPlaceWorkspace = _vcsProvider?.Capabilities.UsesInPlaceWorkspace ?? false;
        string? waitMergeCommand = null;
        string? instruction = null;
        if (effectiveAutoMerge && updated.Status == Enum_TaskStatus.MergeQueued)
        {
            if (_boardService.Config.RequireWaitMergeAfterSubmit && !asyncVerificationQueued)
            {
                waitMergeCommand = ServerHostCommandResolver.FormatWaitCommand(
                    "merge",
                    [updated.Id.ToString(CultureInfo.InvariantCulture)],
                    repoId: _boardService.Config.RepositoryId);
                HarnessPromptProfile mergeProfile = _promptProfileResolver.ResolveForAdapter(updated.AdapterName);
                instruction = AdapterPromptProfileResolver.BuildWaitCommandInstruction(
                    mergeProfile,
                    "waitMergeCommand",
                    "等待合入通知。");
            }
            else
            {
                instruction = asyncVerificationQueued
                    ? "已进入后台异步验证与独立 Diff 审查交付队列（Submit-and-Exit）。请立即简明汇报并结束本轮，无需等待测试或审查完成；若未通过，看板会自动拉起修复会话跟进。"
                    : "已成功送入串行校验与交付队列。请直接简明向用户汇报本次提交并结束本轮，无需运行后台等待命令；交付成功后看板会自动标记全部关联会话。";
            }
        }

        string msg = effectiveAutoMerge
            ? (asyncVerificationQueued
                ? "已交由后台异步队列执行托管验证、独立 Diff 审查与合并，可直接结束本轮。"
                : (_boardService.Config.RequireWaitMergeAfterSubmit
                    ? "已进入串行交付队列，请执行 waitMergeCommand 等待交付通知后再结束任务。"
                    : "已进入串行交付队列，可直接结束本会话；若校验失败看板将自动处理或通知。"))
            : (supportsLocalCommit
                ? $"已完成分支交付（{updated.BranchName} @ {updated.DeliveredBranchHash}），{(usesInPlaceWorkspace ? "已保留分支并释放主工作区。" : "分支与 Worktree 已保留供母单或人工验收。")}"
                : $"已完成非 Git {(usesInPlaceWorkspace ? "原地备份" : "隔离")}交付（{_boardService.Config.VcsKind} @ {updated.DeliveredBranchHash}），{(usesInPlaceWorkspace ? "已保留主目录交付成果并释放串行占用。" : "隔离目录已保留供母单或人工验收。")}");
        return new
        {
            updated.Id,
            updated.Revision,
            status = updated.Status.ToString(),
            autoMerge = effectiveAutoMerge,
            updated.BranchName,
            updated.DeliveredBranchHash,
            asyncVerificationQueued,
            waitMergeCommand,
            instruction,
            message = msg
        };
    }

    private async Task<object> HandleManageGovernanceAsync(
        JsonElement args,
        CancellationToken cancellationToken,
        long? defaultTaskId = null,
        ToolInvocationChannel channel = ToolInvocationChannel.Mcp)
    {
        if (_governanceService is null)
        {
            throw new InvalidOperationException("当前仓库未启用治理账本服务。");
        }

        string agentChannelSource = channel == ToolInvocationChannel.Cli ? "agent:cli" : "agent:mcp";
        long taskId = McpJsonArgReader.RequireLong(args, "taskId", defaultTaskId);
        string action = (McpJsonArgReader.GetString(args, "action") ?? "get").Trim().ToLowerInvariant();
        switch (action)
        {
            case "get":
                return _governanceService.GetGovernanceDetail(taskId);

            case "check_scope":
            {
                IReadOnlyList<string> paths = McpJsonArgReader.GetStringList(args, "paths");
                return _governanceService.CheckPathsPreview(taskId, paths);
            }

            case "request_expand":
            {
                IReadOnlyList<string> paths = McpJsonArgReader.GetStringList(args, "paths");
                string reason = McpJsonArgReader.GetString(args, "reason") ?? string.Empty;
                int? planVersion = McpJsonArgReader.GetInt(args, "planVersion");
                long? expectedRevision = ResolveExpectedRevision(args);
                var (revision, autoApproved, newlyAdded) = _governanceService.RequestExpandScope(
                    taskId,
                    paths,
                    reason,
                    planVersion,
                    expectedRevision: expectedRevision);
                TaskItem? t = _boardService.GetTaskDetail(taskId)?.Task;
                IReadOnlyList<string> pathsToHydrate = TaskGovernanceService.ResolvePathsToHydrateAfterExpand(
                    revision,
                    autoApproved,
                    newlyAdded);
                if (pathsToHydrate.Count > 0 && _vcsProvider is not null && t is not null)
                {
                    await _vcsProvider.HydrateExpandedScopesAsync(t, pathsToHydrate, cancellationToken).ConfigureAwait(false);
                }

                long? escalatedToParentTaskId = !autoApproved ? t?.ParentTaskId : null;
                string? nextStepHint = autoApproved
                    ? null
                    : escalatedToParentTaskId.HasValue
                        ? $"已自动通知父工单 #{escalatedToParentTaskId.Value} 的设计师会话评估此申请。请执行 `agentboard collab wait {taskId} --reason \"等待父单设计师裁决扩范围申请 #{revision.Id}\"` 释放并发槽并等待裁决回复，不要直接执行 `agentboard block` 标记失败。"
                        : "本工单无父单，扩范围申请已进入待人工审批状态，需等待人工在看板 UI 审批，请勿重复提交。";
                return new { autoApproved, newlyAddedPaths = newlyAdded, revision, escalatedToParentTaskId, nextStepHint };
            }

            case "approve_expand":
            {
                long? pendingId = McpJsonArgReader.GetLong(args, "pendingRevisionId");
                IReadOnlyList<string>? paths = McpJsonArgReader.HasProperty(args, "paths")
                    ? McpJsonArgReader.GetStringList(args, "paths")
                    : null;
                string? reason = McpJsonArgReader.GetString(args, "reason");
                string? approvalText = McpJsonArgReader.GetString(args, "approvalText");
                bool allowExcludedOverride = McpJsonArgReader.GetBool(args, "allowExcludedOverride") ?? false;
                long? fromTaskId = McpJsonArgReader.GetLong(args, "fromTaskId")
                    ?? (defaultTaskId.HasValue && defaultTaskId.Value > 0 ? defaultTaskId.Value : null);
                bool isHumanUiChannel = channel == ToolInvocationChannel.McpAppUi && !fromTaskId.HasValue;
                string approvalSource = fromTaskId.HasValue
                    ? $"agent:parent_task:{fromTaskId.Value}"
                    : isHumanUiChannel
                        ? TaskGovernanceService.USER_UI_APPROVAL_SOURCE
                        : agentChannelSource;
                string approvedBy = fromTaskId.HasValue
                    ? $"task:#{fromTaskId.Value}"
                    : isHumanUiChannel
                        ? "user"
                        : "agent";
                long? expectedRevision = ResolveExpectedRevision(args);
                var (revision, newlyAdded) = _governanceService.ApproveExpandScope(
                    taskId,
                    pendingId,
                    paths,
                    reason,
                    approvalText,
                    approvedBy,
                    approvalSource,
                    fromTaskId,
                    expectedRevision: expectedRevision,
                    allowExcludedOverride: allowExcludedOverride);
                IReadOnlyList<string> pathsToHydrate = TaskGovernanceService.ResolvePathsToHydrateAfterExpand(
                    revision,
                    autoApproved: true,
                    newlyAdded);
                if (pathsToHydrate.Count > 0 && _vcsProvider is not null)
                {
                    TaskItem? t = _boardService.GetTaskDetail(taskId)?.Task;
                    if (t is not null)
                    {
                        await _vcsProvider.HydrateExpandedScopesAsync(t, pathsToHydrate, cancellationToken).ConfigureAwait(false);
                    }
                }
                return new { revision, newlyAddedPaths = newlyAdded };
            }

            case "reject_expand":
            {
                long? pendingId = McpJsonArgReader.GetLong(args, "pendingRevisionId");
                string reason = McpJsonArgReader.GetString(args, "reason")
                    ?? McpJsonArgReader.GetString(args, "approvalText")
                    ?? string.Empty;
                long? fromTaskId = McpJsonArgReader.GetLong(args, "fromTaskId")
                    ?? (defaultTaskId.HasValue && defaultTaskId.Value > 0 ? defaultTaskId.Value : null);
                bool isHumanUiChannel = channel == ToolInvocationChannel.McpAppUi && !fromTaskId.HasValue;
                string rejectionSource = fromTaskId.HasValue
                    ? $"agent:parent_task:{fromTaskId.Value}"
                    : isHumanUiChannel
                        ? TaskGovernanceService.USER_UI_APPROVAL_SOURCE
                        : agentChannelSource;
                string rejectedBy = fromTaskId.HasValue
                    ? $"task:#{fromTaskId.Value}"
                    : isHumanUiChannel
                        ? "user"
                        : "agent";
                long? expectedRevision = ResolveExpectedRevision(args);
                TaskScopeRevision revision = _governanceService.RejectExpandScope(
                    taskId,
                    pendingId,
                    reason,
                    rejectedBy,
                    rejectionSource,
                    fromTaskId,
                    expectedRevision: expectedRevision);
                return new { revision };
            }

            case "record_review":
            {
                string rawVerdict = McpJsonArgReader.RequireString(args, "verdict");
                Enum_ReviewVerdict verdict = McpJsonArgReader.ParseEnum(rawVerdict, Enum_ReviewVerdict.None);
                string? baseRef = McpJsonArgReader.GetString(args, "baseRef");
                string? fingerprint = McpJsonArgReader.GetString(args, "candidateFingerprint")?.Trim();
                IReadOnlyDictionary<string, VcsFileEntry>? candidateFiles = null;
                if (_vcsProvider is not null)
                {
                    TaskItem t = _boardService.GetTaskDetail(taskId)?.Task
                        ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
                    if (_boardService.Config.AutoStageInScopeChangesOnVerifyOrSubmit &&
                        _vcsProvider.Capabilities.SupportsAutoStageCommit &&
                        !string.IsNullOrWhiteSpace(t.WorktreePath) &&
                        Directory.Exists(t.WorktreePath))
                    {
                        IReadOnlyList<string> approvedExcludedExemptions = _governanceService.GetApprovedExcludedScopeExemptions(t.Id);
                        VcsPrepareCandidateResult prepResult = await _vcsProvider.PrepareCandidateAsync(
                            t,
                            commitSummary: null,
                            allowedScopes: t.AllowedScopes,
                            excludedScopes: t.ExcludedScopes,
                            approvedExcludedExemptions: approvedExcludedExemptions.Count > 0 ? approvedExcludedExemptions : null,
                            cancellationToken: cancellationToken).ConfigureAwait(false);
                        if (prepResult.AutoCommitted && !string.IsNullOrWhiteSpace(prepResult.Notice))
                        {
                            _boardService.AppendTaskNotice(taskId, prepResult.Notice);
                        }
                    }

                    VcsCandidateSnapshot snap = await _vcsProvider.CaptureCandidateAsync(t, cancellationToken).ConfigureAwait(false);
                    string? snapCommit = snap.CommitOrRevision?.Trim();
                    bool matchesCommitHash = _vcsProvider.Capabilities.SupportsLocalCommit &&
                        !string.IsNullOrWhiteSpace(fingerprint) &&
                        !string.IsNullOrWhiteSpace(snapCommit) &&
                        (string.Equals(fingerprint, snapCommit, StringComparison.OrdinalIgnoreCase) ||
                         (fingerprint.Length >= 7 && snapCommit.StartsWith(fingerprint, StringComparison.OrdinalIgnoreCase)));
                    if (string.IsNullOrWhiteSpace(fingerprint) || matchesCommitHash)
                    {
                        fingerprint = snap.Fingerprint;
                    }
                    else if (!string.Equals(fingerprint, snap.Fingerprint, StringComparison.OrdinalIgnoreCase))
                    {
                        throw new ArgumentException($"candidateFingerprint ({fingerprint}) 与当前候选树指纹 ({snap.Fingerprint}) 及当前提交 ({snapCommit ?? "-"}) 均不匹配，请省略该参数由服务端自动绑定。");
                    }

                    candidateFiles = snap.Files;
                    if (string.IsNullOrWhiteSpace(baseRef))
                    {
                        baseRef = snap.BaselineId;
                    }
                }
                if (string.IsNullOrWhiteSpace(fingerprint))
                {
                    throw new ArgumentException("缺少 candidateFingerprint 且无法从工作区自动采集。");
                }
                IReadOnlyList<string>? findings = McpJsonArgReader.HasProperty(args, "findings")
                    ? McpJsonArgReader.GetStringList(args, "findings")
                    : null;
                string reviewer = McpJsonArgReader.GetString(args, "reviewer") ?? "agent";
                // 安全约束：CLI/MCP 通道始终钳制 reviewerRole 为 "agent"，人工审阅仅由看板 UI 签发。
                string? reportContent = McpJsonArgReader.GetString(args, "reportContent")
                    ?? McpJsonArgReader.GetString(args, "summary");
                return _governanceService.RecordReview(
                    taskId,
                    verdict,
                    baseRef,
                    fingerprint,
                    candidateFiles,
                    McpJsonArgReader.GetString(args, "reportPath"),
                    reportContent,
                    findings,
                    reviewer,
                    reviewerRole: "agent");
            }

            case "record_parent_audit":
            {
                string rawVerdict = McpJsonArgReader.RequireString(args, "verdict");
                Enum_ReviewVerdict verdict = McpJsonArgReader.ParseEnum(rawVerdict, Enum_ReviewVerdict.None);
                string auditorId = McpJsonArgReader.GetString(args, "auditorId")
                    ?? McpJsonArgReader.GetString(args, "reviewer")
                    ?? string.Empty;
                if (string.IsNullOrWhiteSpace(auditorId))
                {
                    throw new ArgumentException("记录父单独立审计轮次必须提供唯一的独立审查子代理标识（auditorId）。");
                }

                TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
                    ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
                string? parentCandidateFingerprint = null;
                string? auditedCommitHash = McpJsonArgReader.GetString(args, "auditedCommitHash");
                if (!string.IsNullOrWhiteSpace(detail.Task.WorktreePath) && _vcsProvider is not null)
                {
                    VcsCandidateSnapshot snap = await _vcsProvider.CaptureCandidateAsync(detail.Task, cancellationToken).ConfigureAwait(false);
                    if (!string.IsNullOrWhiteSpace(snap.Fingerprint))
                    {
                        parentCandidateFingerprint = snap.Fingerprint;
                    }
                    if (string.IsNullOrWhiteSpace(auditedCommitHash) && !string.IsNullOrWhiteSpace(snap.CommitOrRevision))
                    {
                        auditedCommitHash = snap.CommitOrRevision;
                    }
                }
                if (string.IsNullOrWhiteSpace(auditedCommitHash) && _vcsProvider is not null)
                {
                    auditedCommitHash = await _vcsProvider.GetBaselineIdAsync(refreshRemote: false, cancellationToken).ConfigureAwait(false);
                }
                if (string.IsNullOrWhiteSpace(auditedCommitHash))
                {
                    auditedCommitHash = detail.Subtasks
                        .Where(s => s.Status == Enum_TaskStatus.Done && !string.IsNullOrWhiteSpace(s.MergedCommitHash))
                        .OrderBy(s => s.CompletedAtUtc ?? s.UpdatedAtUtc)
                        .Select(s => s.MergedCommitHash)
                        .LastOrDefault();
                }

                string? summary = McpJsonArgReader.GetString(args, "summary");
                IReadOnlyList<string>? findings = McpJsonArgReader.HasProperty(args, "findings")
                    ? McpJsonArgReader.GetStringList(args, "findings")
                    : null;
                string? reportPath = McpJsonArgReader.GetString(args, "reportPath");
                string? reportContent = McpJsonArgReader.GetString(args, "reportContent");

                TaskParentAuditRound round = _governanceService.RecordParentAuditRound(
                    detail.Task,
                    detail.Subtasks,
                    verdict,
                    auditorId,
                    auditorRole: "independent_subagent",
                    parentCandidateFingerprint: parentCandidateFingerprint,
                    summary: summary,
                    findings: findings,
                    reportPath: reportPath,
                    reportContent: reportContent,
                    auditedCommitHash: auditedCommitHash);
                int maxRounds = Math.Max(1, _boardService.Config.MaxParentAuditRounds);
                bool auditRoundCapReached = round.RoundNumber >= maxRounds;
                bool autoConvergedAtCap = auditRoundCapReached &&
                    verdict == Enum_ReviewVerdict.NeedsChanges &&
                    round.Verdict == Enum_ReviewVerdict.Passed;
                bool escalatedToHuman = round.Verdict == Enum_ReviewVerdict.Blocked;
                bool supportsLocalCommit = _vcsProvider?.Capabilities.SupportsLocalCommit
                    ?? (_boardService.Config.VcsKind == Enum_VcsKind.Git);
                string incrementalDiffHint = supportsLocalCommit
                    ? (string.IsNullOrWhiteSpace(round.AuditedCommitHash)
                        ? "最新提交"
                        : $"git diff {round.AuditedCommitHash[..Math.Min(12, round.AuditedCommitHash.Length)]}..HEAD")
                    : $"相对上轮基线（{(string.IsNullOrWhiteSpace(round.AuditedCommitHash) ? "上轮快照" : round.AuditedCommitHash[..Math.Min(12, round.AuditedCommitHash.Length)])}）的增量改动（非 Git 模式无需 git 命令）";

                string nextStepHint = round.Verdict == Enum_ReviewVerdict.Passed
                    ? (autoConvergedAtCap
                        ? $"第 {round.RoundNumber}/{maxRounds} 轮独立审计已达上限且无真 [P0] 阻塞项，非 [P0] 建议已降级为 [Nit] 记入审计报告并自动收敛放行 Passed。现在可进行父单收尾（`agentboard complete` 或 `agentboard submit`）。"
                        : "独立审计已达成共识。现在可进行父单收尾（如按需编写 Walkthrough，并执行 `agentboard complete` 或 `agentboard submit` 关闭父单）。")
                    : escalatedToHuman
                        ? (auditRoundCapReached
                            ? $"第 {round.RoundNumber}/{maxRounds} 轮独立审计已达上限且存在未解真 [P0] 阻塞项（阻塞项={round.BlockingFindingsCount}），已自动暂停（Failed）并升级人工拍板，物理禁止进入第 {round.RoundNumber + 1} 轮无限循环。"
                            : $"第 {round.RoundNumber}/{maxRounds} 轮独立审计被标为 Blocked（阻塞项={round.BlockingFindingsCount}），已自动暂停（Failed）并升级人工拍板。")
                        : $"第 {round.RoundNumber}/{maxRounds} 轮审计未达成共识（{round.Verdict}，阻塞项={round.BlockingFindingsCount}）。请由父单修正阻塞问题（[收尾] 改代码跑全量测试请走 `agentboard test run --wait` 托管队列），修正后执行 `agentboard audit run {taskId}` 或派遣新的独立子代理仅针对增量改动（{incrementalDiffHint}）复审。";
                return new
                {
                    auditRound = round,
                    round.RoundNumber,
                    maxRounds,
                    verdict = round.Verdict.ToString(),
                    originalVerdict = verdict.ToString(),
                    consensusReached = round.Verdict == Enum_ReviewVerdict.Passed,
                    autoConvergedAtCap,
                    escalatedToHuman,
                    round.AggregateFingerprint,
                    round.ParentCandidateFingerprint,
                    round.AuditedCommitHash,
                    round.BlockingFindingsCount,
                    auditRoundCapReached,
                    nextStepHint
                };
            }

            case "run_parent_audit":
            {
                if (_parentAuditService is null)
                {
                    throw new InvalidOperationException("托管父单独立审计服务未启用，可降级为手工派遣独立子代理后调用 record_parent_audit。");
                }

                ParentIndependentAuditResult result = await _parentAuditService
                    .RunAuditRoundAsync(taskId, cancellationToken)
                    .ConfigureAwait(false);
                return new
                {
                    result.Succeeded,
                    auditRound = result.AuditRound,
                    result.RoundNumber,
                    result.MaxRounds,
                    verdict = result.Verdict.ToString(),
                    originalVerdict = result.OriginalVerdict.ToString(),
                    result.ConsensusReached,
                    result.AutoConvergedAtCap,
                    result.EscalatedToHuman,
                    result.FailureCode,
                    result.AuditorId,
                    result.SessionId,
                    result.BlockingFindingsCount,
                    result.Findings,
                    result.Summary,
                    result.ReportPath,
                    result.AuditedCommitHash,
                    result.AggregateFingerprint,
                    result.NextStepHint
                };
            }

            case "export_report":
            {
                if (_reportExportService is null)
                {
                    throw new InvalidOperationException("报告导出服务未启用。");
                }
                string? outputPath = McpJsonArgReader.GetString(args, "outputPath");
                bool writeSkeleton = McpJsonArgReader.GetBool(args, "writeWalkthroughSkeleton") ?? false;
                var (reportFile, walkthroughFile) = _reportExportService.ExportReport(taskId, outputPath, writeSkeleton);
                return new { reportFile, walkthroughSkeletonFile = walkthroughFile };
            }

            case "grant_scale_waiver":
            {
                string reason = McpJsonArgReader.RequireString(args, "reason");
                string? candidateFingerprint = McpJsonArgReader.GetString(args, "candidateFingerprint");
                int? maxAddedTestMethods = McpJsonArgReader.GetInt(args, "maxAddedTestMethods");
                int? maxAddedTestLines = McpJsonArgReader.GetInt(args, "maxAddedTestLines");
                int? maxTotalAddedTestFiles = McpJsonArgReader.GetInt(args, "maxTotalAddedTestFiles");
                bool allowUnbounded = McpJsonArgReader.GetBool(args, "allowUnbounded") ?? false;
                long? fromTaskId = McpJsonArgReader.GetLong(args, "fromTaskId")
                    ?? (defaultTaskId.HasValue && defaultTaskId.Value > 0 ? defaultTaskId.Value : null);
                string approvalSource = fromTaskId.HasValue ? $"agent:parent_task:{fromTaskId.Value}" : agentChannelSource;
                string grantedBy = fromTaskId.HasValue ? $"task:#{fromTaskId.Value}" : agentChannelSource;
                TaskScaleWaiver waiver = _governanceService.GrantScaleWaiver(
                    taskId,
                    reason,
                    grantedBy,
                    candidateFingerprint,
                    maxAddedTestMethods,
                    maxAddedTestLines,
                    maxTotalAddedTestFiles,
                    allowUnbounded,
                    approvalSource,
                    callerFromTaskId: fromTaskId);
                return new { waiver };
            }

            case "retry_child":
            {
                string? reason = McpJsonArgReader.GetString(args, "reason")
                    ?? McpJsonArgReader.GetString(args, "approvalText")
                    ?? McpJsonArgReader.GetString(args, "summary");
                if (string.IsNullOrWhiteSpace(reason))
                {
                    throw new ArgumentException("重试失败子工单必须提供明确原因（reason）。");
                }

                string? instruction = McpJsonArgReader.GetString(args, "summary")
                    ?? McpJsonArgReader.GetString(args, "approvalText");
                long? fromTaskId = McpJsonArgReader.GetLong(args, "fromTaskId")
                    ?? (defaultTaskId.HasValue && defaultTaskId.Value > 0 ? defaultTaskId.Value : null);
                TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
                    ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

                if (fromTaskId.HasValue && fromTaskId.Value == taskId)
                {
                    throw new InvalidOperationException("不允许子工单自批重试（fromTaskId 不得等于目标 taskId）。");
                }

                if (channel != ToolInvocationChannel.McpAppUi)
                {
                    bool hasParentAuth = detail.Task.ParentTaskId.HasValue
                        && fromTaskId.HasValue
                        && fromTaskId.Value > 0
                        && fromTaskId.Value == detail.Task.ParentTaskId.Value;
                    if (!hasParentAuth)
                    {
                        throw new InvalidOperationException(
                            $"仅目标工单的父单（#{(detail.Task.ParentTaskId?.ToString() ?? "无")}）可通过 retry_child 重试失败子单；请携带正确的 fromTaskId 或在看板 UI 中手动重试。");
                    }
                }

                if (detail.Task.Status != Enum_TaskStatus.Failed)
                {
                    throw new InvalidOperationException(
                        $"工单 #{taskId} 当前状态为 {detail.Task.Status}，retry_child 仅允许重试处于 Failed 状态的子工单（已撤销 Cancelled 或等待审批/人工处理工单须由人工在看板 UI 操作）。");
                }

                long? expectedRevision = ResolveExpectedRevision(args);
                _boardService.EnsureExpectedRevision(taskId, expectedRevision, "retry_child");

                BoardConfigHotReloader.TryRefreshMainConfigInPlace(_boardService.Config);
                int maxParentRetries = Math.Clamp(
                    _boardService.Config.MaxParentArbitrationRetries,
                    0,
                    BoardCoreConsts.MAX_PARENT_ARBITRATION_RETRIES);
                int usedParentRetries = _boardService.CountConsecutiveParentArbitrationRetries(taskId);
                if (maxParentRetries <= 0 || usedParentRetries >= maxParentRetries)
                {
                    throw new InvalidOperationException(
                        $"子工单 #{taskId} 已达到父单仲裁自动重试上限（{usedParentRetries}/{maxParentRetries} 次），已停止自动重试以防死循环；请人工排查根因后在看板 UI 手动重试。");
                }

                TaskMessage? sentMessage = null;
                if (!string.IsNullOrWhiteSpace(instruction) && _messageService is not null)
                {
                    sentMessage = _messageService.SendMessage(taskId, new SendTaskMessageRequest
                    {
                        FromTaskId = fromTaskId,
                        SenderRole = Enum_MessageSenderRole.Agent,
                        Kind = Enum_MessageKind.Instruction,
                        Content = instruction.Trim()
                    });
                }

                string eventDetail = $"{BoardCoreConsts.PARENT_ARBITRATION_RETRY_MARKER}|from_task={fromTaskId ?? 0}|channel={agentChannelSource}";
                string eventMsg = $"父单 #{fromTaskId} 仲裁重新激活失败子单（第 {usedParentRetries + 1}/{maxParentRetries} 次）：{reason.Trim()}";
                TaskItem updated = await _coordinator.RetryTaskAsync(
                    taskId,
                    Enum_WorkflowRetryMode.ResumeFailedStep,
                    cancellationToken,
                    eventMessageOverride: eventMsg,
                    eventDetail: eventDetail,
                    requireFailedOnly: true,
                    expectedRevision: expectedRevision,
                    revisionOperationName: "retry_child",
                    switchToNewSessionIfNonWorkflow: true).ConfigureAwait(false);

                return new
                {
                    taskId = updated.Id,
                    parentTaskId = fromTaskId,
                    revision = updated.Revision,
                    status = updated.Status.ToString(),
                    dispatchMode = updated.DispatchMode.ToString(),
                    parentArbitrationRetryCount = usedParentRetries + 1,
                    maxParentArbitrationRetries = maxParentRetries,
                    instructionMessageId = sentMessage?.Id,
                    reason = reason.Trim()
                };
            }

            default:
                throw new ArgumentException($"不支持的治理操作：{action}。");
        }
    }

    private async Task<object> HandleManageCheckpointsAsync(
        JsonElement args,
        CancellationToken cancellationToken,
        McpToolCallContext context)
    {
        if (_vcsProvider is null)
        {
            throw new InvalidOperationException("当前仓库未启用 VCS 工作区提供器，无法执行检查点操作。");
        }

        string action = (McpJsonArgReader.GetString(args, "action") ?? string.Empty).Trim().ToLowerInvariant();
        if (action is not ("save" or "list" or "diff" or "rollback"))
        {
            throw new ArgumentException($"不支持的检查点操作：'{action}'（支持 save / list / diff / rollback）。");
        }

        long taskId = ResolveCheckpointTaskId(args, context);
        TaskItem task = _boardService.GetTaskDetail(taskId)?.Task
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        return action switch
        {
            "save" => await ExecuteCheckpointSaveAsync(
                task,
                McpJsonArgReader.GetString(args, "label"),
                _vcsProvider,
                _boardService,
                cancellationToken).ConfigureAwait(false),

            "list" => await ExecuteCheckpointListAsync(
                task,
                _vcsProvider,
                cancellationToken).ConfigureAwait(false),

            "diff" => await ExecuteCheckpointDiffAsync(
                task,
                McpJsonArgReader.GetString(args, "fromCheckpointId") ?? McpJsonArgReader.GetString(args, "checkpointId"),
                McpJsonArgReader.GetInt(args, "maxBytes"),
                _vcsProvider,
                cancellationToken).ConfigureAwait(false),

            "rollback" => await ExecuteCheckpointRollbackAsync(
                task,
                McpJsonArgReader.RequireString(args, "checkpointId"),
                _vcsProvider,
                _boardService,
                _coordinator.WorkflowStateProbe,
                cancellationToken,
                options: new VcsCheckpointRollbackOptions
                {
                    Force = McpJsonArgReader.GetBool(args, "force") ?? false,
                    ExpectedWorkspaceFingerprint = McpJsonArgReader.GetString(args, "expectedWorkspaceFingerprint")
                        ?? McpJsonArgReader.GetString(args, "expectedFingerprint")
                },
                expectedRevision: ResolveExpectedRevision(args),
                actorChannel: context.Channel.ToString()).ConfigureAwait(false),

            _ => throw new ArgumentException($"不支持的检查点操作：'{action}'（支持 save / list / diff / rollback）。")
        };
    }

    private static long ResolveCheckpointTaskId(JsonElement args, McpToolCallContext context)
    {
        long? explicitArgTaskId = McpJsonArgReader.GetLong(args, "taskId");
        if (string.Equals(context.Role, ProtocolConsts.ROLE_WORKER, StringComparison.OrdinalIgnoreCase))
        {
            long? workerBoundTaskId = context.BoundTaskId;
            if (workerBoundTaskId is null or <= 0)
            {
                throw new UnauthorizedAccessException(
                    $"[{CliErrorCodes.CLI_ROLE_FORBIDDEN}] 角色 'worker' 操作 board_manage_checkpoints 仅允许操作自身绑定工单，当前上下文未绑定工单。");
            }

            if (explicitArgTaskId.HasValue && explicitArgTaskId.Value != workerBoundTaskId.Value)
            {
                throw new UnauthorizedAccessException(
                    $"[{CliErrorCodes.CLI_ROLE_FORBIDDEN}] 角色 'worker' 仅允许操作自身绑定工单 #{workerBoundTaskId.Value} 的检查点，已拒绝跨单访问工单 #{explicitArgTaskId.Value}。");
            }

            if (context.DefaultTaskId.HasValue && context.DefaultTaskId.Value != workerBoundTaskId.Value)
            {
                throw new UnauthorizedAccessException(
                    $"[{CliErrorCodes.CLI_ROLE_FORBIDDEN}] 角色 'worker' 仅允许操作自身绑定工单 #{workerBoundTaskId.Value} 的检查点，已拒绝跨单访问工单 #{context.DefaultTaskId.Value}。");
            }

            return workerBoundTaskId.Value;
        }

        return McpJsonArgReader.RequireLong(args, "taskId", context.DefaultTaskId);
    }

    internal static void EnsureCheckpointRollbackAllowed(
        TaskItem task,
        WorkflowRuntimeStateProbe? workflowStateProbe)
        => CheckpointRollbackGuard.EnsureRollbackAllowed(task, workflowStateProbe);

    internal static async Task<object> ExecuteCheckpointSaveAsync(
        TaskItem task,
        string? label,
        IVcsWorkspaceProvider vcsProvider,
        TaskBoardService boardService,
        CancellationToken cancellationToken)
    {
        if (vcsProvider.Capabilities.UsesInPlaceWorkspace
            && boardService.HasActiveInPlaceWorkspaceHolder(task.Id, out long holderTaskId))
        {
            throw new GovernanceGateException(
                "CHECKPOINT_WORKSPACE_CONFLICT",
                task.Id,
                $"[CHECKPOINT_WORKSPACE_CONFLICT] 当前原地工作区正被工单 #{holderTaskId} 持有，工单 #{task.Id} 无法保存检查点。");
        }

        try
        {
            VcsCheckpointInfo info = await vcsProvider
                .SaveCheckpointAsync(task, label, cancellationToken)
                .ConfigureAwait(false);
            return new
            {
                taskId = task.Id,
                checkpointId = info.CheckpointId,
                checkpoint = info
            };
        }
        catch (NotSupportedException ex)
        {
            throw new GovernanceGateException("CHECKPOINT_UNSUPPORTED", task.Id, ex.Message);
        }
    }

    internal static async Task<object> ExecuteCheckpointListAsync(
        TaskItem task,
        IVcsWorkspaceProvider vcsProvider,
        CancellationToken cancellationToken)
    {
        IReadOnlyList<VcsCheckpointInfo> checkpoints = await vcsProvider
            .ListCheckpointsAsync(task, cancellationToken)
            .ConfigureAwait(false);
        return new
        {
            taskId = task.Id,
            count = checkpoints.Count,
            checkpoints
        };
    }

    internal static async Task<object> ExecuteCheckpointDiffAsync(
        TaskItem task,
        string? fromCheckpointId,
        int? maxBytes,
        IVcsWorkspaceProvider vcsProvider,
        CancellationToken cancellationToken)
    {
        int effectiveMaxBytes = maxBytes.HasValue
            ? Math.Clamp(maxBytes.Value, 1024, 4 * 1024 * 1024)
            : 131_072;
        try
        {
            VcsCheckpointDiffResult diff = await vcsProvider
                .DiffCheckpointAsync(task, fromCheckpointId, effectiveMaxBytes, cancellationToken)
                .ConfigureAwait(false);
            return new
            {
                taskId = task.Id,
                mode = diff.Mode,
                fromCheckpointId = diff.FromCheckpointId,
                baselineId = diff.BaselineId,
                fromGitHeadCommit = diff.FromGitHeadCommit,
                currentGitHeadCommit = diff.CurrentGitHeadCommit,
                files = diff.Files,
                totalAddedLines = diff.TotalAddedLines,
                totalRemovedLines = diff.TotalRemovedLines,
                unifiedDiff = diff.UnifiedDiff,
                truncated = diff.Truncated,
                maxBytes = diff.MaxBytes
            };
        }
        catch (NotSupportedException ex)
        {
            throw new GovernanceGateException("CHECKPOINT_UNSUPPORTED", task.Id, ex.Message);
        }
    }

    internal static Task<object> ExecuteCheckpointRollbackAsync(
        TaskItem task,
        string checkpointId,
        IVcsWorkspaceProvider vcsProvider,
        TaskBoardService boardService,
        WorkflowRuntimeStateProbe? workflowStateProbe,
        CancellationToken cancellationToken,
        VcsCheckpointRollbackOptions? options = null,
        long? expectedRevision = null,
        string? actorChannel = null)
        => CheckpointRollbackGuard.ExecuteRollbackAsync(
            task,
            checkpointId,
            options,
            expectedRevision,
            vcsProvider,
            boardService,
            workflowStateProbe,
            actorChannel,
            cancellationToken);

    private async Task<object> HandleGetProgressAsync(JsonElement args, CancellationToken cancellationToken, long? defaultTaskId = null)
    {
        if (_progressService is null)
        {
            throw new InvalidOperationException("进度摘要服务未启用。");
        }

        long taskId = McpJsonArgReader.RequireLong(args, "taskId", defaultTaskId);
        int budgetBytes = McpJsonArgReader.GetInt(args, "budgetBytes") ?? ProgressSummaryService.DEFAULT_BUDGET_BYTES;

        IReadOnlySet<string>? liveChangedPaths = null;
        string? liveFingerprint = null;
        TaskDetailSnapshot? detail = _boardService.GetTaskDetail(taskId);
        if (detail is not null && !string.IsNullOrWhiteSpace(detail.Task.WorktreePath) && _vcsProvider is not null)
        {
            try
            {
                liveChangedPaths = await _vcsProvider.ListChangedPathsAsync(detail.Task, cancellationToken).ConfigureAwait(false);
            }
            catch
            {
                // 实时采集失败时降级使用账本缓存数据。
            }
        }

        string? latestVerifyStatus = _testQueueService?.GetLatestRunForTask(taskId) is { } latestRun
            ? $"{latestRun.VerifyPreset}:{latestRun.Status}"
            : null;

        return _progressService.BuildProgress(taskId, budgetBytes, liveChangedPaths, liveFingerprint, latestVerifyStatus);
    }

    private object HandleSearchKnowledge(JsonElement args, ToolInvocationChannel channel = ToolInvocationChannel.Mcp)
    {
        if (_knowledgeService is null)
        {
            throw new InvalidOperationException("仓库知识检索服务未启用。");
        }

        string createdBy = channel == ToolInvocationChannel.Cli ? "agent:cli" : "agent:mcp";
        string action = (McpJsonArgReader.GetString(args, "action") ?? "search").Trim().ToLowerInvariant();
        switch (action)
        {
            case "search":
            {
                string query = McpJsonArgReader.RequireString(args, "query");
                string? sourceKind = McpJsonArgReader.GetString(args, "sourceKind");
                int limit = McpJsonArgReader.GetInt(args, "limit") ?? 15;
                return _knowledgeService.Search(query, sourceKind, limit);
            }

            case "record_lesson":
            {
                string title = McpJsonArgReader.RequireString(args, "title");
                string content = McpJsonArgReader.RequireString(args, "content");
                string category = McpJsonArgReader.GetString(args, "category") ?? "general";
                long? sourceTaskId = McpJsonArgReader.GetLong(args, "taskId");
                IReadOnlyList<string> tags = McpJsonArgReader.GetStringList(args, "tags");
                RepoLesson created = _knowledgeService.RecordLesson(new RecordRepoLessonRequest
                {
                    Title = title,
                    Content = content,
                    Category = category,
                    SourceTaskId = sourceTaskId,
                    Tags = [.. tags],
                    CreatedBy = createdBy
                });
                return new { lesson = created };
            }

            case "list_lessons":
            {
                string? category = McpJsonArgReader.GetString(args, "category");
                int limit = McpJsonArgReader.GetInt(args, "limit") ?? 50;
                IReadOnlyList<RepoLesson> lessons = _knowledgeService.ListLessons(category, limit);
                return new { count = lessons.Count, lessons };
            }

            case "reindex":
            {
                KnowledgeReindexResult reindexed = _knowledgeService.RebuildIndex();
                return reindexed;
            }

            default:
                throw new ArgumentException($"不支持的知识库操作：{action}。");
        }
    }

    private async Task<object> HandleArchiveTaskAsync(JsonElement args, CancellationToken cancellationToken)
    {
        bool archived = McpJsonArgReader.GetBool(args, "archived") ?? true;
        bool includeSubtasks = McpJsonArgReader.GetBool(args, "includeSubtasks") ?? false;
        IReadOnlyList<long> batchIds = McpJsonArgReader.GetLongList(args, "taskIds");
        bool? explicitBackground = McpJsonArgReader.GetBool(args, "syncInBackground");
        bool? waitForSync = McpJsonArgReader.GetBool(args, "waitForSessionSync");
        bool syncInBackground = explicitBackground
            ?? (waitForSync.HasValue ? !waitForSync.Value : batchIds.Count > 0);

        TaskArchiveResult result = batchIds.Count > 0
            ? await _coordinator.ArchiveTasksBatchAsync(batchIds, archived, cancellationToken, syncInBackground).ConfigureAwait(false)
            : await _coordinator.ArchiveTaskAsync(
                McpJsonArgReader.RequireLong(args, "taskId"),
                archived,
                includeSubtasks,
                cancellationToken,
                syncInBackground).ConfigureAwait(false);

        return new
        {
            result.Task.Id,
            result.Task.IsArchived,
            result.Task.ArchivedAtUtc,
            result.SessionArchived,
            result.SessionSyncPending,
            result.ArchivedSessionCount,
            result.TotalSessionCount,
            result.ArchivedSessionIds,
            result.ArchivedTaskCount,
            result.ArchivedTaskIds,
            result.Message
        };
    }

    private object HandleReportBlocked(JsonElement args, long? defaultTaskId = null)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId", defaultTaskId);
        EnsureNotWorkflowManagedForMcp(taskId, "board_report_blocked");
        string reason = McpJsonArgReader.RequireString(args, "reason");
        TaskItem updated = _boardService.MarkBlockedOrFailed(taskId, reason, isBlockedReport: true);
        return new { updated.Id, status = updated.Status.ToString(), updated.LastError };
    }

    private void EnsureNotWorkflowManagedForMcp(long taskId, string toolName)
    {
        TaskItem? task = _boardService.GetTaskDetail(taskId)?.Task;
        if (task is null)
        {
            return;
        }

        if (task.Status == Enum_TaskStatus.Waiting && task.WaitKind == Enum_WaitKind.WorkflowApproval)
        {
            throw new InvalidOperationException(
                $"[WORKFLOW_APPROVAL_GATE] 工单 #{taskId} 当前处于工作流人工审批门禁（Waiting/WorkflowApproval），禁止通过 {toolName} 绕过审批。");
        }

        if (task.ExecutionMode == Enum_ExecutionMode.Workflow
            && !string.IsNullOrWhiteSpace(task.WorkflowRunId)
            && (_coordinator.HasWorkflowCoordinator
                ? _coordinator.HasActiveWorkflowRun(taskId)
                : !TaskStateMachine.IsTerminal(task.Status)))
        {
            throw new InvalidOperationException(
                $"[WORKFLOW_MANAGED_TASK] 工单 #{taskId} 正由活跃工作流运行 {task.WorkflowRunId} 编排，禁止 AI 直接调用旧生命周期操作 {toolName}；请通过 `agentboard wf advance {task.WorkflowRunId}` 推进。");
        }
    }

    private static string SerializeResult(JsonElement idElement, object? result)
    {
        object idValue = ExtractIdValue(idElement);
        return JsonSerializer.Serialize(new { jsonrpc = "2.0", id = idValue, result }, JsonOptions);
    }

    private static string SerializeError(JsonElement? idElement, int code, string message)
    {
        object? idValue = idElement.HasValue ? ExtractIdValue(idElement.Value) : null;
        return JsonSerializer.Serialize(new { jsonrpc = "2.0", id = idValue, error = new { code, message } }, JsonOptions);
    }

    private static object ExtractIdValue(JsonElement idElement)
    {
        return idElement.ValueKind switch
        {
            JsonValueKind.Number when idElement.TryGetInt64(out long num) => num,
            JsonValueKind.String => idElement.GetString() ?? string.Empty,
            _ => 0
        };
    }
}
