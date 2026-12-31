using System.Collections.Concurrent;
using System.Reflection;
using System.Text;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Prompts;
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
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class ReviewParserAndWorkflowDedupTests : IDisposable
{
    private readonly string _tempRoot;

    public ReviewParserAndWorkflowDedupTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-s5-dedup-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        if (Directory.Exists(_tempRoot))
        {
            try
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
            catch
            {
                // Ignore cleanup errors in temp directory
            }
        }
    }

    // 行为: IndependentDiffReviewService 经 ReviewVerdictJsonParser 正确解析 Codex JSONL 事件流、含干扰花括号前言与多个 fenced JSON 代码块
    [Fact]
    public async Task IndependentDiffReviewService_UsesUnifiedParser_ForCodexJsonlBracesAndMultipleFencedBlocks()
    {
        // 1) 直接测试 ReviewVerdictJsonParser 边界能力：内联反引号 + 多代码块反扫 + Codex JSONL 信封
        string multiFenceWithInlineBackticks = """
            说明：正文包含 {interference: 1} 与内联代码 ```{not-a-fence}```，以及前序示例块：
            ```json
            {"note": "non-verdict example {x}"}
            ```
            中间还有一轮草稿结论：
            ```json
            {"verdict":"NeedsChanges","summary":"draft","findings":["old"]}
            ```
            最终结论以最后一块为准：
            ```json
            {"verdict":"Passed","summary":"final fenced ok","findings":[]}
            ```
            附注：{tail-brace}。
            """;
        Assert.True(ReviewVerdictJsonParser.TryParse(multiFenceWithInlineBackticks, out ParsedReviewVerdict parsedMulti));
        Assert.Equal(Enum_ReviewVerdict.Passed, parsedMulti.Verdict);
        Assert.Equal("final fenced ok", parsedMulti.Summary);
        Assert.Empty(parsedMulti.Findings);

        // 2) 通过 IndependentDiffReviewService 端到端验证 Codex JSONL 事件流与多代码块输出
        string repoRoot = Path.Combine(_tempRoot, "rev-parser-repo");
        Directory.CreateDirectory(repoRoot);
        await File.WriteAllTextAsync(Path.Combine(repoRoot, "App.cs"), "public class App { public int X => 1; }\n", Encoding.UTF8);

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "rev-parser-repo",
            RepositoryName = "RevParserRepo",
            RepositoryRoot = repoRoot,
            DataDirectory = Path.Combine(_tempRoot, "rev-parser-data"),
            WorktreeRoot = Path.Combine(_tempRoot, "rev-parser-wt"),
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            DefaultAdapter = "codex-jsonl",
            ReviewPolicy = Enum_ReviewPolicy.Agent,
            IndependentDiffReview = new IndependentDiffReviewConfig
            {
                Enabled = true,
                AdapterName = "codex-jsonl",
                PollIntervalMs = 20,
                TimeoutSeconds = 15,
                MaxDiffBytes = 16 * 1024,
                RequirePassedVerdict = true
            }
        };

        string dbPath = cfg.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, cfg, notifier);
        TaskStorageService storage = new(taskRepo, cfg, notifier, att);
        TaskGovernanceService gov = new(taskRepo, govRepo, cfg, storage, notifier);
        TaskBoardService board = new(taskRepo, cfg, notifier, attachmentService: att, storageService: storage, governanceService: gov);
        DirectorySnapshotWorkspaceProvider dirVcs = new(cfg);

        string codexJsonlOutput = string.Join("\n",
        [
            """{"type":"thread.started","thread_id":"thr_diff_001"}""",
            """{"type":"item.completed","item":{"id":"msg_1","type":"agent_message","text":"分析完成 {brace_noise}：\n```json\n{\"verdict\":\"NeedsChanges\",\"summary\":\"Codex JSONL review caught bug\",\"findings\":[\"[P1] App.cs:1 缺少校验\"]}\n```"}}""",
            """{"type":"turn.completed","usage":{"input_tokens":80,"output_tokens":32}}"""
        ]);

        SummaryReturningAdapter codexAdapter = new("codex-jsonl", codexJsonlOutput);
        SummaryReturningAdapter proseAdapter = new("claude-prose", multiFenceWithInlineBackticks);
        HarnessAdapterRegistry registry = new([codexAdapter, proseAdapter]);

        IndependentDiffReviewService reviewSvc = new(
            board,
            registry,
            dirVcs,
            new StubProcessRunner((_, _, _) => new CommandExecutionResult { ExitCode = 1 }),
            gov);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "Codex JSONL 与多代码块 Diff 审查测试",
            AutoMerge = true,
            AllowedScopes = ["App.cs"],
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == task.Id);
        VcsWorkspaceLease lease = await dirVcs.IsolateAsync(task, CancellationToken.None);
        board.BindExecutionContext(task.Id, "dev-1", task.Title, branchName: null, worktreePath: lease.WorkspacePath);
        await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "App.cs"), "public class App { public int X => 2; }\n", Encoding.UTF8);

        TaskItem runningTask = board.GetTaskDetail(task.Id)!.Task;
        VcsCandidateSnapshot snap = await dirVcs.CaptureCandidateAsync(runningTask, CancellationToken.None);

        // Case A: Codex JSONL + 干扰花括号 -> 准确识别 NeedsChanges 与 Findings
        IndependentDiffReviewResult jsonlRes = await reviewSvc.ReviewCandidateAsync(runningTask, snap, CancellationToken.None);

        // 审计 F-07：支持 PascalCase 属性名大小写不敏感兜底
        Assert.True(ReviewVerdictJsonParser.TryParse(
            """{"Verdict":"Passed","Summary":"PascalCase ok","Findings":["minor note"]}""",
            out ParsedReviewVerdict? pascalVerdict));
        Assert.NotNull(pascalVerdict);
        Assert.Equal(Enum_ReviewVerdict.Passed, pascalVerdict!.Verdict);
        Assert.Equal("PascalCase ok", pascalVerdict.Summary);
        Assert.Single(pascalVerdict.Findings);
        Assert.False(jsonlRes.Passed);
        Assert.Equal(Enum_ReviewVerdict.NeedsChanges, jsonlRes.Verdict);
        Assert.Equal("Codex JSONL review caught bug", jsonlRes.Summary);
        Assert.Contains("[P1] App.cs:1 缺少校验", jsonlRes.Findings);

        // Case B: 多 fenced 代码块 + 内联反引号 + 干扰花括号 -> 准确取最后一块 Passed
        cfg.IndependentDiffReview.AdapterName = "claude-prose";
        IndependentDiffReviewResult proseRes = await reviewSvc.ReviewCandidateAsync(runningTask, snap, CancellationToken.None);
        Assert.True(proseRes.Passed);
        Assert.Equal(Enum_ReviewVerdict.Passed, proseRes.Verdict);
        Assert.Equal("final fenced ok", proseRes.Summary);

        // Case C: StructuredJsonExtractor 平衡花括号反扫（单行多 JSON + 转义引号）与最大递归深度保护
        string singleLineMultiJson = """prefix {"noise":"a \"}\" b"} middle {"verdict":"Passed","summary":"balanced \"ok\"","findings":[]} suffix""";
        Assert.True(ReviewVerdictJsonParser.TryParse(singleLineMultiJson, out ParsedReviewVerdict balancedParsed));
        Assert.Equal(Enum_ReviewVerdict.Passed, balancedParsed.Verdict);
        Assert.Equal("balanced \"ok\"", balancedParsed.Summary);

        string deepNested = """{"verdict":"Passed","summary":"too-deep","findings":[]}""";
        for (int i = 0; i < StructuredJsonExtractor.MaxParseDepth + 2; i++)
        {
            deepNested = $"{{\"result\":{deepNested}}}";
        }
        Assert.False(ReviewVerdictJsonParser.TryParse(deepNested, out _));

        await dirVcs.ReleaseIsolationAsync(runningTask, deleteBranch: false, CancellationToken.None);
    }

    // 行为: BoundedVcsDiffBuilder 在 Git 与非 Git（Directory/SVN）下均正确按 UTF-8 字节上限截断且行为等价；ParentIndependentAuditService 消除向下转型直调 IVcsWorkspaceProvider.PrepareCandidateAsync
    [Fact]
    public async Task BoundedVcsDiffBuilder_TruncatesEquivalentlyAcrossGitAndNonGit_AndAuditUsesInterfaceExemptionOverload()
    {
        const int maxBytes = 420;
        StringBuilder largeDiff = new();
        largeDiff.AppendLine("diff --git a/Src/Demo.cs b/Src/Demo.cs");
        largeDiff.AppendLine("--- a/Src/Demo.cs");
        largeDiff.AppendLine("+++ b/Src/Demo.cs");
        largeDiff.AppendLine("@@ -1,2 +1,40 @@");
        for (int i = 0; i < 30; i++)
        {
            largeDiff.AppendLine($"+// 中文注释行 {i}: 统一截断边界校验 ABCDEFGHIJKLMNOPQRSTUVWXYZ");
        }

        // 1) Git 路径截断验证
        StubProcessRunner gitRunner = new((_, args, _) =>
        {
            if (args.Contains("diff"))
            {
                return new CommandExecutionResult { ExitCode = 0, StandardOutput = largeDiff.ToString() };
            }

            if (args.Contains("rev-parse"))
            {
                return new CommandExecutionResult { ExitCode = 0, StandardOutput = "main\n" };
            }

            return new CommandExecutionResult { ExitCode = 0 };
        });

        BoundedGitDiffResult gitBounded = await BoundedVcsDiffBuilder.BuildGitDiffAsync(
            gitRunner,
            _tempRoot,
            "main...HEAD",
            pathFilters: null,
            TimeSpan.FromSeconds(5),
            maxBytes,
            appendInlineNotice: true,
            CancellationToken.None);
        Assert.True(gitBounded.WasTruncated);
        Assert.True(Encoding.UTF8.GetByteCount(gitBounded.DiffText) <= maxBytes,
            $"Git diff exceeded budget: {Encoding.UTF8.GetByteCount(gitBounded.DiffText)} > {maxBytes}");
        Assert.Contains("diff truncated from", gitBounded.DiffText, StringComparison.Ordinal);

        // 2) 非 Git（Directory）路径截断验证与语义等价性
        string dirRepo = Path.Combine(_tempRoot, "dir-bounded-repo");
        Directory.CreateDirectory(dirRepo);
        await File.WriteAllTextAsync(Path.Combine(dirRepo, "Demo.cs"), "line0\n", Encoding.UTF8);

        BoardProjectConfig dirCfg = new()
        {
            RepositoryId = "dir-bounded",
            RepositoryName = "DirBounded",
            RepositoryRoot = dirRepo,
            DataDirectory = Path.Combine(_tempRoot, "dir-bounded-data"),
            WorktreeRoot = Path.Combine(_tempRoot, "dir-bounded-wt"),
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated
        };
        DirectorySnapshotWorkspaceProvider dirVcs = new(dirCfg);
        TaskItem dirTask = new()
        {
            Id = 501,
            Title = "NonGit bounded diff",
            AllowedScopes = ["Demo.cs"]
        };
        VcsWorkspaceLease lease = await dirVcs.IsolateAsync(dirTask, CancellationToken.None);
        dirTask.WorktreePath = lease.WorkspacePath;
        dirTask.BaselineCommitHash = lease.BaselineId;

        StringBuilder candContent = new("line0\n");
        for (int i = 0; i < 30; i++)
        {
            candContent.AppendLine($"// 中文注释行 {i}: 非Git截断边界校验 ABCDEFGHIJKLMNOPQRSTUVWXYZ");
        }
        await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "Demo.cs"), candContent.ToString(), Encoding.UTF8);

        VcsCandidateSnapshot dirSnap = await dirVcs.CaptureCandidateAsync(dirTask, CancellationToken.None);
        (string nonGitUnified, List<string> unavailable) = await BoundedVcsDiffBuilder.BuildNonGitCandidateDiffAsync(
            dirVcs,
            dirTask,
            dirSnap,
            maxBytes,
            CancellationToken.None);
        Assert.Empty(unavailable);
        Assert.NotEmpty(nonGitUnified);
        Assert.True(Encoding.UTF8.GetByteCount(nonGitUnified) <= maxBytes,
            $"NonGit diff exceeded budget: {Encoding.UTF8.GetByteCount(nonGitUnified)} > {maxBytes}");
        Assert.Contains("diff truncated", nonGitUnified, StringComparison.Ordinal);

        // 3) 非 Git（模拟 SVN SupportsLocalCommit=false）与 Git 的 BuildCandidateDiffSectionAsync 行为对齐验证
        string gitSection = await BoundedVcsDiffBuilder.BuildCandidateDiffSectionAsync(
            new FakeLocalCommitVcs(_tempRoot, supportsLocalCommit: true),
            gitRunner,
            dirCfg,
            new TaskItem { Id = 502, Title = "Git section", WorktreePath = _tempRoot, BaselineCommitHash = "base-1" },
            new VcsCandidateSnapshot { ChangedPaths = ["Src/Demo.cs"], Fingerprint = "fp-g" },
            maxBytes,
            CancellationToken.None);
        string nonGitSection = await BoundedVcsDiffBuilder.BuildCandidateDiffSectionAsync(
            dirVcs,
            gitRunner,
            dirCfg,
            dirTask,
            dirSnap,
            maxBytes,
            CancellationToken.None);
        Assert.Contains("改动文件数：1", gitSection, StringComparison.Ordinal);
        Assert.Contains("```diff", gitSection, StringComparison.Ordinal);
        Assert.Contains("改动文件数：1", nonGitSection, StringComparison.Ordinal);
        Assert.Contains("```diff", nonGitSection, StringComparison.Ordinal);

        await dirVcs.ReleaseIsolationAsync(dirTask, deleteBranch: false, CancellationToken.None);

        // 4) 验证 ParentIndependentAuditService 不再向下转型 GitVcsWorkspaceProvider，任意 IVcsWorkspaceProvider 均可收到 approvedExcludedExemptions
        string auditRepo = Path.Combine(_tempRoot, "audit-exemption-repo");
        Directory.CreateDirectory(auditRepo);
        BoardProjectConfig auditCfg = new()
        {
            RepositoryId = "audit-exemption",
            RepositoryName = "AuditExemption",
            RepositoryRoot = auditRepo,
            DataDirectory = Path.Combine(_tempRoot, "audit-exemption-data"),
            DefaultAdapter = "audit-pass",
            RequireParentAuditRound = true,
            AutoStageInScopeChangesOnVerifyOrSubmit = true,
            IndependentDiffReview = new IndependentDiffReviewConfig
            {
                AdapterName = "audit-pass",
                PollIntervalMs = 20,
                TimeoutSeconds = 15,
                MaxDiffBytes = 4096
            }
        };
        string auditDb = auditCfg.ResolveDatabasePath();
        SqliteTaskRepository auditRepoDb = new(auditDb);
        auditRepoDb.Initialize();
        SqliteTaskGovernanceRepository auditGovRepo = new(auditRepoDb);
        BoardChangeNotifier auditNotifier = new();
        TaskAttachmentService auditAtt = new(new SqliteTaskAttachmentRepository(auditDb), auditRepoDb, auditCfg, auditNotifier);
        TaskStorageService auditStorage = new(auditRepoDb, auditCfg, auditNotifier, auditAtt);
        TaskGovernanceService auditGov = new(auditRepoDb, auditGovRepo, auditCfg, auditStorage, auditNotifier);
        TaskBoardService auditBoard = new(auditRepoDb, auditCfg, auditNotifier, attachmentService: auditAtt, storageService: auditStorage, governanceService: auditGov);

        TaskItem parent = auditBoard.CreateTask(new CreateTaskRequest
        {
            Title = "免向下转型审计父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AllowedScopes = ["Src/**"],
            ExcludedScopes = ["Tests/**"],
            PublishImmediately = true
        });
        TaskItem child = auditBoard.CreateTask(new CreateTaskRequest
        {
            Title = "子单",
            ParentTaskId = parent.Id,
            PublishImmediately = true
        });
        auditBoard.TryClaimNextQueuedTask(t => t.Id == child.Id);
        auditBoard.MarkCompletedManually(child.Id, null, "done");

        string parentWt = Path.Combine(_tempRoot, "parent-wt-mock");
        Directory.CreateDirectory(parentWt);
        auditBoard.BindExecutionContext(parent.Id, "p-sess", parent.Title, "task/p", parentWt);

        // 注入带证据背书的测试修复豁免路径
        auditGovRepo.InsertScopeRevision(new TaskScopeRevision
        {
            TaskId = parent.Id,
            AddedPaths = ["Tests/LegacyTests.cs"],
            ApprovedBy = TaskGovernanceService.EVIDENCE_BACKED_TEST_REPAIR_APPROVAL_SOURCE,
            ApprovalSource = TaskGovernanceService.EVIDENCE_BACKED_TEST_REPAIR_APPROVAL_SOURCE,
            Reason = "修复旧测试",
            Status = Enum_ScopeRevisionStatus.Approved,
            CreatedAtUtc = DateTimeOffset.UtcNow
        });

        FakeLocalCommitVcs mockCommitVcs = new(parentWt, supportsLocalCommit: true);
        SummaryReturningAdapter auditAdapter = new("audit-pass", """{"verdict":"Passed","summary":"audit ok","findings":[]}""");
        ParentIndependentAuditService auditSvc = new(
            auditBoard,
            new HarnessAdapterRegistry([auditAdapter]),
            mockCommitVcs,
            gitRunner,
            auditGov,
            NullLogger<ParentIndependentAuditService>.Instance);

        ParentIndependentAuditResult auditRes = await auditSvc.RunAuditRoundAsync(parent.Id, CancellationToken.None);
        Assert.True(auditRes.Succeeded, auditRes.Summary);
        Assert.NotNull(mockCommitVcs.LastCapturedExemptions);
        Assert.Contains("Tests/LegacyTests.cs", mockCommitVcs.LastCapturedExemptions!);
    }

    // 行为: WorkflowExitConditionHelper 在 task_bound 与 session_local 两种载体下的拒绝计数、上限升级与诊断码完全一致
    [Fact]
    public async Task WorkflowExitConditionHelper_ProducesIdenticalRejectionAndEscalationDiagnosticsAcrossCarriers()
    {
        const string exitYaml = """
            schemaVersion: 1
            id: dual-carrier-exit
            name: 双载体退出门禁一致性测试
            kind: workflow
            entry: review
            steps:
              - id: review
                kind: agent
                workspace: read_only
                session: reuse
                prompt: 请提交 review.json
                outputs:
                  - path: review.json
                    required: true
                exitConditions:
                  match: all
                  maxRejections: 2
                  checks:
                    - kind: required_outputs
                    - kind: verdict
                      artifactPath: review.json
                      maxBlockingFindings: 0
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;

        // 1) session_local 载体
        string slHome = Path.Combine(_tempRoot, "sl-parity-home");
        SessionLocalWorkflowService slSvc = new(slHome);
        Assert.True(slSvc.CreateLibraryStore().Save("dual-carrier-exit", exitYaml, WorkflowSaveScope.Global).Succeeded);

        SessionLocalWorkflowOperationResult slStart = slSvc.StartRun(new SessionLocalWorkflowStartRequest
        {
            WorkflowRef = "global:dual-carrier-exit",
            SessionId = "sl-sess"
        });
        Assert.True(slStart.Succeeded);
        string slToken = slStart.Run!.CurrentStepToken!;

        SessionLocalWorkflowOperationResult slRej1 = slSvc.AdvanceFromAgent(slStart.Run.RunId, new SessionLocalWorkflowAdvanceRequest
        {
            StepToken = slToken,
            Summary = "missing"
        });
        SessionLocalWorkflowOperationResult slEsc2 = slSvc.AdvanceFromAgent(slStart.Run.RunId, new SessionLocalWorkflowAdvanceRequest
        {
            StepToken = slToken,
            Summary = "still missing"
        });

        // 2) task_bound 载体
        using TaskBoundHarness tb = new(_tempRoot);
        tb.SaveRepoWorkflow("dual-carrier-exit", exitYaml);

        TaskItem task = tb.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "task_bound 退出门禁一致性",
            WorkflowId = "repo:dual-carrier-exit",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });
        TaskItem claimed = tb.BoardService.TryClaimNextQueuedTask(tb.Coordinator.CanDispatchTask)!;
        await tb.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        string tbRunId = tb.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        string tbToken = tb.WorkflowRepo.GetRun(tbRunId)!.CurrentStepToken!;

        WorkflowTaskOperationResult tbRej1 = await tb.WorkflowCoordinator.AdvanceFromAgentAsync(tbRunId, new WorkflowAdvanceRequest
        {
            StepToken = tbToken,
            Summary = "missing"
        }, CancellationToken.None);
        WorkflowTaskOperationResult tbEsc2 = await tb.WorkflowCoordinator.AdvanceFromAgentAsync(tbRunId, new WorkflowAdvanceRequest
        {
            StepToken = tbToken,
            Summary = "still missing"
        }, CancellationToken.None);

        // 对比第 1 次拒绝
        Assert.False(slRej1.Succeeded);
        Assert.False(tbRej1.Succeeded);
        Assert.Equal(WorkflowRunStatus.Running, slRej1.Run!.Status);
        Assert.Equal(WorkflowRunStatus.Running, tbRej1.Run!.Status);
        Assert.Equal(slToken, slRej1.Run.CurrentStepToken);
        Assert.Equal(tbToken, tbRej1.Run.CurrentStepToken);
        Assert.Equal(1, slRej1.Executions.Single().AdvanceRejectionCount);
        Assert.Equal(1, tbRej1.Executions.Single().AdvanceRejectionCount);
        Assert.Equal(
            slRej1.Diagnostics.Select(d => d.Code).ToArray(),
            tbRej1.Diagnostics.Select(d => d.Code).ToArray());
        Assert.Equal(["EXIT_CONDITION_FAILED"], tbRej1.Diagnostics.Select(d => d.Code).ToArray());

        // 对比第 2 次超限升级
        Assert.False(slEsc2.Succeeded);
        Assert.False(tbEsc2.Succeeded);
        Assert.Equal(WorkflowRunStatus.Escalated, slEsc2.Run!.Status);
        Assert.Equal(WorkflowRunStatus.Escalated, tbEsc2.Run!.Status);
        Assert.Null(slEsc2.Run.CurrentStepToken);
        Assert.Null(tbEsc2.Run.CurrentStepToken);
        Assert.Equal(2, slEsc2.Executions.Single().AdvanceRejectionCount);
        Assert.Equal(2, tbEsc2.Executions.Single().AdvanceRejectionCount);
        Assert.Equal("ExitConditionEscalated", slEsc2.Executions.Single().TransitionEdgeKind);
        Assert.Equal("ExitConditionEscalated", tbEsc2.Executions.Single().TransitionEdgeKind);
        Assert.Equal(WorkflowTargets.Escalate, slEsc2.Executions.Single().NextStepId);
        Assert.Equal(WorkflowTargets.Escalate, tbEsc2.Executions.Single().NextStepId);
        Assert.Equal(
            slEsc2.Diagnostics.Select(d => d.Code).ToArray(),
            tbEsc2.Diagnostics.Select(d => d.Code).ToArray());
        Assert.Equal(["EXIT_CONDITION_ESCALATED", "EXIT_CONDITION_FAILED"], tbEsc2.Diagnostics.Select(d => d.Code).ToArray());
    }

    // 行为: WorkflowCoordinator._runAdvanceGates 高并发终态推进与清理压力测试（0 次 ObjectDisposedException 且终态后字典条目归零释放）
    [Fact]
    public async Task WorkflowCoordinator_RunAdvanceGates_HighConcurrencyTerminalCleanup_ZeroObjectDisposedExceptions()
    {
        // 1) RefCountedAsyncLock 生命周期直接验证
        RefCountedAsyncLock unitLock = new();
        Assert.True(unitLock.TryAddRef());
        Assert.True(unitLock.TryAddRef());
        Assert.Equal(2, unitLock.RefCount);
        unitLock.MarkRetired();
        Assert.False(unitLock.TryAddRef());
        unitLock.ReleaseRef();
        Assert.False(unitLock.IsDisposed);
        unitLock.ReleaseRef();
        Assert.True(unitLock.IsDisposed);

        // 2) WorkflowCoordinator 高并发终态推进压力测试
        using TaskBoundHarness h = new(_tempRoot);
        const string simpleYaml = """
            schemaVersion: 1
            id: fast-complete-stress
            name: 高并发终态门控压力测试
            kind: workflow
            entry: work
            steps:
              - id: work
                kind: agent
                workspace: read_only
                session: reuse
                prompt: 快速完成
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("fast-complete-stress", simpleYaml);

        const int runCount = 12;
        const int concurrentCallersPerRun = 24;
        ConcurrentBag<Exception> unexpectedExceptions = [];

        for (int r = 0; r < runCount; r++)
        {
            TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
            {
                Title = $"并发压力工单-{r}",
                WorkflowId = "repo:fast-complete-stress",
                AdapterName = "primary",
                Model = "model-a",
                PublishImmediately = true
            });
            TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(t => t.Id == task.Id)!;
            await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

            string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
            string token = h.WorkflowRepo.GetRun(runId)!.CurrentStepToken!;

            using ManualResetEventSlim startGate = new(false);
            Task<WorkflowTaskOperationResult>[] tasks = Enumerable.Range(0, concurrentCallersPerRun).Select(i => Task.Run(async () =>
            {
                startGate.Wait();
                try
                {
                    return await h.WorkflowCoordinator.AdvanceFromAgentAsync(
                        runId,
                        new WorkflowAdvanceRequest
                        {
                            StepToken = token,
                            Summary = $"caller-{i}"
                        },
                        CancellationToken.None);
                }
                catch (Exception ex)
                {
                    unexpectedExceptions.Add(ex);
                    throw;
                }
            })).ToArray();

            startGate.Set();
            WorkflowTaskOperationResult[] results = await Task.WhenAll(tasks);

            Assert.Equal(1, results.Count(x => x.Succeeded));
            Assert.Equal(concurrentCallersPerRun - 1, results.Count(x => !x.Succeeded));
            Assert.Equal(WorkflowRunStatus.Completed, h.WorkflowRepo.GetRun(runId)!.Status);
        }

        Assert.DoesNotContain(unexpectedExceptions, ex => ex is ObjectDisposedException);
        Assert.Empty(unexpectedExceptions);
        Assert.Equal(0, h.WorkflowCoordinator.ActiveAdvanceGateCount);
    }

    private sealed class SummaryReturningAdapter(string name, string summaryText) : IHarnessAdapter
    {
        private int _seq;
        public string Name => name;
        public bool IsAvailable => true;
        public string StatusSummary => "ok";

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            string id = $"{name}-{Interlocked.Increment(ref _seq)}";
            return Task.FromResult(new AdapterLaunchResult { SessionId = id, SessionTitle = request.SessionTitle });
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterSessionStatus
            {
                RunState = Enum_SessionRunState.Exited,
                Summary = summaryText
            });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> ArchiveSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class StubProcessRunner(Func<string, IReadOnlyList<string>, string?, CommandExecutionResult> handler) : IProcessRunner
    {
        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken = default)
            => Task.FromResult(handler(fileName, arguments, workingDirectory));

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken = default)
            => Task.FromResult(handler("shell", [shellCommand], workingDirectory));
    }

    private sealed class FakeLocalCommitVcs(string worktreePath, bool supportsLocalCommit) : IVcsWorkspaceProvider
    {
        public IReadOnlyList<string>? LastCapturedExemptions { get; private set; }

        public VcsCapabilities Capabilities { get; } = new()
        {
            VcsKind = Enum_VcsKind.Git,
            EffectiveIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            SupportsLocalCommit = supportsLocalCommit,
            SupportsAutoStageCommit = true
        };

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) => Task.FromResult<string?>("base-sha");
        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(new VcsWorkspaceLease { WorkspacePath = worktreePath, BranchName = "task/mock", BaselineId = "base-sha" });
        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken) => Task.CompletedTask;
        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>(["Src/A.cs"], StringComparer.OrdinalIgnoreCase));

        public Task<VcsPrepareCandidateResult> PrepareCandidateAsync(
            TaskItem task,
            string? commitSummary,
            IReadOnlyList<string>? allowedScopes,
            IReadOnlyList<string>? excludedScopes,
            IReadOnlyList<string>? approvedExcludedExemptions,
            CancellationToken cancellationToken)
        {
            LastCapturedExemptions = approvedExcludedExemptions;
            return Task.FromResult(VcsPrepareCandidateResult.NoOp);
        }

        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(new VcsCandidateSnapshot
            {
                BaselineId = "base-sha",
                Fingerprint = "fp-mock-clean",
                IsClean = true,
                ChangedPaths = ["Src/A.cs"]
            });

        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) => Task.FromResult<byte[]?>(null);
        public Task<VcsApplyResult> ApplyToBaselineAsync(TaskItem task, VcsCandidateSnapshot? expectedSubmittedCandidate, Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard, CancellationToken cancellationToken)
            => Task.FromResult(new VcsApplyResult { Succeeded = true });
        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
    }

    private sealed class TaskBoundHarness : IDisposable
    {
        public string RepoRoot { get; }
        public BoardProjectConfig Config { get; }
        public SqliteTaskRepository TaskRepo { get; }
        public SqliteWorkflowRunRepository WorkflowRepo { get; }
        public TaskBoardService BoardService { get; }
        public TaskGovernanceService GovernanceService { get; }
        public TaskStorageService StorageService { get; }
        public WorkflowCoordinator WorkflowCoordinator { get; }
        public TaskExecutionCoordinator Coordinator { get; }

        public TaskBoundHarness(string parentTempRoot)
        {
            string root = Path.Combine(parentTempRoot, $"tb-{Guid.NewGuid():N}");
            RepoRoot = Path.Combine(root, "repo");
            string dataDir = Path.Combine(root, "data");
            string globalWfDir = Path.Combine(root, "global-wf");
            Directory.CreateDirectory(RepoRoot);
            Directory.CreateDirectory(dataDir);
            Directory.CreateDirectory(globalWfDir);

            Config = new BoardProjectConfig
            {
                RepositoryId = "tb-dedup-repo",
                RepositoryName = "TbDedupRepo",
                RepositoryRoot = RepoRoot,
                DataDirectory = dataDir,
                WorktreeRoot = Path.Combine(root, "wt"),
                DefaultAdapter = "primary",
                DefaultModel = "model-a",
                ReviewPolicy = Enum_ReviewPolicy.None,
                RequireTestBeforeSubmit = false,
                RequireParentAuditRound = false,
                MaxConcurrency = 4
            };
            string dbPath = Config.ResolveDatabasePath();
            TaskRepo = new SqliteTaskRepository(dbPath);
            TaskRepo.Initialize();
            WorkflowRepo = new SqliteWorkflowRunRepository(TaskRepo);
            WorkflowRepo.Initialize();

            BoardChangeNotifier notifier = new();
            TagService tagSvc = new(new SqliteTagRepository(dbPath), notifier);
            TaskAttachmentService attSvc = new(new SqliteTaskAttachmentRepository(dbPath), TaskRepo, Config, notifier);
            StorageService = new TaskStorageService(TaskRepo, Config, notifier, attSvc);
            TaskMessageService msgSvc = new(TaskRepo, new SqliteTaskMessageRepository(dbPath), notifier);
            GovernanceService = new TaskGovernanceService(TaskRepo, new SqliteTaskGovernanceRepository(TaskRepo), Config, StorageService, notifier, msgSvc);
            BoardRuntimeController runtime = new(Config, notifier);
            BoardService = new TaskBoardService(
                TaskRepo,
                Config,
                notifier,
                tagService: tagSvc,
                messageService: msgSvc,
                runtimeController: runtime,
                attachmentService: attSvc,
                storageService: StorageService,
                governanceService: GovernanceService);

            FakeLocalCommitVcs vcs = new(RepoRoot, supportsLocalCommit: true);
            HarnessAdapterRegistry registry = new([new SummaryReturningAdapter("primary", "ok")]);
            SessionWakeHub wakeHub = new(notifier);
            CollaborationWaitHub collabHub = new(BoardService, msgSvc, notifier);
            MergeWaitHub mergeHub = new(BoardService, notifier);
            WorkflowWaitHub wfHub = new(notifier);
            AdapterPromptProfileResolver profileResolver = new(registry, BoardService);
            ProcessRunner runner = new();
            TaskDeliveryGateService gateSvc = new(BoardService, vcs, GovernanceService, storageService: StorageService);

            WorkflowCoordinator = new WorkflowCoordinator(
                BoardService,
                WorkflowRepo,
                vcs,
                registry,
                profileResolver,
                gateSvc,
                wfHub,
                runner,
                globalWfDir,
                NullLogger<WorkflowCoordinator>.Instance,
                governanceService: GovernanceService,
                storageService: StorageService,
                tagService: tagSvc,
                mergeWaitHub: mergeHub);

            Coordinator = new TaskExecutionCoordinator(
                BoardService,
                gitManager: null,
                registry,
                wakeHub,
                NullLogger<TaskExecutionCoordinator>.Instance,
                tagSvc,
                collabHub,
                mergeHub,
                msgSvc,
                promptProfileResolver: profileResolver,
                vcsProvider: vcs,
                governanceService: GovernanceService,
                deliveryGateService: gateSvc);
            Coordinator.AttachWorkflowCoordinator(WorkflowCoordinator);
            WorkflowCoordinator.AttachTaskCoordinator(Coordinator);
        }

        public void SaveRepoWorkflow(string bareId, string yaml)
        {
            string dir = Path.Combine(RepoRoot, ".agentboard", "workflows");
            Directory.CreateDirectory(dir);
            File.WriteAllText(Path.Combine(dir, $"{bareId}.yaml"), yaml, new UTF8Encoding(false));
        }

        public void Dispose()
        {
            Coordinator.Dispose();
            WorkflowCoordinator.Dispose();
        }
    }

    // 行为: IndependentDiffReviewService 对 Codex 独立审查经档位解析不再硬编码传 -m flash，接入瞬时重试且 WorkflowCoordinator.StepUsageQueryTimeout 为 10s
    [Fact]
    public async Task IndependentDiffReviewService_CodexNeverPassesFlashFlag_RetriesTransientFailure_AndStepUsageTimeoutIs10s()
    {
        // 1) 校验 WorkflowCoordinator.StepUsageQueryTimeout 已提升为 10 秒
        FieldInfo? timeoutField = typeof(WorkflowCoordinator).GetField(
            "StepUsageQueryTimeout",
            BindingFlags.NonPublic | BindingFlags.Static);
        Assert.NotNull(timeoutField);
        Assert.Equal(TimeSpan.FromSeconds(10), Assert.IsType<TimeSpan>(timeoutField!.GetValue(null)));

        // 2) 真实 CliHarnessAdapter(Codex) 下使用默认 IndependentDiffReview(Model="flash", 未配 UserModelTiers) 绝不透传 -m flash
        string repoRoot = Path.Combine(_tempRoot, "codex-diff-repo");
        Directory.CreateDirectory(repoRoot);
        await File.WriteAllTextAsync(Path.Combine(repoRoot, "Demo.cs"), "public class Demo { public int V => 1; }\n", Encoding.UTF8);

        string capturedArgsFile = Path.Combine(_tempRoot, "codex-diff-args.txt");
        string codexStubExe = CreateCodexVerdictArgsCaptureStub(_tempRoot, "codex-diff-stub", capturedArgsFile);

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "codex-diff-repo",
            RepositoryName = "CodexDiffRepo",
            RepositoryRoot = repoRoot,
            DataDirectory = Path.Combine(_tempRoot, "codex-diff-data"),
            WorktreeRoot = Path.Combine(_tempRoot, "codex-diff-wt"),
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            DefaultAdapter = AdapterConsts.ADAPTER_CODEX,
            DefaultModel = "pro",
            ReviewPolicy = Enum_ReviewPolicy.Agent,
            DispatchLaunchTimeoutSeconds = 30,
            DispatchLaunchMaxRetries = 2,
            DispatchLaunchRetryBaseDelayMs = 1,
            IndependentDiffReview = new IndependentDiffReviewConfig
            {
                Enabled = true,
                AdapterName = AdapterConsts.ADAPTER_CODEX,
                // 默认 Model="flash" 且未配置 UserModelTiers.Flash
                PollIntervalMs = 20,
                TimeoutSeconds = 30,
                MaxDiffBytes = 16 * 1024,
                RequirePassedVerdict = true
            }
        };

        string dbPath = cfg.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, cfg, notifier);
        TaskStorageService storage = new(taskRepo, cfg, notifier, att);
        TaskGovernanceService gov = new(taskRepo, govRepo, cfg, storage, notifier);
        TaskBoardService board = new(taskRepo, cfg, notifier, attachmentService: att, storageService: storage, governanceService: gov);
        DirectorySnapshotWorkspaceProvider dirVcs = new(cfg);

        using CliHarnessAdapter codexAdapter = new(
            CliHarnessProfile.CreateCodexProfile(executable: codexStubExe),
            repoRoot);
        FlakyReviewAdapter flakyAdapter = new("flaky-codex", failCount: 1);
        HarnessAdapterRegistry registry = new([codexAdapter, flakyAdapter]);

        IndependentDiffReviewService reviewSvc = new(
            board,
            registry,
            dirVcs,
            new StubProcessRunner((_, _, _) => new CommandExecutionResult { ExitCode = 1 }),
            gov)
        {
            DispatchRetryDelayAsync = static (_, _) => Task.CompletedTask
        };

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "Codex 独立审查禁止 -m flash 测试",
            AdapterName = AdapterConsts.ADAPTER_CODEX,
            Model = "flash",
            AutoMerge = true,
            AllowedScopes = ["Demo.cs"],
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == task.Id);
        VcsWorkspaceLease lease = await dirVcs.IsolateAsync(task, CancellationToken.None);
        board.BindExecutionContext(task.Id, "dev-codex-1", task.Title, branchName: null, worktreePath: lease.WorkspacePath);
        await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "Demo.cs"), "public class Demo { public int V => 2; }\n", Encoding.UTF8);

        TaskItem runningTask = board.GetTaskDetail(task.Id)!.Task;
        VcsCandidateSnapshot snap = await dirVcs.CaptureCandidateAsync(runningTask, CancellationToken.None);

        IndependentDiffReviewResult codexRes = await reviewSvc.ReviewCandidateAsync(runningTask, snap, CancellationToken.None);
        Assert.True(codexRes.Passed, codexRes.Summary);
        Assert.Equal(Enum_ReviewVerdict.Passed, codexRes.Verdict);

        string capturedArgs = await TestCliStubHelper.WaitForCaptureFileAsync(
            capturedArgsFile,
            requiredMarker: null);
        Assert.DoesNotContain("-m flash", capturedArgs, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain(" flash ", $" {capturedArgs} ", StringComparison.OrdinalIgnoreCase);

        // 3) 瞬时启动失败接入 LaunchWithRetryAsync 自动重试并成功
        cfg.IndependentDiffReview.AdapterName = "flaky-codex";
        IndependentDiffReviewResult retryRes = await reviewSvc.ReviewCandidateAsync(runningTask, snap, CancellationToken.None);
        Assert.True(retryRes.Passed, retryRes.Summary);
        Assert.Equal(2, flakyAdapter.LaunchAttempts);
        Assert.NotEqual("flash", flakyAdapter.LastModelOverride);

        await dirVcs.ReleaseIsolationAsync(runningTask, deleteBranch: false, CancellationToken.None);
    }

    private static string CreateCodexVerdictArgsCaptureStub(string directory, string baseName, string captureFile)
    {
        Directory.CreateDirectory(directory);
        string tmpFile = $"{captureFile}.tmp";
        if (OperatingSystem.IsWindows())
        {
            string path = Path.Combine(directory, $"{baseName}.cmd");
            StringBuilder sb = new();
            sb.Append("@echo off\r\n");
            sb.Append($"> \"{tmpFile}\" echo %*\r\n");
            // 先输出 verdict JSON 再排空 stdin 与留出短暂退出缓冲，防止高负载下子进程 HasExited 先于父进程异步 stdout 排空到达
            sb.Append("echo {\"verdict\":\"Passed\",\"summary\":\"codex stub review ok\",\"findings\":[]}\r\n");
            // 排空 stdin 直到父进程 WriteUtf8PromptToStdinAsync 关闭管道，防止 2 核 Windows CI 下早退触发 IOException（The pipe is being closed）
            sb.Append("findstr \"^\" >nul 2>nul\r\n");
            sb.Append($"move /Y \"{tmpFile}\" \"{captureFile}\" >nul\r\n");
            sb.Append("ping -n 2 127.0.0.1 >nul\r\n");
            sb.Append("exit /b 0\r\n");
            File.WriteAllText(path, sb.ToString(), Encoding.ASCII);
            return path;
        }
        else
        {
            string path = Path.Combine(directory, $"{baseName}.sh");
            StringBuilder sb = new();
            sb.Append("#!/bin/sh\n");
            sb.Append($"printf '%s\\n' \"$*\" > \"{tmpFile}\"\n");
            sb.Append("printf '%s\\n' '{\"verdict\":\"Passed\",\"summary\":\"codex stub review ok\",\"findings\":[]}'\n");
            sb.Append("[ ! -t 0 ] && cat > /dev/null\n");
            sb.Append($"mv -f \"{tmpFile}\" \"{captureFile}\"\n");
            sb.Append("sleep 0.3\n");
            sb.Append("exit 0\n");
            File.WriteAllText(path, sb.ToString(), new UTF8Encoding(false));
            File.SetUnixFileMode(path, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
            return path;
        }
    }

    private sealed class FlakyReviewAdapter(string name, int failCount) : IHarnessAdapter
    {
        private int _attempts;
        public int LaunchAttempts => Volatile.Read(ref _attempts);
        public string? LastModelOverride { get; private set; }
        public string Name => name;
        public bool IsAvailable => true;
        public string StatusSummary => "ok";

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            int attempt = Interlocked.Increment(ref _attempts);
            LastModelOverride = request.ModelOverride;
            if (attempt <= failCount)
            {
                throw new TimeoutException("模拟瞬时拉起超时");
            }

            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = $"{name}-sess-{attempt}",
                SessionTitle = request.SessionTitle
            });
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus
            {
                RunState = Enum_SessionRunState.Exited,
                Summary = """{"verdict":"Passed","summary":"retried ok","findings":[]}"""
            });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }
}
