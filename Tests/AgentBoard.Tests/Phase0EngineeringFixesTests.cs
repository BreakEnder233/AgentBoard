using System.Collections.Concurrent;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Engine;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class Phase0EngineeringFixesTests : IDisposable
{
    private readonly string _tempDir;
    private readonly ProcessRunner _realProcessRunner = new();

    public Phase0EngineeringFixesTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), $"agentboard-phase0-{Guid.NewGuid():N}");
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
            // 忽略临时文件句柄释放延迟。
        }
    }

    // 行为: AgentBoard/动态分片仅排除SerialGroupSuite而保留SerialBearingSuites中的非串行逻辑用例，且同时发现根目录测试类
    [Fact]
    public async Task DynamicTestShardPlanner_PreservesSerialBearingSuitesAndRootTests_AndSubtractsDedicatedCores()
    {
        string repoDir = Path.Combine(_tempDir, "dyn-repo");
        string testsRoot = Path.Combine(repoDir, "Engine", "tests", "Demo.Core.Tests");
        Directory.CreateDirectory(Path.Combine(testsRoot, "Net"));
        Directory.CreateDirectory(Path.Combine(testsRoot, "Content"));
        Directory.CreateDirectory(Path.Combine(testsRoot, "Server"));
        Directory.CreateDirectory(Path.Combine(testsRoot, "Physics"));
        File.WriteAllText(Path.Combine(testsRoot, "Demo.Core.Tests.csproj"), "<Project />");

        File.WriteAllText(Path.Combine(testsRoot, "ArchitectureTests.cs"),
            "namespace Demo.Core.Tests;\npublic sealed class ArchitectureTests { }");
        File.WriteAllText(Path.Combine(testsRoot, "Net", "ProtocolTests.cs"),
            "namespace Demo.Core.Tests.Net;\npublic sealed class ProtocolTests { }");
        File.WriteAllText(Path.Combine(testsRoot, "Content", "CatalogTests.cs"),
            "namespace Demo.Core.Tests.Content;\npublic sealed class CatalogTests { }");
        File.WriteAllText(Path.Combine(testsRoot, "Server", "ServerHostTests.cs"),
            "namespace Demo.Core.Tests.Server;\npublic sealed class ServerHostTests { }");
        File.WriteAllText(Path.Combine(testsRoot, "Physics", "PhysicsBodyTests.cs"),
            "namespace Demo.Core.Tests.Physics;\npublic sealed class PhysicsBodyTests { }");

        SmartTestConfig smartTest = new()
        {
            SuiteSharding = new SuiteShardingConfig
            {
                ParallelPairBatchId = "physics-and-logic",
                ExclusivePairDedicatedCores = 6,
                MinCoresForParallelPair = 6,
                Runner = new SuiteRunnerConfig
                {
                    Executable = "dotnet",
                    ArgumentsTemplate = ["test", "Engine/tests/Demo.Core.Tests/Demo.Core.Tests.csproj", "--no-build", "--filter", "{filter}"],
                    SuiteFilterTemplate = "FullyQualifiedName~Demo.Core.Tests.{suite}.",
                    ClassFilterTemplate = "FullyQualifiedName~{className}"
                },
                TestDiscovery = new SuiteTestDiscoveryConfig
                {
                    TestRootPath = "Engine/tests/Demo.Core.Tests",
                    RequiredProjectPath = "Engine/tests/Demo.Core.Tests/Demo.Core.Tests.csproj",
                    TestFileSuffix = "Tests.cs"
                },
                IsolationDimension = new IsolationDimensionConfig
                {
                    ExclusiveTagFilter = "Isolation=Physics",
                    NotExclusiveTagFilter = "Isolation!=Physics",
                    ExclusiveLabel = "Physics",
                    ExclusiveDedicatedCores = 6,
                    SerialGroupSuite = "Server",
                    NotSerialTagFilter = "Isolation!=Server",
                    SerialBearingSuites = ["Server", "Net", "Content"]
                },
                SerialGroupShards =
                [
                    new SerialShardConfig { Label = "Server-All", Filter = "FullyQualifiedName~Demo.Core.Tests.Server.|Isolation=Server", ParallelPolicy = Enum_TestParallelPolicy.ServerSafe }
                ]
            },
            DynamicSharding = new DynamicShardingConfig
            {
                Enabled = true,
                MinCoresPerShard = 2,
                MinUnitsToShard = 2,
                MaxShards = 4,
                ParallelGroup = "physics-and-logic"
            }
        };

        TestUnitDiscoveryService.InvalidateCache();
        IReadOnlyList<DiscoveredTestUnit> units = await TestUnitDiscoveryService.DiscoverUnitsAsync(
            repoDir, smartTest, processRunner: null, CancellationToken.None);

        Assert.Contains(units, u => u.Key == "Demo.Core.Tests.ArchitectureTests" && string.IsNullOrEmpty(u.SuiteName));
        Assert.Equal(5, units.Count);

        Dictionary<string, long> medians = new(StringComparer.OrdinalIgnoreCase)
        {
            ["Demo.Core.Tests.ArchitectureTests"] = 2_000,
            ["Demo.Core.Tests.Net.ProtocolTests"] = 5_000,
            ["Demo.Core.Tests.Content.CatalogTests"] = 4_000,
            ["Demo.Core.Tests.Physics.PhysicsBodyTests"] = 3_000
        };

        List<ExpandedVerifyStep> steps = DynamicTestShardPlanner.BuildBalancedSteps(
            units, smartTest.SuiteSharding, smartTest.DynamicSharding, medians, budgetCores: 12);

        List<ExpandedVerifyStep> logicSteps = steps.Where(s => s.ParallelPolicy == Enum_TestParallelPolicy.LogicFast).ToList();
        // 12 核减去 Physics 预留 6 核 -> 逻辑池剩 6 核 / MinCoresPerShard(2) = 最多 3 个逻辑分片，全部留在第一并行波次不串行溢出
        Assert.InRange(logicSteps.Count, 1, 3);
        Assert.All(logicSteps, s => Assert.Equal("physics-and-logic", s.ParallelBatchId));

        string allLogicFilters = string.Join(" || ", logicSteps.Select(s => s.Arguments![^1]));
        Assert.Contains("Demo.Core.Tests.ArchitectureTests", allLogicFilters);
        Assert.Contains("Demo.Core.Tests.Net.ProtocolTests", allLogicFilters);
        Assert.Contains("Demo.Core.Tests.Content.CatalogTests", allLogicFilters);
        Assert.DoesNotContain("Demo.Core.Tests.Server.ServerHostTests", allLogicFilters);
        Assert.All(logicSteps, s => Assert.Contains("Isolation!=Server", s.Arguments![^1]));
    }

    // 行为: AgentBoard/全量测试用例数相对历史基线骤降超过10%时触发熔断拦截并禁止写入VerifiedTrees与污染基线
    [Fact]
    public async Task TestExecutionQueue_CoverageDropCircuitBreaker_TripsOnFullDropAndIgnoresFilteredOrTargetedRuns()
    {
        string dbPath = Path.Combine(_tempDir, "breaker.db");
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTestQueueStateRepository stateRepo = new(dbPath);
        stateRepo.Initialize();
        SqliteTaskTimelineRepository timelineRepo = new(dbPath);

        BoardProjectConfig config = new()
        {
            RepositoryName = "BreakerRepo",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            MaxConcurrency = 20,
            MaxConcurrentTestRuns = 1,
            VerifyCommands = ["dotnet test App.sln --no-build"],
            VerifyPresets = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase)
            {
                ["full"] = ["dotnet test App.sln --no-build"],
                ["affected"] = ["dotnet test App.sln --no-build --filter AffectedSuite"],
                ["smoke"] = ["dotnet test App.sln --no-build --filter Smoke"],
                ["vitest-full"] = ["npx vitest run"]
            }
        };

        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(taskRepo, config, notifier);
        TestProfilerService profiler = new(stateRepo);
        TrxEmittingRunner runner = new();
        TestExecutionQueueService queue = new(
            board, runner, notifier, NullLogger<TestExecutionQueueService>.Instance,
            timelineRepo, stateRepo, testProfiler: profiler);

        TaskItem task1 = CreateBoundRunningTask(board, "全量基线1", _tempDir);
        runner.CasesToEmit = 25;
        TestRunRecord baselineRun = (await queue.WaitForCompletionAsync(queue.EnqueueTaskTestRun(task1.Id).RunId, CancellationToken.None))!;
        Assert.Equal(Enum_TestRunStatus.Succeeded, baselineRun.Status);
        Assert.Equal(25, profiler.GetFullSuiteBaselineCases());

        // 受影响增量预设即使只跑 4 条用例也不得误触全量骤降熔断
        TaskItem taskAff = CreateBoundRunningTask(board, "增量预设单", _tempDir);
        runner.CasesToEmit = 4;
        TestRunRecord affRun = (await queue.WaitForCompletionAsync(queue.EnqueueTaskTestRun(taskAff.Id, verifyPreset: "affected").RunId, CancellationToken.None))!;
        Assert.Equal(Enum_TestRunStatus.Succeeded, affRun.Status);

        // 定向过滤运行即使只跑 2 条用例也不得误触熔断
        TaskItem taskFilt = CreateBoundRunningTask(board, "定向过滤单", _tempDir);
        runner.CasesToEmit = 2;
        TestRunRecord filtRun = (await queue.WaitForCompletionAsync(queue.EnqueueTaskTestRun(taskFilt.Id, filter: "FooTests").RunId, CancellationToken.None))!;
        Assert.Equal(Enum_TestRunStatus.Succeeded, filtRun.Status);

        // 部分预设（如 smoke）与非报告采集型命令（如 vitest）即使只跑极少/0条用例也不得误触全量骤降熔断
        TaskItem taskSmoke = CreateBoundRunningTask(board, "部分预设smoke", _tempDir);
        runner.CasesToEmit = 3;
        TestRunRecord smokeRun = (await queue.WaitForCompletionAsync(queue.EnqueueTaskTestRun(taskSmoke.Id, verifyPreset: "smoke").RunId, CancellationToken.None))!;
        Assert.Equal(Enum_TestRunStatus.Succeeded, smokeRun.Status);

        TaskItem taskVitest = CreateBoundRunningTask(board, "非TRX命令单", _tempDir);
        runner.CasesToEmit = 0;
        TestRunRecord vitestRun = (await queue.WaitForCompletionAsync(queue.EnqueueTaskTestRun(taskVitest.Id, verifyPreset: "vitest-full").RunId, CancellationToken.None))!;
        Assert.Equal(Enum_TestRunStatus.Succeeded, vitestRun.Status);

        // 全量预设突降至 10 条（< 25 * 0.90）且无删测提交 -> 必须触发熔断失败，禁止缓存 VerifiedTree 且不污染基线
        TaskItem taskDrop = CreateBoundRunningTask(board, "全量漏跑单", _tempDir);
        runner.CasesToEmit = 10;
        TestRunRecord dropRun = (await queue.WaitForCompletionAsync(queue.EnqueueTaskTestRun(taskDrop.Id).RunId, CancellationToken.None))!;
        Assert.Equal(Enum_TestRunStatus.Failed, dropRun.Status);
        Assert.Contains("COVERAGE_DROP_CIRCUIT_BREAKER", dropRun.ErrorMessage);
        Assert.Contains(dropRun.Diagnostics, d => d.Code == "COVERAGE_DROP_CIRCUIT_BREAKER");
        Assert.False(queue.TryGetVerifiedTreeRecord(taskDrop.Id, "default", out _));
        Assert.Equal(25, profiler.GetFullSuiteBaselineCases());

        // 连续 3 次在 "full" 预设下骤降至 20 条（>=20 条门槛）且触发熔断：
        // 即使 VerifyPreset=="full"，也不得通过历史兼容规则污染基线中位数（始终保持 25）。
        runner.CasesToEmit = 100;
        TaskItem taskFull100 = CreateBoundRunningTask(board, "全量基线100", _tempDir);
        TestRunRecord full100 = (await queue.WaitForCompletionAsync(queue.EnqueueTaskTestRun(taskFull100.Id, verifyPreset: "full").RunId, CancellationToken.None))!;
        Assert.Equal(Enum_TestRunStatus.Succeeded, full100.Status);
        long medianBeforeDrops = profiler.GetFullSuiteBaselineCases()!.Value;
        Assert.True(medianBeforeDrops >= 25);

        runner.CasesToEmit = 20;
        for (int i = 0; i < 3; i++)
        {
            TaskItem poisonedFullTask = CreateBoundRunningTask(board, $"全量full熔断-{i}", _tempDir);
            TestRunRecord poisonedRun = (await queue.WaitForCompletionAsync(
                queue.EnqueueTaskTestRun(poisonedFullTask.Id, verifyPreset: "full").RunId,
                CancellationToken.None))!;
            Assert.Equal(Enum_TestRunStatus.Failed, poisonedRun.Status);
            Assert.True(poisonedRun.Profile?.ExcludedFromBaseline ?? false);
        }
        Assert.Equal(medianBeforeDrops, profiler.GetFullSuiteBaselineCases());
    }

    // 行为: AgentBoard/预设支配关系允许full覆盖default与affected而阻止affected反向跳过default，支持显式VerifyPresetCovers
    [Fact]
    public async Task VerifyPresetDominance_CoversSubsetPresets_AndBlocksWeakerPresets()
    {
        string dbPath = Path.Combine(_tempDir, "dominance.db");
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTestQueueStateRepository stateRepo = new(dbPath);
        stateRepo.Initialize();

        BoardProjectConfig config = new()
        {
            RepositoryName = "DominanceRepo",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            DefaultTestTarget = "App.sln",
            VerifyCommands = ["dotnet build App.sln", "@smart-dotnet-test", "pwsh RunTestGuard.ps1"],
            VerifyPresets = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase)
            {
                ["full"] = ["dotnet build App.sln", "@smart-dotnet-test:full", "pwsh RunTestGuard.ps1"],
                ["affected"] = ["dotnet build App.sln", "@smart-dotnet-test"],
                ["docs-only"] = ["pwsh RunTestGuard.ps1 -Inventory"],
                ["custom-fast"] = ["echo fast"]
            },
            VerifyPresetCovers = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase)
            {
                ["custom-fast"] = ["docs-only"]
            }
        };

        Assert.True(config.DoesVerifyPresetCover("full", "default"));
        Assert.True(config.DoesVerifyPresetCover("full", "affected"));
        Assert.True(config.DoesVerifyPresetCover("default", "affected"));
        Assert.False(config.DoesVerifyPresetCover("affected", "default"));
        Assert.False(config.DoesVerifyPresetCover("docs-only", "default"));
        Assert.False(config.DoesVerifyPresetCover("skip", "default"));
        Assert.False(config.DoesVerifyPresetCover("unknown-preset", "default"));
        Assert.True(config.DoesVerifyPresetCover("custom-fast", "docs-only"));

        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(taskRepo, config, notifier);
        SimpleEchoRunner runner = new("tree-full-111", "commit-full-111");
        TestExecutionQueueService queue = new(
            board, runner, notifier, NullLogger<TestExecutionQueueService>.Instance,
            stateRepository: stateRepo);

        TaskItem task = CreateBoundRunningTask(board, "预设覆盖验证单", _tempDir);
        TestRunRecord fullRun = (await queue.WaitForCompletionAsync(queue.EnqueueTaskTestRun(task.Id, verifyPreset: "full").RunId, CancellationToken.None))!;
        Assert.Equal(Enum_TestRunStatus.Succeeded, fullRun.Status);

        Assert.True(queue.HasAnyVerifiedTreeForTask(task.Id, "default"));
        Assert.True(queue.TryGetVerifiedTreeRecord(task.Id, "default", out PersistedVerifiedTree? defRec));
        Assert.Equal("full", defRec.PresetKey);
        Assert.True(queue.TryFindReusableVerifiedTree(task.Id, "affected", "tree-full-111", out string? affRunId));
        Assert.Equal(fullRun.RunId, affRunId);

        // 即使 (taskId, affected) 存在旧缓存 tree-old-000，TryMatchAsync 仍须优先命中覆盖预设 (taskId, full) 上的最新 tree-full-111
        stateRepo.UpsertVerifiedTree(new PersistedVerifiedTree
        {
            TaskId = task.Id,
            PresetKey = "affected",
            TreeHash = "tree-old-000",
            CommitHash = "commit-old-000",
            RunId = "run-old-affected",
            VerifiedAtUtc = DateTimeOffset.UtcNow.AddMinutes(-10)
        });
        TestExecutionQueueService reloadedQueue = new(
            board, runner, notifier, NullLogger<TestExecutionQueueService>.Instance,
            stateRepository: stateRepo);
        // Post-verify 仅文档改动的场景（taskTreeHash != T2）下，TryGetVerifiedTreeRecord("affected") 也必须返回更新的覆盖预设 (full, T2) 而非旧 (affected, T1)
        Assert.True(reloadedQueue.TryGetVerifiedTreeRecord(task.Id, "affected", out PersistedVerifiedTree? newerCovering));
        Assert.Equal("full", newerCovering.PresetKey);
        Assert.Equal("tree-full-111", newerCovering.TreeHash);

        VerifiedTreeReuseDecision matchDecision = await VerifiedTreeReuseMatcher.TryMatchAsync(
            runner, _tempDir, task.Id, "affected", "tree-full-111", "tree-full-111", "commit-full-111", "commit-base",
            reloadedQueue, CancellationToken.None);
        Assert.True(matchDecision.Matched);
        Assert.Equal(fullRun.RunId, matchDecision.ReusedRunId);

        // 验证热重载会保留 verifyPresetCovers
        File.WriteAllText(Path.Combine(_tempDir, ".agentboard.json"), JsonSerializer.Serialize(new
        {
            verifyCommands = new[] { "dotnet build App.sln" },
            verifyPresetCovers = new Dictionary<string, string[]> { ["docs-only"] = ["custom-fast"] }
        }));
        bool reloaded = BoardConfigHotReloader.TryRefreshMainConfigInPlace(config);
        Assert.True(reloaded);
        Assert.True(config.DoesVerifyPresetCover("docs-only", "custom-fast"));
    }

    // 行为: AgentBoard/SmartTest分片无交集校验对无重叠子套件放行复用，对重叠套件、回退全量与配置变更严格拒用
    [Fact]
    public void VerifiedTreeReuseMatcher_SmartTestDisjointSuites_FailsClosedOnOverlapOrConfigChange()
    {
        SmartTestConfig smartTest = new()
        {
            SuiteSharding = new SuiteShardingConfig
            {
                PathRules =
                [
                    new SmartTestPathRuleConfig { MatchPrefix = "Godot/", ZeroCoreImpact = true },
                    new SmartTestPathRuleConfig { MatchPrefix = "Engine/src/App.Physics/", TargetSuites = ["Physics"] },
                    new SmartTestPathRuleConfig { MatchPrefix = "Engine/src/App.Rpg/", TargetSuites = ["Rpg"] },
                    new SmartTestPathRuleConfig { MatchPrefix = "Engine/src/App.Modding/", FallbackToFullIfUnmatched = true }
                ]
            }
        };
        HashSet<string> knownSuites = new(["Physics", "Rpg"], StringComparer.OrdinalIgnoreCase);

        Assert.True(VerifiedTreeReuseMatcher.AreRebasedSmartTestSuitesDisjoint(
            ["Engine/src/App.Rpg/Quest.cs"], ["Engine/src/App.Physics/Body.cs"],
            smartTest, knownSuites, TestAffinityConfig.Empty, null));

        Assert.True(VerifiedTreeReuseMatcher.AreRebasedSmartTestSuitesDisjoint(
            ["Godot/Ui/Hud.cs"], ["Engine/src/App.Physics/Body.cs"],
            smartTest, knownSuites, TestAffinityConfig.Empty, null));

        Assert.False(VerifiedTreeReuseMatcher.AreRebasedSmartTestSuitesDisjoint(
            ["Engine/src/App.Physics/Collider.cs"], ["Engine/src/App.Physics/Body.cs"],
            smartTest, knownSuites, TestAffinityConfig.Empty, null));

        Assert.False(VerifiedTreeReuseMatcher.AreRebasedSmartTestSuitesDisjoint(
            ["Engine/src/App.Modding/Registry.cs"], ["Engine/src/App.Physics/Body.cs"],
            smartTest, knownSuites, TestAffinityConfig.Empty, null));

        Assert.False(VerifiedTreeReuseMatcher.AreRebasedSmartTestSuitesDisjoint(
            [".agentboard.json"], ["Engine/src/App.Physics/Body.cs"],
            smartTest, knownSuites, TestAffinityConfig.Empty, null));

        // ExtraStep 相同标签交集与 MatchKnownTestDir 下已知套件为空均应保守拒绝复用
        SmartTestConfig extraStepCfg = new()
        {
            SuiteSharding = new SuiteShardingConfig
            {
                PathRules =
                [
                    new SmartTestPathRuleConfig
                    {
                        MatchPrefix = "Tools/AgentBoard/",
                        ZeroCoreImpact = true,
                        ExtraStep = new DeclarativeTestShardConfig { Label = "AgentBoard", ShellCommand = "dotnet test Tools/AgentBoard/AgentBoard.sln" }
                    },
                    new SmartTestPathRuleConfig
                    {
                        MatchPrefix = "Engine/src/App.Core/",
                        ExtractSubdirSegment = 3,
                        MatchKnownTestDir = true
                    }
                ]
            }
        };
        Assert.False(VerifiedTreeReuseMatcher.AreRebasedSmartTestSuitesDisjoint(
            ["Tools/AgentBoard/A.cs"], ["Tools/AgentBoard/B.cs"],
            extraStepCfg, knownSuites, TestAffinityConfig.Empty, null));
        Assert.False(VerifiedTreeReuseMatcher.AreRebasedSmartTestSuitesDisjoint(
            ["Engine/src/App.Core/SubA/FileA.cs"], ["Engine/src/App.Core/SubB/FileB.cs"],
            extraStepCfg, knownTestSuites: [], TestAffinityConfig.Empty, null));
    }

    // 行为: AgentBoard/record_review传入完整或缩写commitSHA时自动归一化为候选树指纹，非法指纹直接拒绝
    [Fact]
    public async Task RecordReview_NormalizesCommitShaToTreeSha_AndRejectsMismatchedFingerprint()
    {
        string remoteBare = Path.Combine(_tempDir, "rev-remote.git");
        string mainRepo = Path.Combine(_tempDir, "rev-main");
        string wtRoot = Path.Combine(_tempDir, "rev-wt");
        Directory.CreateDirectory(remoteBare);
        Directory.CreateDirectory(mainRepo);

        await RunGitAsync(["init", "--bare", "--initial-branch=main"], remoteBare);
        await RunGitAsync(["init", "--initial-branch=main"], mainRepo);
        await RunGitAsync(["config", "user.name", "Tester"], mainRepo);
        await RunGitAsync(["config", "user.email", "tester@local"], mainRepo);
        await RunGitAsync(["remote", "add", "origin", remoteBare], mainRepo);
        await File.WriteAllTextAsync(Path.Combine(mainRepo, "README.md"), "init\n");
        await RunGitAsync(["add", "-A"], mainRepo);
        await RunGitAsync(["commit", "-m", "init"], mainRepo);
        await RunGitAsync(["push", "-u", "origin", "main"], mainRepo);

        BoardProjectConfig config = new()
        {
            RepositoryName = "RevRepo",
            RepositoryRoot = mainRepo,
            WorktreeRoot = wtRoot,
            DataDirectory = _tempDir,
            BaseBranch = "main",
            RemoteName = "origin",
            ReviewPolicy = Enum_ReviewPolicy.Agent,
            AutoPush = true
        };

        SqliteTaskRepository repo = new(Path.Combine(_tempDir, "rev.db"));
        repo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(repo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService attSvc = new(new SqliteTaskAttachmentRepository(Path.Combine(_tempDir, "rev.db")), repo, config, notifier);
        TaskStorageService storageSvc = new(repo, config, notifier, attSvc);
        TaskMessageService msgSvc = new(repo, new SqliteTaskMessageRepository(Path.Combine(_tempDir, "rev.db")), notifier);
        TaskGovernanceService gov = new(repo, govRepo, config, storageSvc, notifier, msgSvc);
        TaskBoardService board = new(repo, config, notifier, messageService: msgSvc, attachmentService: attSvc, storageService: storageSvc, governanceService: gov);
        GitWorkspaceManager git = new(config, _realProcessRunner, boardService: board);
        GitVcsWorkspaceProvider vcs = new(git, config, _realProcessRunner);
        TaskExecutionCoordinator coordinator = new(
            board,
            git,
            new HarnessAdapterRegistry([]),
            new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            messageService: msgSvc,
            vcsProvider: vcs,
            governanceService: gov,
            processRunner: _realProcessRunner);

        TaskItem createdTask = board.CreateTask(new CreateTaskRequest { Title = "审查指纹归一化测试", PublishImmediately = true, AutoMerge = false });
        TaskItem task = board.TryClaimNextQueuedTask(_ => true)!;
        WorktreeLease lease = await git.CreateTaskWorktreeAsync(task.Id, CancellationToken.None);
        board.BindExecutionContext(task.Id, "sess-rev", createdTask.Title, lease.BranchName, lease.WorktreePath);
        board.BindWorktreeLocation(task.Id, lease.BranchName, lease.WorktreePath, lease.BaseCommitHash);

        await File.WriteAllTextAsync(Path.Combine(lease.WorktreePath, "Feature.cs"), "class Feature {}\n");
        await RunGitAsync(["add", "-A"], lease.WorktreePath);
        await RunGitAsync(["commit", "-m", "add feature"], lease.WorktreePath);

        VcsCandidateSnapshot snap = await vcs.CaptureCandidateAsync(board.GetTaskDetail(task.Id)!.Task, CancellationToken.None);
        Assert.False(string.IsNullOrWhiteSpace(snap.CommitOrRevision));
        Assert.NotEqual(snap.CommitOrRevision, snap.Fingerprint);

        BoardMcpToolDispatcher mcp = new(
            board, coordinator, new HarnessAdapterRegistry([]),
            new SessionWakeHub(notifier), vcsProvider: vcs, governanceService: gov);

        // 1. 传入缩写 commit SHA -> 自动归一化为 tree SHA (snap.Fingerprint) 并成功交卷
        string shortCommit = snap.CommitOrRevision![..10];
        using (JsonDocument okResp = await CallGovRecordReviewAsync(mcp, task.Id, shortCommit))
        {
            Assert.False(okResp.RootElement.GetProperty("result").GetProperty("isError").GetBoolean());
        }
        Assert.Equal(snap.Fingerprint, gov.GetGovernanceDetail(task.Id).LatestReview!.CandidateFingerprint);

        // 2. 传入完全不匹配的假指纹 -> 立即报错拒绝
        using (JsonDocument badResp = await CallGovRecordReviewAsync(mcp, task.Id, "deadbeef00001111"))
        {
            Assert.True(badResp.RootElement.GetProperty("result").GetProperty("isError").GetBoolean());
        }

        TaskItem delivered = await coordinator.SubmitTaskDeliverableAsync(task.Id, "deliver ok", CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Done, delivered.Status);
    }

    // 行为: AgentBoard/托管测试在步骤边界向高优合并让路时，TestRunSpans记录为Yielded而非Queued
    [Fact]
    public async Task TestExecutionQueue_YieldedRunSpan_RecordsEnumYieldedInsteadOfQueued()
    {
        string dbPath = Path.Combine(_tempDir, "yielded.db");
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskTimelineRepository timelineRepo = new(dbPath);

        BoardProjectConfig config = new()
        {
            RepositoryName = "YieldRepo",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            MaxConcurrentTestRuns = 1,
            VerifyCommands = ["step-one", "step-two"]
        };

        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(taskRepo, config, notifier);
        StepGateRunner runner = new();
        TestExecutionQueueService queue = new(
            board, runner, notifier, NullLogger<TestExecutionQueueService>.Instance, timelineRepo);

        TaskItem devTask = CreateBoundRunningTask(board, "让路记录单", _tempDir);
        TestRunRecord devRun = queue.EnqueueTaskTestRun(devTask.Id);
        await runner.WaitStepStartedAsync("step-one");

        TaskItem mergeTask = CreateBoundRunningTask(board, "插队合并单", _tempDir);
        board.MarkSubmittedForMerge(mergeTask.Id, "ready");
        runner.CompleteStep("step-one");

        await TestAsyncWaitHelper.WaitUntilAsync(
            () => queue.GetRun(devRun.RunId)?.Status == Enum_TestRunStatus.Queued,
            failureMessage: "等待测试队列在让路后回归 Queued 超时",
            diagnosticsProvider: () => $"status={queue.GetRun(devRun.RunId)?.Status}");

        IReadOnlyList<TestRunSpan> spans = timelineRepo.GetAllTestRunSpans();
        Assert.Contains(spans, s => s.RunId == devRun.RunId && s.Status == Enum_TestRunStatus.Yielded && s.EndedAtUtc.HasValue);

        board.MarkMergeSucceeded(mergeTask.Id, "hash-done");
        runner.AutoComplete = true;
        queue.NotifyConcurrencyLimitChanged();
        TestRunRecord done = (await queue.WaitForCompletionAsync(devRun.RunId, CancellationToken.None))!;
        Assert.Equal(Enum_TestRunStatus.Succeeded, done.Status);
    }

    private static TaskItem CreateBoundRunningTask(TaskBoardService board, string title, string workdir)
    {
        TaskItem created = board.CreateTask(new CreateTaskRequest { Title = title, PublishImmediately = true });
        TaskItem claimed = board.TryClaimNextQueuedTask(_ => true)!;
        return board.BindExecutionContext(claimed.Id, $"sess-{claimed.Id}", title, $"task/t-{claimed.Id}", workdir);
    }

    private static async Task<JsonDocument> CallGovRecordReviewAsync(BoardMcpToolDispatcher mcp, long taskId, string candidateFingerprint)
    {
        string body = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new
            {
                name = "board_manage_governance",
                arguments = new
                {
                    taskId,
                    action = "record_review",
                    verdict = "Passed",
                    candidateFingerprint,
                    reviewer = "independent-test"
                }
            }
        });
        string? raw = await mcp.HandleJsonRpcAsync(body, CancellationToken.None);
        return JsonDocument.Parse(raw!);
    }

    private async Task RunGitAsync(IReadOnlyList<string> args, string workdir)
    {
        CommandExecutionResult res = await _realProcessRunner.RunAsync("git", args, workdir, TimeSpan.FromSeconds(30), CancellationToken.None);
        Assert.True(res.Succeeded, $"git {string.Join(' ', args)} failed: {res.CombinedOutput}");
    }

    // 行为: AgentBoard/IsolationBuckets占用核数与最小分片阈值扣减后，剩余单核预算安全夹紧为1个逻辑分片，且dotnet-list识别顶层测试类
    [Fact]
    public async Task DynamicSharding_BucketPlansSubtractionClampsToOne_AndDotnetListExtractsRootSuiteEmpty()
    {
        string repoDir = Path.Combine(_tempDir, "bucket-dotnet-list");
        string testsRoot = Path.Combine(repoDir, "Engine", "tests", "Demo.Core.Tests");
        Directory.CreateDirectory(testsRoot);
        File.WriteAllText(Path.Combine(testsRoot, "Demo.Core.Tests.csproj"), "<Project />");

        IProcessRunner listRunner = new DotnetListAndGitDiffRunner(
            dotnetListOutput: """
                Test run for Demo.Core.Tests.dll (.NETCoreApp,Version=v10.0)
                The following Tests are available:
                    Demo.Core.Tests.RootArchitectureTests.CaseA
                    Demo.Core.Tests.Net.ProtoTests.CaseB
                    Demo.Core.Tests.Io.StorageTests.CaseC
                    Demo.Core.Tests.LogicA.AlphaTests.CaseD
                    Demo.Core.Tests.LogicB.BetaTests.CaseE
                """);

        SmartTestConfig smartTest = new()
        {
            SuiteSharding = new SuiteShardingConfig
            {
                Runner = new SuiteRunnerConfig
                {
                    Executable = "dotnet",
                    ArgumentsTemplate = ["test", "Engine/tests/Demo.Core.Tests/Demo.Core.Tests.csproj", "--no-build", "--filter", "{filter}"],
                    SuiteFilterTemplate = "FullyQualifiedName~Demo.Core.Tests.{suite}.",
                    ClassFilterTemplate = "FullyQualifiedName~{className}"
                },
                TestDiscovery = new SuiteTestDiscoveryConfig
                {
                    TestRootPath = "Engine/tests/Demo.Core.Tests",
                    RequiredProjectPath = "Engine/tests/Demo.Core.Tests/Demo.Core.Tests.csproj"
                }
            },
            DynamicSharding = new DynamicShardingConfig
            {
                Enabled = true,
                DiscoveryMode = "dotnet-list",
                MinCoresPerShard = 2,
                MinUnitsToShard = 3,
                MaxShards = 6,
                ParallelGroup = "main-group",
                IsolationBuckets =
                [
                    // 只命中 2 个单元 (< MinUnitsToShard=3) -> LPT 合并为 1 个 bin，按 1*2=2 核扣减而非按 MaxShards 扣爆
                    new DynamicShardBucketRule
                    {
                        Label = "NetIo",
                        MatchSuitePatterns = ["Net", "Io"],
                        ParallelPolicy = Enum_TestParallelPolicy.ServerSafe,
                        MaxShards = 3,
                        DedicatedCores = 2,
                        ParallelGroup = "main-group"
                    }
                ]
            }
        };

        TestUnitDiscoveryService.InvalidateCache();
        IReadOnlyList<DiscoveredTestUnit> units = await TestUnitDiscoveryService.DiscoverUnitsAsync(
            repoDir, smartTest, listRunner, CancellationToken.None);

        Assert.Contains(units, u => u.Key == "Demo.Core.Tests.RootArchitectureTests" && string.IsNullOrEmpty(u.SuiteName));
        Assert.Contains(units, u => u.Key == "Demo.Core.Tests.Net.ProtoTests" && u.SuiteName == "Net");

        // 总预算 6 核 - NetIo(1 bin * 2 核 = 2 核) = 剩余 4 核 -> 逻辑池按 4/2 = 2 个分片（若误按 MaxShards=3 扣减则剩 <=1 核仅拆 1 片，无法通过此断言）
        List<ExpandedVerifyStep> stepsAt6 = DynamicTestShardPlanner.BuildBalancedSteps(
            units, smartTest.SuiteSharding, smartTest.DynamicSharding, new Dictionary<string, long>(), budgetCores: 6);
        List<ExpandedVerifyStep> logicAt6 = stepsAt6.Where(s => s.ParallelPolicy == Enum_TestParallelPolicy.LogicFast).ToList();
        Assert.Equal(2, logicAt6.Count);
        string allLogicAt6 = string.Join(" || ", logicAt6.Select(s => s.Arguments![^1]));
        Assert.Contains("Demo.Core.Tests.RootArchitectureTests", allLogicAt6);

        // 总预算 3 核 - NetIo(1 bin * 2 核 = 2 核) = 剩余 1 核 -> 逻辑池必须夹紧为 1 个分片
        List<ExpandedVerifyStep> steps = DynamicTestShardPlanner.BuildBalancedSteps(
            units, smartTest.SuiteSharding, smartTest.DynamicSharding, new Dictionary<string, long>(), budgetCores: 3);
        List<ExpandedVerifyStep> logicSteps = steps.Where(s => s.ParallelPolicy == Enum_TestParallelPolicy.LogicFast).ToList();
        Assert.Single(logicSteps);
        Assert.Contains("Demo.Core.Tests.RootArchitectureTests", logicSteps[0].Arguments![^1]);
    }

    // 行为: AgentBoard/default预设下使用@smart-test的增量单模块运行在已有全量基线时不误触COVERAGE_DROP_CIRCUIT_BREAKER
    [Fact]
    public async Task TestExecutionQueue_DefaultPresetWithSmartTestIncremental_DoesNotMisclassifyAsImplicitFullRun()
    {
        string workdir = Path.Combine(_tempDir, "smart-inc-repo");
        Directory.CreateDirectory(Path.Combine(workdir, "Engine", "tests", "App.Rpg"));
        Directory.CreateDirectory(Path.Combine(workdir, "Engine", "tests", "App.Physics"));
        File.WriteAllText(Path.Combine(workdir, "App.sln"), string.Empty);

        string dbPath = Path.Combine(_tempDir, "smart-inc.db");
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTestQueueStateRepository stateRepo = new(dbPath);
        stateRepo.Initialize();

        BoardProjectConfig config = new()
        {
            RepositoryName = "SmartIncRepo",
            RepositoryRoot = workdir,
            DataDirectory = _tempDir,
            MaxConcurrency = 10,
            MaxConcurrentTestRuns = 1,
            DefaultTestTarget = "App.sln",
            VerifyCommands = ["dotnet build App.sln", "@smart-test"],
            VerifyPresets = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase)
            {
                ["full"] = ["dotnet build App.sln", "@smart-test:full"]
            },
            SmartTest = new SmartTestConfig
            {
                SuiteSharding = new SuiteShardingConfig
                {
                    Runner = new SuiteRunnerConfig
                    {
                        Executable = "dotnet",
                        ArgumentsTemplate = ["test", "App.sln", "--no-build", "--filter", "{filter}"],
                        SuiteFilterTemplate = "FullyQualifiedName~{suite}."
                    },
                    PathRules =
                    [
                        new SmartTestPathRuleConfig { MatchPrefix = "Engine/src/App.Rpg/", TargetSuites = ["App.Rpg"] },
                        new SmartTestPathRuleConfig { MatchPrefix = "Engine/src/App.Physics/", TargetSuites = ["App.Physics"] }
                    ],
                    LogicFullShards =
                    [
                        new LogicShardConfig { Label = "AllLogic", Suites = ["App.Rpg", "App.Physics"] }
                    ]
                }
            }
        };

        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(taskRepo, config, notifier);
        TestProfilerService profiler = new(stateRepo);
        TrxEmittingRunner runner = new() { CasesToEmit = 30 };
        TestExecutionQueueService queue = new(
            board, runner, notifier, NullLogger<TestExecutionQueueService>.Instance,
            stateRepository: stateRepo, testProfiler: profiler);

        TaskItem fullTask = CreateBoundRunningTask(board, "建立全量基线", workdir);
        TestRunRecord fullRun = (await queue.WaitForCompletionAsync(queue.EnqueueTaskTestRun(fullTask.Id, verifyPreset: "full").RunId, CancellationToken.None))!;
        Assert.Equal(Enum_TestRunStatus.Succeeded, fullRun.Status);
        Assert.Equal(30, profiler.GetFullSuiteBaselineCases());

        // default 预设（VerifyCommands 含 @smart-test）按单模块增量展开，即使仅跑 5 条（< 30*0.9）也绝不能误判为隐式全量而熔断
        TaskItem incTask = CreateBoundRunningTask(board, "default预设增量单模块", workdir);
        runner.DiffNameOnlyOutput = "Engine/src/App.Rpg/Quest.cs\n";
        runner.CasesToEmit = 5;
        TestRunRecord incRun = (await queue.WaitForCompletionAsync(queue.EnqueueTaskTestRun(incTask.Id).RunId, CancellationToken.None))!;
        Assert.Equal(Enum_TestRunStatus.Succeeded, incRun.Status);
        Assert.DoesNotContain(incRun.Diagnostics, d => d.Code == "COVERAGE_DROP_CIRCUIT_BREAKER");
        Assert.Equal(30, profiler.GetFullSuiteBaselineCases());
    }

    // 行为: AgentBoard/TestCoverageDropGuard共享隐式全量预设判定并在合法删测提交时不误熔断
    [Fact]
    public async Task TestCoverageDropGuard_ImplicitPresetCheck_AndSkipsBreakerOnTestDeletionDiff()
    {
        Assert.True(TestCoverageDropGuard.IsImplicitFullSuitePreset("default", ["dotnet test App.sln --no-build"]));
        Assert.True(TestCoverageDropGuard.IsImplicitFullSuitePreset("full", ["pytest tests/"]));
        Assert.False(TestCoverageDropGuard.IsImplicitFullSuitePreset("smoke", ["dotnet test App.sln --filter Smoke"]));
        Assert.False(TestCoverageDropGuard.IsImplicitFullSuitePreset("default", ["npx vitest run"]));

        BoardProjectConfig config = new()
        {
            RepositoryName = "DelRepo",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            BaseBranch = "main",
            RemoteName = "origin",
            GitCommandTimeoutSeconds = 0
        };
        ExpandedVerifyStep step = new()
        {
            DisplayCommand = "Full",
            Executable = "dotnet",
            Arguments = ["test", "App.sln"],
            ParallelPolicy = Enum_TestParallelPolicy.LogicFast
        };
        List<TestRunStepResult> results =
        [
            new TestRunStepResult
            {
                Command = "dotnet test App.sln",
                Succeeded = true,
                ExitCode = 0,
                DurationMs = 100,
                CollectedReport = new ParsedTestReport
                {
                    Format = "trx",
                    Cases = Enumerable.Range(1, 30)
                        .Select(i => new ParsedTestCaseResult { SuiteKey = "Core", CaseName = $"C{i}", DurationMs = 5, Outcome = "Passed" })
                        .ToList()
                }
            }
        ];

        // 删除了 200 行测试文件（dropped=70, threshold=140）-> 合法删测，不熔断
        IProcessRunner deletionDiffRunner = new DotnetListAndGitDiffRunner(numstatOutput: "0\t200\ttests/ObsoleteTests.cs\n");
        CoverageDropEvaluation deletedEval = await TestCoverageDropGuard.EvaluateAsync(
            deletionDiffRunner, config, [step], results, isFullSuiteRun: true, profilingEnabled: true,
            allSucceeded: true, preRunFullBaselineCases: 100, _tempDir, task: null, vcsProvider: null);
        Assert.False(deletedEval.Tripped);

        // 无删测记录 -> 触发熔断
        IProcessRunner cleanDiffRunner = new DotnetListAndGitDiffRunner(numstatOutput: "5\t2\tSrc/App.cs\n");
        CoverageDropEvaluation trippedEval = await TestCoverageDropGuard.EvaluateAsync(
            cleanDiffRunner, config, [step], results, isFullSuiteRun: true, profilingEnabled: true,
            allSucceeded: true, preRunFullBaselineCases: 100, _tempDir, task: null, vcsProvider: null);
        Assert.True(trippedEval.Tripped);
    }

    // 行为: AgentBoard/WorkflowTraceExporter对同一基础RunId的让路分片(#r1)去重，避免误报多轮测试提示
    [Fact]
    public void WorkflowTraceExporter_DeduplicatesYieldResumedTestRunSpansInDistillationHints()
    {
        DateTimeOffset t0 = DateTimeOffset.UtcNow.AddMinutes(-5);
        TaskItem task = new() { Id = 1, Title = "Trace去重单", Status = Enum_TaskStatus.Done, CreatedAtUtc = t0, UpdatedAtUtc = t0 };
        TaskDetailSnapshot detail = new() { Task = task, Prerequisites = [], Dependents = [], Events = [] };

        WorkflowTraceResult singleRunResumed = WorkflowTraceExporter.Export(new WorkflowTraceExportInput
        {
            TaskDetail = detail,
            TestRunSpans =
            [
                new TestRunSpan { RunId = "run-abc", TaskId = 1, Kind = Enum_TestRunKind.Preset, VerifyPreset = "default", Status = Enum_TestRunStatus.Yielded, EnqueuedAtUtc = t0 },
                new TestRunSpan { RunId = "run-abc#r1", TaskId = 1, Kind = Enum_TestRunKind.Preset, VerifyPreset = "default", Status = Enum_TestRunStatus.Succeeded, EnqueuedAtUtc = t0.AddMinutes(1) }
            ]
        });
        Assert.DoesNotContain(singleRunResumed.DistillationHints, h => h.Contains("托管测试运行", StringComparison.Ordinal));

        WorkflowTraceResult twoDistinctRuns = WorkflowTraceExporter.Export(new WorkflowTraceExportInput
        {
            TaskDetail = detail,
            TestRunSpans =
            [
                new TestRunSpan { RunId = "run-abc", TaskId = 1, Kind = Enum_TestRunKind.Preset, VerifyPreset = "default", Status = Enum_TestRunStatus.Yielded, EnqueuedAtUtc = t0 },
                new TestRunSpan { RunId = "run-abc#r1", TaskId = 1, Kind = Enum_TestRunKind.Preset, VerifyPreset = "default", Status = Enum_TestRunStatus.Failed, EnqueuedAtUtc = t0.AddMinutes(1) },
                new TestRunSpan { RunId = "run-def", TaskId = 1, Kind = Enum_TestRunKind.Preset, VerifyPreset = "default", Status = Enum_TestRunStatus.Succeeded, EnqueuedAtUtc = t0.AddMinutes(2) }
            ]
        });
        Assert.Contains(twoDistinctRuns.DistillationHints, h => h.Contains("检测到 2 次托管测试运行", StringComparison.Ordinal));
    }

    private sealed class DotnetListAndGitDiffRunner(string? dotnetListOutput = null, string? numstatOutput = null) : IProcessRunner
    {
        public Task<CommandExecutionResult> RunAsync(string fileName, IReadOnlyList<string> arguments, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken)
        {
            string joined = string.Join(' ', arguments);
            if (string.Equals(fileName, "dotnet", StringComparison.OrdinalIgnoreCase) && joined.Contains("--list-tests"))
            {
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = dotnetListOutput ?? string.Empty });
            }
            if (string.Equals(fileName, "git", StringComparison.OrdinalIgnoreCase) && joined.Contains("--numstat"))
            {
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = numstatOutput ?? string.Empty });
            }
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(string shellCommand, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken) =>
            Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty });
    }

    private sealed class TrxEmittingRunner : IProcessRunner
    {
        public int CasesToEmit { get; set; } = 25;
        public string DiffNameOnlyOutput { get; set; } = string.Empty;

        public Task<CommandExecutionResult> RunAsync(string fileName, IReadOnlyList<string> arguments, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken)
        {
            if (string.Equals(fileName, "git", StringComparison.OrdinalIgnoreCase))
            {
                string stdout = arguments.Contains("--name-only", StringComparer.OrdinalIgnoreCase)
                    ? DiffNameOnlyOutput
                    : string.Empty;
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = stdout });
            }
            EmitTrxIfRequested(arguments);
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "Passed!" });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(string shellCommand, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken)
        {
            string[] tokens = shellCommand.Split(' ', StringSplitOptions.RemoveEmptyEntries);
            EmitTrxIfRequested(tokens);
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "Passed!" });
        }

        private void EmitTrxIfRequested(IReadOnlyList<string> args)
        {
            string? resultsDir = null;
            for (int i = 0; i < args.Count - 1; i++)
            {
                if (string.Equals(args[i], "--results-directory", StringComparison.OrdinalIgnoreCase))
                {
                    resultsDir = args[i + 1].Trim('"');
                    break;
                }
            }

            if (string.IsNullOrWhiteSpace(resultsDir))
            {
                return;
            }

            Directory.CreateDirectory(resultsDir);
            StringBuilder defs = new();
            StringBuilder results = new();
            for (int i = 1; i <= CasesToEmit; i++)
            {
                string id = $"id-{i}";
                string name = $"Case_{i}";
                defs.AppendLine($"""    <UnitTest id="{id}" name="{name}"><TestMethod className="Demo.Tests.Core.SuiteATests, Demo.Tests" name="{name}" /></UnitTest>""");
                results.AppendLine($"""    <UnitTestResult testId="{id}" testName="{name}" duration="00:00:00.0100000" outcome="Passed" />""");
            }

            string trx = $"""
                <?xml version="1.0" encoding="utf-8"?>
                <TestRun xmlns="http://microsoft.com/schemas/VisualStudio/TeamTest/2010">
                  <TestDefinitions>
                {defs}  </TestDefinitions>
                  <Results>
                {results}  </Results>
                </TestRun>
                """;
            File.WriteAllText(Path.Combine(resultsDir, $"out-{Guid.NewGuid():N}.trx"), trx);
        }
    }

    private sealed class SimpleEchoRunner(string treeHash, string commitHash) : IProcessRunner
    {
        public Task<CommandExecutionResult> RunAsync(string fileName, IReadOnlyList<string> arguments, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken)
        {
            if (string.Equals(fileName, "git", StringComparison.OrdinalIgnoreCase))
            {
                string joined = string.Join(' ', arguments);
                if (joined.Contains("status --porcelain"))
                    return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty });
                if (joined.Contains("HEAD^{tree}"))
                    return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = treeHash });
                if (joined.Contains("rev-parse HEAD"))
                    return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = commitHash });
            }
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(string shellCommand, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken) =>
            Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
    }

    private sealed class StepGateRunner : IProcessRunner
    {
        private readonly ConcurrentDictionary<string, TaskCompletionSource<bool>> _started = new();
        private readonly ConcurrentDictionary<string, TaskCompletionSource<bool>> _release = new();
        public bool AutoComplete { get; set; }

        public Task WaitStepStartedAsync(string cmd) =>
            _started.GetOrAdd(cmd, _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously))
                .Task.WaitAsync(TestAsyncWaitHelper.DefaultTimeout);

        public void CompleteStep(string cmd) =>
            _release.GetOrAdd(cmd, _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously))
                .TrySetResult(true);

        public Task<CommandExecutionResult> RunAsync(string fileName, IReadOnlyList<string> arguments, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken) =>
            Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });

        public async Task<CommandExecutionResult> RunShellCommandAsync(string shellCommand, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken)
        {
            _started.GetOrAdd(shellCommand, _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously)).TrySetResult(true);
            if (!AutoComplete)
            {
                await _release.GetOrAdd(shellCommand, _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously)).Task;
            }
            return new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" };
        }
    }
}
