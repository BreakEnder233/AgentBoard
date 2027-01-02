using System.Text;
using System.Text.Json;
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
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class ReviewTimeoutExtensionAndSoftNoticeTests : IDisposable
{
    private readonly string _tempRoot;
    private readonly ProcessRunner _processRunner = new();

    public ReviewTimeoutExtensionAndSoftNoticeTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-rev-timeout-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            TempDirectoryScope.ClearSqlitePoolsUnderDirectory(_tempRoot);
            if (Directory.Exists(_tempRoot))
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理延迟
        }
    }

    // 行为: ReviewTimeoutPolicy 按工单显式覆盖 > 自动特征延长（大改动/视觉实图/多子单封顶 3x）> 仓库默认正确解析，普通小单保持 1x，并识别截断 Diff 原始字节数
    [Fact]
    public void ReviewTimeoutPolicy_ResolvesTaskOverride_AutoExtension_AndTruncatedDiffBytes()
    {
        IndependentDiffReviewConfig cfg = new()
        {
            Enabled = true,
            TimeoutSeconds = 240,
            AuditTimeoutSeconds = 360,
            AutoExtendTimeoutByTask = true
        };

        TaskItem smallTask = new() { Id = 1, Title = "小改动单" };
        ReviewTimeoutResolution smallRes = ReviewTimeoutPolicy.ResolveEffectiveDiffReviewTimeout(
            smallTask, cfg, changedFileCount: 2, diffBytes: 4096, visualContext: null);
        Assert.Equal(240, smallRes.TimeoutSeconds);
        Assert.Equal("repo_default", smallRes.Source);

        // 大改动（19 文件 / 379 KB 截断标注）自动 +100% -> 480s
        string truncatedDiff = "diff --git a/a.cs b/a.cs\n+x\n> Diff 共 378905 字节，已按 65536 字节截断。";
        int measuredBytes = ReviewTimeoutPolicy.MeasureEffectiveDiffBytes(truncatedDiff);
        Assert.Equal(378905, measuredBytes);

        ReviewTimeoutResolution largeCodeRes = ReviewTimeoutPolicy.ResolveEffectiveDiffReviewTimeout(
            smallTask, cfg, changedFileCount: 19, diffBytes: measuredBytes, visualContext: null);
        Assert.Equal(480, largeCodeRes.TimeoutSeconds);
        Assert.Equal("auto_extended", largeCodeRes.Source);

        // 视觉单（含视觉资产 + 4 张实图）自动 +75% -> 420s
        VisualAuditInspectionContext visualCtx = new(
            MatchedVisualAssets: ["content/models/a.glb", "content/models/b.glb"],
            EvidenceFiles:
            [
                new VisualEvidenceFileInfo(1, "v1.png", "/tmp/v1.png", 1024, DateTimeOffset.UtcNow),
                new VisualEvidenceFileInfo(1, "v2.png", "/tmp/v2.png", 1024, DateTimeOffset.UtcNow),
                new VisualEvidenceFileInfo(1, "v3.png", "/tmp/v3.png", 1024, DateTimeOffset.UtcNow),
                new VisualEvidenceFileInfo(1, "v4.png", "/tmp/v4.png", 1024, DateTimeOffset.UtcNow)
            ],
            RubricDocRelativePath: null,
            RubricDocFullPath: null);
        ReviewTimeoutResolution visualRes = ReviewTimeoutPolicy.ResolveEffectiveDiffReviewTimeout(
            smallTask, cfg, changedFileCount: 4, diffBytes: 12000, visualContext: visualCtx);
        Assert.Equal(420, visualRes.TimeoutSeconds);
        Assert.Equal("auto_extended", visualRes.Source);

        // 工单显式覆盖优先于自动延长与仓库默认
        TaskItem overrideTask = new() { Id = 2, Title = "显式指定超时单", ReviewTimeoutSeconds = 900 };
        ReviewTimeoutResolution overrideRes = ReviewTimeoutPolicy.ResolveEffectiveDiffReviewTimeout(
            overrideTask, cfg, changedFileCount: 19, diffBytes: measuredBytes, visualContext: visualCtx);
        Assert.Equal(900, overrideRes.TimeoutSeconds);
        Assert.Equal("task_override", overrideRes.Source);

        // 父单多子单 + 大改动 + 视觉资产叠加封顶 3x
        ReviewTimeoutResolution auditCapRes = ReviewTimeoutPolicy.ResolveEffectiveParentAuditTimeout(
            smallTask, cfg, subtaskCount: 8, aggregatedFileCount: 25, diffBytes: 256 * 1024, visualContext: visualCtx);
        Assert.Equal(360 * 3, auditCapRes.TimeoutSeconds);
        Assert.Equal(3.0, auditCapRes.Multiplier);

        // 关闭自动延长时严格回退仓库默认
        cfg.AutoExtendTimeoutByTask = false;
        ReviewTimeoutResolution disabledAuto = ReviewTimeoutPolicy.ResolveEffectiveDiffReviewTimeout(
            smallTask, cfg, changedFileCount: 25, diffBytes: 300_000, visualContext: visualCtx);
        Assert.Equal(240, disabledAuto.TimeoutSeconds);
        Assert.Equal("repo_default", disabledAuto.Source);

        // 参数合法性校验
        Assert.Null(ReviewTimeoutPolicy.NormalizeOptionalReviewTimeoutSeconds(0));
        Assert.Null(ReviewTimeoutPolicy.NormalizeOptionalReviewTimeoutSeconds(null));
        Assert.Equal(600, ReviewTimeoutPolicy.NormalizeOptionalReviewTimeoutSeconds(600));
        Assert.Throws<ArgumentOutOfRangeException>(() => ReviewTimeoutPolicy.NormalizeOptionalReviewTimeoutSeconds(-1));
        Assert.Throws<ArgumentOutOfRangeException>(() => ReviewTimeoutPolicy.NormalizeOptionalReviewTimeoutSeconds(90000));
    }

    // 行为: 工单 ReviewTimeoutSeconds 支持建单/批量建单/更新/批量更新与 SQLite 持久化及清除，热重载克隆完整保留新超时配置
    [Fact]
    public void TaskReviewTimeoutSeconds_PersistsAcrossCrudAndConfigHotReload()
    {
        string repoDir = Path.Combine(_tempRoot, "crud-repo");
        string dataDir = Path.Combine(_tempRoot, "crud-data");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);

        string cfgPath = Path.Combine(repoDir, BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME);
        File.WriteAllText(cfgPath, """
        {
          "repositoryName": "CrudTimeoutRepo",
          "independentDiffReview": {
            "enabled": true,
            "model": "pro",
            "timeoutSeconds": 600,
            "auditTimeoutSeconds": 720,
            "cancelOnTimeout": false,
            "autoExtendTimeoutByTask": true,
            "timeoutReminderIntervalSeconds": 180
          }
        }
        """, Encoding.UTF8);

        BoardProjectConfig cfg = BoardConfigLoader.Load(repoDir);
        cfg.DataDirectory = dataDir;
        Assert.False(cfg.IndependentDiffReview.CancelOnTimeout);
        Assert.True(cfg.IndependentDiffReview.AutoExtendTimeoutByTask);
        Assert.Equal(180, cfg.IndependentDiffReview.TimeoutReminderIntervalSeconds);

        HotReloadedVerifyConfigResult reloaded = BoardConfigHotReloader.ResolveEffectiveVerifyConfig(cfg, repoDir);
        Assert.False(reloaded.EffectiveConfig.IndependentDiffReview.CancelOnTimeout);
        Assert.True(reloaded.EffectiveConfig.IndependentDiffReview.AutoExtendTimeoutByTask);
        Assert.Equal(180, reloaded.EffectiveConfig.IndependentDiffReview.TimeoutReminderIntervalSeconds);

        string dbPath = Path.Combine(dataDir, "board.db");
        SqliteTaskRepository repo = new(dbPath);
        repo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(repo, cfg, notifier);

        TaskItem single = board.CreateTask(new CreateTaskRequest
        {
            Title = "单单自定义超时",
            ReviewTimeoutSeconds = 720,
            PublishImmediately = false
        });
        Assert.Equal(720, single.ReviewTimeoutSeconds);

        IReadOnlyList<TaskItem> batch = board.CreateTaskBatch(
        [
            new BatchTaskSpec { TempKey = "a", Title = "批量子单A", ReviewTimeoutSeconds = 480 },
            new BatchTaskSpec { TempKey = "b", Title = "批量子单B" }
        ]);
        Assert.Equal(480, batch[0].ReviewTimeoutSeconds);
        Assert.Null(batch[1].ReviewTimeoutSeconds);

        TaskItem updated = board.UpdateTask(single.Id, new UpdateTaskRequest { ReviewTimeoutSeconds = 900 });
        Assert.Equal(900, updated.ReviewTimeoutSeconds);

        BatchUpdateTasksResult batchUpdate = board.BatchUpdateTasks(new BatchUpdateTasksRequest
        {
            TaskIds = [batch[0].Id, batch[1].Id],
            ReviewTimeoutSeconds = 660
        });
        Assert.Equal(2, batchUpdate.UpdatedTaskIds.Count);

        TaskItem cleared = board.UpdateTask(single.Id, new UpdateTaskRequest { ClearReviewTimeoutSeconds = true });
        Assert.Null(cleared.ReviewTimeoutSeconds);

        // 重新从 SQLite 读出验证落库无误
        SqliteTaskRepository reopened = new(dbPath);
        reopened.Initialize();
        Assert.Null(reopened.GetTask(single.Id)!.ReviewTimeoutSeconds);
        Assert.Equal(660, reopened.GetTask(batch[0].Id)!.ReviewTimeoutSeconds);
        Assert.Equal(660, reopened.GetTask(batch[1].Id)!.ReviewTimeoutSeconds);
    }

    // 行为: 默认 CancelOnTimeout=false 下，独立 Diff 审查超过软超时不调用 CancelSessionAsync 截断，而是发消息提醒开单会话，并继续等待产出真实 NeedsChanges 结论（Directory 非 Git 模式）
    [Fact]
    public async Task IndependentDiffReview_DefaultNonCancellingTimeout_NotifiesCreatorAndWaitsForRealVerdict()
    {
        string repoDir = Path.Combine(_tempRoot, "dir-soft-timeout-repo");
        string dataDir = Path.Combine(_tempRoot, "dir-soft-timeout-data");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        await File.WriteAllTextAsync(Path.Combine(repoDir, "app.txt"), "base\n", new UTF8Encoding(false));

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-soft-dir",
            RepositoryName = "SoftDirRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            DefaultAdapter = "paseo-sim",
            ReviewPolicy = Enum_ReviewPolicy.Agent,
            IndependentDiffReview = new IndependentDiffReviewConfig
            {
                Enabled = true,
                AdapterName = "paseo-sim",
                Model = "pro",
                TimeoutSeconds = 1,
                PollIntervalMs = 25,
                CancelOnTimeout = false,
                AutoExtendTimeoutByTask = false,
                RequirePassedVerdict = true
            }
        };

        string dbPath = Path.Combine(dataDir, "board.db");
        SqliteTaskRepository repo = new(dbPath);
        repo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(repo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath, repo), repo, cfg, notifier);
        TaskStorageService storage = new(repo, cfg, notifier, att);
        TaskGovernanceService gov = new(repo, govRepo, cfg, storage, notifier);
        TaskMessageService msgSvc = new(repo, new SqliteTaskMessageRepository(dbPath), notifier);
        TaskBoardService board = new(repo, cfg, notifier, attachmentService: att, storageService: storage, governanceService: gov);
        using DirectorySnapshotWorkspaceProvider dirVcs = new(cfg);

        // 审查会话在 1.35s（超过 1s 软超时）后才自然完成并输出真实 NeedsChanges（含真实缺陷，验证不截断、不丢失发现项）
        DelayedReviewAndCreatorSimAdapter adapter = new(
            "paseo-sim",
            supportsResume: true,
            supportsLiveSteering: true,
            creatorSessionState: Enum_SessionRunState.Idle,
            reviewFinishAfter: TimeSpan.FromMilliseconds(1350),
            reviewSummaryJson: """```json{"verdict":"NeedsChanges","summary":"发现真实 UV 映射缺陷","findings":["[P1] press_status_lamp UV 错位"]}```""");

        HarnessAdapterRegistry registry = new([adapter]);
        using ParentEscalationCoordinator escalation = new(
            board,
            registry,
            new CollaborationWaitHub(board, msgSvc, notifier),
            new SessionWakeHub(notifier),
            NullLogger.Instance,
            messageService: msgSvc,
            governanceService: gov,
            storageService: storage,
            vcsProvider: dirVcs);

        IndependentDiffReviewService diffSvc = new(
            board,
            registry,
            dirVcs,
            _processRunner,
            gov,
            NullLogger<IndependentDiffReviewService>.Instance,
            onReviewTimeoutNotification: escalation.TryNotifyCreatorReviewTimeoutAsync);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "长审查不截断单",
            AutoMerge = true,
            AllowedScopes = ["app.txt"],
            CreatorSessionId = "creator-paseo-01",
            CreatorAdapterName = "paseo-sim",
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == task.Id);
        VcsWorkspaceLease lease = await dirVcs.IsolateAsync(task, CancellationToken.None);
        board.BindExecutionContext(task.Id, "dev-worker-01", task.Title, branchName: null, worktreePath: lease.WorkspacePath);
        await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "app.txt"), "changed\n", new UTF8Encoding(false));
        VcsCandidateSnapshot snap = await dirVcs.CaptureCandidateAsync(board.GetTaskDetail(task.Id)!.Task, CancellationToken.None);

        IndependentDiffReviewResult result = await diffSvc.ReviewCandidateAsync(
            board.GetTaskDetail(task.Id)!.Task,
            snap,
            CancellationToken.None);

        // 1) 未被强杀截断，拿到审查员真实 NeedsChanges 与发现项（而非 INDEPENDENT_REVIEW_TIMEOUT）
        Assert.False(result.Passed);
        Assert.Equal("INDEPENDENT_REVIEW_NEEDS_CHANGES", result.FailureCode);
        Assert.Contains(result.Findings, f => f.Contains("press_status_lamp UV", StringComparison.Ordinal));
        Assert.Equal(0, adapter.CancelCalls);

        // 2) 开单会话收到一次超时提醒消息（包含未截断说明与自助调节命令），且没有额外拉起任何仲裁会话
        Assert.Single(adapter.CreatorPromptMessages);
        Assert.Equal("creator-paseo-01", adapter.CreatorPromptMessages[0].SessionId);
        Assert.Contains("[AgentBoard:ReviewTimeoutNotice]", adapter.CreatorPromptMessages[0].Prompt);
        Assert.Contains("未截断", adapter.CreatorPromptMessages[0].Prompt);
        Assert.Contains($"--review-timeout-seconds", adapter.CreatorPromptMessages[0].Prompt);
        Assert.Equal(1, adapter.LaunchCalls); // 仅 1 次 DiffReview 拉起，0 次额外仲裁会话
    }

    // 行为: 审查运行期间通过 UpdateTask 动态延长 ReviewTimeoutSeconds 后，不再误报超时提醒，正常 Passed 收敛
    [Fact]
    public async Task IndependentDiffReview_DynamicTaskTimeoutExtensionDuringPolling_SuppressesTimeoutNotice()
    {
        string repoDir = Path.Combine(_tempRoot, "dyn-ext-repo");
        string dataDir = Path.Combine(_tempRoot, "dyn-ext-data");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        await File.WriteAllTextAsync(Path.Combine(repoDir, "app.txt"), "v1\n", new UTF8Encoding(false));

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-dyn-ext",
            RepositoryName = "DynExtRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            DefaultAdapter = "paseo-sim",
            ReviewPolicy = Enum_ReviewPolicy.Agent,
            IndependentDiffReview = new IndependentDiffReviewConfig
            {
                Enabled = true,
                AdapterName = "paseo-sim",
                TimeoutSeconds = 1,
                PollIntervalMs = 25,
                CancelOnTimeout = false,
                AutoExtendTimeoutByTask = false
            }
        };

        string dbPath = Path.Combine(dataDir, "board.db");
        SqliteTaskRepository repo = new(dbPath);
        repo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(repo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath, repo), repo, cfg, notifier);
        TaskStorageService storage = new(repo, cfg, notifier, att);
        TaskGovernanceService gov = new(repo, govRepo, cfg, storage, notifier);
        TaskBoardService board = new(repo, cfg, notifier, attachmentService: att, storageService: storage, governanceService: gov);
        using DirectorySnapshotWorkspaceProvider dirVcs = new(cfg);

        DelayedReviewAndCreatorSimAdapter adapter = new(
            "paseo-sim",
            supportsResume: true,
            supportsLiveSteering: true,
            creatorSessionState: Enum_SessionRunState.Running,
            reviewFinishAfter: TimeSpan.FromMilliseconds(1250),
            reviewSummaryJson: """```json{"verdict":"Passed","summary":"审查通过","findings":[]}```""");

        int timeoutNoticeCount = 0;
        IndependentDiffReviewService diffSvc = new(
            board,
            new HarnessAdapterRegistry([adapter]),
            dirVcs,
            _processRunner,
            gov,
            NullLogger<IndependentDiffReviewService>.Instance,
            onReviewTimeoutNotification: (_, _) =>
            {
                Interlocked.Increment(ref timeoutNoticeCount);
                return Task.CompletedTask;
            });

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "动态延长超时单",
            AutoMerge = true,
            ReviewTimeoutSeconds = 1,
            AllowedScopes = ["app.txt"],
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == task.Id);
        VcsWorkspaceLease lease = await dirVcs.IsolateAsync(task, CancellationToken.None);
        board.BindExecutionContext(task.Id, "dev-dyn", task.Title, branchName: null, worktreePath: lease.WorkspacePath);
        await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "app.txt"), "v2\n", new UTF8Encoding(false));
        VcsCandidateSnapshot snap = await dirVcs.CaptureCandidateAsync(board.GetTaskDetail(task.Id)!.Task, CancellationToken.None);

        // 审查启动 300ms 后动态把工单超时从 1s 延长至 60s
        Task extendTask = Task.Run(async () =>
        {
            await Task.Delay(300);
            board.UpdateTask(task.Id, new UpdateTaskRequest { ReviewTimeoutSeconds = 60 });
        });

        IndependentDiffReviewResult result = await diffSvc.ReviewCandidateAsync(
            board.GetTaskDetail(task.Id)!.Task,
            snap,
            CancellationToken.None);
        await extendTask;

        Assert.True(result.Passed);
        Assert.Equal(0, timeoutNoticeCount);
        Assert.Equal(0, adapter.CancelCalls);
    }

    // 行为: 父单独立审计在默认 CancelOnTimeout=false 下超过软超时同样不截断，向开单会话发提醒并等待完成入账 Passed（Git Worktree 模式）
    [Fact]
    public async Task ParentIndependentAudit_DefaultNonCancellingTimeout_NotifiesCreatorAndCompletes()
    {
        string repoDir = Path.Combine(_tempRoot, "git-audit-soft-repo");
        string dataDir = Path.Combine(_tempRoot, "git-audit-soft-data");
        string wtRoot = Path.Combine(_tempRoot, "git-audit-soft-wt");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(wtRoot);

        await TestGitHelper.InitRepoAsync(_processRunner, repoDir);
        await File.WriteAllTextAsync(Path.Combine(repoDir, "core.cs"), "class Core {}\n", new UTF8Encoding(false));
        await TestGitHelper.CommitAllAsync(_processRunner, repoDir, "init");
        string baseSha = (await TestGitHelper.RunGitOrThrowAsync(_processRunner, repoDir, ["rev-parse", "HEAD"])).StandardOutput.Trim();

        await File.WriteAllTextAsync(Path.Combine(repoDir, "core.cs"), "class Core { public int V => 2; }\n", new UTF8Encoding(false));
        await TestGitHelper.CommitAllAsync(_processRunner, repoDir, "child deliver");
        string mergedSha = (await TestGitHelper.RunGitOrThrowAsync(_processRunner, repoDir, ["rev-parse", "HEAD"])).StandardOutput.Trim();

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-git-audit-soft",
            RepositoryName = "GitAuditSoft",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtRoot,
            VcsKind = Enum_VcsKind.Git,
            DefaultAdapter = "paseo-sim",
            RequireParentAuditRound = true,
            MaxParentAuditRounds = 3,
            IndependentDiffReview = new IndependentDiffReviewConfig
            {
                Enabled = true,
                AdapterName = "paseo-sim",
                TimeoutSeconds = 1,
                AuditTimeoutSeconds = 1,
                PollIntervalMs = 25,
                CancelOnTimeout = false,
                AutoExtendTimeoutByTask = false
            }
        };

        string dbPath = Path.Combine(dataDir, "board.db");
        SqliteTaskRepository repo = new(dbPath);
        repo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(repo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath, repo), repo, cfg, notifier);
        TaskStorageService storage = new(repo, cfg, notifier, att);
        TaskGovernanceService gov = new(repo, govRepo, cfg, storage, notifier);
        TaskMessageService msgSvc = new(repo, new SqliteTaskMessageRepository(dbPath), notifier);
        TaskBoardService board = new(repo, cfg, notifier, attachmentService: att, storageService: storage, governanceService: gov);
        GitWorkspaceManager gitMgr = new(cfg, _processRunner);
        GitVcsWorkspaceProvider gitVcs = new(gitMgr, cfg, _processRunner);

        DelayedReviewAndCreatorSimAdapter adapter = new(
            "paseo-sim",
            supportsResume: true,
            supportsLiveSteering: true,
            creatorSessionState: Enum_SessionRunState.Running,
            reviewFinishAfter: TimeSpan.FromMilliseconds(1300),
            reviewSummaryJson: """```json{"verdict":"Passed","summary":"跨子单审计通过","findings":[]}```""");

        HarnessAdapterRegistry registry = new([adapter]);
        using ParentEscalationCoordinator escalation = new(
            board,
            registry,
            new CollaborationWaitHub(board, msgSvc, notifier),
            new SessionWakeHub(notifier),
            NullLogger.Instance,
            messageService: msgSvc,
            governanceService: gov,
            storageService: storage,
            vcsProvider: gitVcs);

        ParentIndependentAuditService auditSvc = new(
            board,
            registry,
            gitVcs,
            _processRunner,
            gov,
            NullLogger<ParentIndependentAuditService>.Instance,
            onReviewTimeoutNotification: escalation.TryNotifyCreatorReviewTimeoutAsync);

        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "父单长审计不截断",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            CreatorSessionId = "orch-live-01",
            CreatorAdapterName = "paseo-sim",
            PublishImmediately = false
        });
        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "子单1",
            ParentTaskId = parent.Id,
            AllowedScopes = ["core.cs"],
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == child.Id);
        board.BindExecutionContext(child.Id, "child-dev-1", child.Title, branchName: "task/t-child", worktreePath: null);
        TaskItem? childItem = repo.GetTask(child.Id);
        childItem!.BaselineCommitHash = baseSha;
        childItem.MergedCommitHash = mergedSha;
        childItem.ChangedFiles = ["core.cs"];
        childItem.Status = Enum_TaskStatus.Done;
        childItem.CompletionSummary = "done";
        repo.UpdateTask(childItem);

        ParentIndependentAuditResult auditRes = await auditSvc.RunAuditRoundAsync(parent.Id, CancellationToken.None);

        Assert.True(auditRes.Succeeded);
        Assert.Equal(Enum_ReviewVerdict.Passed, auditRes.Verdict);
        Assert.Equal(0, adapter.CancelCalls);
        // 开单会话处于 Running 且支持 SupportsLiveSteering -> 通过实时插话投递提醒
        Assert.Single(adapter.CreatorLiveSteerMessages);
        Assert.Equal("orch-live-01", adapter.CreatorLiveSteerMessages[0].SessionId);
        Assert.Contains("父单第 1/3 轮独立审计", adapter.CreatorLiveSteerMessages[0].Prompt);
        Assert.Contains("未截断", adapter.CreatorLiveSteerMessages[0].Prompt);
    }

    // 行为: 多 Harness 能力矩阵下，开单会话通知严格遵守 Running 无 LiveSteering 不并发双启、Antigravity 不可续跑安全降级写父单非唤醒 Notice 且绝不拉起新 Arbitration 会话
    [Fact]
    public async Task CreatorReviewTimeoutNotice_RespectsMultiHarnessCapabilities_AndNeverSpawnsArbitration()
    {
        string repoDir = Path.Combine(_tempRoot, "mh-repo");
        string dataDir = Path.Combine(_tempRoot, "mh-data");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-mh-notice",
            RepositoryName = "MultiHarnessNoticeRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Directory,
            DefaultAdapter = "antigravity-sim"
        };

        string dbPath = Path.Combine(dataDir, "board.db");
        SqliteTaskRepository repo = new(dbPath);
        repo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskMessageService msgSvc = new(repo, new SqliteTaskMessageRepository(dbPath), notifier);
        TaskBoardService board = new(repo, cfg, notifier);

        // 模拟 3 类适配器：Antigravity（无续跑/无插话）、Codex（支持续跑但 Running 不支持 LiveSteering）、Paseo（两者均支持）
        DelayedReviewAndCreatorSimAdapter agAdapter = new(
            "antigravity-sim", supportsResume: false, supportsLiveSteering: false,
            creatorSessionState: Enum_SessionRunState.Idle, TimeSpan.Zero, "{}");
        DelayedReviewAndCreatorSimAdapter codexAdapter = new(
            "codex-sim", supportsResume: true, supportsLiveSteering: false,
            creatorSessionState: Enum_SessionRunState.Running, TimeSpan.Zero, "{}");
        DelayedReviewAndCreatorSimAdapter paseoAdapter = new(
            "paseo-sim", supportsResume: true, supportsLiveSteering: true,
            creatorSessionState: Enum_SessionRunState.Idle, TimeSpan.Zero, "{}");

        HarnessAdapterRegistry registry = new([agAdapter, codexAdapter, paseoAdapter]);
        using ParentEscalationCoordinator escalation = new(
            board,
            registry,
            new CollaborationWaitHub(board, msgSvc, notifier),
            new SessionWakeHub(notifier),
            NullLogger.Instance,
            messageService: msgSvc);

        // 1) 父单处于 Waiting 且绑定了 Antigravity（不可续跑），子单开单会话为 Running 态 Codex（无 LiveSteering）-> 全部安全降级：
        //    不双启 Codex、不拉起新 Arbitration 会话、不打断父单 Waiting 状态、留存系统 Notice
        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "等待中父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "antigravity-sim",
            CreatorSessionId = "ag-parent-01",
            CreatorAdapterName = "antigravity-sim",
            PublishImmediately = true
        });
        Assert.NotNull(board.TryClaimNextQueuedTask(t => t.Id == parent.Id));
        TaskItem child1 = board.CreateTask(new CreateTaskRequest
        {
            Title = "Codex开单子单",
            ParentTaskId = parent.Id,
            CreatorSessionId = "codex-running-01",
            CreatorAdapterName = "codex-sim",
            PublishImmediately = true
        });
        board.BeginWaitingForTasks(parent.Id, [child1.Id], Enum_WaitMode.All, timeoutSeconds: 300, reason: "等待子单");

        ReviewTimeoutNotification notice1 = new(
            TaskId: child1.Id,
            ParentTaskId: parent.Id,
            TaskTitle: child1.Title,
            Phase: "independent_diff_review",
            RoundNumber: null,
            MaxRounds: null,
            ReviewSessionId: "rev-sess-1",
            AdapterName: "paseo-sim",
            Model: "pro",
            ElapsedSeconds: 245,
            TimeoutSeconds: 240,
            TimeoutSource: "repo_default",
            TimeoutReason: "仓库默认 independentDiffReview.timeoutSeconds=240s",
            ChangedFileCount: 15,
            DiffBytes: 120 * 1024,
            HasVisualAssets: true,
            VisualEvidenceCount: 3,
            CancelledByTimeout: false);

        bool delivered1 = await escalation.TryNotifyCreatorReviewTimeoutAsync(notice1, CancellationToken.None);
        Assert.False(delivered1);
        Assert.Empty(codexAdapter.CreatorPromptMessages); // 绝不对 Running 态无 LiveSteering 适配器并发调 SendPrompt
        Assert.Equal(0, agAdapter.LaunchCalls);
        Assert.Equal(0, codexAdapter.LaunchCalls);
        Assert.Equal(0, paseoAdapter.LaunchCalls);
        Assert.Equal(Enum_TaskStatus.Waiting, board.GetTaskDetail(parent.Id)!.Task.Status); // 不打断父单 Waiting
        IReadOnlyList<TaskMessage> parentMsgs = msgSvc.GetMessages(parent.Id, unreadOnly: true);
        Assert.Contains(parentMsgs, m => m.SenderRole == Enum_MessageSenderRole.System
            && m.Kind == Enum_MessageKind.Notice
            && m.FromTaskId is null
            && m.Content.Contains("[AgentBoard:ReviewTimeoutNotice]", StringComparison.Ordinal));

        // 2) 子单由 Antigravity 开单（不可续跑），但父单绑定了可续跑 Paseo 主管会话 -> 自动回退投递给父单 Paseo 会话
        TaskItem parent2 = board.CreateTask(new CreateTaskRequest
        {
            Title = "Paseo主管父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            CreatorSessionId = "paseo-parent-02",
            CreatorAdapterName = "paseo-sim",
            PublishImmediately = false
        });
        TaskItem child2 = board.CreateTask(new CreateTaskRequest
        {
            Title = "AG开单子单",
            ParentTaskId = parent2.Id,
            CreatorSessionId = "ag-creator-02",
            CreatorAdapterName = "antigravity-sim",
            PublishImmediately = true
        });

        bool delivered2 = await escalation.TryNotifyCreatorReviewTimeoutAsync(
            notice1 with { TaskId = child2.Id, ParentTaskId = parent2.Id, TaskTitle = child2.Title },
            CancellationToken.None);
        Assert.True(delivered2);
        Assert.Single(paseoAdapter.CreatorPromptMessages);
        Assert.Equal("paseo-parent-02", paseoAdapter.CreatorPromptMessages[0].SessionId);
        Assert.Equal(0, paseoAdapter.LaunchCalls);
    }

    // 行为: CLI Schema 目录与参数解析支持 --review-timeout-seconds / --clear-review-timeout-seconds 布尔开关，InPlaceBackup 模式同步生效
    [Fact]
    public async Task CliSchemaAndInPlaceBackupMode_SupportReviewTimeoutOverrideAndNonCancellingReview()
    {
        // 1) 离线 CLI Schema 暴露 reviewTimeoutSeconds / clearReviewTimeoutSeconds
        AgentBoard.Protocol.CliCapabilitiesSchemaResponse schema = AgentBoard.Protocol.CliCapabilitiesCatalog.BuildSchema(
            topic: "task", role: "orchestrator", includeExamples: false);
        AgentBoard.Protocol.CliCommandSchemaDescriptor createCmd = Assert.Single(schema.Commands, c => c.Command == "task create");
        Assert.True(createCmd.Parameters.Properties.ContainsKey("reviewTimeoutSeconds"));
        AgentBoard.Protocol.CliCommandSchemaDescriptor updateCmd = Assert.Single(schema.Commands, c => c.Command == "task update [taskId]");
        Assert.True(updateCmd.Parameters.Properties.ContainsKey("reviewTimeoutSeconds"));
        Assert.True(updateCmd.Parameters.Properties.ContainsKey("clearReviewTimeoutSeconds"));

        // 2) 非 Git Directory + InPlaceBackup 模式下同样遵守超时不截断 + 通知开单会话
        string repoDir = Path.Combine(_tempRoot, "inplace-dir-repo");
        string dataDir = Path.Combine(_tempRoot, "inplace-dir-data");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        await File.WriteAllTextAsync(Path.Combine(repoDir, "note.txt"), "base\n", new UTF8Encoding(false));

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-inplace-dir",
            RepositoryName = "InPlaceDirRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
            DefaultAdapter = "paseo-sim",
            ReviewPolicy = Enum_ReviewPolicy.Agent,
            IndependentDiffReview = new IndependentDiffReviewConfig
            {
                Enabled = true,
                AdapterName = "paseo-sim",
                TimeoutSeconds = 1,
                PollIntervalMs = 25,
                CancelOnTimeout = false,
                AutoExtendTimeoutByTask = false
            }
        };

        string dbPath = Path.Combine(dataDir, "board.db");
        SqliteTaskRepository repo = new(dbPath);
        repo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(repo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath, repo), repo, cfg, notifier);
        TaskStorageService storage = new(repo, cfg, notifier, att);
        TaskGovernanceService gov = new(repo, govRepo, cfg, storage, notifier);
        TaskMessageService msgSvc = new(repo, new SqliteTaskMessageRepository(dbPath), notifier);
        TaskBoardService board = new(repo, cfg, notifier, attachmentService: att, storageService: storage, governanceService: gov);
        using DirectorySnapshotWorkspaceProvider dirVcs = new(cfg);
        Assert.True(dirVcs.Capabilities.UsesInPlaceWorkspace);

        DelayedReviewAndCreatorSimAdapter adapter = new(
            "paseo-sim",
            supportsResume: true,
            supportsLiveSteering: true,
            creatorSessionState: Enum_SessionRunState.Idle,
            reviewFinishAfter: TimeSpan.FromMilliseconds(1250),
            reviewSummaryJson: """```json{"verdict":"Passed","summary":"InPlaceBackup 审查通过","findings":[]}```""");

        HarnessAdapterRegistry registry = new([adapter]);
        using ParentEscalationCoordinator escalation = new(
            board,
            registry,
            new CollaborationWaitHub(board, msgSvc, notifier),
            new SessionWakeHub(notifier),
            NullLogger.Instance);

        IndependentDiffReviewService diffSvc = new(
            board,
            registry,
            dirVcs,
            _processRunner,
            gov,
            NullLogger<IndependentDiffReviewService>.Instance,
            onReviewTimeoutNotification: escalation.TryNotifyCreatorReviewTimeoutAsync);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "InPlaceBackup 不截断单",
            AutoMerge = true,
            AllowedScopes = ["note.txt"],
            CreatorSessionId = "inplace-creator-01",
            CreatorAdapterName = "paseo-sim",
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == task.Id);
        VcsWorkspaceLease lease = await dirVcs.IsolateAsync(task, CancellationToken.None);
        board.BindExecutionContext(task.Id, "dev-inplace-01", task.Title, branchName: null, worktreePath: lease.WorkspacePath);
        await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "note.txt"), "modified\n", new UTF8Encoding(false));
        VcsCandidateSnapshot snap = await dirVcs.CaptureCandidateAsync(board.GetTaskDetail(task.Id)!.Task, CancellationToken.None);

        IndependentDiffReviewResult res = await diffSvc.ReviewCandidateAsync(board.GetTaskDetail(task.Id)!.Task, snap, CancellationToken.None);
        Assert.True(res.Passed);
        Assert.Equal(0, adapter.CancelCalls);
        Assert.Single(adapter.CreatorPromptMessages);
        Assert.Equal("inplace-creator-01", adapter.CreatorPromptMessages[0].SessionId);
    }

    private sealed class DelayedReviewAndCreatorSimAdapter(
        string name,
        bool supportsResume,
        bool supportsLiveSteering,
        Enum_SessionRunState creatorSessionState,
        TimeSpan reviewFinishAfter,
        string reviewSummaryJson) : IHarnessAdapter
    {
        private readonly Dictionary<string, DateTimeOffset> _reviewLaunchTimeBySid = new(StringComparer.OrdinalIgnoreCase);
        private int _launchSeq;

        public int LaunchCalls => _launchSeq;
        public int CancelCalls { get; private set; }
        public List<(string SessionId, string Prompt)> CreatorPromptMessages { get; } = [];
        public List<(string SessionId, string Prompt)> CreatorLiveSteerMessages { get; } = [];

        public string Name { get; } = name;
        public bool IsAvailable => true;
        public string StatusSummary => "ok";
        public HarnessCapabilities Capabilities => new()
        {
            DisplayName = Name,
            SupportsSessionResume = supportsResume,
            SupportsLiveSteering = supportsLiveSteering
        };

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            string sid = $"rev-{Interlocked.Increment(ref _launchSeq)}";
            _reviewLaunchTimeBySid[sid] = DateTimeOffset.UtcNow;
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = sid,
                SessionTitle = request.SessionTitle ?? sid
            });
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
        {
            if (_reviewLaunchTimeBySid.TryGetValue(sessionId, out DateTimeOffset startedAt))
            {
                bool finished = (DateTimeOffset.UtcNow - startedAt) >= reviewFinishAfter;
                return Task.FromResult(new AdapterSessionStatus
                {
                    RunState = finished ? Enum_SessionRunState.Idle : Enum_SessionRunState.Running,
                    Summary = finished ? reviewSummaryJson : null
                });
            }

            return Task.FromResult(new AdapterSessionStatus
            {
                RunState = creatorSessionState
            });
        }

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            CreatorPromptMessages.Add((sessionId, prompt));
            return Task.FromResult(true);
        }

        public Task<bool> SendLiveSteeringPromptAsync(string sessionId, string prompt, CancellationToken cancellationToken = default)
        {
            CreatorLiveSteerMessages.Add((sessionId, prompt));
            return Task.FromResult(true);
        }

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
        {
            CancelCalls++;
            return Task.FromResult(true);
        }

        public Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public string BuildSessionOpenHint(string sessionId) => $"sim://{sessionId}";
    }
}
