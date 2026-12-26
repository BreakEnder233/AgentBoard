using System.Collections.Concurrent;
using System.Net;
using System.Text;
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
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class EngineeringGuardsPhase2Tests : IDisposable
{
    private readonly string _rootDir;
    private readonly ProcessRunner _runner = new();

    public EngineeringGuardsPhase2Tests()
    {
        _rootDir = Path.Combine(Path.GetTempPath(), $"ab-eng-guards-2-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_rootDir);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_rootDir))
            {
                foreach (string file in Directory.EnumerateFiles(_rootDir, "*", SearchOption.AllDirectories))
                {
                    try
                    {
                        FileAttributes attrs = File.GetAttributes(file);
                        if ((attrs & FileAttributes.ReadOnly) != 0)
                        {
                            File.SetAttributes(file, attrs & ~FileAttributes.ReadOnly);
                        }
                    }
                    catch { }
                }

                Directory.Delete(_rootDir, recursive: true);
            }
        }
        catch { }
    }

    // 行为: AgentBoard/5大内置Harness统一full-access(SupportsReadOnlyLaunchMode=false)、Paseo工作区与label/URL、McpStdioBridge X-AgentBoard-Task 头与 McpHttpEndpoints Query/Header 解析全对齐
    [Fact]
    public async Task AllFiveHarnesses_ReadOnlyCapabilityMatrix_AndTaskIdTransportBinding()
    {
        // 1) SupportsReadOnlyLaunchMode 能力矩阵：全 5 大内置 Harness 统一走 full-access + 提示词约束 + 服务端树指纹强校验
        Assert.False(HarnessPromptProfile.Paseo.SupportsReadOnlyLaunchMode);
        Assert.False(HarnessPromptProfile.ClaudeCode.SupportsReadOnlyLaunchMode);
        Assert.False(HarnessPromptProfile.Codex.SupportsReadOnlyLaunchMode);
        Assert.False(HarnessPromptProfile.Antigravity.SupportsReadOnlyLaunchMode);
        Assert.False(HarnessPromptProfile.RemoteBridge.SupportsReadOnlyLaunchMode);
        Assert.False(HarnessPromptProfile.Generic.SupportsReadOnlyLaunchMode);

        Assert.False(new HarnessCapabilities { PromptProfile = HarnessPromptProfile.Paseo }.SupportsReadOnlyLaunchMode);
        Assert.False(new HarnessCapabilities { PromptProfile = HarnessPromptProfile.ClaudeCode }.SupportsReadOnlyLaunchMode);
        Assert.False(new HarnessCapabilities { PromptProfile = HarnessPromptProfile.Codex }.SupportsReadOnlyLaunchMode);
        Assert.False(new HarnessCapabilities { PromptProfile = HarnessPromptProfile.Antigravity }.SupportsReadOnlyLaunchMode);
        Assert.False(new HarnessCapabilities { PromptProfile = HarnessPromptProfile.RemoteBridge }.SupportsReadOnlyLaunchMode);
        Assert.False(HarnessCapabilities.CreateDefault("custom").SupportsReadOnlyLaunchMode);

        // 2) PaseoHarnessAdapter 附加 --label agentboard_task=<id> 与 tag=task-<id>，使用 --mode full-access + --workspace + [只读审查模式]
        string repoRoot = Path.Combine(_rootDir, "paseo-task-bind");
        Directory.CreateDirectory(repoRoot);
        RecordingPaseoRunner paseoRunner = new();
        PaseoHarnessAdapter paseo = new(paseoRunner, repoRoot);
        Assert.False(paseo.Capabilities.SupportsReadOnlyLaunchMode);
        await paseo.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 77, Title = "Plan", Model = "flash" },
            SessionTitle = "[#77][Plan]",
            Prompt = "plan only",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            RepositoryRoot = repoRoot,
            RepositoryId = "repo-77",
            ReadOnlyMode = true,
            Tags = [AdapterConsts.TAG_AGENT_BOARD, "task-77", AdapterConsts.TAG_PLAN_ONLY]
        }, CancellationToken.None);
        IReadOnlyList<string> runArgs = Assert.Single(paseoRunner.Invocations, inv => inv.Count > 0 && inv[0] == "run");
        Assert.Contains($"{AdapterConsts.PASEO_TASK_LABEL_KEY}=77", runArgs);
        Assert.Contains("tag=task-77", runArgs);
        Assert.Contains("--workspace", runArgs);
        Assert.Contains("wks_ro_77", runArgs);
        int modeIdx = runArgs.ToList().IndexOf("--mode");
        Assert.True(modeIdx >= 0 && runArgs[modeIdx + 1] == AdapterConsts.PASEO_DEFAULT_MODE);
        Assert.DoesNotContain(AdapterConsts.PASEO_READ_ONLY_MODE, runArgs);
        Assert.Contains("read_only=true", runArgs);
        Assert.Contains("[只读审查模式]", runArgs[^1]);

        // 3) McpHttpEndpoints 解析 ?taskId= 与 X-AgentBoard-Task（非法 query 自动回退合法 header）
        DefaultHttpContext ctxQuery = new();
        ctxQuery.Request.QueryString = new QueryString("?repoId=repo-a&taskId=42&sessionId=sess-1");
        McpRequestContext parsedQuery = McpHttpEndpoints.ExtractRequestContext(ctxQuery.Request);
        Assert.Equal("repo-a", parsedQuery.RepoId);
        Assert.Equal(42L, parsedQuery.TaskId);
        Assert.Equal("sess-1", parsedQuery.AdapterSessionId);

        DefaultHttpContext ctxFallback = new();
        ctxFallback.Request.QueryString = new QueryString("?taskId=not-a-number");
        ctxFallback.Request.Headers[McpSessionStore.TASK_HEADER_NAME] = "99";
        McpRequestContext parsedFallback = McpHttpEndpoints.ExtractRequestContext(ctxFallback.Request);
        Assert.Equal(99L, parsedFallback.TaskId);

        DefaultHttpContext ctxNegative = new();
        ctxNegative.Request.Headers[McpSessionStore.TASK_HEADER_NAME] = "-5";
        Assert.Null(McpHttpEndpoints.ExtractRequestContext(ctxNegative.Request).TaskId);

        // 4) McpStdioBridge 自动转发 X-AgentBoard-Task 请求头（Claude Code / Codex）
        ConcurrentQueue<CapturedHeaders> captured = new();
        using HttpClient http = new(new CapturingMcpHandler(captured));
        McpBridgeSessionState bridgeState = new()
        {
            ExplicitRepoIdOverride = "repo-cli",
            ExplicitTaskIdOverride = "88",
            ExplicitToolProfileOverride = AdapterConsts.TOOL_PROFILE_WORKER,
            FallbackCwdOverride = repoRoot
        };
        Assert.Equal(88L, bridgeState.GetEffectiveTaskId());

        await using InteractiveStdioPair stdio = new();
        using SemaphoreSlim stdoutLock = new(1, 1);
        using SemaphoreSlim startupLock = new(1, 1);
        Task loop = McpStdioBridge.RunStreamLoopAsync(
            stdio.ServerIn,
            stdio.ServerOut,
            http,
            stdoutLock,
            startupLock,
            bridgeState,
            "http://127.0.0.1:18490",
            autoStartServer: false,
            autoStartRepoPath: null,
            userHomePath: null,
            isHandshakeDone: () => true,
            markHandshakeDone: () => { },
            resetHandshake: () => { },
            CancellationToken.None);

        await stdio.ClientWriteLineAsync("""{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{}}}""");
        string? reply = await stdio.ClientReadLineAsync(TimeSpan.FromSeconds(5));
        Assert.NotNull(reply);
        stdio.CompleteInput();
        await loop.WaitAsync(TimeSpan.FromSeconds(5));

        Assert.True(captured.TryDequeue(out CapturedHeaders? hdrs));
        Assert.Equal("repo-cli", hdrs!.Repo);
        Assert.Equal("88", hdrs.Task);
        Assert.Equal(AdapterConsts.TOOL_PROFILE_WORKER, hdrs.ToolProfile);
    }

    // 行为: AgentBoard/会话级taskId自动绑定优先级（显式参数 > Header/Query/Session > sessionId反查 > 唯一活跃隔离cwd反查）、主目录防误绑与全13个单工单工具缺省绑定
    [Fact]
    public async Task SessionTaskIdAutoBinding_PriorityMatrix_AntiMisbind_AndAllSingleTaskTools()
    {
        string userHome = Path.Combine(_rootDir, "user-home-bind");
        string repoDir = Path.Combine(_rootDir, "repo-bind");
        Directory.CreateDirectory(Path.Combine(repoDir, "Docs"));
        Directory.CreateDirectory(Path.Combine(repoDir, "Src"));
        File.WriteAllText(Path.Combine(repoDir, "Docs", "readme.md"), "v0\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "Src", "app.cs"), "// v0\n", Encoding.UTF8);
        File.WriteAllText(
            Path.Combine(repoDir, ".agentboard.json"),
            JsonSerializer.Serialize(new
            {
                RepositoryName = "BindRepo",
                VcsKind = "Directory",
                WorkspaceIsolationMode = "Isolated",
                ReviewPolicy = "Agent",
                RequireTestBeforeSubmit = true,
                EnableAsyncSubmitVerification = false,
                VerifyCommands = new[] { "echo ok" }
            }),
            Encoding.UTF8);

        (BoardRepositoryManager manager, MultiRepoMcpDispatcher dispatcher) = CreateManagerAndDispatcher(userHome);
        manager.InitializeFromStartup(repoDir);
        BoardRepositoryContext ctx = manager.GetActiveContext()!;

        // 准备两个非终态工单（一个用于主流程，一个用于消息收发与隔离目录对比）
        TaskItem t1 = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "主绑定工单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AutoMerge = false,
            AllowedScopes = ["Docs/**"],
            PublishImmediately = true
        });
        TaskItem claimed1 = ctx.BoardService.TryClaimNextQueuedTask(x => x.Id == t1.Id)!;
        ctx.BoardService.BindExecutionContext(claimed1.Id, "sess-t1", claimed1.Title, null, null);

        TaskItem t2 = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "隔离目录工单",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AutoMerge = false,
            AllowedScopes = ["Docs/**"],
            PublishImmediately = true
        });
        TaskItem claimed2 = ctx.BoardService.TryClaimNextQueuedTask(x => x.Id == t2.Id)!;
        VcsWorkspaceLease lease2 = await ctx.VcsProvider.IsolateAsync(claimed2, CancellationToken.None);
        ctx.BoardService.BindExecutionContext(claimed2.Id, "sess-t2", claimed2.Title, lease2.BranchName, lease2.WorkspacePath);
        ctx.BoardService.BindWorktreeLocation(claimed2.Id, lease2.BranchName, lease2.WorkspacePath, lease2.BaselineId);

        // 1) TryResolveTaskIdBySessionOrWorkspace 精准与防误绑校验
        Assert.Equal(claimed1.Id, ctx.TryResolveTaskIdBySessionOrWorkspace("sess-t1", null));
        Assert.Equal(claimed2.Id, ctx.TryResolveTaskIdBySessionOrWorkspace("sess-t2", null));
        // 独立隔离目录及子目录命中唯一活跃工单 t2
        Assert.Equal(claimed2.Id, ctx.TryResolveTaskIdBySessionOrWorkspace(null, lease2.WorkspacePath));
        Assert.Equal(claimed2.Id, ctx.TryResolveTaskIdBySessionOrWorkspace(null, Path.Combine(lease2.WorkspacePath, "Docs")));
        // 非 InPlaceBackup 模式下主目录 RepositoryRoot 严禁误绑
        Assert.Null(ctx.TryResolveTaskIdBySessionOrWorkspace(null, repoDir));
        Assert.Null(ctx.TryResolveTaskIdBySessionOrWorkspace(null, Path.Combine(repoDir, "Docs")));
        Assert.Equal(claimed2.Id, manager.TryResolveTaskIdBySessionOrWorkspace(null, lease2.WorkspacePath));
        Assert.Null(manager.TryResolveTaskIdBySessionOrWorkspace(null, repoDir));

        // 2) 未绑定会话缺省调用单工单工具应明确报错
        (bool unboundErr, string unboundText) = await CallToolAsync(dispatcher, null, new McpRequestContext(RepoId: ctx.RepoId), "board_get_task", new { });
        Assert.True(unboundErr);
        Assert.Contains("缺少必填整数参数：taskId", unboundText);

        // 3) 初始化会话绑定 DefaultTaskId = t1，验证优先级：args > request header > session.DefaultTaskId
        McpJsonRpcHttpResult initRes = await dispatcher.HandleHttpJsonRpcAsync(
            """{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{}}}""",
            sessionIdHeader: null,
            new McpRequestContext(RepoId: ctx.RepoId, TaskId: claimed1.Id),
            CancellationToken.None);
        string mcpSid = initRes.SessionId!;

        // 3a) session.DefaultTaskId 命中 t1
        (bool err1, string txt1) = await CallToolAsync(dispatcher, mcpSid, null, "board_get_task", new { });
        Assert.False(err1, txt1);
        using (JsonDocument doc = JsonDocument.Parse(txt1))
        {
            Assert.Equal(claimed1.Id, doc.RootElement.GetProperty("detail").GetProperty("task").GetProperty("id").GetInt64());
        }

        // 3b) 单次请求头 X-AgentBoard-Task (RequestContext.TaskId) 覆盖 session.DefaultTaskId -> 命中 t2
        (bool err2, string txt2) = await CallToolAsync(dispatcher, mcpSid, new McpRequestContext(TaskId: claimed2.Id), "board_get_task", new { });
        Assert.False(err2, txt2);
        using (JsonDocument doc = JsonDocument.Parse(txt2))
        {
            Assert.Equal(claimed2.Id, doc.RootElement.GetProperty("detail").GetProperty("task").GetProperty("id").GetInt64());
        }

        // 3c) 显式参数 taskId 覆盖一切（高于请求头与会话绑定）-> 命中 t1
        (bool err3, string txt3) = await CallToolAsync(dispatcher, mcpSid, new McpRequestContext(TaskId: claimed2.Id), "board_get_task", new { taskId = claimed1.Id });
        Assert.False(err3, txt3);
        using (JsonDocument doc = JsonDocument.Parse(txt3))
        {
            Assert.Equal(claimed1.Id, doc.RootElement.GetProperty("detail").GetProperty("task").GetProperty("id").GetInt64());
        }

        // 4) Antigravity / DeepSeek 路径：无 TaskId 头，仅凭 sessionId 或隔离 cwd 反查
        (bool errBySession, string txtBySession) = await CallToolAsync(dispatcher, null, new McpRequestContext(AdapterSessionId: "sess-t1"), "board_get_progress", new { });
        Assert.False(errBySession, txtBySession);
        Assert.Contains($"\"taskId\":{claimed1.Id}", txtBySession);

        (bool errByCwd, string txtByCwd) = await CallToolAsync(dispatcher, null, new McpRequestContext(ClientCwd: lease2.WorkspacePath), "board_get_task", new { });
        Assert.False(errByCwd, txtByCwd);
        using (JsonDocument doc = JsonDocument.Parse(txtByCwd))
        {
            Assert.Equal(claimed2.Id, doc.RootElement.GetProperty("detail").GetProperty("task").GetProperty("id").GetInt64());
        }

        // 5) 依次覆盖全部 13 个单工单工具缺省 taskId/callerTaskId/fromTaskId
        // 5.1 board_manage_attachments (write_text + read_text + list)
        (bool attW, string attWTxt) = await CallToolAsync(dispatcher, mcpSid, null, "board_manage_attachments", new
        {
            action = "write_text",
            relativePath = "notes.md",
            content = "hello bound task"
        });
        Assert.False(attW, attWTxt);
        (bool attR, string attRTxt) = await CallToolAsync(dispatcher, mcpSid, null, "board_manage_attachments", new
        {
            action = "read_text",
            relativePath = "notes.md"
        });
        Assert.False(attR, attRTxt);
        Assert.Contains("hello bound task", attRTxt);
        (bool attL, string attLTxt) = await CallToolAsync(dispatcher, mcpSid, null, "board_manage_attachments", new { action = "list" });
        Assert.False(attL, attLTxt);

        // 5.2 board_send_message (缺省 fromTaskId 自动填入 t1) + board_list_messages (绑定 t2 自动查收)
        (bool sendErr, string sendTxt) = await CallToolAsync(dispatcher, mcpSid, null, "board_send_message", new
        {
            targetTaskId = claimed2.Id,
            content = "ping from bound t1"
        });
        Assert.False(sendErr, sendTxt);
        using (JsonDocument doc = JsonDocument.Parse(sendTxt))
        {
            Assert.Equal(claimed1.Id, doc.RootElement.GetProperty("message").GetProperty("fromTaskId").GetInt64());
        }

        (bool listMsgErr, string listMsgTxt) = await CallToolAsync(dispatcher, null, new McpRequestContext(RepoId: ctx.RepoId, TaskId: claimed2.Id), "board_list_messages", new { unreadOnly = true });
        Assert.False(listMsgErr, listMsgTxt);
        Assert.Contains("ping from bound t1", listMsgTxt);

        // 5.3 board_manage_governance (get)
        (bool govErr, string govTxt) = await CallToolAsync(dispatcher, mcpSid, null, "board_manage_governance", new { action = "get" });
        Assert.False(govErr, govTxt);

        // 5.4 board_submit_plan + board_start_implementation
        (bool planErr, string planTxt) = await CallToolAsync(dispatcher, mcpSid, null, "board_submit_plan", new
        {
            summary = "Plan summary for bound t1",
            proposedScopes = new[] { "Docs/**" }
        });
        Assert.False(planErr, planTxt);
        (bool startErr, string startTxt) = await CallToolAsync(dispatcher, mcpSid, null, "board_start_implementation", new { });
        Assert.False(startErr, startTxt);

        // 5.5 board_wait_tasks (缺省 callerTaskId 自动填入 t1)
        (bool waitErr, string waitTxt) = await CallToolAsync(dispatcher, mcpSid, null, "board_wait_tasks", new
        {
            targetTaskIds = new[] { claimed2.Id },
            reason = "等待 t2"
        });
        Assert.False(waitErr, waitTxt);
        Assert.Equal(Enum_TaskStatus.Waiting, ctx.BoardService.GetTask(claimed1.Id)!.Status);

        // 5.6 board_report_blocked (缺省 taskId 自动填入 t1)
        (bool blkErr, string blkTxt) = await CallToolAsync(dispatcher, mcpSid, null, "board_report_blocked", new { reason = "测试阻塞绑定" });
        Assert.False(blkErr, blkTxt);
        TaskItem blockedTask = ctx.BoardService.GetTask(claimed1.Id)!;
        Assert.Equal(Enum_TaskStatus.Failed, blockedTask.Status);
        Assert.Contains("测试阻塞绑定", blockedTask.LastError);

        // 5.7 board_run_tests + board_submit_for_merge (对 t2 仅改文档，自动短路并放行交付)
        File.WriteAllText(Path.Combine(lease2.WorkspacePath, "Docs", "readme.md"), "v1-doc\n", Encoding.UTF8);
        (bool runTestErr, string runTestTxt) = await CallToolAsync(dispatcher, null, new McpRequestContext(RepoId: ctx.RepoId, TaskId: claimed2.Id), "board_run_tests", new { });
        Assert.False(runTestErr, runTestTxt);
        using (JsonDocument doc = JsonDocument.Parse(runTestTxt))
        {
            Assert.True(doc.RootElement.GetProperty("skipped").GetBoolean());
            Assert.Equal("docs-only", doc.RootElement.GetProperty("reason").GetString());
        }

        (bool submitErr, string submitTxt) = await CallToolAsync(dispatcher, null, new McpRequestContext(RepoId: ctx.RepoId, TaskId: claimed2.Id), "board_submit_for_merge", new
        {
            summary = "文档更新交付",
            acknowledgeMessages = true,
            selfReviewSummary = "自检通过"
        });
        Assert.False(submitErr, submitTxt);

        // 5.8 board_complete_task (新开独立工单 t3 绑定后缺省 taskId 完结)
        TaskItem t3 = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "直接完结工单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AutoMerge = false,
            PublishImmediately = true
        });
        TaskItem claimed3 = ctx.BoardService.TryClaimNextQueuedTask(x => x.Id == t3.Id)!;
        (bool compErr, string compTxt) = await CallToolAsync(dispatcher, null, new McpRequestContext(RepoId: ctx.RepoId, TaskId: claimed3.Id), "board_complete_task", new { summary = "完成" });
        Assert.False(compErr, compTxt);
        Assert.Equal(Enum_TaskStatus.Done, ctx.BoardService.GetTask(claimed3.Id)!.Status);

        // 6) InPlaceBackup 模式主目录绑定安全边界：单活跃非终态工单可绑，多活跃工单防串单拒绝绑定
        string inPlaceRepo = Path.Combine(_rootDir, "repo-inplace-bind");
        Directory.CreateDirectory(inPlaceRepo);
        File.WriteAllText(Path.Combine(inPlaceRepo, "a.md"), "v0\n", Encoding.UTF8);
        File.WriteAllText(
            Path.Combine(inPlaceRepo, ".agentboard.json"),
            JsonSerializer.Serialize(new
            {
                RepositoryName = "InPlaceBindRepo",
                VcsKind = "Directory",
                WorkspaceIsolationMode = "InPlaceBackup"
            }),
            Encoding.UTF8);
        (BoardRepositoryManager ipMgr, _) = CreateManagerAndDispatcher(Path.Combine(_rootDir, "user-home-ip"));
        ipMgr.InitializeFromStartup(inPlaceRepo);
        BoardRepositoryContext ipCtx = ipMgr.GetActiveContext()!;

        TaskItem ip1 = ipCtx.BoardService.CreateTask(new CreateTaskRequest { Title = "IP1", PublishImmediately = true });
        TaskItem ipClaimed1 = ipCtx.BoardService.TryClaimNextQueuedTask(x => x.Id == ip1.Id)!;
        VcsWorkspaceLease ipLease = await ipCtx.VcsProvider.IsolateAsync(ipClaimed1, CancellationToken.None);
        ipCtx.BoardService.BindWorktreeLocation(ipClaimed1.Id, ipLease.BranchName, ipLease.WorkspacePath, ipLease.BaselineId);
        // 仅 1 个活跃非终态工单 -> 允许在 InPlaceBackup 主目录命中
        Assert.Equal(ipClaimed1.Id, ipCtx.TryResolveTaskIdBySessionOrWorkspace(null, inPlaceRepo));

        // 出现第 2 个非终态工单 -> 主目录立刻禁止自动绑定，防止串单
        _ = ipCtx.BoardService.CreateTask(new CreateTaskRequest { Title = "IP2", PublishImmediately = true });
        Assert.Null(ipCtx.TryResolveTaskIdBySessionOrWorkspace(null, inPlaceRepo));
    }

    // 行为: AgentBoard/McpToolCatalog 去掉单工单工具 taskId/callerTaskId 必填约束并增加 board_run_tests.forceRun，同时严守 28KB Schema 预算防线
    [Fact]
    public void McpToolCatalog_OptionalBoundTaskIds_AndForceRun_StayUnder28KbBudget()
    {
        IReadOnlyList<object> defs = McpToolCatalog.BuildToolDefinitions();
        using JsonDocument doc = JsonDocument.Parse(JsonSerializer.Serialize(defs));

        int totalBytes = 0;
        Dictionary<string, JsonElement> byName = new(StringComparer.Ordinal);
        foreach (JsonElement tool in doc.RootElement.EnumerateArray())
        {
            string name = tool.GetProperty("name").GetString()!;
            string description = tool.GetProperty("description").GetString() ?? string.Empty;
            JsonElement inputSchema = tool.GetProperty("inputSchema");
            int bytes = Encoding.UTF8.GetByteCount(JsonSerializer.Serialize(new { name, description, parameters = inputSchema }));
            totalBytes += bytes;
            Assert.True(bytes <= 2200, $"工具 {name} schema 超过 2200 bytes：{bytes}");
            byName[name] = inputSchema;
        }

        Assert.True(totalBytes <= McpToolCatalog.MAX_TOTAL_TOOLS_SCHEMA_BYTES,
            $"全量 MCP schema 总体积 {totalBytes} bytes 超过 {McpToolCatalog.MAX_TOTAL_TOOLS_SCHEMA_BYTES} bytes 预算防线");

        // 校验 board_run_tests 支持 forceRun 且不再将 taskId 设为 required
        JsonElement runTestsSchema = byName["board_run_tests"];
        Assert.True(runTestsSchema.GetProperty("properties").TryGetProperty("forceRun", out _));
        Assert.False(runTestsSchema.TryGetProperty("required", out _));

        // 校验其余已支持自动绑定的工具不再强制要求 taskId / callerTaskId
        foreach (string noReqTool in new[] { "board_get_task", "board_complete_task", "board_start_implementation", "board_wait_tasks", "board_list_messages", "board_get_progress" })
        {
            Assert.False(byName[noReqTool].TryGetProperty("required", out _), $"{noReqTool} 不应再强制 required taskId/callerTaskId");
        }

        Assert.Equal(["summary"], byName["board_submit_plan"].GetProperty("required").EnumerateArray().Select(e => e.GetString()!).ToArray());
        Assert.Equal(["summary"], byName["board_submit_for_merge"].GetProperty("required").EnumerateArray().Select(e => e.GetString()!).ToArray());
        Assert.Equal(["reason"], byName["board_report_blocked"].GetProperty("required").EnumerateArray().Select(e => e.GetString()!).ToArray());
        Assert.Equal(["action"], byName["board_manage_governance"].GetProperty("required").EnumerateArray().Select(e => e.GetString()!).ToArray());
    }

    // 行为: AgentBoard/PlanOnly纯方案原生只读派发（父单收尾保持可写）、重启后持久态保留，以及 board_start_implementation 防只读沙箱死锁自动切可写[Dev]会话
    [Fact]
    public async Task PlanOnly_ReadOnlyDispatch_AndSafeSwitchToWritableDevSession()
    {
        string repoDir = Path.Combine(_rootDir, "repo-plan-ro");
        string dataDir = Path.Combine(_rootDir, "data-plan-ro");
        Directory.CreateDirectory(Path.Combine(repoDir, "Docs"));
        File.WriteAllText(Path.Combine(repoDir, "Docs", "spec.md"), "v0\n", Encoding.UTF8);

        BoardProjectConfig config = new()
        {
            RepositoryId = "repo-plan-ro",
            RepositoryName = "PlanRoRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = Path.Combine(_rootDir, "wt-plan-ro"),
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            DefaultAdapter = AdapterConsts.ADAPTER_PASEO,
            EnforceReadOnlyInPlanOnly = true
        };

        SqliteTaskRepository taskRepo = new(config.ResolveDatabasePath());
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService attSvc = new(new SqliteTaskAttachmentRepository(config.ResolveDatabasePath()), taskRepo, config, notifier);
        TaskStorageService storage = new(taskRepo, config, notifier, attSvc);
        TaskGovernanceService gov = new(taskRepo, govRepo, config, storage, notifier);
        TaskBoardService board = new(taskRepo, config, notifier, attachmentService: attSvc, storageService: storage, governanceService: gov);
        DirectorySnapshotWorkspaceProvider vcs = new(config);

        RecordingStubAdapter customReadOnlyAdapter = new("custom-ro", new HarnessPromptProfile
        {
            SupportsReadOnlyLaunchMode = true,
            SupportsPerSessionContextBinding = true,
            SupportsInterruptWithoutArchive = true,
            SupportsSessionResume = true
        });
        RecordingStubAdapter paseoAdapter = new(AdapterConsts.ADAPTER_PASEO, HarnessPromptProfile.Paseo);
        RecordingStubAdapter agAdapter = new(AdapterConsts.ADAPTER_ANTIGRAVITY, HarnessPromptProfile.Antigravity);
        HarnessAdapterRegistry registry = new([customReadOnlyAdapter, paseoAdapter, agAdapter]);
        TaskExecutionCoordinator coordinator = new(
            board,
            gitManager: null,
            registry,
            new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            vcsProvider: vcs,
            governanceService: gov);
        BoardMcpToolDispatcher mcp = new(
            board,
            coordinator,
            registry,
            new SessionWakeHub(notifier),
            vcsProvider: vcs,
            governanceService: gov);

        // 1) 自定义声明 SupportsReadOnlyLaunchMode=true 的适配器 -> ReadOnlyMode=true，记录 SessionLaunchedReadOnly=true 并保留自动切写会话防御逻辑
        TaskItem planTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "纯方案只读工单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "custom-ro",
            PublishImmediately = true
        });
        TaskItem claimedPlan = board.TryClaimNextQueuedTask(x => x.Id == planTask.Id)!;
        await coordinator.DispatchClaimedTaskAsync(claimedPlan, CancellationToken.None);
        Assert.Single(customReadOnlyAdapter.Launches);
        Assert.True(customReadOnlyAdapter.Launches[0].ReadOnlyMode);
        TaskItem dispatchedPlan = board.GetTaskDetail(planTask.Id)!.Task;
        Assert.True(dispatchedPlan.SessionLaunchedReadOnly);
        string? readOnlySessionId = dispatchedPlan.SessionId;
        Assert.False(string.IsNullOrWhiteSpace(readOnlySessionId));

        // 1b) 模拟服务重启：新实例 TaskBoardService 仍从 SessionStarted 事件还原 SessionLaunchedReadOnly=true
        TaskBoardService restartedBoard = new(taskRepo, config, notifier, attachmentService: attSvc, storageService: storage, governanceService: gov);
        Assert.True(restartedBoard.GetTaskDetail(planTask.Id)!.Task.SessionLaunchedReadOnly);

        // 2) 提交方案后在原只读会话内调用 board_start_implementation（launchNewSession=false）-> 自动升级拉起可写 [Dev] 会话
        board.MarkPlanSubmitted(planTask.Id, "方案就绪", null, "# Plan", ["Docs/**"]);
        string startRpc = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new
            {
                name = "board_start_implementation",
                arguments = new { taskId = planTask.Id }
            }
        });
        string? startResp = await mcp.HandleJsonRpcAsync(startRpc, CancellationToken.None);
        Assert.NotNull(startResp);
        using (JsonDocument doc = JsonDocument.Parse(startResp!))
        {
            JsonElement structured = doc.RootElement.GetProperty("result").GetProperty("structuredContent");
            Assert.True(structured.GetProperty("switchedToWritableSession").GetBoolean());
            string newSessionId = structured.GetProperty("sessionId").GetString()!;
            Assert.NotEqual(readOnlySessionId, newSessionId);
            Assert.Contains("只读", structured.GetProperty("instruction").GetString()!);
            Assert.Contains("结束本轮", structured.GetProperty("instruction").GetString()!);
        }

        Assert.Equal(2, customReadOnlyAdapter.Launches.Count);
        Assert.False(customReadOnlyAdapter.Launches[1].ReadOnlyMode);
        Assert.Contains("[Dev]", customReadOnlyAdapter.Launches[1].SessionTitle);
        Assert.False(board.GetTaskDetail(planTask.Id)!.Task.SessionLaunchedReadOnly);

        // 3) 存在子单的父单 PlanOnly（[收尾] 会话）必须保持 ReadOnlyMode=false 可写
        TaskItem parentTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "统筹父单收尾",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "custom-ro",
            PublishImmediately = false
        });
        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "已完成子单",
            ParentTaskId = parentTask.Id,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            PublishImmediately = true
        });
        TaskItem childClaimed = board.TryClaimNextQueuedTask(x => x.Id == child.Id)!;
        board.MarkCompletedManually(childClaimed.Id, null, "子单完成");
        board.PublishTask(parentTask.Id);

        TaskItem claimedParent = board.TryClaimNextQueuedTask(x => x.Id == parentTask.Id)!;
        await coordinator.DispatchClaimedTaskAsync(claimedParent, CancellationToken.None);
        Assert.Equal(3, customReadOnlyAdapter.Launches.Count);
        Assert.False(customReadOnlyAdapter.Launches[2].ReadOnlyMode);
        Assert.False(board.GetTaskDetail(parentTask.Id)!.Task.SessionLaunchedReadOnly);

        // 4) 内置 Paseo 与 Antigravity 统一以 full-access 启动：EnforceReadOnlyInPlanOnly=true 下发 InteractiveCli 激活只读提示词，但 SessionLaunchedReadOnly=false 开工不强制切新会话
        TaskItem paseoPlan = board.CreateTask(new CreateTaskRequest
        {
            Title = "Paseo方案单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            PublishImmediately = true
        });
        TaskItem claimedPaseo = board.TryClaimNextQueuedTask(x => x.Id == paseoPlan.Id)!;
        await coordinator.DispatchClaimedTaskAsync(claimedPaseo, CancellationToken.None);
        Assert.Single(paseoAdapter.Launches);
        Assert.Equal(Enum_ReadOnlyModeKind.InteractiveCli, paseoAdapter.Launches[0].ReadOnlyModeKind);
        Assert.False(board.GetTaskDetail(paseoPlan.Id)!.Task.SessionLaunchedReadOnly);

        board.MarkPlanSubmitted(paseoPlan.Id, "Paseo方案", null, "# Paseo Plan", ["Docs/**"]);
        string paseoStartRpc = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 2,
            method = "tools/call",
            @params = new
            {
                name = "board_start_implementation",
                arguments = new { taskId = paseoPlan.Id }
            }
        });
        string? paseoStartResp = await mcp.HandleJsonRpcAsync(paseoStartRpc, CancellationToken.None);
        using (JsonDocument doc = JsonDocument.Parse(paseoStartResp!))
        {
            JsonElement structured = doc.RootElement.GetProperty("result").GetProperty("structuredContent");
            Assert.False(structured.GetProperty("switchedToWritableSession").GetBoolean());
        }
        Assert.Single(paseoAdapter.Launches);

        TaskItem agPlan = board.CreateTask(new CreateTaskRequest
        {
            Title = "Antigravity方案单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = AdapterConsts.ADAPTER_ANTIGRAVITY,
            PublishImmediately = true
        });
        TaskItem claimedAg = board.TryClaimNextQueuedTask(x => x.Id == agPlan.Id)!;
        await coordinator.DispatchClaimedTaskAsync(claimedAg, CancellationToken.None);
        Assert.Single(agAdapter.Launches);
        Assert.Equal(Enum_ReadOnlyModeKind.InteractiveCli, agAdapter.Launches[0].ReadOnlyModeKind);
        Assert.False(board.GetTaskDetail(agPlan.Id)!.Task.SessionLaunchedReadOnly);

        board.MarkPlanSubmitted(agPlan.Id, "AG方案", null, "# AG Plan", ["Docs/**"]);
        string agStartRpc = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 3,
            method = "tools/call",
            @params = new
            {
                name = "board_start_implementation",
                arguments = new { taskId = agPlan.Id }
            }
        });
        string? agStartResp = await mcp.HandleJsonRpcAsync(agStartRpc, CancellationToken.None);
        using (JsonDocument doc = JsonDocument.Parse(agStartResp!))
        {
            JsonElement structured = doc.RootElement.GetProperty("result").GetProperty("structuredContent");
            Assert.False(structured.GetProperty("switchedToWritableSession").GetBoolean());
        }
        Assert.Single(agAdapter.Launches);
    }

    // 行为: AgentBoard/Git(Worktree/InPlaceBackup)、Directory(Isolated/InPlaceBackup)、SVN(Isolated/InPlaceBackup)全VCS模式Docs-Only测试自动短路、forceRun/filter/代码改动不短路，且交付门禁一致放行
    [Fact]
    public async Task DocsOnlyTestShortcut_AndSubmitGate_WorkConsistentlyAcrossAllVcsModes()
    {
        // 1) Git Worktree: 未提交文档改动 -> board_run_tests 自动提交 + 秒返 docs-only 短路；forceRun / filter / 代码改动均正常入队；越界文档仍被 SCOPE_VIOLATION 拦截
        await AssertGitDocsOnlyFlowAsync(inPlaceBackup: false);

        // 2) Git InPlaceBackup: 保留受保护未跟踪文件不触碰，自动提交范围内文档并短路放行
        await AssertGitDocsOnlyFlowAsync(inPlaceBackup: true);

        // 3) Directory Isolated & InPlaceBackup
        await AssertNonGitDocsOnlyFlowAsync(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.Isolated);
        await AssertNonGitDocsOnlyFlowAsync(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.InPlaceBackup);

        // 4) SVN Isolated & InPlaceBackup
        await AssertNonGitDocsOnlyFlowAsync(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.Isolated);
        await AssertNonGitDocsOnlyFlowAsync(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.InPlaceBackup);
    }

    private async Task AssertGitDocsOnlyFlowAsync(bool inPlaceBackup)
    {
        string suffix = inPlaceBackup ? "git-inplace" : "git-wt";
        string repoDir = Path.Combine(_rootDir, $"repo-{suffix}");
        string dataDir = Path.Combine(_rootDir, $"data-{suffix}");
        string wtDir = Path.Combine(_rootDir, $"wt-{suffix}");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(wtDir);

        await InitGitRepoAsync(repoDir);
        Directory.CreateDirectory(Path.Combine(repoDir, "Docs"));
        Directory.CreateDirectory(Path.Combine(repoDir, "Src"));
        File.WriteAllText(Path.Combine(repoDir, "Docs", "guide.md"), "v0\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "Docs", "outside.md"), "v0\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "Src", "Code.cs"), "// v0\n", Encoding.UTF8);
        await RequireGitAsync(repoDir, ["add", "-A"]);
        await RequireGitAsync(repoDir, ["commit", "-m", "initial"]);

        if (inPlaceBackup)
        {
            File.WriteAllText(Path.Combine(repoDir, "local-untracked.tmp"), "keep-me\n", Encoding.UTF8);
        }

        BoardProjectConfig config = new()
        {
            RepositoryId = $"repo-{suffix}",
            RepositoryName = $"Repo-{suffix}",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            RemoteName = string.Empty,
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = inPlaceBackup ? Enum_WorkspaceIsolationMode.InPlaceBackup : Enum_WorkspaceIsolationMode.Isolated,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            AutoStageInScopeChangesOnVerifyOrSubmit = true,
            RequireTestBeforeSubmit = true,
            VerifyCommands = ["echo verify-ran"]
        };

        SqliteTaskRepository taskRepo = new(config.ResolveDatabasePath());
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService attSvc = new(new SqliteTaskAttachmentRepository(config.ResolveDatabasePath()), taskRepo, config, notifier);
        TaskStorageService storage = new(taskRepo, config, notifier, attSvc);
        TaskGovernanceService gov = new(taskRepo, govRepo, config, storage, notifier);
        TaskBoardService board = new(taskRepo, config, notifier, attachmentService: attSvc, storageService: storage, governanceService: gov);

        TestExecutionQueueService testQueue = new(board, _runner, notifier, NullLogger<TestExecutionQueueService>.Instance);
        GitWorkspaceManager gitManager = new(config, _runner, testQueue, board.Runtime, null, board);
        GitVcsWorkspaceProvider vcs = new(gitManager, config, _runner);
        testQueue.SetVcsProvider(vcs);
        TaskDeliveryGateService deliveryGate = new(board, vcs, gov, testQueue, storage);
        TaskExecutionCoordinator coordinator = new(
            board,
            gitManager,
            new HarnessAdapterRegistry([]),
            new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            vcsProvider: vcs,
            governanceService: gov,
            deliveryGateService: deliveryGate,
            testQueueService: testQueue);
        BoardMcpToolDispatcher mcp = new(
            board,
            coordinator,
            new HarnessAdapterRegistry([]),
            new SessionWakeHub(notifier),
            testQueueService: testQueue,
            vcsProvider: vcs,
            governanceService: gov);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = $"DocsOnly-{suffix}",
            AutoMerge = true,
            AllowedScopes = ["Docs/guide.md", "Src/**"],
            PublishImmediately = true
        });
        TaskItem claimed = board.TryClaimNextQueuedTask(x => x.Id == task.Id)!;
        VcsWorkspaceLease lease = await vcs.IsolateAsync(claimed, CancellationToken.None);
        board.BindWorktreeLocation(claimed.Id, lease.BranchName, lease.WorkspacePath, lease.BaselineId);
        claimed = board.GetTask(claimed.Id)!;

        // 1) 越界文档改动 -> 必须被 PrepareCandidateAsync 的 SCOPE_VIOLATION 拦截（绝不能靠 docs-only 绕过范围门禁）
        string outsidePath = Path.Combine(lease.WorkspacePath, "Docs", "outside.md");
        byte[] originalOutsideBytes = File.ReadAllBytes(outsidePath);
        File.WriteAllText(outsidePath, "v1-illegal\n", Encoding.UTF8);
        (bool scopeBlocked, string scopeText) = await CallDirectMcpToolAsync(mcp, "board_run_tests", new { taskId = claimed.Id });
        Assert.True(scopeBlocked);
        Assert.Contains("SCOPE_VIOLATION", scopeText);
        File.WriteAllBytes(outsidePath, originalOutsideBytes);

        // 2) 范围内纯文档改动（未手动 commit）-> board_run_tests 自动提交并秒返 docs-only 短路，不入队不返 waitTestCommand
        File.WriteAllText(Path.Combine(lease.WorkspacePath, "Docs", "guide.md"), "v1-doc\n", Encoding.UTF8);
        (bool shortcutErr, string shortcutText) = await CallDirectMcpToolAsync(mcp, "board_run_tests", new { taskId = claimed.Id });
        Assert.False(shortcutErr, shortcutText);
        using (JsonDocument doc = JsonDocument.Parse(shortcutText))
        {
            JsonElement root = doc.RootElement;
            Assert.True(root.GetProperty("skipped").GetBoolean());
            Assert.Equal("docs-only", root.GetProperty("reason").GetString());
            Assert.True(root.GetProperty("readyToSubmit").GetBoolean());
            Assert.False(root.TryGetProperty("waitTestCommand", out _));
            Assert.Contains("Docs/guide.md", root.GetProperty("changedPaths").EnumerateArray().Select(e => e.GetString()));
        }
        Assert.Equal(0, testQueue.GetSnapshot().ActiveCount + testQueue.GetSnapshot().QueuedCount);

        // 3) RequireTestBeforeSubmit=true 下交卷门禁一致放行
        SubmitTestVerificationCheckResult submitCheck = await deliveryGate.CheckSubmitTestVerificationAsync(claimed, skipTestCheck: false, CancellationToken.None);
        Assert.True(submitCheck.IsAllowed);
        await deliveryGate.EnsureSubmitTestVerificationAsync(claimed, skipTestCheck: false, CancellationToken.None);

        // 4) forceRun=true 显式关闭短路，正常入队并返回 waitTestCommand
        (bool forcedErr, string forcedText) = await CallDirectMcpToolAsync(mcp, "board_run_tests", new { taskId = claimed.Id, forceRun = true, skipConflictPrecheck = true });
        Assert.False(forcedErr, forcedText);
        using (JsonDocument doc = JsonDocument.Parse(forcedText))
        {
            JsonElement root = doc.RootElement;
            Assert.False(root.TryGetProperty("skipped", out _));
            Assert.False(string.IsNullOrWhiteSpace(root.GetProperty("waitTestCommand").GetString()));
        }

        // 5) 代码文件改动 -> 不短路，且未经测试交卷门禁拦截 TEST_VERIFICATION_REQUIRED
        File.WriteAllText(Path.Combine(lease.WorkspacePath, "Src", "Code.cs"), "// v1-code\n", Encoding.UTF8);
        DocsOnlyShortcutResult codeShortcut = await testQueue.TryCheckDocsOnlyShortcutAsync(claimed.Id, null, null, CancellationToken.None);
        Assert.False(codeShortcut.IsDocsOnly);
        GovernanceGateException verifyEx = await Assert.ThrowsAsync<GovernanceGateException>(async () =>
            await deliveryGate.EnsureSubmitTestVerificationAsync(claimed, skipTestCheck: false, CancellationToken.None));
        Assert.Equal("TEST_VERIFICATION_REQUIRED", verifyEx.Code);

        if (inPlaceBackup)
        {
            Assert.True(File.Exists(Path.Combine(repoDir, "local-untracked.tmp")));
        }
    }

    private async Task AssertNonGitDocsOnlyFlowAsync(Enum_VcsKind vcsKind, Enum_WorkspaceIsolationMode isolationMode)
    {
        string suffix = $"{vcsKind}-{isolationMode}".ToLowerInvariant();
        string repoDir = Path.Combine(_rootDir, $"repo-{suffix}");
        string dataDir = Path.Combine(_rootDir, $"data-{suffix}");
        string wtDir = Path.Combine(_rootDir, $"wt-{suffix}");
        Directory.CreateDirectory(Path.Combine(repoDir, "Docs"));
        Directory.CreateDirectory(Path.Combine(repoDir, "Src"));
        File.WriteAllText(Path.Combine(repoDir, "Docs", "readme.md"), "v0\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "Src", "Code.cs"), "// v0\n", Encoding.UTF8);

        BoardProjectConfig config = new()
        {
            RepositoryId = $"repo-{suffix}",
            RepositoryName = $"Repo-{suffix}",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            VcsKind = vcsKind,
            WorkspaceIsolationMode = isolationMode,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            RequireTestBeforeSubmit = true,
            VerifyCommands = ["echo verify-ran"]
        };

        SqliteTaskRepository taskRepo = new(config.ResolveDatabasePath());
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService attSvc = new(new SqliteTaskAttachmentRepository(config.ResolveDatabasePath()), taskRepo, config, notifier);
        TaskStorageService storage = new(taskRepo, config, notifier, attSvc);
        TaskGovernanceService gov = new(taskRepo, govRepo, config, storage, notifier);
        TaskBoardService board = new(taskRepo, config, notifier, attachmentService: attSvc, storageService: storage, governanceService: gov);

        TestExecutionQueueService testQueue = new(board, _runner, notifier, NullLogger<TestExecutionQueueService>.Instance);
        IVcsWorkspaceProvider vcs = vcsKind == Enum_VcsKind.Svn
            ? new SvnWorkspaceProvider(config, _runner, NullLogger<SvnWorkspaceProvider>.Instance)
            : new DirectorySnapshotWorkspaceProvider(config);
        testQueue.SetVcsProvider(vcs);
        TaskDeliveryGateService deliveryGate = new(board, vcs, gov, testQueue, storage);
        TaskExecutionCoordinator coordinator = new(
            board,
            gitManager: null,
            new HarnessAdapterRegistry([]),
            new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            vcsProvider: vcs,
            governanceService: gov,
            deliveryGateService: deliveryGate,
            testQueueService: testQueue);
        BoardMcpToolDispatcher mcp = new(
            board,
            coordinator,
            new HarnessAdapterRegistry([]),
            new SessionWakeHub(notifier),
            testQueueService: testQueue,
            vcsProvider: vcs,
            governanceService: gov);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = $"DocsOnly-{suffix}",
            AutoMerge = false,
            AllowedScopes = ["Docs/**", "Src/**"],
            PublishImmediately = true
        });
        TaskItem claimed = board.TryClaimNextQueuedTask(x => x.Id == task.Id)!;
        VcsWorkspaceLease lease = await vcs.IsolateAsync(claimed, CancellationToken.None);
        board.BindWorktreeLocation(claimed.Id, lease.BranchName, lease.WorkspacePath, lease.BaselineId);
        claimed = board.GetTask(claimed.Id)!;

        // 1) 纯文档改动 -> board_run_tests 自动短路，交卷门禁放行
        File.WriteAllText(Path.Combine(lease.WorkspacePath, "Docs", "readme.md"), "v1-doc\n", Encoding.UTF8);
        (bool shortcutErr, string shortcutText) = await CallDirectMcpToolAsync(mcp, "board_run_tests", new { taskId = claimed.Id });
        Assert.False(shortcutErr, shortcutText);
        using (JsonDocument doc = JsonDocument.Parse(shortcutText))
        {
            JsonElement root = doc.RootElement;
            Assert.True(root.GetProperty("skipped").GetBoolean());
            Assert.Equal("docs-only", root.GetProperty("reason").GetString());
            Assert.True(root.GetProperty("readyToSubmit").GetBoolean());
            Assert.False(root.TryGetProperty("waitTestCommand", out _));
        }
        await deliveryGate.EnsureSubmitTestVerificationAsync(claimed, skipTestCheck: false, CancellationToken.None);

        // 2) 代码改动 -> 不短路，交卷门禁拦截 TEST_VERIFICATION_REQUIRED
        File.WriteAllText(Path.Combine(lease.WorkspacePath, "Src", "Code.cs"), "// v1-code\n", Encoding.UTF8);
        DocsOnlyShortcutResult codeShortcut = await testQueue.TryCheckDocsOnlyShortcutAsync(claimed.Id, null, null, CancellationToken.None);
        Assert.False(codeShortcut.IsDocsOnly);
        GovernanceGateException verifyEx = await Assert.ThrowsAsync<GovernanceGateException>(async () =>
            await deliveryGate.EnsureSubmitTestVerificationAsync(claimed, skipTestCheck: false, CancellationToken.None));
        Assert.Equal("TEST_VERIFICATION_REQUIRED", verifyEx.Code);
    }

    private (BoardRepositoryManager Manager, MultiRepoMcpDispatcher Dispatcher) CreateManagerAndDispatcher(string userHome)
    {
        Directory.CreateDirectory(userHome);
        UserBoardConfigStore store = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry adapterRegistry = new([]);
        BoardLogStore globalLogStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"));
        BoardRepositoryManager manager = new(
            store,
            notifier,
            adapterRegistry,
            _runner,
            globalLogStore,
            NullLoggerFactory.Instance);
        MultiRepoMcpDispatcher dispatcher = new(
            manager,
            NullLogger<MultiRepoMcpDispatcher>.Instance,
            sessionStore: new McpSessionStore());
        return (manager, dispatcher);
    }

    private static async Task<(bool IsError, string Text)> CallDirectMcpToolAsync(
        BoardMcpToolDispatcher dispatcher,
        string toolName,
        object arguments,
        long? defaultTaskId = null)
    {
        string body = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 10,
            method = "tools/call",
            @params = new
            {
                name = toolName,
                arguments
            }
        });
        string? raw = await dispatcher.HandleJsonRpcAsync(body, CancellationToken.None, defaultTaskId);
        Assert.NotNull(raw);
        using JsonDocument doc = JsonDocument.Parse(raw!);
        JsonElement result = doc.RootElement.GetProperty("result");
        bool isError = result.TryGetProperty("isError", out JsonElement errEl) && errEl.GetBoolean();
        string text = result.GetProperty("content")[0].GetProperty("text").GetString() ?? string.Empty;
        return (isError, text);
    }

    private static async Task<(bool IsError, string Text)> CallToolAsync(
        MultiRepoMcpDispatcher dispatcher,
        string? sessionId,
        McpRequestContext? requestContext,
        string toolName,
        object arguments)
    {
        string body = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 10,
            method = "tools/call",
            @params = new
            {
                name = toolName,
                arguments
            }
        });
        McpJsonRpcHttpResult res = await dispatcher.HandleHttpJsonRpcAsync(body, sessionId, requestContext, CancellationToken.None);
        using JsonDocument doc = JsonDocument.Parse(res.ResponseJson!);
        JsonElement result = doc.RootElement.GetProperty("result");
        bool isError = result.TryGetProperty("isError", out JsonElement errEl) && errEl.GetBoolean();
        string text = result.GetProperty("content")[0].GetProperty("text").GetString() ?? string.Empty;
        return (isError, text);
    }

    private async Task InitGitRepoAsync(string dir)
    {
        await RequireGitAsync(dir, ["init", "-b", "main"]);
        await RequireGitAsync(dir, ["config", "user.name", "Test User"]);
        await RequireGitAsync(dir, ["config", "user.email", "test@example.com"]);
        await RequireGitAsync(dir, ["config", "core.autocrlf", "false"]);
    }

    private async Task RequireGitAsync(string dir, IReadOnlyList<string> args)
    {
        CommandExecutionResult res = await _runner.RunAsync(GitConsts.GIT_EXECUTABLE, args, dir, TimeSpan.FromSeconds(15), CancellationToken.None);
        Assert.True(res.Succeeded, $"git {string.Join(' ', args)} failed: {res.StandardError}");
    }

    private sealed class RecordingPaseoRunner : IPaseoCliRunner
    {
        public List<IReadOnlyList<string>> Invocations { get; } = [];
        public bool IsCliInstalled => true;
        public bool SupportsDirectMultiLineArgs => true;
        public string? ResolvedCliPath => "paseo";

        public Task<PaseoCliResult> RunAsync(
            IReadOnlyList<string> arguments,
            string? workingDirectory,
            CancellationToken cancellationToken)
        {
            Invocations.Add([.. arguments]);
            string cmd = arguments.Count > 0 ? arguments[0] : string.Empty;
            string sub = arguments.Count > 1 ? arguments[1] : string.Empty;
            PaseoCliResult result = cmd switch
            {
                "workspace" when sub == "ls" => new PaseoCliResult(0, "[]", string.Empty),
                "project" when sub == "ls" => new PaseoCliResult(0, "[]", string.Empty),
                "workspace" when sub == "create" => new PaseoCliResult(0, """{"workspaceId":"wks_ro_77"}""", string.Empty),
                "run" => new PaseoCliResult(0, """{"agentId":"paseo_ro_77"}""", string.Empty),
                _ => new PaseoCliResult(0, "{}", string.Empty)
            };
            return Task.FromResult(result);
        }
    }

    private sealed class RecordingStubAdapter : IHarnessAdapter
    {
        private int _seq;
        public List<AdapterLaunchRequest> Launches { get; } = [];

        public RecordingStubAdapter(string name, HarnessPromptProfile profile)
        {
            Name = name;
            Capabilities = new HarnessCapabilities
            {
                DisplayName = name,
                PromptProfile = profile
            };
        }

        public string Name { get; }
        public bool IsAvailable => true;
        public string StatusSummary => "ok";
        public HarnessCapabilities Capabilities { get; }

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            Launches.Add(request);
            int id = Interlocked.Increment(ref _seq);
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = $"{Name}-sess-{id}",
                SessionTitle = request.SessionTitle
            });
        }

        public Task<bool> SendFollowUpAsync(string sessionId, string message, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public Task<bool> MarkSessionMergedAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed record CapturedHeaders(string? Repo, string? Task, string? ToolProfile, string? Cwd);

    private sealed class CapturingMcpHandler(ConcurrentQueue<CapturedHeaders> sink) : HttpMessageHandler
    {
        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            string? GetHdr(string name) => request.Headers.TryGetValues(name, out IEnumerable<string>? vals) ? vals.FirstOrDefault() : null;
            sink.Enqueue(new CapturedHeaders(
                GetHdr(McpSessionStore.REPO_HEADER_NAME),
                GetHdr(McpSessionStore.TASK_HEADER_NAME),
                GetHdr(McpSessionStore.TOOL_PROFILE_HEADER_NAME),
                GetHdr(McpSessionStore.CWD_HEADER_NAME)));

            HttpResponseMessage resp = new(HttpStatusCode.OK)
            {
                Content = new StringContent("""{"jsonrpc":"2.0","id":1,"result":{"protocolVersion":"2025-03-26","capabilities":{}}}""", Encoding.UTF8, "application/json")
            };
            resp.Headers.TryAddWithoutValidation(McpSessionStore.SESSION_HEADER_NAME, "mcp_test_1");
            return Task.FromResult(resp);
        }
    }

    private sealed class InteractiveStdioPair : IAsyncDisposable
    {
        private readonly System.IO.Pipes.AnonymousPipeServerStream _inWrite = new(System.IO.Pipes.PipeDirection.Out);
        private readonly System.IO.Pipes.AnonymousPipeClientStream _inRead;
        private readonly System.IO.Pipes.AnonymousPipeServerStream _outWrite = new(System.IO.Pipes.PipeDirection.Out);
        private readonly System.IO.Pipes.AnonymousPipeClientStream _outRead;
        private readonly StreamWriter _clientWriter;
        private readonly StreamReader _clientReader;

        public InteractiveStdioPair()
        {
            _inRead = new System.IO.Pipes.AnonymousPipeClientStream(System.IO.Pipes.PipeDirection.In, _inWrite.ClientSafePipeHandle);
            _outRead = new System.IO.Pipes.AnonymousPipeClientStream(System.IO.Pipes.PipeDirection.In, _outWrite.ClientSafePipeHandle);
            _clientWriter = new StreamWriter(_inWrite, new UTF8Encoding(false)) { AutoFlush = true };
            _clientReader = new StreamReader(_outRead, Encoding.UTF8);
            ServerIn = new StreamReader(_inRead, Encoding.UTF8);
            ServerOut = new StreamWriter(_outWrite, new UTF8Encoding(false)) { AutoFlush = true };
        }

        public TextReader ServerIn { get; }
        public TextWriter ServerOut { get; }

        public Task ClientWriteLineAsync(string line) => _clientWriter.WriteLineAsync(line);

        public async Task<string?> ClientReadLineAsync(TimeSpan timeout)
        {
            using CancellationTokenSource cts = new(timeout);
            return await _clientReader.ReadLineAsync(cts.Token).ConfigureAwait(false);
        }

        public void CompleteInput() => _clientWriter.Dispose();

        public ValueTask DisposeAsync()
        {
            try { _clientWriter.Dispose(); } catch { }
            try { _clientReader.Dispose(); } catch { }
            try { ServerIn.Dispose(); } catch { }
            try { ServerOut.Dispose(); } catch { }
            try { _inWrite.Dispose(); } catch { }
            try { _inRead.Dispose(); } catch { }
            try { _outWrite.Dispose(); } catch { }
            try { _outRead.Dispose(); } catch { }
            return ValueTask.CompletedTask;
        }
    }

    // 行为: AgentBoard/回归覆盖跨仓taskId隔离防串单、治理approve_expand默认fromTaskId防自批与父单溯源、record_review自动暂存防REVIEW_STALE及关闭自动提交时docs-only提示
    [Fact]
    public async Task Round1AuditFixes_CrossRepoTaskIdIsolation_GovernanceFromTaskId_AndRecordReviewAutoCommit()
    {
        // 1) 跨仓 taskId 防泄漏：会话绑定 (RepoA, Task 1)，显式指定 repoId=RepoB 且省略 taskId 时绝不命中 RepoB 的 Task 1
        string userHome = Path.Combine(_rootDir, "user-home-cross-repo");
        string repoA = Path.Combine(_rootDir, "repo-cross-a");
        string repoB = Path.Combine(_rootDir, "repo-cross-b");
        Directory.CreateDirectory(repoA);
        Directory.CreateDirectory(repoB);
        File.WriteAllText(Path.Combine(repoA, "a.md"), "a\n");
        File.WriteAllText(Path.Combine(repoB, "b.md"), "b\n");
        string dirRepoCfgJson(string name) => JsonSerializer.Serialize(new
        {
            RepositoryName = name,
            VcsKind = "Directory",
            WorkspaceIsolationMode = "Isolated",
            ReviewPolicy = "None",
            RequireTestBeforeSubmit = false
        });
        File.WriteAllText(Path.Combine(repoA, ".agentboard.json"), dirRepoCfgJson("RepoA"));
        File.WriteAllText(Path.Combine(repoB, ".agentboard.json"), dirRepoCfgJson("RepoB"));

        (BoardRepositoryManager mgr, MultiRepoMcpDispatcher disp) = CreateManagerAndDispatcher(userHome);
        mgr.InitializeFromStartup(repoA);
        await mgr.AddOrCreateRepositoryAsync(repoB, name: "RepoB", baseBranch: "main", activate: false, vcsKind: Enum_VcsKind.Directory);
        BoardRepositoryContext ctxA = mgr.TryGetContext(repoA)!;
        BoardRepositoryContext ctxB = mgr.TryGetContext(repoB)!;

        TaskItem taskA = ctxA.BoardService.CreateTask(new CreateTaskRequest { Title = "RepoA-Task1", PublishImmediately = true });
        TaskItem taskB = ctxB.BoardService.CreateTask(new CreateTaskRequest { Title = "RepoB-Task1", PublishImmediately = true });
        Assert.Equal(taskA.Id, taskB.Id);

        McpJsonRpcHttpResult initA = await disp.HandleHttpJsonRpcAsync(
            """{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{}}}""",
            sessionIdHeader: null,
            new McpRequestContext(RepoId: ctxA.RepoId, TaskId: taskA.Id),
            CancellationToken.None);
        string sidA = initA.SessionId!;

        // 显式 args.repoId = ctxB.RepoId 且省略 taskId -> 必须报缺少 taskId，严禁操作 RepoB 的 taskB
        (bool crossErr1, string crossTxt1) = await CallToolAsync(disp, sidA, null, "board_complete_task", new { repoId = ctxB.RepoId, summary = "should not touch B" });
        Assert.True(crossErr1, crossTxt1);
        Assert.Contains("缺少必填整数参数：taskId", crossTxt1);
        Assert.NotEqual(Enum_TaskStatus.Done, ctxB.BoardService.GetTask(taskB.Id)!.Status);

        // 单次请求头 X-AgentBoard-Repo = ctxB.RepoId（无 TaskId 头）-> 同样严禁泄漏 sessionA.DefaultTaskId 到 RepoB
        (bool crossErr2, string crossTxt2) = await CallToolAsync(disp, sidA, new McpRequestContext(RepoId: ctxB.RepoId), "board_complete_task", new { summary = "should not touch B either" });
        Assert.True(crossErr2, crossTxt2);
        Assert.Contains("缺少必填整数参数：taskId", crossTxt2);
        Assert.NotEqual(Enum_TaskStatus.Done, ctxB.BoardService.GetTask(taskB.Id)!.Status);

        // 2) approve_expand 缺省 fromTaskId 回退至 defaultTaskId：子单自批被硬阻断；父单会话自动携带父单溯源
        TaskItem parentT = ctxA.BoardService.CreateTask(new CreateTaskRequest { Title = "Parent", ExecutionMode = Enum_ExecutionMode.PlanOnly, PublishImmediately = true });
        TaskItem childT = ctxA.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Child",
            ParentTaskId = parentT.Id,
            AllowedScopes = ["a.md"],
            PublishImmediately = true
        });
        ctxA.GovernanceService.RequestExpandScope(childT.Id, ["b.md"], "need b.md");

        (bool selfApproveErr, string selfApproveTxt) = await CallToolAsync(
            disp,
            null,
            new McpRequestContext(RepoId: ctxA.RepoId, TaskId: childT.Id),
            "board_manage_governance",
            new { action = "approve_expand", approvalText = "self approve attempt" });
        Assert.True(selfApproveErr, selfApproveTxt);

        (bool parentApproveErr, string parentApproveTxt) = await CallToolAsync(
            disp,
            null,
            new McpRequestContext(RepoId: ctxA.RepoId, TaskId: parentT.Id),
            "board_manage_governance",
            new { action = "approve_expand", taskId = childT.Id, approvalText = "parent approved" });
        Assert.False(parentApproveErr, parentApproveTxt);
        Assert.Contains($"agent:parent_task:{parentT.Id}", parentApproveTxt);

        // 3) Git 模式下 AutoStage=true 时 record_review 自动提交防 REVIEW_STALE；AutoStage=false 时 docs-only 返回 readyToSubmit=false
        string gitRepo = Path.Combine(_rootDir, "repo-git-review-prep");
        Directory.CreateDirectory(Path.Combine(gitRepo, "Docs"));
        await InitGitRepoAsync(gitRepo);
        File.WriteAllText(Path.Combine(gitRepo, "Docs", "guide.md"), "v0\n");
        File.WriteAllText(
            Path.Combine(gitRepo, ".agentboard.json"),
            JsonSerializer.Serialize(new
            {
                RepositoryName = "GitReviewPrepRepo",
                VcsKind = "Git",
                BaseBranch = "main",
                WorkspaceIsolationMode = "Isolated",
                ReviewPolicy = "Agent",
                RequireTestBeforeSubmit = true,
                EnableAsyncSubmitVerification = false,
                AutoStageInScopeChangesOnVerifyOrSubmit = true,
                IndependentDiffReview = new { Enabled = false }
            }));
        await RequireGitAsync(gitRepo, ["add", "."]);
        await RequireGitAsync(gitRepo, ["commit", "-m", "init"]);

        await mgr.AddOrCreateRepositoryAsync(gitRepo, name: "GitReviewPrepRepo", baseBranch: "main", activate: true, vcsKind: Enum_VcsKind.Git);
        BoardRepositoryContext gitCtx = mgr.TryGetContext(gitRepo)!;

        TaskItem gitTask = gitCtx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "ReviewAutoPrepTask",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AutoMerge = false,
            AllowedScopes = ["Docs/**"],
            PublishImmediately = true
        });
        gitCtx.BoardService.TryClaimNextQueuedTask(t => t.Id == gitTask.Id);
        VcsWorkspaceLease gitLease = await gitCtx.VcsProvider.IsolateAsync(gitTask, CancellationToken.None);
        gitCtx.BoardService.BindWorktreeLocation(gitTask.Id, gitLease.BranchName, gitLease.WorkspacePath, gitLease.BaselineId);

        // 仅修改文件（未手动 commit、未先调 board_run_tests），直接调 record_review 后立刻 submit 不应 REVIEW_STALE
        File.WriteAllText(Path.Combine(gitLease.WorkspacePath, "Docs", "guide.md"), "v1-direct-review\n");
        (bool revErr, string revTxt) = await CallToolAsync(
            disp,
            null,
            new McpRequestContext(RepoId: gitCtx.RepoId, TaskId: gitTask.Id),
            "board_manage_governance",
            new { action = "record_review", verdict = "Passed" });
        Assert.False(revErr, revTxt);

        (bool subErr, string subTxt) = await CallToolAsync(
            disp,
            null,
            new McpRequestContext(RepoId: gitCtx.RepoId, TaskId: gitTask.Id),
            "board_submit_for_merge",
            new { summary = "docs submit after direct review", acknowledgeMessages = true });
        Assert.False(subErr, subTxt);

        // 关闭自动提交且工作区有未提交纯文档改动 -> board_run_tests 短路但标记 readyToSubmit=false / needsManualCommit=true
        gitCtx.Config.AutoStageInScopeChangesOnVerifyOrSubmit = false;
        TaskItem gitTask2 = gitCtx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "DocsManualCommitTask",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AutoMerge = false,
            AllowedScopes = ["Docs/**"],
            PublishImmediately = true
        });
        gitCtx.BoardService.TryClaimNextQueuedTask(t => t.Id == gitTask2.Id);
        VcsWorkspaceLease gitLease2 = await gitCtx.VcsProvider.IsolateAsync(gitTask2, CancellationToken.None);
        gitCtx.BoardService.BindWorktreeLocation(gitTask2.Id, gitLease2.BranchName, gitLease2.WorkspacePath, gitLease2.BaselineId);
        File.WriteAllText(Path.Combine(gitLease2.WorkspacePath, "Docs", "guide.md"), "v2-dirty-doc\n");

        (bool docErr, string docTxt) = await CallToolAsync(
            disp,
            null,
            new McpRequestContext(RepoId: gitCtx.RepoId, TaskId: gitTask2.Id),
            "board_run_tests",
            new { });
        Assert.False(docErr, docTxt);
        using (JsonDocument doc = JsonDocument.Parse(docTxt))
        {
            Assert.True(doc.RootElement.GetProperty("skipped").GetBoolean());
            Assert.False(doc.RootElement.GetProperty("readyToSubmit").GetBoolean());
            Assert.True(doc.RootElement.GetProperty("needsManualCommit").GetBoolean());
        }
    }

    // 行为: 数据库中 AllowedScopesJson / ExcludedScopesJson 损坏时，看板列表与详情保持可读且标记 ScopeConfigCorrupted=true，治理层范围预检/开工/扩范围/审批/驳回/交付门禁无条件 Fail-Closed 阻断
    [Fact]
    public void CorruptedScopeConfig_GovernanceGatesFailClosedUnconditionally_WhileBoardRemainsReadable()
    {
        string repoDir = Path.Combine(_rootDir, "repo-corrupted-scope");
        string dataDir = Path.Combine(_rootDir, "data-corrupted-scope");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        string dbPath = Path.Combine(dataDir, "board.db");

        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardProjectConfig config = new()
        {
            RepositoryId = "corrupted-scope-repo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            ScopeEnforcement = Enum_ScopeEnforcementMode.Off,
            AllowAgentSelfExpandScope = true
        };
        BoardChangeNotifier notifier = new();
        TaskStorageService storage = new(taskRepo, config, notifier);
        TaskGovernanceService gov = new(taskRepo, govRepo, config, storage, notifier);
        TaskBoardService board = new(taskRepo, config, notifier, storageService: storage, governanceService: gov);

        TaskItem created = board.CreateTask(new CreateTaskRequest
        {
            Title = "CorruptedScopeTask",
            AllowedScopes = ["Src/**"],
            ExcludedScopes = ["Secrets/**"],
            PublishImmediately = true
        });
        // 先插入一条待审批记录，以验证 Approve/Reject 均会在写库前 Fail-Closed 阻断
        govRepo.InsertScopeRevision(new TaskScopeRevision
        {
            TaskId = created.Id,
            Revision = 0,
            AddedPaths = ["Docs/**"],
            CumulativePaths = ["Src/**"],
            ApprovedBy = "agent",
            ApprovalSource = "pending_request",
            Reason = "need docs",
            Status = Enum_ScopeRevisionStatus.Pending,
            CreatedAtUtc = DateTimeOffset.UtcNow
        });

        // 直接破坏数据库中的 ExcludedScopesJson
        using (SqliteConnection conn = new($"Data Source={dbPath}"))
        {
            conn.Open();
            using SqliteCommand cmd = conn.CreateCommand();
            cmd.CommandText = "UPDATE Tasks SET ExcludedScopesJson = $bad WHERE Id = $id;";
            cmd.Parameters.AddWithValue("$bad", "{not-valid-json");
            cmd.Parameters.AddWithValue("$id", created.Id);
            cmd.ExecuteNonQuery();
            SqliteConnection.ClearPool(conn);
        }

        // 1) 看板列表与治理详情仍可读，且显式标记 ScopeConfigCorrupted=true
        IReadOnlyList<TaskItem> allTasks = taskRepo.GetAllTasks();
        TaskItem corrupted = Assert.Single(allTasks, t => t.Id == created.Id);
        Assert.True(corrupted.ScopeConfigCorrupted);
        Assert.False(string.IsNullOrWhiteSpace(corrupted.ScopeCorruptionError));
        TaskGovernanceDetail govDetail = gov.GetGovernanceDetail(created.Id);
        Assert.Equal(created.Id, govDetail.TaskId);

        // 2) 即使 ScopeEnforcement=Off 且 AllowAgentSelfExpandScope=true，全部治理范围入口仍无条件 Fail-Closed
        GovernanceGateException exEval = Assert.Throws<GovernanceGateException>(() => gov.EvaluateChangedPaths(corrupted, ["Src/a.cs"]));
        Assert.Equal("SCOPE_CONFIG_CORRUPTED", exEval.Code);

        GovernanceGateException exPreview = Assert.Throws<GovernanceGateException>(() => gov.CheckPathsPreview(created.Id, ["Src/a.cs"]));
        Assert.Equal("SCOPE_CONFIG_CORRUPTED", exPreview.Code);

        GovernanceGateException exDelivery = Assert.Throws<GovernanceGateException>(() => gov.EnsureScopeAllowedForDelivery(corrupted, ["Src/a.cs"]));
        Assert.Equal("SCOPE_CONFIG_CORRUPTED", exDelivery.Code);

        GovernanceGateException exStart = Assert.Throws<GovernanceGateException>(() => gov.ValidatePlanAndResolveStartScope(corrupted, ["Src/**"]));
        Assert.Equal("SCOPE_CONFIG_CORRUPTED", exStart.Code);

        GovernanceGateException exExpand = Assert.Throws<GovernanceGateException>(() => gov.RequestExpandScope(created.Id, ["Docs/a.md"], "expand corrupted"));
        Assert.Equal("SCOPE_CONFIG_CORRUPTED", exExpand.Code);

        GovernanceGateException exApprove = Assert.Throws<GovernanceGateException>(() => gov.ApproveExpandScope(created.Id, approvalText: "approve corrupted"));
        Assert.Equal("SCOPE_CONFIG_CORRUPTED", exApprove.Code);

        GovernanceGateException exReject = Assert.Throws<GovernanceGateException>(() => gov.RejectExpandScope(created.Id, pendingRevisionId: null, reason: "reject corrupted"));
        Assert.Equal("SCOPE_CONFIG_CORRUPTED", exReject.Code);

        // 确认损坏字段未被 Reject/Approve 静默覆写为 []
        TaskItem reloaded = taskRepo.GetTask(created.Id)!;
        Assert.True(reloaded.ScopeConfigCorrupted);
    }

    // 行为: TaskGovernanceService 注入可选 ILogger 后，父单升级消息发送失败、父单唤醒回调异常、子单审批通知投递失败均输出 Warning 日志且不阻断主流程
    [Fact]
    public void GovernanceEscalationAndScopeDecisionNotificationFailures_LogWarningsWithoutBlocking()
    {
        string repoDir = Path.Combine(_rootDir, "repo-gov-warn-log");
        string dataDir = Path.Combine(_rootDir, "data-gov-warn-log");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        string dbPath = Path.Combine(dataDir, "board.db");

        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardProjectConfig config = new()
        {
            RepositoryId = "gov-warn-log-repo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            AllowAgentSelfExpandScope = false
        };
        BoardChangeNotifier notifier = new();
        TaskStorageService storage = new(taskRepo, config, notifier);

        // 1) 父单消息发送失败 + 父单唤醒事件异常 -> 均记 Warning 且不抛出
        CapturingWarningLogger logger = new();
        TaskMessageService realMsgSvc = new(taskRepo, new SqliteTaskMessageRepository(dbPath), notifier);
        TaskGovernanceService govWithRealMsg = new(taskRepo, govRepo, config, storage, notifier, realMsgSvc, logger: logger);
        TaskBoardService board = new(taskRepo, config, notifier, messageService: realMsgSvc, storageService: storage, governanceService: govWithRealMsg);

        TaskItem orphanChild = new()
        {
            Id = 9001,
            ParentTaskId = 999999, // 不存在的父单，触发 SendMessage 抛出 KeyNotFoundException
            Title = "OrphanChild"
        };
        govWithRealMsg.NotifyParentEscalation(orphanChild, "escalation to missing parent");
        Assert.Contains(logger.Entries, e => e.Level == LogLevel.Warning && e.Message.Contains("999999", StringComparison.Ordinal));

        TaskItem parent = board.CreateTask(new CreateTaskRequest { Title = "ParentForWarn", PublishImmediately = true });
        TaskItem child = board.CreateTask(new CreateTaskRequest { Title = "ChildForWarn", ParentTaskId = parent.Id, AllowedScopes = ["Src/**"], PublishImmediately = true });
        govWithRealMsg.ParentEscalationRaised += _ => throw new InvalidOperationException("simulated wake failure");
        govWithRealMsg.NotifyParentEscalation(child, "escalation with throwing event handler");
        Assert.Contains(logger.Entries, e => e.Level == LogLevel.Warning && e.Exception is InvalidOperationException && e.Message.Contains("唤醒", StringComparison.Ordinal));

        // 2) 子单审批通知投递失败 -> ApproveExpandScope 仍成功落库，并记录 Warning 日志
        CapturingWarningLogger childNotifyLogger = new();
        TaskMessageService throwingMsgSvc = new(taskRepo, new ThrowingTaskMessageRepository(), notifier);
        TaskGovernanceService govWithThrowingMsg = new(taskRepo, govRepo, config, storage, notifier, throwingMsgSvc, logger: childNotifyLogger);

        (TaskScopeRevision rev, IReadOnlyList<string> added) = govWithThrowingMsg.ApproveExpandScope(
            child.Id,
            paths: ["Docs/plan.md"],
            reason: "approve despite message failure",
            approvalText: "user approved");
        Assert.Equal(Enum_ScopeRevisionStatus.Approved, rev.Status);
        Assert.Contains("Docs/plan.md", added);
        Assert.Contains(childNotifyLogger.Entries, e => e.Level == LogLevel.Warning && e.Exception is IOException && e.Message.Contains("投递范围审批通知失败", StringComparison.Ordinal));
    }

    // 行为: 拆出的 ReadOnlyWorkspaceGuardService 完整保留 Git status --porcelain -z R/C 双 NUL 路径消费与非 Git 目录扫描回退及基线刷新/清理能力
    [Fact]
    public async Task ReadOnlyWorkspaceGuardService_PreservesGitRenameDualNulAndNonGitFallback()
    {
        // 1) Git 快路径：git mv 产生 `R  new\0old\0` 紧跟新文件，验证双 NUL 消费不串行错解
        string gitRepo = Path.Combine(_rootDir, "ro-guard-git");
        string gitData = Path.Combine(_rootDir, "ro-guard-git-data");
        Directory.CreateDirectory(gitRepo);
        Directory.CreateDirectory(gitData);
        await InitGitRepoAsync(gitRepo);
        File.WriteAllText(Path.Combine(gitRepo, "alpha.txt"), "alpha-v0\n");
        File.WriteAllText(Path.Combine(gitRepo, "keep.txt"), "keep-v0\n");
        await RequireGitAsync(gitRepo, ["add", "."]);
        await RequireGitAsync(gitRepo, ["commit", "-m", "init"]);

        ReadOnlyWorkspaceGuardService gitGuard = new(new BoardProjectConfig
        {
            RepositoryId = "ro-git",
            RepositoryRoot = gitRepo,
            DataDirectory = gitData,
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated
        });
        gitGuard.RecordReadOnlyWorkspaceBaseline(101, "plan:101", gitRepo);
        ReadOnlyWorkspaceVerificationResult cleanGit = gitGuard.VerifyReadOnlyWorkspaceUntampered(101, "plan:101", throwOnViolation: false);
        Assert.True(cleanGit.Passed);

        await RequireGitAsync(gitRepo, ["mv", "alpha.txt", "beta.txt"]);
        File.WriteAllText(Path.Combine(gitRepo, "zebra.txt"), "untracked-after-rename\n");

        ReadOnlyWorkspaceVerificationResult mutatedGit = gitGuard.VerifyReadOnlyWorkspaceUntampered(101, "plan:101", throwOnViolation: false);
        Assert.False(mutatedGit.Passed);
        Assert.Contains("alpha.txt", mutatedGit.DeletedPaths);
        Assert.Contains("beta.txt", mutatedGit.ModifiedPaths);
        Assert.Contains("zebra.txt", mutatedGit.AddedPaths);
        GovernanceGateException gitEx = Assert.Throws<GovernanceGateException>(() => gitGuard.EnsureReadOnlyWorkspaceUntampered(101, "plan:101"));
        Assert.Equal("READ_ONLY_WORKSPACE_MUTATED", gitEx.Code);

        // 2) 非 Git Directory 回退路径：基线采集、篡改检出、共享主干刷新与按工单清理
        string dirRepo = Path.Combine(_rootDir, "ro-guard-dir");
        string dirData = Path.Combine(_rootDir, "ro-guard-dir-data");
        Directory.CreateDirectory(dirRepo);
        Directory.CreateDirectory(dirData);
        File.WriteAllText(Path.Combine(dirRepo, "file.txt"), "v0\n");

        ReadOnlyWorkspaceGuardService dirGuard = new(new BoardProjectConfig
        {
            RepositoryId = "ro-dir",
            RepositoryRoot = dirRepo,
            DataDirectory = dirData,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup
        });
        dirGuard.RecordReadOnlyWorkspaceBaseline(202, "plan:202", dirRepo);
        Assert.True(dirGuard.VerifyReadOnlyWorkspaceUntampered(202, "plan:202", throwOnViolation: false).Passed);

        File.WriteAllText(Path.Combine(dirRepo, "file.txt"), "v1-mutated\n");
        ReadOnlyWorkspaceVerificationResult mutatedDir = dirGuard.VerifyReadOnlyWorkspaceUntampered(202, "plan:202", throwOnViolation: false);
        Assert.False(mutatedDir.Passed);
        Assert.Contains("file.txt", mutatedDir.ModifiedPaths);

        int refreshed = dirGuard.RefreshSharedMainReadOnlyBaselines(dirRepo);
        Assert.Equal(1, refreshed);
        Assert.True(dirGuard.VerifyReadOnlyWorkspaceUntampered(202, "plan:202", throwOnViolation: false).Passed);

        dirGuard.ClearTaskReadOnlyBaselines(202);
        ReadOnlyWorkspaceVerificationResult afterClear = dirGuard.VerifyReadOnlyWorkspaceUntampered(202, "plan:202", throwOnViolation: false);
        Assert.True(afterClear.Passed);
        Assert.False(afterClear.HadBaseline);
    }

    // 行为: TaskModelSourceHelper 统一收口建单、单条更新、批量更新与默认/档位配置同步的 ModelSource 推导且保持完全一致语义
    [Fact]
    public void TaskModelSourceHelper_DeduplicatesCreateUpdateBatchUpdateAndDefaultSync()
    {
        Assert.Equal(BoardCoreConsts.MODEL_SOURCE_DEFAULT, TaskModelSourceHelper.ResolveModelSource(null, null));
        Assert.Equal($"{BoardCoreConsts.MODEL_SOURCE_TIER_PREFIX}pro", TaskModelSourceHelper.ResolveModelSource("auto", "pro"));
        Assert.Equal($"{BoardCoreConsts.MODEL_SOURCE_TIER_PREFIX}lite", TaskModelSourceHelper.ResolveModelSource("tier", "flash_lite"));
        Assert.Equal($"{BoardCoreConsts.MODEL_SOURCE_TIER_PREFIX}flash", TaskModelSourceHelper.ResolveModelSource(null, null, inheritedTagModel: "flash"));
        Assert.Equal(BoardCoreConsts.MODEL_SOURCE_EXPLICIT, TaskModelSourceHelper.ResolveModelSource(null, null, inheritedTagModel: "custom-model"));
        Assert.Equal(BoardCoreConsts.MODEL_SOURCE_EXPLICIT, TaskModelSourceHelper.ResolveModelSource("claude", "pro"));

        string repoDir = Path.Combine(_rootDir, "repo-model-source");
        string dataDir = Path.Combine(_rootDir, "data-model-source");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        SqliteTaskRepository taskRepo = new(Path.Combine(dataDir, "board.db"));
        taskRepo.Initialize();
        BoardProjectConfig config = new()
        {
            RepositoryId = "model-source-repo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            DefaultAdapter = "codex",
            DefaultModel = "gpt-5",
            UserModelTiers = new UserModelTiersConfig
            {
                Pro = new UserModelTierConfig { AdapterName = "claude", Model = "claude-opus" },
                Flash = new UserModelTierConfig { AdapterName = "antigravity", Model = "gemini-flash" }
            }
        };
        TaskBoardService board = new(taskRepo, config, new BoardChangeNotifier());

        TaskItem tDefault = board.CreateTask(new CreateTaskRequest { Title = "DefaultTask" });
        TaskItem tTier = board.CreateTask(new CreateTaskRequest { Title = "TierTask", AdapterName = "auto", Model = "pro" });
        TaskItem tExplicit = board.CreateTask(new CreateTaskRequest { Title = "ExplicitTask", AdapterName = "codex", Model = "o3" });
        Assert.Equal(BoardCoreConsts.MODEL_SOURCE_DEFAULT, tDefault.ModelSource);
        Assert.Equal($"{BoardCoreConsts.MODEL_SOURCE_TIER_PREFIX}pro", tTier.ModelSource);
        Assert.Equal(BoardCoreConsts.MODEL_SOURCE_EXPLICIT, tExplicit.ModelSource);

        // 单条更新：切到 tier:flash 再重置回 default
        TaskItem updatedToFlash = board.UpdateTask(tDefault.Id, new UpdateTaskRequest { Model = "flash" });
        Assert.Equal("antigravity", updatedToFlash.AdapterName);
        Assert.Equal("gemini-flash", updatedToFlash.Model);
        Assert.Equal($"{BoardCoreConsts.MODEL_SOURCE_TIER_PREFIX}flash", updatedToFlash.ModelSource);

        TaskItem resetDefault = board.UpdateTask(tDefault.Id, new UpdateTaskRequest { UseDefaultModel = true });
        Assert.Equal("codex", resetDefault.AdapterName);
        Assert.Equal("gpt-5", resetDefault.Model);
        Assert.Equal(BoardCoreConsts.MODEL_SOURCE_DEFAULT, resetDefault.ModelSource);

        // 批量更新：与单条更新保持完全一致语义
        BatchUpdateTasksResult batchRes = board.BatchUpdateTasks(new BatchUpdateTasksRequest
        {
            TaskIds = [tExplicit.Id],
            AdapterName = "auto",
            Model = "flash"
        });
        Assert.Equal(1, batchRes.UpdatedCount);
        Assert.Equal($"{BoardCoreConsts.MODEL_SOURCE_TIER_PREFIX}flash", batchRes.UpdatedTasks[0].ModelSource);

        // 默认/档位配置变更同步：default 与 tier 均自动同步，explicit 保持不变
        TaskItem tExplicitStay = board.CreateTask(new CreateTaskRequest { Title = "StayExplicit", AdapterName = "codex", Model = "pinned-model" });
        EffectiveModelDefaultsSnapshot oldSnap = new()
        {
            DefaultAdapter = "codex",
            DefaultModel = "gpt-5",
            TierResolutions = new Dictionary<string, (string AdapterName, string Model)>(StringComparer.OrdinalIgnoreCase)
            {
                ["pro"] = ("claude", "claude-opus"),
                ["flash"] = ("antigravity", "gemini-flash")
            }
        };
        EffectiveModelDefaultsSnapshot newSnap = new()
        {
            DefaultAdapter = "paseo",
            DefaultModel = "gpt-5.4",
            TierResolutions = new Dictionary<string, (string AdapterName, string Model)>(StringComparer.OrdinalIgnoreCase)
            {
                ["pro"] = ("claude", "claude-opus-next"),
                ["flash"] = ("antigravity", "gemini-flash-next")
            }
        };

        int synced = board.SyncUnstartedTaskModelsForDefaultChange(oldSnap, newSnap);
        Assert.Equal(3, synced);
        Assert.Equal("gpt-5.4", taskRepo.GetTask(tDefault.Id)!.Model);
        Assert.Equal("claude-opus-next", taskRepo.GetTask(tTier.Id)!.Model);
        Assert.Equal("gemini-flash-next", taskRepo.GetTask(tExplicit.Id)!.Model);
        Assert.Equal("pinned-model", taskRepo.GetTask(tExplicitStay.Id)!.Model);
    }

    private sealed record CapturedLogEntry(LogLevel Level, string Message, Exception? Exception);

    private sealed class CapturingWarningLogger : ILogger
    {
        public ConcurrentQueue<CapturedLogEntry> Entries { get; } = new();
        public IDisposable? BeginScope<TState>(TState state) where TState : notnull => null;
        public bool IsEnabled(LogLevel logLevel) => true;
        public void Log<TState>(LogLevel logLevel, EventId eventId, TState state, Exception? exception, Func<TState, Exception?, string> formatter)
        {
            Entries.Enqueue(new CapturedLogEntry(logLevel, formatter(state, exception), exception));
        }
    }

    private sealed class ThrowingTaskMessageRepository : ITaskMessageRepository
    {
        public long InsertMessage(TaskMessage message) => throw new IOException("simulated db message write failure");
        public IReadOnlyList<TaskMessage> GetMessages(long taskId, bool unreadOnly = false, int limit = 200) => [];
        public IReadOnlyDictionary<long, int> GetUnreadCountsByTask() => new Dictionary<long, int>();
        public int MarkMessagesRead(long taskId, IReadOnlyList<long>? messageIds, DateTimeOffset atUtc) => 0;
        public int MarkMessagesAcked(long taskId, IReadOnlyList<long>? messageIds, DateTimeOffset atUtc) => 0;
        public IReadOnlyList<TaskMessage> GetUnreadByKind(long taskId, Enum_MessageKind kind) => [];
    }
}
