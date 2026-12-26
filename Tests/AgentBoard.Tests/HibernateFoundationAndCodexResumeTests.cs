using System.Collections.Concurrent;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Adapters.RemoteBridge;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class HibernateFoundationAndCodexResumeTests : IDisposable
{
    private readonly string _tempDir;

    public HibernateFoundationAndCodexResumeTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), $"agentboard-hibernate-base-{Guid.NewGuid():N}");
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
            // 忽略临时目录句柄释放延迟。
        }
    }

    // 行为: AgentBoard/BoardRuntimeController跨重启持久化DispatchPaused、QueuesPaused与HibernateActive并兼容旧格式
    [Fact]
    public void BoardRuntimeController_PersistsQueuesPausedAndHibernateActive_AcrossRestart_AndPreservesLegacyFormat()
    {
        string statePath = Path.Combine(_tempDir, "runtime-state.json");
        BoardProjectConfig config = new()
        {
            RepositoryName = "HibernatePersistRepo",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            MaxConcurrency = 4
        };
        BoardChangeNotifier notifier = new();

        // 1) persist=false 仅更新内存不写盘
        BoardRuntimeController transient = new(config, notifier, statePath);
        transient.SetHibernateState(hibernateActive: true, dispatchPaused: true, queuesPaused: true, persist: false);
        Assert.True(transient.HibernateActive);
        Assert.True(transient.DispatchPaused);
        Assert.True(transient.QueuesPaused);
        Assert.False(File.Exists(statePath));

        // 2) persist=true 原子写入并在重启后完整恢复
        BoardRuntimeController ctrl1 = new(config, notifier, statePath);
        ctrl1.SetHibernateState(hibernateActive: true, dispatchPaused: true, queuesPaused: true, persist: true);
        Assert.True(File.Exists(statePath));

        // 仅修改 dispatchPaused 不得覆盖已持久化的 queuesPaused 与 hibernateActive
        ctrl1.UpdateRuntimeSettings(dispatchPaused: true, maxConcurrency: 3);

        BoardRuntimeController ctrl2 = new(config, notifier, statePath);
        Assert.True(ctrl2.HibernateActive);
        Assert.True(ctrl2.DispatchPaused);
        Assert.True(ctrl2.QueuesPaused);

        // 3) 解除休眠并持久化后，再次重启恢复正常态
        ctrl2.SetHibernateState(hibernateActive: false, dispatchPaused: false, queuesPaused: false, persist: true);
        BoardRuntimeController ctrl3 = new(config, notifier, statePath);
        Assert.False(ctrl3.HibernateActive);
        Assert.False(ctrl3.DispatchPaused);
        Assert.False(ctrl3.QueuesPaused);

        // 4) 兼容旧版仅含 dispatchPaused 的 runtime-state.json
        string legacyPath = Path.Combine(_tempDir, "legacy-runtime-state.json");
        File.WriteAllText(legacyPath, """{"dispatchPaused":true}""", Encoding.UTF8);
        BoardRuntimeController legacyCtrl = new(config, notifier, legacyPath);
        Assert.True(legacyCtrl.DispatchPaused);
        Assert.False(legacyCtrl.QueuesPaused);
        Assert.False(legacyCtrl.HibernateActive);

        // 5) UpdateRuntimeSettings(..., persist: false) 仅更新内存不写盘、不污染已有 runtime-state.json
        string transientPath = Path.Combine(_tempDir, "transient-runtime-state.json");
        BoardRuntimeController transientOnly = new(config, notifier, transientPath);
        transientOnly.UpdateRuntimeSettings(dispatchPaused: null, maxConcurrency: null, queuesPaused: true, persist: false);
        Assert.True(transientOnly.QueuesPaused);
        Assert.False(File.Exists(transientPath));

        BoardRuntimeController persistedBase = new(config, notifier, statePath);
        Assert.False(persistedBase.QueuesPaused);
        persistedBase.UpdateRuntimeSettings(dispatchPaused: null, maxConcurrency: null, queuesPaused: true, persist: false);
        Assert.True(persistedBase.QueuesPaused);
        BoardRuntimeController afterRestart = new(config, notifier, statePath);
        Assert.False(afterRestart.QueuesPaused);
    }

    // 行为: AgentBoard/TaskBoardService支持UserPaused挂起与恢复、保留执行上下文并在BoardSnapshot中暴露休眠统计
    [Fact]
    public void TaskBoardService_MarkUserPaused_ListAndRestore_PreservesContextAndBoardSnapshot()
    {
        string dbPath = Path.Combine(_tempDir, "board-userpaused.db");
        BoardProjectConfig config = new()
        {
            RepositoryName = "UserPausedRepo",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            MaxConcurrency = 4
        };
        BoardChangeNotifier notifier = new();
        SqliteTaskRepository repo = new(dbPath);
        repo.Initialize();
        TaskBoardService board = new(repo, config, notifier);

        TaskItem runTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "运行中低优单",
            Priority = 50,
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(_ => true);
        board.BindWorktreeLocation(runTask.Id, "task/t-1", Path.Combine(_tempDir, "wt-1"), "base-sha-run");
        board.BindExecutionContext(runTask.Id, "sess-run-1", "运行会话", "task/t-1", Path.Combine(_tempDir, "wt-1"));

        TaskItem planTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "规划中高优单",
            Priority = 90,
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(_ => true);
        board.BindWorktreeLocation(planTask.Id, "task/t-2", Path.Combine(_tempDir, "wt-2"), "base-sha-plan");
        board.BindExecutionContext(planTask.Id, "sess-plan-2", "规划会话", "task/t-2", Path.Combine(_tempDir, "wt-2"));

        TaskItem queuedTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "排队中单",
            Priority = 60,
            PublishImmediately = true
        });

        TaskItem externalTask = board.AttachExistingSession(
            new AttachSessionTaskRequest { SessionId = "ext-sess-1" },
            "外部会话单",
            "base-ext");

        // Queued 与 ExternalSession 不允许休眠挂起
        Assert.Throws<InvalidOperationException>(() => board.MarkTaskUserPaused(queuedTask.Id, "休眠", "user"));
        Assert.Throws<InvalidOperationException>(() => board.MarkTaskUserPaused(externalTask.Id, "休眠", "user"));

        board.Runtime.SetHibernateState(hibernateActive: true, dispatchPaused: true, queuesPaused: true, persist: false);
        TaskItem pausedRun = board.MarkTaskUserPaused(runTask.Id, "夜间一键休眠", "user");
        TaskItem pausedPlan = board.MarkTaskUserPaused(planTask.Id, "夜间一键休眠", "performance-plan");

        // 幂等重复挂起不抛错
        TaskItem pausedRunAgain = board.MarkTaskUserPaused(runTask.Id, "重复休眠", "user");
        Assert.Equal(Enum_TaskStatus.Waiting, pausedRunAgain.Status);
        Assert.Equal(Enum_WaitKind.UserPaused, pausedRunAgain.WaitKind);

        Assert.Equal(Enum_TaskStatus.Waiting, pausedRun.Status);
        Assert.Equal(Enum_WaitKind.UserPaused, pausedRun.WaitKind);
        Assert.Equal(Enum_TaskStatus.Running, pausedRun.WaitResumeStatus);
        Assert.Null(pausedRun.WaitTimeoutAtUtc);
        Assert.Equal("sess-run-1", pausedRun.SessionId);
        Assert.Equal("task/t-1", pausedRun.BranchName);
        Assert.Equal(Path.Combine(_tempDir, "wt-1"), pausedRun.WorktreePath);
        Assert.Equal("base-sha-run", pausedRun.BaselineCommitHash);

        Assert.Equal(Enum_TaskStatus.Waiting, pausedPlan.Status);
        Assert.Equal(Enum_WaitKind.UserPaused, pausedPlan.WaitKind);
        Assert.Equal(Enum_TaskStatus.Planning, pausedPlan.WaitResumeStatus);
        Assert.Null(pausedPlan.WaitTimeoutAtUtc);
        Assert.Equal("sess-plan-2", pausedPlan.SessionId);

        // UserPaused 工单不可被协作等待覆盖或常规等待唤醒绕过
        Assert.Throws<InvalidOperationException>(() =>
            board.BeginWaitingForTasks(runTask.Id, [queuedTask.Id], Enum_WaitMode.All, 60, "尝试覆盖"));
        Assert.Throws<InvalidOperationException>(() =>
            board.ResumeFromWaiting(runTask.Id, "尝试常规唤醒"));

        // BoardSnapshot 暴露 HibernateActive 与 UserPausedTaskCount，并释放执行槽
        BoardSnapshot snap = board.GetBoardSnapshot();
        Assert.True(snap.HibernateActive);
        Assert.Equal(2, snap.UserPausedTaskCount);
        Assert.Equal(0, snap.ActiveSlotCount);

        // ListUserPausedTasks 按优先级降序排列
        IReadOnlyList<TaskItem> pausedList = board.ListUserPausedTasks();
        Assert.Equal(2, pausedList.Count);
        Assert.Equal(planTask.Id, pausedList[0].Id);
        Assert.Equal(runTask.Id, pausedList[1].Id);

        // 模拟服务重启：重新打开 SQLite 仓库校验 UserPaused 持久化
        SqliteTaskRepository reloadedRepo = new(dbPath);
        reloadedRepo.Initialize();
        TaskBoardService reloadedBoard = new(reloadedRepo, config, notifier);
        IReadOnlyList<TaskItem> reloadedPaused = reloadedBoard.ListUserPausedTasks();
        Assert.Equal(2, reloadedPaused.Count);
        Assert.Equal(Enum_TaskStatus.Planning, reloadedPaused[0].WaitResumeStatus);
        Assert.Equal("sess-plan-2", reloadedPaused[0].SessionId);

        // 恢复为原状态并清空等待字段
        TaskItem resumedPlan = reloadedBoard.RestoreUserPausedTaskForResume(planTask.Id, "人工一键恢复");
        TaskItem resumedRun = reloadedBoard.RestoreUserPausedTaskForResume(runTask.Id, "人工一键恢复");
        Assert.Equal(Enum_TaskStatus.Planning, resumedPlan.Status);
        Assert.Equal(Enum_WaitKind.None, resumedPlan.WaitKind);
        Assert.Null(resumedPlan.WaitResumeStatus);
        Assert.Null(resumedPlan.WaitReason);
        Assert.Equal("sess-plan-2", resumedPlan.SessionId);
        Assert.Equal("base-sha-plan", resumedPlan.BaselineCommitHash);

        Assert.Equal(Enum_TaskStatus.Running, resumedRun.Status);
        Assert.Equal(Enum_WaitKind.None, resumedRun.WaitKind);
        Assert.Equal("sess-run-1", resumedRun.SessionId);
        Assert.Equal("base-sha-run", resumedRun.BaselineCommitHash);
        Assert.Empty(reloadedBoard.ListUserPausedTasks());
        Assert.Equal(0, reloadedBoard.GetBoardSnapshot().UserPausedTaskCount);
    }

    // 行为: AgentBoard/ExternalSessionMonitor在休眠态与UserPaused工单下跳过超时恢复、孤儿退回与Stale告警
    [Fact]
    public async Task ExternalSessionMonitor_SkipsUserPausedAndHibernateActive_WithoutRequeueOrStale()
    {
        string dbPath = Path.Combine(_tempDir, "board-monitor.db");
        BoardProjectConfig config = new()
        {
            RepositoryName = "MonitorHibernateRepo",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            BaseBranch = "main",
            MaxConcurrency = 4,
            StaleSessionIdleSeconds = 30,
            OrphanDispatchGraceSeconds = 0
        };
        BoardChangeNotifier notifier = new();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskMessageRepository msgRepo = new(dbPath);
        TaskMessageService msgService = new(taskRepo, msgRepo, notifier);
        TaskBoardService board = new(taskRepo, config, notifier, messageService: msgService);
        MergeWaitHub mergeWaitHub = new(board, notifier);
        SessionWakeHub wakeHub = new(notifier);
        CollaborationWaitHub collabWaitHub = new(board, msgService, notifier);
        TestExecutionQueueService testQueue = new(board, new ProcessRunner(), notifier, NullLogger<TestExecutionQueueService>.Instance);

        FakeMonitorAdapter adapter = new() { NextRunState = Enum_SessionRunState.NotFound };
        HarnessAdapterRegistry registry = new([adapter]);
        FakeMonitorVcsProvider fakeVcs = new(_tempDir);
        TaskExecutionCoordinator coordinator = new(
            board,
            registry,
            wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            fakeVcs,
            collaborationWaitHub: collabWaitHub,
            mergeWaitHub: mergeWaitHub,
            messageService: msgService);
        ExternalSessionMonitorBackgroundService monitor = new(
            board,
            coordinator,
            collabWaitHub,
            mergeWaitHub,
            testQueue,
            NullLogger<ExternalSessionMonitorBackgroundService>.Instance,
            fakeVcs,
            wakeHub);

        // 1) UserPaused 工单在 SweepExpiredWaitingTasks 下绝不被自动唤醒
        TaskItem pausedTask = board.CreateTask(new CreateTaskRequest { Title = "已休眠单", PublishImmediately = true });
        board.TryClaimNextQueuedTask(_ => true);
        board.BindExecutionContext(pausedTask.Id, "sess-paused-1", "休眠会话", "task/t-1", _tempDir);
        board.MarkTaskUserPaused(pausedTask.Id, "休眠挂起", "user");

        monitor.SweepExpiredWaitingTasks();
        TaskItem pausedAfterSweep = board.GetTask(pausedTask.Id)!;
        Assert.Equal(Enum_TaskStatus.Waiting, pausedAfterSweep.Status);
        Assert.Equal(Enum_WaitKind.UserPaused, pausedAfterSweep.WaitKind);

        // 2) HibernateActive=true 时，孤儿无会话 Running 单与 NotFound 会话均跳过退回与 Stale 告警
        TaskItem orphanRunning = board.CreateTask(new CreateTaskRequest { Title = "休眠态无会话单", PublishImmediately = true });
        board.TryClaimNextQueuedTask(_ => true);
        TaskItem boundRunning = board.CreateTask(new CreateTaskRequest { Title = "休眠态远端缺失单", PublishImmediately = true });
        board.TryClaimNextQueuedTask(_ => true);
        board.BindExecutionContext(boundRunning.Id, "sess-missing-2", "远端缺失会话", "task/t-2", _tempDir);

        // 先模拟在非休眠时打上 Stale，随后进入休眠，巡检应清空 Stale 并跳过退回
        board.Runtime.ReplaceStaleSessionTaskIds([boundRunning.Id]);
        Assert.True(board.Runtime.IsStaleSession(boundRunning.Id));

        board.Runtime.SetHibernateState(hibernateActive: true, dispatchPaused: true, queuesPaused: true, persist: false);
        await monitor.PollManagedSessionHealthAsync(DateTimeOffset.UtcNow, CancellationToken.None);

        Assert.Equal(Enum_TaskStatus.Running, board.GetTask(orphanRunning.Id)!.Status);
        Assert.Equal(Enum_TaskStatus.Running, board.GetTask(boundRunning.Id)!.Status);
        Assert.False(board.Runtime.IsStaleSession(boundRunning.Id));
        Assert.Empty(board.Runtime.GetStaleSessionTaskIds());
        Assert.Equal(0, adapter.StatusPollCount);
    }

    // 行为: AgentBoard/TestExecutionQueueService休眠挂起优雅中止运行中测试并释放槽位，不将工单标为Failed也不回滚工作区
    [Fact]
    public async Task TestExecutionQueue_SuspendRunningTestsForHibernate_CancelsRunningWithoutFailingTaskOrTouchingWorktree()
    {
        string dbPath = Path.Combine(_tempDir, "board-testqueue.db");
        BoardProjectConfig config = new()
        {
            RepositoryName = "HibernateTestQueueRepo",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            MaxConcurrency = 6,
            MaxConcurrentTestRuns = 2,
            VerifyCommands = ["echo run-step"]
        };
        BoardChangeNotifier notifier = new();
        SqliteTaskRepository repo = new(dbPath);
        repo.Initialize();
        TaskBoardService board = new(repo, config, notifier);
        CancellableBlockingProcessRunner runner = new();
        TestExecutionQueueService queue = new(board, runner, notifier, NullLogger<TestExecutionQueueService>.Instance);

        TaskItem t1 = CreateRunningTaskWithWorktree(board, "运行测试单1", "wt-run-1");
        TaskItem t2 = CreateRunningTaskWithWorktree(board, "运行测试单2", "wt-run-2");
        TaskItem t3 = CreateRunningTaskWithWorktree(board, "排队测试单3", "wt-queued-3");

        // 模拟 InPlaceBackup 预备份与工作区修改文件，确保休眠挂起测试绝不回滚或删除它们
        string sentinelWorktreeFile = Path.Combine(t1.WorktreePath!, "dirty-work.txt");
        string sentinelBackupFile = Path.Combine(_tempDir, "inplace-backup-manifest.json");
        await File.WriteAllTextAsync(sentinelWorktreeFile, "keep-me", Encoding.UTF8);
        await File.WriteAllTextAsync(sentinelBackupFile, "{\"preserved\":true}", Encoding.UTF8);

        TestRunRecord r1 = queue.EnqueueTaskTestRun(t1.Id);
        TestRunRecord r2 = queue.EnqueueTaskTestRun(t2.Id);
        await runner.WaitUntilStartedCountAsync(2);
        TestRunRecord r3 = queue.EnqueueTaskTestRun(t3.Id);

        Assert.Equal(2, queue.ActiveCount);
        Assert.Equal(Enum_TestRunStatus.Queued, queue.GetRun(r3.RunId)!.Status);

        // 进入休眠并中止所有运行与排队中测试
        board.Runtime.SetHibernateState(hibernateActive: true, dispatchPaused: true, queuesPaused: true, persist: false);
        int suspendedCount = await queue.SuspendRunningTestsForHibernateAsync(CancellationToken.None);

        Assert.Equal(3, suspendedCount);
        Assert.Equal(0, queue.ActiveCount);

        TestRunRecord done1 = queue.GetRun(r1.RunId)!;
        TestRunRecord done2 = queue.GetRun(r2.RunId)!;
        TestRunRecord done3 = queue.GetRun(r3.RunId)!;
        Assert.Equal(Enum_TestRunStatus.Cancelled, done1.Status);
        Assert.Equal(Enum_TestRunStatus.Cancelled, done2.Status);
        Assert.Equal(Enum_TestRunStatus.Cancelled, done3.Status);
        Assert.Contains("休眠挂起", done1.Summary);
        Assert.Contains("休眠挂起", done2.Summary);
        Assert.Contains("休眠挂起", done3.Summary);

        // 工单保持 Running（绝不被标为 Failed），无失败证据，工作区与备份文件完好无损
        Assert.Equal(Enum_TaskStatus.Running, board.GetTask(t1.Id)!.Status);
        Assert.Equal(Enum_TaskStatus.Running, board.GetTask(t2.Id)!.Status);
        Assert.Null(queue.GetLatestFailureEvidence(t1.Id));
        Assert.Null(queue.GetLatestFailureEvidence(t2.Id));
        Assert.Equal("keep-me", await File.ReadAllTextAsync(sentinelWorktreeFile, Encoding.UTF8));
        Assert.Equal("{\"preserved\":true}", await File.ReadAllTextAsync(sentinelBackupFile, Encoding.UTF8));

        // 正在持有合并验证外部租约（MergeVerify）的任务绝不被 SuspendRunningTestsForHibernateAsync 强杀
        board.Runtime.SetActiveMergeTaskId(t3.Id);
        TaskCompletionSource<bool> mergeEntered = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource<bool> releaseMerge = new(TaskCreationOptions.RunContinuationsAsynchronously);
        Task<string> mergeVerifyTask = queue.RunWithMergeVerifySlotAsync(
            t3.Id,
            t3.Title,
            "default",
            async (_, _) =>
            {
                mergeEntered.TrySetResult(true);
                await releaseMerge.Task;
                return "merge-preserved";
            },
            CancellationToken.None);

        await mergeEntered.Task.WaitAsync(TimeSpan.FromSeconds(5));
        int cancelledDuringMerge = await queue.SuspendRunningTestsForHibernateAsync(CancellationToken.None);
        Assert.Equal(0, cancelledDuringMerge);
        releaseMerge.TrySetResult(true);
        Assert.Equal("merge-preserved", await mergeVerifyTask.WaitAsync(TimeSpan.FromSeconds(5)));
    }

    // 行为: AgentBoard/五大Harness中断能力位与会话原地续跑能力位矩阵及快照负载一致
    [Fact]
    public void AllFiveHarnesses_CapabilitiesMatrix_SupportsInterruptWithoutArchiveAndSessionResume()
    {
        string agConnPath = Path.Combine(_tempDir, "ag-conn.json");
        using HttpClient httpClient = new();
        IHarnessAdapter antigravity = new AntigravityHarnessAdapter(new AntigravityConnectionStore(agConnPath), httpClient);
        IHarnessAdapter paseo = new PaseoHarnessAdapter(new DummyPaseoCliRunner(), _tempDir);
        IHarnessAdapter remoteBridge = new RemoteBridgeHarnessAdapter(
            new RemoteBridgeRegistration
            {
                AdapterName = "dsh",
                DisplayName = "DeepSeek Harness",
                BaseUrl = "http://127.0.0.1:43123"
            },
            new DummyHttpClientFactory(httpClient));
        IHarnessAdapter claudeCode = new CliHarnessAdapter(new CliHarnessProfile
        {
            Name = AdapterConsts.ADAPTER_CLAUDE_CODE,
            Executable = "claude",
            ArgumentTemplates = ["--session-id", "{sessionId}", "-p", "{prompt}"],
            ResumeArgumentTemplates = ["--resume", "{sessionId}", "-p", "{prompt}"],
            UseGuidSessionId = true,
            PromptProfile = HarnessPromptProfile.ClaudeCode
        });
        IHarnessAdapter codex = new CliHarnessAdapter(new CliHarnessProfile
        {
            Name = AdapterConsts.ADAPTER_CODEX,
            Executable = "codex",
            ArgumentTemplates = ["exec", "--json", "{prompt}"],
            ResumeArgumentTemplates = ["exec", "resume", "{sessionId}", "{prompt}"],
            CaptureNativeSessionIdFromOutput = true,
            SessionIdStorePath = Path.Combine(_tempDir, CliHarnessAdapter.CODEX_SESSION_MAP_FILE_NAME),
            PromptProfile = HarnessPromptProfile.Codex
        });

        // Antigravity 与 Generic：不支持不归档中断、不支持原地续跑
        Assert.False(antigravity.Capabilities.SupportsInterruptWithoutArchive);
        Assert.False(antigravity.Capabilities.SupportsSessionResume);
        Assert.False(HarnessCapabilities.CreateDefault("generic").SupportsInterruptWithoutArchive);
        Assert.False(HarnessCapabilities.CreateDefault("generic").SupportsSessionResume);
        Assert.False(HarnessPromptProfile.Generic.SupportsInterruptWithoutArchive);
        Assert.False(HarnessPromptProfile.Generic.SupportsSessionResume);

        // Paseo / Claude Code / Codex / RemoteBridge (DeepSeek Harness)：均支持不归档中断与原地续跑
        foreach (IHarnessAdapter adapter in new[] { paseo, claudeCode, codex, remoteBridge })
        {
            Assert.True(adapter.Capabilities.SupportsInterruptWithoutArchive, adapter.Name);
            Assert.True(adapter.Capabilities.SupportsSessionResume, adapter.Name);
        }

        // 未启用 UseGuidSessionId 且未启用 CaptureNativeSessionIdFromOutput 的普通 CLI 诚实返回 SupportsSessionResume=false
        IHarnessAdapter basicCli = new CliHarnessAdapter(new CliHarnessProfile
        {
            Name = "custom-cli",
            Executable = "custom",
            ArgumentTemplates = ["run", "{prompt}"],
            ResumeArgumentTemplates = ["resume", "{sessionId}", "{prompt}"]
        });
        Assert.True(basicCli.Capabilities.SupportsInterruptWithoutArchive);
        Assert.False(basicCli.Capabilities.SupportsSessionResume);

        // BoardSnapshotPayloadBuilder.BuildAdaptersPayload 暴露新能力位
        HarnessAdapterRegistry registry = new([antigravity, paseo, claudeCode, codex, remoteBridge]);
        string adaptersJson = JsonSerializer.Serialize(BoardSnapshotPayloadBuilder.BuildAdaptersPayload(registry));
        using JsonDocument doc = JsonDocument.Parse(adaptersJson);
        Dictionary<string, (bool Interrupt, bool Resume)> byName = new(StringComparer.OrdinalIgnoreCase);
        foreach (JsonElement elem in doc.RootElement.EnumerateArray())
        {
            string name = elem.GetProperty("name").GetString()!;
            JsonElement caps = elem.GetProperty("capabilities");
            byName[name] = (
                caps.GetProperty("supportsInterruptWithoutArchive").GetBoolean(),
                caps.GetProperty("supportsSessionResume").GetBoolean());
        }

        Assert.Equal((false, false), byName[AdapterConsts.ADAPTER_ANTIGRAVITY]);
        Assert.Equal((true, true), byName[AdapterConsts.ADAPTER_PASEO]);
        Assert.Equal((true, true), byName[AdapterConsts.ADAPTER_CLAUDE_CODE]);
        Assert.Equal((true, true), byName[AdapterConsts.ADAPTER_CODEX]);
        Assert.Equal((true, true), byName["dsh"]);
    }

    // 行为: AgentBoard/Codex原生thread_id解析支持JSON事件与文本格式并跨重启持久化及codex exec resume原地续跑
    [Fact]
    public async Task CodexCliAdapter_CapturesThreadIdFromJsonAndText_PersistsAcrossRestart_AndResumesInPlace()
    {
        // 1) 行级解析单元测试（JSON thread.started / 文本 session id: / 负例）
        Assert.True(CliHarnessAdapter.TryExtractNativeSessionIdFromLine(
            """{"type":"thread.started","thread_id":"0195a1b2-c3d4-7e5f-8a9b-0c1d2e3f4a5b"}""",
            out string parsedJsonId));
        Assert.Equal("0195a1b2-c3d4-7e5f-8a9b-0c1d2e3f4a5b", parsedJsonId);

        Assert.True(CliHarnessAdapter.TryExtractNativeSessionIdFromLine(
            "session id: 0195dead-beef-7000-8000-123456789abc",
            out string parsedTextId));
        Assert.Equal("0195dead-beef-7000-8000-123456789abc", parsedTextId);

        Assert.True(CliHarnessAdapter.TryExtractNativeSessionIdFromLine(
            "thread_id: thr_abcdef123456",
            out string parsedThreadId));
        Assert.Equal("thr_abcdef123456", parsedThreadId);

        Assert.False(CliHarnessAdapter.TryExtractNativeSessionIdFromLine("""{"type":"item.completed","text":"hello"}""", out _));
        Assert.False(CliHarnessAdapter.TryExtractNativeSessionIdFromLine("short: abc", out _));

        // 2) 轻量 .cmd/.sh 假 Codex CLI（毫秒级完成，严禁冷启动 powershell.exe）：JSON stdout 捕获 + 跨重启持久化 + exec resume
        string storePath = Path.Combine(_tempDir, CliHarnessAdapter.CODEX_SESSION_MAP_FILE_NAME);
        string worktreeDir = Path.Combine(_tempDir, "codex-wt-1");
        Directory.CreateDirectory(worktreeDir);
        string resumeCapturePath = Path.Combine(_tempDir, "codex-resume-capture.txt");
        string fakeCodexJsonExe = CreateFakeCodexScript(
            "fake-codex-json",
            emitStdout: """{"type":"thread.started","thread_id":"0195-codex-json-thread-001"}""",
            emitStderr: null,
            resumeCapturePath: resumeCapturePath);

        CliHarnessProfile BuildCodexProfile(string exe) => new()
        {
            Name = AdapterConsts.ADAPTER_CODEX,
            Executable = exe,
            ArgumentTemplates = ["exec", "--json", "{prompt}"],
            ResumeArgumentTemplates = ["exec", "resume", "{sessionId}", "{prompt}"],
            CaptureNativeSessionIdFromOutput = true,
            SessionIdStorePath = storePath,
            OpenHintTemplate = "codex resume {sessionId}",
            PromptProfile = HarnessPromptProfile.Codex
        };

        CliHarnessAdapter adapterBeforeRestart = new(BuildCodexProfile(fakeCodexJsonExe), _tempDir);
        AdapterLaunchResult launched = await adapterBeforeRestart.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 35, Title = "Codex原位续跑测试", ExecutionMode = Enum_ExecutionMode.AutoImplement },
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            SessionTitle = "Codex原位续跑测试",
            Prompt = "initial-task-prompt",
            RepositoryRoot = _tempDir,
            WorktreePath = worktreeDir
        }, CancellationToken.None);

        await WaitUntilConditionAsync(
            () => adapterBeforeRestart.TryGetNativeSessionId(launched.SessionId, out string? id)
                  && string.Equals(id, "0195-codex-json-thread-001", StringComparison.Ordinal)
                  && File.Exists(storePath),
            "等待 Codex thread_id 实时捕获并落盘");

        Assert.Equal("codex resume 0195-codex-json-thread-001", adapterBeforeRestart.BuildSessionOpenHint(launched.SessionId));

        // 模拟服务端完全重启：新建 CliHarnessAdapter 从 codex-session-map.json 加载映射并原地续跑
        CliHarnessAdapter adapterAfterRestart = new(BuildCodexProfile(fakeCodexJsonExe), _tempDir);
        Assert.True(adapterAfterRestart.TryGetNativeSessionId(launched.SessionId, out string? reloadedThreadId));
        Assert.Equal("0195-codex-json-thread-001", reloadedThreadId);

        bool resumed = await adapterAfterRestart.SendPromptToSessionAsync(
            launched.SessionId,
            "continue-after-hibernate",
            CancellationToken.None);
        Assert.True(resumed);

        string capturedResumeLine = (await WaitAndReadNonEmptyTextAsync(resumeCapturePath, "等待 Codex resume 捕获文件生成")).Trim();
        Assert.Contains("0195-codex-json-thread-001", capturedResumeLine);
        Assert.Contains("continue-after-hibernate", capturedResumeLine);
        Assert.Contains(Path.GetFileName(worktreeDir), capturedResumeLine);

        // 3) 兼容 stderr 文本格式 `session id: ...` 捕获
        string stderrResumeCapture = Path.Combine(_tempDir, "codex-stderr-resume.txt");
        string fakeCodexTextExe = CreateFakeCodexScript(
            "fake-codex-text",
            emitStdout: null,
            emitStderr: "session id: 0195-codex-stderr-thread-002",
            resumeCapturePath: stderrResumeCapture);

        CliHarnessAdapter stderrAdapter = new(BuildCodexProfile(fakeCodexTextExe), _tempDir);
        AdapterLaunchResult textLaunched = await stderrAdapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 36, Title = "Codex文本格式测试", ExecutionMode = Enum_ExecutionMode.AutoImplement },
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            SessionTitle = "Codex文本格式测试",
            Prompt = "start-text",
            RepositoryRoot = _tempDir,
            WorktreePath = worktreeDir
        }, CancellationToken.None);

        await WaitUntilConditionAsync(
            () => stderrAdapter.TryGetNativeSessionId(textLaunched.SessionId, out string? id)
                  && string.Equals(id, "0195-codex-stderr-thread-002", StringComparison.Ordinal),
            "等待 Codex stderr session id 捕获");

        bool textResumed = await stderrAdapter.SendPromptToSessionAsync(textLaunched.SessionId, "resume-text", CancellationToken.None);
        Assert.True(textResumed);
        string stderrCaptured = await WaitAndReadNonEmptyTextAsync(stderrResumeCapture, "等待 Codex 文本模式 resume 捕获");
        Assert.Contains("0195-codex-stderr-thread-002", stderrCaptured);

        // 4) 未捕获到 thread_id 时，SendPromptToSessionAsync 必须诚实返回 false 以便降级为新会话续跑
        string fakeCodexSilentExe = CreateFakeCodexScript(
            "fake-codex-silent",
            emitStdout: "hello without thread id",
            emitStderr: null,
            resumeCapturePath: Path.Combine(_tempDir, "should-not-exist.txt"));

        CliHarnessAdapter silentAdapter = new(BuildCodexProfile(fakeCodexSilentExe), _tempDir);
        AdapterLaunchResult silentLaunched = await silentAdapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 37, Title = "无threadId降级测试", ExecutionMode = Enum_ExecutionMode.AutoImplement },
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            SessionTitle = "无threadId降级测试",
            Prompt = "start-silent",
            RepositoryRoot = _tempDir,
            WorktreePath = worktreeDir
        }, CancellationToken.None);

        await WaitUntilConditionAsync(
            () => silentAdapter.GetSessionStatusAsync(silentLaunched.SessionId, CancellationToken.None).GetAwaiter().GetResult().RunState == Enum_SessionRunState.Exited,
            "等待静默假 CLI 退出");

        bool silentResumed = await silentAdapter.SendPromptToSessionAsync(silentLaunched.SessionId, "try-resume", CancellationToken.None);
        Assert.False(silentResumed);
        Assert.False(File.Exists(Path.Combine(_tempDir, "should-not-exist.txt")));
    }

    // 行为: AgentBoard/Claude Code跨重启持久化会话工作目录，原地resume在原始Worktree目录中执行而非服务端当前目录
    [Fact]
    public async Task ClaudeCode_PersistsSessionWorkingDirectoryAcrossRestart_AndResumesInOriginalWorktree()
    {
        string storePath = Path.Combine(_tempDir, CliHarnessAdapter.CLAUDE_SESSION_MAP_FILE_NAME);
        string worktreeDir = Path.Combine(_tempDir, "claude-wt-dir");
        Directory.CreateDirectory(worktreeDir);
        string resumeCapturePath = Path.Combine(_tempDir, "claude-resume-capture.txt");

        string fakeClaudeExe = CreateFakeClaudeScript("fake-claude-resume", resumeCapturePath);
        CliHarnessProfile BuildClaudeProfile() => new()
        {
            Name = AdapterConsts.ADAPTER_CLAUDE_CODE,
            Executable = fakeClaudeExe,
            ArgumentTemplates = ["--session-id", "{sessionId}", "-p", "{prompt}"],
            ResumeArgumentTemplates = ["--resume", "{sessionId}", "-p", "{prompt}"],
            StdinArgumentTemplates = ["--session-id", "{sessionId}", "-p"],
            StdinResumeArgumentTemplates = ["--resume", "{sessionId}", "-p"],
            UseGuidSessionId = true,
            SessionIdStorePath = storePath,
            PromptProfile = HarnessPromptProfile.ClaudeCode
        };

        CliHarnessAdapter adapterBeforeRestart = new(BuildClaudeProfile(), fallbackWorkingDir: string.Empty);
        AdapterLaunchResult launched = await adapterBeforeRestart.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 135, Title = "Claude跨重启原地续跑", ExecutionMode = Enum_ExecutionMode.AutoImplement },
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            SessionTitle = "Claude跨重启原地续跑",
            Prompt = "initial-claude",
            RepositoryRoot = _tempDir,
            WorktreePath = worktreeDir
        }, CancellationToken.None);

        Assert.True(File.Exists(storePath));

        // 模拟服务重启：新实例无内存 _sessionWorkingDirs 且无 fallbackWorkingDir，必须从 claude-session-map.json 恢复工作目录
        CliHarnessAdapter adapterAfterRestart = new(BuildClaudeProfile(), fallbackWorkingDir: string.Empty);
        bool resumed = await adapterAfterRestart.SendPromptToSessionAsync(
            launched.SessionId,
            "resume-claude-in-worktree",
            CancellationToken.None);
        Assert.True(resumed);

        string captured = (await WaitAndReadNonEmptyTextAsync(resumeCapturePath, "等待 Claude resume 捕获文件生成")).Trim();
        Assert.Contains(launched.SessionId, captured);
        Assert.Contains("resume-claude-in-worktree", captured);
        Assert.Contains(Path.GetFileName(worktreeDir), captured);
    }

    // 行为: AgentBoard/休眠挂起托管测试队列同步取消排队中测试，且处于UserPaused态工单禁止在解冻后越权抢跑测试
    [Fact]
    public async Task TestExecutionQueue_SuspendForHibernate_CancelsQueuedTests_AndBlocksUserPausedTasksFromRunning()
    {
        BoardProjectConfig config = new()
        {
            RepositoryRoot = _tempDir,
            DataDirectory = Path.Combine(_tempDir, "test-queued-hibernate-data"),
            MaxConcurrentTestRuns = 1,
            VerifyCommands = ["echo ok"]
        };
        SqliteTaskRepository repo = new(config.ResolveDatabasePath());
        repo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(repo, config, notifier);

        TaskItem runningTask = CreateRunningTaskWithWorktree(board, "运行测试单", "wt-q-1");
        TaskItem queuedTask = CreateRunningTaskWithWorktree(board, "排队测试单", "wt-q-2");

        CancellableBlockingProcessRunner blockingRunner = new();
        TestExecutionQueueService testQueue = new(
            board,
            blockingRunner,
            notifier,
            NullLogger<TestExecutionQueueService>.Instance);

        TestRunRecord run1 = testQueue.EnqueueTaskTestRun(runningTask.Id);
        await blockingRunner.WaitUntilStartedCountAsync(1);
        TestRunRecord run2 = testQueue.EnqueueTaskTestRun(queuedTask.Id);
        Assert.Equal(Enum_TestRunStatus.Queued, testQueue.GetRun(run2.RunId)?.Status);

        // 休眠：运行中 + 排队中两个测试均须优雅取消且不将工单标为 Failed
        board.Runtime.SetHibernateState(hibernateActive: true, dispatchPaused: true, queuesPaused: true, persist: false);
        int suspended = await testQueue.SuspendRunningTestsForHibernateAsync(
            "休眠测试队列清空",
            TimeSpan.FromSeconds(5),
            CancellationToken.None);
        Assert.Equal(2, suspended);
        Assert.Equal(Enum_TestRunStatus.Cancelled, testQueue.GetRun(run1.RunId)?.Status);
        Assert.Equal(Enum_TestRunStatus.Cancelled, testQueue.GetRun(run2.RunId)?.Status);
        Assert.Equal(Enum_TaskStatus.Running, board.GetTask(runningTask.Id)?.Status);
        Assert.Equal(Enum_TaskStatus.Running, board.GetTask(queuedTask.Id)?.Status);

        // 模拟延后恢复的 UserPaused 工单在解冻后队列中仍有待跑测试：禁止在 UserPaused 期间启动测试
        board.MarkTaskUserPaused(queuedTask.Id, "延后恢复", "test");
        TestRunRecord pausedTaskRun = testQueue.EnqueueTaskTestRun(queuedTask.Id);
        board.Runtime.SetHibernateState(hibernateActive: false, dispatchPaused: false, queuesPaused: false, persist: false);
        testQueue.NotifyConcurrencyLimitChanged();
        await Task.Delay(120);

        Assert.Equal(0, testQueue.ActiveCount);
        Assert.Equal(Enum_TestRunStatus.Queued, testQueue.GetRun(pausedTaskRun.RunId)?.Status);
    }

    private string CreateFakeClaudeScript(string baseName, string resumeCapturePath)
    {
        if (OperatingSystem.IsWindows())
        {
            string cmdPath = Path.Combine(_tempDir, $"{baseName}.cmd");
            StringBuilder sb = new();
            sb.AppendLine("@echo off");
            sb.AppendLine("if /I \"%1\"==\"--resume\" (");
            sb.AppendLine($"  > \"{resumeCapturePath}\" echo %2^|%4^|%CD%");
            sb.AppendLine("  exit /b 0");
            sb.AppendLine(")");
            sb.AppendLine("exit /b 0");
            File.WriteAllText(cmdPath, sb.ToString(), new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
            return cmdPath;
        }
        else
        {
            string shPath = Path.Combine(_tempDir, $"{baseName}.sh");
            StringBuilder sb = new();
            sb.AppendLine("#!/bin/sh");
            sb.AppendLine("if [ \"$1\" = \"--resume\" ]; then");
            sb.AppendLine($"  printf '%s|%s|%s\\n' \"$2\" \"$4\" \"$(pwd)\" > \"{resumeCapturePath}\"");
            sb.AppendLine("  exit 0");
            sb.AppendLine("fi");
            sb.AppendLine("exit 0");
            File.WriteAllText(shPath, sb.ToString(), new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
            File.SetUnixFileMode(shPath, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
            return shPath;
        }
    }

    private string CreateFakeCodexScript(string baseName, string? emitStdout, string? emitStderr, string resumeCapturePath)
    {
        if (OperatingSystem.IsWindows())
        {
            string cmdPath = Path.Combine(_tempDir, $"{baseName}.cmd");
            StringBuilder sb = new();
            sb.AppendLine("@echo off");
            sb.AppendLine("if /I \"%1\"==\"exec\" if /I \"%2\"==\"resume\" (");
            sb.AppendLine($"  > \"{resumeCapturePath}\" echo %3^|%4^|%CD%");
            sb.AppendLine("  exit /b 0");
            sb.AppendLine(")");
            if (!string.IsNullOrEmpty(emitStdout))
            {
                string escapedOut = emitStdout.Replace("^", "^^").Replace("&", "^&").Replace("|", "^|").Replace("<", "^<").Replace(">", "^>");
                sb.AppendLine($"echo {escapedOut}");
            }
            if (!string.IsNullOrEmpty(emitStderr))
            {
                string escapedErr = emitStderr.Replace("^", "^^").Replace("&", "^&").Replace("|", "^|").Replace("<", "^<").Replace(">", "^>");
                sb.AppendLine($"echo {escapedErr} 1>&2");
            }
            sb.AppendLine("exit /b 0");
            File.WriteAllText(cmdPath, sb.ToString(), new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
            return cmdPath;
        }
        else
        {
            string shPath = Path.Combine(_tempDir, $"{baseName}.sh");
            StringBuilder sb = new();
            sb.AppendLine("#!/bin/sh");
            sb.AppendLine("if [ \"$1\" = \"exec\" ] && [ \"$2\" = \"resume\" ]; then");
            sb.AppendLine($"  printf '%s|%s|%s\\n' \"$3\" \"$4\" \"$(pwd)\" > \"{resumeCapturePath}\"");
            sb.AppendLine("  exit 0");
            sb.AppendLine("fi");
            if (!string.IsNullOrEmpty(emitStdout))
            {
                sb.AppendLine($"printf '%s\\n' '{emitStdout.Replace("'", "'\\''")}'");
            }
            if (!string.IsNullOrEmpty(emitStderr))
            {
                sb.AppendLine($"printf '%s\\n' '{emitStderr.Replace("'", "'\\''")}' >&2");
            }
            sb.AppendLine("exit 0");
            File.WriteAllText(shPath, sb.ToString(), new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
            File.SetUnixFileMode(shPath, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
            return shPath;
        }
    }

    private static async Task WaitUntilConditionAsync(Func<bool> predicate, string description, int timeoutMs = 15_000)
    {
        DateTimeOffset deadline = DateTimeOffset.UtcNow.AddMilliseconds(timeoutMs);
        while (DateTimeOffset.UtcNow < deadline)
        {
            if (predicate())
            {
                return;
            }

            await Task.Delay(30);
        }

        Assert.True(predicate(), $"等待条件超时：{description}");
    }

    private TaskItem CreateRunningTaskWithWorktree(TaskBoardService board, string title, string wtFolder)
    {
        string wtPath = Path.Combine(_tempDir, wtFolder);
        Directory.CreateDirectory(wtPath);
        TaskItem task = board.CreateTask(new CreateTaskRequest { Title = title, PublishImmediately = true });
        board.TryClaimNextQueuedTask(_ => true);
        board.BindExecutionContext(task.Id, $"sess-{task.Id}", title, $"task/t-{task.Id}", wtPath);
        return board.GetTask(task.Id)!;
    }

    private sealed class CancellableBlockingProcessRunner : IProcessRunner
    {
        private readonly ConcurrentDictionary<string, TaskCompletionSource<bool>> _gates = new(StringComparer.OrdinalIgnoreCase);
        private int _startedCount;

        public async Task WaitUntilStartedCountAsync(int expected)
        {
            DateTimeOffset deadline = DateTimeOffset.UtcNow.AddSeconds(10);
            while (Volatile.Read(ref _startedCount) < expected && DateTimeOffset.UtcNow < deadline)
            {
                await Task.Delay(20);
            }

            Assert.True(Volatile.Read(ref _startedCount) >= expected, $"等待测试进程启动数达到 {expected} 超时");
        }

        public Task<CommandExecutionResult> RunAsync(
            string executable,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            string output = arguments.Count > 0 && arguments[0] == "status" ? string.Empty : "mock-hash";
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = output });
        }

        public async Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            TaskCompletionSource<bool> gate = _gates.GetOrAdd(
                workingDirectory,
                _ => new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously));
            Interlocked.Increment(ref _startedCount);

            await gate.Task.WaitAsync(cancellationToken).ConfigureAwait(false);
            return new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" };
        }
    }

    private sealed class FakeMonitorAdapter : IHarnessAdapter
    {
        public string Name => AdapterConsts.ADAPTER_ANTIGRAVITY;
        public bool IsAvailable => true;
        public string StatusSummary => "ok";
        public Enum_SessionRunState NextRunState { get; set; } = Enum_SessionRunState.Running;
        public int StatusPollCount { get; private set; }

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = "fake-sess", SessionTitle = request.SessionTitle });

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
        {
            StatusPollCount++;
            return Task.FromResult(new AdapterSessionStatus { RunState = NextRunState });
        }

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class FakeMonitorVcsProvider(string root) : IVcsWorkspaceProvider
    {
        public VcsCapabilities Capabilities => VcsCapabilities.GitDefault;
        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) =>
            Task.FromResult<string?>("base-sha");
        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsWorkspaceLease
            {
                BranchName = $"task/t-{task.Id}",
                WorkspacePath = Path.Combine(root, $"wt-{task.Id}"),
                BaselineId = "base-sha"
            });
        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken) =>
            Task.CompletedTask;
        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlySet<string>?>(null);
        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsCandidateSnapshot { BaselineId = "base-sha", Fingerprint = "base-sha", CommitOrRevision = "base-sha", IsClean = true });
        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) =>
            Task.FromResult<byte[]?>(null);
        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmittedCandidate,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken) =>
            Task.FromResult(new VcsApplyResult { Succeeded = true, DeliveredRef = "base-sha" });
        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<string?> VerifyReadyForDeliveryAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<string?>("base-sha");
        public Task<VcsCommitInspection?> InspectCommitsAsync(TaskItem task, int maxCommits, bool includeDiffStat, CancellationToken cancellationToken) =>
            Task.FromResult<VcsCommitInspection?>(new VcsCommitInspection { TaskId = task.Id });
    }

    private static async Task<string> WaitAndReadNonEmptyTextAsync(string path, string description, int timeoutMs = 15000)
    {
        DateTime deadline = DateTime.UtcNow.AddMilliseconds(timeoutMs);
        while (DateTime.UtcNow < deadline)
        {
            if (File.Exists(path))
            {
                try
                {
                    using FileStream fs = new(path, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete);
                    using StreamReader reader = new(fs, Encoding.UTF8);
                    string content = await reader.ReadToEndAsync();
                    if (!string.IsNullOrWhiteSpace(content))
                    {
                        return content;
                    }
                }
                catch (IOException)
                {
                    // Windows 子进程刚重定向文件时可能短暂独占句柄，重试等待释放。
                }
            }

            await Task.Delay(30);
        }

        throw new TimeoutException($"等待超时：{description}（{path}）");
    }

    private sealed class DummyPaseoCliRunner : IPaseoCliRunner
    {
        public bool IsCliInstalled => false;
        public string? ResolvedCliPath => null;
        public bool SupportsDirectMultiLineArgs => true;
        public Task<PaseoCliResult> RunAsync(IReadOnlyList<string> arguments, string? workingDirectory, CancellationToken cancellationToken) =>
            Task.FromResult(new PaseoCliResult(1, string.Empty, "not installed"));
    }

    private sealed class DummyHttpClientFactory(HttpClient client) : IHttpClientFactory
    {
        public HttpClient CreateClient(string name) => client;
    }
}
