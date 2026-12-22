using System.Collections.Concurrent;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Adapters.RemoteBridge;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class DeepGovernancePhase2RoutingAndEagerTests : IDisposable
{
    private readonly string _tempRoot;

    public DeepGovernancePhase2RoutingAndEagerTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-dg2-{Guid.NewGuid():N}");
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
            // 忽略临时目录文件占用清理异常。
        }
    }

    // 行为: AgentBoard/ReviewPolicy=Agent交卷内联自检登记，保留NeedsChanges/RequiredHuman/IndependentDiffReview严格拦截
    [Fact]
    public async Task InlineSelfReview_AutoRecordsOnAgentPolicy_AndPreservesStrictGuards()
    {
        string repoDir = Path.Combine(_tempRoot, "dir-inline-review");
        string dataDir = Path.Combine(_tempRoot, "data-inline-review");
        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        File.WriteAllText(Path.Combine(repoDir, "src", "app.txt"), "v0\n", Encoding.UTF8);

        BoardProjectConfig config = new()
        {
            RepositoryId = "repo-inline-1",
            RepositoryName = "DirInlineRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = Path.Combine(_tempRoot, "wt-inline-review"),
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            ReviewPolicy = Enum_ReviewPolicy.Agent,
            EnableAsyncSubmitVerification = false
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
        TaskExecutionCoordinator coordinator = new(
            board,
            gitManager: null,
            new HarnessAdapterRegistry([]),
            new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            vcsProvider: vcs,
            governanceService: gov);
        BoardMcpToolDispatcher mcp = new(
            board,
            coordinator,
            new HarnessAdapterRegistry([]),
            new SessionWakeHub(notifier),
            vcsProvider: vcs,
            governanceService: gov);

        // 1) ReviewPolicy=Agent 且无先验审阅 -> 通过 board_submit_for_merge 附带 selfReviewSummary + reviewFindings 一次完成交卷
        TaskItem t1 = board.CreateTask(new CreateTaskRequest
        {
            Title = "内联自检一次交卷",
            AutoMerge = false,
            AllowedScopes = ["src/**"],
            PublishImmediately = true
        });
        TaskItem claimed1 = board.TryClaimNextQueuedTask(x => x.Id == t1.Id)!;
        VcsWorkspaceLease lease1 = await vcs.IsolateAsync(claimed1, CancellationToken.None);
        board.BindExecutionContext(claimed1.Id, "sess-inline-1", claimed1.Title, lease1.BranchName, lease1.WorkspacePath);
        board.BindWorktreeLocation(claimed1.Id, lease1.BranchName, lease1.WorkspacePath, lease1.BaselineId);
        File.WriteAllText(Path.Combine(lease1.WorkspacePath, "src", "app.txt"), "v1\n", Encoding.UTF8);

        string submitRpc = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new
            {
                name = "board_submit_for_merge",
                arguments = new
                {
                    taskId = claimed1.Id,
                    summary = "完成改动",
                    selfReviewSummary = "已核对边界与错误路径",
                    reviewFindings = new[] { "无高风险问题" }
                }
            }
        });
        string? submitResp = await mcp.HandleJsonRpcAsync(submitRpc, CancellationToken.None);
        Assert.NotNull(submitResp);
        using (JsonDocument doc = JsonDocument.Parse(submitResp!))
        {
            Assert.False(doc.RootElement.GetProperty("result").GetProperty("isError").GetBoolean());
        }

        TaskReviewRecord? inlineReview = gov.GetGovernanceDetail(claimed1.Id).LatestReview;
        Assert.NotNull(inlineReview);
        Assert.Equal(Enum_ReviewVerdict.Passed, inlineReview!.Verdict);
        Assert.Equal("agent-submit-inline", inlineReview.Reviewer);
        Assert.Equal("agent", inlineReview.ReviewerRole);
        Assert.Contains("无高风险问题", inlineReview.Findings);

        // 2) 当前指纹已有 NeedsChanges 审阅记录 -> 严禁内联覆盖，必须抛出 REVIEW_NOT_PASSED
        TaskItem t2 = board.CreateTask(new CreateTaskRequest
        {
            Title = "NeedsChanges拦截测试",
            AutoMerge = false,
            AllowedScopes = ["src/**"],
            PublishImmediately = true
        });
        TaskItem claimed2 = board.TryClaimNextQueuedTask(x => x.Id == t2.Id)!;
        VcsWorkspaceLease lease2 = await vcs.IsolateAsync(claimed2, CancellationToken.None);
        board.BindExecutionContext(claimed2.Id, "sess-inline-2", claimed2.Title, lease2.BranchName, lease2.WorkspacePath);
        board.BindWorktreeLocation(claimed2.Id, lease2.BranchName, lease2.WorkspacePath, lease2.BaselineId);
        File.WriteAllText(Path.Combine(lease2.WorkspacePath, "src", "app.txt"), "v2\n", Encoding.UTF8);

        VcsCandidateSnapshot cand2 = await vcs.CaptureCandidateAsync(board.GetTaskDetail(claimed2.Id)!.Task, CancellationToken.None);
        gov.RecordReview(claimed2.Id, Enum_ReviewVerdict.NeedsChanges, cand2.BaselineId, cand2.Fingerprint, cand2.Files, null, "需修复空指针", ["null check"], "independent-reviewer", "agent");

        GovernanceGateException blockedEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coordinator.SubmitTaskDeliverableAsync(claimed2.Id, "attempt bypass", CancellationToken.None));
        Assert.Equal("REVIEW_NOT_PASSED", blockedEx.Code);
        Assert.Equal("independent-reviewer", gov.GetGovernanceDetail(claimed2.Id).LatestReview!.Reviewer);

        // 3) IndependentDiffReview.Enabled == true 时不降级为内联自检（仍拦截 REVIEW_REQUIRED）
        TaskItem t3 = board.CreateTask(new CreateTaskRequest
        {
            Title = "独立审阅与RequiredHuman保持严格",
            AutoMerge = false,
            AllowedScopes = ["src/**"],
            PublishImmediately = true
        });
        TaskItem claimed3 = board.TryClaimNextQueuedTask(x => x.Id == t3.Id)!;
        VcsWorkspaceLease lease3 = await vcs.IsolateAsync(claimed3, CancellationToken.None);
        board.BindExecutionContext(claimed3.Id, "sess-inline-3", claimed3.Title, lease3.BranchName, lease3.WorkspacePath);
        board.BindWorktreeLocation(claimed3.Id, lease3.BranchName, lease3.WorkspacePath, lease3.BaselineId);
        File.WriteAllText(Path.Combine(lease3.WorkspacePath, "src", "app.txt"), "v3\n", Encoding.UTF8);

        config.IndependentDiffReview.Enabled = true;
        GovernanceGateException indEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coordinator.SubmitTaskDeliverableAsync(claimed3.Id, "submit with independent review on", CancellationToken.None));
        Assert.Equal("REVIEW_REQUIRED", indEx.Code);

        // 4) RequiredHuman 仍严格要求人工审阅
        config.IndependentDiffReview.Enabled = false;
        config.ReviewPolicy = Enum_ReviewPolicy.RequiredHuman;
        GovernanceGateException humanEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coordinator.SubmitTaskDeliverableAsync(claimed3.Id, "submit under RequiredHuman", CancellationToken.None));
        Assert.Equal("REVIEW_REQUIRED", humanEx.Code);
    }

    // 行为: AgentBoard/5大Harness SupportsPerSessionMcpBinding矩阵与Paseo/CLI绑定传递
    [Fact]
    public async Task FiveHarnesses_PerSessionMcpBindingMatrix_AndLaunchBindingsWork()
    {
        // 1) 5 大 Harness + Generic 能力位矩阵
        Assert.True(HarnessPromptProfile.Paseo.SupportsPerSessionMcpBinding);
        Assert.True(HarnessPromptProfile.ClaudeCode.SupportsPerSessionMcpBinding);
        Assert.True(HarnessPromptProfile.Codex.SupportsPerSessionMcpBinding);
        Assert.False(HarnessPromptProfile.Antigravity.SupportsPerSessionMcpBinding);
        Assert.False(HarnessPromptProfile.RemoteBridge.SupportsPerSessionMcpBinding);
        Assert.False(HarnessPromptProfile.Generic.SupportsPerSessionMcpBinding);

        Assert.True(new HarnessCapabilities { PromptProfile = HarnessPromptProfile.Paseo }.SupportsPerSessionMcpBinding);
        Assert.True(new HarnessCapabilities { PromptProfile = HarnessPromptProfile.ClaudeCode }.SupportsPerSessionMcpBinding);
        Assert.True(new HarnessCapabilities { PromptProfile = HarnessPromptProfile.Codex }.SupportsPerSessionMcpBinding);
        Assert.False(new HarnessCapabilities { PromptProfile = HarnessPromptProfile.Antigravity }.SupportsPerSessionMcpBinding);
        Assert.False(new HarnessCapabilities { PromptProfile = HarnessPromptProfile.RemoteBridge }.SupportsPerSessionMcpBinding);
        Assert.False(HarnessCapabilities.CreateDefault("custom").SupportsPerSessionMcpBinding);

        // 2) PaseoHarnessAdapter 附加 --label agentboard_repo / agentboard_profile
        string repoRoot = _tempRoot;
        RecordingPaseoCliRunner paseoRunner = new();
        paseoRunner.Enqueue(new PaseoCliResult(0, "[]", string.Empty));
        paseoRunner.Enqueue(new PaseoCliResult(0, "[]", string.Empty));
        paseoRunner.Enqueue(new PaseoCliResult(1, string.Empty, "no project"));
        paseoRunner.Enqueue(new PaseoCliResult(0, """{"agent":{"id":"ag_bind_1"}}""", string.Empty));
        PaseoHarnessAdapter paseo = new(paseoRunner, repoRoot);
        Assert.True(paseo.Capabilities.SupportsPerSessionMcpBinding);

        AdapterLaunchResult paseoLaunch = await paseo.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 88, Title = "Paseo绑定测试", Model = "flash" },
            SessionTitle = "[#88][Dev] Paseo绑定测试",
            Prompt = "run test",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            RepositoryRoot = repoRoot,
            WorktreePath = repoRoot,
            RepositoryId = "repo-alpha-123",
            ToolProfile = AdapterConsts.TOOL_PROFILE_WORKER
        }, CancellationToken.None);
        Assert.Equal("ag_bind_1", paseoLaunch.SessionId);
        IReadOnlyList<string> runArgs = paseoRunner.Invocations.Last();
        Assert.Contains($"{AdapterConsts.PASEO_REPO_LABEL_KEY}=repo-alpha-123", runArgs);
        Assert.Contains($"{AdapterConsts.PASEO_PROFILE_LABEL_KEY}={AdapterConsts.TOOL_PROFILE_WORKER}", runArgs);

        // 3) CliHarnessAdapter 向子进程注入 AGENTBOARD_REPO_ID / AGENTBOARD_TASK_ID / AGENTBOARD_TOOL_PROFILE（Windows 使用轻量 .cmd，零冷启 powershell）
        string envOutPath = Path.Combine(_tempRoot, "cli-env-capture.txt");
        string scriptPath;
        if (OperatingSystem.IsWindows())
        {
            scriptPath = Path.Combine(_tempRoot, "capture-env.cmd");
            File.WriteAllText(
                scriptPath,
                $"@echo off\r\n>\"{envOutPath}\" echo REPO=%AGENTBOARD_REPO_ID%\r\n>>\"{envOutPath}\" echo TASK=%AGENTBOARD_TASK_ID%\r\n>>\"{envOutPath}\" echo PROFILE=%AGENTBOARD_TOOL_PROFILE%\r\n",
                Encoding.ASCII);
        }
        else
        {
            scriptPath = Path.Combine(_tempRoot, "capture-env.sh");
            File.WriteAllText(
                scriptPath,
                $"#!/bin/sh\nprintf 'REPO=%s\\nTASK=%s\\nPROFILE=%s\\n' \"$AGENTBOARD_REPO_ID\" \"$AGENTBOARD_TASK_ID\" \"$AGENTBOARD_TOOL_PROFILE\" > \"{envOutPath}\"\n",
                Encoding.UTF8);
            File.SetUnixFileMode(scriptPath, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
        }

        CliHarnessAdapter cliAdapter = new(new CliHarnessProfile
        {
            Name = AdapterConsts.ADAPTER_CLAUDE_CODE,
            Executable = scriptPath,
            ArgumentTemplates = ["{prompt}"],
            PromptProfile = HarnessPromptProfile.ClaudeCode
        }, repoRoot);
        Assert.True(cliAdapter.Capabilities.SupportsPerSessionMcpBinding);

        AdapterLaunchResult cliLaunch = await cliAdapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 99, Title = "CLI环境注入", Model = "sonnet" },
            SessionTitle = "[#99][Dev] CLI环境注入",
            Prompt = "hello",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            RepositoryRoot = repoRoot,
            WorktreePath = repoRoot,
            RepositoryId = "repo-cli-456",
            ToolProfile = AdapterConsts.TOOL_PROFILE_WORKER
        }, CancellationToken.None);

        DateTimeOffset deadline = DateTimeOffset.UtcNow.AddSeconds(20);
        while (DateTimeOffset.UtcNow < deadline)
        {
            AdapterSessionStatus st = await cliAdapter.GetSessionStatusAsync(cliLaunch.SessionId, CancellationToken.None);
            if (st.RunState != Enum_SessionRunState.Running && File.Exists(envOutPath))
            {
                break;
            }

            await Task.Delay(30);
        }

        Assert.True(File.Exists(envOutPath), "CLI 测试脚本未写出环境变量捕获文件");
        string captured = File.ReadAllText(envOutPath);
        Assert.Contains("REPO=repo-cli-456", captured, StringComparison.Ordinal);
        Assert.Contains("TASK=99", captured, StringComparison.Ordinal);
        Assert.Contains("PROFILE=worker", captured, StringComparison.Ordinal);

        // 4) 验证 paseo-agent-board 改为 injectAgentBoardContext 写入 request.env（不再注入 mcpServers）并注册 agent.permission.before 白名单守卫
        string repoSourceRoot = ResolveRepoRoot();
        string paseoBoardTs = File.ReadAllText(Path.Combine(repoSourceRoot, "paseo-agent-board", "server", "board.ts"));
        string paseoIndexTs = File.ReadAllText(Path.Combine(repoSourceRoot, "paseo-agent-board", "index.server.ts"));
        Assert.Contains("injectAgentBoardContext", paseoBoardTs, StringComparison.Ordinal);
        Assert.Contains("AGENTBOARD_REPO_ID", paseoBoardTs, StringComparison.Ordinal);
        Assert.Contains("AGENTBOARD_TASK_ID", paseoBoardTs, StringComparison.Ordinal);
        Assert.Contains("AGENTBOARD_ROLE", paseoBoardTs, StringComparison.Ordinal);
        Assert.Contains("AGENTBOARD_TOOL_PROFILE", paseoBoardTs, StringComparison.Ordinal);
        Assert.Contains("AGENTBOARD_SESSION_ID", paseoBoardTs, StringComparison.Ordinal);
        Assert.Contains("AGENTBOARD_SERVER_URL", paseoBoardTs, StringComparison.Ordinal);
        Assert.Contains("handleAgentPermissionBefore", paseoBoardTs, StringComparison.Ordinal);
        Assert.Contains("agentboard_source", paseoBoardTs, StringComparison.Ordinal);
        Assert.Contains("[&;|><`\\r\\n\\0]", paseoBoardTs, StringComparison.Ordinal);
        Assert.DoesNotContain("injectAgentBoardMcp", paseoBoardTs, StringComparison.Ordinal);
        Assert.DoesNotContain("AGENTBOARD_MCP_SERVER_NAME", paseoBoardTs, StringComparison.Ordinal);
        Assert.DoesNotContain("url: `${serverUrl}/mcp", paseoBoardTs, StringComparison.Ordinal);
        Assert.Contains("server.addHook(\"agent.open.before\", injectAgentBoardContext)", paseoIndexTs, StringComparison.Ordinal);
        Assert.Contains("server.addHook(\"agent.permission.before\", handleAgentPermissionBefore)", paseoIndexTs, StringComparison.Ordinal);
    }

    // 行为: AgentBoard/McpStdioBridge转发绑定Header并支持capabilities.roots有界roots/list发现与超时回退
    [Fact]
    public async Task McpStdioBridge_ForwardsHeaders_AndHandlesRootsDiscoveryAndBoundedTimeoutFallback()
    {
        string targetWorkspace = Path.Combine(_tempRoot, "antigravity-ws");
        string fallbackCwd = Path.Combine(_tempRoot, "fallback-cwd");
        Directory.CreateDirectory(targetWorkspace);
        Directory.CreateDirectory(fallbackCwd);
        string fileRootUri = new Uri(targetWorkspace).AbsoluteUri;

        // 场景 A: 客户端声明 capabilities.roots 并回复 roots/list -> X-AgentBoard-Cwd 采用首个 file:// root，同时附带 Repo 与 ToolProfile 头
        ConcurrentQueue<CapturedHttpHeaders> capturedA = new();
        using HttpClient httpA = new(new RecordingMcpHttpHandler(capturedA));
        McpBridgeSessionState stateA = new()
        {
            ExplicitRepoIdOverride = "repo-env-1",
            ExplicitToolProfileOverride = "worker",
            FallbackCwdOverride = fallbackCwd,
            RootsRequestTimeout = TimeSpan.FromMilliseconds(500)
        };

        await using InteractiveStdioPair stdioA = new();
        using SemaphoreSlim stdoutLockA = new(1, 1);
        using SemaphoreSlim startupLockA = new(1, 1);
        Task loopA = McpStdioBridge.RunStreamLoopAsync(
            stdioA.ServerIn,
            stdioA.ServerOut,
            httpA,
            stdoutLockA,
            startupLockA,
            stateA,
            "http://127.0.0.1:18490",
            autoStartServer: false,
            autoStartRepoPath: null,
            userHomePath: null,
            isHandshakeDone: () => true,
            markHandshakeDone: () => { },
            resetHandshake: () => { },
            CancellationToken.None);

        await stdioA.ClientWriteLineAsync("""{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{"roots":{"listChanged":true}}}}""");
        string? initReply = await stdioA.ClientReadLineAsync(TimeSpan.FromSeconds(5));
        Assert.NotNull(initReply);

        await stdioA.ClientWriteLineAsync("""{"jsonrpc":"2.0","method":"notifications/initialized","params":{}}""");
        string? rootsReqLine = await stdioA.ClientReadLineAsync(TimeSpan.FromSeconds(5));
        Assert.NotNull(rootsReqLine);
        using (JsonDocument rootsReqDoc = JsonDocument.Parse(rootsReqLine!))
        {
            Assert.Equal("roots/list", rootsReqDoc.RootElement.GetProperty("method").GetString());
            string rootsReqId = rootsReqDoc.RootElement.GetProperty("id").GetString()!;
            string rootsReply = JsonSerializer.Serialize(new
            {
                jsonrpc = "2.0",
                id = rootsReqId,
                result = new
                {
                    roots = new object[]
                    {
                        new { uri = "https://ignored.example/non-file" },
                        new { uri = fileRootUri }
                    }
                }
            });
            await stdioA.ClientWriteLineAsync(rootsReply);
        }

        await stdioA.ClientWriteLineAsync("""{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}""");
        string? listReply = await stdioA.ClientReadLineAsync(TimeSpan.FromSeconds(5));
        Assert.NotNull(listReply);

        stdioA.CompleteClientInput();
        await loopA;

        CapturedHttpHeaders lastCall = capturedA.Last();
        Assert.Equal("repo-env-1", lastCall.RepoHeader);
        Assert.Equal("worker", lastCall.ToolProfileHeader);
        Assert.Equal(Path.GetFullPath(targetWorkspace), Path.GetFullPath(lastCall.CwdHeader!));

        // 场景 B: 客户端声明 capabilities.roots 但永不回复 roots/list -> 命中短超时上限并安全回退 fallbackCwd
        ConcurrentQueue<CapturedHttpHeaders> capturedB = new();
        using HttpClient httpB = new(new RecordingMcpHttpHandler(capturedB));
        McpBridgeSessionState stateB = new()
        {
            FallbackCwdOverride = fallbackCwd,
            RootsRequestTimeout = TimeSpan.FromMilliseconds(120)
        };

        await using InteractiveStdioPair stdioB = new();
        using SemaphoreSlim stdoutLockB = new(1, 1);
        using SemaphoreSlim startupLockB = new(1, 1);
        Task loopB = McpStdioBridge.RunStreamLoopAsync(
            stdioB.ServerIn,
            stdioB.ServerOut,
            httpB,
            stdoutLockB,
            startupLockB,
            stateB,
            "http://127.0.0.1:18490",
            autoStartServer: false,
            autoStartRepoPath: null,
            userHomePath: null,
            isHandshakeDone: () => true,
            markHandshakeDone: () => { },
            resetHandshake: () => { },
            CancellationToken.None);

        await stdioB.ClientWriteLineAsync("""{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{"roots":{}}}}""");
        Assert.NotNull(await stdioB.ClientReadLineAsync(TimeSpan.FromSeconds(5)));

        await stdioB.ClientWriteLineAsync("""{"jsonrpc":"2.0","method":"notifications/initialized","params":{}}""");
        // 读取 bridge 发出的 roots/list 但故意不回复，立即发送 tools/list 验证有界超时回退
        string? ignoredRootsReq = await stdioB.ClientReadLineAsync(TimeSpan.FromSeconds(5));
        Assert.Contains("roots/list", ignoredRootsReq!, StringComparison.Ordinal);

        await stdioB.ClientWriteLineAsync("""{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}""");
        string? listReplyB = await stdioB.ClientReadLineAsync(TimeSpan.FromSeconds(5));
        Assert.NotNull(listReplyB);

        stdioB.CompleteClientInput();
        await loopB;

        CapturedHttpHeaders lastCallB = capturedB.Last();
        Assert.Null(stateB.ResolvedRootCwd);
        Assert.Equal(Path.GetFullPath(fallbackCwd), Path.GetFullPath(lastCallB.CwdHeader!));
    }

    // 行为: AgentBoard/多仓库确定性路由（args>repoHeader>sessionId>cwd最长前缀>active）跨Git/Directory/InPlace与UNREGISTERED_WORKSPACE_REPO防漂移
    [Fact]
    public async Task MultiRepoRouting_DeterministicPriority_BoundaryGuard_AndUnregisteredCwdRejection()
    {
        string userHome = Path.Combine(_tempRoot, "user-home");
        string repoAPath = Path.Combine(_tempRoot, "Repo");
        string repoBPath = Path.Combine(_tempRoot, "Repo2"); // 与 Repo 共享字符串前缀，验证路径分隔符边界防护
        string nestedSubRepoPath = Path.Combine(repoAPath, "SubPackage"); // 嵌套在 Repo 下的独立仓库，验证最长前缀优先
        string dirRepoPath = Path.Combine(_tempRoot, "DirProject");
        string unregisteredProjectPath = Path.Combine(_tempRoot, "UnregisteredApp");
        Directory.CreateDirectory(unregisteredProjectPath);

        (BoardRepositoryManager manager, MultiRepoMcpDispatcher dispatcher) = CreateManagerAndDispatcher(userHome);
        manager.InitializeFromStartup(explicitRepoPath: null);

        BoardRepositorySummary repoA = await manager.AddOrCreateRepositoryAsync(
            repoAPath,
            name: "RepoA",
            createDirectory: true,
            initializeGit: true,
            activate: true);
        BoardRepositorySummary repoB = await manager.AddOrCreateRepositoryAsync(
            repoBPath,
            name: "RepoB",
            createDirectory: true,
            initializeGit: true,
            activate: false);
        BoardRepositorySummary nestedRepo = await manager.AddOrCreateRepositoryAsync(
            nestedSubRepoPath,
            name: "NestedSub",
            createDirectory: true,
            initializeGit: false,
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.InPlaceBackup,
            activate: false);
        BoardRepositorySummary dirRepo = await manager.AddOrCreateRepositoryAsync(
            dirRepoPath,
            name: "DirProject",
            createDirectory: true,
            initializeGit: false,
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: false);

        // 为每个仓库写入唯一标记工单并在 RepoB 绑定会话 ID
        BoardRepositoryContext ctxA = manager.ResolveRequiredContext(repoA.Id);
        BoardRepositoryContext ctxB = manager.ResolveRequiredContext(repoB.Id);
        BoardRepositoryContext ctxNested = manager.ResolveRequiredContext(nestedRepo.Id);
        BoardRepositoryContext ctxDir = manager.ResolveRequiredContext(dirRepo.Id);

        ctxA.BoardService.CreateTask(new CreateTaskRequest { Title = "MARKER_REPO_A", PublishImmediately = true });
        TaskItem taskB = ctxB.BoardService.CreateTask(new CreateTaskRequest { Title = "MARKER_REPO_B", PublishImmediately = true });
        ctxB.BoardService.BindExecutionContext(taskB.Id, "sess-repo-b-primary", "B Primary", "task/t-1", repoBPath);
        ctxB.BoardService.RegisterAssociatedSession(taskB.Id, "sess-repo-b-history");
        ctxNested.BoardService.CreateTask(new CreateTaskRequest { Title = "MARKER_NESTED_SUB", PublishImmediately = true });
        ctxDir.BoardService.CreateTask(new CreateTaskRequest { Title = "MARKER_DIR_PROJECT", PublishImmediately = true });

        // UI 当前激活仓库固定为 RepoA
        Assert.Equal(repoA.Id, manager.GetActiveRepositoryId());

        // 1) BoardRepositoryManager 反查：SessionId（主会话 + 历史会话）与 WorkspacePath（Git Worktree / Repo2边界 / 最长前缀 / Directory 隔离快照）
        Assert.Equal(repoB.Id, manager.TryResolveRepoIdBySessionId("sess-repo-b-primary"));
        Assert.Equal(repoB.Id, manager.TryResolveRepoIdBySessionId("sess-repo-b-history"));
        Assert.Null(manager.TryResolveRepoIdBySessionId("unknown-session-id"));

        Assert.Equal(repoA.Id, manager.TryResolveRepoIdByWorkspacePath(Path.Combine(repoAPath, "src")));
        Assert.Equal(repoB.Id, manager.TryResolveRepoIdByWorkspacePath(repoBPath));
        Assert.Equal(repoB.Id, manager.TryResolveRepoIdByWorkspacePath(Path.Combine(ctxB.Config.ResolveWorktreeRootPath(), "pool-0")));
        Assert.Equal(nestedRepo.Id, manager.TryResolveRepoIdByWorkspacePath(Path.Combine(nestedSubRepoPath, "lib")));
        Assert.Equal(dirRepo.Id, manager.TryResolveRepoIdByWorkspacePath(Path.Combine(ctxDir.Config.ResolveWorktreeRootPath(), "snapshot-task-1")));
        Assert.Null(manager.TryResolveRepoIdByWorkspacePath(unregisteredProjectPath));

        // 2) 会话 initialize 绑定 RepoB，随后切换 UI 活跃仓到 RepoA，不传 args.repoId 仍稳定命中 RepoB（不漂移）
        McpJsonRpcHttpResult initB = await dispatcher.HandleHttpJsonRpcAsync(
            """{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{}}}""",
            sessionIdHeader: null,
            new McpRequestContext(RepoId: repoB.Id, ToolProfile: AdapterConsts.TOOL_PROFILE_WORKER),
            CancellationToken.None);
        Assert.NotNull(initB.SessionId);

        string listFromBoundSession = await CallToolTextAsync(dispatcher, initB.SessionId, null, "board_list_tasks", new { });
        Assert.Contains("MARKER_REPO_B", listFromBoundSession, StringComparison.Ordinal);
        Assert.DoesNotContain("MARKER_REPO_A", listFromBoundSession, StringComparison.Ordinal);

        // 3) 显式参数 args.repoId 优先级最高，可覆盖会话绑定的 RepoB
        string listExplicitOverride = await CallToolTextAsync(dispatcher, initB.SessionId, null, "board_list_tasks", new { repoId = dirRepo.Id });
        Assert.Contains("MARKER_DIR_PROJECT", listExplicitOverride, StringComparison.Ordinal);

        // 4) 通过 sessionId 反查路由（即便无 repoId 且 cwd 指向 RepoA，sessionId 优先命中 RepoB）
        string listBySession = await CallToolTextAsync(
            dispatcher,
            sessionId: null,
            new McpRequestContext(AdapterSessionId: "sess-repo-b-primary", ClientCwd: repoAPath),
            "board_list_tasks",
            new { });
        Assert.Contains("MARKER_REPO_B", listBySession, StringComparison.Ordinal);

        // 5) 手动 Paseo 会话（sessionId 未绑定任何工单）无缝回退到 cwd 路由（命中 Directory 隔离快照目录 -> DirProject）
        string listByDirSnapshotCwd = await CallToolTextAsync(
            dispatcher,
            sessionId: null,
            new McpRequestContext(
                AdapterSessionId: "paseo-manual-untracked",
                ClientCwd: Path.Combine(ctxDir.Config.ResolveWorktreeRootPath(), "snapshot-task-7")),
            "board_list_tasks",
            new { });
        Assert.Contains("MARKER_DIR_PROJECT", listByDirSnapshotCwd, StringComparison.Ordinal);

        // 6) 显式未登记项目 cwd 调用仓库级工具 -> 严格返回 UNREGISTERED_WORKSPACE_REPO，绝不静默落到 UI 激活的 RepoA
        McpJsonRpcHttpResult unregisteredRes = await dispatcher.HandleHttpJsonRpcAsync(
            """{"jsonrpc":"2.0","id":10,"method":"tools/call","params":{"name":"board_list_tasks","arguments":{}}}""",
            sessionIdHeader: null,
            new McpRequestContext(ClientCwd: unregisteredProjectPath),
            CancellationToken.None);
        using (JsonDocument errDoc = JsonDocument.Parse(unregisteredRes.ResponseJson!))
        {
            JsonElement resEl = errDoc.RootElement.GetProperty("result");
            Assert.True(resEl.GetProperty("isError").GetBoolean());
            Assert.Equal(
                McpSessionStore.UNREGISTERED_WORKSPACE_REPO_CODE,
                resEl.GetProperty("structuredContent").GetProperty("code").GetString());
            string errText = resEl.GetProperty("content")[0].GetProperty("text").GetString()!;
            Assert.Contains("UNREGISTERED_WORKSPACE_REPO", errText, StringComparison.Ordinal);
            Assert.Contains("agentboard repo add", errText, StringComparison.Ordinal);
        }

        // 6b) X-AgentBoard-Root-Session 仅可用于反查 repoId，严禁用于隐式绑定写 taskId
        McpJsonRpcHttpResult rootOnlyListRes = await dispatcher.HandleHttpJsonRpcAsync(
            """{"jsonrpc":"2.0","id":101,"method":"tools/call","params":{"name":"board_list_tasks","arguments":{}}}""",
            sessionIdHeader: null,
            new McpRequestContext(RootAdapterSessionId: "sess-repo-b-primary"),
            CancellationToken.None);
        Assert.Contains("MARKER_REPO_B", rootOnlyListRes.ResponseJson!, StringComparison.Ordinal);

        // 7) 未登记 cwd 下调用全局工具 board_manage_repositories(action="list") 仍正常可用，显式传 args.repoId 也正常可用
        string globalListText = await CallToolTextAsync(
            dispatcher,
            sessionId: null,
            new McpRequestContext(ClientCwd: unregisteredProjectPath),
            "board_manage_repositories",
            new { action = "list" });
        Assert.Contains(repoA.Id, globalListText, StringComparison.Ordinal);

        // 8) 通用非项目 cwd（如用户主目录）或空 cwd 安全回退 ActiveRepositoryId（RepoA）
        string userHomeCwdText = await CallToolTextAsync(
            dispatcher,
            sessionId: null,
            new McpRequestContext(ClientCwd: Environment.GetFolderPath(Environment.SpecialFolder.UserProfile)),
            "board_list_tasks",
            new { });
        Assert.Contains("MARKER_REPO_A", userHomeCwdText, StringComparison.Ordinal);
    }

    // 行为: AgentBoard/Eager工具分级瘦身、Worker Profile裁剪与28KB Schema预算校验
    [Fact]
    public async Task McpToolCatalog_EagerAndWorkerProfile_FilterCorrectlyAndStayUnder28KbBudget()
    {
        IReadOnlyList<string> allModelVisible = McpToolCatalog.GetModelVisibleToolNames();
        IReadOnlyList<string> eagerTools = McpToolCatalog.GetEagerModelVisibleToolNames();
        IReadOnlyList<string> workerTools = McpToolCatalog.GetWorkerProfileToolNames();

        Assert.True(allModelVisible.Count > eagerTools.Count, "Eager 列表应明显瘦身于全量模型可见工具");
        Assert.Equal(20, eagerTools.Count);
        Assert.Equal(13, workerTools.Count);
        Assert.All(workerTools, name => Assert.Contains(name, allModelVisible));
        Assert.All(
            workerTools.Where(name => !string.Equals(name, "board_manage_checkpoints", StringComparison.Ordinal)),
            name => Assert.Contains(name, eagerTools));
        Assert.DoesNotContain("board_manage_checkpoints", eagerTools);

        // 校验 profile=worker 经由 MultiRepoMcpDispatcher tools/list 实际生效（含会话级与单次请求级覆盖）
        string userHome = Path.Combine(_tempRoot, "user-home-profile");
        (BoardRepositoryManager manager, MultiRepoMcpDispatcher dispatcher) = CreateManagerAndDispatcher(userHome);
        manager.InitializeFromStartup(explicitRepoPath: null);

        McpJsonRpcHttpResult workerInit = await dispatcher.HandleHttpJsonRpcAsync(
            """{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{}}}""",
            sessionIdHeader: null,
            new McpRequestContext(ToolProfile: AdapterConsts.TOOL_PROFILE_WORKER),
            CancellationToken.None);

        McpJsonRpcHttpResult workerListRes = await dispatcher.HandleHttpJsonRpcAsync(
            """{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}""",
            sessionIdHeader: workerInit.SessionId,
            requestContext: null,
            CancellationToken.None);

        using JsonDocument workerDoc = JsonDocument.Parse(workerListRes.ResponseJson!);
        List<string> returnedWorkerToolNames = workerDoc.RootElement
            .GetProperty("result")
            .GetProperty("tools")
            .EnumerateArray()
            .Select(t => t.GetProperty("name").GetString()!)
            .ToList();

        Assert.Equal(workerTools.Count, returnedWorkerToolNames.Count);
        Assert.Contains("board_submit_for_merge", returnedWorkerToolNames);
        Assert.Contains("board_run_tests", returnedWorkerToolNames);
        Assert.Contains("board_manage_governance", returnedWorkerToolNames);
        Assert.DoesNotContain("board_manage_repositories", returnedWorkerToolNames);
        Assert.DoesNotContain("board_create_task_batch", returnedWorkerToolNames);
        Assert.DoesNotContain("open_agent_board", returnedWorkerToolNames);

        // 校验 board_submit_for_merge 新增 selfReviewSummary / reviewFindings 且四层 schema 预算均在护栏内
        IReadOnlyList<object> fullDefs = McpToolCatalog.BuildToolDefinitions();
        using JsonDocument fullDoc = JsonDocument.Parse(JsonSerializer.Serialize(fullDefs));
        HashSet<string> eagerSet = new(eagerTools, StringComparer.Ordinal);
        HashSet<string> modelVisibleSet = new(allModelVisible, StringComparer.Ordinal);
        int totalSchemaBytes = 0;
        int eagerSchemaBytes = 0;
        int modelVisibleSchemaBytes = 0;
        bool verifiedSubmitProps = false;
        foreach (JsonElement tool in fullDoc.RootElement.EnumerateArray())
        {
            string name = tool.GetProperty("name").GetString()!;
            string description = tool.GetProperty("description").GetString() ?? string.Empty;
            JsonElement inputSchema = tool.GetProperty("inputSchema");
            int bytes = Encoding.UTF8.GetByteCount(JsonSerializer.Serialize(new { name, description, parameters = inputSchema }));
            totalSchemaBytes += bytes;
            if (modelVisibleSet.Contains(name))
            {
                modelVisibleSchemaBytes += bytes;
            }

            if (eagerSet.Contains(name))
            {
                eagerSchemaBytes += bytes;
            }

            Assert.True(bytes <= 2200, $"工具 {name} schema 超过 2200 bytes：{bytes}");

            if (name == "board_submit_for_merge")
            {
                JsonElement props = inputSchema.GetProperty("properties");
                Assert.True(props.TryGetProperty("selfReviewSummary", out _));
                Assert.True(props.TryGetProperty("reviewFindings", out _));
                verifiedSubmitProps = true;
            }
        }

        Assert.True(verifiedSubmitProps);
        Assert.Equal(38, allModelVisible.Count);
        Assert.Equal(28, McpToolCatalog.GetOrchestratorToolNames().Count);
        Assert.Equal(2, McpToolCatalog.BuildUiOnlyToolDefinitions().Count);
        Assert.Equal([McpToolCatalog.OPEN_BOARD_TOOL_NAME], McpToolCatalog.GetUiOnlyEagerToolNames());
        Assert.True(eagerSchemaBytes <= 15000, $"Eager 20 工具 MCP schema 总体积 {eagerSchemaBytes} bytes 超过 15000 bytes 分层预算防线");
        Assert.True(modelVisibleSchemaBytes <= 24000, $"模型可见 38 工具 MCP schema 总体积 {modelVisibleSchemaBytes} bytes 超过 24000 bytes 分层预算防线");
        Assert.True(totalSchemaBytes <= 28000, $"全量 MCP schema 总体积 {totalSchemaBytes} bytes 超过 28000 bytes 预算防线");
    }

    // 行为: Audit-R1 McpStdioBridge中文路径经真实SocketsHttpHandler零异常传输、file://localhost归一化、迟到roots响应吸收与roots/list_changed刷新
    [Fact]
    public async Task AuditRound1_McpStdioBridge_NonAsciiRealSocket_LocalhostUri_LateResponse_AndListChanged()
    {
        // 1) 真实 loopback TcpListener + SocketsHttpHandler 发送含中文字符的 cwd/repoId，验证绝不触发 ASCII Header InvalidOperationException
        string chineseWorkspace = Path.Combine(_tempRoot, "中文工作区", "测试项目");
        Directory.CreateDirectory(chineseWorkspace);

        using TcpListener listener = new(IPAddress.Loopback, 0);
        listener.Start();
        int port = ((IPEndPoint)listener.LocalEndpoint).Port;

        Task<string> serverTask = Task.Run(async () =>
        {
            using TcpClient client = await listener.AcceptTcpClientAsync();
            await using NetworkStream stream = client.GetStream();
            using StreamReader reader = new(stream, Encoding.UTF8, leaveOpen: true);
            string requestLine = await reader.ReadLineAsync() ?? string.Empty;
            string? headerLine;
            while (!string.IsNullOrEmpty(headerLine = await reader.ReadLineAsync()))
            {
            }

            string responseBody = """{"jsonrpc":"2.0","id":1,"result":{"ok":true}}""";
            string httpResponse =
                "HTTP/1.1 200 OK\r\n" +
                "Content-Type: application/json\r\n" +
                $"Content-Length: {Encoding.UTF8.GetByteCount(responseBody)}\r\n" +
                "Connection: close\r\n\r\n" +
                responseBody;
            byte[] respBytes = Encoding.UTF8.GetBytes(httpResponse);
            await stream.WriteAsync(respBytes);
            await stream.FlushAsync();
            return requestLine;
        });

        using SocketsHttpHandler realHandler = new();
        using HttpClient realHttp = new(realHandler) { Timeout = TimeSpan.FromSeconds(10) };
        McpBridgeSessionState cnState = new()
        {
            ExplicitRepoIdOverride = "repo-中文-1",
            ExplicitToolProfileOverride = "worker",
            FallbackCwdOverride = chineseWorkspace
        };

        using HttpRequestMessage postReq = McpStdioBridge.BuildMcpPostRequest(
            $"http://127.0.0.1:{port}",
            """{"jsonrpc":"2.0","id":1,"method":"ping","params":{}}""",
            sessionId: null,
            cnState);
        using HttpResponseMessage postResp = await realHttp.SendAsync(postReq);
        Assert.Equal(HttpStatusCode.OK, postResp.StatusCode);

        string receivedRequestLine = await serverTask;
        Assert.Contains("POST /mcp?", receivedRequestLine, StringComparison.Ordinal);
        string requestPathAndQuery = receivedRequestLine.Split(' ')[1];
        Uri parsedUri = new($"http://127.0.0.1:{port}{requestPathAndQuery}");
        Dictionary<string, string> queryDict = parsedUri.Query.TrimStart('?')
            .Split('&', StringSplitOptions.RemoveEmptyEntries)
            .Select(p => p.Split('=', 2))
            .ToDictionary(p => p[0], p => Uri.UnescapeDataString(p.Length > 1 ? p[1] : string.Empty));
        Assert.Equal("repo-中文-1", queryDict["repoId"]);
        Assert.Equal("worker", queryDict["profile"]);
        Assert.Equal(chineseWorkspace, queryDict["cwd"]);

        // 2) RFC 8089 file://localhost/... 归一化不得误解析为 UNC \\localhost\...，同时保留 127.0.0.1 UNC 语义
        if (OperatingSystem.IsWindows())
        {
            string? normalizedLocalhost = McpStdioBridge.TryNormalizeFileRootUri("file://localhost/D:/My%20Repo/Sub");
            Assert.NotNull(normalizedLocalhost);
            Assert.False(normalizedLocalhost!.StartsWith(@"\\localhost", StringComparison.OrdinalIgnoreCase));
            Assert.Equal(Path.GetFullPath(@"D:\My Repo\Sub"), normalizedLocalhost);

            string? normalizedLoopbackUnc = McpStdioBridge.TryNormalizeFileRootUri("file://127.0.0.1/share/Repo");
            Assert.Equal(@"\\127.0.0.1\share\Repo", normalizedLoopbackUnc);
        }

        // 2.5) 验证 roots/list 单锁状态机绝不丢通知（无 lost-wakeup），且 cancelled=true 时强制退出清空 pending
        McpBridgeSessionState lockState = new();
        Assert.True(lockState.TryBeginOrQueueRootsDiscovery());
        Assert.False(lockState.TryBeginOrQueueRootsDiscovery()); // in-flight 期间收到刷新 -> 登记 pending
        Assert.False(lockState.TryFinishOrContinueRootsDiscovery(cancelled: false)); // 消费 pending 继续下一轮，仍保持 in-flight
        Assert.True(lockState.TryFinishOrContinueRootsDiscovery(cancelled: false)); // 无 pending 才原子退出 in-flight
        Assert.True(lockState.TryBeginOrQueueRootsDiscovery()); // 退出后可再次进入
        Assert.False(lockState.TryBeginOrQueueRootsDiscovery()); // 登记 pending
        Assert.True(lockState.TryFinishOrContinueRootsDiscovery(cancelled: true)); // 取消时强制退出并清空 pending
        Assert.True(lockState.TryBeginOrQueueRootsDiscovery()); // 取消释放后可重新进入

        // 3) 超时后的迟到 roots/list 响应直接吸收并更新 ResolvedRootCwd（绝不转发到后端 /mcp），且支持 notifications/roots/list_changed 刷新
        string lateWorkspace = Path.Combine(_tempRoot, "late-ws");
        string refreshedWorkspace = Path.Combine(_tempRoot, "refreshed-ws");
        Directory.CreateDirectory(lateWorkspace);
        Directory.CreateDirectory(refreshedWorkspace);

        ConcurrentQueue<CapturedHttpHeaders> captured = new();
        using HttpClient mockHttp = new(new RecordingMcpHttpHandler(captured));
        McpBridgeSessionState bridgeState = new()
        {
            FallbackCwdOverride = _tempRoot,
            RootsRequestTimeout = TimeSpan.FromMilliseconds(80)
        };

        await using InteractiveStdioPair stdio = new();
        using SemaphoreSlim stdoutLock = new(1, 1);
        using SemaphoreSlim startupLock = new(1, 1);
        Task loop = McpStdioBridge.RunStreamLoopAsync(
            stdio.ServerIn,
            stdio.ServerOut,
            mockHttp,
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

        await stdio.ClientWriteLineAsync("""{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{"roots":{"listChanged":true}}}}""");
        Assert.NotNull(await stdio.ClientReadLineAsync(TimeSpan.FromSeconds(5)));

        await stdio.ClientWriteLineAsync("""{"jsonrpc":"2.0","method":"notifications/initialized","params":{}}""");
        string? firstRootsReq = await stdio.ClientReadLineAsync(TimeSpan.FromSeconds(5));
        string firstRootsId = JsonDocument.Parse(firstRootsReq!).RootElement.GetProperty("id").GetString()!;

        // 故意等超时后再经 notifications/roots/list_changed 刷新为 refreshedWorkspace，随后再发送第一轮的乱序迟到响应 lateWorkspace，
        // 验证：1) 迟到响应绝不转发给后端 /mcp；2) 乱序旧响应绝不回滚覆盖已应用的新目录 refreshedWorkspace。
        await Task.Delay(180);
        int countBeforeRefresh = captured.Count;
        await stdio.ClientWriteLineAsync("""{"jsonrpc":"2.0","method":"notifications/roots/list_changed","params":{}}""");
        string? secondRootsReq = await stdio.ClientReadLineAsync(TimeSpan.FromSeconds(5));
        Assert.Contains("roots/list", secondRootsReq!, StringComparison.Ordinal);
        string secondRootsId = JsonDocument.Parse(secondRootsReq!).RootElement.GetProperty("id").GetString()!;
        await stdio.ClientWriteLineAsync(JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = secondRootsId,
            result = new { roots = new[] { new { uri = new Uri(refreshedWorkspace).AbsoluteUri } } }
        }));

        // 第一轮更早序号的迟到响应在第二轮生效后才抵达 -> 必须被吸收且不得覆盖 refreshedWorkspace
        await stdio.ClientWriteLineAsync(JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = firstRootsId,
            result = new { roots = new[] { new { uri = new Uri(lateWorkspace).AbsoluteUri } } }
        }));

        await stdio.ClientWriteLineAsync("""{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}""");
        Assert.NotNull(await stdio.ClientReadLineAsync(TimeSpan.FromSeconds(5)));

        stdio.CompleteClientInput();
        await loop;

        // 迟到响应绝未触发后端 /mcp 错误回写，且新目录 refreshedWorkspace 未被旧迟到响应覆盖
        Assert.Equal(Path.GetFullPath(refreshedWorkspace), Path.GetFullPath(bridgeState.ResolvedRootCwd!));
        Assert.Equal(Path.GetFullPath(refreshedWorkspace), Path.GetFullPath(captured.Last().CwdHeader!));
        Assert.True(captured.Count <= countBeforeRefresh + 2);
    }

    // 行为: Audit-R1 未登记cwd拦截仓库级workflow/model写操作、相对cwd不按服务端目录误匹配、顶层AutoImplement不启用worker且阻塞自检拒绝Passed
    [Fact]
    public async Task AuditRound1_StrictRepoRouting_RelativeCwd_ToolProfile_AndBlockingInlineReview()
    {
        string userHome = Path.Combine(_tempRoot, "r1-user-home");
        string repoAPath = Path.Combine(_tempRoot, "R1RepoA");
        string unregisteredPath = Path.Combine(_tempRoot, "R1Unregistered");
        Directory.CreateDirectory(unregisteredPath);

        (BoardRepositoryManager manager, MultiRepoMcpDispatcher dispatcher) = CreateManagerAndDispatcher(userHome);
        manager.InitializeFromStartup(explicitRepoPath: null);
        await manager.AddOrCreateRepositoryAsync(repoAPath, name: "R1RepoA", createDirectory: true, initializeGit: true, activate: true);

        // 1) 未登记 cwd 下所有显式仓库级 workflow / workflow_run / list_models 操作均必须报 UNREGISTERED_WORKSPACE_REPO
        McpRequestContext unregCtx = new(RepoId: null, AdapterSessionId: null, ClientCwd: unregisteredPath, ToolProfile: null);
        string[] blockedCalls =
        [
            """{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"board_list_models","arguments":{"action":"save","adapterName":"paseo","modelId":"m1","displayName":"M1"}}}""",
            """{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"board_manage_workflows","arguments":{"action":"save","scope":"repo","workflowId":"repo:bad","yamlContent":"id: bad"}}}""",
            """{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"board_workflow_run","arguments":{"action":"status","carrier":"task_bound"}}}""",
            """{"jsonrpc":"2.0","id":11,"method":"tools/call","params":{"name":"board_workflow_run","arguments":{"action":"start","workflowId":"repo:foo"}}}""",
            """{"jsonrpc":"2.0","id":12,"method":"tools/call","params":{"name":"board_manage_workflows","arguments":{"action":"get","workflowId":"repo:foo"}}}""",
            """{"jsonrpc":"2.0","id":13,"method":"tools/call","params":{"name":"board_manage_workflows","arguments":{"action":"simulate","carrier":"task_bound","workflowId":"builtin:feature"}}}""",
            """{"jsonrpc":"2.0","id":16,"method":"tools/call","params":{"name":"board_manage_workflows","arguments":{"action":"simulate","workflowId":"builtin:feature"}}}""",
            """{"jsonrpc":"2.0","id":14,"method":"tools/call","params":{"name":"board_manage_workflows","arguments":{"action":"analytics"}}}"""
        ];
        foreach (string req in blockedCalls)
        {
            McpJsonRpcHttpResult res = await dispatcher.HandleHttpJsonRpcAsync(req, sessionIdHeader: null, unregCtx, CancellationToken.None);
            Assert.Contains(McpSessionStore.UNREGISTERED_WORKSPACE_REPO_CODE, res.ResponseJson ?? string.Empty);
        }

        // 全局无仓工作流列表与 session_local 统计/演练仍放行
        string[] allowedGlobalCalls =
        [
            """{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"board_manage_workflows","arguments":{"action":"list","layer":"global"}}}""",
            """{"jsonrpc":"2.0","id":15,"method":"tools/call","params":{"name":"board_manage_workflows","arguments":{"action":"analytics","carrier":"session_local"}}}""",
            """{"jsonrpc":"2.0","id":17,"method":"tools/call","params":{"name":"board_manage_workflows","arguments":{"action":"simulate","carrier":"session_local","workflowId":"builtin:feature"}}}"""
        ];
        foreach (string req in allowedGlobalCalls)
        {
            McpJsonRpcHttpResult globalRes = await dispatcher.HandleHttpJsonRpcAsync(req, sessionIdHeader: null, unregCtx, CancellationToken.None);
            Assert.DoesNotContain(McpSessionStore.UNREGISTERED_WORKSPACE_REPO_CODE, globalRes.ResponseJson ?? string.Empty);
        }

        // 2) 相对路径 cwd 不得按服务端进程目录误匹配仓库，也不得误触发 UNREGISTERED_WORKSPACE_REPO
        Assert.Null(manager.TryResolveRepoIdByWorkspacePath("./src"));
        Assert.True(MultiRepoMcpDispatcher.IsGenericNonProjectCwd("./src"));
        Assert.True(MultiRepoMcpDispatcher.IsGenericNonProjectCwd(userHome, userHome));

        // 3) ResolveLaunchToolProfile：仅叶子子单（AutoImplement + 无子单 + 有父单）返回 worker，顶层独立 AutoImplement 返回 null
        Assert.Equal(AdapterConsts.TOOL_PROFILE_WORKER, TaskExecutionCoordinator.ResolveLaunchToolProfile(Enum_ExecutionMode.AutoImplement, hasSubtasks: false, isSubtask: true));
        Assert.Null(TaskExecutionCoordinator.ResolveLaunchToolProfile(Enum_ExecutionMode.AutoImplement, hasSubtasks: false, isSubtask: false));
        Assert.Null(TaskExecutionCoordinator.ResolveLaunchToolProfile(Enum_ExecutionMode.AutoImplement, hasSubtasks: true, isSubtask: true));
        Assert.Null(TaskExecutionCoordinator.ResolveLaunchToolProfile(Enum_ExecutionMode.PlanOnly, hasSubtasks: false, isSubtask: true));

        // 4) 内联自检 reviewFindings 包含 [P0]/[P1] 阻塞项时必须拒绝自动登记 Passed
        string govDb = Path.Combine(_tempRoot, "r1-inline-block.db");
        BoardProjectConfig govCfg = new()
        {
            RepositoryName = "R1Gov",
            RepositoryRoot = repoAPath,
            DataDirectory = Path.Combine(_tempRoot, "r1-gov-data"),
            ReviewPolicy = Enum_ReviewPolicy.Agent
        };
        SqliteTaskRepository govTaskRepo = new(govDb);
        govTaskRepo.Initialize();
        SqliteTaskGovernanceRepository govStore = new(govTaskRepo);
        BoardChangeNotifier govNotifier = new();
        TaskAttachmentService govAtt = new(new SqliteTaskAttachmentRepository(govDb), govTaskRepo, govCfg, govNotifier);
        TaskStorageService govStorage = new(govTaskRepo, govCfg, govNotifier, govAtt);
        TaskGovernanceService govSvc = new(govTaskRepo, govStore, govCfg, govStorage, govNotifier);
        TaskBoardService govBoard = new(govTaskRepo, govCfg, govNotifier, attachmentService: govAtt, storageService: govStorage, governanceService: govSvc);
        TaskItem govTask = govBoard.CreateTask(new CreateTaskRequest { Title = "阻塞自检拦截", PublishImmediately = true });

        GovernanceGateException blockEx = Assert.Throws<GovernanceGateException>(() =>
            govSvc.TryRecordInlineSelfReviewForSubmit(
                govTask,
                baseRef: "main",
                candidateFingerprint: "fp-block-1",
                candidateFiles: null,
                selfReviewSummary: "发现严重漏洞",
                completionSummary: "done",
                reviewFindings: ["[P0] 未校验权限绕过"]));
        Assert.Equal("REVIEW_NOT_PASSED", blockEx.Code);
        Assert.Empty(govSvc.GetGovernanceDetail(govTask.Id).Reviews);
    }

    // 行为: AgentBoard/IsGenericNonProjectCwd识别全部5大Harness插件与用户数据子目录、遵守路径分隔符边界且显式登记仓库优先匹配
    [Fact]
    public async Task GenericNonProjectCwd_RecognizesAllHarnessPluginDirs_RespectsBoundaries_AndRegisteredRepoWins()
    {
        string fakeProfile = Path.Combine(_tempRoot, "fake-user");
        string fakeUserHome = Path.Combine(fakeProfile, ".agentboard");

        string[] genericPluginAndRuntimeDirs =
        [
            Path.Combine(fakeProfile, ".gemini", "config", "plugins", "agent-board"),
            Path.Combine(fakeProfile, ".gemini", "config", "plugins"),
            Path.Combine(fakeProfile, ".gemini", "antigravity-cli", "builtin"),
            Path.Combine(fakeProfile, ".claude", "plugins", "agent-board"),
            Path.Combine(fakeProfile, ".codex", "plugins", "agent-board"),
            Path.Combine(fakeProfile, ".paseo", "plugins", "paseo-agent-board"),
            Path.Combine(fakeProfile, ".dsh", "profiles", "desktop"),
            Path.Combine(fakeUserHome, "bin"),
            Path.Combine(fakeUserHome, "app", "current")
        ];

        foreach (string dir in genericPluginAndRuntimeDirs)
        {
            Assert.True(
                BoardRequestContextResolver.IsGenericNonProjectCwd(dir, fakeUserHome),
                $"预期识别为通用非项目目录：{dir}");
        }

        // 边界相似名与普通未登记项目目录不得误判为通用目录
        string[] projectLikeDirs =
        [
            Path.Combine(fakeProfile, ".gemini", "config", "plugins-custom-repo"),
            Path.Combine(_tempRoot, "my-normal-app")
        ];
        foreach (string dir in projectLikeDirs)
        {
            Assert.False(
                BoardRequestContextResolver.IsGenericNonProjectCwd(dir, fakeUserHome),
                $"不应误判为通用非项目目录：{dir}");
        }

        // 若某插件子目录被显式登记为仓库，ResolveRepoRouting 仍优先命中该已登记仓库（先匹配仓库再判定通用目录）
        string activeRepoPath = Path.Combine(_tempRoot, "active-repo");
        string registeredPluginRepoPath = Path.Combine(fakeProfile, ".gemini", "config", "plugins", "registered-plugin");
        Directory.CreateDirectory(activeRepoPath);
        Directory.CreateDirectory(registeredPluginRepoPath);

        (BoardRepositoryManager manager, _) = CreateManagerAndDispatcher(fakeUserHome);
        manager.InitializeFromStartup(explicitRepoPath: null);
        await manager.AddOrCreateRepositoryAsync(
            activeRepoPath,
            name: "ActiveRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);
        BoardRepositorySummary pluginRepo = await manager.AddOrCreateRepositoryAsync(
            registeredPluginRepoPath,
            name: "RegisteredPluginRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: false);

        Assert.Equal(pluginRepo.Id, manager.TryResolveRepoIdByWorkspacePath(registeredPluginRepoPath));
        RepoRoutingResolution routing = BoardRequestContextResolver.ResolveRepoRouting(
            manager,
            args: default,
            session: null,
            requestContext: new McpRequestContext(ClientCwd: registeredPluginRepoPath),
            requireRegisteredWorkspaceCwd: true);
        Assert.False(routing.HasError);
        Assert.Equal(pluginRepo.Id, routing.RepoSelector);
    }

    private static async Task<string> CallToolTextAsync(
        MultiRepoMcpDispatcher dispatcher,
        string? sessionId,
        McpRequestContext? requestContext,
        string toolName,
        object arguments)
    {
        string reqJson = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 100,
            method = "tools/call",
            @params = new { name = toolName, arguments }
        });
        McpJsonRpcHttpResult res = await dispatcher.HandleHttpJsonRpcAsync(
            reqJson,
            sessionIdHeader: sessionId,
            requestContext: requestContext,
            CancellationToken.None);
        using JsonDocument doc = JsonDocument.Parse(res.ResponseJson!);
        JsonElement resultEl = doc.RootElement.GetProperty("result");
        Assert.False(resultEl.GetProperty("isError").GetBoolean(), $"工具 {toolName} 意外失败：{res.ResponseJson}");
        return resultEl.GetProperty("content")[0].GetProperty("text").GetString() ?? string.Empty;
    }

    private static (BoardRepositoryManager Manager, MultiRepoMcpDispatcher Dispatcher) CreateManagerAndDispatcher(string userHome)
    {
        UserBoardConfigStore userStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([]);
        BoardLogStore globalLogs = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"));
        BoardRepositoryManager manager = new(
            userStore,
            notifier,
            registry,
            new ProcessRunner(),
            globalLogs,
            NullLoggerFactory.Instance);
        MultiRepoMcpDispatcher dispatcher = new(manager, NullLogger<MultiRepoMcpDispatcher>.Instance);
        return (manager, dispatcher);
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

        throw new DirectoryNotFoundException("无法向上定位 AgentBoard.sln 仓库根目录。");
    }

    private sealed class RecordingPaseoCliRunner : IPaseoCliRunner
    {
        private readonly Queue<PaseoCliResult> _results = new();
        public List<IReadOnlyList<string>> Invocations { get; } = [];
        public bool IsCliInstalled => true;
        public string? ResolvedCliPath => "paseo";
        public bool SupportsDirectMultiLineArgs => true;

        public void Enqueue(PaseoCliResult result) => _results.Enqueue(result);

        public Task<PaseoCliResult> RunAsync(IReadOnlyList<string> arguments, string? workingDirectory, CancellationToken cancellationToken)
        {
            Invocations.Add(arguments.ToList());
            return Task.FromResult(_results.Count > 0 ? _results.Dequeue() : new PaseoCliResult(0, "{}", string.Empty));
        }
    }

    private sealed record CapturedHttpHeaders(string? RepoHeader, string? ToolProfileHeader, string? CwdHeader);

    private sealed class RecordingMcpHttpHandler : HttpMessageHandler
    {
        private readonly ConcurrentQueue<CapturedHttpHeaders> _captured;

        public RecordingMcpHttpHandler(ConcurrentQueue<CapturedHttpHeaders> captured)
        {
            _captured = captured;
        }

        protected override async Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            string body = request.Content is not null
                ? await request.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false)
                : "{}";

            string? repo = request.Headers.TryGetValues(McpSessionStore.REPO_HEADER_NAME, out var rv) ? rv.FirstOrDefault() : null;
            string? profile = request.Headers.TryGetValues(McpSessionStore.TOOL_PROFILE_HEADER_NAME, out var pv) ? pv.FirstOrDefault() : null;
            string? cwd = request.Headers.TryGetValues(McpSessionStore.CWD_HEADER_NAME, out var cv) ? cv.FirstOrDefault() : null;
            _captured.Enqueue(new CapturedHttpHeaders(repo, profile, cwd));

            using JsonDocument doc = JsonDocument.Parse(body);
            string method = doc.RootElement.TryGetProperty("method", out JsonElement mEl) ? (mEl.GetString() ?? string.Empty) : string.Empty;
            if (!doc.RootElement.TryGetProperty("id", out JsonElement idEl))
            {
                return new HttpResponseMessage(HttpStatusCode.Accepted);
            }

            object? id = idEl.ValueKind == JsonValueKind.Number ? idEl.GetInt64() : idEl.GetString();
            HttpResponseMessage resp = new(HttpStatusCode.OK)
            {
                Content = new StringContent(
                    JsonSerializer.Serialize(new { jsonrpc = "2.0", id, result = new { ok = true, method } }),
                    Encoding.UTF8,
                    "application/json")
            };
            if (method == "initialize")
            {
                resp.Headers.TryAddWithoutValidation(McpSessionStore.SESSION_HEADER_NAME, "mcp_test_session");
            }

            return resp;
        }
    }

    private sealed class InteractiveStdioPair : IAsyncDisposable
    {
        private readonly System.Threading.Channels.Channel<string?> _inChannel =
            System.Threading.Channels.Channel.CreateUnbounded<string?>();
        private readonly System.Threading.Channels.Channel<string> _outChannel =
            System.Threading.Channels.Channel.CreateUnbounded<string>();

        public TextReader ServerIn { get; }
        public TextWriter ServerOut { get; }

        public InteractiveStdioPair()
        {
            ServerIn = new ChannelTextReader(_inChannel.Reader);
            ServerOut = new ChannelTextWriter(_outChannel.Writer);
        }

        public ValueTask ClientWriteLineAsync(string line) => _inChannel.Writer.WriteAsync(line);

        public void CompleteClientInput() => _inChannel.Writer.TryComplete();

        public async Task<string?> ClientReadLineAsync(TimeSpan timeout)
        {
            using CancellationTokenSource cts = new(timeout);
            return await _outChannel.Reader.ReadAsync(cts.Token).ConfigureAwait(false);
        }

        public ValueTask DisposeAsync()
        {
            _inChannel.Writer.TryComplete();
            _outChannel.Writer.TryComplete();
            ServerIn.Dispose();
            ServerOut.Dispose();
            return ValueTask.CompletedTask;
        }

        private sealed class ChannelTextReader : TextReader
        {
            private readonly System.Threading.Channels.ChannelReader<string?> _reader;

            public ChannelTextReader(System.Threading.Channels.ChannelReader<string?> reader) => _reader = reader;

            public override async ValueTask<string?> ReadLineAsync(CancellationToken cancellationToken)
            {
                if (await _reader.WaitToReadAsync(cancellationToken).ConfigureAwait(false) &&
                    _reader.TryRead(out string? line))
                {
                    return line;
                }

                return null;
            }
        }

        private sealed class ChannelTextWriter : TextWriter
        {
            private readonly System.Threading.Channels.ChannelWriter<string> _writer;

            public ChannelTextWriter(System.Threading.Channels.ChannelWriter<string> writer) => _writer = writer;

            public override Encoding Encoding => Encoding.UTF8;

            public override Task WriteLineAsync(ReadOnlyMemory<char> buffer, CancellationToken cancellationToken = default)
            {
                _writer.TryWrite(buffer.ToString());
                return Task.CompletedTask;
            }

            public override Task WriteLineAsync(string? value)
            {
                if (value is not null)
                {
                    _writer.TryWrite(value);
                }

                return Task.CompletedTask;
            }
        }
    }
}
