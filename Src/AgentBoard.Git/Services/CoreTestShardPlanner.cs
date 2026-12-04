using AgentBoard.Core.Enums;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

/// <summary>
/// GalaxyBox.Core.Tests 分片规划器：生成全量 9 分片或受影响目录分片，并按可用核预算规划物理与纯逻辑 2 路无重叠核配对。
/// </summary>
public static class CoreTestShardPlanner
{
    private const string NON_SERVER_SHARD1_LABEL = "Logic 1/3 · Net/Client/Localization";
    private const string NON_SERVER_SHARD2_LABEL = "Logic 2/3 · Content/Modding/Profiles/Generation";
    private const string NON_SERVER_SHARD3_LABEL = "Logic 3/3 · 核心单测/存档/根测试兜底";
    private const string PHYSICS_SHARD_LABEL = "Physics · 独占物理隔离";

    private static readonly (string Label, string Filter)[] ServerBalancedShards =
    [
        (
            "Server 1/5 (ServerHost[A-D])",
            "(FullyQualifiedName~GalaxyBox.Core.Tests.Server.ServerHostA|" +
            "FullyQualifiedName~GalaxyBox.Core.Tests.Server.ServerHostB|" +
            "FullyQualifiedName~GalaxyBox.Core.Tests.Server.ServerHostC|" +
            "FullyQualifiedName~GalaxyBox.Core.Tests.Server.ServerHostD)&" +
            $"{SmartTestConsts.ISOLATION_NOT_PHYSICS_FILTER}&{SmartTestConsts.ISOLATION_NOT_SERVER_FILTER}"
        ),
        (
            "Server 2/5 (ServerHost[E-I])",
            "(FullyQualifiedName~GalaxyBox.Core.Tests.Server.ServerHostE|" +
            "FullyQualifiedName~GalaxyBox.Core.Tests.Server.ServerHostF|" +
            "FullyQualifiedName~GalaxyBox.Core.Tests.Server.ServerHostG|" +
            "FullyQualifiedName~GalaxyBox.Core.Tests.Server.ServerHostH|" +
            "FullyQualifiedName~GalaxyBox.Core.Tests.Server.ServerHostI)&" +
            $"{SmartTestConsts.ISOLATION_NOT_PHYSICS_FILTER}&{SmartTestConsts.ISOLATION_NOT_SERVER_FILTER}"
        ),
        (
            "Server 3/5 (ServerHost[其他])",
            "FullyQualifiedName~GalaxyBox.Core.Tests.Server.ServerHost&" +
            "FullyQualifiedName!~GalaxyBox.Core.Tests.Server.ServerHostA&" +
            "FullyQualifiedName!~GalaxyBox.Core.Tests.Server.ServerHostB&" +
            "FullyQualifiedName!~GalaxyBox.Core.Tests.Server.ServerHostC&" +
            "FullyQualifiedName!~GalaxyBox.Core.Tests.Server.ServerHostD&" +
            "FullyQualifiedName!~GalaxyBox.Core.Tests.Server.ServerHostE&" +
            "FullyQualifiedName!~GalaxyBox.Core.Tests.Server.ServerHostF&" +
            "FullyQualifiedName!~GalaxyBox.Core.Tests.Server.ServerHostG&" +
            "FullyQualifiedName!~GalaxyBox.Core.Tests.Server.ServerHostH&" +
            "FullyQualifiedName!~GalaxyBox.Core.Tests.Server.ServerHostI&" +
            $"{SmartTestConsts.ISOLATION_NOT_PHYSICS_FILTER}&{SmartTestConsts.ISOLATION_NOT_SERVER_FILTER}"
        ),
        (
            "Server 4/5 (Server[E2E与跨域宿主])",
            "(FullyQualifiedName~GalaxyBox.Core.Tests.Server.&" +
            "FullyQualifiedName!~GalaxyBox.Core.Tests.Server.ServerHost&" +
            "(FullyQualifiedName~E2ETests|FullyQualifiedName~LocalServerHostTests|" +
            "FullyQualifiedName~AccountPermissionsAndMultiCharTests|FullyQualifiedName~ServerPostProcessImpulseTests|" +
            "FullyQualifiedName~AcceptanceTests)&" +
            $"{SmartTestConsts.ISOLATION_NOT_PHYSICS_FILTER})|" +
            $"({SmartTestConsts.ISOLATION_SERVER_FILTER}&{SmartTestConsts.ISOLATION_NOT_PHYSICS_FILTER})"
        ),
        (
            "Server 5/5 (Server[其他常规])",
            "FullyQualifiedName~GalaxyBox.Core.Tests.Server.&" +
            "FullyQualifiedName!~GalaxyBox.Core.Tests.Server.ServerHost&" +
            "FullyQualifiedName!~E2ETests&" +
            "FullyQualifiedName!~LocalServerHostTests&" +
            "FullyQualifiedName!~AccountPermissionsAndMultiCharTests&" +
            "FullyQualifiedName!~ServerPostProcessImpulseTests&" +
            "FullyQualifiedName!~AcceptanceTests&" +
            $"{SmartTestConsts.ISOLATION_NOT_PHYSICS_FILTER}&{SmartTestConsts.ISOLATION_NOT_SERVER_FILTER}"
        )
    ];

    public static List<ExpandedVerifyStep> BuildFullShardedSteps(
        HashSet<string> priorityDirs,
        int effectiveCpuCores,
        int totalLogicalProcessors)
    {
        string shard1Or = string.Join('|', SmartTestConsts.NON_SERVER_SHARD1_DIRS.Select(BuildDirFilter));
        string shard1Filter = $"({shard1Or})&{SmartTestConsts.ISOLATION_NOT_PHYSICS_FILTER}&{SmartTestConsts.ISOLATION_NOT_SERVER_FILTER}";

        string shard2Or = string.Join('|', SmartTestConsts.NON_SERVER_SHARD2_DIRS.Select(BuildDirFilter));
        string shard2Filter = $"({shard2Or})&{SmartTestConsts.ISOLATION_NOT_PHYSICS_FILTER}&{SmartTestConsts.ISOLATION_NOT_SERVER_FILTER}";

        List<string> excludedFromCatchAll =
        [
            SmartTestConsts.SERVER_DIR_NAME,
            .. SmartTestConsts.NON_SERVER_SHARD1_DIRS,
            .. SmartTestConsts.NON_SERVER_SHARD2_DIRS
        ];
        string shard3Filter = string.Join('&', excludedFromCatchAll.Select(BuildDirExcludeFilter))
            + $"&{SmartTestConsts.ISOLATION_NOT_PHYSICS_FILTER}&{SmartTestConsts.ISOLATION_NOT_SERVER_FILTER}";

        ExpandedVerifyStep physicsStep = CreateCoreShardStep(
            PHYSICS_SHARD_LABEL,
            SmartTestConsts.ISOLATION_PHYSICS_FILTER,
            Enum_TestParallelPolicy.StrictSingleThread);

        ExpandedVerifyStep shard1Step = CreateCoreShardStep(
            NON_SERVER_SHARD1_LABEL,
            shard1Filter,
            Enum_TestParallelPolicy.LogicFast);

        ExpandedVerifyStep shard2Step = CreateCoreShardStep(
            NON_SERVER_SHARD2_LABEL,
            shard2Filter,
            Enum_TestParallelPolicy.LogicFast);

        ExpandedVerifyStep shard3Step = CreateCoreShardStep(
            NON_SERVER_SHARD3_LABEL,
            shard3Filter,
            Enum_TestParallelPolicy.LogicFast);

        List<(bool Prioritized, ExpandedVerifyStep Step)> remainingLogic =
        [
            (priorityDirs.Overlaps(SmartTestConsts.NON_SERVER_SHARD1_DIRS), shard1Step),
            (priorityDirs.Overlaps(SmartTestConsts.NON_SERVER_SHARD2_DIRS), shard2Step)
        ];

        List<ExpandedVerifyStep> serverSteps = ServerBalancedShards
            .Select(s => CreateCoreShardStep(s.Label, s.Filter, Enum_TestParallelPolicy.ServerSafe))
            .ToList();

        int budgetCores = ResolveBudgetCores(effectiveCpuCores, totalLogicalProcessors);
        if (budgetCores >= ProcessPolicyConsts.MIN_PARALLEL_PAIR_BUDGET_CORES)
        {
            (ExpandedVerifyStep pairedPhysics, ExpandedVerifyStep pairedLogic) = CreatePairedSteps(
                physicsStep,
                shard3Step,
                budgetCores);

            List<ExpandedVerifyStep> pairedOrder = [pairedPhysics, pairedLogic];
            pairedOrder.AddRange(remainingLogic
                .OrderByDescending(item => item.Prioritized ? 1 : 0)
                .Select(item => item.Step));
            pairedOrder.AddRange(serverSteps);
            return LabelFullShards(pairedOrder);
        }

        // 低核预算模式下退化为严格串行，优先跑命中改动目录的纯逻辑分片。
        List<(bool Prioritized, ExpandedVerifyStep Step)> allLogic =
        [
            .. remainingLogic,
            (priorityDirs.Any(d => !excludedFromCatchAll.Contains(d, StringComparer.OrdinalIgnoreCase)), shard3Step)
        ];
        List<ExpandedVerifyStep> serialOrder = [physicsStep];
        serialOrder.AddRange(allLogic
            .OrderByDescending(item => item.Prioritized ? 1 : 0)
            .Select(item => item.Step));
        serialOrder.AddRange(serverSteps);
        return LabelFullShards(serialOrder);
    }

    public static List<ExpandedVerifyStep> BuildAffectedSteps(
        ChangedScopeClassification scope,
        int effectiveCpuCores,
        int totalLogicalProcessors)
    {
        List<ExpandedVerifyStep> result = [];

        if (scope.TestOnlyClassNames.Count > 0
            && !scope.HasEngineSourceOrContentChange
            && !scope.HasBroadTestSupportChange)
        {
            string classFilter = string.Join('|', scope.TestOnlyClassNames
                .OrderBy(name => name, StringComparer.OrdinalIgnoreCase)
                .Select(name => $"FullyQualifiedName~{name}"));
            string label = scope.TestOnlyClassNames.Count <= 3
                ? string.Join(", ", scope.TestOnlyClassNames.OrderBy(name => name, StringComparer.OrdinalIgnoreCase))
                : $"{scope.TestOnlyClassNames.Count} 个变更测试类";

            Enum_TestParallelPolicy classPolicy = ResolvePolicyForDirs(scope.SelectedDirs);
            result.Add(CreateCoreShardStep($"定向测试 [{label}]", classFilter, classPolicy));
            return result;
        }

        List<string> nonServerDirs = scope.SelectedDirs
            .Where(dir => !string.Equals(dir, SmartTestConsts.SERVER_DIR_NAME, StringComparison.OrdinalIgnoreCase))
            .OrderBy(dir => dir, StringComparer.OrdinalIgnoreCase)
            .ToList();
        bool includeServer = scope.SelectedDirs.Contains(SmartTestConsts.SERVER_DIR_NAME);

        if (!includeServer)
        {
            if (nonServerDirs.Count > 0)
            {
                List<string> clauses = nonServerDirs.Select(BuildDirFilter).ToList();
                if (scope.HasEngineSourceOrContentChange)
                {
                    clauses.Add(SmartTestConsts.ARCHITECTURE_TESTS_FILTER);
                }

                // 未包含 Server 时不追加 Isolation!= 排除，确保受影响非 Server 目录内的物理/宿主测试 100% 零漏测。
                Enum_TestParallelPolicy nonServerPolicy = ResolvePolicyForDirs(nonServerDirs);
                result.Add(CreateCoreShardStep(
                    $"受影响目录 [{FormatDirSummary(nonServerDirs)}]",
                    string.Join('|', clauses),
                    nonServerPolicy));
            }
            return result;
        }

        // 包含 Server 时，Server 5 个串行分片会排除 Isolation=Physics，因此必须把命中目录中的物理测试精准拆出。
        ExpandedVerifyStep? physicsStep = BuildAffectedPhysicsStep(scope.SelectedDirs);
        ExpandedVerifyStep? logicStep = BuildAffectedLogicStep(nonServerDirs, scope.HasEngineSourceOrContentChange);

        int budgetCores = ResolveBudgetCores(effectiveCpuCores, totalLogicalProcessors);
        if (physicsStep is not null && logicStep is not null && budgetCores >= ProcessPolicyConsts.MIN_PARALLEL_PAIR_BUDGET_CORES)
        {
            (ExpandedVerifyStep pairedPhysics, ExpandedVerifyStep pairedLogic) = CreatePairedSteps(
                physicsStep,
                logicStep,
                budgetCores);
            result.Add(pairedPhysics);
            result.Add(pairedLogic);
        }
        else
        {
            if (physicsStep is not null)
            {
                result.Add(physicsStep);
            }
            if (logicStep is not null)
            {
                result.Add(logicStep);
            }
        }

        foreach ((string label, string filter) in ServerBalancedShards)
        {
            result.Add(CreateCoreShardStep(label, filter, Enum_TestParallelPolicy.ServerSafe));
        }

        return result;
    }

    public static bool IsCoreTestStep(ExpandedVerifyStep step)
    {
        if (step.Arguments is { Count: > 1 } &&
            string.Equals(step.Executable, GitConsts.DOTNET_EXECUTABLE, StringComparison.OrdinalIgnoreCase) &&
            string.Equals(step.Arguments[0], SmartTestConsts.DOTNET_TEST_SUBCOMMAND, StringComparison.OrdinalIgnoreCase) &&
            step.Arguments.Any(a => a.Contains(SmartTestConsts.CORE_TESTS_PROJECT_REL, StringComparison.OrdinalIgnoreCase)
                || a.Contains(SmartTestConsts.ENGINE_SLN_REL, StringComparison.OrdinalIgnoreCase)))
        {
            return true;
        }

        return !string.IsNullOrWhiteSpace(step.ShellCommand)
            && step.ShellCommand.Contains(SmartTestConsts.CORE_TESTS_PROJECT_REL, StringComparison.OrdinalIgnoreCase);
    }

    private static ExpandedVerifyStep? BuildAffectedPhysicsStep(HashSet<string> selectedDirs)
    {
        if (!selectedDirs.Overlaps(SmartTestConsts.PHYSICS_BEARING_DIRS))
        {
            return null;
        }

        if (selectedDirs.Contains(SmartTestConsts.PHYSICS_DIR_NAME)
            || selectedDirs.Contains(SmartTestConsts.ENVIRONMENT_PHYSICS_DIR_NAME))
        {
            return CreateCoreShardStep(
                PHYSICS_SHARD_LABEL,
                SmartTestConsts.ISOLATION_PHYSICS_FILTER,
                Enum_TestParallelPolicy.StrictSingleThread);
        }

        List<string> physicsDirs = selectedDirs
            .Where(d => SmartTestConsts.PHYSICS_BEARING_DIRS.Contains(d, StringComparer.OrdinalIgnoreCase))
            .OrderBy(d => d, StringComparer.OrdinalIgnoreCase)
            .ToList();
        string dirOr = string.Join('|', physicsDirs.Select(BuildDirFilter));
        string filter = physicsDirs.Count > 1
            ? $"({dirOr})&{SmartTestConsts.ISOLATION_PHYSICS_FILTER}"
            : $"{dirOr}&{SmartTestConsts.ISOLATION_PHYSICS_FILTER}";

        return CreateCoreShardStep(
            $"物理隔离 [{FormatDirSummary(physicsDirs)}]",
            filter,
            Enum_TestParallelPolicy.StrictSingleThread);
    }

    private static ExpandedVerifyStep? BuildAffectedLogicStep(
        List<string> nonServerDirs,
        bool hasEngineSourceOrContentChange)
    {
        List<string> clauses = nonServerDirs.Select(BuildDirFilter).ToList();
        if (hasEngineSourceOrContentChange)
        {
            clauses.Add(SmartTestConsts.ARCHITECTURE_TESTS_FILTER);
        }

        if (clauses.Count == 0)
        {
            return null;
        }

        string dirFilter = clauses.Count > 1 ? $"({string.Join('|', clauses)})" : clauses[0];
        string filter = $"{dirFilter}&{SmartTestConsts.ISOLATION_NOT_PHYSICS_FILTER}&{SmartTestConsts.ISOLATION_NOT_SERVER_FILTER}";
        string label = nonServerDirs.Count > 0
            ? $"受影响逻辑 [{FormatDirSummary(nonServerDirs)}]"
            : "架构约束 [ArchitectureTests]";

        return CreateCoreShardStep(label, filter, Enum_TestParallelPolicy.LogicFast);
    }

    private static (ExpandedVerifyStep Physics, ExpandedVerifyStep Logic) CreatePairedSteps(
        ExpandedVerifyStep physicsStep,
        ExpandedVerifyStep logicStep,
        int budgetCores)
    {
        int logicCores = Math.Max(1, budgetCores - ProcessPolicyConsts.PHYSICS_PAIR_DEDICATED_CORES);
        ExpandedVerifyStep pairedPhysics = CloneStepWithBatch(
            physicsStep,
            ProcessPolicyConsts.PARALLEL_BATCH_PHYSICS_AND_LOGIC,
            Enum_TestParallelPolicy.StrictSingleThread,
            ProcessPolicyConsts.PHYSICS_PAIR_DEDICATED_CORES,
            ProcessPolicyConsts.PHYSICS_PAIR_START_OFFSET);

        ExpandedVerifyStep pairedLogic = CloneStepWithBatch(
            logicStep,
            ProcessPolicyConsts.PARALLEL_BATCH_PHYSICS_AND_LOGIC,
            Enum_TestParallelPolicy.LogicFast,
            logicCores,
            ProcessPolicyConsts.LOGIC_PAIR_START_OFFSET);

        return (pairedPhysics, pairedLogic);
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

    private static Enum_TestParallelPolicy ResolvePolicyForDirs(IEnumerable<string> dirs)
    {
        List<string> dirList = dirs.ToList();
        if (dirList.Any(d => SmartTestConsts.SERVER_ISOLATION_BEARING_DIRS.Contains(d, StringComparer.OrdinalIgnoreCase)
            || string.Equals(d, SmartTestConsts.SERVER_DIR_NAME, StringComparison.OrdinalIgnoreCase)))
        {
            return Enum_TestParallelPolicy.ServerSafe;
        }

        if (dirList.Any(d => SmartTestConsts.PHYSICS_BEARING_DIRS.Contains(d, StringComparer.OrdinalIgnoreCase)))
        {
            return Enum_TestParallelPolicy.StrictSingleThread;
        }

        return Enum_TestParallelPolicy.LogicFast;
    }

    private static List<ExpandedVerifyStep> LabelFullShards(List<ExpandedVerifyStep> steps)
    {
        int total = steps.Count;
        List<ExpandedVerifyStep> labeled = new(total);
        for (int i = 0; i < total; i++)
        {
            ExpandedVerifyStep s = steps[i];
            string existingLabel = ExtractLabelFromDisplayCommand(s.DisplayCommand);
            labeled.Add(new ExpandedVerifyStep
            {
                DisplayCommand = $"智能测试 [全量分片 {i + 1}/{total} · {existingLabel}] dotnet test {SmartTestConsts.CORE_TESTS_PROJECT_REL} --no-build",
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

    private static ExpandedVerifyStep CreateCoreShardStep(
        string label,
        string filter,
        Enum_TestParallelPolicy parallelPolicy)
    {
        return new ExpandedVerifyStep
        {
            DisplayCommand = $"智能测试 [{label}] dotnet test {SmartTestConsts.CORE_TESTS_PROJECT_REL} --no-build",
            Executable = GitConsts.DOTNET_EXECUTABLE,
            Arguments = [SmartTestConsts.DOTNET_TEST_SUBCOMMAND, SmartTestConsts.CORE_TESTS_PROJECT_REL, "--no-build", "--filter", filter],
            ParallelPolicy = parallelPolicy
        };
    }

    private static string BuildDirFilter(string dir) =>
        $"FullyQualifiedName~{SmartTestConsts.CORE_TESTS_NAMESPACE_PREFIX}{dir}.";

    private static string BuildDirExcludeFilter(string dir) =>
        $"FullyQualifiedName!~{SmartTestConsts.CORE_TESTS_NAMESPACE_PREFIX}{dir}.";

    private static string FormatDirSummary(IReadOnlyList<string> dirs) =>
        dirs.Count <= 5 ? string.Join('/', dirs) : $"{string.Join('/', dirs.Take(4))} 等 {dirs.Count} 目录";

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
