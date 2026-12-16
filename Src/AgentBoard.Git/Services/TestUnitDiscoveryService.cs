using System.Text.RegularExpressions;
using AgentBoard.Core.Configuration;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

public sealed record DiscoveredTestUnit(
    string Key,
    string FilterValue,
    bool IsSuiteUnit,
    string? SuiteName);

/// <summary>
/// 轻量级测试单元发现服务：默认纯文件系统静态扫描（< 10ms），
/// 可选 `dotnet-list` 模式在带短期内存缓存下通过 CLI 拉取完整测试类清单。
/// </summary>
public static partial class TestUnitDiscoveryService
{
    private static readonly Lock CacheLock = new();
    private static readonly Dictionary<string, CachedDiscoveryResult> Cache = new(StringComparer.OrdinalIgnoreCase);

    public static async Task<IReadOnlyList<DiscoveredTestUnit>> DiscoverUnitsAsync(
        string? workingDirectory,
        SmartTestConfig smartTest,
        IProcessRunner? processRunner,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(workingDirectory) || !Directory.Exists(workingDirectory))
        {
            return [];
        }

        string fullRoot = Path.GetFullPath(workingDirectory);
        DynamicShardingConfig dyn = smartTest.DynamicSharding ?? new DynamicShardingConfig();
        SuiteShardingConfig? suiteCfg = smartTest.SuiteSharding;
        string mode = string.IsNullOrWhiteSpace(dyn.DiscoveryMode) ? "auto" : dyn.DiscoveryMode.Trim().ToLowerInvariant();
        int cacheSeconds = Math.Max(0, dyn.DiscoveryCacheSeconds);

        string cacheKey = $"{fullRoot}|{mode}|{suiteCfg?.TestDiscovery.TestRootPath}|{suiteCfg?.TestDiscovery.RequiredProjectPath}";
        if (cacheSeconds > 0)
        {
            lock (CacheLock)
            {
                if (Cache.TryGetValue(cacheKey, out CachedDiscoveryResult? cached) &&
                    (DateTimeOffset.UtcNow - cached.CapturedAtUtc).TotalSeconds < cacheSeconds)
                {
                    return cached.Units;
                }
            }
        }

        List<DiscoveredTestUnit> units = [];
        if (mode == "dotnet-list" &&
            processRunner is not null &&
            suiteCfg is not null &&
            !string.IsNullOrWhiteSpace(suiteCfg.TestDiscovery.RequiredProjectPath))
        {
            units = await TryDiscoverViaDotnetListTestsAsync(
                fullRoot,
                suiteCfg.TestDiscovery.RequiredProjectPath!,
                processRunner,
                cancellationToken).ConfigureAwait(false);
        }

        if (units.Count == 0 && suiteCfg is not null && !string.IsNullOrWhiteSpace(suiteCfg.TestDiscovery.TestRootPath))
        {
            units = mode == "directory"
                ? DiscoverDirectorySuites(fullRoot, suiteCfg.TestDiscovery)
                : DiscoverTestClassesFromFiles(fullRoot, suiteCfg.TestDiscovery);

            if (units.Count == 0)
            {
                units = DiscoverDirectorySuites(fullRoot, suiteCfg.TestDiscovery);
            }
        }

        if (cacheSeconds > 0 && units.Count > 0)
        {
            lock (CacheLock)
            {
                if (Cache.Count >= 64)
                {
                    Cache.Clear();
                }

                Cache[cacheKey] = new CachedDiscoveryResult(units, DateTimeOffset.UtcNow);
            }
        }

        return units;
    }

    public static void InvalidateCache()
    {
        lock (CacheLock)
        {
            Cache.Clear();
        }
    }

    private static List<DiscoveredTestUnit> DiscoverDirectorySuites(string repoRoot, SuiteTestDiscoveryConfig discovery)
    {
        HashSet<string> dirs = SmartTestScopeClassifier.DiscoverTestDirectories(repoRoot, discovery);
        return dirs
            .OrderBy(d => d, StringComparer.OrdinalIgnoreCase)
            .Select(dir => new DiscoveredTestUnit(
                Key: dir,
                FilterValue: dir,
                IsSuiteUnit: true,
                SuiteName: dir))
            .ToList();
    }

    private static List<DiscoveredTestUnit> DiscoverTestClassesFromFiles(string repoRoot, SuiteTestDiscoveryConfig discovery)
    {
        string testRoot = Path.GetFullPath(Path.Combine(repoRoot, discovery.TestRootPath));
        if (!Directory.Exists(testRoot))
        {
            return [];
        }

        HashSet<string> ignored = new(
            discovery.IgnoredFolders.Count > 0 ? discovery.IgnoredFolders : SmartTestConsts.DEFAULT_IGNORED_TEST_FOLDERS,
            StringComparer.OrdinalIgnoreCase);

        string suffix = string.IsNullOrWhiteSpace(discovery.TestFileSuffix) ? "Tests.cs" : discovery.TestFileSuffix!;
        if (!suffix.EndsWith(".cs", StringComparison.OrdinalIgnoreCase))
        {
            return [];
        }

        List<DiscoveredTestUnit> units = [];
        HashSet<string> seenKeys = new(StringComparer.OrdinalIgnoreCase);

        foreach (string rootFile in Directory.EnumerateFiles(testRoot, "*.cs").OrderBy(f => f, StringComparer.OrdinalIgnoreCase))
        {
            if (!rootFile.EndsWith(suffix, StringComparison.OrdinalIgnoreCase))
            {
                continue;
            }

            foreach (string fullClassName in ExtractCSharpTestClassNames(rootFile))
            {
                if (seenKeys.Add(fullClassName))
                {
                    units.Add(new DiscoveredTestUnit(
                        Key: fullClassName,
                        FilterValue: fullClassName,
                        IsSuiteUnit: false,
                        SuiteName: string.Empty));
                }
            }
        }

        foreach (string subDir in Directory.EnumerateDirectories(testRoot).OrderBy(d => d, StringComparer.OrdinalIgnoreCase))
        {
            string suiteName = Path.GetFileName(subDir);
            if (ignored.Contains(suiteName) || suiteName.StartsWith('.'))
            {
                continue;
            }

            foreach (string file in EnumerateCSharpFilesSkippingIgnored(subDir, ignored))
            {
                if (!file.EndsWith(suffix, StringComparison.OrdinalIgnoreCase))
                {
                    continue;
                }

                foreach (string fullClassName in ExtractCSharpTestClassNames(file))
                {
                    if (seenKeys.Add(fullClassName))
                    {
                        units.Add(new DiscoveredTestUnit(
                            Key: fullClassName,
                            FilterValue: fullClassName,
                            IsSuiteUnit: false,
                            SuiteName: suiteName));
                    }
                }
            }
        }

        return units;
    }

    private static IEnumerable<string> EnumerateCSharpFilesSkippingIgnored(string rootDir, HashSet<string> ignored)
    {
        Queue<string> queue = new();
        queue.Enqueue(rootDir);
        while (queue.Count > 0)
        {
            string dir = queue.Dequeue();
            foreach (string file in Directory.EnumerateFiles(dir, "*.cs").OrderBy(f => f, StringComparer.OrdinalIgnoreCase))
            {
                yield return file;
            }

            foreach (string child in Directory.EnumerateDirectories(dir).OrderBy(d => d, StringComparer.OrdinalIgnoreCase))
            {
                string name = Path.GetFileName(child);
                if (!ignored.Contains(name) && !name.StartsWith('.'))
                {
                    queue.Enqueue(child);
                }
            }
        }
    }

    private static List<string> ExtractCSharpTestClassNames(string filePath)
    {
        List<string> results = [];
        string? ns = null;
        try
        {
            string content = File.ReadAllText(filePath);
            Match nsMatch = NamespacePattern().Match(content);
            if (nsMatch.Success)
            {
                ns = nsMatch.Groups[1].Value.Trim();
            }

            foreach (Match clsMatch in ClassDeclarationPattern().Matches(content))
            {
                string className = clsMatch.Groups[1].Value.Trim();
                if (!string.IsNullOrWhiteSpace(className))
                {
                    results.Add(string.IsNullOrWhiteSpace(ns) ? className : $"{ns}.{className}");
                }
            }
        }
        catch
        {
            // 忽略单个文件读取异常。
        }

        return results;
    }

    private static async Task<List<DiscoveredTestUnit>> TryDiscoverViaDotnetListTestsAsync(
        string repoRoot,
        string targetPath,
        IProcessRunner processRunner,
        CancellationToken cancellationToken)
    {
        try
        {
            CommandExecutionResult res = await processRunner.RunAsync(
                GitConsts.DOTNET_EXECUTABLE,
                [SmartTestConsts.DOTNET_TEST_SUBCOMMAND, targetPath, "--no-build", "--list-tests"],
                repoRoot,
                TimeSpan.FromSeconds(60),
                cancellationToken).ConfigureAwait(false);
            if (!res.Succeeded || string.IsNullOrWhiteSpace(res.StandardOutput))
            {
                return [];
            }

            bool inList = false;
            HashSet<string> seenClasses = new(StringComparer.OrdinalIgnoreCase);
            List<DiscoveredTestUnit> units = [];

            foreach (string rawLine in res.StandardOutput.Split(new[] { '\r', '\n' }, StringSplitOptions.RemoveEmptyEntries))
            {
                string trimmed = rawLine.Trim();
                if (trimmed.Contains("The following Tests are available", StringComparison.OrdinalIgnoreCase))
                {
                    inList = true;
                    continue;
                }

                if (!inList || string.IsNullOrWhiteSpace(trimmed))
                {
                    continue;
                }

                string cleanFqn = trimmed;
                int parenIdx = cleanFqn.IndexOf('(');
                if (parenIdx > 0)
                {
                    cleanFqn = cleanFqn[..parenIdx];
                }

                int lastDot = cleanFqn.LastIndexOf('.');
                if (lastDot <= 0)
                {
                    continue;
                }

                string className = cleanFqn[..lastDot];
                if (!seenClasses.Add(className))
                {
                    continue;
                }

                string? suiteName = ExtractSuiteName(className, Path.GetFileNameWithoutExtension(targetPath));
                units.Add(new DiscoveredTestUnit(
                    Key: className,
                    FilterValue: className,
                    IsSuiteUnit: false,
                    SuiteName: suiteName));
            }

            return units;
        }
        catch
        {
            return [];
        }
    }

    private static string? ExtractSuiteName(string classFullName, string? assemblyPrefix)
    {
        string rest = classFullName;
        if (!string.IsNullOrWhiteSpace(assemblyPrefix))
        {
            string withDot = assemblyPrefix.EndsWith('.') ? assemblyPrefix : $"{assemblyPrefix}.";
            if (rest.StartsWith(withDot, StringComparison.OrdinalIgnoreCase))
            {
                rest = rest[withDot.Length..];
            }
        }

        int dotIdx = rest.IndexOf('.');
        return dotIdx > 0 ? rest[..dotIdx] : string.Empty;
    }

    [GeneratedRegex(@"^\s*namespace\s+([A-Za-z0-9_.]+)\s*[;{]", RegexOptions.Multiline)]
    private static partial Regex NamespacePattern();

    [GeneratedRegex(@"^\s*(?:public|internal|sealed|abstract|partial|\s)+class\s+([A-Za-z0-9_]+)\b", RegexOptions.Multiline)]
    private static partial Regex ClassDeclarationPattern();

    private sealed record CachedDiscoveryResult(IReadOnlyList<DiscoveredTestUnit> Units, DateTimeOffset CapturedAtUtc);
}
