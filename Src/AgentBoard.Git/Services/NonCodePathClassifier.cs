using AgentBoard.Core.Services;
using AgentBoard.Git.Constants;

namespace AgentBoard.Git.Services;

/// <summary>
/// 严格非代码文档路径分类器：支持仓库配置自定义 NonCodeDocPatterns；未配置时默认仅放行 Docs/**、Temp/** 与 **/*.md。
/// </summary>
public static class NonCodePathClassifier
{
    public static string NormalizePath(string? path)
    {
        if (string.IsNullOrWhiteSpace(path))
        {
            return string.Empty;
        }

        string normalized = path.Trim().Trim('"').Replace('\\', '/').TrimStart('/');
        while (normalized.StartsWith("./", StringComparison.Ordinal))
        {
            normalized = normalized[2..];
        }

        return normalized;
    }

    public static bool IsNonCodeDocPath(string? path)
    {
        return IsNonCodeDocPath(path, customPatterns: null);
    }

    public static bool IsNonCodeDocPath(string? path, IReadOnlyList<string>? customPatterns)
    {
        string normalized = NormalizePath(path);
        if (string.IsNullOrWhiteSpace(normalized) || normalized.EndsWith('/'))
        {
            return false;
        }

        if (customPatterns is { Count: > 0 })
        {
            return ScopePathMatcher.Compile(customPatterns).IsMatch(normalized);
        }

        return normalized.StartsWith(GitConsts.DOCS_PATH_PREFIX, StringComparison.OrdinalIgnoreCase)
            || normalized.StartsWith(GitConsts.TEMP_PATH_PREFIX, StringComparison.OrdinalIgnoreCase)
            || normalized.EndsWith(GitConsts.MARKDOWN_EXTENSION, StringComparison.OrdinalIgnoreCase);
    }

    public static bool AreAllNonCodeDocPaths(IEnumerable<string> paths, IReadOnlyList<string>? customPatterns = null)
    {
        ArgumentNullException.ThrowIfNull(paths);
        ScopePathMatcher.ScopeRuleSet? customRules = customPatterns is { Count: > 0 }
            ? ScopePathMatcher.Compile(customPatterns)
            : null;
        bool hasAny = false;
        foreach (string path in paths)
        {
            string normalized = NormalizePath(path);
            if (string.IsNullOrWhiteSpace(normalized))
            {
                continue;
            }

            if (normalized.EndsWith('/'))
            {
                return false;
            }

            hasAny = true;
            bool match = customRules is not null
                ? customRules.IsMatch(normalized)
                : IsNonCodeDocPath(normalized, null);
            if (!match)
            {
                return false;
            }
        }

        return hasAny;
    }
}
