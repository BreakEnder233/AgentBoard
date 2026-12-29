using System.Collections.Concurrent;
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
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class WorkflowTaskRuntimeIntegrationTests : IDisposable
{
    private readonly string _tempRoot;

    public WorkflowTaskRuntimeIntegrationTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-wf-rt-{Guid.NewGuid():N}");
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
            // 忽略测试清理锁文件。
        }
    }

    [Fact]
    public async Task PlanReviewImplement_EndToEnd_LazyIsolation_FreshUpgrade_ApprovalGate_GovernanceBridge_AndAtomicMergeUnlock()
    {
        using TestHarness h = new(_tempRoot, reviewPolicy: Enum_ReviewPolicy.Agent, requireTestBeforeSubmit: true);

        // 创建工作流工单 + 受阻塞下游工单
        TaskItem wfTask = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "实现完整工作流特性",
            Description = "走 builtin:plan-review-implement 全链路",
            WorkflowId = "builtin:plan-review-implement",
            AdapterName = "primary",
            Model = "model-a",
            AutoMerge = true,
            AllowedScopes = ["Src/**"],
            PublishImmediately = true
        });
        TaskItem downstream = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "下游依赖工单",
            DependencyIds = [wfTask.Id],
            PublishImmediately = true
        });
        Assert.Equal(Enum_TaskStatus.Blocked, downstream.Status);

        // 1) 认领并派发 -> 入口 explore (read_only) 不应触发 IsolateAsync！
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        Assert.Equal(wfTask.Id, claimed.Id);
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        Assert.Equal(0, h.VcsProvider.IsolateCallCount);
        TaskItem afterExplore = h.BoardService.GetTaskDetail(wfTask.Id)!.Task;
        Assert.Null(afterExplore.WorktreePath);
        Assert.False(string.IsNullOrWhiteSpace(afterExplore.WorkflowRunId));
        string runId = afterExplore.WorkflowRunId!;
        string exploreSessionId = afterExplore.SessionId!;
        WorkflowRunRecord run = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("explore", run.CurrentStepId);

        // 2) explore -> draft_plan (同为 read_only + reuse，原地复用 exploreSessionId)
        WorkflowTaskOperationResult adv1 = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            Summary = "代码探索完成"
        }, CancellationToken.None);
        Assert.True(adv1.Succeeded);
        Assert.Equal("draft_plan", adv1.Run!.CurrentStepId);
        Assert.Equal(exploreSessionId, h.BoardService.GetTaskDetail(wfTask.Id)!.Task.SessionId);
        Assert.Single(h.PrimaryAdapter.SentFollowups);

        // 写 plan.md 产物并推进 draft_plan（governanceBridge: submit_plan）
        string storageDir = h.StorageService.GetTaskStorageDir(wfTask.Id, createIfMissing: true);
        File.WriteAllText(Path.Combine(storageDir, "plan.md"), "# Plan v1\n实施计划");

        WorkflowTaskOperationResult adv2 = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = adv1.Run.CurrentStepToken!,
            Summary = "初版方案已提交",
            ArtifactPath = "plan.md",
            Fields = new Dictionary<string, string> { ["proposedScopes"] = "Src/**" }
        }, CancellationToken.None);
        Assert.True(adv2.Succeeded);
        Assert.Equal("plan_review/review", adv2.Run!.CurrentStepId);

        TaskItem afterDraftPlan = h.BoardService.GetTaskDetail(wfTask.Id)!.Task;
        Assert.Equal("plan.md", afterDraftPlan.PlanDocPath);
        Assert.Equal("初版方案已提交", afterDraftPlan.PlanSummary);
        Assert.True(afterDraftPlan.CurrentPlanVersion >= 1);
        // plan_review/review 声明 session: fresh -> 必须新开独立会话
        string planReviewSessionId = afterDraftPlan.SessionId!;
        Assert.NotEqual(exploreSessionId, planReviewSessionId);

        // 3) 写入审查通过报告并推进 plan_review/review -> verdict_gate(check) 自动通过 -> approve_plan(approval)
        string reviewRelPath = "reviews/plan_review-r1.md";
        string reviewFullPath = Path.Combine(storageDir, reviewRelPath);
        Directory.CreateDirectory(Path.GetDirectoryName(reviewFullPath)!);
        File.WriteAllText(reviewFullPath, "# Review\nVerdict: PASS");

        WorkflowTaskOperationResult adv3 = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = adv2.Run.CurrentStepToken!,
            Summary = "方案独立审查通过",
            ArtifactPath = reviewRelPath,
            Verdict = "PASS"
        }, CancellationToken.None);
        Assert.True(adv3.Succeeded);
        Assert.Equal("approve_plan", adv3.Run!.CurrentStepId);
        Assert.Equal(WorkflowRunStatus.WaitingApproval, adv3.Run.Status);

        // 验证工单进入 Waiting(WorkflowApproval) 且所有绕过路径均被拦截
        TaskItem waitingTask = h.BoardService.GetTaskDetail(wfTask.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Waiting, waitingTask.Status);
        Assert.Equal(Enum_WaitKind.WorkflowApproval, waitingTask.WaitKind);

        Assert.Throws<InvalidOperationException>(() => h.CollaborationWaitHub.ForceWakeWithDetails(wfTask.Id, "尝试绕过"));
        await Assert.ThrowsAsync<InvalidOperationException>(() => h.CollaborationWaitHub.WaitAsync(wfTask.Id, CancellationToken.None));
        Assert.False(await h.ParentEscalationCoordinator.TryWakeOfflineSessionAsync(wfTask.Id, "尝试离线唤醒", CancellationToken.None));
        await Assert.ThrowsAsync<InvalidOperationException>(() => h.Coordinator.RequeueTaskAsync(wfTask.Id, "尝试重排", CancellationToken.None));

        // AI 不可直接 advance 审批步骤
        WorkflowTaskOperationResult blockedAdvance = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = adv3.Run.CurrentStepToken!,
            Summary = "AI 尝试绕过审批"
        }, CancellationToken.None);
        Assert.False(blockedAdvance.Succeeded);
        Assert.Contains(blockedAdvance.Diagnostics, d => d.Code == "APPROVAL_REQUIRES_HUMAN");

        // 4) 人工审批：先验错误 nonce 被拒，再验驳回（触发 revise_plan + update_plan 保留 ProposedScopes）
        WorkflowPendingApprovalSnapshot pending = h.WorkflowCoordinator.GetPendingApproval(runId)!;
        Assert.NotNull(pending);
        WorkflowTaskOperationResult badNonce = await h.WorkflowCoordinator.ResolveApprovalAsync(runId, true, "wrong-nonce");
        Assert.False(badNonce.Succeeded);

        WorkflowTaskOperationResult rejected = await h.WorkflowCoordinator.ResolveApprovalAsync(runId, false, pending.ApprovalNonce, note: "请补充边界说明");
        Assert.True(rejected.Succeeded);
        Assert.Equal("revise_plan", rejected.Run!.CurrentStepId);

        // revise_plan (update_plan + preserveProposedScopes: true) 不传 proposedScopes 也应保留 Src/**
        File.WriteAllText(Path.Combine(storageDir, "plan.md"), "# Plan v2\n已补充边界说明");
        WorkflowTaskOperationResult afterRevise = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = rejected.Run.CurrentStepToken!,
            Summary = "已按审批意见修订方案"
        }, CancellationToken.None);
        Assert.True(afterRevise.Succeeded);
        Assert.Equal("plan_review/review", afterRevise.Run!.CurrentStepId);
        TaskPlanVersion latestPlanVer = h.GovernanceService.GetGovernanceDetail(wfTask.Id).PlanVersions.OrderByDescending(v => v.Version).First();
        Assert.Contains("Src/**", latestPlanVer.ProposedScopes);

        // 第二轮审查通过回到 approve_plan
        string review2Rel = "reviews/plan_review-r2.md";
        File.WriteAllText(Path.Combine(storageDir, review2Rel), "# Review 2\nVerdict: PASS");
        WorkflowTaskOperationResult backToApproval = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = afterRevise.Run.CurrentStepToken!,
            ArtifactPath = review2Rel,
            Verdict = "PASS"
        }, CancellationToken.None);
        Assert.Equal("approve_plan", backToApproval.Run!.CurrentStepId);

        // 5) 人工批准 approve_plan -> 进入 implement (首次 null -> isolated，非 InPlace 自动升级 fresh + 懒创建工作区)
        WorkflowPendingApprovalSnapshot pending2 = h.WorkflowCoordinator.GetPendingApproval(runId)!;
        string sessionBeforeImplement = h.BoardService.GetTaskDetail(wfTask.Id)!.Task.SessionId!;
        WorkflowTaskOperationResult approvedRes = await h.WorkflowCoordinator.ResolveApprovalAsync(runId, true, pending2.ApprovalNonce, note: "LGTM");
        Assert.True(approvedRes.Succeeded);
        Assert.Equal("implement", approvedRes.Run!.CurrentStepId);
        Assert.Equal(1, h.VcsProvider.IsolateCallCount);

        TaskItem afterImplementStart = h.BoardService.GetTaskDetail(wfTask.Id)!.Task;
        Assert.False(string.IsNullOrWhiteSpace(afterImplementStart.WorktreePath));
        // 首次 null -> isolated 自动升级 fresh，拉起全新会话，并且新提示词包含新建的工作区路径
        Assert.NotEqual(sessionBeforeImplement, afterImplementStart.SessionId);
        Assert.Contains(afterImplementStart.WorktreePath!, h.PrimaryAdapter.LaunchedRequests[^1].Prompt, StringComparison.Ordinal);

        // 验证 EnsureTaskWorkspaceForStepAsync 再次调用复用已有工作区（NewlyAcquired=false，不重复调用 IsolateAsync）
        StepWorkspaceEnsureResult ensureReuse = await h.Coordinator.EnsureTaskWorkspaceForStepAsync(afterImplementStart, CancellationToken.None);
        Assert.False(ensureReuse.NewlyAcquired);
        Assert.Equal(1, h.VcsProvider.IsolateCallCount);

        // 6) implement 完成 -> 自动触发 verify_and_review/run_tests (托管测试队列) -> 自动通过 -> 进入 verify_and_review/review
        string verifyExecWaitRunId = runId;
        WorkflowTaskOperationResult afterImpl = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = approvedRes.Run.CurrentStepToken!,
            Summary = "编码与单测完成"
        }, CancellationToken.None);
        Assert.True(afterImpl.Succeeded);

        // 等待异步托管测试完成并推进到 verify_and_review/review
        WorkflowRunRecord afterVerifyRun = await WaitUntilRunStepAsync(h.WorkflowRepo, verifyExecWaitRunId, "verify_and_review/review");
        Assert.Equal(WorkflowRunStatus.Running, afterVerifyRun.Status);

        // 7) 写入代码审查通过报告并推进 verify_and_review/review (governanceBridge: record_review)
        //    -> verdict_gate(check, requireCandidateMatch=true) 自动通过 -> deliver(auto) 自动进入 MergeQueued (WaitingMerge)
        string codeReviewRel = "reviews/verify_and_review-r1.md";
        File.WriteAllText(Path.Combine(storageDir, codeReviewRel), "# Code Review\nVerdict: PASS");
        WorkflowTaskOperationResult afterCodeReview = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = afterVerifyRun.CurrentStepToken!,
            ArtifactPath = codeReviewRel,
            Verdict = "PASS",
            Summary = "独立代码审查通过"
        }, CancellationToken.None);
        Assert.True(afterCodeReview.Succeeded);
        Assert.Equal(WorkflowRunStatus.WaitingMerge, afterCodeReview.Run!.Status);
        Assert.Equal("deliver", afterCodeReview.Run.CurrentStepId);

        TaskItem mergeQueuedTask = h.BoardService.GetTaskDetail(wfTask.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.MergeQueued, mergeQueuedTask.Status);
        Assert.Equal(Enum_ReviewVerdict.Passed, mergeQueuedTask.LatestReviewVerdict);

        // 8) 执行串行合并 -> IWorkflowMergeObserver.OnMergeSucceededAsync 单事务完成工单、终结 Run 并原子解锁下游！
        await h.Coordinator.ProcessMergeAsync(mergeQueuedTask, CancellationToken.None);

        TaskItem doneTask = h.BoardService.GetTaskDetail(wfTask.Id)!.Task;
        TaskItem unlockedDownstream = h.BoardService.GetTaskDetail(downstream.Id)!.Task;
        WorkflowRunRecord completedRun = h.WorkflowRepo.GetRun(runId)!;

        Assert.Equal(Enum_TaskStatus.Done, doneTask.Status);
        Assert.Equal("commit-merged-001", doneTask.MergedCommitHash);
        Assert.Equal(WorkflowRunStatus.Completed, completedRun.Status);
        Assert.Equal(Enum_TaskStatus.Queued, unlockedDownstream.Status);
    }

    [Fact]
    public async Task InPlaceBackup_ContentionBouncesToQueued_DeliverCompleteNonRollbackRelease_AndCancelForceRelease()
    {
        using TestHarness h = new(_tempRoot, usesInPlaceWorkspace: true, reviewPolicy: Enum_ReviewPolicy.None, requireTestBeforeSubmit: false);

        // 写自定义工作流：step1(read_only) -> step2(isolated) -> deliver(complete)
        h.SaveRepoWorkflow("inplace-flow", """
            schemaVersion: 1
            id: inplace-flow
            name: 原地测试流
            kind: workflow
            entry: read_step
            steps:
              - id: read_step
                kind: agent
                workspace: read_only
                session: reuse
                prompt: 只读分析
                next: write_step
              - id: write_step
                kind: agent
                workspace: isolated
                session: reuse
                prompt: 原地写入
                next: finish
              - id: finish
                kind: deliver
                mode: complete
            """);

        // Task A 先持有原地工作区（先通过 read_step -> write_step）
        TaskItem taskA = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Task A (持有原地锁)",
            WorkflowId = "repo:inplace-flow",
            PublishImmediately = true
        });
        TaskItem taskB = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Task B (只读并发后转原地遇占锁退回 Queued)",
            WorkflowId = "repo:inplace-flow",
            PublishImmediately = true
        });

        // 认领并驱动 Task A 到 write_step（拿到 InPlace 锁）
        TaskItem claimedA = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        Assert.Equal(taskA.Id, claimedA.Id);
        await h.Coordinator.DispatchClaimedTaskAsync(claimedA, CancellationToken.None);
        string runAId = h.BoardService.GetTaskDetail(taskA.Id)!.Task.WorkflowRunId!;
        WorkflowRunRecord runA = h.WorkflowRepo.GetRun(runAId)!;
        await h.WorkflowCoordinator.AdvanceFromAgentAsync(runAId, new WorkflowAdvanceRequest
        {
            StepToken = runA.CurrentStepToken!,
            Summary = "A 只读完成"
        }, CancellationToken.None);
        Assert.NotNull(h.BoardService.GetTaskDetail(taskA.Id)!.Task.WorktreePath);

        // 此时 Task B 的入口是 read_only -> RequiresInPlaceWorkspace == false，可与 Task A 并发启动！
        Assert.False(h.BoardService.RequiresInPlaceWorkspace(h.BoardService.GetTaskDetail(taskB.Id)!.Task));
        TaskItem claimedB = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        Assert.Equal(taskB.Id, claimedB.Id);
        await h.Coordinator.DispatchClaimedTaskAsync(claimedB, CancellationToken.None);
        string runBId = h.BoardService.GetTaskDetail(taskB.Id)!.Task.WorkflowRunId!;
        WorkflowRunRecord runB = h.WorkflowRepo.GetRun(runBId)!;

        // Task B 从 read_only 推进到 isolated -> 遇 Task A 占锁，必须立即单事务退回 Queued 释放执行槽（Invariant A）！
        WorkflowTaskOperationResult bounced = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runBId, new WorkflowAdvanceRequest
        {
            StepToken = runB.CurrentStepToken!,
            Summary = "B 只读完成，准备进入 isolated"
        }, CancellationToken.None);
        Assert.True(bounced.Succeeded);
        Assert.True(bounced.BouncedToQueuedForInPlace);
        TaskItem taskBAfterBounce = h.BoardService.GetTaskDetail(taskB.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Queued, taskBAfterBounce.Status);
        Assert.Null(taskBAfterBounce.WorktreePath);
        Assert.True(h.BoardService.RequiresInPlaceWorkspace(taskBAfterBounce));

        // 创建一个高优先级(500)但入口即需要原地工作区的全新工单（Tier 4），验证续跑工单(Tier 2)优先于新工单(Tier 4)！
        h.SaveRepoWorkflow("inplace-direct-write", """
            schemaVersion: 1
            id: inplace-direct-write
            name: 直接原地写入流
            kind: workflow
            entry: write_now
            steps:
              - id: write_now
                kind: agent
                workspace: isolated
                prompt: 直接写入
                next: finish
              - id: finish
                kind: deliver
                mode: complete
            """);
        TaskItem taskLowNew = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Task D (全新高优但 Tier4 应排在续跑 Tier2 之后)",
            WorkflowId = "repo:inplace-direct-write",
            Priority = 500,
            PublishImmediately = true
        });

        // Task A 完成 write_step -> 触发 deliver(complete) -> 非回滚释放原地锁（ReleaseIsolationAsync 收到 Status==Done）
        WorkflowRunRecord runABeforeComplete = h.WorkflowRepo.GetRun(runAId)!;
        await h.WorkflowCoordinator.AdvanceFromAgentAsync(runAId, new WorkflowAdvanceRequest
        {
            StepToken = runABeforeComplete.CurrentStepToken!,
            Summary = "A 原地修改完成"
        }, CancellationToken.None);

        TaskItem taskADone = h.BoardService.GetTaskDetail(taskA.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Done, taskADone.Status);
        Assert.Null(taskADone.WorktreePath);
        Assert.Contains(h.VcsProvider.ReleaseCalls, c => c.TaskId == taskA.Id && c.StatusAtRelease == Enum_TaskStatus.Done);

        // Task A 释锁后，尽管 taskLowNew 优先级更高(500)，Invariant B Tier 2 续跑工单 taskB 必须优先被认领！
        TaskItem nextClaimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        Assert.Equal(taskB.Id, nextClaimed.Id);
        await h.Coordinator.DispatchClaimedTaskAsync(nextClaimed, CancellationToken.None);
        Assert.NotNull(h.BoardService.GetTaskDetail(taskB.Id)!.Task.WorktreePath);

        // 验证 CancelTaskAsync(cleanupWorktree: false) 在 InPlaceBackup 模式下依然级联取消工作流并强制释放原地锁！
        await h.Coordinator.CancelTaskAsync(taskB.Id, Enum_CancelCascadePolicy.DetachDependents, cleanupWorktree: false, "人工撤销", CancellationToken.None);
        TaskItem taskBCancelled = h.BoardService.GetTaskDetail(taskB.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Cancelled, taskBCancelled.Status);
        Assert.Null(taskBCancelled.WorktreePath);
        Assert.Equal(WorkflowRunStatus.Cancelled, h.WorkflowRepo.GetRun(runBId)!.Status);
        Assert.Contains(h.VcsProvider.ReleaseCalls, c => c.TaskId == taskB.Id && c.StatusAtRelease == Enum_TaskStatus.Cancelled);
        _ = taskLowNew;
    }

    [Fact]
    public async Task WaitingVerify_BlocksExternalTest_ManualCancelDoesNotConsumeLoop_AndRetryModesWork()
    {
        using TestHarness h = new(_tempRoot, reviewPolicy: Enum_ReviewPolicy.None, requireTestBeforeSubmit: false);
        h.SaveRepoWorkflow("verify-only-flow", """
            schemaVersion: 1
            id: verify-only-flow
            name: 测试队列校验流
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                session: reuse
                prompt: 编码
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                verifyPreset: default
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: done_step
                onFail: impl
              - id: done_step
                kind: deliver
                mode: complete
            """);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "托管验证取消与重试测试",
            WorkflowId = "repo:verify-only-flow",
            PublishImmediately = true
        });
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        WorkflowRunRecord run = h.WorkflowRepo.GetRun(runId)!;

        // 暂停测试队列，让托管测试保持 Queued 以便测试源头防顶替与 UI 手动取消
        h.BoardService.Runtime.UpdateRuntimeSettings(dispatchPaused: null, maxConcurrency: null, queuesPaused: true);

        WorkflowTaskOperationResult enteredVerify = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            Summary = "编码就绪"
        }, CancellationToken.None);
        Assert.True(enteredVerify.Succeeded);
        Assert.Equal(WorkflowRunStatus.WaitingVerify, enteredVerify.Run!.Status);
        string verifyExecId = enteredVerify.Run.CurrentExecutionId!;
        WorkflowStepExecutionRecord verifyExec = h.WorkflowRepo.GetStepExecution(verifyExecId)!;
        Assert.False(string.IsNullOrWhiteSpace(verifyExec.TestRunId));

        // 1) WaitingVerify 源头禁止外部测试顶替
        Assert.Throws<InvalidOperationException>(() => h.TestQueueService.EnqueueTaskTestRun(task.Id));
        await Assert.ThrowsAsync<InvalidOperationException>(() => h.TestQueueService.EnqueueTaskTestRunAsync(task.Id));

        // 2) 启动等待 WorkflowWaitHub，再通过 UI CancelQueuedRun 手动取消测试
        Task<WorkflowStepWaitSignal?> waitTask = h.WorkflowCoordinator.WaitForStepExecutionAsync(runId, verifyExecId, CancellationToken.None);
        bool cancelled = h.TestQueueService.CancelQueuedRun(verifyExec.TestRunId!, "UI 手动取消测试");
        Assert.True(cancelled);

        WorkflowStepWaitSignal? waitSignal = await waitTask.WaitAsync(TimeSpan.FromSeconds(5));
        Assert.NotNull(waitSignal);
        Assert.Equal("RUN_FAILED", waitSignal!.Outcome);

        // 验证不耗 LoopDomainIterations（maxRounds），且单事务转可重试 Failed
        WorkflowRunRecord failedRun = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal(WorkflowRunStatus.Failed, failedRun.Status);
        Assert.Empty(failedRun.LoopDomainIterations);
        Assert.Equal(Enum_TaskStatus.Failed, h.BoardService.GetTaskDetail(task.Id)!.Task.Status);

        // 3) RetryTaskAsync(ResumeFailedStep)：保留既有 Run 与工作区，递增 StepGlobalAttempts，签发新 StepToken
        int attemptsBefore = failedRun.StepGlobalAttempts["run_tests"];
        TaskItem resumedTask = await h.Coordinator.RetryTaskAsync(task.Id, Enum_WorkflowRetryMode.ResumeFailedStep, CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Queued, resumedTask.Status);
        Assert.Equal(runId, resumedTask.WorkflowRunId);
        Assert.NotNull(resumedTask.WorktreePath);
        WorkflowRunRecord resumedRun = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal(attemptsBefore + 1, resumedRun.StepGlobalAttempts["run_tests"]);
        Assert.NotEqual(verifyExec.StepToken, resumedRun.CurrentStepToken);

        // 4) 再次失败后执行 RetryTaskAsync(RestartWorkflow)：必须先释放旧工作区并清空 WorkflowRunId！
        h.BoardService.MarkBlockedOrFailed(task.Id, "模拟再次失败", isBlockedReport: false);
        int releaseCountBefore = h.VcsProvider.ReleaseCalls.Count;
        TaskItem restarted = await h.Coordinator.RetryTaskAsync(task.Id, Enum_WorkflowRetryMode.RestartWorkflow, CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Queued, restarted.Status);
        Assert.Null(restarted.WorkflowRunId);
        Assert.Null(restarted.WorktreePath);
        Assert.True(h.VcsProvider.ReleaseCalls.Count > releaseCountBefore);
    }

    [Fact]
    public async Task MergeFailure_ActiveWorkflowTakesSingleOwnership_ClearsMergeLock_AndAdvancesOnMergeFail()
    {
        using TestHarness h = new(_tempRoot, reviewPolicy: Enum_ReviewPolicy.None, requireTestBeforeSubmit: false);
        h.SaveRepoWorkflow("merge-fail-flow", """
            schemaVersion: 1
            id: merge-fail-flow
            name: 合并失败单控权流
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                session: reuse
                prompt: 实现代码
                next: check_cmd
              - id: check_cmd
                kind: verify
                mode: command
                command: echo ok
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: deliver_step
                onFail: impl
              - id: deliver_step
                kind: deliver
                mode: merge_queue
                maxIterations: 2
                onMaxIterations: $escalate
                onMergeFail: fix_conflict
              - id: fix_conflict
                kind: agent
                workspace: isolated
                session: reuse
                prompt: 修复合并冲突：{{steps.deliver_step.error}}
                next: check_cmd
            """);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "合并失败由工作流接管",
            WorkflowId = "repo:merge-fail-flow",
            AutoMerge = false, // 即使工单本身为 false，deliver(mode: merge_queue) 的 autoMergeOverride=true 仍应送入 MergeQueued！
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        WorkflowRunRecord run = h.WorkflowRepo.GetRun(runId)!;

        // 推进 impl -> check_cmd(command 自动通过) -> deliver_step(merge_queue -> MergeQueued)
        await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            Summary = "实现完成"
        }, CancellationToken.None);

        TaskItem mergeQueued = h.BoardService.GetTaskDetail(task.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.MergeQueued, mergeQueued.Status);
        Assert.Equal(WorkflowRunStatus.WaitingMerge, h.WorkflowRepo.GetRun(runId)!.Status);

        // 模拟持有 MergeLockTaskId 且合入失败
        h.BoardService.Runtime.SetMergeLockTaskId(task.Id);
        h.VcsProvider.NextApplyResult = new VcsApplyResult
        {
            Succeeded = false,
            FailureReason = "变基冲突：Src/Core.cs",
            FailureKind = Enum_MergeFailureKind.RebaseConflict,
            OutputLog = "CONFLICT in Src/Core.cs"
        };

        await h.Coordinator.ProcessMergeAsync(mergeQueued, CancellationToken.None);

        // 必须清 MergeLockTaskId、跳过 MarkMergeRetryNeededWithOutcome 与 MergeRetryCoordinator、单事务推进至 fix_conflict！
        Assert.Null(h.BoardService.Runtime.MergeLockTaskId);
        Assert.False(h.MergeWaitHub.HasPendingRetry(task.Id));
        TaskItem afterFailTask = h.BoardService.GetTaskDetail(task.Id)!.Task;
        Assert.Equal(0, afterFailTask.RetryCount);
        Assert.Equal(0, afterFailTask.UpstreamConflictRetryCount);
        Assert.Equal(Enum_TaskStatus.Running, afterFailTask.Status);

        WorkflowRunRecord afterFailRun = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("fix_conflict", afterFailRun.CurrentStepId);
        Assert.Equal(WorkflowRunStatus.Running, afterFailRun.Status);
    }

    [Fact]
    public async Task CommandVerify_DualCaptureRejectsDirtyingCommand_AndGovernanceCompatibilityPrecheckBlocksMissingReview()
    {
        using TestHarness h = new(_tempRoot, reviewPolicy: Enum_ReviewPolicy.Agent, requireTestBeforeSubmit: false);

        // 1) 启动前治理兼容性预检：ReviewPolicy=Agent 且缺少 record_review 桥接 -> 拦截启动
        h.SaveRepoWorkflow("no-review-deliver", """
            schemaVersion: 1
            id: no-review-deliver
            name: 缺评审桥接流
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                prompt: 编码
                next: cmd_verify
              - id: cmd_verify
                kind: verify
                mode: command
                command: echo ok
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: ship
                onFail: impl
              - id: ship
                kind: deliver
                mode: branch_only
            """);

        TaskItem incompatible = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "治理不兼容工单",
            WorkflowId = "repo:no-review-deliver",
            PublishImmediately = true
        });
        TaskItem claimedBad = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimedBad, CancellationToken.None);
        TaskItem blockedTask = h.BoardService.GetTaskDetail(incompatible.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Failed, blockedTask.Status);
        Assert.Contains("WORKFLOW_GOVERNANCE_REVIEW_BRIDGE_MISSING", blockedTask.LastError ?? string.Empty);

        // 2) verify(mode: command) 前后双采指纹校验：若命令执行后工作区变脏/指纹漂移，即使 exit=0 也必须判失败走 onFail！
        using TestHarness h2 = new(_tempRoot, reviewPolicy: Enum_ReviewPolicy.None, requireTestBeforeSubmit: false);
        h2.SaveRepoWorkflow("dirty-cmd-flow", """
            schemaVersion: 1
            id: dirty-cmd-flow
            name: 双采漂移拦截流
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                prompt: 编码
                next: cmd_verify
              - id: cmd_verify
                kind: verify
                mode: command
                command: echo mutating
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: done_step
                onFail: fix_step
              - id: fix_step
                kind: agent
                workspace: isolated
                prompt: 修复脏改动
                next: cmd_verify
              - id: done_step
                kind: deliver
                mode: complete
            """);

        // 模拟命令执行时导致工作区指纹变化
        h2.ProcessRunner.OnCommandExecuted = () => h2.VcsProvider.CurrentFingerprint = "fp-drifted-after-cmd";

        TaskItem dirtyTask = h2.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "命令漂移测试",
            WorkflowId = "repo:dirty-cmd-flow",
            PublishImmediately = true
        });
        TaskItem claimedDirty = h2.BoardService.TryClaimNextQueuedTask(h2.Coordinator.CanDispatchTask)!;
        await h2.Coordinator.DispatchClaimedTaskAsync(claimedDirty, CancellationToken.None);
        string runId = h2.BoardService.GetTaskDetail(dirtyTask.Id)!.Task.WorkflowRunId!;
        WorkflowRunRecord run = h2.WorkflowRepo.GetRun(runId)!;

        WorkflowTaskOperationResult afterCmd = await h2.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            Summary = "编码完毕"
        }, CancellationToken.None);

        Assert.True(afterCmd.Succeeded);
        Assert.Equal("fix_step", afterCmd.Run!.CurrentStepId);
        Assert.Contains("CANDIDATE_FINGERPRINT_CHANGED", afterCmd.Run.StepOutputs["cmd_verify"].Error ?? string.Empty);
    }

    [Fact]
    public async Task MultiAdapterRouting_AllSitesUseResolvedAdapter_AndRequeueRotatesStepToken()
    {
        using TestHarness h = new(_tempRoot, reviewPolicy: Enum_ReviewPolicy.None, requireTestBeforeSubmit: false);
        h.SaveRepoWorkflow("multi-adapter-flow", """
            schemaVersion: 1
            id: multi-adapter-flow
            name: 多适配器路由流
            kind: workflow
            entry: step_a
            steps:
              - id: step_a
                kind: agent
                adapter: primary
                workspace: read_only
                prompt: 主适配器步骤
                next: step_b
              - id: step_b
                kind: agent
                adapter: secondary
                workspace: read_only
                prompt: 副适配器步骤
                next: done_step
              - id: done_step
                kind: deliver
                mode: complete
            """);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "跨 Adapter 路由全链路",
            WorkflowId = "repo:multi-adapter-flow",
            AdapterName = "primary",
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        string sessionA = h.BoardService.GetTaskDetail(task.Id)!.Task.SessionId!;
        Assert.StartsWith("primary-sess-", sessionA);

        // 先将 secondary 置为不可用 -> 推进到 step_b 后应退回 Queued，且 CanDispatchTask 返回 false！
        h.SecondaryAdapter.Available = false;
        WorkflowRunRecord run1 = h.WorkflowRepo.GetRun(runId)!;
        await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = run1.CurrentStepToken!,
            Summary = "step_a 完成"
        }, CancellationToken.None);

        TaskItem queuedForSecondary = h.BoardService.GetTaskDetail(task.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Queued, queuedForSecondary.Status);
        Assert.False(h.Coordinator.CanDispatchTask(queuedForSecondary));

        // 恢复 secondary 可用 -> CanDispatchTask 返回 true，派发拉起 secondary 会话
        h.SecondaryAdapter.Available = true;
        Assert.True(h.Coordinator.CanDispatchTask(queuedForSecondary));
        TaskItem claimed2 = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed2, CancellationToken.None);

        TaskItem onSecondary = h.BoardService.GetTaskDetail(task.Id)!.Task;
        string sessionB = onSecondary.SessionId!;
        Assert.StartsWith("secondary-sess-", sessionB);
        Assert.Equal("secondary", TaskBoardService.ResolveCurrentSessionAdapter(onSecondary));

        // 验证状态查询、子代理巡检、PromptProfile、离线唤醒均精准命中 secondary！
        AdapterSessionStatus? liveStatus = await h.Coordinator.TryGetLiveSessionStatusAsync(onSecondary, CancellationToken.None);
        Assert.NotNull(liveStatus);
        Assert.Contains(sessionB, h.SecondaryAdapter.StatusQueries);
        Assert.DoesNotContain(sessionB, h.PrimaryAdapter.StatusQueries);

        _ = await h.Coordinator.TryGetSubagentActivityAsync(onSecondary, CancellationToken.None);
        Assert.Contains(sessionB, h.SecondaryAdapter.SubagentQueries);

        HarnessPromptProfile profile = h.PromptProfileResolver.ResolveForTask(task.Id);
        Assert.Equal("secondary-guidance", profile.WaitCommandGuidance);

        bool woke = await h.ParentEscalationCoordinator.TryWakeOfflineSessionAsync(task.Id, "测试离线唤醒", CancellationToken.None);
        Assert.True(woke);
        Assert.Contains(h.SecondaryAdapter.SentFollowups, f => f.SessionId == sessionB);

        // 验证 RequeueTaskAsync 取消 secondary 会话并轮换 StepToken（旧 token 回调被拒）
        string oldToken = h.WorkflowRepo.GetRun(runId)!.CurrentStepToken!;
        TaskItem requeued = await h.Coordinator.RequeueTaskAsync(task.Id, "手工重排", CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Queued, requeued.Status);
        Assert.Contains(sessionB, h.SecondaryAdapter.CancelledSessions);
        Assert.DoesNotContain(sessionB, h.PrimaryAdapter.CancelledSessions);

        WorkflowTaskOperationResult staleCallback = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = oldToken,
            Summary = "过期会话回调"
        }, CancellationToken.None);
        Assert.False(staleCallback.Succeeded);
        Assert.Contains(staleCallback.Diagnostics, d => d.Code == "STALE_STEP_TOKEN");

        // 验证多 Adapter 归档分别调用 primary 归档 sessionA、secondary 归档 sessionB！
        TaskArchiveResult archived = await h.Coordinator.ArchiveTaskAsync(task.Id, archived: true, includeSubtasks: false, CancellationToken.None);
        Assert.True(archived.SessionArchived);
        Assert.Contains(sessionA, h.PrimaryAdapter.ArchivedSessions);
        Assert.Contains(sessionB, h.SecondaryAdapter.ArchivedSessions);
    }

    [Fact]
    public async Task StartupRecovery_ExternalMonitorServerStepProtection_AndIdempotentWait()
    {
        using TestHarness h = new(_tempRoot, reviewPolicy: Enum_ReviewPolicy.None, requireTestBeforeSubmit: false);
        h.SaveRepoWorkflow("recovery-flow", """
            schemaVersion: 1
            id: recovery-flow
            name: 启动恢复与巡检保护流
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                prompt: 编码
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                verifyPreset: default
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: done_step
                onFail: impl
              - id: done_step
                kind: deliver
                mode: complete
            """);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "服务重启恢复测试",
            WorkflowId = "repo:recovery-flow",
            PublishImmediately = true
        });
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        WorkflowRunRecord run = h.WorkflowRepo.GetRun(runId)!;
        string implExecId = run.CurrentExecutionId!;

        // 暂停队列并进入 WaitingVerify，清空 SessionId 模拟无会话服务端步骤
        h.BoardService.Runtime.UpdateRuntimeSettings(dispatchPaused: null, maxConcurrency: null, queuesPaused: true);
        await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            Summary = "提交编码"
        }, CancellationToken.None);

        // 幂等等待：对已完成的 implExecId 调用 WaitForStepExecutionAsync 应立即返回 STEP_COMPLETED！
        WorkflowStepWaitSignal? idempotentSignal = await h.WorkflowCoordinator
            .WaitForStepExecutionAsync(runId, implExecId, CancellationToken.None)
            .WaitAsync(TimeSpan.FromSeconds(2));
        Assert.NotNull(idempotentSignal);
        Assert.Equal("STEP_COMPLETED", idempotentSignal!.Outcome);

        // 清空 SessionId 模拟服务端步骤无会话，运行 ExternalSessionMonitorBackgroundService 巡检 -> 严禁误退回排队！
        h.BoardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            TaskItem t = repo.GetTask(task.Id)!;
            t.SessionId = null;
            repo.UpdateTask(t);
        });
        Assert.True(h.WorkflowCoordinator.StateProbe.IsServerSideStepActive(task.Id));
        Assert.Empty(h.BoardService.RecoverOrphanedClaimedTasks("孤儿巡检"));

        ExternalSessionMonitorBackgroundService monitor = new(
            h.BoardService,
            h.Coordinator,
            gitManager: null,
            h.CollaborationWaitHub,
            h.MergeWaitHub,
            h.TestQueueService,
            NullLogger<ExternalSessionMonitorBackgroundService>.Instance,
            h.WakeHub,
            h.VcsProvider);
        await monitor.PollManagedSessionHealthAsync(DateTimeOffset.UtcNow, CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Running, h.BoardService.GetTaskDetail(task.Id)!.Task.Status);

        // 验证启动恢复服务：当 WaitingVerify 关联的测试仍在队列中时应续挂（reattached=1），不丢失等待
        WorkflowStartupRecoveryService recovery = new(
            h.BoardService,
            h.WorkflowRepo,
            h.WorkflowCoordinator,
            NullLogger<WorkflowStartupRecoveryService>.Instance,
            h.TestQueueService);
        WorkflowStartupRecoveryReport report = await recovery.RecoverBeforeWorkersStartAsync(CancellationToken.None);
        Assert.Equal(1, report.ScannedActiveRuns);
        Assert.Equal(1, report.ReattachedVerifyRuns);
    }

    [Fact]
    public async Task SubmitTaskDeliverableAsync_EnforcesSunkTestGate_AndSupportsAutoMergeOverride()
    {
        using TestHarness h = new(_tempRoot, reviewPolicy: Enum_ReviewPolicy.None, requireTestBeforeSubmit: true);
        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "提交门禁下沉与 autoMergeOverride 验证",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AutoMerge = true,
            PublishImmediately = true
        });
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        // 1) 未跑托管测试前，SubmitTaskDeliverableAsync 必须拦截（CheckTaskVerifiedForSubmitAsync 已下沉）
        GovernanceGateException gateEx = await Assert.ThrowsAsync<GovernanceGateException>(
            () => h.Coordinator.SubmitTaskDeliverableAsync(task.Id, "未测直接提交", CancellationToken.None));
        Assert.Equal("TEST_VERIFICATION_REQUIRED", gateEx.Code);

        // 2) 通过托管测试后，传 autoMergeOverride=false（即使 task.AutoMerge==true），应直接分支交付完成（Status=Done）而非进入 MergeQueued
        TestRunRecord run = await h.TestQueueService.EnqueueTaskTestRunAsync(task.Id, verifyPreset: "default");
        TestRunRecord? completed = await h.TestQueueService.WaitForCompletionAsync(run.RunId, CancellationToken.None);
        Assert.Equal(Enum_TestRunStatus.Succeeded, completed?.Status);

        TaskItem delivered = await h.Coordinator.SubmitTaskDeliverableAsync(
            task.Id,
            "强制分支交付",
            CancellationToken.None,
            autoMergeOverride: false);
        Assert.Equal(Enum_TaskStatus.Done, delivered.Status);
        Assert.False(string.IsNullOrWhiteSpace(delivered.DeliveredBranchHash));
    }

    private static async Task<WorkflowRunRecord> WaitUntilRunStepAsync(
        IWorkflowRunRepository repo,
        string runId,
        string expectedStepId,
        int timeoutMs = 15000)
    {
        DateTimeOffset deadline = DateTimeOffset.UtcNow.AddMilliseconds(timeoutMs);
        while (DateTimeOffset.UtcNow < deadline)
        {
            WorkflowRunRecord? run = repo.GetRun(runId);
            if (run is not null && string.Equals(run.CurrentStepId, expectedStepId, StringComparison.Ordinal))
            {
                // 等待当前步骤执行记录完成会话拉起并落库 SessionId，避免抢在 LaunchSessionAsync 完成前推进触发 REVIEWER_SESSION_MISSING
                WorkflowStepExecutionRecord? exec = !string.IsNullOrWhiteSpace(run.CurrentExecutionId)
                    ? repo.GetStepExecution(run.CurrentExecutionId)
                    : null;
                if (exec is not null &&
                    exec.Status == WorkflowStepExecutionStatus.Running &&
                    !string.IsNullOrWhiteSpace(exec.SessionId))
                {
                    return run;
                }
            }

            await Task.Delay(30).ConfigureAwait(false);
        }

        WorkflowRunRecord? last = repo.GetRun(runId);
        throw new TimeoutException($"等待工作流 {runId} 进入步骤 '{expectedStepId}' 超时，当前步骤='{last?.CurrentStepId}'，状态={last?.Status}。");
    }

    private sealed class TestHarness : IDisposable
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
        public FakeHarnessAdapter PrimaryAdapter { get; }
        public FakeHarnessAdapter SecondaryAdapter { get; }
        public HarnessAdapterRegistry AdapterRegistry { get; }
        public AdapterPromptProfileResolver PromptProfileResolver { get; }
        public SessionWakeHub WakeHub { get; }
        public CollaborationWaitHub CollaborationWaitHub { get; }
        public MergeWaitHub MergeWaitHub { get; }
        public WorkflowWaitHub WorkflowWaitHub { get; }
        public ParentEscalationCoordinator ParentEscalationCoordinator { get; }
        public TaskDeliveryGateService DeliveryGateService { get; }
        public WorkflowCoordinator WorkflowCoordinator { get; }
        public TaskExecutionCoordinator Coordinator { get; }

        public TestHarness(
            string root,
            bool usesInPlaceWorkspace = false,
            Enum_ReviewPolicy reviewPolicy = Enum_ReviewPolicy.None,
            bool requireTestBeforeSubmit = false)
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
                RepositoryId = "test-repo",
                RepositoryName = "TestRepo",
                RepositoryRoot = RepoRoot,
                DataDirectory = dataDir,
                BaseBranch = "main",
                DefaultAdapter = "primary",
                DefaultModel = "model-a",
                ReviewPolicy = reviewPolicy,
                RequireTestBeforeSubmit = requireTestBeforeSubmit,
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
            VcsProvider = new FakeVcsWorkspaceProvider(RepoRoot, usesInPlaceWorkspace);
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

            PrimaryAdapter = new FakeHarnessAdapter("primary", "primary-guidance");
            SecondaryAdapter = new FakeHarnessAdapter("secondary", "secondary-guidance");
            AdapterRegistry = new HarnessAdapterRegistry([PrimaryAdapter, SecondaryAdapter]);
            PromptProfileResolver = new AdapterPromptProfileResolver(AdapterRegistry, BoardService);
            WakeHub = new SessionWakeHub(Notifier);
            CollaborationWaitHub = new CollaborationWaitHub(BoardService, MessageService, Notifier);
            MergeWaitHub = new MergeWaitHub(BoardService, Notifier);
            WorkflowWaitHub = new WorkflowWaitHub(Notifier);
            ParentEscalationCoordinator = new ParentEscalationCoordinator(
                BoardService,
                AdapterRegistry,
                CollaborationWaitHub,
                WakeHub,
                NullLogger<ParentEscalationCoordinator>.Instance,
                MessageService);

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
            File.WriteAllText(Path.Combine(dir, $"{bareId}.yaml"), yaml);
        }

        public void Dispose()
        {
            Microsoft.Data.Sqlite.SqliteConnection.ClearAllPools();
        }
    }

    private sealed class FakeProcessRunner : IProcessRunner
    {
        public Action? OnCommandExecuted { get; set; }

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            OnCommandExecuted?.Invoke();
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            OnCommandExecuted?.Invoke();
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        }
    }

    private sealed class FakeVcsWorkspaceProvider : IVcsWorkspaceProvider
    {
        private readonly string _repoRoot;
        private readonly ConcurrentDictionary<long, string> _activeWorkspaces = new();

        public FakeVcsWorkspaceProvider(string repoRoot, bool usesInPlace)
        {
            _repoRoot = repoRoot;
            Capabilities = new VcsCapabilities
            {
                VcsKind = Enum_VcsKind.Directory,
                SupportsLocalCommit = false,
                SupportsMerge = true,
                SupportsParallelTest = !usesInPlace,
                EffectiveIsolationMode = usesInPlace ? Enum_WorkspaceIsolationMode.InPlaceBackup : Enum_WorkspaceIsolationMode.Isolated,
                UsesInPlaceWorkspace = usesInPlace
            };
        }

        public VcsCapabilities Capabilities { get; }
        public int IsolateCallCount { get; private set; }
        public string CurrentFingerprint { get; set; } = "fp-clean-001";
        public bool CurrentIsClean { get; set; } = true;
        public VcsApplyResult? NextApplyResult { get; set; }
        public List<(long TaskId, Enum_TaskStatus StatusAtRelease, bool DeleteBranch)> ReleaseCalls { get; } = [];

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) =>
            Task.FromResult<string?>("base-001");

        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(_activeWorkspaces.ContainsKey(task.Id));

        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
        {
            IsolateCallCount++;
            string path = Capabilities.UsesInPlaceWorkspace
                ? _repoRoot
                : Path.Combine(_repoRoot, "..", $"wt-t{task.Id}-{IsolateCallCount}");
            Directory.CreateDirectory(path);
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
            ReleaseCalls.Add((task.Id, task.Status, deleteBranch));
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
                DirtyFiles = CurrentIsClean ? [] : ["Src/Dirty.cs"]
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
            CancellationToken cancellationToken)
        {
            if (NextApplyResult is not null)
            {
                VcsApplyResult res = NextApplyResult;
                NextApplyResult = null;
                return Task.FromResult(res);
            }

            return Task.FromResult(new VcsApplyResult
            {
                Succeeded = true,
                DeliveredRef = "commit-merged-001",
                TreeOrManifestHash = CurrentFingerprint,
                BaseHeadHash = "base-001",
                OutputLog = "Merged cleanly"
            });
        }
    }

    private sealed class FakeHarnessAdapter : IHarnessAdapter
    {
        private int _seq;

        public FakeHarnessAdapter(string name, string waitGuidance)
        {
            Name = name;
            Capabilities = new HarnessCapabilities
            {
                DisplayName = name,
                SupportsSessionResume = true,
                PromptProfile = new HarnessPromptProfile
                {
                    WaitCommandGuidance = waitGuidance
                }
            };
        }

        public string Name { get; }
        public bool Available { get; set; } = true;
        public bool IsAvailable => Available;
        public string StatusSummary => Available ? "ready" : "offline";
        public HarnessCapabilities Capabilities { get; }
        public List<AdapterLaunchRequest> LaunchedRequests { get; } = [];
        public List<(string SessionId, string Prompt)> SentFollowups { get; } = [];
        public List<string> StatusQueries { get; } = [];
        public List<string> SubagentQueries { get; } = [];
        public List<string> CancelledSessions { get; } = [];
        public List<string> MergedSessions { get; } = [];
        public List<string> ArchivedSessions { get; } = [];

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            LaunchedRequests.Add(request);
            string sid = $"{Name}-sess-{Interlocked.Increment(ref _seq)}";
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = sid,
                SessionTitle = request.SessionTitle
            });
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
        {
            StatusQueries.Add(sessionId);
            return Task.FromResult(new AdapterSessionStatus
            {
                RunState = Enum_SessionRunState.Running
            });
        }

        public Task<AdapterSubagentActivity?> GetSubagentActivityAsync(string sessionId, CancellationToken cancellationToken)
        {
            SubagentQueries.Add(sessionId);
            return Task.FromResult<AdapterSubagentActivity?>(new AdapterSubagentActivity { TotalCount = 0 });
        }

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            SentFollowups.Add((sessionId, prompt));
            return Task.FromResult(true);
        }

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
        {
            CancelledSessions.Add(sessionId);
            return Task.FromResult(true);
        }

        public Task<bool> MarkSessionMergedAsync(string sessionId, long taskId, string? sessionTitle, string mergedCommitHash, CancellationToken cancellationToken)
        {
            MergedSessions.Add(sessionId);
            return Task.FromResult(true);
        }

        public Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken)
        {
            ArchivedSessions.Add(sessionId);
            return Task.FromResult(true);
        }

        public Task<IReadOnlyList<string>> ListTaskSessionIdsAsync(long taskId, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlyList<string>>([]);

        public Task<IReadOnlyList<AdapterModelOption>> ListAvailableModelsAsync(CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlyList<AdapterModelOption>>([]);

        public string BuildSessionOpenHint(string sessionId) => $"{Name}://{sessionId}";
    }
}
