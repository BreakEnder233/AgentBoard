using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Paseo;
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

        BoardRepositoryContext ctxA = manager.ResolveRequiredContext();
        TaskItem taskA = ctxA.BoardService.CreateTask(new CreateTaskRequest { Title = "Alpha Task 1" });
        Assert.Equal("Alpha Task 1", taskA.Title);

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

        manager.SwitchActiveRepository(repoA.Id);
        Assert.Equal(repoA.Id, manager.GetActiveRepositoryId());
        IReadOnlyList<TaskItem> tasksInA = manager.ResolveRequiredContext().BoardService.ListTasks(new TaskFilterQuery());
        Assert.Single(tasksInA);
        Assert.Equal("Alpha Task 1", tasksInA[0].Title);

        IReadOnlyList<TaskItem> tasksInB = manager.ResolveRequiredContext(ctxB.RepoId).BoardService.ListTasks(new TaskFilterQuery());
        Assert.Single(tasksInB);
        Assert.Equal("Beta Task 1", tasksInB[0].Title);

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

    // 行为: AgentBoard/多仓库MCP显式repoId防串仓、分仓日志与绝对WorktreeRoot隔离
    [Fact]
    public async Task MultiRepoIsolation_McpRepoIdSchema_ScopedLogs_AndRootedWorktreeIsolation()
    {
        string userHome = Path.Combine(_tempRoot, "user-home");
        string sharedWtRoot = Path.Combine(_tempRoot, "shared-worktrees");
        string repoAPath = Path.Combine(_tempRoot, "repo-a");
        string repoBPath = Path.Combine(_tempRoot, "repo-b");
        Directory.CreateDirectory(repoAPath);
        Directory.CreateDirectory(repoBPath);
        File.WriteAllText(
            Path.Combine(repoAPath, BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME),
            $$"""{"repositoryName":"RepoA","worktreeRoot":"{{sharedWtRoot.Replace("\\", "\\\\")}}"}""");
        File.WriteAllText(
            Path.Combine(repoBPath, BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME),
            $$"""{"repositoryName":"RepoB","worktreeRoot":"{{sharedWtRoot.Replace("\\", "\\\\")}}"}""");

        // 所有适配器均不可用时，不应按字母序回落到 antigravity
        (BoardRepositoryManager manager, MultiRepoMcpDispatcher mcp) = CreateManagerAndDispatcher(
            userHome,
            new StubHarnessAdapter(AdapterConsts.ADAPTER_ANTIGRAVITY, isAvailable: false),
            new StubHarnessAdapter(AdapterConsts.ADAPTER_PASEO, isAvailable: false),
            new StubHarnessAdapter(AdapterConsts.ADAPTER_CLAUDE_CODE, isAvailable: false));
        manager.InitializeFromStartup(explicitRepoPath: null);
        Assert.Equal(AdapterConsts.ADAPTER_PASEO, manager.ResolveEffectiveDefaultAdapter(null));

        string? filesResp = await mcp.HandleJsonRpcAsync(
            """{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"board_get_logs","arguments":{"action":"files"}}}""",
            CancellationToken.None);
        Assert.NotNull(filesResp);
        using (JsonDocument doc = JsonDocument.Parse(filesResp!))
        {
            JsonElement res = doc.RootElement.GetProperty("result");
            Assert.False(res.GetProperty("isError").GetBoolean());
            Assert.True(res.GetProperty("structuredContent").TryGetProperty("files", out _));
        }

        string? saveModelResp = await mcp.HandleJsonRpcAsync(
            """{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"board_list_models","arguments":{"action":"save","adapterName":"paseo","modelId":"x"}}}""",
            CancellationToken.None);
        Assert.NotNull(saveModelResp);
        using (JsonDocument doc = JsonDocument.Parse(saveModelResp!))
        {
            Assert.True(doc.RootElement.GetProperty("result").GetProperty("isError").GetBoolean());
        }

        string? toolsResp = await mcp.HandleJsonRpcAsync(
            """{"jsonrpc":"2.0","id":3,"method":"tools/list"}""",
            CancellationToken.None);
        Assert.NotNull(toolsResp);
        using (JsonDocument doc = JsonDocument.Parse(toolsResp!))
        {
            JsonElement tools = doc.RootElement.GetProperty("result").GetProperty("tools");
            JsonElement runTestsTool = tools.EnumerateArray().First(t => t.GetProperty("name").GetString() == "board_run_tests");
            Assert.True(runTestsTool.GetProperty("inputSchema").GetProperty("properties").TryGetProperty("repoId", out _));
            JsonElement submitMergeTool = tools.EnumerateArray().First(t => t.GetProperty("name").GetString() == "board_submit_for_merge");
            Assert.True(submitMergeTool.GetProperty("inputSchema").GetProperty("properties").TryGetProperty("repoId", out _));
        }

        BoardRepositorySummary sumA = await manager.AddOrCreateRepositoryAsync(repoAPath, initializeGit: true, createInitialCommit: true, activate: true);
        BoardRepositorySummary sumB = await manager.AddOrCreateRepositoryAsync(repoBPath, initializeGit: true, createInitialCommit: true, activate: true);

        Assert.NotEqual(sumA.WorktreeRoot, sumB.WorktreeRoot);
        Assert.Contains(sumA.Id, sumA.WorktreeRoot, StringComparison.OrdinalIgnoreCase);
        Assert.Contains(sumB.Id, sumB.WorktreeRoot, StringComparison.OrdinalIgnoreCase);

        BoardRepositoryContext ctxA = manager.ResolveRequiredContext(sumA.Id);
        Assert.NotEmpty(ctxA.LogStore.QueryEntries());

        string createInAReq = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 4,
            method = "tools/call",
            @params = new
            {
                name = "board_create_task",
                arguments = new { repoId = sumA.Id, title = "Only In Repo A" }
            }
        });
        string? createInAResp = await mcp.HandleJsonRpcAsync(createInAReq, CancellationToken.None);
        Assert.NotNull(createInAResp);
        using (JsonDocument doc = JsonDocument.Parse(createInAResp!))
        {
            Assert.False(doc.RootElement.GetProperty("result").GetProperty("isError").GetBoolean());
        }

        Assert.Single(ctxA.BoardService.ListTasks(new TaskFilterQuery()));
        Assert.Empty(manager.ResolveRequiredContext(sumB.Id).BoardService.ListTasks(new TaskFilterQuery()));

        string? badRepoResp = await mcp.HandleJsonRpcAsync(
            """{"jsonrpc":"2.0","id":5,"method":"tools/call","params":{"name":"board_get_snapshot","arguments":{"repoId":"non-existent-repo"}}}""",
            CancellationToken.None);
        Assert.NotNull(badRepoResp);
        using (JsonDocument doc = JsonDocument.Parse(badRepoResp!))
        {
            Assert.True(doc.RootElement.GetProperty("result").GetProperty("isError").GetBoolean());
        }

        foreach (BoardRepositoryContext ctx in manager.GetAllLoadedContexts())
        {
            await ctx.DisposeAsync();
        }
    }

    // 行为: AgentBoard/Paseo多Provider模型自动发现与非Antigravity默认启动
    [Fact]
    public async Task PaseoModelResolver_DiscoversNonAntigravityProvidersAndResolvesLaunchModel()
    {
        Queue<PaseoCliResult> responses = new(
        [
            new PaseoCliResult(0, """[{"id":"claude","available":true},{"id":"codex","available":true}]""", string.Empty),
            new PaseoCliResult(0, """[{"id":"claude-sonnet-4-5","name":"Claude Sonnet 4.5"}]""", string.Empty),
            new PaseoCliResult(0, """[{"id":"gpt-5.4","name":"GPT 5.4"}]""", string.Empty)
        ]);
        StubPaseoCliRunner runner = new(responses);
        PaseoModelResolver resolver = new(runner);

        IReadOnlyList<AdapterModelOption> models = await resolver.ForceRefreshModelsAsync(CancellationToken.None);

        Assert.Contains(models, m => m.ModelId == "claude/claude-sonnet-4-5");
        Assert.Contains(models, m => m.ModelId == "codex/gpt-5.4");
        Assert.DoesNotContain(models, m => m.ModelId == "pro");

        (string provider, string model) = resolver.ResolveProviderAndModelForLaunch(null);
        Assert.Equal("claude", provider);
        Assert.Equal("claude-sonnet-4-5", model);
    }

    // 行为: AgentBoard/仓库级Walkthrough开关默认关闭且按仓库持久化隔离
    [Fact]
    public async Task RepoWalkthroughToggle_DefaultsOff_PersistsPerRepo_AndControlsNewTasks()
    {
        string userHome = Path.Combine(_tempRoot, "user-home");
        string repoAPath = Path.Combine(_tempRoot, "wt-repo-a");
        string repoBPath = Path.Combine(_tempRoot, "wt-repo-b");
        (BoardRepositoryManager manager, MultiRepoMcpDispatcher mcp) = CreateManagerAndDispatcher(
            userHome,
            new StubHarnessAdapter(AdapterConsts.ADAPTER_PASEO, isAvailable: true));
        manager.InitializeFromStartup(explicitRepoPath: null);

        BoardRepositorySummary sumA = await manager.AddOrCreateRepositoryAsync(repoAPath, "RepoA", "main", true, true, true, activate: true);
        BoardRepositorySummary sumB = await manager.AddOrCreateRepositoryAsync(repoBPath, "RepoB", "main", true, true, true, activate: false);
        Assert.False(sumA.RequireWalkthroughByDefault);
        Assert.False(sumB.RequireWalkthroughByDefault);
        Assert.False(manager.ResolveRequiredContext(sumA.Id).BoardService.CreateTask(new CreateTaskRequest { Title = "A-Default" }).RequireWalkthrough);

        string updateReq = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 20,
            method = "tools/call",
            @params = new { name = "board_manage_repositories", arguments = new { action = "update", repoId = sumA.Id, requireWalkthrough = true } }
        });
        string? updateResp = await mcp.HandleJsonRpcAsync(updateReq, CancellationToken.None);
        Assert.NotNull(updateResp);
        using (JsonDocument doc = JsonDocument.Parse(updateResp!))
        {
            Assert.False(doc.RootElement.GetProperty("result").GetProperty("isError").GetBoolean());
        }

        Assert.True(manager.ResolveRequiredContext(sumA.Id).Config.RequireWalkthroughByDefault);
        Assert.True(manager.ResolveRequiredContext(sumA.Id).BoardService.CreateTask(new CreateTaskRequest { Title = "A-Enabled" }).RequireWalkthrough);
        Assert.False(manager.ResolveRequiredContext(sumB.Id).BoardService.CreateTask(new CreateTaskRequest { Title = "B-StillOff" }).RequireWalkthrough);
        using (JsonDocument payloadDoc = JsonDocument.Parse(JsonSerializer.Serialize(
            manager.BuildBoardPayload(null, sumA.Id),
            new JsonSerializerOptions(JsonSerializerDefaults.Web))))
        {
            Assert.True(payloadDoc.RootElement.GetProperty("config").GetProperty("requireWalkthroughByDefault").GetBoolean());
        }

        UserBoardConfig reloaded = new UserBoardConfigStore(userHome).Load();
        Assert.Equal(true, reloaded.Repositories.Single(r => r.Id == sumA.Id).RequireWalkthrough);
        Assert.Null(reloaded.Repositories.Single(r => r.Id == sumB.Id).RequireWalkthrough);

        Assert.False(manager.UpdateRepositorySettings(sumA.Id, requireWalkthrough: false).RequireWalkthroughByDefault);
        Assert.False(manager.ResolveRequiredContext(sumA.Id).BoardService.CreateTask(new CreateTaskRequest { Title = "A-Disabled" }).RequireWalkthrough);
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

    // 行为: BoardConfigLoader优先读取.agentboard.json并兼容回退读取agentboard.config.json
    [Fact]
    public void BoardConfigLoader_PrefersDotAgentboardAndFallsBackToAgentboardConfigJson()
    {
        string repoFallback = Path.Combine(_tempRoot, "cfg-fallback");
        Directory.CreateDirectory(repoFallback);
        File.WriteAllText(
            Path.Combine(repoFallback, BoardCoreConsts.ALT_CONFIG_FILE_NAME),
            """
            {
              "reviewPolicy": "RequiredHuman",
              "defaultAllowedScopes": ["src/", "docs/*.md"],
              "smartTest": {
                "shards": [
                  { "name": "core", "watchPatterns": ["src/**"], "commandTemplate": "pytest tests/core" }
                ]
              }
            }
            """);

        BoardProjectConfig fallbackCfg = BoardConfigLoader.Load(repoFallback);
        Assert.Equal(Enum_ReviewPolicy.RequiredHuman, fallbackCfg.ReviewPolicy);
        Assert.True(fallbackCfg.HasExplicitReviewPolicy);
        Assert.True(fallbackCfg.HasExplicitDefaultAllowedScopes);
        Assert.Equal(["src/", "docs/*.md"], fallbackCfg.DefaultAllowedScopes);
        Assert.NotNull(fallbackCfg.SmartTest);
        Assert.Single(fallbackCfg.SmartTest!.Shards);

        File.WriteAllText(
            Path.Combine(repoFallback, BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME),
            """
            {
              "reviewPolicy": "None",
              "defaultAllowedScopes": []
            }
            """);
        BoardProjectConfig primaryCfg = BoardConfigLoader.Load(repoFallback);
        Assert.Equal(Enum_ReviewPolicy.None, primaryCfg.ReviewPolicy);
        Assert.True(primaryCfg.HasExplicitDefaultAllowedScopes);
        Assert.Empty(primaryCfg.DefaultAllowedScopes);
        Assert.Null(primaryCfg.SmartTest);
    }

    // 行为: 仓库级defaultAllowedScopes(默认空不限制)与最低ReviewPolicy(默认Agent)按仓库持久化并作用于新建工单
    [Fact]
    public async Task RepoGovernanceSettings_DefaultToAgentReviewAndUnrestrictedScope_PersistAndApply()
    {
        string userHome = Path.Combine(_tempRoot, "gov-user-home");
        string repoAPath = Path.Combine(_tempRoot, "gov-repo-a");
        string repoBPath = Path.Combine(_tempRoot, "gov-repo-b");
        (BoardRepositoryManager manager, MultiRepoMcpDispatcher mcp) = CreateManagerAndDispatcher(
            userHome,
            new StubHarnessAdapter(AdapterConsts.ADAPTER_PASEO, isAvailable: true));
        manager.InitializeFromStartup(explicitRepoPath: null);

        BoardRepositorySummary sumA = await manager.AddOrCreateRepositoryAsync(repoAPath, "GovRepoA", "main", true, true, true, activate: true);
        BoardRepositorySummary sumB = await manager.AddOrCreateRepositoryAsync(repoBPath, "GovRepoB", "main", true, true, true, activate: false);

        Assert.Equal(Enum_ReviewPolicy.Agent, sumA.ReviewPolicy);
        Assert.Equal(Enum_ScopeEnforcementMode.EnforceWhenDeclared, sumA.ScopeEnforcement);
        Assert.False(sumA.AllowAgentSelfExpandScope);
        Assert.Empty(sumA.DefaultAllowedScopes);
        Assert.Empty(manager.ResolveRequiredContext(sumA.Id).BoardService.CreateTask(new CreateTaskRequest { Title = "UnrestrictedByDefault" }).AllowedScopes);

        string updateReq = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 31,
            method = "tools/call",
            @params = new
            {
                name = "board_manage_repositories",
                arguments = new
                {
                    action = "update",
                    repoId = sumA.Id,
                    reviewPolicy = "RequiredHuman",
                    scopeEnforcement = "RequireScope",
                    allowAgentSelfExpandScope = true,
                    defaultAllowedScopes = new[] { "./Src/", "docs/*.md" }
                }
            }
        });
        string? updateResp = await mcp.HandleJsonRpcAsync(updateReq, CancellationToken.None);
        Assert.NotNull(updateResp);
        using (JsonDocument doc = JsonDocument.Parse(updateResp!))
        {
            Assert.False(doc.RootElement.GetProperty("result").GetProperty("isError").GetBoolean());
        }

        BoardRepositoryContext ctxA = manager.ResolveRequiredContext(sumA.Id);
        Assert.Equal(Enum_ReviewPolicy.RequiredHuman, ctxA.Config.ReviewPolicy);
        Assert.Equal(Enum_ScopeEnforcementMode.RequireScope, ctxA.Config.ScopeEnforcement);
        Assert.True(ctxA.Config.AllowAgentSelfExpandScope);
        Assert.Equal(["Src/", "docs/*.md"], ctxA.Config.DefaultAllowedScopes);

        TaskItem inheritedTask = ctxA.BoardService.CreateTask(new CreateTaskRequest { Title = "InheritedScopeTask" });
        Assert.Equal(["Src/", "docs/*.md"], inheritedTask.AllowedScopes);

        TaskItem overrideTask = ctxA.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "ExplicitOverrideTask",
            AllowedScopes = ["Tests/"]
        });
        Assert.Equal(["Tests/"], overrideTask.AllowedScopes);

        Assert.Empty(manager.ResolveRequiredContext(sumB.Id).BoardService.CreateTask(new CreateTaskRequest { Title = "RepoBStillUnrestricted" }).AllowedScopes);

        using (JsonDocument boardDoc = JsonDocument.Parse(JsonSerializer.Serialize(
            manager.BuildBoardPayload(null, sumA.Id),
            new JsonSerializerOptions(JsonSerializerDefaults.Web)
            {
                Converters = { new System.Text.Json.Serialization.JsonStringEnumConverter() }
            })))
        {
            JsonElement cfgEl = boardDoc.RootElement.GetProperty("config");
            Assert.Equal("RequiredHuman", cfgEl.GetProperty("reviewPolicy").GetString());
            Assert.Equal("RequireScope", cfgEl.GetProperty("scopeEnforcement").GetString());
            Assert.True(cfgEl.GetProperty("allowAgentSelfExpandScope").GetBoolean());
            Assert.Equal(2, cfgEl.GetProperty("defaultAllowedScopes").GetArrayLength());
        }

        // 在 repoB 写入 .agentboard.json 默认范围，再通过 MCP 显式清为空数组 [] 覆盖为不限制
        File.WriteAllText(
            Path.Combine(repoBPath, BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME),
            """
            {
              "defaultAllowedScopes": ["packages/"],
              "reviewPolicy": "None"
            }
            """);

        foreach (BoardRepositoryContext ctx in manager.GetAllLoadedContexts())
        {
            await ctx.DisposeAsync();
        }

        (BoardRepositoryManager reloadedMgr, MultiRepoMcpDispatcher reloadedMcp) = CreateManagerAndDispatcher(
            userHome,
            new StubHarnessAdapter(AdapterConsts.ADAPTER_PASEO, isAvailable: true));
        reloadedMgr.InitializeFromStartup(explicitRepoPath: null);

        Assert.Equal(["Src/", "docs/*.md"], reloadedMgr.ResolveRequiredContext(sumA.Id).Config.DefaultAllowedScopes);
        Assert.Equal(["packages/"], reloadedMgr.ResolveRequiredContext(sumB.Id).Config.DefaultAllowedScopes);
        Assert.Equal(Enum_ReviewPolicy.None, reloadedMgr.ResolveRequiredContext(sumB.Id).Config.ReviewPolicy);

        string clearReq = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 32,
            method = "tools/call",
            @params = new
            {
                name = "board_manage_repositories",
                arguments = new
                {
                    action = "update",
                    repoId = sumB.Id,
                    defaultAllowedScopes = Array.Empty<string>(),
                    reviewPolicy = "Agent"
                }
            }
        });
        string? clearResp = await reloadedMcp.HandleJsonRpcAsync(clearReq, CancellationToken.None);
        Assert.NotNull(clearResp);
        using (JsonDocument doc = JsonDocument.Parse(clearResp!))
        {
            Assert.False(doc.RootElement.GetProperty("result").GetProperty("isError").GetBoolean());
        }

        Assert.Empty(reloadedMgr.ResolveRequiredContext(sumB.Id).Config.DefaultAllowedScopes);
        Assert.Equal(Enum_ReviewPolicy.Agent, reloadedMgr.ResolveRequiredContext(sumB.Id).Config.ReviewPolicy);
        Assert.Empty(reloadedMgr.ResolveRequiredContext(sumB.Id).BoardService.CreateTask(new CreateTaskRequest { Title = "ClearedToUnrestricted" }).AllowedScopes);

        foreach (BoardRepositoryContext ctx in reloadedMgr.GetAllLoadedContexts())
        {
            await ctx.DisposeAsync();
        }
    }

    // 行为: 仓库级RequireParentAuditRound默认开启，支持.agentboard.json与MCP仓库更新覆盖并在重加载后持久化
    [Fact]
    public async Task RepoParentAuditRound_DefaultsToEnabled_CanBeConfiguredByProjectFileAndMcpUpdateAndPersists()
    {
        string userHome = Path.Combine(_tempRoot, "audit-user-home");
        string repoAPath = Path.Combine(_tempRoot, "audit-repo-a");
        string repoBPath = Path.Combine(_tempRoot, "audit-repo-b");

        (BoardRepositoryManager manager, MultiRepoMcpDispatcher mcp) = CreateManagerAndDispatcher(
            userHome,
            new StubHarnessAdapter(AdapterConsts.ADAPTER_PASEO, isAvailable: true));
        manager.InitializeFromStartup(explicitRepoPath: null);

        BoardRepositorySummary sumA = await manager.AddOrCreateRepositoryAsync(repoAPath, "AuditRepoA", "main", true, true, true, activate: true);
        BoardRepositorySummary sumB = await manager.AddOrCreateRepositoryAsync(repoBPath, "AuditRepoB", "main", true, true, true, activate: false);

        Assert.True(sumA.RequireParentAuditRound);
        Assert.True(manager.ResolveRequiredContext(sumA.Id).Config.RequireParentAuditRound);

        JsonSerializerOptions webOpts = new(JsonSerializerDefaults.Web)
        {
            Converters = { new System.Text.Json.Serialization.JsonStringEnumConverter() }
        };
        using (JsonDocument boardDoc = JsonDocument.Parse(JsonSerializer.Serialize(manager.BuildBoardPayload(null, sumA.Id), webOpts)))
        {
            Assert.True(boardDoc.RootElement.GetProperty("config").GetProperty("requireParentAuditRound").GetBoolean());
        }

        string disableReq = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 41,
            method = "tools/call",
            @params = new
            {
                name = "board_manage_repositories",
                arguments = new
                {
                    action = "update",
                    repoId = sumA.Id,
                    requireParentAuditRound = false
                }
            }
        });
        string? disableResp = await mcp.HandleJsonRpcAsync(disableReq, CancellationToken.None);
        Assert.NotNull(disableResp);
        using (JsonDocument doc = JsonDocument.Parse(disableResp!))
        {
            JsonElement res = doc.RootElement.GetProperty("result");
            Assert.False(res.GetProperty("isError").GetBoolean());
            Assert.False(res.GetProperty("structuredContent").GetProperty("repository").GetProperty("requireParentAuditRound").GetBoolean());
        }

        Assert.False(manager.ResolveRequiredContext(sumA.Id).Config.RequireParentAuditRound);
        using (JsonDocument boardDocAfter = JsonDocument.Parse(JsonSerializer.Serialize(manager.BuildBoardPayload(null, sumA.Id), webOpts)))
        {
            Assert.False(boardDocAfter.RootElement.GetProperty("config").GetProperty("requireParentAuditRound").GetBoolean());
        }

        // repoB 通过项目配置文件关闭父单独立审计轮次
        File.WriteAllText(
            Path.Combine(repoBPath, BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME),
            """
            {
              "requireParentAuditRound": false
            }
            """);
        BoardProjectConfig loadedB = BoardConfigLoader.Load(repoBPath);
        Assert.True(loadedB.HasExplicitRequireParentAuditRound);
        Assert.False(loadedB.RequireParentAuditRound);

        foreach (BoardRepositoryContext ctx in manager.GetAllLoadedContexts())
        {
            await ctx.DisposeAsync();
        }

        (BoardRepositoryManager reloadedMgr, MultiRepoMcpDispatcher reloadedMcp) = CreateManagerAndDispatcher(
            userHome,
            new StubHarnessAdapter(AdapterConsts.ADAPTER_PASEO, isAvailable: true));
        reloadedMgr.InitializeFromStartup(explicitRepoPath: null);

        Assert.False(reloadedMgr.ResolveRequiredContext(sumA.Id).Config.RequireParentAuditRound);
        Assert.False(reloadedMgr.ResolveRequiredContext(sumB.Id).Config.RequireParentAuditRound);

        // 通过 MCP 将 repoB 重新开启并确认覆写生效
        string enableBReq = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 42,
            method = "tools/call",
            @params = new
            {
                name = "board_manage_repositories",
                arguments = new
                {
                    action = "update",
                    repoId = sumB.Id,
                    requireParentAuditRound = true
                }
            }
        });
        string? enableBResp = await reloadedMcp.HandleJsonRpcAsync(enableBReq, CancellationToken.None);
        Assert.NotNull(enableBResp);
        using (JsonDocument doc = JsonDocument.Parse(enableBResp!))
        {
            Assert.False(doc.RootElement.GetProperty("result").GetProperty("isError").GetBoolean());
        }
        Assert.True(reloadedMgr.ResolveRequiredContext(sumB.Id).Config.RequireParentAuditRound);

        foreach (BoardRepositoryContext ctx in reloadedMgr.GetAllLoadedContexts())
        {
            await ctx.DisposeAsync();
        }
    }

    // 行为: AgentBoard/McpToolCatalog与MultiRepoMcpDispatcher对齐board_list_tasks/board_get_timeline字段并默认FilterTerminalOnly=true
    [Fact]
    public async Task McpCatalogAndMultiRepoFilter_ExposeExpectedSchemasAndDefaults()
    {
        IReadOnlyList<object> tools = McpToolCatalog.BuildToolDefinitions(includeMcpAppOnlyApproval: true);
        System.Text.Json.Nodes.JsonNode? catalogNode = JsonSerializer.SerializeToNode(tools);
        Assert.NotNull(catalogNode);
        System.Text.Json.Nodes.JsonArray toolArray = catalogNode!.AsArray();

        System.Text.Json.Nodes.JsonNode? listTasksProps = toolArray
            .First(t => t?["name"]?.GetValue<string>() == "board_list_tasks")?["inputSchema"]?["properties"];
        Assert.NotNull(listTasksProps?["archivedOnly"]);
        Assert.NotNull(listTasksProps?["limit"]);
        Assert.NotNull(listTasksProps?["offset"]);

        System.Text.Json.Nodes.JsonNode? timelineProps = toolArray
            .First(t => t?["name"]?.GetValue<string>() == "board_get_timeline")?["inputSchema"]?["properties"];
        Assert.NotNull(timelineProps?["includeArchived"]);

        string userHome = Path.Combine(_tempRoot, "user-home-filter");
        string repoPath = Path.Combine(_tempRoot, "repo-filter");
        (BoardRepositoryManager manager, MultiRepoMcpDispatcher mcp) = CreateManagerAndDispatcher(
            userHome,
            new StubHarnessAdapter(AdapterConsts.ADAPTER_PASEO, isAvailable: true));
        manager.InitializeFromStartup(explicitRepoPath: null);

        BoardRepositorySummary repo = await manager.AddOrCreateRepositoryAsync(
            path: repoPath,
            name: "FilterRepo",
            baseBranch: "main",
            createDirectory: true,
            initializeGit: true,
            createInitialCommit: true,
            activate: true);

        BoardRepositoryContext ctx = manager.ResolveRequiredContext(repo.Id);
        TaskItem activeTask = ctx.BoardService.CreateTask(new CreateTaskRequest { Title = "活跃工单", PublishImmediately = true });
        TaskItem draftTask = ctx.BoardService.CreateTask(new CreateTaskRequest { Title = "草稿工单", PublishImmediately = false });

        string snapshotReq = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 10,
            method = "tools/call",
            @params = new
            {
                name = "board_get_snapshot",
                arguments = new
                {
                    fromUtc = DateTimeOffset.UtcNow.AddHours(1).ToString("O")
                }
            }
        });
        string? snapshotResp = await mcp.HandleJsonRpcAsync(snapshotReq, CancellationToken.None);
        Assert.NotNull(snapshotResp);
        using (JsonDocument doc = JsonDocument.Parse(snapshotResp!))
        {
            JsonElement tasks = doc.RootElement.GetProperty("result").GetProperty("structuredContent").GetProperty("snapshot").GetProperty("tasks");
            Assert.Equal(2, tasks.GetArrayLength());
            Assert.Contains(tasks.EnumerateArray(), t => t.GetProperty("id").GetInt64() == activeTask.Id);
            Assert.Contains(tasks.EnumerateArray(), t => t.GetProperty("id").GetInt64() == draftTask.Id);
        }

        string listStatusReq = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 11,
            method = "tools/call",
            @params = new
            {
                name = "board_list_tasks",
                arguments = new { status = "Draft" }
            }
        });
        string? listStatusResp = await mcp.HandleJsonRpcAsync(listStatusReq, CancellationToken.None);
        Assert.NotNull(listStatusResp);
        using (JsonDocument doc = JsonDocument.Parse(listStatusResp!))
        {
            JsonElement tasks = doc.RootElement.GetProperty("result").GetProperty("structuredContent").GetProperty("tasks");
            Assert.Single(tasks.EnumerateArray());
            Assert.Equal(draftTask.Id, tasks[0].GetProperty("id").GetInt64());
        }

        foreach (BoardRepositoryContext loaded in manager.GetAllLoadedContexts())
        {
            await loaded.DisposeAsync();
        }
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

    private sealed class StubPaseoCliRunner : IPaseoCliRunner
    {
        private readonly Queue<PaseoCliResult> _responses;

        public StubPaseoCliRunner(Queue<PaseoCliResult> responses)
        {
            _responses = responses;
        }

        public bool IsCliInstalled => true;
        public string? ResolvedCliPath => "paseo";
        public bool SupportsDirectMultiLineArgs => true;

        public Task<PaseoCliResult> RunAsync(
            IReadOnlyList<string> arguments,
            string? workingDirectory,
            CancellationToken cancellationToken)
        {
            return Task.FromResult(_responses.Count > 0
                ? _responses.Dequeue()
                : new PaseoCliResult(1, string.Empty, "no stub response"));
        }
    }
}
