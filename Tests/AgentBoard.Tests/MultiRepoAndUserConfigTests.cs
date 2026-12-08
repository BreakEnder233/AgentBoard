using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Services;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class MultiRepoAndUserConfigTests : IDisposable
{
    private readonly string _tempRoot;

    public MultiRepoAndUserConfigTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"agentboard-multirepo-{Guid.NewGuid():N}");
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
            // 忽略测试临时目录清理时的文件占用。
        }
    }

    // 行为: AgentBoard/无仓库启动与逐用户配置默认路径解析
    [Fact]
    public async Task ZeroRepoStartup_ShouldWorkCleanlyAndRejectRepoScopedCalls()
    {
        string userHome = Path.Combine(_tempRoot, "user-home");
        (BoardRepositoryManager manager, MultiRepoMcpDispatcher mcp) = CreateManagerAndDispatcher(
            userHome,
            new StubHarnessAdapter(AdapterConsts.ADAPTER_ANTIGRAVITY, isAvailable: false),
            new StubHarnessAdapter(AdapterConsts.ADAPTER_CLAUDE_CODE, isAvailable: true));

        manager.InitializeFromStartup(explicitRepoPath: null);

        Assert.Null(manager.GetActiveContext());
        Assert.Empty(manager.ListRepositories());
        Assert.Throws<NoActiveRepositoryException>(() => manager.ResolveRequiredContext());

        string boardJson = JsonSerializer.Serialize(manager.BuildBoardPayload(filter: null));
        using (JsonDocument doc = JsonDocument.Parse(boardJson))
        {
            Assert.False(doc.RootElement.GetProperty("hasActiveRepository").GetBoolean());
            Assert.Equal(JsonValueKind.Null, doc.RootElement.GetProperty("snapshot").ValueKind);
            Assert.Equal(AdapterConsts.ADAPTER_CLAUDE_CODE, doc.RootElement.GetProperty("config").GetProperty("defaultAdapter").GetString());
        }

        // MCP 无仓库状态下 open_agent_board、board_manage_repositories、board_manage_adapter 均须正常可用
        string? openResp = await mcp.HandleJsonRpcAsync(
            """{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"open_agent_board","arguments":{}}}""",
            CancellationToken.None);
        Assert.NotNull(openResp);
        using (JsonDocument doc = JsonDocument.Parse(openResp!))
        {
            JsonElement result = doc.RootElement.GetProperty("result");
            Assert.False(result.GetProperty("isError").GetBoolean());
            Assert.False(result.GetProperty("structuredContent").GetProperty("hasActiveRepository").GetBoolean());
        }

        // 无仓库时单仓工单工具应返回友好错误而非抛出未处理异常
        string? listTasksResp = await mcp.HandleJsonRpcAsync(
            """{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"board_list_tasks","arguments":{}}}""",
            CancellationToken.None);
        Assert.NotNull(listTasksResp);
        using (JsonDocument doc = JsonDocument.Parse(listTasksResp!))
        {
            Assert.True(doc.RootElement.GetProperty("result").GetProperty("isError").GetBoolean());
        }
    }

    // 行为: AgentBoard/多仓库新建切换数据隔离与安全移除
    [Fact]
    public async Task MultiRepoLifecycle_ShouldIsolateDataAndSwitchCleanly()
    {
        string userHome = Path.Combine(_tempRoot, "user-home");
        string repoAPath = Path.Combine(_tempRoot, "repo-alpha");
        string repoBPath = Path.Combine(_tempRoot, "repo-beta");

        (BoardRepositoryManager manager, MultiRepoMcpDispatcher mcp) = CreateManagerAndDispatcher(
            userHome,
            new StubHarnessAdapter(AdapterConsts.ADAPTER_ANTIGRAVITY, isAvailable: false),
            new StubHarnessAdapter(AdapterConsts.ADAPTER_PASEO, isAvailable: true));

        manager.InitializeFromStartup(explicitRepoPath: null);

        BoardRepositorySummary repoA = await manager.AddOrCreateRepositoryAsync(
            path: repoAPath,
            name: "Alpha",
            baseBranch: "main",
            createDirectory: true,
            initializeGit: true,
            createInitialCommit: true,
            activate: true);

        Assert.True(Directory.Exists(Path.Combine(repoAPath, ".git")));
        Assert.True(repoA.IsActive);
        Assert.StartsWith(Path.Combine(userHome, "repos"), repoA.DataDirectory, StringComparison.OrdinalIgnoreCase);
        Assert.False(Directory.Exists(Path.Combine(repoAPath, "local", "agent-board")));

        // 在仓库 A 创建工单
        BoardRepositoryContext ctxA = manager.ResolveRequiredContext();
        TaskItem taskA = ctxA.BoardService.CreateTask(new CreateTaskRequest { Title = "Alpha Task 1" });
        Assert.Equal("Alpha Task 1", taskA.Title);

        // 通过 MCP 新建并切换到仓库 B
        string createReq = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 10,
            method = "tools/call",
            @params = new
            {
                name = "board_manage_repositories",
                arguments = new
                {
                    action = "create",
                    path = repoBPath,
                    name = "Beta",
                    baseBranch = "main"
                }
            }
        });
        string? createResp = await mcp.HandleJsonRpcAsync(createReq, CancellationToken.None);
        Assert.NotNull(createResp);
        using (JsonDocument doc = JsonDocument.Parse(createResp!))
        {
            Assert.False(doc.RootElement.GetProperty("result").GetProperty("isError").GetBoolean());
        }

        BoardRepositoryContext ctxB = manager.ResolveRequiredContext();
        Assert.Equal("Beta", ctxB.Config.RepositoryName);
        Assert.Empty(ctxB.BoardService.ListTasks(new TaskFilterQuery()));

        TaskItem taskB = ctxB.BoardService.CreateTask(new CreateTaskRequest { Title = "Beta Task 1" });
        Assert.Equal("Beta Task 1", taskB.Title);

        // 切回仓库 A，确认数据严格隔离互不串扰
        manager.SwitchActiveRepository(repoA.Id);
        Assert.Equal(repoA.Id, manager.GetActiveRepositoryId());
        IReadOnlyList<TaskItem> tasksInA = manager.ResolveRequiredContext().BoardService.ListTasks(new TaskFilterQuery());
        Assert.Single(tasksInA);
        Assert.Equal("Alpha Task 1", tasksInA[0].Title);

        // 指定 repoSelector 可在活跃仓为 A 时精准访问仓库 B
        IReadOnlyList<TaskItem> tasksInB = manager.ResolveRequiredContext(ctxB.RepoId).BoardService.ListTasks(new TaskFilterQuery());
        Assert.Single(tasksInB);
        Assert.Equal("Beta Task 1", tasksInB[0].Title);

        // 移除仓库 B 仅移除登记，不删除磁盘代码目录
        bool removed = await manager.RemoveRepositoryAsync(ctxB.RepoId, force: false);
        Assert.True(removed);
        Assert.True(Directory.Exists(repoBPath));
        Assert.Single(manager.ListRepositories());

        foreach (BoardRepositoryContext ctx in manager.GetAllLoadedContexts())
        {
            await ctx.DisposeAsync();
        }
    }

    // 行为: AgentBoard/兼容旧单仓数据目录与逐用户默认Harness优先级
    [Fact]
    public async Task LegacyDataDirectoryAndUserDefaultAdapter_ShouldRespectPrecedence()
    {
        string userHome = Path.Combine(_tempRoot, "user-home");
        string legacyRepoPath = Path.Combine(_tempRoot, "legacy-repo");
        string legacyDataDir = Path.Combine(legacyRepoPath, "local", "agent-board");
        Directory.CreateDirectory(legacyDataDir);
        File.WriteAllText(Path.Combine(legacyDataDir, BoardCoreConsts.DEFAULT_DATABASE_FILE_NAME), string.Empty);

        // 覆盖一个带显式 defaultAdapter 的仓库与一个未显式配置的仓库
        string explicitAdapterRepo = Path.Combine(_tempRoot, "explicit-repo");
        Directory.CreateDirectory(explicitAdapterRepo);
        File.WriteAllText(
            Path.Combine(explicitAdapterRepo, BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME),
            """{"repositoryName":"ExplicitRepo","defaultAdapter":"codex"}""");

        (BoardRepositoryManager manager, _) = CreateManagerAndDispatcher(
            userHome,
            new StubHarnessAdapter(AdapterConsts.ADAPTER_ANTIGRAVITY, isAvailable: false),
            new StubHarnessAdapter(AdapterConsts.ADAPTER_CLAUDE_CODE, isAvailable: true),
            new StubHarnessAdapter(AdapterConsts.ADAPTER_CODEX, isAvailable: true));

        manager.InitializeFromStartup(explicitRepoPath: null);

        BoardRepositorySummary legacySummary = await manager.AddOrCreateRepositoryAsync(
            path: legacyRepoPath,
            initializeGit: true,
            createInitialCommit: true,
            activate: true);
        Assert.Equal(Path.GetFullPath(legacyDataDir), Path.GetFullPath(legacySummary.DataDirectory));

        // 修改逐用户默认适配器后，未显式配置的项目应自动切换，显式配置的项目保持不变
        manager.UpdateUserPreferences(defaultAdapter: AdapterConsts.ADAPTER_CLAUDE_CODE, defaultModel: "sonnet");
        BoardRepositoryContext legacyCtx = manager.ResolveRequiredContext(legacySummary.Id);
        Assert.Equal(AdapterConsts.ADAPTER_CLAUDE_CODE, legacyCtx.Config.DefaultAdapter);
        Assert.Equal("sonnet", legacyCtx.Config.DefaultModel);

        BoardRepositorySummary explicitSummary = await manager.AddOrCreateRepositoryAsync(
            path: explicitAdapterRepo,
            initializeGit: true,
            createInitialCommit: true,
            activate: true);
        BoardRepositoryContext explicitCtx = manager.ResolveRequiredContext(explicitSummary.Id);
        Assert.Equal(AdapterConsts.ADAPTER_CODEX, explicitCtx.Config.DefaultAdapter);

        foreach (BoardRepositoryContext ctx in manager.GetAllLoadedContexts())
        {
            await ctx.DisposeAsync();
        }
    }

    private static (BoardRepositoryManager Manager, MultiRepoMcpDispatcher Mcp) CreateManagerAndDispatcher(
        string userHome,
        params IHarnessAdapter[] adapters)
    {
        UserBoardConfigStore store = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new(adapters);
        IProcessRunner runner = new ProcessRunner();
        BoardLogStore globalLogs = new(store.ResolveGlobalLogsRootPath(), store.ResolveGlobalTestLogsRootPath());
        BoardRepositoryManager manager = new(
            store,
            notifier,
            registry,
            runner,
            globalLogs,
            NullLoggerFactory.Instance);
        MultiRepoMcpDispatcher mcp = new(manager, NullLogger<MultiRepoMcpDispatcher>.Instance);
        return (manager, mcp);
    }

    private sealed class StubHarnessAdapter : IHarnessAdapter
    {
        public StubHarnessAdapter(string name, bool isAvailable)
        {
            Name = name;
            IsAvailable = isAvailable;
        }

        public string Name { get; }
        public bool IsAvailable { get; }
        public string StatusSummary => IsAvailable ? "就绪" : "未连接";

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = "stub-session", SessionTitle = request.SessionTitle });

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }
}
