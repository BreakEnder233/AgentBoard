using AgentBoard.Adapters.Constants;

namespace AgentBoard.Adapters.Models;

/// <summary>
/// 描述目标运行环境在提示词和工具指引中使用的能力与文案配置。
/// </summary>
public sealed class HarnessPromptProfile
{
    private bool? _supportsPerSessionContextBinding;

    public string FileReadToolHint { get; init; } = AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC;
    public bool SupportsSubagentDelegation { get; init; }
    public bool SupportsPerSessionMcpBinding { get; init; }

    /// <summary>
    /// 当前运行环境是否支持基于会话环境变量（如 ANTIGRAVITY_CONVERSATION_ID / PASEO_AGENT_ID / AGENTBOARD_SESSION_ID）
    /// 由服务端自动反查并绑定 (repoId, taskId)；为 true 时提示词可省略 CLI 命令中的 --task / --repo 冗余参数。
    /// </summary>
    public bool SupportsPerSessionContextBinding
    {
        get => _supportsPerSessionContextBinding ?? SupportsPerSessionMcpBinding;
        init => _supportsPerSessionContextBinding = value;
    }

    public bool SupportsReadOnlyLaunchMode { get; init; }
    public bool SupportsInterruptWithoutArchive { get; init; }
    public bool SupportsSessionResume { get; init; }
    public string SubagentGuidance { get; init; } = string.Empty;
    public string WaitCommandGuidance { get; init; } = string.Empty;
    public string IdleNoticeGuidance { get; init; } = string.Empty;
    public string AuditSubagentGuidance { get; init; } = string.Empty;
    public string NoNestedSubagentReviewGuard { get; init; } = string.Empty;

    public static HarnessPromptProfile Antigravity { get; } = new()
    {
        FileReadToolHint = AdapterConsts.PROMPT_FILE_READ_TOOL_ANTIGRAVITY,
        SupportsSubagentDelegation = true,
        SupportsPerSessionMcpBinding = false,
        SupportsPerSessionContextBinding = true,
        SupportsReadOnlyLaunchMode = false,
        SupportsInterruptWithoutArchive = false,
        SupportsSessionResume = false,
        SubagentGuidance = "大范围只读摸底优先委派 `invoke_subagent(TypeName=\"research\", ...)`（按复杂度选 `flash`/`flash_lite`）返回精简结论。",
        WaitCommandGuidance = "立即以非守护后台命令运行（`WaitMsBeforeAsync=500`, `IsDaemon=false`，严禁设置 `NotificationTimeoutSeconds`）并结束本轮等待",
        IdleNoticeGuidance = "等待期间若收到 30 分钟闲置提醒且命令未退出，勿调用工具轮询，直接简短回复继续等待并结束本轮。",
        AuditSubagentGuidance = "用 `invoke_subagent` 新开只读审查子代理（严禁复用历史轮次的子代理）。",
        NoNestedSubagentReviewGuard = "当前已由引擎拉起独立只读评审会话，严禁再调用 invoke_subagent 派发子代理重复读仓或二次委派审查；请直接读取相关文件与注入 Diff 完成客观审查。"
    };

    public static HarnessPromptProfile Paseo { get; } = new()
    {
        FileReadToolHint = AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC,
        SupportsSubagentDelegation = true,
        SupportsPerSessionMcpBinding = true,
        SupportsPerSessionContextBinding = true,
        SupportsReadOnlyLaunchMode = false,
        SupportsInterruptWithoutArchive = true,
        SupportsSessionResume = true,
        SubagentGuidance = "大范围只读摸底优先用宿主子代理或 Paseo `create_agent` 返回精简结论。",
        WaitCommandGuidance = "以非守护后台命令运行并结束本轮等待（若宿主支持 `WaitMsBeforeAsync=500, IsDaemon=false` 请启用且勿设超时提醒）",
        IdleNoticeGuidance = "等待期间若收到闲置提醒且等待命令未退出，严禁轮询，直接简短回复继续等待并结束本轮。",
        AuditSubagentGuidance = "用宿主子代理或 Paseo `create_agent` 新开只读审查代理（严禁复用历史轮次的子代理）。",
        NoNestedSubagentReviewGuard = "当前已由引擎拉起独立只读评审会话，严禁再调用宿主子代理或 Paseo create_agent 新开子代理重复读仓；请直接读取相关文件与注入 Diff 完成客观审查。"
    };

    public static HarnessPromptProfile ClaudeCode { get; } = new()
    {
        FileReadToolHint = AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC,
        SupportsSubagentDelegation = true,
        SupportsPerSessionMcpBinding = true,
        SupportsPerSessionContextBinding = true,
        SupportsReadOnlyLaunchMode = false,
        SupportsInterruptWithoutArchive = true,
        SupportsSessionResume = true,
        SubagentGuidance = "大范围只读摸底优先用独立子代理返回精简结论。",
        WaitCommandGuidance = "在后台运行返回的等待命令并结束本轮等待，切勿轮询",
        IdleNoticeGuidance = string.Empty,
        AuditSubagentGuidance = "用 Claude Code 内置子代理工具（`Agent`/`Task`）新开只读审查子代理（严禁复用历史轮次的子代理）。",
        NoNestedSubagentReviewGuard = "当前已由引擎拉起独立只读评审会话，严禁再调用 Agent/Task 子代理工具重复读仓或二次委派审查；请直接读取相关文件与注入 Diff 完成客观审查。"
    };

    public static HarnessPromptProfile Codex { get; } = new()
    {
        FileReadToolHint = AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC,
        SupportsSubagentDelegation = true,
        SupportsPerSessionMcpBinding = true,
        SupportsPerSessionContextBinding = true,
        SupportsReadOnlyLaunchMode = false,
        SupportsInterruptWithoutArchive = true,
        SupportsSessionResume = true,
        SubagentGuidance = "大范围只读摸底可委派独立子代理返回精简结论。",
        WaitCommandGuidance = "在后台运行返回的等待命令并结束本轮等待，切勿轮询",
        IdleNoticeGuidance = string.Empty,
        AuditSubagentGuidance = "用 Codex 子代理工具（`spawn_agent`）新开只读审查子代理（严禁复用历史轮次的子代理）。",
        NoNestedSubagentReviewGuard = "当前已由引擎拉起独立只读评审会话，严禁再调用 spawn_agent 派发子代理重复读仓或二次委派审查；请直接读取相关文件与注入 Diff 完成客观审查。"
    };

    public static HarnessPromptProfile RemoteBridge { get; } = new()
    {
        FileReadToolHint = AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC,
        SupportsSubagentDelegation = true,
        SupportsPerSessionMcpBinding = false,
        SupportsPerSessionContextBinding = false,
        SupportsReadOnlyLaunchMode = false,
        SupportsInterruptWithoutArchive = true,
        SupportsSessionResume = true,
        SubagentGuidance = "大范围只读摸底优先用远程宿主子代理返回精简结论。",
        WaitCommandGuidance = "在后台运行返回的等待命令并结束本轮等待，切勿轮询",
        IdleNoticeGuidance = string.Empty,
        AuditSubagentGuidance = "用远程宿主子代理新开只读审查子代理（严禁复用历史轮次的子代理）。",
        NoNestedSubagentReviewGuard = "当前已由引擎拉起独立只读评审会话，严禁再调用远程宿主子代理重复读仓或二次委派审查；请直接读取相关文件与注入 Diff 完成客观审查。"
    };

    public static HarnessPromptProfile Generic { get; } = new()
    {
        FileReadToolHint = AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC,
        SupportsSubagentDelegation = false,
        SupportsPerSessionMcpBinding = false,
        SupportsPerSessionContextBinding = false,
        SupportsReadOnlyLaunchMode = false,
        SupportsInterruptWithoutArchive = false,
        SupportsSessionResume = false,
        SubagentGuidance = string.Empty,
        WaitCommandGuidance = "在后台运行返回的等待命令并结束本轮等待，切勿轮询",
        IdleNoticeGuidance = string.Empty,
        AuditSubagentGuidance = "用当前运行环境子代理新开只读审查子代理（严禁复用历史轮次的子代理）。",
        NoNestedSubagentReviewGuard = "当前已由引擎拉起独立只读评审会话，严禁再派发嵌套子代理重复读仓或二次委派审查；请直接读取相关文件与注入 Diff 完成客观审查。"
    };

    /// <summary>
    /// 在未注册适配器实例或注册表不可用时，按适配器名称解析已知内置/远程桥接提示词配置（未知名称回退 <see cref="Generic"/>）。
    /// </summary>
    public static HarnessPromptProfile ResolveFallbackForAdapterName(string? adapterName)
    {
        if (string.IsNullOrWhiteSpace(adapterName))
        {
            return Generic;
        }

        string trimmed = adapterName.Trim();
        if (string.Equals(trimmed, AdapterConsts.ADAPTER_ANTIGRAVITY, StringComparison.OrdinalIgnoreCase))
        {
            return Antigravity;
        }

        if (string.Equals(trimmed, AdapterConsts.ADAPTER_PASEO, StringComparison.OrdinalIgnoreCase))
        {
            return Paseo;
        }

        if (string.Equals(trimmed, AdapterConsts.ADAPTER_CLAUDE_CODE, StringComparison.OrdinalIgnoreCase))
        {
            return ClaudeCode;
        }

        if (string.Equals(trimmed, AdapterConsts.ADAPTER_CODEX, StringComparison.OrdinalIgnoreCase))
        {
            return Codex;
        }

        if (string.Equals(trimmed, AdapterConsts.REMOTE_BRIDGE_MODEL_SOURCE, StringComparison.OrdinalIgnoreCase) ||
            string.Equals(trimmed, "remote_bridge", StringComparison.OrdinalIgnoreCase) ||
            string.Equals(trimmed, "deepseek-harness", StringComparison.OrdinalIgnoreCase) ||
            string.Equals(trimmed, "dsh", StringComparison.OrdinalIgnoreCase))
        {
            return RemoteBridge;
        }

        return Generic;
    }
}
