using AgentBoard.Git.Constants;

namespace AgentBoard.Git.Services;

/// <summary>
/// 严格非代码文档路径分类器：仅将 Docs/**、*.md 与 Temp/** 视为纯非代码文档，
/// 严禁将 content/、*.json、Tools/、Engine/、Godot/ 等归类为非代码文档。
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
        string normalized = NormalizePath(path);
        if (string.IsNullOrWhiteSpace(normalized) || normalized.EndsWith('/'))
        {
            return false;
        }

        return normalized.StartsWith(GitConsts.DOCS_PATH_PREFIX, StringComparison.OrdinalIgnoreCase)
            || normalized.StartsWith(GitConsts.TEMP_PATH_PREFIX, StringComparison.OrdinalIgnoreCase)
            || normalized.EndsWith(GitConsts.MARKDOWN_EXTENSION, StringComparison.OrdinalIgnoreCase);
    }

    public static bool AreAllNonCodeDocPaths(IEnumerable<string> paths)
    {
        ArgumentNullException.ThrowIfNull(paths);
        bool hasAny = false;
        foreach (string path in paths)
        {
            string normalized = NormalizePath(path);
            if (string.IsNullOrWhiteSpace(normalized))
            {
                continue;
            }

            hasAny = true;
            if (!IsNonCodeDocPath(normalized))
            {
                return false;
            }
        }

        return hasAny;
    }
}
