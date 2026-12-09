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
        Assert.Contains("reject_expand", adapter.SentPrompts[0].Prompt, StringComparison.Ordinal);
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
        Assert.Contains("board_inspect_task_commits", adapter.SentPrompts[0].Prompt, StringComparison.Ordinal);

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
        Assert.False(ParentEscalationCoordinator.ShouldAutoWakeDesigner("Notice"));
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
        Assert.Contains("board_wait_tasks", reqPayload.RootElement.GetProperty("nextStepHint").GetString(), StringComparison.Ordinal);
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

        Assert.Contains("严禁直接跳过父单找人工介入", prompt, StringComparison.Ordinal);
        Assert.Contains("board_wait_tasks(callerTaskId=391", prompt, StringComparison.Ordinal);
        Assert.Contains("父单 `#390`", prompt, StringComparison.Ordinal);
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
        string exe = OperatingSystem.IsWindows() ? "powershell" : "sh";
        IReadOnlyList<string> launchArgs = OperatingSystem.IsWindows()
            ? ["-NoProfile", "-Command", "exit 0"]
            : ["-c", "exit 0"];
        IReadOnlyList<string> resumeArgs = OperatingSystem.IsWindows()
            ? ["-NoProfile", "-Command", $"Set-Content -Path '{outputFile}' -Value '{{sessionId}}|{{prompt}}'"]
            : ["-c", $"printf '%s|%s' '{{sessionId}}' '{{prompt}}' > \"{outputFile}\""];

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

        for (int i = 0; i < 30 && !File.Exists(outputFile); i++)
        {
            await Task.Delay(50);
        }

        Assert.True(File.Exists(outputFile));
        string recorded = (await File.ReadAllTextAsync(outputFile)).Trim();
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
        public string Name => "fake";
        public bool IsAvailable => true;
        public string StatusSummary => "ok";
        public List<(string SessionId, string Prompt)> SentPrompts { get; } = [];
        public List<AdapterLaunchRequest> LaunchedRequests { get; } = [];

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
}
