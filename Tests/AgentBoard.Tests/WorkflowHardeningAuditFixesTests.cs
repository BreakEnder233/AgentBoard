using System.Text;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Protocol;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.Data.Sqlite;
using Xunit;

namespace AgentBoard.Tests;

/// <summary>
/// 针对工作流全链路审计检出的核心缺陷补齐确定性回归覆盖：
/// 1) 工作流 Reopen 绝不误把只读评审会话当成可写作者热续跑；
/// 2) OrchestratorAccessGuard 认可引擎派生的父单 Arbitration 仲裁会话，同时持续拦截子单工人越权；
/// 3) WorkflowPolicyEvaluator 从 kind: approval（OnApprove 边）自动推导 human_approval 能力；
/// 4) ParentHierarchyValidator 统计父单子单上限时排除 Cancelled 子单；
/// 5) ScanExecutionHistory 不被只读辅助步（如 upload_visual_proof）覆写实现会话，reviewer_independent 严格防绕过；
/// 6) StepDomainAttempts（{{step.domainAttempt}}）在子流程重入与 Escalated 恢复时归零，且 Deliver 升级恢复切入 onMergeFail；
/// 7) ReuseDeltaVolatileStepPrompt 放宽至 2048B，不再截断超 480B 的失败摘要与审查报告路径。
/// </summary>
public sealed class WorkflowHardeningAuditFixesTests : IDisposable
{
    private readonly string _tempRoot;

    public WorkflowHardeningAuditFixesTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-wf-audit-fixes-{Guid.NewGuid():N}");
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
            // 忽略临时目录清理竞争。
        }
    }

    // 行为: 已完工工作流工单停留在只读评审会话时，ResolvePreferredReopenWorkerSessionId 必须跳过只读/评审会话并命中真正的可写作者会话
    [Fact]
    public void ReopenWorkerSessionResolver_SkipsReadOnlyAndReviewSessions_SelectsAuthorSession()
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        TaskItem workflowTask = new()
        {
            Id = 124,
            Title = "工作流重开作者解析测试",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            Status = Enum_TaskStatus.Done,
            SessionId = "sess-reviewer-ro",
            SessionLaunchedReadOnly = true,
            CreatorSessionId = "sess-creator",
            SessionIds = ["sess-explore-ro", "sess-author-rw", "sess-reviewer-ro"],
            SessionRecords =
            [
                new TaskSessionRecord("sess-explore-ro", "paseo", "pro", "explore", now.AddMinutes(-15), Purpose: null, IsReadOnly: true),
                new TaskSessionRecord("sess-author-rw", "paseo", "pro", "implement", now.AddMinutes(-10), Purpose: null, IsReadOnly: false),
                new TaskSessionRecord("sess-reviewer-ro", "paseo", "pro", "verify_and_review/review", now.AddMinutes(-2), Purpose: null, IsReadOnly: true)
            ]
        };

        string? resolved = TaskBoardService.ResolvePreferredReopenWorkerSessionId(workflowTask);
        Assert.Equal("sess-author-rw", resolved);

        // 兼容老库数据（SessionRecords 尚无 IsReadOnly=true 标记，仅靠 StepId 与 task.SessionLaunchedReadOnly）
        TaskItem legacyWorkflowTask = new()
        {
            Id = 125,
            Title = "兼容老库工作流重开作者解析测试",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            Status = Enum_TaskStatus.Done,
            SessionId = "sess-legacy-review",
            SessionLaunchedReadOnly = false,
            SessionIds = ["sess-legacy-impl", "sess-legacy-upload", "sess-legacy-review"],
            SessionRecords =
            [
                new TaskSessionRecord("sess-legacy-impl", "paseo", "pro", "implement_visual_asset", now.AddMinutes(-20)),
                new TaskSessionRecord("sess-legacy-upload", "paseo", "pro", "visual_qa_gate/upload_visual_proof", now.AddMinutes(-5)),
                new TaskSessionRecord("sess-legacy-review", "paseo", "pro", "visual_qa_gate/visual_blind_review", now.AddMinutes(-1))
            ]
        };

        string? legacyResolved = TaskBoardService.ResolvePreferredReopenWorkerSessionId(legacyWorkflowTask);
        Assert.Equal("sess-legacy-impl", legacyResolved);
    }

    // 行为: OrchestratorAccessGuard 认可父单记录中的 Arbitration 仲裁会话及其专属能力令牌，缺令牌或子单施工会话越权均严格拒绝
    [Fact]
    public void OrchestratorAccessGuard_AuthorizesParentArbitrationSession_WhileBlockingChildWorker()
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        (string arbToken, string arbTokenHash) = OrchestratorTokenHelper.IssueToken();
        TaskItem parent = new()
        {
            Id = 86,
            Title = "父单 #86",
            Status = Enum_TaskStatus.Blocked,
            CreatorSessionId = "sess-original-designer",
            SessionRecords =
            [
                new TaskSessionRecord(
                    "sess-auto-arb-1",
                    "paseo",
                    "pro",
                    StepId: "arbitration",
                    CreatedAtUtc: now,
                    Purpose: "Arbitration",
                    IsReadOnly: false,
                    OrchestratorTokenHash: arbTokenHash)
            ]
        };
        TaskItem child = new()
        {
            Id = 95,
            ParentTaskId = 86,
            Title = "子单 #95",
            Status = Enum_TaskStatus.Running,
            SessionId = "sess-child-worker",
            WorktreePath = Path.Combine(_tempRoot, "wt-95")
        };

        OrchestratorIdentity arbIdentity = OrchestratorAccessGuard.AuthorizeOrchestratorAction(
            child,
            parent,
            new OrchestratorCallerIdentity(
                CallerSessionId: "sess-auto-arb-1",
                CallerRole: "orchestrator",
                CallerCwd: _tempRoot,
                OrchestratorToken: arbToken,
                CallerAdapterName: "paseo"),
            stepExecutions: null,
            actionName: "gov approve-expand");

        Assert.Equal(OrchestratorIdentity.KindParentSession, arbIdentity.Kind);
        Assert.Equal("sess-auto-arb-1", arbIdentity.SessionId);
        Assert.Equal(86, arbIdentity.ParentTaskId);

        // 零泄漏：公开 JSON 序列化 TaskSessionRecord 严禁输出 orchestratorTokenHash
        string serializedSessionRecord = System.Text.Json.JsonSerializer.Serialize(parent.SessionRecords[0]);
        Assert.DoesNotContain("orchestratorToken", serializedSessionRecord, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain(arbTokenHash, serializedSessionRecord, StringComparison.Ordinal);

        // 持久化往返：SqliteTaskRepository 仍须完整保存并恢复 IsReadOnly 与 OrchestratorTokenHash
        string dbPath = Path.Combine(_tempRoot, "arb-token-roundtrip.db");
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        taskRepo.InsertTask(parent);
        TaskItem? loadedParent = taskRepo.GetTask(parent.Id);
        Assert.NotNull(loadedParent);
        TaskSessionRecord reloadedRec = Assert.Single(loadedParent!.SessionRecords);
        Assert.Equal(arbTokenHash, reloadedRec.OrchestratorTokenHash);
        Assert.Equal("Arbitration", reloadedRec.Purpose);

        // 缺少能力令牌仍必须被 ORCHESTRATOR_TOKEN_INVALID 拦截（零安全退化）
        GovernanceGateException missingTokenEx = Assert.Throws<GovernanceGateException>(() =>
            OrchestratorAccessGuard.AuthorizeOrchestratorAction(
                child,
                parent,
                new OrchestratorCallerIdentity(
                    CallerSessionId: "sess-auto-arb-1",
                    CallerRole: "orchestrator",
                    CallerCwd: _tempRoot,
                    OrchestratorToken: null,
                    CallerAdapterName: "paseo"),
                stepExecutions: null,
                actionName: "gov approve-expand"));
        Assert.Equal(CliErrorCodes.ORCHESTRATOR_TOKEN_INVALID, missingTokenEx.Code);

        GovernanceGateException workerEx = Assert.Throws<GovernanceGateException>(() =>
            OrchestratorAccessGuard.AuthorizeOrchestratorAction(
                child,
                parent,
                new OrchestratorCallerIdentity(
                    CallerSessionId: "sess-child-worker",
                    CallerRole: "orchestrator",
                    CallerCwd: _tempRoot,
                    OrchestratorToken: arbToken,
                    CallerAdapterName: "paseo"),
                stepExecutions: null,
                actionName: "gov approve-expand"));
        Assert.Equal(CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN, workerEx.Code);
    }

    // 行为: WorkflowPolicyEvaluator 从 kind: approval 的 OnApprove 边自动推导 human_approval 能力，缺失 approval 节点时仍拦截
    [Fact]
    public void WorkflowPolicyEvaluator_DerivesHumanApprovalFromApprovalStep_AndRejectsBypass()
    {
        string repoRoot = Path.Combine(_tempRoot, "policy-repo");
        string globalRoot = Path.Combine(_tempRoot, "policy-global");
        Directory.CreateDirectory(Path.Combine(repoRoot, ".agentboard", "workflows"));
        Directory.CreateDirectory(globalRoot);

        const string validYaml = """
            schemaVersion: 1
            id: visual-with-approval
            name: 带人工终审的视觉交付流
            kind: workflow
            entry: impl
            maxTotalSteps: 20
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                evidenceKind: code
                prompt: 实现
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                verifyPreset: default
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: review
                onFail: impl
              - id: review
                kind: agent
                workspace: read_only
                session: reuse
                sessionKey: reviewer
                model: pro
                evidenceKind: review
                governanceBridge: record_review
                prompt: 独立盲审
                outputs:
                  - path: reviews/r{{step.globalAttempt}}.md
                    required: true
                next: gate
              - id: gate
                kind: verify
                mode: check
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: human_approval
                onFail: impl
                checks:
                  - kind: verdict
                    artifactPath: reviews/r{{steps.review.globalAttempt}}.md
                    maxBlockingFindings: 0
                  - kind: workspace_clean
                  - kind: reviewer_independent
                    requireCandidateMatch: true
              - id: human_approval
                kind: approval
                prompt: 请人工终审
                onApprove: deliver
                onReject: impl
                maxIterations: 3
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: auto
            """;
        File.WriteAllText(Path.Combine(repoRoot, ".agentboard", "workflows", "visual-with-approval.yaml"), validYaml, TestGitHelper.Utf8NoBom);

        string noApprovalYaml = validYaml
            .Replace("id: visual-with-approval", "id: visual-no-approval", StringComparison.Ordinal)
            .Replace("onPass: human_approval", "onPass: deliver", StringComparison.Ordinal)
            .Replace("""
              - id: human_approval
                kind: approval
                prompt: 请人工终审
                onApprove: deliver
                onReject: impl
                maxIterations: 3
                onMaxIterations: $escalate
            """, string.Empty, StringComparison.Ordinal);
        File.WriteAllText(Path.Combine(repoRoot, ".agentboard", "workflows", "visual-no-approval.yaml"), noApprovalYaml, TestGitHelper.Utf8NoBom);

        WorkflowLibraryStore library = new(globalRoot, repoRoot);
        BoardProjectConfig cfg = new()
        {
            RepositoryId = "policy-repo",
            RepositoryName = "PolicyRepo",
            RepositoryRoot = repoRoot,
            DataDirectory = Path.Combine(_tempRoot, "policy-data"),
            WorkflowPolicies =
            [
                new WorkflowPolicyRule
                {
                    Id = "require-human-approval",
                    Enabled = true,
                    Match = new WorkflowPolicyMatch { Tags = ["visual-qa"] },
                    RequireCapabilities = ["code_verify", "independent_review", "human_approval"],
                    MinReviewModelTier = "pro"
                }
            ]
        };

        WorkflowPolicyContext ctx = new()
        {
            Config = cfg,
            Stage = WorkflowPolicyEvaluationStage.CreateOrUpdate,
            TaskTags = ["visual-qa"],
            DefaultModel = "pro"
        };

        WorkflowCompileResult validCompiled = library.LoadAndCompile("repo:visual-with-approval");
        Assert.True(validCompiled.Succeeded, string.Join("; ", validCompiled.Diagnostics.Select(d => d.Message)));
        WorkflowPolicyEvaluationResult passEval = WorkflowPolicyEvaluator.EvaluateGraph(validCompiled.Graph!, ctx);
        Assert.True(passEval.Passed, string.Join("; ", passEval.Violations.Select(v => v.Message)));

        WorkflowCompileResult missingCompiled = library.LoadAndCompile("repo:visual-no-approval");
        Assert.True(missingCompiled.Succeeded);
        WorkflowPolicyEvaluationResult failEval = WorkflowPolicyEvaluator.EvaluateGraph(missingCompiled.Graph!, ctx);
        Assert.False(failEval.Passed);
        Assert.Contains(failEval.Violations, v =>
            v.Code == "POLICY_MISSING_CAPABILITY"
            && string.Equals(v.MissingCapability, WorkflowPolicyCapabilities.HumanApproval, StringComparison.OrdinalIgnoreCase));
    }

    // 行为: ParentHierarchyValidator 统计父单子工单上限时排除 Cancelled 子单，但活跃子单满 20 仍严格拦截
    [Fact]
    public void ParentHierarchyValidator_ExcludesCancelledChildrenFromSubtaskCap()
    {
        Dictionary<long, TaskItem> taskById = new()
        {
            [98] = new TaskItem { Id = 98, Title = "父单 #98", Status = Enum_TaskStatus.Blocked }
        };

        for (long i = 1; i <= 16; i++)
        {
            taskById[100 + i] = new TaskItem { Id = 100 + i, ParentTaskId = 98, Status = Enum_TaskStatus.Done };
        }
        for (long i = 17; i <= 20; i++)
        {
            taskById[100 + i] = new TaskItem { Id = 100 + i, ParentTaskId = 98, Status = Enum_TaskStatus.Cancelled };
        }

        // 16 活跃 + 4 已取消 -> 允许继续挂新子单
        ParentHierarchyValidator.ValidateParentAssignment(taskById, childTaskId: null, parentTaskId: 98, maxDepth: 4, maxSubtasksPerParent: 20);

        // 再补 4 条活跃子单到 20 条活跃 -> 第 21 条活跃子单必须被拦截
        for (long i = 21; i <= 24; i++)
        {
            taskById[100 + i] = new TaskItem { Id = 100 + i, ParentTaskId = 98, Status = Enum_TaskStatus.Queued };
        }

        InvalidOperationException ex = Assert.Throws<InvalidOperationException>(() =>
            ParentHierarchyValidator.ValidateParentAssignment(taskById, childTaskId: null, parentTaskId: 98, maxDepth: 4, maxSubtasksPerParent: 20));
        Assert.Contains("上限", ex.Message, StringComparison.Ordinal);
    }

    // 行为: ScanExecutionHistory 严禁用只读辅助步（upload_visual_proof）覆写写码实现会话，防止 reviewer_independent 被绕过
    [Fact]
    public void ReviewerIndependentCheck_NotBypassedByReadOnlyUploadHelperStep()
    {
        CompiledWorkflowGraph graph = new()
        {
            WorkflowId = "test:visual-indep",
            Name = "视觉独立性防绕过测试",
            Kind = WorkflowKind.Workflow,
            EntryStepId = "impl",
            Steps =
            [
                new CompiledWorkflowStep { Id = "impl", LocalStepId = "impl", Kind = WorkflowStepKind.Agent, Workspace = WorkflowWorkspaceMode.Isolated, EvidenceKind = WorkflowEvidenceKind.Code },
                new CompiledWorkflowStep { Id = "upload_proof", LocalStepId = "upload_proof", Kind = WorkflowStepKind.Agent, Workspace = WorkflowWorkspaceMode.ReadOnly, EvidenceKind = WorkflowEvidenceKind.Artifact },
                new CompiledWorkflowStep { Id = "visual_review", LocalStepId = "visual_review", Kind = WorkflowStepKind.Agent, Workspace = WorkflowWorkspaceMode.ReadOnly, EvidenceKind = WorkflowEvidenceKind.Review },
                new CompiledWorkflowStep { Id = "verdict_gate", LocalStepId = "verdict_gate", Kind = WorkflowStepKind.Verify, VerifyMode = WorkflowVerifyMode.Check }
            ]
        };

        List<WorkflowStepExecutionRecord> execs =
        [
            new() { ExecutionId = "e1", StepId = "impl", StepKind = WorkflowStepKind.Agent, Status = WorkflowStepExecutionStatus.Completed, SessionId = "sess-author" },
            new() { ExecutionId = "e2", StepId = "upload_proof", StepKind = WorkflowStepKind.Agent, Status = WorkflowStepExecutionStatus.Completed, SessionId = "sess-uploader" },
            new() { ExecutionId = "e3", StepId = "visual_review", StepKind = WorkflowStepKind.Agent, Status = WorkflowStepExecutionStatus.Completed, SessionId = "sess-author", CandidateFingerprint = "fp-1" }
        ];

        WorkflowExecutionHistoryScan scan = WorkflowExitConditionHelper.ScanExecutionHistory(execs, graph, "e4", "verdict_gate");
        Assert.Equal("impl", scan.LatestCompletedImpl?.StepId);
        Assert.Equal("sess-author", scan.LatestCompletedImpl?.SessionId);
        Assert.NotNull(scan.ImplementationSessionIds);
        Assert.Contains("sess-author", scan.ImplementationSessionIds!);
        Assert.DoesNotContain("sess-uploader", scan.ImplementationSessionIds!);

        // 即使历史中误将 reviewer 与 author 绑定同一 SessionId，reviewer_independent 必须严格拦截
        WorkflowCheckEvaluationContext evalCtx = new()
        {
            TemplateContext = new WorkflowTemplateContext { StepId = "verdict_gate", RunId = "wft-1", WorkflowId = graph.WorkflowId },
            CarrierKind = WorkflowCarrierKind.TaskBound,
            CurrentSessionId = "sess-author",
            ImplementationSessionId = scan.LatestCompletedImpl?.SessionId,
            ImplementationStepId = scan.LatestCompletedImpl?.StepId,
            ImplementationSessionIds = scan.ImplementationSessionIds,
            StepSessionIds = scan.StepSessionIds,
            CurrentCandidateFingerprint = "fp-1",
            ReviewerCandidateFingerprint = "fp-1",
            Graph = graph
        };

        WorkflowCheckResult outcome = WorkflowGuardEvaluator.EvaluateCheckItems(
            [new CompiledWorkflowCheckItem { Kind = WorkflowCheckKind.ReviewerIndependent, RequireCandidateMatch = true }],
            WorkflowCheckMatchMode.All,
            evalCtx);
        Assert.False(outcome.Passed);
        Assert.Equal("REVIEWER_NOT_INDEPENDENT", outcome.FailureCode);
    }

    // 行为: StepDomainAttempts（{{step.domainAttempt}}）在子流程重入与 Escalated 恢复时清零，不再出现“第 3/2 轮”误导，且 SQLite 完整持久化往返；Deliver 升级恢复切入 onMergeFail
    [Fact]
    public void StepDomainAttempts_ResetsOnEscalatedRecoveryAndSubflowReentry_AndDeliverEscalationRoutesToOnMergeFail()
    {
        string repoRoot = Path.Combine(_tempRoot, "dom-repo");
        string globalRoot = Path.Combine(_tempRoot, "dom-global");
        Directory.CreateDirectory(Path.Combine(repoRoot, ".agentboard", "workflows"));
        Directory.CreateDirectory(globalRoot);

        const string yaml = """
            schemaVersion: 1
            id: domain-attempt-and-deliver-resume
            name: 域内计数归零与交付升级恢复测试
            kind: workflow
            entry: impl
            maxTotalSteps: 30
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                prompt: 实现
                next: verify_and_review
              - id: verify_and_review
                kind: subflow
                uses: builtin:code-verify-review-loop
                with:
                  maxReviewRounds: "2"
                  autoConvergeAtMaxIterations: "false"
                exits:
                  passed: deliver
                  escalated: $escalate
              - id: deliver
                kind: deliver
                mode: auto
                maxIterations: 1
                onMaxIterations: $escalate
                onMergeFail: fix_merge
              - id: fix_merge
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                prompt: 修复合入冲突
                next: verify_and_review
            """;
        File.WriteAllText(Path.Combine(repoRoot, ".agentboard", "workflows", "domain-attempt-and-deliver-resume.yaml"), yaml, TestGitHelper.Utf8NoBom);

        WorkflowLibraryStore library = new(globalRoot, repoRoot);
        WorkflowCompileResult compiled = library.LoadAndCompile("repo:domain-attempt-and-deliver-resume");
        Assert.True(compiled.Succeeded, string.Join("; ", compiled.Diagnostics.Select(d => d.Message)));
        CompiledWorkflowGraph graph = compiled.Graph!;
        WorkflowRuntimeEngine engine = new();

        WorkflowStartResult started = engine.StartRun(graph, new WorkflowStartOptions
        {
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = 1,
            StorageDirPath = Path.Combine(_tempRoot, "storage")
        });
        Assert.True(started.Succeeded);
        WorkflowRunRecord run = started.Run!;
        WorkflowStepExecutionRecord exec = started.InitialExecution!;

        // impl -> run_tests -> review (R1)
        WorkflowAdvanceResult a1 = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Summary = "impl" });
        exec = a1.NextExecution!;
        WorkflowAdvanceResult a2 = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Succeeded = true, Verdict = "pass", CandidateFingerprint = "fp1" });
        exec = a2.NextExecution!;
        Assert.Equal("verify_and_review/review", exec.StepId);
        Assert.Equal(1, run.StepGlobalAttempts["verify_and_review/review"]);
        Assert.Equal(1, run.StepDomainAttempts["verify_and_review/review"]);

        // 模拟 R1 评审打回 -> fix_review -> run_tests -> review (R2) -> gate 达上限 Escalated
        run.SessionSlots["verify_and_review:reviewer"] = new WorkflowSessionSlot
        {
            SlotKey = "verify_and_review:reviewer",
            SessionId = "rev-1",
            IsReviewRole = true,
            SubflowDomainId = "verify_and_review"
        };
        WorkflowAdvanceResult a3 = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Verdict = "needs_changes" });
        exec = a3.NextExecution!;
        WorkflowAdvanceResult a4 = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Succeeded = false, Verdict = "fail" });
        exec = a4.NextExecution!; // fix_review
        WorkflowAdvanceResult a5 = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Summary = "fix1" });
        exec = a5.NextExecution!; // run_tests
        WorkflowAdvanceResult a6 = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Succeeded = true, Verdict = "pass", CandidateFingerprint = "fp2" });
        exec = a6.NextExecution!; // review R2
        Assert.Equal(2, run.StepGlobalAttempts["verify_and_review/review"]);
        Assert.Equal(2, run.StepDomainAttempts["verify_and_review/review"]);
        WorkflowAdvanceResult a7 = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Verdict = "needs_changes" });
        exec = a7.NextExecution!; // verdict_gate R2
        WorkflowAdvanceResult a8 = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Succeeded = false, Verdict = "fail" });
        Assert.Equal(WorkflowRunStatus.Escalated, run.Status);

        // Escalated 恢复：切入 fix_review，域内计数与评审槽已归零
        WorkflowStartResult resumed = engine.ResumeFailedStep(run, graph, nextSequence: 10);
        Assert.True(resumed.Succeeded);
        Assert.Equal("verify_and_review/fix_review", run.CurrentStepId);
        Assert.False(run.SessionSlots.ContainsKey("verify_and_review:reviewer"));
        Assert.False(run.StepDomainAttempts.ContainsKey("verify_and_review/review"));

        // 再走完 fix_review -> run_tests -> review (R3)：globalAttempt=3 但 domainAttempt=1（渲染为“第 1 轮（上限 2 轮）”）
        exec = resumed.InitialExecution!;
        WorkflowAdvanceResult a9 = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Summary = "fix2" });
        exec = a9.NextExecution!;
        WorkflowAdvanceResult a10 = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Succeeded = true, Verdict = "pass", CandidateFingerprint = "fp3" });
        exec = a10.NextExecution!;
        Assert.Equal("verify_and_review/review", exec.StepId);
        Assert.Equal(3, run.StepGlobalAttempts["verify_and_review/review"]);
        Assert.Equal(1, run.StepDomainAttempts["verify_and_review/review"]);

        ComposedWorkflowStepPrompt reviewPrompt = WorkflowPromptComposer.Compose(run, graph, graph.GetStepRequired("verify_and_review/review"));
        Assert.Contains("第 1 轮独立代码审查（上限 2 轮）", reviewPrompt.RenderedPrompt, StringComparison.Ordinal);
        Assert.Contains("reviews/verify_and_review-r3.md", reviewPrompt.RenderedPrompt, StringComparison.Ordinal);

        // 验证 SQLite StepDomainAttemptsJson 持久化往返
        string dbPath = Path.Combine(_tempRoot, "dom.db");
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteWorkflowRunRepository wfRepo = new(dbPath);
        wfRepo.Initialize();
        wfRepo.InsertRun(run);
        WorkflowRunRecord? reloaded = wfRepo.GetRun(run.RunId);
        Assert.NotNull(reloaded);
        Assert.Equal(1, reloaded!.StepDomainAttempts["verify_and_review/review"]);
        Assert.Equal(3, reloaded.StepGlobalAttempts["verify_and_review/review"]);
        using (SqliteConnection c = new(new SqliteConnectionStringBuilder { DataSource = dbPath, Cache = SqliteCacheMode.Shared }.ToString()))
        {
            SqliteConnection.ClearPool(c);
        }

        // 推进至 deliver 并触发合并失败达上限 Escalated -> ResumeFailedStep 必须直接切入 fix_merge
        WorkflowAdvanceResult a11 = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Verdict = "pass" });
        exec = a11.NextExecution!;
        WorkflowAdvanceResult a12 = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Succeeded = true, Verdict = "pass" });
        exec = a12.NextExecution!;
        Assert.Equal("deliver", exec.StepId);
        WorkflowAdvanceResult a13 = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Succeeded = false, Verdict = "merge_failed", Error = "conflict" });
        Assert.Equal(WorkflowRunStatus.Escalated, run.Status);

        WorkflowStartResult resumedMerge = engine.ResumeFailedStep(run, graph, nextSequence: 20);
        Assert.True(resumedMerge.Succeeded);
        Assert.Equal("fix_merge", run.CurrentStepId);
    }

    // 行为: ReuseDeltaVolatileStepPrompt 放宽指令配额至 2048B，超 480B 的失败摘要与审查报告路径完整保留
    [Fact]
    public void ReuseDeltaPrompt_PreservesLongFailureSummaryAndReviewArtifactPathUpTo2048Bytes()
    {
        string longTestSummary = new string('A', 620) + " FAILED_CASE_MARKER_99";
        CompiledWorkflowGraph graph = new()
        {
            WorkflowId = "test:delta-budget",
            Name = "Delta配额测试",
            Kind = WorkflowKind.Workflow,
            EntryStepId = "fix_visual_defects",
            Steps =
            [
                new CompiledWorkflowStep
                {
                    Id = "fix_visual_defects",
                    LocalStepId = "fix_visual_defects",
                    Kind = WorkflowStepKind.Agent,
                    Workspace = WorkflowWorkspaceMode.Isolated,
                    Session = WorkflowSessionMode.Reuse,
                    SessionKey = "author",
                    Prompt = """
                        托管测试或视觉盲审未通过，请结合以下诊断修复：
                        - 托管测试摘要：{{steps.run_tests.summary}}
                        - 最新盲审报告：`reviews/visual-blind-r2.md`

                        要求：
                        1. BOILERPLATE_ONLY_ON_COLD_START
                        """
                }
            ]
        };

        WorkflowRunRecord run = new()
        {
            RunId = "wft-delta-1",
            CarrierKind = WorkflowCarrierKind.TaskBound,
            CurrentStepId = "fix_visual_defects",
            CurrentStepToken = "st_delta_1",
            StepGlobalAttempts = new Dictionary<string, int>(StringComparer.Ordinal) { ["fix_visual_defects"] = 2 },
            StepOutputs = new Dictionary<string, WorkflowStepOutput>(StringComparer.Ordinal)
            {
                ["run_tests"] = new WorkflowStepOutput { Summary = longTestSummary }
            }
        };

        ComposedWorkflowStepPrompt composed = WorkflowPromptComposer.Compose(run, graph, graph.GetStepRequired("fix_visual_defects"));
        Assert.Contains("FAILED_CASE_MARKER_99", composed.ReuseDeltaVolatileStepPrompt, StringComparison.Ordinal);
        Assert.Contains("reviews/visual-blind-r2.md", composed.ReuseDeltaVolatileStepPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("BOILERPLATE_ONLY_ON_COLD_START", composed.ReuseDeltaVolatileStepPrompt, StringComparison.Ordinal);
    }

    // 行为: Escalated 视觉盲审熔断后，DescribeEscalation 识别交付前审批与交付目标，OverrideEscalatedStep 联动批准并推进至 deliver，且通过 Stage 3 交付账本终验
    [Fact]
    public void EscalatedWorkflow_HumanOverride_AdvancesPastPreDeliveryApproval_AndPassesDeliveryLedger()
    {
        string repoRoot = Path.Combine(_tempRoot, "esc-override-repo");
        string globalRoot = Path.Combine(_tempRoot, "esc-override-global");
        Directory.CreateDirectory(Path.Combine(repoRoot, ".agentboard", "workflows"));
        Directory.CreateDirectory(globalRoot);

        const string yaml = """
            schemaVersion: 1
            id: visual-esc-test
            name: 视觉熔断人类裁决测试流
            kind: workflow
            entry: impl
            maxTotalSteps: 20
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                evidenceKind: code
                prompt: 实现模型
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                verifyPreset: default
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: review
                onFail: impl
              - id: review
                kind: agent
                workspace: read_only
                session: reuse
                sessionKey: reviewer
                model: pro
                evidenceKind: review
                governanceBridge: record_review
                prompt: 视觉盲审
                outputs:
                  - path: reviews/visual-blind-r{{step.globalAttempt}}.md
                    required: true
                next: verdict_gate
              - id: verdict_gate
                kind: verify
                mode: check
                maxIterations: 1
                autoConvergeAtMaxIterations: false
                onMaxIterations: $escalate
                onPass: human_visual_approval
                onFail: impl
                checks:
                  - kind: verdict
                    artifactPath: reviews/visual-blind-r{{steps.review.globalAttempt}}.md
                    maxBlockingFindings: 0
                  - kind: workspace_clean
                  - kind: reviewer_independent
                    requireCandidateMatch: true
              - id: human_visual_approval
                kind: approval
                prompt: 请人工终审
                onApprove: deliver
                onReject: impl
                maxIterations: 3
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: auto
            """;
        File.WriteAllText(Path.Combine(repoRoot, ".agentboard", "workflows", "visual-esc-test.yaml"), yaml, TestGitHelper.Utf8NoBom);

        WorkflowLibraryStore library = new(globalRoot, repoRoot);
        WorkflowCompileResult compiled = library.LoadAndCompile("repo:visual-esc-test");
        Assert.True(compiled.Succeeded, string.Join("; ", compiled.Diagnostics.Select(d => d.Message)));
        CompiledWorkflowGraph graph = compiled.Graph!;

        const string candidateFp = "fp-visual-r4-clean";
        WorkflowRuntimeEngine engine = new();
        WorkflowStartResult started = engine.StartRun(graph, new WorkflowStartOptions
        {
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = 109,
            RepoId = "factofactory",
            AdapterName = "paseo",
            Model = "pro",
            StorageDirPath = Path.Combine(_tempRoot, "esc-storage")
        });
        Assert.True(started.Succeeded);
        WorkflowRunRecord run = started.Run!;
        WorkflowStepExecutionRecord exec = started.InitialExecution!;
        List<WorkflowStepExecutionRecord> allExecs = [exec];

        // impl -> run_tests -> review -> verdict_gate (fail -> $escalate)
        WorkflowAdvanceResult a1 = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            SessionId = "sess-author",
            CandidateFingerprint = candidateFp
        });
        exec = a1.NextExecution!;
        allExecs.Add(exec);

        WorkflowAdvanceResult a2 = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            Succeeded = true,
            Verdict = "pass",
            CandidateFingerprint = candidateFp
        });
        exec = a2.NextExecution!;
        allExecs.Add(exec);

        WorkflowAdvanceResult a3 = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            SessionId = "sess-reviewer",
            ArtifactPath = "reviews/visual-blind-r1.md",
            Verdict = "BLOCKED",
            CandidateFingerprint = candidateFp
        });
        exec = a3.NextExecution!;
        allExecs.Add(exec);

        WorkflowAdvanceResult a4 = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            Succeeded = false,
            Verdict = "fail",
            CandidateFingerprint = candidateFp
        });
        Assert.Equal(WorkflowRunStatus.Escalated, run.Status);

        WorkflowEscalationSummary? escSummary = WorkflowRuntimeEngine.DescribeEscalation(run, graph, allExecs);
        Assert.NotNull(escSummary);
        Assert.Equal("verdict_gate", escSummary!.EscalatedStepId);
        Assert.True(escSummary.CanApproveOverride);
        Assert.Equal("human_visual_approval", escSummary.OverrideTargetStepId);
        Assert.Equal("human_visual_approval", escSummary.AutoApproveApprovalStepId);
        Assert.Equal("deliver", escSummary.FinalApproveTargetStepId);
        Assert.True(escSummary.CanRemediate);
        Assert.Equal("impl", escSummary.RemediateTargetStepId);
        Assert.Contains("reviews/visual-blind-r1.md", escSummary.ArtifactPaths);

        // 人类在受信任 UI 点击批准放行 -> 同步完成 verdict_gate (OnPass) 与 human_visual_approval (OnApprove) 并切入 deliver
        WorkflowEscalationOverrideResult overrideRes = engine.OverrideEscalatedStep(
            run,
            graph,
            nextSequence: allExecs.Count + 1,
            candidateFingerprint: candidateFp,
            note: "人类审阅 5 图板后确认可接受，批准放行交付",
            approvedBy: "user",
            approvalSource: "user:http_api",
            autoApproveImmediatePreDeliveryApproval: true,
            executions: allExecs);
        Assert.True(overrideRes.Succeeded, string.Join("; ", overrideRes.Diagnostics.Select(d => d.Message)));
        Assert.True(overrideRes.PassedPreDeliveryApproval);
        Assert.NotNull(overrideRes.OverrideExecution);
        Assert.NotNull(overrideRes.AutoApprovedExecution);
        Assert.NotNull(overrideRes.NextExecution);
        Assert.Equal("deliver", overrideRes.NextExecution!.StepId);
        Assert.Equal(WorkflowRunStatus.WaitingMerge, run.Status);

        allExecs.Add(overrideRes.OverrideExecution!);
        allExecs.Add(overrideRes.AutoApprovedExecution!);
        allExecs.Add(overrideRes.NextExecution!);

        // Stage 3 交付期账本终验必须同时通过 code_verify + independent_review + human_approval
        BoardProjectConfig cfg = new()
        {
            RepositoryId = "factofactory",
            RepositoryName = "FactoFactory",
            RepositoryRoot = repoRoot,
            DataDirectory = Path.Combine(_tempRoot, "esc-override-data"),
            WorkflowPolicies =
            [
                new WorkflowPolicyRule
                {
                    Id = "strict-visual",
                    Enabled = true,
                    Match = new WorkflowPolicyMatch { Tags = ["visual-qa"] },
                    RequireCapabilities = ["code_verify", "independent_review", "human_approval"],
                    MinReviewModelTier = "pro"
                }
            ]
        };
        WorkflowPolicyContext deliveryCtx = new()
        {
            Config = cfg,
            Stage = WorkflowPolicyEvaluationStage.Delivery,
            TaskTags = ["visual-qa"],
            DefaultModel = "pro"
        };
        WorkflowPolicyEvaluationResult ledgerEval = WorkflowPolicyEvaluator.EvaluateDeliveryLedger(
            deliveryCtx,
            new WorkflowDeliveryLedgerContext
            {
                Graph = graph,
                Run = run,
                StepExecutions = allExecs,
                FinalCandidateFingerprint = candidateFp
            });
        Assert.True(ledgerEval.Passed, string.Join("; ", ledgerEval.Violations.Select(v => v.Message)));
    }

    // 行为: 隔离工作区下合并队列进入外部 LLM Diff 审查等待时释放测试队列抢占权；InPlaceBackup 单工作区仍严格互斥
    [Fact]
    public void HasExecutableMergeWork_ReleasesTestQueueDuringExternalDiffReview_ExceptInPlaceWorkspace()
    {
        string dbPath = Path.Combine(_tempRoot, "merge-review-starvation.db");
        string repoRoot = Path.Combine(_tempRoot, "merge-repo");
        Directory.CreateDirectory(repoRoot);
        BoardProjectConfig cfg = new()
        {
            RepositoryId = "merge-starvation-repo",
            RepositoryName = "MergeStarvationRepo",
            RepositoryRoot = repoRoot,
            DataDirectory = Path.Combine(_tempRoot, "merge-data")
        };
        SqliteTaskRepository repo = new(dbPath);
        repo.Initialize();
        BoardChangeNotifier notifier = new();
        BoardRuntimeController runtime = new(cfg, notifier);
        TaskBoardService board = new(repo, cfg, notifier, runtimeController: runtime);

        runtime.SetWorkspaceIsolationState(Enum_WorkspaceIsolationMode.Isolated, usesInPlaceWorkspace: false, reason: null);
        Assert.True(runtime.TryBeginActiveMerge(101));
        Assert.True(board.HasExecutableMergeWork());

        // 隔离工作区等待外部 LLM 审查期间释放测试队列，不再饥饿常规测试
        runtime.SetMergeWaitingExternalReview(101, true);
        Assert.True(runtime.IsMergeWaitingExternalReview);
        Assert.False(board.HasExecutableMergeWork());

        // 审查结束恢复抢占
        runtime.SetMergeWaitingExternalReview(101, false);
        Assert.True(board.HasExecutableMergeWork());

        // InPlaceBackup 模式仅有一份工作区，即便在等待外部审查也必须保持严格互斥
        runtime.SetWorkspaceIsolationState(Enum_WorkspaceIsolationMode.InPlaceBackup, usesInPlaceWorkspace: true, reason: "in-place");
        runtime.SetMergeWaitingExternalReview(101, true);
        Assert.True(board.HasExecutableMergeWork());

        // 合并结束自动清理外部审查等待标记
        runtime.SetActiveMergeTaskId(null);
        Assert.False(runtime.IsMergeWaitingExternalReview);
        Assert.False(board.HasExecutableMergeWork());

        using (SqliteConnection c = new(new SqliteConnectionStringBuilder { DataSource = dbPath, Cache = SqliteCacheMode.Shared }.ToString()))
        {
            SqliteConnection.ClearPool(c);
        }
    }

    // 行为: BuildEffectiveTaskWorkflowInputs 在工单显式指定 --model pro 时自动透传给 direct-feature 的 implementModel/reviewModel（不降级高档默认评审且尊重显式 workflowInputs）
    [Fact]
    public void BuildEffectiveTaskWorkflowInputs_InheritsExplicitTaskModel_WithoutDowngradingHigherReviewDefault()
    {
        WorkflowLibraryStore store = new();
        CompiledWorkflowGraph direct = store.LoadAndCompile("builtin:direct-feature").Graph!;
        CompiledWorkflowGraph staged = store.LoadAndCompile("builtin:staged-branch-delivery").Graph!;

        // 1) 工单显式 --model pro（tier:pro）套用 builtin:direct-feature -> implement/review 自动升级为 pro，explore 保持 lite
        TaskItem proDirectTask = new()
        {
            Id = 123,
            Title = "pro direct",
            Model = "gemini-pro-preview",
            ModelSource = TaskModelSourceHelper.FormatTierModelSource("pro")
        };
        Dictionary<string, string> proDirectInputs = WorkflowCoordinator.BuildEffectiveTaskWorkflowInputs(direct, proDirectTask);
        Assert.Equal("pro", proDirectInputs["implementModel"]);
        Assert.Equal("pro", proDirectInputs["reviewModel"]);
        Assert.False(proDirectInputs.ContainsKey("exploreModel"));

        // 2) 工单使用默认模型（ModelSource=default）-> 保持 direct-feature 默认 flash，不强行覆盖
        TaskItem defaultDirectTask = new()
        {
            Id = 124,
            Title = "default direct",
            Model = "gemini-pro-preview",
            ModelSource = BoardCoreConsts.MODEL_SOURCE_DEFAULT
        };
        Dictionary<string, string> defaultDirectInputs = WorkflowCoordinator.BuildEffectiveTaskWorkflowInputs(direct, defaultDirectTask);
        Assert.False(defaultDirectInputs.ContainsKey("implementModel"));
        Assert.False(defaultDirectInputs.ContainsKey("reviewModel"));

        // 3) 显式 workflowInputs 优先级高于工单级 --model
        TaskItem overrideTask = new()
        {
            Id = 125,
            Title = "explicit workflowInputs",
            Model = "gemini-pro-preview",
            ModelSource = TaskModelSourceHelper.FormatTierModelSource("pro"),
            WorkflowInputs = new Dictionary<string, string>(StringComparer.Ordinal) { ["implementModel"] = "flash" }
        };
        Dictionary<string, string> overrideInputs = WorkflowCoordinator.BuildEffectiveTaskWorkflowInputs(direct, overrideTask);
        Assert.Equal("flash", overrideInputs["implementModel"]);
        Assert.Equal("pro", overrideInputs["reviewModel"]);

        // 4) 工单显式 --model flash 套用 staged-branch-delivery -> implement=flash，但 reviewModel 默认 pro 严禁被静默降级为 flash
        TaskItem flashStagedTask = new()
        {
            Id = 126,
            Title = "flash staged",
            Model = "gemini-flash",
            ModelSource = TaskModelSourceHelper.FormatTierModelSource("flash")
        };
        Dictionary<string, string> flashStagedInputs = WorkflowCoordinator.BuildEffectiveTaskWorkflowInputs(staged, flashStagedTask);
        Assert.Equal("flash", flashStagedInputs["implementModel"]);
        Assert.False(flashStagedInputs.ContainsKey("reviewModel"));
    }
}
