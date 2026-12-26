using System.Diagnostics;
using System.Net;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.RemoteBridge;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Protocol;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Endpoints.Requests;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using Microsoft.AspNetCore.Http;

namespace AgentBoard.Tests;

public sealed class AdapterApiAndMcpCompatibilityTests : IDisposable
{
    private static readonly JsonSerializerOptions CamelJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase
    };

    private readonly string _tempDir;
    private readonly string _dbPath;
    private readonly string _agPath;

    public AdapterApiAndMcpCompatibilityTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "AgentBoardAdapterCompatTests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);
        _dbPath = Path.Combine(_tempDir, "board.db");
        _agPath = Path.Combine(_tempDir, "antigravity-connection.json");
    }

    public void Dispose()
    {
        Microsoft.Data.Sqlite.SqliteConnection.ClearAllPools();
        if (Directory.Exists(_tempDir))
        {
            try
            {
                Directory.Delete(_tempDir, recursive: true);
            }
            catch
            {
                // 忽略临时目录清理竞争。
            }
        }
    }

    // 行为: AgentBoard/通用MCP适配器管理支持 list/probe/refresh_models，并与 AdapterManagementService 共享远程桥接持久化闭环
    [Fact]
    public async Task BoardMcpAdapterHandler_SupportsListProbeRefresh_AndPersistsRemoteBridgeOnProbe()
    {
        AntigravityConnectionStore agStore = new(_agPath);
        agStore.Update("127.0.0.1:19876", "csrf-ok", "proj-demo");

        using HttpClient agHttpClient = new(new StubHttpHandler(_ =>
            new HttpResponseMessage(HttpStatusCode.OK)
            {
                Content = new StringContent("{\"conversations\":[]}", Encoding.UTF8, "application/json")
            }));
        AntigravityHarnessAdapter agAdapter = new(agStore, agHttpClient);

        StubHttpClientFactory bridgeFactory = new(_ =>
            new HttpResponseMessage(HttpStatusCode.OK)
            {
                Content = new StringContent("{\"models\":[{\"modelId\":\"ds-r1\",\"displayName\":\"DS R1\"}]}", Encoding.UTF8, "application/json")
            });
        RemoteBridgeHarnessAdapter bridgeAdapter = new(
            new RemoteBridgeRegistration
            {
                AdapterName = "deepseek-harness",
                DisplayName = "DeepSeek Harness",
                BaseUrl = "http://127.0.0.1:4567"
            },
            bridgeFactory,
            initiallyAvailable: false);

        HarnessAdapterRegistry registry = new([agAdapter]);
        registry.RegisterOrUpdateDynamic(bridgeAdapter);

        string bridgeStorePath = Path.Combine(_tempDir, "adapter-bridges.json");
        RemoteBridgeConnectionStore bridgeStore = new(bridgeStorePath);
        BoardChangeNotifier notifier = new();
        AdapterManagementService managementService = new(registry, bridgeStore, notifier);
        BoardMcpAdapterHandler handler = new(managementService);

        object listObj = await handler.HandleManageAdapterAsync(ParseJson("""{"action":"list"}"""), CancellationToken.None);
        using JsonDocument listDoc = ToJsonDoc(listObj);
        Assert.Equal(2, listDoc.RootElement.GetProperty("adapters").GetArrayLength());

        object agProbeObj = await handler.HandleManageAdapterAsync(
            ParseJson("""{"action":"probe","adapterName":"antigravity"}"""),
            CancellationToken.None);
        using JsonDocument agDoc = ToJsonDoc(agProbeObj);
        Assert.True(agDoc.RootElement.GetProperty("connected").GetBoolean());
        Assert.Equal(AdapterConsts.ADAPTER_ANTIGRAVITY, agDoc.RootElement.GetProperty("adapterName").GetString());

        // MCP 探活远程插件适配器后应自动写入 RemoteBridgeConnectionStore（与 HTTP /probe 一致）
        object bridgeProbeObj = await handler.HandleManageAdapterAsync(
            ParseJson("""{"action":"probe","adapterName":"deepseek-harness"}"""),
            CancellationToken.None);
        using JsonDocument bridgeProbeDoc = ToJsonDoc(bridgeProbeObj);
        Assert.True(bridgeProbeDoc.RootElement.GetProperty("connected").GetBoolean());
        Assert.True(bridgeStore.TryGet("deepseek-harness", out RemoteBridgeRegistration? persisted));
        Assert.NotNull(persisted);
        Assert.Equal("http://127.0.0.1:4567", persisted!.BaseUrl);

        object refreshObj = await handler.HandleManageAdapterAsync(
            ParseJson("""{"action":"refresh_models","adapterName":"deepseek-harness"}"""),
            CancellationToken.None);
        using JsonDocument refreshDoc = ToJsonDoc(refreshObj);
        Assert.Equal("deepseek-harness", refreshDoc.RootElement.GetProperty("adapterName").GetString());
        Assert.Equal("ds-r1", refreshDoc.RootElement.GetProperty("models")[0].GetProperty("modelId").GetString());
    }

    // 行为: AgentBoard/看板快照适配器列表向后兼容并附加能力声明
    [Fact]
    public void BoardSnapshotPayloadBuilder_KeepsLegacyAdapterFields_AndAddsCapabilities()
    {
        SqliteTaskRepository repo = new(_dbPath);
        repo.Initialize();
        BoardProjectConfig config = new()
        {
            RepositoryName = "GalaxyBox",
            RepositoryRoot = _tempDir,
            BaseBranch = "main"
        };
        BoardChangeNotifier notifier = new();
        BoardRuntimeController runtime = new(config, notifier);
        TaskBoardService boardService = new(repo, config, notifier, runtimeController: runtime);

        AntigravityConnectionStore agStore = new(_agPath);
        using HttpClient agHttpClient = new();
        AntigravityHarnessAdapter agAdapter = new(agStore, agHttpClient);
        HarnessAdapterRegistry registry = new([agAdapter]);

        BoardSnapshotPayloadBuilder builder = new(boardService, registry, new SessionWakeHub(notifier));
        object payload = builder.Build(null);

        using JsonDocument doc = ToJsonDoc(payload);
        JsonElement adapterEl = doc.RootElement.GetProperty("adapters")[0];
        Assert.Equal(AdapterConsts.ADAPTER_ANTIGRAVITY, adapterEl.GetProperty("name").GetString());
        Assert.True(adapterEl.TryGetProperty("isAvailable", out _));
        Assert.True(adapterEl.TryGetProperty("statusSummary", out _));
        Assert.Equal(AdapterConsts.DISPLAY_NAME_ANTIGRAVITY, adapterEl.GetProperty("displayName").GetString());
        Assert.Equal("NativeRpc", adapterEl.GetProperty("transportKind").GetString());

        JsonElement capsEl = adapterEl.GetProperty("capabilities");
        Assert.True(capsEl.GetProperty("supportsLiveProbe").GetBoolean());
        Assert.True(capsEl.GetProperty("supportsConnectionConfig").GetBoolean());
        Assert.True(capsEl.GetProperty("supportsDynamicModelSync").GetBoolean());
        Assert.True(capsEl.TryGetProperty("supportsInterruptWithoutArchive", out _));
        Assert.True(capsEl.TryGetProperty("supportsSessionResume", out _));
        Assert.True(capsEl.TryGetProperty("supportsLiveSteering", out _));
        Assert.True(capsEl.TryGetProperty("steeringDegradationReason", out _));

        // 同时验证 AdapterApiEndpoints.BuildAdapterItemPayload 与快照能力字段完全对齐
        object apiAdapterPayload = AdapterApiEndpoints.BuildAdapterItemPayload(agAdapter, registry);
        using JsonDocument apiDoc = ToJsonDoc(apiAdapterPayload);
        JsonElement apiCaps = apiDoc.RootElement.GetProperty("capabilities");
        Assert.Equal(capsEl.GetProperty("supportsInterruptWithoutArchive").GetBoolean(), apiCaps.GetProperty("supportsInterruptWithoutArchive").GetBoolean());
        Assert.Equal(capsEl.GetProperty("supportsSessionResume").GetBoolean(), apiCaps.GetProperty("supportsSessionResume").GetBoolean());
        Assert.Equal(capsEl.GetProperty("supportsLiveSteering").GetBoolean(), apiCaps.GetProperty("supportsLiveSteering").GetBoolean());
        Assert.Equal(capsEl.GetProperty("steeringDegradationReason").GetString(), apiCaps.GetProperty("steeringDegradationReason").GetString());
    }

    // 行为: AgentBoard/远程注册请求完整映射模型 Tier 与 TierModels，且 AdapterApiEndpoints 异常分类统一走 BoardExceptionClassifier
    [Fact]
    public void AdapterApiEndpoints_MapsRegistrationTiers_AndClassifiesExceptionsViaBoardExceptionClassifier()
    {
        RegisterRemoteAdapterApiRequest request = new()
        {
            DisplayName = "DeepSeek Harness",
            BaseUrl = "http://127.0.0.1:4321/",
            Models =
            [
                new RegisterRemoteAdapterModelItem { ModelId = "deepseek/deepseek-reasoner", DisplayName = "Reasoner", Tier = "pro" },
                new RegisterRemoteAdapterModelItem { ModelId = "deepseek/deepseek-chat", DisplayName = "Chat", Tier = "flash" },
                new RegisterRemoteAdapterModelItem { ModelId = "deepseek/deepseek-lite", DisplayName = "Lite", ModelTier = "flash_lite" }
            ],
            TierModels = new Dictionary<string, string>
            {
                ["flash"] = "deepseek/deepseek-chat-override"
            }
        };

        RemoteBridgeRegistration reg = AdapterApiEndpoints.BuildRegistrationFromRequest("deepseek-harness", request);
        Assert.Equal(3, reg.Models.Count);
        Assert.NotNull(reg.TierModels);
        Assert.Equal("deepseek/deepseek-reasoner", reg.TierModels!["pro"]);
        Assert.Equal("deepseek/deepseek-chat-override", reg.TierModels["flash"]);
        Assert.Equal("deepseek/deepseek-lite", reg.TierModels["lite"]);

        IResult noRepoRes = AdapterApiEndpoints.ExecuteSafe(() => throw new NoActiveRepositoryException("当前无活跃仓库"));
        IStatusCodeHttpResult statusResult = Assert.IsAssignableFrom<IStatusCodeHttpResult>(noRepoRes);
        Assert.Equal(StatusCodes.Status409Conflict, statusResult.StatusCode);

        IValueHttpResult valueResult = Assert.IsAssignableFrom<IValueHttpResult>(noRepoRes);
        using JsonDocument errDoc = ToJsonDoc(valueResult.Value!);
        Assert.Equal(CliErrorCodes.NO_ACTIVE_REPOSITORY, errDoc.RootElement.GetProperty("code").GetString());
    }

    // 行为: AgentBoard/Antigravity MCP 插件配置应为高频核心 Eager 工具显式开启 eager 直载，其余低频工具转为按需 Lazy 且始终排除 app-only 工具
    [Fact]
    public void AntigravityMcpConfig_MarksAllModelVisibleToolsEager_AndExcludesAppOnlyTools()
    {
        IReadOnlyList<string> modelVisibleTools = McpToolCatalog.GetModelVisibleToolNames();
        Assert.Contains("open_agent_board", modelVisibleTools);
        Assert.Contains("board_list_tasks", modelVisibleTools);
        Assert.Contains("board_create_task", modelVisibleTools);
        Assert.Contains("board_run_tests", modelVisibleTools);
        Assert.Contains("board_manage_governance", modelVisibleTools);
        Assert.Contains("board_get_progress", modelVisibleTools);
        Assert.Contains("board_manage_workflows", modelVisibleTools);
        Assert.Contains("board_workflow_run", modelVisibleTools);
        Assert.DoesNotContain("board_get_snapshot", modelVisibleTools);
        Assert.DoesNotContain("board_approve_plan", modelVisibleTools);
        Assert.DoesNotContain(McpToolCatalog.WORKFLOW_APPROVAL_TOOL_NAME, modelVisibleTools);

        IReadOnlyList<string> eagerTools = McpToolCatalog.GetEagerModelVisibleToolNames();
        Assert.InRange(eagerTools.Count, 18, 20);
        Assert.All(eagerTools, name => Assert.Contains(name, modelVisibleTools));
        Assert.Contains("open_agent_board", eagerTools);
        Assert.Contains("board_list_tasks", eagerTools);
        Assert.Contains("board_submit_for_merge", eagerTools);
        Assert.Contains("board_workflow_run", eagerTools);
        Assert.DoesNotContain("board_manage_adapter", eagerTools);
        Assert.DoesNotContain("board_manage_schedules", eagerTools);
        Assert.DoesNotContain("board_manage_repositories", eagerTools);
        Assert.DoesNotContain("board_get_snapshot", eagerTools);
        Assert.DoesNotContain(McpToolCatalog.WORKFLOW_APPROVAL_TOOL_NAME, eagerTools);

        string repoRoot = ResolveRepoRoot();
        string templatePath = Path.Combine(repoRoot, "plugin", "mcp_config.template.json");
        Assert.True(File.Exists(templatePath), $"找不到模板文件：{templatePath}");

        using JsonDocument templateDoc = JsonDocument.Parse(File.ReadAllText(templatePath));
        JsonElement serverCfg = templateDoc.RootElement
            .GetProperty("mcpServers")
            .GetProperty("agent-board");
        List<string> templateArgs = serverCfg.GetProperty("args")
            .EnumerateArray()
            .Select(e => e.GetString() ?? string.Empty)
            .ToList();
        int mcpModeIdx = templateArgs.IndexOf("--mcp-mode");
        Assert.True(mcpModeIdx >= 0 && mcpModeIdx + 1 < templateArgs.Count, "mcp_config.template.json 必须包含 --mcp-mode ui-only");
        Assert.Equal("ui-only", templateArgs[mcpModeIdx + 1]);

        JsonElement toolsObj = serverCfg.GetProperty("tools");
        List<string> templateToolNames = toolsObj.EnumerateObject().Select(p => p.Name).ToList();
        IReadOnlyList<string> uiOnlyEagerTools = McpToolCatalog.GetUiOnlyEagerToolNames();
        Assert.Equal(uiOnlyEagerTools.Count, templateToolNames.Count);
        Assert.Equal([McpToolCatalog.OPEN_BOARD_TOOL_NAME], templateToolNames);
        Assert.True(
            toolsObj.GetProperty(McpToolCatalog.OPEN_BOARD_TOOL_NAME).TryGetProperty("eager", out JsonElement eagerEl) && eagerEl.GetBoolean(),
            "mcp_config.template.json 中 tools.open_agent_board.eager 必须为 true");

        string installScriptPath = Path.Combine(repoRoot, "Install.ps1");
        string installScript = File.ReadAllText(installScriptPath);
        Assert.Contains("--print-mcp-tools", installScript, StringComparison.Ordinal);
        Assert.Contains("--mcp-mode ui-only", installScript, StringComparison.Ordinal);
        Assert.Contains("eager = $true", installScript, StringComparison.Ordinal);
    }

    // 行为: AgentBoard/Server入口 --print-mcp-tools 默认输出 ui-only 仅 open_agent_board 且 --mcp-mode full 保留 20 个旧兼容工具
    [Fact]
    public void ServerEntryPoint_PrintMcpTools_DefaultsToUiOnly_AndSupportsFullCompatibilityMode()
    {
        string serverDll = typeof(McpToolCatalog).Assembly.Location;
        Assert.True(File.Exists(serverDll), $"未找到编译产物：{serverDll}");

        List<string> defaultTools = RunPrintMcpTools(serverDll, ["--print-mcp-tools"]);
        Assert.Equal([McpToolCatalog.OPEN_BOARD_TOOL_NAME], defaultTools);

        List<string> uiOnlyTools = RunPrintMcpTools(serverDll, ["--print-mcp-tools", "--mcp-mode", "ui-only"]);
        Assert.Equal([McpToolCatalog.OPEN_BOARD_TOOL_NAME], uiOnlyTools);

        List<string> fullTools = RunPrintMcpTools(serverDll, ["--print-mcp-tools", "--mcp-mode", "full"]);
        Assert.Equal(McpToolCatalog.GetEagerModelVisibleToolNames(), fullTools);
    }

    private static List<string> RunPrintMcpTools(string serverDll, IReadOnlyList<string> extraArgs)
    {
        ProcessStartInfo psi = new()
        {
            FileName = "dotnet",
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
            CreateNoWindow = true,
            StandardOutputEncoding = Encoding.UTF8,
            StandardErrorEncoding = Encoding.UTF8
        };
        psi.ArgumentList.Add(serverDll);
        foreach (string arg in extraArgs)
        {
            psi.ArgumentList.Add(arg);
        }

        using Process proc = Process.Start(psi)
            ?? throw new InvalidOperationException("无法启动 dotnet 执行 --print-mcp-tools");
        string stdout = proc.StandardOutput.ReadToEnd();
        string stderr = proc.StandardError.ReadToEnd();
        Assert.True(proc.WaitForExit(20_000), $"--print-mcp-tools 超时未退出：{stderr}");
        Assert.Equal(0, proc.ExitCode);
        List<string>? parsed = JsonSerializer.Deserialize<List<string>>(stdout.Trim());
        Assert.NotNull(parsed);
        return parsed!;
    }

    // 行为: AgentBoard/每个 MCP 工具 Schema 与全量工具声明总体积应控制在 Antigravity Eager 预算内，避免单工具过大或总量超限被静默丢弃
    [Fact]
    public void McpToolCatalog_KeepsSchemaSizesWithinAntigravityEagerBudget()
    {
        IReadOnlyList<object> definitions = McpToolCatalog.BuildToolDefinitions();
        using JsonDocument doc = JsonDocument.Parse(JsonSerializer.Serialize(definitions));
        HashSet<string> eagerSet = new(McpToolCatalog.GetEagerModelVisibleToolNames(), StringComparer.Ordinal);
        HashSet<string> modelVisibleSet = new(McpToolCatalog.GetModelVisibleToolNames(), StringComparer.Ordinal);

        int totalParameterSchemaBytes = 0;
        int eagerSchemaBytes = 0;
        int modelVisibleSchemaBytes = 0;
        int toolCount = 0;
        foreach (JsonElement tool in doc.RootElement.EnumerateArray())
        {
            toolCount++;
            string name = tool.GetProperty("name").GetString()!;
            string description = tool.GetProperty("description").GetString() ?? string.Empty;
            JsonElement inputSchema = tool.GetProperty("inputSchema");

            string cachedToolJson = JsonSerializer.Serialize(new
            {
                name,
                description,
                parameters = inputSchema
            });
            int bytes = Encoding.UTF8.GetByteCount(cachedToolJson);
            totalParameterSchemaBytes += bytes;
            if (modelVisibleSet.Contains(name))
            {
                modelVisibleSchemaBytes += bytes;
            }

            if (eagerSet.Contains(name))
            {
                eagerSchemaBytes += bytes;
            }

            Assert.True(
                bytes <= 2200,
                $"MCP 工具 {name} 的 schema 体积为 {bytes} bytes，超过 2200 bytes 安全阈值，可能被 Antigravity 静默丢弃。");
        }

        Assert.Equal(51, toolCount);
        Assert.Equal(39, modelVisibleSet.Count);
        Assert.Equal(20, eagerSet.Count);
        Assert.Equal([McpToolCatalog.OPEN_BOARD_TOOL_NAME], McpToolCatalog.GetUiOnlyEagerToolNames());
        Assert.Equal(2, McpToolCatalog.BuildUiOnlyToolDefinitions().Count);
        Assert.Equal(41, McpToolCatalog.UiAllowedToolNames.Count);
        Assert.DoesNotContain("board_manage_antigravity", McpToolCatalog.UiAllowedToolNames);
        Assert.DoesNotContain("board_manage_antigravity", modelVisibleSet);
        Assert.True(
            eagerSchemaBytes <= McpToolCatalog.MAX_EAGER_TOOLS_SCHEMA_BYTES,
            $"Eager 20 个 MCP 工具 schema 总体积为 {eagerSchemaBytes} bytes，超过 {McpToolCatalog.MAX_EAGER_TOOLS_SCHEMA_BYTES} bytes 分层阈值。");
        Assert.True(
            modelVisibleSchemaBytes <= McpToolCatalog.MAX_MODEL_VISIBLE_TOOLS_SCHEMA_BYTES,
            $"模型可见 39 个 MCP 工具 schema 总体积为 {modelVisibleSchemaBytes} bytes，超过 {McpToolCatalog.MAX_MODEL_VISIBLE_TOOLS_SCHEMA_BYTES} bytes 分层阈值。");
        int appOnlySchemaBytes = totalParameterSchemaBytes - modelVisibleSchemaBytes;
        Assert.True(
            appOnlySchemaBytes <= McpToolCatalog.MAX_APP_ONLY_TOOLS_SCHEMA_BYTES,
            $"AppOnly 12 个 MCP 工具 schema 总体积为 {appOnlySchemaBytes} bytes，超过 {McpToolCatalog.MAX_APP_ONLY_TOOLS_SCHEMA_BYTES} bytes 独立阈值。");
        Assert.True(
            totalParameterSchemaBytes <= McpToolCatalog.MAX_TOTAL_TOOLS_SCHEMA_BYTES,
            $"全部 MCP 工具 schema 总体积为 {totalParameterSchemaBytes} bytes，超过 {McpToolCatalog.MAX_TOTAL_TOOLS_SCHEMA_BYTES} bytes 安全阈值。");

        // 同时确认所有涉及 scope 参数的工具均在 schema description 中明确提示目录通配符写法（/**）
        Dictionary<string, JsonElement> toolsByName = doc.RootElement.EnumerateArray()
            .ToDictionary(t => t.GetProperty("name").GetString()!, t => t.GetProperty("inputSchema").GetProperty("properties"), StringComparer.Ordinal);
        Assert.Contains("/**", toolsByName["board_create_task"].GetProperty("allowedScopes").GetProperty("description").GetString()!, StringComparison.Ordinal);
        Assert.Contains("/**", toolsByName["board_create_task"].GetProperty("excludedScopes").GetProperty("description").GetString()!, StringComparison.Ordinal);
        JsonElement batchTaskProps = toolsByName["board_create_task_batch"].GetProperty("tasks").GetProperty("items").GetProperty("properties");
        Assert.Contains("/**", batchTaskProps.GetProperty("allowedScopes").GetProperty("description").GetString()!, StringComparison.Ordinal);
        Assert.Contains("/**", batchTaskProps.GetProperty("excludedScopes").GetProperty("description").GetString()!, StringComparison.Ordinal);
        Assert.Contains("/**", toolsByName["board_update_task"].GetProperty("allowedScopes").GetProperty("description").GetString()!, StringComparison.Ordinal);
        Assert.Contains("/**", toolsByName["board_update_task"].GetProperty("excludedScopes").GetProperty("description").GetString()!, StringComparison.Ordinal);
        Assert.Contains("/**", toolsByName["board_submit_plan"].GetProperty("proposedScopes").GetProperty("description").GetString()!, StringComparison.Ordinal);
        Assert.Contains("/**", toolsByName["board_start_implementation"].GetProperty("approvedScopes").GetProperty("description").GetString()!, StringComparison.Ordinal);
        Assert.Contains("/**", toolsByName["board_manage_governance"].GetProperty("paths").GetProperty("description").GetString()!, StringComparison.Ordinal);
        Assert.Contains("/**", toolsByName["board_manage_repositories"].GetProperty("defaultAllowedScopes").GetProperty("description").GetString()!, StringComparison.Ordinal);
    }

    private static string ResolveRepoRoot()
    {
        DirectoryInfo? dir = new(AppContext.BaseDirectory);
        while (dir is not null)
        {
            if (File.Exists(Path.Combine(dir.FullName, "AgentBoard.sln")))
            {
                return dir.FullName;
            }
            dir = dir.Parent;
        }
        throw new DirectoryNotFoundException("无法从测试输出目录定位 AgentBoard 仓库根目录。");
    }

    private static JsonElement ParseJson(string json)
    {
        using JsonDocument doc = JsonDocument.Parse(json);
        return doc.RootElement.Clone();
    }

    private static JsonDocument ToJsonDoc(object value)
    {
        string json = JsonSerializer.Serialize(value, CamelJsonOptions);
        return JsonDocument.Parse(json);
    }

    private sealed class StubHttpClientFactory : IHttpClientFactory
    {
        private readonly Func<HttpRequestMessage, HttpResponseMessage> _responder;
        public StubHttpClientFactory(Func<HttpRequestMessage, HttpResponseMessage> responder) => _responder = responder;
        public HttpClient CreateClient(string name) => new(new StubHttpHandler(_responder));
    }

    private sealed class StubHttpHandler : HttpMessageHandler
    {
        private readonly Func<HttpRequestMessage, HttpResponseMessage> _responder;
        public StubHttpHandler(Func<HttpRequestMessage, HttpResponseMessage> responder) => _responder = responder;
        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken) =>
            Task.FromResult(_responder(request));
    }
}
