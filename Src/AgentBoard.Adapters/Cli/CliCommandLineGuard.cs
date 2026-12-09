using System.Text;
using AgentBoard.Adapters.Constants;

namespace AgentBoard.Adapters.Cli;

/// <summary>
/// 检测 CLI 提示词是否超出安全命令行长度限制，防止 Windows CreateProcessW（32,767 UTF-16 字符）或 POSIX ARG_MAX 溢出。
/// </summary>
public static class CliCommandLineGuard
{
    /// <summary>
    /// 判断直接通过命令行参数传递提示词时是否会触及安全上限。
    /// </summary>
    public static bool ExceedsDirectArgLimit(
        string prompt,
        IEnumerable<string>? otherArguments,
        bool isWindowsCmdWrapper)
    {
        if (string.IsNullOrEmpty(prompt))
        {
            return false;
        }

        if (isWindowsCmdWrapper)
        {
            return prompt.Length > AdapterConsts.PASEO_CMD_PROMPT_SAFE_LENGTH ||
                   prompt.Contains('\n', StringComparison.Ordinal) ||
                   prompt.Contains('\r', StringComparison.Ordinal);
        }

        int estimatedLength = EstimateWindowsArgLength(prompt);
        if (otherArguments is not null)
        {
            foreach (string arg in otherArguments)
            {
                estimatedLength += 1 + EstimateWindowsArgLength(arg);
                if (estimatedLength > AdapterConsts.CLI_WINDOWS_SAFE_COMMAND_LINE_LENGTH)
                {
                    return true;
                }
            }
        }

        if (estimatedLength > AdapterConsts.CLI_WINDOWS_SAFE_COMMAND_LINE_LENGTH)
        {
            return true;
        }

        return Encoding.UTF8.GetByteCount(prompt) > AdapterConsts.CLI_POSIX_SAFE_PROMPT_UTF8_BYTES;
    }

    /// <summary>
    /// 保守估算单个参数经 .NET ProcessStartInfo.ArgumentList 转为 Windows 命令行字符串后的字符数（含外层引号与引号/反斜杠转义）。
    /// </summary>
    internal static int EstimateWindowsArgLength(string? arg)
    {
        if (string.IsNullOrEmpty(arg))
        {
            return 2;
        }

        int extraEscapes = 0;
        foreach (char c in arg)
        {
            if (c is '"' or '\\')
            {
                extraEscapes++;
            }
        }

        return arg.Length + 2 + extraEscapes;
    }
}
