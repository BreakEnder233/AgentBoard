using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Server.Constants;
using AgentBoard.Server.Services;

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
    private readonly Lock _htmlCacheLock = new();
    private string? _cachedHtmlPath;
    private DateTime _cachedHtmlWriteUtc;
    private string? _cachedHtmlContent;

    public BoardMcpToolDispatcher(
        TaskBoardService boardService,
        TaskExecutionCoordinator coordinator,
        HarnessAdapterRegistry adapterRegistry,
        SessionWakeHub wakeHub)
    {
        _boardService = boardService;
        _coordinator = coordinator;
        _adapterRegistry = adapterRegistry;
        _wakeHub = wakeHub;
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
        string uri = RequireString(paramsEl, "uri");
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
        string toolName = GetString(paramsEl, "name") ?? throw new ArgumentException("缺少工具名 name。");
        JsonElement args = paramsEl.TryGetProperty("arguments", out JsonElement a) ? a : default;

        try
        {
            object payload = toolName switch
            {
                "open_agent_board" or "board_get_snapshot" => BuildBoardSnapshotPayload(),
                "board_approve_plan" => await HandleApprovePlanAsync(args, cancellationToken).ConfigureAwait(false),
                "board_retry_task" => HandleRetryTask(args),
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
                "board_submit_for_merge" => HandleSubmitForMerge(args),
                "board_report_blocked" => HandleReportBlocked(args),
                _ => throw new KeyNotFoundException($"未知工具：{toolName}")
            };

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
            return new
            {
                content = new[] { new { type = "text", text = $"调用 {toolName} 失败：{ex.Message}" } },
                isError = true
            };
        }
    }

    private object BuildBoardSnapshotPayload()
    {
        BoardSnapshot snapshot = _boardService.GetBoardSnapshot();
        var adapters = _adapterRegistry.GetAll().Select(adapter => new
        {
            name = adapter.Name,
            isAvailable = adapter.IsAvailable,
            statusSummary = adapter.StatusSummary
        }).ToList();

        return new
        {
            snapshot,
            adapters,
            connectedWaiterTaskIds = _wakeHub.GetConnectedTaskIds().ToList(),
            config = new
            {
                _boardService.Config.DefaultAdapter,
                _boardService.Config.DefaultModel,
                _boardService.Config.AutoMergeByDefault,
                _boardService.Config.AutoPush,
                verifyPresets = _boardService.Config.VerifyPresets.Keys.ToList()
            }
        };
    }

    private string BuildBoardSummaryText()
    {
        BoardSnapshot snapshot = _boardService.GetBoardSnapshot();
        int total = snapshot.Tasks.Count;
        int planReady = snapshot.Tasks.Count(t => t.Status == Enum_TaskStatus.PlanReady);
        int done = snapshot.Tasks.Count(t => t.Status == Enum_TaskStatus.Done);
        return $"已打开 {snapshot.RepositoryName}（{snapshot.BaseBranch}）任务看板：共 {total} 条工单，运行槽 {snapshot.ActiveSlotCount}/{snapshot.MaxConcurrency}，待批方案 {planReady} 条，已完成 {done} 条。";
    }

    private async Task<object> HandleApprovePlanAsync(JsonElement args, CancellationToken cancellationToken)
    {
        long taskId = RequireLong(args, "taskId");
        bool launchNewSession = GetBool(args, "launchNewSession") ?? true;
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
        long taskId = RequireLong(args, "taskId");
        TaskItem updated = _boardService.RetryTask(taskId);
        return new { updated.Id, status = updated.Status.ToString() };
    }

    private object HandleListTasks(JsonElement args)
    {
        string? rawStatus = GetString(args, "status");
        Enum_TaskStatus? filter = null;
        if (!string.IsNullOrWhiteSpace(rawStatus) && Enum.TryParse(rawStatus, ignoreCase: true, out Enum_TaskStatus parsed))
        {
            filter = parsed;
        }

        IReadOnlyList<TaskItem> tasks = _boardService.ListTasks(filter);
        return new
        {
            count = tasks.Count,
            tasks = tasks.Select(item => new
            {
                item.Id,
                item.Title,
                status = item.Status.ToString(),
                executionMode = item.ExecutionMode.ToString(),
                item.Priority,
                item.DependencyIds,
                item.SessionId,
                item.MergedCommitHash
            }).ToList()
        };
    }

    private async Task<object> HandleGetTaskAsync(JsonElement args, CancellationToken cancellationToken)
    {
        long taskId = RequireLong(args, "taskId");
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

        var liveStatus = await _coordinator.TryGetLiveSessionStatusAsync(detail.Task, cancellationToken).ConfigureAwait(false);
        return new
        {
            detail,
            sessionOpenHint = openHint,
            liveSessionState = liveStatus?.RunState.ToString(),
            waiterConnected = _wakeHub.HasActiveWaiter(taskId)
        };
    }

    private object HandleBindWaitSession(JsonElement args)
    {
        long taskId = RequireLong(args, "taskId");
        string sessionId = RequireString(args, "sessionId");
        string? sessionTitle = GetString(args, "sessionTitle");

        TaskItem updated = _boardService.BindWaitingSession(taskId, sessionId, sessionTitle);
        string dllPath = typeof(BoardMcpToolDispatcher).Assembly.Location.Replace('\\', '/');
        string serverUrl = $"http://{BoardCoreConsts.DEFAULT_HOST}:{BoardCoreConsts.DEFAULT_PORT}";
        string waitCommand = $"dotnet \"{dllPath}\" --wait-task {updated.Id} --server-url {serverUrl}";

        return new
        {
            updated.Id,
            status = updated.Status.ToString(),
            dispatchMode = updated.DispatchMode.ToString(),
            updated.SessionId,
            waitCommand,
            instruction = "请在当前会话中以非守护后台命令运行 waitCommand（例如 run_command 且 WaitMsBeforeAsync=500、IsDaemon=false），然后结束本轮等待。前置任务完成后后台命令会自动退出并唤醒当前会话。"
        };
    }

    private object HandleSwitchToNewSession(JsonElement args)
    {
        long taskId = RequireLong(args, "taskId");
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
            SessionId = RequireString(args, "sessionId"),
            Title = GetString(args, "title"),
            Description = GetString(args, "description") ?? string.Empty,
            Priority = GetInt(args, "priority") ?? BoardCoreConsts.DEFAULT_PRIORITY,
            AdapterName = GetString(args, "adapterName"),
            AutoCompleteOnIdlePush = GetBool(args, "autoCompleteOnIdlePush") ?? false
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
        long taskId = RequireLong(args, "taskId");
        string? rawMode = GetString(args, "executionMode");
        Enum_ExecutionMode? parsedMode = !string.IsNullOrWhiteSpace(rawMode) && Enum.TryParse(rawMode, ignoreCase: true, out Enum_ExecutionMode m)
            ? m
            : null;

        bool hasDependencyIds = args.ValueKind == JsonValueKind.Object && args.TryGetProperty("dependencyIds", out _);
        UpdateTaskRequest request = new()
        {
            Title = GetString(args, "title"),
            Description = GetString(args, "description"),
            Priority = GetInt(args, "priority"),
            ExecutionMode = parsedMode,
            DependencyIds = hasDependencyIds ? GetLongList(args, "dependencyIds") : null
        };

        TaskItem updated = _boardService.UpdateTask(taskId, request);
        return new
        {
            updated.Id,
            updated.Title,
            status = updated.Status.ToString(),
            updated.Priority,
            updated.DependencyIds
        };
    }

    private async Task<object> HandleCompleteTaskAsync(JsonElement args, CancellationToken cancellationToken)
    {
        long taskId = RequireLong(args, "taskId");
        string? commitHash = GetString(args, "commitHash");
        string? summary = GetString(args, "summary");

        TaskItem updated = await _coordinator.CompleteTaskManuallyAsync(
            taskId,
            commitHash,
            summary,
            autoDetected: false,
            cancellationToken).ConfigureAwait(false);

        return new
        {
            updated.Id,
            status = updated.Status.ToString(),
            updated.MergedCommitHash,
            message = "工单已标记为已完成，所有符合条件的下游工单已自动解锁。"
        };
    }

    private object HandleCreateTask(JsonElement args)
    {
        CreateTaskRequest request = new()
        {
            Title = RequireString(args, "title"),
            Description = GetString(args, "description") ?? string.Empty,
            Priority = GetInt(args, "priority") ?? BoardCoreConsts.DEFAULT_PRIORITY,
            ExecutionMode = ParseEnum(GetString(args, "executionMode"), Enum_ExecutionMode.AutoImplement),
            DependencyIds = GetLongList(args, "dependencyIds"),
            PublishImmediately = GetBool(args, "publishImmediately") ?? false,
            AdapterName = GetString(args, "adapterName"),
            Model = GetString(args, "model"),
            VerifyPreset = GetString(args, "verifyPreset")
        };

        TaskItem created = _boardService.CreateTask(request);
        return new
        {
            created.Id,
            created.Title,
            status = created.Status.ToString(),
            executionMode = created.ExecutionMode.ToString(),
            created.Priority,
            created.DependencyIds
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
                TempKey = RequireString(itemEl, "tempKey"),
                Title = RequireString(itemEl, "title"),
                Description = GetString(itemEl, "description") ?? string.Empty,
                Priority = GetInt(itemEl, "priority") ?? BoardCoreConsts.DEFAULT_PRIORITY,
                ExecutionMode = ParseEnum(GetString(itemEl, "executionMode"), Enum_ExecutionMode.AutoImplement),
                ExistingDependencyIds = GetLongList(itemEl, "existingDependencyIds"),
                DependsOnTempKeys = GetStringList(itemEl, "dependsOnTempKeys"),
                PublishImmediately = GetBool(itemEl, "publishImmediately") ?? false,
                AdapterName = GetString(itemEl, "adapterName"),
                Model = GetString(itemEl, "model"),
                VerifyPreset = GetString(itemEl, "verifyPreset")
            });
        }

        IReadOnlyList<TaskItem> created = _boardService.CreateTaskBatch(specs);
        return new
        {
            count = created.Count,
            tasks = created.Select(item => new
            {
                item.Id,
                item.Title,
                status = item.Status.ToString(),
                executionMode = item.ExecutionMode.ToString(),
                item.Priority,
                item.DependencyIds
            }).ToList()
        };
    }

    private object HandlePublishTask(JsonElement args)
    {
        long taskId = RequireLong(args, "taskId");
        TaskItem published = _boardService.PublishTask(taskId);
        return new { published.Id, status = published.Status.ToString() };
    }

    private async Task<object> HandleCancelTaskAsync(JsonElement args, CancellationToken cancellationToken)
    {
        long taskId = RequireLong(args, "taskId");
        Enum_CancelCascadePolicy policy = ParseEnum(GetString(args, "cascadePolicy"), Enum_CancelCascadePolicy.KeepDependentsBlocked);
        bool cleanupWorktree = GetBool(args, "cleanupWorktree") ?? false;
        string? reason = GetString(args, "reason");

        IReadOnlyList<TaskItem> cancelled = await _coordinator.CancelTaskAsync(taskId, policy, cleanupWorktree, reason, cancellationToken).ConfigureAwait(false);
        return new
        {
            cancelledIds = cancelled.Select(item => item.Id).ToList()
        };
    }

    private object HandleSubmitPlan(JsonElement args)
    {
        long taskId = RequireLong(args, "taskId");
        string summary = RequireString(args, "summary");
        string? planDocPath = GetString(args, "planDocPath");
        TaskItem updated = _boardService.MarkPlanSubmitted(taskId, summary, planDocPath);
        return new { updated.Id, status = updated.Status.ToString(), updated.PlanDocPath };
    }

    private async Task<object> HandleStartImplementationAsync(JsonElement args, CancellationToken cancellationToken)
    {
        long taskId = RequireLong(args, "taskId");
        TaskItem updated = await _coordinator.StartImplementationAsync(taskId, launchNewSession: false, cancellationToken).ConfigureAwait(false);
        return new
        {
            updated.Id,
            status = updated.Status.ToString(),
            updated.BranchName,
            updated.WorktreePath,
            instruction = $"请仅在 {updated.WorktreePath}（分支 {updated.BranchName}）内完成开发与 git commit，随后调用 board_submit_for_merge(taskId={updated.Id}, summary=...)。"
        };
    }

    private object HandleSubmitForMerge(JsonElement args)
    {
        long taskId = RequireLong(args, "taskId");
        string summary = GetString(args, "summary") ?? string.Empty;
        TaskItem updated = _boardService.MarkSubmittedForMerge(taskId, summary);
        return new
        {
            updated.Id,
            status = updated.Status.ToString(),
            message = "已进入串行合并与验证队列，无需手动合并或推送。"
        };
    }

    private object HandleReportBlocked(JsonElement args)
    {
        long taskId = RequireLong(args, "taskId");
        string reason = RequireString(args, "reason");
        TaskItem updated = _boardService.MarkBlockedOrFailed(taskId, reason, isBlockedReport: true);
        return new { updated.Id, status = updated.Status.ToString(), updated.LastError };
    }

    private static string SerializeResult(JsonElement idElement, object? result)
    {
        object idValue = ExtractIdValue(idElement);
        return JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = idValue,
            result
        }, JsonOptions);
    }

    private static string SerializeError(JsonElement? idElement, int code, string message)
    {
        object? idValue = idElement.HasValue ? ExtractIdValue(idElement.Value) : null;
        return JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = idValue,
            error = new { code, message }
        }, JsonOptions);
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

    private static string? GetString(JsonElement element, string propertyName)
    {
        if (element.ValueKind != JsonValueKind.Object || !element.TryGetProperty(propertyName, out JsonElement prop))
        {
            return null;
        }

        return prop.ValueKind == JsonValueKind.String ? prop.GetString() : null;
    }

    private static string RequireString(JsonElement element, string propertyName)
    {
        string? value = GetString(element, propertyName);
        if (string.IsNullOrWhiteSpace(value))
        {
            throw new ArgumentException($"缺少必填字符串参数：{propertyName}");
        }
        return value;
    }

    private static long RequireLong(JsonElement element, string propertyName)
    {
        if (element.ValueKind == JsonValueKind.Object &&
            element.TryGetProperty(propertyName, out JsonElement prop) &&
            prop.ValueKind == JsonValueKind.Number &&
            prop.TryGetInt64(out long value))
        {
            return value;
        }

        throw new ArgumentException($"缺少必填整数参数：{propertyName}");
    }

    private static int? GetInt(JsonElement element, string propertyName)
    {
        if (element.ValueKind == JsonValueKind.Object &&
            element.TryGetProperty(propertyName, out JsonElement prop) &&
            prop.ValueKind == JsonValueKind.Number &&
            prop.TryGetInt32(out int value))
        {
            return value;
        }

        return null;
    }

    private static bool? GetBool(JsonElement element, string propertyName)
    {
        if (element.ValueKind == JsonValueKind.Object &&
            element.TryGetProperty(propertyName, out JsonElement prop) &&
            prop.ValueKind is JsonValueKind.True or JsonValueKind.False)
        {
            return prop.GetBoolean();
        }

        return null;
    }

    private static List<long> GetLongList(JsonElement element, string propertyName)
    {
        List<long> list = [];
        if (element.ValueKind == JsonValueKind.Object &&
            element.TryGetProperty(propertyName, out JsonElement prop) &&
            prop.ValueKind == JsonValueKind.Array)
        {
            foreach (JsonElement item in prop.EnumerateArray())
            {
                if (item.ValueKind == JsonValueKind.Number && item.TryGetInt64(out long id))
                {
                    list.Add(id);
                }
            }
        }
        return list;
    }

    private static List<string> GetStringList(JsonElement element, string propertyName)
    {
        List<string> list = [];
        if (element.ValueKind == JsonValueKind.Object &&
            element.TryGetProperty(propertyName, out JsonElement prop) &&
            prop.ValueKind == JsonValueKind.Array)
        {
            foreach (JsonElement item in prop.EnumerateArray())
            {
                if (item.ValueKind == JsonValueKind.String)
                {
                    string? text = item.GetString();
                    if (!string.IsNullOrWhiteSpace(text))
                    {
                        list.Add(text);
                    }
                }
            }
        }
        return list;
    }

    private static TEnum ParseEnum<TEnum>(string? raw, TEnum fallback) where TEnum : struct, Enum
    {
        if (!string.IsNullOrWhiteSpace(raw) && Enum.TryParse(raw, ignoreCase: true, out TEnum parsed))
        {
            return parsed;
        }
        return fallback;
    }
}
