using System.Collections.Concurrent;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Services;
using AgentBoard.Protocol;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

/// <summary>
/// 方案 B 原单重开（task reopen）全链路回归测试：
/// 覆盖多 VCS/隔离模式（Directory Isolated / InPlaceBackup）、父单 Planning/Done 自动回退 Blocked、
/// 下游依赖保护、5-Harness 热续跑与安全降级冷启、Workflow 重开新运行与安全边界。
/// </summary>
public sealed class TaskReopenOptionBTests : IDisposable
{
    private readonly TempDirectoryScope _temp = new("ab-reopen-optb");

    public void Dispose()
    {
        _temp.Dispose();
    }

    // 行为: 原单重开 Done 子单时保留历史已合入提交、写入未读返工指令、自动把正在 Planning 的无工作区父单及 Queued 下游依赖回退 Blocked（兼容 Isolated 与 InPlaceBackup）
    [Theory]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task ReopenTask_FromPlanningParent_ReblocksParentAndQueuedDependent_PreservesHistory(
        Enum_VcsKind vcsKind,
        Enum_WorkspaceIsolationMode isolationMode)
    {
        StubReopenAdapter paseo = new(AdapterConsts.ADAPTER_PASEO, supportsResume: true);
        await using BoardRepositoryContext ctx = CreateRepoContext($"reopen-{vcsKind}-{isolationMode}", AdapterConsts.ADAPTER_PASEO, [paseo], vcsKind, isolationMode);

        TaskItem parent = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "父单 #50：标杆模型统筹验收",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            PublishImmediately = false
        });
        TaskItem child = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "子单 #52：4 组旗舰标杆模型重构",
            ParentTaskId = parent.Id,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            CreatorSessionId = "orch-lead-sess",
            CreatorAdapterName = AdapterConsts.ADAPTER_PASEO,
            PublishImmediately = true
        });
        TaskItem downstreamQueued = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "下游依赖单（尚未启动）",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            DependencyIds = [child.Id],
            PublishImmediately = true
        });
        ctx.BoardService.PublishTask(parent.Id);
        Assert.Equal(Enum_TaskStatus.Blocked, ctx.BoardService.GetTaskDetail(parent.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Blocked, ctx.BoardService.GetTaskDetail(downstreamQueued.Id)!.Task.Status);

        // 子单完成合入 -> 父单与下游均解锁为 Queued -> 父单认领进入 Planning（无工作区 [收尾] 审计态）
        ctx.BoardService.TryClaimNextQueuedTask(t => t.Id == child.Id);
        ctx.BoardService.BindExecutionContext(child.Id, "worker-52-orig", "子单52会话", "task/t-52", Path.Combine(ctx.Config.RepositoryRoot, "wt-old"), AdapterConsts.ADAPTER_PASEO, "pro");
        ctx.BoardService.MarkMergeSucceeded(child.Id, "68440a22875c53be78e1899c2fe7012335bc6a89", detail: "首轮合入");

        Assert.Equal(Enum_TaskStatus.Queued, ctx.BoardService.GetTaskDetail(parent.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Queued, ctx.BoardService.GetTaskDetail(downstreamQueued.Id)!.Task.Status);

        ctx.BoardService.TryClaimNextQueuedTask(t => t.Id == parent.Id);
        Assert.Equal(Enum_TaskStatus.Planning, ctx.BoardService.GetTaskDetail(parent.Id)!.Task.Status);

        // 父单 R1 审计发现问题全在子单 #52 -> 原单重开 #52
        TaskItem reopened = await ctx.Coordinator.ReopenTaskAsync(
            child.Id,
            reason: "端口 11-15mm 悬空且 furnace_single 前缘 24mm 倒角断层，需原会话精修",
            resumePreviousSession: true,
            fromTaskId: parent.Id,
            actor: $"parent:#{parent.Id}");

        Assert.Equal(Enum_TaskStatus.Queued, reopened.Status);
        Assert.Equal(1, reopened.ReopenCount);
        Assert.Null(reopened.MergedCommitHash);
        Assert.Null(reopened.CompletedAtUtc);
        Assert.Null(reopened.WorktreePath);
        Assert.Null(reopened.BranchName);
        Assert.Equal("worker-52-orig", reopened.ReopenResumeSessionId);
        Assert.Contains("68440a22875c53be78e1899c2fe7012335bc6a89", reopened.PreviousMergedCommits);

        // 父单自动从 Planning 回退 Blocked，未启动下游从 Queued 回退 Blocked
        Assert.Equal(Enum_TaskStatus.Blocked, ctx.BoardService.GetTaskDetail(parent.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Blocked, ctx.BoardService.GetTaskDetail(downstreamQueued.Id)!.Task.Status);

        // 未读返工指令已写入子单信箱
        IReadOnlyList<TaskMessage> unread = ctx.MessageService.GetMessages(child.Id, unreadOnly: true);
        Assert.Single(unread);
        Assert.Equal(Enum_MessageKind.Instruction, unread[0].Kind);
        Assert.Equal(parent.Id, unread[0].FromTaskId);
        Assert.Contains("68440a22875c53be78e1899c2fe7012335bc6a89", unread[0].Content, StringComparison.Ordinal);
        Assert.Contains("倒角断层", unread[0].Content, StringComparison.Ordinal);
    }

    // 行为: 原单重开在 Paseo / RemoteBridge 等支持续跑的 Harness 下热续跑原子单执行会话，并在增量提示词中显式指向新隔离工作区
    [Theory]
    [InlineData(AdapterConsts.ADAPTER_PASEO)]
    [InlineData("dsh-remote")]
    public async Task ReopenTask_Dispatch_HotResumesOriginalWorkerSession_OnResumableHarness(string adapterName)
    {
        StubReopenAdapter adapter = new(adapterName, supportsResume: true);
        await using BoardRepositoryContext ctx = CreateRepoContext($"reopen-hot-{adapterName}", adapterName, [adapter]);

        TaskItem child = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "精修模型子单",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = adapterName,
            PublishImmediately = true
        });
        ctx.BoardService.TryClaimNextQueuedTask();
        ctx.BoardService.BindExecutionContext(child.Id, "sess-worker-orig", "原模型会话", null, null, adapterName, "pro");
        ctx.BoardService.MarkMergeSucceeded(child.Id, "deadbeef00112233", detail: "首轮交付");

        await ctx.Coordinator.ReopenTaskAsync(child.Id, "修复端口悬空 12mm", resumePreviousSession: true);
        TaskItem? claimed = ctx.BoardService.TryClaimNextQueuedTask(ctx.Coordinator.CanDispatchTask);
        Assert.NotNull(claimed);

        await ctx.Coordinator.DispatchClaimedTaskAsync(claimed!, CancellationToken.None);

        // 必须热续跑原会话，不得新建冷启动会话
        Assert.Empty(adapter.LaunchedRequests);
        (string sid, string prompt) = Assert.Single(adapter.ResumedPrompts);
        Assert.Equal("sess-worker-orig", sid);
        Assert.Contains("原单重开返工 #1", prompt, StringComparison.Ordinal);
        Assert.Contains("修复端口悬空 12mm", prompt, StringComparison.Ordinal);
        Assert.Contains("deadbeef0011", prompt, StringComparison.Ordinal);
        Assert.Contains("新分配隔离工作区", prompt, StringComparison.Ordinal);

        TaskItem after = ctx.BoardService.GetTaskDetail(child.Id)!.Task;
        Assert.Equal("sess-worker-orig", after.SessionId);
        Assert.Null(after.ReopenResumeSessionId);
        Assert.False(string.IsNullOrWhiteSpace(after.WorktreePath));
    }

    // 行为: Antigravity（SupportsSessionResume=false）及目录变更后的 CLI 适配器（Claude Code/Codex）安全降级为携带完整返工上下文冷启新会话
    [Theory]
    [InlineData(AdapterConsts.ADAPTER_ANTIGRAVITY, false, true)]
    [InlineData(AdapterConsts.ADAPTER_CLAUDE_CODE, true, false)]
    [InlineData(AdapterConsts.ADAPTER_CODEX, true, false)]
    public async Task ReopenTask_Dispatch_FallsBackToFreshSession_WhenResumeUnsupportedOrWorkdirChanged(
        string adapterName,
        bool supportsResume,
        bool canResumeInNewDir)
    {
        StubReopenAdapter adapter = new(adapterName, supportsResume: supportsResume, canResumeInDir: canResumeInNewDir);
        await using BoardRepositoryContext ctx = CreateRepoContext($"reopen-fallback-{adapterName}", adapterName, [adapter]);

        TaskItem child = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "跨环境安全降级验证",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = adapterName,
            PublishImmediately = true
        });
        ctx.BoardService.TryClaimNextQueuedTask();
        ctx.BoardService.BindExecutionContext(child.Id, "sess-old-cli", "旧会话", null, null, adapterName, "pro");
        ctx.BoardService.MarkMergeSucceeded(child.Id, "cafe000011112222");

        await ctx.Coordinator.ReopenTaskAsync(child.Id, "调整模型 UV 边界", resumePreviousSession: true);
        TaskItem? claimed = ctx.BoardService.TryClaimNextQueuedTask(ctx.Coordinator.CanDispatchTask);
        Assert.NotNull(claimed);

        await ctx.Coordinator.DispatchClaimedTaskAsync(claimed!, CancellationToken.None);

        Assert.Empty(adapter.ResumedPrompts);
        AdapterLaunchRequest launched = Assert.Single(adapter.LaunchedRequests);
        Assert.Contains("原单重开返工（Reopen #1）", launched.Prompt, StringComparison.Ordinal);
        Assert.Contains("调整模型 UV 边界", launched.Prompt, StringComparison.Ordinal);
        Assert.Contains("cafe00001111", launched.Prompt, StringComparison.Ordinal);
    }

    // 行为: CliHarnessAdapter.CanResumeSessionInWorkingDirectory 仅在同工作目录时允许续跑，换目录返回 false 防止 CLI 写错目录
    [Fact]
    public void CliHarnessAdapter_CanResumeSessionInWorkingDirectory_ChecksExactDirectoryMatch()
    {
        string dirA = _temp.CreateSubDirectory("cli-dir-a");
        string dirB = _temp.CreateSubDirectory("cli-dir-b");
        CliHarnessProfile profile = CliHarnessProfile.CreateClaudeCodeProfile(
            sessionIdStorePath: Path.Combine(_temp.CreateSubDirectory("cli-store"), "claude-sessions.json"));
        using CliHarnessAdapter adapter = new(profile, dirA, NullLogger.Instance);
        adapter.RememberSessionWorkingDirectory("cli-sess-1", dirA);

        Assert.True(adapter.CanResumeSessionInWorkingDirectory("cli-sess-1", dirA));
        Assert.False(adapter.CanResumeSessionInWorkingDirectory("cli-sess-1", dirB));
        Assert.False(adapter.CanResumeSessionInWorkingDirectory("cli-sess-unknown", dirA));
    }

    // 行为: Workflow 模式 Done 子单原单重开后启动全新 WorkflowRun（保留旧 Completed 运行记录）并在首个可写作者步骤热续跑原会话
    [Fact]
    public async Task ReopenTask_WorkflowTask_StartsNewRunAndHotResumesFirstAuthorStep()
    {
        StubReopenAdapter paseo = new(AdapterConsts.ADAPTER_PASEO, supportsResume: true);
        await using BoardRepositoryContext ctx = CreateRepoContext("reopen-workflow", AdapterConsts.ADAPTER_PASEO, [paseo]);

        string wfDir = Path.Combine(ctx.Config.RepositoryRoot, ".agentboard", "workflows");
        Directory.CreateDirectory(wfDir);
        File.WriteAllText(Path.Combine(wfDir, "reopen-wf.yaml"), """
            schemaVersion: 1
            id: reopen-wf
            name: Reopen Workflow Test
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                prompt: "implement task"
                next: deliver
              - id: deliver
                kind: deliver
                mode: complete
            """);

        TaskItem task = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "工作流子单重开验证",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "repo:reopen-wf",
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            PublishImmediately = true
        });
        TaskItem? claimed1 = ctx.BoardService.TryClaimNextQueuedTask();
        WorkflowTaskOperationResult run1 = await ctx.WorkflowCoordinator.DispatchClaimedWorkflowTaskAsync(claimed1!, CancellationToken.None);
        Assert.True(run1.Succeeded);
        string firstRunId = run1.Run!.RunId;
        string firstWorkerSid = ctx.BoardService.GetTaskDetail(task.Id)!.Task.SessionId!;
        Assert.False(string.IsNullOrWhiteSpace(firstWorkerSid));

        // 模拟首轮工作流正常完成
        WorkflowRunRecord r1 = ctx.WorkflowRunRepository.GetRun(firstRunId)!;
        r1.Status = WorkflowRunStatus.Completed;
        r1.CompletedAtUtc = DateTimeOffset.UtcNow;
        ctx.WorkflowRunRepository.UpdateRun(r1);
        ctx.BoardService.MarkMergeSucceeded(task.Id, "1111222233334444");

        // 原单重开
        TaskItem reopened = await ctx.Coordinator.ReopenTaskAsync(task.Id, "精修工作流子单模型", resumePreviousSession: true);
        Assert.Null(reopened.WorkflowRunId);
        Assert.Equal(firstWorkerSid, reopened.ReopenResumeSessionId);

        paseo.LaunchedRequests.Clear();
        paseo.ResumedPrompts.Clear();

        TaskItem? claimed2 = ctx.BoardService.TryClaimNextQueuedTask();
        WorkflowTaskOperationResult run2 = await ctx.WorkflowCoordinator.DispatchClaimedWorkflowTaskAsync(claimed2!, CancellationToken.None);
        Assert.True(run2.Succeeded);
        Assert.NotEqual(firstRunId, run2.Run!.RunId);
        // 旧运行记录保持完整不可变
        Assert.Equal(WorkflowRunStatus.Completed, ctx.WorkflowRunRepository.GetRun(firstRunId)!.Status);
        // 新运行首步热续跑了首轮作者会话
        Assert.Empty(paseo.LaunchedRequests);
        (string resumedSid, string resumedPrompt) = Assert.Single(paseo.ResumedPrompts);
        Assert.Equal(firstWorkerSid, resumedSid);
        Assert.Contains("工作流原单重开返工 #1", resumedPrompt, StringComparison.Ordinal);
        Assert.Contains("精修工作流子单模型", resumedPrompt, StringComparison.Ordinal);
    }

    // 行为: board_manage_governance(action=reopen_task) 阻止 worker 角色、自我重开及非归属父单，允许归属父单重开；父单审计提示词优先引导 task reopen
    [Fact]
    public async Task GovernanceReopen_EnforcesAuthorization_AndPromptRecommendsReopenForSingleChildDefect()
    {
        StubReopenAdapter paseo = new(AdapterConsts.ADAPTER_PASEO, supportsResume: true);
        await using BoardRepositoryContext ctx = CreateRepoContext("reopen-gov-auth", AdapterConsts.ADAPTER_PASEO, [paseo]);

        TaskItem parent1 = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "父单 1",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = true
        });
        TaskItem parent2 = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "父单 2",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = true
        });
        TaskItem child = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "归属父单 1 的子单",
            ParentTaskId = parent1.Id,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            PublishImmediately = true
        });
        ctx.BoardService.TryClaimNextQueuedTask(t => t.Id == child.Id);
        ctx.BoardService.MarkMergeSucceeded(child.Id, "aaaa1111bbbb2222");

        // 1) worker 角色被拒
        using (JsonDocument workerArgs = JsonDocument.Parse($$"""{"action":"reopen_task","taskId":{{child.Id}},"reason":"test"}"""))
        {
            McpToolExecutionResult workerRes = await ctx.McpDispatcher.ExecuteToolAsync(
                "board_manage_governance",
                workerArgs.RootElement,
                new McpToolCallContext(Channel: ToolInvocationChannel.Cli, Role: ProtocolConsts.ROLE_WORKER),
                CancellationToken.None);
            Assert.True(workerRes.IsError);
            Assert.Equal("CLI_ROLE_FORBIDDEN", workerRes.ErrorCode);
        }

        // 2) 非归属父单被拒
        using (JsonDocument wrongParentArgs = JsonDocument.Parse($$"""{"action":"reopen_task","taskId":{{child.Id}},"fromTaskId":{{parent2.Id}},"reason":"test"}"""))
        {
            McpToolExecutionResult wrongRes = await ctx.McpDispatcher.ExecuteToolAsync(
                "board_manage_governance",
                wrongParentArgs.RootElement,
                new McpToolCallContext(Channel: ToolInvocationChannel.Cli, Role: ProtocolConsts.ROLE_ORCHESTRATOR),
                CancellationToken.None);
            Assert.True(wrongRes.IsError);
            Assert.Equal("GOVERNANCE_GATE", wrongRes.ErrorCode);
        }

        // 3) 归属父单放行
        using (JsonDocument okArgs = JsonDocument.Parse($$"""{"action":"reopen_task","taskId":{{child.Id}},"fromTaskId":{{parent1.Id}},"reason":"按 R1 审计修复模型"}"""))
        {
            McpToolExecutionResult okRes = await ctx.McpDispatcher.ExecuteToolAsync(
                "board_manage_governance",
                okArgs.RootElement,
                new McpToolCallContext(Channel: ToolInvocationChannel.Cli, Role: ProtocolConsts.ROLE_ORCHESTRATOR),
                CancellationToken.None);
            Assert.False(okRes.IsError, okRes.TextContent);
            Assert.Equal(Enum_TaskStatus.Queued, ctx.BoardService.GetTaskDetail(child.Id)!.Task.Status);
        }

        // 4) 父单收尾提示词明确引导单子单缺陷优先 task reopen
        TaskDetailSnapshot parentDetail = ctx.BoardService.GetTaskDetail(parent1.Id)!;
        string parentPrompt = TaskPromptBuilder.BuildInitialPrompt(parentDetail, ctx.Config, worktreePath: null, branchName: null);
        Assert.Contains($"agentboard task reopen <childId> --from-task-id {parent1.Id}", parentPrompt, StringComparison.Ordinal);
    }

    private BoardRepositoryContext CreateRepoContext(
        string name,
        string defaultAdapter,
        IReadOnlyList<IHarnessAdapter> adapters,
        Enum_VcsKind vcsKind = Enum_VcsKind.Directory,
        Enum_WorkspaceIsolationMode isolationMode = Enum_WorkspaceIsolationMode.Isolated)
    {
        string repoRoot = _temp.CreateSubDirectory(name);
        string dataDir = Path.Combine(repoRoot, ".agentboard-data");
        Directory.CreateDirectory(dataDir);
        BoardProjectConfig cfg = new()
        {
            RepositoryId = name,
            RepositoryName = name,
            RepositoryRoot = repoRoot,
            DataDirectory = dataDir,
            VcsKind = vcsKind,
            WorkspaceIsolationMode = isolationMode,
            DefaultAdapter = defaultAdapter,
            DefaultModel = "pro"
        };
        RegisteredRepositoryEntry entry = new()
        {
            Id = cfg.RepositoryId,
            Name = cfg.RepositoryName,
            Path = cfg.RepositoryRoot
        };
        return new BoardRepositoryContext(
            entry,
            cfg,
            new BoardChangeNotifier(),
            new HarnessAdapterRegistry(adapters),
            new ProcessRunner(),
            performancePlanService: null,
            loggerFactory: NullLoggerFactory.Instance);
    }

    private sealed class StubReopenAdapter : IHarnessAdapter
    {
        private readonly bool _canResumeInDir;

        public StubReopenAdapter(string name, bool supportsResume, bool canResumeInDir = true)
        {
            Name = name;
            _canResumeInDir = supportsResume && canResumeInDir;
            Capabilities = new HarnessCapabilities
            {
                SupportsSessionResume = supportsResume,
                SupportsLiveSteering = supportsResume,
                SupportsLiveProbe = true
            };
        }

        public string Name { get; }
        public bool IsAvailable => true;
        public string StatusSummary => "Online";
        public HarnessCapabilities Capabilities { get; }

        public ConcurrentQueue<AdapterLaunchRequest> LaunchedRequests { get; } = new();
        public ConcurrentQueue<(string SessionId, string Prompt)> ResumedPrompts { get; } = new();

        public bool CanResumeSessionInWorkingDirectory(string sessionId, string? targetWorkingDirectory)
            => _canResumeInDir;

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            LaunchedRequests.Enqueue(request);
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = $"launched-{Guid.NewGuid():N}"[..16],
                SessionTitle = request.SessionTitle,
                OpenHint = "test"
            });
        }

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            ResumedPrompts.Enqueue((sessionId, prompt));
            return Task.FromResult(true);
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Idle, Summary = "Idle" });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public string BuildSessionOpenHint(string sessionId) => $"{Name}:{sessionId}";
    }
}
