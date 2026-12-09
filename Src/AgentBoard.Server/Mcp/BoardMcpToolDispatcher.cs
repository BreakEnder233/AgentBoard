using System.Diagnostics;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Server.Constants;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Server.Mcp;

public sealed class BoardMcpToolDispatcher
{
    private const string ENV_APP_HTML_PATH = "AGENTBOARD_APP_HTML";
    private const string DEFAULT_APP_HTML_RELATIVE = "wwwroot/mcp-app.html";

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
    private readonly ILogger<BoardMcpToolDispatcher> _logger;
    private readonly Lock _htmlCacheLock = new();
    private string? _cachedHtmlPath;
    private DateTime _cachedHtmlWriteUtc;
    private string? _cachedHtmlContent;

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
        ILogger<BoardMcpToolDispatcher>? logger = null)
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
            performancePlanService);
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
            _promptProfileResolver);
        _attachmentHandler = new BoardMcpAttachmentHandler(attachmentService, boardService);
        _testHandler = new BoardMcpTestHandler(testQueueService, _promptProfileResolver, boardService.Config.RepositoryId);
        _performanceHandler = new BoardMcpPerformanceHandler(performancePlanService, coordinator);
        _adapterHandler = adapterHandler ?? new BoardMcpAdapterHandler(adapterRegistry, modelCatalog);
        _logStore = logStore;
        _logger = logger ?? NullLogger<BoardMcpToolDispatcher>.Instance;
    }

    public async Task<string?> HandleJsonRpcAsync(string requestBody, CancellationToken cancellationToken)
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
                "tools/list" => new { tools = McpToolCatalog.BuildToolDefinitions() },
                "resources/list" => new { resources = McpToolCatalog.BuildResourceDefinitions() },
                "resources/read" => HandleResourceRead(paramsEl),
                "tools/call" => await DispatchToolCallAsync(paramsEl, cancellationToken).ConfigureAwait(false),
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

        string html = LoadMcpAppHtml();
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

    private string LoadMcpAppHtml()
    {
        string targetPath = ResolveMcpAppHtmlPath();
        DateTime writeUtc = File.GetLastWriteTimeUtc(targetPath);

        lock (_htmlCacheLock)
        {
            if (_cachedHtmlContent is not null &&
                string.Equals(_cachedHtmlPath, targetPath, StringComparison.OrdinalIgnoreCase) &&
                _cachedHtmlWriteUtc == writeUtc)
            {
                return _cachedHtmlContent;
            }
        }

        string html = File.ReadAllText(targetPath);
        lock (_htmlCacheLock)
        {
            _cachedHtmlPath = targetPath;
            _cachedHtmlWriteUtc = writeUtc;
            _cachedHtmlContent = html;
        }
        return html;
    }

    private static string ResolveMcpAppHtmlPath()
    {
        string? envOverride = Environment.GetEnvironmentVariable(ENV_APP_HTML_PATH);
        if (!string.IsNullOrWhiteSpace(envOverride) && File.Exists(envOverride))
        {
            return envOverride;
        }

        string outputPath = Path.Combine(AppContext.BaseDirectory, DEFAULT_APP_HTML_RELATIVE);
        if (File.Exists(outputPath))
        {
            return outputPath;
        }

        string cwdPath = Path.Combine(Directory.GetCurrentDirectory(), DEFAULT_APP_HTML_RELATIVE);
        if (File.Exists(cwdPath))
        {
            return cwdPath;
        }

        throw new FileNotFoundException($"未找到 MCP App 前端单文件：{outputPath}");
    }

    private async Task<object> DispatchToolCallAsync(JsonElement paramsEl, CancellationToken cancellationToken)
    {
        string toolName = McpJsonArgReader.GetString(paramsEl, "name") ?? throw new ArgumentException("缺少工具名 name。");
        JsonElement args = paramsEl.TryGetProperty("arguments", out JsonElement a) ? a : default;
        Stopwatch sw = Stopwatch.StartNew();

        try
        {
            object payload = toolName switch
            {
                "open_agent_board" => BuildBoardSnapshotPayload(default),
                "board_get_snapshot" => BuildBoardSnapshotPayload(args),
                "board_approve_plan" => await HandleApprovePlanAsync(args, cancellationToken).ConfigureAwait(false),
                "board_retry_task" => HandleRetryTask(args),
                "board_start_task_now" => _performanceHandler.HandleStartTaskNow(args),
                "board_requeue_task" => HandleRequeueTask(args),
                "board_update_runtime" => _collabHandler.HandleUpdateRuntime(args),
                "board_manage_worktrees" => await _collabHandler.HandleManageWorktreesAsync(args, cancellationToken).ConfigureAwait(false),
                "board_fast_forward_main" => await _performanceHandler.HandleFastForwardMainAsync(args, cancellationToken).ConfigureAwait(false),
                "board_manage_performance_plans" => await _performanceHandler.HandleManagePerformancePlansAsync(args, cancellationToken).ConfigureAwait(false),
                "board_manage_adapter" => await _adapterHandler.HandleManageAdapterAsync(args, cancellationToken).ConfigureAwait(false),
                "board_manage_antigravity" => await _adapterHandler.HandleManageAntigravityAsync(args, cancellationToken).ConfigureAwait(false),
                "board_list_tasks" => HandleListTasks(args),
                "board_get_task" => await HandleGetTaskAsync(args, cancellationToken).ConfigureAwait(false),
                "board_create_task" => HandleCreateTask(args),
                "board_create_task_batch" => HandleCreateTaskBatch(args),
                "board_attach_session" => await HandleAttachSessionAsync(args, cancellationToken).ConfigureAwait(false),
                "board_update_task" => HandleUpdateTask(args),
                "board_complete_task" => await HandleCompleteTaskAsync(args, cancellationToken).ConfigureAwait(false),
                "board_bind_wait_session" => HandleBindWaitSession(args),
                "board_switch_to_new_session" => HandleSwitchToNewSession(args),
                "board_publish_task" => HandlePublishTask(args),
                "board_cancel_task" => await HandleCancelTaskAsync(args, cancellationToken).ConfigureAwait(false),
                "board_submit_plan" => HandleSubmitPlan(args),
                "board_start_implementation" => await HandleStartImplementationAsync(args, cancellationToken).ConfigureAwait(false),
                "board_submit_for_merge" => await HandleSubmitForMergeAsync(args, cancellationToken).ConfigureAwait(false),
                "board_archive_task" => await HandleArchiveTaskAsync(args, cancellationToken).ConfigureAwait(false),
                "board_report_blocked" => HandleReportBlocked(args),
                "board_manage_tags" => _collabHandler.HandleManageTags(args),
                "board_list_models" => _collabHandler.HandleListModels(args),
                "board_wait_tasks" => _collabHandler.HandleWaitTasks(args),
                "board_inspect_task_commits" => await _collabHandler.HandleInspectTaskCommitsAsync(args, cancellationToken).ConfigureAwait(false),
                "board_send_message" => _collabHandler.HandleSendMessage(args),
                "board_list_messages" => _collabHandler.HandleListMessages(args),
                "board_manage_attachments" => _attachmentHandler.HandleManageAttachments(args),
                "board_force_wake" => _collabHandler.HandleForceWake(args),
                "board_get_timeline" => _collabHandler.HandleGetTimeline(args),
                "board_manage_schedules" => await _collabHandler.HandleManageSchedulesAsync(args, cancellationToken).ConfigureAwait(false),
                "board_run_tests" => await _testHandler.HandleRunTestsAsync(args, cancellationToken).ConfigureAwait(false),
                "board_get_test_queue" => _testHandler.HandleGetTestQueue(args),
                "board_get_logs" => HandleGetLogs(args),
                _ => throw new KeyNotFoundException($"未知工具：{toolName}")
            };

            sw.Stop();
            if (sw.ElapsedMilliseconds >= 1500)
            {
                _logger.LogWarning("MCP 工具 {ToolName} 执行较慢（耗时 {ElapsedMs}ms）", toolName, sw.ElapsedMilliseconds);
            }

            string textContent = string.Equals(toolName, "open_agent_board", StringComparison.Ordinal)
                ? BuildBoardSummaryText()
                : JsonSerializer.Serialize(payload, JsonOptions);

            return new
            {
                content = new[] { new { type = "text", text = textContent } },
                structuredContent = payload,
                isError = false
            };
        }
        catch (Exception ex)
        {
            sw.Stop();
            _logger.LogWarning(ex, "MCP 工具 {ToolName} 调用失败（耗时 {ElapsedMs}ms）：{Message}", toolName, sw.ElapsedMilliseconds, ex.Message);
            return new
            {
                content = new[] { new { type = "text", text = $"调用 {toolName} 失败：{ex.Message}" } },
                isError = true
            };
        }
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
        TaskFilterQuery? filter = ParseFilterFromArgs(args);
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
        bool launchNewSession = McpJsonArgReader.GetBool(args, "launchNewSession") ?? true;
        TaskItem updated = await _coordinator.StartImplementationAsync(taskId, launchNewSession, cancellationToken).ConfigureAwait(false);
        return new
        {
            updated.Id,
            status = updated.Status.ToString(),
            updated.BranchName,
            updated.WorktreePath,
            updated.SessionId
        };
    }

    private object HandleRetryTask(JsonElement args)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        TaskItem updated = _boardService.RetryTask(taskId);
        return new { updated.Id, status = updated.Status.ToString() };
    }

    private object HandleRequeueTask(JsonElement args)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        string? reason = McpJsonArgReader.GetString(args, "reason");
        TaskItem updated = _boardService.RequeueActiveOrStaleTask(taskId, reason);
        return new
        {
            updated.Id,
            status = updated.Status.ToString(),
            updated.SessionId,
            updated.SessionIds
        };
    }

    private object HandleListTasks(JsonElement args)
    {
        TaskFilterQuery filter = ParseFilterFromArgs(args) ?? new TaskFilterQuery();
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

    private async Task<object> HandleGetTaskAsync(JsonElement args, CancellationToken cancellationToken)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        string openHint = string.Empty;
        if (!string.IsNullOrWhiteSpace(detail.Task.SessionId))
        {
            try
            {
                openHint = _adapterRegistry.Resolve(detail.Task.AdapterName).BuildSessionOpenHint(detail.Task.SessionId);
            }
            catch
            {
                openHint = detail.Task.SessionId;
            }
        }

        var liveStatus = await _coordinator.TryGetLiveSessionStatusFastAsync(detail.Task, cancellationToken).ConfigureAwait(false);
        return new
        {
            detail,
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
        bool wakeExistingSession = McpJsonArgReader.GetBool(args, "wakeExistingSession") ?? false;

        if (!wakeExistingSession)
        {
            TaskItem registered = _boardService.RegisterSourceSessionForWrapUp(taskId, sessionId, sessionTitle);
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

        TaskItem updated = _boardService.BindWaitingSession(taskId, sessionId, sessionTitle);
        string dllPath = typeof(BoardMcpToolDispatcher).Assembly.Location.Replace('\\', '/');
        string serverUrl = Environment.GetEnvironmentVariable("AGENTBOARD_SERVER_URL")
            ?? $"http://{BoardCoreConsts.DEFAULT_HOST}:{BoardCoreConsts.DEFAULT_PORT}";
        string repoSuffix = string.IsNullOrWhiteSpace(_boardService.Config.RepositoryId)
            ? string.Empty
            : $" --repo-id {_boardService.Config.RepositoryId}";
        string waitCommand = $"dotnet \"{dllPath}\" --wait-task {updated.Id} --server-url {serverUrl}{repoSuffix}";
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
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        string? rawMode = McpJsonArgReader.GetString(args, "executionMode");
        Enum_ExecutionMode? parsedMode = !string.IsNullOrWhiteSpace(rawMode) && Enum.TryParse(rawMode, ignoreCase: true, out Enum_ExecutionMode m)
            ? m
            : null;

        UpdateTaskRequest request = new()
        {
            Title = McpJsonArgReader.GetString(args, "title"),
            Description = McpJsonArgReader.GetString(args, "description"),
            ParentTaskId = McpJsonArgReader.GetLong(args, "parentTaskId"),
            ClearParentTaskId = McpJsonArgReader.GetBool(args, "clearParentTaskId") ?? false,
            Priority = McpJsonArgReader.GetInt(args, "priority"),
            ExecutionMode = parsedMode,
            AutoMerge = McpJsonArgReader.GetBool(args, "autoMerge"),
            RequireWalkthrough = McpJsonArgReader.GetBool(args, "requireWalkthrough"),
            WalkthroughDocPath = McpJsonArgReader.GetString(args, "walkthroughDocPath"),
            ClearWalkthroughDocPath = McpJsonArgReader.GetBool(args, "clearWalkthroughDocPath") ?? false,
            PlanDocPath = McpJsonArgReader.GetString(args, "planDocPath"),
            AdapterName = McpJsonArgReader.GetString(args, "adapterName"),
            Model = McpJsonArgReader.GetString(args, "model"),
            VerifyPreset = McpJsonArgReader.GetString(args, "verifyPreset"),
            DependencyIds = McpJsonArgReader.HasProperty(args, "dependencyIds") ? McpJsonArgReader.GetLongList(args, "dependencyIds") : null,
            TagIds = McpJsonArgReader.HasProperty(args, "tagIds") ? McpJsonArgReader.GetLongList(args, "tagIds") : null,
            AttachmentIds = McpJsonArgReader.HasProperty(args, "attachmentIds") ? McpJsonArgReader.GetStringList(args, "attachmentIds") : null,
            AddAttachmentPaths = McpJsonArgReader.HasProperty(args, "addAttachmentPaths") ? McpJsonArgReader.GetStringList(args, "addAttachmentPaths") : null,
            RemoveAttachmentIds = McpJsonArgReader.HasProperty(args, "removeAttachmentIds") ? McpJsonArgReader.GetStringList(args, "removeAttachmentIds") : null,
            ContextRefs = McpJsonArgReader.HasProperty(args, "contextRefs") ? McpJsonArgReader.GetStringList(args, "contextRefs") : null,
            ExcludedScopes = McpJsonArgReader.HasProperty(args, "excludedScopes") ? McpJsonArgReader.GetStringList(args, "excludedScopes") : null,
            SharedContextContent = McpJsonArgReader.GetString(args, "sharedContextContent")
        };

        TaskItem updated = _boardService.UpdateTask(taskId, request);
        return new
        {
            updated.Id,
            updated.ParentTaskId,
            updated.Title,
            status = updated.Status.ToString(),
            updated.Priority,
            updated.Model,
            updated.AutoMerge,
            updated.RequireWalkthrough,
            updated.WalkthroughDocPath,
            updated.PlanDocPath,
            updated.TagIds,
            updated.DependencyIds,
            updated.ContextRefs,
            updated.ExcludedScopes
        };
    }

    private async Task<object> HandleCompleteTaskAsync(JsonElement args, CancellationToken cancellationToken)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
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

    private object HandleCreateTask(JsonElement args)
    {
        CreateTaskRequest request = new()
        {
            Title = McpJsonArgReader.RequireString(args, "title"),
            Description = McpJsonArgReader.GetString(args, "description") ?? string.Empty,
            ParentTaskId = McpJsonArgReader.GetLong(args, "parentTaskId"),
            Priority = McpJsonArgReader.GetInt(args, "priority") ?? BoardCoreConsts.DEFAULT_PRIORITY,
            ExecutionMode = McpJsonArgReader.ParseEnum(McpJsonArgReader.GetString(args, "executionMode"), Enum_ExecutionMode.AutoImplement),
            AutoMerge = McpJsonArgReader.GetBool(args, "autoMerge"),
            RequireWalkthrough = McpJsonArgReader.GetBool(args, "requireWalkthrough"),
            DependencyIds = McpJsonArgReader.GetLongList(args, "dependencyIds"),
            TagIds = McpJsonArgReader.GetLongList(args, "tagIds"),
            AttachmentIds = McpJsonArgReader.GetStringList(args, "attachmentIds"),
            AttachmentPaths = McpJsonArgReader.GetStringList(args, "attachmentPaths"),
            ContextRefs = McpJsonArgReader.GetStringList(args, "contextRefs"),
            ExcludedScopes = McpJsonArgReader.GetStringList(args, "excludedScopes"),
            SharedContextContent = McpJsonArgReader.GetString(args, "sharedContextContent"),
            PublishImmediately = McpJsonArgReader.GetBool(args, "publishImmediately") ?? false,
            AdapterName = McpJsonArgReader.GetString(args, "adapterName"),
            Model = McpJsonArgReader.GetString(args, "model"),
            VerifyPreset = McpJsonArgReader.GetString(args, "verifyPreset")
        };

        TaskItem created = _boardService.CreateTask(request);
        return new
        {
            created.Id,
            created.ParentTaskId,
            created.Title,
            status = created.Status.ToString(),
            executionMode = created.ExecutionMode.ToString(),
            created.AutoMerge,
            created.RequireWalkthrough,
            storageDirPath = _boardService.Storage.GetTaskStorageDir(created.Id, createIfMissing: false),
            created.Model,
            created.VerifyPreset,
            created.Priority,
            created.TagIds,
            created.DependencyIds,
            created.ContextRefs,
            created.ExcludedScopes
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
                ExecutionMode = McpJsonArgReader.ParseEnum(McpJsonArgReader.GetString(itemEl, "executionMode"), Enum_ExecutionMode.AutoImplement),
                AutoMerge = McpJsonArgReader.GetBool(itemEl, "autoMerge"),
                RequireWalkthrough = McpJsonArgReader.GetBool(itemEl, "requireWalkthrough"),
                ExistingDependencyIds = McpJsonArgReader.GetLongList(itemEl, "existingDependencyIds"),
                DependsOnTempKeys = McpJsonArgReader.GetStringList(itemEl, "dependsOnTempKeys"),
                TagIds = McpJsonArgReader.GetLongList(itemEl, "tagIds"),
                AttachmentIds = McpJsonArgReader.GetStringList(itemEl, "attachmentIds"),
                AttachmentPaths = McpJsonArgReader.GetStringList(itemEl, "attachmentPaths"),
                ContextRefs = McpJsonArgReader.GetStringList(itemEl, "contextRefs"),
                ExcludedScopes = McpJsonArgReader.GetStringList(itemEl, "excludedScopes"),
                SharedContextContent = McpJsonArgReader.GetString(itemEl, "sharedContextContent"),
                PublishImmediately = McpJsonArgReader.GetBool(itemEl, "publishImmediately") ?? false,
                AdapterName = McpJsonArgReader.GetString(itemEl, "adapterName"),
                Model = McpJsonArgReader.GetString(itemEl, "model"),
                VerifyPreset = McpJsonArgReader.GetString(itemEl, "verifyPreset")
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
                item.AutoMerge,
                item.RequireWalkthrough,
                storageDirPath = _boardService.Storage.GetTaskStorageDir(item.Id, createIfMissing: false),
                item.Priority,
                item.TagIds,
                item.DependencyIds,
                item.ContextRefs,
                item.ExcludedScopes
            }).ToList()
        };
    }

    private object HandlePublishTask(JsonElement args)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        TaskItem published = _boardService.PublishTask(taskId);
        return new { published.Id, status = published.Status.ToString() };
    }

    private async Task<object> HandleCancelTaskAsync(JsonElement args, CancellationToken cancellationToken)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        Enum_CancelCascadePolicy policy = McpJsonArgReader.ParseEnum(McpJsonArgReader.GetString(args, "cascadePolicy"), Enum_CancelCascadePolicy.KeepDependentsBlocked);
        bool cleanupWorktree = McpJsonArgReader.GetBool(args, "cleanupWorktree") ?? false;
        string? reason = McpJsonArgReader.GetString(args, "reason");

        IReadOnlyList<TaskItem> cancelled = await _coordinator.CancelTaskAsync(taskId, policy, cleanupWorktree, reason, cancellationToken).ConfigureAwait(false);
        return new { cancelledIds = cancelled.Select(item => item.Id).ToList() };
    }

    private object HandleSubmitPlan(JsonElement args)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        string summary = McpJsonArgReader.RequireString(args, "summary");
        string? planDocPath = McpJsonArgReader.GetString(args, "planDocPath");
        string? planContent = McpJsonArgReader.GetString(args, "planContent");
        TaskItem updated = _boardService.MarkPlanSubmitted(taskId, summary, planDocPath, planContent);
        IReadOnlyList<TaskMessage> unread = _messageService?.GetMessages(taskId, unreadOnly: true) ?? [];
        return new { updated.Id, status = updated.Status.ToString(), updated.PlanDocPath, unreadMessages = unread };
    }

    private async Task<object> HandleStartImplementationAsync(JsonElement args, CancellationToken cancellationToken)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        TaskItem updated = await _coordinator.StartImplementationAsync(taskId, launchNewSession: false, cancellationToken).ConfigureAwait(false);
        IReadOnlyList<TaskMessage> unread = _messageService?.GetMessages(taskId, unreadOnly: true) ?? [];
        HarnessPromptProfile implProfile = _promptProfileResolver.ResolveForAdapter(updated.AdapterName);
        string walkthroughNote = updated.RequireWalkthrough
            ? "（本工单要求提交 Walkthrough：提交合并前请将 walkthrough.md 写入工单存储空间并登记）"
            : string.Empty;
        string implInstruction = _boardService.Config.RequireWaitMergeAfterSubmit
            ? $"请仅在 {updated.WorktreePath}（分支 {updated.BranchName}）内完成开发与 git commit，随后调用 board_submit_for_merge(taskId={updated.Id}, summary=...)，拿到返回的 waitMergeCommand 后请{implProfile.WaitCommandGuidance}以等待合入结果或冲突修复通知。{walkthroughNote}"
            : $"请仅在 {updated.WorktreePath}（分支 {updated.BranchName}）内完成开发与 git commit，随后调用 board_submit_for_merge(taskId={updated.Id}, summary=...) 送入串行合并队列即可结束本轮（无需常驻等待合入，如遇冲突或验证失败看板会自动拉起轻量化修复会话并记录在同一工单下）。{walkthroughNote}";

        return new
        {
            updated.Id,
            status = updated.Status.ToString(),
            updated.BranchName,
            updated.WorktreePath,
            unreadMessages = unread,
            instruction = implInstruction
        };
    }

    private async Task<object> HandleSubmitForMergeAsync(JsonElement args, CancellationToken cancellationToken)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        string summary = McpJsonArgReader.GetString(args, "summary") ?? string.Empty;
        bool ackMessages = McpJsonArgReader.GetBool(args, "acknowledgeMessages") ?? false;
        bool skipTestCheck = McpJsonArgReader.GetBool(args, "skipTestCheck") ?? false;
        string? walkthroughDocPath = McpJsonArgReader.GetString(args, "walkthroughDocPath");
        string? walkthroughContent = McpJsonArgReader.GetString(args, "walkthroughContent");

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
                    message = "检测到发给本工单的未确认紧急指令，已暂缓提交。请先阅读上述指令并确认是否需要调整；确认无误后带 acknowledgeMessages=true 再次调用 board_submit_for_merge。"
                };
            }

            if (ackMessages)
            {
                _messageService.AcknowledgeMessages(taskId);
            }
        }

        if (!skipTestCheck && _testQueueService is not null && _boardService.Config.RequireTestBeforeSubmit)
        {
            TaskDetailSnapshot? detail = _boardService.GetTaskDetail(taskId);
            if (detail is not null)
            {
                SubmitTestVerificationCheckResult verifyCheck = await _testQueueService
                    .CheckTaskVerifiedForSubmitAsync(detail.Task, cancellationToken)
                    .ConfigureAwait(false);
                if (!verifyCheck.IsAllowed)
                {
                    return new
                    {
                        id = taskId,
                        blockedByMissingTestVerification = true,
                        headTreeHash = verifyCheck.HeadTreeHash,
                        recommendedPreset = verifyCheck.RecommendedPreset,
                        message = verifyCheck.BlockReason
                    };
                }
            }
        }

        TaskItem updated = await _coordinator.SubmitTaskDeliverableAsync(
            taskId,
            summary,
            cancellationToken,
            walkthroughDocPath,
            walkthroughContent).ConfigureAwait(false);
        string? waitMergeCommand = null;
        string? instruction = null;
        if (updated.AutoMerge && updated.Status == Enum_TaskStatus.MergeQueued)
        {
            if (_boardService.Config.RequireWaitMergeAfterSubmit)
            {
                string dllPath = typeof(BoardMcpToolDispatcher).Assembly.Location.Replace('\\', '/');
                string serverUrl = Environment.GetEnvironmentVariable("AGENTBOARD_SERVER_URL")
                    ?? $"http://{BoardCoreConsts.DEFAULT_HOST}:{BoardCoreConsts.DEFAULT_PORT}";
                string repoSuffix = string.IsNullOrWhiteSpace(_boardService.Config.RepositoryId)
                    ? string.Empty
                    : $" --repo-id {_boardService.Config.RepositoryId}";
                waitMergeCommand = $"dotnet \"{dllPath}\" --wait-merge {updated.Id} --server-url {serverUrl}{repoSuffix}";
                HarnessPromptProfile mergeProfile = _promptProfileResolver.ResolveForAdapter(updated.AdapterName);
                instruction = AdapterPromptProfileResolver.BuildWaitCommandInstruction(
                    mergeProfile,
                    "waitMergeCommand",
                    "等待合入通知。");
            }
            else
            {
                instruction = "已成功送入串行合并与验证队列。请直接简明向用户汇报本次提交并结束本轮，无需运行后台等待命令；合入成功后看板会自动标记全部关联会话，若遇到合并冲突或验证失败将自动拉起轻量化修复会话处理（新旧会话均记录在本工单下，归档时一起归档）。";
            }
        }

        string msg = updated.AutoMerge
            ? (_boardService.Config.RequireWaitMergeAfterSubmit
                ? "已进入串行合并与验证队列，请执行 waitMergeCommand 等待合入通知后再结束任务。"
                : "已进入串行合并与验证队列，可直接结束本会话；若合入失败看板将自动拉起轻量化修复会话处理。")
            : $"已完成分支交付（{updated.BranchName} @ {updated.DeliveredBranchHash}），分支与 Worktree 已保留供母单或人工验收。";
        return new
        {
            updated.Id,
            status = updated.Status.ToString(),
            updated.AutoMerge,
            updated.BranchName,
            updated.DeliveredBranchHash,
            waitMergeCommand,
            instruction,
            message = msg
        };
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

    private object HandleReportBlocked(JsonElement args)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        string reason = McpJsonArgReader.RequireString(args, "reason");
        TaskItem updated = _boardService.MarkBlockedOrFailed(taskId, reason, isBlockedReport: true);
        return new { updated.Id, status = updated.Status.ToString(), updated.LastError };
    }

    private static TaskFilterQuery? ParseFilterFromArgs(JsonElement args)
    {
        if (args.ValueKind != JsonValueKind.Object)
        {
            return null;
        }

        TaskFilterQuery filter = new()
        {
            ActiveOnly = McpJsonArgReader.GetBool(args, "activeOnly") ?? false,
            FromUtc = McpJsonArgReader.GetDateTimeOffset(args, "fromUtc"),
            ToUtc = McpJsonArgReader.GetDateTimeOffset(args, "toUtc"),
            FilterTerminalOnly = McpJsonArgReader.GetBool(args, "filterTerminalOnly") ?? true,
            SearchText = McpJsonArgReader.GetString(args, "search"),
            IncludeChildTags = McpJsonArgReader.GetBool(args, "includeChildTags") ?? true,
            ParentTaskId = McpJsonArgReader.GetLong(args, "parentTaskId"),
            IncludeArchived = McpJsonArgReader.GetBool(args, "includeArchived") ?? false,
            ArchivedOnly = McpJsonArgReader.GetBool(args, "archivedOnly") ?? false,
            Limit = McpJsonArgReader.GetInt(args, "limit"),
            Offset = McpJsonArgReader.GetInt(args, "offset")
        };

        string? rawStatus = McpJsonArgReader.GetString(args, "status");
        if (!string.IsNullOrWhiteSpace(rawStatus) && Enum.TryParse(rawStatus, ignoreCase: true, out Enum_TaskStatus parsedStatus))
        {
            filter.Status = parsedStatus;
        }

        List<long> tagIds = McpJsonArgReader.GetLongList(args, "tagIds");
        if (tagIds.Count > 0)
        {
            filter.TagIds = tagIds;
        }

        return filter;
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
