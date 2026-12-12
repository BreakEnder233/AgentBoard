using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;

namespace AgentBoard.Tests;

public sealed class ParallelCoreAllocatorAndDynamicShardingTests : IDisposable
{
    private readonly string _tempDir;

    public ParallelCoreAllocatorAndDynamicShardingTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), $"agentboard-dynshard-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempDir);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempDir))
            {
                Directory.Delete(_tempDir, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录删除延迟。
        }
    }

    [Fact]
    public void ParallelCoreBudgetAllocator_AssignsDisjointCoresByWeightAndSplitsWavesWhenConstrained()
    {
        List<ParallelShardCandidate> candidates =
        [
            new(new ExpandedVerifyStep { DisplayCommand = "step-phys", ShellCommand = "test phys", ParallelPolicy = Enum_TestParallelPolicy.StrictSingleThread },
                ParallelGroup: "core-pool", MinCores: 2, MaxCores: 2),
            new(new ExpandedVerifyStep { DisplayCommand = "step-logic-a", ShellCommand = "test logic-a", ParallelPolicy = Enum_TestParallelPolicy.LogicFast },
                ParallelGroup: "core-pool", CoreWeight: 1, MinCores: 2),
            new(new ExpandedVerifyStep { DisplayCommand = "step-logic-b", ShellCommand = "test logic-b", ParallelPolicy = Enum_TestParallelPolicy.LogicFast },
                ParallelGroup: "core-pool", CoreWeight: 1, MinCores: 2),
            new(new ExpandedVerifyStep { DisplayCommand = "step-srv-1", ShellCommand = "test srv-1", ParallelPolicy = Enum_TestParallelPolicy.ServerSafe },
                ParallelGroup: "server-pool", CoreWeight: 1, MinCores: 2),
            new(new ExpandedVerifyStep { DisplayCommand = "step-srv-2", ShellCommand = "test srv-2", ParallelPolicy = Enum_TestParallelPolicy.ServerSafe },
                ParallelGroup: "server-pool", CoreWeight: 1, MinCores: 2)
        ];

        // 12 核预算下：core-pool (2 + 5 + 5) 与 server-pool (6 + 6) 互不重叠物理核。
        List<ExpandedVerifyStep> allocated12 = ParallelCoreBudgetAllocator.Allocate(candidates, budgetCores: 12);
        Assert.Equal(5, allocated12.Count);

        Assert.Equal("core-pool", allocated12[0].ParallelBatchId);
        Assert.Equal(2, allocated12[0].OverrideMaxCpuCores);
        Assert.Equal(0, allocated12[0].OverrideCoreStartOffset);

        Assert.Equal("core-pool", allocated12[1].ParallelBatchId);
        Assert.Equal(5, allocated12[1].OverrideMaxCpuCores);
        Assert.Equal(2, allocated12[1].OverrideCoreStartOffset);

        Assert.Equal("core-pool", allocated12[2].ParallelBatchId);
        Assert.Equal(5, allocated12[2].OverrideMaxCpuCores);
        Assert.Equal(7, allocated12[2].OverrideCoreStartOffset);

        Assert.Equal("server-pool", allocated12[3].ParallelBatchId);
        Assert.Equal(6, allocated12[3].OverrideMaxCpuCores);
        Assert.Equal(0, allocated12[3].OverrideCoreStartOffset);

        Assert.Equal("server-pool", allocated12[4].ParallelBatchId);
        Assert.Equal(6, allocated12[4].OverrideMaxCpuCores);
        Assert.Equal(6, allocated12[4].OverrideCoreStartOffset);

        // 4 核预算下：core-pool 三个最小 2 核放不下，自动切分为 波次1 (phys+logic-a 并发各2核) + logic-b (串行)。
        List<ExpandedVerifyStep> allocated4 = ParallelCoreBudgetAllocator.Allocate(candidates.Take(3).ToList(), budgetCores: 4);
        Assert.Equal(3, allocated4.Count);
        Assert.NotNull(allocated4[0].ParallelBatchId);
        Assert.Equal(allocated4[0].ParallelBatchId, allocated4[1].ParallelBatchId);
        Assert.Equal(2, allocated4[0].OverrideMaxCpuCores);
        Assert.Equal(0, allocated4[0].OverrideCoreStartOffset);
        Assert.Equal(2, allocated4[1].OverrideMaxCpuCores);
        Assert.Equal(2, allocated4[1].OverrideCoreStartOffset);
        Assert.Null(allocated4[2].ParallelBatchId);
    }

    [Fact]
    public void SuiteSharding_AutoParallelizeSerialGroupShards_ParallelizesIndependentServerProcesses()
    {
        SmartTestConfig smartTest = new()
        {
            SuiteSharding = new SuiteShardingConfig
            {
                AutoParallelizeSerialGroupShards = true,
                Runner = new SuiteRunnerConfig
                {
                    Executable = "dotnet",
                    ArgumentsTemplate = ["test", "Tests.csproj", "--no-build", "--filter", "{filter}"]
                },
                TestDiscovery = new SuiteTestDiscoveryConfig
                {
                    RequiredProjectPath = string.Empty
                },
                IsolationDimension = new IsolationDimensionConfig
                {
                    ExclusiveTagFilter = "Isolation=Physics",
                    NotExclusiveTagFilter = "Isolation!=Physics",
                    ExclusiveLabel = "Physics",
                    ExclusiveParallelGroup = "core-pool",
                    ExclusiveDedicatedCores = 2,
                    SerialGroupSuite = "Server"
                },
                LogicFullShards =
                [
                    new LogicShardConfig { Label = "Logic-A", Suites = ["Rpg"], ParallelGroup = "core-pool", CoreWeight = 1 },
                    new LogicShardConfig { Label = "Logic-B", CatchAll = true, ParallelGroup = "core-pool", CoreWeight = 2 }
                ],
                SerialGroupShards =
                [
                    new SerialShardConfig { Label = "Server-E2E", Filter = "FullyQualifiedName~Server.E2E", ParallelPolicy = Enum_TestParallelPolicy.ServerSafe },
                    new SerialShardConfig { Label = "Server-Other", Filter = "FullyQualifiedName~Server.Unit", ParallelPolicy = Enum_TestParallelPolicy.ServerSafe }
                ]
            }
        };

        List<ExpandedVerifyStep> steps = CoreTestShardPlanner.BuildFullShardedSteps(
            smartTest.SuiteSharding,
            prioritySuites: [],
            effectiveCpuCores: 12,
            totalLogicalProcessors: 16);

        Assert.Equal(5, steps.Count);
        Assert.Equal("core-pool", steps[0].ParallelBatchId);
        Assert.Equal("core-pool", steps[1].ParallelBatchId);
        Assert.Equal("core-pool", steps[2].ParallelBatchId);
        Assert.Equal(2, steps[0].OverrideMaxCpuCores);
        Assert.Equal(0, steps[0].OverrideCoreStartOffset);
        Assert.Equal(4, steps[1].OverrideMaxCpuCores);
        Assert.Equal(2, steps[1].OverrideCoreStartOffset);
        Assert.Equal(6, steps[2].OverrideMaxCpuCores);
        Assert.Equal(6, steps[2].OverrideCoreStartOffset);

        Assert.Equal("serial-group-parallel", steps[3].ParallelBatchId);
        Assert.Equal("serial-group-parallel", steps[4].ParallelBatchId);
        Assert.Equal(6, steps[3].OverrideMaxCpuCores);
        Assert.Equal(0, steps[3].OverrideCoreStartOffset);
        Assert.Equal(6, steps[4].OverrideMaxCpuCores);
        Assert.Equal(6, steps[4].OverrideCoreStartOffset);
    }

    [Fact]
    public void SmartTestStepExpander_MultipleParallelBatchRules_SupportsThreeStepsInOneBatch()
    {
        SmartTestConfig smartTest = new()
        {
            FallbackCommand = "dotnet test App.sln",
            ParallelBatchRules =
            [
                new ParallelBatchRuleConfig
                {
                    BatchId = "lint-and-guards",
                    CommandsContain = ["format --verify-no-changes", "arch-guard", "doc-lint"]
                }
            ]
        };

        List<ExpandedVerifyStep> expanded = SmartTestStepExpander.ExpandFromChangedPaths(
            ["dotnet build App.sln", "dotnet format --verify-no-changes", "pwsh tools/arch-guard.ps1", "npm run doc-lint", "@smart-test"],
            ["src/foo.cs"],
            smartTest,
            allTestDirs: [],
            TestAffinityConfig.Empty,
            workingDirectory: null,
            effectiveCpuCores: 8,
            totalLogicalProcessors: 16);

        Assert.Equal(5, expanded.Count);
        Assert.Null(expanded[0].ParallelBatchId);
        Assert.Equal("lint-and-guards", expanded[1].ParallelBatchId);
        Assert.Equal("lint-and-guards", expanded[2].ParallelBatchId);
        Assert.Equal("lint-and-guards", expanded[3].ParallelBatchId);
        Assert.Null(expanded[4].ParallelBatchId);
    }

    [Fact]
    public async Task DynamicTestShardPlanner_LptBalancesUnevenTestClassesAcrossShardsAndHandlesLongFilters()
    {
        // 创建模拟测试目录与 C# 测试类文件。
        string testsRoot = Path.Combine(_tempDir, "tests", "App.Tests");
        Directory.CreateDirectory(Path.Combine(testsRoot, "SlowSuite"));
        Directory.CreateDirectory(Path.Combine(testsRoot, "FastSuite"));
        File.WriteAllText(Path.Combine(testsRoot, "App.Tests.csproj"), "<Project />");

        File.WriteAllText(Path.Combine(testsRoot, "SlowSuite", "HeavyOneTests.cs"),
            "namespace App.Tests.SlowSuite;\npublic sealed class HeavyOneTests { }");
        File.WriteAllText(Path.Combine(testsRoot, "SlowSuite", "HeavyTwoTests.cs"),
            "namespace App.Tests.SlowSuite;\npublic sealed class HeavyTwoTests { }");

        for (int i = 1; i <= 40; i++)
        {
            string paddedLongName = $"VeryLongSyntheticTestClassNameNumber{i:D3}ForCommandLineGuardValidationTests";
            File.WriteAllText(Path.Combine(testsRoot, "FastSuite", $"{paddedLongName}.cs"),
                $"namespace App.Tests.FastSuite;\npublic sealed class {paddedLongName} {{ }}");
        }

        SmartTestConfig config = new()
        {
            SuiteSharding = new SuiteShardingConfig
            {
                Runner = new SuiteRunnerConfig
                {
                    Executable = "dotnet",
                    ArgumentsTemplate = ["test", "tests/App.Tests/App.Tests.csproj", "--no-build", "--filter", "{filter}"],
                    SuiteFilterTemplate = "FullyQualifiedName~App.Tests.{suite}.",
                    ClassFilterTemplate = "FullyQualifiedName~{className}"
                },
                TestDiscovery = new SuiteTestDiscoveryConfig
                {
                    TestRootPath = "tests/App.Tests",
                    RequiredProjectPath = "tests/App.Tests/App.Tests.csproj",
                    TestFileSuffix = "Tests.cs"
                }
            },
            DynamicSharding = new DynamicShardingConfig
            {
                Enabled = true,
                TargetShardCount = 2,
                MinCoresPerShard = 2,
                MinUnitsToShard = 4,
                ParallelGroup = "dynamic-logic"
            }
        };

        TestUnitDiscoveryService.InvalidateCache();
        IReadOnlyList<DiscoveredTestUnit> units = await TestUnitDiscoveryService.DiscoverUnitsAsync(
            _tempDir, config, processRunner: null, CancellationToken.None);
        Assert.Equal(42, units.Count);

        Dictionary<string, long> medians = new(StringComparer.OrdinalIgnoreCase)
        {
            ["App.Tests.SlowSuite.HeavyOneTests"] = 50_000,
            ["App.Tests.SlowSuite.HeavyTwoTests"] = 48_000
        };
        foreach (DiscoveredTestUnit u in units.Where(u => u.SuiteName == "FastSuite"))
        {
            medians[u.Key] = 500;
        }

        List<ExpandedVerifyStep> dynamicSteps = DynamicTestShardPlanner.BuildBalancedSteps(
            units,
            config.SuiteSharding,
            config.DynamicSharding,
            medians,
            budgetCores: 8);

        Assert.Equal(2, dynamicSteps.Count);
        Assert.Equal("dynamic-logic", dynamicSteps[0].ParallelBatchId);
        Assert.Equal("dynamic-logic", dynamicSteps[1].ParallelBatchId);
        Assert.Equal(4, dynamicSteps[0].OverrideMaxCpuCores);
        Assert.Equal(0, dynamicSteps[0].OverrideCoreStartOffset);
        Assert.Equal(4, dynamicSteps[1].OverrideMaxCpuCores);
        Assert.Equal(4, dynamicSteps[1].OverrideCoreStartOffset);

        // LPT 必然把 50s 和 48s 分别分入两个不同分片，而非挤在一个分片。
        string filter0 = dynamicSteps[0].Arguments![^1];
        string filter1 = dynamicSteps[1].Arguments![^1];
        bool heavySplit = (filter0.Contains("HeavyOneTests") && filter1.Contains("HeavyTwoTests")) ||
                          (filter1.Contains("HeavyOneTests") && filter0.Contains("HeavyTwoTests"));
        Assert.True(heavySplit, $"期望两个最慢测试类被 LPT 分配到不同分片；f0={filter0}；f1={filter1}");
    }
}
