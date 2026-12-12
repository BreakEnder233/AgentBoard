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
    private static readonly ISmartTestPresetProvider[] Providers =
    [
        new DotnetAutoSmartTestPresetProvider(),
        new NodeAutoSmartTestPresetProvider(),
        new RustAutoSmartTestPresetProvider(),
        new GoAutoSmartTestPresetProvider(),
        new PythonAutoSmartTestPresetProvider()
    ];

    public static ISmartTestPresetProvider? DetectProvider(string? workingDirectory, string? preferredPreset = null)
    {
        if (string.IsNullOrWhiteSpace(workingDirectory) || !Directory.Exists(workingDirectory))
        {
            return null;
        }

        string fullRoot = Path.GetFullPath(workingDirectory);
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

        return Providers.FirstOrDefault(p => p.CanDetect(fullRoot));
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

        if (usesSmartToken && config.SmartTest is null)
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

        return new SmartTestConfigHealthSnapshot
        {
            ConfigSourcePath = configSourcePath,
            ExternalSmartTestPath = externalSmartTestPath,
            HotReloaded = hotReloaded,
            Preset = config.SmartTest?.Preset,
            DynamicShardingEnabled = config.SmartTest?.DynamicSharding?.Enabled ?? false,
            ProfilingEnabled = config.EnableTestProfiling && (config.SmartTest?.Profiling?.Enabled ?? true),
            Status = status,
            Warnings = warnings.Distinct(StringComparer.OrdinalIgnoreCase).ToList()
        };
    }
}
