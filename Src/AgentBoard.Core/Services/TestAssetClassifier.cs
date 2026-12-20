namespace AgentBoard.Core.Services;

/// <summary>
/// 测试资产分类与排除语义判定器：
/// 精确识别纯测试源码文件（天然包含测试项目内的夹具与基线常量文件），严禁构建/配置/门禁脚本，
/// 并严格区分粗粒度模块父目录排除与显式测试禁区（Hard-Excluded）。
/// </summary>
public static class TestAssetClassifier
{
    private static readonly HashSet<string> AllowedSourceExtensions = new(StringComparer.OrdinalIgnoreCase)
    {
        ".cs", ".fs", ".vb",
        ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs",
        ".py",
        ".go",
        ".rs",
        ".java", ".kt", ".kts",
        ".cpp", ".cc", ".cxx", ".c", ".h", ".hpp", ".hh",
        ".swift", ".rb", ".php", ".scala", ".dart"
    };

    private static readonly HashSet<string> ForbiddenExtensions = new(StringComparer.OrdinalIgnoreCase)
    {
        ".csproj", ".fsproj", ".vbproj", ".sln", ".slnx",
        ".props", ".targets", ".runsettings", ".testsettings",
        ".json", ".yml", ".yaml", ".toml", ".xml", ".config", ".ini",
        ".ps1", ".psm1", ".psd1", ".sh", ".bash", ".zsh", ".cmd", ".bat",
        ".mk", ".cmake", ".gradle", ".lock", ".md", ".txt", ".nuspec"
    };

    private static readonly HashSet<string> ForbiddenFileNames = new(StringComparer.OrdinalIgnoreCase)
    {
        "Makefile", "Dockerfile", "Jenkinsfile", "CMakeLists.txt",
        "BUILD", "WORKSPACE", "global.json", "nuget.config",
        ".agentboard.json", "agentboard.config.json",
        "package.json", "tsconfig.json", "pyproject.toml", "Cargo.toml", "go.mod", "go.sum"
    };

    private static readonly HashSet<string> TestDomainSegmentNames = new(StringComparer.OrdinalIgnoreCase)
    {
        "test", "tests", "__tests__", "spec", "specs", "e2e"
    };

    private static readonly string[] TestDomainSegmentSuffixes =
    [
        ".tests", ".test", ".unittests", ".integrationtests", ".specs"
    ];

    public static bool IsPureTestSourceFile(
        string normalizedPath,
        IReadOnlyList<string> testProjectRoots,
        IReadOnlyList<string>? extraTestPatterns = null,
        string? repoRoot = null,
        string? worktreePath = null,
        IReadOnlyList<string>? nonTestProjectRoots = null)
    {
        if (string.IsNullOrWhiteSpace(normalizedPath))
        {
            return false;
        }

        string rawTrimmed = normalizedPath.Trim().Trim('"').Replace('\\', '/');
        if (rawTrimmed.EndsWith('/') ||
            rawTrimmed.StartsWith('/') ||
            rawTrimmed.StartsWith("//", StringComparison.Ordinal) ||
            (rawTrimmed.Length >= 2 && char.IsAsciiLetter(rawTrimmed[0]) && rawTrimmed[1] == ':') ||
            rawTrimmed.IndexOfAny(['*', '?']) >= 0)
        {
            return false;
        }

        string normalized = ScopePathMatcher.NormalizePath(rawTrimmed, allowTrailingSlash: true);
        if (string.IsNullOrEmpty(normalized) || normalized.EndsWith('/'))
        {
            return false;
        }

        foreach (string seg in normalized.Split('/'))
        {
            if (seg is "." or "..")
            {
                return false;
            }
        }

        if (IsExistingDirectory(worktreePath, normalized) || IsExistingDirectory(repoRoot, normalized))
        {
            return false;
        }

        string fileName = Path.GetFileName(normalized);
        if (string.IsNullOrWhiteSpace(fileName) ||
            ForbiddenFileNames.Contains(fileName) ||
            fileName.StartsWith("Directory.Build.", StringComparison.OrdinalIgnoreCase) ||
            fileName.StartsWith("Directory.Packages.", StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }

        string ext = Path.GetExtension(fileName);
        if (string.IsNullOrEmpty(ext) || ForbiddenExtensions.Contains(ext) || !AllowedSourceExtensions.Contains(ext))
        {
            return false;
        }

        string? owningTestRoot = FindOwningTestProjectRoot(normalized, testProjectRoots);
        string? owningNonTestRoot = nonTestProjectRoots is { Count: > 0 }
            ? FindOwningTestProjectRoot(normalized, nonTestProjectRoots)
            : null;

        if (owningTestRoot is not null)
        {
            if (owningNonTestRoot is null || owningTestRoot.Length >= owningNonTestRoot.Length)
            {
                return true;
            }
        }

        // 文件归属已明确识别的非测试项目根（如非测试 .csproj 目录）时，
        // 严禁借 extraTestPatterns（如默认 **/*Test.cs）将生产源码（如 ConnectionTest.cs）误放行。
        if (owningNonTestRoot is not null)
        {
            return false;
        }

        if (extraTestPatterns is { Count: > 0 })
        {
            ScopePathMatcher.ScopeRuleSet extraRules = ScopePathMatcher.Compile(extraTestPatterns);
            if (!extraRules.IsEmpty && extraRules.IsMatch(normalized))
            {
                return true;
            }
        }

        return false;
    }

    public static bool IsExplicitTestExclusion(
        IReadOnlyList<string> excludedPatterns,
        string targetPath,
        IReadOnlyList<string> testProjectRoots)
    {
        if (excludedPatterns is null || excludedPatterns.Count == 0)
        {
            return false;
        }

        foreach (string pattern in excludedPatterns)
        {
            if (IsExplicitTestExclusion(pattern, targetPath, testProjectRoots))
            {
                return true;
            }
        }

        return false;
    }

    /// <summary>
    /// 判定单条排除规则是否构成对目标测试文件的“显式测试禁区（Hard-Excluded）”：
    /// 若规则不命中目标文件则返回 false；
    /// 若规则仅为目标所在测试项目根的严格非测试祖先目录（例如 `Engine/**` 覆盖 `Engine/tests/Core.Tests/`），返回 false（粗粒度模块排除，允许证据驱动测试自愈）；
    /// 若规则指向测试目录/测试项目根或更深层、或指向具体文件/通配模式（例如 `Engine/tests/**`、`Engine/tests/Core.Tests/TestContentIds.cs`），返回 true（不可豁免）。
    /// </summary>
    public static bool IsExplicitTestExclusion(
        string excludedPattern,
        string targetPath,
        IReadOnlyList<string> testProjectRoots)
    {
        if (string.IsNullOrWhiteSpace(excludedPattern) || string.IsNullOrWhiteSpace(targetPath))
        {
            return false;
        }

        string normalizedTarget = ScopePathMatcher.NormalizePath(targetPath);
        if (string.IsNullOrEmpty(normalizedTarget))
        {
            return false;
        }

        ScopePathMatcher.ScopeRuleSet ruleSet = ScopePathMatcher.Compile([excludedPattern]);
        if (ruleSet.IsEmpty || !ruleSet.IsMatch(normalizedTarget))
        {
            return false;
        }

        List<string> matchingRoots = FindAllOwningTestProjectRoots(normalizedTarget, testProjectRoots);
        if (matchingRoots.Count == 0)
        {
            return true;
        }

        if (!TryExtractPlainDirectorySubtreePrefix(excludedPattern, normalizedTarget, out string dirPrefix))
        {
            return true;
        }

        if (ContainsTestDomainSegment(dirPrefix))
        {
            return true;
        }

        // 仅当排除前缀是目标所有匹配测试项目根的严格祖先目录时，才视为粗粒度模块排除。
        bool isStrictAncestorOfAllMatchingRoots = matchingRoots.All(root =>
            root.StartsWith(dirPrefix, StringComparison.OrdinalIgnoreCase) &&
            dirPrefix.Length < root.Length);

        return !isStrictAncestorOfAllMatchingRoots;
    }

    /// <summary>
    /// 返回包含目标路径的最具体（最长）归一化测试项目根前缀（带末尾 `/`）；未命中返回 null。
    /// </summary>
    public static string? FindOwningTestProjectRoot(string normalizedPath, IReadOnlyList<string>? testProjectRoots)
    {
        if (string.IsNullOrWhiteSpace(normalizedPath) || testProjectRoots is null || testProjectRoots.Count == 0)
        {
            return null;
        }

        string target = ScopePathMatcher.NormalizePath(normalizedPath);
        if (string.IsNullOrEmpty(target))
        {
            return null;
        }

        string? best = null;
        foreach (string rawRoot in testProjectRoots)
        {
            string? rootPrefix = NormalizeRootPrefix(rawRoot);
            if (rootPrefix is null)
            {
                continue;
            }

            if (target.StartsWith(rootPrefix, StringComparison.OrdinalIgnoreCase) &&
                (best is null || rootPrefix.Length > best.Length))
            {
                best = rootPrefix;
            }
        }

        return best;
    }

    public static string? NormalizeRootPrefix(string? rawRoot)
    {
        if (string.IsNullOrWhiteSpace(rawRoot))
        {
            return null;
        }

        string norm = ScopePathMatcher.NormalizePath(rawRoot);
        if (string.IsNullOrEmpty(norm) || norm == ".")
        {
            return null;
        }

        return norm + "/";
    }

    private static List<string> FindAllOwningTestProjectRoots(string normalizedTarget, IReadOnlyList<string>? testProjectRoots)
    {
        List<string> matches = [];
        if (testProjectRoots is null || testProjectRoots.Count == 0)
        {
            return matches;
        }

        foreach (string rawRoot in testProjectRoots)
        {
            string? rootPrefix = NormalizeRootPrefix(rawRoot);
            if (rootPrefix is not null && normalizedTarget.StartsWith(rootPrefix, StringComparison.OrdinalIgnoreCase))
            {
                matches.Add(rootPrefix);
            }
        }

        return matches;
    }

    private static bool TryExtractPlainDirectorySubtreePrefix(
        string rawPattern,
        string normalizedTarget,
        out string dirPrefix)
    {
        dirPrefix = string.Empty;
        string pat = ScopePathMatcher.NormalizePath(rawPattern, allowTrailingSlash: true);
        if (string.IsNullOrEmpty(pat))
        {
            return false;
        }

        if (pat.EndsWith("/**", StringComparison.Ordinal))
        {
            string baseDir = pat[..^3].TrimEnd('/');
            if (string.IsNullOrEmpty(baseDir) || baseDir.IndexOfAny(['*', '?']) >= 0)
            {
                return false;
            }

            dirPrefix = baseDir + "/";
            return true;
        }

        if (pat.IndexOfAny(['*', '?']) >= 0)
        {
            return false;
        }

        if (pat.EndsWith('/'))
        {
            string baseDir = pat.TrimEnd('/');
            if (string.IsNullOrEmpty(baseDir))
            {
                return false;
            }

            dirPrefix = baseDir + "/";
            return true;
        }

        // 无通配符、无末尾斜杠：若精确等于目标文件，则是显式文件排除；否则按目录前缀处理。
        if (string.Equals(pat, normalizedTarget, StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }

        dirPrefix = pat + "/";
        return true;
    }

    private static bool ContainsTestDomainSegment(string normalizedDirPrefix)
    {
        foreach (string seg in normalizedDirPrefix.Split('/', StringSplitOptions.RemoveEmptyEntries))
        {
            if (TestDomainSegmentNames.Contains(seg))
            {
                return true;
            }

            foreach (string suffix in TestDomainSegmentSuffixes)
            {
                if (seg.EndsWith(suffix, StringComparison.OrdinalIgnoreCase) && seg.Length > suffix.Length)
                {
                    return true;
                }
            }
        }

        return false;
    }

    private static bool IsExistingDirectory(string? baseDir, string normalizedRelativePath)
    {
        if (string.IsNullOrWhiteSpace(baseDir) || !Directory.Exists(baseDir))
        {
            return false;
        }

        try
        {
            string fullRoot = Path.GetFullPath(baseDir);
            string rootPrefix = fullRoot.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar)
                + Path.DirectorySeparatorChar;
            string candidate = Path.GetFullPath(Path.Combine(fullRoot, normalizedRelativePath.Replace('/', Path.DirectorySeparatorChar)));
            StringComparison cmp = OperatingSystem.IsWindows()
                ? StringComparison.OrdinalIgnoreCase
                : StringComparison.Ordinal;
            return candidate.StartsWith(rootPrefix, cmp) && Directory.Exists(candidate);
        }
        catch
        {
            return false;
        }
    }
}
