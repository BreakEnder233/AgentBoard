using AgentBoard.Core.Configuration;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;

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
        if (!ContainsSmartToken(rawCommands))
        {
            return rawCommands
                .Select(raw => raw.Trim())
                .Where(trimmed => !string.IsNullOrWhiteSpace(trimmed))
                .Select(trimmed => new ExpandedVerifyStep { DisplayCommand = trimmed, ShellCommand = trimmed })
                .ToList();
        }

        if (config.SmartTest is null)
        {
            return BuildUnconfiguredSmartFallback(rawCommands, config);
        }

        IReadOnlyList<string> changedPaths = await CollectChangedPathsAsync(
            workingDirectory,
            config,
            processRunner,
            cancellationToken,
            vcsProvider,
            task).ConfigureAwait(false);

        TestAffinityConfig affinity = SmartTestScopeClassifier.LoadAffinityConfig(
            workingDirectory,
            config.SmartTest.SuiteSharding?.AffinityFilePath);
        HashSet<string> allTestDirs = SmartTestScopeClassifier.DiscoverTestDirectories(
            workingDirectory,
            config.SmartTest.SuiteSharding?.TestDiscovery);

        int totalLogical = totalLogicalProcessorsOverride ?? Environment.ProcessorCount;
        int effectiveCores = ProcessExecutionPolicyHelper.ResolveEffectiveCpuCores(
            effectiveMaxCpuCoresOverride ?? config.TestMaxCpuCores,
            totalLogical);

        return ExpandFromChangedPaths(
            rawCommands,
            changedPaths,
            config.SmartTest,
            allTestDirs,
            affinity,
            workingDirectory,
            effectiveCores,
            totalLogical,
            config.NonCodeDocPatterns);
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
                    totalLogicalProcessors);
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
        return ApplyParallelBatchRule(expanded, smartTest.ParallelBatchRule);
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
        int totalLogicalProcessors)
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

            List<ExpandedVerifyStep> result = [];
            foreach (DeclarativeTestShardConfig extra in scope.MatchedExtraSteps)
            {
                if (FileExistsIfSpecified(workingDirectory, extra.RequiredFile))
                {
                    result.Add(ToExpandedStep(extra));
                }
            }

            if (forceFullSharded || scope.FallbackToFull)
            {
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

        List<ExpandedVerifyStep> declarativeSteps = [];
        foreach (DeclarativeTestShardConfig shard in selectedShards)
        {
            if (FileExistsIfSpecified(workingDirectory, shard.RequiredFile))
            {
                declarativeSteps.Add(ToExpandedStep(shard));
            }
        }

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

    private static List<ExpandedVerifyStep> ApplyParallelBatchRule(
        List<ExpandedVerifyStep> steps,
        ParallelBatchRuleConfig? rule)
    {
        if (rule is null ||
            string.IsNullOrWhiteSpace(rule.FirstCommandContains) ||
            string.IsNullOrWhiteSpace(rule.SecondCommandContains))
        {
            return steps;
        }

        int firstIndex = steps.FindIndex(step => step.DisplayCommand.Contains(rule.FirstCommandContains, StringComparison.OrdinalIgnoreCase));
        int secondIndex = steps.FindIndex(step => step.DisplayCommand.Contains(rule.SecondCommandContains, StringComparison.OrdinalIgnoreCase));
        if (firstIndex < 0 || secondIndex < 0 || firstIndex == secondIndex)
        {
            return steps;
        }

        string batchId = string.IsNullOrWhiteSpace(rule.BatchId) ? "build-and-guard" : rule.BatchId;
        ExpandedVerifyStep first = WithBatchId(steps[firstIndex], batchId);
        ExpandedVerifyStep second = WithBatchId(steps[secondIndex], batchId);

        List<ExpandedVerifyStep> reordered = new(steps.Count);
        for (int i = 0; i < steps.Count; i++)
        {
            if (i == secondIndex)
            {
                continue;
            }

            if (i == firstIndex)
            {
                reordered.Add(first);
                reordered.Add(second);
            }
            else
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
        if (vcsProvider is not null &&
            (!vcsProvider.Capabilities.SupportsMerge || vcsProvider.Capabilities.UsesInPlaceWorkspace) &&
            task is not null)
        {
            IReadOnlySet<string>? vcsPaths = await vcsProvider.ListChangedPathsAsync(task, cancellationToken).ConfigureAwait(false);
            return vcsPaths is null ? [] : vcsPaths.ToList();
        }

        HashSet<string> paths = new(StringComparer.OrdinalIgnoreCase);
        string baseRef = string.IsNullOrWhiteSpace(config.RemoteName)
            ? config.BaseBranch
            : $"{config.RemoteName}/{config.BaseBranch}";

        CommandExecutionResult diffRes = await processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            ["-c", "core.quotepath=false", "diff", "--name-only", $"{baseRef}...HEAD"],
            workingDirectory,
            TimeSpan.FromSeconds(GitConsts.DEFAULT_GIT_TIMEOUT_SECONDS),
            cancellationToken).ConfigureAwait(false);

        if (!diffRes.Succeeded && !string.IsNullOrWhiteSpace(config.RemoteName))
        {
            diffRes = await processRunner.RunAsync(
                GitConsts.GIT_EXECUTABLE,
                ["-c", "core.quotepath=false", "diff", "--name-only", $"{config.BaseBranch}...HEAD"],
                workingDirectory,
                TimeSpan.FromSeconds(GitConsts.DEFAULT_GIT_TIMEOUT_SECONDS),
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
            TimeSpan.FromSeconds(GitConsts.DEFAULT_GIT_TIMEOUT_SECONDS),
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
