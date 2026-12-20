using AgentBoard.Core.Configuration;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services.Presets;

namespace AgentBoard.Git.Services;

/// <summary>
/// 仓库级、语言无关的智能测试展开器：支持 `@smart-test` / `@smart-test:full` 及历史 `@smart-dotnet-test*` 别名。
/// 全部构建裁剪、分片选择、亲和映射、命令并行批次均由 <see cref="SmartTestConfig"/> 驱动。
/// </summary>
public static class SmartTestStepExpander
{
    public static bool ContainsSmartToken(IReadOnlyList<string> rawCommands)
    {
        return rawCommands.Any(IsSmartToken);
    }

    public static bool IsSmartToken(string command)
    {
        string trimmed = command.Trim();
        return string.Equals(trimmed, GitConsts.SMART_TEST_TOKEN, StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, GitConsts.SMART_TEST_FULL_TOKEN, StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, GitConsts.SMART_DOTNET_TEST_TOKEN, StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, GitConsts.SMART_DOTNET_TEST_FULL_TOKEN, StringComparison.OrdinalIgnoreCase);
    }

    public static bool IsFullSmartToken(string command)
    {
        string trimmed = command.Trim();
        return string.Equals(trimmed, GitConsts.SMART_TEST_FULL_TOKEN, StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, GitConsts.SMART_DOTNET_TEST_FULL_TOKEN, StringComparison.OrdinalIgnoreCase);
    }

    public static async Task<List<ExpandedVerifyStep>> ExpandAsync(
        IReadOnlyList<string> rawCommands,
        string workingDirectory,
        BoardProjectConfig config,
        IProcessRunner processRunner,
        CancellationToken cancellationToken,
        int? effectiveMaxCpuCoresOverride = null,
        int? totalLogicalProcessorsOverride = null,
        IVcsWorkspaceProvider? vcsProvider = null,
        Core.Models.TaskItem? task = null)
    {
        SmartTestExpansionResult detailed = await ExpandDetailedAsync(
            rawCommands,
            workingDirectory,
            config,
            processRunner,
            cancellationToken,
            effectiveMaxCpuCoresOverride,
            totalLogicalProcessorsOverride,
            vcsProvider,
            task).ConfigureAwait(false);
        return detailed.Steps;
    }

    public static async Task<SmartTestExpansionResult> ExpandDetailedAsync(
        IReadOnlyList<string> rawCommands,
        string workingDirectory,
        BoardProjectConfig config,
        IProcessRunner processRunner,
        CancellationToken cancellationToken,
        int? effectiveMaxCpuCoresOverride = null,
        int? totalLogicalProcessorsOverride = null,
        IVcsWorkspaceProvider? vcsProvider = null,
        Core.Models.TaskItem? task = null,
        IReadOnlyDictionary<string, long>? historicalSuiteDurationsMs = null)
    {
        HotReloadedVerifyConfigResult reloadResult = BoardConfigHotReloader.ResolveEffectiveVerifyConfig(config, workingDirectory);
        BoardProjectConfig effectiveConfig = reloadResult.EffectiveConfig;
        List<Core.Models.TestDiagnosticItem> diagnostics = [.. reloadResult.Diagnostics];

        if (!ContainsSmartToken(rawCommands))
        {
            List<ExpandedVerifyStep> plainSteps = rawCommands
                .Select(raw => raw.Trim())
                .Where(trimmed => !string.IsNullOrWhiteSpace(trimmed))
                .Select(trimmed => new ExpandedVerifyStep { DisplayCommand = trimmed, ShellCommand = trimmed })
                .ToList();
            return new SmartTestExpansionResult
            {
                Steps = plainSteps,
                EffectiveConfig = effectiveConfig,
                ConfigSourcePath = reloadResult.ConfigSourcePath,
                ExternalSmartTestPath = reloadResult.ExternalSmartTestPath,
                ConfigHotReloaded = reloadResult.HotReloaded,
                ModeSummary = "静态命令步骤"
            }.WithDiagnostics(diagnostics);
        }

        ISmartTestPresetProvider? autoDetectedProvider = null;
        if (effectiveConfig.SmartTest is null)
        {
            if (string.IsNullOrWhiteSpace(effectiveConfig.SmartTestConfigPath) &&
                effectiveConfig.AutoDetectSmartTestWhenUnconfigured)
            {
                autoDetectedProvider = SmartTestPresetResolver.DetectProvider(workingDirectory);
            }

            if (autoDetectedProvider is null)
            {
                List<ExpandedVerifyStep> fallbackSteps = BuildUnconfiguredSmartFallback(rawCommands, effectiveConfig);
                diagnostics.Add(new TestDiagnosticItem
                {
                    Code = "SMART_TEST_UNCONFIGURED_FALLBACK",
                    Severity = "Warning",
                    Title = "智能测试规则未配置，已退化为全量测试",
                    Message = $"当前命令使用了 @smart-test，但仓库未配置 smartTest，已退化为针对 {effectiveConfig.DefaultTestTarget} 的单进程全量执行。",
                    Suggestion = "可在 .agentboard.json 中设置 smartTest.preset = \"auto\"，或通过「测试画像与分片」一键生成 SmartTest.json。"
                });
                return new SmartTestExpansionResult
                {
                    Steps = fallbackSteps,
                    EffectiveConfig = effectiveConfig,
                    UsedUnconfiguredFallback = true,
                    TriggeredFullFallback = true,
                    IsFullSuiteRun = true,
                    ContainsSmartToken = true,
                    ConfigSourcePath = reloadResult.ConfigSourcePath,
                    ExternalSmartTestPath = reloadResult.ExternalSmartTestPath,
                    ConfigHotReloaded = reloadResult.HotReloaded,
                    ModeSummary = "未配置 smartTest（全量回退）"
                }.WithDiagnostics(diagnostics);
            }

            diagnostics.Add(new TestDiagnosticItem
            {
                Code = "SMART_TEST_AUTO_DETECTED",
                Severity = "Info",
                Title = $"已默认启用零配置智能测试预设（{autoDetectedProvider.PresetId}）",
                Message = "当前仓库未配置 smartTest，已自动识别项目结构并启用影响面分片与并行核分配。",
                Suggestion = "如需显式固定或关闭自动推导，可在 .agentboard.json 中配置 smartTestConfigPath 或设置 autoDetectSmartTestWhenUnconfigured: false。"
            });
        }

        IReadOnlyList<string> changedPaths = await CollectChangedPathsAsync(
            workingDirectory,
            effectiveConfig,
            processRunner,
            cancellationToken,
            vcsProvider,
            task).ConfigureAwait(false);

        SmartTestConfig smartTest = effectiveConfig.SmartTest
            ?? new SmartTestConfig { Preset = autoDetectedProvider!.PresetId };
        (smartTest, bool usedAutoPreset, string? appliedPresetId) = SmartTestPresetResolver.ResolveEffectiveSmartTest(
            workingDirectory,
            smartTest);
        if (usedAutoPreset || effectiveConfig.SmartTest is null)
        {
            effectiveConfig = effectiveConfig.CloneShallow();
            effectiveConfig.SmartTest = smartTest;
        }

        TestAffinityConfig affinity = SmartTestScopeClassifier.LoadAffinityConfig(
            workingDirectory,
            smartTest.SuiteSharding?.AffinityFilePath);
        HashSet<string> allTestDirs = SmartTestScopeClassifier.DiscoverTestDirectories(
            workingDirectory,
            smartTest.SuiteSharding?.TestDiscovery);

        int totalLogical = totalLogicalProcessorsOverride ?? Environment.ProcessorCount;
        int effectiveCores = ProcessExecutionPolicyHelper.ResolveEffectiveCpuCores(
            effectiveMaxCpuCoresOverride ?? effectiveConfig.TestMaxCpuCores,
            totalLogical);

        ChangedScopeClassification scope = SmartTestScopeClassifier.ClassifyChangedPaths(
            changedPaths,
            new HashSet<string>(allTestDirs, StringComparer.OrdinalIgnoreCase),
            affinity,
            smartTest,
            effectiveConfig.NonCodeDocPatterns);

        DynamicShardingConfig? effectiveDynamicCfg = ResolveEffectiveDynamicShardingConfig(
            smartTest,
            historicalSuiteDurationsMs);
        SmartTestConfig smartTestForExpand = effectiveDynamicCfg is not null && !ReferenceEquals(effectiveDynamicCfg, smartTest.DynamicSharding)
            ? CloneSmartTestWithDynamicSharding(smartTest, effectiveDynamicCfg)
            : smartTest;

        IReadOnlyList<DiscoveredTestUnit>? discoveredUnits = null;
        if (smartTestForExpand.DynamicSharding?.Enabled == true &&
            smartTestForExpand.SuiteSharding is not null &&
            (IsAnyFullToken(rawCommands) || scope.FallbackToFull || (scope.HasCoreTestImpact && scope.TestOnlyClassNames.Count == 0)))
        {
            discoveredUnits = await TestUnitDiscoveryService
                .DiscoverUnitsAsync(workingDirectory, smartTestForExpand, processRunner, cancellationToken)
                .ConfigureAwait(false);
        }

        List<ExpandedVerifyStep> expanded = ExpandFromChangedPathsWithScope(
            rawCommands,
            scope,
            smartTestForExpand,
            workingDirectory,
            effectiveCores,
            totalLogical,
            discoveredUnits,
            historicalSuiteDurationsMs);

        if (scope.FallbackToFull && changedPaths.Count > 0 && !IsAnyFullToken(rawCommands))
        {
            string triggerDetail = scope.FallbackTriggerPaths.Count > 0
                ? $"（触发路径：{string.Join("、", scope.FallbackTriggerPaths.Take(5))}{(scope.FallbackTriggerPaths.Count > 5 ? $" 等共 {scope.FallbackTriggerPaths.Count} 项" : string.Empty)}）"
                : string.Empty;
            diagnostics.Add(new TestDiagnosticItem
            {
                Code = "SMART_TEST_FULL_FALLBACK",
                Severity = "Info",
                Title = "改动命中兜底规则，已切换分片全量验证",
                Message = $"当前分支共改动 {changedPaths.Count} 个文件，命中全局/未映射路径规则{triggerDetail}，已自动展开为分片全量测试。",
                Suggestion = "若属局部业务模块却频繁回退全量，可检查 pathRules 或使用自动预设依赖图。"
            });
        }

        return new SmartTestExpansionResult
        {
            Steps = expanded,
            EffectiveConfig = effectiveConfig,
            UsedAutoPreset = usedAutoPreset,
            AutoPresetId = appliedPresetId,
            TriggeredFullFallback = scope.FallbackToFull,
            FallbackTriggerPaths = scope.FallbackTriggerPaths.ToList(),
            IsFullSuiteRun = IsAnyFullToken(rawCommands) || scope.FallbackToFull,
            ContainsSmartToken = true,
            ConfigSourcePath = reloadResult.ConfigSourcePath,
            ExternalSmartTestPath = reloadResult.ExternalSmartTestPath,
            ConfigHotReloaded = reloadResult.HotReloaded,
            ModeSummary = usedAutoPreset
                ? $"自动预设 [{appliedPresetId}]（{expanded.Count} 步）"
                : (scope.FallbackToFull ? "全量分片模式" : $"增量影响面模式（{expanded.Count} 步）")
        }.WithDiagnostics(diagnostics);
    }

    private static DynamicShardingConfig? ResolveEffectiveDynamicShardingConfig(
        SmartTestConfig smartTest,
        IReadOnlyDictionary<string, long>? historicalSuiteDurationsMs)
    {
        if (smartTest.SuiteSharding is null)
        {
            return smartTest.DynamicSharding?.Enabled == true ? smartTest.DynamicSharding : null;
        }

        if (smartTest.DynamicSharding is not null)
        {
            return smartTest.DynamicSharding.Enabled ? smartTest.DynamicSharding : null;
        }

        if (!smartTest.SuiteSharding.AutoDynamicLogicSharding)
        {
            return null;
        }

        bool singleOrNoExplicitLogic = smartTest.SuiteSharding.LogicFullShards.Count <= 1;
        bool hasHistoricalTimings = historicalSuiteDurationsMs is { Count: >= 2 };
        if (!singleOrNoExplicitLogic && !hasHistoricalTimings)
        {
            return null;
        }

        return new DynamicShardingConfig
        {
            Enabled = true,
            ParallelGroup = string.IsNullOrWhiteSpace(smartTest.SuiteSharding.ParallelPairBatchId)
                ? "auto-balanced-shards"
                : smartTest.SuiteSharding.ParallelPairBatchId
        };
    }

    private static SmartTestConfig CloneSmartTestWithDynamicSharding(SmartTestConfig source, DynamicShardingConfig dynamicCfg)
    {
        return new SmartTestConfig
        {
            Preset = source.Preset,
            AutoParallelizeDeclarativeShards = source.AutoParallelizeDeclarativeShards,
            Shards = source.Shards,
            ZeroImpactPatterns = source.ZeroImpactPatterns,
            FallbackFullPatterns = source.FallbackFullPatterns,
            CommandPruneRules = source.CommandPruneRules,
            ParallelBatchRule = source.ParallelBatchRule,
            ParallelBatchRules = source.ParallelBatchRules,
            FilterCommandTemplate = source.FilterCommandTemplate,
            FallbackCommand = source.FallbackCommand,
            SuiteSharding = source.SuiteSharding,
            DynamicSharding = dynamicCfg,
            Profiling = source.Profiling
        };
    }

    private static bool IsAnyFullToken(IReadOnlyList<string> rawCommands) =>
        rawCommands.Any(IsFullSmartToken);

    private static SmartTestExpansionResult WithDiagnostics(
        this SmartTestExpansionResult result,
        IEnumerable<Core.Models.TestDiagnosticItem> diagnostics)
    {
        result.Diagnostics.AddRange(diagnostics);
        return result;
    }

    public static List<ExpandedVerifyStep> BuildStepsForChangedPaths(
        IReadOnlyList<string> changedPaths,
        SmartTestConfig smartTest,
        IReadOnlyCollection<string> allTestDirs,
        TestAffinityConfig affinity,
        string? workingDirectory,
        bool forceFullSharded,
        int? effectiveCpuCoresOverride = null,
        int? totalLogicalProcessorsOverride = null,
        IReadOnlyList<string>? customNonCodeDocPatterns = null)
    {
        HashSet<string> knownTestDirs = new(allTestDirs, StringComparer.OrdinalIgnoreCase);
        ChangedScopeClassification scope = SmartTestScopeClassifier.ClassifyChangedPaths(
            changedPaths,
            knownTestDirs,
            affinity,
            smartTest,
            customNonCodeDocPatterns);
        int totalLogical = totalLogicalProcessorsOverride ?? Environment.ProcessorCount;
        int effectiveCores = ProcessExecutionPolicyHelper.ResolveEffectiveCpuCores(
            effectiveCpuCoresOverride ?? 0,
            totalLogical);

        return BuildSmartTokenSteps(
            smartTest,
            scope,
            workingDirectory,
            forceFullSharded,
            effectiveCores,
            totalLogical);
    }

    public static List<ExpandedVerifyStep> ExpandFromChangedPaths(
        IReadOnlyList<string> rawCommands,
        IReadOnlyList<string> changedPaths,
        SmartTestConfig smartTest,
        IReadOnlyCollection<string> allTestDirs,
        TestAffinityConfig affinity,
        string? workingDirectory,
        int effectiveCpuCores,
        int totalLogicalProcessors,
        IReadOnlyList<string>? customNonCodeDocPatterns = null)
    {
        HashSet<string> knownTestDirs = new(allTestDirs, StringComparer.OrdinalIgnoreCase);
        ChangedScopeClassification scope = SmartTestScopeClassifier.ClassifyChangedPaths(
            changedPaths,
            knownTestDirs,
            affinity,
            smartTest,
            customNonCodeDocPatterns);

        return ExpandFromChangedPathsWithScope(
            rawCommands,
            scope,
            smartTest,
            workingDirectory,
            effectiveCpuCores,
            totalLogicalProcessors);
    }

    private static List<ExpandedVerifyStep> ExpandFromChangedPathsWithScope(
        IReadOnlyList<string> rawCommands,
        ChangedScopeClassification scope,
        SmartTestConfig smartTest,
        string? workingDirectory,
        int effectiveCpuCores,
        int totalLogicalProcessors,
        IReadOnlyList<DiscoveredTestUnit>? discoveredUnits = null,
        IReadOnlyDictionary<string, long>? historicalSuiteDurationsMs = null)
    {
        List<ExpandedVerifyStep> expanded = [];
        bool hasCoreTestSteps = false;

        foreach (string raw in rawCommands)
        {
            string trimmed = raw.Trim();
            if (string.IsNullOrWhiteSpace(trimmed))
            {
                continue;
            }

            if (IsSmartToken(trimmed))
            {
                bool forceFullSharded = IsFullSmartToken(trimmed);
                List<ExpandedVerifyStep> smartSteps = BuildSmartTokenSteps(
                    smartTest,
                    scope,
                    workingDirectory,
                    forceFullSharded,
                    effectiveCpuCores,
                    totalLogicalProcessors,
                    discoveredUnits,
                    historicalSuiteDurationsMs);
                if (smartSteps.Count > 0 &&
                    (smartTest.SuiteSharding is null || scope.HasCoreTestImpact || forceFullSharded || scope.FallbackToFull))
                {
                    hasCoreTestSteps = true;
                }

                expanded.AddRange(smartSteps);
                continue;
            }

            expanded.Add(new ExpandedVerifyStep { DisplayCommand = trimmed, ShellCommand = trimmed });
        }

        ApplyCommandPruneRules(expanded, smartTest, scope, hasCoreTestSteps);
        return ApplyParallelBatchRules(expanded, smartTest);
    }

    private static List<ExpandedVerifyStep> BuildUnconfiguredSmartFallback(
        IReadOnlyList<string> rawCommands,
        BoardProjectConfig config)
    {
        string target = config.DefaultTestTarget?.Trim() ?? string.Empty;
        bool hasDotnetTarget = !string.IsNullOrWhiteSpace(target) &&
            (target.EndsWith(SmartTestConsts.SLN_EXTENSION, StringComparison.OrdinalIgnoreCase) ||
             target.EndsWith(SmartTestConsts.SLNX_EXTENSION, StringComparison.OrdinalIgnoreCase) ||
             target.EndsWith(SmartTestConsts.CSPROJ_EXTENSION, StringComparison.OrdinalIgnoreCase));

        if (!hasDotnetTarget)
        {
            throw new InvalidOperationException(
                "当前仓库未在 .agentboard.json（或 agentboard.config.json）中配置 smartTest 规则，无法展开 @smart-test（请在 .agentboard.json 配置 smartTest，或为 .NET 仓库设置 DefaultTestTarget）。");
        }

        List<ExpandedVerifyStep> steps = [];
        foreach (string raw in rawCommands)
        {
            string trimmed = raw.Trim();
            if (string.IsNullOrWhiteSpace(trimmed))
            {
                continue;
            }

            if (IsSmartToken(trimmed))
            {
                steps.Add(new ExpandedVerifyStep
                {
                    DisplayCommand = $"dotnet test {target} --no-build",
                    Executable = GitConsts.DOTNET_EXECUTABLE,
                    Arguments = [SmartTestConsts.DOTNET_TEST_SUBCOMMAND, target, "--no-build"]
                });
            }
            else
            {
                steps.Add(new ExpandedVerifyStep { DisplayCommand = trimmed, ShellCommand = trimmed });
            }
        }

        return steps;
    }

    private static List<ExpandedVerifyStep> BuildSmartTokenSteps(
        SmartTestConfig smartTest,
        ChangedScopeClassification scope,
        string? workingDirectory,
        bool forceFullSharded,
        int effectiveCpuCores,
        int totalLogicalProcessors,
        IReadOnlyList<DiscoveredTestUnit>? discoveredUnits = null,
        IReadOnlyDictionary<string, long>? historicalSuiteDurationsMs = null)
    {
        if (smartTest.SuiteSharding is not null)
        {
            SuiteShardingConfig suiteConfig = smartTest.SuiteSharding;
            string? requiredProj = suiteConfig.TestDiscovery.RequiredProjectPath;
            bool requiredProjExists = string.IsNullOrWhiteSpace(workingDirectory) ||
                string.IsNullOrWhiteSpace(requiredProj) ||
                File.Exists(Path.Combine(workingDirectory, requiredProj));

            if (!requiredProjExists)
            {
                string? fallbackCmd = suiteConfig.Runner.FallbackCommand ?? smartTest.FallbackCommand;
                if (!string.IsNullOrWhiteSpace(fallbackCmd))
                {
                    return [new ExpandedVerifyStep { DisplayCommand = fallbackCmd, ShellCommand = fallbackCmd }];
                }
                return [];
            }

            List<ParallelShardCandidate> extraCandidates = [];
            foreach (DeclarativeTestShardConfig extra in scope.MatchedExtraSteps)
            {
                if (FileExistsIfSpecified(workingDirectory, extra.RequiredFile))
                {
                    extraCandidates.Add(new ParallelShardCandidate(
                        ToExpandedStep(extra),
                        extra.ParallelGroup,
                        extra.CoreWeight,
                        extra.MinCores,
                        extra.MaxCores,
                        extra.MinBudgetCoresForParallel));
                }
            }

            int budgetCores = CoreTestShardPlanner.ResolveBudgetCores(effectiveCpuCores, totalLogicalProcessors);
            List<ExpandedVerifyStep> result = extraCandidates.Any(c => !string.IsNullOrWhiteSpace(c.ParallelGroup))
                ? ParallelCoreBudgetAllocator.Allocate(
                    extraCandidates,
                    budgetCores,
                    suiteConfig.MaxParallelProcessesPerGroup)
                : extraCandidates.Select(c => c.Step).ToList();

            DynamicShardingConfig? dynCfg = smartTest.DynamicSharding;
            bool dynamicReady = dynCfg?.Enabled == true && discoveredUnits is { Count: > 0 };

            if (forceFullSharded || scope.FallbackToFull)
            {
                if (dynamicReady)
                {
                    List<ExpandedVerifyStep> dynamicSteps = DynamicTestShardPlanner.BuildBalancedSteps(
                        discoveredUnits!,
                        suiteConfig,
                        dynCfg!,
                        historicalSuiteDurationsMs ?? new Dictionary<string, long>(),
                        budgetCores);
                    if (dynamicSteps.Count > 0)
                    {
                        result.AddRange(dynamicSteps);
                        return result;
                    }
                }

                result.AddRange(CoreTestShardPlanner.BuildFullShardedSteps(
                    suiteConfig,
                    scope.SelectedSuites,
                    effectiveCpuCores,
                    totalLogicalProcessors));
                return result;
            }

            if (!scope.HasCoreTestImpact)
            {
                return result;
            }

            if (dynamicReady &&
                scope.TestOnlyClassNames.Count == 0 &&
                scope.SelectedSuites.Count > 0)
            {
                int matchedUnitsCount = discoveredUnits!.Count(u =>
                    !string.IsNullOrWhiteSpace(u.SuiteName) && scope.SelectedSuites.Contains(u.SuiteName));
                if (matchedUnitsCount >= Math.Max(2, dynCfg!.MinUnitsToShard))
                {
                    List<ExpandedVerifyStep> dynamicAffected = DynamicTestShardPlanner.BuildBalancedSteps(
                        discoveredUnits!,
                        suiteConfig,
                        dynCfg!,
                        historicalSuiteDurationsMs ?? new Dictionary<string, long>(),
                        budgetCores,
                        restrictToSuites: scope.SelectedSuites);
                    if (dynamicAffected.Count > 0)
                    {
                        result.AddRange(dynamicAffected);
                        return result;
                    }
                }
            }

            result.AddRange(CoreTestShardPlanner.BuildAffectedSteps(
                suiteConfig,
                scope,
                effectiveCpuCores,
                totalLogicalProcessors));
            return result;
        }

        List<DeclarativeTestShardConfig> selectedShards = (forceFullSharded || scope.FallbackToFull)
            ? smartTest.Shards
            : scope.MatchedDeclarativeShards;

        List<ParallelShardCandidate> declarativeCandidates = [];
        foreach (DeclarativeTestShardConfig shard in selectedShards)
        {
            if (FileExistsIfSpecified(workingDirectory, shard.RequiredFile))
            {
                declarativeCandidates.Add(new ParallelShardCandidate(
                    ToExpandedStep(shard),
                    shard.ParallelGroup,
                    shard.CoreWeight,
                    shard.MinCores,
                    shard.MaxCores,
                    shard.MinBudgetCoresForParallel));
            }
        }

        bool autoParallelizeDeclarative = smartTest.AutoParallelizeDeclarativeShards
            && declarativeCandidates.Count >= 2
            && declarativeCandidates.All(c => string.IsNullOrWhiteSpace(c.ParallelGroup));
        if (autoParallelizeDeclarative)
        {
            declarativeCandidates = declarativeCandidates
                .Select(c => c with
                {
                    ParallelGroup = "declarative-auto-parallel",
                    MinBudgetCoresForParallel = c.MinBudgetCoresForParallel ?? 4
                })
                .ToList();
        }

        List<ExpandedVerifyStep> declarativeSteps = declarativeCandidates.Any(c => !string.IsNullOrWhiteSpace(c.ParallelGroup))
            ? ParallelCoreBudgetAllocator.Allocate(
                declarativeCandidates,
                CoreTestShardPlanner.ResolveBudgetCores(effectiveCpuCores, totalLogicalProcessors))
            : declarativeCandidates.Select(c => c.Step).ToList();

        if (declarativeSteps.Count == 0 &&
            (forceFullSharded || scope.FallbackToFull) &&
            !string.IsNullOrWhiteSpace(smartTest.FallbackCommand))
        {
            declarativeSteps.Add(new ExpandedVerifyStep
            {
                DisplayCommand = smartTest.FallbackCommand,
                ShellCommand = smartTest.FallbackCommand
            });
        }

        return declarativeSteps;
    }

    private static void ApplyCommandPruneRules(
        List<ExpandedVerifyStep> expanded,
        SmartTestConfig smartTest,
        ChangedScopeClassification scope,
        bool hasTestSteps)
    {
        if (smartTest.CommandPruneRules.Count == 0)
        {
            return;
        }

        foreach (CommandPruneRuleConfig rule in smartTest.CommandPruneRules)
        {
            if (string.IsNullOrWhiteSpace(rule.CommandContains))
            {
                continue;
            }

            bool allMatchSkip = !scope.FallbackToFull &&
                rule.SkipWhenAllMatch.Count > 0 &&
                AllChangedPathsMatch(scope.NormalizedPaths, rule.SkipWhenAllMatch);
            bool allMatchNoCoreSkip = !hasTestSteps &&
                !scope.FallbackToFull &&
                rule.SkipWhenNoCoreTestsAndAllMatch.Count > 0 &&
                AllChangedPathsMatch(scope.NormalizedPaths, rule.SkipWhenNoCoreTestsAndAllMatch);
            bool anyMatchNoCoreSkip = !hasTestSteps &&
                !scope.FallbackToFull &&
                rule.SkipWhenAnyMatchAndNoCoreTests.Count > 0 &&
                AnyChangedPathMatches(scope.NormalizedPaths, rule.SkipWhenAnyMatchAndNoCoreTests);

            if (allMatchSkip || allMatchNoCoreSkip || anyMatchNoCoreSkip)
            {
                expanded.RemoveAll(step => step.DisplayCommand.Contains(rule.CommandContains, StringComparison.OrdinalIgnoreCase));
            }
            else if (rule.EnsurePresentBeforeCoreTests &&
                     hasTestSteps &&
                     !string.IsNullOrWhiteSpace(rule.DefaultCommand) &&
                     !expanded.Any(step => step.DisplayCommand.Contains(rule.CommandContains, StringComparison.OrdinalIgnoreCase)))
            {
                expanded.Insert(0, new ExpandedVerifyStep
                {
                    DisplayCommand = rule.DefaultCommand.Trim(),
                    ShellCommand = rule.DefaultCommand.Trim()
                });
            }
        }
    }

    private static bool AllChangedPathsMatch(IReadOnlyList<string> paths, IReadOnlyList<string> patterns)
    {
        if (paths.Count == 0 || patterns.Count == 0)
        {
            return false;
        }

        ScopePathMatcher.ScopeRuleSet rules = ScopePathMatcher.Compile(patterns);
        return paths.All(rules.IsMatch);
    }

    private static bool AnyChangedPathMatches(IReadOnlyList<string> paths, IReadOnlyList<string> patterns)
    {
        if (paths.Count == 0 || patterns.Count == 0)
        {
            return false;
        }

        ScopePathMatcher.ScopeRuleSet rules = ScopePathMatcher.Compile(patterns);
        return paths.Any(rules.IsMatch);
    }

    private static List<ExpandedVerifyStep> ApplyParallelBatchRules(
        List<ExpandedVerifyStep> steps,
        SmartTestConfig smartTest)
    {
        List<ParallelBatchRuleConfig> rules = [];
        if (smartTest.ParallelBatchRule is not null)
        {
            rules.Add(smartTest.ParallelBatchRule);
        }
        if (smartTest.ParallelBatchRules.Count > 0)
        {
            rules.AddRange(smartTest.ParallelBatchRules);
        }

        if (rules.Count == 0)
        {
            return steps;
        }

        List<ExpandedVerifyStep> current = steps;
        foreach (ParallelBatchRuleConfig rule in rules)
        {
            current = ApplySingleParallelBatchRule(current, rule);
        }

        return current;
    }

    private static List<ExpandedVerifyStep> ApplySingleParallelBatchRule(
        List<ExpandedVerifyStep> steps,
        ParallelBatchRuleConfig rule)
    {
        List<string> matchTokens = rule.CommandsContain.Count > 0
            ? rule.CommandsContain.Where(t => !string.IsNullOrWhiteSpace(t)).Select(t => t.Trim()).ToList()
            : (!string.IsNullOrWhiteSpace(rule.FirstCommandContains) && !string.IsNullOrWhiteSpace(rule.SecondCommandContains)
                ? [rule.FirstCommandContains.Trim(), rule.SecondCommandContains.Trim()]
                : []);
        if (matchTokens.Count < 2)
        {
            return steps;
        }

        List<int> matchedIndices = [];
        HashSet<int> claimed = [];
        foreach (string token in matchTokens)
        {
            int foundIdx = -1;
            for (int i = 0; i < steps.Count; i++)
            {
                if (claimed.Contains(i))
                {
                    continue;
                }

                if (steps[i].DisplayCommand.Contains(token, StringComparison.OrdinalIgnoreCase))
                {
                    foundIdx = i;
                    break;
                }
            }

            if (foundIdx < 0)
            {
                return steps;
            }

            matchedIndices.Add(foundIdx);
            claimed.Add(foundIdx);
        }

        string batchId = string.IsNullOrWhiteSpace(rule.BatchId) ? "build-and-guard" : rule.BatchId.Trim();
        int insertAnchor = matchedIndices[0];
        List<ExpandedVerifyStep> reordered = new(steps.Count);

        for (int i = 0; i < steps.Count; i++)
        {
            if (i == insertAnchor)
            {
                foreach (int idx in matchedIndices)
                {
                    reordered.Add(WithBatchId(steps[idx], batchId));
                }
            }
            else if (!claimed.Contains(i))
            {
                reordered.Add(steps[i]);
            }
        }

        return reordered;
    }

    private static ExpandedVerifyStep ToExpandedStep(DeclarativeTestShardConfig shard)
    {
        if (!string.IsNullOrWhiteSpace(shard.ShellCommand))
        {
            string labelPrefix = string.IsNullOrWhiteSpace(shard.Label) ? string.Empty : $"智能测试 [{shard.Label}] ";
            return new ExpandedVerifyStep
            {
                DisplayCommand = $"{labelPrefix}{shard.ShellCommand}".Trim(),
                ShellCommand = shard.ShellCommand,
                ParallelPolicy = shard.ParallelPolicy
            };
        }

        string exe = string.IsNullOrWhiteSpace(shard.Executable) ? GitConsts.DOTNET_EXECUTABLE : shard.Executable.Trim();
        string argsPreview = string.Join(' ', shard.Arguments);
        string prefix = string.IsNullOrWhiteSpace(shard.Label) ? string.Empty : $"智能测试 [{shard.Label}] ";
        return new ExpandedVerifyStep
        {
            DisplayCommand = $"{prefix}{exe} {argsPreview}".Trim(),
            Executable = exe,
            Arguments = shard.Arguments,
            ParallelPolicy = shard.ParallelPolicy
        };
    }

    private static ExpandedVerifyStep WithBatchId(ExpandedVerifyStep step, string batchId)
    {
        return new ExpandedVerifyStep
        {
            DisplayCommand = step.DisplayCommand,
            ShellCommand = step.ShellCommand,
            Executable = step.Executable,
            Arguments = step.Arguments,
            ParallelBatchId = batchId,
            ParallelPolicy = step.ParallelPolicy,
            OverrideMaxCpuCores = step.OverrideMaxCpuCores,
            OverrideCoreStartOffset = step.OverrideCoreStartOffset
        };
    }

    private static bool FileExistsIfSpecified(string? workingDirectory, string? relativeFile) =>
        string.IsNullOrWhiteSpace(workingDirectory) ||
        string.IsNullOrWhiteSpace(relativeFile) ||
        File.Exists(Path.Combine(workingDirectory, relativeFile));

    public static async Task<IReadOnlyList<string>> CollectChangedPathsAsync(
        string workingDirectory,
        BoardProjectConfig config,
        IProcessRunner processRunner,
        CancellationToken cancellationToken,
        IVcsWorkspaceProvider? vcsProvider = null,
        Core.Models.TaskItem? task = null)
    {
        if (vcsProvider is not null && task is not null)
        {
            IReadOnlySet<string>? vcsPaths = await vcsProvider.ListChangedPathsAsync(task, cancellationToken).ConfigureAwait(false);
            if (vcsPaths is not null)
            {
                return vcsPaths.OrderBy(p => p, StringComparer.OrdinalIgnoreCase).ToList();
            }

            if (!vcsProvider.Capabilities.SupportsMerge || vcsProvider.Capabilities.UsesInPlaceWorkspace)
            {
                return [];
            }
        }

        HashSet<string> paths = new(StringComparer.OrdinalIgnoreCase);
        string effectiveBaseBranch = !string.IsNullOrWhiteSpace(task?.BaseBranchOverride)
            ? task.BaseBranchOverride.Trim()
            : config.BaseBranch;
        string baseRef = string.IsNullOrWhiteSpace(config.RemoteName)
            ? effectiveBaseBranch
            : $"{config.RemoteName}/{effectiveBaseBranch}";

        TimeSpan gitTimeout = ProcessTimeoutHelper.Resolve(config.GitCommandTimeoutSeconds);
        CommandExecutionResult diffRes = await processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            ["-c", "core.quotepath=false", "diff", "--name-only", $"{baseRef}...HEAD"],
            workingDirectory,
            gitTimeout,
            cancellationToken).ConfigureAwait(false);

        if (!diffRes.Succeeded && !string.IsNullOrWhiteSpace(config.RemoteName))
        {
            diffRes = await processRunner.RunAsync(
                GitConsts.GIT_EXECUTABLE,
                ["-c", "core.quotepath=false", "diff", "--name-only", $"{effectiveBaseBranch}...HEAD"],
                workingDirectory,
                gitTimeout,
                cancellationToken).ConfigureAwait(false);
        }

        if (diffRes.Succeeded && !string.IsNullOrWhiteSpace(diffRes.StandardOutput))
        {
            foreach (string line in diffRes.StandardOutput.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
            {
                string trimmed = line.Trim().Trim('"');
                if (!string.IsNullOrWhiteSpace(trimmed))
                {
                    paths.Add(trimmed);
                }
            }
        }

        CommandExecutionResult statusRes = await processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            ["-c", "core.quotepath=false", "status", "--porcelain"],
            workingDirectory,
            gitTimeout,
            cancellationToken).ConfigureAwait(false);

        if (statusRes.Succeeded && !string.IsNullOrWhiteSpace(statusRes.StandardOutput))
        {
            foreach (string rawLine in statusRes.StandardOutput.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
            {
                if (rawLine.Length < 4)
                {
                    continue;
                }

                string pathPart = rawLine[3..].Trim().Trim('"');
                int renameIdx = pathPart.IndexOf(" -> ", StringComparison.Ordinal);
                if (renameIdx >= 0)
                {
                    string oldPath = pathPart[..renameIdx].Trim().Trim('"');
                    string newPath = pathPart[(renameIdx + 4)..].Trim().Trim('"');
                    if (!string.IsNullOrWhiteSpace(oldPath)) paths.Add(oldPath);
                    if (!string.IsNullOrWhiteSpace(newPath)) paths.Add(newPath);
                }
                else if (!string.IsNullOrWhiteSpace(pathPart))
                {
                    paths.Add(pathPart);
                }
            }
        }

        return paths.OrderBy(p => p, StringComparer.OrdinalIgnoreCase).ToList();
    }
}
