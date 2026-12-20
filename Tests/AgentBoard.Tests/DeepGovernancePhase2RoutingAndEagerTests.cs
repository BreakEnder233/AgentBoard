using System.Collections.Concurrent;
using System.Net;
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

        // 4) 验证 paseo-agent-board/server/board.ts 注入按会话 query 参数（cwd / sessionId / repoId / profile）
        string repoSourceRoot = ResolveRepoRoot();
        string paseoBoardTs = File.ReadAllText(Path.Combine(repoSourceRoot, "paseo-agent-board", "server", "board.ts"));
        Assert.Contains("agentboard_repo", paseoBoardTs, StringComparison.Ordinal);
        Assert.Contains("agentboard_profile", paseoBoardTs, StringComparison.Ordinal);
        Assert.Contains("sessionId: request.agentId", paseoBoardTs, StringComparison.Ordinal);
        Assert.Contains("url: `${serverUrl}/mcp${query}`", paseoBoardTs, StringComparison.Ordinal);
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
            Assert.Contains("board_manage_repositories", errText, StringComparison.Ordinal);
        }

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
        Assert.Equal(12, workerTools.Count);
        Assert.All(workerTools, name => Assert.Contains(name, eagerTools));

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

        // 校验 board_submit_for_merge 新增 selfReviewSummary / reviewFindings 且全量工具 schema 总体积仍 <= 28KB
        IReadOnlyList<object> fullDefs = McpToolCatalog.BuildToolDefinitions();
        using JsonDocument fullDoc = JsonDocument.Parse(JsonSerializer.Serialize(fullDefs));
        int totalSchemaBytes = 0;
        bool verifiedSubmitProps = false;
        foreach (JsonElement tool in fullDoc.RootElement.EnumerateArray())
        {
            string name = tool.GetProperty("name").GetString()!;
            string description = tool.GetProperty("description").GetString() ?? string.Empty;
            JsonElement inputSchema = tool.GetProperty("inputSchema");
            int bytes = Encoding.UTF8.GetByteCount(JsonSerializer.Serialize(new { name, description, parameters = inputSchema }));
            totalSchemaBytes += bytes;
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
        Assert.True(totalSchemaBytes <= 28000, $"全量 MCP schema 总体积 {totalSchemaBytes} bytes 超过 28000 bytes 预算防线");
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
