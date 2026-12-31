using System.Collections.Concurrent;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class CoreEngineDecompositionTests : IDisposable
{
    private readonly string _tempDir;

    public CoreEngineDecompositionTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), $"ab-core-decomp-{Guid.NewGuid():N}");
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

    // 行为: LiveSessionStatusProbeCache 并发同会话只穿透探测一次（单飞），TTL 内命中缓存，过期慢探测超时降级返回旧缓存并在完成后刷新
    [Fact]
    public async Task LiveSessionStatusProbeCache_DeduplicatesInFlightProbes_AndFallsBackToStaleCacheOnFastTimeout()
    {
        DateTimeOffset now = new(2026, 12, 26, 12, 0, 0, TimeSpan.Zero);
        ControlledProbeAdapter adapter = new("probe-adapter");
        HarnessAdapterRegistry registry = new([adapter]);
        LiveSessionStatusProbeCache cache = new(
            registry,
            cacheTtl: TimeSpan.FromSeconds(10),
            defaultFastTimeout: TimeSpan.FromMilliseconds(50),
            probeTimeout: TimeSpan.FromSeconds(5),
            maxCacheEntries: 4,
            utcNow: () => now);

        TaskItem runningTask = new()
        {
            Id = 101,
            Title = "Live probe task",
            Status = Enum_TaskStatus.Running,
            AdapterName = "probe-adapter",
            SessionId = "sess-101"
        };

        // 1) 两个并发请求共享同一次探测
        TaskCompletionSource<AdapterSessionStatus> firstGate = new(TaskCreationOptions.RunContinuationsAsynchronously);
        adapter.NextStatusTaskFactory = () => firstGate.Task;

        Task<AdapterSessionStatus?> call1 = cache.TryGetLiveSessionStatusFastAsync(runningTask, CancellationToken.None, TimeSpan.FromSeconds(10));
        Task<AdapterSessionStatus?> call2 = cache.TryGetLiveSessionStatusFastAsync(runningTask, CancellationToken.None, TimeSpan.FromSeconds(10));
        await adapter.WaitForProbeCountAsync(1);

        firstGate.SetResult(new AdapterSessionStatus
        {
            RunState = Enum_SessionRunState.Running,
            Summary = "v1"
        });

        AdapterSessionStatus? r1 = await call1;
        AdapterSessionStatus? r2 = await call2;
        Assert.Equal("v1", r1?.Summary);
        Assert.Equal("v1", r2?.Summary);
        Assert.Equal(1, adapter.ProbeCount);

        // 2) TTL 内再次调用直接命中缓存，不再穿透适配器
        now = now.AddSeconds(5);
        AdapterSessionStatus? cachedHit = await cache.TryGetLiveSessionStatusFastAsync(runningTask, CancellationToken.None);
        Assert.Equal("v1", cachedHit?.Summary);
        Assert.Equal(1, adapter.ProbeCount);

        // 3) 过期后慢探测触发快速超时，降级返回旧缓存 v1；后台探测完成后刷新为 v2
        now = now.AddSeconds(15);
        TaskCompletionSource<AdapterSessionStatus> secondGate = new(TaskCreationOptions.RunContinuationsAsynchronously);
        adapter.NextStatusTaskFactory = () => secondGate.Task;

        AdapterSessionStatus? staleFallback = await cache.TryGetLiveSessionStatusFastAsync(
            runningTask,
            CancellationToken.None,
            timeout: TimeSpan.FromMilliseconds(30));
        Assert.Equal("v1", staleFallback?.Summary);
        await adapter.WaitForProbeCountAsync(2);

        secondGate.SetResult(new AdapterSessionStatus
        {
            RunState = Enum_SessionRunState.Idle,
            Summary = "v2"
        });

        // 等待后台探测写入缓存后验证命中新值 v2
        AdapterSessionStatus? refreshed = null;
        await TestAsyncWaitHelper.WaitUntilAsync(
            async () =>
            {
                refreshed = await cache.TryGetLiveSessionStatusFastAsync(runningTask, CancellationToken.None, TimeSpan.FromMilliseconds(50));
                return refreshed?.Summary == "v2";
            },
            failureMessage: "等待后台探测刷新缓存至 v2 超时");
        Assert.Equal("v2", refreshed?.Summary);

        // 4) 终态或归档工单短路不探测
        TaskItem doneTask = new()
        {
            Id = 102,
            Title = "Done task",
            Status = Enum_TaskStatus.Done,
            AdapterName = "probe-adapter",
            SessionId = "sess-102"
        };
        Assert.Null(await cache.TryGetLiveSessionStatusFastAsync(doneTask, CancellationToken.None));
        Assert.Equal(2, adapter.ProbeCount);
    }

    // 行为: TestQueuePersistenceWorker 单调版本戳丢弃乱序旧 Upsert、DisposeAsync 排空全部待写项并幂等，CanRestorePersistedQueuedRun 严格校验状态与路径
    [Fact]
    public async Task TestQueuePersistenceWorker_EnforcesMonotonicVersioning_DrainsOnDispose_AndFiltersRestoreCandidates()
    {
        BlockingTestQueueStateRepo stateRepo = new();
        RecordingTimelineRepo timelineRepo = new();

        await using (TestQueuePersistenceWorker worker = new(stateRepo, timelineRepo, NullLogger.Instance))
        {
            // 先阻塞单线程消费循环，确保 Upsert 与后续 Delete 同在通道内排队，验证单调版本戳跳过过期 Upsert
            stateRepo.BlockNextUpsert();

            PersistedQueuedTestRun blockingRun = new()
            {
                RunId = "run-block",
                TaskId = 1,
                TaskTitle = "Block",
                Kind = Enum_TestRunKind.Preset,
                VerifyPreset = "default",
                WorkingDirectory = _tempDir,
                Priority = 100,
                EnqueuedAtUtc = DateTimeOffset.UtcNow
            };
            PersistedQueuedTestRun supersededRun = new()
            {
                RunId = "run-stale",
                TaskId = 2,
                TaskTitle = "Stale",
                Kind = Enum_TestRunKind.Preset,
                VerifyPreset = "default",
                WorkingDirectory = _tempDir,
                Priority = 100,
                EnqueuedAtUtc = DateTimeOffset.UtcNow
            };

            worker.EnqueuePersistQueuedRun(blockingRun);
            await stateRepo.WaitEnteredBlockingUpsertAsync();

            worker.EnqueuePersistQueuedRun(supersededRun);
            worker.EnqueueDeleteQueuedRun("run-stale");
            worker.EnqueuePersistVerifiedTree(2, "default", "tree-old", "commit-1", "run-1", DateTimeOffset.UtcNow);
            worker.EnqueuePersistVerifiedTree(2, "default", "tree-new", "commit-2", "run-2", DateTimeOffset.UtcNow);
            worker.EnqueueRecordSpanEnqueued("span-1", 2, Enum_TestRunKind.Preset, "default", DateTimeOffset.UtcNow);
            worker.EnqueueRecordSpanStarted("span-1", 2, Enum_TestRunKind.Preset, "default", DateTimeOffset.UtcNow);
            worker.EnqueueRecordSpanCompleted("span-1", Enum_TestRunStatus.Succeeded, DateTimeOffset.UtcNow);

            stateRepo.ReleaseBlockingUpsert();
            await worker.FlushAsync(CancellationToken.None);

            // 过期 Upsert 被单调版本戳跳过，不会再写入 run-stale；VerifiedTree 也只落盘最新 tree-new
            Assert.DoesNotContain("run-stale", stateRepo.UpsertedRunIds);
            Assert.Contains("run-stale", stateRepo.DeletedRunIds);
            Assert.Equal("tree-new", stateRepo.VerifiedTrees[(2, "default")].TreeHash);
            Assert.Equal(1, stateRepo.VerifiedTreeUpsertCount);
            Assert.Equal(3, timelineRepo.RecordedEvents.Count);

            // 验证双次 DisposeAsync 幂等且排空
            worker.EnqueueRecordSpanCompleted("span-final", Enum_TestRunStatus.Cancelled, DateTimeOffset.UtcNow);
            await worker.DisposeAsync();
            await worker.DisposeAsync();
        }

        Assert.Contains("completed:span-final", timelineRepo.RecordedEvents);

        // CanRestorePersistedQueuedRun 边界检查
        string wtDir = Path.Combine(_tempDir, "wt-valid");
        Directory.CreateDirectory(wtDir);
        Dictionary<long, TaskItem> taskById = new()
        {
            [10] = new TaskItem { Id = 10, Status = Enum_TaskStatus.Running, WorktreePath = wtDir },
            [11] = new TaskItem { Id = 11, Status = Enum_TaskStatus.Done, WorktreePath = wtDir },
            [12] = new TaskItem { Id = 12, Status = Enum_TaskStatus.Running, IsArchived = true, WorktreePath = wtDir },
            [13] = new TaskItem { Id = 13, Status = Enum_TaskStatus.Running, WorktreePath = Path.Combine(_tempDir, "other-wt") }
        };

        PersistedQueuedTestRun MakePersisted(string runId, long taskId, string dir) => new()
        {
            RunId = runId,
            TaskId = taskId,
            TaskTitle = $"Task {taskId}",
            Kind = Enum_TestRunKind.Preset,
            VerifyPreset = "default",
            WorkingDirectory = dir,
            Priority = 100,
            EnqueuedAtUtc = DateTimeOffset.UtcNow
        };

        Assert.True(TestQueuePersistenceWorker.CanRestorePersistedQueuedRun(
            MakePersisted("r10", 10, wtDir + Path.DirectorySeparatorChar),
            taskById));
        Assert.False(TestQueuePersistenceWorker.CanRestorePersistedQueuedRun(
            MakePersisted("r11", 11, wtDir),
            taskById));
        Assert.False(TestQueuePersistenceWorker.CanRestorePersistedQueuedRun(
            MakePersisted("r12", 12, wtDir),
            taskById));
        Assert.False(TestQueuePersistenceWorker.CanRestorePersistedQueuedRun(
            MakePersisted("r13", 13, wtDir),
            taskById));
    }

    // 行为: VerifiedTreeReuseService 守住入队序号单调性、预设覆盖复用与非 Git（Directory InPlaceBackup）树校验
    [Fact]
    public async Task VerifiedTreeReuseService_EnforcesSequenceMonotonicity_PresetDominance_AndDirectoryVcsCheck()
    {
        string repoDir = Path.Combine(_tempDir, "dir-repo");
        Directory.CreateDirectory(repoDir);
        await File.WriteAllTextAsync(Path.Combine(repoDir, "README.md"), "# initial\n");

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "verified-tree-test",
            RepositoryRoot = repoDir,
            DataDirectory = Path.Combine(_tempDir, "verified-tree-data"),
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
            RequireTestBeforeSubmit = true,
            VerifyCommands = ["dotnet test --filter Unit"],
            VerifyPresets = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase)
            {
                ["default"] = ["dotnet test --filter Unit"],
                ["full"] = ["dotnet test --filter Unit", "dotnet test --filter Integration"]
            }
        };

        SqliteTaskRepository repo = new(cfg.ResolveDatabasePath());
        repo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(repo, cfg, notifier);
        DirectorySnapshotWorkspaceProvider dirVcs = new(cfg);
        Lock syncRoot = new();
        VerifiedTreeReuseService service = new(board, new ProcessRunner(), NullLogger.Instance, syncRoot, () => dirVcs);

        // 1) 入队序号单调性：较晚入队（seq=10）写入后，较早入队（seq=5）迟到完成不得覆盖
        lock (syncRoot)
        {
            Assert.True(service.TryRecordVerifiedTreeUnderLock(1, "full", "tree-newer", "c2", "run-new", enqueueSequence: 10, out _, out _));
            Assert.False(service.TryRecordVerifiedTreeUnderLock(1, "full", "tree-older", "c1", "run-old", enqueueSequence: 5, out _, out _));
        }

        // 2) 预设覆盖（full 覆盖 default）命中同一个 tree-newer
        Assert.True(service.TryFindReusableVerifiedTree(1, "default", "tree-newer", cfg, out string? runId));
        Assert.Equal("run-new", runId);
        Assert.False(service.TryFindReusableVerifiedTree(1, "default", "tree-older", cfg, out _));

        // 3) 非 Git Directory InPlaceBackup 模式下，CaptureWorktreeTreeStateAsync 与 CheckTaskVerifiedForSubmitAsync 正常生效
        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "Directory mode task",
            AllowedScopes = ["src/**"],
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == task.Id);
        VcsWorkspaceLease lease = await dirVcs.IsolateAsync(task, CancellationToken.None);
        board.BindExecutionContext(task.Id, "sess-dir", task.Title, lease.BranchName, lease.WorkspacePath);
        Directory.CreateDirectory(Path.Combine(lease.WorkspacePath, "src"));
        await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "src", "App.cs"), "class App {}\n");

        TaskItem boundTask = board.GetTask(task.Id)!;
        SubmitTestVerificationCheckResult blocked = await service.CheckTaskVerifiedForSubmitAsync(boundTask, CancellationToken.None);
        Assert.False(blocked.IsAllowed);
        Assert.False(string.IsNullOrWhiteSpace(blocked.HeadTreeHash));

        lock (syncRoot)
        {
            Assert.True(service.TryRecordVerifiedTreeUnderLock(
                boundTask.Id,
                "default",
                blocked.HeadTreeHash!,
                null,
                "run-dir-1",
                enqueueSequence: 1,
                out _,
                out _));
        }

        SubmitTestVerificationCheckResult allowed = await service.CheckTaskVerifiedForSubmitAsync(boundTask, CancellationToken.None);
        Assert.True(allowed.IsAllowed);
        Assert.Equal(blocked.HeadTreeHash, allowed.HeadTreeHash);

        await dirVcs.ReleaseIsolationAsync(boundTask, deleteBranch: false, CancellationToken.None);
    }

    // 行为: ParentAuditGovernanceService 正确拆分复合意见、在上限轮次将非 P0 降级收敛为 Passed、将真 P0 升级 Blocked/Failed，并拒绝复用审查员与陈旧指纹
    [Fact]
    public void ParentAuditGovernanceService_EnforcesCompositeFindings_CapConvergence_AndStaleFingerprintGate()
    {
        BoardProjectConfig cfg = new()
        {
            RepositoryId = "parent-audit-test",
            RepositoryRoot = _tempDir,
            DataDirectory = Path.Combine(_tempDir, "parent-audit-data"),
            RequireParentAuditRound = true,
            MaxParentAuditRounds = 2
        };

        string dbPath = cfg.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, cfg, notifier);
        TaskStorageService storage = new(taskRepo, cfg, notifier, att);
        ParentAuditGovernanceService auditService = new(taskRepo, govRepo, cfg, storage, notifier);
        TaskBoardService board = new(taskRepo, cfg, notifier, attachmentService: att, storageService: storage);

        // 1) 复合意见拆分与分类
        IReadOnlyList<string> segments = ParentAuditGovernanceService.SplitCompositeFindingSegments(
            "[Nit] 命名可优化; [P0] 存在并发锁死锁风险\n[P2-1] 可补充注释");
        Assert.Equal(3, segments.Count);
        Assert.Equal(1, ParentAuditGovernanceService.CountTrueP0Findings(["[Nit] 样式; [P0] 崩溃"]));
        Assert.Equal(1, ParentAuditGovernanceService.CountBlockingFindings(Enum_ReviewVerdict.NeedsChanges, ["[Nit] 样式; [P1] 边界缺陷"]));
        Assert.Equal(0, ParentAuditGovernanceService.CountBlockingFindings(Enum_ReviewVerdict.NeedsChanges, ["[Nit] 样式", "[P2-1] 注释"]));

        TaskItem parent = board.CreateTask(new CreateTaskRequest { Title = "父单", PublishImmediately = true });
        TaskItem child = board.CreateTask(new CreateTaskRequest { Title = "子单", ParentTaskId = parent.Id, PublishImmediately = true });
        IReadOnlyList<TaskItem> subtasks = [child];

        // 2) R1 NeedsChanges（含 P1 阻塞）
        TaskParentAuditRound r1 = auditService.RecordParentAuditRound(
            parent,
            subtasks,
            Enum_ReviewVerdict.NeedsChanges,
            auditorId: "auditor-1",
            findings: ["[P1] 需修复边界校验"]);
        Assert.Equal(Enum_ReviewVerdict.NeedsChanges, r1.Verdict);
        Assert.Equal(1, r1.BlockingFindingsCount);

        // 复用 auditor-1 必须被拒绝
        GovernanceGateException reuseEx = Assert.Throws<GovernanceGateException>(() =>
            auditService.RecordParentAuditRound(parent, subtasks, Enum_ReviewVerdict.Passed, auditorId: "auditor-1"));
        Assert.Equal("PARENT_AUDIT_AUDITOR_REUSED", reuseEx.Code);

        // 3) R2（达到 MaxParentAuditRounds=2）仅含非 P0 项 -> 自动降级为 [Nit] 并收敛放行 Passed
        TaskParentAuditRound r2 = auditService.RecordParentAuditRound(
            parent,
            subtasks,
            Enum_ReviewVerdict.NeedsChanges,
            auditorId: "auditor-2",
            findings: ["[P1] 非崩溃结构建议"]);
        Assert.Equal(Enum_ReviewVerdict.Passed, r2.Verdict);
        Assert.Equal(0, r2.BlockingFindingsCount);
        Assert.All(r2.Findings, f => Assert.StartsWith("[Nit]", f, StringComparison.Ordinal));

        // 指纹一致时收尾校验通过；子单合入新提交后指纹失效拦截 PARENT_AUDIT_STALE
        auditService.ValidateParentAuditForClosure(parent, subtasks);
        child.MergedCommitHash = "abc123456789";
        GovernanceGateException staleEx = Assert.Throws<GovernanceGateException>(() =>
            auditService.ValidateParentAuditForClosure(parent, [child]));
        Assert.Equal("PARENT_AUDIT_STALE", staleEx.Code);

        // 4) 另一父单在上限轮存在真 [P0] -> 升级 Blocked 且父单自动转 Failed
        TaskItem parentP0 = board.CreateTask(new CreateTaskRequest { Title = "P0 父单", PublishImmediately = true });
        board.TryClaimNextQueuedTask(t => t.Id == parentP0.Id);
        TaskItem childP0 = board.CreateTask(new CreateTaskRequest { Title = "P0 子单", ParentTaskId = parentP0.Id, PublishImmediately = true });
        auditService.RecordParentAuditRound(parentP0, [childP0], Enum_ReviewVerdict.NeedsChanges, "aud-p0-1", findings: ["[P1] 待修"]);
        TaskParentAuditRound capBlocked = auditService.RecordParentAuditRound(
            parentP0,
            [childP0],
            Enum_ReviewVerdict.NeedsChanges,
            "aud-p0-2",
            findings: ["[P0] 数据损坏未解"]);
        Assert.Equal(Enum_ReviewVerdict.Blocked, capBlocked.Verdict);
        Assert.Equal(Enum_TaskStatus.Failed, board.GetTask(parentP0.Id)!.Status);
    }

    // 行为: EvidenceBackedTestAutoExpandEvaluator 校验受护栏测试文件与活跃工单并发写冲突检测，同时忽略阻塞父单与终态工单
    [Fact]
    public void EvidenceBackedTestAutoExpandEvaluator_ChecksGuardedRules_AndDetectsActiveSiblingWriteConflicts()
    {
        BoardProjectConfig cfg = new()
        {
            RepositoryId = "auto-expand-eval-test",
            RepositoryRoot = _tempDir,
            DataDirectory = Path.Combine(_tempDir, "auto-expand-eval-data")
        };

        string dbPath = cfg.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        EvidenceBackedTestAutoExpandEvaluator evaluator = new(taskRepo, govRepo, cfg, notifier);
        TaskBoardService board = new(taskRepo, cfg, notifier);

        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "等待中父单",
            AllowedScopes = ["Tests/SharedTests.cs"],
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == parent.Id);
        board.MarkTaskUserPaused(parent.Id, "等待子单", "user");

        TaskItem activeSibling = board.CreateTask(new CreateTaskRequest
        {
            Title = "活跃兄弟子单",
            ParentTaskId = parent.Id,
            AllowedScopes = ["Tests/SiblingTests.cs"],
            PublishImmediately = true
        });

        TaskItem current = board.CreateTask(new CreateTaskRequest
        {
            Title = "当前子单",
            ParentTaskId = parent.Id,
            AllowedScopes = ["Src/MyFeature.cs"],
            PublishImmediately = true
        });

        Assert.True(evaluator.IsEligibleForGuardedTestAutoExpand(current, ["Tests/NewUnitTests.cs"]));
        Assert.False(evaluator.IsEligibleForGuardedTestAutoExpand(current, ["Tests/**"]));
        Assert.False(evaluator.IsEligibleForGuardedTestAutoExpand(current, ["Tests/Proj.csproj"]));
        Assert.False(evaluator.IsEligibleForGuardedTestAutoExpand(current, ["Src/Prod.cs"]));

        // 等待中父单不构成并发写冲突，但活跃兄弟子单的 AllowedScopes 命中即阻断
        Assert.False(evaluator.HasConcurrentActiveTaskWriteConflict(current, ["Tests/SharedTests.cs"], out _, out _));
        Assert.True(evaluator.HasConcurrentActiveTaskWriteConflict(current, ["Tests/SiblingTests.cs"], out long conflictTaskId, out string? conflictPath));
        Assert.Equal(activeSibling.Id, conflictTaskId);
        Assert.Equal("Tests/SiblingTests.cs", conflictPath);
    }

    // 行为: TaskResumeAndSteeringService 防止同工单并发重复续跑、在 Directory VCS 下生成中立断点摘要，并正确执行即时追发与安全降级
    [Fact]
    public async Task TaskResumeAndSteeringService_DeduplicatesResume_SupportsDirectoryCheckpoint_AndDegradesSteeringSafely()
    {
        string repoDir = Path.Combine(_tempDir, "resume-steer-repo");
        Directory.CreateDirectory(repoDir);
        await File.WriteAllTextAsync(Path.Combine(repoDir, "app.txt"), "base\n");

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "resume-steer-test",
            RepositoryRoot = repoDir,
            WorktreeRoot = Path.Combine(_tempDir, "resume-steer-wt"),
            DataDirectory = Path.Combine(_tempDir, "resume-steer-data"),
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            DefaultAdapter = "slow-resume"
        };

        string dbPath = cfg.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskSteeringService steeringService = new(taskRepo, new SqliteSteeringNoteRepository(dbPath, taskRepo), notifier);
        TaskBoardService board = new(taskRepo, cfg, notifier);
        DirectorySnapshotWorkspaceProvider dirVcs = new(cfg);

        SlowResumeSteeringAdapter slowAdapter = new("slow-resume", supportsLiveSteering: false);
        SlowResumeSteeringAdapter liveAdapter = new("live-steer", supportsLiveSteering: true);
        HarnessAdapterRegistry registry = new([slowAdapter, liveAdapter]);
        TaskExecutionCoordinator coord = new(
            board,
            registry,
            new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            vcsProvider: dirVcs,
            steeringService: steeringService);

        // 1) 创建并暂停工单，验证 Directory VCS 断点摘要与并发重复恢复去重（already_resuming）
        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "可续跑工单",
            AdapterName = "slow-resume",
            AllowedScopes = ["app.txt"],
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == task.Id);
        VcsWorkspaceLease lease = await dirVcs.IsolateAsync(task, CancellationToken.None);
        board.BindExecutionContext(task.Id, "sess-old", task.Title, lease.BranchName, lease.WorkspacePath);
        await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "app.txt"), "modified\n");

        string checkpoint = await coord.BuildVcsNeutralResumeCheckpointAsync(board.GetTask(task.Id)!, "测试续跑", CancellationToken.None);
        Assert.Contains("Directory", checkpoint);
        Assert.Contains("app.txt", checkpoint);

        board.MarkTaskUserPaused(task.Id, "用户挂起", "user");

        TaskCompletionSource<bool> resumeGate = new(TaskCreationOptions.RunContinuationsAsynchronously);
        slowAdapter.SendPromptGate = resumeGate;

        Task<TaskResumeAttemptResult> firstResume = coord.ResumeUserPausedTaskAsync(task.Id, "第一次恢复", CancellationToken.None);
        await slowAdapter.WaitEnteredSendPromptAsync();

        TaskResumeAttemptResult duplicateResume = await coord.ResumeUserPausedTaskAsync(task.Id, "重复恢复", CancellationToken.None);
        Assert.False(duplicateResume.Resumed);
        Assert.Equal("already_resuming", duplicateResume.Mode);

        resumeGate.SetResult(true);
        TaskResumeAttemptResult firstResult = await firstResume;
        Assert.True(firstResult.Resumed);
        Assert.True(firstResult.InPlace);

        // 2) Steering：不支持即时追发的适配器安全降级至 NextStepBoundary 队列
        SteeringEnqueueResult degraded = await coord.SteerTaskAsync(
            task.Id,
            new EnqueueSteeringNoteRequest
            {
                Content = "请保留兼容性",
                DeliveryMode = Enum_SteeringDeliveryMode.LiveIfSupported
            },
            CancellationToken.None);
        Assert.False(degraded.LiveDelivered);
        Assert.True(degraded.DegradedToQueue);

        // 3) Steering：支持即时追发的活跃适配器成功即时投递
        TaskItem liveTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "支持即时插话工单",
            AdapterName = "live-steer",
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == liveTask.Id);
        board.BindExecutionContext(liveTask.Id, "sess-live", liveTask.Title, null, null);

        SteeringEnqueueResult delivered = await coord.SteerTaskAsync(
            liveTask.Id,
            new EnqueueSteeringNoteRequest
            {
                Content = "优先处理边界用例",
                DeliveryMode = Enum_SteeringDeliveryMode.LiveIfSupported
            },
            CancellationToken.None);
        Assert.True(delivered.LiveDelivered);
        Assert.False(delivered.DegradedToQueue);
        Assert.Single(liveAdapter.LiveSteeringPrompts);
    }

    // 行为: TaskGovernanceService AsyncLocal 审批来源跨 await 正确传播并恢复，且 TestExecutionQueueService._syncRoot 锁内 GetTask 严守防撤销工单迟到入队不变量
    [Fact]
    public async Task ConcurrencyAndAmbientInvariants_PreserveAsyncLocalPropagation_AndRejectCancelledTaskUnderQueueLock()
    {
        // 1) AsyncLocal 审批来源跨 await 传播与释放恢复
        string dbPath = Path.Combine(_tempDir, "invariants.db");
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardProjectConfig cfg = new()
        {
            RepositoryId = "invariants-repo",
            RepositoryRoot = _tempDir,
            DataDirectory = Path.Combine(_tempDir, "invariants-data"),
            VerifyCommands = ["echo ok"],
            VerifyPresets = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase) { ["default"] = ["echo ok"] }
        };
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, cfg, notifier);
        TaskStorageService storage = new(taskRepo, cfg, notifier, att);
        TaskGovernanceService gov = new(taskRepo, govRepo, cfg, storage, notifier);
        TaskBoardService board = new(taskRepo, cfg, notifier, attachmentService: att, storageService: storage, governanceService: gov);

        TaskItem parent = board.CreateTask(new CreateTaskRequest { Title = "父单", PublishImmediately = true });
        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "子单",
            ParentTaskId = parent.Id,
            AllowedScopes = ["Src/A.cs"],
            PublishImmediately = true
        });
        var (pending, _, _) = gov.RequestExpandScope(child.Id, ["Src/B.cs"], "扩范围");

        using (TaskGovernanceService.BeginAgentApprovalSourceScope(TaskGovernanceService.AGENT_CLI_APPROVAL_SOURCE))
        {
            await Task.Yield();
            var (approved, _) = gov.ApproveExpandScope(
                child.Id,
                pendingRevisionId: pending.Id,
                approvalText: "父单批准扩范围（CLI 通道）",
                approvalSource: TaskGovernanceService.AGENT_MCP_APPROVAL_SOURCE,
                callerFromTaskId: parent.Id);
            Assert.Equal(TaskGovernanceService.AGENT_CLI_APPROVAL_SOURCE, approved.ApprovalSource);
        }

        // 离开 scope 后不再被覆盖为 agent:cli
        var (pending2, _, _) = gov.RequestExpandScope(child.Id, ["Src/C.cs"], "再次扩范围");
        var (approved2, _) = gov.ApproveExpandScope(
            child.Id,
            pendingRevisionId: pending2.Id,
            approvalText: "父单批准二次扩范围（MCP 通道）",
            approvalSource: TaskGovernanceService.AGENT_MCP_APPROVAL_SOURCE,
            callerFromTaskId: parent.Id);
        Assert.Equal(TaskGovernanceService.AGENT_MCP_APPROVAL_SOURCE, approved2.ApprovalSource);

        // 2) TestExecutionQueueService 拒绝已撤销工单入队（守住 _syncRoot 内 GetTask 不变量）
        string wtDir = Path.Combine(_tempDir, "wt-cancel");
        Directory.CreateDirectory(wtDir);
        TaskItem cancelTask = board.CreateTask(new CreateTaskRequest { Title = "已撤销工单", PublishImmediately = true });
        board.TryClaimNextQueuedTask(t => t.Id == cancelTask.Id);
        board.BindExecutionContext(cancelTask.Id, "sess-c", cancelTask.Title, "task/c", wtDir);
        board.CancelTask(cancelTask.Id, Enum_CancelCascadePolicy.KeepDependentsBlocked, reason: "测试撤销");

        await using TestExecutionQueueService queue = new(
            board,
            new ProcessRunner(),
            notifier,
            NullLogger<TestExecutionQueueService>.Instance);
        InvalidOperationException ex = Assert.Throws<InvalidOperationException>(() => queue.EnqueueTaskTestRun(cancelTask.Id));
        Assert.Contains("已处于终态或已归档", ex.Message);

        // 3) TaskMergeOrchestrator.BuildFilesForScaleEvaluation 准确解析 porcelain 状态行
        Dictionary<string, VcsFileEntry> parsed = TaskMergeOrchestrator.BuildFilesForScaleEvaluation(new VcsCandidateSnapshot
        {
            DirtyFiles = ["?? Tests/NewTests.cs", "D  Tests/RemovedTests.cs", "R  Tests/Old.cs -> Tests/RenamedTests.cs"],
            ChangedPaths = new HashSet<string>(["Tests/ExistingTests.cs"], StringComparer.OrdinalIgnoreCase)
        });
        Assert.Equal(VcsFileChangeKind.Added, parsed["Tests/NewTests.cs"].ChangeKind);
        Assert.Equal(VcsFileChangeKind.Deleted, parsed["Tests/RemovedTests.cs"].ChangeKind);
        Assert.Equal(VcsFileChangeKind.Modified, parsed["Tests/RenamedTests.cs"].ChangeKind);
        Assert.Equal(VcsFileChangeKind.Modified, parsed["Tests/ExistingTests.cs"].ChangeKind);
    }

    private sealed class ControlledProbeAdapter(string name) : IHarnessAdapter
    {
        private int _probeCount;
        private readonly ConcurrentQueue<TaskCompletionSource<bool>> _waiters = new();

        public string Name { get; } = name;
        public string DisplayName => Name;
        public bool IsAvailable => true;
        public string StatusSummary => "Ready";
        public HarnessCapabilities Capabilities => new();
        public string BuildSessionOpenHint(string sessionId) => sessionId;
        public int ProbeCount => Volatile.Read(ref _probeCount);
        public Func<Task<AdapterSessionStatus>>? NextStatusTaskFactory { get; set; }

        public Task WaitForProbeCountAsync(int expectedCount)
        {
            if (ProbeCount >= expectedCount)
            {
                return Task.CompletedTask;
            }

            TaskCompletionSource<bool> tcs = new(TaskCreationOptions.RunContinuationsAsynchronously);
            _waiters.Enqueue(tcs);
            if (ProbeCount >= expectedCount)
            {
                tcs.TrySetResult(true);
            }
            return tcs.Task.WaitAsync(TestAsyncWaitHelper.DefaultTimeout);
        }

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
            => throw new NotSupportedException();

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
        {
            Interlocked.Increment(ref _probeCount);
            while (_waiters.TryDequeue(out TaskCompletionSource<bool>? waiter))
            {
                waiter.TrySetResult(true);
            }

            return NextStatusTaskFactory is not null
                ? NextStatusTaskFactory()
                : Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });
        }

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
            => Task.FromResult(false);

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(false);

        public Task<bool> ArchiveSessionAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(false);

        public Task<bool> MarkSessionMergedAsync(string sessionId, long taskId, string? originalTitle, string mergedCommitHash, CancellationToken cancellationToken)
            => Task.FromResult(false);
    }

    private sealed class SlowResumeSteeringAdapter(string name, bool supportsLiveSteering) : IHarnessAdapter
    {
        private readonly TaskCompletionSource<bool> _enteredSendPrompt = new(TaskCreationOptions.RunContinuationsAsynchronously);

        public string Name { get; } = name;
        public string DisplayName => Name;
        public bool IsAvailable => true;
        public string StatusSummary => "Ready";
        public string BuildSessionOpenHint(string sessionId) => sessionId;
        public HarnessCapabilities Capabilities { get; } = new()
        {
            SupportsSessionResume = true,
            SupportsLiveSteering = supportsLiveSteering,
            SteeringDegradationReason = supportsLiveSteering ? null : "adapter_no_live_steer"
        };

        public TaskCompletionSource<bool>? SendPromptGate { get; set; }
        public List<string> LiveSteeringPrompts { get; } = [];

        public Task WaitEnteredSendPromptAsync() => _enteredSendPrompt.Task.WaitAsync(TestAsyncWaitHelper.DefaultTimeout);

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterLaunchResult { SessionId = $"new-{Guid.NewGuid():N}", SessionTitle = request.SessionTitle });

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });

        public async Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            _enteredSendPrompt.TrySetResult(true);
            if (SendPromptGate is not null)
            {
                return await SendPromptGate.Task.WaitAsync(cancellationToken).ConfigureAwait(false);
            }
            return true;
        }

        public Task<bool> SendLiveSteeringPromptAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            LiveSteeringPrompts.Add(prompt);
            return Task.FromResult(supportsLiveSteering);
        }

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> ArchiveSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> MarkSessionMergedAsync(string sessionId, long taskId, string? originalTitle, string mergedCommitHash, CancellationToken cancellationToken) => Task.FromResult(true);
    }

    private sealed class BlockingTestQueueStateRepo : ITestQueueStateRepository
    {
        private readonly ManualResetEventSlim _releaseGate = new(initialState: true);
        private readonly TaskCompletionSource<bool> _enteredBlocking = new(TaskCreationOptions.RunContinuationsAsynchronously);
        private int _blockNext;
        private int _verifiedTreeUpsertCount;

        public ConcurrentBag<string> UpsertedRunIds { get; } = [];
        public ConcurrentBag<string> DeletedRunIds { get; } = [];
        public ConcurrentDictionary<(long TaskId, string PresetKey), PersistedVerifiedTree> VerifiedTrees { get; } = new();
        public int VerifiedTreeUpsertCount => Volatile.Read(ref _verifiedTreeUpsertCount);

        public void BlockNextUpsert()
        {
            _releaseGate.Reset();
            Volatile.Write(ref _blockNext, 1);
        }

        public Task WaitEnteredBlockingUpsertAsync() => _enteredBlocking.Task.WaitAsync(TestAsyncWaitHelper.DefaultTimeout);

        public void ReleaseBlockingUpsert() => _releaseGate.Set();

        public void Initialize() { }
        public IReadOnlyList<PersistedQueuedTestRun> LoadQueuedRuns() => [];

        public void UpsertQueuedRun(PersistedQueuedTestRun run)
        {
            if (Interlocked.Exchange(ref _blockNext, 0) == 1)
            {
                _enteredBlocking.TrySetResult(true);
                _releaseGate.Wait(TestAsyncWaitHelper.DefaultTimeout);
            }
            UpsertedRunIds.Add(run.RunId);
        }

        public void DeleteQueuedRun(string runId) => DeletedRunIds.Add(runId);

        public IReadOnlyList<PersistedVerifiedTree> LoadVerifiedTrees() => [.. VerifiedTrees.Values];

        public void UpsertVerifiedTree(PersistedVerifiedTree tree)
        {
            Interlocked.Increment(ref _verifiedTreeUpsertCount);
            VerifiedTrees[(tree.TaskId, tree.PresetKey)] = tree;
        }
    }

    private sealed class RecordingTimelineRepo : ITaskTimelineRepository
    {
        public ConcurrentQueue<string> RecordedEvents { get; } = new();

        public void RecordTestRunEnqueued(string runId, long taskId, Enum_TestRunKind kind, string verifyPreset, DateTimeOffset enqueuedAtUtc)
            => RecordedEvents.Enqueue($"enqueued:{runId}");

        public void RecordTestRunStarted(string runId, long taskId, Enum_TestRunKind kind, string verifyPreset, DateTimeOffset startedAtUtc)
            => RecordedEvents.Enqueue($"started:{runId}");

        public void RecordTestRunCompleted(string runId, Enum_TestRunStatus status, DateTimeOffset endedAtUtc)
            => RecordedEvents.Enqueue($"completed:{runId}");

        public IReadOnlyList<TaskStageSpan> GetSpansForTask(long taskId) => [];
        public IReadOnlyList<TaskStageSpan> GetAllSpans() => [];
        public IReadOnlyList<TaskStageSpan> GetSpansOverlappingWindow(DateTimeOffset fromUtc, DateTimeOffset toUtc) => [];
        public IReadOnlyDictionary<long, DateTimeOffset> GetCurrentStageStartedAtByTask() => new Dictionary<long, DateTimeOffset>();
        public IReadOnlyList<TestRunSpan> GetAllTestRunSpans() => [];
        public IReadOnlyList<TestRunSpan> GetTestRunSpansOverlappingWindow(DateTimeOffset fromUtc, DateTimeOffset toUtc) => [];
    }
}
