using System.Text;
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
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class VisualAndReviewAntiRubberStampTests : IDisposable
{
    private readonly string _tempRoot = Path.Combine(
        Path.GetTempPath(),
        $"agentboard-visual-review-{Guid.NewGuid():N}");

    private readonly ProcessRunner _processRunner = new();

    public VisualAndReviewAntiRubberStampTests()
    {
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
            // 忽略测试临时目录清理异常。
        }
    }

    // 行为: AgentBoard/内联自检落盘self-review-summary.md并标注非独立审查，且AllowInlineSelfReviewOnSubmit=false时严禁自动盖章放行
    [Fact]
    public async Task InlineSelfReview_IsHonestlyLabeled_AndCanBeDisabledByConfig()
    {
        string repoDir = Path.Combine(_tempRoot, "inline-honesty-repo");
        string dataDir = Path.Combine(_tempRoot, "inline-honesty-data");
        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        File.WriteAllText(Path.Combine(repoDir, "src", "app.txt"), "v0\n", Encoding.UTF8);

        BoardProjectConfig config = new()
        {
            RepositoryId = "repo-inline-honesty",
            RepositoryName = "InlineHonestyRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = Path.Combine(_tempRoot, "wt-inline-honesty"),
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            ReviewPolicy = Enum_ReviewPolicy.Agent,
            AllowInlineSelfReviewOnSubmit = true,
            EnableAsyncSubmitVerification = false
        };

        var stack = BuildDirectoryStack(config);

        // 1) AllowInlineSelfReviewOnSubmit=true：写入 self-review-summary.md（而非伪装 review-report.md），且治理摘要明确标注非独立审查
        TaskItem t1 = stack.Board.CreateTask(new CreateTaskRequest
        {
            Title = "内联自检诚实标注单",
            AutoMerge = false,
            AllowedScopes = ["src/**"],
            PublishImmediately = true
        });
        TaskItem claimed1 = stack.Board.TryClaimNextQueuedTask(x => x.Id == t1.Id)!;
        VcsWorkspaceLease lease1 = await stack.Vcs.IsolateAsync(claimed1, CancellationToken.None);
        stack.Board.BindExecutionContext(claimed1.Id, "sess-1", claimed1.Title, lease1.BranchName, lease1.WorkspacePath);
        stack.Board.BindWorktreeLocation(claimed1.Id, lease1.BranchName, lease1.WorkspacePath, lease1.BaselineId);
        File.WriteAllText(Path.Combine(lease1.WorkspacePath, "src", "app.txt"), "v1\n", Encoding.UTF8);

        await stack.Coordinator.SubmitTaskDeliverableAsync(claimed1.Id, "仅提交了一行交卷摘要", CancellationToken.None);

        TaskReviewRecord? latest1 = stack.Governance.GetGovernanceDetail(claimed1.Id).LatestReview;
        Assert.NotNull(latest1);
        Assert.Equal("self-review-summary.md", latest1!.ReportPath);
        Assert.Equal("agent-submit-inline", latest1.Reviewer);
        Assert.Equal("agent", latest1.ReviewerRole);

        (_, string reportText, _, _, _) = stack.Storage.ReadTextDocument(claimed1.Id, "self-review-summary.md");
        Assert.Contains("交卷内联自检声明（非独立审查）", reportText);
        Assert.Contains("回退复用交卷摘要", reportText);
        Assert.Contains("仅提交了一行交卷摘要", reportText);

        TaskGovernanceSummary summary1 = stack.Governance.BuildCompactSummary(stack.Board.GetTaskDetail(claimed1.Id)!.Task);
        Assert.Equal(Enum_ReviewVerdict.Passed, summary1.LatestReviewVerdict);
        Assert.False(summary1.LatestReviewIsIndependent);
        Assert.Equal("agent-submit-inline", summary1.LatestReviewReviewer);
        Assert.Equal("agent", summary1.LatestReviewReviewerRole);
        Assert.Equal("self-review-summary.md", summary1.LatestReviewReportPath);

        // 2) AllowInlineSelfReviewOnSubmit=false：禁止自动自检放行，直接抛出 REVIEW_REQUIRED
        config.AllowInlineSelfReviewOnSubmit = false;
        TaskItem t2 = stack.Board.CreateTask(new CreateTaskRequest
        {
            Title = "禁自审拦截单",
            AutoMerge = false,
            AllowedScopes = ["src/**"],
            PublishImmediately = true
        });
        TaskItem claimed2 = stack.Board.TryClaimNextQueuedTask(x => x.Id == t2.Id)!;
        VcsWorkspaceLease lease2 = await stack.Vcs.IsolateAsync(claimed2, CancellationToken.None);
        stack.Board.BindExecutionContext(claimed2.Id, "sess-2", claimed2.Title, lease2.BranchName, lease2.WorkspacePath);
        stack.Board.BindWorktreeLocation(claimed2.Id, lease2.BranchName, lease2.WorkspacePath, lease2.BaselineId);
        File.WriteAllText(Path.Combine(lease2.WorkspacePath, "src", "app.txt"), "v2\n", Encoding.UTF8);

        GovernanceGateException ex = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            stack.Coordinator.SubmitTaskDeliverableAsync(claimed2.Id, "尝试自审放行", CancellationToken.None));
        Assert.Equal("REVIEW_REQUIRED", ex.Code);
    }

    // 行为: AgentBoard/同步测试模式下开启IndependentDiffReview+AutoMerge=true不死锁REVIEW_REQUIRED，合入管线自动执行只读独立审查并满足WorkflowPolicy终验（覆盖Git与Directory）
    [Fact]
    public async Task SyncSubmitWithIndependentDiffReview_WorksInGitAndDirectory_WithoutAsyncSubmitMode()
    {
        // A) Git Worktree 模式 + WorkflowPolicies + RequireTestBeforeSubmit=true + EnableAsyncSubmitVerification=false
        string remoteDir = Path.Combine(_tempRoot, "sync-ind-remote.git");
        string mainRepo = Path.Combine(_tempRoot, "sync-ind-main");
        string wtRoot = Path.Combine(_tempRoot, "sync-ind-wt");
        string dataDir = Path.Combine(_tempRoot, "sync-ind-data");
        await TestGitHelper.InitBareRepoAsync(_processRunner, remoteDir);
        await TestGitHelper.InitRepoAsync(_processRunner, mainRepo);
        Directory.CreateDirectory(Path.Combine(mainRepo, "src"));
        File.WriteAllText(Path.Combine(mainRepo, "src", "core.txt"), "base\n", Encoding.UTF8);
        await TestGitHelper.CommitAllAsync(_processRunner, mainRepo, "init");
        await TestGitHelper.RunGitOrThrowAsync(_processRunner, mainRepo, ["remote", "add", "origin", remoteDir]);
        await TestGitHelper.RunGitOrThrowAsync(_processRunner, mainRepo, ["push", "-u", "origin", "main"]);

        BoardProjectConfig gitCfg = new()
        {
            RepositoryId = "repo-sync-ind-git",
            RepositoryName = "SyncIndGitRepo",
            RepositoryRoot = mainRepo,
            WorktreeRoot = wtRoot,
            DataDirectory = dataDir,
            BaseBranch = "main",
            RemoteName = "origin",
            DefaultAdapter = "stub-reviewer",
            RequireTestBeforeSubmit = true,
            EnableAsyncSubmitVerification = false,
            AllowInlineSelfReviewOnSubmit = false,
            ReviewPolicy = Enum_ReviewPolicy.Agent,
            VerifyCommands = ["git --version"],
            AutoPush = true,
            IndependentDiffReview = new IndependentDiffReviewConfig
            {
                Enabled = true,
                AdapterName = "stub-reviewer",
                Model = "pro",
                PollIntervalMs = 20,
                TimeoutSeconds = 10
            },
            WorkflowPolicies =
            [
                new WorkflowPolicyRule
                {
                    Id = "core-require-ind-review",
                    Enabled = true,
                    Match = new WorkflowPolicyMatch { PathGlobs = ["src/**"] },
                    RequireCapabilities = [WorkflowPolicyCapabilities.CodeVerify, WorkflowPolicyCapabilities.IndependentReview],
                    ForbidSkipPreset = true
                }
            ]
        };

        StubAuditAdapter reviewer = new("stub-reviewer");
        string dbPath = gitCfg.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, gitCfg, notifier);
        TaskStorageService storage = new(taskRepo, gitCfg, notifier, att);
        TaskGovernanceService gov = new(taskRepo, govRepo, gitCfg, storage, notifier);
        TaskBoardService board = new(taskRepo, gitCfg, notifier, attachmentService: att, storageService: storage, governanceService: gov);
        GitWorkspaceManager git = new(gitCfg, _processRunner, boardService: board);
        GitVcsWorkspaceProvider vcs = new(git, gitCfg, _processRunner);
        HarnessAdapterRegistry registry = new([reviewer]);
        TestExecutionQueueService testQueue = new(board, _processRunner, notifier, NullLogger<TestExecutionQueueService>.Instance);
        TaskDeliveryGateService gateService = new(board, vcs, gov, testQueue, storage);
        IndependentDiffReviewService diffReviewService = new(board, registry, vcs, _processRunner, gov);
        TaskExecutionCoordinator coordinator = new(
            board, git, registry, new SessionWakeHub(notifier), NullLogger<TaskExecutionCoordinator>.Instance,
            vcsProvider: vcs, governanceService: gov, processRunner: _processRunner,
            deliveryGateService: gateService, independentDiffReviewService: diffReviewService);

        TaskItem t1 = board.CreateTask(new CreateTaskRequest
        {
            Title = "同步测+合入独立审Git单",
            AutoMerge = true,
            AllowedScopes = ["src/**"],
            PublishImmediately = true
        });
        TaskItem c1 = board.TryClaimNextQueuedTask(x => x.Id == t1.Id)!;
        WorktreeLease l1 = await git.CreateTaskWorktreeAsync(c1.Id, CancellationToken.None);
        board.BindExecutionContext(c1.Id, "dev-1", c1.Title, l1.BranchName, l1.WorktreePath);
        board.BindWorktreeLocation(c1.Id, l1.BranchName, l1.WorktreePath, l1.BaseCommitHash);
        File.WriteAllText(Path.Combine(l1.WorktreePath, "src", "core.txt"), "updated-v1\n", Encoding.UTF8);
        await TestGitHelper.CommitAllAsync(_processRunner, l1.WorktreePath, "feat: update core");

        // 1) 未跑托管测试前交卷，仍被 TEST_VERIFICATION_REQUIRED 拦截
        GovernanceGateException testReqEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coordinator.SubmitTaskDeliverableAsync(c1.Id, "未测提交", CancellationToken.None));
        Assert.Equal("TEST_VERIFICATION_REQUIRED", testReqEx.Code);

        // 2) 跑完托管测试后交卷：不再被 REVIEW_REQUIRED 死锁，进入 MergeQueued
        TestRunRecord queued1 = await testQueue.EnqueueTaskTestRunAsync(c1.Id, cancellationToken: CancellationToken.None);
        TestRunRecord? run1 = await testQueue.WaitForCompletionAsync(queued1.RunId, CancellationToken.None);
        Assert.NotNull(run1);
        Assert.Equal(Enum_TestRunStatus.Succeeded, run1!.Status);

        reviewer.NextVerdictJson = """{"verdict":"Passed","summary":"独立审阅通过","findings":[]}""";
        TaskItem submitted = await coordinator.SubmitTaskDeliverableAsync(c1.Id, "已过测提交", CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.MergeQueued, submitted.Status);

        // 3) 合并队列运行只读独立 Diff 审查 -> 写入 independent_diff_reviewer 报告 -> 通过 Stage 3 Policy 终验并合入
        await coordinator.ProcessMergeAsync(board.GetTaskDetail(c1.Id)!.Task, CancellationToken.None);
        TaskDetailSnapshot done1 = board.GetTaskDetail(c1.Id)!;
        Assert.Equal(Enum_TaskStatus.Done, done1.Task.Status);
        Assert.Single(reviewer.LaunchHistory);
        TaskGovernanceSummary govSummary = gov.BuildCompactSummary(done1.Task);
        Assert.True(govSummary.LatestReviewIsIndependent);
        Assert.Equal("independent_diff_reviewer", govSummary.LatestReviewReviewerRole);
        Assert.StartsWith("reviews/diff-review-", govSummary.LatestReviewReportPath ?? string.Empty, StringComparison.Ordinal);

        // B) Directory Isolated 非 Git 模式同样在同步模式下不死锁并由独立审阅把关
        string dirRepo = Path.Combine(_tempRoot, "sync-ind-dir-repo");
        string dirData = Path.Combine(_tempRoot, "sync-ind-dir-data");
        Directory.CreateDirectory(Path.Combine(dirRepo, "src"));
        File.WriteAllText(Path.Combine(dirRepo, "src", "item.txt"), "d0\n", Encoding.UTF8);

        StubAuditAdapter dirReviewer = new("stub-dir-reviewer")
        {
            NextVerdictJson = """{"verdict":"Passed","summary":"非Git目录独立审阅通过","findings":[]}"""
        };
        BoardProjectConfig dirCfg = new()
        {
            RepositoryId = "repo-sync-ind-dir",
            RepositoryName = "SyncIndDirRepo",
            RepositoryRoot = dirRepo,
            DataDirectory = dirData,
            WorktreeRoot = Path.Combine(_tempRoot, "sync-ind-dir-wt"),
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            DefaultAdapter = "stub-dir-reviewer",
            RequireTestBeforeSubmit = false,
            EnableAsyncSubmitVerification = false,
            AllowInlineSelfReviewOnSubmit = false,
            ReviewPolicy = Enum_ReviewPolicy.Agent,
            IndependentDiffReview = new IndependentDiffReviewConfig
            {
                Enabled = true,
                AdapterName = "stub-dir-reviewer",
                Model = "pro",
                PollIntervalMs = 20,
                TimeoutSeconds = 10
            }
        };
        var dirStack = BuildDirectoryStack(dirCfg, dirReviewer);
        TaskItem td = dirStack.Board.CreateTask(new CreateTaskRequest
        {
            Title = "非Git独立审查单",
            AutoMerge = true,
            AllowedScopes = ["src/**"],
            PublishImmediately = true
        });
        TaskItem cd = dirStack.Board.TryClaimNextQueuedTask(x => x.Id == td.Id)!;
        VcsWorkspaceLease ld = await dirStack.Vcs.IsolateAsync(cd, CancellationToken.None);
        dirStack.Board.BindExecutionContext(cd.Id, "dir-dev-1", cd.Title, ld.BranchName, ld.WorkspacePath);
        dirStack.Board.BindWorktreeLocation(cd.Id, ld.BranchName, ld.WorkspacePath, ld.BaselineId);
        File.WriteAllText(Path.Combine(ld.WorkspacePath, "src", "item.txt"), "d1\n", Encoding.UTF8);

        TaskItem submittedDir = await dirStack.Coordinator.SubmitTaskDeliverableAsync(cd.Id, "提交非Git独立审查", CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.MergeQueued, submittedDir.Status);
        await dirStack.Coordinator.ProcessMergeAsync(dirStack.Board.GetTaskDetail(cd.Id)!.Task, CancellationToken.None);
        TaskDetailSnapshot doneDir = dirStack.Board.GetTaskDetail(cd.Id)!;
        Assert.Equal(Enum_TaskStatus.Done, doneDir.Task.Status);
        Assert.Single(dirReviewer.LaunchHistory);
        Assert.True(dirStack.Governance.BuildCompactSummary(doneDir.Task).LatestReviewIsIndependent);
    }

    // 行为: AgentBoard/ParentAuditAutoConvergeAtCap=false时终轮存在P1不降级不放水而是熔断转Blocked+Failed升级人工
    [Fact]
    public void ParentAudit_WhenAutoConvergeDisabled_EscalatesUnresolvedP1AtCapRoundToHuman()
    {
        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-strict-cap",
            RepositoryName = "StrictCapRepo",
            RepositoryRoot = _tempRoot,
            DataDirectory = Path.Combine(_tempRoot, "strict-cap-data"),
            RequireParentAuditRound = true,
            MaxParentAuditRounds = 2,
            ParentAuditAutoConvergeAtCap = false
        };
        var stack = BuildDirectoryStack(cfg);
        TaskItem parent = stack.Board.CreateTask(new CreateTaskRequest
        {
            Title = "严格熔断父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = true
        });
        TaskItem sub = stack.Board.CreateTask(new CreateTaskRequest
        {
            Title = "严格熔断子单",
            ParentTaskId = parent.Id,
            PublishImmediately = true
        });
        stack.Board.TryClaimNextQueuedTask(x => x.Id == sub.Id);
        stack.Board.MarkCompletedManually(sub.Id, null, "done");

        IReadOnlyList<TaskItem> subs = stack.Board.GetTaskDetail(parent.Id)!.Subtasks;
        TaskParentAuditRound r1 = stack.Governance.RecordParentAuditRound(
            parent, subs, Enum_ReviewVerdict.NeedsChanges, "strict-aud-1",
            findings: ["[P1] 视觉轮廓比例偏差超标"]);
        Assert.Equal(Enum_ReviewVerdict.NeedsChanges, r1.Verdict);

        // 第 2/2 轮（上限轮）仍有 [P1] 缺陷，因 ParentAuditAutoConvergeAtCap=false 严禁降级放行，必须熔断升级人工
        TaskParentAuditRound r2 = stack.Governance.RecordParentAuditRound(
            stack.Board.GetTaskDetail(parent.Id)!.Task, subs, Enum_ReviewVerdict.NeedsChanges, "strict-aud-2",
            findings: ["[P1] 炉口仍缺少深凹炉膛与高光对比"]);
        Assert.Equal(2, r2.RoundNumber);
        Assert.Equal(Enum_ReviewVerdict.Blocked, r2.Verdict);
        Assert.Equal(1, r2.BlockingFindingsCount);
        Assert.DoesNotContain(r2.Findings, f => f.Contains("[Nit][终审降级]", StringComparison.Ordinal));
        Assert.Equal(Enum_TaskStatus.Failed, stack.Board.GetTaskDetail(parent.Id)!.Task.Status);

        (_, string r2Report, _, _, _) = stack.Storage.ReadTextDocument(parent.Id, r2.ReportPath!);
        Assert.Contains("终审上限轮熔断升级人工裁决（已禁用自动收敛）", r2Report);

        GovernanceGateException closeEx = Assert.Throws<GovernanceGateException>(() =>
            stack.Governance.ValidateParentAuditForClosure(stack.Board.GetTaskDetail(parent.Id)!.Task, subs));
        Assert.Equal("PARENT_AUDIT_BLOCKED", closeEx.Code);
    }

    // 行为: AgentBoard/视觉资产改动在独立Diff审查与父单独立审计中强制拦截缺失渲染图证据，上传图片后向Prompt注入图板路径与宪章且视觉单自动禁用终轮自动收敛（非Git Directory验证）
    [Fact]
    public async Task VisualAuditGuard_BlocksMissingVisualEvidence_InjectsImagePathsAndRubric_AndLocksCapConvergence()
    {
        string repoDir = Path.Combine(_tempRoot, "visual-guard-repo");
        string dataDir = Path.Combine(_tempRoot, "visual-guard-data");
        Directory.CreateDirectory(Path.Combine(repoDir, "content", "vanilla", "models"));
        Directory.CreateDirectory(Path.Combine(repoDir, "docs", "art-direction"));
        File.WriteAllText(Path.Combine(repoDir, "content", "vanilla", "models", "furnace.glb"), "v0-glb", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "docs", "art-direction", "visual-qa-rubric.md"), "# Visual QA Rubric\n", Encoding.UTF8);

        StubAuditAdapter auditor = new("stub-visual-auditor");
        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-visual-guard",
            RepositoryName = "VisualGuardRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = Path.Combine(_tempRoot, "visual-guard-wt"),
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            DefaultAdapter = "stub-visual-auditor",
            RequireParentAuditRound = true,
            MaxParentAuditRounds = 2,
            // 全局开启终轮自动收敛，但视觉资产变更应通过 VisualAudit.DisableCapAutoConvergeForVisualChanges 自动锁定熔断！
            ParentAuditAutoConvergeAtCap = true,
            IndependentDiffReview = new IndependentDiffReviewConfig
            {
                Enabled = true,
                AdapterName = "stub-visual-auditor",
                Model = "pro",
                PollIntervalMs = 20,
                TimeoutSeconds = 10,
                AuditTimeoutSeconds = 10
            },
            VisualAudit = new VisualAuditConfig
            {
                AssetPathPatterns = ["content/vanilla/models/**", "**/*.glb"],
                EvidencePathPatterns = ["**/*.png"],
                RequireVisualEvidenceInTaskStorage = true,
                RubricDocPath = "docs/art-direction/visual-qa-rubric.md",
                DisableCapAutoConvergeForVisualChanges = true
            }
        };

        var stack = BuildDirectoryStack(cfg, auditor);
        ParentIndependentAuditService parentAuditSvc = new(
            stack.Board,
            stack.Registry,
            stack.Vcs,
            _processRunner,
            stack.Governance);

        // 1) 子单修改 .glb 但未上传任何渲染图 -> IndependentDiffReviewService 直接拦截，不拉起空转审查会话
        TaskItem parent = stack.Board.CreateTask(new CreateTaskRequest
        {
            Title = "视觉旗舰精修父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = false
        });
        TaskItem child = stack.Board.CreateTask(new CreateTaskRequest
        {
            Title = "重做砖炉模型",
            ParentTaskId = parent.Id,
            AllowedScopes = ["content/vanilla/models/**"],
            PublishImmediately = true
        });
        TaskItem claimedChild = stack.Board.TryClaimNextQueuedTask(x => x.Id == child.Id)!;
        VcsWorkspaceLease childLease = await stack.Vcs.IsolateAsync(claimedChild, CancellationToken.None);
        stack.Board.BindExecutionContext(claimedChild.Id, "dev-v1", claimedChild.Title, childLease.BranchName, childLease.WorkspacePath);
        stack.Board.BindWorktreeLocation(claimedChild.Id, childLease.BranchName, childLease.WorkspacePath, childLease.BaselineId);
        File.WriteAllText(Path.Combine(childLease.WorkspacePath, "content", "vanilla", "models", "furnace.glb"), "v1-glb-updated", Encoding.UTF8);

        IndependentDiffReviewResult missingImgReview = await stack.DiffReview.ReviewCandidateAsync(
            stack.Board.GetTaskDetail(claimedChild.Id)!.Task,
            candidate: null,
            CancellationToken.None);
        Assert.False(missingImgReview.Passed);
        Assert.Equal("INDEPENDENT_REVIEW_VISUAL_EVIDENCE_MISSING", missingImgReview.FailureCode);
        Assert.Empty(auditor.LaunchHistory);

        // 2) 上传一张非空渲染对比图至子单存储区 -> IndependentDiffReviewService 放行进入审查，且 Prompt 注入了图片路径与宪章
        string childStorageDir = stack.Storage.GetTaskStorageDir(claimedChild.Id, createIfMissing: true);
        Directory.CreateDirectory(Path.Combine(childStorageDir, "visual-proof"));
        string proofPng = Path.Combine(childStorageDir, "visual-proof", "02_ref_compare_furnace.png");
        File.WriteAllBytes(proofPng, [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, 0x00, 0x01]);

        auditor.NextVerdictJson = """{"verdict":"Passed","summary":"已核对 02_ref_compare_furnace.png 视觉还原达标","findings":[]}""";
        IndependentDiffReviewResult okImgReview = await stack.DiffReview.ReviewCandidateAsync(
            stack.Board.GetTaskDetail(claimedChild.Id)!.Task,
            candidate: null,
            CancellationToken.None);
        Assert.True(okImgReview.Passed);
        Assert.Single(auditor.LaunchHistory);
        string diffPrompt = auditor.LaunchHistory[0].Prompt;
        Assert.Contains("视觉与渲染资产实图核验要求", diffPrompt);
        Assert.Contains("content/vanilla/models/furnace.glb", diffPrompt);
        Assert.Contains("02_ref_compare_furnace.png", diffPrompt);
        Assert.Contains("docs/art-direction/visual-qa-rubric.md", diffPrompt);

        // 3) 模拟子单合入完成，但删除子单渲染图测试父单审计的视觉证据硬门禁
        stack.Board.MarkMergeSucceeded(claimedChild.Id, "dir-rev-1", "merged", clearWorktreeLocation: true, changedFiles: ["content/vanilla/models/furnace.glb"]);
        File.Delete(proofPng);
        ParentIndependentAuditResult missingParentAudit = await parentAuditSvc.RunAuditRoundAsync(parent.Id, CancellationToken.None);
        Assert.False(missingParentAudit.Succeeded);
        Assert.Equal("PARENT_AUDIT_VISUAL_EVIDENCE_MISSING", missingParentAudit.FailureCode);
        Assert.Single(auditor.LaunchHistory); // 未新增无意义的审计会话

        // 4) 补传渲染图至父单存储区，连续运行 R1 + R2（MaxParentAuditRounds=2）：
        // 即使全局 ParentAuditAutoConvergeAtCap=true，因命中视觉资产且 DisableCapAutoConvergeForVisualChanges=true，
        // R2 Prompt 禁用“仅 P0 阻塞”，且 R2 返回 [P1] NeedsChanges 时强制熔断转 Blocked + Failed，绝不自动降级放行！
        string parentStorageDir = stack.Storage.GetTaskStorageDir(parent.Id, createIfMissing: true);
        Directory.CreateDirectory(Path.Combine(parentStorageDir, "assets"));
        string parentProofPng = Path.Combine(parentStorageDir, "assets", "compare_furnace_r1.png");
        File.WriteAllBytes(parentProofPng, [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, 0x01, 0x02]);

        auditor.NextVerdictJson = """{"verdict":"NeedsChanges","summary":"实图显示炉口过平","findings":["[P1] 砖炉正面炉口缺少深凹与热辐射渐层"]}""";
        ParentIndependentAuditResult r1 = await parentAuditSvc.RunAuditRoundAsync(parent.Id, CancellationToken.None);
        Assert.True(r1.Succeeded);
        Assert.Equal(Enum_ReviewVerdict.NeedsChanges, r1.Verdict);
        Assert.Contains("compare_furnace_r1.png", auditor.LaunchHistory[^1].Prompt);
        Assert.Contains("docs/art-direction/visual-qa-rubric.md", auditor.LaunchHistory[^1].Prompt);

        auditor.NextVerdictJson = """{"verdict":"NeedsChanges","summary":"终轮复审仍存在视觉硬伤","findings":["[P1] 砖炉烟囱与参考原图偏差仍明显"]}""";
        ParentIndependentAuditResult r2 = await parentAuditSvc.RunAuditRoundAsync(parent.Id, CancellationToken.None);
        Assert.True(r2.Succeeded);
        Assert.Equal(2, r2.RoundNumber);
        Assert.False(r2.AutoConvergedAtCap);
        Assert.True(r2.EscalatedToHuman);
        Assert.Equal(Enum_ReviewVerdict.Blocked, r2.Verdict);
        Assert.Equal(Enum_TaskStatus.Failed, stack.Board.GetTaskDetail(parent.Id)!.Task.Status);

        string r2Prompt = auditor.LaunchHistory[^1].Prompt;
        Assert.Contains("严格熔断模式，已禁用自动收敛", r2Prompt);
        Assert.Contains("视觉单终轮防放水红线", r2Prompt);
        Assert.DoesNotContain("仅允许真 `[P0]`", r2Prompt);
    }

    // 行为: AgentBoard/新治理字段（AllowInlineSelfReviewOnSubmit、ParentAuditAutoConvergeAtCap、VisualAudit）支持热重载深拷贝隔离，且内置parent-wrapup-audit-codefix支持关闭autoConvergeAtMaxIterations
    [Fact]
    public void ConfigHotReloadAndBuiltinParentWorkflow_SupportNewReviewAndConvergenceGuards()
    {
        string repoRoot = Path.Combine(_tempRoot, "hot-visual-repo");
        string dataDir = Path.Combine(_tempRoot, "hot-visual-data");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(dataDir);

        string cfgPath = Path.Combine(repoRoot, ".agentboard.json");
        File.WriteAllText(cfgPath, """
        {
          "repositoryName": "HotVisualRepo",
          "allowInlineSelfReviewOnSubmit": false,
          "parentAuditAutoConvergeAtCap": false,
          "visualAudit": {
            "assetPathPatterns": ["content/vanilla/models/**"],
            "evidencePathPatterns": ["visual-proof/**/*.png"],
            "requireVisualEvidenceInTaskStorage": true,
            "rubricDocPath": "docs/art-direction/visual-qa-rubric.md",
            "disableCapAutoConvergeForVisualChanges": true
          }
        }
        """, Encoding.UTF8);

        BoardProjectConfig live = BoardConfigLoader.Load(repoRoot);
        live.DataDirectory = dataDir;
        Assert.False(live.AllowInlineSelfReviewOnSubmit);
        Assert.False(live.ParentAuditAutoConvergeAtCap);
        Assert.True(live.VisualAudit.RequireVisualEvidenceInTaskStorage);
        Assert.Equal("docs/art-direction/visual-qa-rubric.md", live.VisualAudit.RubricDocPath);

        // 验证热重载副本深拷贝不污染缓存
        HotReloadedVerifyConfigResult first = BoardConfigHotReloader.ResolveEffectiveVerifyConfig(live, repoRoot);
        Assert.NotSame(live.VisualAudit, first.EffectiveConfig.VisualAudit);
        first.EffectiveConfig.VisualAudit.AssetPathPatterns.Add("MUTATED/**");
        first.EffectiveConfig.VisualAudit.RubricDocPath = "MUTATED.md";

        HotReloadedVerifyConfigResult second = BoardConfigHotReloader.ResolveEffectiveVerifyConfig(live, repoRoot);
        Assert.DoesNotContain("MUTATED/**", second.EffectiveConfig.VisualAudit.AssetPathPatterns);
        Assert.Equal("docs/art-direction/visual-qa-rubric.md", second.EffectiveConfig.VisualAudit.RubricDocPath);

        // 修改磁盘配置并热刷新内存主配置
        File.WriteAllText(cfgPath, """
        {
          "repositoryName": "HotVisualRepo",
          "allowInlineSelfReviewOnSubmit": true,
          "parentAuditAutoConvergeAtCap": true,
          "visualAudit": {
            "assetPathPatterns": ["**/*.glb"],
            "evidencePathPatterns": ["**/*.png"],
            "requireVisualEvidenceInTaskStorage": false,
            "rubricDocPath": "docs/v2-rubric.md",
            "disableCapAutoConvergeForVisualChanges": false
          }
        }
        """, Encoding.UTF8);
        File.SetLastWriteTimeUtc(cfgPath, DateTime.UtcNow.AddSeconds(3));

        Assert.True(BoardConfigHotReloader.TryRefreshMainConfigInPlace(live));
        Assert.True(live.AllowInlineSelfReviewOnSubmit);
        Assert.True(live.ParentAuditAutoConvergeAtCap);
        Assert.False(live.VisualAudit.RequireVisualEvidenceInTaskStorage);
        Assert.False(live.VisualAudit.DisableCapAutoConvergeForVisualChanges);
        Assert.Equal("docs/v2-rubric.md", live.VisualAudit.RubricDocPath);

        // 验证内置 parent-wrapup-audit-codefix 已暴露 autoConvergeAtMaxIterations 参数（不再写死 true）
        WorkflowLibraryStore store = new(Path.Combine(_tempRoot, "wf-global"), repoRoot);
        WorkflowCompileResult compiled = store.LoadAndCompile("builtin:parent-wrapup-audit-codefix");
        Assert.True(compiled.Succeeded, string.Join("；", compiled.Diagnostics.Select(d => d.Message)));
        Assert.NotNull(compiled.Graph);
        Assert.True(compiled.Graph!.Inputs.ContainsKey("autoConvergeAtMaxIterations"));
        Assert.Equal("true", compiled.Graph.Inputs["autoConvergeAtMaxIterations"].Default);
        CompiledWorkflowStep gate = Assert.Single(compiled.Graph.Steps, s => s.Id == "verdict_gate");
        Assert.Equal("{{inputs.autoConvergeAtMaxIterations}}", gate.AutoConvergeAtMaxIterationsTemplate);
        CompiledWorkflowStep auditStep = Assert.Single(compiled.Graph.Steps, s => s.Id == "audit_review");
        Assert.Contains("{{inputs.autoConvergeAtMaxIterations}}", auditStep.Prompt ?? string.Empty);
    }

    private (
        TaskBoardService Board,
        TaskGovernanceService Governance,
        TaskStorageService Storage,
        DirectorySnapshotWorkspaceProvider Vcs,
        HarnessAdapterRegistry Registry,
        IndependentDiffReviewService DiffReview,
        TaskExecutionCoordinator Coordinator) BuildDirectoryStack(
            BoardProjectConfig config,
            params IHarnessAdapter[] adapters)
    {
        string dbPath = config.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService attSvc = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, config, notifier);
        TaskStorageService storage = new(taskRepo, config, notifier, attSvc);
        TaskGovernanceService gov = new(taskRepo, govRepo, config, storage, notifier);
        TaskBoardService board = new(taskRepo, config, notifier, attachmentService: attSvc, storageService: storage, governanceService: gov);
        DirectorySnapshotWorkspaceProvider vcs = new(config);
        HarnessAdapterRegistry registry = new(adapters);
        TaskDeliveryGateService gateService = new(board, vcs, gov, null, storage);
        IndependentDiffReviewService diffReview = new(board, registry, vcs, _processRunner, gov);
        TaskExecutionCoordinator coordinator = new(
            board,
            gitManager: null,
            registry,
            new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            vcsProvider: vcs,
            governanceService: gov,
            processRunner: _processRunner,
            deliveryGateService: gateService,
            independentDiffReviewService: diffReview);
        return (board, gov, storage, vcs, registry, diffReview, coordinator);
    }

    private sealed class StubAuditAdapter : IHarnessAdapter
    {
        public StubAuditAdapter(string name)
        {
            Name = name;
        }

        public string Name { get; }
        public bool IsAvailable => true;
        public string StatusSummary => "ready";
        public HarnessCapabilities Capabilities => HarnessCapabilities.CreateDefault(Name);
        public string NextVerdictJson { get; set; } = """{"verdict":"Passed","summary":"ok","findings":[]}""";
        public List<AdapterLaunchRequest> LaunchHistory { get; } = [];

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            LaunchHistory.Add(request);
            string sid = $"stub-session-{LaunchHistory.Count}";
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = sid,
                SessionTitle = request.SessionTitle
            });
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
        {
            return Task.FromResult(new AdapterSessionStatus
            {
                RunState = Enum_SessionRunState.Idle,
                Summary = $"```json\n{NextVerdictJson}\n```"
            });
        }

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public string BuildSessionOpenHint(string sessionId) => $"stub:{sessionId}";
    }
}
