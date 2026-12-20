using System.Text.RegularExpressions;

namespace AgentBoard.Core.Vcs;

/// <summary>
/// 严格 Git 分支名白名单校验器：防范命令行参数注入（如 --upload-pack）、路径遍历（..）与非法 ref 格式。
/// 仅允许干净的短分支名（如 main、dev、release/1.0、feature/foo_bar-1.2），拒绝 refs/ 前缀、HEAD、@ 与空白字符。
/// </summary>
public static partial class VcsBranchRefValidator
{
    public const int MaxBranchNameLength = 128;

    [GeneratedRegex("^[A-Za-z0-9._-]+(?:/[A-Za-z0-9._-]+)*$", RegexOptions.Compiled | RegexOptions.CultureInvariant)]
    private static partial Regex BranchRefRegex();

    public static bool IsValidBranchName(string? branchName, out string? error)
    {
        if (string.IsNullOrWhiteSpace(branchName))
        {
            error = "分支名称不能为空。";
            return false;
        }

        string trimmed = branchName.Trim();
        if (trimmed.Length > MaxBranchNameLength)
        {
            error = $"分支名称长度不能超过 {MaxBranchNameLength} 个字符。";
            return false;
        }

        if (trimmed.StartsWith('-'))
        {
            error = $"分支名称 '{trimmed}' 非法：禁止以 '-' 开头。";
            return false;
        }

        if (trimmed.StartsWith("refs/", StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, "HEAD", StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, "@", StringComparison.Ordinal))
        {
            error = $"分支名称 '{trimmed}' 非法：请填写短分支名（如 main / dev / release/1.0），禁止使用 HEAD、@ 或 refs/ 前缀。";
            return false;
        }

        if (trimmed.Contains("..", StringComparison.Ordinal)
            || trimmed.Contains("//", StringComparison.Ordinal)
            || trimmed.Contains("@{", StringComparison.Ordinal)
            || trimmed.EndsWith(".lock", StringComparison.OrdinalIgnoreCase))
        {
            error = $"分支名称 '{trimmed}' 包含非法 Git ref 序列（.. / // / @{{ / .lock）。";
            return false;
        }

        if (!BranchRefRegex().IsMatch(trimmed))
        {
            error = $"分支名称 '{trimmed}' 格式非法：仅允许字母、数字、点号、下划线、连字符与斜杠分隔符。";
            return false;
        }

        foreach (string segment in trimmed.Split('/'))
        {
            if (string.IsNullOrEmpty(segment)
                || segment.StartsWith('.')
                || segment.EndsWith('.')
                || segment.EndsWith(".lock", StringComparison.OrdinalIgnoreCase))
            {
                error = $"分支名称 '{trimmed}' 包含非法路径段 '{segment}'。";
                return false;
            }
        }

        error = null;
        return true;
    }

    public static string? NormalizeOptionalBranchName(string? rawBranchName, string fieldName)
    {
        if (string.IsNullOrWhiteSpace(rawBranchName))
        {
            return null;
        }

        string trimmed = rawBranchName.Trim();
        if (!IsValidBranchName(trimmed, out string? error))
        {
            throw new ArgumentException($"{fieldName} 非法：{error}", fieldName);
        }

        return trimmed;
    }
}
