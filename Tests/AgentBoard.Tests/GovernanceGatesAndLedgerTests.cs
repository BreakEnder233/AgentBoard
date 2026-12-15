using System.Diagnostics;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Services;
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
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class GovernanceGatesAndLedgerTests : IDisposable
{
    private readonly string _rootDir;
    private readonly ProcessRunner _runner = new();

    public GovernanceGatesAndLedgerTests()
    {
        _rootDir = Path.Combine(Path.GetTempPath(), $"agentboard-gov-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_rootDir);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_rootDir))
            {
                Directory.Delete(_rootDir, recursive: true);
            }
        }
        catch
        {
            // 忽略 Windows 句柄延迟释放。
        }
    }

    [Fact]
    public void ScopePathMatcher_BlacklistsExcludedScopes_AndHandlesFiveThousandFilesQuickly()
    {
        string[] allowed = ["src/**", "tests/Unit/"];
        string[] excluded = ["src/Secrets/**", "src/Legacy.cs"];

        ScopeEvaluationResult eval = ScopePathMatcher.Evaluate(
            ["src/App/Main.cs", "src/Secrets/ApiKey.cs", "docs/README.md"],
            allowed,
            excluded,
            exemptPatterns: null,
            mode: Enum_ScopeEnforcementMode.EnforceWhenDeclared);

        Assert.True(eval.IsViolation);
        Assert.True(eval.ShouldBlock);
        Assert.Equal(["src/Secrets/ApiKey.cs"], eval.ExcludedViolations);
        Assert.Equal(["docs/README.md"], eval.OutOfScopeFiles);

        List<string> fiveThousandPaths = Enumerable.Range(0, 5000)
            .Select(i => $"src/Module{i % 20}/File{i}.cs")
            .ToList();

        // Warmup JIT
        _ = ScopePathMatcher.Evaluate(["src/Module0/File0.cs"], allowed, excluded, exemptPatterns: null, Enum_ScopeEnforcementMode.EnforceWhenDeclared);

        Stopwatch sw = Stopwatch.StartNew();
        ScopeEvaluationResult perfEval = ScopePathMatcher.Evaluate(fiveThousandPaths, allowed, excluded, exemptPatterns: null, Enum_ScopeEnforcementMode.EnforceWhenDeclared);
        sw.Stop();

        Assert.False(perfEval.IsViolation);
        Assert.True(sw.ElapsedMilliseconds < 1000, $"5000 路径范围校验耗时过长：{sw.ElapsedMilliseconds}ms");
    }

    // 行为: 未写通配符或末尾斜杠的目录范围应按严格路径段边界匹配子树，且建单/更新时对已存在目录自动补全 /**
    [Fact]
    public async Task ScopePathMatcher_BareDirectoryPattern_MatchesSubtreeAtSegmentBoundary_AndAutoNormalizesExistingDirs()
    {
        string[] allowed = ["Src/AgentBoard.Core", "Src/NewFeature", "Src/Single.cs"];
        string[] excluded = ["Godot/galaxy-box"];

        ScopeEvaluationResult eval = ScopePathMatcher.Evaluate(
            [
                "Src/AgentBoard.Core/Services/Foo.cs",
                "Src/NewFeature/Sub/Bar.cs",
                "Src/Single.cs",
                "Src/AgentBoard.Core2/Other.cs",
                "Src/AgentBoard.Core.csproj",
                "Src/NewFeatureExtra/Baz.cs",
                "Godot/galaxy-box/scripts/App.cs",
                "Godot/galaxy-box2/scripts/App.cs"
            ],
            allowed,
            excluded,
            exemptPatterns: null,
            mode: Enum_ScopeEnforcementMode.EnforceWhenDeclared);

        Assert.True(eval.IsViolation);
        Assert.Equal(["Godot/galaxy-box/scripts/App.cs"], eval.ExcludedViolations);
        Assert.Equal(
            ["Src/AgentBoard.Core2/Other.cs", "Src/AgentBoard.Core.csproj", "Src/NewFeatureExtra/Baz.cs", "Godot/galaxy-box2/scripts/App.cs"],
            eval.OutOfScopeFiles);

        ScopePathMatcher.ScopeRuleSet compiled = ScopePathMatcher.Compile(allowed);
        Assert.True(compiled.CouldMatchUnderDirectory("Src/"));
        Assert.True(compiled.CouldMatchUnderDirectory("Src/AgentBoard.Core/"));
        Assert.True(compiled.CouldMatchUnderDirectory("Src/NewFeature/"));
        Assert.False(compiled.CouldMatchUnderDirectory("Src/Other/"));

        (BoardProjectConfig config, TaskBoardService board, TaskGovernanceService gov, _, _) =
            await CreateRealGitHarnessAsync();
        string repoRoot = config.RepositoryRoot;
        Directory.CreateDirectory(Path.Combine(repoRoot, "Src", "AgentBoard.Core"));
        Directory.CreateDirectory(Path.Combine(repoRoot, "Docs"));
        await File.WriteAllTextAsync(Path.Combine(repoRoot, "Src", "Single.cs"), "class Single {}\n");

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "裸目录范围自动补全与兜底测试",
            AllowedScopes = ["Src/AgentBoard.Core", "Src/Single.cs", "Tests/", "Src/NewFeature"],
            ExcludedScopes = ["Docs"],
            PublishImmediately = false
        });

        Assert.Equal(
            ["Src/AgentBoard.Core/**", "Src/Single.cs", "Tests/", "Src/NewFeature"],
            task.AllowedScopes);
        Assert.Equal(["Docs/**"], task.ExcludedScopes);

        ScopeEvaluationResult preview = gov.CheckPathsPreview(
            task.Id,
            ["Src/AgentBoard.Core/Services/NewSvc.cs", "Src/NewFeature/Init.cs", "Src/Single.cs", "Tests/Unit/A.cs"]);
        Assert.False(preview.IsViolation);

        ScopeEvaluationResult excludedPreview = gov.CheckPathsPreview(task.Id, ["Docs/guide.md"]);
        Assert.True(excludedPreview.IsViolation);
        Assert.Equal(["Docs/guide.md"], excludedPreview.ExcludedViolations);
    }

    [Fact]
    public async Task Gate1_PlanSha256Tamper_RejectsStartBeforeIsolation()
    {
        (BoardProjectConfig config, TaskBoardService board, TaskGovernanceService gov, TaskExecutionCoordinator coordinator, _) =
            await CreateRealGitHarnessAsync();

        TaskItem planTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "PlanOnly 方案指纹门禁测试",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(_ => true);
        board.BindExecutionContext(planTask.Id, "plan-sess", planTask.Title, null, null);
        board.MarkPlanSubmitted(
            planTask.Id,
            "v1 方案",
            "plan.md",
            "# Plan v1\nmodify src/ok.txt\n",
            proposedScopes: ["src/ok.txt"]);

        // 审批后擅自修改工单专属存储空间内的 plan.md 内容
        string storageDir = board.Storage.GetTaskStorageDir(planTask.Id, createIfMissing: false);
        File.WriteAllText(Path.Combine(storageDir, "plan.md"), "# Plan v1 TAMPERED\nmodify src/other.txt\n");

        GovernanceGateException ex = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coordinator.StartImplementationAsync(planTask.Id, launchNewSession: false, CancellationToken.None));

        Assert.Equal("PLAN_MODIFIED", ex.Code);
        TaskItem reloaded = board.GetTaskDetail(planTask.Id)!.Task;
        Assert.True(string.IsNullOrWhiteSpace(reloaded.WorktreePath));
        Assert.Equal(Enum_TaskStatus.PlanReady, reloaded.Status);
    }

    [Fact]
    public async Task ScopeExpandAndUpdateBypassProtection_EnforcesRulesStrictly()
    {
        (_, TaskBoardService board, TaskGovernanceService gov, TaskExecutionCoordinator coordinator, GitWorkspaceManager gitManager) =
            await CreateRealGitHarnessAsync(allowSelfExpand: false);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "范围与扩权校验工单",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AllowedScopes = ["src/allowed.txt"],
            ExcludedScopes = ["src/forbidden.txt"],
            PublishImmediately = true
        });
        TaskItem claimed = board.TryClaimNextQueuedTask(_ => true)!;
        WorktreeLease lease = await gitManager.CreateTaskWorktreeAsync(claimed.Id, CancellationToken.None);
        board.BindExecutionContext(claimed.Id, "dev-sess", claimed.Title, lease.BranchName, lease.WorktreePath);
        board.BindWorktreeLocation(claimed.Id, lease.BranchName, lease.WorktreePath, lease.BaseCommitHash);

        // 旁路防护：进入 Running 后禁止通过 UpdateTask 修改 AllowedScopes 或删减 ExcludedScopes
        Assert.Throws<InvalidOperationException>(() => board.UpdateTask(claimed.Id, new UpdateTaskRequest
        {
            AllowedScopes = ["src/**"]
        }));
        Assert.Throws<InvalidOperationException>(() => board.UpdateTask(claimed.Id, new UpdateTaskRequest
        {
            ExcludedScopes = []
        }));

        // AllowAgentSelfExpandScope=false 时，request_expand 仅生成 Pending
        var (pending, autoApproved, _) = gov.RequestExpandScope(claimed.Id, ["src/extra.txt"], "需要顺带更新 extra");
        Assert.False(autoApproved);
        Assert.Equal(Enum_ScopeRevisionStatus.Pending, pending.Status);

        // 自批自身工单必须被拦截；未提供 approvalText 必须被拦截
        Assert.Throws<InvalidOperationException>(() => gov.ApproveExpandScope(
            claimed.Id,
            pendingRevisionId: pending.Id,
            approvalText: "self",
            approvedBy: "agent",
            approvalSource: "agent:mcp",
            callerFromTaskId: claimed.Id));
        Assert.Throws<InvalidOperationException>(() => gov.ApproveExpandScope(
            claimed.Id,
            pendingRevisionId: pending.Id,
            approvalText: null,
            approvedBy: "parent",
            approvalSource: "agent:parent_task:99",
            callerFromTaskId: 99));

        // 通过其他父工单或 UI 审批通过，累计范围生效
        var (approvedRev, addedPaths) = gov.ApproveExpandScope(
            claimed.Id,
            pendingRevisionId: pending.Id,
            approvalText: "父单已核准扩大到 src/extra.txt",
            approvedBy: "task:#99",
            approvalSource: "agent:parent_task:99",
            callerFromTaskId: 99);
        Assert.Equal(Enum_ScopeRevisionStatus.Approved, approvedRev.Status);
        Assert.Contains("src/extra.txt", addedPaths);
        Assert.Contains("src/allowed.txt", approvedRev.CumulativePaths);
        Assert.Contains("src/extra.txt", approvedRev.CumulativePaths);

        // Blacklist 不可申请扩大
        Assert.Throws<GovernanceGateException>(() =>
            gov.RequestExpandScope(claimed.Id, ["src/forbidden.txt"], "试图越权黑名单"));

        Assert.NotNull(coordinator);
    }

    [Fact]
    public async Task Gate2_ReviewPolicyAndStaleFingerprintAndHumanRoleClamping_Enforced()
    {
        (BoardProjectConfig config, TaskBoardService board, TaskGovernanceService gov, TaskExecutionCoordinator coordinator, GitWorkspaceManager gitManager) =
            await CreateRealGitHarnessAsync(reviewPolicy: Enum_ReviewPolicy.Agent);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "评审绑定门禁",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AutoMerge = false,
            AllowedScopes = ["src/a.txt"],
            PublishImmediately = true
        });
        TaskItem claimed = board.TryClaimNextQueuedTask(_ => true)!;
        WorktreeLease lease = await gitManager.CreateTaskWorktreeAsync(claimed.Id, CancellationToken.None);
        board.BindExecutionContext(claimed.Id, "dev-sess", claimed.Title, lease.BranchName, lease.WorktreePath);
        board.BindWorktreeLocation(claimed.Id, lease.BranchName, lease.WorktreePath, lease.BaseCommitHash);

        await WriteAndCommitAsync(lease.WorktreePath, "src/a.txt", "v1\n", "commit v1");

        // 1. 无评审不能交卷
        GovernanceGateException missingReviewEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coordinator.SubmitTaskDeliverableAsync(claimed.Id, "try submit", CancellationToken.None));
        Assert.Equal("REVIEW_REQUIRED", missingReviewEx.Code);

        // 2. 通过 MCP 工具 record_review 提交 Passed，强制钳制 reviewerRole = "agent"
        GitVcsWorkspaceProvider vcs = new(gitManager, config, _runner);
        BoardMcpToolDispatcher mcp = new(
            board,
            coordinator,
            new HarnessAdapterRegistry([]),
            new SessionWakeHub(new BoardChangeNotifier()),
            vcsProvider: vcs,
            governanceService: gov);

        string rpcJson = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new
            {
                name = "board_manage_governance",
                arguments = new
                {
                    taskId = claimed.Id,
                    action = "record_review",
                    verdict = "Passed",
                    reviewerRole = "user", // 恶意伪造 user，必须被服务端钳制为 agent
                    reviewer = "self-agent"
                }
            }
        });
        string? rpcResp = await mcp.HandleJsonRpcAsync(rpcJson, CancellationToken.None);
        Assert.NotNull(rpcResp);
        using JsonDocument respDoc = JsonDocument.Parse(rpcResp!);
        Assert.False(respDoc.RootElement.GetProperty("result").GetProperty("isError").GetBoolean());
        Assert.Equal("agent", gov.GetGovernanceDetail(claimed.Id).LatestReview!.ReviewerRole);

        // 3. 在评审通过后再次改代码，旧评审因指纹漂移失效（REVIEW_STALE）
        await WriteAndCommitAsync(lease.WorktreePath, "src/a.txt", "v2 after review\n", "commit v2");
        GovernanceGateException staleEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coordinator.SubmitTaskDeliverableAsync(claimed.Id, "submit stale", CancellationToken.None));
        Assert.Equal("REVIEW_STALE", staleEx.Code);

        // 4. 切换为 RequiredHuman 后，agent 评审不可放行，user 评审可放行
        config.ReviewPolicy = Enum_ReviewPolicy.RequiredHuman;
        string? rpcResp2 = await mcp.HandleJsonRpcAsync(rpcJson, CancellationToken.None);
        Assert.NotNull(rpcResp2);
        GovernanceGateException humanEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coordinator.SubmitTaskDeliverableAsync(claimed.Id, "submit agent review under RequiredHuman", CancellationToken.None));
        Assert.Equal("HUMAN_REVIEW_REQUIRED", humanEx.Code);

        string latestFp = (await vcs.CaptureCandidateAsync(board.GetTaskDetail(claimed.Id)!.Task, CancellationToken.None)).Fingerprint;
        gov.RecordReview(claimed.Id, Enum_ReviewVerdict.Passed, lease.BaseCommitHash, latestFp, null, null, "LGTM", null, "human-reviewer", reviewerRole: "user");

        TaskItem delivered = await coordinator.SubmitTaskDeliverableAsync(claimed.Id, "all good", CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Done, delivered.Status);
        Assert.True(gov.GetGovernanceDetail(claimed.Id).LatestDelivery?.ByteVerified);
    }

    [Fact]
    public async Task Gate3_GitCrlfWorkingTreeAndConcurrentRebase_VerifiesBytesAndDetectsPostSubmitTampering()
    {
        (BoardProjectConfig config, TaskBoardService board, TaskGovernanceService gov, TaskExecutionCoordinator coordinator, GitWorkspaceManager gitManager) =
            await CreateRealGitHarnessAsync();

        string mainRepo = config.RepositoryRoot;

        // 场景 A：CRLF 工作区文件 + 并发主干变基三方合并 -> 不误报，并记入 AutoMergedFiles
        await WriteAndCommitAsync(mainRepo, "src/shared.txt", "line-1\r\nline-2\r\nline-3\r\nline-4\r\n", "init shared crlf");
        await RequireGitAsync(["push", "origin", "main"], mainRepo);

        TaskItem taskA = board.CreateTask(new CreateTaskRequest
        {
            Title = "CRLF 并发变基字节校验",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AllowedScopes = ["src/shared.txt"],
            PublishImmediately = true
        });
        TaskItem claimedA = board.TryClaimNextQueuedTask(_ => true)!;
        WorktreeLease leaseA = await gitManager.CreateTaskWorktreeAsync(claimedA.Id, CancellationToken.None);
        board.BindExecutionContext(claimedA.Id, "sess-a", claimedA.Title, leaseA.BranchName, leaseA.WorktreePath);
        board.BindWorktreeLocation(claimedA.Id, leaseA.BranchName, leaseA.WorktreePath, leaseA.BaseCommitHash);

        // 在任务 worktree 修改末尾行（保留 CRLF）
        string sharedInWt = Path.Combine(leaseA.WorktreePath, "src", "shared.txt");
        await File.WriteAllBytesAsync(sharedInWt, Encoding.UTF8.GetBytes("line-1\r\nline-2\r\nline-3\r\nline-4-task\r\n"));
        await RequireGitAsync(["add", "-A"], leaseA.WorktreePath);
        await RequireGitAsync(["commit", "-m", "task edit bottom"], leaseA.WorktreePath);

        TaskItem submittedA = await coordinator.SubmitTaskDeliverableAsync(claimedA.Id, "submit crlf task", CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.MergeQueued, submittedA.Status);

        // 同时另一提交推进 main 修改第一行（同一文件无冲突三方合并）
        await WriteAndCommitAsync(mainRepo, "src/shared.txt", "line-1-upstream\r\nline-2\r\nline-3\r\nline-4\r\n", "upstream edit top");
        await RequireGitAsync(["push", "origin", "main"], mainRepo);

        await coordinator.ProcessMergeAsync(board.GetTaskDetail(claimedA.Id)!.Task, CancellationToken.None);
        TaskItem doneA = board.GetTaskDetail(claimedA.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Done, doneA.Status);

        TaskDeliveredChangeSet? deliveredA = gov.GetGovernanceDetail(claimedA.Id).LatestDelivery;
        Assert.NotNull(deliveredA);
        Assert.True(deliveredA!.ByteVerified);
        Assert.Contains("src/shared.txt", deliveredA.AutoMergedFiles);

        // 场景 B：交卷后在合并前偷改提交 -> 立即 DeliveryVerificationFailed 且不进 [Fix] 重试循环
        TaskItem taskB = board.CreateTask(new CreateTaskRequest
        {
            Title = "交卷后篡改提交拦截",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AllowedScopes = ["src/shared.txt"],
            PublishImmediately = true
        });
        TaskItem claimedB = board.TryClaimNextQueuedTask(_ => true)!;
        WorktreeLease leaseB = await gitManager.CreateTaskWorktreeAsync(claimedB.Id, CancellationToken.None);
        board.BindExecutionContext(claimedB.Id, "sess-b", claimedB.Title, leaseB.BranchName, leaseB.WorktreePath);
        board.BindWorktreeLocation(claimedB.Id, leaseB.BranchName, leaseB.WorktreePath, leaseB.BaseCommitHash);

        await WriteAndCommitAsync(leaseB.WorktreePath, "src/shared.txt", "legitimate-submit\r\n", "submit commit");
        await coordinator.SubmitTaskDeliverableAsync(claimedB.Id, "submit legit", CancellationToken.None);

        // 交卷后在原 worktree 追加偷改
        await WriteAndCommitAsync(leaseB.WorktreePath, "src/shared.txt", "sneaky-tamper-after-submit\r\n", "tamper commit");

        await coordinator.ProcessMergeAsync(board.GetTaskDetail(claimedB.Id)!.Task, CancellationToken.None);
        TaskDetailSnapshot detailB = board.GetTaskDetail(claimedB.Id)!;
        Assert.Equal(Enum_TaskStatus.Failed, detailB.Task.Status);
        Assert.DoesNotContain(detailB.Events, e => e.Kind == Enum_EventKind.MergeRetried);
        Assert.Single(detailB.Events, e => e.Kind == Enum_EventKind.DeliveryMismatch);
    }

    [Fact]
    public async Task Gate3_GitAttributesEolLfWithWorkingTreeCrlf_DoesNotFalseFailByteVerification()
    {
        (BoardProjectConfig config, TaskBoardService board, TaskGovernanceService gov, TaskExecutionCoordinator coordinator, GitWorkspaceManager gitManager) =
            await CreateRealGitHarnessAsync();

        string mainRepo = config.RepositoryRoot;
        await RequireGitAsync(["config", "core.autocrlf", "false"], mainRepo);
        await WriteAndCommitAsync(mainRepo, ".gitattributes", "*.cs text=auto eol=lf\n", "add gitattributes eol=lf");
        await RequireGitAsync(["push", "origin", "main"], mainRepo);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "验证 .gitattributes eol=lf 与工作树 CRLF 混入不误报",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AllowedScopes = ["src/**"],
            PublishImmediately = true
        });
        TaskItem claimed = board.TryClaimNextQueuedTask(_ => true)!;
        WorktreeLease lease = await gitManager.CreateTaskWorktreeAsync(claimed.Id, CancellationToken.None);
        board.BindExecutionContext(claimed.Id, "sess-eol", claimed.Title, lease.BranchName, lease.WorktreePath);
        board.BindWorktreeLocation(claimed.Id, lease.BranchName, lease.WorktreePath, lease.BaseCommitHash);

        // 模拟工作树磁盘文件中混入 1 个 \r\n（提交时 Git 按 eol=lf 规范化入库，但原工作树磁盘仍保留 \r\n）
        string csFile = Path.Combine(lease.WorktreePath, "src", "DefaultContentLoader.cs");
        Directory.CreateDirectory(Path.GetDirectoryName(csFile)!);
        await File.WriteAllBytesAsync(csFile, Encoding.UTF8.GetBytes("namespace Demo;\npublic sealed class Loader\r\n{\n}\n"));
        await RequireGitAsync(["add", "-A"], lease.WorktreePath);
        await RequireGitAsync(["commit", "-m", "add loader with mixed eol"], lease.WorktreePath);

        // 确认工作树磁盘仍含 \r，模拟 #401 现场
        byte[] diskBytes = await File.ReadAllBytesAsync(csFile);
        Assert.Contains((byte)'\r', diskBytes);

        TaskItem submitted = await coordinator.SubmitTaskDeliverableAsync(claimed.Id, "submit eol task", CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.MergeQueued, submitted.Status);

        await coordinator.ProcessMergeAsync(board.GetTaskDetail(claimed.Id)!.Task, CancellationToken.None);
        TaskItem done = board.GetTaskDetail(claimed.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Done, done.Status);

        TaskDeliveredChangeSet? delivered = gov.GetGovernanceDetail(claimed.Id).LatestDelivery;
        Assert.NotNull(delivered);
        Assert.True(delivered!.ByteVerified);
    }

    private async Task<(
        BoardProjectConfig Config,
        TaskBoardService Board,
        TaskGovernanceService Governance,
        TaskExecutionCoordinator Coordinator,
        GitWorkspaceManager GitManager)> CreateRealGitHarnessAsync(
        bool allowSelfExpand = false,
        Enum_ReviewPolicy reviewPolicy = Enum_ReviewPolicy.None)
    {
        string bareDir = Path.Combine(_rootDir, "remote.git");
        string repoDir = Path.Combine(_rootDir, "repo");
        string wtRoot = Path.Combine(_rootDir, "wt");
        string dataDir = Path.Combine(_rootDir, "data");
        Directory.CreateDirectory(dataDir);

        await RequireGitAsync(["init", "--bare", "--initial-branch=main", bareDir], _rootDir);
        await RequireGitAsync(["init", "--initial-branch=main"], CreateDir(repoDir));
        await RequireGitAsync(["config", "user.name", "Test User"], repoDir);
        await RequireGitAsync(["config", "user.email", "test@local"], repoDir);
        await RequireGitAsync(["config", "core.autocrlf", "false"], repoDir);
        await RequireGitAsync(["remote", "add", "origin", bareDir], repoDir);

        await WriteAndCommitAsync(repoDir, "src/allowed.txt", "init-allowed\n", "init repo");
        await WriteAndCommitAsync(repoDir, "src/extra.txt", "init-extra\n", "add extra");
        await WriteAndCommitAsync(repoDir, "src/a.txt", "init-a\n", "add a");
        await WriteAndCommitAsync(repoDir, "src/forbidden.txt", "secret\n", "add forbidden");
        await RequireGitAsync(["push", "-u", "origin", "main"], repoDir);

        BoardProjectConfig config = new()
        {
            RepositoryName = "GovTestRepo",
            RepositoryRoot = repoDir,
            BaseBranch = "main",
            RemoteName = "origin",
            AutoPush = true,
            WorktreeRoot = wtRoot,
            DataDirectory = dataDir,
            RequireTestBeforeSubmit = false,
            VcsKind = Enum_VcsKind.Git,
            AllowAgentSelfExpandScope = allowSelfExpand,
            ReviewPolicy = reviewPolicy,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared
        };

        string dbPath = config.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService attSvc = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, config, notifier);
        TaskStorageService storageSvc = new(taskRepo, config, notifier, attSvc);
        TaskMessageService msgSvc = new(taskRepo, new SqliteTaskMessageRepository(dbPath), notifier);
        TaskGovernanceService govSvc = new(taskRepo, govRepo, config, storageSvc, notifier, msgSvc);
        TaskBoardService board = new(taskRepo, config, notifier, messageService: msgSvc, attachmentService: attSvc, storageService: storageSvc, governanceService: govSvc);
        GitWorkspaceManager gitManager = new(config, _runner, boardService: board);
        GitVcsWorkspaceProvider vcs = new(gitManager, config, _runner);
        TaskExecutionCoordinator coordinator = new(
            board,
            gitManager,
            new HarnessAdapterRegistry([]),
            new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            messageService: msgSvc,
            vcsProvider: vcs,
            governanceService: govSvc,
            processRunner: _runner);

        return (config, board, govSvc, coordinator, gitManager);
    }

    private static string CreateDir(string dir)
    {
        Directory.CreateDirectory(dir);
        return dir;
    }

    private async Task WriteAndCommitAsync(string dir, string relPath, string content, string msg)
    {
        string full = Path.Combine(dir, relPath.Replace('/', Path.DirectorySeparatorChar));
        Directory.CreateDirectory(Path.GetDirectoryName(full)!);
        await File.WriteAllBytesAsync(full, Encoding.UTF8.GetBytes(content));
        await RequireGitAsync(["add", "-A"], dir);
        await RequireGitAsync(["commit", "-m", msg], dir);
    }

    private async Task RequireGitAsync(IReadOnlyList<string> args, string workingDir)
    {
        CommandExecutionResult res = await _runner.RunAsync("git", args, workingDir, TimeSpan.FromSeconds(30), CancellationToken.None);
        Assert.True(res.Succeeded, $"git {string.Join(' ', args)} failed: {res.CombinedOutput}");
    }
}
