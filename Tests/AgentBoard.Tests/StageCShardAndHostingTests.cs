using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;

namespace AgentBoard.Tests;

public sealed class StageCShardAndHostingTests
{
    private static readonly IReadOnlyList<CpuCoreInfo> Amd8Core16Thread = Enumerable.Range(0, 8)
        .Select(p => new CpuCoreInfo(0, p, [p * 2, (p * 2) + 1]))
        .ToList();

    // 行为: AgentBoard/xUnit并发线程策略按StrictSingleThread、ServerSafe与LogicFast分档解析并应用无重叠物理核覆盖
    [Fact]
    public void ProcessPolicy_ResolvesParallelThreadsByPolicyAndDisjointCoreOverrides()
    {
        Assert.Equal(1, ProcessExecutionPolicyHelper.ResolveXunitMaxParallelThreads(8, 16, Enum_TestParallelPolicy.StrictSingleThread, Amd8Core16Thread));
        Assert.Equal(1, ProcessExecutionPolicyHelper.ResolveXunitMaxParallelThreads(0, 16, Enum_TestParallelPolicy.StrictSingleThread, Amd8Core16Thread));

        Assert.Equal(4, ProcessExecutionPolicyHelper.ResolveXunitMaxParallelThreads(8, 16, Enum_TestParallelPolicy.ServerSafe, Amd8Core16Thread));
        Assert.Equal(4, ProcessExecutionPolicyHelper.ResolveXunitMaxParallelThreads(0, 16, Enum_TestParallelPolicy.ServerSafe, Amd8Core16Thread));

        Assert.Equal(6, ProcessExecutionPolicyHelper.ResolveXunitMaxParallelThreads(6, 16, Enum_TestParallelPolicy.LogicFast, Amd8Core16Thread));
        Assert.Equal(0, ProcessExecutionPolicyHelper.ResolveXunitMaxParallelThreads(0, 16, Enum_TestParallelPolicy.LogicFast, Amd8Core16Thread));

        BoardProjectConfig cfg = new() { TestMaxCpuCores = 8 };
        ProcessExecutionOptions physOpt = ProcessExecutionPolicyHelper.BuildTestExecutionOptions(
            cfg, 8, Enum_TestParallelPolicy.StrictSingleThread, overrideMaxCpuCores: 2, overrideCoreStartOffset: 0);
        ProcessExecutionOptions logicOpt = ProcessExecutionPolicyHelper.BuildTestExecutionOptions(
            cfg, 8, Enum_TestParallelPolicy.LogicFast, overrideMaxCpuCores: 6, overrideCoreStartOffset: 2);

        nint physMask = ProcessExecutionPolicyHelper.ResolveAffinityMask(physOpt, 16, Amd8Core16Thread);
        nint logicMask = ProcessExecutionPolicyHelper.ResolveAffinityMask(logicOpt, 16, Amd8Core16Thread);
        Assert.Equal((nint)0x0005, physMask);
        Assert.Equal((nint)0x5550, logicMask);
        Assert.Equal(0, (long)(physMask & logicMask));

        IReadOnlyList<string> physArgs = ProcessExecutionPolicyHelper.ApplyCommandPoliciesToArguments(
            "dotnet", ["test", "Test.csproj", "--no-build"], physOpt, 16, Amd8Core16Thread);
        IReadOnlyList<string> logicArgs = ProcessExecutionPolicyHelper.ApplyCommandPoliciesToArguments(
            "dotnet", ["test", "Test.csproj", "--no-build"], logicOpt, 16, Amd8Core16Thread);
        Assert.Contains("xUnit.MaxParallelThreads=1", physArgs);
        Assert.Contains("xUnit.MaxParallelThreads=6", logicArgs);
    }

    private static SmartTestConfig LoadSampleSmartTestConfig()
    {
        string path = Path.Combine(AppContext.BaseDirectory, "TestData", "SampleGalaxyBoxSmartTest.json");
        JsonSerializerOptions options = new()
        {
            PropertyNameCaseInsensitive = true,
            Converters = { new JsonStringEnumConverter() }
        };
        return JsonSerializer.Deserialize<SmartTestConfig>(File.ReadAllText(path), options)!;
    }

    // 行为: AgentBoard/默认开启多核广义并跑时，核预算>=6自动把独占分片与Logic核心分片配对并跑且ServerSafe分片按波次并跑；<6自动退化全串行
    [Fact]
    public void CoreShardPlanner_PairsPhysicsAndLogicAtBudgetGe6_AndDegradesSerialBelow6()
    {
        string[] dirs = ["Rpg", "Server", "Net", "Content", "Physics"];
        SmartTestConfig smartTest = LoadSampleSmartTestConfig();

        List<ExpandedVerifyStep> paired8 = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["Engine/src/GalaxyBox.Modding/Contracts/ItemDef.cs"],
            smartTest,
            dirs, TestAffinityConfig.Empty, null, forceFullSharded: true,
            effectiveCpuCoresOverride: 8, totalLogicalProcessorsOverride: 16);

        Assert.Equal(9, paired8.Count);
        Assert.All(paired8.Take(4), s =>
        {
            Assert.Equal(ProcessPolicyConsts.PARALLEL_BATCH_PHYSICS_AND_LOGIC, s.ParallelBatchId);
            Assert.Equal(2, s.OverrideMaxCpuCores);
        });
        Assert.Equal(Enum_TestParallelPolicy.StrictSingleThread, paired8[0].ParallelPolicy);
        Assert.Equal(0, paired8[0].OverrideCoreStartOffset);
        Assert.Equal(Enum_TestParallelPolicy.LogicFast, paired8[1].ParallelPolicy);
        Assert.Equal(2, paired8[1].OverrideCoreStartOffset);
        Assert.Equal(8, paired8.Take(4).Sum(s => s.OverrideMaxCpuCores ?? 0));
        Assert.Contains("Isolation=Physics", paired8[0].Arguments![^1]);
        Assert.Contains("FullyQualifiedName!~GalaxyBox.Core.Tests.Server.", paired8[1].Arguments![^1]);

        Assert.All(paired8.Skip(4).Take(4), s =>
        {
            Assert.False(string.IsNullOrWhiteSpace(s.ParallelBatchId));
            Assert.StartsWith("serial-group-parallel", s.ParallelBatchId!, StringComparison.Ordinal);
            Assert.Equal(Enum_TestParallelPolicy.ServerSafe, s.ParallelPolicy);
            Assert.Equal(2, s.OverrideMaxCpuCores);
        });
        Assert.Equal(8, paired8.Skip(4).Take(4).Sum(s => s.OverrideMaxCpuCores ?? 0));
        Assert.Null(paired8[8].ParallelBatchId);
        Assert.Equal(Enum_TestParallelPolicy.ServerSafe, paired8[8].ParallelPolicy);

        List<ExpandedVerifyStep> paired12 = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["Engine/src/GalaxyBox.Modding/Contracts/ItemDef.cs"],
            smartTest,
            dirs, TestAffinityConfig.Empty, null, forceFullSharded: true,
            effectiveCpuCoresOverride: 12, totalLogicalProcessorsOverride: 16);
        Assert.Equal(9, paired12.Count);
        Assert.All(paired12.Take(4), s => Assert.Equal(ProcessPolicyConsts.PARALLEL_BATCH_PHYSICS_AND_LOGIC, s.ParallelBatchId));
        Assert.Equal(12, paired12.Take(4).Sum(s => s.OverrideMaxCpuCores ?? 0));
        Assert.All(paired12.Skip(4), s =>
        {
            Assert.StartsWith("serial-group-parallel", s.ParallelBatchId!, StringComparison.Ordinal);
            Assert.Equal(Enum_TestParallelPolicy.ServerSafe, s.ParallelPolicy);
        });
        Assert.Equal(12, paired12.Skip(4).Sum(s => s.OverrideMaxCpuCores ?? 0));

        List<ExpandedVerifyStep> serial4 = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["Engine/src/GalaxyBox.Modding/Contracts/ItemDef.cs"],
            smartTest,
            dirs, TestAffinityConfig.Empty, null, forceFullSharded: true,
            effectiveCpuCoresOverride: 4, totalLogicalProcessorsOverride: 16);
        Assert.Equal(9, serial4.Count);
        Assert.All(serial4, s => Assert.Null(s.ParallelBatchId));
    }

    // 行为: 显式关闭 AutoParallelizeLogicFullShards 与 AutoParallelizeSerialGroupShards 时回退为仅独占+首配对并跑且 Server 分片全串行
    [Fact]
    public void CoreShardPlanner_ExplicitSerialOptOut_RestoresLegacySinglePairAndSerialServer()
    {
        string[] dirs = ["Rpg", "Server", "Net", "Content", "Physics"];
        SmartTestConfig smartTest = LoadSampleSmartTestConfig();
        smartTest.SuiteSharding!.AutoParallelizeLogicFullShards = false;
        smartTest.SuiteSharding!.AutoParallelizeSerialGroupShards = false;

        List<ExpandedVerifyStep> paired8 = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["Engine/src/GalaxyBox.Modding/Contracts/ItemDef.cs"],
            smartTest,
            dirs, TestAffinityConfig.Empty, null, forceFullSharded: true,
            effectiveCpuCoresOverride: 8, totalLogicalProcessorsOverride: 16);

        Assert.Equal(9, paired8.Count);
        Assert.Equal(ProcessPolicyConsts.PARALLEL_BATCH_PHYSICS_AND_LOGIC, paired8[0].ParallelBatchId);
        Assert.Equal(ProcessPolicyConsts.PARALLEL_BATCH_PHYSICS_AND_LOGIC, paired8[1].ParallelBatchId);
        Assert.Equal(2, paired8[0].OverrideMaxCpuCores);
        Assert.Equal(6, paired8[1].OverrideMaxCpuCores);
        Assert.Null(paired8[2].ParallelBatchId);
        Assert.Null(paired8[3].ParallelBatchId);
        Assert.All(paired8.Skip(4), s =>
        {
            Assert.Null(s.ParallelBatchId);
            Assert.Equal(Enum_TestParallelPolicy.ServerSafe, s.ParallelPolicy);
        });
    }

    // 行为: AgentBoard/受影响范围同时含Physics与Server时拆出Isolation=Physics并配对非Server逻辑分片
    [Fact]
    public void CoreShardPlanner_AffectedPhysicsWithServer_SplitsAndPairsAtBudgetGe6()
    {
        string[] dirs = ["Rpg", "Server", "Net", "Content", "Physics"];
        List<ExpandedVerifyStep> physicsAffected = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["Engine/src/GalaxyBox.Physics/Body.cs"],
            LoadSampleSmartTestConfig(),
            dirs, TestAffinityConfig.Empty, null, forceFullSharded: false,
            effectiveCpuCoresOverride: 8, totalLogicalProcessorsOverride: 16);

        Assert.Equal(7, physicsAffected.Count);
        Assert.Equal(ProcessPolicyConsts.PARALLEL_BATCH_PHYSICS_AND_LOGIC, physicsAffected[0].ParallelBatchId);
        Assert.Equal(ProcessPolicyConsts.PARALLEL_BATCH_PHYSICS_AND_LOGIC, physicsAffected[1].ParallelBatchId);
        Assert.Equal(5, physicsAffected.Count(s => s.ParallelPolicy == Enum_TestParallelPolicy.ServerSafe));
    }

    // 行为: AgentBoard/Server_Hosting全部10个强边界子域目录均精准映射到对应测试目录与Server分片不回退全量
    [Theory]
    [InlineData("Audio", "Audio")]
    [InlineData("Editor", "Editor")]
    [InlineData("Husbandry", "Husbandry")]
    [InlineData("Mods", "Modding")]
    [InlineData("Persistence", "Saves")]
    [InlineData("PostProcess", "PostProcess")]
    [InlineData("Research", "Research")]
    [InlineData("Rpg", "Rpg")]
    [InlineData("Spatial", "Spatial")]
    [InlineData("Trees", "Trees")]
    public void ServerHostingSubdirAliases_AllTenStrongBoundarySubdirsMapWithoutFallback(string subDir, string expectedTestDir)
    {
        string repoRoot = FindRepoRoot();
        SmartTestConfig smartTest = LoadSampleSmartTestConfig();
        TestAffinityConfig affinity = SmartTestScopeClassifier.LoadAffinityConfig(repoRoot, smartTest.SuiteSharding!.AffinityFilePath);
        HashSet<string> knownDirs = SmartTestScopeClassifier.DiscoverTestDirectories(repoRoot, smartTest.SuiteSharding.TestDiscovery);

        List<ExpandedVerifyStep> steps = SmartTestStepExpander.BuildStepsForChangedPaths(
            [$"Engine/src/GalaxyBox.Server.Hosting/{subDir}/DomainService.cs"],
            smartTest,
            knownDirs, affinity, repoRoot, forceFullSharded: false,
            effectiveCpuCoresOverride: 8, totalLogicalProcessorsOverride: 16);

        Assert.True(steps.Count < 9);
        Assert.Contains(steps, s => s.Arguments![^1].Contains($"GalaxyBox.Core.Tests.{expectedTestDir}."));
        Assert.DoesNotContain(steps, s => s.Arguments![^1].Contains("GalaxyBox.Core.Tests.Localization."));
        Assert.Equal(5, steps.Count(s => s.ParallelPolicy == Enum_TestParallelPolicy.ServerSafe));
    }

    // 行为: AgentBoard/Tools_TestAffinity配置支持Server.Hosting强边界子域定向映射并让核心底座变更安全回退全量
    [Fact]
    public void ServerHostingSubdirAliases_MatchesRealTestAffinityAndFallsBackForCoreHostingDirs()
    {
        string repoRoot = FindRepoRoot();
        SmartTestConfig smartTest = LoadSampleSmartTestConfig();
        TestAffinityConfig affinity = SmartTestScopeClassifier.LoadAffinityConfig(repoRoot, smartTest.SuiteSharding!.AffinityFilePath);
        HashSet<string> knownDirs = SmartTestScopeClassifier.DiscoverTestDirectories(repoRoot, smartTest.SuiteSharding.TestDiscovery);

        Assert.True(affinity.GetSection("serverHostingSubdirAliases").ContainsKey("Audio"));
        Assert.True(affinity.GetSection("serverHostingSubdirAliases").ContainsKey("Persistence"));

        List<ExpandedVerifyStep> audioSteps = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["Engine/src/GalaxyBox.Server.Hosting/Audio/ServerAudioBroadcaster.cs"],
            smartTest,
            knownDirs, affinity, repoRoot, forceFullSharded: false,
            effectiveCpuCoresOverride: 8, totalLogicalProcessorsOverride: 16);
        Assert.True(audioSteps.Count < 9);
        Assert.Contains(audioSteps, s => s.Arguments![^1].Contains("GalaxyBox.Core.Tests.Audio."));
        Assert.DoesNotContain(audioSteps, s => s.Arguments![^1].Contains("GalaxyBox.Core.Tests.Generation."));
        Assert.Equal(5, audioSteps.Count(s => s.ParallelPolicy == Enum_TestParallelPolicy.ServerSafe));

        foreach (string fallbackPath in new[]
        {
            "Engine/src/GalaxyBox.Server.Hosting/Hosting/ServerHost.cs",
            "Engine/src/GalaxyBox.Server.Hosting/Configuration/ServerConfig.cs",
            "Engine/src/GalaxyBox.Server.Hosting/ServerComponent/TickCoordinator.cs",
            "Engine/src/GalaxyBox.Server.Hosting/RootBootstrap.cs",
            "Engine/src/GalaxyBox.Server.Hosting/UnknownFutureDomain/Service.cs"
        })
        {
            List<ExpandedVerifyStep> full = SmartTestStepExpander.BuildStepsForChangedPaths(
                [fallbackPath], smartTest, knownDirs, affinity, repoRoot, forceFullSharded: false,
                effectiveCpuCoresOverride: 8, totalLogicalProcessorsOverride: 16);
            Assert.Equal(9, full.Count);
        }
    }

    private static readonly Lazy<string> SampleRepoRoot = new(CreateSelfContainedSampleRepoRoot);

    private static string FindRepoRoot() => SampleRepoRoot.Value;

    private static string CreateSelfContainedSampleRepoRoot()
    {
        string sampleJsonPath = Path.Combine(AppContext.BaseDirectory, "TestData", "SampleTestAffinity.json");
        if (!File.Exists(sampleJsonPath))
        {
            throw new FileNotFoundException($"找不到测试样例配置文件：{sampleJsonPath}");
        }

        string tempRepo = Path.Combine(Path.GetTempPath(), $"agentboard-affinity-sample-{Guid.NewGuid():N}");
        string toolsTestingDir = Path.Combine(tempRepo, "Tools", "Testing");
        Directory.CreateDirectory(toolsTestingDir);
        File.Copy(sampleJsonPath, Path.Combine(toolsTestingDir, "TestAffinity.json"), overwrite: true);

        string coreTestsDir = Path.Combine(tempRepo, "Engine", "tests", "GalaxyBox.Core.Tests");
        Directory.CreateDirectory(coreTestsDir);
        File.WriteAllText(Path.Combine(coreTestsDir, "GalaxyBox.Core.Tests.csproj"), "<Project />");
        foreach (string testDir in new[]
        {
            "Audio", "Editor", "Husbandry", "Modding", "Content", "Saves", "PostProcess",
            "Research", "Rpg", "Spatial", "Trees", "Server", "Localization", "Generation"
        })
        {
            string subPath = Path.Combine(coreTestsDir, testDir);
            Directory.CreateDirectory(subPath);
            File.WriteAllText(Path.Combine(subPath, $"{testDir}SampleTests.cs"), "// sample");
        }

        return tempRepo;
    }
}
