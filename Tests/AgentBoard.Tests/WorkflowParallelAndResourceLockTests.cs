using System.Collections.Concurrent;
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
using AgentBoard.Server.Logging;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class WorkflowParallelAndResourceLockTests : IDisposable
{
    private readonly string _tempRoot;

    public WorkflowParallelAndResourceLockTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-wf-par-{Guid.NewGuid():N}");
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
            // 忽略测试临时目录清理锁。
        }
    }

    [Fact]
    public async Task Parallel_FanOut_Join_ConjunctiveReview_ReadOnlyWorktreeObservation_AndSingleDiffInjection()
    {
        using ParallelTestHarness h = new(_tempRoot, reviewPolicy: Enum_ReviewPolicy.Agent);
        File.WriteAllText(Path.Combine(h.RepoRoot, "CONTEXT.md"), "核心架构约束：保持锁序单向。", new UTF8Encoding(false));

        string yaml = """
            schemaVersion: 1
            id: dual-review-e2e
            name: 双独立评审端到端
            kind: workflow
            entry: implement
            contextPrefix:
              files:
                - CONTEXT.md
              maxBytes: 4096
            steps:
              - id: implement
                kind: agent
                workspace: isolated
                session: fresh
                adapter: primary
                checkpoint: before
                evidenceKind: code
                prompt: 实现特性并提交代码
                next: dual_review
              - id: dual_review
                kind: parallel
                joinMode: all
                parallelBranches:
                  - id: sec
                    adapter: primary
                    evidenceKind: review
                    governanceBridge: record_review
                    includeDiff: round
                    diffMaxBytes: 8192
                    prompt: 安全维度独立审查
                  - id: perf
                    adapter: secondary
                    evidenceKind: review
                    governanceBridge: record_review
                    includeDiff: round
                    diffMaxBytes: 8192
                    prompt: 性能维度独立审查
                next: verify_independent
              - id: verify_independent
                kind: verify
                mode: check
                check:
                  checks:
                    - kind: reviewer_independent
                      againstStepId: implement
                      stepIds:
                        - dual_review/sec
                        - dual_review/perf
                      requireDistinctReviewers: true
                      requireCandidateMatch: true
                onPass: done
                onFail: $fail
              - id: done
                kind: deliver
                mode: complete
                summaryTemplate: 双独立评审闭环完成
            """;
        h.SaveRepoWorkflow("dual-review-e2e", yaml);
        WorkflowCompileResult dualCompile = h.WorkflowCoordinator.CreateLibraryStore().LoadAndCompile("repo:dual-review-e2e");
        Assert.True(dualCompile.Succeeded, string.Join("; ", dualCompile.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "双独立并发评审测试",
            WorkflowId = "repo:dual-review-e2e",
            AdapterName = "primary",
            Model = "model-a",
            AllowedScopes = ["Src/**"],
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        TaskItem afterImplStart = h.BoardService.GetTaskDetail(task.Id)!.Task;
        string runId = afterImplStart.WorkflowRunId!;
        WorkflowRunRecord runAfterImplStart = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("implement", runAfterImplStart.CurrentStepId);
        Assert.False(string.IsNullOrWhiteSpace(runAfterImplStart.RoundStartCheckpointId));
        Assert.Contains("核心架构约束：保持锁序单向。", h.PrimaryAdapter.LaunchedRequests[^1].Prompt, StringComparison.Ordinal);

        // 推进 implement -> 进入 dual_review (kind: parallel)
        WorkflowTaskOperationResult advImpl = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = runAfterImplStart.CurrentStepToken!,
            Summary = "编码完成"
        }, CancellationToken.None);
        Assert.True(advImpl.Succeeded);

        WorkflowRunRecord parRun = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("dual_review", parRun.CurrentStepId);
        Assert.Equal(2, parRun.ActiveParallelBranches.Count);

        // 自动按范围提交在 parallel(review) 前触发，且 DiffCheckpointAsync 仅计算一次并写入 storageDir/rounds/r1/diff.patch
        Assert.True(h.VcsProvider.PrepareCandidateCallCount >= 1);
        Assert.Equal(1, h.VcsProvider.DiffCheckpointCallCount);
        string patchPath = Path.Combine(parRun.StorageDirPath!, "rounds", "r1", "diff.patch");
        Assert.True(File.Exists(patchPath));

        // 两个分支各自在对应适配器并发启动，直接只读观察 task.WorktreePath，且均包含 contextPrefix 与 diff
        TaskItem taskInPar = h.BoardService.GetTaskDetail(task.Id)!.Task;
        Assert.Equal(2, h.PrimaryAdapter.LaunchedRequests.Count); // implement + sec
        Assert.Single(h.SecondaryAdapter.LaunchedRequests);        // perf
        AdapterLaunchRequest secReq = h.PrimaryAdapter.LaunchedRequests[^1];
        AdapterLaunchRequest perfReq = h.SecondaryAdapter.LaunchedRequests[^1];
        Assert.Equal(taskInPar.WorktreePath, secReq.WorktreePath);
        Assert.Equal(taskInPar.WorktreePath, perfReq.WorktreePath);
        Assert.Equal(Enum_ReadOnlyModeKind.InteractiveCli, secReq.ReadOnlyModeKind);
        Assert.Equal(Enum_ReadOnlyModeKind.InteractiveCli, perfReq.ReadOnlyModeKind);
        Assert.Contains(taskInPar.WorktreePath!, secReq.Prompt, StringComparison.Ordinal);
        Assert.Contains("核心架构约束：保持锁序单向。", secReq.Prompt, StringComparison.Ordinal);
        Assert.Contains("diff --git", secReq.Prompt, StringComparison.Ordinal);
        Assert.Contains("diff --git", perfReq.Prompt, StringComparison.Ordinal);

        // 两个分支会话都登记到了 task.SessionIds / SessionRecords 与 StateProbe
        WorkflowActiveParallelBranch secBranch = parRun.ActiveParallelBranches.Single(b => b.BranchId == "sec");
        WorkflowActiveParallelBranch perfBranch = parRun.ActiveParallelBranches.Single(b => b.BranchId == "perf");
        Assert.Contains(secBranch.SessionId!, taskInPar.SessionIds);
        Assert.Contains(perfBranch.SessionId!, taskInPar.SessionIds);
        Assert.Equal(2, h.WorkflowCoordinator.StateProbe.GetActiveParallelSessions(task.Id).Count);
        Assert.Equal(2, h.WorkflowCoordinator.StateProbe.GetActiveParallelAdapters(task.Id).Count);

        // 分支 1（sec）先 advance -> ParallelJoinPending，尚未提前写入 Passed 评审结论
        WorkflowTaskOperationResult advSec = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = secBranch.StepToken,
            Verdict = "PASS",
            Summary = "安全审查通过"
        }, CancellationToken.None);
        Assert.True(advSec.Succeeded);
        Assert.Equal("dual_review", advSec.Run!.CurrentStepId);
        Assert.Null(h.GovernanceService.GetGovernanceDetail(task.Id).LatestReview);

        // 分支 2（perf）后 advance -> join 合取写入 Passed -> verify_independent 通过 -> deliver(complete) 闭单
        WorkflowTaskOperationResult advPerf = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = perfBranch.StepToken,
            Verdict = "PASS",
            Summary = "性能审查通过"
        }, CancellationToken.None);
        Assert.True(advPerf.Succeeded);

        WorkflowRunRecord finalRun = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal(WorkflowRunStatus.Completed, finalRun.Status);
        TaskReviewRecord? latestReview = h.GovernanceService.GetGovernanceDetail(task.Id).LatestReview;
        Assert.NotNull(latestReview);
        Assert.Equal(Enum_ReviewVerdict.Passed, latestReview!.Verdict);
        Assert.Equal(Enum_TaskStatus.Done, h.BoardService.GetTaskDetail(task.Id)!.Task.Status);
    }

    [Fact]
    public async Task Parallel_ConjunctiveReview_WhenOneBranchNeedsChanges_WritesNeedsChanges()
    {
        using ParallelTestHarness h = new(_tempRoot, reviewPolicy: Enum_ReviewPolicy.Agent);
        string yaml = """
            schemaVersion: 1
            id: dual-review-mixed
            name: 双审合取失败测试
            kind: workflow
            entry: implement
            steps:
              - id: implement
                kind: agent
                workspace: isolated
                adapter: primary
                prompt: 实现
                next: dual_review
              - id: dual_review
                kind: parallel
                joinMode: all
                parallelBranches:
                  - id: r1
                    adapter: primary
                    evidenceKind: review
                    governanceBridge: record_review
                    prompt: 审查1
                  - id: r2
                    adapter: secondary
                    evidenceKind: review
                    governanceBridge: record_review
                    prompt: 审查2
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("dual-review-mixed", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "双审一过一驳",
            WorkflowId = "repo:dual-review-mixed",
            AdapterName = "primary",
            PublishImmediately = true
        });
        await h.Coordinator.DispatchClaimedTaskAsync(h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!, CancellationToken.None);

        WorkflowRunRecord run = h.WorkflowRepo.GetActiveRunByTaskId(task.Id)!;
        await h.WorkflowCoordinator.AdvanceFromAgentAsync(run.RunId, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            Summary = "ok"
        }, CancellationToken.None);

        run = h.WorkflowRepo.GetRun(run.RunId)!;
        WorkflowActiveParallelBranch r1 = run.ActiveParallelBranches.Single(b => b.BranchId == "r1");
        WorkflowActiveParallelBranch r2 = run.ActiveParallelBranches.Single(b => b.BranchId == "r2");

        await h.WorkflowCoordinator.AdvanceFromAgentAsync(run.RunId, new WorkflowAdvanceRequest
        {
            StepToken = r1.StepToken,
            Verdict = "PASS",
            Summary = "r1 通过"
        }, CancellationToken.None);
        await h.WorkflowCoordinator.AdvanceFromAgentAsync(run.RunId, new WorkflowAdvanceRequest
        {
            StepToken = r2.StepToken,
            Verdict = "NEEDS_CHANGES",
            Summary = "r2 发现阻塞缺陷",
            Fields = new Dictionary<string, string> { ["findings"] = "存在空指针风险" }
        }, CancellationToken.None);

        TaskReviewRecord? latestReview = h.GovernanceService.GetGovernanceDetail(task.Id).LatestReview;
        Assert.NotNull(latestReview);
        Assert.Equal(Enum_ReviewVerdict.NeedsChanges, latestReview!.Verdict);
    }

    [Fact]
    public async Task Parallel_FailFast_CancelsRunningSiblingSessionAndAdvances()
    {
        using ParallelTestHarness h = new(_tempRoot);
        string yaml = """
            schemaVersion: 1
            id: parallel-fail-fast
            name: 并行快速失败
            kind: workflow
            entry: fanout
            steps:
              - id: fanout
                kind: parallel
                joinMode: fail_fast
                parallelBranches:
                  - id: fast_fail
                    adapter: primary
                    prompt: 快速失败分支
                  - id: slow_sibling
                    adapter: secondary
                    prompt: 慢分支
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("parallel-fail-fast", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "FailFast 测试",
            WorkflowId = "repo:parallel-fail-fast",
            AdapterName = "primary",
            PublishImmediately = true
        });
        await h.Coordinator.DispatchClaimedTaskAsync(h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!, CancellationToken.None);

        WorkflowRunRecord run = h.WorkflowRepo.GetActiveRunByTaskId(task.Id)!;
        WorkflowActiveParallelBranch fastBranch = run.ActiveParallelBranches.Single(b => b.BranchId == "fast_fail");
        WorkflowActiveParallelBranch slowBranch = run.ActiveParallelBranches.Single(b => b.BranchId == "slow_sibling");
        string slowSessionId = slowBranch.SessionId!;

        WorkflowTaskOperationResult res = await h.WorkflowCoordinator.AdvanceFromAgentAsync(run.RunId, new WorkflowAdvanceRequest
        {
            StepToken = fastBranch.StepToken,
            Succeeded = false,
            Verdict = "fail",
            Summary = "发现严重问题"
        }, CancellationToken.None);

        Assert.True(res.Succeeded);
        Assert.Equal(WorkflowRunStatus.Completed, h.WorkflowRepo.GetRun(run.RunId)!.Status);
        Assert.Contains(slowSessionId, h.SecondaryAdapter.CancelledSessions);
        WorkflowStepExecutionRecord? slowExec = h.WorkflowRepo.GetStepExecution(slowBranch.ExecutionId);
        Assert.Equal(WorkflowStepExecutionStatus.Cancelled, slowExec!.Status);
    }

    [Fact]
    public async Task Parallel_PartialLaunchFailure_CancelsAlreadyLaunchedSiblingAndReleasesResourceLock()
    {
        using ParallelTestHarness h = new(_tempRoot);
        h.SecondaryAdapter.ThrowOnLaunch = new InvalidOperationException("模拟 secondary 拉起失败");

        string yaml = """
            schemaVersion: 1
            id: parallel-partial-fail
            name: 并行部分拉起失败回滚
            kind: workflow
            entry: fanout
            steps:
              - id: fanout
                kind: parallel
                resourceLock: gpu:0
                parallelBranches:
                  - id: a
                    adapter: primary
                    prompt: A
                  - id: b
                    adapter: secondary
                    prompt: B
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("parallel-partial-fail", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "部分拉起失败回滚测试",
            WorkflowId = "repo:parallel-partial-fail",
            AdapterName = "primary",
            PublishImmediately = true
        });
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;

        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            h.WorkflowCoordinator.DispatchClaimedWorkflowTaskAsync(claimed, CancellationToken.None));

        // 已成功拉起的 primary 兄弟会话被立即取消，且资源锁 gpu:0 已释放
        Assert.Single(h.PrimaryAdapter.LaunchedSessionIds);
        Assert.Contains(h.PrimaryAdapter.LaunchedSessionIds[0], h.PrimaryAdapter.CancelledSessions);
        Assert.False(h.ResourceLockManager.TryGetHolder("gpu:0", out _));
        Assert.Equal(Enum_TaskStatus.Failed, h.BoardService.GetTaskDetail(task.Id)!.Task.Status);
    }

    [Fact]
    public async Task Parallel_Requeue_HibernateResume_StartupRecovery_AndExternalMonitor()
    {
        using ParallelTestHarness h = new(_tempRoot);
        string yaml = """
            schemaVersion: 1
            id: parallel-lifecycle
            name: 并行全生命周期
            kind: workflow
            entry: fanout
            steps:
              - id: fanout
                kind: parallel
                resourceLock: sim:port1
                parallelBranches:
                  - id: b1
                    adapter: primary
                    prompt: 分支1
                  - id: b2
                    adapter: secondary
                    prompt: 分支2
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("parallel-lifecycle", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "并行生命周期测试",
            WorkflowId = "repo:parallel-lifecycle",
            AdapterName = "primary",
            PublishImmediately = true
        });
        await h.Coordinator.DispatchClaimedTaskAsync(h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!, CancellationToken.None);

        WorkflowRunRecord run = h.WorkflowRepo.GetActiveRunByTaskId(task.Id)!;
        string oldToken1 = run.ActiveParallelBranches[0].StepToken;
        string oldSid1 = run.ActiveParallelBranches[0].SessionId!;
        string oldSid2 = run.ActiveParallelBranches[1].SessionId!;

        // 1) ExternalSessionMonitorBackgroundService 聚合全部并行分支健康态（不误判孤儿/假死）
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
        Assert.True(h.BoardService.Runtime.GetSessionActivities().TryGetValue(task.Id, out SessionActivityStatus? activity));
        Assert.NotNull(activity);
        Assert.Equal(Enum_SessionActivityKind.Active, activity!.Kind);
        Assert.Contains("并行步骤", activity.Detail, StringComparison.Ordinal);

        // 2) 休眠挂起释放资源锁；同时验证 SessionHibernateCoordinator.SuspendAsync 中断全部并行分支会话
        h.SecondaryAdapter.SupportsResume = false;
        h.WorkflowCoordinator.SuspendActiveRunForHibernate(task.Id, "测试休眠");
        Assert.False(h.ResourceLockManager.TryGetHolder("sim:port1", out _));
        h.BoardService.MarkTaskUserPaused(task.Id, "测试休眠", "test");

        // CanResumeUserPausedTask 检查全部活跃并行分支适配器
        h.SecondaryAdapter.IsAvailableFlag = false;
        Assert.False(h.Coordinator.CanResumeUserPausedTask(h.BoardService.GetTaskDetail(task.Id)!.Task, out string? deferReason));
        Assert.Contains("secondary", deferReason!, StringComparison.OrdinalIgnoreCase);
        h.SecondaryAdapter.IsAvailableFlag = true;
        Assert.True(h.Coordinator.CanResumeUserPausedTask(h.BoardService.GetTaskDetail(task.Id)!.Task, out _));

        TaskResumeAttemptResult resumeRes = await h.Coordinator.ResumeUserPausedTaskAsync(task.Id, "休眠恢复", CancellationToken.None);
        Assert.True(resumeRes.Resumed);
        Assert.Single(h.PrimaryAdapter.SentFollowups);
        Assert.Equal(2, h.SecondaryAdapter.LaunchedRequests.Count); // 原启动 + 恢复新会话
        Assert.True(h.ResourceLockManager.TryGetHolder("sim:port1", out _));

        // 3) Requeue 取消全部活跃分支会话、释放资源锁并轮换分支 StepToken（旧 token 失效）
        await h.WorkflowCoordinator.RequeueWorkflowTaskAsync(task.Id, "重置并行步骤", CancellationToken.None);
        Assert.False(h.ResourceLockManager.TryGetHolder("sim:port1", out _));
        Assert.Contains(oldSid1, h.PrimaryAdapter.CancelledSessions);
        WorkflowTaskOperationResult staleAdv = await h.WorkflowCoordinator.AdvanceFromAgentAsync(run.RunId, new WorkflowAdvanceRequest
        {
            StepToken = oldToken1,
            Summary = "过期回调"
        }, CancellationToken.None);
        Assert.False(staleAdv.Succeeded);
        Assert.Contains(staleAdv.Diagnostics, d => d.Code == "STALE_STEP_TOKEN");

        // 4) 启动恢复：模拟并行步骤重派前重启导致某分支无 SessionId -> 确定性退回 Queued 并轮换 token
        TaskItem requeuedTask = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        WorkflowStartupRecoveryService recovery = new(
            h.BoardService,
            h.WorkflowRepo,
            h.WorkflowCoordinator,
            NullLogger<WorkflowStartupRecoveryService>.Instance,
            h.TestQueueService);
        WorkflowStartupRecoveryReport recoveryReport = await recovery.RecoverBeforeWorkersStartAsync(CancellationToken.None);
        Assert.Equal(1, recoveryReport.RequeuedInterruptedAgentRuns);
        Assert.Equal(Enum_TaskStatus.Queued, h.BoardService.GetTaskDetail(requeuedTask.Id)!.Task.Status);
    }

    [Fact]
    public async Task ResourceLock_CrossRepoSingleton_NoDeadlock_ClaimHint_AndReleaseBroadcast()
    {
        BoardChangeNotifier sharedNotifier = new();
        (Guid subId, var notifReader) = sharedNotifier.Subscribe();
        WorkflowResourceLockManager sharedLockManager = new(sharedNotifier);

        using ParallelTestHarness repoA = new(_tempRoot, repoName: "repo-a", sharedNotifier: sharedNotifier, sharedResourceLockManager: sharedLockManager);
        using ParallelTestHarness repoB = new(_tempRoot, repoName: "repo-b", sharedNotifier: sharedNotifier, sharedResourceLockManager: sharedLockManager);

        string yaml = """
            schemaVersion: 1
            id: gpu-job
            name: GPU 独占工作流
            kind: workflow
            entry: train
            steps:
              - id: train
                kind: agent
                adapter: primary
                resourceLock: gpu:0
                prompt: 训练模型
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        repoA.SaveRepoWorkflow("gpu-job", yaml);
        repoB.SaveRepoWorkflow("gpu-job", yaml);

        TaskItem taskA = repoA.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "仓 A GPU 任务",
            WorkflowId = "repo:gpu-job",
            AdapterName = "primary",
            PublishImmediately = true
        });
        TaskItem taskB = repoB.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "仓 B GPU 任务",
            WorkflowId = "repo:gpu-job",
            AdapterName = "primary",
            PublishImmediately = true
        });

        // 仓 A 认领并占锁 gpu:0
        TaskItem claimedA = repoA.BoardService.TryClaimNextQueuedTask(repoA.Coordinator.CanDispatchTask)!;
        await repoA.Coordinator.DispatchClaimedTaskAsync(claimedA, CancellationToken.None);
        Assert.True(sharedLockManager.TryGetHolder("gpu:0", out WorkflowResourceLockOwner? holder));
        Assert.Equal(repoA.Config.RepositoryId, holder!.RepoId);

        // 同 (RunId, ExecutionId) 幂等重入
        WorkflowRunRecord runA = repoA.WorkflowRepo.GetActiveRunByTaskId(taskA.Id)!;
        Assert.True(sharedLockManager.TryAcquire("gpu:0", repoA.Config.RepositoryId, taskA.Id, runA.RunId, runA.CurrentExecutionId!, out _));

        // 仓 B 的 CanDispatchTask 被跨仓锁拦截，手动 ClaimSpecificQueuedTask 给出精准资源锁提示
        Assert.False(repoB.Coordinator.CanDispatchTask(taskB));
        InvalidOperationException claimEx = Assert.Throws<InvalidOperationException>(() =>
            repoB.BoardService.ClaimSpecificQueuedTask(taskB.Id, repoB.Coordinator.CanDispatchTask));
        Assert.Contains("宿主资源锁 'gpu:0'", claimEx.Message, StringComparison.Ordinal);

        // 仓 A 完成步骤 -> 锁释放并广播 workflow_resource_lock_released:gpu:0 -> 仓 B 立刻可派发
        await repoA.WorkflowCoordinator.AdvanceFromAgentAsync(runA.RunId, new WorkflowAdvanceRequest
        {
            StepToken = runA.CurrentStepToken!,
            Summary = "训练完成"
        }, CancellationToken.None);

        Assert.False(sharedLockManager.TryGetHolder("gpu:0", out _));
        List<string> notifications = [];
        while (notifReader.TryRead(out string? reason))
        {
            notifications.Add(reason);
        }
        sharedNotifier.Unsubscribe(subId);
        Assert.Contains("workflow_resource_lock_released:gpu:0", notifications);
        Assert.True(repoB.Coordinator.CanDispatchTask(taskB));

        // 仓 B 占锁后，模拟 Repo Dispose 调用 ReleaseAllForRepo(RepoId) 无条件释锁
        TaskItem claimedB = repoB.BoardService.TryClaimNextQueuedTask(repoB.Coordinator.CanDispatchTask)!;
        await repoB.Coordinator.DispatchClaimedTaskAsync(claimedB, CancellationToken.None);
        Assert.True(sharedLockManager.TryGetHolder("gpu:0", out _));
        Assert.Equal(1, sharedLockManager.ReleaseAllForRepo(repoB.Config.RepositoryId));
        Assert.False(sharedLockManager.TryGetHolder("gpu:0", out _));
    }

    [Fact]
    public async Task AutoCommitBeforeVerifyGates_AndIdempotentBeforeAfterCheckpoint()
    {
        using ParallelTestHarness h = new(_tempRoot);
        string yaml = """
            schemaVersion: 1
            id: checkpoint-and-gate
            name: 检查点幂等与门禁自动提交
            kind: workflow
            entry: edit
            steps:
              - id: edit
                kind: agent
                workspace: isolated
                adapter: primary
                checkpoint: both
                prompt: 编写代码
                next: cmd_check
              - id: cmd_check
                kind: verify
                mode: command
                command: echo ok
                onPass: done
                onFail: $fail
              - id: done
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("checkpoint-and-gate", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "检查点幂等与自动提交",
            WorkflowId = "repo:checkpoint-and-gate",
            AdapterName = "primary",
            PublishImmediately = true
        });
        await h.Coordinator.DispatchClaimedTaskAsync(h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!, CancellationToken.None);

        WorkflowRunRecord run = h.WorkflowRepo.GetActiveRunByTaskId(task.Id)!;
        WorkflowStepExecutionRecord firstExec = h.WorkflowRepo.GetStepExecution(run.CurrentExecutionId!)!;
        Assert.Equal("cp-1", firstExec.BeforeCheckpointId);
        Assert.Equal("cp-1", run.RoundStartCheckpointId);
        Assert.Equal(1, h.VcsProvider.SaveCheckpointCallCount);

        // Requeue 后再次派发同一步骤 -> BeforeCheckpointId 严格幂等，严禁二次保存覆写半成品！
        await h.WorkflowCoordinator.RequeueWorkflowTaskAsync(task.Id, "中途重排", CancellationToken.None);
        await h.Coordinator.DispatchClaimedTaskAsync(h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!, CancellationToken.None);
        Assert.Equal(1, h.VcsProvider.SaveCheckpointCallCount);
        WorkflowStepExecutionRecord afterRequeueExec = h.WorkflowRepo.GetStepExecution(run.CurrentExecutionId!)!;
        Assert.Equal("cp-1", afterRequeueExec.BeforeCheckpointId);

        // 完成 edit -> 保存 AfterCheckpoint (cp-2) -> 进入 verify(command) 前触发自动按范围提交 (PrepareCandidateAsync) -> 完成
        run = h.WorkflowRepo.GetRun(run.RunId)!;
        await h.WorkflowCoordinator.AdvanceFromAgentAsync(run.RunId, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            Summary = "编码完毕"
        }, CancellationToken.None);

        WorkflowRunRecord finalRun = h.WorkflowRepo.GetRun(run.RunId)!;
        WorkflowStepExecutionRecord completedEdit = h.WorkflowRepo.GetStepExecution(firstExec.ExecutionId)!;
        Assert.Equal("cp-2", completedEdit.AfterCheckpointId);
        Assert.Equal("cp-2", finalRun.LastCheckpointId);
        Assert.Equal(2, h.VcsProvider.SaveCheckpointCallCount);
        Assert.True(h.VcsProvider.PrepareCandidateCallCount >= 1);
        Assert.Equal(WorkflowRunStatus.Completed, finalRun.Status);
    }

    [Fact]
    public async Task BudgetEvaluatesCurrentStepDeltaBeforeAdvance_AndAsyncTokenBackfillUpdatesAtomically()
    {
        using ParallelTestHarness h = new(_tempRoot);

        // 1) 预算在 advance 事务内先算本步 delta 再判超限
        string budgetYaml = """
            schemaVersion: 1
            id: budget-check
            name: 预算判定顺序
            kind: workflow
            entry: step1
            budgets:
              maxTotalTokens: 1000
              onBudgetExceeded: $escalate
            steps:
              - id: step1
                kind: agent
                adapter: primary
                prompt: 第一步
                next: step2
              - id: step2
                kind: agent
                adapter: primary
                prompt: 第二步
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("budget-check", budgetYaml);

        TaskItem budgetTask = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "预算先算后判",
            WorkflowId = "repo:budget-check",
            AdapterName = "primary",
            PublishImmediately = true
        });
        await h.Coordinator.DispatchClaimedTaskAsync(h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!, CancellationToken.None);
        WorkflowRunRecord budgetRun = h.WorkflowRepo.GetActiveRunByTaskId(budgetTask.Id)!;
        h.PrimaryAdapter.SessionUsageBySessionId[budgetRun.SessionId!] = new AdapterSessionUsage
        {
            AdapterName = "primary",
            SessionId = budgetRun.SessionId!,
            InputTokens = 800,
            OutputTokens = 300,
            CachedTokens = 200,
            EstimatedCostUsd = 0.08m
        };

        await h.WorkflowCoordinator.AdvanceFromAgentAsync(budgetRun.RunId, new WorkflowAdvanceRequest
        {
            StepToken = budgetRun.CurrentStepToken!,
            Summary = "高耗步骤完成"
        }, CancellationToken.None);

        WorkflowRunRecord postBudgetRun = h.WorkflowRepo.GetRun(budgetRun.RunId)!;
        Assert.True(postBudgetRun.BudgetExceededTriggered);
        Assert.Equal(WorkflowRunStatus.Escalated, postBudgetRun.Status);
        Assert.Equal(800, postBudgetRun.TotalInputTokens);
        Assert.Equal(300, postBudgetRun.TotalOutputTokens);

        // 2) CLI 进程 advance 时返回 0 token -> 进程退出后异步 Token Backfill 单事务原子同步回填
        string backfillYaml = """
            schemaVersion: 1
            id: cli-backfill
            name: CLI异步回填
            kind: workflow
            entry: step1
            steps:
              - id: step1
                kind: agent
                adapter: secondary
                prompt: CLI 执行
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("cli-backfill", backfillYaml);

        TaskItem bfTask = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "CLI 异步回填",
            WorkflowId = "repo:cli-backfill",
            AdapterName = "secondary",
            PublishImmediately = true
        });
        await h.Coordinator.DispatchClaimedTaskAsync(h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!, CancellationToken.None);
        WorkflowRunRecord bfRun = h.WorkflowRepo.GetActiveRunByTaskId(bfTask.Id)!;
        string bfExecId = bfRun.CurrentExecutionId!;
        string bfSessionId = bfRun.SessionId!;

        TaskCompletionSource<AdapterSessionUsage?> exitUsageTcs = new(TaskCreationOptions.RunContinuationsAsynchronously);
        h.SecondaryAdapter.DeferredExitUsageBySessionId[bfSessionId] = exitUsageTcs.Task;

        // advance 瞬间 GetSessionUsageAsync 返回 null (0 token)
        await h.WorkflowCoordinator.AdvanceFromAgentAsync(bfRun.RunId, new WorkflowAdvanceRequest
        {
            StepToken = bfRun.CurrentStepToken!,
            Summary = "步骤完成，CLI 即将退出"
        }, CancellationToken.None);

        Assert.Equal(0, h.WorkflowRepo.GetStepExecution(bfExecId)!.InputTokens);

        // 模拟 CLI 进程退出并吐出最终 token 用量
        exitUsageTcs.SetResult(new AdapterSessionUsage
        {
            AdapterName = "secondary",
            SessionId = bfSessionId,
            InputTokens = 500,
            OutputTokens = 200,
            CachedTokens = 100,
            EstimatedCostUsd = 0.05m,
            Source = "cli_stream_backfill"
        });

        // 轮询等待异步回填落库
        await TestAsyncWaitHelper.WaitUntilAsync(
            () => h.WorkflowRepo.GetStepExecution(bfExecId)!.InputTokens > 0,
            timeout: TimeSpan.FromSeconds(15),
            pollIntervalMs: 25,
            failureMessage: $"等待步骤执行 {bfExecId} 的异步 token 用量回填落库超时。");

        WorkflowStepExecutionRecord backfilledExec = h.WorkflowRepo.GetStepExecution(bfExecId)!;
        WorkflowRunRecord backfilledRun = h.WorkflowRepo.GetRun(bfRun.RunId)!;
        Assert.Equal(500, backfilledExec.InputTokens);
        Assert.Equal(200, backfilledExec.OutputTokens);
        Assert.Equal(100, backfilledExec.CachedTokens);
        Assert.Equal(0.05m, backfilledExec.EstimatedCostUsd);
        Assert.Equal(500, backfilledRun.TotalInputTokens);
        Assert.Equal(200, backfilledRun.TotalOutputTokens);
        Assert.Equal(100, backfilledRun.TotalCachedTokens);
        Assert.Equal(0.05m, backfilledRun.TotalEstimatedCostUsd);
    }

    [Fact]
    public async Task TaskDeliveryGate_ParallelGovernanceValidation_RequireScopePreImplApproval_AndBatchLessonUpsert()
    {
        using ParallelTestHarness h = new(
            _tempRoot,
            reviewPolicy: Enum_ReviewPolicy.Agent,
            scopeEnforcement: Enum_ScopeEnforcementMode.RequireScope);

        // 1) Parallel 分支中的 record_review 满足 ReviewPolicy.Agent；
        //    但若仅在实现之后存在 approval（交付前审批），则不满足 RequireScope（必须实现前审批）！
        string postImplOnlyApprovalYaml = """
            schemaVersion: 1
            id: post-approval-only
            name: 仅交付前审批
            kind: workflow
            entry: plan
            steps:
              - id: plan
                kind: agent
                governanceBridge: submit_plan
                prompt: 方案
                next: impl
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: 实现
                next: par_rev
              - id: par_rev
                kind: parallel
                parallelBranches:
                  - id: r1
                    evidenceKind: review
                    governanceBridge: record_review
                    prompt: 审查
                next: human_gate
              - id: human_gate
                kind: approval
                onApprove: deliver
                onReject: $escalate
              - id: deliver
                kind: deliver
                mode: merge_queue
            """;
        h.SaveRepoWorkflow("post-approval-only", postImplOnlyApprovalYaml);
        WorkflowCompileResult compileRes1 = h.WorkflowCoordinator.CreateLibraryStore().LoadAndCompile("repo:post-approval-only");
        Assert.True(compileRes1.Succeeded, string.Join(";", compileRes1.Diagnostics.Select(d => d.Message)));
        CompiledWorkflowGraph graph1 = compileRes1.Graph!;

        TaskItem unscopedTask = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "无初始 Scope 工单",
            WorkflowId = "repo:post-approval-only",
            AdapterName = "primary",
            PublishImmediately = true
        });
        TaskDetailSnapshot detail1 = h.BoardService.GetTaskDetail(unscopedTask.Id)!;
        IReadOnlyList<WorkflowDiagnostic> diags1 = h.DeliveryGateService.ValidateWorkflowGovernanceCompatibility(detail1, graph1);
        Assert.DoesNotContain(diags1, d => d.Code == "WORKFLOW_GOVERNANCE_REVIEW_BRIDGE_MISSING");
        Assert.Contains(diags1, d => d.Code == "WORKFLOW_GOVERNANCE_SCOPE_REQUIRED");

        // 2) ApplyRecordLessonBridge 接入 RecordLessonsBatch：支持 JSON 数组批量去重沉淀
        CompiledWorkflowStep lessonStep = new()
        {
            Id = "distill",
            LocalStepId = "distill",
            Kind = WorkflowStepKind.Agent,
            GovernanceBridge = WorkflowGovernanceBridge.RecordLesson
        };
        WorkflowRunRecord fakeRun = new()
        {
            RunId = "wft_lesson_test",
            WorkflowId = "repo:opt-loop",
            WorkflowName = "优化循环",
            StorageDirPath = h.StorageService.GetTaskStorageDir(unscopedTask.Id, createIfMissing: true)
        };
        WorkflowStepExecutionRecord fakeExec = new()
        {
            ExecutionId = "exec_1",
            RunId = fakeRun.RunId,
            StepId = "distill"
        };
        ComposedWorkflowStepPrompt fakeComposed = new(
            "distill",
            "沉淀",
            WorkflowStepKind.Agent,
            1,
            0,
            WorkflowSessionMode.Reuse,
            false,
            null,
            "",
            "",
            [],
            [],
            null,
            null,
            null,
            null,
            null,
            new WorkflowTemplateContext { RunId = fakeRun.RunId, WorkflowId = fakeRun.WorkflowId, StepId = "distill" });

        string batchJson = """
            [
              { "title": "避免 N+1 查询", "category": "negative_constraint", "content": "禁止在循环内查库 v1", "tags": ["perf"] },
              { "title": "保持锁序单向", "category": "negative_constraint", "content": "L_inplace 优先于 L_res", "tags": ["lock"] }
            ]
            """;

        WorkflowGovernanceBridgeOutcome outcome1 = await h.DeliveryGateService.ApplyGovernanceBridgeAsync(
            detail1,
            fakeRun,
            fakeExec,
            lessonStep,
            fakeComposed,
            new WorkflowAdvanceRequest
            {
                StepToken = "t1",
                Fields = new Dictionary<string, string> { ["lessons"] = batchJson }
            },
            CancellationToken.None);
        Assert.Contains("新增 2", outcome1.Notice, StringComparison.Ordinal);

        // 再次提交同标题教训（正文更新）-> 去重 upsert 为更新 1 条而非重复插入
        string batchJsonUpdated = """
            [
              { "title": "避免 N+1 查询", "category": "negative_constraint", "content": "禁止在循环内查库 v2", "tags": ["perf", "sql"] }
            ]
            """;
        WorkflowGovernanceBridgeOutcome outcome2 = await h.DeliveryGateService.ApplyGovernanceBridgeAsync(
            detail1,
            fakeRun,
            fakeExec,
            lessonStep,
            fakeComposed,
            new WorkflowAdvanceRequest
            {
                StepToken = "t2",
                Fields = new Dictionary<string, string> { ["lessons"] = batchJsonUpdated }
            },
            CancellationToken.None);
        Assert.Contains("更新 1", outcome2.Notice, StringComparison.Ordinal);
        IReadOnlyList<RepoLesson> lessons = h.KnowledgeService.ListLessonsFiltered(category: "negative_constraint", sourceTaskId: unscopedTask.Id, scope: "task", ascending: true);
        Assert.Equal(2, lessons.Count);
        Assert.Equal("禁止在循环内查库 v2", lessons[0].Content);
    }

    [Fact]
    public void SessionLocalWorkflowService_ParallelMultiToken_ContextPrefix_AndDynamicSkills()
    {
        string userHome = Path.Combine(_tempRoot, "sl-home");
        string repoRoot = Path.Combine(_tempRoot, "sl-repo");
        Directory.CreateDirectory(Path.Combine(repoRoot, ".agentboard", "workflows"));
        Directory.CreateDirectory(Path.Combine(repoRoot, ".agentboard", "skills", "sec-check"));
        File.WriteAllText(Path.Combine(repoRoot, "ARCH.md"), "全局架构：零外部依赖。", new UTF8Encoding(false));
        File.WriteAllText(
            Path.Combine(repoRoot, ".agentboard", "skills", "sec-check", "SKILL.md"),
            "---\nname: sec-check\ndescription: 安全检查技能\n---\n检查所有输入边界。",
            new UTF8Encoding(false));

        string yaml = """
            schemaVersion: 1
            id: sl-parallel
            name: 会话本地并行降级
            kind: workflow
            entry: dual
            inputs:
              extraSkill:
                type: string
                default: "repo:sec-check"
            contextPrefix:
              files:
                - ARCH.md
            steps:
              - id: dual
                kind: parallel
                joinMode: all
                parallelBranches:
                  - id: a
                    session: fresh
                    sessionLocalFallback: subagent
                    skills:
                      - "{{inputs.extraSkill}}"
                    prompt: 审查维度 A
                  - id: b
                    session: fresh
                    sessionLocalFallback: same_session
                    prompt: 审查维度 B
                next: finish
              - id: finish
                kind: deliver
                mode: complete
            """;
        File.WriteAllText(Path.Combine(repoRoot, ".agentboard", "workflows", "sl-parallel.yaml"), yaml, new UTF8Encoding(false));

        SessionLocalWorkflowService svc = new(userHome);
        SessionLocalWorkflowOperationResult started = svc.StartRun(new SessionLocalWorkflowStartRequest
        {
            WorkflowRef = "repo:sl-parallel",
            RepoRoot = repoRoot,
            SessionId = "session-main"
        });
        Assert.True(started.Succeeded, string.Join(";", started.Diagnostics.Select(d => d.Message)));
        Assert.NotNull(started.CurrentPrompt);
        Assert.Contains("全局架构：零外部依赖。", started.CurrentPrompt!.FullPrompt, StringComparison.Ordinal);
        Assert.Contains("检查所有输入边界。", started.CurrentPrompt.FullPrompt, StringComparison.Ordinal);
        Assert.Equal(2, started.Run!.ActiveParallelBranches.Count);

        WorkflowActiveParallelBranch bA = started.Run.ActiveParallelBranches.Single(b => b.BranchId == "a");
        WorkflowActiveParallelBranch bB = started.Run.ActiveParallelBranches.Single(b => b.BranchId == "b");
        Assert.Contains(bA.StepToken, started.CurrentPrompt.FullPrompt, StringComparison.Ordinal);
        Assert.Contains(bB.StepToken, started.CurrentPrompt.FullPrompt, StringComparison.Ordinal);

        SessionLocalWorkflowOperationResult advA = svc.AdvanceFromAgent(started.Run.RunId, new SessionLocalWorkflowAdvanceRequest
        {
            StepToken = bA.StepToken,
            Verdict = "PASS",
            Summary = "维度 A 通过"
        });
        Assert.True(advA.Succeeded);
        Assert.Equal(WorkflowRunStatus.Running, advA.Run!.Status);

        SessionLocalWorkflowOperationResult advB = svc.AdvanceFromAgent(started.Run.RunId, new SessionLocalWorkflowAdvanceRequest
        {
            StepToken = bB.StepToken,
            Verdict = "PASS",
            Summary = "维度 B 通过"
        });
        Assert.True(advB.Succeeded);
        Assert.Equal(WorkflowRunStatus.Completed, advB.Run!.Status);
    }

    [Fact]
    public async Task SessionHibernateCoordinator_SuspendAsync_InterruptsAllParallelBranches_AndBoardContextDisposeReleasesLocks()
    {
        string userHome = Path.Combine(_tempRoot, "hib-home");
        string repoRoot = Path.Combine(_tempRoot, "hib-repo");
        Directory.CreateDirectory(userHome);
        Directory.CreateDirectory(Path.Combine(repoRoot, ".agentboard", "workflows"));

        string yaml = """
            schemaVersion: 1
            id: hib-parallel
            name: 休眠并行测试
            kind: workflow
            entry: dual
            steps:
              - id: dual
                kind: parallel
                resourceLock: lab:bench1
                parallelBranches:
                  - id: p1
                    adapter: primary
                    prompt: 分支1
                  - id: p2
                    adapter: manual_only
                    prompt: 分支2
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        File.WriteAllText(Path.Combine(repoRoot, ".agentboard", "workflows", "hib-parallel.yaml"), yaml, new UTF8Encoding(false));

        FakeParallelHarnessAdapter primary = new("primary") { SupportsInterrupt = true };
        FakeParallelHarnessAdapter manualOnly = new("manual_only") { SupportsInterrupt = false };
        HarnessAdapterRegistry registry = new([primary, manualOnly]);
        BoardChangeNotifier notifier = new();
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardLogStore globalLogs = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"));
        FakeSuccessProcessRunner processRunner = new();

        await using BoardRepositoryManager manager = new(
            userConfigStore,
            notifier,
            registry,
            processRunner,
            globalLogs,
            NullLoggerFactory.Instance);
        SessionHibernateCoordinator hibernate = new(manager, NullLogger<SessionHibernateCoordinator>.Instance);

        BoardRepositorySummary added = await manager.AddOrCreateRepositoryAsync(
            repoRoot,
            name: "hib-repo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            defaultAdapter: "primary",
            defaultModel: "model-a",
            cancellationToken: CancellationToken.None);
        BoardRepositoryContext ctx = manager.ResolveRequiredContext(added.Id);

        TaskItem task = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "休眠并行多会话中断测试",
            WorkflowId = "repo:hib-parallel",
            AdapterName = "primary",
            PublishImmediately = true
        });
        TaskItem claimed = ctx.BoardService.TryClaimNextQueuedTask(ctx.Coordinator.CanDispatchTask)!;
        await ctx.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        Assert.True(manager.ResourceLockManager.TryGetHolder("lab:bench1", out _));
        WorkflowRunRecord run = ctx.WorkflowRunRepository.GetActiveRunByTaskId(task.Id)!;
        string p1Sid = run.ActiveParallelBranches.Single(b => b.BranchId == "p1").SessionId!;
        string p2Sid = run.ActiveParallelBranches.Single(b => b.BranchId == "p2").SessionId!;

        HibernateOperationReport report = await hibernate.SuspendAsync(
            scope: "all",
            reason: "测试并行休眠",
            cancellationToken: CancellationToken.None);

        // primary 支持无归档中断 -> 已取消；manual_only 不支持 -> 记入 ManualStopRequired 且未误取消；资源锁已释放！
        Assert.Contains(p1Sid, primary.CancelledSessions);
        Assert.DoesNotContain(p2Sid, manualOnly.CancelledSessions);
        Assert.Contains(report.ManualStopRequired, m => m.SessionId == p2Sid && m.AdapterName == "manual_only");
        Assert.False(manager.ResourceLockManager.TryGetHolder("lab:bench1", out _));

        // 模拟重新占锁后 DisposeAsync 必须调用 ReleaseAllForRepo(RepoId)
        Assert.True(manager.ResourceLockManager.TryAcquire("lab:bench2", ctx.RepoId, task.Id, run.RunId, "exec-x", out _));
        await manager.DisposeAsync();
        Assert.False(manager.ResourceLockManager.TryGetHolder("lab:bench2", out _));
    }

    // ==================== 测试夹具 ====================

    private sealed class ParallelTestHarness : IDisposable
    {
        public string RepoRoot { get; }
        public string DataDir { get; }
        public string GlobalWorkflowsRoot { get; }
        public BoardProjectConfig Config { get; }
        public SqliteTaskRepository TaskRepo { get; }
        public SqliteWorkflowRunRepository WorkflowRepo { get; }
        public TaskStorageService StorageService { get; }
        public TaskGovernanceService GovernanceService { get; }
        public RepoKnowledgeService KnowledgeService { get; }
        public TaskBoardService BoardService { get; }
        public TestExecutionQueueService TestQueueService { get; }
        public TaskDeliveryGateService DeliveryGateService { get; }
        public WorkflowResourceLockManager ResourceLockManager { get; }
        public WorkflowCoordinator WorkflowCoordinator { get; }
        public TaskExecutionCoordinator Coordinator { get; }
        public FakeParallelVcsProvider VcsProvider { get; }
        public FakeParallelHarnessAdapter PrimaryAdapter { get; }
        public FakeParallelHarnessAdapter SecondaryAdapter { get; }
        public SessionWakeHub WakeHub { get; }
        public CollaborationWaitHub CollaborationWaitHub { get; }
        public MergeWaitHub MergeWaitHub { get; }

        public ParallelTestHarness(
            string root,
            string repoName = "test-repo",
            Enum_ReviewPolicy reviewPolicy = Enum_ReviewPolicy.None,
            Enum_ScopeEnforcementMode scopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            BoardChangeNotifier? sharedNotifier = null,
            WorkflowResourceLockManager? sharedResourceLockManager = null)
        {
            string baseDir = Path.Combine(root, $"{repoName}-{Guid.NewGuid():N}");
            RepoRoot = Path.Combine(baseDir, "repo");
            DataDir = Path.Combine(baseDir, "data");
            GlobalWorkflowsRoot = Path.Combine(baseDir, "global-workflows");
            Directory.CreateDirectory(RepoRoot);
            Directory.CreateDirectory(DataDir);
            Directory.CreateDirectory(GlobalWorkflowsRoot);

            Config = new BoardProjectConfig
            {
                RepositoryId = repoName,
                RepositoryName = repoName,
                RepositoryRoot = RepoRoot,
                DataDirectory = DataDir,
                WorktreeRoot = Path.Combine(baseDir, "worktrees"),
                BaseBranch = "main",
                DefaultAdapter = "primary",
                DefaultModel = "model-a",
                ReviewPolicy = reviewPolicy,
                ScopeEnforcement = scopeEnforcement,
                RequireTestBeforeSubmit = false,
                RequireWalkthroughByDefault = false,
                RequireParentAuditRound = false,
                AutoStageInScopeChangesOnVerifyOrSubmit = true,
                MaxConcurrency = 4
            };

            BoardChangeNotifier notifier = sharedNotifier ?? new BoardChangeNotifier();
            ResourceLockManager = sharedResourceLockManager ?? new WorkflowResourceLockManager(notifier);

            TaskRepo = new SqliteTaskRepository(Config.ResolveDatabasePath());
            TaskRepo.Initialize();
            WorkflowRepo = new SqliteWorkflowRunRepository(TaskRepo);
            WorkflowRepo.Initialize();

            SqliteTaskMessageRepository msgRepo = new(Config.ResolveDatabasePath(), TaskRepo);
            TaskMessageService msgService = new(TaskRepo, msgRepo, notifier);
            StorageService = new TaskStorageService(TaskRepo, Config, notifier);
            SqliteTaskGovernanceRepository govRepo = new(TaskRepo);
            GovernanceService = new TaskGovernanceService(TaskRepo, govRepo, Config, StorageService, notifier, msgService);
            KnowledgeService = new RepoKnowledgeService(TaskRepo, TaskRepo, govRepo, StorageService, notifier);

            BoardRuntimeController runtime = new(Config, notifier);
            BoardService = new TaskBoardService(
                TaskRepo,
                Config,
                notifier,
                messageService: msgService,
                runtimeController: runtime,
                storageService: StorageService,
                governanceService: GovernanceService);
            BoardService.AttachKnowledgeService(KnowledgeService);
            GovernanceService.AttachKnowledgeService(KnowledgeService);

            FakeSuccessProcessRunner processRunner = new();
            TestQueueService = new TestExecutionQueueService(
                BoardService,
                processRunner,
                notifier,
                NullLogger<TestExecutionQueueService>.Instance);

            VcsProvider = new FakeParallelVcsProvider(RepoRoot, Path.Combine(baseDir, "worktrees"));
            TestQueueService.SetVcsProvider(VcsProvider);

            PrimaryAdapter = new FakeParallelHarnessAdapter("primary");
            SecondaryAdapter = new FakeParallelHarnessAdapter("secondary");
            HarnessAdapterRegistry adapterRegistry = new([PrimaryAdapter, SecondaryAdapter]);
            AdapterPromptProfileResolver profileResolver = new(adapterRegistry, BoardService);

            WakeHub = new SessionWakeHub(notifier);
            CollaborationWaitHub = new CollaborationWaitHub(BoardService, msgService, notifier);
            MergeWaitHub = new MergeWaitHub(BoardService, notifier);
            WorkflowWaitHub wfWaitHub = new(notifier);

            DeliveryGateService = new TaskDeliveryGateService(
                BoardService,
                VcsProvider,
                GovernanceService,
                TestQueueService,
                StorageService,
                KnowledgeService);

            WorkflowCoordinator = new WorkflowCoordinator(
                BoardService,
                WorkflowRepo,
                VcsProvider,
                adapterRegistry,
                profileResolver,
                DeliveryGateService,
                wfWaitHub,
                processRunner,
                GlobalWorkflowsRoot,
                NullLogger<WorkflowCoordinator>.Instance,
                TestQueueService,
                GovernanceService,
                StorageService,
                tagService: null,
                mergeWaitHub: MergeWaitHub,
                taskLedgerService: null,
                knowledgeService: KnowledgeService,
                resourceLockManager: ResourceLockManager);

            Coordinator = new TaskExecutionCoordinator(
                BoardService,
                gitManager: null,
                adapterRegistry,
                WakeHub,
                NullLogger<TaskExecutionCoordinator>.Instance,
                collaborationWaitHub: CollaborationWaitHub,
                mergeWaitHub: MergeWaitHub,
                messageService: msgService,
                promptProfileResolver: profileResolver,
                vcsProvider: VcsProvider,
                governanceService: GovernanceService,
                processRunner: processRunner,
                deliveryGateService: DeliveryGateService,
                testQueueService: TestQueueService);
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

    private sealed class FakeParallelVcsProvider : IVcsWorkspaceProvider
    {
        private readonly string _repoRoot;
        private readonly string _worktreeRoot;
        private int _checkpointSeq;

        public FakeParallelVcsProvider(string repoRoot, string worktreeRoot)
        {
            _repoRoot = repoRoot;
            _worktreeRoot = worktreeRoot;
            Directory.CreateDirectory(_worktreeRoot);
        }

        public int IsolateCallCount { get; private set; }
        public int PrepareCandidateCallCount { get; private set; }
        public int SaveCheckpointCallCount { get; private set; }
        public int DiffCheckpointCallCount { get; private set; }
        public string CandidateFingerprint { get; set; } = "fp-clean-001";

        public VcsCapabilities Capabilities => new()
        {
            VcsKind = Enum_VcsKind.Git,
            EffectiveIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            SupportsBranch = true,
            SupportsLocalCommit = true,
            SupportsAutoStageCommit = true,
            SupportsRemoteBranchPush = true,
            SupportsMultiBranchMerge = true,
            UsesInPlaceWorkspace = false
        };

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken)
            => Task.FromResult<string?>("base-commit-001");

        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
        {
            IsolateCallCount++;
            string wt = Path.Combine(_worktreeRoot, $"task-{task.Id}");
            Directory.CreateDirectory(wt);
            foreach (string file in Directory.GetFiles(_repoRoot))
            {
                File.Copy(file, Path.Combine(wt, Path.GetFileName(file)), overwrite: true);
            }
            return Task.FromResult(new VcsWorkspaceLease
            {
                WorkspacePath = wt,
                BranchName = $"task/t-{task.Id}",
                BaselineId = "base-commit-001",
                IsInPlace = false
            });
        }

        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken)
            => Task.CompletedTask;

        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>(StringComparer.OrdinalIgnoreCase) { "Src/Demo.cs" });

        public Task<VcsPrepareCandidateResult> PrepareCandidateAsync(
            TaskItem task,
            string? commitSummary,
            IReadOnlyList<string>? allowedScopes,
            IReadOnlyList<string>? excludedScopes,
            CancellationToken cancellationToken)
        {
            PrepareCandidateCallCount++;
            return Task.FromResult(new VcsPrepareCandidateResult(
                AutoCommitted: true,
                CommitHash: "auto-commit-001",
                StagedPaths: ["Src/Demo.cs"],
                Notice: "已按范围自动提交 Src/Demo.cs"));
        }

        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken)
        {
            return Task.FromResult(new VcsCandidateSnapshot
            {
                BaselineId = "base-commit-001",
                CommitOrRevision = "commit-001",
                Fingerprint = CandidateFingerprint,
                IsClean = true,
                ChangedPaths = ["Src/Demo.cs"],
                Files = new Dictionary<string, VcsFileEntry>(StringComparer.OrdinalIgnoreCase)
                {
                    ["Src/Demo.cs"] = new VcsFileEntry { RelativePath = "Src/Demo.cs", ChangeKind = VcsFileChangeKind.Modified, Sha256 = "abc" }
                }
            });
        }

        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken)
            => Task.FromResult<byte[]?>(null);

        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmittedCandidate,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken)
            => Task.FromResult(new VcsApplyResult { Succeeded = true, DeliveredRef = "merged-001" });

        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(!string.IsNullOrWhiteSpace(task.WorktreePath) && Directory.Exists(task.WorktreePath));

        public Task<VcsCheckpointInfo> SaveCheckpointAsync(TaskItem task, string? label, CancellationToken cancellationToken)
        {
            SaveCheckpointCallCount++;
            int seq = Interlocked.Increment(ref _checkpointSeq);
            return Task.FromResult(new VcsCheckpointInfo
            {
                CheckpointId = $"cp-{seq}",
                Label = label,
                CreatedAtUtc = DateTimeOffset.UtcNow,
                VcsKind = Enum_VcsKind.Git,
                IsolationMode = Enum_WorkspaceIsolationMode.Isolated,
                BaselineId = "base-commit-001",
                Fingerprint = CandidateFingerprint,
                ChangedFileCount = 1,
                ChangedPaths = ["Src/Demo.cs"]
            });
        }

        public Task<VcsCheckpointDiffResult> DiffCheckpointAsync(
            TaskItem task,
            string? fromCheckpointId,
            int maxBytes,
            CancellationToken cancellationToken)
        {
            DiffCheckpointCallCount++;
            return Task.FromResult(new VcsCheckpointDiffResult
            {
                Mode = string.IsNullOrWhiteSpace(fromCheckpointId) ? "cumulative" : "round",
                FromCheckpointId = fromCheckpointId,
                BaselineId = "base-commit-001",
                Files =
                [
                    new VcsCheckpointFileLineChange
                    {
                        RelativePath = "Src/Demo.cs",
                        ChangeKind = VcsFileChangeKind.Modified,
                        AddedLines = 3,
                        RemovedLines = 1,
                        ChangedLineRanges = ["L10-L12"]
                    }
                ],
                TotalAddedLines = 3,
                TotalRemovedLines = 1,
                UnifiedDiff = "diff --git a/Src/Demo.cs b/Src/Demo.cs\n+Console.WriteLine(\"ok\");",
                MaxBytes = maxBytes
            });
        }
    }

    private sealed class FakeParallelHarnessAdapter : IHarnessAdapter
    {
        private int _seq;
        public string Name { get; }
        public bool IsAvailableFlag { get; set; } = true;
        public bool SupportsResume { get; set; } = true;
        public bool SupportsInterrupt { get; set; } = true;
        public Exception? ThrowOnLaunch { get; set; }

        public ConcurrentBag<string> CancelledSessions { get; } = [];
        public List<AdapterLaunchRequest> LaunchedRequests { get; } = [];
        public List<string> LaunchedSessionIds { get; } = [];
        public List<(string SessionId, string Prompt)> SentFollowups { get; } = [];
        public ConcurrentDictionary<string, AdapterSessionUsage> SessionUsageBySessionId { get; } = new(StringComparer.Ordinal);
        public ConcurrentDictionary<string, Task<AdapterSessionUsage?>> DeferredExitUsageBySessionId { get; } = new(StringComparer.Ordinal);

        public FakeParallelHarnessAdapter(string name)
        {
            Name = name;
        }

        public bool IsAvailable => IsAvailableFlag;
        public string StatusSummary => "fake";
        public HarnessCapabilities Capabilities => new()
        {
            SupportsSessionResume = SupportsResume,
            SupportsInterruptWithoutArchive = SupportsInterrupt,
            PromptProfile = HarnessPromptProfile.Generic
        };

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            if (ThrowOnLaunch is not null)
            {
                throw ThrowOnLaunch;
            }

            string sid = $"{Name}-sess-{Interlocked.Increment(ref _seq)}";
            lock (LaunchedRequests)
            {
                LaunchedRequests.Add(request);
                LaunchedSessionIds.Add(sid);
            }

            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = sid,
                SessionTitle = request.SessionTitle
            });
        }

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            if (!SupportsResume)
            {
                return Task.FromResult(false);
            }

            lock (SentFollowups)
            {
                SentFollowups.Add((sessionId, prompt));
            }
            return Task.FromResult(true);
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterSessionStatus
            {
                RunState = Enum_SessionRunState.Running,
                UpdateTimeUtc = DateTimeOffset.UtcNow
            });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
        {
            CancelledSessions.Add(sessionId);
            return Task.FromResult(true);
        }

        public Task<AdapterSessionUsage?> GetSessionUsageAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(SessionUsageBySessionId.TryGetValue(sessionId, out AdapterSessionUsage? usage) ? usage : null);

        public Task<AdapterSessionUsage?> WaitForSessionExitAndUsageAsync(string sessionId, CancellationToken cancellationToken)
        {
            if (DeferredExitUsageBySessionId.TryGetValue(sessionId, out Task<AdapterSessionUsage?>? deferred))
            {
                return deferred.WaitAsync(cancellationToken);
            }

            return GetSessionUsageAsync(sessionId, cancellationToken);
        }

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class FakeSuccessProcessRunner : IProcessRunner
    {
        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
    }

    // 行为: kind: parallel 结束后后续 workspace: inherit + session: reuse 的可写步骤绝不可复用只读并行评审会话
    [Fact]
    public async Task Parallel_SubsequentWritableReuseStep_LaunchesFreshWritableSessionInsteadOfReusingReadOnlyReviewer()
    {
        using ParallelTestHarness h = new(_tempRoot, reviewPolicy: Enum_ReviewPolicy.None);
        string yaml = """
            schemaVersion: 1
            id: parallel-reuse-guard
            name: 并行后可写步骤禁止复用只读会话
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                session: fresh
                adapter: primary
                model: flash
                evidenceKind: code
                prompt: 编码实现
                next: dual_review
              - id: dual_review
                kind: parallel
                joinMode: all
                parallelBranches:
                  - id: reviewer_a
                    adapter: primary
                    model: flash
                    evidenceKind: review
                    prompt: 只读评审 A
                  - id: reviewer_b
                    adapter: primary
                    model: pro
                    evidenceKind: review
                    prompt: 只读评审 B
                next: revise
              - id: revise
                kind: agent
                workspace: inherit
                session: reuse
                adapter: primary
                model: flash
                evidenceKind: code
                prompt: 在工作区合并修订代码
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("parallel-reuse-guard", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "并行只读会话防复用测试",
            WorkflowId = "repo:parallel-reuse-guard",
            AdapterName = "primary",
            Model = "flash",
            AllowedScopes = ["Src/**"],
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        WorkflowRunRecord run = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("impl", run.CurrentStepId);

        // 推进 impl -> dual_review
        await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            Summary = "编码完成"
        }, CancellationToken.None);

        WorkflowRunRecord parRun = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("dual_review", parRun.CurrentStepId);
        Assert.Equal(2, parRun.ActiveParallelBranches.Count);
        int launchesBeforeRevise = h.PrimaryAdapter.LaunchedRequests.Count;

        // 推进两个只读评审分支 -> 进入 revise (workspace: inherit, session: reuse, model: flash)
        foreach (WorkflowActiveParallelBranch b in parRun.ActiveParallelBranches.ToList())
        {
            WorkflowTaskOperationResult res = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
            {
                StepToken = b.StepToken,
                Verdict = "needs_changes",
                Summary = $"分支 {b.BranchId} 评审意见"
            }, CancellationToken.None);
            Assert.True(res.Succeeded);
        }

        WorkflowRunRecord reviseRun = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("revise", reviseRun.CurrentStepId);
        // 严禁复用只读评审员会话（SentFollowups 必须为空，且必须以非只读模式新拉起可写会话）
        Assert.Empty(h.PrimaryAdapter.SentFollowups);
        Assert.Equal(launchesBeforeRevise + 1, h.PrimaryAdapter.LaunchedRequests.Count);
        AdapterLaunchRequest reviseLaunch = h.PrimaryAdapter.LaunchedRequests[^1];
        Assert.Equal(Enum_ReadOnlyModeKind.None, reviseLaunch.ReadOnlyModeKind);
        Assert.False(h.BoardService.GetTaskDetail(task.Id)!.Task.SessionLaunchedReadOnly);
    }

    // 行为: kind: parallel 步骤失败后通过 ResumeFailedStep 重试，必须重建 ActiveParallelBranches 与分支执行记录并正常派发（不泄漏资源锁）
    [Fact]
    public async Task Parallel_ResumeFailedStep_ReinitializesBranchesAndDispatchesWithoutLeakingResourceLock()
    {
        using ParallelTestHarness h = new(_tempRoot, reviewPolicy: Enum_ReviewPolicy.None);
        string yaml = """
            schemaVersion: 1
            id: parallel-resume-failed
            name: 并行失败恢复测试
            kind: workflow
            entry: dual_scan
            steps:
              - id: dual_scan
                kind: parallel
                joinMode: all
                resourceLock: gpu-profiler
                parallelBranches:
                  - id: a
                    adapter: primary
                    prompt: 扫描 A
                  - id: b
                    adapter: secondary
                    prompt: 扫描 B
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("parallel-resume-failed", yaml);

        // 首次拉起让 secondary 抛错导致并行步骤整体失败
        h.SecondaryAdapter.ThrowOnLaunch = new InvalidOperationException("secondary 临时崩溃");

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "并行失败恢复测试",
            WorkflowId = "repo:parallel-resume-failed",
            AdapterName = "primary",
            Model = "flash",
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        TaskItem failedTask = h.BoardService.GetTaskDetail(task.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Failed, failedTask.Status);
        string runId = failedTask.WorkflowRunId!;
        WorkflowRunRecord failedRun = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal(WorkflowRunStatus.Failed, failedRun.Status);
        Assert.Empty(failedRun.ActiveParallelBranches);
        Assert.DoesNotContain(h.ResourceLockManager.Snapshot(), o => o.ResourceKey == "gpu-profiler");

        // 修复 secondary 后按 ResumeFailedStep 重试
        h.SecondaryAdapter.ThrowOnLaunch = null;
        TaskItem retried = await h.WorkflowCoordinator.RetryWorkflowTaskAsync(
            task.Id,
            Enum_WorkflowRetryMode.ResumeFailedStep,
            CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Queued, retried.Status);

        WorkflowRunRecord resumedRun = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal(WorkflowRunStatus.Running, resumedRun.Status);
        Assert.Equal(2, resumedRun.ActiveParallelBranches.Count);

        TaskItem reclaimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(reclaimed, CancellationToken.None);

        WorkflowRunRecord runningAgain = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal(2, runningAgain.ActiveParallelBranches.Count);
        Assert.All(runningAgain.ActiveParallelBranches, b => Assert.False(string.IsNullOrWhiteSpace(b.SessionId)));
        Assert.Contains(h.ResourceLockManager.Snapshot(), o => o.ResourceKey == "gpu-profiler");

        // 推进两个分支完成 -> 锁释放并交付完成
        foreach (WorkflowActiveParallelBranch b in runningAgain.ActiveParallelBranches.ToList())
        {
            WorkflowTaskOperationResult res = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
            {
                StepToken = b.StepToken,
                Summary = $"ok-{b.BranchId}"
            }, CancellationToken.None);
            Assert.True(res.Succeeded);
        }

        Assert.Equal(WorkflowRunStatus.Completed, h.WorkflowRepo.GetRun(runId)!.Status);
        Assert.DoesNotContain(h.ResourceLockManager.Snapshot(), o => o.ResourceKey == "gpu-profiler");
    }

    // 行为: governanceBridgeEnabled=false 的并行审查分支在存在活跃工作区时仍须采集自身 CandidateFingerprint，且多评审校验不得回退读取过期的全局 ReviewedCandidateFingerprint
    [Fact]
    public async Task ParallelReview_WithBridgeDisabled_CapturesOwnCandidateFingerprint_AndGuardRejectsStaleGlobalFallback()
    {
        // 1. 单元测试多评审校验不回退到 ReviewedCandidateFingerprint
        CompiledWorkflowCheckItem multiCheck = new()
        {
            Kind = WorkflowCheckKind.ReviewerIndependent,
            StepIds = ["dual_review/a", "dual_review/b"],
            RequireDistinctReviewers = true,
            RequireCandidateMatchMode = "true"
        };
        WorkflowCheckEvaluationContext evalCtx = new()
        {
            CarrierKind = WorkflowCarrierKind.TaskBound,
            HasActiveWorkspace = true,
            CurrentCandidateFingerprint = "fp-round-2",
            ReviewedCandidateFingerprint = "fp-round-2", // 即使全局有匹配指纹，分支自身缺失时也绝不可静默放行
            ImplementationSessionId = "impl-sess",
            StepSessionIds = new Dictionary<string, string?>(StringComparer.Ordinal)
            {
                ["dual_review/a"] = "rev-a",
                ["dual_review/b"] = "rev-b"
            },
            StepCandidateFingerprints = new Dictionary<string, string?>(StringComparer.Ordinal)
            {
                ["dual_review/a"] = "fp-round-2"
                // dual_review/b 故意缺失
            },
            TemplateContext = new WorkflowTemplateContext { WorkflowId = "wf", StepId = "gate" }
        };
        WorkflowCheckResult guardRes = WorkflowGuardEvaluator.EvaluateCheckItems(
            [multiCheck],
            WorkflowCheckMatchMode.All,
            evalCtx);
        Assert.False(guardRes.Passed);
        Assert.Contains(guardRes.ItemResults!, i => i.FailureCode == "REVIEW_FINGERPRINT_MISSING");

        // 2. 运行时测试：governanceBridgeEnabled="false" 时并行审查分支仍记录自身候选指纹
        using ParallelTestHarness h = new(_tempRoot, reviewPolicy: Enum_ReviewPolicy.None);
        string yaml = """
            schemaVersion: 1
            id: parallel-fp-no-bridge
            name: 禁桥接并行审查指纹采集测试
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                session: fresh
                adapter: primary
                evidenceKind: code
                prompt: 编码
                next: dual_review
              - id: dual_review
                kind: parallel
                joinMode: all
                parallelBranches:
                  - id: a
                    adapter: primary
                    evidenceKind: review
                    governanceBridge: record_review
                    governanceBridgeEnabled: "false"
                    prompt: 审查 A
                  - id: b
                    adapter: secondary
                    evidenceKind: review
                    governanceBridge: record_review
                    governanceBridgeEnabled: "false"
                    prompt: 审查 B
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("parallel-fp-no-bridge", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "并行禁桥接指纹采集",
            WorkflowId = "repo:parallel-fp-no-bridge",
            AdapterName = "primary",
            Model = "flash",
            AllowedScopes = ["Src/**"],
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        WorkflowRunRecord run = h.WorkflowRepo.GetRun(runId)!;
        await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            Summary = "impl ok"
        }, CancellationToken.None);

        WorkflowRunRecord parRun = h.WorkflowRepo.GetRun(runId)!;
        foreach (WorkflowActiveParallelBranch b in parRun.ActiveParallelBranches.ToList())
        {
            WorkflowTaskOperationResult res = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
            {
                StepToken = b.StepToken,
                Verdict = "pass",
                Summary = "ok"
            }, CancellationToken.None);
            Assert.True(res.Succeeded);
        }

        IReadOnlyList<WorkflowStepExecutionRecord> execs = h.WorkflowRepo.GetStepExecutions(runId);
        WorkflowStepExecutionRecord branchA = Assert.Single(execs, e => e.StepId == "dual_review/a");
        WorkflowStepExecutionRecord branchB = Assert.Single(execs, e => e.StepId == "dual_review/b");
        Assert.False(string.IsNullOrWhiteSpace(branchA.CandidateFingerprint));
        Assert.False(string.IsNullOrWhiteSpace(branchB.CandidateFingerprint));
    }

    // 行为: 休眠恢复步骤在获取宿主资源锁后若目标适配器不可用抛错，必须立即释放跨仓资源锁（杜绝死锁泄漏）
    [Fact]
    public async Task ResumeUserPausedWorkflowTask_ReleasesResourceLock_WhenAdapterUnavailable()
    {
        using ParallelTestHarness h = new(_tempRoot, reviewPolicy: Enum_ReviewPolicy.None);
        string yaml = """
            schemaVersion: 1
            id: resume-lock-cleanup
            name: 休眠恢复资源锁防泄漏测试
            kind: workflow
            entry: bench
            steps:
              - id: bench
                kind: agent
                workspace: read_only
                session: fresh
                adapter: primary
                resourceLock: unity-editor
                prompt: 采集基准
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("resume-lock-cleanup", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "休眠恢复锁防泄漏",
            WorkflowId = "repo:resume-lock-cleanup",
            AdapterName = "primary",
            Model = "flash",
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        // 模拟休眠释放当前锁，并将目标适配器置为不可用
        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        h.ResourceLockManager.ReleaseAllForTask(h.Config.RepositoryId, task.Id);
        Assert.DoesNotContain(h.ResourceLockManager.Snapshot(), o => o.ResourceKey == "unity-editor");

        h.PrimaryAdapter.IsAvailableFlag = false;
        TaskItem snapshot = h.BoardService.GetTaskDetail(task.Id)!.Task;
        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            h.WorkflowCoordinator.ResumeUserPausedWorkflowTaskAsync(
                snapshot,
                "人工恢复",
                checkpointSummary: null,
                CancellationToken.None));

        // 异常后资源锁必须已释放，绝不可泄漏阻塞其他仓库任务
        Assert.DoesNotContain(h.ResourceLockManager.Snapshot(), o => o.ResourceKey == "unity-editor");
    }
}
