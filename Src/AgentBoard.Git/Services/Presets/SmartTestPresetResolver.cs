using AgentBoard.Core.Configuration;
using AgentBoard.Core.Models;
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

        return new SmartTestConfigHealthSnapshot
        {
            ConfigSourcePath = configSourcePath,
            ExternalSmartTestPath = externalSmartTestPath,
            HotReloaded = hotReloaded,
            Preset = presetLabel,
            DynamicShardingEnabled = dynamicEnabled,
            ProfilingEnabled = config.EnableTestProfiling && (config.SmartTest?.Profiling?.Enabled ?? true),
            Status = status,
            Warnings = warnings.Distinct(StringComparer.OrdinalIgnoreCase).ToList()
        };
    }
}
