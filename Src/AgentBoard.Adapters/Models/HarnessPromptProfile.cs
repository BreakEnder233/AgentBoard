using AgentBoard.Adapters.Constants;

namespace AgentBoard.Adapters.Models;

/// <summary>
/// 描述目标运行环境在提示词和工具指引中使用的能力与文案配置。
/// </summary>
public sealed class HarnessPromptProfile
{
    public string FileReadToolHint { get; init; } = AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC;
    public bool SupportsSubagentDelegation { get; init; }
    public string SubagentGuidance { get; init; } = string.Empty;
    public string WaitCommandGuidance { get; init; } = string.Empty;
    public string IdleNoticeGuidance { get; init; } = string.Empty;

    public static HarnessPromptProfile Antigravity { get; } = new()
    {
        FileReadToolHint = AdapterConsts.PROMPT_FILE_READ_TOOL_ANTIGRAVITY,
        SupportsSubagentDelegation = true,
        SubagentGuidance = "需要摸底多个陌生模块、通读大型配置/源码文件（如 `content/vanilla/*.json`、`ServerHost.cs`）或排查长日志时，优先委派 `invoke_subagent(TypeName=\"research\", ...)` 返回精简结论，并按调研复杂度显式选用合适的轻量模型档位（如 `flash` / `flash_lite`），避免把整篇大文件塞进主开发会话。",
        WaitCommandGuidance = "立即以非守护后台命令运行返回的等待命令（`WaitMsBeforeAsync=500`, `IsDaemon=false`，**严禁设置 `NotificationTimeoutSeconds`**）并结束本轮等待",
        IdleNoticeGuidance = "等待期间若收到系统 30 分钟自动闲置提醒且命令未退出，请勿调用任何工具轮询，直接简短回复继续等待并结束本轮。"
    };

    public static HarnessPromptProfile Paseo { get; } = new()
    {
        FileReadToolHint = AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC,
        SupportsSubagentDelegation = false,
        SubagentGuidance = string.Empty,
        WaitCommandGuidance = "以非守护后台命令运行该命令并结束本轮等待；若当前运行环境支持 `WaitMsBeforeAsync=500, IsDaemon=false`，请使用该参数且勿设置超时提醒",
        IdleNoticeGuidance = "等待期间若收到系统闲置提醒且后台等待命令尚未退出，严禁轮询，直接简短回复继续等待并结束本轮。"
    };

    public static HarnessPromptProfile Generic { get; } = new()
    {
        FileReadToolHint = AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC,
        SupportsSubagentDelegation = false,
        SubagentGuidance = string.Empty,
        WaitCommandGuidance = "在后台运行返回的等待命令并结束本轮等待，切勿轮询",
        IdleNoticeGuidance = string.Empty
    };
}
