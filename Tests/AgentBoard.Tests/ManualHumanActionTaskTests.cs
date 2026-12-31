using System.Collections.Concurrent;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Services;
using AgentBoard.Protocol;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class ManualHumanActionTaskTests : IDisposable
{
    private readonly string _tempRoot;

    public ManualHumanActionTaskTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-manual-task-{Guid.NewGuid():N}");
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
            // 忽略临时目录清理竞争
        }
    }

    [Fact]
    public async Task ManualTask_FullDagLifecycle_UnlocksFromUpstream_PassesHandoffToDownstream_AndNeverSchedulesAi()
    {
        string repoDir = Path.Combine(_tempRoot, "dir-repo");
        string dataDir = Path.Combine(_tempRoot, "dir-data");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);

        BoardProjectConfig config = new()
        {
            RepositoryId = "manual-dir-repo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            BaseBranch = "main",
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
            RequireWalkthroughByDefault = true,
            AutoMergeByDefault = true,
            DefaultAdapter = "fake",
            DefaultModel = "fake-model"
        };

        SqliteTaskRepository repo = new(config.ResolveDatabasePath());
        repo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(repo, config, notifier);

        List<long> notifiedReadyIds = [];
        board.HumanActionReady += task => notifiedReadyIds.Add(task.Id);

        FakeHarnessAdapter fakeAdapter = new("fake");
        HarnessAdapterRegistry registry = new([fakeAdapter]);
        TaskExecutionCoordinator coordinator = new(
            board,
            gitManager: null,
            registry,
            new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance);

        // 1) 上游 AI 工单
        TaskItem upstreamAi = board.CreateTask(new CreateTaskRequest
        {
            Title = "AI 实现核心改动",
            Description = "实现功能并验证",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            RequireWalkthrough = false,
            PublishImmediately = true
        });
        Assert.Equal(Enum_TaskStatus.Queued, upstreamAi.Status);

        // 2) 中游【人工参与】工单（依赖上游 AI）
        TaskItem manualTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "人工审核并推送受保护分支",
            Description = "## 检查清单\n- [ ] 审核 Diff\n- [ ] 推送受保护分支",
            ExecutionMode = Enum_ExecutionMode.Manual,
            DependencyIds = [upstreamAi.Id],
            PublishImmediately = true
        });
        Assert.Equal(Enum_TaskStatus.Blocked, manualTask.Status);
        Assert.Equal(Enum_WaitKind.None, manualTask.WaitKind);
        Assert.False(manualTask.RequireWalkthrough);
        Assert.False(manualTask.AutoMerge);
        Assert.False(TaskStateMachine.OccupiesExecutionSlot(manualTask));
        Assert.False(board.RequiresInPlaceWorkspace(manualTask));
        Assert.Empty(notifiedReadyIds);

        // 3) 下游 AI 工单（依赖人工工单）
        TaskItem downstreamAi = board.CreateTask(new CreateTaskRequest
        {
            Title = "AI 执行发布后回归验证",
            Description = "确认生产配置生效",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            DependencyIds = [manualTask.Id],
            PublishImmediately = true
        });
        Assert.Equal(Enum_TaskStatus.Blocked, downstreamAi.Status);

        // 4) 完成上游 AI 工单 -> 人工工单直接进入 Waiting(HumanAction) 且触发就绪事件
        TaskItem? claimedUpstream = board.TryClaimNextQueuedTask(coordinator.CanDispatchTask);
        Assert.NotNull(claimedUpstream);
        Assert.Equal(upstreamAi.Id, claimedUpstream!.Id);

        board.MarkCompletedManually(upstreamAi.Id, "abc123456789", "核心逻辑已实现");

        TaskItem manualAfterUnlock = board.GetTaskDetail(manualTask.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Waiting, manualAfterUnlock.Status);
        Assert.Equal(Enum_WaitKind.HumanAction, manualAfterUnlock.WaitKind);
        Assert.False(TaskStateMachine.OccupiesExecutionSlot(manualAfterUnlock));
        Assert.Contains(manualTask.Id, notifiedReadyIds);

        // 5) 调度器绝不会认领或派发人工工单，且不会在无会话自检或超时清扫中破坏其 Waiting(HumanAction) 状态
        Assert.False(coordinator.CanDispatchTask(manualAfterUnlock));
        Assert.Null(board.TryClaimNextQueuedTask(coordinator.CanDispatchTask));
        Assert.Throws<InvalidOperationException>(() => board.ClaimSpecificQueuedTask(manualTask.Id, coordinator.CanDispatchTask));
        Assert.Empty(board.RecoverOrphanedClaimedTasks("startup check"));
        Assert.Throws<InvalidOperationException>(() => board.MarkPlanSubmitted(manualTask.Id, "plan", planDocPath: null));
        Assert.Throws<InvalidOperationException>(() => board.MarkSubmittedForMerge(manualTask.Id, "merge"));
        Assert.Throws<InvalidOperationException>(() => board.RequeueActiveOrStaleTask(manualTask.Id));
        Assert.Throws<InvalidOperationException>(() => board.MarkTaskUserPaused(manualTask.Id));

        // 6) 在 Waiting(HumanAction) 状态下支持动态编辑前置依赖（加未完成前置 -> 退回 Blocked；移除 -> 回到 Waiting(HumanAction)）
        TaskItem extraDep = board.CreateTask(new CreateTaskRequest
        {
            Title = "临时补充前置",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            PublishImmediately = true
        });
        TaskItem blockedAgain = board.UpdateTask(manualTask.Id, new UpdateTaskRequest
        {
            DependencyIds = [upstreamAi.Id, extraDep.Id]
        });
        Assert.Equal(Enum_TaskStatus.Blocked, blockedAgain.Status);
        Assert.Equal(Enum_WaitKind.None, blockedAgain.WaitKind);

        // 撤销 extraDep 并解绑依赖 -> 人工工单自动重新进入 Waiting(HumanAction)
        board.CancelTask(extraDep.Id, Enum_CancelCascadePolicy.DetachDependents, "无需补充前置");
        TaskItem backToHumanWaiting = board.GetTaskDetail(manualTask.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Waiting, backToHumanWaiting.Status);
        Assert.Equal(Enum_WaitKind.HumanAction, backToHumanWaiting.WaitKind);

        // 7) 人工确认完成（不填 commitHash 时不伪造基线提交哈希；填写备注会带入下游 AI 上下文）
        TaskItem completedManual = await coordinator.CompleteTaskManuallyAsync(
            manualTask.Id,
            commitHash: null,
            completionSummary: "已审核通过并在控制台完成受保护分支配置",
            autoDetected: false,
            CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Done, completedManual.Status);
        Assert.Null(completedManual.MergedCommitHash);
        Assert.Equal("已审核通过并在控制台完成受保护分支配置", completedManual.CompletionSummary);

        // 8) 下游 AI 工单自动解锁为 Queued，且其派发提示词携带人工处理备注
        TaskDetailSnapshot downstreamDetail = board.GetTaskDetail(downstreamAi.Id)!;
        Assert.Equal(Enum_TaskStatus.Queued, downstreamDetail.Task.Status);
        string downstreamPrompt = TaskPromptBuilder.BuildInitialPrompt(
            downstreamDetail,
            config,
            worktreePath: null,
            branchName: null,
            vcsCapabilities: VcsCapabilities.DirectoryDefault);
        Assert.Contains("已审核通过并在控制台完成受保护分支配置", downstreamPrompt, StringComparison.Ordinal);
        Assert.Empty(fakeAdapter.LaunchedRequests);
    }

    [Fact]
    public async Task ManualTask_SecurityGate_BlocksAiCliAndMcpComplete_AllowsAiCreateUpdateCancel_AndAllowsHumanUiComplete()
    {
        string userHome = Path.Combine(_tempRoot, "user-home");
        string repoDir = Path.Combine(_tempRoot, "git-repo");
        ProcessRunner processRunner = new();
        await TestGitHelper.InitRepoAsync(processRunner, repoDir);
        File.WriteAllText(Path.Combine(repoDir, "README.md"), "# manual test\n");
        await TestGitHelper.CommitAllAsync(processRunner, repoDir, "init");

        UserBoardConfigStore userStore = new(userHome);
        BoardChangeNotifier notifier = new();
        FakeHarnessAdapter fakeAdapter = new("fake");
        HarnessAdapterRegistry registry = new([fakeAdapter]);
        BoardLogStore logStore = new(Path.Combine(_tempRoot, "logs"), Path.Combine(_tempRoot, "test-logs"));
        RecordingNotificationSender notificationSender = new();

        await using BoardRepositoryManager repoManager = new(
            userStore,
            notifier,
            registry,
            processRunner,
            logStore,
            NullLoggerFactory.Instance,
            notificationSender);

        BoardRepositorySummary reg = await repoManager.AddOrCreateRepositoryAsync(repoDir, name: "ManualRepo", activate: true);
        MultiRepoMcpDispatcher dispatcher = new(repoManager, NullLogger<MultiRepoMcpDispatcher>.Instance);
        DateTimeOffset now = DateTimeOffset.UtcNow;
        McpSessionState uiSession = new("ui-sess-1", SupportsMcpAppUi: true, "2025-03-26", "TestUi", "1.0", now, now);
        McpSessionState aiSession = new("ai-sess-1", SupportsMcpAppUi: false, "2025-03-26", "TestAi", "1.0", now, now);

        // 1) AI 通过 CLI 通道可以创建 Manual 工单并立即发布进入 Waiting(HumanAction)
        JsonElement createArgs = ParseJson(new
        {
            title = "需要人类授权的生产配置",
            description = "请在生产环境配置 Webhook Secret",
            executionMode = "Manual",
            publishImmediately = true
        });
        ToolInvocationResult createRes = await dispatcher.InvokeToolAsync(
            "board_create_task",
            createArgs,
            new ToolInvocationContext(ToolInvocationChannel.Cli, Session: null, ExplicitRepoId: reg.Id),
            CancellationToken.None);
        Assert.True(createRes.Ok, createRes.ErrorMessage);
        long manualTaskId = ExtractTaskId(createRes.Data);

        BoardRepositoryContext ctx = repoManager.ResolveRequiredContext(reg.Id);
        TaskItem created = ctx.BoardService.GetTaskDetail(manualTaskId)!.Task;
        Assert.Equal(Enum_ExecutionMode.Manual, created.ExecutionMode);
        Assert.Equal(Enum_TaskStatus.Waiting, created.Status);
        Assert.Equal(Enum_WaitKind.HumanAction, created.WaitKind);

        // 等待异步桌面通知完成（默认开启 NotifyOnHumanActionReady = true）
        await TestAsyncWaitHelper.WaitUntilAsync(
            () => notificationSender.Messages.Count >= 1,
            failureMessage: "等待人工工单异步桌面通知超时");
        Assert.Contains(notificationSender.Messages, m => m.Title.Contains("待人工处理") && m.Message.Contains($"#{manualTaskId}"));

        // 2) AI 通过 CLI 通道可以修改人工工单描述
        ToolInvocationResult updateRes = await dispatcher.InvokeToolAsync(
            "board_update_task",
            ParseJson(new { taskId = manualTaskId, description = "更新后的面向人类的操作指引" }),
            new ToolInvocationContext(ToolInvocationChannel.Cli, Session: null, ExplicitRepoId: reg.Id),
            CancellationToken.None);
        Assert.True(updateRes.Ok, updateRes.ErrorMessage);

        // 3) AI 通过 CLI 通道尝试完成人工工单 -> 必须 403 + HUMAN_ACTION_REQUIRED 拦截！
        ToolInvocationResult cliCompleteRes = await dispatcher.InvokeToolAsync(
            "board_complete_task",
            ParseJson(new { taskId = manualTaskId, summary = "AI 试图代点完成" }),
            new ToolInvocationContext(ToolInvocationChannel.Cli, Session: null, ExplicitRepoId: reg.Id),
            CancellationToken.None);
        Assert.False(cliCompleteRes.Ok);
        Assert.Equal(CliErrorCodes.HUMAN_ACTION_REQUIRED, cliCompleteRes.ErrorCode);
        Assert.Equal(403, cliCompleteRes.SuggestedHttpStatusCode);

        // 4) AI 通过普通 MCP 通道尝试完成人工工单 -> 同样被 403 + HUMAN_ACTION_REQUIRED 拦截！
        ToolInvocationResult mcpCompleteRes = await dispatcher.InvokeToolAsync(
            "board_complete_task",
            ParseJson(new { taskId = manualTaskId, summary = "AI MCP 试图代点完成" }),
            new ToolInvocationContext(ToolInvocationChannel.Mcp, Session: aiSession, ExplicitRepoId: reg.Id),
            CancellationToken.None);
        Assert.False(mcpCompleteRes.Ok);
        Assert.Equal(CliErrorCodes.HUMAN_ACTION_REQUIRED, mcpCompleteRes.ErrorCode);
        Assert.Equal(403, mcpCompleteRes.SuggestedHttpStatusCode);

        // 工单仍处于 Waiting(HumanAction)
        Assert.Equal(Enum_TaskStatus.Waiting, ctx.BoardService.GetTaskDetail(manualTaskId)!.Task.Status);

        // 5) AI 通过 CLI 尝试调用 board_start_task_now(mode=assist) -> 被 403 拦截
        ToolInvocationResult cliAssistRes = await dispatcher.InvokeToolAsync(
            "board_start_task_now",
            ParseJson(new { taskId = manualTaskId, mode = "assist", instruction = "self launch" }),
            new ToolInvocationContext(ToolInvocationChannel.Cli, Session: null, ExplicitRepoId: reg.Id),
            CancellationToken.None);
        Assert.False(cliAssistRes.Ok);
        Assert.Equal(403, cliAssistRes.SuggestedHttpStatusCode);

        // 6) 人类通过看板 UI (McpAppUi) 可以拉起 AI 协助会话，且工单保持 Waiting(HumanAction)
        TaskItem downstream = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "下游回归验证",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            DependencyIds = [manualTaskId],
            PublishImmediately = true
        });

        ToolInvocationResult uiAssistRes = await dispatcher.InvokeToolAsync(
            "board_start_task_now",
            ParseJson(new
            {
                taskId = manualTaskId,
                mode = "assist",
                instruction = "请核查前置接口并调整下游工单描述",
                adapterName = "fake"
            }),
            new ToolInvocationContext(ToolInvocationChannel.McpAppUi, Session: uiSession, ExplicitRepoId: reg.Id),
            CancellationToken.None);
        Assert.True(uiAssistRes.Ok, uiAssistRes.ErrorMessage);
        AdapterLaunchRequest launched = Assert.Single(fakeAdapter.LaunchedRequests);
        Assert.Equal(Enum_ExecutionMode.Manual, launched.ExecutionMode);
        Assert.Null(launched.WorktreePath);
        Assert.Contains(AdapterConsts.TAG_MANUAL_ASSIST, launched.Tags);
        Assert.Contains("请核查前置接口并调整下游工单描述", launched.Prompt, StringComparison.Ordinal);
        Assert.Contains($"#{downstream.Id}", launched.Prompt, StringComparison.Ordinal);
        Assert.Contains("严禁尝试直接将本工单标记完成", launched.Prompt, StringComparison.Ordinal);

        TaskItem afterAssist = ctx.BoardService.GetTaskDetail(manualTaskId)!.Task;
        Assert.Equal(Enum_TaskStatus.Waiting, afterAssist.Status);
        Assert.Equal(Enum_WaitKind.HumanAction, afterAssist.WaitKind);
        Assert.False(string.IsNullOrWhiteSpace(afterAssist.SessionId));
        Assert.Contains(afterAssist.SessionRecords, r => r.StepId == "manual-assist");

        // 7) 人类通过看板 UI (McpAppUi) 确认完成 -> 成功进入 Done 并解锁下游工单！
        ToolInvocationResult uiCompleteRes = await dispatcher.InvokeToolAsync(
            "board_complete_task",
            ParseJson(new
            {
                taskId = manualTaskId,
                summary = "人工已在生产控制台配置完成",
                commitHash = "deadbeef1234"
            }),
            new ToolInvocationContext(ToolInvocationChannel.McpAppUi, Session: uiSession, ExplicitRepoId: reg.Id),
            CancellationToken.None);
        Assert.True(uiCompleteRes.Ok, uiCompleteRes.ErrorMessage);

        TaskItem doneTask = ctx.BoardService.GetTaskDetail(manualTaskId)!.Task;
        Assert.Equal(Enum_TaskStatus.Done, doneTask.Status);
        Assert.Equal("deadbeef1234", doneTask.MergedCommitHash);
        Assert.Equal("人工已在生产控制台配置完成", doneTask.CompletionSummary);
        Assert.Equal(Enum_TaskStatus.Queued, ctx.BoardService.GetTaskDetail(downstream.Id)!.Task.Status);

        // 8) AI 仍可撤销尚未完成的人工工单（符合“仅限制完成”要求）
        TaskItem secondManual = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "待取消的人工工单",
            ExecutionMode = Enum_ExecutionMode.Manual,
            PublishImmediately = true
        });
        ToolInvocationResult aiCancelRes = await dispatcher.InvokeToolAsync(
            "board_cancel_task",
            ParseJson(new { taskId = secondManual.Id, cascadePolicy = "KeepDependentsBlocked", reason = "计划调整取消" }),
            new ToolInvocationContext(ToolInvocationChannel.Cli, Session: null, ExplicitRepoId: reg.Id),
            CancellationToken.None);
        Assert.True(aiCancelRes.Ok, aiCancelRes.ErrorMessage);
        Assert.Equal(Enum_TaskStatus.Cancelled, ctx.BoardService.GetTaskDetail(secondManual.Id)!.Task.Status);
    }

    [Fact]
    public async Task UserConfig_NotifyOnHumanActionReady_DefaultsTrue_PersistsAndControlsSystemNotification()
    {
        string userHome = Path.Combine(_tempRoot, "notify-home");
        string repoDir = Path.Combine(_tempRoot, "notify-dir");
        Directory.CreateDirectory(repoDir);

        UserBoardConfigStore store = new(userHome);
        Assert.True(store.Load().NotifyOnHumanActionReady);

        // 兼容旧配置（不含 notifyOnHumanActionReady 字段）默认开启
        File.WriteAllText(store.ConfigFilePath, """{"version":1,"defaultAdapter":"auto","repositories":[]}""");
        Assert.True(store.Load().NotifyOnHumanActionReady);

        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new FakeHarnessAdapter("fake")]);
        BoardLogStore logStore = new(Path.Combine(_tempRoot, "notify-logs"), Path.Combine(_tempRoot, "notify-test-logs"));
        RecordingNotificationSender sender = new();

        await using BoardRepositoryManager manager = new(
            store,
            notifier,
            registry,
            new ProcessRunner(),
            logStore,
            NullLoggerFactory.Instance,
            sender);

        BoardRepositorySummary reg = await manager.AddOrCreateRepositoryAsync(
            repoDir,
            name: "NotifyDirRepo",
            vcsKind: Enum_VcsKind.Directory,
            activate: true);
        BoardRepositoryContext ctx = manager.ResolveRequiredContext(reg.Id);

        // 默认开启时，发布人工工单触发桌面通知
        TaskItem first = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "首次人工核查",
            ExecutionMode = Enum_ExecutionMode.Manual,
            PublishImmediately = false
        });
        Assert.Equal(Enum_TaskStatus.Draft, first.Status);
        Assert.Empty(sender.Messages);

        ctx.BoardService.PublishTask(first.Id);
        await TestAsyncWaitHelper.WaitUntilAsync(
            () => sender.Messages.Count >= 1,
            failureMessage: "等待首次人工工单桌面通知超时");
        Assert.Single(sender.Messages);

        // 关闭开关并验证持久化与 payload 透出
        manager.UpdateUserPreferencesWithSync(notifyOnHumanActionReady: false);
        Assert.False(store.Load().NotifyOnHumanActionReady);
        using (JsonDocument cfgDoc = JsonDocument.Parse(JsonSerializer.Serialize(manager.BuildUserConfigPayload())))
        {
            Assert.False(cfgDoc.RootElement.GetProperty("notifyOnHumanActionReady").GetBoolean());
        }

        // 关闭后再发布人工工单不应发送桌面通知
        TaskItem second = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "静默人工核查",
            ExecutionMode = Enum_ExecutionMode.Manual,
            PublishImmediately = true
        });
        Assert.Equal(Enum_TaskStatus.Waiting, second.Status);
        Assert.Equal(Enum_WaitKind.HumanAction, second.WaitKind);
        await Task.Delay(200);
        Assert.Single(sender.Messages);

        // 重新开启后恢复通知
        manager.UpdateUserPreferencesWithSync(notifyOnHumanActionReady: true);
        Assert.True(store.Load().NotifyOnHumanActionReady);
        ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "恢复通知人工核查",
            ExecutionMode = Enum_ExecutionMode.Manual,
            PublishImmediately = true
        });
        await TestAsyncWaitHelper.WaitUntilAsync(
            () => sender.Messages.Count >= 2,
            failureMessage: "等待恢复通知后第 2 条桌面通知超时");
        Assert.Equal(2, sender.Messages.Count);
    }

    private static JsonElement ParseJson(object value)
    {
        return JsonDocument.Parse(JsonSerializer.Serialize(value)).RootElement.Clone();
    }

    private static long ExtractTaskId(object? data)
    {
        Assert.NotNull(data);
        using JsonDocument doc = JsonDocument.Parse(JsonSerializer.Serialize(data));
        if (doc.RootElement.TryGetProperty("id", out JsonElement idEl))
        {
            return idEl.GetInt64();
        }
        return doc.RootElement.GetProperty("Id").GetInt64();
    }

    private static Task WaitUntilAsync(Func<bool> predicate, TimeSpan timeout)
        => TestAsyncWaitHelper.WaitUntilAsync(
            predicate,
            timeout: timeout < TestAsyncWaitHelper.DefaultTimeout ? TestAsyncWaitHelper.DefaultTimeout : timeout,
            failureMessage: "等待条件在超时时间内未满足");

    private sealed class RecordingNotificationSender : ISystemNotificationSender
    {
        public bool IsSupported => true;
        public ConcurrentQueue<(string Title, string Message)> Messages { get; } = new();

        public Task<(bool Succeeded, string? ErrorMessage)> SendAsync(
            string title,
            string message,
            CancellationToken cancellationToken)
        {
            Messages.Enqueue((title, message));
            return Task.FromResult<(bool, string?)>((true, null));
        }
    }

    private sealed class FakeHarnessAdapter : IHarnessAdapter
    {
        private int _counter;
        public FakeHarnessAdapter(string name) => Name = name;

        public string Name { get; }
        public bool IsAvailable => true;
        public string StatusSummary => "ready";
        public List<AdapterLaunchRequest> LaunchedRequests { get; } = [];

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            LaunchedRequests.Add(request);
            int seq = Interlocked.Increment(ref _counter);
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = $"fake-session-{seq}",
                SessionTitle = request.SessionTitle
            });
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterSessionStatus
            {
                Title = "fake",
                RunState = Enum_SessionRunState.Idle
            });

        public Task<bool> SendFollowUpAsync(string sessionId, string message, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public Task<bool> ArchiveSessionAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public Task<bool> MarkSessionMergedAsync(string sessionId, string? mergedCommitHash, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public string BuildSessionOpenHint(string sessionId) => $"fake://{sessionId}";
    }
}
