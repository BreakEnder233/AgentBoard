using System.Collections.Concurrent;
using System.Net.Http.Json;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Storage;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Hosting.Server;
using Microsoft.AspNetCore.Hosting.Server.Features;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class SessionHibernateCoordinatorTests : IDisposable
{
    private readonly string _tempDir;
    private readonly List<IAsyncDisposable> _disposables = [];

    public SessionHibernateCoordinatorTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), $"ab-hibernate-orch-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempDir);
    }

    public void Dispose()
    {
        foreach (IAsyncDisposable d in _disposables)
        {
            try
            {
                d.DisposeAsync().AsTask().GetAwaiter().GetResult();
            }
            catch
            {
                // 忽略测试清理异常。
            }
        }

        try
        {
            if (Directory.Exists(_tempDir))
            {
                Directory.Delete(_tempDir, recursive: true);
            }
        }
        catch
        {
            // 忽略 Windows 文件句柄释放延迟。
        }
    }

    // 行为: AgentBoard/单仓与多仓一键休眠及恢复覆盖全5大Harness能力位（Paseo/ClaudeCode/DSH/Codex原地续跑、无threadId Codex降级与Antigravity不误归档并上报ManualStop）
    [Fact]
    public async Task SuspendAndResume_SupportsSingleAndMultiRepo_AllFiveHarnesses_AndSkipsExternalAndMergeQueued()
    {
        StubHarnessAdapter paseo = new(AdapterConsts.ADAPTER_PASEO, supportsInterruptWithoutArchive: true, supportsSessionResume: true, sendPromptResult: true);
        StubHarnessAdapter claude = new(AdapterConsts.ADAPTER_CLAUDE_CODE, supportsInterruptWithoutArchive: true, supportsSessionResume: true, sendPromptResult: true);
        StubHarnessAdapter dsh = new("dsh-remote", supportsInterruptWithoutArchive: true, supportsSessionResume: true, sendPromptResult: true);
        StubHarnessAdapter codexWithThread = new(AdapterConsts.ADAPTER_CODEX, supportsInterruptWithoutArchive: true, supportsSessionResume: true, sendPromptResult: true);
        StubHarnessAdapter antigravity = new(AdapterConsts.ADAPTER_ANTIGRAVITY, supportsInterruptWithoutArchive: false, supportsSessionResume: false, sendPromptResult: false);

        (BoardRepositoryManager manager, SessionHibernateCoordinator coordinator) =
            CreateManagerAndCoordinator("home-5harness", paseo, claude, dsh, codexWithThread, antigravity);

        string repoARoot = CreateDirectoryRepo("dir-repo-a", ("src/app.txt", "v1\n"));
        string repoBRoot = CreateDirectoryRepo("dir-repo-b", ("src/lib.txt", "v1\n"));

        BoardRepositorySummary summaryA = await manager.AddOrCreateRepositoryAsync(
            repoARoot, name: "RepoA", vcsKind: Enum_VcsKind.Directory, activate: true);
        BoardRepositorySummary summaryB = await manager.AddOrCreateRepositoryAsync(
            repoBRoot, name: "RepoB", vcsKind: Enum_VcsKind.Directory, activate: false);

        BoardRepositoryContext ctxA = manager.ResolveRequiredContext(summaryA.Id);
        BoardRepositoryContext ctxB = manager.ResolveRequiredContext(summaryB.Id);
        ctxA.RuntimeController.UpdateRuntimeSettings(dispatchPaused: false, maxConcurrency: 8);
        ctxB.RuntimeController.UpdateRuntimeSettings(dispatchPaused: false, maxConcurrency: 8);

        // RepoA: Paseo, ClaudeCode, DSH, Codex(in-place), ExternalSession(跳过), MergeQueued(跳过)
        TaskItem tPaseo = await PrepareRunningIsolatedTaskAsync(ctxA, "Paseo任务", AdapterConsts.ADAPTER_PASEO, "paseo-sess-1");
        TaskItem tClaude = await PrepareRunningIsolatedTaskAsync(ctxA, "Claude任务", AdapterConsts.ADAPTER_CLAUDE_CODE, "claude-sess-1");
        TaskItem tDsh = await PrepareRunningIsolatedTaskAsync(ctxA, "DSH任务", "dsh-remote", "dsh-sess-1");
        TaskItem tCodex = await PrepareRunningIsolatedTaskAsync(ctxA, "Codex任务", AdapterConsts.ADAPTER_CODEX, "codex-sess-1");

        TaskItem tExternal = ctxA.BoardService.AttachExistingSession(
            new AttachSessionTaskRequest
            {
                Title = "外部追踪单",
                SessionId = "ext-sess-1",
                AdapterName = AdapterConsts.ADAPTER_PASEO
            },
            resolvedTitle: "外部追踪单",
            baselineCommitHash: null);
        TaskItem tMergeQueued = await PrepareRunningIsolatedTaskAsync(ctxA, "待合并单", AdapterConsts.ADAPTER_PASEO, "merge-sess-1");
        ctxA.BoardService.MarkSubmittedForMerge(tMergeQueued.Id, "ready");

        // RepoB: Antigravity (不支持无归档中断 -> 不得调 CancelSessionAsync，上报 ManualStopRequired)
        TaskItem tAntigravity = await PrepareRunningIsolatedTaskAsync(ctxB, "Antigravity任务", AdapterConsts.ADAPTER_ANTIGRAVITY, "agy-sess-1");
        File.WriteAllText(Path.Combine(tAntigravity.WorktreePath!, "src", "lib.txt"), "v2-modified\n", Encoding.UTF8);

        // 1) 单仓休眠 RepoA：仅冻结 RepoA，不影响 RepoB
        HibernateOperationReport reportA = await coordinator.SuspendAsync(
            scope: "current", repoId: summaryA.Id, reason: "单仓休眠测试", triggeredBy: "unit_test");

        Assert.Equal("current", reportA.Scope);
        Assert.Equal(summaryA.Id, reportA.RepoId);
        Assert.Equal(1, reportA.PausedRepoCount);
        Assert.Equal(4, reportA.SuspendedTaskCount);
        Assert.Empty(reportA.ManualStopRequired);
        Assert.Empty(reportA.PendingMerges);
        Assert.True(reportA.SafeToShutdown);
        Assert.True(ctxA.RuntimeController.HibernateActive);
        Assert.True(ctxA.RuntimeController.DispatchPaused);
        Assert.True(ctxA.RuntimeController.QueuesPaused);
        Assert.False(ctxB.RuntimeController.HibernateActive);

        // Paseo/Claude/DSH/Codex 均调用了无归档中断，且 ExternalSession 与 MergeQueued 未被挂起
        Assert.Contains("paseo-sess-1", paseo.CancelledSessions);
        Assert.Contains("claude-sess-1", claude.CancelledSessions);
        Assert.Contains("dsh-sess-1", dsh.CancelledSessions);
        Assert.Contains("codex-sess-1", codexWithThread.CancelledSessions);
        Assert.Equal(Enum_TaskStatus.Running, ctxA.BoardService.GetTaskDetail(tExternal.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.MergeQueued, ctxA.BoardService.GetTaskDetail(tMergeQueued.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Running, ctxB.BoardService.GetTaskDetail(tAntigravity.Id)!.Task.Status);

        // 2) 全局休眠：补齐挂起 RepoB 的 Antigravity 任务，严禁调用 Antigravity.CancelSessionAsync
        HibernateOperationReport reportAll = await coordinator.SuspendAsync(
            scope: "all", reason: "全局关机休眠", triggeredBy: "unit_test");

        Assert.Equal(2, reportAll.PausedRepoCount);
        Assert.Equal(1, reportAll.SuspendedTaskCount); // RepoA 4个已挂起，本次新增挂起 RepoB 的 Antigravity 任务
        Assert.Single(reportAll.ManualStopRequired);
        Assert.Equal(tAntigravity.Id, reportAll.ManualStopRequired[0].TaskId);
        Assert.Equal(AdapterConsts.ADAPTER_ANTIGRAVITY, reportAll.ManualStopRequired[0].AdapterName);
        Assert.False(reportAll.SafeToShutdown);
        Assert.Empty(antigravity.CancelledSessions); // 绝对不能调 Antigravity.CancelSessionAsync（防归档误标 cancelled）
        Assert.True(Directory.Exists(tAntigravity.WorktreePath!));
        Assert.Equal("v2-modified\n", File.ReadAllText(Path.Combine(tAntigravity.WorktreePath!, "src", "lib.txt")));

        // 3) 模拟 Codex 未捕获到 thread_id 场景：令 Codex SendPromptToSessionAsync 返回 false，验证自动降级同工作区新会话续跑
        codexWithThread.SendPromptResult = false;
        File.WriteAllText(Path.Combine(tCodex.WorktreePath!, "src", "app.txt"), "codex-wip\n", Encoding.UTF8);

        ResumeOperationReport resumeReport = await coordinator.ResumeAsync(
            scope: "all", reason: "开机恢复", triggeredBy: "unit_test");

        Assert.Equal(2, resumeReport.ResumedRepoCount);
        Assert.Equal(3, resumeReport.ResumedInPlaceCount); // Paseo + ClaudeCode + DSH 原地续跑
        Assert.Equal(2, resumeReport.ResumedFreshSessionCount); // Codex(无thread_id降级) + Antigravity 同工作区新会话续跑
        Assert.Equal(0, resumeReport.DeferredByConcurrencyCount);
        Assert.Empty(resumeReport.Errors);
        Assert.False(ctxA.RuntimeController.HibernateActive);
        Assert.False(ctxB.RuntimeController.HibernateActive);

        Assert.Contains(paseo.SentPrompts, p => p.SessionId == "paseo-sess-1");
        Assert.Contains(claude.SentPrompts, p => p.SessionId == "claude-sess-1");
        Assert.Contains(dsh.SentPrompts, p => p.SessionId == "dsh-sess-1");

        // Codex 降级新会话与 Antigravity 续跑新会话均复用原保留工作区并注入 VCS 中立断点摘要（含修改文件路径）
        AdapterLaunchRequest codexRelaunch = Assert.Single(codexWithThread.LaunchedRequests);
        Assert.Equal(tCodex.WorktreePath, codexRelaunch.WorktreePath);
        Assert.Contains("src/app.txt", codexRelaunch.Prompt);

        AdapterLaunchRequest agyRelaunch = Assert.Single(antigravity.LaunchedRequests);
        Assert.Equal(tAntigravity.WorktreePath, agyRelaunch.WorktreePath);
        Assert.Contains("src/lib.txt", agyRelaunch.Prompt);
        Assert.Contains("Directory", agyRelaunch.Prompt);
    }

    // 行为: AgentBoard/休眠前排空在途原子合并锁（排空成功可安全关机；超时未完绝不强杀并置SafeToShutdown=false）
    [Fact]
    public async Task SuspendAsync_DrainsActiveMerge_AndMarksUnsafeWhenMergeDrainTimesOut()
    {
        StubHarnessAdapter paseo = new(AdapterConsts.ADAPTER_PASEO, supportsInterruptWithoutArchive: true, supportsSessionResume: true, sendPromptResult: true);
        (BoardRepositoryManager manager, SessionHibernateCoordinator coordinator) = CreateManagerAndCoordinator("home-merge-drain", paseo);

        string repoRoot = CreateDirectoryRepo("dir-merge-drain", ("README.md", "init\n"));
        BoardRepositorySummary summary = await manager.AddOrCreateRepositoryAsync(
            repoRoot, name: "MergeDrainRepo", vcsKind: Enum_VcsKind.Directory, activate: true);
        BoardRepositoryContext ctx = manager.ResolveRequiredContext(summary.Id);

        TaskItem mergingTask = await PrepareRunningIsolatedTaskAsync(ctx, "合并中工单", AdapterConsts.ADAPTER_PASEO, "m-sess-1");
        ctx.BoardService.MarkSubmittedForMerge(mergingTask.Id, "ready");
        ctx.RuntimeController.SetActiveMergeTaskId(mergingTask.Id);

        // Case 1: 合并超时未完（drainMergeTimeoutSeconds=0）-> 绝不强杀 ActiveMergeTaskId，返回 PendingMerges 且 SafeToShutdown=false
        HibernateOperationReport timeoutReport = await coordinator.SuspendAsync(
            scope: "all", reason: "短超时排空测试", triggeredBy: "unit_test", drainMergeTimeoutSeconds: 0);

        Assert.False(timeoutReport.SafeToShutdown);
        Assert.Equal(0, timeoutReport.DrainedMergeCount);
        Assert.Single(timeoutReport.PendingMerges);
        Assert.Equal(mergingTask.Id, timeoutReport.PendingMerges[0].TaskId);
        Assert.Equal(mergingTask.Id, ctx.RuntimeController.ActiveMergeTaskId);
        Assert.Equal(Enum_TaskStatus.MergeQueued, ctx.BoardService.GetTaskDetail(mergingTask.Id)!.Task.Status);

        // Case 2: 合并在等待窗口内自然结束 -> DrainedMergeCount=1, PendingMerges为空, SafeToShutdown=true
        // 先重置休眠状态并同步启动 SuspendAsync，待其进入冻结与合并排空窗口后再释放 ActiveMergeTaskId，消除 2 核调度与 Task.Delay(200) 竞态
        ctx.RuntimeController.SetHibernateState(hibernateActive: false, dispatchPaused: false, queuesPaused: false, persist: false);
        Task<HibernateOperationReport> drainTask = coordinator.SuspendAsync(
            scope: "all", reason: "正常排空测试", triggeredBy: "unit_test", drainMergeTimeoutSeconds: 15);

        await TestAsyncWaitHelper.WaitUntilAsync(
            () => ctx.RuntimeController.HibernateActive && ctx.RuntimeController.QueuesPaused,
            failureMessage: "等待休眠冻结进入合并排空阶段超时");
        Assert.False(drainTask.IsCompleted);
        ctx.RuntimeController.SetActiveMergeTaskId(null);

        HibernateOperationReport drainedReport = await drainTask.WaitAsync(TestAsyncWaitHelper.DefaultTimeout);

        Assert.True(drainedReport.SafeToShutdown);
        Assert.Equal(1, drainedReport.DrainedMergeCount);
        Assert.Empty(drainedReport.PendingMerges);
    }

    // 行为: AgentBoard/Git Worktree与Git InPlaceBackup休眠完好保留分支、工作区与备份清单，恢复时遵守单占位约束并注入VCS中立断点摘要
    [Fact]
    public async Task SuspendAndResume_PreservesGitWorktreeAndGitInPlaceBackup_AndRespectsInPlaceSingleHolder()
    {
        StubHarnessAdapter agy = new(AdapterConsts.ADAPTER_ANTIGRAVITY, supportsInterruptWithoutArchive: false, supportsSessionResume: false, sendPromptResult: false);
        (BoardRepositoryManager manager, SessionHibernateCoordinator coordinator) = CreateManagerAndCoordinator("home-git-vcs", agy);

        // 1) Git Worktree 仓库
        string gitWorktreeRoot = await CreateRealGitRepoAsync("git-wt-repo");
        BoardRepositorySummary wtSummary = await manager.AddOrCreateRepositoryAsync(
            gitWorktreeRoot,
            name: "GitWtRepo",
            vcsKind: Enum_VcsKind.Git,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);
        BoardRepositoryContext wtCtx = manager.ResolveRequiredContext(wtSummary.Id);
        TaskItem wtTask = await PrepareRunningIsolatedTaskAsync(wtCtx, "Git Worktree任务", AdapterConsts.ADAPTER_ANTIGRAVITY, "agy-wt-1");
        string wtPath = wtTask.WorktreePath!;
        string wtBranch = wtTask.BranchName!;
        File.WriteAllText(Path.Combine(wtPath, "feature.txt"), "work-in-progress\n", Encoding.UTF8);

        // 2) Git InPlaceBackup 仓库
        string gitInPlaceRoot = await CreateRealGitRepoAsync("git-inplace-repo");
        BoardRepositorySummary ipSummary = await manager.AddOrCreateRepositoryAsync(
            gitInPlaceRoot,
            name: "GitInPlaceRepo",
            vcsKind: Enum_VcsKind.Git,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.InPlaceBackup,
            activate: false);
        BoardRepositoryContext ipCtx = manager.ResolveRequiredContext(ipSummary.Id);
        ipCtx.RuntimeController.UpdateRuntimeSettings(dispatchPaused: false, maxConcurrency: 4);
        Assert.True(ipCtx.VcsProvider.Capabilities.UsesInPlaceWorkspace);

        // 先准备一个尚未隔离的次优 AutoImplement 休眠单（模拟历史待恢复单），再让高优单占用 InPlaceBackup 主工作区
        TaskItem ipTask2 = ipCtx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "InPlace次优单",
            Priority = 500,
            AdapterName = AdapterConsts.ADAPTER_ANTIGRAVITY,
            PublishImmediately = true
        });
        ipCtx.BoardService.ClaimSpecificQueuedTask(ipTask2.Id);
        ipCtx.BoardService.BindExecutionContext(ipTask2.Id, "agy-ip-2", "ip-2", branchName: null, worktreePath: null);
        ipCtx.BoardService.MarkTaskUserPaused(ipTask2.Id, "休眠挂起", "test");

        TaskItem ipTask1 = await PrepareRunningIsolatedTaskAsync(ipCtx, "InPlace高优单", AdapterConsts.ADAPTER_ANTIGRAVITY, "agy-ip-1", priority: 800);
        File.WriteAllText(Path.Combine(ipTask1.WorktreePath!, "inplace-change.txt"), "inplace-wip\n", Encoding.UTF8);

        // 执行全局休眠
        HibernateOperationReport suspendReport = await coordinator.SuspendAsync(scope: "all", reason: "VCS保留验证");
        Assert.Equal(2, suspendReport.PausedRepoCount);
        Assert.Equal(2, suspendReport.SuspendedTaskCount);

        // 严禁清理 Git Worktree 目录/分支/未提交文件，严禁回滚 Git InPlaceBackup 改动
        Assert.True(Directory.Exists(wtPath));
        Assert.Equal("work-in-progress\n", File.ReadAllText(Path.Combine(wtPath, "feature.txt")));
        Assert.Equal(wtBranch, wtCtx.BoardService.GetTaskDetail(wtTask.Id)!.Task.BranchName);
        Assert.True(await wtCtx.VcsProvider.HasActiveWorkspaceAsync(wtCtx.BoardService.GetTaskDetail(wtTask.Id)!.Task, CancellationToken.None));

        Assert.True(File.Exists(Path.Combine(gitInPlaceRoot, "inplace-change.txt")));
        Assert.Equal("inplace-wip\n", File.ReadAllText(Path.Combine(gitInPlaceRoot, "inplace-change.txt")));
        Assert.True(await ipCtx.VcsProvider.HasActiveWorkspaceAsync(ipCtx.BoardService.GetTaskDetail(ipTask1.Id)!.Task, CancellationToken.None));

        // 恢复：Git Worktree 与 InPlace高优单均以保留工作区续跑，而 InPlace次优单必须因单占位约束延后保持 UserPaused
        ResumeOperationReport resumeReport = await coordinator.ResumeAsync(scope: "all", reason: "VCS断点恢复");
        Assert.Equal(2, resumeReport.ResumedFreshSessionCount);
        Assert.Equal(1, resumeReport.DeferredByConcurrencyCount);

        TaskItem ipTask2After = ipCtx.BoardService.GetTaskDetail(ipTask2.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Waiting, ipTask2After.Status);
        Assert.Equal(Enum_WaitKind.UserPaused, ipTask2After.WaitKind);

        Assert.Contains(agy.LaunchedRequests, r => r.Task.Id == wtTask.Id && r.WorktreePath == wtPath && r.Prompt.Contains("feature.txt"));
        Assert.Contains(agy.LaunchedRequests, r => r.Task.Id == ipTask1.Id && r.Prompt.Contains("inplace-change.txt"));
    }

    // 行为: AgentBoard/恢复遵守并发上限并在空槽释放后由TaskScheduler自动续跑延后工单，休眠期间ScheduledTaskBackgroundService停止认领
    [Fact]
    public async Task Resume_RespectsMaxConcurrency_AutoResumesDeferredViaScheduler_AndBlocksScheduledTasksDuringHibernate()
    {
        StubHarnessAdapter paseo = new(AdapterConsts.ADAPTER_PASEO, supportsInterruptWithoutArchive: true, supportsSessionResume: true, sendPromptResult: true);
        (BoardRepositoryManager manager, SessionHibernateCoordinator coordinator) = CreateManagerAndCoordinator("home-concurrency", paseo);

        string repoRoot = CreateDirectoryRepo("dir-conc", ("file.txt", "hello\n"));
        BoardRepositorySummary summary = await manager.AddOrCreateRepositoryAsync(
            repoRoot, name: "ConcRepo", vcsKind: Enum_VcsKind.Directory, activate: true);
        BoardRepositoryContext ctx = manager.ResolveRequiredContext(summary.Id);
        ctx.RuntimeController.UpdateRuntimeSettings(dispatchPaused: false, maxConcurrency: 2);

        TaskItem highTask = await PrepareRunningIsolatedTaskAsync(ctx, "高优任务", AdapterConsts.ADAPTER_PASEO, "paseo-hi", priority: 900);
        TaskItem lowTask = await PrepareRunningIsolatedTaskAsync(ctx, "低优任务", AdapterConsts.ADAPTER_PASEO, "paseo-lo", priority: 400);

        // 休眠后将并发上限缩为 1
        await coordinator.SuspendAsync(scope: "all", reason: "缩容前休眠");
        ctx.RuntimeController.UpdateRuntimeSettings(dispatchPaused: null, maxConcurrency: 1);

        // 验证 ScheduledTaskBackgroundService 在休眠期间跳过到期定时任务认领
        using ScheduledTaskBackgroundService schedBg = new(
            ctx.ScheduledTaskService,
            NullLogger<ScheduledTaskBackgroundService>.Instance,
            ctx.RuntimeController);
        Assert.True(schedBg.ShouldSkipTickForHibernate);

        // 恢复：高优任务立刻原地续跑，低优任务超出 MaxConcurrency=1 保持 UserPaused
        ResumeOperationReport resumeReport = await coordinator.ResumeAsync(scope: "all", reason: "恢复测试");
        Assert.Equal(1, resumeReport.ResumedInPlaceCount);
        Assert.Equal(1, resumeReport.DeferredByConcurrencyCount);
        Assert.False(schedBg.ShouldSkipTickForHibernate);

        Assert.Equal(Enum_TaskStatus.Running, ctx.BoardService.GetTaskDetail(highTask.Id)!.Task.Status);
        TaskItem lowAfterResume = ctx.BoardService.GetTaskDetail(lowTask.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Waiting, lowAfterResume.Status);
        Assert.Equal(Enum_WaitKind.UserPaused, lowAfterResume.WaitKind);

        // 高优任务完成后，TaskSchedulerBackgroundService 调度循环自动按优先级恢复延后的低优任务
        ctx.BoardService.MarkCompletedManually(highTask.Id, commitHash: null, completionSummary: "done");
        using TaskSchedulerBackgroundService schedulerBg = new(
            ctx.BoardService,
            ctx.Coordinator,
            manager.Notifier,
            NullLogger<TaskSchedulerBackgroundService>.Instance);
        await schedulerBg.DispatchAvailableTasksAsync(CancellationToken.None);

        TaskItem lowAfterSlotFree = ctx.BoardService.GetTaskDetail(lowTask.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Running, lowAfterSlotFree.Status);
        Assert.Contains(paseo.SentPrompts, p => p.SessionId == "paseo-lo");
    }

    // 行为: AgentBoard/工作流任务休眠中止托管测试时不误标Failed且恢复后可原地续跑当前步骤
    [Fact]
    public async Task WorkflowTask_HibernateCancelsVerifyWithoutFailing_AndResumesActiveAgentStep()
    {
        StubHarnessAdapter claude = new(AdapterConsts.ADAPTER_CLAUDE_CODE, supportsInterruptWithoutArchive: true, supportsSessionResume: true, sendPromptResult: true);
        (BoardRepositoryManager manager, SessionHibernateCoordinator coordinator) = CreateManagerAndCoordinator("home-workflow", claude);

        string repoRoot = CreateDirectoryRepo("dir-wf", ("app.txt", "wf-v1\n"));
        BoardRepositorySummary summary = await manager.AddOrCreateRepositoryAsync(
            repoRoot, name: "WfRepo", vcsKind: Enum_VcsKind.Directory, activate: true);
        BoardRepositoryContext ctx = manager.ResolveRequiredContext(summary.Id);

        // 构造一个带活跃 Agent 步骤的工作流工单
        TaskItem wfTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "工作流休眠单",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "builtin:quick-bugfix",
            AdapterName = AdapterConsts.ADAPTER_CLAUDE_CODE,
            PublishImmediately = true
        });
        TaskItem claimed = ctx.BoardService.ClaimSpecificQueuedTask(wfTask.Id);
        await ctx.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        TaskItem runningWf = ctx.BoardService.GetTaskDetail(wfTask.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Running, runningWf.Status);
        string originalSessionId = runningWf.SessionId!;
        Assert.False(string.IsNullOrWhiteSpace(originalSessionId));

        // 休眠：中断工作流步骤会话且不标 Failed
        HibernateOperationReport suspendReport = await coordinator.SuspendAsync(scope: "all", reason: "工作流休眠");
        Assert.Equal(1, suspendReport.SuspendedTaskCount);
        Assert.Contains(originalSessionId, claude.CancelledSessions);
        TaskItem pausedWf = ctx.BoardService.GetTaskDetail(wfTask.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Waiting, pausedWf.Status);
        Assert.Equal(Enum_WaitKind.UserPaused, pausedWf.WaitKind);
        Assert.True(ctx.WorkflowCoordinator.HasActiveWorkflowRun(wfTask.Id));

        // 即使托管测试回调在休眠态触发 HandleManagedTestCancelled，也绝不可标 Failed
        ctx.WorkflowCoordinator.HandleManagedTestCancelled(wfTask.Id, "fake-test-run", "休眠挂起");
        Assert.Equal(Enum_TaskStatus.Waiting, ctx.BoardService.GetTaskDetail(wfTask.Id)!.Task.Status);

        // 恢复：工作流当前 Agent 步骤原地续跑原会话
        ResumeOperationReport resumeReport = await coordinator.ResumeAsync(scope: "all", reason: "工作流恢复");
        Assert.Equal(1, resumeReport.ResumedInPlaceCount);
        Assert.Equal(Enum_TaskStatus.Running, ctx.BoardService.GetTaskDetail(wfTask.Id)!.Task.Status);
        Assert.Contains(claude.SentPrompts, p => p.SessionId == originalSessionId && p.Prompt.Contains("休眠恢复"));
    }

    // 行为: AgentBoard/性能计划配置SuspendActiveSessions后手动与定时触发均连带休眠并自动恢复，结果写入事件摘要与系统通知
    [Fact]
    public async Task PerformancePlan_WithSuspendActiveSessions_SuspendsAndAutoResumesOnScheduleAndManualApply()
    {
        StubHarnessAdapter paseo = new(AdapterConsts.ADAPTER_PASEO, supportsInterruptWithoutArchive: true, supportsSessionResume: true, sendPromptResult: true);
        StubHarnessAdapter agy = new(AdapterConsts.ADAPTER_ANTIGRAVITY, supportsInterruptWithoutArchive: false, supportsSessionResume: false, sendPromptResult: false);
        (BoardRepositoryManager manager, SessionHibernateCoordinator hibernateCoordinator) =
            CreateManagerAndCoordinator("home-perf-hibernate", paseo, agy);

        string repoRoot = CreateDirectoryRepo("dir-perf", ("work.txt", "init\n"));
        BoardRepositorySummary summary = await manager.AddOrCreateRepositoryAsync(
            repoRoot, name: "PerfRepo", vcsKind: Enum_VcsKind.Directory, activate: true);
        BoardRepositoryContext ctx = manager.ResolveRequiredContext(summary.Id);

        DateTimeOffset nowLocal = new(2026, 12, 7, 20, 0, 10, TimeSpan.FromHours(8)); // 周一 20:00
        FakeCpuController fakeCpu = new(100);
        FakeNotificationSender fakeNotify = new();
        string planStorePath = Path.Combine(_tempDir, "perf-hibernate-plans.json");
        PerformancePlanService planService = new(
            planStorePath,
            runtime: null,
            manager.Notifier,
            fakeCpu,
            fakeNotify,
            localNowProvider: () => nowLocal,
            onTestConcurrencyChanged: () => manager.NotifyAllTestQueuesConcurrencyChanged(),
            runtimeControllersProvider: () => manager.GetAllRuntimeControllers(),
            hibernateCoordinator: hibernateCoordinator);
        manager.AttachPerformancePlanService(planService);

        planService.ApplyRecommendedTemplate(replaceExisting: true);

        // 禁止同时设置 SuspendActiveSessions=true 与 DispatchPaused=false
        Assert.Throws<ArgumentException>(() => planService.SavePreset(new PerformancePreset
        {
            Name = "矛盾预设",
            DispatchPaused = false,
            SuspendActiveSessions = true
        }));

        // 为【暂停 AI 开发】预设启用连带休眠全部运行中会话
        PerformancePreset pausePreset = planService.GetSnapshot().Presets.First(p => p.Id == "tpl-pause-ai");
        pausePreset.SuspendActiveSessions = true;
        PerformancePreset savedPause = planService.SavePreset(pausePreset);
        Assert.True(savedPause.SuspendActiveSessions);

        TaskItem paseoTask = await PrepareRunningIsolatedTaskAsync(ctx, "定时休眠Paseo单", AdapterConsts.ADAPTER_PASEO, "perf-paseo-1");
        TaskItem agyTask = await PrepareRunningIsolatedTaskAsync(ctx, "定时休眠Agy单", AdapterConsts.ADAPTER_ANTIGRAVITY, "perf-agy-1");

        // 1) 周一 20:00 定时触发【暂停 AI 开发】-> 连带休眠并记录挂起统计与 Antigravity 人工停止提示
        IReadOnlyList<PerformancePlanEventRecord> eveningEvents =
            await planService.EvaluateAndTriggerDueRulesAsync(CancellationToken.None);
        PerformancePlanEventRecord pauseRecord = Assert.Single(eveningEvents);
        Assert.True(pauseRecord.Succeeded);
        Assert.Contains("连带休眠全局会话", pauseRecord.Summary);
        Assert.Contains("挂起 2 个会话", pauseRecord.Summary);
        Assert.Contains("需人工停止 1 个会话", pauseRecord.Summary);
        Assert.True(ctx.RuntimeController.HibernateActive);
        Assert.Equal(Enum_WaitKind.UserPaused, ctx.BoardService.GetTaskDetail(paseoTask.Id)!.Task.WaitKind);
        Assert.Equal(Enum_WaitKind.UserPaused, ctx.BoardService.GetTaskDetail(agyTask.Id)!.Task.WaitKind);
        Assert.Single(fakeNotify.SentMessages);
        Assert.Contains("需人工停止 1 个会话", fakeNotify.SentMessages[0].Body);

        // 2) 次日 00:00 定时触发【夜间静音 75%】（DispatchPaused=false）-> 自动检测到休眠态并恢复全部休眠会话与队列
        nowLocal = new DateTimeOffset(2026, 12, 8, 0, 0, 10, TimeSpan.FromHours(8));
        IReadOnlyList<PerformancePlanEventRecord> midnightEvents =
            await planService.EvaluateAndTriggerDueRulesAsync(CancellationToken.None);
        PerformancePlanEventRecord resumeRecord = Assert.Single(midnightEvents);
        Assert.True(resumeRecord.Succeeded);
        Assert.Contains("恢复休眠会话与队列", resumeRecord.Summary);
        Assert.Contains("原地续跑 1 个", resumeRecord.Summary);
        Assert.Contains("新会话续跑 1 个", resumeRecord.Summary);
        Assert.False(ctx.RuntimeController.HibernateActive);
        Assert.False(ctx.RuntimeController.QueuesPaused);
        Assert.Equal(Enum_TaskStatus.Running, ctx.BoardService.GetTaskDetail(paseoTask.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Running, ctx.BoardService.GetTaskDetail(agyTask.Id)!.Task.Status);
    }

    // 行为: AgentBoard/HTTP端点与MCP工具支持全局休眠状态查询、休眠与恢复，save_preset透传suspendActiveSessions且全量Schema严守28KB预算
    [Fact]
    public async Task HttpAndMcpInterfaces_SupportHibernateAndPerformancePreset_AndRespect28KbSchemaBudget()
    {
        StubHarnessAdapter paseo = new(AdapterConsts.ADAPTER_PASEO, supportsInterruptWithoutArchive: true, supportsSessionResume: true, sendPromptResult: true);
        (BoardRepositoryManager manager, SessionHibernateCoordinator hibernateCoordinator) =
            CreateManagerAndCoordinator("home-http-mcp", paseo);

        string repoRoot = CreateDirectoryRepo("dir-http-mcp", ("index.txt", "v1\n"));
        BoardRepositorySummary summary = await manager.AddOrCreateRepositoryAsync(
            repoRoot, name: "HttpMcpRepo", vcsKind: Enum_VcsKind.Directory, activate: true);
        BoardRepositoryContext ctx = manager.ResolveRequiredContext(summary.Id);

        PerformancePlanService planService = new(
            Path.Combine(_tempDir, "plans-http-mcp.json"),
            runtime: null,
            manager.Notifier,
            new FakeCpuController(100),
            new FakeNotificationSender(),
            runtimeControllersProvider: () => manager.GetAllRuntimeControllers(),
            hibernateCoordinator: hibernateCoordinator);
        manager.AttachPerformancePlanService(planService);

        TaskItem task = await PrepareRunningIsolatedTaskAsync(ctx, "HTTP/MCP测试单", AdapterConsts.ADAPTER_PASEO, "hm-sess-1");

        // 1) 验证 MCP board_manage_system (hibernate_status / hibernate_all / resume_all) 与 board_manage_performance_plans (save_preset suspendActiveSessions)
        MultiRepoMcpDispatcher mcp = new(
            manager,
            NullLogger<MultiRepoMcpDispatcher>.Instance,
            hibernateCoordinator: hibernateCoordinator);

        JsonDocument savePresetResp = await CallMcpToolAsync(mcp, "board_manage_performance_plans", new
        {
            action = "save_preset",
            name = "深度休眠预设",
            dispatchPaused = true,
            suspendActiveSessions = true
        });
        Assert.True(savePresetResp.RootElement.GetProperty("preset").GetProperty("suspendActiveSessions").GetBoolean());

        JsonDocument statusBefore = await CallMcpToolAsync(mcp, "board_manage_system", new { action = "hibernate_status" });
        Assert.False(statusBefore.RootElement.GetProperty("hibernateActive").GetBoolean());
        Assert.Equal(1, statusBefore.RootElement.GetProperty("runningTaskCount").GetInt32());

        JsonDocument hibernateResp = await CallMcpToolAsync(mcp, "board_manage_system", new
        {
            action = "hibernate_all",
            reason = "MCP触发休眠"
        });
        Assert.True(hibernateResp.RootElement.GetProperty("safeToShutdown").GetBoolean());
        Assert.Equal(1, hibernateResp.RootElement.GetProperty("suspendedTaskCount").GetInt32());

        JsonDocument resumeResp = await CallMcpToolAsync(mcp, "board_manage_system", new
        {
            action = "resume_all",
            reason = "MCP触发恢复"
        });
        Assert.Equal(1, resumeResp.RootElement.GetProperty("resumedInPlaceCount").GetInt32());

        // 2) 验证 HTTP 端点：GET /api/system/hibernate-status、POST /api/system/hibernate、POST /api/system/resume
        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Logging.ClearProviders();
        builder.Services.AddSingleton(manager);
        builder.Services.AddSingleton<ISessionHibernateCoordinator>(hibernateCoordinator);
        builder.Services.AddSingleton(new ServerRuntimeMetadata("127.0.0.1", 0, false, null, null, DateTimeOffset.UtcNow));
        builder.Services.AddSingleton<ServerLifecycleService>();

        await using WebApplication app = builder.Build();
        app.MapSystemApi();
        await app.StartAsync();

        string baseUrl = app.Services.GetRequiredService<IServer>().Features.Get<IServerAddressesFeature>()!.Addresses.First();
        using HttpClient http = new() { BaseAddress = new Uri(baseUrl) };

        HibernateOperationReport? httpSuspend = await (await http.PostAsJsonAsync("/api/system/hibernate", new
        {
            scope = "all",
            reason = "HTTP一键休眠"
        })).Content.ReadFromJsonAsync<HibernateOperationReport>(new JsonSerializerOptions { PropertyNameCaseInsensitive = true });
        Assert.NotNull(httpSuspend);
        Assert.True(httpSuspend!.SafeToShutdown);
        Assert.Equal(1, httpSuspend.SuspendedTaskCount);

        HibernateStatusSnapshot? httpStatus = await http.GetFromJsonAsync<HibernateStatusSnapshot>(
            "/api/system/hibernate-status",
            new JsonSerializerOptions { PropertyNameCaseInsensitive = true });
        Assert.NotNull(httpStatus);
        Assert.True(httpStatus!.HibernateActive);
        Assert.Equal(1, httpStatus.UserPausedTaskCount);

        ResumeOperationReport? httpResume = await (await http.PostAsJsonAsync("/api/system/resume", new
        {
            scope = "all",
            reason = "HTTP一键恢复"
        })).Content.ReadFromJsonAsync<ResumeOperationReport>(new JsonSerializerOptions { PropertyNameCaseInsensitive = true });
        Assert.NotNull(httpResume);
        Assert.Equal(1, httpResume!.ResumedInPlaceCount);
        Assert.Equal(Enum_TaskStatus.Running, ctx.BoardService.GetTaskDetail(task.Id)!.Task.Status);

        await app.StopAsync();

        // 3) 校验 MCP Tool Catalog 包含新接口字段且全量 schema 严格 <= 28KB
        IReadOnlyList<object> defs = McpToolCatalog.BuildToolDefinitions();
        int totalSchemaBytes = 0;
        foreach (object def in defs)
        {
            using JsonDocument doc = JsonDocument.Parse(JsonSerializer.Serialize(def));
            if (doc.RootElement.TryGetProperty("inputSchema", out JsonElement schemaEl))
            {
                totalSchemaBytes += Encoding.UTF8.GetByteCount(schemaEl.GetRawText());
            }
        }

        string fullCatalogJson = JsonSerializer.Serialize(defs);
        Assert.Contains("hibernate_status", fullCatalogJson);
        Assert.Contains("hibernate_all", fullCatalogJson);
        Assert.Contains("resume_all", fullCatalogJson);
        Assert.Contains("suspendActiveSessions", fullCatalogJson);
        Assert.True(totalSchemaBytes <= McpToolCatalog.MAX_TOTAL_TOOLS_SCHEMA_BYTES,
            $"全量 MCP schema 总体积 {totalSchemaBytes} bytes 超过 {McpToolCatalog.MAX_TOTAL_TOOLS_SCHEMA_BYTES} bytes 预算防线。");
    }

    // 行为: AgentBoard/Directory InPlaceBackup与SVN(Isolated/InPlaceBackup)休眠保留工作区与备份清单，恢复遵守单占位约束并注入VCS中立断点摘要
    [Fact]
    public async Task SuspendAndResume_PreservesDirectoryInPlaceBackup_AndSvnIsolatedAndInPlaceBackup()
    {
        StubHarnessAdapter agy = new(AdapterConsts.ADAPTER_ANTIGRAVITY, supportsInterruptWithoutArchive: false, supportsSessionResume: false, sendPromptResult: false);
        StubSvnProcessRunner svnRunner = new();
        (BoardRepositoryManager manager, SessionHibernateCoordinator coordinator) = CreateManagerAndCoordinator("home-dir-svn-vcs", svnRunner, agy);

        // 1) Directory InPlaceBackup 仓库
        string dirInPlaceRoot = CreateDirectoryRepo("dir-inplace-repo", ("src/app.txt", "v0\n"));
        BoardRepositorySummary dirIpSummary = await manager.AddOrCreateRepositoryAsync(
            dirInPlaceRoot,
            name: "DirInPlaceRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.InPlaceBackup,
            activate: true);
        BoardRepositoryContext dirIpCtx = manager.ResolveRequiredContext(dirIpSummary.Id);
        dirIpCtx.RuntimeController.UpdateRuntimeSettings(dispatchPaused: false, maxConcurrency: 4);
        Assert.Equal(Enum_VcsKind.Directory, dirIpCtx.EffectiveVcsKind);
        Assert.True(dirIpCtx.VcsProvider.Capabilities.UsesInPlaceWorkspace);

        TaskItem dirIpDeferred = dirIpCtx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "DirInPlace次优单",
            Priority = 400,
            AdapterName = AdapterConsts.ADAPTER_ANTIGRAVITY,
            PublishImmediately = true
        });
        dirIpCtx.BoardService.ClaimSpecificQueuedTask(dirIpDeferred.Id);
        dirIpCtx.BoardService.BindExecutionContext(dirIpDeferred.Id, "agy-dirip-2", "dirip-2", null, null);
        dirIpCtx.BoardService.MarkTaskUserPaused(dirIpDeferred.Id, "休眠挂起", "test");

        TaskItem dirIpTask = await PrepareRunningIsolatedTaskAsync(dirIpCtx, "DirInPlace高优单", AdapterConsts.ADAPTER_ANTIGRAVITY, "agy-dirip-1", priority: 800);
        File.WriteAllText(Path.Combine(dirIpTask.WorktreePath!, "src", "app.txt"), "dir-inplace-wip\n", Encoding.UTF8);

        // 2) SVN Isolated 仓库（含 .svn 标记目录）
        string svnIsoRoot = CreateDirectoryRepo("svn-iso-repo", (".svn/entries", "12\n"), ("src/svn_iso.txt", "svn-v0\n"));
        BoardRepositorySummary svnIsoSummary = await manager.AddOrCreateRepositoryAsync(
            svnIsoRoot,
            name: "SvnIsoRepo",
            vcsKind: Enum_VcsKind.Svn,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: false);
        BoardRepositoryContext svnIsoCtx = manager.ResolveRequiredContext(svnIsoSummary.Id);
        Assert.Equal(Enum_VcsKind.Svn, svnIsoCtx.EffectiveVcsKind);
        Assert.False(svnIsoCtx.VcsProvider.Capabilities.UsesInPlaceWorkspace);
        TaskItem svnIsoTask = await PrepareRunningIsolatedTaskAsync(svnIsoCtx, "SVN隔离任务", AdapterConsts.ADAPTER_ANTIGRAVITY, "agy-svn-iso-1");
        File.WriteAllText(Path.Combine(svnIsoTask.WorktreePath!, "src", "svn_iso.txt"), "svn-iso-wip\n", Encoding.UTF8);

        // 3) SVN InPlaceBackup 仓库（含 .svn 标记目录）
        string svnIpRoot = CreateDirectoryRepo("svn-inplace-repo", (".svn/entries", "12\n"), ("src/svn_ip.txt", "svn-ip-v0\n"));
        BoardRepositorySummary svnIpSummary = await manager.AddOrCreateRepositoryAsync(
            svnIpRoot,
            name: "SvnInPlaceRepo",
            vcsKind: Enum_VcsKind.Svn,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.InPlaceBackup,
            activate: false);
        BoardRepositoryContext svnIpCtx = manager.ResolveRequiredContext(svnIpSummary.Id);
        svnIpCtx.RuntimeController.UpdateRuntimeSettings(dispatchPaused: false, maxConcurrency: 4);
        Assert.Equal(Enum_VcsKind.Svn, svnIpCtx.EffectiveVcsKind);
        Assert.True(svnIpCtx.VcsProvider.Capabilities.UsesInPlaceWorkspace);

        TaskItem svnIpDeferred = svnIpCtx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "SvnInPlace次优单",
            Priority = 300,
            AdapterName = AdapterConsts.ADAPTER_ANTIGRAVITY,
            PublishImmediately = true
        });
        svnIpCtx.BoardService.ClaimSpecificQueuedTask(svnIpDeferred.Id);
        svnIpCtx.BoardService.BindExecutionContext(svnIpDeferred.Id, "agy-svnip-2", "svnip-2", null, null);
        svnIpCtx.BoardService.MarkTaskUserPaused(svnIpDeferred.Id, "休眠挂起", "test");

        TaskItem svnIpTask = await PrepareRunningIsolatedTaskAsync(svnIpCtx, "SvnInPlace高优单", AdapterConsts.ADAPTER_ANTIGRAVITY, "agy-svnip-1", priority: 850);
        File.WriteAllText(Path.Combine(svnIpTask.WorktreePath!, "src", "svn_ip.txt"), "svn-inplace-wip\n", Encoding.UTF8);

        // 全局休眠：三大非 Git 组合的工作区/备份与 WIP 文件均完整保留
        HibernateOperationReport suspendReport = await coordinator.SuspendAsync(scope: "all", reason: "Directory/SVN全模式休眠");
        Assert.Equal(3, suspendReport.PausedRepoCount);
        Assert.Equal(3, suspendReport.SuspendedTaskCount);

        Assert.Equal("dir-inplace-wip\n", File.ReadAllText(Path.Combine(dirInPlaceRoot, "src", "app.txt")));
        Assert.True(await dirIpCtx.VcsProvider.HasActiveWorkspaceAsync(dirIpCtx.BoardService.GetTaskDetail(dirIpTask.Id)!.Task, CancellationToken.None));

        Assert.Equal("svn-iso-wip\n", File.ReadAllText(Path.Combine(svnIsoTask.WorktreePath!, "src", "svn_iso.txt")));
        Assert.True(await svnIsoCtx.VcsProvider.HasActiveWorkspaceAsync(svnIsoCtx.BoardService.GetTaskDetail(svnIsoTask.Id)!.Task, CancellationToken.None));

        Assert.Equal("svn-inplace-wip\n", File.ReadAllText(Path.Combine(svnIpRoot, "src", "svn_ip.txt")));
        Assert.True(await svnIpCtx.VcsProvider.HasActiveWorkspaceAsync(svnIpCtx.BoardService.GetTaskDetail(svnIpTask.Id)!.Task, CancellationToken.None));

        // 全局恢复：高优单注入 VCS 中立断点摘要续跑，InPlaceBackup 次优单严格因单占位约束延后
        ResumeOperationReport resumeReport = await coordinator.ResumeAsync(scope: "all", reason: "Directory/SVN恢复");
        Assert.Equal(3, resumeReport.ResumedFreshSessionCount);
        Assert.Equal(2, resumeReport.DeferredByConcurrencyCount);
        Assert.Empty(resumeReport.Errors);

        Assert.Equal(Enum_WaitKind.UserPaused, dirIpCtx.BoardService.GetTaskDetail(dirIpDeferred.Id)!.Task.WaitKind);
        Assert.Equal(Enum_WaitKind.UserPaused, svnIpCtx.BoardService.GetTaskDetail(svnIpDeferred.Id)!.Task.WaitKind);

        Assert.Contains(agy.LaunchedRequests, r => r.Task.Id == dirIpTask.Id && r.Prompt.Contains("src/app.txt"));
        Assert.Contains(agy.LaunchedRequests, r => r.Task.Id == svnIsoTask.Id && r.Prompt.Contains("src/svn_iso.txt"));
        Assert.Contains(agy.LaunchedRequests, r => r.Task.Id == svnIpTask.Id && r.Prompt.Contains("src/svn_ip.txt"));
    }

    // 行为: AgentBoard/ResumeAsync与运行中的TaskScheduler并发无竞态，且手动休眠/恢复对账性能预设避免重启后脑裂
    [Fact]
    public async Task Resume_DoesNotRaceWithActiveScheduler_AndManualHibernateReconcilesPerformancePlanAcrossRestart()
    {
        StubHarnessAdapter paseo = new(AdapterConsts.ADAPTER_PASEO, supportsInterruptWithoutArchive: true, supportsSessionResume: true, sendPromptResult: true);
        (BoardRepositoryManager manager, SessionHibernateCoordinator coordinator) = CreateManagerAndCoordinator("home-race-reconcile", paseo);

        string repoRoot = CreateDirectoryRepo("dir-race", ("main.txt", "v0\n"));
        BoardRepositorySummary summary = await manager.AddOrCreateRepositoryAsync(
            repoRoot, name: "RaceRepo", vcsKind: Enum_VcsKind.Directory, activate: true);
        BoardRepositoryContext ctx = manager.ResolveRequiredContext(summary.Id);
        ctx.RuntimeController.UpdateRuntimeSettings(dispatchPaused: false, maxConcurrency: 2);

        string planStorePath = Path.Combine(_tempDir, "reconcile-perf-plans.json");
        PerformancePlanService planService = new(
            planStorePath,
            runtime: null,
            manager.Notifier,
            new FakeCpuController(100),
            new FakeNotificationSender(),
            runtimeControllersProvider: () => manager.GetAllRuntimeControllers(),
            hibernateCoordinator: coordinator);
        manager.AttachPerformancePlanService(planService);
        ctx.RuntimeController.SetManualRuntimeSettingsReconciler(r => planService.ReconcileActivePresetWithRuntime(r));
        planService.ApplyRecommendedTemplate(replaceExisting: true);

        // SavePreset 禁止矛盾组合：SuspendActiveSessions=false 且 DispatchPaused=true
        Assert.Throws<ArgumentException>(() => planService.SavePreset(new PerformancePreset
        {
            Name = "反向矛盾预设",
            DispatchPaused = true,
            SuspendActiveSessions = false
        }));

        // 1) 应用【白天满负荷】-> 手动触发全局休眠 -> ActivePresetId 必须被对账清除且重启后保持 HibernateActive=true & DispatchPaused=true
        await planService.ApplyPresetManuallyAsync("tpl-day-full", sendSystemNotification: false, CancellationToken.None);
        Assert.Equal("tpl-day-full", planService.GetSnapshot().ActivePresetId);

        TaskItem t1 = await PrepareRunningIsolatedTaskAsync(ctx, "高优休眠单1", AdapterConsts.ADAPTER_PASEO, "race-s1", priority: 900);
        TaskItem t2 = await PrepareRunningIsolatedTaskAsync(ctx, "高优休眠单2", AdapterConsts.ADAPTER_PASEO, "race-s2", priority: 800);
        TaskItem queuedNew = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "低优新排队单",
            Priority = 100,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            PublishImmediately = true
        });

        await coordinator.SuspendAsync(scope: "all", reason: "手动休眠对账验证", triggeredBy: "manual");
        Assert.Null(planService.GetSnapshot().ActivePresetId);

        string runtimeStatePath = Path.Combine(ctx.Config.ResolveDataDirectoryPath(), BoardRuntimeController.RUNTIME_STATE_FILE_NAME);
        BoardRuntimeController restartedAfterHibernate = new(ctx.Config, new BoardChangeNotifier(), runtimeStatePath);
        planService.ApplyActivePresetRuntimeTo(restartedAfterHibernate);
        Assert.True(restartedAfterHibernate.HibernateActive);
        Assert.True(restartedAfterHibernate.DispatchPaused);

        // 2) 启动真实 TaskSchedulerBackgroundService 并发监听，再触发 ResumeAsync：不得出现同工单竞态报错，且休眠单占满 2 槽优先于低优新单
        using TaskSchedulerBackgroundService activeScheduler = new(
            ctx.BoardService,
            ctx.Coordinator,
            manager.Notifier,
            NullLogger<TaskSchedulerBackgroundService>.Instance);
        using CancellationTokenSource workerCts = new();
        await activeScheduler.StartAsync(workerCts.Token);
        try
        {
            ResumeOperationReport resumeReport = await coordinator.ResumeAsync(scope: "all", reason: "并发安全恢复", triggeredBy: "manual");
            Assert.Empty(resumeReport.Errors);
            Assert.Equal(2, resumeReport.ResumedInPlaceCount);
            Assert.Equal(Enum_TaskStatus.Running, ctx.BoardService.GetTaskDetail(t1.Id)!.Task.Status);
            Assert.Equal(Enum_TaskStatus.Running, ctx.BoardService.GetTaskDetail(t2.Id)!.Task.Status);
            Assert.Equal(Enum_TaskStatus.Queued, ctx.BoardService.GetTaskDetail(queuedNew.Id)!.Task.Status);
        }
        finally
        {
            workerCts.Cancel();
            await activeScheduler.StopAsync(CancellationToken.None);
        }

        // 3) 应用连带休眠预设 -> 手动点击恢复全部 -> 重启后绝不被旧预设静默重暂停
        PerformancePreset pausePreset = planService.GetSnapshot().Presets.First(p => p.Id == "tpl-pause-ai");
        pausePreset.SuspendActiveSessions = true;
        planService.SavePreset(pausePreset);
        await planService.ApplyPresetManuallyAsync("tpl-pause-ai", sendSystemNotification: false, CancellationToken.None);
        Assert.Equal("tpl-pause-ai", planService.GetSnapshot().ActivePresetId);

        await coordinator.ResumeAsync(scope: "all", reason: "手动解除预设休眠", triggeredBy: "manual");
        Assert.Null(planService.GetSnapshot().ActivePresetId);

        BoardRuntimeController restartedAfterResume = new(ctx.Config, new BoardChangeNotifier(), runtimeStatePath);
        planService.ApplyActivePresetRuntimeTo(restartedAfterResume);
        Assert.False(restartedAfterResume.HibernateActive);
        Assert.False(restartedAfterResume.DispatchPaused);
    }

    // 行为: AgentBoard/WorkflowStartupRecoveryService重启不破坏UserPaused工作流工单，且工作流新会话兜底失败安全回滚至UserPaused
    [Fact]
    public async Task WorkflowStartupRecovery_PreservesUserPaused_AndFreshResumeFailureRollsBackToUserPaused()
    {
        StubHarnessAdapter claude = new(AdapterConsts.ADAPTER_CLAUDE_CODE, supportsInterruptWithoutArchive: true, supportsSessionResume: true, sendPromptResult: false);
        (BoardRepositoryManager manager, SessionHibernateCoordinator coordinator) = CreateManagerAndCoordinator("home-wf-audit", claude);

        string repoRoot = CreateDirectoryRepo("dir-wf-audit", ("app.cs", "// init\n"));
        BoardRepositorySummary summary = await manager.AddOrCreateRepositoryAsync(
            repoRoot, name: "WfAuditRepo", vcsKind: Enum_VcsKind.Directory, activate: true);
        BoardRepositoryContext ctx = manager.ResolveRequiredContext(summary.Id);

        TaskItem wfTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "工作流重启与回滚验证",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "builtin:quick-bugfix",
            AdapterName = AdapterConsts.ADAPTER_CLAUDE_CODE,
            PublishImmediately = true
        });
        TaskItem claimed = ctx.BoardService.ClaimSpecificQueuedTask(wfTask.Id);
        await ctx.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        // 1) 休眠后模拟将工作流处于 WaitingVerify（TestRunId 已因休眠清空），运行启动恢复服务：严禁把 UserPaused 重置为 Queued
        await coordinator.SuspendAsync(scope: "all", reason: "工作流启动恢复验证");
        WorkflowRunRecord activeRun = ctx.WorkflowRunRepository.GetActiveRunByTaskId(wfTask.Id)!;
        activeRun.Status = WorkflowRunStatus.WaitingVerify;
        ctx.WorkflowRunRepository.UpdateRun(activeRun);

        WorkflowStartupRecoveryService recovery = new(
            ctx.BoardService,
            ctx.WorkflowRunRepository,
            ctx.WorkflowCoordinator,
            NullLogger<WorkflowStartupRecoveryService>.Instance,
            ctx.TestQueueService);
        WorkflowStartupRecoveryReport recoveryReport = await recovery.RecoverBeforeWorkersStartAsync(CancellationToken.None);
        Assert.Equal(0, recoveryReport.ResumedServerSteps);
        Assert.Equal(0, recoveryReport.RequeuedInterruptedAgentRuns);
        TaskItem afterRecovery = ctx.BoardService.GetTaskDetail(wfTask.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Waiting, afterRecovery.Status);
        Assert.Equal(Enum_WaitKind.UserPaused, afterRecovery.WaitKind);

        // 2) 还原为 Running（Agent 步骤），制造新会话兜底 Launch 瞬时失败：工单与工作流运行均不得标为 Failed，须安全回滚至 UserPaused
        activeRun.Status = WorkflowRunStatus.Running;
        ctx.WorkflowRunRepository.UpdateRun(activeRun);
        claude.SendPromptResult = false;
        claude.ThrowOnLaunch = true;

        ResumeOperationReport failedResume = await coordinator.ResumeAsync(scope: "all", reason: "测试工作流兜底失败回滚");
        Assert.Single(failedResume.Errors);
        TaskItem afterFailedResume = ctx.BoardService.GetTaskDetail(wfTask.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Waiting, afterFailedResume.Status);
        Assert.Equal(Enum_WaitKind.UserPaused, afterFailedResume.WaitKind);
        WorkflowRunRecord? runAfterFailedResume = ctx.WorkflowRunRepository.GetActiveRunByTaskId(wfTask.Id);
        Assert.NotNull(runAfterFailedResume);
        Assert.False(runAfterFailedResume!.IsTerminal);
    }

    // 行为: AgentBoard/GetStatusSnapshot反映实时合并与人工停止安全关机态且Resume清理旧报告，调度器跳过单单恢复失败不饿死后续休眠单
    [Fact]
    public async Task GetStatusSnapshot_TracksLivePendingMergesAndManualStop_AndSchedulerSkipsFailedUserPaused()
    {
        StubHarnessAdapter agy = new(AdapterConsts.ADAPTER_ANTIGRAVITY, supportsInterruptWithoutArchive: false, supportsSessionResume: false, sendPromptResult: false);
        StubHarnessAdapter paseo = new(AdapterConsts.ADAPTER_PASEO, supportsInterruptWithoutArchive: true, supportsSessionResume: true, sendPromptResult: true);
        (BoardRepositoryManager manager, SessionHibernateCoordinator coordinator) = CreateManagerAndCoordinator("home-status-starve", agy, paseo);

        string repoRoot = CreateDirectoryRepo("dir-status", ("a.txt", "1\n"));
        BoardRepositorySummary summary = await manager.AddOrCreateRepositoryAsync(
            repoRoot, name: "StatusRepo", vcsKind: Enum_VcsKind.Directory, activate: true);
        BoardRepositoryContext ctx = manager.ResolveRequiredContext(summary.Id);
        ctx.RuntimeController.UpdateRuntimeSettings(dispatchPaused: false, maxConcurrency: 2);

        // 1) 在途合并超时 -> PendingMerges 非空且 SafeToShutdown=false；合并结束后刷新状态 -> PendingMerges 立即清零
        ctx.RuntimeController.SetActiveMergeTaskId(777);
        HibernateOperationReport timeoutSuspend = await coordinator.SuspendAsync(
            scope: "all", reason: "实时合并状态验证", drainMergeTimeoutSeconds: 0);
        Assert.False(timeoutSuspend.SafeToShutdown);
        HibernateStatusSnapshot statusWhileMerging = coordinator.GetStatusSnapshot("all");
        Assert.Single(statusWhileMerging.PendingMerges);
        Assert.False(statusWhileMerging.SafeToShutdown);

        ctx.RuntimeController.SetActiveMergeTaskId(null);
        HibernateStatusSnapshot statusAfterMergeDone = coordinator.GetStatusSnapshot("all");
        Assert.Empty(statusAfterMergeDone.PendingMerges);
        Assert.True(statusAfterMergeDone.SafeToShutdown);

        await coordinator.ResumeAsync(scope: "all", reason: "清理合并测试态");
        Assert.Null(coordinator.GetStatusSnapshot("all").LastSuspendReport);

        // 2) Antigravity 需人工停止项存在时，GetStatusSnapshot.SafeToShutdown 必须为 false（与横幅一致）
        TaskItem agyTask = await PrepareRunningIsolatedTaskAsync(ctx, "Agy高优单", AdapterConsts.ADAPTER_ANTIGRAVITY, "agy-live-1", priority: 900);
        TaskItem paseoTask = await PrepareRunningIsolatedTaskAsync(ctx, "Paseo次优单", AdapterConsts.ADAPTER_PASEO, "paseo-live-2", priority: 500);
        await coordinator.SuspendAsync(scope: "all", reason: "Agy人工停止一致性");

        HibernateStatusSnapshot agyStatus = coordinator.GetStatusSnapshot("all");
        Assert.Single(agyStatus.ManualStopRequired);
        Assert.False(agyStatus.SafeToShutdown);

        // 3) 调度器延后恢复时，若最高优先级 UserPaused 工单（agyTask）恢复失败，不得 break 饿死后续可恢复的 paseoTask
        agy.ThrowOnLaunch = true;
        ctx.RuntimeController.SetHibernateState(hibernateActive: false, dispatchPaused: false, queuesPaused: false, persist: false);
        using TaskSchedulerBackgroundService schedulerBg = new(
            ctx.BoardService,
            ctx.Coordinator,
            manager.Notifier,
            NullLogger<TaskSchedulerBackgroundService>.Instance);
        await schedulerBg.DispatchAvailableTasksAsync(CancellationToken.None);

        Assert.Equal(Enum_TaskStatus.Waiting, ctx.BoardService.GetTaskDetail(agyTask.Id)!.Task.Status);
        Assert.Equal(Enum_WaitKind.UserPaused, ctx.BoardService.GetTaskDetail(agyTask.Id)!.Task.WaitKind);
        Assert.Equal(Enum_TaskStatus.Running, ctx.BoardService.GetTaskDetail(paseoTask.Id)!.Task.Status);
    }

    private (BoardRepositoryManager Manager, SessionHibernateCoordinator Coordinator) CreateManagerAndCoordinator(
        string userHomeName,
        params IHarnessAdapter[] adapters)
        => CreateManagerAndCoordinator(userHomeName, processRunner: null, adapters);

    private (BoardRepositoryManager Manager, SessionHibernateCoordinator Coordinator) CreateManagerAndCoordinator(
        string userHomeName,
        IProcessRunner? processRunner,
        params IHarnessAdapter[] adapters)
    {
        string userHome = Path.Combine(_tempDir, userHomeName);
        Directory.CreateDirectory(userHome);
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new(adapters);
        IProcessRunner effectiveRunner = processRunner ?? new ProcessRunner();
        BoardLogStore globalLogStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"));
        BoardRepositoryManager manager = new(
            userConfigStore,
            notifier,
            registry,
            effectiveRunner,
            globalLogStore,
            NullLoggerFactory.Instance);
        SessionHibernateCoordinator coordinator = new(manager, NullLogger<SessionHibernateCoordinator>.Instance);
        manager.AttachHibernateCoordinator(coordinator);
        _disposables.Add(new AsyncCleanup(() => DisposeManagerAsync(manager)));
        return (manager, coordinator);
    }

    private static async Task DisposeManagerAsync(BoardRepositoryManager manager)
    {
        foreach (BoardRepositoryContext ctx in manager.GetAllLoadedContexts())
        {
            await ctx.DisposeAsync().ConfigureAwait(false);
        }
    }

    private string CreateDirectoryRepo(string folderName, params (string RelPath, string Content)[] files)
    {
        string root = Path.Combine(_tempDir, folderName);
        Directory.CreateDirectory(root);
        foreach ((string rel, string content) in files)
        {
            string full = Path.Combine(root, rel.Replace('/', Path.DirectorySeparatorChar));
            Directory.CreateDirectory(Path.GetDirectoryName(full)!);
            File.WriteAllText(full, content, Encoding.UTF8);
        }

        return root;
    }

    private async Task<string> CreateRealGitRepoAsync(string folderName)
    {
        string root = Path.Combine(_tempDir, folderName);
        Directory.CreateDirectory(root);
        ProcessRunner runner = new();
        await RunGitAsync(runner, root, "init", "-b", "main");
        await RunGitAsync(runner, root, "config", "user.name", "AgentBoardTest");
        await RunGitAsync(runner, root, "config", "user.email", "test@agentboard.local");
        File.WriteAllText(Path.Combine(root, "README.md"), "# test\n", Encoding.UTF8);
        await RunGitAsync(runner, root, "add", ".");
        await RunGitAsync(runner, root, "commit", "-m", "initial");
        return root;
    }

    private static async Task RunGitAsync(ProcessRunner runner, string cwd, params string[] args)
    {
        var result = await runner.RunAsync("git", args, cwd, timeout: TimeSpan.FromSeconds(15), cancellationToken: CancellationToken.None);
        Assert.Equal(0, result.ExitCode);
    }

    private static async Task<TaskItem> PrepareRunningIsolatedTaskAsync(
        BoardRepositoryContext ctx,
        string title,
        string adapterName,
        string sessionId,
        int priority = 500)
    {
        TaskItem created = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = title,
            Priority = priority,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = adapterName,
            PublishImmediately = true
        });
        TaskItem claimed = ctx.BoardService.ClaimSpecificQueuedTask(created.Id);
        var lease = await ctx.VcsProvider.IsolateAsync(claimed, CancellationToken.None);
        ctx.BoardService.BindWorktreeLocation(claimed.Id, lease.BranchName, lease.WorkspacePath, lease.BaselineId);
        return ctx.BoardService.BindExecutionContext(claimed.Id, sessionId, title, lease.BranchName, lease.WorkspacePath);
    }

    private static async Task<JsonDocument> CallMcpToolAsync(
        MultiRepoMcpDispatcher dispatcher,
        string toolName,
        object arguments)
    {
        string requestJson = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new
            {
                name = toolName,
                arguments
            }
        });

        string? responseJson = await dispatcher.HandleJsonRpcAsync(requestJson, CancellationToken.None);
        Assert.False(string.IsNullOrWhiteSpace(responseJson));
        using JsonDocument envelope = JsonDocument.Parse(responseJson!);
        JsonElement result = envelope.RootElement.GetProperty("result");
        Assert.False(result.TryGetProperty("isError", out JsonElement isErr) && isErr.GetBoolean(), responseJson);
        string payloadText = result.GetProperty("content")[0].GetProperty("text").GetString()!;
        return JsonDocument.Parse(payloadText);
    }

    private sealed class StubHarnessAdapter : IHarnessAdapter
    {
        private int _launchCounter;

        public StubHarnessAdapter(
            string name,
            bool supportsInterruptWithoutArchive,
            bool supportsSessionResume,
            bool sendPromptResult)
        {
            Name = name;
            SendPromptResult = sendPromptResult;
            Capabilities = new HarnessCapabilities
            {
                DisplayName = name,
                SupportsInterruptWithoutArchive = supportsInterruptWithoutArchive,
                SupportsSessionResume = supportsSessionResume,
                PromptProfile = new HarnessPromptProfile
                {
                    SupportsInterruptWithoutArchive = supportsInterruptWithoutArchive,
                    SupportsSessionResume = supportsSessionResume
                }
            };
        }

        public string Name { get; }
        public bool IsAvailable { get; set; } = true;
        public string StatusSummary => "OK";
        public HarnessCapabilities Capabilities { get; }
        public bool SendPromptResult { get; set; }
        public bool ThrowOnLaunch { get; set; }
        public ConcurrentBag<string> CancelledSessions { get; } = [];
        public ConcurrentBag<(string SessionId, string Prompt)> SentPrompts { get; } = [];
        public ConcurrentBag<AdapterLaunchRequest> LaunchedRequests { get; } = [];

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            if (ThrowOnLaunch)
            {
                throw new InvalidOperationException($"Simulated launch failure for {Name}");
            }

            LaunchedRequests.Add(request);
            int seq = Interlocked.Increment(ref _launchCounter);
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = $"{Name}-fresh-{seq}",
                SessionTitle = request.SessionTitle
            });
        }

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            SentPrompts.Add((sessionId, prompt));
            return Task.FromResult(SendPromptResult);
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
        {
            return Task.FromResult(new AdapterSessionStatus
            {
                RunState = Enum_SessionRunState.Running
            });
        }

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
        {
            CancelledSessions.Add(sessionId);
            return Task.FromResult(true);
        }

        public string BuildSessionOpenHint(string sessionId) => $"{Name}://{sessionId}";
    }

    private sealed class FakeCpuController : ISystemCpuPerformanceController
    {
        public FakeCpuController(int initialPercent) => CurrentPercent = initialPercent;
        public int CurrentPercent { get; private set; }
        public bool IsSupported => true;
        public Task<int?> GetMaxCpuPerformancePercentAsync(CancellationToken cancellationToken) => Task.FromResult<int?>(CurrentPercent);
        public Task<(bool Succeeded, string? ErrorMessage)> SetMaxCpuPerformancePercentAsync(int percent, CancellationToken cancellationToken)
        {
            CurrentPercent = percent;
            return Task.FromResult<(bool, string?)>((true, null));
        }
    }

    private sealed class FakeNotificationSender : ISystemNotificationSender
    {
        public bool IsSupported => true;
        public List<(string Title, string Body)> SentMessages { get; } = [];
        public Task<(bool Succeeded, string? ErrorMessage)> SendAsync(string title, string body, CancellationToken cancellationToken)
        {
            SentMessages.Add((title, body));
            return Task.FromResult<(bool, string?)>((true, null));
        }
    }

    private sealed class StubSvnProcessRunner : IProcessRunner
    {
        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            if (arguments.Count >= 2 && arguments[0] == "info" && arguments[1] == "--show-item")
            {
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "108\n" });
            }

            if (arguments.Count >= 1 && arguments[0] == "status")
            {
                string targetFile = Path.Combine(workingDirectory, "src", "svn_ip.txt");
                string statusOutput = File.Exists(targetFile) && File.ReadAllText(targetFile).Contains("svn-inplace-wip", StringComparison.Ordinal)
                    ? "M       src/svn_ip.txt\n"
                    : string.Empty;
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = statusOutput });
            }

            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
    }

    private sealed class AsyncCleanup : IAsyncDisposable
    {
        private readonly Func<Task> _cleanup;
        public AsyncCleanup(Func<Task> cleanup) => _cleanup = cleanup;
        public ValueTask DisposeAsync() => new(_cleanup());
    }
}
