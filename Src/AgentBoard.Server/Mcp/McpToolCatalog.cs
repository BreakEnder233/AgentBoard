using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using AgentBoard.Adapters.Constants;
using AgentBoard.Protocol;
using AgentBoard.Server.Constants;

namespace AgentBoard.Server.Mcp;

public enum McpExposureMode
{
    UiOnly,
    Full
}

public sealed class McpToolSpec
{
    public required string Name { get; init; }
    public required bool IsAppOnly { get; init; }
    public required bool IsGlobalOnly { get; init; }
    public required bool IsEager { get; init; }
    public required bool IsWorker { get; init; }
    public required int SchemaBytes { get; init; }
    public required JsonElement Definition { get; init; }
}

public sealed record McpTieredSchemaBudgetSnapshot(
    int TotalToolCount,
    int ModelVisibleToolCount,
    int AppOnlyToolCount,
    int EagerToolCount,
    int WorkerToolCount,
    int MaxSingleToolBytes,
    string LargestToolName,
    int EagerSchemaBytes,
    int ModelVisibleSchemaBytes,
    int TotalSchemaBytes);

public static class McpToolCatalog
{
    public const string OPEN_BOARD_TOOL_NAME = "open_agent_board";
    public const string UI_CALL_TOOL_NAME = "board_ui_call";
    public const string WORKFLOW_APPROVAL_TOOL_NAME = "board_workflow_approval";

    public const int MAX_SINGLE_TOOL_SCHEMA_BYTES = 2_200;
    public const int MAX_EAGER_TOOLS_SCHEMA_BYTES = 15_000;
    public const int MAX_MODEL_VISIBLE_TOOLS_SCHEMA_BYTES = 24_000;
    public const int MAX_TOTAL_TOOLS_SCHEMA_BYTES = 28_000;

    /// <summary>
    /// Worker 角色在 board_manage_governance 下允许执行的 4 个治理动作（只读/自查/申请扩范围/记录评审）。
    /// </summary>
    public static IReadOnlySet<string> WorkerAllowedGovernanceActions { get; } = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
    {
        "get",
        "check_scope",
        "request_expand",
        "record_review"
    };

    /// <summary>
    /// board_ui_call 静态 41 工具白名单（精确覆盖 McpAppUi 前端调用集合；显式排除 board_ui_call 防递归、排除 open_agent_board 与纯 AI 工具）。
    /// </summary>
    public static IReadOnlySet<string> UiAllowedToolNames { get; } = new HashSet<string>(StringComparer.Ordinal)
    {
        "board_approve_plan",
        "board_archive_task",
        "board_attach_session",
        "board_cancel_task",
        "board_complete_task",
        "board_create_task",
        "board_fast_forward_main",
        "board_force_wake",
        "board_get_logs",
        "board_get_snapshot",
        "board_get_task",
        "board_get_test_queue",
        "board_get_timeline",
        "board_inspect_task_commits",
        "board_list_messages",
        "board_list_models",
        "board_list_tasks",
        "board_manage_adapter",
        "board_manage_antigravity",
        "board_manage_attachments",
        "board_manage_checkpoints",
        "board_manage_extensions",
        "board_manage_governance",
        "board_manage_performance_plans",
        "board_manage_repositories",
        "board_manage_schedules",
        "board_manage_system",
        "board_manage_tags",
        "board_manage_update",
        "board_manage_workflows",
        "board_manage_worktrees",
        "board_publish_task",
        "board_requeue_task",
        "board_retry_task",
        "board_send_message",
        "board_start_task_now",
        "board_submit_for_merge",
        "board_switch_to_new_session",
        "board_update_runtime",
        "board_update_task",
        "board_workflow_approval",
        "board_workflow_run"
    };

    private static readonly HashSet<string> OrchestratorAdditionalTools = new(StringComparer.Ordinal)
    {
        "board_list_tasks",
        "board_create_task",
        "board_create_task_batch",
        "board_attach_session",
        "board_update_task",
        "board_bind_wait_session",
        "board_switch_to_new_session",
        "board_publish_task",
        "board_cancel_task",
        "board_submit_plan",
        "board_start_implementation",
        "board_archive_task",
        "board_inspect_task_commits",
        "board_manage_workflows",
        "board_manage_extensions",
        "board_search_knowledge"
    };

    private static readonly HashSet<string> GlobalOnlyTools = new(StringComparer.Ordinal)
    {
        "board_manage_repositories",
        "board_manage_adapter",
        "board_manage_antigravity",
        "board_manage_performance_plans",
        "board_manage_update",
        "board_manage_system"
    };

    private static readonly HashSet<string> EagerModelVisibleTools = new(StringComparer.Ordinal)
    {
        "open_agent_board",
        "board_list_tasks",
        "board_get_task",
        "board_get_progress",
        "board_create_task",
        "board_create_task_batch",
        "board_update_task",
        "board_publish_task",
        "board_submit_plan",
        "board_start_implementation",
        "board_run_tests",
        "board_manage_governance",
        "board_submit_for_merge",
        "board_complete_task",
        "board_wait_tasks",
        "board_send_message",
        "board_list_messages",
        "board_manage_attachments",
        "board_report_blocked",
        "board_workflow_run"
    };

    private static readonly HashSet<string> WorkerProfileTools = new(StringComparer.Ordinal)
    {
        "board_get_task",
        "board_get_progress",
        "board_run_tests",
        "board_manage_governance",
        "board_manage_checkpoints",
        "board_submit_for_merge",
        "board_complete_task",
        "board_wait_tasks",
        "board_send_message",
        "board_list_messages",
        "board_manage_attachments",
        "board_report_blocked",
        "board_workflow_run"
    };

    private sealed class CatalogCache
    {
        public required IReadOnlyList<McpToolSpec> AllSpecs { get; init; }
        public required IReadOnlyList<object> FullDefinitions { get; init; }
        public required IReadOnlyList<object> WithoutApprovalDefinitions { get; init; }
        public required IReadOnlyList<object> WorkerDefinitions { get; init; }
        public required IReadOnlyList<object> UiOnlyDefinitions { get; init; }
        public required IReadOnlyList<string> UiOnlyEagerToolNames { get; init; }
        public required IReadOnlyList<string> ModelVisibleToolNames { get; init; }
        public required IReadOnlySet<string> ModelVisibleToolNameSet { get; init; }
        public required IReadOnlySet<string> AppOnlyToolNameSet { get; init; }
        public required IReadOnlyList<string> EagerModelVisibleToolNames { get; init; }
        public required IReadOnlyList<string> WorkerProfileToolNames { get; init; }
        public required IReadOnlySet<string> WorkerProfileToolNameSet { get; init; }
        public required IReadOnlyList<string> OrchestratorToolNames { get; init; }
        public required IReadOnlySet<string> OrchestratorToolNameSet { get; init; }
        public required IReadOnlyList<object> ResourceDefinitions { get; init; }
        public required McpTieredSchemaBudgetSnapshot BudgetSnapshot { get; init; }
    }

    private static readonly Lazy<CatalogCache> Cache = new(BuildCatalogCache, LazyThreadSafetyMode.ExecutionAndPublication);

    public static bool TryParseExposureMode(string? raw, out McpExposureMode mode)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            mode = default;
            return false;
        }

        string normalized = raw.Trim().ToLowerInvariant();
        if (normalized is ProtocolConsts.MCP_MODE_UI_ONLY or "ui_only" or "uionly")
        {
            mode = McpExposureMode.UiOnly;
            return true;
        }

        if (normalized is ProtocolConsts.MCP_MODE_FULL or "all" or "legacy")
        {
            mode = McpExposureMode.Full;
            return true;
        }

        mode = default;
        return false;
    }

    public static IReadOnlyList<object> BuildToolDefinitions(
        bool includeMcpAppOnlyApproval = true,
        string? toolProfile = null,
        McpExposureMode exposureMode = McpExposureMode.Full)
    {
        CatalogCache cache = Cache.Value;
        if (exposureMode == McpExposureMode.UiOnly)
        {
            return cache.UiOnlyDefinitions;
        }

        if (string.Equals(toolProfile?.Trim(), AdapterConsts.TOOL_PROFILE_WORKER, StringComparison.OrdinalIgnoreCase))
        {
            return cache.WorkerDefinitions;
        }

        return includeMcpAppOnlyApproval
            ? cache.FullDefinitions
            : cache.WithoutApprovalDefinitions;
    }

    /// <summary>
    /// 返回极薄 UI-Only MCP 壳的 2 工具声明（open_agent_board + board_ui_call，总 Schema 约 344 B）。
    /// </summary>
    public static IReadOnlyList<object> BuildUiOnlyToolDefinitions() => Cache.Value.UiOnlyDefinitions;

    /// <summary>
    /// 返回极薄 UI-Only 模式下供 Antigravity mcp_config.json 直载的 Eager 工具列表（仅 open_agent_board）。
    /// </summary>
    public static IReadOnlyList<string> GetUiOnlyEagerToolNames() => Cache.Value.UiOnlyEagerToolNames;

    /// <summary>
    /// 返回所有对 AI 模型可见（非 app-only）的 MCP 工具名称列表。
    /// </summary>
    public static IReadOnlyList<string> GetModelVisibleToolNames() => Cache.Value.ModelVisibleToolNames;

    /// <summary>
    /// 返回高频核心 Eager 直载 MCP 工具名称列表（~20 个），供 Antigravity mcp_config.json 配置 eager=true 使用；
    /// 其余低频运维/管理工具继续在 tools/list 完整暴露，按需 Lazy 加载。
    /// </summary>
    public static IReadOnlyList<string> GetEagerModelVisibleToolNames() => Cache.Value.EagerModelVisibleToolNames;

    /// <summary>
    /// 返回纯施工/复审子会话（toolProfile="worker"）暴露的精简核心工具名称列表（13 个，其中 board_manage_checkpoints 为 Lazy 加载）。
    /// </summary>
    public static IReadOnlyList<string> GetWorkerProfileToolNames() => Cache.Value.WorkerProfileToolNames;

    /// <summary>
    /// 返回统筹/编排角色（role="orchestrator"）允许调用的 28 个工具名称列表（Worker 13 + Orchestrator 15）。
    /// </summary>
    public static IReadOnlyList<string> GetOrchestratorToolNames() => Cache.Value.OrchestratorToolNames;

    public static bool IsModelVisibleTool(string? toolName) =>
        !string.IsNullOrWhiteSpace(toolName) && Cache.Value.ModelVisibleToolNameSet.Contains(toolName.Trim());

    public static bool IsAppOnlyTool(string? toolName) =>
        !string.IsNullOrWhiteSpace(toolName) && Cache.Value.AppOnlyToolNameSet.Contains(toolName.Trim());

    public static bool IsWorkerTool(string? toolName) =>
        !string.IsNullOrWhiteSpace(toolName) && Cache.Value.WorkerProfileToolNameSet.Contains(toolName.Trim());

    public static bool IsOrchestratorTool(string? toolName) =>
        !string.IsNullOrWhiteSpace(toolName) && Cache.Value.OrchestratorToolNameSet.Contains(toolName.Trim());

    public static bool IsUiAllowedTool(string? toolName) =>
        !string.IsNullOrWhiteSpace(toolName) && UiAllowedToolNames.Contains(toolName.Trim());

    /// <summary>
    /// 返回预构建的强类型工具元数据列表（只读缓存）。
    /// </summary>
    public static IReadOnlyList<McpToolSpec> GetToolSpecs() => Cache.Value.AllSpecs;

    /// <summary>
    /// 返回四层（单工具 / Eager / 模型可见 / 全量）Schema 体积快照。
    /// </summary>
    public static McpTieredSchemaBudgetSnapshot GetSchemaBudgetSnapshot() => Cache.Value.BudgetSnapshot;

    public static IReadOnlyList<object> BuildResourceDefinitions() => Cache.Value.ResourceDefinitions;

    private static CatalogCache BuildCatalogCache()
    {
        IReadOnlyList<object> rawTools = BuildRawToolDefinitions();
        List<McpToolSpec> specs = new(rawTools.Count);
        List<object> fullDefs = new(rawTools.Count);
        List<object> withoutApprovalDefs = new(rawTools.Count);
        List<object> workerDefs = new(WorkerProfileTools.Count);
        List<string> modelVisibleNames = new(rawTools.Count);
        HashSet<string> modelVisibleNameSet = new(StringComparer.Ordinal);
        HashSet<string> appOnlyNameSet = new(StringComparer.Ordinal);
        List<string> eagerNames = new(EagerModelVisibleTools.Count);
        List<string> workerNames = new(WorkerProfileTools.Count);
        HashSet<string> workerNameSet = new(StringComparer.Ordinal);
        List<string> orchestratorNames = new(WorkerProfileTools.Count + OrchestratorAdditionalTools.Count);
        HashSet<string> orchestratorNameSet = new(StringComparer.Ordinal);
        object? openBoardDef = null;

        int maxSingleBytes = 0;
        string largestToolName = string.Empty;
        int eagerBytes = 0;
        int modelVisibleBytes = 0;
        int totalBytes = 0;
        int appOnlyCount = 0;

        foreach (object rawTool in rawTools)
        {
            if (JsonSerializer.SerializeToNode(rawTool) is not JsonObject obj)
            {
                throw new InvalidOperationException("MCP 工具定义序列化为 JsonObject 失败。");
            }

            string name = obj["name"]?.GetValue<string>()
                ?? throw new InvalidOperationException("MCP 工具定义缺少 name 字段。");
            string description = obj["description"]?.GetValue<string>() ?? string.Empty;
            bool isGlobalOnly = GlobalOnlyTools.Contains(name);
            bool isAppOnly = IsAppOnlyTool(obj);
            bool isEager = !isAppOnly && EagerModelVisibleTools.Contains(name);
            bool isWorker = !isAppOnly && WorkerProfileTools.Contains(name);

            if (!isGlobalOnly && obj["inputSchema"] is JsonObject schema)
            {
                if (schema["properties"] is not JsonObject props)
                {
                    props = new JsonObject();
                    schema["properties"] = props;
                }

                if (!props.ContainsKey("repoId"))
                {
                    props["repoId"] = new JsonObject
                    {
                        ["type"] = "string"
                    };
                }
            }

            JsonElement frozenDef = JsonSerializer.SerializeToElement(obj);
            int schemaBytes = MeasureToolSchemaBytes(name, description, frozenDef.GetProperty("inputSchema"));

            McpToolSpec spec = new()
            {
                Name = name,
                IsAppOnly = isAppOnly,
                IsGlobalOnly = isGlobalOnly,
                IsEager = isEager,
                IsWorker = isWorker,
                SchemaBytes = schemaBytes,
                Definition = frozenDef
            };

            specs.Add(spec);
            object boxedDef = frozenDef;
            fullDefs.Add(boxedDef);

            if (string.Equals(name, OPEN_BOARD_TOOL_NAME, StringComparison.Ordinal))
            {
                openBoardDef = boxedDef;
            }

            if (!string.Equals(name, WORKFLOW_APPROVAL_TOOL_NAME, StringComparison.Ordinal))
            {
                withoutApprovalDefs.Add(boxedDef);
            }

            if (isWorker)
            {
                workerDefs.Add(boxedDef);
                workerNames.Add(name);
                workerNameSet.Add(name);
            }

            if (!isAppOnly && (isWorker || OrchestratorAdditionalTools.Contains(name)))
            {
                orchestratorNames.Add(name);
                orchestratorNameSet.Add(name);
            }

            if (isAppOnly)
            {
                appOnlyCount++;
                appOnlyNameSet.Add(name);
            }
            else
            {
                modelVisibleNames.Add(name);
                modelVisibleNameSet.Add(name);
                modelVisibleBytes += schemaBytes;
                if (isEager)
                {
                    eagerNames.Add(name);
                    eagerBytes += schemaBytes;
                }
            }

            totalBytes += schemaBytes;
            if (schemaBytes > maxSingleBytes)
            {
                maxSingleBytes = schemaBytes;
                largestToolName = name;
            }
        }

        IReadOnlyList<object> resources =
        [
            JsonSerializer.SerializeToElement(new
            {
                uri = ServerConsts.MCP_APP_RESOURCE_URI,
                name = "AgentBoard",
                description = "AgentBoard 任务编排看板交互界面",
                mimeType = ServerConsts.MCP_APP_MIME_TYPE,
                _meta = new Dictionary<string, object>
                {
                    ["ui"] = new Dictionary<string, object>
                    {
                        ["prefersBorder"] = false
                    }
                }
            })
        ];

        JsonElement uiCallDef = JsonSerializer.SerializeToElement(new
        {
            name = UI_CALL_TOOL_NAME,
            description = "看板UI代理调用",
            inputSchema = new
            {
                type = "object",
                required = new[] { "tool" },
                properties = new
                {
                    tool = new { type = "string" },
                    args = new { type = "object" },
                    repoId = new { type = "string" }
                }
            },
            _meta = new Dictionary<string, object>
            {
                ["ui"] = new Dictionary<string, object>
                {
                    ["visibility"] = new[] { "app" }
                }
            }
        });

        IReadOnlyList<object> uiOnlyDefs = openBoardDef is not null
            ? [openBoardDef, uiCallDef]
            : throw new InvalidOperationException("缺少 open_agent_board 工具定义。");

        return new CatalogCache
        {
            AllSpecs = specs.AsReadOnly(),
            FullDefinitions = fullDefs.AsReadOnly(),
            WithoutApprovalDefinitions = withoutApprovalDefs.AsReadOnly(),
            WorkerDefinitions = workerDefs.AsReadOnly(),
            UiOnlyDefinitions = uiOnlyDefs,
            UiOnlyEagerToolNames = [OPEN_BOARD_TOOL_NAME],
            ModelVisibleToolNames = modelVisibleNames.AsReadOnly(),
            ModelVisibleToolNameSet = modelVisibleNameSet,
            AppOnlyToolNameSet = appOnlyNameSet,
            EagerModelVisibleToolNames = eagerNames.AsReadOnly(),
            WorkerProfileToolNames = workerNames.AsReadOnly(),
            WorkerProfileToolNameSet = workerNameSet,
            OrchestratorToolNames = orchestratorNames.AsReadOnly(),
            OrchestratorToolNameSet = orchestratorNameSet,
            ResourceDefinitions = resources,
            BudgetSnapshot = new McpTieredSchemaBudgetSnapshot(
                TotalToolCount: specs.Count,
                ModelVisibleToolCount: modelVisibleNames.Count,
                AppOnlyToolCount: appOnlyCount,
                EagerToolCount: eagerNames.Count,
                WorkerToolCount: workerNames.Count,
                MaxSingleToolBytes: maxSingleBytes,
                LargestToolName: largestToolName,
                EagerSchemaBytes: eagerBytes,
                ModelVisibleSchemaBytes: modelVisibleBytes,
                TotalSchemaBytes: totalBytes)
        };
    }

    public static int MeasureToolSchemaBytes(string name, string description, JsonElement inputSchema)
    {
        string serialized = JsonSerializer.Serialize(new
        {
            name,
            description,
            parameters = inputSchema
        });
        return Encoding.UTF8.GetByteCount(serialized);
    }

    private static bool IsAppOnlyTool(JsonObject toolObject)
    {
        if (toolObject["_meta"]?["ui"]?["visibility"] is not JsonArray visibility)
        {
            return false;
        }

        foreach (JsonNode? entry in visibility)
        {
            if (string.Equals(entry?.GetValue<string>(), "app", StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }
        }

        return false;
    }

    private static IReadOnlyList<object> BuildRawToolDefinitions()
    {
        Dictionary<string, object> appOnlyMeta = new()
        {
            ["ui"] = new Dictionary<string, object>
            {
                ["visibility"] = new[] { "app" }
            }
        };

        Dictionary<string, object> paneEntrypointMeta = new()
        {
            ["ui"] = new Dictionary<string, object>
            {
                ["resourceUri"] = ServerConsts.MCP_APP_RESOURCE_URI
            },
            ["com.google.antigravity/ui"] = new Dictionary<string, object>
            {
                ["entrypoints"] = new object[]
                {
                    new { type = "aux_pane", title = "AgentBoard" },
                    new { type = "global", title = "AgentBoard" }
                }
            }
        };

        return
        [
            new
            {
                name = "open_agent_board",
                title = "AgentBoard",
                description = "打开AgentBoard看板",
                inputSchema = new { type = "object", properties = new { } },
                _meta = paneEntrypointMeta
            },
            new
            {
                name = "board_get_snapshot",
                description = "看板快照(UI)",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        fromUtc = new { type = "string" },
                        toUtc = new { type = "string" },
                        filterTerminalOnly = new { type = "boolean" },
                        search = new { type = "string" },
                        tagIds = new { type = "array", items = new { type = "integer" } },
                        includeChildTags = new { type = "boolean" },
                        includeArchived = new { type = "boolean" }
                    }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_approve_plan",
                description = "批方案开工(UI)",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        launchNewSession = new { type = "boolean" },
                        approvedScopes = new { type = "array", items = new { type = "string" } },
                        approvalText = new { type = "string" },
                        expectedPlanSha256 = new { type = "string" }
                    }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_retry_task",
                description = "重激活工单(UI)",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        retryMode = new { type = "string", @enum = new[] { "ResumeFailedStep", "RestartWorkflow" } }
                    }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_start_task_now",
                description = "启动/协助(UI)",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        mode = new { type = "string" },
                        instruction = new { type = "string" },
                        adapterName = new { type = "string" },
                        model = new { type = "string" }
                    }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_requeue_task",
                description = "回排队(UI)",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        reason = new { type = "string" }
                    }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_update_runtime",
                description = "并发设置(UI)",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        dispatchPaused = new { type = "boolean" },
                        queuesPaused = new { type = "boolean" },
                        maxConcurrency = new { type = "integer" },
                        maxConcurrentTestRuns = new { type = "integer" },
                        testMaxCpuCores = new { type = "integer" },
                        clearMergeLock = new { type = "boolean" }
                    }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_manage_worktrees",
                description = "清理Worktree(UI)",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        action = new { type = "string", @enum = new[] { "list", "cleanup" } },
                        worktreePaths = new { type = "array", items = new { type = "string" } },
                        deleteBranches = new { type = "boolean" }
                    }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_fast_forward_main",
                description = "快进重置main(UI)",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        cleanUntracked = new { type = "boolean" }
                    }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_manage_performance_plans",
                description = "性能预设(UI)",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        action = new { type = "string" },
                        enabled = new { type = "boolean" },
                        id = new { type = "string" },
                        presetId = new { type = "string" },
                        ruleId = new { type = "string" },
                        name = new { type = "string" },
                        description = new { type = "string" },
                        dispatchPaused = new { type = "boolean" },
                        suspendActiveSessions = new { type = "boolean" },
                        maxCpuPerformancePercent = new { type = "integer" },
                        testMaxCpuCores = new { type = "integer" },
                        maxConcurrency = new { type = "integer" },
                        maxConcurrentTestRuns = new { type = "integer" },
                        daysOfWeek = new { type = "array", items = new { type = "integer" } },
                        timeOfDay = new { type = "string" },
                        notifyOnTrigger = new { type = "boolean" },
                        notify = new { type = "boolean" },
                        replaceExisting = new { type = "boolean" }
                    }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_manage_adapter",
                description = "管理适配器",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        action = new { type = "string", @enum = new[] { "list", "probe", "connect", "refresh_models" } },
                        adapterName = new { type = "string" },
                        address = new { type = "string" },
                        token = new { type = "string" },
                        lsAddress = new { type = "string" },
                        csrfToken = new { type = "string" },
                        projectId = new { type = "string" },
                        environmentId = new { type = "string" }
                    }
                }
            },
            new
            {
                name = "board_manage_antigravity",
                description = "AG配置(UI)",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        action = new { type = "string" },
                        lsAddress = new { type = "string" },
                        csrfToken = new { type = "string" },
                        projectId = new { type = "string" },
                        environmentId = new { type = "string" }
                    }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_manage_update",
                description = "更新(UI)",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "action" },
                    properties = new
                    {
                        action = new { type = "string" },
                        forceDuringMerge = new { type = "boolean" }
                    }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_manage_system",
                description = "系统休眠(UI)",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "action" },
                    properties = new
                    {
                        action = new { type = "string", @enum = new[] { "status", "restart", "shutdown", "hibernate_status", "hibernate_all", "resume_all" } },
                        scope = new { type = "string" },
                        repoId = new { type = "string" },
                        reason = new { type = "string" },
                        drainMergeTimeoutSeconds = new { type = "integer" }
                    }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_list_tasks",
                description = "列工单(activeOnly查冲突)",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        status = new { type = "string" },
                        activeOnly = new { type = "boolean" },
                        fromUtc = new { type = "string" },
                        toUtc = new { type = "string" },
                        filterTerminalOnly = new { type = "boolean" },
                        search = new { type = "string" },
                        tagIds = new { type = "array", items = new { type = "integer" } },
                        includeChildTags = new { type = "boolean" },
                        parentTaskId = new { type = "integer" },
                        includeArchived = new { type = "boolean" },
                        archivedOnly = new { type = "boolean" },
                        limit = new { type = "integer" },
                        offset = new { type = "integer" }
                    }
                }
            },
            new
            {
                name = "board_get_task",
                description = "工单详情与未读消息",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        includeFull = new { type = "boolean" }
                    }
                }
            },
            new
            {
                name = "board_create_task",
                description = "新建工单",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "title" },
                    properties = new
                    {
                        title = new { type = "string" },
                        description = new { type = "string" },
                        parentTaskId = new { type = "integer" },
                        priority = new { type = "integer" },
                        executionMode = new { type = "string", @enum = new[] { "AutoImplement", "PlanOnly", "Workflow", "Manual" } },
                        workflowId = new { type = "string" },
                        workflowInputs = new { type = "object" },
                        autoMerge = new { type = "boolean" },
                        requireWalkthrough = new { type = "boolean" },
                        dependencyIds = new { type = "array", items = new { type = "integer" } },
                        tagIds = new { type = "array", items = new { type = "integer" } },
                        attachmentIds = new { type = "array", items = new { type = "string" } },
                        attachmentPaths = new { type = "array", items = new { type = "string" } },
                        contextRefs = new { type = "array", items = new { type = "string" } },
                        excludedScopes = new { type = "array", items = new { type = "string" }, description = "dir/**" },
                        allowedScopes = new { type = "array", items = new { type = "string" }, description = "dir/**" },
                        sharedContextContent = new { type = "string" },
                        publishImmediately = new { type = "boolean" },
                        adapterName = new { type = "string" },
                        model = new { type = "string" },
                        verifyPreset = new { type = "string" },
                        baseBranchOverride = new { type = "string" }
                    }
                }
            },
            new
            {
                name = "board_create_task_batch",
                description = "批量建单(父子/依赖/范围)",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "tasks" },
                    properties = new
                    {
                        tasks = new
                        {
                            type = "array",
                            items = new
                            {
                                type = "object",
                                required = new[] { "tempKey", "title" },
                                properties = new
                                {
                                    tempKey = new { type = "string" },
                                    title = new { type = "string" },
                                    description = new { type = "string" },
                                    parentTaskId = new { type = "integer" },
                                    parentTempKey = new { type = "string" },
                                    priority = new { type = "integer" },
                                    executionMode = new { type = "string", @enum = new[] { "AutoImplement", "PlanOnly", "Workflow", "Manual" } },
                                    workflowId = new { type = "string" },
                                    workflowInputs = new { type = "object" },
                                    autoMerge = new { type = "boolean" },
                                    requireWalkthrough = new { type = "boolean" },
                                    existingDependencyIds = new { type = "array", items = new { type = "integer" } },
                                    dependsOnTempKeys = new { type = "array", items = new { type = "string" } },
                                    tagIds = new { type = "array", items = new { type = "integer" } },
                                    attachmentIds = new { type = "array", items = new { type = "string" } },
                                    attachmentPaths = new { type = "array", items = new { type = "string" } },
                                    contextRefs = new { type = "array", items = new { type = "string" } },
                                    excludedScopes = new { type = "array", items = new { type = "string" }, description = "dir/**" },
                                    allowedScopes = new { type = "array", items = new { type = "string" }, description = "dir/**" },
                                    sharedContextContent = new { type = "string" },
                                    publishImmediately = new { type = "boolean" },
                                    adapterName = new { type = "string" },
                                    model = new { type = "string" },
                                    verifyPreset = new { type = "string" },
                                    baseBranchOverride = new { type = "string" }
                                }
                            }
                        }
                    }
                }
            },
            new
            {
                name = "board_attach_session",
                description = "绑定会话为Running",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "sessionId" },
                    properties = new
                    {
                        sessionId = new { type = "string" },
                        title = new { type = "string" },
                        description = new { type = "string" },
                        priority = new { type = "integer" },
                        adapterName = new { type = "string" },
                        autoCompleteOnIdlePush = new { type = "boolean" }
                    }
                }
            },
            new
            {
                name = "board_update_task",
                description = "更新工单",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        taskIds = new { type = "array", items = new { type = "integer" } },
                        title = new { type = "string" },
                        description = new { type = "string" },
                        parentTaskId = new { type = "integer" },
                        clearParentTaskId = new { type = "boolean" },
                        priority = new { type = "integer" },
                        executionMode = new { type = "string", @enum = new[] { "AutoImplement", "PlanOnly", "Workflow", "Manual" } },
                        workflowId = new { type = "string" },
                        clearWorkflowId = new { type = "boolean" },
                        workflowInputs = new { type = "object" },
                        clearWorkflowInputs = new { type = "boolean" },
                        autoMerge = new { type = "boolean" },
                        requireWalkthrough = new { type = "boolean" },
                        walkthroughDocPath = new { type = "string" },
                        clearWalkthroughDocPath = new { type = "boolean" },
                        planDocPath = new { type = "string" },
                        adapterName = new { type = "string" },
                        model = new { type = "string" },
                        useDefaultModel = new { type = "boolean" },
                        verifyPreset = new { type = "string" },
                        baseBranchOverride = new { type = "string" },
                        clearBaseBranchOverride = new { type = "boolean" },
                        dependencyIds = new { type = "array", items = new { type = "integer" } },
                        addDependencyIds = new { type = "array", items = new { type = "integer" } },
                        removeDependencyIds = new { type = "array", items = new { type = "integer" } },
                        tagIds = new { type = "array", items = new { type = "integer" } },
                        addTagIds = new { type = "array", items = new { type = "integer" } },
                        removeTagIds = new { type = "array", items = new { type = "integer" } },
                        attachmentIds = new { type = "array", items = new { type = "string" } },
                        addAttachmentPaths = new { type = "array", items = new { type = "string" } },
                        removeAttachmentIds = new { type = "array", items = new { type = "string" } },
                        contextRefs = new { type = "array", items = new { type = "string" } },
                        excludedScopes = new { type = "array", items = new { type = "string" }, description = "dir/**" },
                        allowedScopes = new { type = "array", items = new { type = "string" }, description = "dir/**" },
                        sharedContextContent = new { type = "string" },
                        publishDrafts = new { type = "boolean" }
                    }
                }
            },
            new
            {
                name = "board_complete_task",
                description = "完成工单并解锁下游",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        commitHash = new { type = "string" },
                        summary = new { type = "string" },
                        walkthroughDocPath = new { type = "string" },
                        walkthroughContent = new { type = "string" }
                    }
                }
            },
            new
            {
                name = "board_bind_wait_session",
                description = "登记会话待父单收尾",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId", "sessionId" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        sessionId = new { type = "string" },
                        sessionTitle = new { type = "string" },
                        adapterName = new { type = "string" },
                        wakeExistingSession = new { type = "boolean" }
                    }
                }
            },
            new
            {
                name = "board_switch_to_new_session",
                description = "改回新会话启动",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new { taskId = new { type = "integer" } }
                }
            },
            new
            {
                name = "board_publish_task",
                description = "发布草稿",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new { taskId = new { type = "integer" } }
                }
            },
            new
            {
                name = "board_cancel_task",
                description = "撤销工单并处理下游",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        cascadePolicy = new { type = "string", @enum = new[] { "KeepDependentsBlocked", "DetachDependents", "CancelDependents" } },
                        cleanupWorktree = new { type = "boolean" },
                        reason = new { type = "string" }
                    }
                }
            },
            new
            {
                name = "board_submit_plan",
                description = "提交方案切PlanReady",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "summary" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        summary = new { type = "string" },
                        planDocPath = new { type = "string" },
                        planContent = new { type = "string" },
                        proposedScopes = new { type = "array", items = new { type = "string" }, description = "dir/**" }
                    }
                }
            },
            new
            {
                name = "board_start_implementation",
                description = "方案获批后开工",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        approvedScopes = new { type = "array", items = new { type = "string" }, description = "dir/**" },
                        approvalText = new { type = "string" },
                        expectedPlanSha256 = new { type = "string" }
                    }
                }
            },
            new
            {
                name = "board_submit_for_merge",
                description = "交卷送审/入队",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "summary" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        summary = new { type = "string" },
                        autoMerge = new { type = "boolean" },
                        acknowledgeMessages = new { type = "boolean" },
                        skipTestCheck = new { type = "boolean" },
                        walkthroughDocPath = new { type = "string" },
                        walkthroughContent = new { type = "string" },
                        selfReviewSummary = new { type = "string" },
                        reviewFindings = new { type = "array", items = new { type = "string" } },
                        unresolved = new { type = "array", items = new { type = "string" } }
                    }
                }
            },
            new
            {
                name = "board_archive_task",
                description = "归档/恢复工单及会话",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        taskIds = new { type = "array", items = new { type = "integer" } },
                        archived = new { type = "boolean" },
                        includeSubtasks = new { type = "boolean" },
                        syncInBackground = new { type = "boolean" },
                        waitForSessionSync = new { type = "boolean" }
                    }
                }
            },
            new
            {
                name = "board_report_blocked",
                description = "上报阻塞并通知人工",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "reason" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        reason = new { type = "string" }
                    }
                }
            },
            new
            {
                name = "board_manage_tags",
                description = "管理树形标签",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        action = new { type = "string", @enum = new[] { "list", "create", "update", "delete", "seed_defaults" } },
                        tagId = new { type = "integer" },
                        name = new { type = "string" },
                        parentId = new { type = "integer" },
                        clearParentId = new { type = "boolean" },
                        color = new { type = "string" },
                        description = new { type = "string" },
                        defaultModel = new { type = "string" },
                        clearDefaultModel = new { type = "boolean" },
                        defaultVerifyPreset = new { type = "string" },
                        clearDefaultVerifyPreset = new { type = "boolean" },
                        defaultRequireWalkthrough = new { type = "boolean" },
                        clearDefaultRequireWalkthrough = new { type = "boolean" },
                        defaultWorkflowId = new { type = "string" },
                        clearDefaultWorkflowId = new { type = "boolean" },
                        defaultWorkflowInputs = new { type = "object" },
                        clearDefaultWorkflowInputs = new { type = "boolean" },
                        promptHint = new { type = "string" },
                        clearPromptHint = new { type = "boolean" },
                        sortOrder = new { type = "integer" },
                        policy = new { type = "string", @enum = new[] { "PromoteChildren", "DeleteSubtree" } }
                    }
                }
            },
            new
            {
                name = "board_list_models",
                description = "查询/维护模型",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        action = new { type = "string", @enum = new[] { "list", "save", "delete" } },
                        adapterName = new { type = "string" },
                        modelId = new { type = "string" },
                        displayName = new { type = "string" },
                        description = new { type = "string" }
                    }
                }
            },
            new
            {
                name = "board_wait_tasks",
                description = "等子单或消息(释放槽)",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        callerTaskId = new { type = "integer" },
                        targetTaskIds = new { type = "array", items = new { type = "integer" } },
                        mode = new { type = "string", @enum = new[] { "All", "Any" } },
                        timeoutSeconds = new { type = "integer" },
                        reason = new { type = "string" }
                    }
                }
            },
            new
            {
                name = "board_inspect_task_commits",
                description = "只读查提交与改动统计",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        maxCommits = new { type = "integer" },
                        includeDiffStat = new { type = "boolean" }
                    }
                }
            },
            new
            {
                name = "board_send_message",
                description = "向工单发消息/附件",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "targetTaskId" },
                    properties = new
                    {
                        targetTaskId = new { type = "integer" },
                        content = new { type = "string" },
                        attachmentIds = new { type = "array", items = new { type = "string" } },
                        attachmentPaths = new { type = "array", items = new { type = "string" } },
                        fromTaskId = new { type = "integer" },
                        fromSessionId = new { type = "string" },
                        senderRole = new { type = "string", @enum = new[] { "User", "Agent", "System" } },
                        kind = new { type = "string", @enum = new[] { "Instruction", "Question", "Reply", "Notice" } }
                    }
                }
            },
            new
            {
                name = "board_manage_attachments",
                description = "管理工单文件与附件",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        action = new
                        {
                            type = "string",
                            @enum = new[] { "list", "import_path", "upload_base64", "write_text", "edit_text", "read_text", "read_content", "delete", "open_folder" }
                        },
                        taskId = new { type = "integer" },
                        messageId = new { type = "integer" },
                        includeMessages = new { type = "boolean" },
                        relativePath = new { type = "string" },
                        overwrite = new { type = "boolean" },
                        content = new { type = "string" },
                        oldText = new { type = "string" },
                        newText = new { type = "string" },
                        replaceAll = new { type = "boolean" },
                        appendText = new { type = "string" },
                        markAsPlan = new { type = "boolean" },
                        markAsWalkthrough = new { type = "boolean" },
                        startLine = new { type = "integer" },
                        endLine = new { type = "integer" },
                        localPath = new { type = "string" },
                        fileName = new { type = "string" },
                        mimeType = new { type = "string" },
                        contentBase64 = new { type = "string" },
                        caption = new { type = "string" },
                        attachmentId = new { type = "string" }
                    }
                }
            },
            new
            {
                name = "board_list_messages",
                description = "查工单信箱消息",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        unreadOnly = new { type = "boolean" },
                        markRead = new { type = "boolean" },
                        ackAll = new { type = "boolean" }
                    }
                }
            },
            new
            {
                name = "board_force_wake",
                description = "唤醒工单并拉未读消息",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        reason = new { type = "string" }
                    }
                }
            },
            new
            {
                name = "board_get_timeline",
                description = "耗时与并行度曲线",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        fromUtc = new { type = "string" },
                        toUtc = new { type = "string" },
                        tagIds = new { type = "array", items = new { type = "integer" } },
                        includeChildTags = new { type = "boolean" },
                        includeArchived = new { type = "boolean" }
                    }
                }
            },
            new
            {
                name = "board_manage_schedules",
                description = "管理定时工单",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        action = new { type = "string", @enum = new[] { "list", "create", "update", "delete", "toggle", "trigger_now", "clear_warning" } },
                        scheduleId = new { type = "integer" },
                        name = new { type = "string" },
                        enabled = new { type = "boolean" },
                        scheduleKind = new { type = "string", @enum = new[] { "Interval", "Cron" } },
                        intervalMinutes = new { type = "integer" },
                        cronExpression = new { type = "string" },
                        taskTitleTemplate = new { type = "string" },
                        taskDescription = new { type = "string" },
                        priority = new { type = "integer" },
                        executionMode = new { type = "string", @enum = new[] { "AutoImplement", "PlanOnly", "Workflow", "Manual" } },
                        workflowId = new { type = "string" },
                        clearWorkflowId = new { type = "boolean" },
                        workflowInputs = new { type = "object" },
                        clearWorkflowInputs = new { type = "boolean" },
                        autoMerge = new { type = "boolean" },
                        requireWalkthrough = new { type = "boolean" },
                        walkthroughDocPath = new { type = "string" },
                        clearWalkthroughDocPath = new { type = "boolean" },
                        planDocPath = new { type = "string" },
                        adapterName = new { type = "string" },
                        model = new { type = "string" },
                        verifyPreset = new { type = "string" },
                        tagIds = new { type = "array", items = new { type = "integer" } },
                        publishImmediately = new { type = "boolean" },
                        precheckCommand = new { type = "string" },
                        clearPrecheckCommand = new { type = "boolean" },
                        precheckTimeoutSeconds = new { type = "integer" }
                    }
                }
            },
            new
            {
                name = "board_run_tests",
                description = "提交托管测试",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        verifyPreset = new { type = "string" },
                        filter = new { type = "string" },
                        testTarget = new { type = "string" },
                        skipConflictPrecheck = new { type = "boolean" },
                        fastSlot = new { type = "boolean" },
                        forceRun = new { type = "boolean" }
                    }
                }
            },
            new
            {
                name = "board_get_test_queue",
                description = "测试队列与智能分片",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        action = new { type = "string", @enum = new[] { "queue", "profiler", "preview_smart_test", "generate_smart_test" } },
                        runId = new { type = "string" },
                        top = new { type = "integer" },
                        changedPaths = new { type = "array", items = new { type = "string" } },
                        preset = new { type = "string" },
                        forceFull = new { type = "boolean" },
                        writeFile = new { type = "boolean" },
                        outputPath = new { type = "string" }
                    }
                }
            },
            new
            {
                name = "board_get_logs",
                description = "查服务端/测试日志",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        action = new { type = "string", @enum = new[] { "recent", "files", "read_file" } },
                        level = new { type = "string", @enum = new[] { "Trace", "Debug", "Information", "Warning", "Error", "Critical" } },
                        category = new { type = "string" },
                        search = new { type = "string" },
                        taskId = new { type = "integer" },
                        limit = new { type = "integer" },
                        afterId = new { type = "integer" },
                        kind = new { type = "string", @enum = new[] { "all", "server", "test" } },
                        file = new { type = "string" },
                        tailLines = new { type = "integer" }
                    }
                }
            },
            new
            {
                name = "board_manage_governance",
                description = "治理门禁与审阅记录",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "action" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        action = new { type = "string", @enum = new[] { "get", "check_scope", "request_expand", "approve_expand", "reject_expand", "record_review", "record_parent_audit", "run_parent_audit", "export_report", "grant_scale_waiver", "retry_child" } },
                        paths = new { type = "array", items = new { type = "string" }, description = "dir/**" },
                        reason = new { type = "string" },
                        maxAddedTestMethods = new { type = "integer" },
                        maxAddedTestLines = new { type = "integer" },
                        maxTotalAddedTestFiles = new { type = "integer" },
                        allowUnbounded = new { type = "boolean" },
                        pendingRevisionId = new { type = "integer" },
                        approvalText = new { type = "string" },
                        allowExcludedOverride = new { type = "boolean" },
                        fromTaskId = new { type = "integer" },
                        planVersion = new { type = "integer" },
                        verdict = new { type = "string", @enum = new[] { "Passed", "NeedsChanges", "Blocked" } },
                        auditorId = new { type = "string" },
                        summary = new { type = "string" },
                        baseRef = new { type = "string" },
                        candidateFingerprint = new { type = "string" },
                        auditedCommitHash = new { type = "string" },
                        reportPath = new { type = "string" },
                        reportContent = new { type = "string" },
                        findings = new { type = "array", items = new { type = "string" } },
                        reviewer = new { type = "string" },
                        outputPath = new { type = "string" },
                        writeWalkthroughSkeleton = new { type = "boolean" }
                    }
                }
            },
            new
            {
                name = "board_manage_checkpoints",
                description = "管理工单检查点",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "action" },
                    properties = new
                    {
                        action = new { type = "string", @enum = new[] { "save", "list", "diff", "rollback" } },
                        taskId = new { type = "integer" },
                        checkpointId = new { type = "string" },
                        fromCheckpointId = new { type = "string" },
                        label = new { type = "string" },
                        maxBytes = new { type = "integer" }
                    }
                }
            },
            new
            {
                name = "board_get_progress",
                description = "工单定长进度摘要",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        budgetBytes = new { type = "integer" }
                    }
                }
            },
            new
            {
                name = "board_manage_repositories",
                description = "管理仓库与用户配置",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        action = new { type = "string", @enum = new[] { "list", "add", "create", "update", "switch", "remove", "get_user_config", "update_user_config", "browse_fs", "create_dir" } },
                        repoId = new { type = "string" },
                        path = new { type = "string" },
                        name = new { type = "string" },
                        baseBranch = new { type = "string" },
                        createDirectory = new { type = "boolean" },
                        initializeGit = new { type = "boolean" },
                        createInitialCommit = new { type = "boolean" },
                        activate = new { type = "boolean" },
                        requireWalkthrough = new { type = "boolean" },
                        requireParentAuditRound = new { type = "boolean" },
                        vcsKind = new { type = "string", @enum = new[] { "Auto", "Git", "Svn", "Directory" } },
                        workspaceIsolationMode = new { type = "string", @enum = new[] { "Auto", "Isolated", "InPlaceBackup" } },
                        scopeEnforcement = new { type = "string", @enum = new[] { "Off", "WarnOnly", "EnforceWhenDeclared", "RequireScope" } },
                        reviewPolicy = new { type = "string", @enum = new[] { "None", "Agent", "RequiredHuman" } },
                        allowAgentSelfExpandScope = new { type = "boolean" },
                        defaultAllowedScopes = new { type = "array", items = new { type = "string" }, description = "dir/**" },
                        force = new { type = "boolean" },
                        defaultAdapter = new { type = "string" },
                        defaultModel = new { type = "string" },
                        modelTiers = new { type = "object" },
                        defaultWorktreeRoot = new { type = "string" },
                        serverHost = new { type = "string" },
                        serverPort = new { type = "integer" },
                        updateFeedUrl = new { type = "string" },
                        notifyOnHumanActionReady = new { type = "boolean" },
                        mode = new { type = "string" },
                        includeHidden = new { type = "boolean" },
                        parentPath = new { type = "string" },
                        folderName = new { type = "string" }
                    }
                }
            },
            new
            {
                name = "board_manage_workflows",
                description = "管理工作流/技能/演练",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        action = new { type = "string", @enum = new[] { "list", "get", "validate", "parse", "serialize", "save", "delete", "preview_graph", "export_trace", "list_skills", "describe_schema", "simulate", "analytics" } },
                        workflowId = new { type = "string" },
                        yamlContent = new { type = "string" },
                        definition = new { type = "object" },
                        expectedSourceSha256 = new { type = "string" },
                        layer = new { type = "string", @enum = new[] { "builtin", "global", "repo", "user" } },
                        kind = new { type = "string", @enum = new[] { "workflow", "subflow" } },
                        scope = new { type = "string", @enum = new[] { "global", "repo", "task_worktree" } },
                        taskId = new { type = "integer" },
                        runId = new { type = "string" },
                        budgetBytes = new { type = "integer" },
                        includeShadowed = new { type = "boolean" },
                        carrier = new { type = "string", @enum = new[] { "session_local", "task_bound" } },
                        inputs = new { type = "object" },
                        scriptedOutcomes = new { type = "object" },
                        limit = new { type = "integer" },
                        includeRounds = new { type = "boolean" }
                    }
                }
            },
            new
            {
                name = "board_workflow_run",
                description = "运行/推进工作流",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        action = new { type = "string", @enum = new[] { "start", "status", "current_prompt", "advance", "cancel" } },
                        runId = new { type = "string" },
                        workflowId = new { type = "string" },
                        carrier = new { type = "string", @enum = new[] { "session_local", "task_bound" } },
                        inputs = new { type = "object" },
                        stepToken = new { type = "string" },
                        stepId = new { type = "string" },
                        branchName = new { type = "string" },
                        verdict = new { type = "string" },
                        summary = new { type = "string" },
                        output = new { type = "string" },
                        artifactPath = new { type = "string" },
                        artifacts = new { type = "object" },
                        fields = new { type = "object" },
                        succeeded = new { type = "boolean" },
                        error = new { type = "string" },
                        reason = new { type = "string" },
                        sessionId = new { type = "string" },
                        adapterName = new { type = "string" },
                        model = new { type = "string" },
                        activeOnly = new { type = "boolean" },
                        limit = new { type = "integer" }
                    }
                }
            },
            new
            {
                name = "board_search_knowledge",
                description = "检索/沉淀经验库",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        action = new { type = "string", @enum = new[] { "search", "record_lesson", "list_lessons", "reindex" } },
                        query = new { type = "string" },
                        sourceKind = new { type = "string", @enum = new[] { "all", "task", "lesson", "audit", "workflow" } },
                        limit = new { type = "integer" },
                        title = new { type = "string" },
                        content = new { type = "string" },
                        category = new { type = "string" },
                        taskId = new { type = "integer" },
                        tags = new { type = "array", items = new { type = "string" } }
                    }
                }
            },
            new
            {
                name = "board_manage_extensions",
                description = "受控扩展(find/info/execute/job)",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "action" },
                    properties = new
                    {
                        action = new { type = "string", @enum = new[] { "find", "info", "execute", "job" } },
                        mode = new { type = "string" },
                        extensionRef = new { type = "string" },
                        command = new { type = "string" },
                        input = new { type = "object" },
                        planId = new { type = "string" },
                        jobId = new { type = "string" },
                        key = new { type = "string" },
                        taskId = new { type = "integer" },
                        ifRevision = new { type = "integer" },
                        includeShadowed = new { type = "boolean" },
                        limit = new { type = "integer" }
                    }
                }
            },
            new
            {
                name = WORKFLOW_APPROVAL_TOOL_NAME,
                description = "工作流审批(UI)",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "action", "runId" },
                    properties = new
                    {
                        action = new { type = "string", @enum = new[] { "get", "resolve" } },
                        runId = new { type = "string" },
                        approved = new { type = "boolean" },
                        approvalNonce = new { type = "string" },
                        note = new { type = "string" },
                        approvedScopes = new { type = "array", items = new { type = "string" } }
                    }
                },
                _meta = appOnlyMeta
            }
        ];
    }
}
