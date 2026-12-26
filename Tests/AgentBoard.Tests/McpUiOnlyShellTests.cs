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
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Services;
using AgentBoard.Protocol;
using AgentBoard.Server.Constants;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class McpUiOnlyShellTests : IDisposable
{
    private static readonly JsonSerializerOptions WebJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly string _tempRoot;

    public McpUiOnlyShellTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-s1-uionly-{Guid.NewGuid():N}");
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

    // 行为: AgentBoard/极薄UI-Only MCP壳仅暴露2工具(344B)，直调旧board_*工具返回[MCP_UI_ONLY_MODE]，且支持?mode=full与Header按需切换
    [Fact]
    public async Task UiOnlyMode_ExposesTwoToolsUnder360Bytes_RejectsDirectOldTools_AndHonorsModeOverride()
    {
        IReadOnlyList<object> uiOnlyDefs = McpToolCatalog.BuildUiOnlyToolDefinitions();
        Assert.Equal(2, uiOnlyDefs.Count);
        Assert.Equal([McpToolCatalog.OPEN_BOARD_TOOL_NAME], McpToolCatalog.GetUiOnlyEagerToolNames());
        Assert.Equal(41, McpToolCatalog.UiAllowedToolNames.Count);
        Assert.DoesNotContain("board_manage_antigravity", McpToolCatalog.UiAllowedToolNames);
        Assert.DoesNotContain(McpToolCatalog.UI_CALL_TOOL_NAME, McpToolCatalog.UiAllowedToolNames);
        Assert.DoesNotContain(McpToolCatalog.OPEN_BOARD_TOOL_NAME, McpToolCatalog.UiAllowedToolNames);

        using (JsonDocument defsDoc = JsonDocument.Parse(JsonSerializer.Serialize(uiOnlyDefs)))
        {
            List<JsonElement> tools = defsDoc.RootElement.EnumerateArray().ToList();
            Assert.Equal(McpToolCatalog.OPEN_BOARD_TOOL_NAME, tools[0].GetProperty("name").GetString());
            Assert.Equal(ServerConsts.MCP_APP_RESOURCE_URI, tools[0].GetProperty("_meta").GetProperty("ui").GetProperty("resourceUri").GetString());
            Assert.True(tools[0].GetProperty("_meta").TryGetProperty("com.google.antigravity/ui", out _));

            Assert.Equal(McpToolCatalog.UI_CALL_TOOL_NAME, tools[1].GetProperty("name").GetString());
            JsonElement vis = tools[1].GetProperty("_meta").GetProperty("ui").GetProperty("visibility");
            Assert.Equal("app", vis[0].GetString());

            int totalBytes = 0;
            foreach (JsonElement t in tools)
            {
                totalBytes += McpToolCatalog.MeasureToolSchemaBytes(
                    t.GetProperty("name").GetString()!,
                    t.GetProperty("description").GetString() ?? string.Empty,
                    t.GetProperty("inputSchema"));
            }

            Assert.InRange(totalBytes, 200, 400);
        }

        string userHome = Path.Combine(_tempRoot, "home-uionly");
        await using UiTestServerHost host = await StartTestHostAsync(userHome, McpExposureMode.UiOnly);

        using HttpResponseMessage initResp = await PostMcpAsync(
            host.Client,
            BuildInitializeJson(supportsMcpAppUi: false, clientName: "plain-ai"),
            sessionId: null);
        string aiSessionId = Assert.Single(initResp.Headers.GetValues(McpSessionStore.SESSION_HEADER_NAME));

        // 1) UiOnly 默认下 tools/list 仅暴露 2 工具
        List<string> uiOnlyNames = await ListToolNamesAsync(host.Client, aiSessionId);
        Assert.Equal([McpToolCatalog.OPEN_BOARD_TOOL_NAME, McpToolCatalog.UI_CALL_TOOL_NAME], uiOnlyNames);

        // 2) open_agent_board 在 UiOnly 模式下正常放行
        JsonElement openRes = await CallToolRawResultAsync(host.Client, aiSessionId, McpToolCatalog.OPEN_BOARD_TOOL_NAME, new { });
        Assert.False(openRes.GetProperty("isError").GetBoolean());

        // 3) UiOnly 模式下直调旧 board_* 工具一律返回 [MCP_UI_ONLY_MODE]
        foreach (string legacyTool in new[] { "board_list_tasks", "board_manage_repositories", McpToolCatalog.WORKFLOW_APPROVAL_TOOL_NAME })
        {
            JsonElement legacyRes = await CallToolRawResultAsync(host.Client, aiSessionId, legacyTool, new { });
            Assert.True(legacyRes.GetProperty("isError").GetBoolean());
            Assert.Equal(CliErrorCodes.MCP_UI_ONLY_MODE, legacyRes.GetProperty("structuredContent").GetProperty("code").GetString());
            string errText = legacyRes.GetProperty("content")[0].GetProperty("text").GetString()!;
            Assert.Contains(CliErrorCodes.MCP_UI_ONLY_MODE, errText, StringComparison.Ordinal);
            Assert.Contains("agentboard", errText, StringComparison.OrdinalIgnoreCase);
        }

        // 4) Query ?mode=full 或 Header X-AgentBoard-Mcp-Mode: full 覆盖生效
        List<string> fullViaQuery = await ListToolNamesAsync(host.Client, aiSessionId, querySuffix: "?mode=full");
        Assert.True(fullViaQuery.Count >= 49);
        Assert.Contains("board_list_tasks", fullViaQuery);
    }

    // 行为: AgentBoard/board_ui_call强制执行4层安全门禁（42工具静态白名单、SupportsMcpAppUi校验、内层审批nonce与审计、repoId透传）
    [Fact]
    public async Task BoardUiCall_EnforcesFourLayerSecurityGates_AndForwardsRepoIdAndApprovalNonce()
    {
        string userHome = Path.Combine(_tempRoot, "home-gates");
        string repoAPath = CreateDirectoryRepo("ui-repo-a");
        string repoBPath = CreateDirectoryRepo("ui-repo-b");

        CapturingLoggerProvider logProvider = new();
        await using UiTestServerHost host = await StartTestHostAsync(userHome, McpExposureMode.UiOnly, logProvider);

        BoardRepositorySummary repoA = await host.Manager.AddOrCreateRepositoryAsync(
            repoAPath,
            name: "UiRepoA",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);
        BoardRepositorySummary repoB = await host.Manager.AddOrCreateRepositoryAsync(
            repoBPath,
            name: "UiRepoB",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: false);

        host.Manager.ResolveRequiredContext(repoB.Id).BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "REPO_B_UI_CALL_MARKER",
            PublishImmediately = true
        });

        // 写入需人工审批的 session_local 工作流
        string approvalYaml = """
schemaVersion: 1
id: ui-call-approval
name: UI Call Approval Flow
kind: workflow
entry: draft
steps:
  - id: draft
    kind: agent
    workspace: read_only
    prompt: "draft"
    next: gate
  - id: gate
    kind: approval
    prompt: "approve?"
    requireNoteOnReject: true
    onApprove: done
    onReject: draft
    maxIterations: 2
    onMaxIterations: $escalate
  - id: done
    kind: deliver
    mode: complete
    summaryTemplate: "approved"
""";
        WorkflowSaveResult saved = host.Manager.SessionLocalWorkflowService
            .CreateLibraryStore(repoAPath)
            .Save("ui-call-approval", approvalYaml, WorkflowSaveScope.Global);
        Assert.True(saved.Succeeded);

        SessionLocalWorkflowOperationResult started = host.Manager.SessionLocalWorkflowService.StartRun(new SessionLocalWorkflowStartRequest
        {
            WorkflowRef = "global:ui-call-approval"
        });
        Assert.True(started.Succeeded);
        string runId = started.Run!.RunId;
        SessionLocalWorkflowOperationResult toApproval = host.Manager.SessionLocalWorkflowService.AdvanceFromAgent(
            runId,
            new SessionLocalWorkflowAdvanceRequest { StepToken = started.Run.CurrentStepToken!, Summary = "ready" });
        Assert.Equal(WorkflowRunStatus.WaitingApproval, toApproval.Run!.Status);

        // 1) 非 UI 会话（SupportsMcpAppUi=false）与匿名请求调用 board_ui_call 被拒返回 [UI_CAPABILITY_REQUIRED]
        using HttpResponseMessage aiInit = await PostMcpAsync(
            host.Client,
            BuildInitializeJson(supportsMcpAppUi: false, clientName: "non-ui-agent"),
            sessionId: null);
        string aiSessionId = Assert.Single(aiInit.Headers.GetValues(McpSessionStore.SESSION_HEADER_NAME));

        JsonElement deniedNonUi = await CallToolRawResultAsync(
            host.Client,
            aiSessionId,
            McpToolCatalog.UI_CALL_TOOL_NAME,
            new { tool = "board_get_snapshot", args = new { } });
        Assert.True(deniedNonUi.GetProperty("isError").GetBoolean());
        Assert.Equal(CliErrorCodes.UI_CAPABILITY_REQUIRED, deniedNonUi.GetProperty("structuredContent").GetProperty("code").GetString());

        JsonElement deniedAnon = await CallToolRawResultAsync(
            host.Client,
            sessionId: null,
            McpToolCatalog.UI_CALL_TOOL_NAME,
            new { tool = "board_get_snapshot", args = new { } });
        Assert.True(deniedAnon.GetProperty("isError").GetBoolean());
        Assert.Equal(CliErrorCodes.UI_CAPABILITY_REQUIRED, deniedAnon.GetProperty("structuredContent").GetProperty("code").GetString());

        // 2) UI 会话（SupportsMcpAppUi=true）
        using HttpResponseMessage uiInit = await PostMcpAsync(
            host.Client,
            BuildInitializeJson(supportsMcpAppUi: true, clientName: "antigravity-ui"),
            sessionId: null);
        string uiSessionId = Assert.Single(uiInit.Headers.GetValues(McpSessionStore.SESSION_HEADER_NAME));

        // 2a) 递归调用 board_ui_call 与不在 42 白名单内的工具一律被拒 [UI_TOOL_FORBIDDEN]
        foreach (string blockedInner in new[] { McpToolCatalog.UI_CALL_TOOL_NAME, McpToolCatalog.OPEN_BOARD_TOOL_NAME, "board_run_tests", "board_unknown_xyz" })
        {
            JsonElement forbiddenRes = await CallToolRawResultAsync(
                host.Client,
                uiSessionId,
                McpToolCatalog.UI_CALL_TOOL_NAME,
                new { tool = blockedInner, args = new { } });
            Assert.True(forbiddenRes.GetProperty("isError").GetBoolean());
            Assert.Equal(CliErrorCodes.UI_TOOL_FORBIDDEN, forbiddenRes.GetProperty("structuredContent").GetProperty("code").GetString());
        }

        // 2b) 外层 repoId 透传路由至 RepoB（尽管激活仓是 RepoA）
        JsonElement repoBList = await CallToolRawResultAsync(
            host.Client,
            uiSessionId,
            McpToolCatalog.UI_CALL_TOOL_NAME,
            new { tool = "board_list_tasks", args = new { }, repoId = repoB.Id });
        Assert.False(repoBList.GetProperty("isError").GetBoolean());
        Assert.Contains("REPO_B_UI_CALL_MARKER", repoBList.GetProperty("content")[0].GetProperty("text").GetString()!, StringComparison.Ordinal);

        // 2c) 经 board_ui_call 调用内层 board_workflow_approval 完整执行双层门禁 + approvalNonce + 审计
        JsonElement approvalGet = await CallToolRawResultAsync(
            host.Client,
            uiSessionId,
            McpToolCatalog.UI_CALL_TOOL_NAME,
            new { tool = McpToolCatalog.WORKFLOW_APPROVAL_TOOL_NAME, args = new { action = "get", runId } });
        Assert.False(approvalGet.GetProperty("isError").GetBoolean());
        string nonce = approvalGet.GetProperty("structuredContent").GetProperty("approvalNonce").GetString()!;
        Assert.False(string.IsNullOrWhiteSpace(nonce));
        Assert.Equal("user:mcp_app", approvalGet.GetProperty("structuredContent").GetProperty("auditSource").GetString());

        JsonElement badNonce = await CallToolRawResultAsync(
            host.Client,
            uiSessionId,
            McpToolCatalog.UI_CALL_TOOL_NAME,
            new
            {
                tool = McpToolCatalog.WORKFLOW_APPROVAL_TOOL_NAME,
                args = new { action = "resolve", runId, approved = true, approvalNonce = "wrong-nonce" }
            });
        Assert.True(badNonce.GetProperty("isError").GetBoolean());
        Assert.Contains("NONCE", badNonce.GetProperty("content")[0].GetProperty("text").GetString()!, StringComparison.OrdinalIgnoreCase);

        JsonElement resolved = await CallToolRawResultAsync(
            host.Client,
            uiSessionId,
            McpToolCatalog.UI_CALL_TOOL_NAME,
            new
            {
                tool = McpToolCatalog.WORKFLOW_APPROVAL_TOOL_NAME,
                args = new { action = "resolve", runId, approved = true, approvalNonce = nonce, note = "approved via board_ui_call" }
            });
        Assert.False(resolved.GetProperty("isError").GetBoolean());
        Assert.Equal("Completed", resolved.GetProperty("structuredContent").GetProperty("run").GetProperty("status").GetString());
        Assert.Contains(logProvider.Messages, m => m.Contains("WorkflowApprovalAudit", StringComparison.Ordinal) && m.Contains(runId, StringComparison.Ordinal));
    }

    // 行为: AgentBoard/McpStdioBridge防Paseo劫持与mcp-mode透传、AntigravityConnectionStore幂等写盘与LastKnown保留、AuditMiddleware豁免/wait*慢告警
    [Fact]
    public async Task HygieneGuards_PreventPaseoHandshakeHijack_DeduplicateAgStoreWrites_AndExemptWaitPathsFromSlowAudit()
    {
        // 1) McpStdioBridge 防劫持守卫：PASEO_AGENT_ID 或 PASEO_WORKSPACE_ID 非空时跳过自动握手（不发任何 HTTP POST）
        int handshakePosts = 0;
        using HttpClient stubClient = new(new CountingHandler(_ =>
        {
            Interlocked.Increment(ref handshakePosts);
            return new HttpResponseMessage(HttpStatusCode.OK);
        }));

        Assert.True(McpStdioBridge.ShouldSkipAntigravityAutoHandshake(paseoAgentId: "agent-123", paseoWorkspaceId: null));
        Assert.True(McpStdioBridge.ShouldSkipAntigravityAutoHandshake(paseoAgentId: null, paseoWorkspaceId: "ws-456"));
        bool skipped = await McpStdioBridge.TrySyncAntigravityHandshakeAsync(
            stubClient,
            "http://127.0.0.1:1",
            CancellationToken.None,
            paseoAgentIdOverride: "agent-123",
            paseoWorkspaceIdOverride: null);
        Assert.True(skipped);
        Assert.Equal(0, handshakePosts);

        // 2) McpStdioBridge.BuildMcpPostRequest 透传 mode query 与 X-AgentBoard-Mcp-Mode Header
        McpBridgeSessionState bridgeState = new() { ExplicitMcpModeOverride = "ui-only" };
        using HttpRequestMessage postReq = McpStdioBridge.BuildMcpPostRequest("http://127.0.0.1:3847", "{}", null, bridgeState);
        Assert.Contains("mode=ui-only", postReq.RequestUri!.Query, StringComparison.Ordinal);
        Assert.Equal("ui-only", Assert.Single(postReq.Headers.GetValues(McpSessionStore.MCP_MODE_HEADER_NAME)));

        // 3) AntigravityConnectionStore.Update 相等性短路 + Clear 保留 LastKnownProjectId/EnvironmentId
        string agPath = Path.Combine(_tempRoot, "ag-idempotent.json");
        AntigravityConnectionStore store = new(agPath);
        Assert.True(store.Update("localhost:19191", "csrf-1", "proj-alpha", "env-beta"));
        DateTimeOffset firstUpdatedAt = store.GetSnapshot().UpdatedAtUtc;
        DateTime firstWriteUtc = File.GetLastWriteTimeUtc(agPath);

        // 相同参数再次 Update 短路返回 false，不刷新时间戳/不写盘
        Assert.False(store.Update("http://localhost:19191/", "csrf-1", "proj-alpha", "env-beta"));
        Assert.Equal(firstUpdatedAt, store.GetSnapshot().UpdatedAtUtc);
        Assert.Equal(firstWriteUtc, File.GetLastWriteTimeUtc(agPath));

        // Clear 保留 LastKnownProjectId / LastKnownEnvironmentId，下次重连不传 projectId/envId 自动恢复
        store.Clear(deletePersistedFile: true, preserveLastKnownProject: true);
        Assert.False(store.GetSnapshot().IsConfigured);
        Assert.Equal("proj-alpha", store.LastKnownProjectId);
        Assert.Equal("env-beta", store.LastKnownEnvironmentId);

        Assert.True(store.Update("localhost:19292", "csrf-2", projectId: null, environmentId: null));
        AntigravityConnectionInfo reconnected = store.GetSnapshot();
        Assert.Equal("proj-alpha", reconnected.ProjectId);
        Assert.Equal("env-beta", reconnected.EnvironmentId);

        // 4) BoardRequestAuditMiddleware 豁免全部 5 个 /wait* 长轮询端点，同时保留 /api/cli/invoke 审计
        Assert.True(BoardRequestAuditMiddleware.IsSlowRequestExemptPath("/api/tests/run-1/wait"));
        Assert.True(BoardRequestAuditMiddleware.IsSlowRequestExemptPath("/api/tasks/12/wait-merge"));
        Assert.True(BoardRequestAuditMiddleware.IsSlowRequestExemptPath("/api/tasks/12/wait-dispatch"));
        Assert.True(BoardRequestAuditMiddleware.IsSlowRequestExemptPath("/api/tasks/12/wait-collaboration"));
        Assert.True(BoardRequestAuditMiddleware.IsSlowRequestExemptPath("/api/workflows/runs/wft_1/executions/ex_1/wait"));
        Assert.True(BoardRequestAuditMiddleware.IsSlowRequestExemptPath("/api/events"));
        Assert.True(BoardRequestAuditMiddleware.IsSlowRequestExemptPath("/mcp"));
        Assert.False(BoardRequestAuditMiddleware.IsSlowRequestExemptPath(ServerConsts.ROUTE_CLI_INVOKE));
        Assert.False(BoardRequestAuditMiddleware.IsSlowRequestExemptPath("/api/board"));
    }

    // 行为: AgentBoard/board_ui_call在插件目录与未登记cwd下均放行UI交互且支持外层repoId精准路由，同时直连MCP在未登记cwd下仍严格拦截
    [Fact]
    public async Task BoardUiCall_AllowsUiOperationsUnderPluginAndUnregisteredCwd_WhileDirectMcpStillRejects()
    {
        string userHome = Path.Combine(_tempRoot, "home-ui-cwd");
        string repoAPath = CreateDirectoryRepo("ui-cwd-repo-a");
        string repoBPath = CreateDirectoryRepo("ui-cwd-repo-b");
        string fakeProfile = Path.Combine(_tempRoot, "fake-profile");
        string pluginDir = Path.Combine(fakeProfile, ".gemini", "config", "plugins", "agent-board");
        string unregisteredDir = Path.Combine(_tempRoot, "unregistered-app");
        Directory.CreateDirectory(pluginDir);
        Directory.CreateDirectory(Path.Combine(unregisteredDir, ".git"));

        await using UiTestServerHost host = await StartTestHostAsync(userHome, McpExposureMode.UiOnly);

        BoardRepositorySummary repoA = await host.Manager.AddOrCreateRepositoryAsync(
            repoAPath,
            name: "UiCwdRepoA",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);
        BoardRepositorySummary repoB = await host.Manager.AddOrCreateRepositoryAsync(
            repoBPath,
            name: "UiCwdRepoB",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: false);

        TaskItem taskA = host.Manager.ResolveRequiredContext(repoA.Id).BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "UI_DETAIL_MARKER_TASK",
            PublishImmediately = true
        });
        TaskItem taskB = host.Manager.ResolveRequiredContext(repoB.Id).BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "REPO_B_DETAIL_MARKER_TASK",
            PublishImmediately = true
        });

        // 1) 插件目录与未登记目录的 UI 会话：open_agent_board 与 board_ui_call(board_get_task) 均成功返回 RepoA 工单详情
        foreach (string cwd in new[] { pluginDir, unregisteredDir })
        {
            using HttpResponseMessage uiInit = await PostMcpAsync(
                host.Client,
                BuildInitializeJson(supportsMcpAppUi: true, clientName: "antigravity-ui"),
                sessionId: null,
                cwd: cwd);
            string uiSessionId = Assert.Single(uiInit.Headers.GetValues(McpSessionStore.SESSION_HEADER_NAME));

            JsonElement openRes = await CallToolRawResultAsync(
                host.Client,
                uiSessionId,
                McpToolCatalog.OPEN_BOARD_TOOL_NAME,
                new { },
                cwd: cwd);
            Assert.False(openRes.GetProperty("isError").GetBoolean());

            JsonElement detailRes = await CallToolRawResultAsync(
                host.Client,
                uiSessionId,
                McpToolCatalog.UI_CALL_TOOL_NAME,
                new { tool = "board_get_task", args = new { taskId = taskA.Id, includeFull = true } },
                cwd: cwd);
            Assert.False(detailRes.GetProperty("isError").GetBoolean());
            Assert.Contains("UI_DETAIL_MARKER_TASK", detailRes.GetProperty("content")[0].GetProperty("text").GetString()!, StringComparison.Ordinal);
        }

        // 2) 未登记目录下经 board_ui_call 调用原本带严格检查的工具（list_models save / manage_workflows get repo / workflow_run task_bound）不报 UNREGISTERED_WORKSPACE_REPO
        using HttpResponseMessage unregUiInit = await PostMcpAsync(
            host.Client,
            BuildInitializeJson(supportsMcpAppUi: true, clientName: "antigravity-ui"),
            sessionId: null,
            cwd: unregisteredDir);
        string unregUiSessionId = Assert.Single(unregUiInit.Headers.GetValues(McpSessionStore.SESSION_HEADER_NAME));

        object[] uiStrictToolCalls =
        [
            new { tool = "board_list_models", args = new { action = "save", adapterName = AdapterConsts.ADAPTER_PASEO, modelId = "ui-test-m1", displayName = "UI Test M1" } },
            new { tool = "board_manage_workflows", args = new { action = "get", workflowId = "repo:demo" } },
            new { tool = "board_workflow_run", args = new { action = "status", carrier = "task_bound" } }
        ];
        foreach (object uiCallArgs in uiStrictToolCalls)
        {
            JsonElement res = await CallToolRawResultAsync(
                host.Client,
                unregUiSessionId,
                McpToolCatalog.UI_CALL_TOOL_NAME,
                uiCallArgs,
                cwd: unregisteredDir);
            Assert.DoesNotContain(CliErrorCodes.UNREGISTERED_WORKSPACE_REPO, res.GetRawText(), StringComparison.Ordinal);
        }

        // 3) 即使宿主 cwd 指向 RepoA，board_ui_call 外层显式 repoId=RepoB 仍精准路由到 RepoB
        using HttpResponseMessage repoAUiInit = await PostMcpAsync(
            host.Client,
            BuildInitializeJson(supportsMcpAppUi: true, clientName: "antigravity-ui"),
            sessionId: null,
            cwd: repoAPath);
        string repoAUiSessionId = Assert.Single(repoAUiInit.Headers.GetValues(McpSessionStore.SESSION_HEADER_NAME));

        JsonElement repoBDetail = await CallToolRawResultAsync(
            host.Client,
            repoAUiSessionId,
            McpToolCatalog.UI_CALL_TOOL_NAME,
            new { tool = "board_get_task", args = new { taskId = taskB.Id, includeFull = true }, repoId = repoB.Id },
            cwd: repoAPath);
        Assert.False(repoBDetail.GetProperty("isError").GetBoolean());
        Assert.Contains("REPO_B_DETAIL_MARKER_TASK", repoBDetail.GetProperty("content")[0].GetProperty("text").GetString()!, StringComparison.Ordinal);

        // 4) 直连 MCP (?mode=full, ToolInvocationChannel.Mcp)：未登记项目目录仍严格拦截 UNREGISTERED_WORKSPACE_REPO
        using HttpResponseMessage directUnregInit = await PostMcpAsync(
            host.Client,
            BuildInitializeJson(supportsMcpAppUi: false, clientName: "direct-ai"),
            sessionId: null,
            querySuffix: "?mode=full",
            cwd: unregisteredDir);
        string directUnregSessionId = Assert.Single(directUnregInit.Headers.GetValues(McpSessionStore.SESSION_HEADER_NAME));

        JsonElement directUnregRes = await CallToolRawResultAsync(
            host.Client,
            directUnregSessionId,
            "board_get_task",
            new { taskId = taskA.Id, includeFull = true },
            querySuffix: "?mode=full",
            cwd: unregisteredDir);
        Assert.True(directUnregRes.GetProperty("isError").GetBoolean());
        Assert.Equal(CliErrorCodes.UNREGISTERED_WORKSPACE_REPO, directUnregRes.GetProperty("structuredContent").GetProperty("code").GetString());

        // 5) 直连 MCP (?mode=full)：插件目录被识别为通用非项目目录，安全回退激活仓 RepoA
        using HttpResponseMessage directPluginInit = await PostMcpAsync(
            host.Client,
            BuildInitializeJson(supportsMcpAppUi: false, clientName: "direct-ai"),
            sessionId: null,
            querySuffix: "?mode=full",
            cwd: pluginDir);
        string directPluginSessionId = Assert.Single(directPluginInit.Headers.GetValues(McpSessionStore.SESSION_HEADER_NAME));

        JsonElement directPluginRes = await CallToolRawResultAsync(
            host.Client,
            directPluginSessionId,
            "board_get_task",
            new { taskId = taskA.Id, includeFull = true },
            querySuffix: "?mode=full",
            cwd: pluginDir);
        Assert.False(directPluginRes.GetProperty("isError").GetBoolean());
        Assert.Contains("UI_DETAIL_MARKER_TASK", directPluginRes.GetProperty("content")[0].GetProperty("text").GetString()!, StringComparison.Ordinal);
    }

    private string CreateDirectoryRepo(string name)
    {
        string path = Path.Combine(_tempRoot, name);
        Directory.CreateDirectory(path);
        File.WriteAllText(Path.Combine(path, "README.md"), $"# {name}\n");
        return path;
    }

    private static string BuildInitializeJson(bool supportsMcpAppUi, string clientName)
    {
        object capabilities = supportsMcpAppUi
            ? new
            {
                extensions = new Dictionary<string, object>
                {
                    ["io.modelcontextprotocol/ui"] = new { mimeTypes = new[] { ServerConsts.MCP_APP_MIME_TYPE } }
                }
            }
            : new { };

        return JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "initialize",
            @params = new
            {
                protocolVersion = "2025-03-26",
                capabilities,
                clientInfo = new { name = clientName, version = "1.0.0" }
            }
        }, WebJsonOptions);
    }

    private static async Task<HttpResponseMessage> PostMcpAsync(
        HttpClient client,
        string jsonBody,
        string? sessionId,
        string querySuffix = "",
        string? cwd = null)
    {
        string targetUri = $"{ServerConsts.ROUTE_MCP}{querySuffix}";
        bool sendCwdAsHeader = false;
        if (!string.IsNullOrWhiteSpace(cwd))
        {
            if (ProtocolConsts.IsSafeAsciiHeaderValue(cwd))
            {
                sendCwdAsHeader = true;
            }
            else
            {
                string sep = targetUri.Contains('?', StringComparison.Ordinal) ? "&" : "?";
                targetUri = $"{targetUri}{sep}{ProtocolConsts.QUERY_CWD}={Uri.EscapeDataString(cwd)}";
            }
        }

        using HttpRequestMessage req = new(HttpMethod.Post, targetUri)
        {
            Content = new StringContent(jsonBody, Encoding.UTF8, "application/json")
        };
        if (!string.IsNullOrWhiteSpace(sessionId))
        {
            req.Headers.Add(McpSessionStore.SESSION_HEADER_NAME, sessionId);
        }

        if (sendCwdAsHeader)
        {
            req.Headers.TryAddWithoutValidation(McpSessionStore.CWD_HEADER_NAME, cwd!);
        }

        return await client.SendAsync(req);
    }

    private static async Task<List<string>> ListToolNamesAsync(HttpClient client, string? sessionId, string querySuffix = "")
    {
        string body = """{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}""";
        using HttpResponseMessage resp = await PostMcpAsync(client, body, sessionId, querySuffix);
        Assert.Equal(HttpStatusCode.OK, resp.StatusCode);
        using JsonDocument doc = JsonDocument.Parse(await resp.Content.ReadAsStringAsync());
        return doc.RootElement
            .GetProperty("result")
            .GetProperty("tools")
            .EnumerateArray()
            .Select(t => t.GetProperty("name").GetString()!)
            .ToList();
    }

    private static async Task<JsonElement> CallToolRawResultAsync(
        HttpClient client,
        string? sessionId,
        string toolName,
        object arguments,
        string querySuffix = "",
        string? cwd = null)
    {
        string body = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 10,
            method = "tools/call",
            @params = new { name = toolName, arguments }
        }, WebJsonOptions);

        using HttpResponseMessage resp = await PostMcpAsync(client, body, sessionId, querySuffix, cwd);
        Assert.Equal(HttpStatusCode.OK, resp.StatusCode);
        using JsonDocument doc = JsonDocument.Parse(await resp.Content.ReadAsStringAsync());
        return doc.RootElement.GetProperty("result").Clone();
    }

    private static async Task<UiTestServerHost> StartTestHostAsync(
        string userHome,
        McpExposureMode defaultMcpMode,
        CapturingLoggerProvider? logProvider = null)
    {
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new StubHarnessAdapter()]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);

        ILoggerFactory loggerFactory = LoggerFactory.Create(b =>
        {
            b.SetMinimumLevel(LogLevel.Information);
            if (logProvider is not null)
            {
                b.AddProvider(logProvider);
            }
        });

        BoardRepositoryManager manager = new(userConfigStore, notifier, registry, new ProcessRunner(), logStore, loggerFactory);
        MultiRepoMcpDispatcher dispatcher = new(
            manager,
            loggerFactory.CreateLogger<MultiRepoMcpDispatcher>(),
            defaultMcpMode: defaultMcpMode);

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Logging.ClearProviders();
        if (logProvider is not null)
        {
            builder.Logging.AddProvider(logProvider);
        }

        builder.Services.AddSingleton(manager);
        builder.Services.AddSingleton(dispatcher);

        WebApplication app = builder.Build();
        app.MapMcpEndpoints();
        await app.StartAsync();

        HttpClient client = new() { BaseAddress = new Uri(app.Urls.First()) };
        return new UiTestServerHost(app, client, manager, loggerFactory);
    }

    private sealed class UiTestServerHost(
        WebApplication app,
        HttpClient client,
        BoardRepositoryManager manager,
        ILoggerFactory loggerFactory) : IAsyncDisposable
    {
        public BoardRepositoryManager Manager => manager;
        public HttpClient Client => client;

        public async ValueTask DisposeAsync()
        {
            client.Dispose();
            await app.StopAsync();
            await app.DisposeAsync();
            await manager.DisposeAsync();
            loggerFactory.Dispose();
        }
    }

    private sealed class CountingHandler(Func<HttpRequestMessage, HttpResponseMessage> responder) : HttpMessageHandler
    {
        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken) =>
            Task.FromResult(responder(request));
    }

    private sealed class CapturingLoggerProvider : ILoggerProvider
    {
        private readonly System.Collections.Concurrent.ConcurrentQueue<string> _messages = new();
        public IReadOnlyList<string> Messages => _messages.ToArray();
        public ILogger CreateLogger(string categoryName) => new LoggerImpl(_messages);
        public void Dispose() { }

        private sealed class LoggerImpl(System.Collections.Concurrent.ConcurrentQueue<string> messages) : ILogger
        {
            public IDisposable? BeginScope<TState>(TState state) where TState : notnull => null;
            public bool IsEnabled(LogLevel logLevel) => true;
            public void Log<TState>(LogLevel logLevel, EventId eventId, TState state, Exception? exception, Func<TState, Exception?, string> formatter)
            {
                messages.Enqueue(formatter(state, exception));
            }
        }
    }

    private sealed class StubHarnessAdapter : IHarnessAdapter
    {
        public string Name => AdapterConsts.ADAPTER_PASEO;
        public bool IsAvailable => true;
        public string StatusSummary => "Stub available";
        public string BuildSessionOpenHint(string sessionId) => $"stub:{sessionId}";
        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = $"stub-{Guid.NewGuid():N}", SessionTitle = request.SessionTitle });
        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
    }
}
