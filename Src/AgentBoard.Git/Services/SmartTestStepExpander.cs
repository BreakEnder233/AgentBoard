using AgentBoard.Core.Configuration;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

/// <summary>
/// 智能测试步进展开器：展开 @smart-dotnet-test / @smart-dotnet-test:full，
/// 在预设包含 @smart-* 时同步按改动面安全裁剪无关构建与 TestGuard 检查，并将首轮构建与 TestGuard 编排为并行批次。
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
        return string.Equals(trimmed, GitConsts.SMART_DOTNET_TEST_TOKEN, StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, GitConsts.SMART_DOTNET_TEST_FULL_TOKEN, StringComparison.OrdinalIgnoreCase);
    }

    public static async Task<List<ExpandedVerifyStep>> ExpandAsync(
        IReadOnlyList<string> rawCommands,
        string workingDirectory,
        BoardProjectConfig config,
        IProcessRunner processRunner,
        CancellationToken cancellationToken,
        int? effectiveMaxCpuCoresOverride = null,
        int? totalLogicalProcessorsOverride = null)
    {
        if (!ContainsSmartToken(rawCommands))
        {
            return rawCommands
                .Select(raw => raw.Trim())
                .Where(trimmed => !string.IsNullOrWhiteSpace(trimmed))
                .Select(trimmed => new ExpandedVerifyStep { DisplayCommand = trimmed, ShellCommand = trimmed })
                .ToList();
        }

        IReadOnlyList<string> changedPaths = await CollectChangedPathsAsync(
            workingDirectory,
            config,
            processRunner,
            cancellationToken).ConfigureAwait(false);
        TestAffinityConfig affinity = SmartTestScopeClassifier.LoadAffinityConfig(workingDirectory);
        HashSet<string> allTestDirs = SmartTestScopeClassifier.DiscoverCoreTestDirectories(workingDirectory);

        int totalLogical = totalLogicalProcessorsOverride ?? Environment.ProcessorCount;
        int effectiveCores = ProcessExecutionPolicyHelper.ResolveEffectiveCpuCores(
            effectiveMaxCpuCoresOverride ?? config.TestMaxCpuCores,
            totalLogical);

        return ExpandFromChangedPaths(
            rawCommands,
            changedPaths,
            allTestDirs,
            affinity,
            workingDirectory,
            effectiveCores,
            totalLogical);
    }

    /// <summary>
    /// 仅针对 @smart-* 展开（兼容无外部构建命令上下文的单元测试调用入口）。
    /// </summary>
    public static List<ExpandedVerifyStep> BuildStepsForChangedPaths(
        IReadOnlyList<string> changedPaths,
        IReadOnlyCollection<string> allTestDirs,
        IReadOnlyDictionary<string, string[]> affinityAliases,
        string? workingDirectory,
        bool forceFullSharded,
        IReadOnlyDictionary<string, string[]>? serverHostingSubdirAliases = null,
        int? effectiveCpuCoresOverride = null,
        int? totalLogicalProcessorsOverride = null)
    {
        TestAffinityConfig affinity = new()
        {
            CoreSubdirAliases = affinityAliases,
            ServerHostingSubdirAliases = serverHostingSubdirAliases
                ?? new Dictionary<string, string[]>(StringComparer.OrdinalIgnoreCase)
        };
        HashSet<string> knownTestDirs = new(allTestDirs, StringComparer.OrdinalIgnoreCase);
        ChangedScopeClassification scope = SmartTestScopeClassifier.ClassifyChangedPaths(
            changedPaths,
            knownTestDirs,
            affinity);
        int totalLogical = totalLogicalProcessorsOverride ?? Environment.ProcessorCount;
        int effectiveCores = ProcessExecutionPolicyHelper.ResolveEffectiveCpuCores(
            effectiveCpuCoresOverride ?? 0,
            totalLogical);

        return BuildSmartTokenSteps(
            scope,
            workingDirectory,
            forceFullSharded,
            effectiveCores,
            totalLogical);
    }

    public static List<ExpandedVerifyStep> ExpandFromChangedPaths(
        IReadOnlyList<string> rawCommands,
        IReadOnlyList<string> changedPaths,
        IReadOnlyCollection<string> allTestDirs,
        TestAffinityConfig affinity,
        string? workingDirectory,
        int effectiveCpuCores,
        int totalLogicalProcessors)
    {
        HashSet<string> knownTestDirs = new(allTestDirs, StringComparer.OrdinalIgnoreCase);
        ChangedScopeClassification scope = SmartTestScopeClassifier.ClassifyChangedPaths(
            changedPaths,
            knownTestDirs,
            affinity);

        bool pruneEngineBuild = !scope.FallbackToFull && (
            scope.IsPureDocsOnly
            || scope.IsGodotAndDocsOnly
            || scope.IsToolsOnly);
        bool pruneGodotBuild = !scope.FallbackToFull && (
            scope.IsPureDocsOnly
            || scope.IsToolsOnly
            || scope.IsNonGodotEngineAndDocsOnly);
        bool pruneTestGuard = !scope.FallbackToFull && scope.IsToolsOnly;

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
                bool forceFullSharded = string.Equals(
                    trimmed,
                    GitConsts.SMART_DOTNET_TEST_FULL_TOKEN,
                    StringComparison.OrdinalIgnoreCase);
                List<ExpandedVerifyStep> smartSteps = BuildSmartTokenSteps(
                    scope,
                    workingDirectory,
                    forceFullSharded,
                    effectiveCpuCores,
                    totalLogicalProcessors);
                if (smartSteps.Any(CoreTestShardPlanner.IsCoreTestStep))
                {
                    hasCoreTestSteps = true;
                }

                expanded.AddRange(smartSteps);
                continue;
            }

            if (IsGodotBuildCommand(trimmed) && pruneGodotBuild)
            {
                continue;
            }

            if (IsTestGuardCommand(trimmed) && pruneTestGuard)
            {
                continue;
            }

            expanded.Add(new ExpandedVerifyStep { DisplayCommand = trimmed, ShellCommand = trimmed });
        }

        // 绝对底线：若展开后不存在 Core.Tests 步骤且满足安全裁剪条件，方可移除 Engine 构建；
        // 反之只要含任意 GalaxyBox.Core.Tests 步骤，必须保留 Engine 构建在测试步骤之前，绝不加 --no-restore 或 --no-dependencies。
        if (!hasCoreTestSteps && pruneEngineBuild)
        {
            expanded.RemoveAll(step => IsEngineBuildCommand(step.DisplayCommand));
        }
        else if (hasCoreTestSteps && !expanded.Any(step => IsEngineBuildCommand(step.DisplayCommand)))
        {
            expanded.Insert(0, new ExpandedVerifyStep
            {
                DisplayCommand = SmartTestConsts.ENGINE_BUILD_DISPLAY_COMMAND,
                ShellCommand = SmartTestConsts.ENGINE_BUILD_DISPLAY_COMMAND
            });
        }

        return ApplyBuildAndGuardParallelBatch(expanded);
    }

    private static List<ExpandedVerifyStep> BuildSmartTokenSteps(
        ChangedScopeClassification scope,
        string? workingDirectory,
        bool forceFullSharded,
        int effectiveCpuCores,
        int totalLogicalProcessors)
    {
        bool coreTestsProjectExists = string.IsNullOrWhiteSpace(workingDirectory)
            || File.Exists(Path.Combine(workingDirectory, SmartTestConsts.CORE_TESTS_PROJECT_REL));
        if (!coreTestsProjectExists)
        {
            return
            [
                new ExpandedVerifyStep
                {
                    DisplayCommand = "dotnet test Engine/GalaxyBox.sln --no-build",
                    Executable = GitConsts.DOTNET_EXECUTABLE,
                    Arguments = [SmartTestConsts.DOTNET_TEST_SUBCOMMAND, SmartTestConsts.ENGINE_SLN_REL, "--no-build"]
                }
            ];
        }

        List<ExpandedVerifyStep> result = [];
        if (scope.NeedsAgentBoardTests && SolutionExists(workingDirectory, SmartTestConsts.AGENT_BOARD_SLN_REL))
        {
            result.Add(new ExpandedVerifyStep
            {
                DisplayCommand = $"智能测试 [AgentBoard] dotnet test {SmartTestConsts.AGENT_BOARD_SLN_REL}",
                Executable = GitConsts.DOTNET_EXECUTABLE,
                Arguments = [SmartTestConsts.DOTNET_TEST_SUBCOMMAND, SmartTestConsts.AGENT_BOARD_SLN_REL]
            });
        }

        if (scope.NeedsTestGuardTests && SolutionExists(workingDirectory, SmartTestConsts.TEST_GUARD_SLN_REL))
        {
            result.Add(new ExpandedVerifyStep
            {
                DisplayCommand = $"智能测试 [TestGuard] dotnet test {SmartTestConsts.TEST_GUARD_SLN_REL}",
                Executable = GitConsts.DOTNET_EXECUTABLE,
                Arguments = [SmartTestConsts.DOTNET_TEST_SUBCOMMAND, SmartTestConsts.TEST_GUARD_SLN_REL]
            });
        }

        if (forceFullSharded || scope.FallbackToFull)
        {
            result.AddRange(CoreTestShardPlanner.BuildFullShardedSteps(
                scope.SelectedDirs,
                effectiveCpuCores,
                totalLogicalProcessors));
            return result;
        }

        if (!scope.HasCoreTestImpact)
        {
            return result;
        }

        result.AddRange(CoreTestShardPlanner.BuildAffectedSteps(
            scope,
            effectiveCpuCores,
            totalLogicalProcessors));
        return result;
    }

    private static List<ExpandedVerifyStep> ApplyBuildAndGuardParallelBatch(List<ExpandedVerifyStep> steps)
    {
        int firstBuildIndex = steps.FindIndex(step => IsDotnetBuildCommand(step.DisplayCommand));
        int guardIndex = steps.FindIndex(step => IsTestGuardCommand(step.DisplayCommand));
        if (firstBuildIndex < 0 || guardIndex < 0)
        {
            return steps;
        }

        ExpandedVerifyStep firstBuild = WithBatchId(steps[firstBuildIndex], ProcessPolicyConsts.PARALLEL_BATCH_BUILD_AND_GUARD);
        ExpandedVerifyStep guardStep = WithBatchId(steps[guardIndex], ProcessPolicyConsts.PARALLEL_BATCH_BUILD_AND_GUARD);

        List<ExpandedVerifyStep> reordered = new(steps.Count);
        for (int i = 0; i < steps.Count; i++)
        {
            if (i == guardIndex)
            {
                continue;
            }

            if (i == firstBuildIndex)
            {
                reordered.Add(firstBuild);
                reordered.Add(guardStep);
            }
            else
            {
                reordered.Add(steps[i]);
            }
        }

        return reordered;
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

    private static bool SolutionExists(string? workingDirectory, string relativePath) =>
        string.IsNullOrWhiteSpace(workingDirectory) || File.Exists(Path.Combine(workingDirectory, relativePath));

    private static bool IsDotnetBuildCommand(string command) =>
        command.Contains(SmartTestConsts.DOTNET_BUILD_PREFIX, StringComparison.OrdinalIgnoreCase);

    private static bool IsEngineBuildCommand(string command) =>
        IsDotnetBuildCommand(command)
        && command.Replace('\\', '/').Contains(SmartTestConsts.ENGINE_SLN_REL, StringComparison.OrdinalIgnoreCase);

    private static bool IsGodotBuildCommand(string command) =>
        IsDotnetBuildCommand(command)
        && command.Replace('\\', '/').Contains(SmartTestConsts.GODOT_CSPROJ_REL, StringComparison.OrdinalIgnoreCase);

    private static bool IsTestGuardCommand(string command) =>
        command.Contains(SmartTestConsts.TEST_GUARD_SCRIPT_MARKER, StringComparison.OrdinalIgnoreCase)
        || (command.Contains(SmartTestConsts.TEST_GUARD_EXE_MARKER, StringComparison.OrdinalIgnoreCase)
            && !command.Contains(SmartTestConsts.TEST_GUARD_SLN_REL, StringComparison.OrdinalIgnoreCase));

    private static async Task<IReadOnlyList<string>> CollectChangedPathsAsync(
        string workingDirectory,
        BoardProjectConfig config,
        IProcessRunner processRunner,
        CancellationToken cancellationToken)
    {
        HashSet<string> paths = new(StringComparer.OrdinalIgnoreCase);
        string baseRef = string.IsNullOrWhiteSpace(config.RemoteName)
            ? config.BaseBranch
            : $"{config.RemoteName}/{config.BaseBranch}";

        CommandExecutionResult diffRes = await processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            ["diff", "--name-only", $"{baseRef}...HEAD"],
            workingDirectory,
            TimeSpan.FromSeconds(GitConsts.DEFAULT_GIT_TIMEOUT_SECONDS),
            cancellationToken).ConfigureAwait(false);

        if (!diffRes.Succeeded && !string.IsNullOrWhiteSpace(config.RemoteName))
        {
            diffRes = await processRunner.RunAsync(
                GitConsts.GIT_EXECUTABLE,
                ["diff", "--name-only", $"{config.BaseBranch}...HEAD"],
                workingDirectory,
                TimeSpan.FromSeconds(GitConsts.DEFAULT_GIT_TIMEOUT_SECONDS),
                cancellationToken).ConfigureAwait(false);
        }

        if (diffRes.Succeeded && !string.IsNullOrWhiteSpace(diffRes.StandardOutput))
        {
            foreach (string line in diffRes.StandardOutput.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
            {
                string trimmed = line.Trim();
                if (!string.IsNullOrWhiteSpace(trimmed))
                {
                    paths.Add(trimmed);
                }
            }
        }

        CommandExecutionResult statusRes = await processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            ["status", "--porcelain"],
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

        return paths.ToList();
    }
}
