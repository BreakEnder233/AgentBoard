using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Prompts;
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
}
