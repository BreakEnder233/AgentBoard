using System.Collections.Concurrent;
using System.Text;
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
using AgentBoard.Protocol;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.AspNetCore.Http;
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class V013OrchestratorFlowControlAndVerifyTests : IDisposable
{
    private readonly string _tempRoot;

    public V013OrchestratorFlowControlAndVerifyTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-v013-w2-2-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        AgentBoard.Tests.TestHelpers.TempDirectoryScope.ClearSqlitePoolsUnderDirectory(_tempRoot);
        if (Directory.Exists(_tempRoot))
        {
            try { Directory.Delete(_tempRoot, recursive: true); } catch { /* ignore */ }
        }
    }

    // 行为: BoardExceptionClassifier 将全部 5 个新安全错误码映射为 HTTP 403，且 OrchestratorAccessGuard 严格执行三权分立、工作区目录拦截、能力令牌校验与 RequiredHuman 铁律
    [Fact]
    public void OrchestratorAccessGuard_ThreePowersMatrix_AndClassifier_MapsAll5CodesTo403()
    {
        string[] fiveCodes =
        [
            CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN,
            CliErrorCodes.APPROVAL_REQUIRES_HUMAN,
            CliErrorCodes.ORCHESTRATOR_SESSION_REQUIRED,
            CliErrorCodes.ORCHESTRATOR_TOKEN_INVALID,
            CliErrorCodes.UI_OR_ORCHESTRATOR_AUTH_REQUIRED
        ];

        foreach (string code in fiveCodes)
        {
            BoardClassifiedException fromGov = BoardExceptionClassifier.Classify(
                new GovernanceGateException(code, 42, $"denied: {code}"),
                BoardExceptionSurface.RestApi);
            Assert.Equal(StatusCodes.Status403Forbidden, fromGov.HttpStatusCode);
            Assert.Equal(code, fromGov.Code);

            BoardClassifiedException fromInvalidOp = BoardExceptionClassifier.Classify(
                new InvalidOperationException($"[{code}] denied"),
                BoardExceptionSurface.McpOrCli);
            Assert.Equal(StatusCodes.Status403Forbidden, fromInvalidOp.HttpStatusCode);
            Assert.Equal(code, fromInvalidOp.Code);
        }

        (string parentPlainToken, string parentTokenHash) = OrchestratorTokenHelper.IssueToken();
        (string orphanPlainToken, string orphanTokenHash) = OrchestratorTokenHelper.IssueToken();

        string repoRoot = Path.Combine(_tempRoot, "auth-repo");
        string childWorktree = Path.Combine(_tempRoot, "wt-child-102");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(childWorktree);

        TaskItem parentTask = new()
        {
            Id = 101,
            Title = "父单",
            SessionId = "parent-main-sess",
            OrchestratorTokenHash = parentTokenHash,
            SessionRecords =
            [
                new TaskSessionRecord("parent-design-sess", "paseo", "model-a", Purpose: "SourceDesign"),
                new TaskSessionRecord("parent-bind-sess", "paseo", "model-a", Purpose: "OrchestratorBindWait")
            ]
        };

        TaskItem childTask = new()
        {
            Id = 102,
            ParentTaskId = 101,
            Title = "子单",
            SessionId = "worker-sess-1",
            SessionIds = ["worker-sess-1", "worker-sess-old"],
            WorktreePath = childWorktree,
            CreatorSessionId = "parent-design-sess"
        };

        WorkflowStepExecutionRecord[] execs =
        [
            new WorkflowStepExecutionRecord
            {
                ExecutionId = "wfe_1",
                RunId = "wft_1",
                StepId = "review_a",
                SessionId = "worker-parallel-rev-a"
            }
        ];

        // 1) worker 角色 -> 403 WORKER_FLOW_CONTROL_FORBIDDEN
        GovernanceGateException workerRoleEx = Assert.Throws<GovernanceGateException>(() =>
            OrchestratorAccessGuard.AuthorizeOrchestratorAction(
                childTask,
                parentTask,
                new OrchestratorCallerIdentity(
                    CallerSessionId: "parent-main-sess",
                    CallerRole: ProtocolConsts.ROLE_WORKER,
                    OrchestratorToken: parentPlainToken),
                repositoryRoot: repoRoot));
        Assert.Equal(CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN, workerRoleEx.Code);

        // 2) 匿名/缺 callerSessionId -> 403 ORCHESTRATOR_SESSION_REQUIRED
        GovernanceGateException anonEx = Assert.Throws<GovernanceGateException>(() =>
            OrchestratorAccessGuard.AuthorizeOrchestratorAction(
                childTask,
                parentTask,
                new OrchestratorCallerIdentity(OrchestratorToken: parentPlainToken),
                repositoryRoot: repoRoot));
        Assert.Equal(CliErrorCodes.ORCHESTRATOR_SESSION_REQUIRED, anonEx.Code);

        // 3) 施工子会话（主会话与并行步骤会话）-> 403 WORKER_FLOW_CONTROL_FORBIDDEN
        foreach (string workerSid in new[] { "worker-sess-1", "worker-sess-old", "worker-parallel-rev-a" })
        {
            GovernanceGateException selfEx = Assert.Throws<GovernanceGateException>(() =>
                OrchestratorAccessGuard.AuthorizeOrchestratorAction(
                    childTask,
                    parentTask,
                    new OrchestratorCallerIdentity(
                        CallerSessionId: workerSid,
                        OrchestratorToken: parentPlainToken),
                    repositoryRoot: repoRoot,
                    stepExecutions: execs));
            Assert.Equal(CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN, selfEx.Code);
        }

        // 4) callerCwd 位于子单隔离 Worktree 内 -> 403 WORKER_FLOW_CONTROL_FORBIDDEN
        GovernanceGateException cwdEx = Assert.Throws<GovernanceGateException>(() =>
            OrchestratorAccessGuard.AuthorizeOrchestratorAction(
                childTask,
                parentTask,
                new OrchestratorCallerIdentity(
                    CallerSessionId: "parent-main-sess",
                    CallerCwd: Path.Combine(childWorktree, "src"),
                    OrchestratorToken: parentPlainToken),
                repositoryRoot: repoRoot));
        Assert.Equal(CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN, cwdEx.Code);

        // 5) 伪造父单 sessionId 但缺失/错误能力令牌 -> 403 ORCHESTRATOR_TOKEN_INVALID
        GovernanceGateException missingTokEx = Assert.Throws<GovernanceGateException>(() =>
            OrchestratorAccessGuard.AuthorizeOrchestratorAction(
                childTask,
                parentTask,
                new OrchestratorCallerIdentity(CallerSessionId: "parent-main-sess"),
                repositoryRoot: repoRoot));
        Assert.Equal(CliErrorCodes.ORCHESTRATOR_TOKEN_INVALID, missingTokEx.Code);

        GovernanceGateException wrongTokEx = Assert.Throws<GovernanceGateException>(() =>
            OrchestratorAccessGuard.AuthorizeOrchestratorAction(
                childTask,
                parentTask,
                new OrchestratorCallerIdentity(
                    CallerSessionId: "parent-design-sess",
                    OrchestratorToken: "abt_forged_invalid_token"),
                repositoryRoot: repoRoot));
        Assert.Equal(CliErrorCodes.ORCHESTRATOR_TOKEN_INVALID, wrongTokEx.Code);

        // 6) 合法父单绑定会话（SessionId / SourceDesign / OrchestratorBindWait）+ 有效令牌 -> 放行
        foreach (string validParentSid in new[] { "parent-main-sess", "parent-design-sess", "parent-bind-sess" })
        {
            OrchestratorIdentity ok = OrchestratorAccessGuard.AuthorizeOrchestratorAction(
                childTask,
                parentTask,
                new OrchestratorCallerIdentity(
                    CallerSessionId: validParentSid,
                    CallerCwd: repoRoot,
                    OrchestratorToken: parentPlainToken),
                repositoryRoot: repoRoot,
                stepExecutions: execs);
            Assert.Equal(OrchestratorIdentity.KindParentSession, ok.Kind);
            Assert.Equal($"orchestrator:parent_session:{validParentSid}", ok.ApprovalSource);
        }

        // 7) 孤儿单（无父单）+ CreatorSessionId + 目标单令牌 -> 放行；InPlaceBackup 主仓根目录不误杀协调者
        TaskItem orphanTask = new()
        {
            Id = 200,
            Title = "孤儿单",
            WorktreePath = repoRoot,
            CreatorSessionId = "orphan-creator-sess",
            OrchestratorTokenHash = orphanTokenHash
        };
        OrchestratorIdentity orphanId = OrchestratorAccessGuard.AuthorizeOrchestratorAction(
            orphanTask,
            parentTask: null,
            new OrchestratorCallerIdentity(
                CallerSessionId: "orphan-creator-sess",
                CallerCwd: repoRoot,
                OrchestratorToken: orphanPlainToken),
            repositoryRoot: repoRoot);
        Assert.Equal(OrchestratorIdentity.KindCreatorSession, orphanId.Kind);
        Assert.Equal("orchestrator:creator_session:orphan-creator-sess", orphanId.ApprovalSource);

        // 8) RequiredHuman 审批红线：协调者通道一律 403 APPROVAL_REQUIRES_HUMAN；UI 通道放行
        GovernanceGateException reqHumanEx = Assert.Throws<GovernanceGateException>(() =>
            OrchestratorAccessGuard.AuthorizeOrchestratorAction(
                childTask,
                parentTask,
                new OrchestratorCallerIdentity(
                    CallerSessionId: "parent-main-sess",
                    OrchestratorToken: parentPlainToken),
                repositoryRoot: repoRoot,
                requireHumanApproval: true));
        Assert.Equal(CliErrorCodes.APPROVAL_REQUIRES_HUMAN, reqHumanEx.Code);

        OrchestratorIdentity uiId = OrchestratorAccessGuard.AuthorizeOrchestratorAction(
            childTask,
            parentTask,
            new OrchestratorCallerIdentity(IsTrustedUiChannel: true),
            repositoryRoot: repoRoot,
            requireHumanApproval: true);
        Assert.True(uiId.IsUi);
        Assert.Equal(ProtocolConsts.CHANNEL_APPROVAL_SOURCE_USER_UI, uiId.ApprovalSource);
    }

    // 行为: ResolveApprovalByOrchestratorAsync 对 OrchestratorOrHuman 放行并审计留痕，对 RequiredHuman 一律拒绝 403 APPROVAL_REQUIRES_HUMAN，且进入审批发射 OrchestratorEscalationRaised
    [Fact]
    public async Task ResolveApprovalByOrchestrator_AllowsOrchestratorOrHuman_AndRejectsRequiredHuman()
    {
        using FlowControlTestHarness h = new(_tempRoot);

        const string yaml = """
            schemaVersion: 1
            id: dual-approval-modes
            name: 双模式审批测试
            entry: draft
            steps:
              - id: draft
                kind: agent
                workspace: read_only
                prompt: 起草方案
                next: stage_gate
              - id: stage_gate
                kind: approval
                approvalMode: orchestrator_or_human
                maxIterations: 3
                onApprove: human_gate
                onReject: draft
                onMaxIterations: $escalate
              - id: human_gate
                kind: approval
                approvalMode: required_human
                maxIterations: 3
                onApprove: done
                onReject: draft
                onMaxIterations: $escalate
              - id: done
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("dual-approval-modes", yaml);

        (string parentPlainToken, string parentTokenHash) = OrchestratorTokenHelper.IssueToken();
        TaskItem parent = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            CreatorSessionId = "orch-lead-1",
            OrchestratorTokenHash = parentTokenHash
        });

        TaskItem child = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "双模式审批子单",
            ParentTaskId = parent.Id,
            WorkflowId = "repo:dual-approval-modes",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });

        List<ParentEscalationEvent> emitted = [];
        h.WorkflowCoordinator.OrchestratorEscalationRaised += emitted.Add;

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        string runId = h.BoardService.GetTask(child.Id)!.WorkflowRunId!;
        WorkflowRunRecord runDraft = h.WorkflowRepo.GetRun(runId)!;
        string workerSessionId = h.BoardService.GetTask(child.Id)!.SessionId!;

        // draft -> stage_gate (WaitingApproval, OrchestratorOrHuman)
        WorkflowTaskOperationResult toStageGate = await h.WorkflowCoordinator.AdvanceFromAgentAsync(
            runId,
            new WorkflowAdvanceRequest { StepToken = runDraft.CurrentStepToken!, Summary = "方案完成" },
            CancellationToken.None);
        Assert.True(toStageGate.Succeeded);
        Assert.Equal("stage_gate", toStageGate.Run!.CurrentStepId);
        Assert.Equal(WorkflowRunStatus.WaitingApproval, toStageGate.Run.Status);

        ParentEscalationEvent stageEvt = Assert.Single(emitted, e => e.EscalationKind == "CHILD_WAITING_APPROVAL" && e.StepId == "stage_gate");
        Assert.Equal(parent.Id, stageEvt.ParentTaskId);
        Assert.Equal("waiting_approval", stageEvt.EventGroup);
        Assert.Equal(nameof(WorkflowApprovalMode.OrchestratorOrHuman), stageEvt.ApprovalMode);

        // 施工子会话尝试放行 -> 403 WORKER_FLOW_CONTROL_FORBIDDEN
        GovernanceGateException workerErr = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            h.WorkflowCoordinator.ResolveApprovalByOrchestratorAsync(
                runId,
                new WorkflowOrchestratorApprovalRequest
                {
                    Approved = true,
                    Note = "企图自批",
                    Caller = new OrchestratorCallerIdentity(CallerSessionId: workerSessionId, OrchestratorToken: parentPlainToken)
                }));
        Assert.Equal(CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN, workerErr.Code);

        // 合法协调者缺少 note -> 拒绝 ORCHESTRATOR_APPROVAL_NOTE_REQUIRED
        WorkflowTaskOperationResult noNote = await h.WorkflowCoordinator.ResolveApprovalByOrchestratorAsync(
            runId,
            new WorkflowOrchestratorApprovalRequest
            {
                Approved = true,
                Note = "   ",
                Caller = new OrchestratorCallerIdentity(CallerSessionId: "orch-lead-1", OrchestratorToken: parentPlainToken)
            });
        Assert.False(noNote.Succeeded);
        Assert.Contains(noNote.Diagnostics, d => d.Code == "ORCHESTRATOR_APPROVAL_NOTE_REQUIRED");

        // 合法协调者带 note 放行 stage_gate -> 进入 human_gate (RequiredHuman)
        WorkflowTaskOperationResult stageApproved = await h.WorkflowCoordinator.ResolveApprovalByOrchestratorAsync(
            runId,
            new WorkflowOrchestratorApprovalRequest
            {
                Approved = true,
                Note = "阶段性方案核验通过",
                Caller = new OrchestratorCallerIdentity(CallerSessionId: "orch-lead-1", OrchestratorToken: parentPlainToken)
            });
        Assert.True(stageApproved.Succeeded);
        Assert.Equal("human_gate", stageApproved.Run!.CurrentStepId);
        Assert.Equal(WorkflowRunStatus.WaitingApproval, stageApproved.Run.Status);
        Assert.Contains(emitted, e => e.EscalationKind == "CHILD_WAITING_APPROVAL" && e.StepId == "human_gate" && e.ApprovalMode == nameof(WorkflowApprovalMode.RequiredHuman));

        // 合法协调者尝试放行 human_gate (RequiredHuman) -> 403 APPROVAL_REQUIRES_HUMAN
        GovernanceGateException humanOnlyErr = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            h.WorkflowCoordinator.ResolveApprovalByOrchestratorAsync(
                runId,
                new WorkflowOrchestratorApprovalRequest
                {
                    Approved = true,
                    Note = "尝试代批人类门禁",
                    Caller = new OrchestratorCallerIdentity(CallerSessionId: "orch-lead-1", OrchestratorToken: parentPlainToken)
                }));
        Assert.Equal(CliErrorCodes.APPROVAL_REQUIRES_HUMAN, humanOnlyErr.Code);

        // 受信任 UI 通道放行 human_gate -> 完成交付
        WorkflowTaskOperationResult uiApproved = await h.WorkflowCoordinator.ResolveApprovalByOrchestratorAsync(
            runId,
            new WorkflowOrchestratorApprovalRequest
            {
                Approved = true,
                Note = "人类最终批准",
                Caller = new OrchestratorCallerIdentity(IsTrustedUiChannel: true)
            });
        Assert.True(uiApproved.Succeeded);
        Assert.Equal(WorkflowRunStatus.Completed, uiApproved.Run!.Status);
        Assert.Equal(Enum_TaskStatus.Done, h.BoardService.GetTask(child.Id)!.Status);
    }

    // 行为: wf retry-step 严格校验状态白名单、历史执行与祖先拓扑（拒绝前跳/跨 RequiredHuman/deliver/parallel单分支），并从 WaitingApproval 原子退场清 ApprovalNonce、Wait字段、下游ReviewBranchStates 与资源锁
    [Fact]
    public async Task RetryStep_EnforcesStrictAncestorTopology_AndAtomicWaitingApprovalExit()
    {
        using FlowControlTestHarness h = new(_tempRoot);

        const string yaml = """
            schemaVersion: 1
            id: retry-topology-test
            name: 重试拓扑与审批退场测试
            entry: plan
            steps:
              - id: plan
                kind: agent
                workspace: read_only
                prompt: 拟定计划
                next: human_gate
              - id: human_gate
                kind: approval
                approvalMode: required_human
                maxIterations: 3
                onApprove: dual_review
                onReject: plan
                onMaxIterations: $escalate
              - id: dual_review
                kind: parallel
                joinMode: all
                parallelBranches:
                  - id: rev_a
                    workspace: read_only
                    prompt: 审查A
                  - id: rev_b
                    workspace: read_only
                    prompt: 审查B
                next: verify_check
              - id: verify_check
                kind: verify
                mode: check
                maxIterations: 3
                onPass: deliver
                onFail: plan
                onMaxIterations: $escalate
                checks:
                  - kind: expression
                    expression: "steps.plan.verdict == 'pass_all'"
              - id: deliver
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("retry-topology-test", yaml);

        (string token, string tokenHash) = OrchestratorTokenHelper.IssueToken();
        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "拓扑重试工单",
            WorkflowId = "repo:retry-topology-test",
            AdapterName = "primary",
            Model = "model-a",
            CreatorSessionId = "orch-topo-1",
            OrchestratorTokenHash = tokenHash,
            PublishImmediately = true
        });
        OrchestratorCallerIdentity orchCaller = new(CallerSessionId: "orch-topo-1", OrchestratorToken: token);

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        string runId = h.BoardService.GetTask(task.Id)!.WorkflowRunId!;

        // 1) Running 态不允许 wf retry-step
        WorkflowTaskOperationResult invalidStatus = await h.WorkflowCoordinator.RetryStepAsync(
            runId,
            new WorkflowRetryStepRequest { StepId = "plan", Caller = orchCaller });
        Assert.False(invalidStatus.Succeeded);
        Assert.Contains(invalidStatus.Diagnostics, d => d.Code == "RETRY_STEP_INVALID_STATUS");

        // 推进 plan -> human_gate (WaitingApproval)
        WorkflowRunRecord r1 = h.WorkflowRepo.GetRun(runId)!;
        WorkflowTaskOperationResult toGate = await h.WorkflowCoordinator.AdvanceFromAgentAsync(
            runId,
            new WorkflowAdvanceRequest { StepToken = r1.CurrentStepToken!, Verdict = "need_loop", Summary = "R1计划" },
            CancellationToken.None);
        Assert.Equal(WorkflowRunStatus.WaitingApproval, toGate.Run!.Status);
        string gateExecId1 = toGate.Run.CurrentExecutionId!;

        // 2) 禁止前跳未执行步骤、禁止 deliver、禁止 parallel 单分支
        WorkflowTaskOperationResult jumpForward = await h.WorkflowCoordinator.RetryStepAsync(
            runId,
            new WorkflowRetryStepRequest { StepId = "dual_review", Caller = orchCaller });
        Assert.False(jumpForward.Succeeded);
        Assert.Contains(jumpForward.Diagnostics, d => d.Code == "RETRY_STEP_NOT_EXECUTED");

        WorkflowTaskOperationResult jumpDeliver = await h.WorkflowCoordinator.RetryStepAsync(
            runId,
            new WorkflowRetryStepRequest { StepId = "deliver", Caller = orchCaller });
        Assert.False(jumpDeliver.Succeeded);
        Assert.Contains(jumpDeliver.Diagnostics, d => d.Code == "RETRY_STEP_FORBIDDEN_KIND");

        WorkflowTaskOperationResult jumpParallelBranch = await h.WorkflowCoordinator.RetryStepAsync(
            runId,
            new WorkflowRetryStepRequest { StepId = "dual_review/rev_a", Caller = orchCaller });
        Assert.False(jumpParallelBranch.Succeeded);
        Assert.Contains(jumpParallelBranch.Diagnostics, d => d.Code == "RETRY_STEP_PARALLEL_BRANCH_FORBIDDEN");

        // 模拟旧步骤持有资源锁与下游 ReviewBranchStates，且置 DispatchPaused=true 验证遵守并发/暂停策略进入 Queued
        h.WorkflowCoordinator.ResourceLockManager.TryAcquire("host-gpu", h.Config.RepositoryId, task.Id, runId, gateExecId1, out _);
        WorkflowRunRecord mutateRun = h.WorkflowRepo.GetRun(runId)!;
        mutateRun.ReviewBranchStates["dual_review/rev_a"] = new WorkflowReviewBranchState
        {
            CompiledBranchId = "dual_review/rev_a",
            Passed = true
        };
        h.WorkflowRepo.UpdateRun(mutateRun);
        h.BoardService.Runtime.UpdateRuntimeSettings(dispatchPaused: true, maxConcurrency: null);

        // 3) WaitingApproval -> 回退祖先 plan 原子退场
        WorkflowTaskOperationResult retryToPlan = await h.WorkflowCoordinator.RetryStepAsync(
            runId,
            new WorkflowRetryStepRequest { StepId = "plan", Reason = "补充需求回退重做计划", Caller = orchCaller });
        Assert.True(retryToPlan.Succeeded);
        Assert.Equal("plan", retryToPlan.Run!.CurrentStepId);
        Assert.Equal(WorkflowRunStatus.Running, retryToPlan.Run.Status);
        Assert.Null(retryToPlan.Run.ApprovalNonce);
        Assert.DoesNotContain("dual_review/rev_a", retryToPlan.Run.ReviewBranchStates.Keys);

        WorkflowStepExecutionRecord oldGateExec = h.WorkflowRepo.GetStepExecution(gateExecId1)!;
        Assert.Equal(WorkflowStepExecutionStatus.Cancelled, oldGateExec.Status);

        // 旧步骤资源锁已释放
        Assert.True(h.WorkflowCoordinator.ResourceLockManager.TryAcquire("host-gpu", h.Config.RepositoryId, 999, "wft_other", "wfe_other", out _));
        h.WorkflowCoordinator.ResourceLockManager.ReleaseByExecution("wft_other", "wfe_other");

        // DispatchPaused=true -> 工单清 WaitKind 并入 Queued
        TaskItem taskAfterPauseRetry = h.BoardService.GetTask(task.Id)!;
        Assert.Equal(Enum_TaskStatus.Queued, taskAfterPauseRetry.Status);
        Assert.Equal(Enum_WaitKind.None, taskAfterPauseRetry.WaitKind);

        // 4) 走完一轮环路：plan -> human_gate(UI批准) -> dual_review -> verify_check(fail -> plan) -> human_gate(第2轮 WaitingApproval)
        h.BoardService.Runtime.UpdateRuntimeSettings(dispatchPaused: false, maxConcurrency: null);
        TaskItem claimed2 = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed2, CancellationToken.None);

        WorkflowRunRecord rPlan2 = h.WorkflowRepo.GetRun(runId)!;
        WorkflowTaskOperationResult toGate2 = await h.WorkflowCoordinator.AdvanceFromAgentAsync(
            runId,
            new WorkflowAdvanceRequest { StepToken = rPlan2.CurrentStepToken!, Verdict = "need_loop", Summary = "R2计划" },
            CancellationToken.None);
        Assert.Equal("human_gate", toGate2.Run!.CurrentStepId);

        // UI 放行第 1 次 human_gate -> 进入 dual_review
        WorkflowTaskOperationResult toParallel = await h.WorkflowCoordinator.ResolveApprovalByOrchestratorAsync(
            runId,
            new WorkflowOrchestratorApprovalRequest { Approved = true, Note = "UI批准R1", Caller = new OrchestratorCallerIdentity(IsTrustedUiChannel: true) });
        Assert.True(toParallel.Succeeded);
        Assert.Equal("dual_review", toParallel.Run!.CurrentStepId);
        Assert.Equal(2, toParallel.Run.ActiveParallelBranches.Count);

        // 推进两个并行分支 -> verify_check(fail) 自动回环到 plan
        foreach (WorkflowActiveParallelBranch branch in toParallel.Run.ActiveParallelBranches.ToList())
        {
            await h.WorkflowCoordinator.AdvanceFromAgentAsync(
                runId,
                new WorkflowAdvanceRequest { StepToken = branch.StepToken, Summary = "ok", Verdict = "pass" },
                CancellationToken.None);
        }

        WorkflowRunRecord rAfterLoop = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("plan", rAfterLoop.CurrentStepId);

        // 第 2 轮 plan 推进到 human_gate (WaitingApproval, RequiredHuman)
        WorkflowTaskOperationResult toGateLoop2 = await h.WorkflowCoordinator.AdvanceFromAgentAsync(
            runId,
            new WorkflowAdvanceRequest { StepToken = rAfterLoop.CurrentStepToken!, Verdict = "pass_all", Summary = "R3计划" },
            CancellationToken.None);
        Assert.Equal("human_gate", toGateLoop2.Run!.CurrentStepId);
        Assert.Equal(WorkflowRunStatus.WaitingApproval, toGateLoop2.Run.Status);

        // 关键安全回归：虽然 dual_review 在第 1 轮历史中执行过且图中有环路回边，但现在卡在第 2 轮 RequiredHuman 审批，绝禁前跳至 dual_review 绕过人类审批！
        WorkflowTaskOperationResult bypassAttempt = await h.WorkflowCoordinator.RetryStepAsync(
            runId,
            new WorkflowRetryStepRequest { StepId = "dual_review", Caller = orchCaller });
        Assert.False(bypassAttempt.Succeeded);
        Assert.Contains(bypassAttempt.Diagnostics, d => d.Code == "RETRY_STEP_NOT_ANCESTOR");
    }

    // 行为: wf advance --fault-kind tool_script 将步骤转交协调者（Escalated + FaultKind="tool_script" + 发射 CHILD_TOOL_FAULT_HANDOFF），不被 exitConditions 死卡，协调者可 wf retry-step 恢复
    [Fact]
    public async Task AdvanceWithToolScriptFaultKind_HandoffsToOrchestrator_AndAllowsRetryStepRecovery()
    {
        using FlowControlTestHarness h = new(_tempRoot);

        const string yaml = """
            schemaVersion: 1
            id: tool-fault-test
            name: 工具故障转交测试
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: read_only
                prompt: 执行构建脚本
                outputs:
                  - path: report.md
                    required: true
                exitConditions:
                  checks:
                    - kind: required_outputs
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("tool-fault-test", yaml);

        (string token, string tokenHash) = OrchestratorTokenHelper.IssueToken();
        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "工具脚本故障测试",
            WorkflowId = "repo:tool-fault-test",
            AdapterName = "primary",
            Model = "model-a",
            CreatorSessionId = "orch-fault-1",
            OrchestratorTokenHash = tokenHash,
            PublishImmediately = true
        });

        List<ParentEscalationEvent> events = [];
        h.WorkflowCoordinator.OrchestratorEscalationRaised += events.Add;

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        string runId = h.BoardService.GetTask(task.Id)!.WorkflowRunId!;
        WorkflowRunRecord run = h.WorkflowRepo.GetRun(runId)!;
        string execId = run.CurrentExecutionId!;

        // 产物 report.md 不存在，但子代理上报 --fault-kind tool_script -> 应直接转交协调者而非被 exitConditions 挡死
        WorkflowTaskOperationResult handoff = await h.WorkflowCoordinator.AdvanceFromAgentAsync(
            runId,
            new WorkflowAdvanceRequest
            {
                StepToken = run.CurrentStepToken!,
                Succeeded = false,
                Summary = "scripts/gen.py 语法损坏导致退出码 2"
            },
            faultKind: "tool_script",
            CancellationToken.None);

        Assert.True(handoff.Succeeded);
        Assert.Equal(WorkflowRunStatus.Escalated, handoff.Run!.Status);

        WorkflowStepExecutionRecord execAfter = h.WorkflowRepo.GetStepExecution(execId)!;
        Assert.Equal(WorkflowStepExecutionStatus.Failed, execAfter.Status);
        Assert.Equal(Enum_ReworkCauseKind.ToolOrEnvError, execAfter.ReworkCauseKind);
        Assert.Equal("tool_script", execAfter.Output?.Fields["faultKind"]);

        ParentEscalationEvent faultEvt = Assert.Single(events, e => e.EscalationKind == "CHILD_TOOL_FAULT_HANDOFF");
        Assert.Equal("tool_script", faultEvt.FaultKind);
        Assert.Equal("tool_fault", faultEvt.EventGroup);
        Assert.Equal("impl", faultEvt.StepId);
        Assert.Equal(runId, faultEvt.RunId);
        Assert.Equal(0, faultEvt.ParentTaskId); // 孤儿单约定 ParentTaskId == 0

        // 协调者修复脚本后执行 wf retry-step 恢复 impl 步骤
        WorkflowTaskOperationResult recovered = await h.WorkflowCoordinator.RetryStepAsync(
            runId,
            new WorkflowRetryStepRequest
            {
                StepId = "impl",
                Reason = "已修复 gen.py 脚本",
                Caller = new OrchestratorCallerIdentity(CallerSessionId: "orch-fault-1", OrchestratorToken: token)
            });
        Assert.True(recovered.Succeeded);
        Assert.Equal(WorkflowRunStatus.Running, recovered.Run!.Status);
        Assert.Equal("impl", recovered.Run.CurrentStepId);
        Assert.Equal(Enum_TaskStatus.Running, h.BoardService.GetTask(task.Id)!.Status);
    }

    // 行为: 单步与并行分支 Reuse 追发消费瘦身 ReuseDeltaVolatileStepPrompt；追发返回 false/异常回退冷启时强制发送完整 VolatileStepPrompt + StablePrefix
    [Fact]
    public async Task ReuseDualArtifact_SingleStepAndParallel_UsesSlimDelta_AndFallsBackToFullOnSendFailure()
    {
        using FlowControlTestHarness h = new(_tempRoot);

        string prefixPath = Path.Combine(h.RepoRoot, "CONTEXT_PREFIX.md");
        File.WriteAllText(prefixPath, "STABLE_PREFIX_SENTINEL_V013\n", new UTF8Encoding(false));

        const string yaml = """
            schemaVersion: 1
            id: reuse-dual-artifact-test
            name: Reuse双产物不可变分离测试
            entry: implement
            contextPrefix:
              files:
                - CONTEXT_PREFIX.md
            steps:
              - id: implement
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                prompt: |
                  请完成核心实现。
                  要求：
                  1. 保持所有公共接口向后兼容；
                  2. FULL_ONLY_AUTHOR_CHECKLIST_MARKER_XYZ 仅应在完整冷启出现，复用瘦身时应省略。
                next: dual_review
              - id: dual_review
                kind: parallel
                joinMode: all
                parallelBranches:
                  - id: rev_a
                    workspace: read_only
                    session: reuse
                    sessionKey: rev_a
                    evidenceKind: review
                    prompt: |
                      执行架构审查 A。
                      要求：
                      1. FULL_ONLY_REVA_BOILERPLATE_MARKER 仅完整冷启可见。
                  - id: rev_b
                    workspace: read_only
                    session: reuse
                    sessionKey: rev_b
                    evidenceKind: review
                    prompt: |
                      执行安全审查 B。
                      要求：
                      1. FULL_ONLY_REVB_BOILERPLATE_MARKER 仅完整冷启可见。
                next: gate
              - id: gate
                kind: verify
                mode: check
                maxIterations: 4
                onPass: deliver
                onFail: revise
                onMaxIterations: $escalate
                checks:
                  - kind: expression
                    expression: "steps.implement.verdict == 'never_pass'"
              - id: revise
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                prompt: |
                  请修复上轮审查驳回的问题。
                  要求：
                  1. FULL_ONLY_REVISE_LONG_BOILERPLATE_MARKER 仅在完整冷启可见，复用瘦身时必须被裁剪。
                next: dual_review
              - id: deliver
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("reuse-dual-artifact-test", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Reuse双产物接线测试",
            WorkflowId = "repo:reuse-dual-artifact-test",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });

        // R1: implement (冷启 author)
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        string runId = h.BoardService.GetTask(task.Id)!.WorkflowRunId!;
        WorkflowRunRecord runImpl = h.WorkflowRepo.GetRun(runId)!;
        string authorSid = runImpl.SessionSlots["author"].SessionId;
        Assert.Contains("FULL_ONLY_AUTHOR_CHECKLIST_MARKER_XYZ", h.PrimaryAdapter.LaunchedRequests[^1].Prompt, StringComparison.Ordinal);

        // R1: implement -> dual_review (冷启 rev_a 与 rev_b)
        WorkflowTaskOperationResult r1Par = await h.WorkflowCoordinator.AdvanceFromAgentAsync(
            runId,
            new WorkflowAdvanceRequest { StepToken = runImpl.CurrentStepToken!, Verdict = "done", Summary = "R1实现" },
            CancellationToken.None);
        Assert.Equal("dual_review", r1Par.Run!.CurrentStepId);
        string revASid = r1Par.Run.SessionSlots["rev_a"].SessionId;
        string revBSid = r1Par.Run.SessionSlots["rev_b"].SessionId;

        // 推进 R1 双分支 -> gate(fail) -> revise (单步复用 author 槽，追发成功 -> 消费瘦身 ReuseDeltaVolatileStepPrompt)
        foreach (WorkflowActiveParallelBranch b in r1Par.Run.ActiveParallelBranches.ToList())
        {
            await h.WorkflowCoordinator.AdvanceFromAgentAsync(
                runId,
                new WorkflowAdvanceRequest { StepToken = b.StepToken, Verdict = "pass", Summary = "R1审完" },
                CancellationToken.None);
        }

        WorkflowRunRecord runRevise1 = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("revise", runRevise1.CurrentStepId);
        (string sentSid1, string sentReusePrompt1) = Assert.Single(h.PrimaryAdapter.SentFollowups);
        Assert.Equal(authorSid, sentSid1);
        Assert.Contains(runRevise1.CurrentStepToken!, sentReusePrompt1, StringComparison.Ordinal);
        Assert.DoesNotContain("FULL_ONLY_REVISE_LONG_BOILERPLATE_MARKER", sentReusePrompt1, StringComparison.Ordinal);
        Assert.DoesNotContain("STABLE_PREFIX_SENTINEL_V013", sentReusePrompt1, StringComparison.Ordinal);

        // R2: revise -> dual_review；令 rev_b 的 SendPromptToSessionAsync 返回 false，rev_a 返回 true
        h.PrimaryAdapter.SendPromptFilter = sid => !string.Equals(sid, revBSid, StringComparison.Ordinal);
        int launchesBeforeR2Parallel = h.PrimaryAdapter.LaunchedRequests.Count;

        WorkflowTaskOperationResult r2Par = await h.WorkflowCoordinator.AdvanceFromAgentAsync(
            runId,
            new WorkflowAdvanceRequest { StepToken = runRevise1.CurrentStepToken!, Verdict = "done", Summary = "R1修订" },
            CancellationToken.None);
        Assert.Equal("dual_review", r2Par.Run!.CurrentStepId);

        // rev_a 走瘦身追发，不含 FULL_ONLY_REVA_BOILERPLATE_MARKER
        (string _, string revAReusePrompt) = h.PrimaryAdapter.SentFollowups.Last(x => x.SessionId == revASid);
        Assert.DoesNotContain("FULL_ONLY_REVA_BOILERPLATE_MARKER", revAReusePrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("STABLE_PREFIX_SENTINEL_V013", revAReusePrompt, StringComparison.Ordinal);

        // rev_b 追发返回 false -> 必须强制冷启回退并发送完整 VolatileStepPrompt + StablePrefix！
        Assert.Equal(launchesBeforeR2Parallel + 1, h.PrimaryAdapter.LaunchedRequests.Count);
        AdapterLaunchRequest revBFallbackLaunch = h.PrimaryAdapter.LaunchedRequests[^1];
        Assert.Contains("FULL_ONLY_REVB_BOILERPLATE_MARKER", revBFallbackLaunch.Prompt, StringComparison.Ordinal);
        Assert.Contains("STABLE_PREFIX_SENTINEL_V013", revBFallbackLaunch.Prompt, StringComparison.Ordinal);

        // R3: 令单步 author 槽追发抛异常 -> 强制冷启回退完整 VolatileStepPrompt + StablePrefix！
        h.PrimaryAdapter.SendPromptException = new IOException("simulated transport drop");
        int launchesBeforeSingleFallback = h.PrimaryAdapter.LaunchedRequests.Count;
        foreach (WorkflowActiveParallelBranch b in r2Par.Run.ActiveParallelBranches.ToList())
        {
            await h.WorkflowCoordinator.AdvanceFromAgentAsync(
                runId,
                new WorkflowAdvanceRequest { StepToken = b.StepToken, Verdict = "pass", Summary = "R2审完" },
                CancellationToken.None);
        }

        WorkflowRunRecord runRevise2 = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("revise", runRevise2.CurrentStepId);
        Assert.Equal(launchesBeforeSingleFallback + 1, h.PrimaryAdapter.LaunchedRequests.Count);
        AdapterLaunchRequest singleFallbackLaunch = h.PrimaryAdapter.LaunchedRequests[^1];
        Assert.Contains("FULL_ONLY_REVISE_LONG_BOILERPLATE_MARKER", singleFallbackLaunch.Prompt, StringComparison.Ordinal);
        Assert.Contains("STABLE_PREFIX_SENTINEL_V013", singleFallbackLaunch.Prompt, StringComparison.Ordinal);
    }

    // 行为: WorkflowVerifyStepExecutor 在 6-VCS 同树指纹命中时短路跳过重跑测试，沿 onPass 推进并写入 candidateFingerprint、testRunId 与 reused_clean_commit_test_pass
    [Theory]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task VerifyStepExecutor_All6VcsModes_ShortCircuitsVerifiedTree_AndWritesFingerprintAndTestRunId(
        Enum_VcsKind vcsKind,
        Enum_WorkspaceIsolationMode isolationMode)
    {
        bool usesInPlace = isolationMode == Enum_WorkspaceIsolationMode.InPlaceBackup;
        using FlowControlTestHarness h = new(
            _tempRoot,
            usesInPlaceWorkspace: usesInPlace,
            vcsKind: vcsKind);

        const string yaml = """
            schemaVersion: 1
            id: verify-reuse-test
            name: 同树指纹短路复用测试
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                prompt: 实现代码
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                requireCleanCandidate: true
                maxIterations: 3
                onPass: done
                onFail: impl
                onMaxIterations: $escalate
              - id: done
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("verify-reuse-test", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = $"6-VCS复用-{vcsKind}-{isolationMode}",
            WorkflowId = "repo:verify-reuse-test",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });

        string verifiedFp = $"fp-{vcsKind}-{isolationMode}-abc123456789";
        h.VcsProvider.CurrentFingerprint = verifiedFp;
        h.VcsProvider.CurrentIsClean = true;
        h.VcsProvider.CurrentIsFingerprintReliable = true;

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        // 先通过一次真实托管测试，使 TestExecutionQueueService 记住该精确 TreeHash + PresetCommandHash
        TestRunRecord seedRun = await h.TestQueueService.EnqueueTaskTestRunAsync(task.Id, "default", cancellationToken: CancellationToken.None);
        TestRunRecord? seedDone = await h.TestQueueService.WaitForCompletionAsync(seedRun.RunId, CancellationToken.None);
        Assert.NotNull(seedDone);
        Assert.Equal(Enum_TestRunStatus.Succeeded, seedDone!.Status);

        int commandCallsBeforeVerifyStep = h.ProcessRunner.CallCount;
        string runId = h.BoardService.GetTask(task.Id)!.WorkflowRunId!;
        WorkflowRunRecord runImpl = h.WorkflowRepo.GetRun(runId)!;

        // 推进 impl -> run_tests(verify: test_queue) 应直接命中短路并直达 done(Completed)，不再次跑外部测试命令！
        WorkflowTaskOperationResult adv = await h.WorkflowCoordinator.AdvanceFromAgentAsync(
            runId,
            new WorkflowAdvanceRequest { StepToken = runImpl.CurrentStepToken!, Summary = "实现完成" },
            CancellationToken.None);

        Assert.True(adv.Succeeded);
        Assert.Equal(WorkflowRunStatus.Completed, adv.Run!.Status);
        Assert.Equal(commandCallsBeforeVerifyStep, h.ProcessRunner.CallCount);

        WorkflowStepExecutionRecord verifyExec = h.WorkflowRepo.GetStepExecutions(runId)
            .Single(e => e.StepId == "run_tests");
        Assert.Equal(WorkflowStepExecutionStatus.Completed, verifyExec.Status);
        Assert.Equal("pass", verifyExec.Verdict);
        Assert.Equal(verifiedFp, verifyExec.CandidateFingerprint);
        Assert.Equal(seedRun.RunId, verifyExec.TestRunId);
        Assert.Contains("reused_clean_commit_test_pass", verifyExec.Output?.Summary ?? string.Empty, StringComparison.Ordinal);
        Assert.Equal("true", verifyExec.Output?.Fields["reusedCleanCommitTestPass"]);
        Assert.Equal(seedRun.RunId, verifyExec.Output?.Fields["reusedTestRunId"]);
    }

    // 行为: 已知运行前 Flaky 失败单事务原子标记 FlakyAutoRetried=1 后仅自动重试 1 次（不耗循环计数、不推进失败边）；第 2 次仍败或非 Flaky 失败输出 3 档诊断 + 完整日志路径
    [Fact]
    public async Task VerifyStepExecutor_AtomicFlakyAutoRetryOnce_AndThreeTierDiagnosticsOnFinalFailure()
    {
        using FlowControlTestHarness h = new(_tempRoot);

        const string yaml = """
            schemaVersion: 1
            id: flaky-retry-test
            name: Flaky原子重试与三档诊断测试
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                prompt: 实现代码
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                maxIterations: 3
                onPass: done
                onFail: fix_tests
                onMaxIterations: $escalate
              - id: fix_tests
                kind: agent
                workspace: isolated
                prompt: "修复测试：{{steps.run_tests.summary}}"
                next: run_tests
              - id: done
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("flaky-retry-test", yaml);

        // 暂停测试命令执行控制：先让托管测试入队后返回挂起，让我们用确定性 TestRunRecord 精确驱动回调
        TaskCompletionSource<CommandExecutionResult> gate1 = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource<CommandExecutionResult> gate2 = new(TaskCreationOptions.RunContinuationsAsynchronously);
        int runCallIndex = 0;
        h.ProcessRunner.CustomHandler = (_, _, _) =>
        {
            int idx = Interlocked.Increment(ref runCallIndex);
            return idx == 1 ? gate1.Task : gate2.Task;
        };

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Flaky原子重试测试",
            WorkflowId = "repo:flaky-retry-test",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        string runId = h.BoardService.GetTask(task.Id)!.WorkflowRunId!;
        WorkflowRunRecord runImpl = h.WorkflowRepo.GetRun(runId)!;

        // 推进 impl -> 进入 run_tests (WaitingVerify)
        WorkflowTaskOperationResult enterVerify = await h.WorkflowCoordinator.AdvanceFromAgentAsync(
            runId,
            new WorkflowAdvanceRequest { StepToken = runImpl.CurrentStepToken!, Summary = "完成实现" },
            CancellationToken.None);
        Assert.True(enterVerify.Succeeded);
        Assert.Equal(WorkflowRunStatus.WaitingVerify, enterVerify.Run!.Status);

        string verifyExecId = enterVerify.Run.CurrentExecutionId!;
        string verifyStepToken = enterVerify.Run.CurrentStepToken!;
        string initialTestRunId = h.WorkflowRepo.GetStepExecution(verifyExecId)!.TestRunId!;
        Assert.False(string.IsNullOrWhiteSpace(initialTestRunId));

        string logPath1 = Path.Combine(_tempRoot, "test-run-flaky-1.log");
        TestRunRecord flakyFail1 = new()
        {
            RunId = initialTestRunId,
            TaskId = task.Id,
            TaskTitle = task.Title,
            Kind = Enum_TestRunKind.Preset,
            VerifyPreset = "default",
            WorkingDirectory = h.RepoRoot,
            Priority = 1,
            Status = Enum_TestRunStatus.Failed,
            EnqueuedAtUtc = DateTimeOffset.UtcNow,
            Summary = "1 个测试失败",
            ErrorMessage = "Assert.Equal failed",
            LogFilePath = logPath1,
            Steps = [new TestRunStepResult { Command = "dotnet test", ExitCode = 1, Succeeded = false, DurationMs = 100 }],
            FailedCases =
            [
                new TestRunFailedCaseSummary
                {
                    SuiteKey = "FlakySuite",
                    CaseName = "TimingSensitiveTest",
                    ErrorFirstLine = "Expected 100 but got 99"
                }
            ],
            HasCompileError = false,
            AllFailuresKnownFlakyPriorToRun = true,
            PriorFlakyMatchedCases = ["FlakySuite::TimingSensitiveTest"]
        };

        // 第 1 次 Flaky 失败回调：必须单事务置 FlakyAutoRetried=true，重入队新测试，不推进失败边、不消耗 LoopDomainIterations！
        await h.WorkflowCoordinator.OnManagedTestCompletedAsync(
            task.Id,
            runId,
            verifyExecId,
            verifyStepToken,
            initialTestRunId,
            flakyFail1,
            CancellationToken.None);

        WorkflowRunRecord afterFirstFlaky = h.WorkflowRepo.GetRun(runId)!;
        WorkflowStepExecutionRecord execAfterFirstFlaky = h.WorkflowRepo.GetStepExecution(verifyExecId)!;
        Assert.Equal(WorkflowRunStatus.WaitingVerify, afterFirstFlaky.Status);
        Assert.Equal("run_tests", afterFirstFlaky.CurrentStepId);
        Assert.True(execAfterFirstFlaky.FlakyAutoRetried);
        Assert.NotEqual(initialTestRunId, execAfterFirstFlaky.TestRunId);
        Assert.DoesNotContain(afterFirstFlaky.LoopDomainIterations.Values, v => v > 0);
        Assert.Contains(
            h.BoardService.GetTaskDetail(task.Id)!.Events,
            ev => ev.Message.Contains("[FLAKY_TEST_DETECTED]", StringComparison.Ordinal));

        // 第 2 次仍失败（即使仍是 KnownFlaky）：已达硬上限 1 次，必须不再重试并推进 onFail -> fix_tests，带档位 1 诊断 + 完整日志路径
        string retryTestRunId = execAfterFirstFlaky.TestRunId!;
        string logPath2 = Path.Combine(_tempRoot, "test-run-flaky-2.log");
        TestRunRecord flakyFail2 = new()
        {
            RunId = retryTestRunId,
            TaskId = task.Id,
            TaskTitle = task.Title,
            Kind = Enum_TestRunKind.Preset,
            VerifyPreset = "default",
            WorkingDirectory = h.RepoRoot,
            Priority = 1,
            Status = Enum_TestRunStatus.Failed,
            EnqueuedAtUtc = DateTimeOffset.UtcNow,
            Summary = "第 2 次仍失败",
            LogFilePath = logPath2,
            Steps = [new TestRunStepResult { Command = "dotnet test", ExitCode = 1, Succeeded = false, DurationMs = 100 }],
            FailedCases =
            [
                new TestRunFailedCaseSummary
                {
                    SuiteKey = "FlakySuite",
                    CaseName = "TimingSensitiveTest",
                    ErrorFirstLine = "Expected 100 but got 98"
                }
            ],
            HasCompileError = false,
            AllFailuresKnownFlakyPriorToRun = true,
            PriorFlakyMatchedCases = ["FlakySuite::TimingSensitiveTest"]
        };

        await h.WorkflowCoordinator.OnManagedTestCompletedAsync(
            task.Id,
            runId,
            verifyExecId,
            verifyStepToken,
            retryTestRunId,
            flakyFail2,
            CancellationToken.None);

        WorkflowRunRecord afterSecondFail = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("fix_tests", afterSecondFail.CurrentStepId);
        Assert.Equal(WorkflowRunStatus.Running, afterSecondFail.Status);
        string stepSummary = afterSecondFail.StepOutputs["run_tests"].Summary ?? string.Empty;
        Assert.Contains("FlakySuite.TimingSensitiveTest", stepSummary, StringComparison.Ordinal);
        Assert.Contains($"完整日志：{logPath2}", stepSummary, StringComparison.Ordinal);

        // 释放挂起的后台命令，防止测试清理等待
        gate1.TrySetResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        gate2.TrySetResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });

        // 额外验证档位 2（编译错误）与档位 3（崩溃尾部）均生成带完整日志路径的精简诊断
        TestRunRecord tier2Compile = new()
        {
            RunId = "tr-tier2",
            TaskId = task.Id,
            TaskTitle = task.Title,
            Kind = Enum_TestRunKind.Preset,
            VerifyPreset = "default",
            WorkingDirectory = h.RepoRoot,
            Priority = 1,
            Status = Enum_TestRunStatus.Failed,
            EnqueuedAtUtc = DateTimeOffset.UtcNow,
            LogFilePath = "/logs/compile.log",
            HasCompileError = true,
            Steps =
            [
                new TestRunStepResult
                {
                    Command = "dotnet build",
                    ExitCode = 1,
                    Succeeded = false,
                    DurationMs = 100,
                    OutputSnippet = "Src/Foo.cs(12,5): error CS1002: ; expected"
                }
            ]
        };
        string tier2Diag = tier2Compile.BuildFailureDiagnosticSummary();
        Assert.Contains("error CS1002", tier2Diag, StringComparison.Ordinal);
        Assert.Contains("完整日志：/logs/compile.log", tier2Diag, StringComparison.Ordinal);

        TestRunRecord tier3Crash = new()
        {
            RunId = "tr-tier3",
            TaskId = task.Id,
            TaskTitle = task.Title,
            Kind = Enum_TestRunKind.Preset,
            VerifyPreset = "default",
            WorkingDirectory = h.RepoRoot,
            Priority = 1,
            Status = Enum_TestRunStatus.Failed,
            EnqueuedAtUtc = DateTimeOffset.UtcNow,
            LogFilePath = "/logs/crash.log",
            HasCompileError = false,
            Steps =
            [
                new TestRunStepResult
                {
                    Command = "dotnet test",
                    ExitCode = 139,
                    Succeeded = false,
                    DurationMs = 100,
                    OutputSnippet = "Fatal error. Segmentation fault."
                }
            ]
        };
        string tier3Diag = tier3Crash.BuildFailureDiagnosticSummary();
        Assert.Contains("Segmentation fault", tier3Diag, StringComparison.Ordinal);
        Assert.Contains("完整日志：/logs/crash.log", tier3Diag, StringComparison.Ordinal);
    }

    // 行为: DelegatedWorkflowService 持久化 CreatorSessionId/CreatorAdapterName，wf steer 仓外写入 amendments.md（区分 Running/Idle 能力与安全降级）并自动注入后续步骤与子委派，终态直投 DELEGATION_COMPLETED
    [Fact]
    public async Task DelegatedWorkflowService_OutOfWorkspaceAmendments_InjectsNextSteps_AndDirectNotifiesCreatorOnTerminal()
    {
        string userHome = Path.Combine(_tempRoot, "wfd-home");
        string repoRoot = Path.Combine(_tempRoot, "wfd-repo");
        Directory.CreateDirectory(userHome);
        Directory.CreateDirectory(repoRoot);
        File.WriteAllText(Path.Combine(repoRoot, "README.md"), "repo content", new UTF8Encoding(false));

        string workflowsDir = Path.Combine(userHome, "workflows");
        Directory.CreateDirectory(workflowsDir);
        const string wfdYaml = """
            schemaVersion: 1
            id: wfd-steer-notify
            name: 委派热插话与终态直投测试
            entry: explore
            steps:
              - id: explore
                kind: agent
                workspace: read_only
                prompt: 探索仓库结构
                next: synthesize
              - id: synthesize
                kind: agent
                workspace: read_only
                prompt: 输出 decision-brief.md
                next: complete
              - id: complete
                kind: deliver
                mode: complete
            """;
        File.WriteAllText(Path.Combine(workflowsDir, "wfd-steer-notify.yaml"), wfdYaml, new UTF8Encoding(false));

        ControllableHarnessAdapter liveAdapter = new(
            "paseo-live",
            supportsLiveSteering: true,
            supportsSessionResume: true);
        ControllableHarnessAdapter noLiveAdapter = new(
            "cli-no-live",
            supportsLiveSteering: false,
            supportsSessionResume: true);
        ControllableHarnessAdapter noResumeAdapter = new(
            "antigravity-readonly",
            supportsLiveSteering: false,
            supportsSessionResume: false);

        HarnessAdapterRegistry registry = new([liveAdapter, noLiveAdapter, noResumeAdapter]);
        DelegatedWorkflowWaitHub waitHub = new();
        DelegatedWorkflowService svc = new(
            userHome,
            waitHub,
            new FakeProcessRunner(),
            repoContextResolver: null,
            adapterRegistry: registry);

        // 1) 启动 wfd_*，记录 CreatorSessionId / CreatorAdapterName，当前步骤会话由 liveAdapter 承载且 Running
        liveAdapter.SessionStates["creator-lead-sess"] = Enum_SessionRunState.Idle;
        DelegatedWorkflowOperationResult started = await svc.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:wfd-steer-notify",
            RepoRoot = repoRoot,
            AdapterName = "paseo-live",
            CreatorSessionId = "creator-lead-sess",
            CreatorAdapterName = "paseo-live"
        });

        Assert.True(started.Succeeded);
        WorkflowRunRecord run = started.Run!;
        Assert.Equal("creator-lead-sess", run.CreatorSessionId);
        Assert.Equal("paseo-live", run.CreatorAdapterName);
        string step1SessionId = run.SessionId!;
        liveAdapter.SessionStates[step1SessionId] = Enum_SessionRunState.Running;

        // 2) Running 态 + SupportsLiveSteering=true -> 走 SendLiveSteeringPromptAsync，且 amendments.md 严格位于仓外
        DelegatedWorkflowSteerResult steer1 = await svc.SteerDelegationAsync(
            run.RunId,
            "请额外排查并发死锁风险",
            live: true,
            actor: "orchestrator:creator-lead-sess");

        Assert.True(steer1.Succeeded);
        Assert.Equal(1, steer1.AmendmentSequence);
        Assert.True(steer1.DeliveredLive);
        Assert.Equal("LiveSteering", steer1.DeliveryMode);
        Assert.True(File.Exists(steer1.AmendmentsFilePath));
        Assert.True(OrchestratorAccessGuard.IsPathWithinDirectory(steer1.AmendmentsFilePath, svc.DelegationsRootDirectory));
        Assert.False(OrchestratorAccessGuard.IsPathWithinDirectory(steer1.AmendmentsFilePath, repoRoot));
        Assert.Single(liveAdapter.LiveSteerings, x => x.SessionId == step1SessionId && x.Prompt.Contains("并发死锁风险", StringComparison.Ordinal));
        Assert.Empty(liveAdapter.SentFollowups);

        // 3) Idle 态 + SupportsSessionResume=true -> 走 SendPromptToSessionAsync
        liveAdapter.SessionStates[step1SessionId] = Enum_SessionRunState.Idle;
        DelegatedWorkflowSteerResult steer2 = await svc.SteerDelegationAsync(
            run.RunId,
            "请顺便核查错误码映射",
            live: true,
            actor: "orchestrator:creator-lead-sess");
        Assert.Equal(2, steer2.AmendmentSequence);
        Assert.True(steer2.DeliveredLive);
        Assert.Equal("SessionResume", steer2.DeliveryMode);
        Assert.Single(liveAdapter.SentFollowups, x => x.SessionId == step1SessionId && x.Prompt.Contains("错误码映射", StringComparison.Ordinal));

        // 4) 推进 explore -> synthesize：验证下一步 Prompt 自动注入 amendments.md 全量内容
        DelegatedWorkflowOperationResult adv1 = await svc.AdvanceStepAsync(
            run.RunId,
            new DelegatedWorkflowAdvanceRequest
            {
                StepToken = run.CurrentStepToken!,
                Summary = "探索完毕"
            });
        Assert.True(adv1.Succeeded);
        Assert.Equal("synthesize", adv1.Run!.CurrentStepId);
        Assert.Contains("请额外排查并发死锁风险", adv1.CurrentPrompt!.FullPrompt, StringComparison.Ordinal);
        Assert.Contains("请顺便核查错误码映射", adv1.CurrentPrompt.FullPrompt, StringComparison.Ordinal);

        // 5) Depth 2 子委派自动继承父级 amendments.md
        DelegatedWorkflowOperationResult childStarted = await svc.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:wfd-steer-notify",
            RepoRoot = repoRoot,
            ParentRunId = run.RunId,
            ForceCallerDriven = true
        });
        Assert.True(childStarted.Succeeded);
        Assert.Contains("请额外排查并发死锁风险", childStarted.CurrentPrompt!.FullPrompt, StringComparison.Ordinal);

        // 6) 写入 decision-brief.md 并推进父委派到达终态 Completed -> 应直接经 _adapterRegistry 向 CreatorSessionId 投送 DELEGATION_COMPLETED
        string briefPath = Path.Combine(run.StorageDirPath!, "decision-brief.md");
        File.WriteAllText(briefPath, "# Decision Brief\n结论已就绪", new UTF8Encoding(false));

        DelegatedWorkflowOperationResult adv2 = await svc.AdvanceStepAsync(
            run.RunId,
            new DelegatedWorkflowAdvanceRequest
            {
                StepToken = adv1.Run.CurrentStepToken!,
                Summary = "已输出 Decision Brief"
            });
        Assert.True(adv2.Succeeded);
        Assert.Equal(WorkflowRunStatus.Completed, adv2.Run!.Status);

        (string notifySid, string notifyPrompt) = Assert.Single(
            liveAdapter.SentFollowups,
            x => x.SessionId == "creator-lead-sess");
        Assert.Equal("creator-lead-sess", notifySid);
        Assert.Contains("DELEGATION_COMPLETED", notifyPrompt, StringComparison.Ordinal);
        Assert.Contains(run.RunId, notifyPrompt, StringComparison.Ordinal);
        Assert.Contains("decision-brief.md", notifyPrompt, StringComparison.Ordinal);

        // 7) Running 态但 SupportsLiveSteering=false 时安全降级为 NextStepBoundary（绝不对 Running 态调 SendPromptToSessionAsync）
        DelegatedWorkflowOperationResult noLiveRun = await svc.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:wfd-steer-notify",
            RepoRoot = repoRoot,
            AdapterName = "cli-no-live",
            CreatorSessionId = "creator-antigravity",
            CreatorAdapterName = "antigravity-readonly"
        });
        string noLiveSid = noLiveRun.Run!.SessionId!;
        noLiveAdapter.SessionStates[noLiveSid] = Enum_SessionRunState.Running;

        DelegatedWorkflowSteerResult degradedSteer = await svc.SteerDelegationAsync(
            noLiveRun.Run.RunId,
            "等待下一步边界吸收",
            live: true,
            actor: "orchestrator");
        Assert.True(degradedSteer.Succeeded);
        Assert.False(degradedSteer.DeliveredLive);
        Assert.Equal("NextStepBoundary", degradedSteer.DeliveryMode);
        Assert.Equal("ADAPTER_NO_LIVE_STEERING", degradedSteer.DegradedReason);
        Assert.Empty(noLiveAdapter.SentFollowups);
        Assert.Empty(noLiveAdapter.LiveSteerings);

        // 不支持追发的发起者适配器（antigravity-readonly）到达终态安全降级，零异常
        DelegatedWorkflowOperationResult noLiveAdv1 = await svc.AdvanceStepAsync(
            noLiveRun.Run.RunId,
            new DelegatedWorkflowAdvanceRequest { StepToken = noLiveRun.Run.CurrentStepToken!, Summary = "step1" });
        DelegatedWorkflowOperationResult noLiveAdv2 = await svc.AdvanceStepAsync(
            noLiveRun.Run.RunId,
            new DelegatedWorkflowAdvanceRequest { StepToken = noLiveAdv1.Run!.CurrentStepToken!, Summary = "step2" });
        Assert.Equal(WorkflowRunStatus.Completed, noLiveAdv2.Run!.Status);
        Assert.Empty(noResumeAdapter.SentFollowups);
        Assert.Empty(noResumeAdapter.LiveSteerings);
    }

    // 行为: 委派子会话自身调 wf advance 到达终态时，先完成 WaitHub 信号与 DELEGATION_COMPLETED 回调且不因请求取消而截断，再延迟归档自身会话
    [Fact]
    public async Task DelegatedWorkflowService_TerminalAdvance_NotifiesCreatorAndWaitHubBeforeSelfArchiveEvenWhenCallerCancels()
    {
        string userHome = Path.Combine(_tempRoot, "wfd-term-order-home");
        string repoRoot = Path.Combine(_tempRoot, "wfd-term-order-repo");
        Directory.CreateDirectory(userHome);
        Directory.CreateDirectory(repoRoot);
        File.WriteAllText(Path.Combine(repoRoot, "README.md"), "repo content", new UTF8Encoding(false));

        string workflowsDir = Path.Combine(userHome, "workflows");
        Directory.CreateDirectory(workflowsDir);
        const string singleStepYaml = """
            schemaVersion: 1
            id: wfd-terminal-order
            name: 终态顺序与抗取消测试
            entry: critique
            steps:
              - id: critique
                kind: agent
                workspace: read_only
                prompt: 执行评审
                next: complete
              - id: complete
                kind: deliver
                mode: complete
            """;
        File.WriteAllText(Path.Combine(workflowsDir, "wfd-terminal-order.yaml"), singleStepYaml, new UTF8Encoding(false));

        ControllableHarnessAdapter liveAdapter = new(
            "paseo-live",
            supportsLiveSteering: true,
            supportsSessionResume: true);
        liveAdapter.SessionStates["creator-parent-sess"] = Enum_SessionRunState.Idle;

        HarnessAdapterRegistry registry = new([liveAdapter]);
        DelegatedWorkflowWaitHub waitHub = new();
        DelegatedWorkflowService svc = new(
            userHome,
            waitHub,
            new FakeProcessRunner(),
            repoContextResolver: null,
            adapterRegistry: registry);

        DelegatedWorkflowOperationResult started = await svc.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:wfd-terminal-order",
            RepoRoot = repoRoot,
            AdapterName = "paseo-live",
            CreatorSessionId = "creator-parent-sess",
            CreatorAdapterName = "paseo-live"
        });
        Assert.True(started.Succeeded);
        WorkflowRunRecord run = started.Run!;

        Task<DelegatedRunWaitSignal> waitTask = svc.WaitForTerminalAsync(run.RunId, CancellationToken.None);

        // 模拟调用方 HTTP RequestAborted 在终态推进返回前已取消，验证终态回调与 WaitHub 绝不被中断
        using CancellationTokenSource abortedRequestCts = new();
        abortedRequestCts.Cancel();

        DelegatedWorkflowOperationResult adv = await svc.AdvanceStepAsync(
            run.RunId,
            new DelegatedWorkflowAdvanceRequest
            {
                StepToken = run.CurrentStepToken!,
                Summary = "评审完成"
            },
            abortedRequestCts.Token);
        Assert.True(adv.Succeeded);
        Assert.Equal(WorkflowRunStatus.Completed, adv.Run!.Status);

        DelegatedRunWaitSignal signal = await waitTask.WaitAsync(TimeSpan.FromSeconds(5));
        Assert.Equal(run.RunId, signal.RunId);
        Assert.Equal(WorkflowRunStatus.Completed, signal.RunStatus);

        Assert.Contains(
            liveAdapter.SentFollowups,
            x => x.SessionId == "creator-parent-sess" && x.Prompt.Contains("DELEGATION_COMPLETED", StringComparison.Ordinal));
    }

    private sealed class FlowControlTestHarness : IDisposable
    {
        public string RepoRoot { get; }
        public string GlobalWorkflowsRoot { get; }
        public BoardProjectConfig Config { get; }
        public BoardChangeNotifier Notifier { get; } = new();
        public SqliteTaskRepository TaskRepo { get; }
        public SqliteWorkflowRunRepository WorkflowRepo { get; }
        public TaskStorageService StorageService { get; }
        public TaskMessageService MessageService { get; }
        public TaskGovernanceService GovernanceService { get; }
        public TaskBoardService BoardService { get; }
        public FakeProcessRunner ProcessRunner { get; }
        public FakeVcsWorkspaceProvider VcsProvider { get; }
        public TestExecutionQueueService TestQueueService { get; }
        public ControllableHarnessAdapter PrimaryAdapter { get; }
        public HarnessAdapterRegistry AdapterRegistry { get; }
        public AdapterPromptProfileResolver PromptProfileResolver { get; }
        public SessionWakeHub WakeHub { get; }
        public CollaborationWaitHub CollaborationWaitHub { get; }
        public MergeWaitHub MergeWaitHub { get; }
        public WorkflowWaitHub WorkflowWaitHub { get; }
        public TaskDeliveryGateService DeliveryGateService { get; }
        public WorkflowCoordinator WorkflowCoordinator { get; }
        public TaskExecutionCoordinator Coordinator { get; }

        public FlowControlTestHarness(
            string root,
            bool usesInPlaceWorkspace = false,
            Enum_VcsKind vcsKind = Enum_VcsKind.Directory)
        {
            string instanceDir = Path.Combine(root, $"case-{Guid.NewGuid():N}");
            RepoRoot = Path.Combine(instanceDir, "repo");
            string dataDir = Path.Combine(instanceDir, "data");
            GlobalWorkflowsRoot = Path.Combine(instanceDir, "global-workflows");
            Directory.CreateDirectory(RepoRoot);
            Directory.CreateDirectory(dataDir);
            Directory.CreateDirectory(GlobalWorkflowsRoot);

            Config = new BoardProjectConfig
            {
                RepositoryId = "v013-w2-2-repo",
                RepositoryName = "V013W22Repo",
                RepositoryRoot = RepoRoot,
                DataDirectory = dataDir,
                BaseBranch = "main",
                DefaultAdapter = "primary",
                DefaultModel = "model-a",
                VcsKind = vcsKind,
                WorkspaceIsolationMode = usesInPlaceWorkspace
                    ? Enum_WorkspaceIsolationMode.InPlaceBackup
                    : Enum_WorkspaceIsolationMode.Isolated,
                ReviewPolicy = Enum_ReviewPolicy.None,
                RequireTestBeforeSubmit = false,
                RequireWalkthroughByDefault = false,
                RequireParentAuditRound = false,
                VerifyCommands = ["echo ok"],
                VerifyPresets = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase)
                {
                    ["default"] = ["echo ok"]
                }
            };

            string dbPath = Config.ResolveDatabasePath();
            TaskRepo = new SqliteTaskRepository(dbPath);
            TaskRepo.Initialize();
            WorkflowRepo = new SqliteWorkflowRunRepository(TaskRepo);
            WorkflowRepo.Initialize();

            SqliteTaskAttachmentRepository attachRepo = new(dbPath);
            TaskAttachmentService attachService = new(attachRepo, TaskRepo, Config, Notifier);
            StorageService = new TaskStorageService(TaskRepo, Config, Notifier, attachService);
            SqliteTaskMessageRepository msgRepo = new(dbPath);
            MessageService = new TaskMessageService(TaskRepo, msgRepo, Notifier);
            SqliteTaskGovernanceRepository govRepo = new(TaskRepo);
            GovernanceService = new TaskGovernanceService(TaskRepo, govRepo, Config, StorageService, Notifier, MessageService);

            BoardRuntimeController runtime = new(Config, Notifier);
            BoardService = new TaskBoardService(
                TaskRepo,
                Config,
                Notifier,
                tagService: null,
                timelineRepository: null,
                messageService: MessageService,
                runtimeController: runtime,
                scheduledTaskRepository: null,
                attachmentService: attachService,
                storageService: StorageService,
                governanceService: GovernanceService);

            ProcessRunner = new FakeProcessRunner();
            VcsProvider = new FakeVcsWorkspaceProvider(RepoRoot, vcsKind, usesInPlaceWorkspace);
            ProcessRunner.GitCommandHandler = (args, _) =>
            {
                if (args.Count >= 2 && string.Equals(args[0], "status", StringComparison.OrdinalIgnoreCase))
                {
                    return Task.FromResult(new CommandExecutionResult
                    {
                        ExitCode = 0,
                        StandardOutput = VcsProvider.CurrentIsClean ? string.Empty : " M Src/Dirty.cs\n"
                    });
                }

                if (args.Count >= 2 && string.Equals(args[0], "rev-parse", StringComparison.OrdinalIgnoreCase))
                {
                    return Task.FromResult(new CommandExecutionResult
                    {
                        ExitCode = 0,
                        StandardOutput = VcsProvider.CurrentFingerprint + "\n"
                    });
                }

                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty });
            };
            runtime.SetWorkspaceIsolationState(
                VcsProvider.Capabilities.EffectiveIsolationMode,
                VcsProvider.Capabilities.UsesInPlaceWorkspace,
                null);

            TestQueueService = new TestExecutionQueueService(
                BoardService,
                ProcessRunner,
                Notifier,
                NullLogger<TestExecutionQueueService>.Instance,
                vcsProvider: VcsProvider);

            PrimaryAdapter = new ControllableHarnessAdapter("primary", supportsLiveSteering: true, supportsSessionResume: true);
            AdapterRegistry = new HarnessAdapterRegistry([PrimaryAdapter]);
            PromptProfileResolver = new AdapterPromptProfileResolver(AdapterRegistry, BoardService);
            WakeHub = new SessionWakeHub(Notifier);
            CollaborationWaitHub = new CollaborationWaitHub(BoardService, MessageService, Notifier);
            MergeWaitHub = new MergeWaitHub(BoardService, Notifier);
            WorkflowWaitHub = new WorkflowWaitHub(Notifier);

            DeliveryGateService = new TaskDeliveryGateService(
                BoardService,
                VcsProvider,
                GovernanceService,
                TestQueueService,
                StorageService);

            WorkflowCoordinator = new WorkflowCoordinator(
                BoardService,
                WorkflowRepo,
                VcsProvider,
                AdapterRegistry,
                PromptProfileResolver,
                DeliveryGateService,
                WorkflowWaitHub,
                ProcessRunner,
                GlobalWorkflowsRoot,
                NullLogger<WorkflowCoordinator>.Instance,
                TestQueueService,
                GovernanceService,
                StorageService,
                tagService: null,
                mergeWaitHub: MergeWaitHub);

            Coordinator = new TaskExecutionCoordinator(
                BoardService,
                gitManager: null,
                AdapterRegistry,
                WakeHub,
                NullLogger<TaskExecutionCoordinator>.Instance,
                tagService: null,
                CollaborationWaitHub,
                MergeWaitHub,
                MessageService,
                mergeProgressObserver: null,
                PromptProfileResolver,
                VcsProvider,
                GovernanceService,
                ProcessRunner,
                DeliveryGateService);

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
            WorkflowCoordinator.Dispose();
            AgentBoard.Tests.TestHelpers.TempDirectoryScope.ClearSqlitePoolsUnderDirectory(Config.DataDirectory);
        }
    }

    private sealed class FakeProcessRunner : IProcessRunner
    {
        private int _callCount;
        public int CallCount => Volatile.Read(ref _callCount);
        public Func<string, string, CancellationToken, Task<CommandExecutionResult>>? CustomHandler { get; set; }
        public Func<IReadOnlyList<string>, CancellationToken, Task<CommandExecutionResult>>? GitCommandHandler { get; set; }

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            Interlocked.Increment(ref _callCount);
            if (CustomHandler is not null)
            {
                return CustomHandler(fileName, workingDirectory, cancellationToken);
            }

            if (GitCommandHandler is not null && string.Equals(fileName, "git", StringComparison.OrdinalIgnoreCase))
            {
                return GitCommandHandler(arguments, cancellationToken);
            }

            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            Interlocked.Increment(ref _callCount);
            if (CustomHandler is not null)
            {
                return CustomHandler(shellCommand, workingDirectory, cancellationToken);
            }

            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        }
    }

    private sealed class FakeVcsWorkspaceProvider : IVcsWorkspaceProvider
    {
        private readonly string _repoRoot;
        private readonly ConcurrentDictionary<long, string> _activeWorkspaces = new();

        public FakeVcsWorkspaceProvider(string repoRoot, Enum_VcsKind vcsKind, bool usesInPlace)
        {
            _repoRoot = repoRoot;
            Capabilities = new VcsCapabilities
            {
                VcsKind = vcsKind,
                SupportsLocalCommit = vcsKind == Enum_VcsKind.Git,
                SupportsMerge = true,
                SupportsParallelTest = !usesInPlace,
                EffectiveIsolationMode = usesInPlace ? Enum_WorkspaceIsolationMode.InPlaceBackup : Enum_WorkspaceIsolationMode.Isolated,
                UsesInPlaceWorkspace = usesInPlace
            };
        }

        public VcsCapabilities Capabilities { get; }
        public string CurrentFingerprint { get; set; } = "fp-clean-001";
        public bool CurrentIsClean { get; set; } = true;
        public bool CurrentIsFingerprintReliable { get; set; } = true;

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) =>
            Task.FromResult<string?>("base-001");

        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(_activeWorkspaces.ContainsKey(task.Id));

        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
        {
            string path = Capabilities.UsesInPlaceWorkspace
                ? _repoRoot
                : Path.Combine(_repoRoot, "..", $"wt-t{task.Id}-{Guid.NewGuid():N}");
            Directory.CreateDirectory(path);
            if (!Capabilities.UsesInPlaceWorkspace && Directory.Exists(_repoRoot))
            {
                foreach (string srcFile in Directory.EnumerateFiles(_repoRoot, "*", SearchOption.TopDirectoryOnly))
                {
                    File.Copy(srcFile, Path.Combine(path, Path.GetFileName(srcFile)), overwrite: true);
                }
            }
            _activeWorkspaces[task.Id] = path;
            return Task.FromResult(new VcsWorkspaceLease
            {
                WorkspacePath = path,
                BranchName = $"task/t-{task.Id}",
                BaselineId = "base-001",
                IsInPlace = Capabilities.UsesInPlaceWorkspace
            });
        }

        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken)
        {
            _activeWorkspaces.TryRemove(task.Id, out _);
            return Task.CompletedTask;
        }

        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>(["Src/Feature.cs"], StringComparer.OrdinalIgnoreCase));

        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken)
        {
            Dictionary<string, VcsFileEntry> files = new(StringComparer.OrdinalIgnoreCase)
            {
                ["Src/Feature.cs"] = new VcsFileEntry
                {
                    RelativePath = "Src/Feature.cs",
                    ChangeKind = VcsFileChangeKind.Modified,
                    Sha256 = "sha-feature-1"
                }
            };
            return Task.FromResult(new VcsCandidateSnapshot
            {
                BaselineId = "base-001",
                Fingerprint = CurrentFingerprint,
                CommitOrRevision = CurrentFingerprint,
                Files = files,
                ChangedPaths = new HashSet<string>(files.Keys, StringComparer.OrdinalIgnoreCase),
                IsClean = CurrentIsClean,
                DirtyFiles = CurrentIsClean ? [] : ["Src/Dirty.cs"],
                IsFingerprintReliable = CurrentIsFingerprintReliable
            });
        }

        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) =>
            Task.FromResult<byte[]?>(null);

        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(CurrentIsClean);

        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmitted,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken) =>
            Task.FromResult(new VcsApplyResult
            {
                Succeeded = true,
                DeliveredRef = "commit-merged-001",
                TreeOrManifestHash = CurrentFingerprint,
                BaseHeadHash = "base-001",
                OutputLog = "Merged cleanly"
            });
    }

    private sealed class ControllableHarnessAdapter : IHarnessAdapter
    {
        private readonly Lock _recordLock = new();
        private readonly List<AdapterLaunchRequest> _launchedRequests = [];
        private readonly List<(string SessionId, string Prompt)> _sentFollowups = [];
        private readonly List<(string SessionId, string Prompt)> _liveSteerings = [];
        private int _seq;

        public ControllableHarnessAdapter(string name, bool supportsLiveSteering, bool supportsSessionResume)
        {
            Name = name;
            Capabilities = new HarnessCapabilities
            {
                DisplayName = name,
                SupportsLiveSteering = supportsLiveSteering,
                SupportsSessionResume = supportsSessionResume,
                PromptProfile = new HarnessPromptProfile
                {
                    SupportsSessionResume = supportsSessionResume
                }
            };
        }

        public string Name { get; }
        public bool IsAvailable { get; set; } = true;
        public string StatusSummary => IsAvailable ? "ready" : "offline";
        public HarnessCapabilities Capabilities { get; }
        public IReadOnlyList<AdapterLaunchRequest> LaunchedRequests { get { lock (_recordLock) { return [.. _launchedRequests]; } } }
        public IReadOnlyList<(string SessionId, string Prompt)> SentFollowups { get { lock (_recordLock) { return [.. _sentFollowups]; } } }
        public IReadOnlyList<(string SessionId, string Prompt)> LiveSteerings { get { lock (_recordLock) { return [.. _liveSteerings]; } } }
        public ConcurrentDictionary<string, Enum_SessionRunState> SessionStates { get; } = new(StringComparer.OrdinalIgnoreCase);
        public Func<string, bool>? SendPromptFilter { get; set; }
        public Exception? SendPromptException { get; set; }

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            lock (_recordLock)
            {
                _launchedRequests.Add(request);
            }
            string sid = $"{Name}-sess-{Interlocked.Increment(ref _seq)}";
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = sid,
                SessionTitle = request.SessionTitle
            });
        }

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            if (SendPromptException is not null)
            {
                throw SendPromptException;
            }

            lock (_recordLock)
            {
                _sentFollowups.Add((sessionId, prompt));
            }
            bool ok = SendPromptFilter?.Invoke(sessionId) ?? true;
            return Task.FromResult(ok);
        }

        public Task<bool> SendLiveSteeringPromptAsync(string sessionId, string prompt, CancellationToken cancellationToken = default)
        {
            lock (_recordLock)
            {
                _liveSteerings.Add((sessionId, prompt));
            }
            return Task.FromResult(true);
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
        {
            Enum_SessionRunState state = SessionStates.TryGetValue(sessionId, out Enum_SessionRunState s)
                ? s
                : Enum_SessionRunState.Idle;
            return Task.FromResult(new AdapterSessionStatus { RunState = state });
        }

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public string BuildSessionOpenHint(string sessionId) => $"{Name}://{sessionId}";
    }
}
