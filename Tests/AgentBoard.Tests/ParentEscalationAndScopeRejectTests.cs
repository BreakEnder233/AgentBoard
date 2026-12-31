using System.Net;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Adapters.RemoteBridge;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class ParentEscalationAndScopeRejectTests : IDisposable
{
    private readonly string _tempRoot;

    public ParentEscalationAndScopeRejectTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"agentboard-parent-esc-{Guid.NewGuid():N}");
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
            // 忽略临时目录清理异常。
        }
    }

    [Fact]
    public async Task RequestExpand_WakesExistingParentDesignerSession_AndRejectNotifiesChildMailbox()
    {
        (BoardProjectConfig config, TaskBoardService board, TaskMessageService messageService, TaskGovernanceService gov, CollaborationWaitHub collabHub, SessionWakeHub wakeHub) =
            CreateServices();

        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "统筹父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "fake",
            PublishImmediately = false
        });
        board.RegisterAssociatedSession(parent.Id, "designer-session-001", "原设计师会话");

        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "子单实现",
            ParentTaskId = parent.Id,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "fake",
            AllowedScopes = ["Engine/src/"],
            PublishImmediately = true
        });

        ParentEscalationEvent? captured = null;
        gov.ParentEscalationRaised += ev => captured = ev;

        var (pending, autoApproved, _) = gov.RequestExpandScope(
            child.Id,
            ["Tools/Testing/TestingBudget.json"],
            "测试预算超标，想修改预算文件");

        Assert.False(autoApproved);
        Assert.Equal(Enum_ScopeRevisionStatus.Pending, pending.Status);
        Assert.NotNull(captured);
        Assert.Equal(parent.Id, captured!.ParentTaskId);
        Assert.Equal(child.Id, captured.ChildTaskId);
        Assert.Equal("ScopeExpandPending", captured.EscalationKind);
        Assert.Equal(pending.Id, captured.PendingScopeRevisionId);

        FakeHarnessAdapter adapter = new(sendPromptResult: true);
        ParentEscalationCoordinator escalationCoordinator = new(
            board,
            new HarnessAdapterRegistry([adapter]),
            collabHub,
            wakeHub,
            NullLogger.Instance);

        bool woke = await escalationCoordinator.TryWakeParentDesignerAsync(captured, CancellationToken.None);
        Assert.True(woke);
        Assert.Single(adapter.SentPrompts);
        Assert.Equal("designer-session-001", adapter.SentPrompts[0].SessionId);
        Assert.Contains("agentboard gov reject-expand", adapter.SentPrompts[0].Prompt, StringComparison.Ordinal);
        Assert.Empty(adapter.LaunchedRequests);

        // 施工子单不允许自审自身扩范围申请
        Assert.Throws<InvalidOperationException>(() =>
            gov.RejectExpandScope(child.Id, pending.Id, "自审应被拦截", rejectedBy: $"task:#{child.Id}", rejectionSource: "agent:mcp", callerFromTaskId: child.Id));

        // 设计师驳回扩范围并给出替代方案指导，子单信箱应收到 Instruction 消息
        TaskScopeRevision rejected = gov.RejectExpandScope(
            child.Id,
            pending.Id,
            "不要修改 TestingBudget.json，请优先合并重复用例并拆分为更细的测试分片。",
            rejectedBy: $"task:#{parent.Id}",
            rejectionSource: $"agent:parent_task:{parent.Id}",
            callerFromTaskId: parent.Id);

        Assert.Equal(Enum_ScopeRevisionStatus.Rejected, rejected.Status);
        IReadOnlyList<TaskMessage> childMessages = messageService.GetMessages(child.Id, unreadOnly: true);
        Assert.Single(childMessages);
        Assert.Equal(Enum_MessageKind.Instruction, childMessages[0].Kind);
        Assert.Equal(parent.Id, childMessages[0].FromTaskId);
        Assert.Contains("更细的测试分片", childMessages[0].Content, StringComparison.Ordinal);
    }

    [Fact]
    public async Task WakeParentDesigner_FallsBackToArbitrationSession_WhenAdapterCannotSendPrompt()
    {
        (_, TaskBoardService board, _, TaskGovernanceService gov, CollaborationWaitHub collabHub, SessionWakeHub wakeHub) =
            CreateServices();

        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "降级仲裁测试父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "fake",
            PublishImmediately = false
        });
        board.RegisterAssociatedSession(parent.Id, "stale-session-001", "已过期设计师会话");

        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "子单",
            ParentTaskId = parent.Id,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "fake",
            AllowedScopes = ["src/"],
            PublishImmediately = true
        });

        ParentEscalationEvent? captured = null;
        gov.ParentEscalationRaised += ev => captured = ev;
        gov.RequestExpandScope(child.Id, ["docs/extra.md"], "需补充文档");

        FakeHarnessAdapter adapter = new(sendPromptResult: false);
        ParentEscalationCoordinator escalationCoordinator = new(
            board,
            new HarnessAdapterRegistry([adapter]),
            collabHub,
            wakeHub,
            NullLogger.Instance);

        bool woke = await escalationCoordinator.TryWakeParentDesignerAsync(captured!, CancellationToken.None);
        Assert.True(woke);
        Assert.Single(adapter.SentPrompts);
        Assert.Single(adapter.LaunchedRequests);
        Assert.Contains("[仲裁 #", adapter.LaunchedRequests[0].SessionTitle, StringComparison.Ordinal);

        TaskItem refreshedParent = board.GetTaskDetail(parent.Id)!.Task;
        Assert.Contains("arbitration-session-1", refreshedParent.SessionIds);
    }

    [Fact]
    public async Task DeliveryVerificationFailed_MergeFailed_AndChildFailed_AutoWakeParentDesigner()
    {
        (BoardProjectConfig config, TaskBoardService board, TaskMessageService messageService, TaskGovernanceService gov, CollaborationWaitHub collabHub, SessionWakeHub wakeHub) =
            CreateServices();
        config.MaxMergeRetries = 0;

        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "统筹父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "fake",
            PublishImmediately = false
        });
        board.RegisterAssociatedSession(parent.Id, "designer-session-001", "原设计师会话");

        TaskItem childDelivery = board.CreateTask(new CreateTaskRequest
        {
            Title = "交付校验失败子单",
            ParentTaskId = parent.Id,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "fake",
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(_ => true);
        board.MarkSubmittedForMerge(childDelivery.Id, "submit");

        List<ParentEscalationEvent> captured = [];
        gov.ParentEscalationRaised += ev => captured.Add(ev);

        MergeRetryOutcome deliveryOutcome = board.MarkMergeRetryNeededWithOutcome(
            childDelivery.Id,
            "交付字节校验失败：文件 Foo.cs 不一致",
            outputLog: "mismatch",
            Enum_MergeFailureKind.DeliveryVerificationFailed,
            baseHeadHash: null);

        Assert.Equal(Enum_TaskStatus.Failed, deliveryOutcome.Task.Status);
        Assert.Single(captured);
        Assert.Equal("DeliveryVerificationFailed", captured[0].EscalationKind);
        Assert.True(ParentEscalationCoordinator.ShouldAutoWakeDesigner(captured[0].EscalationKind));

        // 验证父单信箱只收到 1 条通知，且自动唤醒原设计师会话审核
        IReadOnlyList<TaskMessage> parentMsgs = messageService.GetMessages(parent.Id, unreadOnly: true);
        Assert.Single(parentMsgs);
        Assert.Contains("交付校验失败需要审核", parentMsgs[0].Content, StringComparison.Ordinal);

        FakeHarnessAdapter adapter = new(sendPromptResult: true);
        ParentEscalationCoordinator escalationCoordinator = new(
            board,
            new HarnessAdapterRegistry([adapter]),
            collabHub,
            wakeHub,
            NullLogger.Instance);

        bool woke = await escalationCoordinator.TryWakeParentDesignerAsync(captured[0], CancellationToken.None);
        Assert.True(woke);
        Assert.Single(adapter.SentPrompts);
        Assert.Equal("designer-session-001", adapter.SentPrompts[0].SessionId);
        Assert.Contains("交付校验失败", adapter.SentPrompts[0].Prompt, StringComparison.Ordinal);
        Assert.Contains("agentboard task commits", adapter.SentPrompts[0].Prompt, StringComparison.Ordinal);
        Assert.DoesNotContain("board_", adapter.SentPrompts[0].Prompt, StringComparison.Ordinal);

        // 验证合并失败超上限（MergeFailed）与非阻塞失败（ChildFailed）同样纳入自动唤醒白名单，而普通 Notice 不触发自动唤醒
        TaskItem childMerge = board.CreateTask(new CreateTaskRequest
        {
            Title = "合并失败子单",
            ParentTaskId = parent.Id,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "fake",
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(_ => true);
        board.MarkSubmittedForMerge(childMerge.Id, "submit");
        board.MarkMergeRetryNeededWithOutcome(childMerge.Id, "编译失败", null, Enum_MergeFailureKind.VerifyFailed, null);

        TaskItem childFailed = board.CreateTask(new CreateTaskRequest
        {
            Title = "执行异常子单",
            ParentTaskId = parent.Id,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "fake",
            PublishImmediately = true
        });
        board.MarkBlockedOrFailed(childFailed.Id, "派发任务失败", isBlockedReport: false);

        Assert.Equal(3, captured.Count);
        Assert.Equal("MergeFailed", captured[1].EscalationKind);
        Assert.Equal("ChildFailed", captured[2].EscalationKind);
        Assert.True(ParentEscalationCoordinator.ShouldAutoWakeDesigner("MergeFailed"));
        Assert.True(ParentEscalationCoordinator.ShouldAutoWakeDesigner("ChildFailed"));
        Assert.True(ParentEscalationCoordinator.ShouldAutoWakeDesigner("ChildQuestion"));
        Assert.False(ParentEscalationCoordinator.ShouldAutoWakeDesigner("Notice"));
    }

    [Fact]
    public async Task ChildQuestionMessage_AutoWakesParentDesigner_EvenWhenSessionWakeWaiterConnected()
    {
        (_, TaskBoardService board, TaskMessageService messageService, TaskGovernanceService gov, CollaborationWaitHub collabHub, SessionWakeHub wakeHub) =
            CreateServices();

        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "统筹父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "fake",
            PublishImmediately = false
        });
        board.RegisterAssociatedSession(parent.Id, "designer-session-404", "原设计师会话");

        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "子单请示黑名单调整",
            ParentTaskId = parent.Id,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "fake",
            AllowedScopes = ["Engine/**"],
            ExcludedScopes = ["Godot/galaxy-box/**"],
            PublishImmediately = true
        });

        // 1) 黑名单拦截应给出通过 agentboard msg send 请示父单的指引
        GovernanceGateException excludedEx = Assert.Throws<GovernanceGateException>(() =>
            gov.RequestExpandScope(child.Id, ["Godot/galaxy-box/scripts/Editor/Studio/EditorStudioWorkflowHelper.cs"], "唯一编译引用"));
        Assert.Equal("EXCLUDED_SCOPE_FORBIDDEN", excludedEx.Code);
        Assert.Contains(excludedEx.SuggestedActions, a => a.Contains($"agentboard msg send {parent.Id}", StringComparison.Ordinal));

        // 2) 即使父单挂着 SessionWakeHub（--wait-task，仅听依赖完成、不听信箱），也不能吞掉子单请示升级
        using CancellationTokenSource wakeCts = new();
        Task<SessionWakeSignal> sessionWaitTask = wakeHub.WaitForDispatchAsync(parent.Id, wakeCts.Token);
        Assert.True(wakeHub.HasActiveWaiter(parent.Id));

        FakeHarnessAdapter adapter = new(sendPromptResult: true);
        ParentEscalationCoordinator escalationCoordinator = new(
            board,
            new HarnessAdapterRegistry([adapter]),
            collabHub,
            wakeHub,
            NullLogger.Instance,
            messageService);
        messageService.MessageSent += escalationCoordinator.OnTaskMessageSent;

        messageService.SendMessage(parent.Id, new SendTaskMessageRequest
        {
            FromTaskId = child.Id,
            SenderRole = Enum_MessageSenderRole.Agent,
            Kind = Enum_MessageKind.Question,
            Content = "Godot 仅有一行引用 db.CarverDefs，请父单裁决是否允许兼容保留或调整范围。"
        });

        await adapter.WaitForFirstPromptAsync();

        Assert.Single(adapter.SentPrompts);
        Assert.Equal("designer-session-404", adapter.SentPrompts[0].SessionId);
        Assert.Contains("协作请示消息", adapter.SentPrompts[0].Prompt, StringComparison.Ordinal);
        Assert.Contains($"agentboard msg list {parent.Id}", adapter.SentPrompts[0].Prompt, StringComparison.Ordinal);
        Assert.Contains("--kind Reply", adapter.SentPrompts[0].Prompt, StringComparison.Ordinal);

        wakeCts.Cancel();
        await Assert.ThrowsAnyAsync<OperationCanceledException>(() => sessionWaitTask);
    }

    [Fact]
    public async Task OfflineWaitingMessage_UserPokeToPausedTask_AndOfflineForceWake_WakeBoundSession()
    {
        (_, TaskBoardService board, TaskMessageService messageService, _, CollaborationWaitHub collabHub, SessionWakeHub wakeHub) =
            CreateServices();

        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "离线等待子单",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "fake",
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(_ => true);
        board.BindExecutionContext(child.Id, "child-session-408", child.Title, "task/t-408", _tempRoot);
        board.BeginWaitingForTasks(child.Id, [], Enum_WaitMode.All, 600, "等待父单回复");
        Assert.Equal(Enum_TaskStatus.Waiting, board.GetTaskDetail(child.Id)!.Task.Status);
        Assert.False(collabHub.HasActiveWaiter(child.Id));

        FakeHarnessAdapter adapter = new(sendPromptResult: true);
        ParentEscalationCoordinator escalationCoordinator = new(
            board,
            new HarnessAdapterRegistry([adapter]),
            collabHub,
            wakeHub,
            NullLogger.Instance,
            messageService);

        // 场景 A：离线 Waiting 工单收到 Reply 消息 -> 自动恢复 Running 并向原会话追发唤醒通知
        TaskMessage reply = messageService.SendMessage(child.Id, new SendTaskMessageRequest
        {
            SenderRole = Enum_MessageSenderRole.Agent,
            Kind = Enum_MessageKind.Reply,
            Content = "请保留空 CarverDefs 过渡属性，不要修改 Godot 黑名单文件。"
        });
        bool wokeOfflineWaiting = await escalationCoordinator.TryHandleOfflineMessageWakeAsync(
            reply,
            board.GetTaskDetail(child.Id)!.Task,
            resumeFromWaiting: true,
            CancellationToken.None);

        Assert.True(wokeOfflineWaiting);
        Assert.Equal(Enum_TaskStatus.Running, board.GetTaskDetail(child.Id)!.Task.Status);
        Assert.Single(adapter.SentPrompts);
        Assert.Equal("child-session-408", adapter.SentPrompts[0].SessionId);
        Assert.Contains("过渡属性", adapter.SentPrompts[0].Prompt, StringComparison.Ordinal);

        // 场景 B：无在线 waiter 时执行 ForceWake -> 通过 TryWakeOfflineSessionAsync 直接叫醒原会话
        board.BeginWaitingForTasks(child.Id, [], Enum_WaitMode.All, 600, "二次等待");
        CollaborationWaitHub.ForceWakeResult forceResult = collabHub.ForceWakeWithDetails(child.Id, "人工强制继续");
        Assert.True(forceResult.Found);
        Assert.False(forceResult.WokeActiveWaiter);
        Assert.Equal(Enum_TaskStatus.Running, board.GetTaskDetail(child.Id)!.Task.Status);

        bool wokeByForce = await escalationCoordinator.TryWakeOfflineSessionAsync(child.Id, forceResult.WakeReason, CancellationToken.None);
        Assert.True(wokeByForce);
        Assert.Equal(2, adapter.SentPrompts.Count);
        Assert.Contains("人工强制继续", adapter.SentPrompts[1].Prompt, StringComparison.Ordinal);
    }

    [Fact]
    public async Task McpGovernance_RequestExpandHintAndRejectExpandAction_WorkEndToEnd()
    {
        (BoardProjectConfig config, TaskBoardService board, TaskMessageService messageService, TaskGovernanceService gov, _, SessionWakeHub wakeHub) =
            CreateServices();

        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = false
        });
        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "子单",
            ParentTaskId = parent.Id,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AllowedScopes = ["src/"],
            PublishImmediately = true
        });

        TaskExecutionCoordinator coordinator = new(
            board,
            gitManager: null,
            new HarnessAdapterRegistry([]),
            wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            messageService: messageService,
            governanceService: gov);

        BoardMcpToolDispatcher mcp = new(
            board,
            coordinator,
            new HarnessAdapterRegistry([]),
            wakeHub,
            messageService: messageService,
            governanceService: gov);

        string requestRpc = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new
            {
                name = "board_manage_governance",
                arguments = new
                {
                    taskId = child.Id,
                    action = "request_expand",
                    paths = new[] { "Tools/Testing/TestingBudget.json" },
                    reason = "测试超预算"
                }
            }
        });

        string? requestResp = await mcp.HandleJsonRpcAsync(requestRpc, CancellationToken.None);
        Assert.NotNull(requestResp);
        using JsonDocument reqDoc = JsonDocument.Parse(requestResp!);
        string reqText = reqDoc.RootElement.GetProperty("result").GetProperty("content")[0].GetProperty("text").GetString()!;
        using JsonDocument reqPayload = JsonDocument.Parse(reqText);
        Assert.False(reqPayload.RootElement.GetProperty("autoApproved").GetBoolean());
        Assert.Equal(parent.Id, reqPayload.RootElement.GetProperty("escalatedToParentTaskId").GetInt64());
        Assert.Contains("agentboard collab wait", reqPayload.RootElement.GetProperty("nextStepHint").GetString(), StringComparison.Ordinal);
        long pendingId = reqPayload.RootElement.GetProperty("revision").GetProperty("id").GetInt64();

        string rejectRpc = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 2,
            method = "tools/call",
            @params = new
            {
                name = "board_manage_governance",
                arguments = new
                {
                    taskId = child.Id,
                    action = "reject_expand",
                    pendingRevisionId = pendingId,
                    fromTaskId = parent.Id,
                    reason = "请先拆细测试分片"
                }
            }
        });

        string? rejectResp = await mcp.HandleJsonRpcAsync(rejectRpc, CancellationToken.None);
        Assert.NotNull(rejectResp);
        using JsonDocument rejDoc = JsonDocument.Parse(rejectResp!);
        Assert.False(rejDoc.RootElement.GetProperty("result").GetProperty("isError").GetBoolean());

        TaskScopeRevision rev = gov.GetGovernanceDetail(child.Id).ScopeRevisions.Single(r => r.Id == pendingId);
        Assert.Equal(Enum_ScopeRevisionStatus.Rejected, rev.Status);
    }

    [Fact]
    public void TaskPromptBuilder_ChildTaskPrompt_GuidesEscalationToParentDesignerInsteadOfHumanBlocked()
    {
        BoardProjectConfig config = new()
        {
            RepositoryRoot = _tempRoot,
            BaseBranch = "main",
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared
        };
        TaskItem child = new()
        {
            Id = 391,
            ParentTaskId = 390,
            Title = "子单测试",
            Description = "测试内容",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AllowedScopes = ["Engine/src/"],
            CurrentScopeRevision = 1
        };

        string prompt = TaskPromptBuilder.BuildInitialPrompt(
            new TaskDetailSnapshot
            {
                Task = child,
                Prerequisites = [],
                Dependents = [],
                Events = []
            },
            config,
            worktreePath: _tempRoot,
            branchName: "agent/task-391",
            vcsCapabilities: VcsCapabilities.GitDefault);

        Assert.Contains("严禁跳过父单找人工", prompt, StringComparison.Ordinal);
        Assert.Contains("agentboard collab wait --task 391", prompt, StringComparison.Ordinal);
        Assert.Contains("父单 `#390`", prompt, StringComparison.Ordinal);
        Assert.DoesNotContain("board_", prompt, StringComparison.Ordinal);
    }

    [Fact]
    public async Task RemoteBridgeAdapter_SendPromptToSessionAsync_PostsToMessagesEndpoint()
    {
        List<(HttpMethod Method, string Path, string Body)> calls = [];
        StubHttpMessageHandler handler = new((req, body) =>
        {
            calls.Add((req.Method, req.RequestUri!.PathAndQuery, body));
            if (req.RequestUri.PathAndQuery.Contains("missing-session", StringComparison.Ordinal))
            {
                return new HttpResponseMessage(HttpStatusCode.NotFound);
            }

            return new HttpResponseMessage(HttpStatusCode.OK)
            {
                Content = new StringContent("{\"accepted\":true}", Encoding.UTF8, "application/json")
            };
        });

        RemoteBridgeHarnessAdapter adapter = new(
            new RemoteBridgeRegistration
            {
                AdapterName = "dsh-test",
                DisplayName = "DSH Test",
                BaseUrl = "http://127.0.0.1:19999/api/agent-board/bridge",
                AuthToken = "secret-token"
            },
            new SingleHandlerHttpClientFactory(handler),
            initiallyAvailable: true);

        bool sent = await adapter.SendPromptToSessionAsync("dsh-sess-1", "请评估子单 #391", CancellationToken.None);
        bool missing = await adapter.SendPromptToSessionAsync("missing-session", "请评估", CancellationToken.None);

        Assert.True(sent);
        Assert.False(missing);
        Assert.Equal(2, calls.Count);
        Assert.Equal(HttpMethod.Post, calls[0].Method);
        Assert.EndsWith("/sessions/dsh-sess-1/messages", calls[0].Path, StringComparison.Ordinal);
        using JsonDocument bodyDoc = JsonDocument.Parse(calls[0].Body);
        Assert.Equal("请评估子单 #391", bodyDoc.RootElement.GetProperty("prompt").GetString());
    }

    [Fact]
    public async Task CliHarnessAdapter_SendPromptToSessionAsync_ExpandsResumeTemplateAndRunsProcess()
    {
        string outputFile = Path.Combine(_tempRoot, "cli-resume-args.txt");
        string exe;
        IReadOnlyList<string> launchArgs;
        IReadOnlyList<string> resumeArgs;
        if (OperatingSystem.IsWindows())
        {
            string scriptPath = Path.Combine(_tempRoot, "cli-resume-stub.cmd");
            await File.WriteAllTextAsync(
                scriptPath,
                "@echo off\r\nsetlocal DisableDelayedExpansion\r\nif /I \"%~1\"==\"resume\" (\r\n  > \"%~2.tmp\" echo %~3^|%~4\r\n  move /Y \"%~2.tmp\" \"%~2\" >nul\r\n)\r\nexit /b 0\r\n",
                new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
            exe = scriptPath;
            launchArgs = ["launch"];
            resumeArgs = ["resume", outputFile, "{sessionId}", "{prompt}"];
        }
        else
        {
            exe = "sh";
            launchArgs = ["-c", "exit 0"];
            resumeArgs = ["-c", $"printf '%s|%s' '{{sessionId}}' '{{prompt}}' > \"{outputFile}.tmp\" && mv -f \"{outputFile}.tmp\" \"{outputFile}\""];
        }

        CliHarnessAdapter adapter = new(new CliHarnessProfile
        {
            Name = "claude-code",
            Executable = exe,
            ArgumentTemplates = launchArgs,
            ResumeArgumentTemplates = resumeArgs,
            UseGuidSessionId = true
        }, _tempRoot);

        AdapterLaunchResult launched = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 10, Title = "CLI 测试", ExecutionMode = Enum_ExecutionMode.PlanOnly },
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            SessionTitle = "CLI 测试",
            Prompt = "init",
            RepositoryRoot = _tempRoot
        }, CancellationToken.None);

        Assert.True(Guid.TryParse(launched.SessionId, out _));

        bool resumed = await adapter.SendPromptToSessionAsync(launched.SessionId, "review-child-391", CancellationToken.None);
        Assert.True(resumed);

        string recorded = (await TestCliStubHelper.WaitForCaptureFileAsync(
            outputFile,
            adapter: adapter,
            sessionId: launched.SessionId,
            requiredMarker: null)).Trim();
        Assert.Contains(launched.SessionId, recorded, StringComparison.Ordinal);
        Assert.Contains("review-child-391", recorded, StringComparison.Ordinal);
    }

    private (
        BoardProjectConfig Config,
        TaskBoardService Board,
        TaskMessageService MessageService,
        TaskGovernanceService GovernanceService,
        CollaborationWaitHub CollabHub,
        SessionWakeHub WakeHub) CreateServices()
    {
        string dbPath = Path.Combine(_tempRoot, $"board-{Guid.NewGuid():N}.db");
        BoardProjectConfig config = new()
        {
            RepositoryId = "test-repo",
            RepositoryRoot = _tempRoot,
            BaseBranch = "main",
            DataDirectory = _tempRoot,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            AllowAgentSelfExpandScope = false
        };

        BoardChangeNotifier notifier = new();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskMessageRepository messageRepo = new(dbPath);
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);

        TaskStorageService storage = new(taskRepo, config, notifier);
        TaskMessageService messageService = new(taskRepo, messageRepo, notifier);
        TaskGovernanceService govService = new(taskRepo, govRepo, config, storage, notifier, messageService);
        BoardRuntimeController runtime = new(config, notifier);
        TaskBoardService board = new(taskRepo, config, notifier, runtimeController: runtime, governanceService: govService);
        CollaborationWaitHub collabHub = new(board, messageService, notifier);
        SessionWakeHub wakeHub = new(notifier);
        return (config, board, messageService, govService, collabHub, wakeHub);
    }

    private sealed class FakeHarnessAdapter(bool sendPromptResult) : IHarnessAdapter
    {
        private int _launchSeq;
        private readonly TaskCompletionSource<bool> _firstPromptSent = new(TaskCreationOptions.RunContinuationsAsynchronously);
        public string Name => "fake";
        public bool IsAvailable => true;
        public string StatusSummary => "ok";
        public HarnessCapabilities Capabilities => new()
        {
            DisplayName = "fake",
            SupportsSessionResume = true
        };
        public List<(string SessionId, string Prompt)> SentPrompts { get; } = [];
        public List<AdapterLaunchRequest> LaunchedRequests { get; } = [];

        public Task WaitForFirstPromptAsync() => _firstPromptSent.Task.WaitAsync(TestAsyncWaitHelper.DefaultTimeout);

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            LaunchedRequests.Add(request);
            string id = $"arbitration-session-{++_launchSeq}";
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = id,
                SessionTitle = request.SessionTitle,
                OpenHint = id
            });
        }

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            SentPrompts.Add((sessionId, prompt));
            _firstPromptSent.TrySetResult(true);
            return Task.FromResult(sendPromptResult);
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Idle, OpenHint = sessionId });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class StubHttpMessageHandler(Func<HttpRequestMessage, string, HttpResponseMessage> handler) : HttpMessageHandler
    {
        protected override async Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            string body = request.Content is null
                ? string.Empty
                : await request.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);
            return handler(request, body);
        }
    }

    private sealed class SingleHandlerHttpClientFactory(HttpMessageHandler handler) : IHttpClientFactory
    {
        public HttpClient CreateClient(string name) => new(handler, disposeHandler: false);
    }

    // 行为: LaunchManualAssistSessionAsync 与 FastScopeArbiter 补传 unconfiguredTierFallback，且 SteerTaskAsync 调用 SendLiveSteeringPromptAsync
    [Fact]
    public async Task ManualAssist_FastScopeArbiter_ResolveTierFallback_AndSteerUsesLiveSteeringMethod()
    {
        string dataDir = Path.Combine(_tempRoot, $"steer-tier-{Guid.NewGuid():N}");
        Directory.CreateDirectory(dataDir);
        BoardProjectConfig config = new()
        {
            RepositoryId = "test-repo",
            RepositoryRoot = _tempRoot,
            BaseBranch = "main",
            DataDirectory = dataDir,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            AllowAgentSelfExpandScope = false,
            DefaultAdapter = "codex-like",
            DefaultModel = "pro",
            EnableFastScopeArbiter = true,
            FastScopeArbiterTimeoutSeconds = 5,
            // Flash 档位仅配置 AdapterName="codex-like" 而未配置 Model，验证 unconfiguredTierFallback 避免回退字面量 "flash"
            UserModelTiers = new UserModelTiersConfig
            {
                Flash = new UserModelTierConfig { AdapterName = "codex-like", Model = string.Empty }
            }
        };

        string dbPath = config.ResolveDatabasePath();
        BoardChangeNotifier notifier = new();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskMessageRepository messageRepo = new(dbPath);
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        SqliteSteeringNoteRepository steeringRepo = new(dbPath, taskRepo);

        TaskStorageService storage = new(taskRepo, config, notifier);
        TaskMessageService messageService = new(taskRepo, messageRepo, notifier);
        TaskGovernanceService gov = new(taskRepo, govRepo, config, storage, notifier, messageService);
        BoardRuntimeController runtime = new(config, notifier);
        TaskBoardService board = new(taskRepo, config, notifier, runtimeController: runtime, governanceService: gov);
        CollaborationWaitHub collabHub = new(board, messageService, notifier);
        SessionWakeHub wakeHub = new(notifier);
        TaskSteeringService steeringService = new(taskRepo, steeringRepo, notifier, config.RepositoryId);

        LiveSteeringAwareAdapter adapter = new("codex-like");
        HarnessAdapterRegistry registry = new([adapter]);
        using TaskExecutionCoordinator coordinator = new(
            board,
            gitManager: null,
            registry,
            wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            collaborationWaitHub: collabHub,
            messageService: messageService,
            governanceService: gov,
            steeringService: steeringService);
        coordinator.DispatchRetryDelayAsync = static (_, _) => Task.CompletedTask;

        // 1) LaunchManualAssistSessionAsync 透传 unconfiguredTierFallback，不再把 "flash" 原样传给 codex-like
        TaskItem manualTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "人工协助档位回退校验",
            ExecutionMode = Enum_ExecutionMode.Manual,
            AdapterName = "codex-like",
            Model = "flash",
            PublishImmediately = false
        });
        ManualAssistSessionLaunchResult assistRes = await coordinator.LaunchManualAssistSessionAsync(
            manualTask.Id,
            "请协助排查",
            adapterNameOverride: null,
            modelOverride: null,
            CancellationToken.None);
        Assert.NotEmpty(assistRes.SessionId);
        Assert.Single(adapter.LaunchedRequests);
        Assert.Equal("codex-fallback-flash", adapter.LaunchedRequests[0].ModelOverride);

        // 2) TryRunFastScopeArbiterAsync 透传 unconfiguredTierFallback，同样避免字面量 "flash"
        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "父单仲裁档位回退",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "codex-like",
            Model = "pro",
            PublishImmediately = false
        });
        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "子单扩范围",
            ParentTaskId = parent.Id,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "codex-like",
            AllowedScopes = ["Src/A.cs"],
            PublishImmediately = true
        });
        ParentEscalationEvent? captured = null;
        gov.ParentEscalationRaised += ev => captured = ev;
        gov.RequestExpandScope(child.Id, ["Src/B.cs"], "需要扩展 B");
        Assert.NotNull(captured);

        ParentEscalationCoordinator escalationCoordinator = new(
            board,
            registry,
            collabHub,
            wakeHub,
            NullLogger.Instance,
            governanceService: gov);
        escalationCoordinator.DispatchRetryDelayAsync = static (_, _) => Task.CompletedTask;

        await escalationCoordinator.TryWakeParentDesignerAsync(captured!, CancellationToken.None);
        Assert.True(adapter.LaunchedRequests.Count >= 2);
        Assert.Equal("codex-fallback-flash", adapter.LaunchedRequests[1].ModelOverride);

        // 3) SteerTaskAsync 改调 SendLiveSteeringPromptAsync，而非直接调普通 SendPromptToSessionAsync
        TaskItem runningTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "在线插话语义隔离",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "codex-like",
            Model = "gpt-5.4",
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == runningTask.Id);
        board.BindExecutionContext(runningTask.Id, "live-sess-1", runningTask.Title, branchName: null, worktreePath: null);

        SteeringEnqueueResult steerRes = await coordinator.SteerTaskAsync(
            runningTask.Id,
            new EnqueueSteeringNoteRequest
            {
                Content = "请优先处理边界条件",
                Author = "user",
                DeliveryMode = Enum_SteeringDeliveryMode.LiveIfSupported
            },
            CancellationToken.None);
        Assert.True(steerRes.LiveDelivered);
        Assert.Single(adapter.LiveSteeringPrompts);
        Assert.Empty(adapter.OrdinaryPrompts);
    }

    private sealed class LiveSteeringAwareAdapter(string name) : IHarnessAdapter
    {
        private int _seq;
        public string Name => name;
        public HarnessCapabilities Capabilities => new()
        {
            DisplayName = name,
            SupportsLiveSteering = true,
            SupportsSessionResume = true
        };
        public bool IsAvailable => true;
        public string StatusSummary => "ok";
        public List<AdapterLaunchRequest> LaunchedRequests { get; } = [];
        public List<(string SessionId, string Prompt)> OrdinaryPrompts { get; } = [];
        public List<(string SessionId, string Prompt)> LiveSteeringPrompts { get; } = [];

        public string ResolveUnconfiguredTierFallback(string tierKey, string fallbackModel) =>
            $"codex-fallback-{tierKey}";

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            LaunchedRequests.Add(request);
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = $"{name}-sess-{++_seq}",
                SessionTitle = request.SessionTitle
            });
        }

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            OrdinaryPrompts.Add((sessionId, prompt));
            return Task.FromResult(true);
        }

        public Task<bool> SendLiveSteeringPromptAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            LiveSteeringPrompts.Add((sessionId, prompt));
            return Task.FromResult(true);
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus
            {
                RunState = sessionId == "live-sess-1" ? Enum_SessionRunState.Running : Enum_SessionRunState.Exited,
                Summary = """{"decision":"approve","reason":"ok","approvedPaths":["Src/B.cs"]}"""
            });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }
}
