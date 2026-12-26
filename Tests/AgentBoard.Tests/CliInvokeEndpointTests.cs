using System.Net;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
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
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class CliInvokeEndpointTests : IDisposable
{
    private static readonly JsonSerializerOptions WebJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly string _tempRoot;

    public CliInvokeEndpointTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-s1-cli-invoke-{Guid.NewGuid():N}");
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

    // 行为: AgentBoard/POST /api/cli/invoke 严格放行38模型可见工具、全拒13 appOnly工具返回403 CLI_TOOL_FORBIDDEN并附带X-AgentBoard-Boot-Id
    [Fact]
    public async Task CliInvoke_Enforces37ToolWhitelist_RejectsAll13AppOnlyTools_AndReturnsBootIdHeader()
    {
        IReadOnlyList<string> modelVisible = McpToolCatalog.GetModelVisibleToolNames();
        IReadOnlyList<string> orchestrator = McpToolCatalog.GetOrchestratorToolNames();
        IReadOnlyList<string> worker = McpToolCatalog.GetWorkerProfileToolNames();
        List<string> appOnlyTools = McpToolCatalog.GetToolSpecs()
            .Where(s => s.IsAppOnly)
            .Select(s => s.Name)
            .ToList();

        Assert.Equal(39, modelVisible.Count);
        Assert.Equal(29, orchestrator.Count);
        Assert.Equal(13, worker.Count);
        Assert.Equal(12, appOnlyTools.Count);
        Assert.DoesNotContain("board_manage_antigravity", appOnlyTools);

        string userHome = Path.Combine(_tempRoot, "home-whitelist");
        string repoPath = CreateDirectoryRepo("cli-repo-main");
        await using CliTestServerHost host = await StartTestHostAsync(userHome);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoPath,
            name: "CliRepoMain",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);

        // 1) 全部 12 个 appOnly 工具 + board_ui_call + 已下线 board_manage_antigravity + 未知工具均必须被拒绝返回 HTTP 403 CLI_TOOL_FORBIDDEN 且附带 X-AgentBoard-Boot-Id
        foreach (string forbiddenTool in appOnlyTools.Concat([McpToolCatalog.UI_CALL_TOOL_NAME, "board_manage_antigravity", "board_nonexistent_tool"]))
        {
            (HttpResponseMessage resp, JsonElement body) = await PostCliInvokeAsync(
                host.Client,
                new { tool = forbiddenTool, args = new { } });
            using (resp)
            {
                Assert.Equal(HttpStatusCode.Forbidden, resp.StatusCode);
                Assert.Equal(host.UpdateService.BootId, Assert.Single(resp.Headers.GetValues(ProtocolConsts.HEADER_BOOT_ID)));
                Assert.False(body.GetProperty("ok").GetBoolean());
                Assert.Equal(CliErrorCodes.CLI_TOOL_FORBIDDEN, body.GetProperty("error").GetProperty("code").GetString());
            }
        }

        // 2) 全部 38 个模型可见工具都不应触发 CLI_TOOL_FORBIDDEN（白名单全放行）
        foreach (string allowedTool in modelVisible)
        {
            // 对会修改状态或需必填参数的工具传入空参数，仅校验不被白名单拦成 CLI_TOOL_FORBIDDEN；对只读工具同步校验 HTTP 200
            (HttpResponseMessage resp, JsonElement body) = await PostCliInvokeAsync(
                host.Client,
                new { tool = allowedTool, args = new { }, repoId = repo.Id });
            using (resp)
            {
                Assert.Equal(host.UpdateService.BootId, Assert.Single(resp.Headers.GetValues(ProtocolConsts.HEADER_BOOT_ID)));
                if (!body.GetProperty("ok").GetBoolean())
                {
                    string code = body.GetProperty("error").GetProperty("code").GetString()!;
                    Assert.NotEqual(CliErrorCodes.CLI_TOOL_FORBIDDEN, code);
                    Assert.NotEqual(CliErrorCodes.CLI_ROLE_FORBIDDEN, code);
                }
            }
        }

        // 3) 校验成功响应结构 { ok, tool, data, text, meta: { repoId, elapsedMs, bootId } }
        (HttpResponseMessage okResp, JsonElement okBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_list_tasks", args = new { activeOnly = true }, repoId = repo.Id });
        using (okResp)
        {
            Assert.Equal(HttpStatusCode.OK, okResp.StatusCode);
            Assert.True(okBody.GetProperty("ok").GetBoolean());
            Assert.Equal("board_list_tasks", okBody.GetProperty("tool").GetString());
            Assert.Equal(repo.Id, okBody.GetProperty("meta").GetProperty("repoId").GetString());
            Assert.Equal(host.UpdateService.BootId, okBody.GetProperty("meta").GetProperty("bootId").GetString());
            Assert.True(okBody.TryGetProperty("data", out _));
            Assert.False(string.IsNullOrWhiteSpace(okBody.GetProperty("text").GetString()));
        }
    }

    // 行为: AgentBoard/POST /api/cli/invoke 角色门禁只收窄绝不提权（worker限13工具+4治理动作、orchestrator限28工具、双头取最窄）
    [Fact]
    public async Task CliInvoke_RoleGating_EnforcesWorkerAndOrchestratorBoundaries_AndNeverEscalates()
    {
        string userHome = Path.Combine(_tempRoot, "home-roles");
        string repoPath = CreateDirectoryRepo("cli-repo-roles");
        await using CliTestServerHost host = await StartTestHostAsync(userHome);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoPath,
            name: "CliRepoRoles",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);

        BoardRepositoryContext ctx = host.Manager.ResolveRequiredContext(repo.Id);
        TaskItem task = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "角色门禁验证任务",
            PublishImmediately = true
        });

        // 1) worker 放行 board_get_task 与 board_manage_governance(get)
        (HttpResponseMessage workerOkResp, JsonElement workerOkBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_get_task", args = new { taskId = task.Id }, repoId = repo.Id },
            headers: new Dictionary<string, string> { [ProtocolConsts.HEADER_ROLE] = ProtocolConsts.ROLE_WORKER });
        using (workerOkResp)
        {
            Assert.Equal(HttpStatusCode.OK, workerOkResp.StatusCode);
            Assert.True(workerOkBody.GetProperty("ok").GetBoolean());
        }

        (HttpResponseMessage workerGovGetResp, JsonElement workerGovGetBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_manage_governance", args = new { action = "get", taskId = task.Id }, repoId = repo.Id },
            headers: new Dictionary<string, string> { [ProtocolConsts.HEADER_ROLE] = ProtocolConsts.ROLE_WORKER });
        using (workerGovGetResp)
        {
            Assert.Equal(HttpStatusCode.OK, workerGovGetResp.StatusCode);
            Assert.True(workerGovGetBody.GetProperty("ok").GetBoolean());
        }

        // 2) worker 拒绝非 Worker 工具以及非白名单治理动作（approve_expand / reject_expand / run_parent_audit / record_parent_audit / export_report / grant_scale_waiver）
        foreach (string disallowedTool in new[] { "board_create_task", "board_list_tasks", "board_manage_repositories", "board_manage_workflows" })
        {
            (HttpResponseMessage resp, JsonElement body) = await PostCliInvokeAsync(
                host.Client,
                new { tool = disallowedTool, args = new { }, repoId = repo.Id },
                headers: new Dictionary<string, string> { [ProtocolConsts.HEADER_ROLE] = ProtocolConsts.ROLE_WORKER });
            using (resp)
            {
                Assert.Equal(HttpStatusCode.Forbidden, resp.StatusCode);
                Assert.Equal(CliErrorCodes.CLI_ROLE_FORBIDDEN, body.GetProperty("error").GetProperty("code").GetString());
            }
        }

        foreach (string disallowedAction in new[] { "approve_expand", "reject_expand", "run_parent_audit", "record_parent_audit", "export_report", "grant_scale_waiver", "retry_child" })
        {
            (HttpResponseMessage resp, JsonElement body) = await PostCliInvokeAsync(
                host.Client,
                new { tool = "board_manage_governance", args = new { action = disallowedAction, taskId = task.Id }, repoId = repo.Id },
                headers: new Dictionary<string, string> { [ProtocolConsts.HEADER_ROLE] = ProtocolConsts.ROLE_WORKER });
            using (resp)
            {
                Assert.Equal(HttpStatusCode.Forbidden, resp.StatusCode);
                Assert.Equal(CliErrorCodes.CLI_ROLE_FORBIDDEN, body.GetProperty("error").GetProperty("code").GetString());
            }
        }

        // 3) 角色只收窄绝不提权：同时传 Role=orchestrator 与 Tool-Profile=worker 时必须按 worker 拦截
        (HttpResponseMessage narrowResp, JsonElement narrowBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_list_tasks", args = new { }, repoId = repo.Id },
            headers: new Dictionary<string, string>
            {
                [ProtocolConsts.HEADER_ROLE] = ProtocolConsts.ROLE_ORCHESTRATOR,
                [ProtocolConsts.HEADER_TOOL_PROFILE] = ProtocolConsts.ROLE_WORKER
            });
        using (narrowResp)
        {
            Assert.Equal(HttpStatusCode.Forbidden, narrowResp.StatusCode);
            Assert.Equal(CliErrorCodes.CLI_ROLE_FORBIDDEN, narrowBody.GetProperty("error").GetProperty("code").GetString());
        }

        // 4) orchestrator 放行 28 工具（含 board_list_tasks），拒绝纯 Ops 工具（board_manage_repositories / board_manage_adapter）
        (HttpResponseMessage orchOkResp, JsonElement orchOkBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_list_tasks", args = new { }, repoId = repo.Id },
            headers: new Dictionary<string, string> { [ProtocolConsts.HEADER_ROLE] = ProtocolConsts.ROLE_ORCHESTRATOR });
        using (orchOkResp)
        {
            Assert.Equal(HttpStatusCode.OK, orchOkResp.StatusCode);
            Assert.True(orchOkBody.GetProperty("ok").GetBoolean());
        }

        (HttpResponseMessage orchDenyResp, JsonElement orchDenyBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_manage_repositories", args = new { action = "list" } },
            headers: new Dictionary<string, string> { [ProtocolConsts.HEADER_ROLE] = ProtocolConsts.ROLE_ORCHESTRATOR });
        using (orchDenyResp)
        {
            Assert.Equal(HttpStatusCode.Forbidden, orchDenyResp.StatusCode);
            Assert.Equal(CliErrorCodes.CLI_ROLE_FORBIDDEN, orchDenyBody.GetProperty("error").GetProperty("code").GetString());
        }

        // 5) 统一退出码映射校验
        Assert.Equal(CliExitCodes.Success, CliExitCodes.FromHttpStatusAndErrorCode(200));
        Assert.Equal(CliExitCodes.InvalidArguments, CliExitCodes.FromHttpStatusAndErrorCode(400, CliErrorCodes.INVALID_ARGUMENTS));
        Assert.Equal(CliExitCodes.NotFound, CliExitCodes.FromHttpStatusAndErrorCode(404, CliErrorCodes.NOT_FOUND));
        Assert.Equal(CliExitCodes.ConflictOrGovernanceGate, CliExitCodes.FromHttpStatusAndErrorCode(409, CliErrorCodes.UNREGISTERED_WORKSPACE_REPO));
        Assert.Equal(CliExitCodes.Forbidden, CliExitCodes.FromHttpStatusAndErrorCode(403, CliErrorCodes.CLI_ROLE_FORBIDDEN));
        Assert.Equal(CliExitCodes.ServerUnreachable, CliExitCodes.FromHttpStatusAndErrorCode(503));
        Assert.Equal(CliExitCodes.ServerOrUnknownError, CliExitCodes.FromHttpStatusAndErrorCode(500));
    }

    // 行为: AgentBoard/POST /api/cli/invoke 5级路由、RootSession仅反查repoId不隐式绑定taskId、中文cwd Query与agent:cli非人工通道钳制
    [Fact]
    public async Task CliInvoke_FiveLevelRouting_RootSessionGuard_ChineseCwdQuery_AndAgentCliNonHumanGovernance()
    {
        string userHome = Path.Combine(_tempRoot, "home-routing");
        string repoAPath = CreateDirectoryRepo("cli-repo-alpha");
        string chineseRepoPath = CreateDirectoryRepo("中文项目仓库_CLI");
        string unregisteredChinesePath = CreateDirectoryRepo("未登记中文项目_CLI");

        await using CliTestServerHost host = await StartTestHostAsync(userHome);
        BoardRepositorySummary repoA = await host.Manager.AddOrCreateRepositoryAsync(
            repoAPath,
            name: "CliRepoAlpha",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);
        BoardRepositorySummary repoZh = await host.Manager.AddOrCreateRepositoryAsync(
            chineseRepoPath,
            name: "中文项目仓库",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: false);

        BoardRepositoryContext ctxA = host.Manager.ResolveRequiredContext(repoA.Id);
        BoardRepositoryContext ctxZh = host.Manager.ResolveRequiredContext(repoZh.Id);

        TaskItem taskA = ctxA.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "ALPHA_MARKER_TASK",
            AllowedScopes = ["src/**"],
            PublishImmediately = true
        });
        TaskItem taskZh = ctxZh.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "CHINESE_REPO_MARKER_TASK",
            AllowedScopes = ["src/**"],
            PublishImmediately = true
        });
        ctxZh.BoardService.RegisterAssociatedSession(taskZh.Id, "session-zh-1");

        // 1) UTF-8 百分号编码中文 cwd Query 精确命中中文已登记仓库
        string encodedZhCwd = Uri.EscapeDataString(chineseRepoPath);
        (HttpResponseMessage zhCwdResp, JsonElement zhCwdBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_list_tasks", args = new { } },
            querySuffix: $"?cwd={encodedZhCwd}");
        using (zhCwdResp)
        {
            Assert.Equal(HttpStatusCode.OK, zhCwdResp.StatusCode);
            Assert.Equal(repoZh.Id, zhCwdBody.GetProperty("meta").GetProperty("repoId").GetString());
            Assert.Contains("CHINESE_REPO_MARKER_TASK", zhCwdBody.GetProperty("text").GetString()!, StringComparison.Ordinal);
        }

        // 2) 未登记中文项目 cwd 必须拦截返回 HTTP 409 UNREGISTERED_WORKSPACE_REPO，绝不静默落回激活仓 RepoA
        string encodedUnregCwd = Uri.EscapeDataString(unregisteredChinesePath);
        (HttpResponseMessage unregResp, JsonElement unregBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_list_tasks", args = new { } },
            querySuffix: $"?cwd={encodedUnregCwd}");
        using (unregResp)
        {
            Assert.Equal(HttpStatusCode.Conflict, unregResp.StatusCode);
            Assert.Equal(CliErrorCodes.UNREGISTERED_WORKSPACE_REPO, unregBody.GetProperty("error").GetProperty("code").GetString());
        }

        // 3) X-AgentBoard-Session 精确反查 (repoId, boundTaskId)
        (HttpResponseMessage sessResp, JsonElement sessBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_get_task", args = new { } },
            headers: new Dictionary<string, string> { [ProtocolConsts.HEADER_SESSION] = "session-zh-1" });
        using (sessResp)
        {
            Assert.Equal(HttpStatusCode.OK, sessResp.StatusCode);
            Assert.Equal(repoZh.Id, sessBody.GetProperty("meta").GetProperty("repoId").GetString());
            Assert.Equal(taskZh.Id, sessBody.GetProperty("meta").GetProperty("boundTaskId").GetInt64());
        }

        // 4) X-AgentBoard-Root-Session 仅用于反查 repoId，严禁用于隐式绑定 taskId
        (HttpResponseMessage rootListResp, JsonElement rootListBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_list_tasks", args = new { } },
            headers: new Dictionary<string, string> { [ProtocolConsts.HEADER_ROOT_SESSION] = "session-zh-1" });
        using (rootListResp)
        {
            Assert.Equal(HttpStatusCode.OK, rootListResp.StatusCode);
            Assert.Equal(repoZh.Id, rootListBody.GetProperty("meta").GetProperty("repoId").GetString());
            Assert.False(rootListBody.GetProperty("meta").TryGetProperty("boundTaskId", out JsonElement bt) && bt.ValueKind == JsonValueKind.Number);
        }

        (HttpResponseMessage rootTaskResp, JsonElement rootTaskBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_get_task", args = new { } },
            headers: new Dictionary<string, string> { [ProtocolConsts.HEADER_ROOT_SESSION] = "session-zh-1" });
        using (rootTaskResp)
        {
            // 未传 taskId 且仅有 Root-Session 时，不得隐式绑定到 taskZh，必须报错缺少 taskId
            Assert.False(rootTaskBody.GetProperty("ok").GetBoolean());
        }

        // 5) TaskGovernanceService 严格将 agent:cli 归类为非人工通道；通过 /api/cli/invoke 批准扩范围记录 ApprovalSource="agent:cli"
        Assert.False(TaskGovernanceService.IsHumanApprovalSource(ProtocolConsts.CHANNEL_APPROVAL_SOURCE_CLI));
        Assert.False(TaskGovernanceService.IsHumanApprovalSource(ProtocolConsts.CHANNEL_APPROVAL_SOURCE_MCP));
        Assert.True(TaskGovernanceService.IsHumanApprovalSource(ProtocolConsts.CHANNEL_APPROVAL_SOURCE_USER_UI));

        // 5a) 经 CLI 申请无上限测试规模豁免必须被拒绝（非人工通道禁止 allowUnbounded=true）
        (HttpResponseMessage waiverDenyResp, JsonElement waiverDenyBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_manage_governance",
                args = new { action = "grant_scale_waiver", taskId = taskA.Id, reason = "try unbounded", allowUnbounded = true },
                repoId = repoA.Id
            });
        using (waiverDenyResp)
        {
            Assert.False(waiverDenyBody.GetProperty("ok").GetBoolean());
        }

        // 5b) 经 CLI 批准扩范围（带 approvalText）成功落账且 ApprovalSource == "agent:cli"
        (HttpResponseMessage approveResp, JsonElement approveBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_manage_governance",
                args = new
                {
                    action = "approve_expand",
                    taskId = taskA.Id,
                    paths = new[] { "docs/**" },
                    reason = "需要补充文档",
                    approvalText = "用户已在终端确认允许修改 docs/**"
                },
                repoId = repoA.Id
            });
        using (approveResp)
        {
            Assert.Equal(HttpStatusCode.OK, approveResp.StatusCode);
            Assert.True(approveBody.GetProperty("ok").GetBoolean());
            Assert.Equal(
                ProtocolConsts.CHANNEL_APPROVAL_SOURCE_CLI,
                approveBody.GetProperty("data").GetProperty("revision").GetProperty("approvalSource").GetString());
        }

        // 6) 工作流保存冲突经 CLI 返回 HTTP 409 + code=WORKFLOW_CONFLICT + actualSourceSha256
        string sampleWorkflowYaml = """
schemaVersion: 1
id: cli-conflict-wf
name: CLI Conflict WF
kind: workflow
entry: step1
steps:
  - id: step1
    kind: agent
    workspace: read_only
    prompt: "hello"
    next: finish
  - id: finish
    kind: deliver
    mode: complete
    summaryTemplate: "done"
""";
        (HttpResponseMessage firstSaveResp, JsonElement firstSaveBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_manage_workflows",
                args = new { action = "save", scope = "global", workflowId = "cli-conflict-wf", yamlContent = sampleWorkflowYaml }
            });
        using (firstSaveResp)
        {
            Assert.Equal(HttpStatusCode.OK, firstSaveResp.StatusCode);
            Assert.True(firstSaveBody.GetProperty("ok").GetBoolean());
        }

        (HttpResponseMessage conflictSaveResp, JsonElement conflictSaveBody) = await PostCliInvokeAsync(
            host.Client,
            new
            {
                tool = "board_manage_workflows",
                args = new
                {
                    action = "save",
                    scope = "global",
                    workflowId = "cli-conflict-wf",
                    yamlContent = sampleWorkflowYaml,
                    expectedSourceSha256 = "0000000000000000000000000000000000000000000000000000000000000000"
                }
            });
        using (conflictSaveResp)
        {
            Assert.Equal(HttpStatusCode.Conflict, conflictSaveResp.StatusCode);
            Assert.Equal(CliErrorCodes.WORKFLOW_CONFLICT, conflictSaveBody.GetProperty("error").GetProperty("code").GetString());
            string actualSha = conflictSaveBody.GetProperty("error").GetProperty("details").GetProperty("actualSourceSha256").GetString()!;
            Assert.False(string.IsNullOrWhiteSpace(actualSha));
        }
    }

    private string CreateDirectoryRepo(string name)
    {
        string path = Path.Combine(_tempRoot, name);
        Directory.CreateDirectory(path);
        File.WriteAllText(Path.Combine(path, "README.md"), $"# {name}\n");
        return path;
    }

    private static async Task<(HttpResponseMessage Response, JsonElement Body)> PostCliInvokeAsync(
        HttpClient client,
        object payload,
        IDictionary<string, string>? headers = null,
        string querySuffix = "")
    {
        string json = JsonSerializer.Serialize(payload, WebJsonOptions);
        using HttpRequestMessage req = new(HttpMethod.Post, $"{ServerConsts.ROUTE_CLI_INVOKE}{querySuffix}")
        {
            Content = new StringContent(json, Encoding.UTF8, "application/json")
        };
        if (headers is not null)
        {
            foreach (KeyValuePair<string, string> kv in headers)
            {
                req.Headers.TryAddWithoutValidation(kv.Key, kv.Value);
            }
        }

        HttpResponseMessage resp = await client.SendAsync(req);
        string raw = await resp.Content.ReadAsStringAsync();
        using JsonDocument doc = JsonDocument.Parse(raw);
        return (resp, doc.RootElement.Clone());
    }

    // 行为: AgentBoard/服务端角色门禁汇总Query与Header全部候选并取最窄权限且附件与wait端点复用5级多仓路由
    [Fact]
    public async Task CliAndAuxEndpoints_EnforceNarrowestRoleAcrossQueryAndHeader_AndFiveTierRouting()
    {
        string userHome = Path.Combine(_tempRoot, "home-five-tier");
        Directory.CreateDirectory(userHome);
        await using CliTestServerHost host = await StartTestHostAsync(userHome);

        string repoA = Path.Combine(_tempRoot, "repo-five-tier-a");
        string repoB = Path.Combine(_tempRoot, "repo-five-tier-b");
        string unregistered = Path.Combine(_tempRoot, "repo-unregistered");
        Directory.CreateDirectory(repoA);
        Directory.CreateDirectory(repoB);
        Directory.CreateDirectory(Path.Combine(unregistered, ".git"));

        BoardRepositorySummary infoA = await host.Manager.AddOrCreateRepositoryAsync(
            repoA,
            name: "RepoFiveTierA",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);
        BoardRepositorySummary infoB = await host.Manager.AddOrCreateRepositoryAsync(
            repoB,
            name: "RepoFiveTierB",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: false);
        BoardRepositoryContext ctxB = host.Manager.ResolveRequiredContext(infoB.Id);
        TaskItem taskB = ctxB.BoardService.CreateTask(new CreateTaskRequest { Title = "RepoB Task", PublishImmediately = false });

        // 1) Header=worker + Query=?role=ops 必须仍按最窄权限 worker 拦截（不可由 Query 覆写提权）
        using HttpRequestMessage escalateReq = new(HttpMethod.Post, $"{ProtocolConsts.ROUTE_CLI_INVOKE}?role=ops");
        escalateReq.Headers.Add(ProtocolConsts.HEADER_ROLE, ProtocolConsts.ROLE_WORKER);
        escalateReq.Content = new StringContent(
            JsonSerializer.Serialize(new { tool = "board_create_task", args = new { title = "Denied" }, repoId = infoA.Id }),
            Encoding.UTF8,
            "application/json");
        using HttpResponseMessage escalateResp = await host.Client.SendAsync(escalateReq);
        Assert.Equal(HttpStatusCode.Forbidden, escalateResp.StatusCode);
        Assert.Contains(CliErrorCodes.CLI_ROLE_FORBIDDEN, await escalateResp.Content.ReadAsStringAsync(), StringComparison.Ordinal);

        // 2) /api/attachments 按 X-AgentBoard-Cwd 路由到非激活仓 repoB
        using MultipartFormDataContent uploadForm = new();
        uploadForm.Add(new ByteArrayContent("hello-b"u8.ToArray()), "file", "hello.txt");
        uploadForm.Add(new StringContent(taskB.Id.ToString()), "taskId");
        using HttpRequestMessage uploadBReq = new(HttpMethod.Post, ProtocolConsts.ROUTE_ATTACHMENTS) { Content = uploadForm };
        uploadBReq.Headers.Add(ProtocolConsts.HEADER_CWD, repoB);
        using HttpResponseMessage uploadBResp = await host.Client.SendAsync(uploadBReq);
        Assert.Equal(HttpStatusCode.Created, uploadBResp.StatusCode);
        Assert.Single(ctxB.AttachmentService.GetTaskAttachments(taskB.Id));

        // 3) /api/attachments 在未登记项目目录下返回 409 UNREGISTERED_WORKSPACE_REPO（绝不静默上传到激活仓 A）
        using MultipartFormDataContent unregForm = new();
        unregForm.Add(new ByteArrayContent("blocked"u8.ToArray()), "file", "blocked.txt");
        using HttpRequestMessage unregReq = new(HttpMethod.Post, ProtocolConsts.ROUTE_ATTACHMENTS) { Content = unregForm };
        unregReq.Headers.Add(ProtocolConsts.HEADER_CWD, unregistered);
        using HttpResponseMessage unregResp = await host.Client.SendAsync(unregReq);
        Assert.Equal(HttpStatusCode.Conflict, unregResp.StatusCode);
        Assert.Contains(CliErrorCodes.UNREGISTERED_WORKSPACE_REPO, await unregResp.Content.ReadAsStringAsync(), StringComparison.Ordinal);
    }

    private static async Task<CliTestServerHost> StartTestHostAsync(string userHome)
    {
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new StubHarnessAdapter()]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        IProcessRunner processRunner = new ProcessRunner();
        ILoggerFactory loggerFactory = NullLoggerFactory.Instance;

        BoardRepositoryManager manager = new(userConfigStore, notifier, registry, processRunner, logStore, loggerFactory);

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Logging.ClearProviders();
        builder.Services.AddHttpClient();
        builder.Services.AddSingleton(userConfigStore);
        builder.Services.AddSingleton(notifier);
        builder.Services.AddSingleton(processRunner);
        builder.Services.AddSingleton(manager);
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
            defaultMcpMode: McpExposureMode.UiOnly));

        WebApplication app = builder.Build();
        app.MapCliApi();
        app.MapMcpEndpoints();
        app.MapAttachmentApi();
        await app.StartAsync();

        UpdateService updateService = app.Services.GetRequiredService<UpdateService>();
        HttpClient client = new() { BaseAddress = new Uri(app.Urls.First()) };
        return new CliTestServerHost(app, client, manager, updateService);
    }

    private sealed class CliTestServerHost(
        WebApplication app,
        HttpClient client,
        BoardRepositoryManager manager,
        UpdateService updateService) : IAsyncDisposable
    {
        public BoardRepositoryManager Manager => manager;
        public HttpClient Client => client;
        public UpdateService UpdateService => updateService;

        public async ValueTask DisposeAsync()
        {
            client.Dispose();
            await app.StopAsync();
            await app.DisposeAsync();
            await manager.DisposeAsync();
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
