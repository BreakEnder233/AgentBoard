using System.Collections.Concurrent;
using System.Net;
using System.Net.Http.Json;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Services;
using AgentBoard.Server.Constants;
using AgentBoard.Server.Endpoints;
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

namespace AgentBoard.Tests;

public sealed class WorkflowApprovalAndMcpSessionTests : IDisposable
{
    private static readonly JsonSerializerOptions WebJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        Converters = { new JsonStringEnumConverter() }
    };

    private const string ApprovalWorkflowYaml = """
        schemaVersion: 1
        id: approval-flow
        name: 审批验证流程
        kind: workflow
        entry: draft
        steps:
          - id: draft
            kind: agent
            workspace: read_only
            prompt: 起草方案
            next: human_gate
          - id: human_gate
            kind: approval
            prompt: 请人工审批方案
            requireNoteOnReject: true
            onApprove: finish
            onReject: draft
            maxIterations: 2
            onMaxIterations: $escalate
          - id: finish
            kind: deliver
            mode: complete
            summaryTemplate: "审批通过并交付"
        """;

    private readonly string _tempRoot;

    public WorkflowApprovalAndMcpSessionTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), "agentboard-wf-2c-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        if (Directory.Exists(_tempRoot))
        {
            try { Directory.Delete(_tempRoot, recursive: true); } catch { /* ignore */ }
        }
    }

    // 行为: Mcp-Session-Id 会话表应按 24h 滑动过期管理，未知/过期或关闭的会话返回 HTTP 404 + SESSION_EXPIRED
    [Fact]
    public async Task McpHttpEndpoints_EnforcesSliding24hSessionExpiration_AndReturns404SessionExpired()
    {
        string userHome = Path.Combine(_tempRoot, "home-session");
        DateTimeOffset now = new(2026, 12, 15, 0, 0, 0, TimeSpan.Zero);
        McpSessionStore sessionStore = new(McpSessionStore.DefaultSlidingExpiration, () => now);
        CapturingLoggerProvider logProvider = new();

        await using TestServerHost host = await StartTestHostAsync(userHome, sessionStore, logProvider);

        // 1. initialize 下发 Mcp-Session-Id 响应头
        using HttpResponseMessage initResp = await PostMcpAsync(host.Client, BuildInitializeJson(supportsMcpAppUi: false));
        Assert.Equal(HttpStatusCode.OK, initResp.StatusCode);
        string sessionId = Assert.Single(initResp.Headers.GetValues(McpSessionStore.SESSION_HEADER_NAME));
        Assert.False(string.IsNullOrWhiteSpace(sessionId));

        // 2. 推进 23h 后调用 ping -> 仍在 24h 内并滑动续期
        now = now.AddHours(23);
        using (HttpResponseMessage ping1 = await PostMcpAsync(host.Client, """{"jsonrpc":"2.0","id":2,"method":"ping","params":{}}""", sessionId))
        {
            Assert.Equal(HttpStatusCode.OK, ping1.StatusCode);
        }

        // 3. 再推进 23h（距创建已 46h，距上次访问 23h）-> 滑动续期生效仍为 200
        now = now.AddHours(23);
        using (HttpResponseMessage ping2 = await PostMcpAsync(host.Client, """{"jsonrpc":"2.0","id":3,"method":"ping","params":{}}""", sessionId))
        {
            Assert.Equal(HttpStatusCode.OK, ping2.StatusCode);
        }

        // 4. 再推进 24h1m -> 超过滑动 TTL，返回 404 + SESSION_EXPIRED
        now = now.AddHours(24).AddMinutes(1);
        using (HttpResponseMessage expiredResp = await PostMcpAsync(host.Client, """{"jsonrpc":"2.0","id":4,"method":"ping","params":{}}""", sessionId))
        {
            Assert.Equal(HttpStatusCode.NotFound, expiredResp.StatusCode);
            string body = await expiredResp.Content.ReadAsStringAsync();
            Assert.Contains(McpSessionStore.SESSION_EXPIRED_CODE, body, StringComparison.Ordinal);
        }

        // 5. 未知伪造 Mcp-Session-Id 返回 404 + SESSION_EXPIRED
        using (HttpResponseMessage unknownResp = await PostMcpAsync(host.Client, """{"jsonrpc":"2.0","id":5,"method":"ping","params":{}}""", "mcp_nonexistent"))
        {
            Assert.Equal(HttpStatusCode.NotFound, unknownResp.StatusCode);
            string body = await unknownResp.Content.ReadAsStringAsync();
            Assert.Contains(McpSessionStore.SESSION_EXPIRED_CODE, body, StringComparison.Ordinal);
        }

        // 6. 新建会话后通过 DELETE /mcp 关闭，再次访问返回 404 + SESSION_EXPIRED
        using HttpResponseMessage initResp2 = await PostMcpAsync(host.Client, BuildInitializeJson(supportsMcpAppUi: false));
        string sessionId2 = Assert.Single(initResp2.Headers.GetValues(McpSessionStore.SESSION_HEADER_NAME));
        using (HttpRequestMessage delReq = new(HttpMethod.Delete, ServerConsts.ROUTE_MCP))
        {
            delReq.Headers.TryAddWithoutValidation(McpSessionStore.SESSION_HEADER_NAME, sessionId2);
            using HttpResponseMessage delResp = await host.Client.SendAsync(delReq);
            Assert.Equal(HttpStatusCode.NoContent, delResp.StatusCode);
        }

        using (HttpResponseMessage afterDel = await PostMcpAsync(host.Client, """{"jsonrpc":"2.0","id":6,"method":"ping","params":{}}""", sessionId2))
        {
            Assert.Equal(HttpStatusCode.NotFound, afterDel.StatusCode);
            Assert.Contains(McpSessionStore.SESSION_EXPIRED_CODE, await afterDel.Content.ReadAsStringAsync(), StringComparison.Ordinal);
        }
    }

    // 行为: board_workflow_approval 必须在 tools/list 与 tools/call 双层强验 SupportsMcpAppUi==true，审批与 nonce 下发均记录来源审计
    [Fact]
    public async Task McpApprovalAuth_DoubleLayerEnforcement_AndSupportsSessionLocalAndTaskBound()
    {
        string userHome = Path.Combine(_tempRoot, "home-auth");
        string repoRoot = CreateTempDirectoryRepo("repo-auth");
        CapturingLoggerProvider logProvider = new();
        McpSessionStore sessionStore = new();

        await using TestServerHost host = await StartTestHostAsync(userHome, sessionStore, logProvider);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(repoRoot, name: "AuthRepo", activate: true, vcsKind: Enum_VcsKind.Directory);

        // 写入全局审批工作流
        WorkflowSaveResult saved = host.Manager.SessionLocalWorkflowService
            .CreateLibraryStore(repoRoot)
            .Save("approval-flow", ApprovalWorkflowYaml, WorkflowSaveScope.Global);
        Assert.True(saved.Succeeded);

        // 1. 普通 AI 客户端（缺省 SupportsMcpAppUi=false）
        using HttpResponseMessage aiInit = await PostMcpAsync(host.Client, BuildInitializeJson(supportsMcpAppUi: false, clientName: "plain-ai"));
        string aiSessionId = Assert.Single(aiInit.Headers.GetValues(McpSessionStore.SESSION_HEADER_NAME));

        // 1a. 第一层：tools/list 不暴露 board_workflow_approval
        List<string> aiToolNames = await ListToolNamesAsync(host.Client, aiSessionId);
        Assert.DoesNotContain(McpToolCatalog.WORKFLOW_APPROVAL_TOOL_NAME, aiToolNames);

        // 启动一个 session_local 运行推进到 WaitingApproval
        SessionLocalWorkflowOperationResult startedLocal = host.Manager.SessionLocalWorkflowService.StartRun(new SessionLocalWorkflowStartRequest
        {
            WorkflowRef = "global:approval-flow"
        });
        Assert.True(startedLocal.Succeeded);
        string localRunId = startedLocal.Run!.RunId;
        SessionLocalWorkflowOperationResult advancedLocal = host.Manager.SessionLocalWorkflowService.AdvanceFromAgent(localRunId, new SessionLocalWorkflowAdvanceRequest
        {
            StepToken = startedLocal.Run.CurrentStepToken!,
            Summary = "草案完成"
        });
        Assert.Equal(WorkflowRunStatus.WaitingApproval, advancedLocal.Run!.Status);

        // 1b. 第二层：AI 伪造直接调用 board_workflow_approval(get/resolve) 被拒绝并写入拒绝审计日志
        string deniedGet = await CallToolViaHttpExpectErrorAsync(host.Client, aiSessionId, McpToolCatalog.WORKFLOW_APPROVAL_TOOL_NAME, new
        {
            action = "get",
            runId = localRunId
        });
        Assert.Contains("APPROVAL_UI_CAPABILITY_REQUIRED", deniedGet, StringComparison.Ordinal);

        string deniedAnon = await CallToolViaHttpExpectErrorAsync(host.Client, sessionId: null, McpToolCatalog.WORKFLOW_APPROVAL_TOOL_NAME, new
        {
            action = "get",
            runId = localRunId
        });
        Assert.Contains("APPROVAL_UI_CAPABILITY_REQUIRED", deniedAnon, StringComparison.Ordinal);
        Assert.Contains(logProvider.Messages, m => m.Contains("WorkflowApprovalAuditDenied", StringComparison.Ordinal));

        // 2. 具备 MCP App UI 能力的宿主会话（SupportsMcpAppUi=true）
        using HttpResponseMessage uiInit = await PostMcpAsync(host.Client, BuildInitializeJson(supportsMcpAppUi: true, clientName: "antigravity-ui"));
        string uiSessionId = Assert.Single(uiInit.Headers.GetValues(McpSessionStore.SESSION_HEADER_NAME));

        // 2a. 第一层：tools/list 包含 board_workflow_approval
        List<string> uiToolNames = await ListToolNamesAsync(host.Client, uiSessionId);
        Assert.Contains(McpToolCatalog.WORKFLOW_APPROVAL_TOOL_NAME, uiToolNames);

        // 2b. 第二层：board_workflow_approval(get) 下发 approvalNonce 并审计 source=user:mcp_app
        JsonElement localApproval = await CallToolViaHttpExpectSuccessAsync(host.Client, uiSessionId, McpToolCatalog.WORKFLOW_APPROVAL_TOOL_NAME, new
        {
            action = "get",
            runId = localRunId
        });
        Assert.True(localApproval.GetProperty("waitingApproval").GetBoolean());
        Assert.Equal("user:mcp_app", localApproval.GetProperty("auditSource").GetString());
        string localNonce = localApproval.GetProperty("approvalNonce").GetString()!;
        Assert.False(string.IsNullOrWhiteSpace(localNonce));

        // 错误 nonce 被拒
        string badNonceErr = await CallToolViaHttpExpectErrorAsync(host.Client, uiSessionId, McpToolCatalog.WORKFLOW_APPROVAL_TOOL_NAME, new
        {
            action = "resolve",
            runId = localRunId,
            approved = true,
            approvalNonce = "wrong-nonce"
        });
        Assert.Contains("NONCE", badNonceErr, StringComparison.OrdinalIgnoreCase);

        // 有效 nonce 审批放行并自动交付完成
        JsonElement localResolved = await CallToolViaHttpExpectSuccessAsync(host.Client, uiSessionId, McpToolCatalog.WORKFLOW_APPROVAL_TOOL_NAME, new
        {
            action = "resolve",
            runId = localRunId,
            approved = true,
            approvalNonce = localNonce,
            note = "UI 审批通过"
        });
        Assert.Equal("Completed", localResolved.GetProperty("run").GetProperty("status").GetString());
        Assert.Contains(logProvider.Messages, m =>
            m.Contains("WorkflowApprovalAudit", StringComparison.Ordinal) &&
            m.Contains("source=user:mcp_app", StringComparison.Ordinal) &&
            m.Contains(localRunId, StringComparison.Ordinal));

        // 3. 验证 task_bound (wft_*) 同样可通过 board_workflow_approval(get/resolve) 完成审批
        BoardRepositoryContext repoCtx = host.Manager.TryGetContext(repo.Id)!;
        TaskItem wfTask = repoCtx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "UI 审批 task_bound 测试",
            WorkflowId = "global:approval-flow",
            PublishImmediately = true
        });
        TaskItem claimed = repoCtx.BoardService.TryClaimNextQueuedTask()!;
        Assert.Equal(wfTask.Id, claimed.Id);

        WorkflowTaskOperationResult dispatched = await repoCtx.WorkflowCoordinator
            .DispatchClaimedWorkflowTaskAsync(claimed, CancellationToken.None);
        Assert.True(dispatched.Succeeded);
        string taskRunId = dispatched.Run!.RunId;
        Assert.StartsWith("wft_", taskRunId, StringComparison.Ordinal);

        WorkflowTaskOperationResult taskToApproval = await repoCtx.WorkflowCoordinator.AdvanceFromAgentAsync(
            taskRunId,
            new WorkflowAdvanceRequest
            {
                StepToken = dispatched.Run.CurrentStepToken!,
                Summary = "task 草案完成"
            },
            CancellationToken.None);
        Assert.True(taskToApproval.Succeeded);
        Assert.Equal(WorkflowRunStatus.WaitingApproval, taskToApproval.Run!.Status);

        JsonElement taskApproval = await CallToolViaHttpExpectSuccessAsync(host.Client, uiSessionId, McpToolCatalog.WORKFLOW_APPROVAL_TOOL_NAME, new
        {
            action = "get",
            runId = taskRunId
        });
        string taskNonce = taskApproval.GetProperty("approvalNonce").GetString()!;
        Assert.False(string.IsNullOrWhiteSpace(taskNonce));

        JsonElement taskResolved = await CallToolViaHttpExpectSuccessAsync(host.Client, uiSessionId, McpToolCatalog.WORKFLOW_APPROVAL_TOOL_NAME, new
        {
            action = "resolve",
            runId = taskRunId,
            approved = true,
            approvalNonce = taskNonce,
            note = "LGTM task"
        });
        Assert.Equal("Completed", taskResolved.GetProperty("run").GetProperty("status").GetString());
        Assert.Equal(Enum_TaskStatus.Done, repoCtx.BoardService.GetTaskDetail(wfTask.Id)!.Task.Status);

        // 4. 验证经由 board_ui_call 代理通道调用 board_workflow_approval 同样受 SupportsMcpAppUi 强保护
        string deniedUiCallByAi = await CallToolViaHttpExpectErrorAsync(host.Client, aiSessionId, McpToolCatalog.UI_CALL_TOOL_NAME, new
        {
            tool = McpToolCatalog.WORKFLOW_APPROVAL_TOOL_NAME,
            args = new { action = "get", runId = taskRunId }
        });
        Assert.Contains("UI_CAPABILITY_REQUIRED", deniedUiCallByAi, StringComparison.Ordinal);
    }

    // 行为: McpStdioBridge 缓存首包 initialize 原文，8 个并发请求遇 404/SESSION_EXPIRED 时于 startupLock 双检防惊群仅重放 1 次 initialize 并全部无感成功
    [Fact]
    public async Task McpStdioBridge_404SessionExpired_ReplaysInitializeOnceWithoutThunderingHerd()
    {
        string userHome = Path.Combine(_tempRoot, "home-bridge-404");
        McpSessionStore sessionStore = new();
        CapturingLoggerProvider logProvider = new();

        await using TestServerHost host = await StartTestHostAsync(userHome, sessionStore, logProvider);

        McpBridgeSessionState bridgeState = new();
        using SemaphoreSlim startupLock = new(1, 1);

        // 1. 首包 initialize（声明 MCP App UI 能力）经 Bridge 发送并缓存原文与初始 Mcp-Session-Id
        string initReq = BuildInitializeJson(supportsMcpAppUi: true, clientName: "bridge-host");
        string? initResp = await McpStdioBridge.ForwardWithAutoRecoverAsync(
            host.Client,
            startupLock,
            bridgeState,
            host.BaseUrl,
            initReq,
            autoStartServer: false,
            autoStartRepoPath: null,
            userHomePath: userHome,
            markHandshakeDone: () => { },
            resetHandshake: () => { },
            CancellationToken.None);

        Assert.NotNull(initResp);
        string firstSessionId = bridgeState.CurrentSessionId!;
        Assert.False(string.IsNullOrWhiteSpace(firstSessionId));
        Assert.Equal(initReq, bridgeState.CachedInitializeRequestJson);

        // 2. 模拟服务端热更新重启：清空内存会话表，旧 firstSessionId 失效
        sessionStore.Clear();

        // 3. 8 个并发请求同时发出，全部携带已失效的 firstSessionId -> 服务端返回 404/SESSION_EXPIRED
        Task<string?>[] concurrentCalls = Enumerable.Range(1, 8)
            .Select(i => McpStdioBridge.ForwardWithAutoRecoverAsync(
                host.Client,
                startupLock,
                bridgeState,
                host.BaseUrl,
                JsonSerializer.Serialize(new { jsonrpc = "2.0", id = 100 + i, method = "tools/list", @params = new { } }),
                autoStartServer: false,
                autoStartRepoPath: null,
                userHomePath: userHome,
                markHandshakeDone: () => { },
                resetHandshake: () => { },
                CancellationToken.None))
            .ToArray();

        string?[] responses = await Task.WhenAll(concurrentCalls);

        // 防惊群断言：8 个并发请求全部成功恢复，且仅重放了 1 次缓存的 initialize！
        Assert.Equal(1, bridgeState.ReplayCount);
        Assert.NotEqual(firstSessionId, bridgeState.CurrentSessionId);
        Assert.False(string.IsNullOrWhiteSpace(bridgeState.CurrentSessionId));

        foreach (string? resp in responses)
        {
            Assert.NotNull(resp);
            using JsonDocument doc = JsonDocument.Parse(resp!);
            Assert.True(doc.RootElement.TryGetProperty("result", out JsonElement result));
            List<string> tools = result.GetProperty("tools")
                .EnumerateArray()
                .Select(t => t.GetProperty("name").GetString()!)
                .ToList();
            // 验证静默重放原 initialize 后仍保留了 SupportsMcpAppUi==true 能力！
            Assert.Contains(McpToolCatalog.WORKFLOW_APPROVAL_TOOL_NAME, tools);
        }
    }

    // 行为: McpStdioBridge 在遭遇 HttpRequestException 断连恢复时，也应于 startupLock 双检静默重放缓存的 initialize 原文并成功重发业务请求
    [Fact]
    public async Task McpStdioBridge_DisconnectRecovery_ReplaysCachedInitialize()
    {
        int failOnce = 1;
        int initCount = 0;
        int sessionSeq = 0;
        string? latestSession = null;
        string? observedRetrySession = null;

        using HttpClient stubHttp = new(new DelegateHttpHandler((req, _) =>
        {
            string body = req.Content is null ? string.Empty : req.Content.ReadAsStringAsync().GetAwaiter().GetResult();
            using JsonDocument doc = JsonDocument.Parse(body);
            string method = doc.RootElement.GetProperty("method").GetString()!;

            if (method == "initialize")
            {
                Interlocked.Increment(ref initCount);
                latestSession = $"mcp_rebuilt_{Interlocked.Increment(ref sessionSeq)}";
                HttpResponseMessage ok = new(HttpStatusCode.OK)
                {
                    Content = new StringContent("""{"jsonrpc":"2.0","id":1,"result":{"protocolVersion":"2025-03-26"}}""", Encoding.UTF8, "application/json")
                };
                ok.Headers.TryAddWithoutValidation(McpSessionStore.SESSION_HEADER_NAME, latestSession);
                return Task.FromResult(ok);
            }

            if (Interlocked.Exchange(ref failOnce, 0) == 1)
            {
                throw new HttpRequestException("Simulated server restart disconnect");
            }

            req.Headers.TryGetValues(McpSessionStore.SESSION_HEADER_NAME, out IEnumerable<string>? hdrs);
            observedRetrySession = hdrs?.FirstOrDefault();
            return Task.FromResult(new HttpResponseMessage(HttpStatusCode.OK)
            {
                Content = new StringContent("""{"jsonrpc":"2.0","id":2,"result":{"ok":true}}""", Encoding.UTF8, "application/json")
            });
        }));

        McpBridgeSessionState state = new();
        using SemaphoreSlim startupLock = new(1, 1);

        // 先走首包 initialize
        await McpStdioBridge.ForwardWithAutoRecoverAsync(
            stubHttp,
            startupLock,
            state,
            "http://127.0.0.1:19999",
            BuildInitializeJson(supportsMcpAppUi: true),
            autoStartServer: false,
            autoStartRepoPath: null,
            userHomePath: null,
            markHandshakeDone: () => { },
            resetHandshake: () => { },
            CancellationToken.None);

        Assert.Equal("mcp_rebuilt_1", state.CurrentSessionId);

        // 发起业务请求触发首轮断连 -> 静默重放 initialize 拿到 mcp_rebuilt_2 -> 成功重试原请求
        string? bizResp = await McpStdioBridge.ForwardWithAutoRecoverAsync(
            stubHttp,
            startupLock,
            state,
            "http://127.0.0.1:19999",
            """{"jsonrpc":"2.0","id":2,"method":"ping","params":{}}""",
            autoStartServer: false,
            autoStartRepoPath: null,
            userHomePath: null,
            markHandshakeDone: () => { },
            resetHandshake: () => { },
            CancellationToken.None);

        Assert.NotNull(bizResp);
        Assert.Contains("\"ok\":true", bizResp, StringComparison.Ordinal);
        Assert.Equal(2, initCount);
        Assert.Equal(1, state.ReplayCount);
        Assert.Equal("mcp_rebuilt_2", state.CurrentSessionId);
        Assert.Equal("mcp_rebuilt_2", observedRetrySession);
    }

    // 行为: BoardSnapshotPayloadBuilder 与 open_agent_board 严禁含 approvalNonce，open_agent_board 的 content[0].text 收敛为精简摘要，nonce 仅经 HTTP GET /api/workflows/runs/{runId} 与 board_workflow_approval(get) 下发并审计
    [Fact]
    public async Task SnapshotAndOpenAgentBoard_ExcludeApprovalNonce_AndConvergeSummaryText()
    {
        string userHome = Path.Combine(_tempRoot, "home-snapshot");
        string repoRoot = CreateTempDirectoryRepo("repo-snap");
        CapturingLoggerProvider logProvider = new();
        McpSessionStore sessionStore = new();

        await using TestServerHost host = await StartTestHostAsync(userHome, sessionStore, logProvider);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(repoRoot, name: "SnapRepo", activate: true, vcsKind: Enum_VcsKind.Directory);
        BoardRepositoryContext repoCtx = host.Manager.TryGetContext(repo.Id)!;

        WorkflowSaveResult saved = host.Manager.SessionLocalWorkflowService
            .CreateLibraryStore(repoRoot)
            .Save("approval-flow", ApprovalWorkflowYaml, WorkflowSaveScope.Global);
        Assert.True(saved.Succeeded);

        // 创建并推进一个 task_bound 工单至 WaitingApproval
        TaskItem wfTask = repoCtx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "检查快照脱敏",
            Description = "包含较长描述用于验证 open_agent_board 文本摘要收敛" + new string('X', 800),
            WorkflowId = "global:approval-flow",
            PublishImmediately = true
        });
        TaskItem claimed = repoCtx.BoardService.TryClaimNextQueuedTask()!;
        WorkflowTaskOperationResult dispatched = await repoCtx.WorkflowCoordinator.DispatchClaimedWorkflowTaskAsync(claimed, CancellationToken.None);
        WorkflowTaskOperationResult waiting = await repoCtx.WorkflowCoordinator.AdvanceFromAgentAsync(
            dispatched.Run!.RunId,
            new WorkflowAdvanceRequest { StepToken = dispatched.Run.CurrentStepToken!, Summary = "完成起草" },
            CancellationToken.None);
        Assert.Equal(WorkflowRunStatus.WaitingApproval, waiting.Run!.Status);

        string taskRunId = waiting.Run.RunId;
        WorkflowPendingApprovalSnapshot realPending = repoCtx.WorkflowCoordinator.GetPendingApproval(taskRunId)!;
        string realNonce = realPending.ApprovalNonce;
        Assert.False(string.IsNullOrWhiteSpace(realNonce));

        // 1. BoardSnapshotPayloadBuilder.Build() 绝不含 approvalNonce
        string builderRaw = JsonSerializer.Serialize(repoCtx.SnapshotPayloadBuilder.Build(null), WebJsonOptions);
        Assert.DoesNotContain("approvalNonce", builderRaw, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain(realNonce, builderRaw, StringComparison.Ordinal);

        // 2. MultiRepoMcpDispatcher.open_agent_board: content[0].text 收敛为精简摘要，且整包严禁含 approvalNonce
        using HttpResponseMessage initResp = await PostMcpAsync(host.Client, BuildInitializeJson(supportsMcpAppUi: false));
        string aiSessionId = Assert.Single(initResp.Headers.GetValues(McpSessionStore.SESSION_HEADER_NAME));
        using HttpResponseMessage openResp = await PostMcpAsync(
            host.Client,
            JsonSerializer.Serialize(new
            {
                jsonrpc = "2.0",
                id = 10,
                method = "tools/call",
                @params = new { name = "open_agent_board", arguments = new { } }
            }),
            aiSessionId);
        string openRespBody = await openResp.Content.ReadAsStringAsync();
        Assert.DoesNotContain("approvalNonce", openRespBody, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain(realNonce, openRespBody, StringComparison.Ordinal);

        using (JsonDocument openDoc = JsonDocument.Parse(openRespBody))
        {
            JsonElement result = openDoc.RootElement.GetProperty("result");
            string summaryText = result.GetProperty("content")[0].GetProperty("text").GetString()!;
            string structuredRaw = result.GetProperty("structuredContent").GetRawText();

            Assert.Contains("SnapRepo", summaryText, StringComparison.Ordinal);
            Assert.True(Encoding.UTF8.GetByteCount(summaryText) < 400, $"open_agent_board 文本摘要应高度精简，实际为 {Encoding.UTF8.GetByteCount(summaryText)} bytes");
            Assert.True(summaryText.Length < structuredRaw.Length / 2);
            Assert.DoesNotContain("XXXXXXXX", summaryText, StringComparison.Ordinal);
        }

        // 3. HTTP GET /api/workflows/runs/{runId} 下发 approvalNonce 并记录 http_api 来源审计
        string httpDetailRaw = await host.Client.GetStringAsync($"/api/workflows/runs/{taskRunId}");
        using (JsonDocument detailDoc = JsonDocument.Parse(httpDetailRaw))
        {
            Assert.Equal(
                realNonce,
                detailDoc.RootElement.GetProperty("pendingApproval").GetProperty("approvalNonce").GetString());
        }

        Assert.Contains(logProvider.Messages, m =>
            m.Contains("WorkflowApprovalAudit", StringComparison.Ordinal) &&
            m.Contains("source=user:http_api", StringComparison.Ordinal) &&
            m.Contains(taskRunId, StringComparison.Ordinal));
    }

    // 行为: MCP 建单/批量建单/更新/标签/定时任务应支持可空 executionMode(含 Workflow)与 workflowId，retry/requeue 走异步 Coordinator，wft_* 支持跨仓反查
    [Fact]
    public async Task McpHandlers_WorkflowFields_RetryRequeue_AndCrossRepoWftLookup_WorkEndToEnd()
    {
        string userHome = Path.Combine(_tempRoot, "home-handlers");
        string repoARoot = CreateTempDirectoryRepo("repo-a");
        string repoBRoot = CreateTempDirectoryRepo("repo-b");
        CapturingLoggerProvider logProvider = new();
        McpSessionStore sessionStore = new();

        await using TestServerHost host = await StartTestHostAsync(userHome, sessionStore, logProvider);
        BoardRepositorySummary repoA = await host.Manager.AddOrCreateRepositoryAsync(repoARoot, name: "RepoA", activate: true, vcsKind: Enum_VcsKind.Directory);
        BoardRepositorySummary repoB = await host.Manager.AddOrCreateRepositoryAsync(repoBRoot, name: "RepoB", activate: false, vcsKind: Enum_VcsKind.Directory);

        WorkflowSaveResult saved = host.Manager.SessionLocalWorkflowService
            .CreateLibraryStore(repoARoot)
            .Save("approval-flow", ApprovalWorkflowYaml, WorkflowSaveScope.Global);
        Assert.True(saved.Succeeded);

        // 1. 标签 defaultWorkflowId 创建与继承：建单不传 executionMode 时应自动继承 Workflow
        JsonElement tagCreated = await CallToolViaHttpExpectSuccessAsync(host.Client, null, "board_manage_tags", new
        {
            action = "create",
            repoId = repoA.Id,
            name = "WF标准流水线",
            defaultWorkflowId = "global:approval-flow"
        });
        long tagId = tagCreated.GetProperty("id").GetInt64();
        Assert.Equal("global:approval-flow", tagCreated.GetProperty("defaultWorkflowId").GetString());

        JsonElement inheritedTask = await CallToolViaHttpExpectSuccessAsync(host.Client, null, "board_create_task", new
        {
            repoId = repoA.Id,
            title = "标签继承工作流工单",
            tagIds = new[] { tagId },
            publishImmediately = false
        });
        Assert.Equal("Workflow", inheritedTask.GetProperty("executionMode").GetString());
        Assert.Equal("global:approval-flow", inheritedTask.GetProperty("workflowId").GetString());

        // 2. 批量建单支持显式 workflowId & 可空 executionMode
        JsonElement batchCreated = await CallToolViaHttpExpectSuccessAsync(host.Client, null, "board_create_task_batch", new
        {
            repoId = repoA.Id,
            tasks = new object[]
            {
                new
                {
                    tempKey = "t1",
                    title = "批量工作流工单",
                    workflowId = "global:approval-flow",
                    publishImmediately = false
                },
                new
                {
                    tempKey = "t2",
                    title = "普通草稿工单",
                    publishImmediately = false
                }
            }
        });
        long batchWfTaskId = batchCreated.GetProperty("tasks")[0].GetProperty("id").GetInt64();
        long plainTaskId = batchCreated.GetProperty("tasks")[1].GetProperty("id").GetInt64();
        Assert.Equal("Workflow", batchCreated.GetProperty("tasks")[0].GetProperty("executionMode").GetString());
        Assert.Equal("AutoImplement", batchCreated.GetProperty("tasks")[1].GetProperty("executionMode").GetString());

        // 3. 更新工单切换为 Workflow 并再清除 workflowId 切回 AutoImplement
        JsonElement updatedToWf = await CallToolViaHttpExpectSuccessAsync(host.Client, null, "board_update_task", new
        {
            repoId = repoA.Id,
            taskId = plainTaskId,
            executionMode = "Workflow",
            workflowId = "global:approval-flow"
        });
        Assert.Equal("Workflow", updatedToWf.GetProperty("executionMode").GetString());
        Assert.Equal("global:approval-flow", updatedToWf.GetProperty("workflowId").GetString());

        JsonElement clearedWf = await CallToolViaHttpExpectSuccessAsync(host.Client, null, "board_update_task", new
        {
            repoId = repoA.Id,
            taskId = plainTaskId,
            executionMode = "AutoImplement",
            clearWorkflowId = true
        });
        Assert.Equal("AutoImplement", clearedWf.GetProperty("executionMode").GetString());
        Assert.Equal(JsonValueKind.Null, clearedWf.GetProperty("workflowId").ValueKind);

        // 4. 定时任务支持可空 executionMode + workflowId 与 clearWorkflowId
        JsonElement schedCreated = await CallToolViaHttpExpectSuccessAsync(host.Client, null, "board_manage_schedules", new
        {
            action = "create",
            repoId = repoA.Id,
            name = "定时工作流巡检",
            taskTitleTemplate = "巡检 {date}",
            workflowId = "global:approval-flow"
        });
        long schedId = schedCreated.GetProperty("id").GetInt64();
        Assert.Equal("Workflow", schedCreated.GetProperty("executionMode").GetString());
        Assert.Equal("global:approval-flow", schedCreated.GetProperty("workflowId").GetString());

        JsonElement schedUpdated = await CallToolViaHttpExpectSuccessAsync(host.Client, null, "board_manage_schedules", new
        {
            action = "update",
            repoId = repoA.Id,
            scheduleId = schedId,
            executionMode = "PlanOnly",
            clearWorkflowId = true
        });
        Assert.Equal("PlanOnly", schedUpdated.GetProperty("executionMode").GetString());
        Assert.Equal(JsonValueKind.Null, schedUpdated.GetProperty("workflowId").ValueKind);

        // 5. 在 RepoA 启动 task_bound 运行后，将活跃仓库切换至 RepoB，验证不传 repoId 仍可跨仓反查 wft_*！
        BoardRepositoryContext ctxA = host.Manager.TryGetContext(repoA.Id)!;
        ctxA.BoardService.PublishTask(batchWfTaskId);
        TaskItem claimed = ctxA.BoardService.TryClaimNextQueuedTask()!;
        Assert.Equal(batchWfTaskId, claimed.Id);
        WorkflowTaskOperationResult dispatched = await ctxA.WorkflowCoordinator.DispatchClaimedWorkflowTaskAsync(claimed, CancellationToken.None);
        Assert.True(dispatched.Succeeded);
        string wftRunId = dispatched.Run!.RunId;
        string initialToken = dispatched.Run.CurrentStepToken!;

        // 切换全局活跃仓库到 RepoB
        host.Manager.SwitchActiveRepository(repoB.Id);
        Assert.Equal(repoB.Id, host.Manager.GetActiveRepositoryId());

        // 不传 repoId 调用 MCP board_workflow_run(status / current_prompt) -> 自动跨仓反查命中 RepoA！
        JsonElement crossStatus = await CallToolViaHttpExpectSuccessAsync(host.Client, null, "board_workflow_run", new
        {
            action = "status",
            runId = wftRunId
        });
        Assert.Equal(repoA.Id, crossStatus.GetProperty("repoId").GetString());
        Assert.Equal(wftRunId, crossStatus.GetProperty("run").GetProperty("runId").GetString());

        JsonElement crossPrompt = await CallToolViaHttpExpectSuccessAsync(host.Client, null, "board_workflow_run", new
        {
            action = "current_prompt",
            runId = wftRunId
        });
        Assert.Equal("draft", crossPrompt.GetProperty("stepId").GetString());
        Assert.Equal(initialToken, crossPrompt.GetProperty("stepToken").GetString());

        // 5b. 验证不传 repoId 直接跨仓调用 board_workflow_run(advance) 推进 RepoA 的 wft_* 到 WaitingApproval（且绝不泄露 approvalNonce）
        JsonElement crossAdvanced = await CallToolViaHttpExpectSuccessAsync(host.Client, null, "board_workflow_run", new
        {
            action = "advance",
            runId = wftRunId,
            stepToken = initialToken,
            summary = "跨仓推进草案完成"
        });
        Assert.Equal(repoA.Id, crossAdvanced.GetProperty("repoId").GetString());
        Assert.Equal("WaitingApproval", crossAdvanced.GetProperty("run").GetProperty("status").GetString());
        Assert.DoesNotContain("approvalNonce", crossAdvanced.GetRawText(), StringComparison.OrdinalIgnoreCase);

        // 审批驳回后回到 draft（以便继续测试 Running 态下的 requeue 与 retry）
        string crossNonce = ctxA.WorkflowCoordinator.GetPendingApproval(wftRunId)!.ApprovalNonce;
        WorkflowTaskOperationResult rejected = await ctxA.WorkflowCoordinator.ResolveApprovalAsync(
            wftRunId,
            approved: false,
            approvalNonce: crossNonce,
            note: "退回修改以便验证重排",
            cancellationToken: CancellationToken.None);
        Assert.True(rejected.Succeeded);
        string tokenBeforeRequeue = ctxA.WorkflowRunRepository.GetRun(wftRunId)!.CurrentStepToken!;

        // 6. 验证 board_requeue_task 走异步 Coordinator.RequeueTaskAsync（重置回 Queued 并轮换 StepToken）
        JsonElement requeued = await CallToolViaHttpExpectSuccessAsync(host.Client, null, "board_requeue_task", new
        {
            repoId = repoA.Id,
            taskId = batchWfTaskId,
            reason = "测试重排轮换 token"
        });
        Assert.Equal("Queued", requeued.GetProperty("status").GetString());
        string tokenAfterRequeue = ctxA.WorkflowRunRepository.GetRun(wftRunId)!.CurrentStepToken!;
        Assert.NotEqual(tokenBeforeRequeue, tokenAfterRequeue);

        // 7. 标记工作流失败后，验证 board_retry_task 支持 retryMode="RestartWorkflow" 走异步 Coordinator.RetryTaskAsync
        ctxA.BoardService.ExecuteWorkflowTaskTransaction(_ =>
        {
            WorkflowRunRecord run = ctxA.WorkflowRunRepository.GetRun(wftRunId)!;
            run.Status = WorkflowRunStatus.Failed;
            run.LastError = "模拟步骤失败";
            ctxA.WorkflowRunRepository.UpdateRun(run);
        });
        ctxA.BoardService.MarkBlockedOrFailed(batchWfTaskId, "模拟步骤失败", isBlockedReport: false);

        JsonElement retried = await CallToolViaHttpExpectSuccessAsync(host.Client, null, "board_retry_task", new
        {
            repoId = repoA.Id,
            taskId = batchWfTaskId,
            retryMode = "RestartWorkflow"
        });
        Assert.Equal("Queued", retried.GetProperty("status").GetString());
        Assert.Equal("RestartWorkflow", retried.GetProperty("retryMode").GetString());
        Assert.Equal(JsonValueKind.Null, retried.GetProperty("workflowRunId").ValueKind);
    }

    private string CreateTempDirectoryRepo(string folderName)
    {
        string path = Path.Combine(_tempRoot, folderName);
        Directory.CreateDirectory(path);
        File.WriteAllText(Path.Combine(path, "README.md"), "# temp repo\n");
        return path;
    }

    private static string BuildInitializeJson(bool supportsMcpAppUi, string clientName = "test-client")
    {
        object capabilities = supportsMcpAppUi
            ? new
            {
                extensions = new Dictionary<string, object>
                {
                    ["io.modelcontextprotocol/ui"] = new
                    {
                        mimeTypes = new[] { ServerConsts.MCP_APP_MIME_TYPE }
                    }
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
        });
    }

    private static async Task<HttpResponseMessage> PostMcpAsync(HttpClient client, string jsonBody, string? sessionId = null)
    {
        using HttpRequestMessage req = new(HttpMethod.Post, ServerConsts.ROUTE_MCP)
        {
            Content = new StringContent(jsonBody, Encoding.UTF8, "application/json")
        };
        if (!string.IsNullOrWhiteSpace(sessionId))
        {
            req.Headers.TryAddWithoutValidation(McpSessionStore.SESSION_HEADER_NAME, sessionId);
        }

        return await client.SendAsync(req);
    }

    private static async Task<List<string>> ListToolNamesAsync(HttpClient client, string? sessionId)
    {
        using HttpResponseMessage resp = await PostMcpAsync(
            client,
            """{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}""",
            sessionId);
        Assert.Equal(HttpStatusCode.OK, resp.StatusCode);
        using JsonDocument doc = JsonDocument.Parse(await resp.Content.ReadAsStringAsync());
        return doc.RootElement.GetProperty("result").GetProperty("tools")
            .EnumerateArray()
            .Select(t => t.GetProperty("name").GetString()!)
            .ToList();
    }

    private static async Task<JsonElement> CallToolViaHttpExpectSuccessAsync(
        HttpClient client,
        string? sessionId,
        string toolName,
        object arguments)
    {
        string body = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 9,
            method = "tools/call",
            @params = new { name = toolName, arguments }
        }, WebJsonOptions);

        using HttpResponseMessage resp = await PostMcpAsync(client, body, sessionId);
        Assert.Equal(HttpStatusCode.OK, resp.StatusCode);
        using JsonDocument doc = JsonDocument.Parse(await resp.Content.ReadAsStringAsync());
        JsonElement result = doc.RootElement.GetProperty("result");
        Assert.False(result.GetProperty("isError").GetBoolean(), $"工具 {toolName} 预期成功但失败：{result.GetRawText()}");
        return result.GetProperty("structuredContent").Clone();
    }

    private static async Task<string> CallToolViaHttpExpectErrorAsync(
        HttpClient client,
        string? sessionId,
        string toolName,
        object arguments)
    {
        string body = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 9,
            method = "tools/call",
            @params = new { name = toolName, arguments }
        }, WebJsonOptions);

        using HttpResponseMessage resp = await PostMcpAsync(client, body, sessionId);
        Assert.Equal(HttpStatusCode.OK, resp.StatusCode);
        using JsonDocument doc = JsonDocument.Parse(await resp.Content.ReadAsStringAsync());
        JsonElement result = doc.RootElement.GetProperty("result");
        Assert.True(result.GetProperty("isError").GetBoolean(), $"工具 {toolName} 预期失败但成功：{result.GetRawText()}");
        return result.GetProperty("content")[0].GetProperty("text").GetString() ?? string.Empty;
    }

    private static async Task<TestServerHost> StartTestHostAsync(
        string userHome,
        McpSessionStore sessionStore,
        CapturingLoggerProvider logProvider)
    {
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new StubHarnessAdapter(AdapterConsts.ADAPTER_PASEO, true)]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);

        ILoggerFactory loggerFactory = LoggerFactory.Create(b =>
        {
            b.SetMinimumLevel(LogLevel.Information);
            b.AddProvider(logProvider);
        });

        BoardRepositoryManager manager = new(userConfigStore, notifier, registry, new ProcessRunner(), logStore, loggerFactory);
        MultiRepoMcpDispatcher dispatcher = new(
            manager,
            loggerFactory.CreateLogger<MultiRepoMcpDispatcher>(),
            sessionStore: sessionStore);

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Logging.ClearProviders();
        builder.Logging.SetMinimumLevel(LogLevel.Information);
        builder.Logging.AddProvider(logProvider);

        builder.Services.AddSingleton(manager);
        builder.Services.AddSingleton(manager.SessionLocalWorkflowService);
        builder.Services.AddSingleton(dispatcher);

        WebApplication app = builder.Build();
        app.MapMcpEndpoints();
        app.MapWorkflowApi();
        await app.StartAsync();

        string baseUrl = app.Urls.First();
        HttpClient client = new() { BaseAddress = new Uri(baseUrl) };
        return new TestServerHost(app, client, manager, dispatcher, loggerFactory, baseUrl);
    }

    private sealed class TestServerHost : IAsyncDisposable
    {
        public TestServerHost(
            WebApplication app,
            HttpClient client,
            BoardRepositoryManager manager,
            MultiRepoMcpDispatcher dispatcher,
            ILoggerFactory loggerFactory,
            string baseUrl)
        {
            App = app;
            Client = client;
            Manager = manager;
            Dispatcher = dispatcher;
            LoggerFactory = loggerFactory;
            BaseUrl = baseUrl;
        }

        public WebApplication App { get; }
        public HttpClient Client { get; }
        public BoardRepositoryManager Manager { get; }
        public MultiRepoMcpDispatcher Dispatcher { get; }
        public ILoggerFactory LoggerFactory { get; }
        public string BaseUrl { get; }

        public async ValueTask DisposeAsync()
        {
            Client.Dispose();
            await App.StopAsync();
            await App.DisposeAsync();
            await Manager.StopAsync(CancellationToken.None);
            LoggerFactory.Dispose();
        }
    }

    private sealed class CapturingLoggerProvider : ILoggerProvider
    {
        private readonly ConcurrentQueue<string> _messages = new();
        public IReadOnlyCollection<string> Messages => _messages;

        public ILogger CreateLogger(string categoryName) => new CapturingLogger(_messages);
        public void Dispose() { }

        private sealed class CapturingLogger(ConcurrentQueue<string> messages) : ILogger
        {
            public IDisposable? BeginScope<TState>(TState state) where TState : notnull => null;
            public bool IsEnabled(LogLevel logLevel) => true;

            public void Log<TState>(
                LogLevel logLevel,
                EventId eventId,
                TState state,
                Exception? exception,
                Func<TState, Exception?, string> formatter)
            {
                messages.Enqueue(formatter(state, exception));
            }
        }
    }

    private sealed class DelegateHttpHandler(Func<HttpRequestMessage, CancellationToken, Task<HttpResponseMessage>> handler)
        : HttpMessageHandler
    {
        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
            => handler(request, cancellationToken);
    }

    private sealed class StubHarnessAdapter(string name, bool isAvailable) : IHarnessAdapter
    {
        public string Name { get; } = name;
        public bool IsAvailable { get; } = isAvailable;
        public string StatusSummary => IsAvailable ? "就绪" : "未连接";

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = "stub-session-" + Guid.NewGuid().ToString("N")[..6], SessionTitle = request.SessionTitle });

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }
}
