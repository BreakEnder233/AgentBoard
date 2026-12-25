using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Services.Presets;

namespace AgentBoard.Server.Services;

/// <summary>
/// 智能测试配置健康度、预览展开与自动草案生成服务：
/// 与 <see cref="TestExecutionQueueService"/> 调度锁域完全解耦（零锁依赖），可独立调用与单测。
/// </summary>
public sealed class SmartTestAdvisorService
{
    private readonly TaskBoardService _boardService;
    private readonly IProcessRunner _processRunner;
    private readonly BoardChangeNotifier _notifier;
    private readonly TestDurationStatsService? _durationStats;
    private readonly TestProfilerService? _testProfiler;

    public SmartTestAdvisorService(
        TaskBoardService boardService,
        IProcessRunner processRunner,
        BoardChangeNotifier notifier,
        TestDurationStatsService? durationStats = null,
        TestProfilerService? testProfiler = null)
    {
        _boardService = boardService;
        _processRunner = processRunner;
        _notifier = notifier;
        _durationStats = durationStats;
        _testProfiler = testProfiler;
    }

    public SmartTestConfigHealthSnapshot GetConfigHealthSnapshot()
    {
        HotReloadedVerifyConfigResult reload = BoardConfigHotReloader.ResolveEffectiveVerifyConfig(
            _boardService.Config,
            _boardService.Config.RepositoryRoot);
        return SmartTestPresetResolver.BuildConfigHealthSnapshot(
            reload.EffectiveConfig,
            reload.ConfigSourcePath,
            reload.ExternalSmartTestPath,
            reload.HotReloaded,
            reload.Diagnostics);
    }

    public async Task<SmartTestPreviewResult> PreviewSmartTestAsync(
        string? preset = null,
        IReadOnlyList<string>? changedPaths = null,
        bool forceFull = false,
        CancellationToken cancellationToken = default)
    {
        string repoRoot = _boardService.Config.RepositoryRoot;
        HotReloadedVerifyConfigResult reload = BoardConfigHotReloader.ResolveEffectiveVerifyConfig(
            _boardService.Config,
            repoRoot);
        BoardProjectConfig previewConfig = reload.EffectiveConfig.CloneShallow();

        ISmartTestPresetProvider? detectedProvider = SmartTestPresetResolver.DetectProvider(repoRoot, preset);
        SmartTestAutoDraftResult? autoDraft = detectedProvider?.DiscoverDraft(repoRoot);

        if (!string.IsNullOrWhiteSpace(preset))
        {
            previewConfig.SmartTest ??= new SmartTestConfig();
            SmartTestConfig clonedSmart = previewConfig.SmartTest;
            previewConfig.SmartTest = new SmartTestConfig
            {
                Preset = preset.Trim(),
                Shards = clonedSmart.Shards,
                ZeroImpactPatterns = clonedSmart.ZeroImpactPatterns,
                FallbackFullPatterns = clonedSmart.FallbackFullPatterns,
                CommandPruneRules = clonedSmart.CommandPruneRules,
                ParallelBatchRule = clonedSmart.ParallelBatchRule,
                ParallelBatchRules = clonedSmart.ParallelBatchRules,
                FilterCommandTemplate = clonedSmart.FilterCommandTemplate,
                FallbackCommand = clonedSmart.FallbackCommand,
                SuiteSharding = clonedSmart.SuiteSharding,
                DynamicSharding = clonedSmart.DynamicSharding,
                Profiling = clonedSmart.Profiling
            };
        }

        List<string> rawCommands = previewConfig.VerifyCommands.Count > 0
            ? [.. previewConfig.VerifyCommands]
            : ["@smart-test"];
        if (forceFull)
        {
            bool replaced = false;
            for (int i = 0; i < rawCommands.Count; i++)
            {
                if (SmartTestStepExpander.IsSmartToken(rawCommands[i]))
                {
                    rawCommands[i] = GitConsts.SMART_TEST_FULL_TOKEN;
                    replaced = true;
                }
            }
            if (!replaced)
            {
                rawCommands.Add(GitConsts.SMART_TEST_FULL_TOKEN);
            }
        }
        else if (!rawCommands.Any(SmartTestStepExpander.IsSmartToken))
        {
            rawCommands.Add(GitConsts.SMART_TEST_TOKEN);
        }

        List<TestDiagnosticItem> diagnostics = [.. reload.Diagnostics];
        List<ExpandedVerifyStep> expandedSteps = [];
        List<string> effectiveChangedPaths = changedPaths?.Where(p => !string.IsNullOrWhiteSpace(p)).Select(p => p.Trim()).ToList() ?? [];

        int effectiveCores = ProcessExecutionPolicyHelper.ResolveEffectiveCpuCores(
            _boardService.Runtime.EffectiveTestMaxCpuCores,
            Environment.ProcessorCount);

        if (changedPaths is { Count: > 0 } && previewConfig.SmartTest is not null)
        {
            var (resolvedSmart, _, _) = SmartTestPresetResolver.ResolveEffectiveSmartTest(repoRoot, previewConfig.SmartTest);
            TestAffinityConfig affinity = SmartTestScopeClassifier.LoadAffinityConfig(repoRoot, resolvedSmart.SuiteSharding?.AffinityFilePath);
            HashSet<string> knownDirs = SmartTestScopeClassifier.DiscoverTestDirectories(repoRoot, resolvedSmart.SuiteSharding?.TestDiscovery);
            if (resolvedSmart.DynamicSharding?.Enabled == true && resolvedSmart.SuiteSharding is not null && forceFull)
            {
                IReadOnlyList<DiscoveredTestUnit> units = await TestUnitDiscoveryService
                    .DiscoverUnitsAsync(repoRoot, resolvedSmart, _processRunner, cancellationToken)
                    .ConfigureAwait(false);
                int budgetCores = CoreTestShardPlanner.ResolveBudgetCores(effectiveCores, Environment.ProcessorCount);
                expandedSteps = DynamicTestShardPlanner.BuildBalancedSteps(
                    units,
                    resolvedSmart.SuiteSharding,
                    resolvedSmart.DynamicSharding,
                    _testProfiler?.GetHistoricalSuiteMedians() ?? new Dictionary<string, long>(),
                    budgetCores);
            }
            else
            {
                expandedSteps = SmartTestStepExpander.ExpandFromChangedPaths(
                    rawCommands,
                    effectiveChangedPaths,
                    resolvedSmart,
                    knownDirs,
                    affinity,
                    repoRoot,
                    effectiveCores,
                    Environment.ProcessorCount,
                    previewConfig.NonCodeDocPatterns);
            }
        }
        else if (previewConfig.SmartTest is null && autoDraft is not null)
        {
            BoardProjectConfig autoPreviewCfg = previewConfig.CloneShallow();
            autoPreviewCfg.SmartTest = autoDraft.RecommendedSmartTest;
            autoPreviewCfg.VerifyCommands = autoDraft.RecommendedVerifyCommands;
            SmartTestExpansionResult res = await SmartTestStepExpander.ExpandDetailedAsync(
                forceFull ? ["@smart-test:full"] : ["@smart-test"],
                repoRoot,
                autoPreviewCfg,
                _processRunner,
                cancellationToken,
                _boardService.Runtime.EffectiveTestMaxCpuCores,
                historicalSuiteDurationsMs: _testProfiler?.GetHistoricalSuiteMedians()).ConfigureAwait(false);
            expandedSteps = res.Steps;
            diagnostics.AddRange(res.Diagnostics);
            diagnostics.Add(new TestDiagnosticItem
            {
                Code = "PREVIEW_AUTO_FALLBACK",
                Severity = "Info",
                Title = $"已使用自动识别预设 [{autoDraft.DetectedPreset}] 预览",
                Message = "当前仓库尚未写入 smartTest 配置，本次预览基于自动推导依赖图展开。",
                Suggestion = "点击「写入 SmartTest.json」或在 .agentboard.json 中设置 smartTest.preset = \"auto\" 即可生效。"
            });
        }
        else
        {
            SmartTestExpansionResult res = await SmartTestStepExpander.ExpandDetailedAsync(
                rawCommands,
                repoRoot,
                previewConfig,
                _processRunner,
                cancellationToken,
                _boardService.Runtime.EffectiveTestMaxCpuCores,
                historicalSuiteDurationsMs: _testProfiler?.GetHistoricalSuiteMedians()).ConfigureAwait(false);
            expandedSteps = res.Steps;
            diagnostics.AddRange(res.Diagnostics);
        }

        List<TestRunStepPlanItem> previewSteps = expandedSteps
            .Select((step, idx) => new TestRunStepPlanItem
            {
                Index = idx + 1,
                Command = step.DisplayCommand,
                ShortLabel = TestStepLabelHelper.BuildShortLabel(step.DisplayCommand, previewConfig.StepLabelRules),
                Status = "Pending",
                EstimatedDurationMs = _durationStats?.EstimateStepDurationMs(step.DisplayCommand, _boardService.Runtime.EffectiveTestMaxCpuCores),
                ParallelBatchId = step.ParallelBatchId,
                OverrideMaxCpuCores = step.OverrideMaxCpuCores,
                OverrideCoreStartOffset = step.OverrideCoreStartOffset
            })
            .ToList();

        SmartTestConfigHealthSnapshot health = SmartTestPresetResolver.BuildConfigHealthSnapshot(
            reload.EffectiveConfig,
            reload.ConfigSourcePath,
            reload.ExternalSmartTestPath,
            reload.HotReloaded,
            diagnostics);

        return new SmartTestPreviewResult
        {
            ConfigHealth = health,
            DetectedPreset = detectedProvider?.PresetId ?? previewConfig.SmartTest?.Preset,
            ForceFull = forceFull,
            ChangedPaths = effectiveChangedPaths,
            ProjectGraph = autoDraft?.ProjectGraph ?? [],
            PreviewSteps = previewSteps,
            Diagnostics = diagnostics
        };
    }

    public SmartTestAutoDraftResult GenerateSmartTestDraft(
        string? preset = null,
        bool writeFile = false,
        string? outputPath = null)
    {
        string repoRoot = Path.GetFullPath(_boardService.Config.RepositoryRoot);
        SmartTestAutoDraftResult draft = SmartTestPresetResolver.GenerateRecommendedDraft(repoRoot, preset);
        if (!writeFile)
        {
            return draft;
        }

        string relTarget = !string.IsNullOrWhiteSpace(outputPath)
            ? outputPath.Trim()
            : (!string.IsNullOrWhiteSpace(_boardService.Config.SmartTestConfigPath)
                ? _boardService.Config.SmartTestConfigPath.Trim()
                : "Tools/Testing/SmartTest.json");
        if (Path.IsPathRooted(relTarget))
        {
            throw new ArgumentException($"outputPath 必须为仓库内相对路径：{relTarget}", nameof(outputPath));
        }

        string rootPrefix = repoRoot.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar)
            + Path.DirectorySeparatorChar;
        string fullTarget = Path.GetFullPath(Path.Combine(repoRoot, relTarget));
        if (!fullTarget.StartsWith(rootPrefix, OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal))
        {
            throw new ArgumentException($"outputPath 超出仓库根目录边界：{relTarget}", nameof(outputPath));
        }

        string? parentDir = Path.GetDirectoryName(fullTarget);
        if (!string.IsNullOrWhiteSpace(parentDir))
        {
            Directory.CreateDirectory(parentDir);
        }

        JsonSerializerOptions writeOpts = new()
        {
            PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
            WriteIndented = true,
            DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull,
            Converters = { new JsonStringEnumConverter() }
        };
        string json = JsonSerializer.Serialize(draft.RecommendedSmartTest, writeOpts);
        File.WriteAllText(fullTarget, json, Encoding.UTF8);

        bool refreshed = BoardConfigHotReloader.TryRefreshMainConfigInPlace(_boardService.Config);
        _notifier.NotifyChanged("smart_test_config_generated");

        string normalizedRel = NonCodePathClassifier.NormalizePath(Path.GetRelativePath(repoRoot, fullTarget));
        List<string> notes = [.. draft.Notes, $"已写入分片配置文件：{normalizedRel}"];
        if (!string.Equals(_boardService.Config.SmartTestConfigPath?.Trim(), normalizedRel, StringComparison.OrdinalIgnoreCase))
        {
            notes.Add($"提示：请在 .agentboard.json 中设置 \"smartTestConfigPath\": \"{normalizedRel}\"（或直接提交该文件后合并）。");
        }

        return new SmartTestAutoDraftResult
        {
            DetectedPreset = draft.DetectedPreset,
            DisplayName = draft.DisplayName,
            RecommendedVerifyCommands = draft.RecommendedVerifyCommands,
            RecommendedSmartTest = draft.RecommendedSmartTest,
            ProjectGraph = draft.ProjectGraph,
            Notes = notes,
            WrittenFilePath = normalizedRel,
            ConfigHotReloaded = refreshed
        };
    }
}
