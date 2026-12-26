using System.Net;
using System.Net.Http.Json;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Services;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class McpExecutorAndSubmitParityTests : IDisposable
{
    private static readonly JsonSerializerOptions CamelJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly string _tempRoot;

    public McpExecutorAndSubmitParityTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-s4-mcp-parity-{Guid.NewGuid():N}");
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

    // 行为: AgentBoard/MultiRepoMcpDispatcher经IRepoMcpToolExecutor直连执行应与BoardMcpToolDispatcher返回等价JSON-RPC结构，并清理死路由board_update_task_batch
    [Fact]
    public async Task MultiRepoMcpDispatcher_DirectExecutor_MatchesBoardDispatcherJsonRpcParity_AndRejectsDeadBatchRoute()
    {
        string userHome = Path.Combine(_tempRoot, "home-exec");
        string repoPath = CreateDirectoryRepo("exec-repo", ("src/app.cs", "class App {}\n"));
        (BoardRepositoryManager manager, MultiRepoMcpDispatcher multiMcp) = CreateManagerAndDispatcher(userHome);
        BoardRepositorySummary repo = await manager.AddOrCreateRepositoryAsync(
            repoPath,
            name: "ExecRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);

        BoardRepositoryContext ctx = manager.ResolveRequiredContext(repo.Id);
        Assert.IsAssignableFrom<IRepoMcpToolExecutor>(ctx.McpDispatcher);

        // 1) 创建工单（经 MultiRepoMcpDispatcher 直连 IRepoMcpToolExecutor）
        string createReq = BuildToolCallJsonRpc(1, "board_create_task", new
        {
            title = "直连执行器校验任务",
            priority = 300,
            autoMerge = false,
            publishImmediately = true,
            allowedScopes = new[] { "src/**" }
        });
        string? multiCreateResp = await multiMcp.HandleJsonRpcAsync(createReq, CancellationToken.None);
        Assert.NotNull(multiCreateResp);
        using JsonDocument multiCreateDoc = JsonDocument.Parse(multiCreateResp!);
        JsonElement createRes = multiCreateDoc.RootElement.GetProperty("result");
        Assert.False(createRes.GetProperty("isError").GetBoolean());
        long taskId = createRes.GetProperty("structuredContent").GetProperty("id").GetInt64();
        Assert.True(taskId > 0);

        // 2) board_list_tasks 在 MultiRepoMcpDispatcher 与 BoardMcpToolDispatcher.HandleJsonRpcAsync 间完全等价
        string listReq = BuildToolCallJsonRpc(2, "board_list_tasks", new { activeOnly = true });
        string? multiListResp = await multiMcp.HandleJsonRpcAsync(listReq, CancellationToken.None);
        string? directListResp = await ctx.McpDispatcher.HandleJsonRpcAsync(listReq, CancellationToken.None);
        Assert.Equal(directListResp, multiListResp);

        // 2b) InvokeToolAsync (Channel=Cli) 经统一分发内核返回一致数据与元信息
        using JsonDocument listArgsDoc = JsonDocument.Parse("""{"activeOnly":true}""");
        ToolInvocationResult cliResult = await multiMcp.InvokeToolAsync(
            "board_list_tasks",
            listArgsDoc.RootElement,
            new ToolInvocationContext(ToolInvocationChannel.Cli, ExplicitRepoId: repo.Id),
            CancellationToken.None);
        Assert.True(cliResult.Ok);
        Assert.Equal(repo.Id, cliResult.ResolvedRepoId);
        using JsonDocument cliListDoc = JsonDocument.Parse(cliResult.Text);
        Assert.Equal("直连执行器校验任务", cliListDoc.RootElement.GetProperty("tasks")[0].GetProperty("title").GetString());

        // 3) 死路由 board_update_task_batch 已被删除，两条路径均返回一致错误且不含 structuredContent
        string deadBatchReq = BuildToolCallJsonRpc(3, "board_update_task_batch", new
        {
            taskIds = new[] { taskId },
            priority = 200
        });
        string? multiDeadResp = await multiMcp.HandleJsonRpcAsync(deadBatchReq, CancellationToken.None);
        string? directDeadResp = await ctx.McpDispatcher.HandleJsonRpcAsync(deadBatchReq, CancellationToken.None);
        Assert.Equal(directDeadResp, multiDeadResp);
        using (JsonDocument deadDoc = JsonDocument.Parse(multiDeadResp!))
        {
            JsonElement deadRes = deadDoc.RootElement.GetProperty("result");
            Assert.True(deadRes.GetProperty("isError").GetBoolean());
            Assert.False(deadRes.TryGetProperty("structuredContent", out _));
            string errText = deadRes.GetProperty("content")[0].GetProperty("text").GetString() ?? string.Empty;
            Assert.Contains("未知工具：board_update_task_batch", errText, StringComparison.Ordinal);
        }

        // 4) board_update_task(taskIds=[...]) 仍正常支持批量更新
        string batchViaUpdateReq = BuildToolCallJsonRpc(4, "board_update_task", new
        {
            taskIds = new[] { taskId },
            priority = 450
        });
        string? batchUpdateResp = await multiMcp.HandleJsonRpcAsync(batchViaUpdateReq, CancellationToken.None);
        using (JsonDocument batchDoc = JsonDocument.Parse(batchUpdateResp!))
        {
            JsonElement batchRes = batchDoc.RootElement.GetProperty("result");
            Assert.False(batchRes.GetProperty("isError").GetBoolean());
            Assert.Equal(1, batchRes.GetProperty("structuredContent").GetProperty("updatedCount").GetInt32());
        }

        // 5) GovernanceGateException 在两条路径下均返回结构化 errorPayload 与紧凑 JSON 文本（修改越界文件触发 SCOPE_VIOLATION）
        TaskItem claimed = ctx.BoardService.TryClaimNextQueuedTask(t => t.Id == taskId)!;
        Assert.NotNull(claimed);
        VcsWorkspaceLease lease = await ctx.VcsProvider.IsolateAsync(claimed, CancellationToken.None);
        ctx.BoardService.BindWorktreeLocation(taskId, lease.BranchName ?? string.Empty, lease.WorkspacePath, lease.BaselineId);
        string outsideFile = Path.Combine(lease.WorkspacePath, "outside", "forbidden.cs");
        Directory.CreateDirectory(Path.GetDirectoryName(outsideFile)!);
        File.WriteAllText(outsideFile, "class Forbidden {}\n");

        string submitOutOfScopeReq = BuildToolCallJsonRpc(5, "board_submit_for_merge", new
        {
            taskId,
            summary = "越界改动提交"
        });
        string? multiGovErr = await multiMcp.HandleJsonRpcAsync(submitOutOfScopeReq, CancellationToken.None);
        string? directGovErr = await ctx.McpDispatcher.HandleJsonRpcAsync(submitOutOfScopeReq, CancellationToken.None);
        Assert.Equal(directGovErr, multiGovErr);
        using (JsonDocument govDoc = JsonDocument.Parse(multiGovErr!))
        {
            JsonElement govRes = govDoc.RootElement.GetProperty("result");
            Assert.True(govRes.GetProperty("isError").GetBoolean());
            Assert.True(govRes.TryGetProperty("structuredContent", out JsonElement sc));
            Assert.Equal("SCOPE_VIOLATION", sc.GetProperty("code").GetString());
        }

        foreach (BoardRepositoryContext loaded in manager.GetAllLoadedContexts())
        {
            await loaded.DisposeAsync();
        }
    }

    // 行为: AgentBoard/McpToolCatalog应通过强类型缓存消除重复序列化并严格守住四层Schema体积预算护栏
    [Fact]
    public void McpToolCatalog_TieredSchemaBudgets_AndCachedSpecMetadata_EnforceAllFourGuardrails()
    {
        IReadOnlyList<object> fullDefsFirst = McpToolCatalog.BuildToolDefinitions(includeMcpAppOnlyApproval: true);
        IReadOnlyList<object> fullDefsSecond = McpToolCatalog.BuildToolDefinitions(includeMcpAppOnlyApproval: true);
        Assert.Same(fullDefsFirst, fullDefsSecond);
        Assert.Same(McpToolCatalog.GetModelVisibleToolNames(), McpToolCatalog.GetModelVisibleToolNames());
        Assert.Same(McpToolCatalog.GetEagerModelVisibleToolNames(), McpToolCatalog.GetEagerModelVisibleToolNames());
        Assert.Same(McpToolCatalog.GetWorkerProfileToolNames(), McpToolCatalog.GetWorkerProfileToolNames());

        IReadOnlyList<object> noApprovalDefs = McpToolCatalog.BuildToolDefinitions(includeMcpAppOnlyApproval: false);
        Assert.Equal(fullDefsFirst.Count - 1, noApprovalDefs.Count);

        IReadOnlyList<McpToolSpec> specs = McpToolCatalog.GetToolSpecs();
        McpTieredSchemaBudgetSnapshot snapshot = McpToolCatalog.GetSchemaBudgetSnapshot();

        Assert.Equal(51, specs.Count);
        Assert.Equal(51, snapshot.TotalToolCount);
        Assert.Equal(39, snapshot.ModelVisibleToolCount);
        Assert.Equal(12, snapshot.AppOnlyToolCount);
        Assert.Equal(20, snapshot.EagerToolCount);
        Assert.Equal(13, snapshot.WorkerToolCount);
        Assert.DoesNotContain(specs, s => s.Name == "board_manage_antigravity");

        // 按真实 JSON 序列化结果独立复算四层体积，确保快照与协议输出完全一致
        using JsonDocument doc = JsonDocument.Parse(JsonSerializer.Serialize(fullDefsFirst));
        HashSet<string> eagerSet = new(McpToolCatalog.GetEagerModelVisibleToolNames(), StringComparer.Ordinal);
        HashSet<string> modelVisibleSet = new(McpToolCatalog.GetModelVisibleToolNames(), StringComparer.Ordinal);

        int maxSingle = 0;
        int eagerBytes = 0;
        int modelVisibleBytes = 0;
        int totalBytes = 0;

        foreach (JsonElement tool in doc.RootElement.EnumerateArray())
        {
            string name = tool.GetProperty("name").GetString()!;
            string description = tool.GetProperty("description").GetString() ?? string.Empty;
            JsonElement inputSchema = tool.GetProperty("inputSchema");
            int bytes = Encoding.UTF8.GetByteCount(JsonSerializer.Serialize(new { name, description, parameters = inputSchema }));

            if (bytes > maxSingle)
            {
                maxSingle = bytes;
            }

            if (modelVisibleSet.Contains(name))
            {
                modelVisibleBytes += bytes;
            }

            if (eagerSet.Contains(name))
            {
                eagerBytes += bytes;
            }

            totalBytes += bytes;

            // 校验 GlobalOnly 与仓库级工具的 repoId 注入正确性
            McpToolSpec spec = specs.Single(s => s.Name == name);
            JsonElement props = inputSchema.GetProperty("properties");
            if (!spec.IsGlobalOnly)
            {
                Assert.True(props.TryGetProperty("repoId", out _), $"仓库级工具 {name} 应自动附加 repoId 属性");
            }
            else if (name is not "board_manage_repositories" and not "board_manage_system")
            {
                Assert.False(props.TryGetProperty("repoId", out _), $"全局工具 {name} 不应附加 repoId 属性");
            }
        }

        Assert.Equal(maxSingle, snapshot.MaxSingleToolBytes);
        Assert.Equal(eagerBytes, snapshot.EagerSchemaBytes);
        Assert.Equal(modelVisibleBytes, snapshot.ModelVisibleSchemaBytes);
        Assert.Equal(totalBytes - modelVisibleBytes, snapshot.AppOnlySchemaBytes);
        Assert.Equal(totalBytes, snapshot.TotalSchemaBytes);

        Assert.True(maxSingle <= McpToolCatalog.MAX_SINGLE_TOOL_SCHEMA_BYTES, $"单工具最大体积 {maxSingle} B > {McpToolCatalog.MAX_SINGLE_TOOL_SCHEMA_BYTES} B");
        Assert.True(eagerBytes <= McpToolCatalog.MAX_EAGER_TOOLS_SCHEMA_BYTES, $"Eager 20 工具体积 {eagerBytes} B > {McpToolCatalog.MAX_EAGER_TOOLS_SCHEMA_BYTES} B");
        Assert.True(modelVisibleBytes <= McpToolCatalog.MAX_MODEL_VISIBLE_TOOLS_SCHEMA_BYTES, $"模型可见 39 工具体积 {modelVisibleBytes} B > {McpToolCatalog.MAX_MODEL_VISIBLE_TOOLS_SCHEMA_BYTES} B");
        Assert.True(snapshot.AppOnlySchemaBytes <= McpToolCatalog.MAX_APP_ONLY_TOOLS_SCHEMA_BYTES, $"AppOnly 12 工具体积 {snapshot.AppOnlySchemaBytes} B > {McpToolCatalog.MAX_APP_ONLY_TOOLS_SCHEMA_BYTES} B");
        Assert.True(totalBytes <= McpToolCatalog.MAX_TOTAL_TOOLS_SCHEMA_BYTES, $"全量 51 工具体积 {totalBytes} B > {McpToolCatalog.MAX_TOTAL_TOOLS_SCHEMA_BYTES} B");
    }

    // 行为: AgentBoard/HTTP submit-merge端点应拦截未确认紧急指令，携带acknowledgeMessages放行并透传selfReviewSummary/reviewFindings/skipTestCheck且兼容旧请求
    [Fact]
    public async Task SubmitMergeHttpEndpoint_EnforcesUnackedInstructionGate_AndForwardsReviewAndSkipTestOptions()
    {
        string userHome = Path.Combine(_tempRoot, "home-http-submit");
        string repoPath = CreateDirectoryRepo("submit-repo", ("src/feature.txt", "v1\n"));
        (BoardRepositoryManager repoManager, _) = CreateManagerAndDispatcher(userHome);
        BoardRepositorySummary repo = await repoManager.AddOrCreateRepositoryAsync(
            repoPath,
            name: "SubmitRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);

        BoardRepositoryContext ctx = repoManager.ResolveRequiredContext(repo.Id);
        // 配置测试命令与强制测试前检，验证 skipTestCheck=true 生效
        ctx.BoardService.Config.VerifyCommands = ["definitely_not_a_real_command_12345"];
        ctx.BoardService.Config.RequireTestBeforeSubmit = true;
        ctx.BoardService.Config.ReviewPolicy = Enum_ReviewPolicy.Agent;

        // 1) 创建工单 1 并模拟运行中隔离工作区 + 紧急未确认指令
        TaskItem task1 = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "HTTP submit-merge 契约对齐验证",
            AutoMerge = false,
            PublishImmediately = true,
            AllowedScopes = ["src/**"]
        });
        TaskItem claimed1 = ctx.BoardService.TryClaimNextQueuedTask(t => t.Id == task1.Id)!;
        VcsWorkspaceLease lease1 = await ctx.VcsProvider.IsolateAsync(claimed1, CancellationToken.None);
        ctx.BoardService.BindWorktreeLocation(task1.Id, lease1.BranchName ?? string.Empty, lease1.WorkspacePath, lease1.BaselineId);
        File.WriteAllText(Path.Combine(lease1.WorkspacePath, "src", "feature.txt"), "v2-updated\n");

        ctx.MessageService.SendMessage(task1.Id, new SendTaskMessageRequest
        {
            SenderRole = Enum_MessageSenderRole.User,
            Kind = Enum_MessageKind.Instruction,
            Content = "紧急要求：请确认输出格式后再交卷"
        });

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Services.ConfigureHttpJsonOptions(o => o.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));
        builder.Services.AddSingleton(repoManager);
        builder.Services.AddSingleton(repoManager.AdapterRegistry);
        builder.Services.AddSingleton(repoManager.Notifier);
        builder.Services.AddSingleton(new AntigravityConnectionStore(Path.Combine(userHome, "antigravity-connection.json")));

        await using WebApplication app = builder.Build();
        app.MapBoardApi();
        await app.StartAsync();

        try
        {
            using HttpClient client = new() { BaseAddress = new Uri(app.Urls.First()) };

            // A) 未带 acknowledgeMessages=true -> 必须拦截并返回 blockedByUnreadMessages=true
            using HttpResponseMessage blockedResp = await client.PostAsJsonAsync(
                $"/api/tasks/{task1.Id}/submit-merge?repoId={Uri.EscapeDataString(repo.Id)}",
                new { completionSummary = "尝试未确认指令直接交卷" });
            string blockedBody = await blockedResp.Content.ReadAsStringAsync();
            Assert.True(blockedResp.StatusCode == HttpStatusCode.OK, $"Expected 200 OK, got {blockedResp.StatusCode}: {blockedBody}");
            using (JsonDocument blockedDoc = JsonDocument.Parse(blockedBody))
            {
                Assert.True(blockedDoc.RootElement.GetProperty("blockedByUnreadMessages").GetBoolean());
                Assert.Equal(1, blockedDoc.RootElement.GetProperty("unreadInstructions").GetArrayLength());
            }

            Assert.Equal(Enum_TaskStatus.Running, ctx.BoardService.GetTaskDetail(task1.Id)!.Task.Status);
            Assert.Single(ctx.MessageService.GetUnackedInstructions(task1.Id));

            // B) 携带 acknowledgeMessages=true + skipTestCheck=true + selfReviewSummary + reviewFindings -> 放行并落盘审阅记录
            using HttpResponseMessage passedResp = await client.PostAsJsonAsync(
                $"/api/tasks/{task1.Id}/submit-merge?repoId={Uri.EscapeDataString(repo.Id)}",
                new
                {
                    completionSummary = "已按指令调整并完成交付",
                    acknowledgeMessages = true,
                    skipTestCheck = true,
                    selfReviewSummary = "自审通过：契约与边界均已对齐",
                    reviewFindings = new[] { "已核对未读指令拦截逻辑", "已核对向后兼容旧请求" }
                });
            string passedBody = await passedResp.Content.ReadAsStringAsync();
            Assert.True(passedResp.StatusCode == HttpStatusCode.OK, $"Expected 200 OK, got {passedResp.StatusCode}: {passedBody}");

            Assert.Empty(ctx.MessageService.GetUnackedInstructions(task1.Id));
            TaskItem updated1 = ctx.BoardService.GetTaskDetail(task1.Id)!.Task;
            Assert.Equal(Enum_TaskStatus.Done, updated1.Status);

            TaskGovernanceDetail gov1 = ctx.GovernanceService.GetGovernanceDetail(task1.Id);
            Assert.NotNull(gov1.LatestReview);
            Assert.Equal(Enum_ReviewVerdict.Passed, gov1.LatestReview!.Verdict);
            Assert.Contains("已核对未读指令拦截逻辑", gov1.LatestReview.Findings);
            Assert.False(string.IsNullOrWhiteSpace(gov1.LatestReview.ReportPath));
            (_, string reportText, _, _, _) = ctx.StorageService.ReadTextDocument(task1.Id, gov1.LatestReview.ReportPath!);
            Assert.Contains("自审通过：契约与边界均已对齐", reportText, StringComparison.Ordinal);

            // C) 仅传 { completionSummary } 的老调用（无未确认指令、已满足审阅/测试条件）保持 100% 兼容
            ctx.BoardService.Config.VerifyCommands = [];
            ctx.BoardService.Config.RequireTestBeforeSubmit = false;
            ctx.BoardService.Config.ReviewPolicy = Enum_ReviewPolicy.None;
            TaskItem task2 = ctx.BoardService.CreateTask(new CreateTaskRequest
            {
                Title = "旧格式 submit-merge 兼容测试",
                AutoMerge = false,
                PublishImmediately = true,
                AllowedScopes = ["src/**"]
            });
            TaskItem claimed2 = ctx.BoardService.TryClaimNextQueuedTask(t => t.Id == task2.Id)!;
            VcsWorkspaceLease lease2 = await ctx.VcsProvider.IsolateAsync(claimed2, CancellationToken.None);
            ctx.BoardService.BindWorktreeLocation(task2.Id, lease2.BranchName ?? string.Empty, lease2.WorkspacePath, lease2.BaselineId);
            File.WriteAllText(Path.Combine(lease2.WorkspacePath, "src", "feature.txt"), "v3-legacy\n");

            using HttpResponseMessage legacyResp = await client.PostAsJsonAsync(
                $"/api/tasks/{task2.Id}/submit-merge?repoId={Uri.EscapeDataString(repo.Id)}",
                new { completionSummary = "legacy caller summary" });
            Assert.Equal(HttpStatusCode.OK, legacyResp.StatusCode);
            Assert.Equal(Enum_TaskStatus.Done, ctx.BoardService.GetTaskDetail(task2.Id)!.Task.Status);
        }
        finally
        {
            await app.StopAsync();
            foreach (BoardRepositoryContext loaded in repoManager.GetAllLoadedContexts())
            {
                await loaded.DisposeAsync();
            }
        }
    }

    // 行为: AgentBoard/BoardMcpToolDispatcher.record_review应通过IVcsWorkspaceProvider多态调用PrepareCandidateAsync（无GitVcsWorkspaceProvider向下转型）
    [Fact]
    public async Task BoardMcpToolDispatcher_RecordReview_CallsVcsPrepareCandidatePolymorphically_WithoutGitDowncast()
    {
        string dataDir = Path.Combine(_tempRoot, "poly-vcs");
        Directory.CreateDirectory(dataDir);
        string repoRoot = CreateDirectoryRepo("poly-repo", ("src/a.txt", "v1\n"));
        string worktreeDir = Path.Combine(_tempRoot, "poly-worktree");
        Directory.CreateDirectory(worktreeDir);

        BoardProjectConfig config = new()
        {
            RepositoryId = "poly-repo-1",
            RepositoryName = "PolyRepo",
            RepositoryRoot = repoRoot,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Svn,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            AutoStageInScopeChangesOnVerifyOrSubmit = true,
            ReviewPolicy = Enum_ReviewPolicy.Agent,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared
        };
        string dbPath = config.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService attSvc = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, config, notifier);
        TaskStorageService storageSvc = new(taskRepo, config, notifier, attSvc);
        TaskMessageService msgSvc = new(taskRepo, new SqliteTaskMessageRepository(dbPath), notifier);
        TaskGovernanceService gov = new(taskRepo, govRepo, config, storageSvc, notifier, msgSvc);
        TaskBoardService board = new(taskRepo, config, notifier, messageService: msgSvc, attachmentService: attSvc, storageService: storageSvc, governanceService: gov);
        HarnessAdapterRegistry registry = new([new StubHarnessAdapter(AdapterConsts.ADAPTER_PASEO, true)]);
        StubPolymorphicVcsProvider vcsStub = new();
        TaskExecutionCoordinator coordinator = new(
            board,
            gitManager: null,
            registry,
            new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            messageService: msgSvc,
            vcsProvider: vcsStub,
            governanceService: gov);

        BoardMcpToolDispatcher dispatcher = new(
            board,
            coordinator,
            registry,
            new SessionWakeHub(notifier),
            vcsProvider: vcsStub,
            governanceService: gov);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "多态 VCS PrepareCandidate 验证",
            AutoMerge = false,
            PublishImmediately = true,
            AllowedScopes = ["src/**"],
            ExcludedScopes = ["tests/**"]
        });
        board.TryClaimNextQueuedTask(t => t.Id == task.Id);
        board.BindWorktreeLocation(task.Id, "branch-poly", worktreeDir, "base-1");

        using JsonDocument argsDoc = JsonDocument.Parse(JsonSerializer.Serialize(new
        {
            taskId = task.Id,
            action = "record_review",
            verdict = "Passed",
            summary = "多态 VCS 审阅通过"
        }));

        McpToolExecutionResult result = await dispatcher.ExecuteToolAsync(
            "board_manage_governance",
            argsDoc.RootElement,
            new McpToolCallContext(task.Id),
            CancellationToken.None);

        Assert.False(result.IsError, result.TextContent);
        Assert.Equal(1, vcsStub.PrepareWithExemptionsCallCount);
    }

    private string CreateDirectoryRepo(string folderName, params (string RelPath, string Content)[] files)
    {
        string dir = Path.Combine(_tempRoot, folderName);
        Directory.CreateDirectory(dir);
        foreach ((string relPath, string content) in files)
        {
            string fullPath = Path.Combine(dir, relPath.Replace('/', Path.DirectorySeparatorChar));
            Directory.CreateDirectory(Path.GetDirectoryName(fullPath)!);
            File.WriteAllText(fullPath, content, Encoding.UTF8);
        }

        return dir;
    }

    private static (BoardRepositoryManager Manager, MultiRepoMcpDispatcher Dispatcher) CreateManagerAndDispatcher(string userHome)
    {
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new StubHarnessAdapter(AdapterConsts.ADAPTER_PASEO, true)]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        BoardRepositoryManager manager = new(userConfigStore, notifier, registry, new ProcessRunner(), logStore, NullLoggerFactory.Instance);
        MultiRepoMcpDispatcher dispatcher = new(manager, NullLogger<MultiRepoMcpDispatcher>.Instance);
        return (manager, dispatcher);
    }

    private static string BuildToolCallJsonRpc(int id, string toolName, object arguments)
    {
        return JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id,
            method = "tools/call",
            @params = new { name = toolName, arguments }
        }, CamelJsonOptions);
    }

    private sealed class StubPolymorphicVcsProvider : IVcsWorkspaceProvider
    {
        public int PrepareWithExemptionsCallCount { get; private set; }

        public VcsCapabilities Capabilities => new()
        {
            VcsKind = Enum_VcsKind.Svn,
            SupportsAutoStageCommit = true,
            SupportsLocalCommit = false,
            SupportsBranch = false,
            UsesInPlaceWorkspace = false
        };

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken)
            => Task.FromResult<string?>("base-1");

        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(new VcsWorkspaceLease
            {
                WorkspacePath = task.WorktreePath ?? string.Empty,
                BaselineId = "base-1",
                BranchName = task.BranchName
            });

        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken)
            => Task.CompletedTask;

        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>(StringComparer.OrdinalIgnoreCase));

        public Task<VcsPrepareCandidateResult> PrepareCandidateAsync(
            TaskItem task,
            string? commitSummary,
            IReadOnlyList<string>? allowedScopes,
            IReadOnlyList<string>? excludedScopes,
            IReadOnlyList<string>? approvedExcludedExemptions,
            CancellationToken cancellationToken)
        {
            PrepareWithExemptionsCallCount++;
            return Task.FromResult(VcsPrepareCandidateResult.NoOp);
        }

        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(new VcsCandidateSnapshot
            {
                BaselineId = "base-1",
                Fingerprint = "fp-poly-1234",
                CommitOrRevision = "rev-1",
                Files = new Dictionary<string, VcsFileEntry>(StringComparer.OrdinalIgnoreCase)
            });

        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken)
            => Task.FromResult<byte[]?>(null);

        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmittedCandidate,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken)
            => Task.FromResult(new VcsApplyResult { Succeeded = true, DeliveredRef = "rev-1" });

        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(true);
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
