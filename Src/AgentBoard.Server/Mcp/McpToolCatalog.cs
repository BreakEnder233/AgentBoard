using System.Text.Json;
using System.Text.Json.Nodes;
using AgentBoard.Server.Constants;

namespace AgentBoard.Server.Mcp;

public static class McpToolCatalog
{
    private static readonly HashSet<string> GlobalOnlyTools = new(StringComparer.Ordinal)
    {
        "board_manage_repositories",
        "board_manage_adapter",
        "board_manage_antigravity",
        "board_manage_performance_plans",
        "board_manage_update",
        "board_manage_system"
    };

    public static IReadOnlyList<object> BuildToolDefinitions()
    {
        return AttachRepoIdSchemaProperty(BuildRawToolDefinitions());
    }

    /// <summary>
    /// 返回所有对 AI 模型可见（非 app-only）的 MCP 工具名称列表，供 Antigravity mcp_config.json 配置 eager=true 使用。
    /// </summary>
    public static IReadOnlyList<string> GetModelVisibleToolNames()
    {
        IReadOnlyList<object> rawTools = BuildRawToolDefinitions();
        List<string> names = new(rawTools.Count);
        foreach (object tool in rawTools)
        {
            JsonNode? node = JsonSerializer.SerializeToNode(tool);
            if (node is not JsonObject obj)
            {
                continue;
            }

            string? name = obj["name"]?.GetValue<string>();
            if (string.IsNullOrWhiteSpace(name) || IsAppOnlyTool(obj))
            {
                continue;
            }

            names.Add(name);
        }

        return names;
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

    private static IReadOnlyList<object> AttachRepoIdSchemaProperty(IReadOnlyList<object> rawTools)
    {
        List<object> enriched = new(rawTools.Count);
        foreach (object tool in rawTools)
        {
            JsonNode? node = JsonSerializer.SerializeToNode(tool);
            if (node is JsonObject obj &&
                obj["name"]?.GetValue<string>() is string toolName &&
                !GlobalOnlyTools.Contains(toolName) &&
                obj["inputSchema"] is JsonObject schema)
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

            enriched.Add(node ?? tool);
        }

        return enriched;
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
                description = "打开 AgentBoard 任务编排看板界面。",
                inputSchema = new { type = "object", properties = new { } },
                _meta = paneEntrypointMeta
            },
            new
            {
                name = "board_get_snapshot",
                description = "获取看板快照(UI)。",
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
                description = "批准方案并开工(UI)。",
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
                description = "重激活失败/撤销工单(UI)。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new { taskId = new { type = "integer" } }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_start_task_now",
                description = "立即启动排队工单(UI)。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new { taskId = new { type = "integer" } }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_requeue_task",
                description = "重置运行中工单回排队(UI)。",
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
                description = "调整派发与并发设置(UI)。",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        dispatchPaused = new { type = "boolean" },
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
                description = "扫描或清理 Worktree(UI)。",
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
                description = "快进重置本地 main(UI)。",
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
                description = "管理性能预设与计划(UI)。",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        action = new
                        {
                            type = "string",
                            @enum = new[]
                            {
                                "get",
                                "set_enabled",
                                "save_preset",
                                "delete_preset",
                                "apply_preset",
                                "save_rule",
                                "delete_rule",
                                "toggle_rule",
                                "apply_template"
                            }
                        },
                        enabled = new { type = "boolean" },
                        id = new { type = "string" },
                        presetId = new { type = "string" },
                        ruleId = new { type = "string" },
                        name = new { type = "string" },
                        description = new { type = "string" },
                        dispatchPaused = new { type = "boolean" },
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
                description = "管理运行环境适配器（list/probe/connect/refresh_models）。",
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
                description = "探活/配置 Antigravity(UI)。",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        action = new { type = "string", @enum = new[] { "probe", "connect" } },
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
                description = "检查与执行 AgentBoard 自动更新(UI)。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "action" },
                    properties = new
                    {
                        action = new { type = "string", @enum = new[] { "status", "check", "apply", "cancel", "dismiss_result" } },
                        forceDuringMerge = new { type = "boolean" }
                    }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_manage_system",
                description = "查询系统运行状态、重启或关闭 AgentBoard 服务(UI)。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "action" },
                    properties = new
                    {
                        action = new { type = "string", @enum = new[] { "status", "restart", "shutdown" } }
                    }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_list_tasks",
                description = "筛选列出工单（建单前建议传 activeOnly=true 排查冲突）。",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        status = new { type = "string", description = "Draft/Blocked/Queued/Planning/PlanReady/Running/Waiting/MergeQueued/Done/Failed/Cancelled" },
                        activeOnly = new { type = "boolean" },
                        fromUtc = new { type = "string" },
                        toUtc = new { type = "string" },
                        filterTerminalOnly = new { type = "boolean" },
                        search = new { type = "string" },
                        tagIds = new { type = "array", items = new { type = "integer" } },
                        includeChildTags = new { type = "boolean" },
                        parentTaskId = new { type = "integer" },
                        includeArchived = new { type = "boolean" }
                    }
                }
            },
            new
            {
                name = "board_get_task",
                description = "获取工单详情、依赖、Worktree 与未读消息。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new { taskId = new { type = "integer" } }
                }
            },
            new
            {
                name = "board_create_task",
                description = "新建工单（先查活跃工单填 dependencyIds 防冲突）。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "title" },
                    properties = new
                    {
                        title = new { type = "string" },
                        description = new { type = "string" },
                        parentTaskId = new { type = "integer" },
                        priority = new { type = "integer", description = "0-1000" },
                        executionMode = new { type = "string", @enum = new[] { "AutoImplement", "PlanOnly" } },
                        autoMerge = new { type = "boolean" },
                        requireWalkthrough = new { type = "boolean" },
                        dependencyIds = new { type = "array", items = new { type = "integer" } },
                        tagIds = new { type = "array", items = new { type = "integer" } },
                        attachmentIds = new { type = "array", items = new { type = "string" } },
                        attachmentPaths = new { type = "array", items = new { type = "string" } },
                        contextRefs = new { type = "array", items = new { type = "string" }, description = "代码锚点(path:start-end/path#sym/path)" },
                        excludedScopes = new { type = "array", items = new { type = "string" }, description = "黑名单(file|dir/**)" },
                        allowedScopes = new { type = "array", items = new { type = "string" }, description = "允许路径(file|dir/**)" },
                        sharedContextContent = new { type = "string", description = "父单共享调研底稿" },
                        publishImmediately = new { type = "boolean" },
                        adapterName = new { type = "string" },
                        model = new { type = "string" },
                        verifyPreset = new { type = "string" }
                    }
                }
            },
            new
            {
                name = "board_create_task_batch",
                description = "原子批量建单（支持父子/依赖/范围）。",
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
                                    executionMode = new { type = "string", @enum = new[] { "AutoImplement", "PlanOnly" } },
                                    autoMerge = new { type = "boolean" },
                                    requireWalkthrough = new { type = "boolean" },
                                    existingDependencyIds = new { type = "array", items = new { type = "integer" } },
                                    dependsOnTempKeys = new { type = "array", items = new { type = "string" } },
                                    tagIds = new { type = "array", items = new { type = "integer" } },
                                    attachmentIds = new { type = "array", items = new { type = "string" } },
                                    attachmentPaths = new { type = "array", items = new { type = "string" } },
                                    contextRefs = new { type = "array", items = new { type = "string" } },
                                    excludedScopes = new { type = "array", items = new { type = "string" }, description = "file|dir/**" },
                                    allowedScopes = new { type = "array", items = new { type = "string" }, description = "file|dir/**" },
                                    sharedContextContent = new { type = "string" },
                                    publishImmediately = new { type = "boolean" },
                                    adapterName = new { type = "string" },
                                    model = new { type = "string" },
                                    verifyPreset = new { type = "string" }
                                }
                            }
                        }
                    }
                }
            },
            new
            {
                name = "board_attach_session",
                description = "基于现有会话 ID 创建 Running 追踪工单（不另开 Worktree/会话）。",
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
                description = "更新单个或批量(taskIds)未终结工单；未传入的字段维持原样。",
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
                        executionMode = new { type = "string", @enum = new[] { "AutoImplement", "PlanOnly" } },
                        autoMerge = new { type = "boolean" },
                        requireWalkthrough = new { type = "boolean" },
                        walkthroughDocPath = new { type = "string", description = "如 walkthrough.md" },
                        clearWalkthroughDocPath = new { type = "boolean" },
                        planDocPath = new { type = "string", description = "如 plan.md" },
                        adapterName = new { type = "string" },
                        model = new { type = "string" },
                        useDefaultModel = new { type = "boolean" },
                        verifyPreset = new { type = "string" },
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
                        excludedScopes = new { type = "array", items = new { type = "string" }, description = "file|dir/**" },
                        allowedScopes = new { type = "array", items = new { type = "string" }, description = "file|dir/**" },
                        sharedContextContent = new { type = "string" },
                        publishDrafts = new { type = "boolean" }
                    }
                }
            },
            new
            {
                name = "board_complete_task",
                description = "完成绑定/进行中工单并解锁下游（开启 requireWalkthrough 时需先提供 Walkthrough）。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        commitHash = new { type = "string" },
                        summary = new { type = "string" },
                        walkthroughDocPath = new { type = "string", description = "如 walkthrough.md" },
                        walkthroughContent = new { type = "string", description = "直接写入并登记 Walkthrough 正文" }
                    }
                }
            },
            new
            {
                name = "board_bind_wait_session",
                description = "登记设计师会话至父单（默认 wakeExistingSession=false，前置完成后自动新开收尾会话并一并归档）。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId", "sessionId" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        sessionId = new { type = "string" },
                        sessionTitle = new { type = "string" },
                        wakeExistingSession = new { type = "boolean", description = "默认 false；true=沿用原会话长挂唤醒" }
                    }
                }
            },
            new
            {
                name = "board_switch_to_new_session",
                description = "将绑定等待唤醒的工单改回新开会话启动。",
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
                description = "发布草稿工单进入调度。",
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
                description = "撤销未完成工单（父单将按相同规则连带撤销其下全部未终结子单）并处理下游依赖。",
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
                description = "Plan-only 交方案切 PlanReady（建议传 planContent 与 proposedScopes）。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId", "summary" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        summary = new { type = "string" },
                        planDocPath = new { type = "string", description = "默认 plan.md" },
                        planContent = new { type = "string" },
                        proposedScopes = new { type = "array", items = new { type = "string" }, description = "file|dir/**" }
                    }
                }
            },
            new
            {
                name = "board_start_implementation",
                description = "Plan-only 获批后创建隔离工作区并开工。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        approvedScopes = new { type = "array", items = new { type = "string" }, description = "file|dir/**" },
                        approvalText = new { type = "string" },
                        expectedPlanSha256 = new { type = "string" }
                    }
                }
            },
            new
            {
                name = "board_submit_for_merge",
                description = "测试后交卷送审（AutoMerge=true 进交付队列；开启 requireWalkthrough 需附 Walkthrough）。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId", "summary" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        summary = new { type = "string" },
                        acknowledgeMessages = new { type = "boolean" },
                        skipTestCheck = new { type = "boolean" },
                        walkthroughDocPath = new { type = "string" },
                        walkthroughContent = new { type = "string" },
                        unresolved = new { type = "array", items = new { type = "string" } }
                    }
                }
            },
            new
            {
                name = "board_archive_task",
                description = "归档/取消归档工单及关联外部会话（归档父单时递归包含子单）。",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        taskIds = new { type = "array", items = new { type = "integer" }, description = "批量工单 ID" },
                        archived = new { type = "boolean", description = "默认 true" },
                        includeSubtasks = new { type = "boolean", description = "取消归档时是否含子单" },
                        syncInBackground = new { type = "boolean", description = "后台异步同步外部会话" },
                        waitForSessionSync = new { type = "boolean" }
                    }
                }
            },
            new
            {
                name = "board_report_blocked",
                description = "遇到阻塞/异常时暂停工单并通知人工介入。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId", "reason" },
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
                description = "管理树形工单标签（含默认模型/验证预设/Walkthrough）。",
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
                description = "查询各运行环境可用模型，或保存/删除自定义模型。",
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
                description = "限时等待子单/协作工单完成或信箱消息（释放并发槽，返回后台 waitCommand）。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "callerTaskId" },
                    properties = new
                    {
                        callerTaskId = new { type = "integer" },
                        targetTaskIds = new { type = "array", items = new { type = "integer" }, description = "为空则仅等消息" },
                        mode = new { type = "string", @enum = new[] { "All", "Any" } },
                        timeoutSeconds = new { type = "integer", description = "10-3600，默认 300" },
                        reason = new { type = "string" }
                    }
                }
            },
            new
            {
                name = "board_inspect_task_commits",
                description = "只读查看工单分支提交、领先/落后主干数、未提交文件与变更统计。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        maxCommits = new { type = "integer", description = "1-100，默认 20" },
                        includeDiffStat = new { type = "boolean", description = "默认 true" }
                    }
                }
            },
            new
            {
                name = "board_send_message",
                description = "向目标工单信箱发协调消息、图片或文件附件（等待中工单会实时唤醒）。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "targetTaskId" },
                    properties = new
                    {
                        targetTaskId = new { type = "integer" },
                        content = new { type = "string", description = "正文（带附件可省略）" },
                        attachmentIds = new { type = "array", items = new { type = "string" } },
                        attachmentPaths = new { type = "array", items = new { type = "string" }, description = "本地图片或文件路径" },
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
                description = "管理工单专属存储空间文件与附件。",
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
                        relativePath = new { type = "string", description = "如 plan.md" },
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
                description = "查看工单信箱消息，可选仅看未读并标已读/已确认。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        unreadOnly = new { type = "boolean" },
                        markRead = new { type = "boolean", description = "默认 true" },
                        ackAll = new { type = "boolean", description = "默认 false" }
                    }
                }
            },
            new
            {
                name = "board_force_wake",
                description = "强制唤醒等待中工单并吐出未读消息。",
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
                description = "获取工单阶段耗时与时间并行度曲线。",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        fromUtc = new { type = "string" },
                        toUtc = new { type = "string" },
                        tagIds = new { type = "array", items = new { type = "integer" } },
                        includeChildTags = new { type = "boolean" }
                    }
                }
            },
            new
            {
                name = "board_manage_schedules",
                description = "管理定时工单（Interval/Cron，支持 PrecheckCommand 前置检查）。",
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
                        cronExpression = new { type = "string", description = "5段 Cron" },
                        taskTitleTemplate = new { type = "string", description = "支持 {date}/{time}/{datetime}/{run}" },
                        taskDescription = new { type = "string" },
                        priority = new { type = "integer" },
                        executionMode = new { type = "string", @enum = new[] { "AutoImplement", "PlanOnly" } },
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
                        precheckTimeoutSeconds = new { type = "integer", description = "超时秒(0不限)" }
                    }
                }
            },
            new
            {
                name = "board_run_tests",
                description = "托管构建/测试到全局队列，返回 waitTestCommand（非守护后台运行等待唤醒）。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        verifyPreset = new { type = "string", description = "default/affected/fast/docs-only" },
                        filter = new { type = "string", description = "dotnet test --filter" },
                        testTarget = new { type = "string" },
                        skipConflictPrecheck = new { type = "boolean" }
                    }
                }
            },
            new
            {
                name = "board_get_test_queue",
                description = "查询托管测试队列状态、runId 详情、测试性能瓶颈雷达或零配置智能分片预览/生成。",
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
                description = "查询服务端日志或读取日志文件。",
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
                description = "治理门禁(get/check_scope/request_expand/approve_expand/reject_expand/record_review/export_report)。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId", "action" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        action = new { type = "string", @enum = new[] { "get", "check_scope", "request_expand", "approve_expand", "reject_expand", "record_review", "export_report" } },
                        paths = new { type = "array", items = new { type = "string" }, description = "file|dir/**" },
                        reason = new { type = "string" },
                        pendingRevisionId = new { type = "integer" },
                        approvalText = new { type = "string" },
                        fromTaskId = new { type = "integer" },
                        planVersion = new { type = "integer" },
                        verdict = new { type = "string", @enum = new[] { "Passed", "NeedsChanges", "Blocked" } },
                        baseRef = new { type = "string" },
                        candidateFingerprint = new { type = "string" },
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
                name = "board_get_progress",
                description = "获取工单定长低耗进度摘要(<=budgetBytes)。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        budgetBytes = new { type = "integer", description = "默认 2048" }
                    }
                }
            },
            new
            {
                name = "board_manage_repositories",
                description = "管理多本地仓库(Git/Svn/Directory)及治理/用户配置。",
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
                        vcsKind = new { type = "string", @enum = new[] { "Auto", "Git", "Svn", "Directory" } },
                        workspaceIsolationMode = new { type = "string", @enum = new[] { "Auto", "Isolated", "InPlaceBackup" } },
                        scopeEnforcement = new { type = "string", @enum = new[] { "Off", "WarnOnly", "EnforceWhenDeclared", "RequireScope" } },
                        reviewPolicy = new { type = "string", @enum = new[] { "None", "Agent", "RequiredHuman" } },
                        allowAgentSelfExpandScope = new { type = "boolean" },
                        defaultAllowedScopes = new { type = "array", items = new { type = "string" }, description = "file|dir/**" },
                        force = new { type = "boolean" },
                        defaultAdapter = new { type = "string" },
                        defaultModel = new { type = "string" },
                        modelTiers = new
                        {
                            type = "object",
                            description = "pro/flash/lite 档位(adapterName/model)",
                            properties = new
                            {
                                pro = new { type = "object", properties = new { adapterName = new { type = "string" }, model = new { type = "string" } } },
                                flash = new { type = "object", properties = new { adapterName = new { type = "string" }, model = new { type = "string" } } },
                                lite = new { type = "object", properties = new { adapterName = new { type = "string" }, model = new { type = "string" } } }
                            }
                        },
                        defaultWorktreeRoot = new { type = "string" },
                        serverHost = new { type = "string" },
                        serverPort = new { type = "integer" },
                        updateFeedUrl = new { type = "string" },
                        mode = new { type = "string" },
                        includeHidden = new { type = "boolean" },
                        parentPath = new { type = "string" },
                        folderName = new { type = "string" }
                    }
                }
            }
        ];
    }

    public static IReadOnlyList<object> BuildResourceDefinitions()
    {
        return
        [
            new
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
            }
        ];
    }
}
