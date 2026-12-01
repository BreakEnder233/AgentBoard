using AgentBoard.Server.Constants;

namespace AgentBoard.Server.Mcp;

public static class McpToolCatalog
{
    public static IReadOnlyList<object> BuildToolDefinitions()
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
                description = "打开 AgentBoard 任务编排看板界面，查看工单进度、依赖关系、方案审批与合并队列。",
                inputSchema = new
                {
                    type = "object",
                    properties = new { }
                },
                _meta = paneEntrypointMeta
            },
            new
            {
                name = "board_get_snapshot",
                description = "获取看板完整快照、适配器就绪状态与配置信息（供看板界面调用）。",
                inputSchema = new
                {
                    type = "object",
                    properties = new { }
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
                    properties = new
                    {
                        taskId = new { type = "integer", description = "工单编号" }
                    }
                },
                _meta = appOnlyMeta
            },
            new
            {
                name = "board_list_tasks",
                description = "列出当前项目看板上的工单列表（可按状态筛选），便于了解现有任务 ID、优先级、状态与合入提交哈希。",
                inputSchema = new
                {
                    type = "object",
                    properties = new
                    {
                        status = new
                        {
                            type = "string",
                            description = "可选状态过滤：Draft/Blocked/Queued/Planning/PlanReady/Running/MergeQueued/Done/Failed/Cancelled"
                        }
                    }
                }
            },
            new
            {
                name = "board_get_task",
                description = "获取指定工单的完整详情，包括需求说明、前置工单交付摘要与提交哈希、后置依赖、Worktree 路径和事件历史。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer", description = "工单编号" }
                    }
                }
            },
            new
            {
                name = "board_create_task",
                description = "在看板上新建一条工单。和用户讨论完需求后调用此工具发布任务或保存为草稿。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "title" },
                    properties = new
                    {
                        title = new { type = "string", description = "简洁明确的工单标题" },
                        description = new { type = "string", description = "详细需求说明、验收标准与背景约束" },
                        priority = new { type = "integer", description = "优先级（0-1000，越大越优先，默认 50）" },
                        executionMode = new { type = "string", @enum = new[] { "AutoImplement", "PlanOnly" }, description = "AutoImplement=自动开发并合入；PlanOnly=仅出方案等用户确认" },
                        dependencyIds = new { type = "array", items = new { type = "integer" }, description = "前置工单编号列表" },
                        publishImmediately = new { type = "boolean", description = "true=立即发布进入调度；false=先存为草稿（默认 false）" },
                        adapterName = new { type = "string", description = "可选执行器名（如 antigravity/claude-code/codex）" },
                        model = new { type = "string", description = "可选模型档位或名称（如 pro/flash）" },
                        verifyPreset = new { type = "string", description = "可选验证预设（default/skip 或项目自定义预设名）" }
                    }
                }
            },
            new
            {
                name = "board_create_task_batch",
                description = "一次性原子创建一组带有前后依赖关系的工单。通过 tempKey 与 dependsOnTempKeys 在同一批内表达依赖图，自动校验无环。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "tasks" },
                    properties = new
                    {
                        tasks = new
                        {
                            type = "array",
                            description = "要创建的工单数组",
                            items = new
                            {
                                type = "object",
                                required = new[] { "tempKey", "title" },
                                properties = new
                                {
                                    tempKey = new { type = "string", description = "本批次内唯一临时键（如 step-1）" },
                                    title = new { type = "string", description = "工单标题" },
                                    description = new { type = "string", description = "工单详细说明与验收标准" },
                                    priority = new { type = "integer", description = "优先级（0-1000，默认 50）" },
                                    executionMode = new { type = "string", @enum = new[] { "AutoImplement", "PlanOnly" } },
                                    existingDependencyIds = new { type = "array", items = new { type = "integer" }, description = "依赖的已有工单 ID" },
                                    dependsOnTempKeys = new { type = "array", items = new { type = "string" }, description = "依赖的本批次其他工单 tempKey" },
                                    publishImmediately = new { type = "boolean", description = "是否立即发布（默认 false 存草稿）" },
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
                description = "基于现有会话 ID 创建一张追踪工单（直接处于 Running 状态，不另开 Worktree 也不拉起新会话）。其他工单可将其设为前置依赖，并在其完成合并推送后自动或手动标记完成以解锁下游。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "sessionId" },
                    properties = new
                    {
                        sessionId = new { type = "string", description = "现有会话 ID（例如 Antigravity conversationId）" },
                        title = new { type = "string", description = "可选标题；留空时自动从目标会话读取标题" },
                        description = new { type = "string", description = "可选说明" },
                        priority = new { type = "integer", description = "优先级（0-1000，默认 50）" },
                        adapterName = new { type = "string", description = "运行环境名（默认 antigravity）" },
                        autoCompleteOnIdlePush = new { type = "boolean", description = "true=监听到会话空闲且主分支出现新提交时自动标记完成；false=等待人工或工具手动标为完成（默认 false）" }
                    }
                }
            },
            new
            {
                name = "board_update_task",
                description = "更新未终结工单的标题、说明、优先级、执行模式或前置依赖列表（自动校验无环并重算阻塞/就绪状态）。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer", description = "工单编号" },
                        title = new { type = "string" },
                        description = new { type = "string" },
                        priority = new { type = "integer" },
                        executionMode = new { type = "string", @enum = new[] { "AutoImplement", "PlanOnly" } },
                        dependencyIds = new { type = "array", items = new { type = "integer" }, description = "完整替换前置工单 ID 列表" }
                    }
                }
            },
            new
            {
                name = "board_complete_task",
                description = "将绑定现有会话或进行中的工单标记为已完成（可自动读取主分支最新提交哈希），并立即解锁所有依赖它的下游工单。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer", description = "工单编号" },
                        commitHash = new { type = "string", description = "可选合入提交哈希；留空时自动读取当前主分支最新提交哈希" },
                        summary = new { type = "string", description = "可选完成摘要（会传递给下游依赖工单）" }
                    }
                }
            },
            new
            {
                name = "board_bind_wait_session",
                description = "将当前会话绑定到指定待执行工单上（WakeBoundSession 模式）。工单前置满足后将直接唤醒当前会话而不再新开会话；调用后会返回一条轻量后台等待命令，在当前会话后台运行该命令并结束本轮即可零消耗等待自动唤醒。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId", "sessionId" },
                    properties = new
                    {
                        taskId = new { type = "integer", description = "目标工单编号（处于 Draft/Blocked/Queued/Failed）" },
                        sessionId = new { type = "string", description = "当前会话 ID（可从环境变量 ANTIGRAVITY_CONVERSATION_ID 获取）" },
                        sessionTitle = new { type = "string", description = "可选会话展示标题" }
                    }
                }
            },
            new
            {
                name = "board_switch_to_new_session",
                description = "将绑定等待唤醒的工单改回“由调度器新开会话启动”模式（用于原会话离线或重启后的兜底）。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer", description = "工单编号" }
                    }
                }
            },
            new
            {
                name = "board_publish_task",
                description = "将草稿状态的工单正式发布（无未完成前置时立即排队调度，否则进入阻塞等待前置完成）。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer", description = "工单编号" }
                    }
                }
            },
            new
            {
                name = "board_cancel_task",
                description = "撤销未完成的工单，并可指定对下游依赖任务的处理策略。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        cascadePolicy = new
                        {
                            type = "string",
                            @enum = new[] { "KeepDependentsBlocked", "DetachDependents", "CancelDependents" },
                            description = "对下游工单策略：保持阻塞 / 解除对此工单的依赖 / 连带取消全部下游"
                        },
                        cleanupWorktree = new { type = "boolean", description = "是否同时删除对应 Worktree 目录" },
                        reason = new { type = "string", description = "撤销原因" }
                    }
                }
            },
            new
            {
                name = "board_submit_plan",
                description = "Plan-only 任务完成方案设计后调用，将状态切为 PlanReady 并暂停等待人工确认。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId", "summary" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        summary = new { type = "string", description = "方案核心摘要与关键改动点" },
                        planDocPath = new { type = "string", description = "可选方案文档路径" }
                    }
                }
            },
            new
            {
                name = "board_start_implementation",
                description = "当用户在 Plan-only 会话中明确同意开工后调用：基于最新主分支创建专属 Worktree 并切为开发中状态，返回工作目录与分支名。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId" },
                    properties = new
                    {
                        taskId = new { type = "integer" }
                    }
                }
            },
            new
            {
                name = "board_submit_for_merge",
                description = "在 Worktree 内完成编码、测试与 git commit 后调用，把工单送入串行合并与验证队列，自动 rebase、验证并推送主分支。",
                inputSchema = new
                {
                    type = "object",
                    required = new[] { "taskId", "summary" },
                    properties = new
                    {
                        taskId = new { type = "integer" },
                        summary = new { type = "string", description = "改动说明与验证结果摘要（会传递给下游依赖工单）" }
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
                        reason = new { type = "string", description = "阻塞原因与需要用户决断的问题" }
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
