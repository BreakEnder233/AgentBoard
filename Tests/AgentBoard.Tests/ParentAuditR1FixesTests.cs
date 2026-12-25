using System.Text.Json;
using System.Text.Json.Nodes;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Cli;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class ParentAuditR1FixesTests : IDisposable
{
    private readonly string _tempRoot;
    private readonly IProcessRunner _runner = new ProcessRunner();

    public ParentAuditR1FixesTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-r1fix-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理异常。
        }
    }

    private (BoardProjectConfig Config, TaskBoardService Board, TaskMessageService Msg, TaskGovernanceService Gov, CollaborationWaitHub CollabHub, SessionWakeHub WakeHub)
        CreateCoreStack(string caseName)
    {
        string dir = Path.Combine(_tempRoot, caseName);
        Directory.CreateDirectory(dir);
        string dbPath = Path.Combine(dir, "board.db");
        BoardProjectConfig config = new()
        {
            RepositoryId = $"repo-{caseName}",
            RepositoryName = caseName,
            RepositoryRoot = dir,
            BaseBranch = "main",
            DataDirectory = dir,
            DefaultAdapter = AdapterConsts.ADAPTER_PASEO,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            AllowAgentSelfExpandScope = false,
            ArbitrationBurstCooldownSeconds = 0
        };
        BoardChangeNotifier notifier = new();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskMessageRepository msgRepo = new(dbPath);
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        TaskStorageService storage = new(taskRepo, config, notifier);
        TaskMessageService msg = new(taskRepo, msgRepo, notifier);
        TaskGovernanceService gov = new(taskRepo, govRepo, config, storage, notifier, msg);
        BoardRuntimeController runtime = new(config, notifier);
        TaskBoardService board = new(taskRepo, config, notifier, runtimeController: runtime, governanceService: gov);
        return (config, board, msg, gov, new CollaborationWaitHub(board, msg, notifier), new SessionWakeHub(notifier));
    }

    // 行为: CLI BoardApiClient 为 run_parent_audit 与 board_submit_for_merge 放宽单次请求超时且 HttpClient 本体不设 120s 硬截断
    [Fact]
    public void BoardApiClient_LongRunningTools_ReceiveExtendedRequestTimeouts()
    {
        ResolvedCliContext ctx = ResolvedCliContext.Resolve(new CliRuntimeOptions
        {
            ServerUrl = "http://127.0.0.1:49999",
            NoAutoStart = true
        });
        using BoardApiClient client = new(ctx);

        Assert.Equal(Timeout.InfiniteTimeSpan, client.HttpClient.Timeout);
        Assert.True(
            BoardApiClient.ResolveToolRequestTimeout("board_manage_governance", new JsonObject { ["action"] = "run_parent_audit" })
            >= TimeSpan.FromMinutes(10));
        Assert.True(
            BoardApiClient.ResolveToolRequestTimeout("board_submit_for_merge", new JsonObject())
            >= TimeSpan.FromMinutes(10));
        Assert.Equal(
            BoardApiClient.DefaultRequestTimeout,
            BoardApiClient.ResolveToolRequestTimeout("board_get_task", new JsonObject()));
    }

    // 行为: BoardConfigHotReloader 热重载完整保留 AuditTimeoutSeconds 与 MaxParentArbitrationRetries，不静默回退默认值
    [Fact]
    public void BoardConfigHotReloader_PreservesAuditTimeoutSecondsAndMaxParentArbitrationRetries()
    {
        string repoRoot = Path.Combine(_tempRoot, "hotreload-repo");
        Directory.CreateDirectory(repoRoot);
        File.WriteAllText(Path.Combine(repoRoot, ".agentboard.json"), """
        {
          "maxParentArbitrationRetries": 5,
          "independentDiffReview": {
            "enabled": true,
            "timeoutSeconds": 240,
            "auditTimeoutSeconds": 600
          }
        }
        """);

        BoardProjectConfig live = new()
        {
            RepositoryName = "HotReloadRepo",
            RepositoryRoot = repoRoot,
            DataDirectory = Path.Combine(_tempRoot, "hotreload-data")
        };

        bool refreshed = BoardConfigHotReloader.TryRefreshMainConfigInPlace(live);
        Assert.True(refreshed);
        Assert.Equal(600, live.IndependentDiffReview.AuditTimeoutSeconds);
        Assert.Equal(240, live.IndependentDiffReview.TimeoutSeconds);
        Assert.Equal(5, live.MaxParentArbitrationRetries);
    }

    // 行为: SplitCompositeFindingSegments 仅在分号/换行后紧跟明确级别前缀处拆分，含分号的单条非阻塞/阻塞意见不被误拆
    [Fact]
    public void CompositeFindingSplit_DoesNotCorruptSemicolonsInsideSingleFinding()
    {
        Assert.Single(TaskGovernanceService.SplitCompositeFindingSegments("[P2] Foo.cs:42 命名略冗长；建议后续统一精简"));
        Assert.Equal(0, TaskGovernanceService.CountBlockingFindings(
            Enum_ReviewVerdict.NeedsChanges,
            ["[P2] Foo.cs:42 命名略冗长；建议后续统一精简", "[Nit] 可简化 var a = 1; var b = 2;"]));

        Assert.Equal(1, TaskGovernanceService.CountBlockingFindings(
            Enum_ReviewVerdict.NeedsChanges,
            ["[P1] 缺空校验；可能 NRE；建议判空"]));

        Assert.Equal(1, TaskGovernanceService.CountTrueP0Findings(["[Nit] 风格问题；[P0] 死锁漏洞"]));
        Assert.Equal(1, TaskGovernanceService.CountBlockingFindings(
            Enum_ReviewVerdict.NeedsChanges,
            ["[Nit] 风格问题；[P0] 死锁漏洞"]));
    }

    // 行为: ParentEscalationCoordinator 在仲裁会话 Running 时不双开并登记延后补唤醒，待转 Idle 后自动补唤醒；离线唤醒优先主会话而非历史仲裁会话
    [Fact]
    public async Task ParentEscalation_DeferredWakeAfterBusy_AndOfflineWakePrefersPrimarySession()
    {
        (_, TaskBoardService board, TaskMessageService msg, TaskGovernanceService gov, CollaborationWaitHub collabHub, SessionWakeHub wakeHub) =
            CreateCoreStack("esc-deferred");

        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = true
        });
        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "子单",
            ParentTaskId = parent.Id,
            AllowedScopes = ["Src/A.cs"],
            PublishImmediately = true
        });
        board.RegisterAssociatedSession(parent.Id, "arb-sess-1", "仲裁会话", adapterName: AdapterConsts.ADAPTER_PASEO, purpose: "Arbitration");

        // 1) 验证离线唤醒优先当前主会话而非历史 Arbitration 会话
        board.BindExecutionContext(parent.Id, "wrapup-sess-main", "收尾主会话", branchName: null, worktreePath: null);
        TaskItem parentSnapshot = board.GetTaskDetail(parent.Id)!.Task;
        Assert.Equal("arb-sess-1", ParentEscalationCoordinator.ResolveDesignerSessionId(parentSnapshot, AdapterConsts.ADAPTER_PASEO, preferArbitrationSession: true));
        Assert.Equal("wrapup-sess-main", ParentEscalationCoordinator.ResolveDesignerSessionId(parentSnapshot, AdapterConsts.ADAPTER_PASEO, preferArbitrationSession: false));

        // 2) 验证 Busy 命中时先返回 false 不双开，随后转 Idle 由延后调度自动补唤醒追发成功
        var (pendingRev, _, _) = gov.RequestExpandScope(child.Id, ["Src/B.cs"], "需要扩展");
        TaskCompletionSource<string> deferredSentTcs = new(TaskCreationOptions.RunContinuationsAsynchronously);
        BusyThenIdleAdapter fakeAdapter = new(deferredSentTcs);
        ParentEscalationCoordinator coordinator = new(
            board,
            new HarnessAdapterRegistry([fakeAdapter]),
            collabHub,
            wakeHub,
            NullLogger.Instance,
            msg,
            gov)
        {
            DeferredWakePollDelay = TimeSpan.FromMilliseconds(30),
            MaxDeferredWakeAttempts = 10
        };

        ParentEscalationEvent evt = new()
        {
            ParentTaskId = parent.Id,
            ChildTaskId = child.Id,
            ChildTaskTitle = child.Title,
            EscalationKind = "ScopeExpandPending",
            Summary = "子单申请扩范围",
            PendingScopeRevisionId = pendingRev.Id,
            RequestedPaths = ["Src/B.cs"],
            Reason = "需要扩展"
        };

        bool firstAttempt = await coordinator.TryWakeParentDesignerAsync(evt, CancellationToken.None);
        Assert.False(firstAttempt);
        Assert.Equal(0, fakeAdapter.LaunchCount);

        fakeAdapter.CurrentRunState = Enum_SessionRunState.Idle;
        string sentSessionId = await deferredSentTcs.Task.WaitAsync(TimeSpan.FromSeconds(5));
        Assert.Equal("arb-sess-1", sentSessionId);
        Assert.Equal(0, fakeAdapter.LaunchCount);
    }

    // 行为: Antigravity MCP App 侧边栏（ToolInvocationChannel.McpAppUi）调用 approve_expand 识别为 user:ui，允许无备注审批与黑名单精确豁免；普通 MCP 仍拦截越权
    [Fact]
    public async Task McpAppUi_ApproveExpand_RecognizedAsHumanUiAndAllowsExcludedOverride()
    {
        (BoardProjectConfig config, TaskBoardService board, _, TaskGovernanceService gov, _, SessionWakeHub wakeHub) =
            CreateCoreStack("mcpui-approve");
        HarnessAdapterRegistry registry = new([]);
        GitWorkspaceManager git = new(config, _runner, testSlotCoordinator: null, boardService: board);
        GitVcsWorkspaceProvider vcs = new(git, config, _runner);
        TaskExecutionCoordinator coord = new(board, git, registry, wakeHub, NullLogger<TaskExecutionCoordinator>.Instance, governanceService: gov, vcsProvider: vcs);
        BoardMcpToolDispatcher dispatcher = new(board, coord, registry, wakeHub, governanceService: gov, vcsProvider: vcs);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "测试黑名单豁免",
            AllowedScopes = ["Src/A.cs"],
            ExcludedScopes = ["Src/Secret.cs"],
            PublishImmediately = true
        });
        var (pending, _, _) = gov.RequestExpandScope(task.Id, ["Src/B.cs"], "普通扩展");

        // 1) 普通待审申请经 McpAppUi 通道无需 approvalText 即可人工批准
        using JsonDocument normalApproveDoc = JsonDocument.Parse($$"""
        {
          "taskId": {{task.Id}},
          "action": "approve_expand",
          "pendingRevisionId": {{pending.Id}}
        }
        """);
        var normalRes = await dispatcher.ExecuteToolAsync(
            "board_manage_governance",
            normalApproveDoc.RootElement,
            new McpToolCallContext(Channel: ToolInvocationChannel.McpAppUi),
            CancellationToken.None);
        Assert.False(normalRes.IsError);
        TaskScopeRevision approvedNormal = gov.GetGovernanceDetail(task.Id).ScopeRevisions.Single(r => r.Id == pending.Id);
        Assert.Equal(Enum_ScopeRevisionStatus.Approved, approvedNormal.Status);
        Assert.Equal(TaskGovernanceService.USER_UI_APPROVAL_SOURCE, approvedNormal.ApprovalSource);

        // 2) 黑名单精确豁免：普通 Agent MCP 通道必须拦截越权豁免，McpAppUi 侧边栏人工通道允许批准
        using JsonDocument overrideArgsDoc = JsonDocument.Parse($$"""
        {
          "taskId": {{task.Id}},
          "action": "approve_expand",
          "paths": ["Src/Secret.cs"],
          "approvalText": "人工确认精确豁免单文件",
          "allowExcludedOverride": true
        }
        """);

        var deniedRes = await dispatcher.ExecuteToolAsync(
            "board_manage_governance",
            overrideArgsDoc.RootElement,
            new McpToolCallContext(Channel: ToolInvocationChannel.Mcp),
            CancellationToken.None);
        Assert.True(deniedRes.IsError);

        var uiAllowedRes = await dispatcher.ExecuteToolAsync(
            "board_manage_governance",
            overrideArgsDoc.RootElement,
            new McpToolCallContext(Channel: ToolInvocationChannel.McpAppUi),
            CancellationToken.None);
        Assert.False(uiAllowedRes.IsError);

        TaskScopeRevision approvedOverride = gov.GetGovernanceDetail(task.Id).ScopeRevisions.Last();
        Assert.Equal(Enum_ScopeRevisionStatus.Approved, approvedOverride.Status);
        Assert.True(approvedOverride.IsExcludedOverride);
        Assert.Equal(TaskGovernanceService.USER_UI_APPROVAL_SOURCE, approvedOverride.ApprovalSource);
        Assert.Equal("user", approvedOverride.ApprovedBy);
    }

    // 行为: WorktreeOrphanService 清理孤儿时严禁删除非 task/t-* 用户分支；WorktreeOccupancyTracker 识别 --auto-merge false 覆写分支交付；SVN HTTP 403 不误判瞬时网络
    [Fact]
    public async Task OrphanBranchGuard_OccupancyOverride_AndSvn403Classification()
    {
        Assert.False(TransientGitNetworkClassifier.IsTransientNetworkFailure(
            new CommandExecutionResult { ExitCode = 1, StandardError = "svn: E175002: Unexpected HTTP status 403 'Forbidden' on '/repo'" }));
        Assert.False(TransientGitNetworkClassifier.IsTransientNetworkFailure(
            new CommandExecutionResult { ExitCode = 1, StandardError = "svn: E175013: Access to '/repo' forbidden" }));

        TaskItem branchDeliveredOverride = new()
        {
            Id = 99,
            Status = Enum_TaskStatus.Done,
            AutoMerge = true,
            WorktreePath = Path.Combine(_tempRoot, "pool-0"),
            DeliveredBranchHash = "abc1234",
            MergedCommitHash = null,
            IsArchived = false
        };
        Assert.True(WorktreeOccupancyTracker.IsTaskHoldingWorktree(branchDeliveredOverride));

        string repoRoot = Path.Combine(_tempRoot, "orphan-branch-repo");
        string worktreeRoot = Path.Combine(_tempRoot, "orphan-branch-wt");
        await TestGitHelper.InitRepoAsync(_runner, repoRoot);
        File.WriteAllText(Path.Combine(repoRoot, "README.md"), "init\n");
        await TestGitHelper.CommitAllAsync(_runner, repoRoot, "init");
        await TestGitHelper.RunGitOrThrowAsync(_runner, repoRoot, ["branch", "feature/keep-user-branch"]);
        Directory.CreateDirectory(worktreeRoot);
        string orphanSlotPath = Path.Combine(worktreeRoot, "t-9999");
        await TestGitHelper.RunGitOrThrowAsync(_runner, repoRoot, ["worktree", "add", orphanSlotPath, "feature/keep-user-branch"]);

        BoardProjectConfig config = new()
        {
            RepositoryName = "OrphanGuardRepo",
            RepositoryRoot = repoRoot,
            WorktreeRoot = worktreeRoot,
            DataDirectory = Path.Combine(_tempRoot, "orphan-data"),
            BaseBranch = "main"
        };
        WorktreeOrphanService orphanService = new(config, _runner, new WorktreePoolMetadataStore(), testSlotCoordinator: null);
        IReadOnlyList<OrphanWorktreeInfo> orphans = await orphanService.ListOrphansAsync(
            new Dictionary<long, TaskItem>(),
            new HashSet<string>(StringComparer.OrdinalIgnoreCase),
            maxPoolSize: 2,
            CancellationToken.None);
        Assert.Contains(orphans, o => string.Equals(o.BranchName, "feature/keep-user-branch", StringComparison.Ordinal));

        await orphanService.CleanupOrphansAsync(
            orphans,
            deleteBranches: true,
            untrackLease: _ => { },
            taskById: new Dictionary<long, TaskItem>(),
            CancellationToken.None);
        CommandExecutionResult branchCheck = await TestGitHelper.RunGitOrThrowAsync(_runner, repoRoot, ["branch", "--list", "feature/keep-user-branch"]);
        Assert.Contains("feature/keep-user-branch", branchCheck.StandardOutput);
    }

    // 行为: RetryTask(requireFailedOnly=true) 在锁内原子拒绝 Cancelled 与 StaleRevision 且不污染 DispatchMode；Paseo GetSessionUsageAsync 不吞调用方取消异常
    [Fact]
    public async Task ControlledRetryAtomicity_AndPaseoUsagePropagatesCancellation()
    {
        (_, TaskBoardService board, _, _, _, _) = CreateCoreStack("retry-atomic");
        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "并发取消工单",
            PublishImmediately = true
        });
        board.BindWaitingSession(task.Id, "sess-old", "旧会话", adapterName: AdapterConsts.ADAPTER_PASEO);
        board.CancelTask(task.Id, Enum_CancelCascadePolicy.KeepDependentsBlocked);
        TaskItem cancelled = board.GetTaskDetail(task.Id)!.Task;

        Assert.Throws<InvalidOperationException>(() => board.RetryTask(
            task.Id,
            requireFailedOnly: true,
            expectedRevision: cancelled.Revision,
            switchToNewSessionIfNonWorkflow: true));
        Assert.Equal(Enum_SessionDispatchMode.WakeBoundSession, board.GetTaskDetail(task.Id)!.Task.DispatchMode);

        using CancellationTokenSource cts = new();
        cts.Cancel();
        PaseoHarnessAdapter paseo = new(new CancelingPaseoRunner());
        await Assert.ThrowsAsync<OperationCanceledException>(() =>
            paseo.GetSessionUsageAsync("sess-123", cts.Token));
    }

    private sealed class BusyThenIdleAdapter : IHarnessAdapter
    {
        private readonly TaskCompletionSource<string> _sentTcs;
        public Enum_SessionRunState CurrentRunState { get; set; } = Enum_SessionRunState.Running;
        public int LaunchCount { get; private set; }

        public BusyThenIdleAdapter(TaskCompletionSource<string> sentTcs) => _sentTcs = sentTcs;

        public string Name => AdapterConsts.ADAPTER_PASEO;
        public bool IsAvailable => true;
        public string StatusSummary => "FakePaseo";

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            LaunchCount++;
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = $"launched-{LaunchCount}",
                SessionTitle = request.SessionTitle
            });
        }

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            _sentTcs.TrySetResult(sessionId);
            return Task.FromResult(true);
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterSessionStatus
            {
                RunState = CurrentRunState
            });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class CancelingPaseoRunner : IPaseoCliRunner
    {
        public bool IsCliInstalled => true;
        public bool SupportsDirectMultiLineArgs => true;
        public string? ResolvedCliPath => "paseo";
        public Task<PaseoCliResult> RunAsync(IReadOnlyList<string> arguments, string? workingDirectory, CancellationToken cancellationToken)
        {
            cancellationToken.ThrowIfCancellationRequested();
            return Task.FromResult(new PaseoCliResult(0, string.Empty, string.Empty));
        }
    }
}
