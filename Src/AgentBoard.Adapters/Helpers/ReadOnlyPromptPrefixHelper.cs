using AgentBoard.Core.Enums;

namespace AgentBoard.Adapters.Helpers;

/// <summary>
/// 本地三适配器（Antigravity / Paseo / CLI）共享的只读模式提示词前置守卫。
/// <para>
/// 注意：<c>RemoteBridgeHarnessAdapter</c> 严禁在 C# 侧调用本辅助类预加前缀，
/// 远程桥接的只读约束由插件侧（如 <c>dsh-bridge.js</c> 使用 <c>[READ-ONLY MODE]</c>）统一追加，
/// 双端判重同时识别 <c>[只读</c> 与 <c>[READ-ONLY MODE]</c> 以杜绝双叠横幅。
/// </para>
/// </summary>
public static class ReadOnlyPromptPrefixHelper
{
    public const string CHINESE_MARKER_PREFIX = "[只读";
    public const string ENGLISH_MARKER_PREFIX = "[READ-ONLY MODE]";

    public const string INTERACTIVE_CLI_PREFIX =
        "[只读模式（InteractiveCli）] 严禁修改、新建或删除工作区内的任何源码文件，仅允许读取代码、向工单存储空间写入文档并调用 agentboard CLI；服务端将在提交/推进前强校验工作区树指纹。";

    public const string STRICT_REVIEW_PREFIX =
        "[只读审查模式] 严禁修改、新建或删除工作区内的任何文件，严禁执行写入或提交命令；服务端将在会话结束后校验工作区树指纹。";

    /// <summary>
    /// 判断提示词是否已携带中文或英文只读前缀标记（忽略前导空白）。
    /// </summary>
    public static bool HasReadOnlyPrefix(string? prompt)
    {
        if (string.IsNullOrWhiteSpace(prompt))
        {
            return false;
        }

        ReadOnlySpan<char> trimmed = prompt.AsSpan().TrimStart();
        return trimmed.StartsWith(CHINESE_MARKER_PREFIX, StringComparison.Ordinal) ||
               trimmed.StartsWith(ENGLISH_MARKER_PREFIX, StringComparison.Ordinal);
    }

    /// <summary>
    /// 按只读模式类型幂等前置中文只读约束；若为非只读、空串或已带 <c>[只读</c> / <c>[READ-ONLY MODE]</c> 前缀则原样返回。
    /// </summary>
    public static string ApplyIfNeeded(string prompt, Enum_ReadOnlyModeKind readOnlyModeKind)
    {
        if (string.IsNullOrWhiteSpace(prompt) || readOnlyModeKind == Enum_ReadOnlyModeKind.None)
        {
            return prompt;
        }

        if (HasReadOnlyPrefix(prompt))
        {
            return prompt;
        }

        return readOnlyModeKind switch
        {
            Enum_ReadOnlyModeKind.InteractiveCli => $"{INTERACTIVE_CLI_PREFIX}\n\n{prompt}",
            Enum_ReadOnlyModeKind.StrictNoNetwork => $"{STRICT_REVIEW_PREFIX}\n\n{prompt}",
            _ => prompt
        };
    }
}
