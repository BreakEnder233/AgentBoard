using System.Collections.Concurrent;
using System.Text;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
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
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class WorkflowSessionSlotsAndDeltaReviewTests : IDisposable
{
    private readonly string _tempRoot;

    public WorkflowSessionSlotsAndDeltaReviewTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-stage2-pkg2-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                ClearReadOnlyAttributes(_tempRoot);
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理竞争。
        }
    }

    // 行为: 作者槽跨 Parallel 双审 100% 命中复用且不覆写主会话、双评审槽 R1->R2 各自复用且隔离、超 maxSlotReuseTurns 或 StablePrefix 变更自动轮转并采集旧槽用量
    [Fact]
    public async Task SessionSlots_ReuseAcrossParallel_RotateOnTurnLimitAndPrefixChange_AndCollectUsage()
    {
        using Pkg2TestHarness h = new(Path.Combine(_tempRoot, "slots-reuse"));
        string prefixFilePath = Path.Combine(h.RepoRoot, "HANDOFF_STATE.md");
        File.WriteAllText(prefixFilePath, "STABLE_PREFIX_MARKER_V1\n", TestGitHelper.Utf8NoBom);

        string yaml = """
            schemaVersion: 1
            id: slot-reuse-parallel-rotate
            name: 角色槽跨并行复用与有界轮转
            kind: workflow
            entry: implement
            contextPrefix:
              files:
                - HANDOFF_STATE.md
            defaults:
              maxSlotReuseTurns: 4
            steps:
              - id: implement
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                maxSlotReuseTurns: 2
                evidenceKind: code
                prompt: 首轮实现
                next: dual_review
              - id: dual_review
                kind: parallel
                joinMode: all
                parallelBranches:
                  - id: reviewer_a
                    workspace: read_only
                    session: reuse
                    sessionKey: rev_a
                    evidenceKind: review
                    includeDiff: since_last_review
                    prompt: 评审 A
                    outputs:
                      - path: reviews/rev-a-{{step.globalAttempt}}.md
                        required: true
                  - id: reviewer_b
                    workspace: read_only
                    session: reuse
                    sessionKey: rev_b
                    evidenceKind: review
                    includeDiff: since_last_review
                    prompt: 评审 B
                    outputs:
                      - path: reviews/rev-b-{{step.globalAttempt}}.md
                        required: true
                next: gate
              - id: gate
                kind: verify
                mode: check
                maxIterations: 4
                onPass: deliver
                onFail: revise
                onMaxIterations: $escalate
                checks:
                  - kind: reviewer_independent
                    stepIds:
                      - dual_review/reviewer_a
                      - dual_review/reviewer_b
                    requireDistinctReviewers: true
                    requireCandidateMatch: false
                  - kind: verdict
                    artifactPath: reviews/rev-a-{{steps.dual_review/reviewer_a.globalAttempt}}.md
                  - kind: verdict
                    artifactPath: reviews/rev-b-{{steps.dual_review/reviewer_b.globalAttempt}}.md
              - id: revise
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                maxSlotReuseTurns: 2
                evidenceKind: code
                prompt: 修复评审意见
                next: dual_review
              - id: deliver
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("slot-reuse-parallel-rotate", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "角色槽跨并行复用与轮转测试",
            WorkflowId = "repo:slot-reuse-parallel-rotate",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });

        // R1: implement (冷启动 author 槽 TurnCount=1)
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        WorkflowRunRecord run1 = h.WorkflowRepo.GetRun(runId)!;
        string authorSessionR1 = run1.SessionSlots["author"].SessionId;
        Assert.Equal(1, run1.SessionSlots["author"].TurnCount);
        Assert.False(run1.SessionSlots["author"].IsReviewRole);
        Assert.Equal(authorSessionR1, h.BoardService.GetTaskDetail(task.Id)!.Task.SessionId);
        // .internal 临时目录校验
        Assert.EndsWith(
            Path.DirectorySeparatorChar + BoardCoreConsts.INTERNAL_STORAGE_DIR_NAME,
            h.PrimaryAdapter.LaunchedRequests[0].PromptTempDirectory,
            StringComparison.OrdinalIgnoreCase);

        h.PrimaryAdapter.SetSessionUsage(authorSessionR1, new AdapterSessionUsage
        {
            SessionId = authorSessionR1,
            AdapterName = "primary",
            Model = "model-a",
            InputTokens = 1000,
            OutputTokens = 200,
            CachedTokens = 400,
            EstimatedCostUsd = 0.02m,
            Source = "stub"
        });

        // 推进 implement -> 进入 dual_review R1
        WorkflowTaskOperationResult toParallel1 = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = run1.CurrentStepToken!,
            Summary = "实现完成"
        }, CancellationToken.None);
        Assert.True(toParallel1.Succeeded);

        WorkflowRunRecord runParallel1 = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("dual_review", runParallel1.CurrentStepId);
        string revASession1 = runParallel1.SessionSlots["rev_a"].SessionId;
        string revBSession1 = runParallel1.SessionSlots["rev_b"].SessionId;
        Assert.NotEqual(authorSessionR1, revASession1);
        Assert.NotEqual(authorSessionR1, revBSession1);
        Assert.NotEqual(revASession1, revBSession1);
        Assert.True(runParallel1.SessionSlots["rev_a"].IsReviewRole);
        Assert.True(runParallel1.SessionSlots["rev_b"].IsReviewRole);

        // RegisterParallelSessionsInTransaction 绝不覆写既有非空 task.SessionId，同时登记全部并行会话
        TaskItem afterParallel1Task = h.BoardService.GetTaskDetail(task.Id)!.Task;
        Assert.Equal(authorSessionR1, afterParallel1Task.SessionId);
        Assert.Contains(revASession1, afterParallel1Task.SessionIds);
        Assert.Contains(revBSession1, afterParallel1Task.SessionIds);

        // 写 R1 评审报告（NEEDS_CHANGES）并推进两个并行分支 -> gate 失败 -> revise R1
        string storageDir = h.StorageService.GetTaskStorageDir(task.Id, createIfMissing: true);
        Directory.CreateDirectory(Path.Combine(storageDir, "reviews"));
        File.WriteAllText(Path.Combine(storageDir, "reviews", "rev-a-1.md"), "verdict: NEEDS_CHANGES\n- [P1] 需补充边界判断", TestGitHelper.Utf8NoBom);
        File.WriteAllText(Path.Combine(storageDir, "reviews", "rev-b-1.md"), "verdict: NEEDS_CHANGES\n- [P1] 需优化命名", TestGitHelper.Utf8NoBom);

        WorkflowActiveParallelBranch branchA1 = runParallel1.ActiveParallelBranches.Single(b => b.BranchId == "reviewer_a");
        WorkflowActiveParallelBranch branchB1 = runParallel1.ActiveParallelBranches.Single(b => b.BranchId == "reviewer_b");
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = branchA1.StepToken,
            Summary = "R1 A 完成",
            Verdict = "needs_changes",
            ArtifactPath = "reviews/rev-a-1.md"
        }, CancellationToken.None)).Succeeded);
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = branchB1.StepToken,
            Summary = "R1 B 完成",
            Verdict = "needs_changes",
            ArtifactPath = "reviews/rev-b-1.md"
        }, CancellationToken.None)).Succeeded);

        // revise R1 必须跨 Parallel 100% 命中 author 槽复用（TurnCount=2），且增量追发不含 StablePrefix！
        WorkflowRunRecord runRevise1 = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("revise", runRevise1.CurrentStepId);
        Assert.Equal(authorSessionR1, runRevise1.SessionSlots["author"].SessionId);
        Assert.Equal(2, runRevise1.SessionSlots["author"].TurnCount);
        (string sentSid, string sentDelta) = Assert.Single(h.PrimaryAdapter.SentFollowups);
        Assert.Equal(authorSessionR1, sentSid);
        Assert.DoesNotContain("STABLE_PREFIX_MARKER_V1", sentDelta, StringComparison.Ordinal);
        Assert.Contains("revise", sentDelta, StringComparison.Ordinal);

        // 推进 revise R1 -> dual_review R2：reviewer_a / reviewer_b 各自命中角色槽复用（TurnCount=2）且追发不含 StablePrefix！
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = runRevise1.CurrentStepToken!,
            Summary = "R1 修复完成"
        }, CancellationToken.None)).Succeeded);

        WorkflowRunRecord runParallel2 = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("dual_review", runParallel2.CurrentStepId);
        Assert.Equal(revASession1, runParallel2.SessionSlots["rev_a"].SessionId);
        Assert.Equal(revBSession1, runParallel2.SessionSlots["rev_b"].SessionId);
        Assert.Equal(2, runParallel2.SessionSlots["rev_a"].TurnCount);
        Assert.Equal(2, runParallel2.SessionSlots["rev_b"].TurnCount);
        Assert.Equal(3, h.PrimaryAdapter.SentFollowups.Count);
        Assert.All(h.PrimaryAdapter.SentFollowups.Skip(1), f =>
            Assert.DoesNotContain("STABLE_PREFIX_MARKER_V1", f.Prompt, StringComparison.Ordinal));

        // 推进 dual_review R2 -> revise R2：此时 author 槽 TurnCount==2 >= maxSlotReuseTurns(2) -> 必须轮转新会话并采集旧槽用量！
        File.WriteAllText(Path.Combine(storageDir, "reviews", "rev-a-2.md"), "verdict: NEEDS_CHANGES\n- [P1] 仍需调整", TestGitHelper.Utf8NoBom);
        File.WriteAllText(Path.Combine(storageDir, "reviews", "rev-b-2.md"), "verdict: NEEDS_CHANGES\n- [P1] 仍需调整", TestGitHelper.Utf8NoBom);
        WorkflowActiveParallelBranch branchA2 = runParallel2.ActiveParallelBranches.Single(b => b.BranchId == "reviewer_a");
        WorkflowActiveParallelBranch branchB2 = runParallel2.ActiveParallelBranches.Single(b => b.BranchId == "reviewer_b");
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = branchA2.StepToken,
            Summary = "R2 A",
            Verdict = "needs_changes",
            ArtifactPath = "reviews/rev-a-2.md"
        }, CancellationToken.None)).Succeeded);
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = branchB2.StepToken,
            Summary = "R2 B",
            Verdict = "needs_changes",
            ArtifactPath = "reviews/rev-b-2.md"
        }, CancellationToken.None)).Succeeded);

        WorkflowRunRecord runRevise2 = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("revise", runRevise2.CurrentStepId);
        string authorSessionR2 = runRevise2.SessionSlots["author"].SessionId;
        Assert.NotEqual(authorSessionR1, authorSessionR2);
        Assert.Equal(1, runRevise2.SessionSlots["author"].TurnCount);
        // 轮转前采集了旧槽用量
        IReadOnlyList<TaskLedgerEntry> ledger = h.TaskLedgerService.GetTaskLedger(task.Id);
        Assert.Contains(ledger, e => e.SessionId == authorSessionR1 && e.InputTokens == 1000);

        // 变更 HANDOFF_STATE.md 触发 StablePrefixSha256 变化 -> 即使 rev_a/rev_b 的 TurnCount(2) < maxSlotReuseTurns(4) 也自动轮转新会话！
        File.WriteAllText(Path.Combine(h.BoardService.GetTaskDetail(task.Id)!.Task.WorktreePath!, "HANDOFF_STATE.md"), "STABLE_PREFIX_MARKER_V2\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(prefixFilePath, "STABLE_PREFIX_MARKER_V2\n", TestGitHelper.Utf8NoBom);

        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = runRevise2.CurrentStepToken!,
            Summary = "R2 修复完成"
        }, CancellationToken.None)).Succeeded);

        WorkflowRunRecord runParallel3 = h.WorkflowRepo.GetRun(runId)!;
        Assert.NotEqual(revASession1, runParallel3.SessionSlots["rev_a"].SessionId);
        Assert.NotEqual(revBSession1, runParallel3.SessionSlots["rev_b"].SessionId);
        Assert.Equal(1, runParallel3.SessionSlots["rev_a"].TurnCount);
        Assert.Equal(1, runParallel3.SessionSlots["rev_b"].TurnCount);
        // 冷启动新会话必须包含新的完整 StablePrefix
        Assert.Contains("STABLE_PREFIX_MARKER_V2", h.PrimaryAdapter.LaunchedRequests[^1].Prompt, StringComparison.Ordinal);
    }

    // 行为: 追发返回 false 时必须回退发送完整含 StablePrefix 的冷启动 Prompt；并行部分失败绝不取消复用兄弟且未提交事务不递增 TurnCount
    [Fact]
    public async Task ReuseFollowupFailure_FallsBackToFullStablePrefixPrompt_AndParallelPartialFailurePreservesReusedSibling()
    {
        using Pkg2TestHarness h = new(Path.Combine(_tempRoot, "fallback-and-partial"));
        File.WriteAllText(Path.Combine(h.RepoRoot, "HANDOFF_STATE.md"), "FULL_PREFIX_SENTINEL_XYZ\n", TestGitHelper.Utf8NoBom);

        string yaml = """
            schemaVersion: 1
            id: reuse-fallback-and-partial
            name: 追发失败回退完整Prompt与并行部分失败保护
            kind: workflow
            entry: step1
            contextPrefix:
              files:
                - HANDOFF_STATE.md
            steps:
              - id: step1
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                prompt: 第一步
                next: step2
              - id: step2
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                prompt: 第二步
                next: dual_review
              - id: dual_review
                kind: parallel
                joinMode: all
                parallelBranches:
                  - id: reviewer_a
                    workspace: read_only
                    session: reuse
                    sessionKey: rev_a
                    evidenceKind: review
                    prompt: 分支 A
                    outputs:
                      - path: reviews/a-{{step.globalAttempt}}.md
                        required: true
                  - id: reviewer_b
                    workspace: read_only
                    session: reuse
                    sessionKey: rev_b
                    evidenceKind: review
                    prompt: 分支 B
                    outputs:
                      - path: reviews/b-{{step.globalAttempt}}.md
                        required: true
                next: gate
              - id: gate
                kind: verify
                mode: check
                maxIterations: 3
                onPass: deliver
                onFail: revise
                onMaxIterations: $escalate
                checks:
                  - kind: verdict
                    artifactPath: reviews/a-{{steps.dual_review/reviewer_a.globalAttempt}}.md
              - id: revise
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                prompt: 修订
                next: dual_review
              - id: deliver
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("reuse-fallback-and-partial", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "追发失败回退与部分失败保护",
            WorkflowId = "repo:reuse-fallback-and-partial",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        WorkflowRunRecord run1 = h.WorkflowRepo.GetRun(runId)!;
        string s1Session = run1.SessionSlots["author"].SessionId;

        // 让单步追发返回 false -> 必须回退冷启动并携带完整 StablePrefix！
        h.PrimaryAdapter.SendPromptPredicate = (_, _) => false;
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = run1.CurrentStepToken!,
            Summary = "step1 done"
        }, CancellationToken.None)).Succeeded);

        WorkflowRunRecord run2 = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("step2", run2.CurrentStepId);
        Assert.NotEqual(s1Session, run2.SessionSlots["author"].SessionId);
        Assert.Equal(1, run2.SessionSlots["author"].TurnCount);
        Assert.Contains("FULL_PREFIX_SENTINEL_XYZ", h.PrimaryAdapter.LaunchedRequests[^1].Prompt, StringComparison.Ordinal);

        // 恢复追发成功，进入 dual_review R1
        h.PrimaryAdapter.SendPromptPredicate = (_, _) => true;
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = run2.CurrentStepToken!,
            Summary = "step2 done"
        }, CancellationToken.None)).Succeeded);

        WorkflowRunRecord runP1 = h.WorkflowRepo.GetRun(runId)!;
        string revASid = runP1.SessionSlots["rev_a"].SessionId;
        string revBSid = runP1.SessionSlots["rev_b"].SessionId;

        string storageDir = h.StorageService.GetTaskStorageDir(task.Id, createIfMissing: true);
        Directory.CreateDirectory(Path.Combine(storageDir, "reviews"));
        File.WriteAllText(Path.Combine(storageDir, "reviews", "a-1.md"), "verdict: NEEDS_CHANGES\n- [P1] minor", TestGitHelper.Utf8NoBom);
        File.WriteAllText(Path.Combine(storageDir, "reviews", "b-1.md"), "verdict: PASS", TestGitHelper.Utf8NoBom);

        foreach (WorkflowActiveParallelBranch b in runP1.ActiveParallelBranches)
        {
            Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
            {
                StepToken = b.StepToken,
                Summary = "done",
                Verdict = b.BranchId == "reviewer_a" ? "needs_changes" : "pass"
            }, CancellationToken.None)).Succeeded);
        }

        WorkflowRunRecord runRevise = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("revise", runRevise.CurrentStepId);

        // 模拟 R2 并行派发：reviewer_a 命中槽位追发成功；reviewer_b 追发返回 false 且回退冷启动抛出异常
        h.PrimaryAdapter.SendPromptPredicate = (sid, _) => string.Equals(sid, revASid, StringComparison.Ordinal);
        h.PrimaryAdapter.ThrowOnLaunchPredicate = req => req.Prompt.Contains("分支 B", StringComparison.Ordinal);

        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
            {
                StepToken = runRevise.CurrentStepToken!,
                Summary = "revise done"
            }, CancellationToken.None));

        // 关键不变量：reviewer_a 的已有复用槽会话绝不可被误杀取消，且事务未提交时其 TurnCount 仍保持 1！
        Assert.DoesNotContain(revASid, h.PrimaryAdapter.CancelledSessions);
        WorkflowRunRecord afterPartialFail = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal(1, afterPartialFail.SessionSlots["rev_a"].TurnCount);
        Assert.Equal(1, afterPartialFail.SessionSlots["rev_b"].TurnCount);
    }

    // 行为: 全 5 Harness + Generic 具备精准 NoNestedSubagentReviewGuard、不误注入 isolated/self_review、Antigravity 自动冷启、CliHarnessAdapter 未捕获 nativeSessionId 返回 false
    [Fact]
    public async Task FiveHarnesses_NoNestedReviewGuardBoundary_AntigravityColdStart_AndCliStubNoNativeId()
    {
        // 1) 全 5 Harness + Generic 文案完整且对应各自子代理原语
        Assert.Contains("invoke_subagent", HarnessPromptProfile.Antigravity.NoNestedSubagentReviewGuard, StringComparison.Ordinal);
        Assert.Contains("create_agent", HarnessPromptProfile.Paseo.NoNestedSubagentReviewGuard, StringComparison.Ordinal);
        Assert.Contains("Agent/Task", HarnessPromptProfile.ClaudeCode.NoNestedSubagentReviewGuard, StringComparison.Ordinal);
        Assert.Contains("spawn_agent", HarnessPromptProfile.Codex.NoNestedSubagentReviewGuard, StringComparison.Ordinal);
        Assert.Contains("远程宿主子代理", HarnessPromptProfile.RemoteBridge.NoNestedSubagentReviewGuard, StringComparison.Ordinal);
        Assert.Contains("嵌套子代理", HarnessPromptProfile.Generic.NoNestedSubagentReviewGuard, StringComparison.Ordinal);

        // 2) WorkflowPromptComposer 精准边界：独立只读评审步注入，isolated self_review / 只读调研 / session_local 均不注入
        CompiledWorkflowGraph graph = new()
        {
            WorkflowId = "test:guard-boundary",
            Name = "Guard Boundary",
            EntryStepId = "explore",
            Steps =
            [
                new CompiledWorkflowStep { Id = "explore", LocalStepId = "explore", Kind = WorkflowStepKind.Agent, Workspace = WorkflowWorkspaceMode.ReadOnly, Session = WorkflowSessionMode.Reuse, EvidenceKind = WorkflowEvidenceKind.Artifact, Prompt = "explore" },
                new CompiledWorkflowStep { Id = "self_review", LocalStepId = "self_review", Kind = WorkflowStepKind.Agent, Workspace = WorkflowWorkspaceMode.Isolated, Session = WorkflowSessionMode.Reuse, EvidenceKind = WorkflowEvidenceKind.Review, Prompt = "self review" },
                new CompiledWorkflowStep { Id = "indep_review", LocalStepId = "indep_review", Kind = WorkflowStepKind.Agent, Workspace = WorkflowWorkspaceMode.ReadOnly, Session = WorkflowSessionMode.Fresh, EvidenceKind = WorkflowEvidenceKind.Review, Prompt = "indep review" },
                new CompiledWorkflowStep { Id = "slot_review", LocalStepId = "slot_review", Kind = WorkflowStepKind.Agent, Workspace = WorkflowWorkspaceMode.ReadOnly, Session = WorkflowSessionMode.Reuse, SessionKey = "rev_a", EvidenceKind = WorkflowEvidenceKind.Review, Prompt = "slot review" }
            ]
        };
        WorkflowRunRecord taskBoundRun = new() { RunId = "wft_1", CarrierKind = WorkflowCarrierKind.TaskBound, WorkflowId = graph.WorkflowId };
        WorkflowRunRecord sessionLocalRun = new() { RunId = "wfl_1", CarrierKind = WorkflowCarrierKind.SessionLocal, WorkflowId = graph.WorkflowId };
        WorkflowPromptComposeOptions opts = new() { NoNestedSubagentReviewGuard = HarnessPromptProfile.Codex.NoNestedSubagentReviewGuard };

        Assert.DoesNotContain("独立评审会话防嵌套约束", WorkflowPromptComposer.Compose(taskBoundRun, graph, graph.GetStepRequired("explore"), opts).VolatileStepPrompt);
        Assert.DoesNotContain("独立评审会话防嵌套约束", WorkflowPromptComposer.Compose(taskBoundRun, graph, graph.GetStepRequired("self_review"), opts).VolatileStepPrompt);
        Assert.DoesNotContain("独立评审会话防嵌套约束", WorkflowPromptComposer.Compose(sessionLocalRun, graph, graph.GetStepRequired("indep_review"), opts).VolatileStepPrompt);

        ComposedWorkflowStepPrompt indepComposed = WorkflowPromptComposer.Compose(taskBoundRun, graph, graph.GetStepRequired("indep_review"), opts);
        Assert.Contains("独立评审会话防嵌套约束", indepComposed.VolatileStepPrompt);
        Assert.Contains("spawn_agent", indepComposed.VolatileStepPrompt);
        Assert.DoesNotContain("spawn_agent", indepComposed.StablePrefix);

        ComposedWorkflowStepPrompt slotComposed = WorkflowPromptComposer.Compose(taskBoundRun, graph, graph.GetStepRequired("slot_review"), opts);
        Assert.Contains("独立评审会话防嵌套约束", slotComposed.VolatileStepPrompt);

        // 3) Antigravity (SupportsSessionResume = false) 自动安全冷启动，不调用 SendPromptToSessionAsync
        using (Pkg2TestHarness h = new(Path.Combine(_tempRoot, "antigravity-cold"), primarySupportsResume: false, primaryProfile: HarnessPromptProfile.Antigravity))
        {
            string yaml = """
                schemaVersion: 1
                id: ag-cold-reuse
                name: Antigravity 冷启降级
                kind: workflow
                entry: s1
                steps:
                  - id: s1
                    kind: agent
                    workspace: read_only
                    session: reuse
                    sessionKey: analyst
                    prompt: 第一步
                    next: s2
                  - id: s2
                    kind: agent
                    workspace: read_only
                    session: reuse
                    sessionKey: analyst
                    prompt: 第二步
                    next: d1
                  - id: d1
                    kind: deliver
                    mode: complete
                """;
            h.SaveRepoWorkflow("ag-cold-reuse", yaml);
            TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
            {
                Title = "Antigravity 安全冷启",
                WorkflowId = "repo:ag-cold-reuse",
                AdapterName = "primary",
                Model = "pro",
                PublishImmediately = true
            });
            TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
            await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
            string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
            WorkflowRunRecord r1 = h.WorkflowRepo.GetRun(runId)!;
            Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
            {
                StepToken = r1.CurrentStepToken!,
                Summary = "done"
            }, CancellationToken.None)).Succeeded);

            Assert.Empty(h.PrimaryAdapter.SentFollowups);
            Assert.Equal(2, h.PrimaryAdapter.LaunchedRequests.Count);
        }

        // 4) CliHarnessAdapter 通过轻量原子脚本桩（严禁 powershell.exe）验证未捕获 nativeSessionId 时返回 false
        string stubDir = Path.Combine(_tempRoot, "cli-stub");
        string captureFile = Path.Combine(stubDir, "capture.txt");
        string stubExe = TestCliStubHelper.CreateAtomicArgsCaptureScript(stubDir, "fake-codex", captureFile, drainStdin: false);
        CliHarnessProfile cliProfile = new()
        {
            Name = "codex-test",
            Executable = stubExe,
            UseGuidSessionId = false,
            CaptureNativeSessionIdFromOutput = true,
            ArgumentTemplates = ["exec", "{prompt}"],
            ResumeArgumentTemplates = ["exec", "resume", "{sessionId}", "{prompt}"],
            PromptProfile = HarnessPromptProfile.Codex
        };
        using CliHarnessAdapter cliAdapter = new(cliProfile, stubDir);
        AdapterLaunchResult launched = await cliAdapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 888, Title = "CLI Stub" },
            SessionTitle = "[#888] CLI Stub",
            Prompt = "hello",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            RepositoryRoot = stubDir,
            WorktreePath = stubDir
        }, CancellationToken.None);

        await TestCliStubHelper.WaitForCaptureFileAsync(
            captureFile,
            adapter: cliAdapter,
            sessionId: launched.SessionId,
            requiredMarker: null);

        // 脚本未输出 thread_id -> 未捕获 nativeSessionId -> SendPromptToSessionAsync 安全返回 false 触发冷启动
        bool resumed = await cliAdapter.SendPromptToSessionAsync(launched.SessionId, "delta followup", CancellationToken.None);
        Assert.False(resumed);
    }

    // 行为: 全 6 种 VCS×隔离模式支持 since_last_review、3 级降级链、>10KB 自动降级指针、SaveCheckpoint 失败不炸工单、VcsCheckpointStore wf:review:* 8 槽桶保护主检查点
    [Theory]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task AllSixVcsIsolationModes_SinceLastReview_FallbackChain_AndLargeDiffPointer(
        Enum_VcsKind vcsKind,
        Enum_WorkspaceIsolationMode isolationMode)
    {
        string caseDir = Path.Combine(_tempRoot, $"vcs-{vcsKind}-{isolationMode}");
        string repoDir = Path.Combine(caseDir, "repo");
        string dataDir = Path.Combine(caseDir, "data");
        string wtDir = Path.Combine(caseDir, "wt");
        string storageDir = Path.Combine(caseDir, "storage");
        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        Directory.CreateDirectory(storageDir);
        File.WriteAllText(Path.Combine(repoDir, "src", "app.txt"), "line1\nline2\n", TestGitHelper.Utf8NoBom);

        ProcessRunner realRunner = new();
        FakeSvnCliRunner fakeSvn = new();
        if (vcsKind == Enum_VcsKind.Git)
        {
            await TestGitHelper.InitRepoAsync(realRunner, repoDir);
            await TestGitHelper.CommitAllAsync(realRunner, repoDir, "init");
        }

        BoardProjectConfig config = new()
        {
            RepositoryName = $"Vcs-{vcsKind}-{isolationMode}",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            VcsKind = vcsKind,
            WorkspaceIsolationMode = isolationMode
        };

        IVcsWorkspaceProvider provider = vcsKind switch
        {
            Enum_VcsKind.Git => new GitVcsWorkspaceProvider(new GitWorkspaceManager(config, realRunner), config, realRunner),
            Enum_VcsKind.Svn => new SvnWorkspaceProvider(config, fakeSvn),
            _ => new DirectorySnapshotWorkspaceProvider(config)
        };

        try
        {
            TaskItem task = new()
            {
                Id = 500 + (int)vcsKind * 10 + (int)isolationMode,
                Title = $"6-VCS SinceLastReview {vcsKind}/{isolationMode}",
                AllowedScopes = ["src/"]
            };
            VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
            task.WorktreePath = lease.WorkspacePath;
            task.BranchName = lease.BranchName;
            task.BaselineCommitHash = lease.BaselineId;

            BoardChangeNotifier notifier = new();
            SqliteTaskRepository taskRepo = new(config.ResolveDatabasePath());
            taskRepo.Initialize();
            SqliteWorkflowRunRepository wfRepo = new(taskRepo);
            wfRepo.Initialize();
            TaskBoardService boardService = new(taskRepo, config, notifier);
            HarnessAdapterRegistry registry = new([]);
            AdapterPromptProfileResolver profileResolver = new(registry, boardService);
            WorkflowStepPromptBuilder promptBuilder = new(
                boardService,
                wfRepo,
                provider,
                profileResolver,
                (_, a, m) => (a ?? "primary", m ?? "pro", null),
                NullLogger.Instance);

            // R1 改动并保存 RoundStartCheckpoint
            VcsCheckpointInfo roundStartCp = await provider.SaveCheckpointAsync(task, "wf:impl:r1:before", CancellationToken.None);
            File.WriteAllText(Path.Combine(task.WorktreePath, "src", "app.txt"), "line1\nline2-r1\n", TestGitHelper.Utf8NoBom);
            if (vcsKind == Enum_VcsKind.Svn) fakeSvn.DirtyStatuses["src/app.txt"] = 'M';

            WorkflowRunRecord run = new()
            {
                RunId = $"wft_vcs_{task.Id}",
                CurrentRound = 1,
                RoundStartCheckpointId = roundStartCp.CheckpointId,
                StorageDirPath = storageDir
            };

            // 1) R1 首次 since_last_review（尚无 prevReviewCpId）-> 自动降级到 round 并注明降级说明，落盘 review-<scope>-a1.patch
            string? r1Diff = await promptBuilder.TryBuildStepDiffMarkdownAsync(
                task,
                run,
                WorkflowDiffMode.SinceLastReview,
                WorkflowLimits.DefaultDiffMaxBytes,
                persistToPatchFile: true,
                reviewScopeKey: "code_review",
                stepAttempt: 1,
                CancellationToken.None);
            Assert.NotNull(r1Diff);
            Assert.Contains("since_last_review->round", r1Diff!, StringComparison.Ordinal);
            Assert.Contains("降级说明", r1Diff!, StringComparison.Ordinal);
            Assert.Contains("line2-r1", r1Diff!, StringComparison.Ordinal);
            Assert.True(File.Exists(Path.Combine(storageDir, "rounds", "r1", "review-code_review-a1.patch")));

            // 保存 R1 评审检查点，再做 R2 增量修改 -> R2 since_last_review 精准只含 R2 增量
            VcsCheckpointInfo reviewCp1 = await provider.SaveCheckpointAsync(task, "wf:review:code_review:a1", CancellationToken.None);
            run.ReviewCheckpoints["code_review"] = reviewCp1.CheckpointId;

            File.WriteAllText(Path.Combine(task.WorktreePath, "src", "r2_only.txt"), "delta-r2-line\n", TestGitHelper.Utf8NoBom);
            if (vcsKind == Enum_VcsKind.Svn) fakeSvn.DirtyStatuses["src/r2_only.txt"] = 'A';

            string? r2Diff = await promptBuilder.TryBuildStepDiffMarkdownAsync(
                task,
                run,
                WorkflowDiffMode.SinceLastReview,
                WorkflowLimits.DefaultDiffMaxBytes,
                persistToPatchFile: true,
                reviewScopeKey: "code_review",
                stepAttempt: 2,
                CancellationToken.None);
            Assert.NotNull(r2Diff);
            Assert.Contains("Diff 模式：`since_last_review`", r2Diff!, StringComparison.Ordinal);
            Assert.Contains("r2_only.txt", r2Diff!, StringComparison.Ordinal);
            Assert.DoesNotContain("降级说明", r2Diff!, StringComparison.Ordinal);
            Assert.True(File.Exists(Path.Combine(storageDir, "rounds", "r1", "review-code_review-a2.patch")));

            // 2) 模拟旧评审检查点与本轮检查点均失效 -> 3 级降级链落到 cumulative 并注明原因
            run.ReviewCheckpoints["code_review"] = "cp-9999-evicted0";
            run.RoundStartCheckpointId = "cp-8888-evicted0";
            string? degradedDiff = await promptBuilder.TryBuildStepDiffMarkdownAsync(
                task,
                run,
                WorkflowDiffMode.SinceLastReview,
                WorkflowLimits.DefaultDiffMaxBytes,
                persistToPatchFile: true,
                reviewScopeKey: "code_review",
                stepAttempt: 3,
                CancellationToken.None);
            Assert.NotNull(degradedDiff);
            Assert.Contains("since_last_review->cumulative", degradedDiff!, StringComparison.Ordinal);
            Assert.Contains("降级说明", degradedDiff!, StringComparison.Ordinal);

            // 3) >20KB 多文件 Diff 在传入 DefaultDiffMaxBytes(16KB) 且 persistToPatchFile=true 时：
            //    - 内联仍按 10KB 上限走指针模式（不含 ```diff），保留文件级清单与 .patch 路径指针；
            //    - 落盘 .patch 按 512KB 上限采集，完整保留全部多文件变更（不被 16KB 截断）。
            string largeChunkA = string.Join('\n', Enumerable.Range(1, 220).Select(i => $"large-a-line-{i:D4}-abcdefghijklmnopqrstuvwxyz0123456789")) + "\n";
            string largeChunkB = string.Join('\n', Enumerable.Range(1, 220).Select(i => $"large-b-line-{i:D4}-zyxwvutsrqponmlkjihgfedcba9876543210")) + "\n";
            string tailFileContent = "tail-file-header\ntail-file-unique-marker-after-20kb\n";
            File.WriteAllText(Path.Combine(task.WorktreePath, "src", "large_a.txt"), largeChunkA, TestGitHelper.Utf8NoBom);
            File.WriteAllText(Path.Combine(task.WorktreePath, "src", "large_b.txt"), largeChunkB, TestGitHelper.Utf8NoBom);
            File.WriteAllText(Path.Combine(task.WorktreePath, "src", "large_z_tail.txt"), tailFileContent, TestGitHelper.Utf8NoBom);
            if (vcsKind == Enum_VcsKind.Svn)
            {
                fakeSvn.DirtyStatuses["src/large_a.txt"] = 'A';
                fakeSvn.DirtyStatuses["src/large_b.txt"] = 'A';
                fakeSvn.DirtyStatuses["src/large_z_tail.txt"] = 'A';
            }

            string? largeDiffMd = await promptBuilder.TryBuildStepDiffMarkdownAsync(
                task,
                run,
                WorkflowDiffMode.Cumulative,
                WorkflowLimits.DefaultDiffMaxBytes,
                persistToPatchFile: true,
                reviewScopeKey: "code_review",
                stepAttempt: 4,
                CancellationToken.None);
            Assert.NotNull(largeDiffMd);
            Assert.DoesNotContain("```diff", largeDiffMd!, StringComparison.Ordinal);
            Assert.Contains("src/large_a.txt", largeDiffMd!, StringComparison.Ordinal);
            Assert.Contains("src/large_z_tail.txt", largeDiffMd!, StringComparison.Ordinal);
            Assert.Contains("review-code_review-a4.patch", largeDiffMd!, StringComparison.Ordinal);
            Assert.DoesNotContain("截断警告", largeDiffMd!, StringComparison.Ordinal);

            string patchFullPath = Path.Combine(storageDir, "rounds", "r1", "review-code_review-a4.patch");
            Assert.True(File.Exists(patchFullPath));
            string persistedPatch = File.ReadAllText(patchFullPath, TestGitHelper.Utf8NoBom);
            Assert.True(
                Encoding.UTF8.GetByteCount(persistedPatch) > 20 * 1024,
                $"预期落盘 .patch > 20KB（不被 16KB 截断），实际仅 {Encoding.UTF8.GetByteCount(persistedPatch)} 字节。");
            Assert.Contains("large-a-line-0001", persistedPatch, StringComparison.Ordinal);
            Assert.Contains("tail-file-unique-marker-after-20kb", persistedPatch, StringComparison.Ordinal);
            Assert.DoesNotContain("... (diff truncated)", persistedPatch, StringComparison.Ordinal);

            await provider.ReleaseIsolationAsync(task, deleteBranch: false, CancellationToken.None);
        }
        finally
        {
            if (provider is IDisposable disp)
            {
                disp.Dispose();
            }
        }
    }

    // 行为: 当落盘补丁仍触发 Truncated=true（如超 512KB 上限）时，元信息与提示正文须明确标示截断警告并指引审阅者使用只读命令按文件核查
    [Fact]
    public async Task StepDiff_WhenPersistedPatchStillTruncated_EmitsExplicitTruncationWarningInMetadataAndNotice()
    {
        string caseRoot = Path.Combine(_tempRoot, "diff-truncated-warn");
        string repoRoot = Path.Combine(caseRoot, "repo");
        string dataDir = Path.Combine(caseRoot, "data");
        string wtDir = Path.Combine(caseRoot, "wt");
        string storageDir = Path.Combine(caseRoot, "storage");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(wtDir);
        Directory.CreateDirectory(storageDir);

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-trunc",
            RepositoryName = "repo-trunc",
            RepositoryRoot = repoRoot,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir
        };
        BoardChangeNotifier notifier = new();
        SqliteTaskRepository taskRepo = new(cfg.ResolveDatabasePath());
        taskRepo.Initialize();
        SqliteWorkflowRunRepository wfRepo = new(taskRepo);
        wfRepo.Initialize();
        TaskBoardService board = new(taskRepo, cfg, notifier);

        int observedFetchMaxBytes = 0;
        string oversampledPatch = new string('+', 12 * 1024) + "\n... (diff truncated)";
        StubVcsProvider vcsStub = new(repoRoot, wtDir)
        {
            DiffOverride = maxBytes =>
            {
                observedFetchMaxBytes = maxBytes;
                return new VcsCheckpointDiffResult
                {
                    Mode = "cumulative",
                    BaselineId = "base-01",
                    Files =
                    [
                        new VcsCheckpointFileLineChange { RelativePath = "src/huge_1.cs", ChangeKind = VcsFileChangeKind.Modified, AddedLines = 6000 },
                        new VcsCheckpointFileLineChange { RelativePath = "src/huge_2.cs", ChangeKind = VcsFileChangeKind.Added, AddedLines = 4000 }
                    ],
                    TotalAddedLines = 10000,
                    TotalRemovedLines = 0,
                    UnifiedDiff = oversampledPatch,
                    Truncated = true,
                    MaxBytes = maxBytes
                };
            }
        };

        AdapterPromptProfileResolver profileResolver = new(new HarnessAdapterRegistry([]), board);
        WorkflowStepPromptBuilder promptBuilder = new(
            board,
            wfRepo,
            vcsStub,
            profileResolver,
            (_, a, m) => (a ?? "primary", m ?? "pro", null),
            NullLogger.Instance);

        TaskItem task = new() { Id = 88, Title = "超大补丁截断告警", WorktreePath = repoRoot };
        WorkflowRunRecord run = new()
        {
            RunId = "wft_trunc_warn",
            CurrentRound = 1,
            StorageDirPath = storageDir
        };

        string? md = await promptBuilder.TryBuildStepDiffMarkdownAsync(
            task,
            run,
            WorkflowDiffMode.Cumulative,
            WorkflowLimits.DefaultDiffMaxBytes,
            persistToPatchFile: true,
            reviewScopeKey: "code_review",
            stepAttempt: 1,
            CancellationToken.None);

        Assert.Equal(BoardCoreConsts.DEFAULT_STEP_DIFF_PATCH_MAX_BYTES, observedFetchMaxBytes);
        Assert.NotNull(md);
        Assert.DoesNotContain("```diff", md!, StringComparison.Ordinal);
        Assert.Contains("截断警告", md!, StringComparison.Ordinal);
        Assert.Contains("Truncated=true", md!, StringComparison.Ordinal);
        Assert.Contains(BoardCoreConsts.DEFAULT_STEP_DIFF_PATCH_MAX_BYTES.ToString(), md!, StringComparison.Ordinal);
        Assert.Contains("只读命令按文件核查剩余变更", md!, StringComparison.Ordinal);
    }

    // 行为: VcsCheckpointStore 的 wf:review:* 8 槽独立限流保护主回滚检查点不被挤出；且 SaveCheckpointAsync 失败绝不炸毁工作流派发
    [Fact]
    public async Task VcsCheckpointStore_ReviewBucketProtectsPrimaryCheckpoints_AndSaveFailureDoesNotCrashDispatch()
    {
        // 1) VcsCheckpointStore 桶隔离：保存 2 个主检查点 + 12 个 wf:review:*（maxCheckpoints=10, maxReviewCheckpoints=8）
        string storeDir = Path.Combine(_tempRoot, "cp-bucket");
        string repoDir = Path.Combine(storeDir, "repo");
        string dataDir = Path.Combine(storeDir, "data");
        Directory.CreateDirectory(repoDir);
        string sampleFile = Path.Combine(repoDir, "a.txt");
        File.WriteAllText(sampleFile, "v0\n", TestGitHelper.Utf8NoBom);

        BoardProjectConfig cfg = new()
        {
            RepositoryName = "BucketRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Directory
        };
        VcsCheckpointStore store = new(cfg, Enum_VcsKind.Directory, maxCheckpoints: 10, maxReviewCheckpoints: 8);

        Dictionary<string, VcsCheckpointStore.CheckpointCaptureFile> MakeDelta(string content)
        {
            File.WriteAllText(sampleFile, content, TestGitHelper.Utf8NoBom);
            return new(StringComparer.OrdinalIgnoreCase)
            {
                ["a.txt"] = new("a.txt", VcsFileChangeKind.Modified, sampleFile, content.Length, DateTime.UtcNow.Ticks, null)
            };
        }

        VcsCheckpointInfo primary1 = await store.SaveAsync(77, "wf:impl:r1:before", Enum_WorkspaceIsolationMode.Isolated, "b0", null, MakeDelta("p1"), CancellationToken.None);
        VcsCheckpointInfo primary2 = await store.SaveAsync(77, "manual:anchor", Enum_WorkspaceIsolationMode.Isolated, "b0", null, MakeDelta("p2"), CancellationToken.None);

        for (int i = 1; i <= 12; i++)
        {
            await store.SaveAsync(77, $"wf:review:code:a{i}", Enum_WorkspaceIsolationMode.Isolated, "b0", null, MakeDelta($"r{i}"), CancellationToken.None);
        }

        IReadOnlyList<VcsCheckpointInfo> remaining = await store.ListAsync(77, CancellationToken.None);
        Assert.True(remaining.Count <= 10);
        Assert.Contains(remaining, c => c.CheckpointId == primary1.CheckpointId);
        Assert.Contains(remaining, c => c.CheckpointId == primary2.CheckpointId);
        Assert.Equal(8, remaining.Count(c => c.Label is not null && c.Label.StartsWith("wf:review:", StringComparison.Ordinal)));

        // 2) WorkflowCoordinator：SaveCheckpointAsync 抛异常时记录警告并安全继续派发，绝不炸毁工单
        using Pkg2TestHarness h = new(Path.Combine(_tempRoot, "save-cp-fail"));
        h.VcsProvider.ThrowOnReviewCheckpointSave = true;

        string yaml = """
            schemaVersion: 1
            id: save-cp-fail-resilience
            name: 评审存点异常兜底
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                session: reuse
                prompt: 实现
                next: rev
              - id: rev
                kind: agent
                workspace: read_only
                session: fresh
                evidenceKind: review
                includeDiff: since_last_review
                prompt: 评审
                next: d1
              - id: d1
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("save-cp-fail-resilience", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "评审存点异常不炸工单",
            WorkflowId = "repo:save-cp-fail-resilience",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        WorkflowRunRecord r1 = h.WorkflowRepo.GetRun(runId)!;

        WorkflowTaskOperationResult adv = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = r1.CurrentStepToken!,
            Summary = "impl ok"
        }, CancellationToken.None);
        Assert.True(adv.Succeeded);
        Assert.Equal("rev", adv.Run!.CurrentStepId);
        Assert.Equal(WorkflowRunStatus.Running, adv.Run.Status);
        Assert.Empty(adv.Run.ReviewCheckpoints);
    }

    // 行为: 只读评审步绝不吞作者未读消息、作者步派发成功精准标已读；终轮 [P0] 硬收敛精准区分放行/拦截；skipPassedBranches 结转分支重建 SessionId 不报 REVIEWER_SESSION_MISSING
    [Fact]
    public async Task ReadOnlyReviewDoesNotSwallowUnreadMessages_TerminalP0Convergence_AndCarriedForwardBranchSession()
    {
        // 1) 未读消息防吞：只读评审步不标已读，作者步派发成功后标已读
        using (Pkg2TestHarness h = new(Path.Combine(_tempRoot, "unread-messages")))
        {
            string yaml = """
                schemaVersion: 1
                id: unread-guard-flow
                name: 未读消息防吞测试
                kind: workflow
                entry: rev
                steps:
                  - id: rev
                    kind: agent
                    workspace: read_only
                    session: fresh
                    evidenceKind: review
                    prompt: 只读初审
                    next: author_step
                  - id: author_step
                    kind: agent
                    workspace: isolated
                    session: reuse
                    sessionKey: author
                    evidenceKind: code
                    prompt: 作者实现
                    next: d1
                  - id: d1
                    kind: deliver
                    mode: complete
                """;
            h.SaveRepoWorkflow("unread-guard-flow", yaml);

            TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
            {
                Title = "防吞未读消息",
                WorkflowId = "repo:unread-guard-flow",
                AdapterName = "primary",
                Model = "model-a",
                PublishImmediately = true
            });
            TaskMessage msg = h.MessageService.SendMessage(task.Id, new SendTaskMessageRequest
            {
                SenderRole = Enum_MessageSenderRole.User,
                Kind = Enum_MessageKind.Instruction,
                Content = "请作者务必保留旧 API 签名"
            });

            TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
            await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

            // 只读评审步派发后，消息必须仍为未读！
            IReadOnlyList<TaskMessage> unreadAfterReview = h.MessageService.GetMessages(task.Id, unreadOnly: true);
            Assert.Contains(unreadAfterReview, m => m.Id == msg.Id);

            // 推进至非只读作者步 -> 作者步派发成功后消息被消费标为已读！
            string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
            WorkflowRunRecord r1 = h.WorkflowRepo.GetRun(runId)!;
            Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
            {
                StepToken = r1.CurrentStepToken!,
                Summary = "初审完成"
            }, CancellationToken.None)).Succeeded);

            IReadOnlyList<TaskMessage> unreadAfterAuthor = h.MessageService.GetMessages(task.Id, unreadOnly: true);
            Assert.Empty(unreadAfterAuthor);
        }

        // 2) 终轮 [P0] 硬收敛放行（非 [P0] 降级 [Nit] -> pass_converged_no_p0 沿 OnPass）vs 含 [P0] / BLOCKED / 硬约束失败拦截升级
        await AssertTerminalConvergenceBehaviorAsync(
            caseName: "p0-converge-pass",
            r2ReportContent: "verdict: NEEDS_CHANGES\np0Findings: 0\n- [P1] 建议抽取公共方法\n- [Nit] 变量名可更直观",
            expectedFinalStatus: WorkflowRunStatus.Completed,
            expectedGateVerdict: "pass_converged_no_p0");

        await AssertTerminalConvergenceBehaviorAsync(
            caseName: "p0-converge-block-p0",
            r2ReportContent: "verdict: NEEDS_CHANGES\np0Findings: 0\n- **[P0]** 存在空指针崩溃风险",
            expectedFinalStatus: WorkflowRunStatus.Escalated,
            expectedGateVerdict: "fail");

        await AssertTerminalConvergenceBehaviorAsync(
            caseName: "p0-converge-block-unclassified",
            r2ReportContent: "verdict: NEEDS_CHANGES\nblockingFindings: 1\n这里有一段没有严重度标签的散文阻塞意见。",
            expectedFinalStatus: WorkflowRunStatus.Escalated,
            expectedGateVerdict: "fail");

        // 3) skipPassedBranches=true：R1 reviewer_a PASS + reviewer_b NEEDS_CHANGES -> R2 仅跑 reviewer_b，
        //    VerifyStepExecutor 依据 CarriedForwardInParallelAttempt 重建结转集合及 reviewer_a.SessionId，不触发 REVIEWER_SESSION_MISSING！
        using (Pkg2TestHarness h = new(Path.Combine(_tempRoot, "carry-forward-session")))
        {
            string yaml = """
                schemaVersion: 1
                id: carry-forward-test
                name: 结转分支SessionId恢复测试
                kind: workflow
                entry: impl
                steps:
                  - id: impl
                    kind: agent
                    workspace: isolated
                    session: reuse
                    sessionKey: author
                    evidenceKind: code
                    prompt: 实现
                    next: dual_review
                  - id: dual_review
                    kind: parallel
                    joinMode: all
                    skipPassedBranches: true
                    parallelBranches:
                      - id: reviewer_a
                        workspace: read_only
                        session: reuse
                        sessionKey: rev_a
                        evidenceKind: review
                        prompt: 评审 A
                        outputs:
                          - path: reviews/a-{{step.globalAttempt}}.md
                            required: true
                      - id: reviewer_b
                        workspace: read_only
                        session: reuse
                        sessionKey: rev_b
                        evidenceKind: review
                        prompt: 评审 B
                        outputs:
                          - path: reviews/b-{{step.globalAttempt}}.md
                            required: true
                    next: gate
                  - id: gate
                    kind: verify
                    mode: check
                    maxIterations: 3
                    onPass: deliver
                    onFail: revise
                    onMaxIterations: $escalate
                    checks:
                      - kind: reviewer_independent
                        stepIds:
                          - dual_review/reviewer_a
                          - dual_review/reviewer_b
                        requireDistinctReviewers: true
                        requireCandidateMatch: true
                      - kind: verdict
                        artifactPath: reviews/a-{{steps.dual_review/reviewer_a.globalAttempt}}.md
                      - kind: verdict
                        artifactPath: reviews/b-{{steps.dual_review/reviewer_b.globalAttempt}}.md
                  - id: revise
                    kind: agent
                    workspace: isolated
                    session: reuse
                    sessionKey: author
                    evidenceKind: code
                    prompt: 修订
                    next: dual_review
                  - id: deliver
                    kind: deliver
                    mode: complete
                """;
            h.SaveRepoWorkflow("carry-forward-test", yaml);

            TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
            {
                Title = "结转分支 SessionId 重建测试",
                WorkflowId = "repo:carry-forward-test",
                AdapterName = "primary",
                Model = "model-a",
                PublishImmediately = true
            });

            TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
            await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
            string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
            WorkflowRunRecord rImpl = h.WorkflowRepo.GetRun(runId)!;
            h.VcsProvider.CandidateFingerprint = "fp-r1";

            Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
            {
                StepToken = rImpl.CurrentStepToken!,
                Summary = "impl r1"
            }, CancellationToken.None)).Succeeded);

            WorkflowRunRecord rP1 = h.WorkflowRepo.GetRun(runId)!;
            string storageDir = h.StorageService.GetTaskStorageDir(task.Id, createIfMissing: true);
            Directory.CreateDirectory(Path.Combine(storageDir, "reviews"));
            File.WriteAllText(Path.Combine(storageDir, "reviews", "a-1.md"), "verdict: PASS", TestGitHelper.Utf8NoBom);
            File.WriteAllText(Path.Combine(storageDir, "reviews", "b-1.md"), "verdict: NEEDS_CHANGES\n- [P1] fix b", TestGitHelper.Utf8NoBom);

            WorkflowActiveParallelBranch bA1 = rP1.ActiveParallelBranches.Single(b => b.BranchId == "reviewer_a");
            WorkflowActiveParallelBranch bB1 = rP1.ActiveParallelBranches.Single(b => b.BranchId == "reviewer_b");
            string revASessionR1 = bA1.SessionId!;

            Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
            {
                StepToken = bA1.StepToken,
                Summary = "A pass",
                Verdict = "pass",
                ArtifactPath = "reviews/a-1.md",
                CandidateFingerprint = "fp-r1"
            }, CancellationToken.None)).Succeeded);
            Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
            {
                StepToken = bB1.StepToken,
                Summary = "B fail",
                Verdict = "needs_changes",
                ArtifactPath = "reviews/b-1.md",
                CandidateFingerprint = "fp-r1"
            }, CancellationToken.None)).Succeeded);

            // gate 评估后已持久化 ReviewBranchStates（reviewer_a Passed=true 且含 SessionId）
            WorkflowRunRecord rRevise = h.WorkflowRepo.GetRun(runId)!;
            Assert.Equal("revise", rRevise.CurrentStepId);
            Assert.True(rRevise.ReviewBranchStates["dual_review/reviewer_a"].Passed);
            Assert.Equal(revASessionR1, rRevise.ReviewBranchStates["dual_review/reviewer_a"].SessionId);
            Assert.False(rRevise.ReviewBranchStates["dual_review/reviewer_b"].Passed);

            // R2 指纹更新为 fp-r2：推进 revise -> dual_review R2 仅派发 reviewer_b，reviewer_a 被结转
            h.VcsProvider.CandidateFingerprint = "fp-r2";
            Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
            {
                StepToken = rRevise.CurrentStepToken!,
                Summary = "revise r2"
            }, CancellationToken.None)).Succeeded);

            WorkflowRunRecord rP2 = h.WorkflowRepo.GetRun(runId)!;
            Assert.Single(rP2.ActiveParallelBranches);
            Assert.Equal("reviewer_b", rP2.ActiveParallelBranches[0].BranchId);
            Assert.Equal(2, rP2.ReviewBranchStates["dual_review/reviewer_a"].CarriedForwardInParallelAttempt);

            File.WriteAllText(Path.Combine(storageDir, "reviews", "b-2.md"), "verdict: PASS", TestGitHelper.Utf8NoBom);
            WorkflowTaskOperationResult finalRes = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
            {
                StepToken = rP2.ActiveParallelBranches[0].StepToken,
                Summary = "B pass r2",
                Verdict = "pass",
                ArtifactPath = "reviews/b-2.md",
                CandidateFingerprint = "fp-r2"
            }, CancellationToken.None);
            Assert.True(finalRes.Succeeded);
            Assert.Equal(WorkflowRunStatus.Completed, h.WorkflowRepo.GetRun(runId)!.Status);
        }
    }

    private async Task AssertTerminalConvergenceBehaviorAsync(
        string caseName,
        string r2ReportContent,
        WorkflowRunStatus expectedFinalStatus,
        string expectedGateVerdict)
    {
        using Pkg2TestHarness h = new(Path.Combine(_tempRoot, caseName));
        string yaml = """
            schemaVersion: 1
            id: p0-converge-test
            name: 终轮 P0 硬收敛测试
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                evidenceKind: code
                prompt: 实现
                next: rev
              - id: rev
                kind: agent
                workspace: read_only
                session: reuse
                sessionKey: reviewer
                evidenceKind: review
                prompt: 评审
                outputs:
                  - path: reviews/rev-{{step.globalAttempt}}.md
                    required: true
                next: gate
              - id: gate
                kind: verify
                mode: check
                maxIterations: 2
                autoConvergeAtMaxIterations: true
                onPass: deliver
                onFail: revise
                onMaxIterations: $escalate
                checks:
                  - kind: reviewer_independent
                    stepIds:
                      - rev
                    requireCandidateMatch: false
                  - kind: verdict
                    artifactPath: reviews/rev-{{steps.rev.globalAttempt}}.md
              - id: revise
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                evidenceKind: code
                prompt: 修订
                next: rev
              - id: deliver
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("p0-converge-test", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = caseName,
            WorkflowId = "repo:p0-converge-test",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        string storageDir = h.StorageService.GetTaskStorageDir(task.Id, createIfMissing: true);
        Directory.CreateDirectory(Path.Combine(storageDir, "reviews"));

        // impl -> rev R1
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = h.WorkflowRepo.GetRun(runId)!.CurrentStepToken!,
            Summary = "impl"
        }, CancellationToken.None)).Succeeded);

        // rev R1 写 NEEDS_CHANGES -> gate R1 失败（非终轮 1/2）-> revise
        File.WriteAllText(Path.Combine(storageDir, "reviews", "rev-1.md"), "verdict: NEEDS_CHANGES\n- [P1] first round", TestGitHelper.Utf8NoBom);
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = h.WorkflowRepo.GetRun(runId)!.CurrentStepToken!,
            Summary = "rev1",
            Verdict = "needs_changes",
            ArtifactPath = "reviews/rev-1.md"
        }, CancellationToken.None)).Succeeded);
        Assert.Equal("revise", h.WorkflowRepo.GetRun(runId)!.CurrentStepId);

        // revise -> rev R2
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = h.WorkflowRepo.GetRun(runId)!.CurrentStepToken!,
            Summary = "revise1"
        }, CancellationToken.None)).Succeeded);

        // rev R2 写测试报告 -> gate R2（终轮 2/2）触发收敛评估
        File.WriteAllText(Path.Combine(storageDir, "reviews", "rev-2.md"), r2ReportContent, TestGitHelper.Utf8NoBom);
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = h.WorkflowRepo.GetRun(runId)!.CurrentStepToken!,
            Summary = "rev2",
            Verdict = "needs_changes",
            ArtifactPath = "reviews/rev-2.md"
        }, CancellationToken.None)).Succeeded);

        WorkflowRunRecord finalRun = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal(expectedFinalStatus, finalRun.Status);
        WorkflowStepExecutionRecord? lastGate = h.WorkflowRepo.GetStepExecutions(runId).LastOrDefault(e => e.StepId == "gate");
        Assert.NotNull(lastGate);
        Assert.Equal(expectedGateVerdict, lastGate!.Verdict);
    }

    // 行为: 环路中只读步骤与可写步骤误共用 sessionKey: author 时，只读步自动隔离至 author::readonly 伴生槽而不覆写作者槽；作者、只读上传与独立复审三槽跨轮均 100% 复用，且支持 Git 隔离与 Directory InPlaceBackup 两种 VCS 模式
    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task ReadOnlyStepSharingAuthorSlot_UsesCompanionSlotWithoutClobberingAuthor_AndReusesAllThreeRoles(bool useDirectoryInPlace)
    {
        using Pkg2TestHarness h = new(Path.Combine(_tempRoot, $"companion-slot-{(useDirectoryInPlace ? "dir" : "git")}"), useDirectoryInPlace: useDirectoryInPlace);
        const string yaml = """
            schemaVersion: 1
            id: visual-pingpong-guard
            name: 只读伴生槽防乒乓与独立复审复用测试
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
                prompt: 初次实现视觉资产
                next: upload_proof
              - id: upload_proof
                kind: agent
                workspace: read_only
                session: reuse
                sessionKey: author
                evidenceKind: artifact
                prompt: 只读上传取证图板
                next: blind_review
              - id: blind_review
                kind: agent
                workspace: read_only
                session: reuse
                sessionKey: visual_reviewer
                evidenceKind: review
                governanceBridge: record_review
                prompt: 独立多模态复审（R{{step.globalAttempt}}）
                outputs:
                  - path: reviews/visual-r{{step.globalAttempt}}.md
                    required: true
                next: verdict_gate
              - id: verdict_gate
                kind: verify
                mode: check
                maxIterations: 3
                onPass: deliver
                onFail: fix_defects
                onMaxIterations: $escalate
                checks:
                  - kind: verdict
                    artifactPath: reviews/visual-r{{steps.blind_review.globalAttempt}}.md
                    verdictField: Verdict
                    passValues: [PASS]
                    failValues: [FAIL, NEEDS_CHANGES, BLOCKED]
                    maxBlockingFindings: 0
              - id: fix_defects
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                evidenceKind: code
                prompt: 精修视觉缺陷
                next: upload_proof
              - id: deliver
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("visual-pingpong-guard", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "只读伴生槽与复审复用验证",
            WorkflowId = "repo:visual-pingpong-guard",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;

        // 1) impl 落位 author (Isolated)
        WorkflowRunRecord runImpl = h.WorkflowRepo.GetRun(runId)!;
        string authorSid = runImpl.SessionSlots["author"].SessionId;
        Assert.Equal(WorkflowWorkspaceMode.Isolated, runImpl.SessionSlots["author"].WorkspaceMode);
        Assert.Equal(1, runImpl.SessionSlots["author"].TurnCount);

        // 2) impl -> upload_proof (ReadOnly + sessionKey: author)：不得覆写 author，应自动隔离到 author::readonly
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = runImpl.CurrentStepToken!,
            Summary = "impl done"
        }, CancellationToken.None)).Succeeded);

        WorkflowRunRecord runUpload1 = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("upload_proof", runUpload1.CurrentStepId);
        Assert.Equal(authorSid, runUpload1.SessionSlots["author"].SessionId);
        Assert.Equal(WorkflowWorkspaceMode.Isolated, runUpload1.SessionSlots["author"].WorkspaceMode);
        Assert.True(runUpload1.SessionSlots.ContainsKey("author::readonly"));
        string uploaderSid = runUpload1.SessionSlots["author::readonly"].SessionId;
        Assert.NotEqual(authorSid, uploaderSid);
        Assert.Equal(WorkflowWorkspaceMode.ReadOnly, runUpload1.SessionSlots["author::readonly"].WorkspaceMode);

        // 3) upload_proof -> blind_review (R1)
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = runUpload1.CurrentStepToken!,
            Summary = "upload r1 done"
        }, CancellationToken.None)).Succeeded);

        WorkflowRunRecord runRev1 = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("blind_review", runRev1.CurrentStepId);
        string reviewerSid = runRev1.SessionSlots["visual_reviewer"].SessionId;
        Assert.NotEqual(authorSid, reviewerSid);
        Assert.NotEqual(uploaderSid, reviewerSid);
        Assert.True(runRev1.SessionSlots["visual_reviewer"].IsReviewRole);

        // 4) blind_review R1 判 FAIL -> verdict_gate -> fix_defects（必须复用 impl 的 authorSid，且刷新 SessionTitle）
        string storageDir = h.StorageService.GetTaskStorageDir(task.Id, createIfMissing: true);
        Directory.CreateDirectory(Path.Combine(storageDir, "reviews"));
        File.WriteAllText(Path.Combine(storageDir, "reviews", "visual-r1.md"), "Verdict: FAIL\nblockingFindings: 1\np0Findings: 0\n- [P1] fix rim", TestGitHelper.Utf8NoBom);
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = runRev1.CurrentStepToken!,
            Summary = "r1 fail",
            Verdict = "FAIL",
            ArtifactPath = "reviews/visual-r1.md"
        }, CancellationToken.None)).Succeeded);

        WorkflowRunRecord runFix1 = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("fix_defects", runFix1.CurrentStepId);
        Assert.Equal(authorSid, runFix1.SessionSlots["author"].SessionId);
        Assert.Equal(2, runFix1.SessionSlots["author"].TurnCount);
        TaskItem taskDuringFix = h.BoardService.GetTaskDetail(task.Id)!.Task;
        Assert.Equal(authorSid, taskDuringFix.SessionId);
        Assert.Contains("[Flow:fix_defects]", taskDuringFix.SessionTitle ?? string.Empty, StringComparison.Ordinal);

        // 5) fix_defects -> upload_proof R2（必须复用 author::readonly 的 uploaderSid）
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = runFix1.CurrentStepToken!,
            Summary = "fix r1 done"
        }, CancellationToken.None)).Succeeded);

        WorkflowRunRecord runUpload2 = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("upload_proof", runUpload2.CurrentStepId);
        Assert.Equal(uploaderSid, runUpload2.SessionSlots["author::readonly"].SessionId);
        Assert.Equal(2, runUpload2.SessionSlots["author::readonly"].TurnCount);
        Assert.Equal(authorSid, runUpload2.SessionSlots["author"].SessionId);

        // 6) upload_proof R2 -> blind_review R2（必须复用 R1 的 reviewerSid）
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = runUpload2.CurrentStepToken!,
            Summary = "upload r2 done"
        }, CancellationToken.None)).Succeeded);

        WorkflowRunRecord runRev2 = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("blind_review", runRev2.CurrentStepId);
        Assert.Equal(reviewerSid, runRev2.SessionSlots["visual_reviewer"].SessionId);
        Assert.Equal(2, runRev2.SessionSlots["visual_reviewer"].TurnCount);
        Assert.Equal(3, h.PrimaryAdapter.LaunchedRequests.Count); // 仅冷启 3 个角色会话（author / author::readonly / visual_reviewer）

        // 验证事件轨迹清晰记录了伴生槽隔离事件
        IReadOnlyList<TaskEvent> events = h.BoardService.GetTaskDetail(task.Id)!.Events;
        Assert.Contains(events, e => e.Detail is not null && e.Detail.Contains("CompanionSlot=true", StringComparison.Ordinal));
        Assert.Contains(events, e => e.Message.Contains("author::readonly", StringComparison.Ordinal));
    }

    // 行为: 槽位未复用（如追发失败 send_prompt_failed 或轮次达上限 turn_limit_reached）时，必须在 TaskEvents 记录明确 RejectionReason 便于排查
    [Fact]
    public async Task SlotReuseFallbackAndTurnRotation_EmitStructuredRejectionReasonEvent()
    {
        using Pkg2TestHarness h = new(Path.Combine(_tempRoot, "slot-miss-diag"));
        const string yaml = """
            schemaVersion: 1
            id: slot-miss-diag
            name: 槽位未命中诊断事件测试
            kind: workflow
            entry: s1
            maxTotalSteps: 10
            steps:
              - id: s1
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                maxSlotReuseTurns: 2
                prompt: 步骤 1
                next: s2
              - id: s2
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                maxSlotReuseTurns: 2
                prompt: 步骤 2
                next: s3
              - id: s3
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                maxSlotReuseTurns: 2
                prompt: 步骤 3
                next: deliver
              - id: deliver
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("slot-miss-diag", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "槽位诊断可观测性",
            WorkflowId = "repo:slot-miss-diag",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;

        // s1 -> s2：正常复用（Turn 2/2）
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = h.WorkflowRepo.GetRun(runId)!.CurrentStepToken!,
            Summary = "s1 done"
        }, CancellationToken.None)).Succeeded);

        // s2 -> s3：达到 maxSlotReuseTurns=2 -> 触发 turn_limit_reached 轮转并落库诊断事件
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = h.WorkflowRepo.GetRun(runId)!.CurrentStepToken!,
            Summary = "s2 done"
        }, CancellationToken.None)).Succeeded);

        IReadOnlyList<TaskEvent> events = h.BoardService.GetTaskDetail(task.Id)!.Events;
        Assert.Contains(events, e =>
            e.Detail is not null
            && e.Detail.Contains("RejectionReason=turn_limit_reached", StringComparison.Ordinal));
    }

    // 行为: WorkflowValidator 静态检测环路内 read_only 与 isolated 共用 sessionKey 发出 SESSION_SLOT_WORKSPACE_MODE_PINGPONG 告警；单向 read_only->isolated 或独立 sessionKey 不误报
    [Fact]
    public void WorkflowValidator_DetectsIntraRoundSessionSlotWorkspacePingPong_WithoutFalsePositives()
    {
        string baseDir = Path.Combine(_tempRoot, "pingpong-validator");
        string repoRoot = Path.Combine(baseDir, "repo");
        string globalRoot = Path.Combine(baseDir, "global");
        Directory.CreateDirectory(Path.Combine(repoRoot, ".agentboard", "workflows"));
        Directory.CreateDirectory(globalRoot);
        WorkflowLibraryStore library = new(globalRoot, repoRoot);

        const string pingPongYaml = """
            schemaVersion: 1
            id: pingpong-warn
            name: 环路读写乒乓告警测试
            kind: workflow
            entry: impl
            maxTotalSteps: 20
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                prompt: 实现
                next: upload
              - id: upload
                kind: agent
                workspace: read_only
                session: reuse
                sessionKey: author
                prompt: 只读上传
                next: gate
              - id: gate
                kind: verify
                mode: check
                maxIterations: 2
                onPass: deliver
                onFail: fix
                onMaxIterations: $escalate
                checks:
                  - kind: workspace_clean
              - id: fix
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                prompt: 精修
                next: upload
              - id: deliver
                kind: deliver
                mode: complete
            """;
        File.WriteAllText(Path.Combine(repoRoot, ".agentboard", "workflows", "pingpong-warn.yaml"), pingPongYaml, TestGitHelper.Utf8NoBom);

        WorkflowCompileResult pingPongRes = library.LoadAndCompile("repo:pingpong-warn");
        Assert.True(pingPongRes.Succeeded);
        WorkflowDiagnostic? warn = pingPongRes.Diagnostics.FirstOrDefault(d => d.Code == "SESSION_SLOT_WORKSPACE_MODE_PINGPONG");
        Assert.NotNull(warn);
        Assert.True(warn!.IsWarning);
        Assert.Equal("upload", warn.StepId);

        // 修复为独立 sessionKey 后零告警
        string fixedYaml = pingPongYaml.Replace("sessionKey: author\n    prompt: 只读上传", "sessionKey: proof_uploader\n    prompt: 只读上传", StringComparison.Ordinal);
        File.WriteAllText(Path.Combine(repoRoot, ".agentboard", "workflows", "pingpong-fixed.yaml"), fixedYaml.Replace("id: pingpong-warn", "id: pingpong-fixed", StringComparison.Ordinal), TestGitHelper.Utf8NoBom);
        WorkflowCompileResult fixedRes = library.LoadAndCompile("repo:pingpong-fixed");
        Assert.True(fixedRes.Succeeded);
        Assert.DoesNotContain(fixedRes.Diagnostics, d => d.Code == "SESSION_SLOT_WORKSPACE_MODE_PINGPONG");

        // 内置单向流 plan-review-implement（read_only -> isolated 无回环）零乒乓告警
        WorkflowCompileResult planImplRes = library.LoadAndCompile("builtin:plan-review-implement");
        Assert.True(planImplRes.Succeeded);
        Assert.DoesNotContain(planImplRes.Diagnostics, d => d.Code == "SESSION_SLOT_WORKSPACE_MODE_PINGPONG");
    }

    // 行为: Requeue 必须清理被取消会话对应的 SessionSlots 避免重排后复用已取消会话；评审步拉起失败时绝不可提前落盘 ReviewCheckpoints 导致重试收空 Diff；工作流完工后 Reopen 必须选择作者可写会话而非只读评审会话
    [Fact]
    public async Task RequeueClearsCancelledSlot_FailedReviewLaunchSkipsCheckpoint_AndWorkflowReopenPicksAuthor()
    {
        using Pkg2TestHarness h = new(Path.Combine(_tempRoot, "requeue-cp-reopen"));
        const string yaml = """
            schemaVersion: 1
            id: requeue-cp-reopen
            name: Requeue清槽、评审检查点后置与重开选作者测试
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
                prompt: 实现功能
                next: review
              - id: review
                kind: agent
                workspace: read_only
                session: reuse
                sessionKey: reviewer
                evidenceKind: review
                includeDiff: since_last_review
                prompt: 独立审查
                next: deliver
              - id: deliver
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("requeue-cp-reopen", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Requeue与Reopen端到端防护",
            WorkflowId = "repo:requeue-cp-reopen",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        WorkflowRunRecord runImpl1 = h.WorkflowRepo.GetRun(runId)!;
        string cancelledAuthorSid = runImpl1.SessionSlots["author"].SessionId;

        // 1) Requeue 中止当前 impl 会话：SessionSlots["author"] 必须被清理，重排后拉起全新会话
        await h.Coordinator.RequeueTaskAsync(task.Id, "模拟重置回排队", CancellationToken.None);
        WorkflowRunRecord afterRequeue = h.WorkflowRepo.GetRun(runId)!;
        Assert.False(afterRequeue.SessionSlots.ContainsKey("author"));

        TaskItem claimedAgain = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimedAgain, CancellationToken.None);
        WorkflowRunRecord runImpl2 = h.WorkflowRepo.GetRun(runId)!;
        string liveAuthorSid = runImpl2.SessionSlots["author"].SessionId;
        Assert.NotEqual(cancelledAuthorSid, liveAuthorSid);

        // 2) 进入 review 时令拉起抛异常：ReviewCheckpoints 绝不可被提前写入
        h.PrimaryAdapter.ThrowOnLaunchPredicate = req => req.SessionTitle.Contains("[Flow:review]", StringComparison.Ordinal);
        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
            {
                StepToken = runImpl2.CurrentStepToken!,
                Summary = "impl done"
            }, CancellationToken.None));

        WorkflowRunRecord afterReviewFail = h.WorkflowRepo.GetRun(runId)!;
        Assert.Empty(afterReviewFail.ReviewCheckpoints);

        // 恢复拉起并 resume_failed_step，成功进入 review 后才应写入 ReviewCheckpoints
        h.PrimaryAdapter.ThrowOnLaunchPredicate = null;
        await h.Coordinator.RetryTaskAsync(task.Id, Enum_WorkflowRetryMode.ResumeFailedStep, CancellationToken.None, eventMessageOverride: "重试拉起 review");
        TaskItem claimedReview = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimedReview, CancellationToken.None);

        WorkflowRunRecord runReview = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("review", runReview.CurrentStepId);
        string reviewerSid = runReview.SessionSlots["reviewer"].SessionId;
        Assert.NotEqual(liveAuthorSid, reviewerSid);
        Assert.True(runReview.ReviewCheckpoints.ContainsKey("review"));

        // 3) 推进 review -> deliver 完工（此时 task.SessionId 停留在只读 reviewerSid）
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = runReview.CurrentStepToken!,
            Summary = "review pass",
            Verdict = "pass"
        }, CancellationToken.None)).Succeeded);

        TaskItem doneTask = h.BoardService.GetTaskDetail(task.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Done, doneTask.Status);
        Assert.Equal(reviewerSid, doneTask.SessionId);
        Assert.True(doneTask.SessionLaunchedReadOnly);

        // 执行 Reopen：必须精准选中可写作者 liveAuthorSid，绝不能把只读评审 reviewerSid 当作者续跑！
        TaskItem reopened = await h.Coordinator.ReopenTaskAsync(task.Id, "返工修复缺陷", resumePreviousSession: true, cancellationToken: CancellationToken.None);
        Assert.Equal(liveAuthorSid, reopened.ReopenResumeSessionId);
        Assert.NotEqual(reviewerSid, reopened.ReopenResumeSessionId);
    }

    private static void ClearReadOnlyAttributes(string root)
    {
        foreach (string file in Directory.EnumerateFiles(root, "*", SearchOption.AllDirectories))
        {
            try
            {
                FileAttributes attrs = File.GetAttributes(file);
                if ((attrs & FileAttributes.ReadOnly) != 0)
                {
                    File.SetAttributes(file, attrs & ~FileAttributes.ReadOnly);
                }
            }
            catch
            {
            }
        }
    }

    private sealed class Pkg2TestHarness : IDisposable
    {
        public string RepoRoot { get; }
        public string GlobalWorkflowsRoot { get; }
        public BoardProjectConfig Config { get; }
        public SqliteTaskRepository TaskRepo { get; }
        public SqliteWorkflowRunRepository WorkflowRepo { get; }
        public TaskMessageService MessageService { get; }
        public TaskStorageService StorageService { get; }
        public TaskGovernanceService GovernanceService { get; }
        public TaskLedgerService TaskLedgerService { get; }
        public TaskBoardService BoardService { get; }
        public StubVcsProvider VcsProvider { get; }
        public StubHarnessAdapter PrimaryAdapter { get; }
        public WorkflowCoordinator WorkflowCoordinator { get; }
        public TaskExecutionCoordinator Coordinator { get; }

        public Pkg2TestHarness(
            string baseDir,
            bool primarySupportsResume = true,
            HarnessPromptProfile? primaryProfile = null,
            bool useDirectoryInPlace = false)
        {
            RepoRoot = Path.Combine(baseDir, "repo");
            GlobalWorkflowsRoot = Path.Combine(baseDir, "global-workflows");
            Directory.CreateDirectory(RepoRoot);
            Directory.CreateDirectory(GlobalWorkflowsRoot);
            File.WriteAllText(Path.Combine(RepoRoot, "README.md"), "# pkg2\n", TestGitHelper.Utf8NoBom);

            Config = new BoardProjectConfig
            {
                RepositoryId = "repo-pkg2",
                RepositoryName = "Pkg2Repo",
                RepositoryRoot = RepoRoot,
                DataDirectory = Path.Combine(baseDir, "data"),
                WorktreeRoot = Path.Combine(baseDir, "worktrees"),
                BaseBranch = "main",
                DefaultAdapter = "primary",
                DefaultModel = "model-a",
                ReviewPolicy = Enum_ReviewPolicy.None,
                VerifyCommands = ["echo ok"]
            };

            BoardChangeNotifier notifier = new();
            TaskRepo = new SqliteTaskRepository(Config.ResolveDatabasePath());
            TaskRepo.Initialize();
            WorkflowRepo = new SqliteWorkflowRunRepository(TaskRepo);
            WorkflowRepo.Initialize();

            SqliteTaskMessageRepository msgRepo = new(Config.ResolveDatabasePath(), TaskRepo);
            MessageService = new TaskMessageService(TaskRepo, msgRepo, notifier);
            StorageService = new TaskStorageService(TaskRepo, Config, notifier);
            SqliteTaskGovernanceRepository govRepo = new(TaskRepo);
            GovernanceService = new TaskGovernanceService(TaskRepo, govRepo, Config, StorageService, notifier, MessageService);
            SqliteTaskLedgerRepository ledgerRepo = new(TaskRepo);
            TaskLedgerService = new TaskLedgerService(ledgerRepo, TaskRepo, notifier);

            BoardRuntimeController runtime = new(Config, notifier);
            BoardService = new TaskBoardService(
                TaskRepo,
                Config,
                notifier,
                messageService: MessageService,
                runtimeController: runtime,
                storageService: StorageService,
                governanceService: GovernanceService);

            FakeProcessRunner processRunner = new();
            TestExecutionQueueService testQueueService = new(
                BoardService,
                processRunner,
                notifier,
                NullLogger<TestExecutionQueueService>.Instance);

            VcsProvider = new StubVcsProvider(RepoRoot, Path.Combine(baseDir, "worktrees"), useDirectoryInPlace);
            testQueueService.SetVcsProvider(VcsProvider);

            PrimaryAdapter = new StubHarnessAdapter("primary", primarySupportsResume, primaryProfile);
            HarnessAdapterRegistry adapterRegistry = new([PrimaryAdapter]);
            AdapterPromptProfileResolver profileResolver = new(adapterRegistry, BoardService);

            SessionWakeHub wakeHub = new(notifier);
            CollaborationWaitHub collabHub = new(BoardService, MessageService, notifier);
            MergeWaitHub mergeHub = new(BoardService, notifier);
            WorkflowWaitHub wfHub = new(notifier);
            TaskDeliveryGateService gateService = new(BoardService, VcsProvider, GovernanceService, testQueueService, StorageService);

            WorkflowCoordinator = new WorkflowCoordinator(
                BoardService,
                WorkflowRepo,
                VcsProvider,
                adapterRegistry,
                profileResolver,
                gateService,
                wfHub,
                processRunner,
                GlobalWorkflowsRoot,
                NullLogger<WorkflowCoordinator>.Instance,
                testQueueService,
                GovernanceService,
                StorageService,
                tagService: null,
                mergeWaitHub: mergeHub,
                taskLedgerService: TaskLedgerService,
                knowledgeService: null,
                resourceLockManager: null,
                steeringService: null,
                draftService: null,
                messageService: MessageService);

            Coordinator = new TaskExecutionCoordinator(
                BoardService,
                gitManager: null,
                adapterRegistry,
                wakeHub,
                NullLogger<TaskExecutionCoordinator>.Instance,
                collaborationWaitHub: collabHub,
                mergeWaitHub: mergeHub,
                messageService: MessageService,
                promptProfileResolver: profileResolver,
                vcsProvider: VcsProvider,
                governanceService: GovernanceService,
                processRunner: processRunner,
                deliveryGateService: gateService,
                testQueueService: testQueueService);
            Coordinator.AttachWorkflowCoordinator(WorkflowCoordinator);
            WorkflowCoordinator.AttachTaskCoordinator(Coordinator);
        }

        public void SaveRepoWorkflow(string bareId, string yaml)
        {
            string dir = Path.Combine(RepoRoot, ".agentboard", "workflows");
            Directory.CreateDirectory(dir);
            File.WriteAllText(Path.Combine(dir, $"{bareId}.yaml"), yaml, TestGitHelper.Utf8NoBom);
        }

        public void Dispose()
        {
            Coordinator.Dispose();
            WorkflowCoordinator.Dispose();
            try
            {
                string connStr = new SqliteConnectionStringBuilder
                {
                    DataSource = Config.ResolveDatabasePath(),
                    Cache = SqliteCacheMode.Shared
                }.ToString();
                using SqliteConnection conn = new(connStr);
                SqliteConnection.ClearPool(conn);
            }
            catch
            {
                // 忽略单库连接池清理异常。
            }
        }
    }

    private sealed class StubHarnessAdapter(string name, bool supportsResume, HarnessPromptProfile? profile) : IHarnessAdapter
    {
        private int _seq;
        private readonly ConcurrentDictionary<string, AdapterSessionUsage> _usages = new(StringComparer.Ordinal);

        public string Name => name;
        public bool IsAvailable => true;
        public string StatusSummary => "ok";
        public HarnessCapabilities Capabilities { get; } = new()
        {
            DisplayName = name,
            SupportsSessionResume = supportsResume,
            PromptProfile = profile ?? HarnessPromptProfile.Paseo
        };

        public List<AdapterLaunchRequest> LaunchedRequests { get; } = [];
        public List<(string SessionId, string Prompt)> SentFollowups { get; } = [];
        public List<string> CancelledSessions { get; } = [];
        public Func<string, string, bool>? SendPromptPredicate { get; set; }
        public Func<AdapterLaunchRequest, bool>? ThrowOnLaunchPredicate { get; set; }

        public void SetSessionUsage(string sessionId, AdapterSessionUsage usage) => _usages[sessionId] = usage;

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            if (ThrowOnLaunchPredicate is not null && ThrowOnLaunchPredicate(request))
            {
                throw new InvalidOperationException("Simulated branch launch failure");
            }

            lock (LaunchedRequests)
            {
                LaunchedRequests.Add(request);
            }

            string sid = $"{Name}-sess-{Interlocked.Increment(ref _seq)}";
            return Task.FromResult(new AdapterLaunchResult { SessionId = sid, SessionTitle = request.SessionTitle });
        }

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            bool accepted = SendPromptPredicate is null || SendPromptPredicate(sessionId, prompt);
            if (accepted)
            {
                lock (SentFollowups)
                {
                    SentFollowups.Add((sessionId, prompt));
                }
            }
            return Task.FromResult(accepted);
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
        {
            lock (CancelledSessions)
            {
                CancelledSessions.Add(sessionId);
            }
            return Task.FromResult(true);
        }

        public Task<AdapterSessionUsage?> GetSessionUsageAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(_usages.TryGetValue(sessionId, out AdapterSessionUsage? usage) ? usage : null);

        public string BuildSessionOpenHint(string sessionId) => $"{Name}://{sessionId}";
    }

    private sealed class StubVcsProvider : IVcsWorkspaceProvider
    {
        private readonly string _repoRoot;
        private readonly string _wtRoot;
        private readonly bool _useDirectoryInPlace;
        private int _cpSeq;

        public StubVcsProvider(string repoRoot, string wtRoot, bool useDirectoryInPlace = false)
        {
            _repoRoot = repoRoot;
            _wtRoot = wtRoot;
            _useDirectoryInPlace = useDirectoryInPlace;
            Directory.CreateDirectory(_wtRoot);
        }

        public string CandidateFingerprint { get; set; } = "fp-default-001";
        public bool ThrowOnReviewCheckpointSave { get; set; }
        public Func<int, VcsCheckpointDiffResult>? DiffOverride { get; set; }

        public VcsCapabilities Capabilities => _useDirectoryInPlace
            ? new()
            {
                VcsKind = Enum_VcsKind.Directory,
                EffectiveIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
                SupportsBranch = false,
                SupportsLocalCommit = false,
                SupportsAutoStageCommit = false,
                UsesInPlaceWorkspace = true
            }
            : new()
            {
                VcsKind = Enum_VcsKind.Git,
                EffectiveIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
                SupportsBranch = true,
                SupportsLocalCommit = true,
                SupportsAutoStageCommit = true,
                UsesInPlaceWorkspace = false
            };

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) =>
            Task.FromResult<string?>("base-001");

        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
        {
            if (_useDirectoryInPlace)
            {
                return Task.FromResult(new VcsWorkspaceLease
                {
                    WorkspacePath = _repoRoot,
                    BranchName = null,
                    BaselineId = "base-001",
                    IsInPlace = true
                });
            }

            string wt = Path.Combine(_wtRoot, $"task-{task.Id}");
            Directory.CreateDirectory(wt);
            foreach (string file in Directory.GetFiles(_repoRoot))
            {
                File.Copy(file, Path.Combine(wt, Path.GetFileName(file)), overwrite: true);
            }
            return Task.FromResult(new VcsWorkspaceLease
            {
                WorkspacePath = wt,
                BranchName = $"task/t-{task.Id}",
                BaselineId = "base-001",
                IsInPlace = false
            });
        }

        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken) => Task.CompletedTask;
        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>(StringComparer.OrdinalIgnoreCase) { "Src/Demo.cs" });

        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsCandidateSnapshot
            {
                BaselineId = "base-001",
                CommitOrRevision = "c-001",
                Fingerprint = CandidateFingerprint,
                IsClean = true,
                ChangedPaths = ["Src/Demo.cs"]
            });

        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) =>
            Task.FromResult<byte[]?>(null);

        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmittedCandidate,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken) => Task.FromResult(new VcsApplyResult { Succeeded = true, DeliveredRef = "merged-001" });

        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(!string.IsNullOrWhiteSpace(task.WorktreePath) && Directory.Exists(task.WorktreePath));

        public Task<VcsCheckpointInfo> SaveCheckpointAsync(TaskItem task, string? label, CancellationToken cancellationToken)
        {
            if (ThrowOnReviewCheckpointSave && label is not null && label.StartsWith("wf:review:", StringComparison.Ordinal))
            {
                throw new InvalidOperationException("[CHECKPOINT_DELTA_LIMIT_EXCEEDED] simulated limit exceeded");
            }

            int seq = Interlocked.Increment(ref _cpSeq);
            return Task.FromResult(new VcsCheckpointInfo
            {
                CheckpointId = $"cp-{seq:D4}",
                Label = label,
                CreatedAtUtc = DateTimeOffset.UtcNow,
                VcsKind = Enum_VcsKind.Git,
                IsolationMode = Enum_WorkspaceIsolationMode.Isolated,
                BaselineId = "base-001",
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
            if (DiffOverride is not null)
            {
                return Task.FromResult(DiffOverride(maxBytes));
            }

            return Task.FromResult(new VcsCheckpointDiffResult
            {
                Mode = string.IsNullOrWhiteSpace(fromCheckpointId) ? "cumulative" : "round",
                FromCheckpointId = fromCheckpointId,
                BaselineId = "base-001",
                Files = [new VcsCheckpointFileLineChange { RelativePath = "Src/Demo.cs", ChangeKind = VcsFileChangeKind.Modified, AddedLines = 2, RemovedLines = 1, ChangedLineRanges = ["10-12"] }],
                TotalAddedLines = 2,
                TotalRemovedLines = 1,
                UnifiedDiff = "--- a/Src/Demo.cs\n+++ b/Src/Demo.cs\n@@ -10,1 +10,2 @@\n-old\n+new1\n+new2\n",
                MaxBytes = maxBytes
            });
        }
    }

    private sealed class FakeProcessRunner : IProcessRunner
    {
        public Task<CommandExecutionResult> RunAsync(string fileName, IReadOnlyList<string> arguments, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken) =>
            Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });

        public Task<CommandExecutionResult> RunShellCommandAsync(string shellCommand, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken) =>
            Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
    }

    private sealed class FakeSvnCliRunner : IProcessRunner
    {
        public Dictionary<string, char> DirtyStatuses { get; } = new(StringComparer.OrdinalIgnoreCase);

        public Task<CommandExecutionResult> RunAsync(string fileName, IReadOnlyList<string> arguments, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken)
        {
            if (arguments.Count >= 2 && arguments[0] == "info" && arguments[1] == "--show-item")
            {
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "42\n" });
            }

            if (arguments.Count >= 1 && arguments[0] == "status")
            {
                StringBuilder sb = new();
                foreach ((string path, char status) in DirtyStatuses)
                {
                    sb.Append(status).Append("       ").AppendLine(path);
                }
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = sb.ToString() });
            }

            if (arguments.Count >= 1 && arguments[0] == "revert")
            {
                foreach (string arg in arguments.Skip(1))
                {
                    if (!arg.StartsWith('-'))
                    {
                        DirtyStatuses.Remove(arg);
                    }
                }
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "Reverted" });
            }

            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(string shellCommand, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken) =>
            Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
    }
}
