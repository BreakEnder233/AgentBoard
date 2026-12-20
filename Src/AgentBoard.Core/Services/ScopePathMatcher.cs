using System.Text;
using System.Text.RegularExpressions;
using AgentBoard.Core.Enums;

namespace AgentBoard.Core.Services;

/// <summary>
/// 高性能仓库路径范围归一化与匹配器（支持精确文件、目录前缀 `/` 或裸目录段、以及 glob `*` / `**` / `?`）。
/// </summary>
public static class ScopePathMatcher
{
    public static string NormalizePath(string? rawPath, bool allowTrailingSlash = false)
    {
        if (string.IsNullOrWhiteSpace(rawPath))
        {
            return string.Empty;
        }

        string normalized = rawPath.Trim().Trim('"').Replace('\\', '/');
        while (normalized.StartsWith("./", StringComparison.Ordinal))
        {
            normalized = normalized[2..];
        }

        normalized = normalized.TrimStart('/');
        while (normalized.Contains("//", StringComparison.Ordinal))
        {
            normalized = normalized.Replace("//", "/", StringComparison.Ordinal);
        }

        if (!allowTrailingSlash && normalized.Length > 1)
        {
            normalized = normalized.TrimEnd('/');
        }

        return normalized;
    }

    public static string NormalizeAndValidateScopePattern(string? rawPattern)
    {
        if (string.IsNullOrWhiteSpace(rawPattern))
        {
            throw new ArgumentException("范围路径模式不能为空。");
        }

        string rawTrimmed = rawPattern.Trim().Trim('"').Replace('\\', '/');
        if (rawTrimmed.StartsWith('/') ||
            rawTrimmed.StartsWith("//", StringComparison.Ordinal) ||
            (rawTrimmed.Length >= 2 && char.IsAsciiLetter(rawTrimmed[0]) && rawTrimmed[1] == ':'))
        {
            throw new ArgumentException($"范围路径必须为仓库根相对路径，不能使用绝对路径：{rawPattern}");
        }

        string normalized = NormalizePath(rawTrimmed, allowTrailingSlash: true);
        if (string.IsNullOrWhiteSpace(normalized) || string.Equals(normalized, "/", StringComparison.Ordinal))
        {
            throw new ArgumentException($"范围路径模式无效：{rawPattern}");
        }

        // 逐段检查 `..`，允许诸如 `foo..bar.txt` 的合法文件名，拦截真正的路径穿越段 `..`。
        ReadOnlySpan<char> span = normalized.AsSpan().TrimEnd('/');
        int start = 0;
        while (start < span.Length)
        {
            int slash = span[start..].IndexOf('/');
            ReadOnlySpan<char> segment = slash < 0 ? span[start..] : span.Slice(start, slash);
            if (segment.Equals("..", StringComparison.Ordinal) || segment.Equals(".", StringComparison.Ordinal))
            {
                throw new ArgumentException($"范围路径不允许包含 '.' 或 '..' 目录穿越段：{rawPattern}");
            }

            if (slash < 0)
            {
                break;
            }
            start += slash + 1;
        }

        return normalized;
    }

    public static string NormalizeAndValidateScopePattern(string? rawPattern, string? repositoryRoot)
    {
        return NormalizeAndValidateScopePattern(rawPattern, repositoryRoot, worktreePath: null);
    }

    public static string NormalizeAndValidateScopePattern(
        string? rawPattern,
        string? repositoryRoot,
        string? worktreePath = null)
    {
        if (string.IsNullOrWhiteSpace(rawPattern))
        {
            throw new ArgumentException("范围路径模式不能为空。");
        }

        string candidatePattern = rawPattern;
        string rawTrimmed = rawPattern.Trim().Trim('"').Replace('\\', '/');
        if (IsAbsoluteScopePath(rawTrimmed))
        {
            EnsureNoTraversalSegmentsInAbsolutePath(rawTrimmed, rawPattern);
            string collapsedAbs = CollapseRedundantSlashesPreservingUnc(rawTrimmed);
            if (TryStripContainedRootPrefix(collapsedAbs, rawPattern, worktreePath, repositoryRoot, out string relativePattern))
            {
                candidatePattern = relativePattern;
            }
        }

        string normalized = NormalizeAndValidateScopePattern(candidatePattern);
        if (ContainsWildcard(normalized) || normalized.EndsWith('/'))
        {
            return normalized;
        }

        if (IsExistingDirectoryUnderRoot(worktreePath, normalized) ||
            IsExistingDirectoryUnderRoot(repositoryRoot, normalized))
        {
            return normalized + "/**";
        }

        return normalized;
    }

    private static bool IsAbsoluteScopePath(string rawTrimmed)
    {
        return rawTrimmed.StartsWith('/') ||
               rawTrimmed.StartsWith("//", StringComparison.Ordinal) ||
               (rawTrimmed.Length >= 2 && char.IsAsciiLetter(rawTrimmed[0]) && rawTrimmed[1] == ':');
    }

    private static void EnsureNoTraversalSegmentsInAbsolutePath(string rawTrimmed, string originalRawPattern)
    {
        ReadOnlySpan<char> span = rawTrimmed.AsSpan();
        int start = 0;
        while (start < span.Length)
        {
            int slash = span[start..].IndexOf('/');
            ReadOnlySpan<char> segment = slash < 0 ? span[start..] : span.Slice(start, slash);
            if (segment.Equals("..", StringComparison.Ordinal) || segment.Equals(".", StringComparison.Ordinal))
            {
                throw new ArgumentException($"范围路径不允许包含 '.' 或 '..' 目录穿越段：{originalRawPattern}");
            }

            if (slash < 0)
            {
                break;
            }
            start += slash + 1;
        }
    }

    private static string CollapseRedundantSlashesPreservingUnc(string rawTrimmed)
    {
        bool isUnc = rawTrimmed.StartsWith("//", StringComparison.Ordinal);
        string body = isUnc ? rawTrimmed[2..] : rawTrimmed;
        while (body.Contains("//", StringComparison.Ordinal))
        {
            body = body.Replace("//", "/", StringComparison.Ordinal);
        }

        return isUnc ? "//" + body : body;
    }

    private static bool TryStripContainedRootPrefix(
        string collapsedAbs,
        string originalRawPattern,
        string? worktreePath,
        string? repositoryRoot,
        out string relativePattern)
    {
        List<string> candidateRoots = [];
        TryAddCanonicalRoot(candidateRoots, worktreePath);
        TryAddCanonicalRoot(candidateRoots, repositoryRoot);

        // 更长前缀优先（例如 worktree 嵌套在仓库内时优先剥离 worktree 前缀）；等长时保留 worktreePath 优先顺序。
        if (candidateRoots.Count == 2 && candidateRoots[1].Length > candidateRoots[0].Length)
        {
            (candidateRoots[0], candidateRoots[1]) = (candidateRoots[1], candidateRoots[0]);
        }

        StringComparison cmp = OperatingSystem.IsWindows()
            ? StringComparison.OrdinalIgnoreCase
            : StringComparison.Ordinal;

        foreach (string canonicalRoot in candidateRoots)
        {
            string trimmedAbs = collapsedAbs.TrimEnd('/');
            if (string.Equals(trimmedAbs, canonicalRoot, cmp))
            {
                throw new ArgumentException($"范围路径不能直接指向仓库根目录，请使用具体子路径或通配符：{originalRawPattern}");
            }

            string prefixWithSep = canonicalRoot + "/";
            if (collapsedAbs.StartsWith(prefixWithSep, cmp))
            {
                string remainder = collapsedAbs[prefixWithSep.Length..];
                if (string.IsNullOrWhiteSpace(remainder) || string.Equals(remainder, "/", StringComparison.Ordinal))
                {
                    throw new ArgumentException($"范围路径模式无效：{originalRawPattern}");
                }

                relativePattern = remainder;
                return true;
            }
        }

        relativePattern = string.Empty;
        return false;
    }

    private static void TryAddCanonicalRoot(List<string> roots, string? rawRoot)
    {
        if (string.IsNullOrWhiteSpace(rawRoot))
        {
            return;
        }

        try
        {
            string canonical = Path.GetFullPath(rawRoot).Replace('\\', '/').TrimEnd('/');
            if (string.IsNullOrWhiteSpace(canonical))
            {
                return;
            }

            StringComparison cmp = OperatingSystem.IsWindows()
                ? StringComparison.OrdinalIgnoreCase
                : StringComparison.Ordinal;
            if (!roots.Any(r => string.Equals(r, canonical, cmp)))
            {
                roots.Add(canonical);
            }
        }
        catch
        {
            // 忽略非法或不可解析的根路径。
        }
    }

    private static bool IsExistingDirectoryUnderRoot(string? root, string normalizedRelative)
    {
        if (string.IsNullOrWhiteSpace(root))
        {
            return false;
        }

        try
        {
            string fullRoot = Path.GetFullPath(root);
            string rootPrefix = fullRoot.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar)
                + Path.DirectorySeparatorChar;
            string candidate = Path.GetFullPath(Path.Combine(fullRoot, normalizedRelative.Replace('/', Path.DirectorySeparatorChar)));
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

    public static ScopeRuleSet Compile(IEnumerable<string>? patterns)
    {
        if (patterns is null)
        {
            return ScopeRuleSet.Empty;
        }

        HashSet<string> exact = new(StringComparer.OrdinalIgnoreCase);
        TrieNode prefixRoot = new();
        List<Regex> globs = [];
        List<string> normalizedPatterns = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);

        foreach (string raw in patterns)
        {
            string normalized = NormalizePath(raw, allowTrailingSlash: true);
            if (string.IsNullOrWhiteSpace(normalized) || !seen.Add(normalized))
            {
                continue;
            }

            normalizedPatterns.Add(normalized);
            if (ContainsWildcard(normalized))
            {
                globs.Add(CompileGlob(normalized));
            }
            else if (normalized.EndsWith('/'))
            {
                InsertPrefix(prefixRoot, normalized.AsSpan().TrimEnd('/'));
            }
            else
            {
                exact.Add(normalized);
                // 兼容未写末尾 `/` 或 `/**` 的裸目录路径（例如新建目录或历史工单范围），
                // 按严格路径段边界纳入前缀树：匹配自身及子路径，不误匹配同名兄弟前缀（如 `Src/Foo` 不匹配 `Src/FooBar`）。
                InsertPrefix(prefixRoot, normalized.AsSpan());
            }
        }

        return normalizedPatterns.Count == 0
            ? ScopeRuleSet.Empty
            : new ScopeRuleSet(exact, prefixRoot, globs, normalizedPatterns);
    }

    public static ScopeEvaluationResult Evaluate(
        IEnumerable<string> changedPaths,
        IReadOnlyList<string> allowedPatterns,
        IReadOnlyList<string> excludedPatterns,
        IReadOnlyList<string>? exemptPatterns,
        Enum_ScopeEnforcementMode mode,
        IReadOnlyList<string>? approvedExcludedExemptions = null)
    {
        ScopeRuleSet excludedRules = Compile(excludedPatterns);
        ScopeRuleSet exemptRules = Compile(exemptPatterns);
        ScopeRuleSet allowedRules = Compile(allowedPatterns);
        HashSet<string>? approvedExcludedSet = null;
        if (approvedExcludedExemptions is { Count: > 0 })
        {
            approvedExcludedSet = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            foreach (string rawExemption in approvedExcludedExemptions)
            {
                string normExemption = NormalizePath(rawExemption, allowTrailingSlash: false);
                if (!string.IsNullOrEmpty(normExemption) && !ContainsWildcard(normExemption))
                {
                    approvedExcludedSet.Add(normExemption);
                }
            }

            if (approvedExcludedSet.Count == 0)
            {
                approvedExcludedSet = null;
            }
        }

        List<string> outOfScope = [];
        List<string> excludedViolations = [];
        HashSet<string> seenOut = new(StringComparer.OrdinalIgnoreCase);
        HashSet<string> seenExcluded = new(StringComparer.OrdinalIgnoreCase);
        bool hasAllowedScope = !allowedRules.IsEmpty;
        int checkedCount = 0;

        foreach (string rawPath in changedPaths)
        {
            string normalized = NormalizePath(rawPath, allowTrailingSlash: false);
            if (string.IsNullOrEmpty(normalized))
            {
                continue;
            }

            checkedCount++;
            bool isApprovedExcludedExemption = approvedExcludedSet is not null && approvedExcludedSet.Contains(normalized);
            if (!isApprovedExcludedExemption && !excludedRules.IsEmpty && excludedRules.IsMatch(normalized))
            {
                if (seenExcluded.Add(normalized))
                {
                    excludedViolations.Add(normalized);
                }
                continue;
            }

            if (!exemptRules.IsEmpty && exemptRules.IsMatch(normalized))
            {
                continue;
            }

            if (hasAllowedScope && !allowedRules.IsMatch(normalized))
            {
                if (seenOut.Add(normalized))
                {
                    outOfScope.Add(normalized);
                }
            }
        }

        bool missingRequiredScope = mode == Enum_ScopeEnforcementMode.RequireScope && !hasAllowedScope;
        bool isViolation = excludedViolations.Count > 0 || outOfScope.Count > 0 || missingRequiredScope;
        bool shouldBlock = isViolation && mode is Enum_ScopeEnforcementMode.EnforceWhenDeclared or Enum_ScopeEnforcementMode.RequireScope;

        return new ScopeEvaluationResult
        {
            CheckedFileCount = checkedCount,
            HasAllowedScope = hasAllowedScope,
            MissingRequiredScope = missingRequiredScope,
            OutOfScopeFiles = outOfScope,
            ExcludedViolations = excludedViolations,
            IsViolation = isViolation,
            ShouldBlock = shouldBlock
        };
    }

    public static bool HasParentTraversalSegment(string? path)
    {
        if (string.IsNullOrWhiteSpace(path))
        {
            return false;
        }

        string normalized = path.Replace('\\', '/');
        foreach (string seg in normalized.Split('/'))
        {
            if (seg == "..")
            {
                return true;
            }
        }

        return false;
    }

    private static bool ContainsWildcard(string pattern) =>
        pattern.IndexOfAny(['*', '?']) >= 0;

    private static void InsertPrefix(TrieNode root, ReadOnlySpan<char> prefixNoTrailingSlash)
    {
        TrieNode current = root;
        int start = 0;
        while (start < prefixNoTrailingSlash.Length)
        {
            int slash = prefixNoTrailingSlash[start..].IndexOf('/');
            ReadOnlySpan<char> seg = slash < 0
                ? prefixNoTrailingSlash[start..]
                : prefixNoTrailingSlash.Slice(start, slash);
            if (!seg.IsEmpty)
            {
                string key = seg.ToString();
                current.Children ??= new Dictionary<string, TrieNode>(StringComparer.OrdinalIgnoreCase);
                if (!current.Children.TryGetValue(key, out TrieNode? next))
                {
                    next = new TrieNode();
                    current.Children[key] = next;
                }
                current = next;
            }

            if (slash < 0)
            {
                break;
            }
            start += slash + 1;
        }

        current.IsTerminal = true;
    }

    private static Regex CompileGlob(string pattern)
    {
        StringBuilder sb = new("^");
        int i = 0;
        while (i < pattern.Length)
        {
            char c = pattern[i];
            if (c == '*')
            {
                if (i + 1 < pattern.Length && pattern[i + 1] == '*')
                {
                    if (i + 2 < pattern.Length && pattern[i + 2] == '/')
                    {
                        sb.Append("(?:.*/)?");
                        i += 3;
                    }
                    else
                    {
                        sb.Append(".*");
                        i += 2;
                    }
                }
                else
                {
                    sb.Append("[^/]*");
                    i++;
                }
            }
            else if (c == '?')
            {
                sb.Append("[^/]");
                i++;
            }
            else
            {
                sb.Append(Regex.Escape(c.ToString()));
                i++;
            }
        }

        if (pattern.EndsWith('/'))
        {
            sb.Append(".*");
        }

        sb.Append('$');
        return new Regex(sb.ToString(), RegexOptions.IgnoreCase | RegexOptions.Compiled | RegexOptions.CultureInvariant);
    }

    public sealed class ScopeRuleSet
    {
        private readonly HashSet<string> _exactPaths;
        private readonly TrieNode? _prefixRoot;
        private readonly List<Regex> _globs;

        public static ScopeRuleSet Empty { get; } = new(
            new HashSet<string>(StringComparer.OrdinalIgnoreCase),
            null,
            [],
            []);

        internal ScopeRuleSet(
            HashSet<string> exactPaths,
            TrieNode? prefixRoot,
            List<Regex> globs,
            IReadOnlyList<string> patterns)
        {
            _exactPaths = exactPaths;
            _prefixRoot = prefixRoot;
            _globs = globs;
            Patterns = patterns;
        }

        public IReadOnlyList<string> Patterns { get; }
        public bool IsEmpty => Patterns.Count == 0;

        public bool CouldMatchUnderDirectory(string normalizedDirWithTrailingSlash)
        {
            if (IsEmpty)
            {
                return false;
            }

            if (_globs.Count > 0)
            {
                return true;
            }

            string dirPrefix = normalizedDirWithTrailingSlash.EndsWith('/')
                ? normalizedDirWithTrailingSlash
                : normalizedDirWithTrailingSlash + "/";

            foreach (string exact in _exactPaths)
            {
                if (exact.StartsWith(dirPrefix, StringComparison.OrdinalIgnoreCase))
                {
                    return true;
                }
            }

            if (_prefixRoot?.Children is not null)
            {
                ReadOnlySpan<char> dirSpan = dirPrefix.AsSpan().TrimEnd('/');
                if (MatchesOrIsPrefixOfTrie(_prefixRoot, dirSpan))
                {
                    return true;
                }
            }

            return false;
        }

        public bool IsMatch(string normalizedPath)
        {
            if (string.IsNullOrEmpty(normalizedPath))
            {
                return false;
            }

            if (_exactPaths.Count > 0 && _exactPaths.Contains(normalizedPath))
            {
                return true;
            }

            if (_prefixRoot?.Children is not null && MatchesPrefixTrie(_prefixRoot, normalizedPath.AsSpan()))
            {
                return true;
            }

            foreach (Regex regex in _globs)
            {
                if (regex.IsMatch(normalizedPath))
                {
                    return true;
                }
            }

            return false;
        }

        private static bool MatchesPrefixTrie(TrieNode root, ReadOnlySpan<char> path)
        {
            TrieNode current = root;
            int start = 0;
            while (start < path.Length)
            {
                if (current.IsTerminal)
                {
                    return true;
                }

                if (current.Children is null)
                {
                    return false;
                }

                int slash = path[start..].IndexOf('/');
                ReadOnlySpan<char> seg = slash < 0 ? path[start..] : path.Slice(start, slash);
                var lookup = current.Children.GetAlternateLookup<ReadOnlySpan<char>>();
                if (!lookup.TryGetValue(seg, out TrieNode? next))
                {
                    return false;
                }

                current = next;
                if (current.IsTerminal)
                {
                    return true;
                }

                if (slash < 0)
                {
                    break;
                }
                start += slash + 1;
            }

            return current.IsTerminal;
        }

        private static bool MatchesOrIsPrefixOfTrie(TrieNode root, ReadOnlySpan<char> dirPath)
        {
            TrieNode current = root;
            int start = 0;
            while (start < dirPath.Length)
            {
                if (current.IsTerminal)
                {
                    return true;
                }

                if (current.Children is null)
                {
                    return false;
                }

                int slash = dirPath[start..].IndexOf('/');
                ReadOnlySpan<char> seg = slash < 0 ? dirPath[start..] : dirPath.Slice(start, slash);
                var lookup = current.Children.GetAlternateLookup<ReadOnlySpan<char>>();
                if (!lookup.TryGetValue(seg, out TrieNode? next))
                {
                    return false;
                }

                current = next;
                if (slash < 0)
                {
                    break;
                }
                start += slash + 1;
            }

            return current.IsTerminal || (current.Children is not null && current.Children.Count > 0);
        }
    }

    internal sealed class TrieNode
    {
        public bool IsTerminal { get; set; }
        public Dictionary<string, TrieNode>? Children { get; set; }
    }
}

public sealed class ScopeEvaluationResult
{
    public int CheckedFileCount { get; init; }
    public bool HasAllowedScope { get; init; }
    public bool MissingRequiredScope { get; init; }
    public IReadOnlyList<string> OutOfScopeFiles { get; init; } = [];
    public IReadOnlyList<string> ExcludedViolations { get; init; } = [];
    public bool IsViolation { get; init; }
    public bool ShouldBlock { get; init; }
}
