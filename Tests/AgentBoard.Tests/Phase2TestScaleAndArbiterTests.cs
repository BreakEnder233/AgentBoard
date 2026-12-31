using System.Collections.Concurrent;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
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
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class Phase2TestScaleAndArbiterTests : IDisposable
{
    private readonly string _tempDir;
    private readonly ProcessRunner _realProcessRunner = new();

    public Phase2TestScaleAndArbiterTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), $"ab-phase2-tests-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempDir);
    }

    public void Dispose()
    {
        TempDirectoryScope.ClearSqlitePoolsUnderDirectory(_tempDir);
        try
        {
            if (Directory.Exists(_tempDir))
            {
                Directory.Delete(_tempDir, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理占用
        }
    }

    // 行为: ParallelBatch 内同批步骤某项失败时立即 Fail-Fast 取消同批未完成兄弟步骤并等待其安全收尾
    [Fact]
    public async Task VerifyStepBatchRunner_FailFast_CancelsSlowSibling_AndPreservesExternalCancel()
    {
        BoardProjectConfig cfg = new()
        {
            RepositoryRoot = _tempDir,
            DataDirectory = Path.Combine(_tempDir, "ff-data"),
            VerifyFailFastInBatch = true
        };
        ExpandedVerifyStep failStep = new() { DisplayCommand = "fail-step", ShellCommand = "exit 1", ParallelPolicy = Enum_TestParallelPolicy.LogicFast, ParallelBatchId = "b1" };
        ExpandedVerifyStep slowStep = new() { DisplayCommand = "slow-step", ShellCommand = "slow", ParallelPolicy = Enum_TestParallelPolicy.LogicFast, ParallelBatchId = "b1" };

        FailFastControllableRunner ffRunner = new(failCommandContains: "exit 1", waitForSlowBeforeFail: true, slowBlocksUntilCancelled: true);
        VerifyBatchRunOutcome ffOutcome = await VerifyStepBatchRunner.RunAsync(new VerifyBatchRunRequest
        {
            Steps = [failStep, slowStep],
            WorkingDirectory = _tempDir,
            Config = cfg,
            ProcessRunner = ffRunner,
            FailFastInBatch = true,
            CancellationToken = CancellationToken.None
        });

        Assert.False(ffOutcome.Succeeded);
        Assert.True(ffRunner.SlowCancelledByToken);
        Assert.True(ffRunner.SlowFinishedBeforeReturn);
        Assert.Contains("exit=1", ffOutcome.FailureMessage);
        Assert.Contains("Fail-Fast 提前终止", ffOutcome.FailureMessage);

        // 验证关闭 FailFastInBatch=false 时允许同批次全部运行完
        FailFastControllableRunner noFfRunner = new(failCommandContains: "exit 1", waitForSlowBeforeFail: true, slowBlocksUntilCancelled: false);
        VerifyBatchRunOutcome noFfOutcome = await VerifyStepBatchRunner.RunAsync(new VerifyBatchRunRequest
        {
            Steps = [failStep, slowStep],
            WorkingDirectory = _tempDir,
            Config = cfg,
            ProcessRunner = noFfRunner,
            FailFastInBatch = false,
            CancellationToken = CancellationToken.None
        });
        Assert.False(noFfOutcome.Succeeded);
        Assert.False(noFfRunner.SlowCancelledByToken);
        Assert.DoesNotContain("Fail-Fast 提前终止", noFfOutcome.FailureMessage);

        // 外部 CancellationToken 取消仍正常向上抛出 OperationCanceledException
        using CancellationTokenSource externalCts = new();
        FailFastControllableRunner cancelRunner = new(failCommandContains: "never", waitForSlowBeforeFail: false, slowBlocksUntilCancelled: true)
        {
            OnSlowEntered = () => externalCts.Cancel()
        };
        await Assert.ThrowsAnyAsync<OperationCanceledException>(() => VerifyStepBatchRunner.RunAsync(new VerifyBatchRunRequest
        {
            Steps = [slowStep],
            WorkingDirectory = _tempDir,
            Config = cfg,
            ProcessRunner = cancelRunner,
            FailFastInBatch = true,
            CancellationToken = externalCts.Token
        }));
    }

    // 行为: SmartTest 回退全量时记录并向外暴露具体的 FallbackTriggerPaths 诊断明细
    [Fact]
    public async Task SmartTestScopeClassifier_AndExpander_ReportConcreteFallbackTriggerPaths()
    {
        string repoDir = Path.Combine(_tempDir, "fallback-repo");
        Directory.CreateDirectory(repoDir);
        await File.WriteAllTextAsync(Path.Combine(repoDir, "README.md"), "doc\n");

        BoardProjectConfig cfg = new()
        {
            RepositoryRoot = repoDir,
            DataDirectory = Path.Combine(_tempDir, "fallback-data"),
            SmartTest = new SmartTestConfig
            {
                Shards =
                [
                    new DeclarativeTestShardConfig
                    {
                        Label = "Core",
                        ShellCommand = "dotnet test --filter Core",
                        MatchPatterns = ["Src/Core/**"]
                    }
                ]
            }
        };

        ChangedScopeClassification scope = SmartTestScopeClassifier.ClassifyChangedPaths(
            ["Src/Core/Engine.cs", "Directory.Build.props", "Src/Unmapped/Widget.cs"],
            new HashSet<string>(StringComparer.OrdinalIgnoreCase),
            TestAffinityConfig.Empty,
            cfg.SmartTest);

        Assert.True(scope.FallbackToFull);
        Assert.Contains("Directory.Build.props", scope.FallbackTriggerPaths);
        Assert.Contains("Src/Unmapped/Widget.cs", scope.FallbackTriggerPaths);
        Assert.DoesNotContain("Src/Core/Engine.cs", scope.FallbackTriggerPaths);

        // Git 真实仓库验证 SmartTestStepExpander 诊断包含 FallbackTriggerPaths
        (string mainRepo, string wtRoot) = await InitGitRepoPairAsync("fallback-diag");
        BoardProjectConfig gitCfg = new()
        {
            RepositoryRoot = mainRepo,
            WorktreeRoot = wtRoot,
            DataDirectory = Path.Combine(_tempDir, "fb-git-data"),
            SmartTest = cfg.SmartTest,
            VerifyCommands = ["@smart-test"],
            VerifyPresets = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase) { ["default"] = ["@smart-test"] }
        };
        GitWorkspaceManager gitMgr = new(gitCfg, _realProcessRunner);
        string wtPath = (await gitMgr.CreateTaskWorktreeAsync(11, CancellationToken.None)).WorktreePath;
        await CommitFileAsync(wtPath, "Unmapped/GlobalHook.cs", "class GlobalHook {}\n", "touch unmapped");

        SmartTestExpansionResult expanded = await SmartTestStepExpander.ExpandDetailedAsync(
            ["@smart-test"],
            wtPath,
            gitCfg,
            _realProcessRunner,
            CancellationToken.None);

        Assert.True(expanded.TriggeredFullFallback);
        Assert.Contains("Unmapped/GlobalHook.cs", expanded.FallbackTriggerPaths);
        TestDiagnosticItem? fbDiag = expanded.Diagnostics.FirstOrDefault(d => d.Code == "SMART_TEST_FULL_FALLBACK");
        Assert.NotNull(fbDiag);
        Assert.Contains("Unmapped/GlobalHook.cs", fbDiag!.Message);
    }

    // 行为: DynamicSharding.MaxSerialShards > 1 时按 allUnits 对 SerialGroupSuite 进行耗时均衡 LPT 切分，且保留排他标签过滤并兼容 Bearing 触发
    [Fact]
    public void DynamicTestShardPlanner_OptInSerialShards_SplitsSerialSuiteIntoBalancedStrictSteps()
    {
        SuiteShardingConfig suiteCfg = new()
        {
            Runner = new SuiteRunnerConfig
            {
                ArgumentsTemplate = ["test", "--no-build", "--filter", "{filter}"],
                FallbackCommand = "dotnet test"
            },
            AutoParallelizeSerialGroupShards = true,
            MinCoresForParallelPair = 4,
            IsolationDimension = new IsolationDimensionConfig
            {
                ExclusiveTagFilter = "Category=Exclusive",
                ExclusiveBearingSuites = ["LogicA"],
                SerialGroupSuite = "SerialDb",
                SerialTagFilter = "Isolation=Server",
                SerialBearingSuites = ["LogicA"],
                NotSerialTagFilter = "FullyQualifiedName!~SerialDb."
            },
            SerialGroupShards =
            [
                new SerialShardConfig { Label = "LegacySingleSerial", Filter = "FullyQualifiedName~SerialDb." }
            ]
        };

        List<DiscoveredTestUnit> allUnits =
        [
            new("LogicA.FastTests", "LogicA.FastTests", IsSuiteUnit: false, SuiteName: "LogicA"),
            new("SerialDb.S1", "SerialDb.S1", IsSuiteUnit: false, SuiteName: "SerialDb"),
            new("SerialDb.S2", "SerialDb.S2", IsSuiteUnit: false, SuiteName: "SerialDb"),
            new("SerialDb.S3", "SerialDb.S3", IsSuiteUnit: false, SuiteName: "SerialDb"),
            new("SerialDb.S4", "SerialDb.S4", IsSuiteUnit: false, SuiteName: "SerialDb")
        ];
        Dictionary<string, long> medians = new(StringComparer.OrdinalIgnoreCase)
        {
            ["SerialDb.S1"] = 60_000,
            ["SerialDb.S2"] = 40_000,
            ["SerialDb.S3"] = 30_000,
            ["SerialDb.S4"] = 20_000
        };

        // 默认 MaxSerialShards=1 维持原有 SerialGroupShards 行为
        List<ExpandedVerifyStep> legacySteps = DynamicTestShardPlanner.BuildBalancedSteps(
            allUnits,
            suiteCfg,
            new DynamicShardingConfig { Enabled = true, MaxSerialShards = 1, MinUnitsToShard = 2 },
            medians,
            budgetCores: 8,
            restrictToSuites: new HashSet<string>(["LogicA"], StringComparer.OrdinalIgnoreCase));
        Assert.Contains(legacySteps, s => s.DisplayCommand.Contains("LegacySingleSerial", StringComparison.Ordinal));

        // 启用 MaxSerialShards=2，且 restrictToSuites 仅含 Bearing 套件 LogicA 时，仍能从 allUnits 发现并拆分 SerialDb
        List<ExpandedVerifyStep> splitSteps = DynamicTestShardPlanner.BuildBalancedSteps(
            allUnits,
            suiteCfg,
            new DynamicShardingConfig { Enabled = true, MaxSerialShards = 2, MinUnitsToShard = 2 },
            medians,
            budgetCores: 8,
            restrictToSuites: new HashSet<string>(["LogicA"], StringComparer.OrdinalIgnoreCase));

        List<ExpandedVerifyStep> serialShards = splitSteps
            .Where(s => s.DisplayCommand.Contains("SerialDb#", StringComparison.Ordinal))
            .ToList();
        Assert.Equal(2, serialShards.Count);
        Assert.All(serialShards, s =>
        {
            Assert.Equal(Enum_TestParallelPolicy.StrictSingleThread, s.ParallelPolicy);
            string joinedArgs = string.Join(" ", s.Arguments ?? []);
            Assert.Contains("Category!=Exclusive", joinedArgs);
            Assert.DoesNotContain("FullyQualifiedName!~SerialDb.", joinedArgs);
        });
        Assert.DoesNotContain(splitSteps, s => s.DisplayCommand.Contains("LegacySingleSerial", StringComparison.Ordinal));
        // 开启 SerialTagFilter 时同步生成 SerialDb-TagIso 兜底步骤，不丢失跨套件串行标记测试
        ExpandedVerifyStep? tagIsoStep = splitSteps.FirstOrDefault(s => s.DisplayCommand.Contains("SerialDb-TagIso", StringComparison.Ordinal));
        Assert.NotNull(tagIsoStep);
        Assert.Equal(Enum_TestParallelPolicy.StrictSingleThread, tagIsoStep!.ParallelPolicy);
        string tagIsoArgs = string.Join(" ", tagIsoStep.Arguments ?? []);
        Assert.Contains("FullyQualifiedName!~SerialDb.", tagIsoArgs);
        Assert.Contains("Isolation=Server", tagIsoArgs);
        Assert.Contains("Category!=Exclusive", tagIsoArgs);
    }

    // 行为: board_run_tests(fastSlot=true) 在 Filtered 模式下以 TEST_PRIORITY_FAST_FILTERED_BOOST 抢占 +1 专用通道立即并发执行；Preset 与 QueuesPaused 下绝不越槽
    [Fact]
    public async Task TestExecutionQueue_FastFilteredSlot_BypassesFullNormalQueue_WithoutBypassingPresetOrMerge()
    {
        string repoDir = Path.Combine(_tempDir, "fast-slot-repo");
        Directory.CreateDirectory(repoDir);
        string dbPath = Path.Combine(_tempDir, "fast-slot.db");

        SqliteTaskRepository repo = new(dbPath);
        repo.Initialize();
        BoardProjectConfig cfg = new()
        {
            RepositoryId = "fast-slot-test",
            RepositoryRoot = repoDir,
            DataDirectory = Path.Combine(_tempDir, "fast-slot-data"),
            MaxConcurrentTestRuns = 1,
            VerifyCommands = ["slow-preset-cmd"],
            VerifyPresets = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase) { ["default"] = ["slow-preset-cmd"] },
            SmartTest = new SmartTestConfig { FilterCommandTemplate = "dotnet test --filter {filter}" }
        };
        BoardChangeNotifier notifier = new();
        BoardRuntimeController runtime = new(cfg, notifier);
        TaskBoardService board = new(repo, cfg, notifier, runtimeController: runtime);
        GateableTestRunner runner = new();
        TestExecutionQueueService queue = new(board, runner, notifier, NullLogger<TestExecutionQueueService>.Instance);

        TaskItem tA = CreateReadyTaskWithWorktree(board, repoDir, "slow-a");
        TaskItem tB = CreateReadyTaskWithWorktree(board, repoDir, "slow-b");
        TaskItem tC = CreateReadyTaskWithWorktree(board, repoDir, "fast-c");
        TaskItem tD = CreateReadyTaskWithWorktree(board, repoDir, "preset-d");

        // 1) 占满唯一正常槽位（tA 阻塞运行中，tB 排队）
        TestRunRecord runA = await queue.EnqueueTaskTestRunAsync(tA.Id, verifyPreset: "default");
        await runner.WaitEnteredAsync(runA.TaskId, tA.WorktreePath!);
        TestRunRecord runB = await queue.EnqueueTaskTestRunAsync(tB.Id, verifyPreset: "default");
        Assert.Equal(Enum_TestRunStatus.Queued, queue.GetRun(runB.RunId)!.Status);

        // 2) MCP fastSlot=true 的 Filtered 测试在 tA 未释放槽位时立即通过 +1 通道跑完！
        TaskExecutionCoordinator coord = new(
            board, gitManager: null, new HarnessAdapterRegistry([]), new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance, processRunner: runner);
        BoardMcpToolDispatcher mcp = new(
            board, coord, new HarnessAdapterRegistry([]), new SessionWakeHub(notifier), testQueueService: queue);
        using JsonDocument fastRes = await CallMcpAsync(mcp, "board_run_tests", new
        {
            taskId = tC.Id,
            filter = "FastUnitTest",
            skipConflictPrecheck = true,
            fastSlot = true
        });
        string fastRunId = fastRes.RootElement.GetProperty("result").GetProperty("structuredContent").GetProperty("runId").GetString()!;

        TestRunRecord? finishedFast = await queue.WaitForCompletionAsync(fastRunId, CancellationToken.None);
        Assert.NotNull(finishedFast);
        Assert.Equal(Enum_TestRunStatus.Succeeded, finishedFast!.Status);
        Assert.Equal(BoardCoreConsts.TEST_PRIORITY_FAST_FILTERED_BOOST + tC.Priority, finishedFast.Priority);

        // tB 依然处于排队等待，Preset 传入 fastSlot=true 严禁开启 +1 通道
        Assert.Equal(Enum_TestRunStatus.Queued, queue.GetRun(runB.RunId)!.Status);
        TestRunRecord runD = await queue.EnqueueTaskTestRunAsync(tD.Id, verifyPreset: "default", filter: null, testTarget: null, fastSlot: true);
        Assert.NotEqual(BoardCoreConsts.TEST_PRIORITY_FAST_FILTERED_BOOST + tD.Priority, runD.Priority);
        Assert.Equal(Enum_TestRunStatus.Queued, queue.GetRun(runD.RunId)!.Status);

        runner.ReleaseAll();
        await queue.WaitForCompletionAsync(runA.RunId, CancellationToken.None);
        await queue.WaitForCompletionAsync(runB.RunId, CancellationToken.None);
        await queue.WaitForCompletionAsync(runD.RunId, CancellationToken.None);

        // 3) 反向到达顺序（fastSlot 先占通道，normal 后到）依然可并发，而在 QueuesPaused 或 UsesInPlaceWorkspace 下严禁开启 +1 通道
        runner.ResetGates();
        TaskItem tE = CreateReadyTaskWithWorktree(board, repoDir, "fast-first-e");
        TaskItem tF = CreateReadyTaskWithWorktree(board, repoDir, "normal-second-f");
        GateableTestRunner revRunner = new() { GateFastAsWell = true };
        TestExecutionQueueService revQueue = new(board, revRunner, notifier, NullLogger<TestExecutionQueueService>.Instance);
        TestRunRecord runE = await revQueue.EnqueueTaskTestRunAsync(tE.Id, verifyPreset: null, filter: "FastReverseTest", testTarget: null, fastSlot: true);
        await revRunner.WaitEnteredAsync(runE.TaskId, tE.WorktreePath!);
        TestRunRecord runF = await revQueue.EnqueueTaskTestRunAsync(tF.Id, verifyPreset: "default");
        await revRunner.WaitEnteredAsync(runF.TaskId, tF.WorktreePath!);
        revRunner.ReleaseAll();
        await revQueue.WaitForCompletionAsync(runE.RunId, CancellationToken.None);
        await revQueue.WaitForCompletionAsync(runF.RunId, CancellationToken.None);

        // InPlaceBackup 模式下严禁开启 +1 通道：tA 运行中时 fastSlot 仍保留 +1800 优先级但必须保持 Queued
        runtime.SetWorkspaceIsolationState(Enum_WorkspaceIsolationMode.InPlaceBackup, usesInPlaceWorkspace: true, reason: null);
        GateableTestRunner inPlaceRunner = new();
        TestExecutionQueueService inPlaceQueue = new(board, inPlaceRunner, notifier, NullLogger<TestExecutionQueueService>.Instance);
        TestRunRecord ipSlow = await inPlaceQueue.EnqueueTaskTestRunAsync(tA.Id, verifyPreset: "default");
        await inPlaceRunner.WaitEnteredAsync(ipSlow.TaskId, tA.WorktreePath!);
        TestRunRecord ipFast = await inPlaceQueue.EnqueueTaskTestRunAsync(tC.Id, verifyPreset: null, filter: "FastUnitTest", testTarget: null, fastSlot: true);
        Assert.Equal(BoardCoreConsts.TEST_PRIORITY_FAST_FILTERED_BOOST + tC.Priority, ipFast.Priority);
        Assert.Equal(Enum_TestRunStatus.Queued, inPlaceQueue.GetRun(ipFast.RunId)!.Status);
        inPlaceRunner.ReleaseAll();
        await inPlaceQueue.WaitForCompletionAsync(ipSlow.RunId, CancellationToken.None);
        await inPlaceQueue.WaitForCompletionAsync(ipFast.RunId, CancellationToken.None);

        // QueuesPaused 同样严禁开启 +1 快速通道
        runtime.SetWorkspaceIsolationState(Enum_WorkspaceIsolationMode.Isolated, usesInPlaceWorkspace: false, reason: null);
        runtime.UpdateRuntimeSettings(dispatchPaused: null, maxConcurrency: null, queuesPaused: true);
        TestRunRecord pausedFast = await queue.EnqueueTaskTestRunAsync(tC.Id, verifyPreset: null, filter: "FastUnitTest", testTarget: null, fastSlot: true);
        Assert.Equal(Enum_TestRunStatus.Queued, queue.GetRun(pausedFast.RunId)!.Status);
        runtime.UpdateRuntimeSettings(dispatchPaused: null, maxConcurrency: null, queuesPaused: false);
        queue.NotifyConcurrencyLimitChanged();
        await queue.WaitForCompletionAsync(pausedFast.RunId, CancellationToken.None);
    }

    // 行为: VerifyScalePolicy 超限拦截交卷；grant_scale_waiver 豁免数量上限；DisallowedPatterns 即使在豁免下也绝不放行
    [Fact]
    public async Task VerifyScalePolicy_BlocksOversizedTestDiff_WaivesNumericCaps_NeverWaivesDisallowedPatterns()
    {
        (string mainRepo, string wtRoot) = await InitGitRepoPairAsync("scale-guard");
        BoardProjectConfig cfg = new()
        {
            RepositoryId = "scale-guard-repo",
            RepositoryRoot = mainRepo,
            WorktreeRoot = wtRoot,
            DataDirectory = Path.Combine(_tempDir, "scale-data"),
            RequireTestBeforeSubmit = false,
            ReviewPolicy = Enum_ReviewPolicy.None,
            RequireParentAuditRound = false,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            VerifyScalePolicy = new VerifyScalePolicyConfig
            {
                Enabled = true,
                MaxAddedTestMethods = 2,
                MaxAddedTestLines = 40,
                MaxTotalAddedTestFiles = 5,
                DisallowedPatterns = ["Thread.Sleep"],
                BlockOnViolation = true
            }
        };

        string dbPath = cfg.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, cfg, notifier);
        TaskStorageService storage = new(taskRepo, cfg, notifier, att);
        TaskMessageService msg = new(taskRepo, new SqliteTaskMessageRepository(dbPath), notifier);
        TaskGovernanceService gov = new(taskRepo, govRepo, cfg, storage, notifier, msg);
        TaskBoardService board = new(taskRepo, cfg, notifier, null, null, msg, new BoardRuntimeController(cfg, notifier), null, att, storage, gov);
        GitWorkspaceManager gitMgr = new(cfg, _realProcessRunner);
        GitVcsWorkspaceProvider gitVcs = new(gitMgr, cfg, _realProcessRunner);

        TaskExecutionCoordinator coord = new(
            board, gitMgr, new HarnessAdapterRegistry([]), new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance, messageService: msg, vcsProvider: gitVcs,
            governanceService: gov, processRunner: _realProcessRunner);
        BoardMcpToolDispatcher mcp = new(
            board, coord, new HarnessAdapterRegistry([]), new SessionWakeHub(notifier),
            messageService: msg, vcsProvider: gitVcs, governanceService: gov);

        TaskItem parent = board.CreateTask(new CreateTaskRequest { Title = "缩放豁免授权父单", PublishImmediately = true });
        TaskItem t = board.CreateTask(new CreateTaskRequest
        {
            Title = "测试体量护栏工单",
            ParentTaskId = parent.Id,
            AutoMerge = true,
            AllowedScopes = ["Tests/**"],
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(x => x.Id == t.Id);
        VcsWorkspaceLease lease = await gitVcs.IsolateAsync(t, CancellationToken.None);
        board.BindExecutionContext(t.Id, "dev-scale", t.Title, lease.BranchName, lease.WorkspacePath);

        // 1) 新增 3 个 [Fact] 方法超过上限 2 -> 交卷抛出 TEST_SCALE_POLICY_VIOLATION，且建议不再误导自批
        await CommitFileAsync(lease.WorkspacePath, "Tests/ScaleTests.cs", """
            public class ScaleTests
            {
                [Fact] public void T1() {}
                [Fact] public void T2() {}
                [Fact] public void T3() {}
            }
            """, "add 3 facts");

        GovernanceGateException blockedEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coord.SubmitTaskDeliverableAsync(t.Id, "too many tests", CancellationToken.None, skipTestCheck: true));
        Assert.Equal("TEST_SCALE_POLICY_VIOLATION", blockedEx.Code);
        Assert.DoesNotContain(blockedEx.SuggestedActions, a => a.Contains("grant_scale_waiver", StringComparison.OrdinalIgnoreCase));

        // 1b) 授权校验：自批(fromTaskId==t.Id)、缺少 fromTaskId、伪造无关 fromTaskId、独立工单假冒 fromTaskId、<=0 上限、以及 MCP allowUnbounded=true 均必须被拒绝
        TaskItem standaloneTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "无父单的独立工单",
            AutoMerge = true,
            AllowedScopes = ["Tests/**"],
            PublishImmediately = true
        });
        foreach (object badArgs in new object[]
        {
            new { taskId = t.Id, action = "grant_scale_waiver", reason = "self bypass", maxAddedTestMethods = 5, fromTaskId = t.Id },
            new { taskId = t.Id, action = "grant_scale_waiver", reason = "wrong parent id", maxAddedTestMethods = 5, fromTaskId = standaloneTask.Id },
            new { taskId = standaloneTask.Id, action = "grant_scale_waiver", reason = "standalone spoof parent", maxAddedTestMethods = 5, fromTaskId = parent.Id },
            new { taskId = t.Id, action = "grant_scale_waiver", reason = "missing fromTaskId", maxAddedTestMethods = 5 },
            new { taskId = t.Id, action = "grant_scale_waiver", reason = "zero cap", maxAddedTestMethods = 0, fromTaskId = parent.Id },
            new { taskId = t.Id, action = "grant_scale_waiver", reason = "mcp unbounded", allowUnbounded = true, fromTaskId = parent.Id },
            new { taskId = t.Id, action = "grant_scale_waiver", reason = "no numeric caps", fromTaskId = parent.Id }
        })
        {
            using JsonDocument badRes = await CallMcpAsync(mcp, "board_manage_governance", badArgs);
            Assert.True(badRes.RootElement.TryGetProperty("error", out _) ||
                        badRes.RootElement.GetProperty("result").GetProperty("isError").GetBoolean());
        }
        // user:ui 渠道支持为独立工单授予 allowUnbounded 豁免；同时验证无提交 0 commit + 多 untracked 新增文件触发 MaxTotalAddedTestFiles 且建议不出现父单消息
        TaskItem standaloneZeroCommit = board.CreateTask(new CreateTaskRequest
        {
            Title = "0提交未跟踪文件数量测试",
            AutoMerge = true,
            AllowedScopes = ["Tests/**"],
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(x => x.Id == standaloneZeroCommit.Id);
        VcsWorkspaceLease zcLease = await gitVcs.IsolateAsync(standaloneZeroCommit, CancellationToken.None);
        board.BindExecutionContext(standaloneZeroCommit.Id, "dev-zc", standaloneZeroCommit.Title, zcLease.BranchName, zcLease.WorkspacePath);
        Directory.CreateDirectory(Path.Combine(zcLease.WorkspacePath, "Tests"));
        for (int fi = 1; fi <= 6; fi++)
        {
            await File.WriteAllTextAsync(Path.Combine(zcLease.WorkspacePath, "Tests", $"UntrackedOnly{fi}Tests.cs"), "// empty\n");
        }
        GovernanceGateException zcEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coord.SubmitTaskDeliverableAsync(standaloneZeroCommit.Id, "6 untracked files", CancellationToken.None, skipTestCheck: true));
        Assert.Equal("TEST_SCALE_POLICY_VIOLATION", zcEx.Code);
        Assert.Contains("文件数", zcEx.Message);
        Assert.DoesNotContain(zcEx.SuggestedActions, a => a.Contains("board_send_message", StringComparison.OrdinalIgnoreCase));
        Assert.DoesNotContain(zcEx.SuggestedActions, a => a.Contains("看板 UI", StringComparison.Ordinal));
        Assert.Contains(zcEx.SuggestedActions, a => a.Contains($"agentboard gov grant-scale-waiver {standaloneZeroCommit.Id}", StringComparison.Ordinal));
        Assert.Contains(zcEx.SuggestedActions, a => a.Contains($"POST /api/tasks/{standaloneZeroCommit.Id}/governance/grant-scale-waiver", StringComparison.Ordinal));

        TaskScaleWaiver uiUnbounded = gov.GrantScaleWaiver(standaloneTask.Id, "人工UI放行", "user", allowUnbounded: true, approvalSource: "user:ui");
        Assert.True(uiUnbounded.AllowUnbounded);

        // 2) 通过 MCP grant_scale_waiver（由父单 fromTaskId 授权）仅传 maxAddedTestMethods=5（省略 maxAddedTestLines）时，策略默认 MaxAddedTestLines=40 依然生效
        await CommitFileAsync(lease.WorkspacePath, "Tests/ScaleTests.cs",
            "public class ScaleTests\n{\n" +
            string.Join("\n", Enumerable.Range(1, 45).Select(i => $"    // pad line {i}")) +
            "\n    [Fact] public void T1() {}\n    [Fact] public void T2() {}\n    [Fact] public void T3() {}\n}\n",
            "exceed 40 lines");
        VcsCandidateSnapshot oversizedSnap = await gitVcs.CaptureCandidateAsync(board.GetTaskDetail(t.Id)!.Task, CancellationToken.None);
        await CallMcpAsync(mcp, "board_manage_governance", new
        {
            taskId = t.Id,
            fromTaskId = parent.Id,
            action = "grant_scale_waiver",
            reason = "仅放宽方法数，未放宽行数",
            maxAddedTestMethods = 5,
            candidateFingerprint = oversizedSnap.Fingerprint
        });
        GovernanceGateException partialEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coord.SubmitTaskDeliverableAsync(t.Id, "partial waiver line limit", CancellationToken.None, skipTestCheck: true));
        Assert.Equal("TEST_SCALE_POLICY_VIOLATION", partialEx.Code);
        Assert.Contains("行数", partialEx.Message);

        // 放宽至 maxAddedTestLines=100 后继续验证禁用模式拦截
        using JsonDocument waiverRes = await CallMcpAsync(mcp, "board_manage_governance", new
        {
            taskId = t.Id,
            fromTaskId = parent.Id,
            action = "grant_scale_waiver",
            reason = "合法矩阵用例",
            maxAddedTestMethods = 5,
            maxAddedTestLines = 100,
            candidateFingerprint = oversizedSnap.Fingerprint
        });
        Assert.Equal(5, waiverRes.RootElement.GetProperty("result").GetProperty("structuredContent").GetProperty("waiver").GetProperty("maxAddedTestMethods").GetInt32());

        // 若再提交包含 DisallowedPatterns（Thread.Sleep）的改动，即使存在数量豁免仍必须拦截！
        await CommitFileAsync(lease.WorkspacePath, "Tests/ScaleTests.cs", """
            public class ScaleTests
            {
                [Fact] public void T1() { Thread.Sleep(10); }
                [Fact] public void T2() {}
                [Fact] public void T3() {}
            }
            """, "inject disallowed pattern");
        GovernanceGateException disallowedEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coord.SubmitTaskDeliverableAsync(t.Id, "contains sleep", CancellationToken.None, skipTestCheck: true));
        Assert.Equal("TEST_SCALE_POLICY_VIOLATION", disallowedEx.Code);
        Assert.Contains("Thread.Sleep", disallowedEx.Message);

        // 2b) 端到端 SubmitTaskDeliverableAsync 检查真实 Git worktree 中未提交/untracked 测试文件（含 porcelain "?? " 前缀解析）与路径遍历忽略
        string dirtyDir = Path.Combine(lease.WorkspacePath, "Tests");
        string dirtyFile = Path.Combine(dirtyDir, "DirtyTests.cs");
        await CommitFileAsync(lease.WorkspacePath, "Tests/ScaleTests.cs", """
            public class ScaleTests
            {
                [Fact] public void T1() {}
            }
            """, "reset to 1 fact");
        await File.WriteAllTextAsync(dirtyFile, """
            public class DirtyTests
            {
                [Fact] public void D1() {}
                [Fact] public void D2() {}
                [Fact] public void D3() {}
            }
            """);
        GovernanceGateException dirtySubmitEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coord.SubmitTaskDeliverableAsync(t.Id, "untracked oversized tests", CancellationToken.None, skipTestCheck: true));
        Assert.Equal("TEST_SCALE_POLICY_VIOLATION", dirtySubmitEx.Code);
        Assert.Contains("4", dirtySubmitEx.Message);
        File.Delete(dirtyFile);

        // 2c) 非 Git 回退与越界路径忽略校验
        string nonGitDir = Path.Combine(_tempDir, "non-git-scale");
        Directory.CreateDirectory(Path.Combine(nonGitDir, "Tests"));
        await File.WriteAllTextAsync(Path.Combine(nonGitDir, "Tests", "LocalTests.cs"), "[Fact] public void L1() {}\n[Fact] public void L2() {}\n[Fact] public void L3() {}\n");
        await File.WriteAllTextAsync(Path.Combine(_tempDir, "OutsideTests.cs"), "[Fact] public void Escaped() {}\n");
        TestDiffGuardResult nonGitEval = await TestDiffGuardEvaluator.EvaluateAsync(
            nonGitDir,
            baseRef: null,
            new Dictionary<string, VcsFileEntry>(StringComparer.OrdinalIgnoreCase)
            {
                ["Tests/LocalTests.cs"] = new() { RelativePath = "Tests/LocalTests.cs", ChangeKind = VcsFileChangeKind.Added },
                ["../OutsideTests.cs"] = new() { RelativePath = "../OutsideTests.cs", ChangeKind = VcsFileChangeKind.Added }
            },
            cfg.VerifyScalePolicy,
            activeWaiver: null,
            _realProcessRunner,
            supportsGitDiff: false);
        Assert.False(nonGitEval.Passed);
        Assert.Equal(3, nonGitEval.AddedTestMethods);

        // 移除 Thread.Sleep 后授予通用豁免（via 父单授权） -> 顺利交卷入合并队列
        await CommitFileAsync(lease.WorkspacePath, "Tests/ScaleTests.cs", """
            public class ScaleTests
            {
                [Fact] public void T1() {}
                [Fact] public void T2() {}
                [Fact] public void T3() {}
            }
            """, "clean sleep");
        await CallMcpAsync(mcp, "board_manage_governance", new
        {
            taskId = t.Id,
            fromTaskId = parent.Id,
            action = "grant_scale_waiver",
            reason = "干净后的合法矩阵用例",
            maxAddedTestMethods = 5,
            maxAddedTestLines = 100
        });
        await coord.SubmitTaskDeliverableAsync(t.Id, "valid with waiver", CancellationToken.None, skipTestCheck: true);
        Assert.Equal(Enum_TaskStatus.MergeQueued, board.GetTaskDetail(t.Id)!.Task.Status);
    }

    // 行为: AllowGuardedTestAutoExpand 仅对 1-5 个具体非配置测试文件路径自动批准；通配符/目录/配置/ExcludedScopes 严格拦截或转人工/仲裁
    [Fact]
    public void GuardedTestAutoExpand_ApprovesConcreteTestFiles_RejectsGlobsConfigsAndExcluded()
    {
        string dbPath = Path.Combine(_tempDir, "auto-expand.db");
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardProjectConfig cfg = new()
        {
            RepositoryRoot = _tempDir,
            DataDirectory = Path.Combine(_tempDir, "auto-expand-data"),
            AllowAgentSelfExpandScope = false,
            AllowGuardedTestAutoExpand = true
        };
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, cfg, notifier);
        TaskStorageService storage = new(taskRepo, cfg, notifier, att);
        TaskGovernanceService gov = new(taskRepo, govRepo, cfg, storage, notifier);
        TaskBoardService board = new(taskRepo, cfg, notifier, attachmentService: att, storageService: storage, governanceService: gov);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "受护栏测试自扩范围测试",
            AllowedScopes = ["Src/Feature.cs"],
            ExcludedScopes = ["Tests/ForbiddenTests.cs"],
            PublishImmediately = true
        });

        // 1) 具体测试文件路径 -> 自动批准
        var (okRev, autoOk, added) = gov.RequestExpandScope(
            task.Id,
            ["Tests/AgentBoard.Tests/NewFeatureTests.cs"],
            "补充同级单测",
            requestedBy: "agent");
        Assert.True(autoOk);
        Assert.Equal(Enum_ScopeRevisionStatus.Approved, okRev.Status);
        Assert.Equal("policy:guarded_test_auto", okRev.ApprovalSource);
        Assert.Single(added);

        // 2) 通配符 / 目录 / 无后缀及带点假目录路径 / 配置文件(.csproj/.fsproj/.slnx/.runsettings/.toml/.ini等) / 非测试路径 / >5 路径 -> 不得自批，进入 Pending
        foreach (string[] badReq in new[]
        {
            new[] { "Tests/**" },
            new[] { "Tests/Sub/" },
            new[] { "Tests/NewSuiteDir" },
            new[] { "Tests/NewSuite.Tests" },
            new[] { "Tests/AgentBoard.Tests/TestProj.csproj" },
            new[] { "Tests/AgentBoard.Tests/TestProj.fsproj" },
            new[] { "Tests/AgentBoard.Tests/TestProj.vbproj" },
            new[] { "Tests/AgentBoard.Tests/Native.vcxproj" },
            new[] { "Tests/AgentBoard.slnx" },
            new[] { "Tests/ci.runsettings" },
            new[] { "Tests/pyproject.toml" },
            new[] { "Tests/pytest.ini" },
            new[] { "Tests/appsettings.json" },
            new[] { "Src/OtherProd.cs" },
            new[] { "Tests/T1.cs", "Tests/T2.cs", "Tests/T3.cs", "Tests/T4.cs", "Tests/T5.cs", "Tests/T6.cs" }
        })
        {
            var (pendingRev, approved, _) = gov.RequestExpandScope(task.Id, badReq, "尝试越权路径");
            Assert.False(approved);
            Assert.Equal(Enum_ScopeRevisionStatus.Pending, pendingRev.Status);
        }

        // 3) 命中 ExcludedScopes -> 即使符合测试模式也严格抛出 EXCLUDED_SCOPE_FORBIDDEN
        GovernanceGateException exclEx = Assert.Throws<GovernanceGateException>(() =>
            gov.RequestExpandScope(task.Id, ["Tests/ForbiddenTests.cs"], "黑名单测试"));
        Assert.Equal("EXCLUDED_SCOPE_FORBIDDEN", exclEx.Code);
    }

    // 行为: EnableFastScopeArbiter 启用只读 Flash 仲裁器快速审批/驳回扩范围；escalate/异常时洁净清理并回退标准父单唤醒
    [Fact]
    public async Task FastScopeArbiter_HandlesApproveReject_AndCleanlyFallsBackToDesignerOnEscalate()
    {
        string repoDir = Path.Combine(_tempDir, "arbiter-repo");
        Directory.CreateDirectory(repoDir);
        string dbPath = Path.Combine(_tempDir, "arbiter.db");

        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardProjectConfig cfg = new()
        {
            RepositoryRoot = repoDir,
            DataDirectory = Path.Combine(_tempDir, "arbiter-data"),
            AllowAgentSelfExpandScope = false,
            AllowGuardedTestAutoExpand = false,
            EnableFastScopeArbiter = true,
            FastScopeArbiterTimeoutSeconds = 10,
            DefaultAdapter = "designer",
            DefaultModel = "pro-m",
            UserModelTiers = new UserModelTiersConfig
            {
                Flash = new UserModelTierConfig { AdapterName = "flash-arb", Model = "flash-m" }
            }
        };

        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, cfg, notifier);
        TaskStorageService storage = new(taskRepo, cfg, notifier, att);
        TaskMessageService msg = new(taskRepo, new SqliteTaskMessageRepository(dbPath), notifier);
        TaskGovernanceService gov = new(taskRepo, govRepo, cfg, storage, notifier, msg);
        TaskBoardService board = new(taskRepo, cfg, notifier, null, null, msg, new BoardRuntimeController(cfg, notifier), null, att, storage, gov);

        ArbiterFakeAdapter designerAdapter = new("designer", stayRunningOnPoll: true);
        ArbiterFakeAdapter flashAdapter = new("flash-arb", stayRunningOnPoll: false);
        TrackingHydrateVcsStub hydrateVcs = new(repoDir);
        HarnessAdapterRegistry registry = new([designerAdapter, flashAdapter]);
        ParentEscalationCoordinator escalationCoord = new(
            board, registry, new CollaborationWaitHub(board, msg, notifier), new SessionWakeHub(notifier),
            NullLogger<ParentEscalationCoordinator>.Instance, msg, gov, storage, hydrateVcs);

        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "仲裁父工单",
            AdapterName = "designer",
            PublishImmediately = true
        });
        TaskItem sibling = board.CreateTask(new CreateTaskRequest
        {
            Title = "兄弟子单",
            ParentTaskId = parent.Id,
            AllowedScopes = ["Src/SiblingModule/**"],
            PublishImmediately = true
        });
        Assert.NotNull(sibling);
        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "需要扩范围子单",
            ParentTaskId = parent.Id,
            AllowedScopes = ["Src/MyModule.cs"],
            ExcludedScopes = ["Src/Forbidden/**"],
            PublishImmediately = true
        });

        // A) decision = "approve" -> ReadOnly Flash 会话直接批准并归档，不打扰父单设计师
        flashAdapter.NextDecisionJson = """{"decision":"approve","reason":"低风险辅助文件，无兄弟冲突"}""";
        var (revApprove, auto1, _) = gov.RequestExpandScope(child.Id, ["Src/Helper.cs"], "提取常量辅助方法");
        Assert.False(auto1);
        bool handledA = await escalationCoord.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = parent.Id,
            ChildTaskId = child.Id,
            ChildTaskTitle = child.Title,
            EscalationKind = "ScopeExpandPending",
            PendingScopeRevisionId = revApprove.Id,
            RequestedPaths = ["Src/Helper.cs"],
            Reason = "提取常量辅助方法"
        }, CancellationToken.None);

        Assert.True(handledA);
        Assert.Empty(designerAdapter.Launches);
        AdapterLaunchRequest reqA = Assert.Single(flashAdapter.Launches);
        Assert.True(reqA.ReadOnlyMode);
        Assert.Equal(Enum_ReadOnlyModeKind.StrictNoNetwork, reqA.ReadOnlyModeKind);
        Assert.Equal(repoDir, reqA.WorktreePath);
        Assert.Equal("flash-m", reqA.ModelOverride);
        Assert.Contains("Src/SiblingModule/**", reqA.Prompt);
        Assert.Equal(Enum_ScopeRevisionStatus.Approved, govRepo.GetScopeRevisions(child.Id).Single(r => r.Id == revApprove.Id).Status);
        Assert.Single(flashAdapter.ArchivedSessions);
        Assert.Contains("Src/Helper.cs", hydrateVcs.HydratedPaths);

        // B) decision = "escalate" 且会话处于 Running -> 先 CancelSessionAsync 再 ArchiveSessionAsync，并回退唤醒父单设计师
        flashAdapter.StayRunning = true;
        flashAdapter.NextDecisionJson = """{"decision":"escalate","reason":"需评估架构耦合"}""";
        var (revEscalate, _, _) = gov.RequestExpandScope(child.Id, ["Src/SiblingModule/Shared.cs"], "改动共享模块");
        bool handledB = await escalationCoord.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = parent.Id,
            ChildTaskId = child.Id,
            ChildTaskTitle = child.Title,
            EscalationKind = "ScopeExpandPending",
            PendingScopeRevisionId = revEscalate.Id,
            RequestedPaths = ["Src/SiblingModule/Shared.cs"],
            Reason = "改动共享模块"
        }, CancellationToken.None);

        Assert.True(handledB);
        Assert.Equal(1, flashAdapter.CancelCalls);
        Assert.Equal(2, flashAdapter.ArchivedSessions.Count);
        Assert.Single(designerAdapter.Launches);
        Assert.Equal(Enum_ScopeRevisionStatus.Pending, govRepo.GetScopeRevisions(child.Id).Single(r => r.Id == revEscalate.Id).Status);

        // C) decision = "reject" -> 快速驳回并保持设计师静默
        flashAdapter.StayRunning = false;
        flashAdapter.NextDecisionJson = """{"decision":"reject","reason":"与兄弟子单冲突"}""";
        bool handledC = await escalationCoord.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = parent.Id,
            ChildTaskId = child.Id,
            ChildTaskTitle = child.Title,
            EscalationKind = "ScopeExpandPending",
            PendingScopeRevisionId = revEscalate.Id,
            RequestedPaths = ["Src/SiblingModule/Shared.cs"],
            Reason = "再次尝试"
        }, CancellationToken.None);

        Assert.True(handledC);
        Assert.Single(designerAdapter.Launches);
        Assert.Equal(Enum_ScopeRevisionStatus.Rejected, govRepo.GetScopeRevisions(child.Id).Single(r => r.Id == revEscalate.Id).Status);

        // D) 仲裁超时 + 并发 user:ui 先裁决 -> 超时安全 cancel+archive 并回退唤醒设计师；并发已裁决不抛异常且不覆写
        designerAdapter.StayRunning = false;
        flashAdapter.SuppressOutput = true;
        flashAdapter.StayRunning = true;
        cfg.FastScopeArbiterTimeoutSeconds = 1;
        var (revTimeout, _, _) = gov.RequestExpandScope(child.Id, ["Src/TimeoutFallback.cs"], "验证超时");
        bool handledD = await escalationCoord.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = parent.Id,
            ChildTaskId = child.Id,
            ChildTaskTitle = child.Title,
            EscalationKind = "ScopeExpandPending",
            PendingScopeRevisionId = revTimeout.Id,
            RequestedPaths = ["Src/TimeoutFallback.cs"],
            Reason = "验证超时"
        }, CancellationToken.None);
        Assert.True(handledD);
        Assert.Equal(2, flashAdapter.CancelCalls);
        Assert.Equal(2, designerAdapter.Launches.Count);

        // 并发测试：人工先批准，再调用仲裁 Approve 应命中事务内状态检查并安全收敛，不覆盖人工授权
        gov.ApproveExpandScope(child.Id, revTimeout.Id, approvalText: "人工先行放行", approvedBy: "user", approvalSource: "user:ui");
        flashAdapter.SuppressOutput = false;
        flashAdapter.StayRunning = false;
        flashAdapter.NextDecisionJson = """{"decision":"reject","reason":"滞后裁决"}""";
        bool handledRace = await escalationCoord.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = parent.Id,
            ChildTaskId = child.Id,
            ChildTaskTitle = child.Title,
            EscalationKind = "ScopeExpandPending",
            PendingScopeRevisionId = revTimeout.Id,
            RequestedPaths = ["Src/TimeoutFallback.cs"],
            Reason = "滞后尝试"
        }, CancellationToken.None);
        Assert.True(handledRace);
        Assert.Equal(2, designerAdapter.Launches.Count);
        Assert.Equal(Enum_ScopeRevisionStatus.Approved, govRepo.GetScopeRevisions(child.Id).Single(r => r.Id == revTimeout.Id).Status);

        // E) 主仓库 .agentboard.json 策略热重载：在主仓落盘开启 VerifyScalePolicy 后，无需重建服务即生效
        string mainCfgPath = Path.Combine(repoDir, BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME);
        await File.WriteAllTextAsync(mainCfgPath, JsonSerializer.Serialize(new
        {
            repositoryId = cfg.RepositoryId,
            allowAgentSelfExpandScope = false,
            verifyScalePolicy = new { enabled = true, maxAddedTestMethods = 1, maxAddedTestLines = 10, maxTotalAddedTestFiles = 1, blockOnViolation = true }
        }));
        Assert.True(BoardConfigHotReloader.TryRefreshMainConfigInPlace(cfg));
        Assert.True(cfg.VerifyScalePolicy.Enabled);
        Assert.Equal(1, cfg.VerifyScalePolicy.MaxAddedTestMethods);
    }

    private TaskItem CreateReadyTaskWithWorktree(TaskBoardService board, string repoRoot, string name)
    {
        string wt = Path.Combine(repoRoot, $"wt-{name}");
        Directory.CreateDirectory(wt);
        TaskItem t = board.CreateTask(new CreateTaskRequest { Title = name, PublishImmediately = true });
        board.TryClaimNextQueuedTask(item => item.Id == t.Id);
        board.BindExecutionContext(t.Id, $"sess-{name}", t.Title, branchName: null, worktreePath: wt);
        return board.GetTaskDetail(t.Id)!.Task;
    }

    private async Task<(string MainRepo, string WorktreeRoot)> InitGitRepoPairAsync(string name)
    {
        string remoteBare = Path.Combine(_tempDir, $"{name}-remote.git");
        string mainRepo = Path.Combine(_tempDir, $"{name}-main");
        string wtRoot = Path.Combine(_tempDir, $"{name}-wt");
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
        return (mainRepo, wtRoot);
    }

    private async Task CommitFileAsync(string workdir, string relPath, string content, string msg)
    {
        string full = Path.Combine(workdir, relPath.Replace('/', Path.DirectorySeparatorChar));
        Directory.CreateDirectory(Path.GetDirectoryName(full)!);
        await File.WriteAllTextAsync(full, content);
        await RunGitAsync(["add", "-A"], workdir);
        await RunGitAsync(["commit", "-m", msg], workdir);
    }

    private async Task RunGitAsync(IReadOnlyList<string> args, string workdir)
    {
        CommandExecutionResult res = await _realProcessRunner.RunAsync("git", args, workdir, TimeSpan.FromSeconds(30), CancellationToken.None);
        Assert.True(res.Succeeded, $"git {string.Join(' ', args)} failed: {res.CombinedOutput}");
    }

    private static async Task<JsonDocument> CallMcpAsync(BoardMcpToolDispatcher mcp, string name, object arguments)
    {
        string raw = (await mcp.HandleJsonRpcAsync(JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new { name, arguments }
        }), CancellationToken.None))!;
        return JsonDocument.Parse(raw);
    }

    private sealed class FailFastControllableRunner(
        string failCommandContains,
        bool waitForSlowBeforeFail = true,
        bool slowBlocksUntilCancelled = true) : IProcessRunner
    {
        private readonly TaskCompletionSource<bool> _slowEntered = new(TaskCreationOptions.RunContinuationsAsynchronously);
        private readonly TaskCompletionSource<bool> _failCompleted = new(TaskCreationOptions.RunContinuationsAsynchronously);

        public bool SlowCancelledByToken { get; private set; }
        public bool SlowFinishedBeforeReturn { get; private set; }
        public Action? OnSlowEntered { get; set; }

        public Task<CommandExecutionResult> RunAsync(string fileName, IReadOnlyList<string> arguments, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken) =>
            RunShellCommandAsync($"{fileName} {string.Join(' ', arguments)}", workingDirectory, timeout, cancellationToken);

        public async Task<CommandExecutionResult> RunShellCommandAsync(string shellCommand, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken)
        {
            if (shellCommand.Contains(failCommandContains, StringComparison.OrdinalIgnoreCase))
            {
                if (waitForSlowBeforeFail)
                {
                    await _slowEntered.Task.WaitAsync(TestAsyncWaitHelper.DefaultTimeout, cancellationToken).ConfigureAwait(false);
                }
                _failCompleted.TrySetResult(true);
                return new CommandExecutionResult { ExitCode = 1, StandardError = "boom" };
            }

            _slowEntered.TrySetResult(true);
            OnSlowEntered?.Invoke();
            try
            {
                if (slowBlocksUntilCancelled)
                {
                    await Task.Delay(Timeout.InfiniteTimeSpan, cancellationToken).ConfigureAwait(false);
                }
                else
                {
                    await _failCompleted.Task.WaitAsync(TestAsyncWaitHelper.DefaultTimeout, cancellationToken).ConfigureAwait(false);
                }
                return new CommandExecutionResult { ExitCode = 0, StandardOutput = "slow ok" };
            }
            catch (OperationCanceledException)
            {
                SlowCancelledByToken = true;
                throw;
            }
            finally
            {
                SlowFinishedBeforeReturn = true;
            }
        }
    }

    private sealed class GateableTestRunner : IProcessRunner
    {
        private readonly ConcurrentDictionary<string, TaskCompletionSource<bool>> _gates = new(StringComparer.OrdinalIgnoreCase);
        private readonly ConcurrentDictionary<string, TaskCompletionSource<bool>> _entered = new(StringComparer.OrdinalIgnoreCase);
        private volatile bool _releasedAll;
        public bool GateFastAsWell { get; set; }

        public Task WaitEnteredAsync(long taskId, string workingDirectory)
        {
            TaskCompletionSource<bool> tcs = _entered.GetOrAdd(workingDirectory, _ => new(TaskCreationOptions.RunContinuationsAsynchronously));
            return tcs.Task.WaitAsync(TestAsyncWaitHelper.DefaultTimeout);
        }

        public void ResetGates()
        {
            _releasedAll = false;
            _gates.Clear();
            _entered.Clear();
        }

        public void ReleaseAll()
        {
            _releasedAll = true;
            foreach (TaskCompletionSource<bool> gate in _gates.Values)
            {
                gate.TrySetResult(true);
            }
        }

        public Task<CommandExecutionResult> RunAsync(string fileName, IReadOnlyList<string> arguments, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken) =>
            RunShellCommandAsync($"{fileName} {string.Join(' ', arguments)}", workingDirectory, timeout, cancellationToken);

        public async Task<CommandExecutionResult> RunShellCommandAsync(string shellCommand, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken)
        {
            if (!GateFastAsWell && shellCommand.Contains("FastUnitTest", StringComparison.OrdinalIgnoreCase))
            {
                return new CommandExecutionResult { ExitCode = 0, StandardOutput = "fast ok" };
            }

            _entered.GetOrAdd(workingDirectory, _ => new(TaskCreationOptions.RunContinuationsAsynchronously)).TrySetResult(true);
            if (_releasedAll)
            {
                return new CommandExecutionResult { ExitCode = 0, StandardOutput = "preset ok" };
            }
            TaskCompletionSource<bool> gate = _gates.GetOrAdd(workingDirectory, _ => new(TaskCreationOptions.RunContinuationsAsynchronously));
            if (_releasedAll)
            {
                gate.TrySetResult(true);
            }
            await gate.Task.WaitAsync(cancellationToken).ConfigureAwait(false);
            return new CommandExecutionResult { ExitCode = 0, StandardOutput = "preset ok" };
        }
    }

    private sealed class ArbiterFakeAdapter(string name, bool stayRunningOnPoll) : IHarnessAdapter
    {
        private int _seq;
        private string? _outFile;
        public string Name { get; } = name;
        public bool IsAvailable => true;
        public string StatusSummary => "ready";
        public bool StayRunning { get; set; } = stayRunningOnPoll;
        public bool SuppressOutput { get; set; }
        public string NextDecisionJson { get; set; } = """{"decision":"approve","reason":"ok"}""";
        public List<AdapterLaunchRequest> Launches { get; } = [];
        public List<string> ArchivedSessions { get; } = [];
        public int CancelCalls { get; private set; }

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            Launches.Add(request);
            Match m = Regex.Match(request.Prompt, @"`([^`]*arbiter-scope-[^`]+\.json)`");
            _outFile = m.Success ? m.Groups[1].Value : null;
            return Task.FromResult(new AdapterLaunchResult { SessionId = $"{Name}-{Interlocked.Increment(ref _seq)}", SessionTitle = request.SessionTitle });
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
        {
            if (!SuppressOutput && !string.IsNullOrWhiteSpace(_outFile))
            {
                Directory.CreateDirectory(Path.GetDirectoryName(_outFile)!);
                File.WriteAllText(_outFile, NextDecisionJson, new UTF8Encoding(false));
            }
            return Task.FromResult(new AdapterSessionStatus
            {
                RunState = StayRunning ? Enum_SessionRunState.Running : Enum_SessionRunState.Idle
            });
        }

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
        {
            CancelCalls++;
            return Task.FromResult(true);
        }

        public Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken)
        {
            ArchivedSessions.Add(sessionId);
            return Task.FromResult(true);
        }

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class TrackingHydrateVcsStub(string repoRoot) : IVcsWorkspaceProvider
    {
        public List<string> HydratedPaths { get; } = [];
        public VcsCapabilities Capabilities => new()
        {
            VcsKind = Enum_VcsKind.Directory,
            EffectiveIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            UsesInPlaceWorkspace = false,
            SupportsLocalCommit = false
        };
        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) => Task.FromResult<string?>("base-1");
        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsWorkspaceLease { WorkspacePath = repoRoot, BaselineId = "base-1" });
        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken) => Task.CompletedTask;
        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>(StringComparer.OrdinalIgnoreCase));
        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsCandidateSnapshot { BaselineId = "base-1", Fingerprint = "fp-1", IsClean = true });
        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) => Task.FromResult<byte[]?>(null);
        public Task<VcsApplyResult> ApplyToBaselineAsync(TaskItem task, VcsCandidateSnapshot? expectedSubmittedCandidate, Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsApplyResult { Succeeded = true, DeliveredRef = "ref-1", TreeOrManifestHash = "fp-1" });
        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task HydrateExpandedScopesAsync(TaskItem task, IReadOnlyList<string> addedPaths, CancellationToken cancellationToken)
        {
            HydratedPaths.AddRange(addedPaths);
            return Task.CompletedTask;
        }
    }
}
