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

    // 行为: AgentBoard/核预算>=6时Physics与纯逻辑核心分片3配对并跑，Server分片全串行；<6自动退化全串行
    [Fact]
    public void CoreShardPlanner_PairsPhysicsAndLogicAtBudgetGe6_AndDegradesSerialBelow6()
    {
        string[] dirs = ["Rpg", "Server", "Net", "Content", "Physics"];

        List<ExpandedVerifyStep> paired8 = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["Engine/src/GalaxyBox.Modding/Contracts/ItemDef.cs"],
            dirs, new Dictionary<string, string[]>(), null, forceFullSharded: true,
            effectiveCpuCoresOverride: 8, totalLogicalProcessorsOverride: 16);

        Assert.Equal(9, paired8.Count);
        Assert.Equal(ProcessPolicyConsts.PARALLEL_BATCH_PHYSICS_AND_LOGIC, paired8[0].ParallelBatchId);
        Assert.Equal(ProcessPolicyConsts.PARALLEL_BATCH_PHYSICS_AND_LOGIC, paired8[1].ParallelBatchId);
        Assert.Equal(Enum_TestParallelPolicy.StrictSingleThread, paired8[0].ParallelPolicy);
        Assert.Equal(0, paired8[0].OverrideCoreStartOffset);
        Assert.Equal(2, paired8[0].OverrideMaxCpuCores);
        Assert.Equal(Enum_TestParallelPolicy.LogicFast, paired8[1].ParallelPolicy);
        Assert.Equal(2, paired8[1].OverrideCoreStartOffset);
        Assert.Equal(6, paired8[1].OverrideMaxCpuCores);
        Assert.Contains("Isolation=Physics", paired8[0].Arguments![^1]);
        Assert.Contains("FullyQualifiedName!~GalaxyBox.Core.Tests.Server.", paired8[1].Arguments![^1]);
        Assert.All(paired8.Skip(4), s =>
        {
            Assert.Null(s.ParallelBatchId);
            Assert.Equal(Enum_TestParallelPolicy.ServerSafe, s.ParallelPolicy);
        });

        List<ExpandedVerifyStep> paired12 = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["Engine/src/GalaxyBox.Modding/Contracts/ItemDef.cs"],
            dirs, new Dictionary<string, string[]>(), null, forceFullSharded: true,
            effectiveCpuCoresOverride: 12, totalLogicalProcessorsOverride: 16);
        Assert.Equal(10, paired12[1].OverrideMaxCpuCores);

        List<ExpandedVerifyStep> serial4 = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["Engine/src/GalaxyBox.Modding/Contracts/ItemDef.cs"],
            dirs, new Dictionary<string, string[]>(), null, forceFullSharded: true,
            effectiveCpuCoresOverride: 4, totalLogicalProcessorsOverride: 16);
        Assert.Equal(9, serial4.Count);
        Assert.All(serial4, s => Assert.Null(s.ParallelBatchId));
    }

    // 行为: AgentBoard/受影响范围同时含Physics与Server时拆出Isolation=Physics并配对非Server逻辑分片
    [Fact]
    public void CoreShardPlanner_AffectedPhysicsWithServer_SplitsAndPairsAtBudgetGe6()
    {
        string[] dirs = ["Rpg", "Server", "Net", "Content", "Physics"];
        List<ExpandedVerifyStep> physicsAffected = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["Engine/src/GalaxyBox.Physics/Body.cs"],
            dirs, new Dictionary<string, string[]>(), null, forceFullSharded: false,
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
        TestAffinityConfig affinity = SmartTestScopeClassifier.LoadAffinityConfig(repoRoot);
        HashSet<string> knownDirs = SmartTestScopeClassifier.DiscoverCoreTestDirectories(repoRoot);

        List<ExpandedVerifyStep> steps = SmartTestStepExpander.BuildStepsForChangedPaths(
            [$"Engine/src/GalaxyBox.Server.Hosting/{subDir}/DomainService.cs"],
            knownDirs, affinity.CoreSubdirAliases, repoRoot, forceFullSharded: false,
            affinity.ServerHostingSubdirAliases, effectiveCpuCoresOverride: 8, totalLogicalProcessorsOverride: 16);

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
        TestAffinityConfig affinity = SmartTestScopeClassifier.LoadAffinityConfig(repoRoot);
        HashSet<string> knownDirs = SmartTestScopeClassifier.DiscoverCoreTestDirectories(repoRoot);

        Assert.True(affinity.ServerHostingSubdirAliases.ContainsKey("Audio"));
        Assert.True(affinity.ServerHostingSubdirAliases.ContainsKey("Persistence"));

        List<ExpandedVerifyStep> audioSteps = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["Engine/src/GalaxyBox.Server.Hosting/Audio/ServerAudioBroadcaster.cs"],
            knownDirs, affinity.CoreSubdirAliases, repoRoot, forceFullSharded: false,
            affinity.ServerHostingSubdirAliases, effectiveCpuCoresOverride: 8, totalLogicalProcessorsOverride: 16);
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
                [fallbackPath], knownDirs, affinity.CoreSubdirAliases, repoRoot, forceFullSharded: false,
                affinity.ServerHostingSubdirAliases, effectiveCpuCoresOverride: 8, totalLogicalProcessorsOverride: 16);
            Assert.Equal(9, full.Count);
        }
    }

    private static string FindRepoRoot()
    {
        DirectoryInfo? dir = new(AppContext.BaseDirectory);
        while (dir is not null)
        {
            if (File.Exists(Path.Combine(dir.FullName, "Tools", "Testing", "TestAffinity.json")))
            {
                return dir.FullName;
            }
            dir = dir.Parent;
        }

        throw new DirectoryNotFoundException("找不到包含 Tools/Testing/TestAffinity.json 的工作区根目录。");
    }
}
