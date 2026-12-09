using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

/// <summary>
/// 配置驱动的测试套件分片规划器：支持多路逻辑分片、隔离维度拆分、串行组与无重叠物理核配对。
/// </summary>
public static class CoreTestShardPlanner
{
    public static List<ExpandedVerifyStep> BuildFullShardedSteps(
        SuiteShardingConfig suiteConfig,
        HashSet<string> prioritySuites,
        int effectiveCpuCores,
        int totalLogicalProcessors)
    {
        SuiteRunnerConfig runner = suiteConfig.Runner;
        IsolationDimensionConfig? iso = suiteConfig.IsolationDimension;
        bool hasExclusiveTag = iso is not null && !string.IsNullOrWhiteSpace(iso.ExclusiveTagFilter);
        bool hasSerialTag = iso is not null && !string.IsNullOrWhiteSpace(iso.SerialTagFilter);

        string notExclusive = hasExclusiveTag ? iso!.NotExclusiveTagFilter : string.Empty;
        string notSerial = hasSerialTag ? (iso!.NotSerialTagFilter ?? string.Empty) : string.Empty;

        List<(bool Prioritized, bool PairWithExclusive, ExpandedVerifyStep Step)> logicSteps = [];
        HashSet<string> explicitLogicSuites = new(StringComparer.OrdinalIgnoreCase);
        if (iso is not null && !string.IsNullOrWhiteSpace(iso.SerialGroupSuite))
        {
            explicitLogicSuites.Add(iso.SerialGroupSuite);
        }

        foreach (LogicShardConfig logicCfg in suiteConfig.LogicFullShards.Where(s => !s.CatchAll))
        {
            foreach (string s in logicCfg.Suites)
            {
                explicitLogicSuites.Add(s);
            }
        }

        foreach (LogicShardConfig logicCfg in suiteConfig.LogicFullShards)
        {
            string baseClause;
            bool isPrioritized;
            if (logicCfg.CatchAll)
            {
                List<string> excludes = explicitLogicSuites
                    .Select(s => BuildSuiteExcludeFilter(runner, s))
                    .ToList();
                baseClause = string.Join(runner.FilterAndJoiner, excludes);
                isPrioritized = prioritySuites.Any(s => !explicitLogicSuites.Contains(s));
            }
            else
            {
                List<string> includes = logicCfg.Suites
                    .Select(s => BuildSuiteFilter(runner, s))
                    .ToList();
                string joined = string.Join(runner.FilterJoiner, includes);
                baseClause = includes.Count > 1 ? $"({joined})" : joined;
                isPrioritized = prioritySuites.Overlaps(logicCfg.Suites);
            }

            string fullFilter = CombineAndFilters(runner.FilterAndJoiner, baseClause, notExclusive, notSerial);
            ExpandedVerifyStep step = CreateSuiteStep(suiteConfig, logicCfg.Label, fullFilter, logicCfg.ParallelPolicy);
            logicSteps.Add((isPrioritized, logicCfg.PairWithExclusive, step));
        }

        ExpandedVerifyStep? exclusiveStep = hasExclusiveTag
            ? CreateSuiteStep(suiteConfig, iso!.ExclusiveLabel, iso.ExclusiveTagFilter, Enum_TestParallelPolicy.StrictSingleThread)
            : null;

        List<ExpandedVerifyStep> serialSteps = suiteConfig.SerialGroupShards
            .Select(s => CreateSuiteStep(suiteConfig, s.Label, s.Filter, s.ParallelPolicy))
            .ToList();

        int pairIndex = logicSteps.FindIndex(item => item.PairWithExclusive);
        if (pairIndex < 0 && logicSteps.Count > 0)
        {
            pairIndex = logicSteps.Count - 1;
        }

        int budgetCores = ResolveBudgetCores(effectiveCpuCores, totalLogicalProcessors);
        List<ExpandedVerifyStep> ordered = [];

        if (exclusiveStep is not null &&
            pairIndex >= 0 &&
            budgetCores >= suiteConfig.MinCoresForParallelPair)
        {
            ExpandedVerifyStep pairTarget = logicSteps[pairIndex].Step;
            (ExpandedVerifyStep pairedExclusive, ExpandedVerifyStep pairedLogic) = CreatePairedSteps(
                exclusiveStep,
                pairTarget,
                suiteConfig,
                budgetCores);

            ordered.Add(pairedExclusive);
            ordered.Add(pairedLogic);
            ordered.AddRange(logicSteps
                .Where((_, idx) => idx != pairIndex)
                .OrderByDescending(item => item.Prioritized ? 1 : 0)
                .Select(item => item.Step));
        }
        else
        {
            if (exclusiveStep is not null)
            {
                ordered.Add(exclusiveStep);
            }

            ordered.AddRange(logicSteps
                .OrderByDescending(item => item.Prioritized ? 1 : 0)
                .Select(item => item.Step));
        }

        ordered.AddRange(serialSteps);
        return LabelFullShards(suiteConfig, ordered);
    }

    public static List<ExpandedVerifyStep> BuildAffectedSteps(
        SuiteShardingConfig suiteConfig,
        ChangedScopeClassification scope,
        int effectiveCpuCores,
        int totalLogicalProcessors)
    {
        SuiteRunnerConfig runner = suiteConfig.Runner;
        IsolationDimensionConfig? iso = suiteConfig.IsolationDimension;
        List<ExpandedVerifyStep> result = [];

        if (scope.TestOnlyClassNames.Count > 0 &&
            !scope.HasSourceChange &&
            !scope.HasBroadTestSupportChange)
        {
            string classFilter = string.Join(
                runner.FilterJoiner,
                scope.TestOnlyClassNames
                    .OrderBy(name => name, StringComparer.OrdinalIgnoreCase)
                    .Select(name => runner.ClassFilterTemplate.Replace("{className}", name, StringComparison.OrdinalIgnoreCase)));
            string label = scope.TestOnlyClassNames.Count <= 3
                ? string.Join(", ", scope.TestOnlyClassNames.OrderBy(name => name, StringComparer.OrdinalIgnoreCase))
                : $"{scope.TestOnlyClassNames.Count} 个变更测试类";

            Enum_TestParallelPolicy classPolicy = ResolvePolicyForSuites(iso, scope.SelectedSuites);
            result.Add(CreateSuiteStep(suiteConfig, $"定向测试 [{label}]", classFilter, classPolicy));
            return result;
        }

        string? serialSuiteName = iso?.SerialGroupSuite;
        List<string> nonSerialSuites = scope.SelectedSuites
            .Where(s => string.IsNullOrWhiteSpace(serialSuiteName) || !string.Equals(s, serialSuiteName, StringComparison.OrdinalIgnoreCase))
            .OrderBy(s => s, StringComparer.OrdinalIgnoreCase)
            .ToList();
        bool includeSerialGroup = !string.IsNullOrWhiteSpace(serialSuiteName) &&
            scope.SelectedSuites.Contains(serialSuiteName) &&
            suiteConfig.SerialGroupShards.Count > 0;

        if (!includeSerialGroup)
        {
            if (nonSerialSuites.Count > 0)
            {
                List<string> clauses = nonSerialSuites.Select(s => BuildSuiteFilter(runner, s)).ToList();
                if (scope.HasSourceChange && !string.IsNullOrWhiteSpace(runner.ArchitectureFilter))
                {
                    clauses.Add(runner.ArchitectureFilter);
                }

                Enum_TestParallelPolicy policy = ResolvePolicyForSuites(iso, nonSerialSuites);
                result.Add(CreateSuiteStep(
                    suiteConfig,
                    $"受影响目录 [{FormatSuiteSummary(nonSerialSuites)}]",
                    string.Join(runner.FilterJoiner, clauses),
                    policy));
            }
            return result;
        }

        ExpandedVerifyStep? exclusiveStep = BuildAffectedExclusiveStep(suiteConfig, scope.SelectedSuites);
        ExpandedVerifyStep? logicStep = BuildAffectedLogicStep(suiteConfig, nonSerialSuites, scope.HasSourceChange);

        int budgetCores = ResolveBudgetCores(effectiveCpuCores, totalLogicalProcessors);
        if (exclusiveStep is not null &&
            logicStep is not null &&
            budgetCores >= suiteConfig.MinCoresForParallelPair)
        {
            (ExpandedVerifyStep pairedExclusive, ExpandedVerifyStep pairedLogic) = CreatePairedSteps(
                exclusiveStep,
                logicStep,
                suiteConfig,
                budgetCores);
            result.Add(pairedExclusive);
            result.Add(pairedLogic);
        }
        else
        {
            if (exclusiveStep is not null)
            {
                result.Add(exclusiveStep);
            }
            if (logicStep is not null)
            {
                result.Add(logicStep);
            }
        }

        foreach (SerialShardConfig serialCfg in suiteConfig.SerialGroupShards)
        {
            result.Add(CreateSuiteStep(suiteConfig, serialCfg.Label, serialCfg.Filter, serialCfg.ParallelPolicy));
        }

        return result;
    }

    public static bool IsCoreTestStep(ExpandedVerifyStep step, SuiteShardingConfig? suiteConfig = null)
    {
        if (!string.IsNullOrWhiteSpace(step.DisplayCommand) &&
            (step.DisplayCommand.StartsWith("智能测试 [全量分片", StringComparison.Ordinal) ||
             step.DisplayCommand.StartsWith("智能测试 [受影响", StringComparison.Ordinal) ||
             step.DisplayCommand.StartsWith("智能测试 [定向测试", StringComparison.Ordinal) ||
             step.DisplayCommand.StartsWith("智能测试 [物理隔离", StringComparison.Ordinal) ||
             step.DisplayCommand.StartsWith("智能测试 [架构约束", StringComparison.Ordinal) ||
             step.DisplayCommand.StartsWith("智能测试 [Server", StringComparison.Ordinal) ||
             step.DisplayCommand.StartsWith("智能测试 [Logic", StringComparison.Ordinal) ||
             step.DisplayCommand.StartsWith("智能测试 [Physics", StringComparison.Ordinal) ||
             step.DisplayCommand.StartsWith("智能测试 [", StringComparison.Ordinal)))
        {
            if (suiteConfig is null)
            {
                return true;
            }
        }

        if (suiteConfig is not null)
        {
            string? projectPath = suiteConfig.TestDiscovery.RequiredProjectPath;
            if (!string.IsNullOrWhiteSpace(projectPath))
            {
                if (step.Arguments?.Any(a => a.Contains(projectPath, StringComparison.OrdinalIgnoreCase)) == true ||
                    (!string.IsNullOrWhiteSpace(step.ShellCommand) && step.ShellCommand.Contains(projectPath, StringComparison.OrdinalIgnoreCase)) ||
                    (!string.IsNullOrWhiteSpace(step.DisplayCommand) && step.DisplayCommand.Contains(projectPath, StringComparison.OrdinalIgnoreCase)))
                {
                    return true;
                }
            }
        }

        return step.Arguments is { Count: > 1 } &&
               string.Equals(step.Executable, GitConsts.DOTNET_EXECUTABLE, StringComparison.OrdinalIgnoreCase) &&
               string.Equals(step.Arguments[0], SmartTestConsts.DOTNET_TEST_SUBCOMMAND, StringComparison.OrdinalIgnoreCase);
    }

    private static ExpandedVerifyStep? BuildAffectedExclusiveStep(
        SuiteShardingConfig suiteConfig,
        HashSet<string> selectedSuites)
    {
        IsolationDimensionConfig? iso = suiteConfig.IsolationDimension;
        if (iso is null ||
            string.IsNullOrWhiteSpace(iso.ExclusiveTagFilter) ||
            !selectedSuites.Overlaps(iso.ExclusiveBearingSuites))
        {
            return null;
        }

        if (iso.FullExclusiveTriggerSuites.Count > 0 &&
            selectedSuites.Any(s => iso.FullExclusiveTriggerSuites.Contains(s, StringComparer.OrdinalIgnoreCase)))
        {
            return CreateSuiteStep(suiteConfig, iso.ExclusiveLabel, iso.ExclusiveTagFilter, Enum_TestParallelPolicy.StrictSingleThread);
        }

        List<string> exclusiveSuites = selectedSuites
            .Where(s => iso.ExclusiveBearingSuites.Contains(s, StringComparer.OrdinalIgnoreCase))
            .OrderBy(s => s, StringComparer.OrdinalIgnoreCase)
            .ToList();
        string suiteOr = string.Join(suiteConfig.Runner.FilterJoiner, exclusiveSuites.Select(s => BuildSuiteFilter(suiteConfig.Runner, s)));
        string filter = exclusiveSuites.Count > 1
            ? $"({suiteOr}){suiteConfig.Runner.FilterAndJoiner}{iso.ExclusiveTagFilter}"
            : $"{suiteOr}{suiteConfig.Runner.FilterAndJoiner}{iso.ExclusiveTagFilter}";

        return CreateSuiteStep(
            suiteConfig,
            $"物理隔离 [{FormatSuiteSummary(exclusiveSuites)}]",
            filter,
            Enum_TestParallelPolicy.StrictSingleThread);
    }

    private static ExpandedVerifyStep? BuildAffectedLogicStep(
        SuiteShardingConfig suiteConfig,
        List<string> nonSerialSuites,
        bool hasSourceChange)
    {
        SuiteRunnerConfig runner = suiteConfig.Runner;
        IsolationDimensionConfig? iso = suiteConfig.IsolationDimension;
        List<string> clauses = nonSerialSuites.Select(s => BuildSuiteFilter(runner, s)).ToList();
        if (hasSourceChange && !string.IsNullOrWhiteSpace(runner.ArchitectureFilter))
        {
            clauses.Add(runner.ArchitectureFilter);
        }

        if (clauses.Count == 0)
        {
            return null;
        }

        string suiteFilter = clauses.Count > 1
            ? $"({string.Join(runner.FilterJoiner, clauses)})"
            : clauses[0];
        string fullFilter = CombineAndFilters(
            runner.FilterAndJoiner,
            suiteFilter,
            iso?.NotExclusiveTagFilter,
            iso?.NotSerialTagFilter);
        string label = nonSerialSuites.Count > 0
            ? $"受影响逻辑 [{FormatSuiteSummary(nonSerialSuites)}]"
            : $"架构约束 [{runner.ArchitectureLabel}]";

        return CreateSuiteStep(suiteConfig, label, fullFilter, Enum_TestParallelPolicy.LogicFast);
    }

    private static (ExpandedVerifyStep Exclusive, ExpandedVerifyStep Logic) CreatePairedSteps(
        ExpandedVerifyStep exclusiveStep,
        ExpandedVerifyStep logicStep,
        SuiteShardingConfig suiteConfig,
        int budgetCores)
    {
        int dedicatedCores = Math.Clamp(suiteConfig.ExclusivePairDedicatedCores, 1, Math.Max(1, budgetCores - 1));
        int logicCores = Math.Max(1, budgetCores - dedicatedCores);
        int exclusiveOffset = Math.Max(0, suiteConfig.ExclusivePairStartOffset);
        int logicOffset = suiteConfig.LogicPairStartOffset > 0 ? suiteConfig.LogicPairStartOffset : exclusiveOffset + dedicatedCores;

        ExpandedVerifyStep pairedExclusive = CloneStepWithBatch(
            exclusiveStep,
            suiteConfig.ParallelPairBatchId,
            Enum_TestParallelPolicy.StrictSingleThread,
            dedicatedCores,
            exclusiveOffset);

        ExpandedVerifyStep pairedLogic = CloneStepWithBatch(
            logicStep,
            suiteConfig.ParallelPairBatchId,
            Enum_TestParallelPolicy.LogicFast,
            logicCores,
            logicOffset);

        return (pairedExclusive, pairedLogic);
    }

    private static int ResolveBudgetCores(int effectiveCpuCores, int totalLogicalProcessors)
    {
        if (effectiveCpuCores > 0)
        {
            return effectiveCpuCores;
        }

        int total = Math.Max(1, totalLogicalProcessors);
        if (total == Environment.ProcessorCount)
        {
            IReadOnlyList<CpuCoreInfo> sysTopology = CpuTopologyHelper.GetSystemTopology();
            if (sysTopology.Count > 0)
            {
                return sysTopology.Count;
            }
        }

        return Math.Max(1, CpuTopologyHelper.BuildFallbackTopology(total).Count);
    }

    private static Enum_TestParallelPolicy ResolvePolicyForSuites(IsolationDimensionConfig? iso, IEnumerable<string> suites)
    {
        if (iso is null)
        {
            return Enum_TestParallelPolicy.LogicFast;
        }

        List<string> suiteList = suites.ToList();
        if (suiteList.Any(s => iso.SerialBearingSuites.Contains(s, StringComparer.OrdinalIgnoreCase) ||
            (!string.IsNullOrWhiteSpace(iso.SerialGroupSuite) && string.Equals(s, iso.SerialGroupSuite, StringComparison.OrdinalIgnoreCase))))
        {
            return Enum_TestParallelPolicy.ServerSafe;
        }

        if (suiteList.Any(s => iso.ExclusiveBearingSuites.Contains(s, StringComparer.OrdinalIgnoreCase)))
        {
            return Enum_TestParallelPolicy.StrictSingleThread;
        }

        return Enum_TestParallelPolicy.LogicFast;
    }

    private static List<ExpandedVerifyStep> LabelFullShards(SuiteShardingConfig suiteConfig, List<ExpandedVerifyStep> steps)
    {
        int total = steps.Count;
        string targetDisplay = suiteConfig.TestDiscovery.RequiredProjectPath ?? suiteConfig.Runner.Executable;
        List<ExpandedVerifyStep> labeled = new(total);
        for (int i = 0; i < total; i++)
        {
            ExpandedVerifyStep s = steps[i];
            string existingLabel = ExtractLabelFromDisplayCommand(s.DisplayCommand);
            labeled.Add(new ExpandedVerifyStep
            {
                DisplayCommand = $"智能测试 [全量分片 {i + 1}/{total} · {existingLabel}] {suiteConfig.Runner.Executable} {targetDisplay}".Trim(),
                ShellCommand = s.ShellCommand,
                Executable = s.Executable,
                Arguments = s.Arguments,
                ParallelBatchId = s.ParallelBatchId,
                ParallelPolicy = s.ParallelPolicy,
                OverrideMaxCpuCores = s.OverrideMaxCpuCores,
                OverrideCoreStartOffset = s.OverrideCoreStartOffset
            });
        }

        return labeled;
    }

    private static ExpandedVerifyStep CloneStepWithBatch(
        ExpandedVerifyStep step,
        string batchId,
        Enum_TestParallelPolicy policy,
        int overrideMaxCpuCores,
        int overrideCoreStartOffset)
    {
        return new ExpandedVerifyStep
        {
            DisplayCommand = step.DisplayCommand,
            ShellCommand = step.ShellCommand,
            Executable = step.Executable,
            Arguments = step.Arguments,
            ParallelBatchId = batchId,
            ParallelPolicy = policy,
            OverrideMaxCpuCores = overrideMaxCpuCores,
            OverrideCoreStartOffset = overrideCoreStartOffset
        };
    }

    private static ExpandedVerifyStep CreateSuiteStep(
        SuiteShardingConfig suiteConfig,
        string label,
        string filter,
        Enum_TestParallelPolicy parallelPolicy)
    {
        SuiteRunnerConfig runner = suiteConfig.Runner;
        string targetPath = suiteConfig.TestDiscovery.RequiredProjectPath ?? string.Empty;

        if (!string.IsNullOrWhiteSpace(runner.ShellCommandTemplate))
        {
            string cmd = runner.ShellCommandTemplate
                .Replace("{filter}", filter, StringComparison.OrdinalIgnoreCase)
                .Replace("{target}", targetPath, StringComparison.OrdinalIgnoreCase);
            return new ExpandedVerifyStep
            {
                DisplayCommand = $"智能测试 [{label}] {cmd}",
                ShellCommand = cmd,
                ParallelPolicy = parallelPolicy
            };
        }

        List<string> args = runner.ArgumentsTemplate
            .Select(arg => arg
                .Replace("{filter}", filter, StringComparison.OrdinalIgnoreCase)
                .Replace("{target}", targetPath, StringComparison.OrdinalIgnoreCase))
            .ToList();
        if (args.Count == 0 && !string.IsNullOrWhiteSpace(targetPath))
        {
            args = [SmartTestConsts.DOTNET_TEST_SUBCOMMAND, targetPath, "--no-build", "--filter", filter];
        }

        return new ExpandedVerifyStep
        {
            DisplayCommand = $"智能测试 [{label}] {runner.Executable} {string.Join(' ', args.Where(a => a != filter))}".Trim(),
            Executable = runner.Executable,
            Arguments = args,
            ParallelPolicy = parallelPolicy
        };
    }

    private static string BuildSuiteFilter(SuiteRunnerConfig runner, string suite) =>
        runner.SuiteFilterTemplate.Replace("{suite}", suite, StringComparison.OrdinalIgnoreCase);

    private static string BuildSuiteExcludeFilter(SuiteRunnerConfig runner, string suite) =>
        runner.SuiteExcludeTemplate.Replace("{suite}", suite, StringComparison.OrdinalIgnoreCase);

    private static string CombineAndFilters(string andJoiner, params string?[] parts)
    {
        List<string> nonEmpty = parts
            .Where(p => !string.IsNullOrWhiteSpace(p))
            .Select(p => p!.Trim())
            .ToList();
        return string.Join(andJoiner, nonEmpty);
    }

    private static string FormatSuiteSummary(IReadOnlyList<string> suites) =>
        suites.Count <= 5 ? string.Join('/', suites) : $"{string.Join('/', suites.Take(4))} 等 {suites.Count} 目录";

    private static string ExtractLabelFromDisplayCommand(string displayCommand)
    {
        int start = displayCommand.IndexOf('[');
        int end = displayCommand.LastIndexOf(']');
        if (start >= 0 && end > start)
        {
            return displayCommand[(start + 1)..end];
        }

        return displayCommand;
    }
}
