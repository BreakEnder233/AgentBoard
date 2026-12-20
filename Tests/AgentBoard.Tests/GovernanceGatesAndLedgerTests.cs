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

        GitVcsWorkspaceProvider vcs = new(gitManager, config, _runner);
        string v1Fp = (await vcs.CaptureCandidateAsync(board.GetTaskDetail(claimed.Id)!.Task, CancellationToken.None)).Fingerprint;

        // 1. ValidateReviewForSubmit 在无评审时仍严格拦截（REVIEW_REQUIRED）；且当前指纹存在 NeedsChanges 评审时交卷必须拦截（REVIEW_NOT_PASSED）
        GovernanceGateException missingReviewEx = Assert.Throws<GovernanceGateException>(() =>
            gov.ValidateReviewForSubmit(board.GetTaskDetail(claimed.Id)!.Task, v1Fp));
        Assert.Equal("REVIEW_REQUIRED", missingReviewEx.Code);

        gov.RecordReview(claimed.Id, Enum_ReviewVerdict.NeedsChanges, lease.BaseCommitHash, v1Fp, null, null, "need fix", ["missing check"], "reviewer-a", reviewerRole: "agent");
        GovernanceGateException blockedByNeedsChangesEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coordinator.SubmitTaskDeliverableAsync(claimed.Id, "try submit with NeedsChanges", CancellationToken.None));
        Assert.Equal("REVIEW_NOT_PASSED", blockedByNeedsChangesEx.Code);

        // 2. 通过 MCP 工具 record_review 提交 Passed，强制钳制 reviewerRole = "agent"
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

        // 3. 在评审通过后再次改代码，ValidateReviewForSubmit 严格拦截旧评审指纹漂移（REVIEW_STALE）
        await WriteAndCommitAsync(lease.WorktreePath, "src/a.txt", "v2 after review\n", "commit v2");
        string v2Fp = (await vcs.CaptureCandidateAsync(board.GetTaskDetail(claimed.Id)!.Task, CancellationToken.None)).Fingerprint;
        GovernanceGateException staleEx = Assert.Throws<GovernanceGateException>(() =>
            gov.ValidateReviewForSubmit(board.GetTaskDetail(claimed.Id)!.Task, v2Fp));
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

    // 行为: 父单验收前必须经独立子代理多轮循环审计直到共识，不可复用历史审查者，新改动使旧审计失效且满足Agent评审策略
    [Fact]
    public async Task ParentAuditRound_BlocksClosureUntilConsensus_RejectsReusedAuditor_InvalidatesOnChanges_AndWorksWithMcpAndAgentReview()
    {
        (BoardProjectConfig config, TaskBoardService board, TaskGovernanceService gov, TaskExecutionCoordinator coordinator, GitWorkspaceManager gitManager) =
            await CreateRealGitHarnessAsync(reviewPolicy: Enum_ReviewPolicy.Agent, requireParentAuditRound: true);
        Assert.True(config.RequireParentAuditRound);

        BoardMcpToolDispatcher mcp = CreateMcpDispatcher(config, board, gov, coordinator, gitManager, out TaskReportExportService reportExport, out ProgressSummaryService progressSvc);

        // 1. 创建统筹父单（PlanOnly）与子单 1
        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "统筹父单-独立审计闭环",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AutoMerge = false,
            PublishImmediately = false
        });
        TaskItem child1 = board.CreateTask(new CreateTaskRequest
        {
            Title = "子单1-实现核心逻辑",
            ParentTaskId = parent.Id,
            AllowedScopes = ["src/**"],
            PublishImmediately = true
        });
        board.UpdateTask(parent.Id, new UpdateTaskRequest { DependencyIds = [child1.Id] });
        board.PublishTask(parent.Id);

        // 调度并完成子单 1
        TaskItem claimedChild1 = board.TryClaimNextQueuedTask(t => t.Id == child1.Id)!;
        WorktreeLease child1Lease = await gitManager.CreateTaskWorktreeAsync(claimedChild1.Id, CancellationToken.None);
        board.BindExecutionContext(claimedChild1.Id, "child1-sess", claimedChild1.Title, child1Lease.BranchName, child1Lease.WorktreePath);
        board.BindWorktreeLocation(claimedChild1.Id, child1Lease.BranchName, child1Lease.WorktreePath, child1Lease.BaseCommitHash);
        await WriteAndCommitAsync(child1Lease.WorktreePath, "src/a.txt", "child1-change\n", "child1 change");
        string child1Fp = (await new GitVcsWorkspaceProvider(gitManager, config, _runner).CaptureCandidateAsync(board.GetTaskDetail(claimedChild1.Id)!.Task, CancellationToken.None)).Fingerprint;
        gov.RecordReview(claimedChild1.Id, Enum_ReviewVerdict.Passed, child1Lease.BaseCommitHash, child1Fp, null, null, "LGTM", null, "reviewer-1", "agent");
        await coordinator.SubmitTaskDeliverableAsync(claimedChild1.Id, "子单1提交", CancellationToken.None);
        await coordinator.ProcessMergeAsync(board.GetTaskDetail(claimedChild1.Id)!.Task, CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Done, board.GetTaskDetail(child1.Id)!.Task.Status);

        // 父单解锁并进入 Running（模拟收尾会话）
        TaskItem claimedParent = board.TryClaimNextQueuedTask(t => t.Id == parent.Id)!;
        board.BindExecutionContext(parent.Id, "parent-wrapup-sess", $"[#{parent.Id}][收尾] {parent.Title}", null, null);
        Assert.Contains("审计", progressSvc.BuildProgress(parent.Id).NextAction);

        // 2. 未做独立审计直接调用 board_complete_task 必须被拦截（PARENT_AUDIT_REQUIRED）
        JsonElement blockedErr = await CallMcpExpectErrorAsync(mcp, "board_complete_task", new
        {
            taskId = parent.Id,
            summary = "试图跳过独立审计收尾"
        });
        string blockedText = blockedErr.GetProperty("content")[0].GetProperty("text").GetString()!;
        using (JsonDocument blockedPayload = JsonDocument.Parse(blockedText))
        {
            Assert.Contains("独立子代理审查", blockedPayload.RootElement.GetProperty("error").GetString()!);
        }
        GovernanceGateException reqEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coordinator.CompleteTaskManuallyAsync(parent.Id, null, "试图直接完成", false, CancellationToken.None));
        Assert.Equal("PARENT_AUDIT_REQUIRED", reqEx.Code);

        // 3. 第 1 轮独立审计发现技术债与边界问题（NeedsChanges）
        JsonElement round1Res = await CallMcpToolAsync(mcp, "board_manage_governance", new
        {
            taskId = parent.Id,
            action = "record_parent_audit",
            verdict = "NeedsChanges",
            auditorId = "auditor-r1",
            findings = new[] { "存在重复逻辑", "跨层边界需清理" },
            summary = "第1轮发现技术债与边界问题",
            reportContent = "# 第1轮独立审计\n- 存在重复逻辑\n- 跨层边界需清理\n"
        });
        Assert.Equal(1, round1Res.GetProperty("roundNumber").GetInt32());
        Assert.False(round1Res.GetProperty("consensusReached").GetBoolean());
        Assert.Contains(board.GetTaskDetail(parent.Id)!.Events, e => e.Kind == Enum_EventKind.ParentAuditRecorded);
        Assert.Equal("audit-round-1.md", board.GetTaskDetail(parent.Id)!.Governance!.LatestParentAuditReportPath);

        // 第 1 轮为 NeedsChanges，仍禁止关单（PARENT_AUDIT_NOT_PASSED）
        GovernanceGateException notPassedEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coordinator.CompleteTaskManuallyAsync(parent.Id, null, "未复审强关", false, CancellationToken.None));
        Assert.Equal("PARENT_AUDIT_NOT_PASSED", notPassedEx.Code);

        // 4. 严禁复用历史审查子代理 ID（PARENT_AUDIT_AUDITOR_REUSED）
        GovernanceGateException reuseEx = Assert.Throws<GovernanceGateException>(() =>
            gov.RecordParentAuditRound(
                board.GetTaskDetail(parent.Id)!.Task,
                board.GetTaskDetail(parent.Id)!.Subtasks,
                Enum_ReviewVerdict.Passed,
                auditorId: "auditor-r1",
                summary: "企图复用旧子代理通过"));
        Assert.Equal("PARENT_AUDIT_AUDITOR_REUSED", reuseEx.Code);

        // 5. 路径 A：父单派发修复子单完成整改并合入
        TaskItem fixChild = board.CreateTask(new CreateTaskRequest
        {
            Title = "子单2-清理技术债与边界",
            ParentTaskId = parent.Id,
            AllowedScopes = ["src/**"],
            PublishImmediately = true
        });
        TaskItem claimedFix = board.TryClaimNextQueuedTask(t => t.Id == fixChild.Id)!;
        WorktreeLease fixLease = await gitManager.CreateTaskWorktreeAsync(claimedFix.Id, CancellationToken.None);
        board.BindExecutionContext(claimedFix.Id, "fix-sess", claimedFix.Title, fixLease.BranchName, fixLease.WorktreePath);
        board.BindWorktreeLocation(claimedFix.Id, fixLease.BranchName, fixLease.WorktreePath, fixLease.BaseCommitHash);
        await WriteAndCommitAsync(fixLease.WorktreePath, "src/a.txt", "clean-boundary-v2\n", "clean boundary");
        string fixFp = (await new GitVcsWorkspaceProvider(gitManager, config, _runner).CaptureCandidateAsync(board.GetTaskDetail(claimedFix.Id)!.Task, CancellationToken.None)).Fingerprint;
        gov.RecordReview(claimedFix.Id, Enum_ReviewVerdict.Passed, fixLease.BaseCommitHash, fixFp, null, null, "LGTM", null, "reviewer-2", "agent");
        await coordinator.SubmitTaskDeliverableAsync(claimedFix.Id, "清理完成", CancellationToken.None);
        await coordinator.ProcessMergeAsync(board.GetTaskDetail(claimedFix.Id)!.Task, CancellationToken.None);

        // 6. 派第 2 个全新独立子代理审查，双方达成共识 Passed
        JsonElement round2Res = await CallMcpToolAsync(mcp, "board_manage_governance", new
        {
            taskId = parent.Id,
            action = "record_parent_audit",
            verdict = "Passed",
            auditorId = "auditor-r2",
            summary = "第2轮独立审查确认技术债与边界已清理，达成共识",
            reportContent = "# 第2轮独立审计\n结论：Passed\n"
        });
        Assert.Equal(2, round2Res.GetProperty("roundNumber").GetInt32());
        Assert.True(round2Res.GetProperty("consensusReached").GetBoolean());
        Assert.True(gov.GetGovernanceDetail(parent.Id).ParentAuditSatisfied);

        // 验证导出报告包含父单独立审计轮次记录章节
        var (reportFile, _) = reportExport.ExportReport(parent.Id);
        (_, string reportText, _, _, _) = board.Storage.ReadTextDocument(parent.Id, reportFile.RelativePath);
        Assert.Contains("## 父单独立审计轮次记录", reportText);
        Assert.Contains("auditor-r1", reportText);
        Assert.Contains("auditor-r2", reportText);

        // 7. 路径 B：父单开启工作区做收尾修改（新工作区会使第 2 轮共识失效 -> PARENT_AUDIT_STALE）
        board.UpdateTask(parent.Id, new UpdateTaskRequest { AutoMerge = true });
        await coordinator.StartImplementationAsync(parent.Id, launchNewSession: false, CancellationToken.None);
        TaskItem parentInWt = board.GetTaskDetail(parent.Id)!.Task;
        Assert.False(string.IsNullOrWhiteSpace(parentInWt.WorktreePath));
        await WriteAndCommitAsync(parentInWt.WorktreePath!, "src/allowed.txt", "parent-polish\n", "parent polish");

        GovernanceGateException staleEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coordinator.SubmitTaskDeliverableAsync(parent.Id, "未复审工作区新改动", CancellationToken.None));
        Assert.Equal("PARENT_AUDIT_STALE", staleEx.Code);

        // 8. 派第 3 个全新独立子代理对父单工作区新改动审查通过 -> 直接放行 submit_for_merge（且 ReviewPolicy=Agent 无需重复调 record_review）
        JsonElement round3Res = await CallMcpToolAsync(mcp, "board_manage_governance", new
        {
            taskId = parent.Id,
            action = "record_parent_audit",
            verdict = "Passed",
            auditorId = "auditor-r3",
            summary = "第3轮审查父单工作区收尾改动通过"
        });
        Assert.Equal(3, round3Res.GetProperty("roundNumber").GetInt32());
        Assert.True(round3Res.GetProperty("consensusReached").GetBoolean());

        JsonElement submitRes = await CallMcpToolAsync(mcp, "board_submit_for_merge", new
        {
            taskId = parent.Id,
            summary = "独立审计全部通过并提交合并"
        });
        Assert.Equal("MergeQueued", submitRes.GetProperty("status").GetString());
        await coordinator.ProcessMergeAsync(board.GetTaskDetail(parent.Id)!.Task, CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Done, board.GetTaskDetail(parent.Id)!.Task.Status);

        // 9. 验证无工作区父单在第 2 轮（无后续改动）后可直接 board_complete_task 完成收尾
        TaskItem parentSimple = board.CreateTask(new CreateTaskRequest
        {
            Title = "统筹父单-无工作区直接收尾",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AutoMerge = false,
            PublishImmediately = false
        });
        TaskItem subSimple = board.CreateTask(new CreateTaskRequest
        {
            Title = "子单A",
            ParentTaskId = parentSimple.Id,
            PublishImmediately = true
        });
        board.UpdateTask(parentSimple.Id, new UpdateTaskRequest { DependencyIds = [subSimple.Id] });
        board.PublishTask(parentSimple.Id);
        board.TryClaimNextQueuedTask(t => t.Id == subSimple.Id);
        board.MarkCompletedManually(subSimple.Id, "subhash-a", "子单A已完成");

        board.TryClaimNextQueuedTask(t => t.Id == parentSimple.Id);
        await CallMcpToolAsync(mcp, "board_manage_governance", new
        {
            taskId = parentSimple.Id,
            action = "record_parent_audit",
            verdict = "Passed",
            auditorId = "auditor-simple-1",
            summary = "无额外修改，共识通过"
        });
        JsonElement completeRes = await CallMcpToolAsync(mcp, "board_complete_task", new
        {
            taskId = parentSimple.Id,
            summary = "审计通过后正式收尾"
        });
        Assert.Equal("Done", completeRes.GetProperty("status").GetString());
    }

    // 行为: 关闭仓库RequireParentAuditRound开关、无子单或仅含已取消子单的工单不受父单独立审计门禁拦截
    [Fact]
    public async Task ParentAuditRound_DisabledInRepo_OrNoEffectiveSubtasks_DoesNotBlockClosure()
    {
        // 1. 仓库关闭 RequireParentAuditRound 时，带已完成子单的父单可直接完成
        (BoardProjectConfig cfgOff, TaskBoardService boardOff, _, TaskExecutionCoordinator coordOff, _) =
            await CreateRealGitHarnessAsync(requireParentAuditRound: false, subDir: "repo-off");
        Assert.False(cfgOff.RequireParentAuditRound);

        TaskItem parentOff = boardOff.CreateTask(new CreateTaskRequest { Title = "关闭审计的父单", ExecutionMode = Enum_ExecutionMode.PlanOnly, PublishImmediately = false });
        TaskItem subOff = boardOff.CreateTask(new CreateTaskRequest { Title = "子单", ParentTaskId = parentOff.Id, PublishImmediately = true });
        boardOff.UpdateTask(parentOff.Id, new UpdateTaskRequest { DependencyIds = [subOff.Id] });
        boardOff.PublishTask(parentOff.Id);
        boardOff.TryClaimNextQueuedTask(t => t.Id == subOff.Id);
        boardOff.MarkCompletedManually(subOff.Id, "sub-done", "完成");
        boardOff.TryClaimNextQueuedTask(t => t.Id == parentOff.Id);

        TaskItem doneParentOff = await coordOff.CompleteTaskManuallyAsync(parentOff.Id, null, "免审计收尾", false, CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Done, doneParentOff.Status);

        // 2. 开启 RequireParentAuditRound 时，无子单与仅有已取消子单的工单同样不被拦截
        (BoardProjectConfig cfgOn, TaskBoardService boardOn, _, TaskExecutionCoordinator coordOn, _) =
            await CreateRealGitHarnessAsync(requireParentAuditRound: true, subDir: "repo-on");
        Assert.True(cfgOn.RequireParentAuditRound);

        TaskItem solo = boardOn.CreateTask(new CreateTaskRequest { Title = "普通单", ExecutionMode = Enum_ExecutionMode.PlanOnly, PublishImmediately = true });
        boardOn.TryClaimNextQueuedTask(t => t.Id == solo.Id);
        TaskItem doneSolo = await coordOn.CompleteTaskManuallyAsync(solo.Id, null, "完成", false, CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Done, doneSolo.Status);

        TaskItem cancelledOnlyParent = boardOn.CreateTask(new CreateTaskRequest { Title = "仅取消子单的父单", ExecutionMode = Enum_ExecutionMode.PlanOnly, PublishImmediately = true });
        TaskItem cancelledSub = boardOn.CreateTask(new CreateTaskRequest { Title = "被取消子单", ParentTaskId = cancelledOnlyParent.Id, PublishImmediately = true });
        boardOn.CancelTask(cancelledSub.Id, Enum_CancelCascadePolicy.DetachDependents, "作废");
        boardOn.TryClaimNextQueuedTask(t => t.Id == cancelledOnlyParent.Id);
        TaskItem doneParentCancelledSub = await coordOn.CompleteTaskManuallyAsync(cancelledOnlyParent.Id, null, "完成", false, CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Done, doneParentCancelledSub.Status);
    }

    private BoardMcpToolDispatcher CreateMcpDispatcher(
        BoardProjectConfig config,
        TaskBoardService board,
        TaskGovernanceService gov,
        TaskExecutionCoordinator coordinator,
        GitWorkspaceManager gitManager,
        out TaskReportExportService reportExportService,
        out ProgressSummaryService progressSummaryService)
    {
        SqliteTaskRepository taskRepo = new(config.ResolveDatabasePath());
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        reportExportService = new TaskReportExportService(taskRepo, gov, board.Storage);
        progressSummaryService = new ProgressSummaryService(taskRepo, govRepo, gov);
        GitVcsWorkspaceProvider vcs = new(gitManager, config, _runner);
        return new BoardMcpToolDispatcher(
            board,
            coordinator,
            new HarnessAdapterRegistry([]),
            new SessionWakeHub(new BoardChangeNotifier()),
            vcsProvider: vcs,
            governanceService: gov,
            progressService: progressSummaryService,
            reportExportService: reportExportService);
    }

    private static async Task<JsonElement> CallMcpToolAsync(BoardMcpToolDispatcher mcp, string toolName, object arguments)
    {
        string? raw = await mcp.HandleJsonRpcAsync(JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new { name = toolName, arguments }
        }), CancellationToken.None);
        Assert.NotNull(raw);
        using JsonDocument doc = JsonDocument.Parse(raw!);
        JsonElement result = doc.RootElement.GetProperty("result");
        Assert.False(result.GetProperty("isError").GetBoolean(), result.GetProperty("content")[0].GetProperty("text").GetString());
        return result.GetProperty("structuredContent").Clone();
    }

    private static async Task<JsonElement> CallMcpExpectErrorAsync(BoardMcpToolDispatcher mcp, string toolName, object arguments)
    {
        string? raw = await mcp.HandleJsonRpcAsync(JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new { name = toolName, arguments }
        }), CancellationToken.None);
        Assert.NotNull(raw);
        using JsonDocument doc = JsonDocument.Parse(raw!);
        JsonElement result = doc.RootElement.GetProperty("result");
        Assert.True(result.GetProperty("isError").GetBoolean());
        return result.Clone();
    }

    private async Task<(
        BoardProjectConfig Config,
        TaskBoardService Board,
        TaskGovernanceService Governance,
        TaskExecutionCoordinator Coordinator,
        GitWorkspaceManager GitManager)> CreateRealGitHarnessAsync(
        bool allowSelfExpand = false,
        Enum_ReviewPolicy reviewPolicy = Enum_ReviewPolicy.None,
        bool requireParentAuditRound = true,
        string? subDir = null)
    {
        string baseRoot = string.IsNullOrWhiteSpace(subDir) ? _rootDir : CreateDir(Path.Combine(_rootDir, subDir));
        string bareDir = Path.Combine(baseRoot, "remote.git");
        string repoDir = Path.Combine(baseRoot, "repo");
        string wtRoot = Path.Combine(baseRoot, "wt");
        string dataDir = Path.Combine(baseRoot, "data");
        Directory.CreateDirectory(dataDir);

        await RequireGitAsync(["init", "--bare", "--initial-branch=main", bareDir], baseRoot);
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
            RequireParentAuditRound = requireParentAuditRound,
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
