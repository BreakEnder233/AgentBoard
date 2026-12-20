using AgentBoard.Adapters.Constants;

namespace AgentBoard.Adapters.Models;

/// <summary>
/// 描述目标运行环境在提示词和工具指引中使用的能力与文案配置。
/// </summary>
public sealed class HarnessPromptProfile
{
    public string FileReadToolHint { get; init; } = AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC;
    public bool SupportsSubagentDelegation { get; init; }
    public bool SupportsPerSessionMcpBinding { get; init; }
    public bool SupportsReadOnlyLaunchMode { get; init; }
    public string SubagentGuidance { get; init; } = string.Empty;
    public string WaitCommandGuidance { get; init; } = string.Empty;
    public string IdleNoticeGuidance { get; init; } = string.Empty;
    public string AuditSubagentGuidance { get; init; } = string.Empty;

    public static HarnessPromptProfile Antigravity { get; } = new()
    {
        FileReadToolHint = AdapterConsts.PROMPT_FILE_READ_TOOL_ANTIGRAVITY,
        SupportsSubagentDelegation = true,
        SupportsPerSessionMcpBinding = false,
        SupportsReadOnlyLaunchMode = false,
        SubagentGuidance = "大范围只读摸底优先委派 `invoke_subagent(TypeName=\"research\", ...)`（按复杂度选 `flash`/`flash_lite`）返回精简结论。",
        WaitCommandGuidance = "立即以非守护后台命令运行（`WaitMsBeforeAsync=500`, `IsDaemon=false`，严禁设置 `NotificationTimeoutSeconds`）并结束本轮等待",
        IdleNoticeGuidance = "等待期间若收到 30 分钟闲置提醒且命令未退出，勿调用工具轮询，直接简短回复继续等待并结束本轮。",
        AuditSubagentGuidance = "每轮须用 `invoke_subagent` 新开独立只读审查子代理（`research` 或只读 `self`，`Role` 标明轮次），严禁复用历史轮次的子代理。"
    };

    public static HarnessPromptProfile Paseo { get; } = new()
    {
        FileReadToolHint = AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC,
        SupportsSubagentDelegation = true,
        SupportsPerSessionMcpBinding = true,
        SupportsReadOnlyLaunchMode = true,
        SubagentGuidance = "大范围只读摸底优先用宿主子代理或 Paseo `create_agent` 返回精简结论。",
        WaitCommandGuidance = "以非守护后台命令运行并结束本轮等待（若宿主支持 `WaitMsBeforeAsync=500, IsDaemon=false` 请启用且勿设超时提醒）",
        IdleNoticeGuidance = "等待期间若收到闲置提醒且等待命令未退出，严禁轮询，直接简短回复继续等待并结束本轮。",
        AuditSubagentGuidance = "每轮优先用宿主子代理或 Paseo `create_agent` 新开只读独立审查代理（严禁复用历史轮次的子代理）；不可用时降级为 `board_create_task(executionMode=\"PlanOnly\")` + `board_wait_tasks`。"
    };

    public static HarnessPromptProfile ClaudeCode { get; } = new()
    {
        FileReadToolHint = AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC,
        SupportsSubagentDelegation = true,
        SupportsPerSessionMcpBinding = true,
        SupportsReadOnlyLaunchMode = true,
        SubagentGuidance = "大范围只读摸底优先用独立子代理返回精简结论。",
        WaitCommandGuidance = "在后台运行返回的等待命令并结束本轮等待，切勿轮询",
        IdleNoticeGuidance = string.Empty,
        AuditSubagentGuidance = "每轮优先用 Claude Code 内置子代理工具（`Agent`/`Task`）新开只读独立审查子代理（严禁复用历史轮次的子代理）；不可用时降级为 `board_create_task(executionMode=\"PlanOnly\")` + `board_wait_tasks`。"
    };

    public static HarnessPromptProfile Codex { get; } = new()
    {
        FileReadToolHint = AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC,
        SupportsSubagentDelegation = true,
        SupportsPerSessionMcpBinding = true,
        SupportsReadOnlyLaunchMode = true,
        SubagentGuidance = "大范围只读摸底可委派独立子代理返回精简结论。",
        WaitCommandGuidance = "在后台运行返回的等待命令并结束本轮等待，切勿轮询",
        IdleNoticeGuidance = string.Empty,
        AuditSubagentGuidance = "每轮优先用 Codex 子代理工具（如 `spawn_agent`）新开只读独立审查子代理（严禁复用历史轮次的子代理）；不可用时降级为 `board_create_task(executionMode=\"PlanOnly\")` + `board_wait_tasks`。"
    };

    public static HarnessPromptProfile RemoteBridge { get; } = new()
    {
        FileReadToolHint = AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC,
        SupportsSubagentDelegation = true,
        SupportsPerSessionMcpBinding = false,
        SupportsReadOnlyLaunchMode = false,
        SubagentGuidance = "大范围只读摸底优先用远程宿主子代理返回精简结论。",
        WaitCommandGuidance = "在后台运行返回的等待命令并结束本轮等待，切勿轮询",
        IdleNoticeGuidance = string.Empty,
        AuditSubagentGuidance = "每轮优先用远程宿主子代理新开只读独立审查子代理（严禁复用历史轮次的子代理）；不可用时降级为 `board_create_task(executionMode=\"PlanOnly\")` + `board_wait_tasks`。"
    };

    public static HarnessPromptProfile Generic { get; } = new()
    {
        FileReadToolHint = AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC,
        SupportsSubagentDelegation = false,
        SupportsPerSessionMcpBinding = false,
        SupportsReadOnlyLaunchMode = false,
        SubagentGuidance = string.Empty,
        WaitCommandGuidance = "在后台运行返回的等待命令并结束本轮等待，切勿轮询",
        IdleNoticeGuidance = string.Empty,
        AuditSubagentGuidance = "每轮优先用当前运行环境子代理新开只读审查子代理（严禁复用历史轮次的子代理）；不可用时降级为 `board_create_task(executionMode=\"PlanOnly\")` + `board_wait_tasks`。"
    };
}
