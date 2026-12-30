using System.Net;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Extensions;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Services;
using AgentBoard.Protocol;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

/// <summary>
/// 跨端契约一致性守卫测试：
/// 1) McpToolCatalog 工具集合与 BoardMcpToolDispatcher ∪ MultiRepoMcpDispatcher 并集精确 1:1 一致（零幽灵、零漏派）；
/// 2) 分层 Schema 预算达到解困余量目标（全量 ≤30,000 B、模型可见 ≤24,000 B、AppOnly ≤6,000 B、Eager ≤15,000 B、单工具 ≤2,200 B）；
/// 3) BoardExceptionClassifier 在 REST/Extension/MCP/CLI 全表面统一映射 7 套领域异常与 409 NO_ACTIVE_REPOSITORY；
/// 4) CliCapabilitiesCatalog 与 McpToolCatalog / CliExitCodes 契约严格对齐。
/// </summary>
public sealed class CrossEndContractParityTests : IDisposable
{
    private static readonly JsonSerializerOptions WebJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly string _tempRoot;

    public CrossEndContractParityTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-parity-{Guid.NewGuid():N}");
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

    // 行为: McpToolCatalog 工具集合与 BoardMcpToolDispatcher ∪ MultiRepoMcpDispatcher 并集严格一致，零幽灵分发且参数契约无过期漂移
    [Fact]
    public async Task McpCatalog_ToolSet_MatchesUnionOfBoardAndMultiRepoDispatchers_WithZeroGhosts()
    {
        HashSet<string> catalogTools = McpToolCatalog.GetToolSpecs()
            .Select(s => s.Name)
            .ToHashSet(StringComparer.Ordinal);
        IReadOnlySet<string> boardDispatchedTools = BoardMcpToolDispatcher.SupportedToolNames;
        IReadOnlySet<string> multiDispatchedTools = MultiRepoMcpDispatcher.SupportedToolNames;

        HashSet<string> dispatchedUnion = new(boardDispatchedTools, StringComparer.Ordinal);
        dispatchedUnion.UnionWith(multiDispatchedTools);

        List<string> missingInDispatchers = catalogTools.Except(dispatchedUnion, StringComparer.Ordinal).OrderBy(x => x, StringComparer.Ordinal).ToList();
        List<string> ghostToolsInDispatchers = dispatchedUnion.Except(catalogTools, StringComparer.Ordinal).OrderBy(x => x, StringComparer.Ordinal).ToList();

        Assert.True(
            missingInDispatchers.Count == 0,
            $"McpToolCatalog 存在未被任何分发器处理的工具：{string.Join(", ", missingInDispatchers)}");
        Assert.True(
            ghostToolsInDispatchers.Count == 0,
            $"分发器存在未在 McpToolCatalog 声明的幽灵工具：{string.Join(", ", ghostToolsInDispatchers)}");
        Assert.DoesNotContain("board_steer_task", dispatchedUnion);
        Assert.DoesNotContain("board_list_steering", dispatchedUnion);
        Assert.DoesNotContain("board_manage_antigravity", dispatchedUnion);
        Assert.DoesNotContain("board_manage_antigravity", catalogTools);

        // 运行时自测：验证 SupportedToolNames 与实际分发逻辑一致，绝不命中未知工具默认分支
        string selfTestDataDir = Path.Combine(_tempRoot, "dispatcher-selftest");
        Directory.CreateDirectory(selfTestDataDir);
        BoardProjectConfig selfCfg = new()
        {
            RepositoryId = "selftest-repo",
            RepositoryName = "SelfTestRepo",
            RepositoryRoot = selfTestDataDir,
            DataDirectory = selfTestDataDir
        };
        SqliteTaskRepository selfRepo = new(selfCfg.ResolveDatabasePath());
        selfRepo.Initialize();
        BoardChangeNotifier selfNotifier = new();
        TaskBoardService selfBoard = new(selfRepo, selfCfg, selfNotifier);
        HarnessAdapterRegistry selfRegistry = new([new StubParityAdapter()]);
        TaskExecutionCoordinator selfCoordinator = new(
            selfBoard,
            gitManager: null,
            selfRegistry,
            new SessionWakeHub(selfNotifier),
            NullLogger<TaskExecutionCoordinator>.Instance);
        BoardMcpToolDispatcher selfDispatcher = new(
            selfBoard,
            selfCoordinator,
            selfRegistry,
            new SessionWakeHub(selfNotifier));

        using JsonDocument emptyArgsDoc = JsonDocument.Parse("{}");
        foreach (string toolName in boardDispatchedTools)
        {
            McpToolExecutionResult execRes = await selfDispatcher.ExecuteToolAsync(
                toolName,
                emptyArgsDoc.RootElement,
                new McpToolCallContext(DefaultTaskId: null),
                CancellationToken.None);
            Assert.DoesNotContain($"未知工具：{toolName}", execRes.TextContent, StringComparison.Ordinal);
        }

        McpToolExecutionResult retiredRes = await selfDispatcher.ExecuteToolAsync(
            "board_manage_antigravity",
            emptyArgsDoc.RootElement,
            new McpToolCallContext(DefaultTaskId: null),
            CancellationToken.None);
        Assert.True(retiredRes.IsError);
        Assert.Contains("未知工具：board_manage_antigravity", retiredRes.TextContent, StringComparison.Ordinal);

        // 校验核心分组计数与子集不变量
        McpTieredSchemaBudgetSnapshot snapshot = McpToolCatalog.GetSchemaBudgetSnapshot();
        Assert.Equal(51, snapshot.TotalToolCount);
        Assert.Equal(39, snapshot.ModelVisibleToolCount);
        Assert.Equal(12, snapshot.AppOnlyToolCount);
        Assert.Equal(20, snapshot.EagerToolCount);
        Assert.Equal(13, snapshot.WorkerToolCount);
        Assert.Equal(29, McpToolCatalog.GetOrchestratorToolNames().Count);
        Assert.Equal(41, McpToolCatalog.UiAllowedToolNames.Count);
        Assert.DoesNotContain("board_manage_antigravity", McpToolCatalog.UiAllowedToolNames);

        Assert.All(McpToolCatalog.UiAllowedToolNames, name => Assert.Contains(name, catalogTools));
        Assert.All(McpToolCatalog.GetWorkerProfileToolNames(), name => Assert.Contains(name, catalogTools));
        Assert.All(McpToolCatalog.GetOrchestratorToolNames(), name => Assert.Contains(name, catalogTools));
        Assert.All(McpToolCatalog.GetEagerModelVisibleToolNames(), name => Assert.Contains(name, catalogTools));

        // 校验 ScheduledTask 3 个过期 Walkthrough 参数已移除，且 board_get_test_queue.recentRuns 已补齐
        Dictionary<string, JsonElement> specsByName = McpToolCatalog.GetToolSpecs()
            .ToDictionary(s => s.Name, s => s.Definition.GetProperty("inputSchema").GetProperty("properties"), StringComparer.Ordinal);

        JsonElement scheduleProps = specsByName["board_manage_schedules"];
        Assert.False(scheduleProps.TryGetProperty("requireWalkthrough", out _));
        Assert.False(scheduleProps.TryGetProperty("walkthroughDocPath", out _));
        Assert.False(scheduleProps.TryGetProperty("clearWalkthroughDocPath", out _));

        JsonElement testQueueProps = specsByName["board_get_test_queue"];
        Assert.True(testQueueProps.TryGetProperty("recentRuns", out JsonElement recentRunsEl));
        Assert.Equal("integer", recentRunsEl.GetProperty("type").GetString());
    }

    // 行为: MCP 四层 Schema 体积与 AppOnly 独立预算均满足硬护栏（模型可见 ≤23,100 B，AppOnly ≤6,000 B，Eager ≤15,000 B，单工具 ≤2,200 B）
    [Fact]
    public void McpCatalog_FourLayerSchemaBudget_MeetsReliefHeadroomTargets()
    {
        McpTieredSchemaBudgetSnapshot snapshot = McpToolCatalog.GetSchemaBudgetSnapshot();

        Assert.Equal(2_200, McpToolCatalog.MAX_SINGLE_TOOL_SCHEMA_BYTES);
        Assert.Equal(15_000, McpToolCatalog.MAX_EAGER_TOOLS_SCHEMA_BYTES);
        Assert.Equal(24_000, McpToolCatalog.MAX_MODEL_VISIBLE_TOOLS_SCHEMA_BYTES);
        Assert.Equal(6_000, McpToolCatalog.MAX_APP_ONLY_TOOLS_SCHEMA_BYTES);
        Assert.Equal(30_000, McpToolCatalog.MAX_TOTAL_TOOLS_SCHEMA_BYTES);
        Assert.Equal(snapshot.TotalSchemaBytes - snapshot.ModelVisibleSchemaBytes, snapshot.AppOnlySchemaBytes);

        Assert.True(
            snapshot.MaxSingleToolBytes <= McpToolCatalog.MAX_SINGLE_TOOL_SCHEMA_BYTES,
            $"最大单工具 {snapshot.LargestToolName} 为 {snapshot.MaxSingleToolBytes} B，超过 {McpToolCatalog.MAX_SINGLE_TOOL_SCHEMA_BYTES} B。");
        Assert.True(
            snapshot.EagerSchemaBytes <= McpToolCatalog.MAX_EAGER_TOOLS_SCHEMA_BYTES,
            $"Eager 体积为 {snapshot.EagerSchemaBytes} B，超过 {McpToolCatalog.MAX_EAGER_TOOLS_SCHEMA_BYTES} B。");
        Assert.True(
            snapshot.ModelVisibleSchemaBytes <= 23_100,
            $"模型可见 39 工具体积为 {snapshot.ModelVisibleSchemaBytes} B，超过解困目标 23,100 B（硬上限 {McpToolCatalog.MAX_MODEL_VISIBLE_TOOLS_SCHEMA_BYTES} B）。");
        Assert.True(
            snapshot.AppOnlySchemaBytes <= McpToolCatalog.MAX_APP_ONLY_TOOLS_SCHEMA_BYTES,
            $"AppOnly 12 工具体积为 {snapshot.AppOnlySchemaBytes} B，超过独立硬上限 {McpToolCatalog.MAX_APP_ONLY_TOOLS_SCHEMA_BYTES} B。");
        Assert.True(
            snapshot.TotalSchemaBytes <= McpToolCatalog.MAX_TOTAL_TOOLS_SCHEMA_BYTES,
            $"全量 51 工具体积为 {snapshot.TotalSchemaBytes} B，超过硬上限 {McpToolCatalog.MAX_TOTAL_TOOLS_SCHEMA_BYTES} B。");
    }

    // 行为: Server 唯一异常分类器统一映射全部 7 套领域异常与 BCL 异常，保留 409 全字段、403 权限边界与 409 NO_ACTIVE_REPOSITORY
    [Fact]
    public void BoardExceptionClassifier_MapsAllSevenDomainExceptionsAndBclErrors_ConsistentlyAcrossSurfaces()
    {
        StaleRevisionException staleEx = new(taskId: 42, expectedRevision: 3, currentRevision: 5, lastReason: "update_task");
        WorkspaceDivergedException divergedEx = new(taskId: 42, checkpointId: "cp_1", expectedFingerprint: "aaa111", currentFingerprint: "bbb222", divergedFiles: ["Src/A.cs"]);
        SteeringRejectedException steeringEx = new(taskId: 42, reason: "工单已终结", currentStatus: "Done");
        GovernanceGateException govEx = new("SCOPE_OUT_OF_BOUNDS", taskId: 42, message: "越界修改");
        ExtensionException extEx = ExtensionException.PlanExpired("计划已过期");
        WorkflowConflictException wfEx = new(expectedSourceSha256: "sha-old", actualSourceSha256: "sha-new", message: "工作流哈希冲突");
        NoActiveRepositoryException noRepoEx = new("当前未选择任何 Git 仓库。");

        foreach (BoardExceptionSurface surface in Enum.GetValues<BoardExceptionSurface>())
        {
            BoardClassifiedException cStale = BoardExceptionClassifier.Classify(staleEx, surface);
            Assert.Equal(409, cStale.HttpStatusCode);
            Assert.Equal(CliErrorCodes.STALE_REVISION, cStale.Code);
            Assert.Equal(42, cStale.BoundTaskId);
            Assert.NotNull(cStale.Payload);
            using (JsonDocument doc = JsonDocument.Parse(JsonSerializer.Serialize(cStale.Payload, WebJsonOptions)))
            {
                Assert.Equal(3, doc.RootElement.GetProperty("expectedRevision").GetInt64());
                Assert.Equal(5, doc.RootElement.GetProperty("currentRevision").GetInt64());
                Assert.Equal("update_task", doc.RootElement.GetProperty("lastReason").GetString());
                Assert.False(doc.RootElement.GetProperty("retryable").GetBoolean());
            }

            BoardClassifiedException cDiverged = BoardExceptionClassifier.Classify(divergedEx, surface);
            Assert.Equal(409, cDiverged.HttpStatusCode);
            Assert.Equal(CliErrorCodes.WORKSPACE_DIVERGED, cDiverged.Code);
            Assert.Equal(42, cDiverged.BoundTaskId);
            Assert.NotNull(cDiverged.Payload);
            using (JsonDocument doc = JsonDocument.Parse(JsonSerializer.Serialize(cDiverged.Payload, WebJsonOptions)))
            {
                Assert.Equal("cp_1", doc.RootElement.GetProperty("checkpointId").GetString());
                Assert.Equal("aaa111", doc.RootElement.GetProperty("expectedFingerprint").GetString());
                Assert.Equal("bbb222", doc.RootElement.GetProperty("currentFingerprint").GetString());
                Assert.True(doc.RootElement.GetProperty("divergenceBlocked").GetBoolean());
            }

            BoardClassifiedException cSteer = BoardExceptionClassifier.Classify(steeringEx, surface);
            Assert.Equal(409, cSteer.HttpStatusCode);
            Assert.Equal(CliErrorCodes.STEERING_REJECTED, cSteer.Code);
            Assert.Equal(42, cSteer.BoundTaskId);

            BoardClassifiedException cGov = BoardExceptionClassifier.Classify(govEx, surface);
            Assert.Equal(409, cGov.HttpStatusCode);
            Assert.Equal("SCOPE_OUT_OF_BOUNDS", cGov.Code);
            Assert.Equal(42, cGov.BoundTaskId);

            BoardClassifiedException cExt = BoardExceptionClassifier.Classify(extEx, surface);
            Assert.Equal(409, cExt.HttpStatusCode);
            Assert.Equal(ExtensionProtocolConsts.ERR_PLAN_EXPIRED, cExt.Code);

            BoardClassifiedException cWf = BoardExceptionClassifier.Classify(wfEx, surface);
            Assert.Equal(409, cWf.HttpStatusCode);
            Assert.Equal(CliErrorCodes.WORKFLOW_CONFLICT, cWf.Code);

            BoardClassifiedException cNoRepo = BoardExceptionClassifier.Classify(noRepoEx, surface);
            Assert.Equal(409, cNoRepo.HttpStatusCode);
            Assert.Equal(CliErrorCodes.NO_ACTIVE_REPOSITORY, cNoRepo.Code);
        }

        // MultiRepoMcpDispatcher.ClassifyException 与统一分类器完全一致，覆盖全部 7 套领域异常
        Assert.Equal((CliErrorCodes.STALE_REVISION, 409), MultiRepoMcpDispatcher.ClassifyException(staleEx));
        Assert.Equal((CliErrorCodes.WORKSPACE_DIVERGED, 409), MultiRepoMcpDispatcher.ClassifyException(divergedEx));
        Assert.Equal((CliErrorCodes.STEERING_REJECTED, 409), MultiRepoMcpDispatcher.ClassifyException(steeringEx));
        Assert.Equal(("SCOPE_OUT_OF_BOUNDS", 409), MultiRepoMcpDispatcher.ClassifyException(govEx));
        Assert.Equal((ExtensionProtocolConsts.ERR_PLAN_EXPIRED, 409), MultiRepoMcpDispatcher.ClassifyException(extEx));
        Assert.Equal((CliErrorCodes.WORKFLOW_CONFLICT, 409), MultiRepoMcpDispatcher.ClassifyException(wfEx));
        Assert.Equal((CliErrorCodes.NO_ACTIVE_REPOSITORY, 409), MultiRepoMcpDispatcher.ClassifyException(noRepoEx));

        // 403 人工/UI 权限边界、404/400/500 语义不吞异常
        Assert.Equal((CliErrorCodes.CLI_ROLE_FORBIDDEN, 403), MultiRepoMcpDispatcher.ClassifyException(new UnauthorizedAccessException("denied")));
        Assert.Equal((CliErrorCodes.HUMAN_ACTION_REQUIRED, 403), MultiRepoMcpDispatcher.ClassifyException(new InvalidOperationException($"[{CliErrorCodes.HUMAN_ACTION_REQUIRED}] human only")));
        Assert.Equal((CliErrorCodes.UI_CAPABILITY_REQUIRED, 403), MultiRepoMcpDispatcher.ClassifyException(new InvalidOperationException($"[{CliErrorCodes.UI_CAPABILITY_REQUIRED}] ui only")));
        Assert.Equal((CliErrorCodes.APPROVAL_UI_CAPABILITY_REQUIRED, 403), MultiRepoMcpDispatcher.ClassifyException(new InvalidOperationException($"[{CliErrorCodes.APPROVAL_UI_CAPABILITY_REQUIRED}] approval ui only")));
        Assert.Equal((CliErrorCodes.NOT_FOUND, 404), MultiRepoMcpDispatcher.ClassifyException(new KeyNotFoundException("missing")));
        Assert.Equal((CliErrorCodes.INVALID_ARGUMENTS, 400), MultiRepoMcpDispatcher.ClassifyException(new ArgumentException("bad")));
        Assert.Equal((CliErrorCodes.INTERNAL_ERROR, 500), MultiRepoMcpDispatcher.ClassifyException(new NullReferenceException("boom")));

        Assert.False(BoardExceptionClassifier.TryToRestResult(new NullReferenceException("boom"), BoardExceptionSurface.RestApi, out _));
        Assert.Equal(CliExitCodes.ConflictOrGovernanceGate, CliExitCodes.FromHttpStatusAndErrorCode(409, CliErrorCodes.NO_ACTIVE_REPOSITORY));
    }

    // 行为: v0.13.0 新增 5 个 403 权限/能力令牌错误码在全表面统一映射 HTTP 403 与 CliExitCodes.Forbidden (5)，同时保持 51 工具与四层 Schema 预算红线
    [Fact]
    public void V013ForbiddenErrorCodes_MapToHttp403AndCliExitCodeForbidden_WhilePreserving51ToolsAndBudget()
    {
        string[] v013ForbiddenCodes =
        [
            CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN,
            CliErrorCodes.APPROVAL_REQUIRES_HUMAN,
            CliErrorCodes.ORCHESTRATOR_SESSION_REQUIRED,
            CliErrorCodes.ORCHESTRATOR_TOKEN_INVALID,
            CliErrorCodes.UI_OR_ORCHESTRATOR_AUTH_REQUIRED
        ];

        Assert.Equal(5, CliExitCodes.Forbidden);

        foreach (string code in v013ForbiddenCodes)
        {
            Assert.Equal(CliExitCodes.Forbidden, CliExitCodes.FromHttpStatusAndErrorCode(403, code));
            Assert.Equal(CliExitCodes.Forbidden, CliExitCodes.FromHttpStatusAndErrorCode(400, code));

            GovernanceGateException govEx = new(code, taskId: 77, message: $"denied ({code})");
            InvalidOperationException opEx = new($"[{code}] denied");

            foreach (BoardExceptionSurface surface in Enum.GetValues<BoardExceptionSurface>())
            {
                BoardClassifiedException cGov = BoardExceptionClassifier.Classify(govEx, surface);
                Assert.Equal(StatusCodes.Status403Forbidden, cGov.HttpStatusCode);
                Assert.Equal(code, cGov.Code);
                Assert.Equal(77, cGov.BoundTaskId);

                BoardClassifiedException cOp = BoardExceptionClassifier.Classify(opEx, surface);
                Assert.Equal(StatusCodes.Status403Forbidden, cOp.HttpStatusCode);
                Assert.Equal(code, cOp.Code);
            }

            Assert.Equal((code, StatusCodes.Status403Forbidden), MultiRepoMcpDispatcher.ClassifyException(govEx));
            Assert.Equal((code, StatusCodes.Status403Forbidden), MultiRepoMcpDispatcher.ClassifyException(opEx));
        }

        // 同步守护 51 工具与四层 Schema 体积预算（确保新特性扩展不破预算红线）
        McpTieredSchemaBudgetSnapshot snapshot = McpToolCatalog.GetSchemaBudgetSnapshot();
        Assert.Equal(51, snapshot.TotalToolCount);
        Assert.Equal(39, snapshot.ModelVisibleToolCount);
        Assert.Equal(12, snapshot.AppOnlyToolCount);
        Assert.True(snapshot.MaxSingleToolBytes <= McpToolCatalog.MAX_SINGLE_TOOL_SCHEMA_BYTES);
        Assert.True(snapshot.EagerSchemaBytes <= McpToolCatalog.MAX_EAGER_TOOLS_SCHEMA_BYTES);
        Assert.True(snapshot.ModelVisibleSchemaBytes <= 23_100);
        Assert.True(snapshot.AppOnlySchemaBytes <= McpToolCatalog.MAX_APP_ONLY_TOOLS_SCHEMA_BYTES);
        Assert.True(snapshot.TotalSchemaBytes <= McpToolCatalog.MAX_TOTAL_TOOLS_SCHEMA_BYTES);
    }

    // 行为: 无激活仓库时 REST / Checkpoint / Extension / CLI / MCP 均统一返回 409 NO_ACTIVE_REPOSITORY
    [Fact]
    public async Task NoActiveRepository_ReturnsHttp409_AcrossRestAndMcpChannels()
    {
        string userHome = Path.Combine(_tempRoot, "home-norepo");
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new StubParityAdapter()]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        IProcessRunner processRunner = new ProcessRunner();
        BoardRepositoryManager manager = new(userConfigStore, notifier, registry, processRunner, logStore, NullLoggerFactory.Instance);

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Logging.ClearProviders();
        builder.Services.ConfigureHttpJsonOptions(o =>
        {
            o.SerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.CamelCase;
            o.SerializerOptions.Converters.Add(new JsonStringEnumConverter());
        });
        builder.Services.AddHttpClient();
        builder.Services.AddSingleton(userConfigStore);
        builder.Services.AddSingleton(notifier);
        builder.Services.AddSingleton(registry);
        builder.Services.AddSingleton(logStore);
        builder.Services.AddSingleton(processRunner);
        builder.Services.AddSingleton(manager);
        builder.Services.AddSingleton(new AntigravityConnectionStore(Path.Combine(userHome, "ag-conn.json")));
        builder.Services.AddSingleton(sp => new UpdateService(
            userConfigStore,
            manager,
            sp.GetRequiredService<IHttpClientFactory>(),
            processRunner,
            notifier,
            NullLogger<UpdateService>.Instance));
        builder.Services.AddSingleton(sp => new MultiRepoMcpDispatcher(
            manager,
            NullLogger<MultiRepoMcpDispatcher>.Instance,
            updateService: sp.GetRequiredService<UpdateService>(),
            defaultMcpMode: McpExposureMode.Full));

        WebApplication app = builder.Build();
        app.MapBoardApi();
        app.MapCheckpointApi();
        app.MapExtensionApi();
        app.MapCliApi();
        await app.StartAsync();

        try
        {
            using HttpClient client = new(new SocketsHttpHandler { UseProxy = false }) { BaseAddress = new Uri(app.Urls.First()) };

            // 0) Board REST (/api/tasks) -> 409 NO_ACTIVE_REPOSITORY
            using (HttpResponseMessage tasksResp = await client.GetAsync("/api/tasks"))
            {
                string tasksBody = await tasksResp.Content.ReadAsStringAsync();
                Assert.True(tasksResp.StatusCode == HttpStatusCode.Conflict, $"Expected 409, got {(int)tasksResp.StatusCode}: {tasksBody}");
                Assert.Contains(CliErrorCodes.NO_ACTIVE_REPOSITORY, tasksBody, StringComparison.Ordinal);
            }

            // 1) Checkpoint REST -> 409 NO_ACTIVE_REPOSITORY
            using (HttpResponseMessage cpResp = await client.GetAsync("/api/tasks/1/checkpoints"))
            {
                string cpBody = await cpResp.Content.ReadAsStringAsync();
                Assert.True(cpResp.StatusCode == HttpStatusCode.Conflict, $"Expected 409, got {(int)cpResp.StatusCode}: {cpBody}");
                Assert.Contains(CliErrorCodes.NO_ACTIVE_REPOSITORY, cpBody, StringComparison.Ordinal);
            }

            // 2) Extension REST -> 409 NO_ACTIVE_REPOSITORY
            using (HttpResponseMessage extResp = await client.PostAsync(
                "/api/extensions/plan",
                new StringContent("""{"extensionRef":"builtin:delivery-manifest","command":"export"}""", Encoding.UTF8, "application/json")))
            {
                string extBody = await extResp.Content.ReadAsStringAsync();
                Assert.True(extResp.StatusCode == HttpStatusCode.Conflict, $"Expected 409, got {(int)extResp.StatusCode}: {extBody}");
                Assert.Contains(CliErrorCodes.NO_ACTIVE_REPOSITORY, extBody, StringComparison.Ordinal);
            }

            // 3) CLI Invoke (/api/cli/invoke) -> 409 NO_ACTIVE_REPOSITORY
            using (HttpResponseMessage cliResp = await client.PostAsync(
                ProtocolConsts.ROUTE_CLI_INVOKE,
                new StringContent("""{"tool":"board_list_tasks","args":{}}""", Encoding.UTF8, "application/json")))
            {
                string cliBody = await cliResp.Content.ReadAsStringAsync();
                Assert.True(cliResp.StatusCode == HttpStatusCode.Conflict, $"Expected 409, got {(int)cliResp.StatusCode}: {cliBody}");
                Assert.Contains(CliErrorCodes.NO_ACTIVE_REPOSITORY, cliBody, StringComparison.Ordinal);
            }

            // 4) CLI task retry (/api/cli/tasks/{id}/retry) -> 409 NO_ACTIVE_REPOSITORY
            using (HttpResponseMessage retryResp = await client.PostAsync(
                $"{ProtocolConsts.ROUTE_CLI_TASKS_PREFIX}/2/retry",
                new StringContent("""{"fromTaskId":1,"reason":"retry check"}""", Encoding.UTF8, "application/json")))
            {
                string retryBody = await retryResp.Content.ReadAsStringAsync();
                Assert.True(retryResp.StatusCode == HttpStatusCode.Conflict, $"Expected 409, got {(int)retryResp.StatusCode}: {retryBody}");
                Assert.Contains(CliErrorCodes.NO_ACTIVE_REPOSITORY, retryBody, StringComparison.Ordinal);
            }

            // 5) MultiRepoMcpDispatcher 直调 -> 409 NO_ACTIVE_REPOSITORY
            MultiRepoMcpDispatcher dispatcher = app.Services.GetRequiredService<MultiRepoMcpDispatcher>();
            ToolInvocationResult mcpResult = await dispatcher.InvokeToolAsync(
                "board_list_tasks",
                default,
                new ToolInvocationContext(ToolInvocationChannel.Mcp),
                CancellationToken.None);
            Assert.False(mcpResult.Ok);
            Assert.Equal(StatusCodes.Status409Conflict, mcpResult.SuggestedHttpStatusCode);
            Assert.Equal(CliErrorCodes.NO_ACTIVE_REPOSITORY, mcpResult.ErrorCode);
        }
        finally
        {
            await app.StopAsync();
            await app.DisposeAsync();
            await manager.DisposeAsync();
        }
    }

    // 行为: CliCapabilitiesCatalog 全部工具引用均在 McpToolCatalog 模型可见集合内，并完整暴露 NO_ACTIVE_REPOSITORY 与已对齐命令/参数
    [Fact]
    public void CliCapabilitiesCatalog_ReferencesOnlyModelVisibleCatalogTools_AndExposesAlignedCommands()
    {
        CliCapabilitiesSchemaResponse schema = CliCapabilitiesCatalog.BuildSchema(topic: null, role: null, includeExamples: true);

        Assert.True(schema.ErrorCodes.TryGetValue(CliErrorCodes.NO_ACTIVE_REPOSITORY, out CliErrorCodeDescriptor? noRepoDesc));
        Assert.NotNull(noRepoDesc);
        Assert.Equal(409, noRepoDesc!.HttpStatus);
        Assert.Equal(CliExitCodes.ConflictOrGovernanceGate, noRepoDesc.ExitCode);

        HashSet<string> catalogTools = McpToolCatalog.GetToolSpecs().Select(s => s.Name).ToHashSet(StringComparer.Ordinal);
        foreach (CliCommandSchemaDescriptor cmd in schema.Commands)
        {
            Assert.False(cmd.Parameters.AdditionalProperties);
            Assert.False(string.IsNullOrWhiteSpace(cmd.Example));
            if (!string.IsNullOrWhiteSpace(cmd.Tool))
            {
                Assert.Contains(cmd.Tool, catalogTools);
                Assert.True(
                    McpToolCatalog.IsModelVisibleTool(cmd.Tool),
                    $"CliCapabilitiesCatalog 命令 '{cmd.Command}' 引用了非模型可见工具 '{cmd.Tool}'。");
                Assert.False(McpToolCatalog.IsAppOnlyTool(cmd.Tool));
            }
        }

        Assert.Contains(schema.Commands, c => c.Topic == "open");
        Assert.Contains(schema.Commands, c => c.Topic == "sync-env");
        Assert.Contains(schema.Commands, c => c.Topic == "raw");
        Assert.Contains(schema.Commands, c => c.Topic == "fs");

        // 校验全部 39 个模型可见工具均在 CliCapabilitiesCatalog 中显式映射（含拆分后的 session 3 条目）
        HashSet<string> mappedCliTools = schema.Commands
            .Where(c => !string.IsNullOrWhiteSpace(c.Tool))
            .Select(c => c.Tool!)
            .ToHashSet(StringComparer.Ordinal);
        List<string> unmappedModelVisibleTools = McpToolCatalog.GetModelVisibleToolNames()
            .Except(mappedCliTools, StringComparer.Ordinal)
            .OrderBy(x => x, StringComparer.Ordinal)
            .ToList();
        Assert.True(
            unmappedModelVisibleTools.Count == 0,
            $"CliCapabilitiesCatalog 漏列模型可见工具：{string.Join(", ", unmappedModelVisibleTools)}");
        Assert.Contains(schema.Commands, c => c.Topic == "session" && c.Tool == "board_attach_session");
        Assert.Contains(schema.Commands, c => c.Topic == "session" && c.Tool == "board_bind_wait_session");
        Assert.Contains(schema.Commands, c => c.Topic == "session" && c.Tool == "board_switch_to_new_session");

        // 校验教训生命周期 3 个 wf 子命令均已声明且权限归属 orchestrator/ops
        foreach (string expectedCmdPrefix in new[] { "wf lesson-lifecycle", "wf promote-lesson", "wf retire-lesson" })
        {
            CliCommandSchemaDescriptor lessonCmd = Assert.Single(
                schema.Commands,
                c => c.Topic == "wf" && c.Command.StartsWith(expectedCmdPrefix, StringComparison.Ordinal));
            Assert.Equal("board_manage_workflows", lessonCmd.Tool);
            Assert.Contains(ProtocolConsts.ROLE_ORCHESTRATOR, lessonCmd.Roles);
            Assert.Contains(ProtocolConsts.ROLE_OPS, lessonCmd.Roles);
            Assert.DoesNotContain(ProtocolConsts.ROLE_WORKER, lessonCmd.Roles);
        }

        CliCommandSchemaDescriptor testQueueCmd = Assert.Single(schema.Commands, c => c.Tool == "board_get_test_queue");
        Assert.True(testQueueCmd.Parameters.Properties.ContainsKey("recentRuns"));
        Assert.True(testQueueCmd.Parameters.Properties.ContainsKey("action"));

        CliCommandSchemaDescriptor govAdminCmd = Assert.Single(schema.Commands, c => c.Command.Contains("approve-expand", StringComparison.Ordinal));
        Assert.True(govAdminCmd.Parameters.Properties.ContainsKey("paths"));
        Assert.True(govAdminCmd.Parameters.Properties.ContainsKey("allowExcludedOverride"));
    }

    private sealed class StubParityAdapter : IHarnessAdapter
    {
        public string Name => AdapterConsts.ADAPTER_PASEO;
        public bool IsAvailable => true;
        public string StatusSummary => "ready";
        public string BuildSessionOpenHint(string sessionId) => sessionId;
        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = "stub", SessionTitle = request.SessionTitle });
        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Idle });
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);
    }
}
