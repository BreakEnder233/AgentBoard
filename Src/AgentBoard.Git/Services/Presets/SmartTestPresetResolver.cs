using System.Xml.Linq;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services.Presets;

/// <summary>
/// 多生态零配置预设调度器：按仓库技术栈自动探测 `.NET` / `Node` / `Rust` / `Go` / `Python`，
/// 支持运行时解析 `smartTest.preset` 与生成推荐配置文件草案。
/// </summary>
public static class SmartTestPresetResolver
{
    private const int DETECTION_CACHE_MAX_ENTRIES = 64;
    private static readonly TimeSpan DetectionCacheTtl = TimeSpan.FromSeconds(30);
    private static readonly Lock DetectionCacheLock = new();
    private static readonly Dictionary<string, CachedDetectionEntry> DetectionCache = new(
        OperatingSystem.IsWindows() ? StringComparer.OrdinalIgnoreCase : StringComparer.Ordinal);
    private static readonly Dictionary<string, CachedTestRootsEntry> TestRootsCache = new(
        OperatingSystem.IsWindows() ? StringComparer.OrdinalIgnoreCase : StringComparer.Ordinal);
    private static readonly string[] DotnetTestPackagePrefixes =
    [
        "Microsoft.NET.Test.Sdk",
        "xunit",
        "NUnit",
        "MSTest.TestFramework",
        "TUnit"
    ];
    private static readonly HashSet<string> StandardTestDirNames = new(StringComparer.OrdinalIgnoreCase)
    {
        "tests", "test", "__tests__", "spec", "specs", "e2e"
    };
    private static readonly HashSet<string> IgnoredScanDirs = new(StringComparer.OrdinalIgnoreCase)
    {
        "bin", "obj", "TestResults", "node_modules", ".git", ".vs", ".idea", "local",
        "target", "__pycache__", ".venv", "venv", "dist", "build", "vendor",
        "Intermediate", "DerivedDataCache", "Saved", "coverage", "CMakeFiles", "bazel-out", "bazel-bin"
    };

    private static readonly ISmartTestPresetProvider[] Providers =
    [
        new DotnetAutoSmartTestPresetProvider(),
        new NodeAutoSmartTestPresetProvider(),
        new RustAutoSmartTestPresetProvider(),
        new GoAutoSmartTestPresetProvider(),
        new PythonAutoSmartTestPresetProvider()
    ];

    public static void ClearDetectionCache()
    {
        lock (DetectionCacheLock)
        {
            DetectionCache.Clear();
            TestRootsCache.Clear();
        }
    }

    public static ISmartTestPresetProvider? DetectProvider(string? workingDirectory, string? preferredPreset = null)
    {
        if (string.IsNullOrWhiteSpace(workingDirectory) || !Directory.Exists(workingDirectory))
        {
            return null;
        }

        string fullRoot = Path.GetFullPath(workingDirectory);
        string rootPath = Path.GetPathRoot(fullRoot) ?? string.Empty;
        string cacheKey = string.Equals(fullRoot, rootPath, OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal)
            ? fullRoot
            : fullRoot.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        if (!string.IsNullOrWhiteSpace(preferredPreset) &&
            !string.Equals(preferredPreset.Trim(), "auto", StringComparison.OrdinalIgnoreCase))
        {
            ISmartTestPresetProvider? explicitProvider = Providers.FirstOrDefault(p =>
                string.Equals(p.PresetId, preferredPreset.Trim(), StringComparison.OrdinalIgnoreCase));
            if (explicitProvider is not null)
            {
                return explicitProvider;
            }
        }

        DateTimeOffset now = DateTimeOffset.UtcNow;
        lock (DetectionCacheLock)
        {
            if (DetectionCache.TryGetValue(cacheKey, out CachedDetectionEntry? cached) &&
                now - cached.CachedAtUtc < DetectionCacheTtl)
            {
                return cached.Provider;
            }
        }

        ISmartTestPresetProvider? detected = Providers.FirstOrDefault(p => p.CanDetect(fullRoot));
        lock (DetectionCacheLock)
        {
            if (DetectionCache.Count >= DETECTION_CACHE_MAX_ENTRIES && !DetectionCache.ContainsKey(cacheKey))
            {
                string? oldestKey = null;
                DateTimeOffset oldestTime = DateTimeOffset.MaxValue;
                foreach (var kv in DetectionCache)
                {
                    if (kv.Value.CachedAtUtc < oldestTime)
                    {
                        oldestTime = kv.Value.CachedAtUtc;
                        oldestKey = kv.Key;
                    }
                }

                if (oldestKey is not null)
                {
                    DetectionCache.Remove(oldestKey);
                }
            }

            DetectionCache[cacheKey] = new CachedDetectionEntry(detected, now);
        }

        return detected;
    }

    private sealed record CachedDetectionEntry(ISmartTestPresetProvider? Provider, DateTimeOffset CachedAtUtc);
    private sealed record CachedTestRootsEntry(
        IReadOnlyList<string> Roots,
        IReadOnlyList<string> NonTestRoots,
        DateTimeOffset CachedAtUtc);

    /// <summary>
    /// 自动探测仓库的归一化测试项目根目录列表（带轻缓存）：
    /// 汇总 SmartTest 显式配置（TestRootPath / CoreTestsPrefix / RequiredProjectPath）与多语言内置探测（.NET IsTestProject .csproj、Node/Python/Go/Rust/Java 常见测试根）。
    /// </summary>
    public static IReadOnlyList<string> DiscoverTestProjectRoots(string repoRoot, SmartTestConfig? configuredSmartTest = null)
        => DiscoverProjectRootsInternal(repoRoot, configuredSmartTest).Roots;

    /// <summary>
    /// 自动探测仓库内明确识别为非测试项目的根目录列表（如非测试 .NET .csproj 目录），
    /// 供测试资产分类器拦截生产目录中命中默认命名模式（如 ConnectionTest.cs）的误判。
    /// </summary>
    public static IReadOnlyList<string> DiscoverNonTestProjectRoots(string repoRoot, SmartTestConfig? configuredSmartTest = null)
        => DiscoverProjectRootsInternal(repoRoot, configuredSmartTest).NonTestRoots;

    private static (IReadOnlyList<string> Roots, IReadOnlyList<string> NonTestRoots) DiscoverProjectRootsInternal(
        string repoRoot,
        SmartTestConfig? configuredSmartTest)
    {
        if (string.IsNullOrWhiteSpace(repoRoot))
        {
            return ([], []);
        }

        string fullRoot;
        try
        {
            fullRoot = Path.GetFullPath(repoRoot);
        }
        catch
        {
            return ([], []);
        }

        string rootPath = Path.GetPathRoot(fullRoot) ?? string.Empty;
        string normalizedFullRoot = string.Equals(fullRoot, rootPath, OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal)
            ? fullRoot
            : fullRoot.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);

        string configSignature = BuildTestRootsConfigSignature(configuredSmartTest);
        string cacheKey = $"{normalizedFullRoot}|{configSignature}";
        DateTimeOffset now = DateTimeOffset.UtcNow;

        lock (DetectionCacheLock)
        {
            if (TestRootsCache.TryGetValue(cacheKey, out CachedTestRootsEntry? cached) &&
                now - cached.CachedAtUtc < DetectionCacheTtl)
            {
                return (cached.Roots, cached.NonTestRoots);
            }
        }

        HashSet<string> roots = new(StringComparer.OrdinalIgnoreCase);
        HashSet<string> nonTestRoots = new(StringComparer.OrdinalIgnoreCase);

        void TryAddRoot(string? rawDir)
        {
            string? prefix = TestAssetClassifier.NormalizeRootPrefix(rawDir);
            if (!string.IsNullOrEmpty(prefix))
            {
                roots.Add(prefix);
            }
        }

        void TryAddNonTestRoot(string? rawDir)
        {
            string? prefix = TestAssetClassifier.NormalizeRootPrefix(rawDir);
            if (!string.IsNullOrEmpty(prefix))
            {
                nonTestRoots.Add(prefix);
            }
        }

        // 1. 显式 SmartTest 配置来源
        SuiteTestDiscoveryConfig? discovery = configuredSmartTest?.SuiteSharding?.TestDiscovery;
        if (discovery is not null)
        {
            TryAddRoot(discovery.TestRootPath);
            TryAddRoot(discovery.CoreTestsPrefix);
            if (!string.IsNullOrWhiteSpace(discovery.RequiredProjectPath))
            {
                string normProj = ScopePathMatcher.NormalizePath(discovery.RequiredProjectPath);
                int slash = normProj.LastIndexOf('/');
                if (slash > 0)
                {
                    TryAddRoot(normProj[..slash]);
                }
            }
        }

        if (configuredSmartTest?.Shards is { Count: > 0 })
        {
            foreach (DeclarativeTestShardConfig shard in configuredSmartTest.Shards)
            {
                if (!string.IsNullOrWhiteSpace(shard.RequiredFile) &&
                    shard.RequiredFile.EndsWith(".csproj", StringComparison.OrdinalIgnoreCase))
                {
                    string normReq = ScopePathMatcher.NormalizePath(shard.RequiredFile);
                    string reqFull = Path.Combine(normalizedFullRoot, normReq.Replace('/', Path.DirectorySeparatorChar));
                    if (File.Exists(reqFull) && IsDotnetTestProject(normalizedFullRoot, reqFull, out string dirPrefix) &&
                        !string.IsNullOrEmpty(dirPrefix))
                    {
                        TryAddRoot(dirPrefix);
                    }
                }
            }
        }

        // 2. 文件系统多语言探测
        if (Directory.Exists(normalizedFullRoot))
        {
            // 2a. .NET 测试项目（*.csproj，最大深度 5）
            HashSet<string> dotnetTestRoots = new(StringComparer.OrdinalIgnoreCase);
            HashSet<string> dotnetNonTestRoots = new(StringComparer.OrdinalIgnoreCase);
            foreach (string csproj in PresetDiscoveryHelper.EnumerateFilesBounded(normalizedFullRoot, "*.csproj", maxDepth: 5))
            {
                if (IsDotnetTestProject(normalizedFullRoot, csproj, out string dirPrefix))
                {
                    if (!string.IsNullOrEmpty(dirPrefix))
                    {
                        dotnetTestRoots.Add(dirPrefix);
                        TryAddRoot(dirPrefix);
                    }
                }
                else if (!string.IsNullOrEmpty(dirPrefix))
                {
                    dotnetNonTestRoots.Add(dirPrefix);
                    TryAddNonTestRoot(dirPrefix);
                }
            }

            // 2b. Node / Python / Rust / Go / Java / 通用测试根目录（有界 BFS）
            DiscoverGenericTestDirectories(normalizedFullRoot, dotnetTestRoots, dotnetNonTestRoots, TryAddRoot);
        }

        List<string> ordered = roots
            .OrderBy(r => r, StringComparer.OrdinalIgnoreCase)
            .ToList();
        List<string> orderedNonTest = nonTestRoots
            .OrderBy(r => r, StringComparer.OrdinalIgnoreCase)
            .ToList();

        lock (DetectionCacheLock)
        {
            if (TestRootsCache.Count >= DETECTION_CACHE_MAX_ENTRIES && !TestRootsCache.ContainsKey(cacheKey))
            {
                string? oldestKey = null;
                DateTimeOffset oldestTime = DateTimeOffset.MaxValue;
                foreach (var kv in TestRootsCache)
                {
                    if (kv.Value.CachedAtUtc < oldestTime)
                    {
                        oldestTime = kv.Value.CachedAtUtc;
                        oldestKey = kv.Key;
                    }
                }

                if (oldestKey is not null)
                {
                    TestRootsCache.Remove(oldestKey);
                }
            }

            TestRootsCache[cacheKey] = new CachedTestRootsEntry(ordered, orderedNonTest, now);
        }

        return (ordered, orderedNonTest);
    }

    private static string BuildTestRootsConfigSignature(SmartTestConfig? configured)
    {
        if (configured is null)
        {
            return "none";
        }

        SuiteTestDiscoveryConfig? disc = configured.SuiteSharding?.TestDiscovery;
        string shardSig = configured.Shards.Count == 0
            ? string.Empty
            : string.Join(';', configured.Shards.Select(s => s.RequiredFile ?? string.Empty));
        return $"{configured.Preset}|{disc?.TestRootPath}|{disc?.CoreTestsPrefix}|{disc?.RequiredProjectPath}|{shardSig}";
    }

    private static bool IsDotnetTestProject(string repoRoot, string csprojPath, out string dirPrefix)
    {
        string fullPath = Path.GetFullPath(csprojPath);
        string dir = Path.GetDirectoryName(fullPath)!;
        string name = Path.GetFileNameWithoutExtension(fullPath);
        dirPrefix = PresetDiscoveryHelper.NormalizeRelativeDirPrefix(repoRoot, dir);

        bool isTest = name.EndsWith(".Tests", StringComparison.OrdinalIgnoreCase) ||
                      name.EndsWith(".UnitTests", StringComparison.OrdinalIgnoreCase) ||
                      name.EndsWith(".IntegrationTests", StringComparison.OrdinalIgnoreCase) ||
                      dirPrefix.Contains("/tests/", StringComparison.OrdinalIgnoreCase) ||
                      dirPrefix.StartsWith("tests/", StringComparison.OrdinalIgnoreCase);

        try
        {
            XDocument doc = XDocument.Load(fullPath);
            bool? explicitIsTest = doc.Descendants()
                .FirstOrDefault(e => e.Name.LocalName == "IsTestProject")
                ?.Value.Trim() is string val && bool.TryParse(val, out bool b)
                ? b
                : null;

            if (explicitIsTest == true)
            {
                return true;
            }
            if (explicitIsTest == false)
            {
                return false;
            }

            bool hasTestPkg = doc.Descendants()
                .Where(e => e.Name.LocalName == "PackageReference")
                .Select(e => e.Attribute("Include")?.Value ?? string.Empty)
                .Any(pkg => DotnetTestPackagePrefixes.Any(p => pkg.StartsWith(p, StringComparison.OrdinalIgnoreCase)));
            if (hasTestPkg)
            {
                return true;
            }
        }
        catch
        {
            // XML 解析异常时回退到目录/命名规则。
        }

        return isTest;
    }

    private static void DiscoverGenericTestDirectories(
        string fullRoot,
        HashSet<string> dotnetTestRoots,
        HashSet<string> dotnetNonTestRoots,
        Action<string?> addRoot)
    {
        const int maxDepth = 3;
        const int maxVisitedDirs = 1500;
        Queue<(string Dir, int Depth)> queue = new();
        queue.Enqueue((fullRoot, 0));
        int visited = 0;

        while (queue.Count > 0 && visited < maxVisitedDirs)
        {
            var (dir, depth) = queue.Dequeue();
            visited++;

            if (depth > 0)
            {
                string dirName = Path.GetFileName(dir);
                if (StandardTestDirNames.Contains(dirName))
                {
                    string prefix = PresetDiscoveryHelper.NormalizeRelativeDirPrefix(fullRoot, dir);
                    if (!string.IsNullOrEmpty(prefix))
                    {
                        bool containsNonTestCsproj = dotnetNonTestRoots.Any(r => r.StartsWith(prefix, StringComparison.OrdinalIgnoreCase));
                        bool containsOnlySubCsprojTestRoots = dotnetTestRoots.Any(r =>
                            r.StartsWith(prefix, StringComparison.OrdinalIgnoreCase) && r.Length > prefix.Length);

                        // 若该目录包含更精确的 .NET 子测试项目根，不放大为父目录，保留精确项目根；
                        // 对于 Python/Node/Rust/Java 等无子 .csproj 的测试目录，直接注册为测试根。
                        if (!containsNonTestCsproj && !containsOnlySubCsprojTestRoots)
                        {
                            addRoot(prefix);
                        }
                    }

                    // 测试目录内部无需继续向下找嵌套同名目录
                    continue;
                }
            }

            if (depth >= maxDepth)
            {
                continue;
            }

            try
            {
                foreach (string sub in Directory.EnumerateDirectories(dir).OrderBy(p => p, StringComparer.OrdinalIgnoreCase))
                {
                    string name = Path.GetFileName(sub);
                    if (string.IsNullOrEmpty(name) || name.StartsWith('.') || IgnoredScanDirs.Contains(name))
                    {
                        continue;
                    }

                    try
                    {
                        FileAttributes attrs = File.GetAttributes(sub);
                        if ((attrs & FileAttributes.ReparsePoint) != 0)
                        {
                            continue;
                        }
                    }
                    catch
                    {
                        continue;
                    }

                    queue.Enqueue((sub, depth + 1));
                }
            }
            catch
            {
                // 忽略无权遍历目录。
            }
        }
    }

    public static (SmartTestConfig EffectiveSmartTest, bool UsedPreset, string? AppliedPresetId) ResolveEffectiveSmartTest(
        string? workingDirectory,
        SmartTestConfig configured)
    {
        ArgumentNullException.ThrowIfNull(configured);
        if (string.IsNullOrWhiteSpace(configured.Preset))
        {
            return (configured, false, null);
        }

        ISmartTestPresetProvider? provider = DetectProvider(workingDirectory, configured.Preset);
        if (provider is null)
        {
            return (configured, false, null);
        }

        SmartTestAutoDraftResult draft = provider.DiscoverDraft(workingDirectory!, configured);
        return (draft.RecommendedSmartTest, true, provider.PresetId);
    }

    public static SmartTestAutoDraftResult GenerateRecommendedDraft(
        string workingDirectory,
        string? preferredPreset = null)
    {
        if (string.IsNullOrWhiteSpace(workingDirectory) || !Directory.Exists(workingDirectory))
        {
            throw new DirectoryNotFoundException($"找不到仓库目录：{workingDirectory}");
        }

        ISmartTestPresetProvider? provider = DetectProvider(workingDirectory, preferredPreset);
        if (provider is null)
        {
            return new SmartTestAutoDraftResult
            {
                DetectedPreset = "generic",
                DisplayName = "通用声明式分片骨架",
                RecommendedVerifyCommands = ["@smart-test"],
                RecommendedSmartTest = new SmartTestConfig
                {
                    ZeroImpactPatterns = ["docs/**", "**/*.md", ".gitignore"],
                    FallbackCommand = "echo \"请在 .agentboard.json 中补充 FallbackCommand\"",
                    Shards =
                    [
                        new DeclarativeTestShardConfig
                        {
                            Label = "Default",
                            ShellCommand = "echo \"请配置各模块测试命令\"",
                            MatchPatterns = ["src/**", "tests/**"]
                        }
                    ]
                },
                Notes = ["未能自动识别 .NET / Node / Rust / Go / Python 项目文件，已生成通用声明式 SmartTest 骨架。"]
            };
        }

        return provider.DiscoverDraft(workingDirectory);
    }

    public static SmartTestConfigHealthSnapshot BuildConfigHealthSnapshot(
        BoardProjectConfig config,
        string? configSourcePath,
        string? externalSmartTestPath,
        bool hotReloaded,
        IReadOnlyList<TestDiagnosticItem>? diagnostics = null)
    {
        List<string> warnings = [];
        bool usesSmartToken = config.VerifyCommands.Any(SmartTestStepExpander.IsSmartToken)
            || config.VerifyPresets.Values.Any(list => list.Any(SmartTestStepExpander.IsSmartToken));

        ISmartTestPresetProvider? autoDetected = config.SmartTest is null
            && string.IsNullOrWhiteSpace(config.SmartTestConfigPath)
            && config.AutoDetectSmartTestWhenUnconfigured
            ? DetectProvider(config.RepositoryRoot)
            : null;

        if (usesSmartToken && config.SmartTest is null && autoDetected is null)
        {
            warnings.Add("验证命令包含 @smart-test，但未配置 smartTest 规则（将退化为全量单进程测试）。");
        }

        if (diagnostics is not null)
        {
            foreach (TestDiagnosticItem diag in diagnostics)
            {
                if (string.Equals(diag.Severity, "Warning", StringComparison.OrdinalIgnoreCase) ||
                    string.Equals(diag.Severity, "Error", StringComparison.OrdinalIgnoreCase))
                {
                    warnings.Add(diag.Title);
                }
            }
        }

        string status = diagnostics?.Any(d => string.Equals(d.Severity, "Error", StringComparison.OrdinalIgnoreCase)) == true
            ? "Error"
            : (warnings.Count > 0 ? "Warning" : "Healthy");

        string? presetLabel = !string.IsNullOrWhiteSpace(config.SmartTest?.Preset)
            ? config.SmartTest.Preset
            : (autoDetected is not null ? $"{autoDetected.PresetId} (默认自动)" : null);
        bool dynamicEnabled = config.SmartTest?.DynamicSharding?.Enabled
            ?? (config.SmartTest?.SuiteSharding?.AutoDynamicLogicSharding ?? (autoDetected is not null));

        TestProfilingConfig profiling = config.SmartTest?.Profiling ?? new TestProfilingConfig();

        return new SmartTestConfigHealthSnapshot
        {
            ConfigSourcePath = configSourcePath,
            ExternalSmartTestPath = externalSmartTestPath,
            HotReloaded = hotReloaded,
            Preset = presetLabel,
            DynamicShardingEnabled = dynamicEnabled,
            ProfilingEnabled = config.EnableTestProfiling && profiling.Enabled,
            AdvisorySlowClassMs = profiling.AdvisorySlowClassMs,
            AdvisorySlowCaseMs = profiling.AdvisorySlowCaseMs,
            Status = status,
            Warnings = warnings.Distinct(StringComparer.OrdinalIgnoreCase).ToList()
        };
    }
}
