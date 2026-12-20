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
    public string SubagentGuidance { get; init; } = string.Empty;
    public string WaitCommandGuidance { get; init; } = string.Empty;
    public string IdleNoticeGuidance { get; init; } = string.Empty;
    public string AuditSubagentGuidance { get; init; } = string.Empty;

    public static HarnessPromptProfile Antigravity { get; } = new()
    {
        FileReadToolHint = AdapterConsts.PROMPT_FILE_READ_TOOL_ANTIGRAVITY,
        SupportsSubagentDelegation = true,
        SupportsPerSessionMcpBinding = false,
        SubagentGuidance = "需要摸底多个陌生模块、通读大型配置/源码文件或排查长日志时，优先委派 `invoke_subagent(TypeName=\"research\", ...)` 返回精简结论，并按调研复杂度显式选用合适的轻量模型档位（如 `flash` / `flash_lite`），避免把整篇大文件塞进主开发会话。",
        WaitCommandGuidance = "立即以非守护后台命令运行返回的等待命令（`WaitMsBeforeAsync=500`, `IsDaemon=false`，**严禁设置 `NotificationTimeoutSeconds`**）并结束本轮等待",
        IdleNoticeGuidance = "等待期间若收到系统 30 分钟自动闲置提醒且命令未退出，请勿调用任何工具轮询，直接简短回复继续等待并结束本轮。",
        AuditSubagentGuidance = "每轮必须使用 `invoke_subagent` 新开独立只读审查子代理（如 `TypeName=\"research\"` 或严格约束仅只读审查不改代码的 `TypeName=\"self\"`，`Role` 标明轮次如 `\"独立代码审计员-第1轮\"`），严禁复用历史轮次的子代理或会话。"
    };

    public static HarnessPromptProfile Paseo { get; } = new()
    {
        FileReadToolHint = AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC,
        SupportsSubagentDelegation = true,
        SupportsPerSessionMcpBinding = true,
        SubagentGuidance = "需要摸底多个陌生模块、通读大型源码/配置或排查长日志时，优先使用当前宿主/Provider 提供的独立子代理或 Paseo `create_agent` 返回精简结论，避免把整篇大文件塞进主开发会话。",
        WaitCommandGuidance = "以非守护后台命令运行该命令并结束本轮等待；若当前运行环境支持 `WaitMsBeforeAsync=500, IsDaemon=false`，请使用该参数且勿设置超时提醒",
        IdleNoticeGuidance = "等待期间若收到系统闲置提醒且后台等待命令尚未退出，严禁轮询，直接简短回复继续等待并结束本轮。",
        AuditSubagentGuidance = "每轮优先使用当前宿主/Provider 原生独立子代理工具或 Paseo 的 `create_agent` 新开只读独立审查代理（严禁复用上一轮）；若不可用则降级通过看板 `board_create_task(parentTaskId=..., executionMode=\"PlanOnly\")` + `board_wait_tasks` 派发独立只读审计子单。"
    };

    public static HarnessPromptProfile ClaudeCode { get; } = new()
    {
        FileReadToolHint = AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC,
        SupportsSubagentDelegation = true,
        SupportsPerSessionMcpBinding = true,
        SubagentGuidance = "需要大范围摸底或阅读大型源码文件时，优先使用独立子代理返回精简结论，避免上下文膨胀。",
        WaitCommandGuidance = "在后台运行返回的等待命令并结束本轮等待，切勿轮询",
        IdleNoticeGuidance = string.Empty,
        AuditSubagentGuidance = "每轮优先使用 Claude Code 内置子代理工具（如 `Agent` / `Task`）新开只读独立审查子代理（严禁复用上一轮子代理）；若当前会话未开放子代理工具，则降级通过看板 `board_create_task(parentTaskId=..., executionMode=\"PlanOnly\")` + `board_wait_tasks` 派发独立只读审计子单。"
    };

    public static HarnessPromptProfile Codex { get; } = new()
    {
        FileReadToolHint = AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC,
        SupportsSubagentDelegation = true,
        SupportsPerSessionMcpBinding = true,
        SubagentGuidance = "若当前环境提供子代理工具，大范围只读摸底可委派独立子代理返回精简结论。",
        WaitCommandGuidance = "在后台运行返回的等待命令并结束本轮等待，切勿轮询",
        IdleNoticeGuidance = string.Empty,
        AuditSubagentGuidance = "若当前 Codex 会话开放独立子代理工具（如 `spawn_agent`），每轮必须新开只读独立审查子代理（严禁复用上一轮）；否则降级通过看板 `board_create_task(parentTaskId=..., executionMode=\"PlanOnly\")` + `board_wait_tasks` 派发独立只读审计子单。"
    };

    public static HarnessPromptProfile RemoteBridge { get; } = new()
    {
        FileReadToolHint = AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC,
        SupportsSubagentDelegation = true,
        SupportsPerSessionMcpBinding = false,
        SubagentGuidance = "需要摸底多个陌生模块、通读大型源码/配置或排查长日志时，优先使用当前远程宿主运行环境提供的独立子代理工具返回精简结论，避免上下文膨胀。",
        WaitCommandGuidance = "在后台运行返回的等待命令并结束本轮等待，切勿轮询",
        IdleNoticeGuidance = string.Empty,
        AuditSubagentGuidance = "每轮优先使用当前远程宿主运行环境提供的独立子代理工具新开只读独立审查子代理（严禁复用历史轮次子代理）；若当前宿主未开放子代理工具，则降级通过看板 `board_create_task(parentTaskId=..., executionMode=\"PlanOnly\")` + `board_wait_tasks` 派发独立只读审计子单。"
    };

    public static HarnessPromptProfile Generic { get; } = new()
    {
        FileReadToolHint = AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC,
        SupportsSubagentDelegation = false,
        SupportsPerSessionMcpBinding = false,
        SubagentGuidance = string.Empty,
        WaitCommandGuidance = "在后台运行返回的等待命令并结束本轮等待，切勿轮询",
        IdleNoticeGuidance = string.Empty,
        AuditSubagentGuidance = "每轮优先使用当前运行环境提供的独立子代理工具新开只读审查子代理（严禁复用历史轮次子代理）；若当前环境不提供子代理工具，则降级通过看板 `board_create_task(parentTaskId=..., executionMode=\"PlanOnly\")` + `board_wait_tasks` 派发独立只读审计子单。"
    };
}
