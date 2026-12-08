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
        "board_manage_performance_plans"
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
                        ["type"] = "string",
                        ["description"] = "可选：多仓库模式下的目标仓库 ID（或仓库路径）；并行处理多个仓库时必传，省略时回落到当前活跃仓库"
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
                description = "打开 AgentBoard 任务编排看板界面，查看工单进度、时间并行度、依赖树、标签管理、方案审批与工单信箱。",
                inputSchema = new { type = "object", properties = new { } },
                _meta = paneEntrypointMeta
            },
            new
            {
                name = "board_get_snapshot",
                description = "获取看板完整快照、标签树、模型表、适配器状态与运行期配置（供看板界面调用）。",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        fromUtc = new { type = "string", description = "起始时间（ISO-8601）" },
                        toUtc = new { type = "string", description = "结束时间（ISO-8601）" },
                        filterTerminalOnly = new { type = "boolean", description = "时间筛选是否仅过滤已终结工单（默认 true）" },
                        search = new { type = "string", description = "按编号、标题、描述或提交哈希过滤" },
                        tagIds = new { type = "array", items = new { type = "integer" }, description = "按标签筛选" },
                        includeChildTags = new { type = "boolean", description = "是否包含子标签（默认 true）" },
                        includeArchived = new { type = "boolean", description = "是否包含已归档工单（默认 false）" }
                    }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_approve_plan",
                description = "批准 PlanReady 工单的方案并分配最新 Worktree 启动开发（供看板界面调用）。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer", description = "工单编号" },
                        launchNewSession = new { type = "boolean", description = "是否自动拉起新开发会话（默认 true）" }
                    }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_retry_task",
                description = "重新激活失败或已撤销的工单（供看板界面调用）。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new { taskId = new { type = "integer", description = "工单编号" } }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_start_task_now",
                description = "手动开始执行满足前置条件且槽位未满的排队工单（忽略暂停派发开关；供看板界面调用）。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new { taskId = new { type = "integer", description = "工单编号" } }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_requeue_task",
                description = "将异常无会话、远端会话已消失或持续僵死的执行中工单直接重置回排队重新派发（保留历史会话记录供一并归档；供看板界面调用）。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer", description = "工单编号" },
                        reason = new { type = "string", description = "可选重置原因说明" }
                    }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_update_runtime",
                description = "运行期调整自动派发开关、执行槽并发上限或托管测试并发上限（供看板界面调用）。",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        dispatchPaused = new { type = "boolean", description = "是否暂停自动派发新任务" },
                        maxConcurrency = new { type = "integer", description = "运行期并发上限（1-32）" },
                        maxConcurrentTestRuns = new { type = "integer", description = "运行期托管测试与合并验证并发槽位上限（1-16，全量与合并验证共用）" },
                        testMaxCpuCores = new { type = "integer", description = "后台测试与合并验证可用的逻辑核上限（0 表示不限，1..逻辑核总数-1 表示限核）" },
                        clearMergeLock = new { type = "boolean", description = "是否手动解除当前的合并冲突独占锁" }
                    }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_manage_worktrees",
                description = "扫描或清理已终结/无主工单残留的 Worktree（供看板界面调用）。",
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
                description = "抛弃主仓库所有本地改动，强制将本地 main 快进重置到远端最新提交（供看板界面调用）。",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        cleanUntracked = new { type = "boolean", description = "是否同时执行 git clean -fd 清理未跟踪文件" }
                    }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_manage_performance_plans",
                description = "查询、配置、开关、手动应用性能预设与定时性能计划规则（供看板界面调用）。",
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
                description = "列出全部运行环境适配器，或对指定适配器执行连通性探活、连接配置与模型列表刷新。",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        action = new { type = "string", @enum = new[] { "list", "probe", "connect", "refresh_models" }, description = "操作类型（默认 list）" },
                        adapterName = new { type = "string", description = "目标适配器名称（probe/connect/refresh_models 必填）" },
                        address = new { type = "string", description = "连接地址（connect 时使用，也兼容 lsAddress）" },
                        token = new { type = "string", description = "连接令牌（connect 时使用，也兼容 csrfToken）" },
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
                description = "探活重连或手动配置 Antigravity 连接信息（供看板界面调用）。",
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
                name = "board_list_tasks",
                description = "列出项目看板上的工单列表，支持按状态、时间范围、标签树、父工单与关键词筛选。",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        status = new { type = "string", description = "状态过滤：Draft/Blocked/Queued/Planning/PlanReady/Running/Waiting/MergeQueued/Done/Failed/Cancelled" },
                        activeOnly = new { type = "boolean", description = "是否仅返回未终结工单（排除 Done/Cancelled；建单前排查未完成前置单或潜在冲突时优先设为 true）" },
                        fromUtc = new { type = "string", description = "起始时间（ISO-8601）" },
                        toUtc = new { type = "string", description = "结束时间（ISO-8601）" },
                        filterTerminalOnly = new { type = "boolean", description = "时间筛选是否仅过滤已终结工单（默认 true）" },
                        search = new { type = "string", description = "关键词或工单编号" },
                        tagIds = new { type = "array", items = new { type = "integer" }, description = "标签 ID 列表" },
                        includeChildTags = new { type = "boolean", description = "按标签筛选时是否包含子标签（默认 true）" },
                        parentTaskId = new { type = "integer", description = "仅列出指定父工单下的子工单" },
                        includeArchived = new { type = "boolean", description = "是否包含已归档工单（默认 false）" }
                    }
                }
            },
            new
            {
                name = "board_get_task",
                description = "获取指定工单的完整详情，包括父子工单、标签、各阶段耗时、前置交付、Worktree、事件历史与未读信箱消息。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new { taskId = new { type = "integer", description = "工单编号" } }
                }
            },
            new
            {
                name = "board_create_task",
                description = "在看板上新建一条工单（建单前应先调用 board_list_tasks(activeOnly=true) 排查可能存在前置依赖或修改同一模块/文件的未完成工单并按需填入 dependencyIds，避免直接并行导致冲突；支持指定父工单 parentTaskId 派发子单、打标签与选择合入或分支交付模式）。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "title" },
                    properties = new
                    {
                        title = new { type = "string", description = "简洁明确的工单标题" },
                        description = new { type = "string", description = "详细需求说明、验收标准与背景约束" },
                        parentTaskId = new { type = "integer", description = "可选父工单编号（用于派发子单，与标签树独立）" },
                        priority = new { type = "integer", description = "优先级（0-1000，越大越优先，默认 50）" },
                        executionMode = new { type = "string", @enum = new[] { "AutoImplement", "PlanOnly" }, description = "AutoImplement=自动开发；PlanOnly=仅出方案等确认" },
                        autoMerge = new { type = "boolean", description = "true=验证并合入主分支；false=保留在任务分支待母单或人工验收" },
                        requireWalkthrough = new { type = "boolean", description = "是否要求完成前在工单专属存储空间提交 Walkthrough 文档（未填写不允许关闭；省略时顶层工单继承标签或项目默认设置，子单默认 false 仅由父单收尾会话统一编写）" },
                        dependencyIds = new { type = "array", items = new { type = "integer" }, description = "前置工单编号列表（建单前先核对现有未完成工单，将存在强依赖或同一模块冲突风险的工单加入此处）" },
                        tagIds = new { type = "array", items = new { type = "integer" }, description = "工单类型标签 ID 列表" },
                        attachmentIds = new { type = "array", items = new { type = "string" }, description = "已上传的附件 ID 列表" },
                        attachmentPaths = new { type = "array", items = new { type = "string" }, description = "本机图片或文件附件路径列表（支持绝对路径或相对仓库路径，自动复制入库并在子会话启动提示词中注入本地路径供文件读取工具读取）" },
                        publishImmediately = new { type = "boolean", description = "true=立即发布进入调度；false=先存草稿用于设置依赖，依赖配置完毕后默认应调用 board_publish_task 正式派发（除非用户明确要求保留草稿）" },
                        adapterName = new { type = "string", description = "可选运行环境适配器名称（留空则使用看板默认适配器）" },
                        model = new { type = "string", description = "可选模型 ID 或档位（可通过 board_list_models 查询各适配器可用模型）" },
                        verifyPreset = new { type = "string", description = "可选验证预设（default/skip 或项目自定义预设名）" }
                    }
                }
            },
            new
            {
                name = "board_create_task_batch",
                description = "一次性原子创建一组带有前后依赖或父子关系的工单，自动校验无环（设计师拆单时先用 board_create_task 创建草稿父单，再批量创建子单挂在该 parentTaskId 下，接着把父单的 dependencyIds 设为全部子单并用 board_bind_wait_session 绑定当前会话，发布全部子单与父单后运行 waitCommand 等待所有子单完成自动唤醒收尾）。",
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
                                    parentTempKey = new { type = "string", description = "指向本批次中另一条父工单的 tempKey" },
                                    priority = new { type = "integer" },
                                    executionMode = new { type = "string", @enum = new[] { "AutoImplement", "PlanOnly" } },
                                    autoMerge = new { type = "boolean" },
                                    requireWalkthrough = new { type = "boolean", description = "是否要求完成前提交 Walkthrough 文档（未填写不允许关闭；子单默认 false，仅由父单收尾会话统一编写）" },
                                    existingDependencyIds = new { type = "array", items = new { type = "integer" }, description = "依赖的现有未完成工单编号列表（避免与既有进行中/排队中工单直接并行冲突）" },
                                    dependsOnTempKeys = new { type = "array", items = new { type = "string" } },
                                    tagIds = new { type = "array", items = new { type = "integer" } },
                                    attachmentIds = new { type = "array", items = new { type = "string" }, description = "已上传附件 ID 列表" },
                                    attachmentPaths = new { type = "array", items = new { type = "string" }, description = "本机图片或文件附件路径列表（自动复制入库并注入给子会话）" },
                                    publishImmediately = new { type = "boolean", description = "false=先存草稿设好依赖后统一调用 board_publish_task 派发（推荐）；true=创建时直接发布" },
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
                description = "基于现有会话 ID 创建一张追踪工单（直接处于 Running 状态，不另开 Worktree 也不拉起新会话）。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "sessionId" },
                    properties = new
                    {
                        sessionId = new { type = "string", description = "现有会话 ID（例如 Antigravity conversationId）" },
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
                description = "更新未终结工单的标题、说明、优先级、模式、模型、标签、父工单、合入方式或前置依赖列表。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer", description = "工单编号" },
                        title = new { type = "string" },
                        description = new { type = "string" },
                        parentTaskId = new { type = "integer" },
                        clearParentTaskId = new { type = "boolean" },
                        priority = new { type = "integer" },
                        executionMode = new { type = "string", @enum = new[] { "AutoImplement", "PlanOnly" } },
                        autoMerge = new { type = "boolean" },
                        requireWalkthrough = new { type = "boolean", description = "是否要求完成前提供 Walkthrough 文档" },
                        walkthroughDocPath = new { type = "string", description = "工单存储空间内的 Walkthrough 相对路径（如 walkthrough.md）" },
                        clearWalkthroughDocPath = new { type = "boolean" },
                        planDocPath = new { type = "string", description = "工单存储空间内的方案文档相对路径（如 plan.md）" },
                        adapterName = new { type = "string" },
                        model = new { type = "string" },
                        verifyPreset = new { type = "string" },
                        dependencyIds = new { type = "array", items = new { type = "integer" } },
                        tagIds = new { type = "array", items = new { type = "integer" } },
                        attachmentIds = new { type = "array", items = new { type = "string" }, description = "可选：全量同步工单附件 ID 列表（替换当前附件集合）" },
                        addAttachmentPaths = new { type = "array", items = new { type = "string" }, description = "可选：增量追加本机图片或文件路径到工单附件" },
                        removeAttachmentIds = new { type = "array", items = new { type = "string" }, description = "可选：要移除的工单附件 ID 列表" }
                    }
                }
            },
            new
            {
                name = "board_complete_task",
                description = "将绑定现有会话或进行中的工单标记为已完成，并立即解锁下游工单。若工单开启了 requireWalkthrough，未填写并落盘 Walkthrough 文档将被拦截。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        commitHash = new { type = "string" },
                        summary = new { type = "string" },
                        walkthroughDocPath = new { type = "string", description = "可选：工单存储空间内 Walkthrough 相对路径（如 walkthrough.md）" },
                        walkthroughContent = new { type = "string", description = "可选：直接写入工单存储空间的 Walkthrough Markdown 正文并自动登记" }
                    }
                }
            },
            new
            {
                name = "board_bind_wait_session",
                description = "将当前设计师会话登记至统筹父单关联会话列表（默认 wakeExistingSession=false：无需长挂后台等待命令，全部前置完成后由看板自动新开干净的收尾会话，新旧会话均记入父单下以便一并归档；仅当显式传入 wakeExistingSession=true 时才启用旧原会话挂起唤醒模式）。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId", "sessionId" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        sessionId = new { type = "string" },
                        sessionTitle = new { type = "string" },
                        wakeExistingSession = new { type = "boolean", description = "默认 false（推荐，子单完成后自动拉起轻量化收尾会话，避免长时间挂起触发空闲唤醒消耗冷缓存）；true 表示沿用旧的原会话长挂等待唤醒模式" }
                    }
                }
            },
            new
            {
                name = "board_switch_to_new_session",
                description = "将绑定等待唤醒的工单改回“由调度器新开会话启动”模式。",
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
                description = "将草稿状态的工单正式发布进入调度。",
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
                description = "撤销未完成的工单，并指定下游依赖处理策略。",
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
                description = "Plan-only 任务完成方案设计后调用，将状态切为 PlanReady 并暂停等待人工确认。推荐将方案文档写入工单存储空间（可直接传 planContent 自动落盘为 plan.md）。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId", "summary" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        summary = new { type = "string" },
                        planDocPath = new { type = "string", description = "工单存储空间内方案文档相对路径（推荐 plan.md）" },
                        planContent = new { type = "string", description = "可选：直接将方案 Markdown 正文写入工单存储空间（默认 plan.md）" }
                    }
                }
            },
            new
            {
                name = "board_start_implementation",
                description = "用户在 Plan-only 会话中同意开工后调用：创建专属 Worktree 并切为开发中状态。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new { taskId = new { type = "integer" } }
                }
            },
            new
            {
                name = "board_submit_for_merge",
                description = "在 Worktree 内完成开发、测试与 git commit 后调用：AutoMerge=true 时进入串行合并队列即可结束本会话；AutoMerge=false 时校验分支提交并标记为分支交付完成。若工单开启了 requireWalkthrough 且未填写 Walkthrough 文档会被立即拦截。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId", "summary" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        summary = new { type = "string" },
                        acknowledgeMessages = new { type = "boolean", description = "若已查阅并处理未读指令，设为 true 放行提交" },
                        skipTestCheck = new { type = "boolean", description = "可选：仅在极特殊人工授权场景下跳过提交前托管测试校验（默认 false）" },
                        walkthroughDocPath = new { type = "string", description = "可选：工单存储空间内 Walkthrough 文档相对路径（如 walkthrough.md）" },
                        walkthroughContent = new { type = "string", description = "可选：直接写入工单存储空间的 Walkthrough Markdown 正文并自动登记" }
                    }
                }
            },
            new
            {
                name = "board_archive_task",
                description = "归档（或取消归档）看板工单，并同步将该工单历史关联的全部 Antigravity 会话一并归档（或取消归档）；归档父工单时会自动递归归档其全部子工单及关联会话。",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        taskId = new { type = "integer", description = "单条工单编号（批量传入 taskIds 时可选）" },
                        taskIds = new { type = "array", items = new { type = "integer" }, description = "可选：批量归档/取消归档的工单编号列表（毫秒级提交并在后台并行同步会话；归档时自动递归包含子工单）" },
                        archived = new { type = "boolean", description = "true=归档（默认）；false=取消归档" },
                        includeSubtasks = new { type = "boolean", description = "取消归档时是否同时取消归档全部子工单（归档时默认始终递归包含子工单）" },
                        syncInBackground = new { type = "boolean", description = "true=立即提交归档并在后台异步同步外部会话（看板界面默认开启）" },
                        waitForSessionSync = new { type = "boolean", description = "true=同步等待外部会话全部归档完毕后再返回" }
                    }
                }
            },
            new
            {
                name = "board_report_blocked",
                description = "遇到无法自行决断的阻塞或异常时调用，将工单暂停并通知人工介入。",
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
                description = "管理树形工单类型标签（列出、创建、重命名/改父级/配默认模型与验证预设、删除、补充导入默认标签）。",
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
                        defaultRequireWalkthrough = new { type = "boolean", description = "该标签下工单默认是否要求 Walkthrough 文档" },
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
                description = "查看各运行环境（如 antigravity）的可用模型表，或添加/移除自定义模型选项。",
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
                description = "当前工单进入限时等待状态（临时释放并发槽，默认 300 秒，最大 3600 秒），等待指定子单/协作工单完成或等待信箱消息；返回轻量后台等待命令，超时、目标完成、收到消息或用户强制唤醒时自动唤醒并吐出所有未读消息。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "callerTaskId" },
                    properties = new
                    {
                        callerTaskId = new { type = "integer", description = "发起等待的当前工单编号" },
                        targetTaskIds = new { type = "array", items = new { type = "integer" }, description = "等待的目标工单编号列表（可为空以仅等待信箱消息）" },
                        mode = new { type = "string", @enum = new[] { "All", "Any" }, description = "All=全部目标完成后唤醒；Any=任一完成后唤醒" },
                        timeoutSeconds = new { type = "integer", description = "最大等待秒数（默认 300，范围 10-3600）" },
                        reason = new { type = "string", description = "等待原因说明" }
                    }
                }
            },
            new
            {
                name = "board_inspect_task_commits",
                description = "只读检查指定工单的分支提交列表、领先/落后主干数、工作区未提交文件和变更文件统计。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        maxCommits = new { type = "integer", description = "最多返回提交条数（默认 20，最大 100）" },
                        includeDiffStat = new { type = "boolean", description = "是否包含改动文件统计（默认 true）" }
                    }
                }
            },
            new
            {
                name = "board_send_message",
                description = "通过工单持久化信箱向目标工单发送紧急协调消息、参考图或文件附件（支持纯文字、纯附件或文字+附件）。目标若正在等待会实时唤醒，否则在调用工具/交卷前/超时唤醒时收到。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "targetTaskId" },
                    properties = new
                    {
                        targetTaskId = new { type = "integer", description = "接收消息的目标工单编号" },
                        content = new { type = "string", description = "消息正文（当附带附件时可省略）" },
                        attachmentIds = new { type = "array", items = new { type = "string" }, description = "已上传的附件 ID 列表" },
                        attachmentPaths = new { type = "array", items = new { type = "string" }, description = "本机图片或文件附件路径列表（自动复制入库，接收方可直接用文件读取工具读取返回的 storagePath）" },
                        fromTaskId = new { type = "integer", description = "发送方工单编号（可选）" },
                        fromSessionId = new { type = "string", description = "发送方会话 ID（可选）" },
                        senderRole = new { type = "string", @enum = new[] { "User", "Agent", "System" } },
                        kind = new { type = "string", @enum = new[] { "Instruction", "Question", "Reply", "Notice" } }
                    }
                }
            },
            new
            {
                name = "board_manage_attachments",
                description = "管理工单专属存储空间内的文档、相对路径图片与附件：列出文件树、读写/局部编辑 Markdown 与文本文档、从本机路径导入到指定相对路径、Base64 上传、读取二进制内容或删除文件（归档后依然保留可查）。",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        action = new
                        {
                            type = "string",
                            @enum = new[] { "list", "import_path", "upload_base64", "write_text", "edit_text", "read_text", "read_content", "delete" },
                            description = "操作类型：list=列出工单存储空间文件与附件；write_text=创建或覆盖文本/Markdown文档；edit_text=精准局部替换或追加文档；read_text=按行读取文本文档；import_path/upload_base64=导入图片或文件（支持 relativePath）；read_content=读取二进制 Base64；delete=删除"
                        },
                        taskId = new { type = "integer", description = "工单编号（list / write_text / edit_text 必填；其他操作按需填写）" },
                        messageId = new { type = "integer", description = "可选消息编号" },
                        includeMessages = new { type = "boolean", description = "list 时是否同时返回消息栏附件（默认 true）" },
                        relativePath = new { type = "string", description = "工单存储空间内的相对路径（例如 plan.md、walkthrough.md、docs/spec.md、assets/arch.png）" },
                        overwrite = new { type = "boolean", description = "import_path / upload_base64 指定 relativePath 时是否允许覆盖同名文件（默认 false）" },
                        content = new { type = "string", description = "write_text 必填：UTF-8 文本/Markdown 内容" },
                        oldText = new { type = "string", description = "edit_text 可选：待替换的原文片段" },
                        newText = new { type = "string", description = "edit_text 可选：替换后的新内容" },
                        replaceAll = new { type = "boolean", description = "edit_text 可选：是否替换所有匹配项（默认 false）" },
                        appendText = new { type = "string", description = "edit_text 可选：追加到文档末尾的内容" },
                        markAsPlan = new { type = "boolean", description = "write_text 可选：同步登记为本工单的方案文档（planDocPath）" },
                        markAsWalkthrough = new { type = "boolean", description = "write_text 可选：同步登记为本工单的 Walkthrough 文档（walkthroughDocPath）" },
                        startLine = new { type = "integer", description = "read_text 可选：起始行号（从 1 开始）" },
                        endLine = new { type = "integer", description = "read_text 可选：结束行号（含）" },
                        localPath = new { type = "string", description = "import_path 必填：本机文件绝对路径或相对仓库路径" },
                        fileName = new { type = "string", description = "upload_base64 必填：文件名" },
                        mimeType = new { type = "string", description = "upload_base64 可选：MIME 类型" },
                        contentBase64 = new { type = "string", description = "upload_base64 必填：文件内容 Base64 或 Data URL" },
                        caption = new { type = "string", description = "可选：文档、图片或文件简短说明" },
                        attachmentId = new { type = "string", description = "read_text / read_content / delete 可选：附件 ID（也可改传 taskId + relativePath）" }
                    }
                }
            },
            new
            {
                name = "board_list_messages",
                description = "查看指定工单信箱中的消息记录，可选仅查看未读并标记已读或已确认。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        unreadOnly = new { type = "boolean" },
                        markRead = new { type = "boolean", description = "读取后是否标为已读（默认 true）" },
                        ackAll = new { type = "boolean", description = "是否同时将全部消息标为已确认（默认 false）" }
                    }
                }
            },
            new
            {
                name = "board_force_wake",
                description = "强制唤醒处于等待状态的工单并立即吐出其未读信箱消息。",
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
                description = "获取指定时间窗口内的工单各阶段耗时段与时间-并行度统计曲线。",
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
                description = "管理定时任务（按固定间隔或 5 段 Cron 表达式定时创建工单；支持配置本地前置检查命令 PrecheckCommand，健康时 0 Token 静默跳过，发现问题时按标准化 JSON 协议按问题类型分模型建单并按类型防重；未配置前置检查时上单未完成自动拦截）。支持 list / create / update / delete / toggle / trigger_now / clear_warning。",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        action = new { type = "string", @enum = new[] { "list", "create", "update", "delete", "toggle", "trigger_now", "clear_warning" } },
                        scheduleId = new { type = "integer", description = "定时任务 ID" },
                        name = new { type = "string", description = "定时任务名称" },
                        enabled = new { type = "boolean", description = "是否启用" },
                        scheduleKind = new { type = "string", @enum = new[] { "Interval", "Cron" }, description = "调度类型：Interval=固定分钟间隔；Cron=标准 5 段 Cron（按本机时区）" },
                        intervalMinutes = new { type = "integer", description = "固定间隔分钟数（1-43200）" },
                        cronExpression = new { type = "string", description = "5 段 Cron 表达式（分 时 日 月 周，如 0 9 * * *）" },
                        taskTitleTemplate = new { type = "string", description = "工单标题模板（支持 {date}/{time}/{datetime}/{run} 占位符；开启前置检查时作为默认回退标题）" },
                        taskDescription = new { type = "string", description = "工单详细说明与验收标准（开启前置检查时作为默认回退说明）" },
                        priority = new { type = "integer", description = "优先级（0-1000）" },
                        executionMode = new { type = "string", @enum = new[] { "AutoImplement", "PlanOnly" } },
                        autoMerge = new { type = "boolean" },
                        requireWalkthrough = new { type = "boolean", description = "是否要求完成前提供 Walkthrough 文档" },
                        walkthroughDocPath = new { type = "string", description = "工单存储空间内的 Walkthrough 相对路径（如 walkthrough.md）" },
                        clearWalkthroughDocPath = new { type = "boolean" },
                        planDocPath = new { type = "string", description = "工单存储空间内的方案文档相对路径（如 plan.md）" },
                        adapterName = new { type = "string" },
                        model = new { type = "string" },
                        verifyPreset = new { type = "string" },
                        tagIds = new { type = "array", items = new { type = "integer" } },
                        publishImmediately = new { type = "boolean", description = "创建工单后是否立即发布进入调度（默认 true）" },
                        precheckCommand = new { type = "string", description = "可选：本地前置检查命令（定时到期后先以 0 Token 执行，输出标准协议 JSON；留空则沿用直接建单）" },
                        clearPrecheckCommand = new { type = "boolean", description = "更新时设为 true 可清空已配置的前置检查命令" },
                        precheckTimeoutSeconds = new { type = "integer", description = "前置检查命令超时秒数（默认 120，范围 5-1800）" }
                    }
                }
            },
            new
            {
                name = "board_run_tests",
                description = "将工单的构建/测试/质量检查任务托管给 AgentBoard 全局测试队列统一执行（受全局并发槽位限制，避免多 Agent 同时跑测打满 CPU）。返回 waitTestCommand，请立即以非守护后台命令运行并结束本轮零消耗等待。若在干净提交上通过完整预设，后续提交合并且变基到主干无代码文件冲突时，合并队列将直接复用结果跳过重复验证。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer", description = "工单编号" },
                        verifyPreset = new { type = "string", description = "可选验证预设名（默认使用工单配置的 verifyPreset，如 default / affected / fast / docs-only）" },
                        filter = new { type = "string", description = "可选定向测试过滤表达式（传入后执行 dotnet build + dotnet test --filter，仅用于开发期快速回归）" },
                        testTarget = new { type = "string", description = "可选测试解决方案或项目路径（仅配合 filter 使用，省略时优先使用项目配置的 defaultTestTarget 或自动探测根目录解决方案）" },
                        skipConflictPrecheck = new { type = "boolean", description = "可选：是否跳过测试前的无损合并冲突预检（默认 false；检测到与基线存在冲突时会提前拦截并提示先 rebase）" }
                    }
                }
            },
            new
            {
                name = "board_get_test_queue",
                description = "查询 AgentBoard 全局托管测试队列状态（运行中、排队中、最近完成记录与并发上限），或按 runId 查询单次运行详情。",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        runId = new { type = "string", description = "可选单次托管测试运行编号，省略则返回完整队列快照" }
                    }
                }
            },
            new
            {
                name = "board_get_logs",
                description = "查询 AgentBoard 服务端运行日志、列出滚动日志文件与托管测试日志文件，或读取指定日志文件末尾内容，便于调查运行问题。",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        action = new { type = "string", @enum = new[] { "recent", "files", "read_file" }, description = "recent=查内存最近结构化日志（默认）；files=列日志文件；read_file=读指定日志文件尾部" },
                        level = new { type = "string", @enum = new[] { "Trace", "Debug", "Information", "Warning", "Error", "Critical" }, description = "recent 可选：最低日志级别过滤" },
                        category = new { type = "string", description = "recent 可选：日志分类关键字" },
                        search = new { type = "string", description = "recent 可选：正文或异常关键字" },
                        taskId = new { type = "integer", description = "recent 可选：按工单编号过滤" },
                        limit = new { type = "integer", description = "recent 可选：返回条数（默认 200，最大 1000）" },
                        afterId = new { type = "integer", description = "recent 可选：增量拉取大于该 ID 的新日志" },
                        kind = new { type = "string", @enum = new[] { "all", "server", "test" }, description = "files / read_file 可选：日志类型（server=服务端日志，test=托管测试日志）" },
                        file = new { type = "string", description = "read_file 必填：日志文件名（例如 agentboard-20261208.log 或 run-xxx.log）" },
                        tailLines = new { type = "integer", description = "read_file 可选：读取尾部行数（默认 400，最大 5000）" }
                    }
                }
            },
            new
            {
                name = "board_manage_repositories",
                description = "管理 AgentBoard 登记的多个本地 Git 仓库与逐用户配置（~/.agentboard/user-config.json）：支持列出仓库、添加已有本地仓库、创建并初始化新 Git 仓库、切换当前活跃仓库、移除仓库及修改用户默认 Harness 适配器/模型。",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        action = new { type = "string", @enum = new[] { "list", "add", "create", "update", "switch", "remove", "get_user_config", "update_user_config", "browse_fs", "create_dir" }, description = "操作类型（默认 list）" },
                        repoId = new { type = "string", description = "update / switch / remove 必填：目标仓库 ID" },
                        path = new { type = "string", description = "add / create 必填：本地仓库目录绝对路径" },
                        name = new { type = "string", description = "add / create 可选：仓库显示名称" },
                        baseBranch = new { type = "string", description = "add / create 可选：默认主分支名（如 main）" },
                        createDirectory = new { type = "boolean", description = "add 可选：目录不存在时是否自动创建（create 模式默认 true）" },
                        initializeGit = new { type = "boolean", description = "add 可选：若非 Git 目录是否自动执行 git init（create 模式默认 true）" },
                        createInitialCommit = new { type = "boolean", description = "create 可选：初始化空仓时是否自动创建首个提交以立即支持 worktree（默认 true）" },
                        activate = new { type = "boolean", description = "add / create 可选：登记后是否立即切换为当前活跃仓库（默认 true）" },
                        requireWalkthrough = new { type = "boolean", description = "add / create / update 可选：仓库级 Walkthrough 开关（默认 false 关闭；开启后该仓库新工单默认强制要求提交 Walkthrough）" },
                        force = new { type = "boolean", description = "remove 可选：仓库仍有执行中任务时是否强制从看板移除（不删除磁盘代码）" },
                        defaultAdapter = new { type = "string", description = "update_user_config 可选：用户默认执行环境（auto / paseo / deepseek-harness / claude-code / codex / antigravity 等）" },
                        defaultModel = new { type = "string", description = "update_user_config 可选：用户默认模型名" },
                        defaultWorktreeRoot = new { type = "string", description = "update_user_config 可选：用户默认 Worktree 根目录" },
                        serverHost = new { type = "string", description = "update_user_config 可选：默认监听主机" },
                        serverPort = new { type = "integer", description = "update_user_config 可选：默认监听端口" },
                        mode = new { type = "string", description = "browse_fs 可选：directory（默认）或 all" },
                        includeHidden = new { type = "boolean", description = "browse_fs 可选：是否显示隐藏项" },
                        parentPath = new { type = "string", description = "create_dir 必填：父目录路径" },
                        folderName = new { type = "string", description = "create_dir 必填：新文件夹名称" }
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
