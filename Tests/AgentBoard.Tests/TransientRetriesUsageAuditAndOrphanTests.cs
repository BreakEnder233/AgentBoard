using System.ComponentModel;
using System.Net;
using System.Net.Sockets;
using System.Text;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Cli;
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
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class TransientRetriesUsageAuditAndOrphanTests : IDisposable
{
    private readonly string _tempRoot;
    private readonly ProcessRunner _realRunner = new();

    public TransientRetriesUsageAuditAndOrphanTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-t71-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        TempDirectoryScope.ClearSqlitePoolsUnderDirectory(_tempRoot);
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

    // 行为: 全 5 大 Harness 瞬时错误分类正反例精确生效（排除 400/401/403/404、治理门禁与 RemoteBridge 读超时）
    [Fact]
    public void TransientHarnessFailureClassifier_ClassifiesAllFiveHarnessesAccurately()
    {
        // 1) Paseo
        Assert.True(TransientHarnessFailureClassifier.IsTransient(
            new InvalidOperationException("通过 Paseo 拉起会话失败：[AGENT_CREATE_FAILED] ACP session does not expose model configuration"),
            AdapterConsts.ADAPTER_PASEO, Enum_HarnessTransportKind.LocalCli));
        Assert.True(TransientHarnessFailureClassifier.IsTransient(
            new InvalidOperationException("paseo daemon connection reset"),
            AdapterConsts.ADAPTER_PASEO, Enum_HarnessTransportKind.LocalCli));
        Assert.True(TransientHarnessFailureClassifier.IsTransient(
            new TimeoutException("paseo run timed out"),
            AdapterConsts.ADAPTER_PASEO, Enum_HarnessTransportKind.LocalCli));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(
            new InvalidOperationException("未找到 paseo CLI，无法通过 Paseo 拉起会话。"),
            AdapterConsts.ADAPTER_PASEO, Enum_HarnessTransportKind.LocalCli));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(
            new InvalidOperationException("模型配置缺失：unknown model foo"),
            AdapterConsts.ADAPTER_PASEO, Enum_HarnessTransportKind.LocalCli));

        // 2) Antigravity（解析压平的 HTTP 状态码：仅 429/502/503/504 + HttpRequestException/超时，严禁 400/401/403/404）
        Assert.True(TransientHarnessFailureClassifier.IsTransient(
            new InvalidOperationException("调用 Antigravity 接口失败（HTTP 429）：Too Many Requests"),
            AdapterConsts.ADAPTER_ANTIGRAVITY, Enum_HarnessTransportKind.NativeRpc));
        Assert.True(TransientHarnessFailureClassifier.IsTransient(
            new InvalidOperationException("调用 Antigravity 接口失败（HTTP 502）：Bad Gateway"),
            AdapterConsts.ADAPTER_ANTIGRAVITY, Enum_HarnessTransportKind.NativeRpc));
        Assert.True(TransientHarnessFailureClassifier.IsTransient(
            new InvalidOperationException("调用 Antigravity 接口失败（HTTP 503）：Service Unavailable"),
            AdapterConsts.ADAPTER_ANTIGRAVITY, Enum_HarnessTransportKind.NativeRpc));
        Assert.True(TransientHarnessFailureClassifier.IsTransient(
            new InvalidOperationException("调用 Antigravity 接口失败（HTTP 504）：Gateway Timeout"),
            AdapterConsts.ADAPTER_ANTIGRAVITY, Enum_HarnessTransportKind.NativeRpc));
        Assert.True(TransientHarnessFailureClassifier.IsTransient(
            new HttpRequestException("connection refused"),
            AdapterConsts.ADAPTER_ANTIGRAVITY, Enum_HarnessTransportKind.NativeRpc));
        Assert.True(TransientHarnessFailureClassifier.IsTransient(
            new TimeoutException("rpc timed out"),
            AdapterConsts.ADAPTER_ANTIGRAVITY, Enum_HarnessTransportKind.NativeRpc));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(
            new InvalidOperationException("调用 Antigravity 接口失败（HTTP 400）：Bad Request"),
            AdapterConsts.ADAPTER_ANTIGRAVITY, Enum_HarnessTransportKind.NativeRpc));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(
            new InvalidOperationException("调用 Antigravity 接口失败（HTTP 401）：Unauthorized"),
            AdapterConsts.ADAPTER_ANTIGRAVITY, Enum_HarnessTransportKind.NativeRpc));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(
            new InvalidOperationException("调用 Antigravity 接口失败（HTTP 403）：Forbidden"),
            AdapterConsts.ADAPTER_ANTIGRAVITY, Enum_HarnessTransportKind.NativeRpc));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(
            new InvalidOperationException("调用 Antigravity 接口失败（HTTP 404）：Not Found"),
            AdapterConsts.ADAPTER_ANTIGRAVITY, Enum_HarnessTransportKind.NativeRpc));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(
            new InvalidOperationException("Antigravity 适配器尚未连接到本地语言服务器。"),
            AdapterConsts.ADAPTER_ANTIGRAVITY, Enum_HarnessTransportKind.NativeRpc));

        // 3) RemoteBridge（dsh-agent-board）：仅连接建立失败与 HTTP 502/503/504，严禁在 POST /sessions 读超时上盲目重放
        Assert.True(TransientHarnessFailureClassifier.IsTransient(
            new SocketException((int)SocketError.ConnectionRefused),
            "dsh-agent-board", Enum_HarnessTransportKind.RemoteBridge));
        Assert.True(TransientHarnessFailureClassifier.IsTransient(
            new HttpRequestException(HttpRequestError.ConnectionError, "Connection refused"),
            "dsh-agent-board", Enum_HarnessTransportKind.RemoteBridge));
        Assert.True(TransientHarnessFailureClassifier.IsTransient(
            new InvalidOperationException("远程插件 dsh 启动会话失败（HTTP 502）：Bad Gateway"),
            "dsh", Enum_HarnessTransportKind.RemoteBridge));
        Assert.True(TransientHarnessFailureClassifier.IsTransient(
            new InvalidOperationException("远程插件 dsh 启动会话失败（HTTP 503）：Service Unavailable"),
            "dsh", Enum_HarnessTransportKind.RemoteBridge));
        Assert.True(TransientHarnessFailureClassifier.IsTransient(
            new InvalidOperationException("远程插件 dsh 启动会话失败（HTTP 504）：Gateway Timeout"),
            "dsh", Enum_HarnessTransportKind.RemoteBridge));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(
            new TimeoutException("调用 dsh 拉起会话超时（超过 60 秒）。"),
            "dsh", Enum_HarnessTransportKind.RemoteBridge));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(
            new InvalidOperationException("POST /sessions timed out waiting for response"),
            "dsh-agent-board", Enum_HarnessTransportKind.RemoteBridge));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(
            new InvalidOperationException("远程插件 dsh 启动会话失败（HTTP 400）：Bad Request"),
            "dsh", Enum_HarnessTransportKind.RemoteBridge));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(
            new InvalidOperationException("远程插件 dsh 启动会话失败（HTTP 401）：Unauthorized"),
            "dsh", Enum_HarnessTransportKind.RemoteBridge));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(
            new InvalidOperationException("远程插件 dsh 启动会话失败（HTTP 403）：Forbidden"),
            "dsh", Enum_HarnessTransportKind.RemoteBridge));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(
            new InvalidOperationException("远程插件 dsh 启动会话失败（HTTP 404）：Not Found"),
            "dsh", Enum_HarnessTransportKind.RemoteBridge));

        // 4) Claude Code / Codex（CliHarnessAdapter）
        Assert.True(TransientHarnessFailureClassifier.IsTransient(
            new IOException("The pipe has been ended."),
            AdapterConsts.ADAPTER_CLAUDE_CODE, Enum_HarnessTransportKind.LocalCli));
        Assert.True(TransientHarnessFailureClassifier.IsTransient(
            new Win32Exception(32, "sharing violation"),
            AdapterConsts.ADAPTER_CODEX, Enum_HarnessTransportKind.LocalCli));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(
            new Win32Exception(2, "file not found"),
            AdapterConsts.ADAPTER_CODEX, Enum_HarnessTransportKind.LocalCli));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(
            new InvalidOperationException("运行环境 claude-code 未安装或不在 PATH 中（缺少 claude）。"),
            AdapterConsts.ADAPTER_CLAUDE_CODE, Enum_HarnessTransportKind.LocalCli));

        // 5) 统一排除清单（跨全部 Harness）
        foreach ((string name, Enum_HarnessTransportKind kind) in new[]
        {
            (AdapterConsts.ADAPTER_PASEO, Enum_HarnessTransportKind.LocalCli),
            (AdapterConsts.ADAPTER_ANTIGRAVITY, Enum_HarnessTransportKind.NativeRpc),
            ("dsh", Enum_HarnessTransportKind.RemoteBridge),
            (AdapterConsts.ADAPTER_CLAUDE_CODE, Enum_HarnessTransportKind.LocalCli),
            (AdapterConsts.ADAPTER_CODEX, Enum_HarnessTransportKind.LocalCli)
        })
        {
            Assert.False(TransientHarnessFailureClassifier.IsTransient(new GovernanceGateException("GATE", 1, "blocked"), name, kind));
            Assert.False(TransientHarnessFailureClassifier.IsTransient(new KeyNotFoundException("missing"), name, kind));
            Assert.False(TransientHarnessFailureClassifier.IsTransient(new OperationCanceledException("shutdown"), name, kind));
        }

        // 6) 默认退避序列 2s -> 5s -> 10s
        Assert.Equal(TimeSpan.FromSeconds(2), TransientHarnessFailureClassifier.ComputeRetryDelay(1, 2000));
        Assert.Equal(TimeSpan.FromSeconds(5), TransientHarnessFailureClassifier.ComputeRetryDelay(2, 2000));
        Assert.Equal(TimeSpan.FromSeconds(10), TransientHarnessFailureClassifier.ComputeRetryDelay(3, 2000));
    }

    // 行为: DispatchClaimedTaskAsync 原地瞬时重试保住已消费的 steering 指令与 InPlaceBackup 锁，并按 2s->5s 退避
    [Fact]
    public async Task DispatchClaimedTaskAsync_InPlaceBackup_RetriesInPlacePreservingSteeringAndLease()
    {
        List<string> capturedPrompts = [];
        List<TimeSpan> recordedDelays = [];
        int calls = 0;

        ScriptedAdapter adapter = new(AdapterConsts.ADAPTER_PASEO, Enum_HarnessTransportKind.LocalCli, (req, _) =>
        {
            calls++;
            capturedPrompts.Add(req.Prompt);
            if (calls <= 2)
            {
                throw new InvalidOperationException("AGENT_CREATE_FAILED: ACP session does not expose model configuration");
            }

            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = "paseo-in-place-ok",
                SessionTitle = req.SessionTitle
            });
        });

        using DirectoryCoordinatorFixture f = new(_tempRoot, "steering-inplace", Enum_WorkspaceIsolationMode.InPlaceBackup, adapter);
        f.Coordinator.DispatchRetryDelayAsync = (delay, _) =>
        {
            recordedDelays.Add(delay);
            return Task.CompletedTask;
        };

        TaskItem task = f.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "原地重试保 steering",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            AllowedScopes = ["Src/**"],
            PublishImmediately = true
        });
        f.SteeringService.EnqueueNote(task.Id, new EnqueueSteeringNoteRequest
        {
            Content = "MUST_KEEP_STEERING_TOKEN_71",
            Author = "user",
            WorkflowRunId = task.WorkflowRunId
        });

        TaskItem claimed = f.BoardService.TryClaimNextQueuedTask(f.Coordinator.CanDispatchTask)!;
        await f.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        Assert.Equal(3, calls);
        Assert.Equal([TimeSpan.FromSeconds(2), TimeSpan.FromSeconds(5)], recordedDelays);
        Assert.All(capturedPrompts, p => Assert.Contains("MUST_KEEP_STEERING_TOKEN_71", p, StringComparison.Ordinal));
        Assert.Equal(capturedPrompts[0], capturedPrompts[2]);

        TaskDetailSnapshot detail = f.BoardService.GetTaskDetail(task.Id)!;
        Assert.Equal(Enum_TaskStatus.Running, detail.Task.Status);
        Assert.Equal("paseo-in-place-ok", detail.Task.SessionId);
        Assert.True(await f.VcsProvider.HasActiveWorkspaceAsync(detail.Task, CancellationToken.None));
    }

    // 行为: MergeRetryCoordinator 瞬时重试成功后才中止原会话，重试耗尽时不误杀原会话，且 0 超时不截断
    [Fact]
    public async Task MergeRetryCoordinator_ProtectsOriginalSessionUntilFixLaunchSucceeds_AndHonorsZeroTimeout()
    {
        List<string> cancelledSessions = [];
        List<TimeSpan> recordedDelays = [];
        int launchCalls = 0;

        ScriptedAdapter adapter = new(
            AdapterConsts.ADAPTER_PASEO,
            Enum_HarnessTransportKind.LocalCli,
            onLaunch: (req, _) =>
            {
                launchCalls++;
                if (launchCalls == 1)
                {
                    throw new InvalidOperationException("AGENT_CREATE_FAILED: daemon transient disconnect");
                }

                // 首次重试成功前原会话不得被提前杀死
                Assert.Empty(cancelledSessions);
                return Task.FromResult(new AdapterLaunchResult { SessionId = "fix-session-2", SessionTitle = req.SessionTitle });
            },
            onCancel: sid =>
            {
                cancelledSessions.Add(sid);
                return Task.FromResult(true);
            });

        using DirectoryCoordinatorFixture f = new(_tempRoot, "merge-retry-protect", Enum_WorkspaceIsolationMode.Isolated, adapter);
        f.Config.DispatchLaunchTimeoutSeconds = 0;
        f.Config.MaxTransientDispatchRetries = 2;
        f.Config.PreferFreshFixSessionOnMergeFailure = true;

        TaskItem task = f.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "修复保护原会话",
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            PublishImmediately = true
        });
        f.BoardService.TryClaimNextQueuedTask(_ => true);
        f.BoardService.BindExecutionContext(task.Id, "orig-session-1", "[#1] orig", "task/t-1", f.RepoRoot);
        MergeRetryOutcome retryOutcome = f.BoardService.MarkMergeRetryNeededWithOutcome(
            task.Id, "verify failed", "log", Enum_MergeFailureKind.VerifyFailed, "base1");

        MergeRetryCoordinator retryCoordinator = new(
            f.BoardService,
            f.AdapterRegistry,
            mergeWaitHub: null,
            messageService: null,
            NullLogger.Instance)
        {
            DispatchRetryDelayAsync = (delay, _) =>
            {
                recordedDelays.Add(delay);
                return Task.CompletedTask;
            }
        };

        await retryCoordinator.HandleRetryableFailureAsync(retryOutcome, "verify failed", "fix it", CancellationToken.None);

        Assert.Equal(2, launchCalls);
        Assert.Equal([TimeSpan.FromSeconds(2)], recordedDelays);
        Assert.Equal(["orig-session-1"], cancelledSessions);
        Assert.Equal("fix-session-2", f.BoardService.GetTaskDetail(task.Id)!.Task.SessionId);

        // 场景 2：永久失败时不得误杀原会话
        List<string> cancelledOnFail = [];
        ScriptedAdapter permanentFailAdapter = new(
            AdapterConsts.ADAPTER_ANTIGRAVITY,
            Enum_HarnessTransportKind.NativeRpc,
            onLaunch: (_, _) => throw new InvalidOperationException("调用 Antigravity 接口失败（HTTP 401）：Unauthorized"),
            onCancel: sid =>
            {
                cancelledOnFail.Add(sid);
                return Task.FromResult(true);
            });

        using DirectoryCoordinatorFixture f2 = new(_tempRoot, "merge-retry-fail-no-kill", Enum_WorkspaceIsolationMode.Isolated, permanentFailAdapter);
        f2.Config.DispatchLaunchTimeoutSeconds = 0;
        f2.Config.PreferFreshFixSessionOnMergeFailure = true;
        TaskItem t2 = f2.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "永久失败不杀原会话",
            AdapterName = AdapterConsts.ADAPTER_ANTIGRAVITY,
            PublishImmediately = true
        });
        f2.BoardService.TryClaimNextQueuedTask(_ => true);
        f2.BoardService.BindExecutionContext(t2.Id, "orig-keep-alive", "[#2] orig", "task/t-2", f2.RepoRoot);
        MergeRetryOutcome outcome2 = f2.BoardService.MarkMergeRetryNeededWithOutcome(
            t2.Id, "verify failed", "log", Enum_MergeFailureKind.VerifyFailed, "base2");

        MergeRetryCoordinator retryCoord2 = new(f2.BoardService, f2.AdapterRegistry, null, null, NullLogger.Instance)
        {
            DispatchRetryDelayAsync = (_, _) => Task.CompletedTask
        };
        await retryCoord2.HandleRetryableFailureAsync(outcome2, "verify failed", "fix it", CancellationToken.None);

        Assert.Empty(cancelledOnFail);
        Assert.Equal(Enum_TaskStatus.Failed, f2.BoardService.GetTaskDetail(t2.Id)!.Task.Status);
    }

    // 行为: CliHarnessAdapter stdin 写入失败时同步清理 _sessionWorkingDirs 与 _sessionMcpBindings，无内存泄漏
    [Fact]
    public async Task CliHarnessAdapter_WhenStdinWriteFails_CleansUpWorkingDirAndMcpBindings()
    {
        string stubDir = Path.Combine(_tempRoot, "cli-stdin-fail");
        string captureFile = Path.Combine(stubDir, "cap.txt");
        string stubExe = TestCliStubHelper.CreateAtomicArgsCaptureScript(stubDir, "cli-fail-stub", captureFile, drainStdin: false);

        CliHarnessProfile profile = new()
        {
            Name = AdapterConsts.ADAPTER_CODEX,
            Executable = stubExe,
            ArgumentTemplates = ["exec", "{prompt}"],
            StdinArgumentTemplates = ["exec", "-"]
        };
        CliHarnessAdapter adapter = new(profile, stubDir);

        // 构造超长提示词触发 useStdin = true，并传入已取消的 token 使 WriteUtf8PromptToStdinAsync 确定性失败
        using CancellationTokenSource cancelledCts = new();
        cancelledCts.Cancel();
        string longPrompt = new('A', AdapterConsts.CLI_WINDOWS_SAFE_COMMAND_LINE_LENGTH + 2048);

        await Assert.ThrowsAnyAsync<OperationCanceledException>(() =>
            adapter.LaunchSessionAsync(new AdapterLaunchRequest
            {
                Task = new TaskItem { Id = 901, Title = "stdin fail cleanup" },
                SessionTitle = "[#901] stdin fail",
                Prompt = longPrompt,
                ExecutionMode = Enum_ExecutionMode.AutoImplement,
                RepositoryRoot = stubDir,
                WorktreePath = stubDir,
                RepositoryId = "repo-cli-leak",
                ToolProfile = AdapterConsts.TOOL_PROFILE_WORKER
            }, cancelledCts.Token));

        Assert.Equal(0, adapter.TrackedWorkingDirCount);
        Assert.Equal(0, adapter.TrackedMcpBindingCount);
    }

    // 行为: Git Worktree / ForwardOnly / InPlace / PushBranch / Fetch 瞬时网络重试保留已变基树，耗尽返回 TransientNetworkFailed 且不触发 [Fix-1]
    [Fact]
    public async Task GitWorkspaceManager_TransientNetworkRetries_PreserveRebasedTreeAndAvoidFixSessionOnExhaustion()
    {
        string caseDir = Path.Combine(_tempRoot, "git-net-retry");
        string bareDir = Path.Combine(caseDir, "remote.git");
        string mainDir = Path.Combine(caseDir, "main");
        string wtRoot = Path.Combine(caseDir, "wt");
        await TestGitHelper.InitBareRepoAsync(_realRunner, bareDir);
        await TestGitHelper.InitRepoAsync(_realRunner, mainDir);
        await File.WriteAllTextAsync(Path.Combine(mainDir, "README.md"), "init\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.CommitAllAsync(_realRunner, mainDir, "init");
        await TestGitHelper.RunGitOrThrowAsync(_realRunner, mainDir, ["remote", "add", "origin", bareDir]);
        await TestGitHelper.RunGitOrThrowAsync(_realRunner, mainDir, ["push", "-u", "origin", "main"]);

        // 1) Git Worktree RebaseVerifyAndMergeAsync：push 前 2 次超时，第 3 次成功，rebase 只跑 1 次
        int rebaseCount = 0;
        int pushCount = 0;
        List<TimeSpan> recordedDelays = [];
        InterceptingProcessRunner wrapper = new(_realRunner, (args, wd) =>
        {
            if (args.Count >= 1 && args[0] == "rebase" && !args.Contains("--abort"))
            {
                rebaseCount++;
            }

            if (args.Count >= 1 && args[0] == "push" && args.Any(a => a.Contains("HEAD:refs/heads/main", StringComparison.Ordinal)))
            {
                pushCount++;
                if (pushCount == 1)
                {
                    return new CommandExecutionResult { ExitCode = 128, StandardError = "ssh: connect to host ssh.github.com port 443: Connection timed out" };
                }

                if (pushCount == 2)
                {
                    return new CommandExecutionResult { ExitCode = 128, StandardError = "kex_exchange_identification: Connection closed by remote host" };
                }
            }

            return null;
        });

        BoardProjectConfig cfg = new()
        {
            RepositoryName = "GitNetRetry",
            RepositoryRoot = mainDir,
            DataDirectory = Path.Combine(caseDir, "data"),
            WorktreeRoot = wtRoot,
            BaseBranch = "main",
            RemoteName = "origin",
            AutoPush = true,
            MaxTransientPushRetries = 3,
            VerifyCommands = []
        };
        GitWorkspaceManager manager = new(cfg, wrapper)
        {
            TransientNetworkRetryDelayAsync = (d, _) =>
            {
                recordedDelays.Add(d);
                return Task.CompletedTask;
            }
        };

        WorktreeLease lease = await manager.CreateTaskWorktreeAsync(11, CancellationToken.None);
        await File.WriteAllTextAsync(Path.Combine(lease.WorktreePath, "feature11.txt"), "hello\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.CommitAllAsync(_realRunner, lease.WorktreePath, "feat 11");
        TaskItem task11 = new()
        {
            Id = 11,
            Title = "Worktree 瞬时推送重试",
            BranchName = lease.BranchName,
            WorktreePath = lease.WorktreePath,
            BaselineCommitHash = lease.BaseCommitHash
        };

        MergeExecutionResult mergeOk = await manager.RebaseVerifyAndMergeAsync(task11, CancellationToken.None);
        Assert.True(mergeOk.Succeeded, mergeOk.FailureReason);
        Assert.Equal(1, rebaseCount);
        Assert.Equal(3, pushCount);
        Assert.Equal([TimeSpan.FromSeconds(2), TimeSpan.FromSeconds(5)], recordedDelays);
        await manager.RemoveTaskWorktreeAsync(11, lease.BranchName, lease.WorktreePath, deleteBranch: true, CancellationToken.None);

        // 2) Git PushBranchAsync：前 2 次 DNS/TLS 抖动，第 3 次成功；若耗尽返回 TransientNetworkFailed
        int branchPushCount = 0;
        List<TimeSpan> branchDelays = [];
        InterceptingProcessRunner branchWrapper = new(_realRunner, (args, _) =>
        {
            if (args.Count >= 1 && args[0] == "push" && args.Any(a => a.Contains("refs/heads/task/t-12", StringComparison.Ordinal)))
            {
                branchPushCount++;
                if (branchPushCount <= 2)
                {
                    return new CommandExecutionResult { ExitCode = 128, StandardError = "fatal: unable to access: Could not resolve host: github.com" };
                }
            }
            return null;
        });
        GitWorkspaceManager branchMgr = new(cfg, branchWrapper)
        {
            TransientNetworkRetryDelayAsync = (d, _) => { branchDelays.Add(d); return Task.CompletedTask; }
        };
        WorktreeLease lease12 = await branchMgr.CreateTaskWorktreeAsync(12, CancellationToken.None);
        await File.WriteAllTextAsync(Path.Combine(lease12.WorktreePath, "f12.txt"), "12\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.CommitAllAsync(_realRunner, lease12.WorktreePath, "feat 12");
        TaskItem task12 = new() { Id = 12, Title = "PushBranch 重试", BranchName = lease12.BranchName, WorktreePath = lease12.WorktreePath, BaselineCommitHash = lease12.BaseCommitHash };

        VcsBranchPublishResult pushBranchOk = await branchMgr.PushBranchAsync(task12, "task/t-12", allowForceWithLease: false, CancellationToken.None);
        Assert.True(pushBranchOk.Succeeded, pushBranchOk.FailureReason);
        Assert.Equal(3, branchPushCount);
        Assert.Equal([TimeSpan.FromSeconds(2), TimeSpan.FromSeconds(5)], branchDelays);

        // 3) MergeBranchForwardOnlyAsync：push 遇 HTTP 503 重试成功
        await TestGitHelper.RunGitOrThrowAsync(_realRunner, mainDir, ["branch", "dev", "main"]);
        await TestGitHelper.RunGitOrThrowAsync(_realRunner, mainDir, ["push", "origin", "dev"]);
        int forwardPushCount = 0;
        InterceptingProcessRunner forwardWrapper = new(_realRunner, (args, _) =>
        {
            if (args.Count >= 1 && args[0] == "push" && args.Any(a => a.Contains("HEAD:refs/heads/dev", StringComparison.Ordinal)))
            {
                forwardPushCount++;
                if (forwardPushCount == 1)
                {
                    return new CommandExecutionResult { ExitCode = 128, StandardError = "error: RPC failed; HTTP 503 curl 22 The requested URL returned error: 503" };
                }
            }
            return null;
        });
        GitWorkspaceManager forwardMgr = new(cfg, forwardWrapper)
        {
            TransientNetworkRetryDelayAsync = (_, _) => Task.CompletedTask
        };
        VcsBranchPublishResult forwardOk = await forwardMgr.MergeBranchForwardOnlyAsync(task12, "dev", null, null, CancellationToken.None);
        Assert.True(forwardOk.Succeeded, forwardOk.FailureReason);
        Assert.Equal(2, forwardPushCount);

        // 4) Git Worktree 瞬时网络耗尽 -> Enum_MergeFailureKind.TransientNetworkFailed，且 TaskBoardService 直接 Failed、不增加 RetryCount、不拉 [Fix-1]
        int exhaustPushCount = 0;
        List<TimeSpan> exhaustDelays = [];
        InterceptingProcessRunner exhaustWrapper = new(_realRunner, (args, _) =>
        {
            if (args.Count >= 1 && args[0] == "push" && args.Any(a => a.Contains("HEAD:refs/heads/main", StringComparison.Ordinal)))
            {
                exhaustPushCount++;
                return new CommandExecutionResult { ExitCode = 128, StandardError = "fatal: early EOF; Connection reset by peer" };
            }
            return null;
        });
        GitWorkspaceManager exhaustMgr = new(cfg, exhaustWrapper)
        {
            TransientNetworkRetryDelayAsync = (d, _) => { exhaustDelays.Add(d); return Task.CompletedTask; }
        };
        MergeExecutionResult exhaustRes = await exhaustMgr.RebaseVerifyAndMergeAsync(task12, CancellationToken.None);
        Assert.False(exhaustRes.Succeeded);
        Assert.Equal(Enum_MergeFailureKind.TransientNetworkFailed, exhaustRes.FailureKind);
        Assert.Equal(4, exhaustPushCount); // 1 次初次 + 3 次重试
        Assert.Equal([TimeSpan.FromSeconds(2), TimeSpan.FromSeconds(5), TimeSpan.FromSeconds(10)], exhaustDelays);

        // 验证 TaskBoardService.MarkMergeRetryNeededWithOutcome 面对 TransientNetworkFailed 直接标 Failed 且不计入 RetryCount
        string dbPath = Path.Combine(caseDir, "data", "net-board.db");
        Directory.CreateDirectory(Path.GetDirectoryName(dbPath)!);
        SqliteTaskRepository repo = new(dbPath);
        repo.Initialize();
        TaskBoardService board = new(repo, cfg, new BoardChangeNotifier());
        TaskItem boardTask = board.CreateTask(new CreateTaskRequest { Title = "纯网络故障不拉 Fix", PublishImmediately = true });
        board.TryClaimNextQueuedTask(_ => true);
        MergeRetryOutcome boardOutcome = board.MarkMergeRetryNeededWithOutcome(
            boardTask.Id, exhaustRes.FailureReason!, exhaustRes.OutputLog, exhaustRes.FailureKind, exhaustRes.BaseHeadHash);
        Assert.Equal(Enum_TaskStatus.Failed, boardOutcome.Task.Status);
        Assert.Equal(0, boardOutcome.Task.RetryCount);
        Assert.False(boardOutcome.CountedAsFailure);

        await manager.RemoveTaskWorktreeAsync(12, lease12.BranchName, lease12.WorktreePath, deleteBranch: true, CancellationToken.None);

        // 5) Git InPlaceBackup 模式瞬时网络重试成功
        int inPlacePushCount = 0;
        InterceptingProcessRunner inPlaceWrapper = new(_realRunner, (args, _) =>
        {
            if (args.Count >= 1 && args[0] == "push" && args.Any(a => a.Contains("HEAD:refs/heads/main", StringComparison.Ordinal)))
            {
                inPlacePushCount++;
                if (inPlacePushCount == 1)
                {
                    return new CommandExecutionResult { ExitCode = 128, StandardError = "fatal: unable to access: schannel: SSL/TLS connection reset" };
                }
            }
            return null;
        });
        BoardProjectConfig inPlaceCfg = cfg.CloneShallow();
        inPlaceCfg.WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup;
        GitWorkspaceManager inPlaceMgr = new(inPlaceCfg, inPlaceWrapper)
        {
            TransientNetworkRetryDelayAsync = (_, _) => Task.CompletedTask
        };
        WorktreeLease inPlaceLease = await inPlaceMgr.CreateInPlaceTaskWorktreeAsync(13, CancellationToken.None);
        await File.WriteAllTextAsync(Path.Combine(mainDir, "inplace13.txt"), "inplace\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.CommitAllAsync(_realRunner, mainDir, "feat 13");
        TaskItem task13 = new() { Id = 13, Title = "InPlace 网络重试", BranchName = inPlaceLease.BranchName, WorktreePath = inPlaceLease.WorktreePath, BaselineCommitHash = inPlaceLease.BaseCommitHash };

        MergeExecutionResult inPlaceOk = await inPlaceMgr.RebaseVerifyAndMergeAsync(task13, CancellationToken.None);
        Assert.True(inPlaceOk.Succeeded, inPlaceOk.FailureReason);
        Assert.Equal(2, inPlacePushCount);
        await inPlaceMgr.RemoveTaskWorktreeAsync(13, inPlaceLease.BranchName, inPlaceLease.WorktreePath, deleteBranch: true, treatAsDelivered: true, CancellationToken.None);

        // 6) git fetch 永久鉴权失败快速失败（0 次重试），瞬时超时重试后返回 TransientNetworkFailed
        int authFetchCount = 0;
        InterceptingProcessRunner authFetchWrapper = new(_realRunner, (args, _) =>
        {
            if (args.Count >= 1 && args[0] == "fetch")
            {
                authFetchCount++;
                return new CommandExecutionResult { ExitCode = 128, StandardError = "fatal: Authentication failed for 'https://github.com/org/repo.git'" };
            }
            return null;
        });
        GitWorkspaceManager authFetchMgr = new(cfg, authFetchWrapper)
        {
            TransientNetworkRetryDelayAsync = (_, _) => Task.CompletedTask
        };
        await Assert.ThrowsAsync<InvalidOperationException>(() => authFetchMgr.CreateTaskWorktreeAsync(14, CancellationToken.None));
        Assert.Equal(1, authFetchCount);
    }

    // 行为: SVN Isolated 与 InPlaceBackup 仅包裹 svn commit 瞬时重试（不重跑 add/delete、不回滚本地副本），并容错服务端已提交但回包断连
    [Theory]
    [InlineData(Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task SvnWorkspaceProvider_RetriesCommitOnly_ToleratesResponseDrop_AndPreservesLocalCopyOnExhaustion(
        Enum_WorkspaceIsolationMode isolationMode)
    {
        string caseDir = Path.Combine(_tempRoot, $"svn-net-{isolationMode}");
        string repoDir = Path.Combine(caseDir, "repo");
        string dataDir = Path.Combine(caseDir, "data");
        Directory.CreateDirectory(Path.Combine(repoDir, ".svn"));
        Directory.CreateDirectory(Path.Combine(repoDir, "Src"));
        Directory.CreateDirectory(dataDir);
        await File.WriteAllTextAsync(Path.Combine(repoDir, "Src", "Old.cs"), "old\n", TestGitHelper.Utf8NoBom);

        int addCalls = 0;
        int commitCalls = 0;
        int mode = 1; // 1 = 两次瞬时超时后第3次成功; 2 = 第1次断连后第2次报 out of date 且 svn log 证实已入库; 3 = 耗尽失败
        List<TimeSpan> recordedDelays = [];

        FakeSvnProcessRunner fakeSvn = new(args =>
        {
            string cmd = args.Count > 0 ? args[0] : string.Empty;
            return cmd switch
            {
                "info" => new CommandExecutionResult { ExitCode = 0, StandardOutput = "Revision: 42\n" },
                "status" => new CommandExecutionResult
                {
                    ExitCode = 0,
                    StandardOutput = mode == 1
                        ? (File.Exists(Path.Combine(repoDir, "Src", "New1.cs")) ? "A       Src/New1.cs\n" : string.Empty)
                        : "M       Src/Old.cs\n"
                },
                "add" => IncrementAndOk(ref addCalls),
                "delete" => new CommandExecutionResult { ExitCode = 0 },
                "commit" => HandleSvnCommit(ref commitCalls, mode),
                "log" => new CommandExecutionResult { ExitCode = 0, StandardOutput = "r43 | bot | 2026-12-26\n\nAgentBoard task #202: SVN 回包断连容错\n" },
                _ => new CommandExecutionResult { ExitCode = 0 }
            };
        });

        BoardProjectConfig config = new()
        {
            RepositoryName = $"SvnNet_{isolationMode}",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Svn,
            WorkspaceIsolationMode = isolationMode,
            SvnAutoCommit = true,
            MaxTransientPushRetries = 2
        };

        using SvnWorkspaceProvider provider = new(config, fakeSvn)
        {
            TransientNetworkRetryDelayAsync = (d, _) => { recordedDelays.Add(d); return Task.CompletedTask; }
        };

        // 场景 1：仅包裹 svn commit，add 只跑 1 次，commit 重试 2 次后成功
        TaskItem t1 = new() { Id = 201, Title = "SVN 瞬时提交重试", AllowedScopes = ["Src/**"] };
        VcsWorkspaceLease lease1 = await provider.IsolateAsync(t1, CancellationToken.None);
        t1.WorktreePath = lease1.WorkspacePath;
        await File.WriteAllTextAsync(Path.Combine(lease1.WorkspacePath, "Src", "New1.cs"), "class New1 {}\n", TestGitHelper.Utf8NoBom);
        VcsApplyResult res1 = await provider.ApplyToBaselineAsync(t1, null, null, CancellationToken.None);
        Assert.True(res1.Succeeded, res1.FailureReason);
        Assert.Equal(1, addCalls);
        Assert.Equal(3, commitCalls);
        Assert.Equal([TimeSpan.FromSeconds(2), TimeSpan.FromSeconds(5)], recordedDelays);

        // 场景 2：服务端已提交但回包断连 -> 第 2 次报 out of date，经 svn log 复核包含 task marker 容错成功
        mode = 2;
        commitCalls = 0;
        recordedDelays.Clear();
        TaskItem t2 = new() { Id = 202, Title = "SVN 回包断连容错", AllowedScopes = ["Src/**"] };
        VcsWorkspaceLease lease2 = await provider.IsolateAsync(t2, CancellationToken.None);
        t2.WorktreePath = lease2.WorkspacePath;
        await File.WriteAllTextAsync(Path.Combine(lease2.WorkspacePath, "Src", "Old.cs"), "updated-202\n", TestGitHelper.Utf8NoBom);
        VcsApplyResult res2 = await provider.ApplyToBaselineAsync(t2, null, null, CancellationToken.None);
        Assert.True(res2.Succeeded, res2.FailureReason);
        Assert.Equal(2, commitCalls);

        // 场景 3：瞬时网络耗尽 -> 返回 TransientNetworkFailed 且保留本地工作副本不回滚
        mode = 3;
        commitCalls = 0;
        recordedDelays.Clear();
        TaskItem t3 = new() { Id = 203, Title = "SVN 提交耗尽保留副本", AllowedScopes = ["Src/**"] };
        VcsWorkspaceLease lease3 = await provider.IsolateAsync(t3, CancellationToken.None);
        t3.WorktreePath = lease3.WorkspacePath;
        await File.WriteAllTextAsync(Path.Combine(lease3.WorkspacePath, "Src", "Old.cs"), "keep-local-203\n", TestGitHelper.Utf8NoBom);
        VcsApplyResult res3 = await provider.ApplyToBaselineAsync(t3, null, null, CancellationToken.None);
        Assert.False(res3.Succeeded);
        Assert.Equal(Enum_MergeFailureKind.TransientNetworkFailed, res3.FailureKind);
        Assert.Equal(3, commitCalls); // 1 次初次 + 2 次重试
        Assert.Equal("keep-local-203\n", await File.ReadAllTextAsync(Path.Combine(repoDir, "Src", "Old.cs")));

        static CommandExecutionResult IncrementAndOk(ref int counter)
        {
            counter++;
            return new CommandExecutionResult { ExitCode = 0 };
        }

        static CommandExecutionResult HandleSvnCommit(ref int counter, int currentMode)
        {
            counter++;
            if (currentMode == 1)
            {
                return counter <= 2
                    ? new CommandExecutionResult { ExitCode = 1, StandardError = "svn: E175002: Connection timed out" }
                    : new CommandExecutionResult { ExitCode = 0, StandardOutput = "Committed revision 43.\n" };
            }

            if (currentMode == 2)
            {
                return counter == 1
                    ? new CommandExecutionResult { ExitCode = 1, StandardError = "svn: E730054: Connection reset by peer" }
                    : new CommandExecutionResult { ExitCode = 1, StandardError = "svn: E155011: File 'Src/Old.cs' is out of date" };
            }

            return new CommandExecutionResult { ExitCode = 1, StandardError = "svn: E170013: Unable to connect to a repository; Connection timed out" };
        }
    }

    // 行为: Directory 模式（Isolated / InPlaceBackup）保持纯本地无网络路径，无副作用正常交付
    [Theory]
    [InlineData(Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task DirectorySnapshotWorkspaceProvider_RemainsPureLocalNoOpForNetworkRetries(Enum_WorkspaceIsolationMode isolationMode)
    {
        string caseDir = Path.Combine(_tempRoot, $"dir-noop-{isolationMode}");
        string repoDir = Path.Combine(caseDir, "repo");
        string dataDir = Path.Combine(caseDir, "data");
        Directory.CreateDirectory(Path.Combine(repoDir, "Src"));
        Directory.CreateDirectory(dataDir);
        await File.WriteAllTextAsync(Path.Combine(repoDir, "Src", "App.cs"), "v1\n", TestGitHelper.Utf8NoBom);

        BoardProjectConfig cfg = new()
        {
            RepositoryName = $"DirNoOp_{isolationMode}",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = isolationMode,
            MaxTransientPushRetries = 3
        };
        using DirectorySnapshotWorkspaceProvider provider = new(cfg);
        TaskItem task = new() { Id = 301, Title = "Directory 纯本地交付", AllowedScopes = ["Src/**"] };
        VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
        task.WorktreePath = lease.WorkspacePath;
        await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "Src", "App.cs"), "v2\n", TestGitHelper.Utf8NoBom);

        VcsApplyResult res = await provider.ApplyToBaselineAsync(task, null, null, CancellationToken.None);
        Assert.True(res.Succeeded, res.FailureReason);
        Assert.Equal("v2\n", await File.ReadAllTextAsync(Path.Combine(repoDir, "Src", "App.cs")));
    }

    // 行为: Paseo inspect 无 Token 时兜底解析 paseo logs --json，且 PaseoWorkspaceCoordinator 清理失败记录诊断日志
    [Fact]
    public async Task PaseoHarnessAdapter_FallsBackToLogsUsage_AndLogsWorkspaceArchiveFailure()
    {
        RecordingLogger logger = new();
        QueuePaseoRunner runner = new();
        // 1) inspect 无 Token -> logs JSON 对象数组兜底
        runner.Enqueue(new PaseoCliResult(0, """{"agent":{"id":"ag_u1","status":"idle"}}""", string.Empty));
        runner.Enqueue(new PaseoCliResult(
            0,
            """{"entries":[{"type":"assistant","message":{"id":"m1","model":"gemini-4-neon","usage":{"input_tokens":1000,"output_tokens":250,"cache_read_input_tokens":400}}},{"type":"result","usage":{"input_tokens":1600,"output_tokens":450,"cache_read_input_tokens":500,"estimatedCostUsd":0.042}}]}""",
            string.Empty));
        // 2) inspect 失败 -> logs JSONL 兜底
        runner.Enqueue(new PaseoCliResult(1, string.Empty, "inspect unavailable"));
        runner.Enqueue(new PaseoCliResult(
            0,
            "{\"type\":\"assistant\",\"message\":{\"id\":\"m2\",\"usage\":{\"inputTokens\":800,\"outputTokens\":120,\"cachedTokens\":200}}}\n{\"type\":\"assistant\",\"message\":{\"id\":\"m3\",\"usage\":{\"inputTokens\":400,\"outputTokens\":80,\"cachedTokens\":100}}}\n",
            string.Empty));
        // 3) ArchiveSessionAsync -> workspace archive 返回非零退出码，记录 Warning 日志而非静默吞掉
        runner.Enqueue(new PaseoCliResult(0, """{"ok":true}""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """[{"id":"ag_u1","workspaceId":"wks_task_71","archived":true}]""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """[{"workspaceId":"wks_task_71","name":"[#71][Dev] 测试"}]""", string.Empty));
        runner.Enqueue(new PaseoCliResult(1, string.Empty, "daemon busy cannot archive workspace"));

        PaseoHarnessAdapter adapter = new(runner, _tempRoot, logger);

        AdapterSessionUsage? u1 = await adapter.GetSessionUsageAsync("ag_u1", CancellationToken.None);
        Assert.NotNull(u1);
        Assert.Equal("paseo:logs", u1!.Source);
        Assert.Equal(2100, u1.InputTokens); // Anthropic exclusive 1600 + 500 cached
        Assert.Equal(450, u1.OutputTokens);
        Assert.Equal(500, u1.CachedTokens);
        Assert.Equal(0.042m, u1.EstimatedCostUsd);

        AdapterSessionUsage? u2 = await adapter.GetSessionUsageAsync("ag_u2", CancellationToken.None);
        Assert.NotNull(u2);
        Assert.Equal("paseo:logs", u2!.Source);
        Assert.Equal(1200, u2.InputTokens);
        Assert.Equal(200, u2.OutputTokens);
        Assert.Equal(300, u2.CachedTokens);

        Assert.True(await adapter.ArchiveSessionAsync("ag_u1", archived: true, CancellationToken.None));
        Assert.Contains(logger.Entries, e => e.Level == LogLevel.Warning && e.Message.Contains("wks_task_71", StringComparison.Ordinal));
    }

    // 行为: SessionUsageLedgerCollector 外层超时 >= 8s，且回退 duration_only 时输出结构化 Debug 日志
    [Fact]
    public async Task SessionUsageLedgerCollector_HasTimeoutAtLeast8Seconds_AndLogsDebugOnDurationOnlyFallback()
    {
        Assert.True(SessionUsageLedgerCollector.DEFAULT_USAGE_QUERY_TIMEOUT_SECONDS >= 8);
        Assert.True(SessionUsageLedgerCollector.UsageQueryTimeout >= TimeSpan.FromSeconds(8));

        string dbDir = Path.Combine(_tempRoot, "ledger-debug");
        Directory.CreateDirectory(dbDir);
        SqliteTaskRepository taskRepo = new(Path.Combine(dbDir, "board.db"));
        taskRepo.Initialize();
        TaskBoardService board = new(taskRepo, new BoardProjectConfig { RepositoryRoot = dbDir, DataDirectory = dbDir }, new BoardChangeNotifier());
        TaskItem ledgerTask = board.CreateTask(new CreateTaskRequest { Title = "台账降级日志测试", PublishImmediately = true });
        SqliteTaskLedgerRepository ledgerRepo = new(taskRepo);
        TaskLedgerService ledgerService = new(ledgerRepo, taskRepo);

        RecordingLogger logger = new();
        ScriptedAdapter nullUsageAdapter = new(AdapterConsts.ADAPTER_PASEO, Enum_HarnessTransportKind.LocalCli,
            (_, _) => Task.FromResult(new AdapterLaunchResult { SessionId = "s", SessionTitle = "t" }));

        await SessionUsageLedgerCollector.TryCollectAndRecordAsync(
            ledgerService,
            nullUsageAdapter,
            logger,
            taskId: ledgerTask.Id,
            sessionId: "ag_no_tokens",
            fallbackModel: "pro",
            phase: "dev",
            durationMs: 1234,
            CancellationToken.None);

        IReadOnlyList<TaskLedgerEntry> entries = ledgerService.GetTaskLedger(ledgerTask.Id);
        Assert.Single(entries);
        Assert.Equal("duration_only", entries[0].UsageSource);
        Assert.Contains(logger.Entries, e => e.Level == LogLevel.Debug && e.Message.Contains("duration_only", StringComparison.Ordinal));
    }

    // 行为: ParentIndependentAuditService 默认超时 >= 300s（不受 180s 拖死）、支持瞬时拉起重试，并给出 StrictNoNetwork JSON 代码块兜底指引
    [Fact]
    public async Task ParentIndependentAuditService_DefaultsToAtLeast300s_RetriesTransientLaunch_AndGuidesStrictNoNetworkJson()
    {
        IndependentDiffReviewConfig defaultCfg = new();
        Assert.True(ParentIndependentAuditService.ResolveAuditTimeoutSeconds(defaultCfg) >= 300);
        Assert.Equal(420, ParentIndependentAuditService.ResolveAuditTimeoutSeconds(new IndependentDiffReviewConfig { AuditTimeoutSeconds = 420 }));

        string prompt = ParentIndependentAuditService.BuildParentAuditPrompt(
            new TaskItem { Id = 68, Title = "父单" },
            [new TaskItem { Id = 71, Title = "子单", Status = Enum_TaskStatus.Done, ChangedFiles = ["Src/A.cs"] }],
            ["Src/A.cs"],
            "+line",
            roundNumber: 1,
            maxRounds: 3,
            previousRound: null,
            verdictFilePath: Path.Combine(_tempRoot, "verdict.json"),
            vcs: VcsCapabilities.GitDefault);
        Assert.Contains("StrictNoNetwork", prompt, StringComparison.Ordinal);
        Assert.Contains("```json", prompt, StringComparison.Ordinal);

        // 验证拉起独立审计遇瞬时错误时按可注入延迟委托自动重试并产出 Passed 裁决
        int auditLaunchCalls = 0;
        List<TimeSpan> auditDelays = [];
        ScriptedAdapter auditAdapter = new(
            AdapterConsts.ADAPTER_PASEO,
            Enum_HarnessTransportKind.LocalCli,
            onLaunch: (req, _) =>
            {
                auditLaunchCalls++;
                if (auditLaunchCalls == 1)
                {
                    throw new InvalidOperationException("AGENT_CREATE_FAILED: ACP session does not expose model configuration");
                }

                return Task.FromResult(new AdapterLaunchResult { SessionId = "audit-sess-ok", SessionTitle = req.SessionTitle });
            },
            onStatus: _ => Task.FromResult(new AdapterSessionStatus
            {
                RunState = Enum_SessionRunState.Exited,
                Summary = "```json\n{\"verdict\":\"Passed\",\"summary\":\"全链路检查通过\",\"findings\":[]}\n```"
            }));

        using DirectoryCoordinatorFixture f = new(_tempRoot, "audit-retry", Enum_WorkspaceIsolationMode.Isolated, auditAdapter);
        f.Config.IndependentDiffReview.PollIntervalMs = 20;
        TaskItem parent = f.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "审计重试父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            PublishImmediately = true
        });
        TaskItem child = f.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "审计子单",
            ParentTaskId = parent.Id,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            PublishImmediately = true
        });
        f.BoardService.TryClaimNextQueuedTask(t => t.Id == child.Id);
        f.BoardService.MarkCompletedManually(child.Id, "abc1234", "done");

        ParentIndependentAuditService auditService = new(
            f.BoardService,
            f.AdapterRegistry,
            f.VcsProvider,
            _realRunner,
            f.GovernanceService,
            NullLogger<ParentIndependentAuditService>.Instance)
        {
            DispatchRetryDelayAsync = (d, _) => { auditDelays.Add(d); return Task.CompletedTask; }
        };

        ParentIndependentAuditResult auditRes = await auditService.RunAuditRoundAsync(parent.Id, CancellationToken.None);
        Assert.True(auditRes.Succeeded, auditRes.Summary);
        Assert.Equal(Enum_ReviewVerdict.Passed, auditRes.Verdict);
        Assert.Equal(2, auditLaunchCalls);
        Assert.Equal([TimeSpan.FromSeconds(2)], auditDelays);
    }

    // 行为: ParentEscalationCoordinator 拉起仲裁会话遇瞬时异常时按可注入延迟委托自动重试并成功登记仲裁会话
    [Fact]
    public async Task ParentEscalationCoordinator_RetriesTransientArbitrationLaunch_WithInjectableDelay()
    {
        int calls = 0;
        List<TimeSpan> recordedDelays = [];
        ScriptedAdapter adapter = new(
            AdapterConsts.ADAPTER_PASEO,
            Enum_HarnessTransportKind.LocalCli,
            onLaunch: (req, _) =>
            {
                calls++;
                if (calls == 1)
                {
                    throw new InvalidOperationException("AGENT_CREATE_FAILED: ACP session does not expose model configuration");
                }

                return Task.FromResult(new AdapterLaunchResult { SessionId = "arb-retry-ok", SessionTitle = req.SessionTitle });
            });

        using DirectoryCoordinatorFixture f = new(_tempRoot, "parent-esc-retry", Enum_WorkspaceIsolationMode.Isolated, adapter);
        TaskItem parent = f.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "仲裁重试父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            PublishImmediately = true
        });
        TaskItem child = f.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "仲裁重试子单",
            ParentTaskId = parent.Id,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            PublishImmediately = true
        });

        BoardChangeNotifier notifier = new();
        ParentEscalationCoordinator escalationCoordinator = new(
            f.BoardService,
            f.AdapterRegistry,
            new CollaborationWaitHub(f.BoardService, new TaskMessageService(
                new SqliteTaskRepository(f.Config.ResolveDatabasePath()),
                new SqliteTaskMessageRepository(f.Config.ResolveDatabasePath()),
                notifier), notifier),
            new SessionWakeHub(notifier),
            NullLogger.Instance,
            governanceService: f.GovernanceService)
        {
            DispatchRetryDelayAsync = (d, _) => { recordedDelays.Add(d); return Task.CompletedTask; }
        };

        bool woke = await escalationCoordinator.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = parent.Id,
            ChildTaskId = child.Id,
            ChildTaskTitle = child.Title,
            EscalationKind = "ChildFailed",
            Summary = "子单失败",
            Reason = "needs parent retry"
        }, CancellationToken.None);

        Assert.True(woke);
        Assert.Equal(2, calls);
        Assert.Equal([TimeSpan.FromSeconds(2)], recordedDelays);
        Assert.Contains("arb-retry-ok", f.BoardService.GetTaskDetail(parent.Id)!.Task.SessionIds);
    }

    // 行为: WorktreeOrphanService 识别检出已归档/终态 task/t-* 分支的孤儿 pool-* 槽位并归还 detached HEAD，
    // 清理已合入/已取消孤儿分支同时严格保护未合入分支交付成果；TaskSessionArchiveService 归档遵循同一安全红线
    [Fact]
    public async Task WorktreeOrphanAndArchiveServices_ReclaimStalePoolSlotsAndMergedCancelledBranches_WhileStrictlyProtectingUnmergedBranchDeliveries()
    {
        string caseDir = Path.Combine(_tempRoot, "orphan-and-archive");
        string mainDir = Path.Combine(caseDir, "repo");
        string wtRoot = Path.Combine(caseDir, "wt");
        string dataDir = Path.Combine(caseDir, "data");
        Directory.CreateDirectory(dataDir);

        await TestGitHelper.InitRepoAsync(_realRunner, mainDir);
        await File.WriteAllTextAsync(Path.Combine(mainDir, "base.txt"), "base\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.CommitAllAsync(_realRunner, mainDir, "init");
        string baseHash = (await TestGitHelper.RunGitOrThrowAsync(_realRunner, mainDir, ["rev-parse", "HEAD"])).StandardOutput.Trim();

        BoardProjectConfig cfg = new()
        {
            RepositoryName = "OrphanArchiveRepo",
            RepositoryRoot = mainDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtRoot,
            BaseBranch = "main",
            AutoPush = false,
            WorktreePoolMaxSize = 6
        };

        SqliteTaskRepository taskRepo = new(cfg.ResolveDatabasePath());
        taskRepo.Initialize();
        TaskBoardService board = new(taskRepo, cfg, new BoardChangeNotifier());
        List<string> occupied = [];
        GitWorkspaceManager gitMgr = new(cfg, _realRunner, boardService: board, occupiedWorktreePathsProvider: () => occupied);

        // 1) 创建工单 1（已合入且已归档），其 pool-0 槽位未隔离、未占用但仍停留在 task/t-1 分支
        TaskItem mergedArchived = board.CreateTask(new CreateTaskRequest { Title = "已合入已归档", PublishImmediately = true });
        WorktreeLease l1 = await gitMgr.CreateTaskWorktreeAsync(mergedArchived.Id, CancellationToken.None);
        occupied.Add(l1.WorktreePath); // 先保护 pool-0 不被后续工单复用
        await File.WriteAllTextAsync(Path.Combine(l1.WorktreePath, "m1.txt"), "m1\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.CommitAllAsync(_realRunner, l1.WorktreePath, "commit m1");
        board.TryClaimNextQueuedTask(_ => true);
        board.BindWorktreeLocation(mergedArchived.Id, l1.BranchName, l1.WorktreePath, l1.BaseCommitHash);
        board.MarkMergeSucceeded(mergedArchived.Id, baseHash, "merged");
        board.ArchiveTask(mergedArchived.Id, archived: true, "archived");

        // 2) 创建工单 2（分支交付未合入 main），有独立未合入提交，其分支必须受红线绝对保护！
        TaskItem branchDelivered = board.CreateTask(new CreateTaskRequest { Title = "分支交付未合入", AutoMerge = false, PublishImmediately = true });
        WorktreeLease l2 = await gitMgr.CreateTaskWorktreeAsync(branchDelivered.Id, CancellationToken.None);
        occupied.Add(l2.WorktreePath);
        await File.WriteAllTextAsync(Path.Combine(l2.WorktreePath, "deliver2.txt"), "precious\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.CommitAllAsync(_realRunner, l2.WorktreePath, "precious unmerged commit");
        string deliveredHash = (await TestGitHelper.RunGitOrThrowAsync(_realRunner, l2.WorktreePath, ["rev-parse", "HEAD"])).StandardOutput.Trim();
        board.TryClaimNextQueuedTask(_ => true);
        board.BindWorktreeLocation(branchDelivered.Id, l2.BranchName, l2.WorktreePath, l2.BaseCommitHash);
        board.MarkDeliveredOnBranch(branchDelivered.Id, deliveredHash, "delivered on branch");
        // 先归还 pool-1（不删分支）
        occupied.Remove(l2.WorktreePath);
        await gitMgr.RemoveTaskWorktreeAsync(branchDelivered.Id, l2.BranchName, l2.WorktreePath, deleteBranch: false, CancellationToken.None);

        // 3) 创建工单 3（已撤销），分支可安全删除
        TaskItem cancelledTask = board.CreateTask(new CreateTaskRequest { Title = "已撤销工单", PublishImmediately = true });
        WorktreeLease l3 = await gitMgr.CreateTaskWorktreeAsync(cancelledTask.Id, CancellationToken.None);
        occupied.Add(l3.WorktreePath);
        await File.WriteAllTextAsync(Path.Combine(l3.WorktreePath, "cancel3.txt"), "cancel\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.CommitAllAsync(_realRunner, l3.WorktreePath, "cancelled commit");
        board.CancelTask(cancelledTask.Id, Enum_CancelCascadePolicy.KeepDependentsBlocked, "cancelled");
        occupied.Remove(l3.WorktreePath);
        await gitMgr.RemoveTaskWorktreeAsync(cancelledTask.Id, l3.BranchName, l3.WorktreePath, deleteBranch: false, CancellationToken.None);

        // 4) 创建工单 4（活跃运行中），分支绝不可删
        TaskItem activeTask = board.CreateTask(new CreateTaskRequest { Title = "活跃工单", PublishImmediately = true });
        WorktreeLease l4 = await gitMgr.CreateTaskWorktreeAsync(activeTask.Id, CancellationToken.None);
        occupied.Add(l4.WorktreePath);
        board.TryClaimNextQueuedTask(_ => true);
        board.BindWorktreeLocation(activeTask.Id, l4.BranchName, l4.WorktreePath, l4.BaseCommitHash);

        // 移除 l1 占用标记，模拟 pool-0 未隔离、未占用但仍停留在已归档工单 #1 分支 task/t-1 的孤儿盲区
        occupied.Remove(l1.WorktreePath);

        // 5) 孤儿池槽识别：必须识别出仍停留在已归档 task/t-1 的 pool-0
        Dictionary<long, TaskItem> allTasksById = board.ListTasks(new TaskFilterQuery { IncludeArchived = true }).ToDictionary(t => t.Id);
        IReadOnlyList<OrphanWorktreeInfo> orphans = await gitMgr.ListOrphanWorktreesAsync(allTasksById, CancellationToken.None);
        OrphanWorktreeInfo pool0Orphan = Assert.Single(orphans, o => string.Equals(o.BranchName, l1.BranchName, StringComparison.Ordinal));
        Assert.True(pool0Orphan.ResetPoolSlotToDetached);
        Assert.False(pool0Orphan.ProtectUnmergedBranch);

        // 执行回收：pool-0 归还至 detached HEAD（目录健康保留），task/t-1 分支被安全删除
        int cleanedSlots = await gitMgr.CleanupOrphanWorktreesAsync(orphans, deleteBranches: true, allTasksById, CancellationToken.None);
        Assert.True(cleanedSlots >= 1);
        Assert.True(Directory.Exists(l1.WorktreePath));
        string pool0BranchAfter = (await TestGitHelper.RunGitOrThrowAsync(_realRunner, l1.WorktreePath, ["rev-parse", "--abbrev-ref", "HEAD"])).StandardOutput.Trim();
        Assert.Equal("HEAD", pool0BranchAfter);
        Assert.False(await BranchExistsAsync(mainDir, l1.BranchName));

        // 6) 孤儿 task/t-* 分支清理：删掉已撤销 task/t-3，绝对保留分支交付未合入 task/t-2 与活跃 task/t-4
        int cleanedBranches = await gitMgr.CleanupOrphanTaskBranchesAsync(allTasksById, CancellationToken.None);
        Assert.Equal(1, cleanedBranches);
        Assert.False(await BranchExistsAsync(mainDir, l3.BranchName));
        Assert.True(await BranchExistsAsync(mainDir, l2.BranchName)); // 严守未合入分支交付红线！
        Assert.True(await BranchExistsAsync(mainDir, l4.BranchName));

        // 7) TaskSessionArchiveService 归档验证：
        //    - 归档已合入工单 -> 删除残留 task/t-* 分支
        //    - 归档分支交付未合入工单 -> 严格保留 task/t-* 分支！
        HarnessAdapterRegistry registry = new([
            new ScriptedAdapter(AdapterConsts.ADAPTER_PASEO, Enum_HarnessTransportKind.LocalCli,
                (_, _) => Task.FromResult(new AdapterLaunchResult { SessionId = "s", SessionTitle = "t" }))
        ]);
        GitVcsWorkspaceProvider gitVcs = new(gitMgr, cfg, _realRunner);
        TaskSessionArchiveService archiveService = new(board, registry, NullLogger.Instance, gitMgr, gitVcs);

        // 归档未合入分支交付工单 #2 -> 分支必须保留
        await archiveService.ArchiveTaskAsync(branchDelivered.Id, archived: true, includeSubtasks: false, CancellationToken.None, syncSessionsInBackground: false);
        Assert.True(await BranchExistsAsync(mainDir, l2.BranchName));

        // 创建工单 5（已合入主干）并归档 -> 残留分支被安全删除
        TaskItem mergedForArchive = board.CreateTask(new CreateTaskRequest { Title = "归档删已合入分支", PublishImmediately = true });
        WorktreeLease l5 = await gitMgr.CreateTaskWorktreeAsync(mergedForArchive.Id, CancellationToken.None);
        await File.WriteAllTextAsync(Path.Combine(l5.WorktreePath, "m5.txt"), "m5\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.CommitAllAsync(_realRunner, l5.WorktreePath, "commit m5");
        board.TryClaimNextQueuedTask(_ => true);
        board.BindWorktreeLocation(mergedForArchive.Id, l5.BranchName, l5.WorktreePath, l5.BaseCommitHash);
        board.MarkMergeSucceeded(mergedForArchive.Id, baseHash, "merged 5");

        await archiveService.ArchiveTaskAsync(mergedForArchive.Id, archived: true, includeSubtasks: false, CancellationToken.None, syncSessionsInBackground: false);
        Assert.False(await BranchExistsAsync(mainDir, l5.BranchName));
    }

    // 行为: 非 Git（Directory / SVN）与 Git InPlaceBackup 孤儿快照巡检/清理严格落实 5 条保护红线（① 租约锁文件与活跃持锁者、② 非终态/活跃/休眠工单、③ AutoMerge=false 未合入交付快照、④ 活跃工单 checkpoints/、⑤ IsSameOrAncestorPath 越界拦截），同时准确清理已撤销/已合入/已删库孤儿并打通 TaskExecutionCoordinator
    [Theory]
    [InlineData(Enum_VcsKind.Directory)]
    [InlineData(Enum_VcsKind.Svn)]
    [InlineData(Enum_VcsKind.Git)]
    public async Task NonGitAndGitInPlaceOrphanCleanup_EnforcesAllFiveProtectionRedLines_AndCleansSafeOrphans(Enum_VcsKind vcsKind)
    {
        string caseDir = Path.Combine(_tempRoot, $"snapshot-orphan-{vcsKind.ToString().ToLowerInvariant()}");
        string repoDir = Path.Combine(caseDir, "repo");
        string dataDir = Path.Combine(caseDir, "data");
        string worktreeRoot = Path.Combine(caseDir, "worktrees");
        string outsideDir = Path.Combine(caseDir, "outside-secret");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(worktreeRoot);
        Directory.CreateDirectory(outsideDir);
        await File.WriteAllTextAsync(Path.Combine(repoDir, "README.md"), "repo-root\n", TestGitHelper.Utf8NoBom);
        await File.WriteAllTextAsync(Path.Combine(outsideDir, "keep.txt"), "outside\n", TestGitHelper.Utf8NoBom);

        if (vcsKind == Enum_VcsKind.Git)
        {
            await TestGitHelper.InitRepoAsync(_realRunner, repoDir, defaultBranch: "main");
            await TestGitHelper.CommitAllAsync(_realRunner, repoDir, "init");
        }

        BoardProjectConfig config = new()
        {
            RepositoryName = $"SnapshotOrphan-{vcsKind}",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = worktreeRoot,
            BaseBranch = "main",
            VcsKind = vcsKind,
            WorkspaceIsolationMode = vcsKind == Enum_VcsKind.Git
                ? Enum_WorkspaceIsolationMode.InPlaceBackup
                : Enum_WorkspaceIsolationMode.Isolated
        };

        string snapshotsRoot = Path.Combine(dataDir, "vcs-snapshots");
        Directory.CreateDirectory(snapshotsRoot);

        string markerFileName = vcsKind switch
        {
            Enum_VcsKind.Git => "active-git-inplace.json",
            Enum_VcsKind.Svn => "active-svn-inplace.json",
            _ => "active-inplace.json"
        };
        string vcsDirPrefix = vcsKind switch
        {
            Enum_VcsKind.Git => "git-task-",
            Enum_VcsKind.Svn => "svn-task-",
            _ => "directory-task-"
        };

        string CreateSnapshotDir(string name, bool withCheckpoints = false)
        {
            string dir = Path.Combine(snapshotsRoot, name);
            Directory.CreateDirectory(dir);
            File.WriteAllText(Path.Combine(dir, "meta.txt"), name, TestGitHelper.Utf8NoBom);
            if (withCheckpoints)
            {
                string cpDir = Path.Combine(dir, "checkpoints");
                Directory.CreateDirectory(cpDir);
                File.WriteAllText(Path.Combine(cpDir, "index.json"), "{}", TestGitHelper.Utf8NoBom);
            }
            return dir;
        }

        string? CreateIsolatedWorktreeDir(long taskId)
        {
            if (vcsKind == Enum_VcsKind.Git)
            {
                return null;
            }
            string dir = Path.Combine(worktreeRoot, $"snapshot-task-{taskId}");
            Directory.CreateDirectory(dir);
            File.WriteAllText(Path.Combine(dir, "work.txt"), $"task-{taskId}", TestGitHelper.Utf8NoBom);
            return dir;
        }

        // ① 红线 1：InPlaceLeaseLockStore 租约锁文件 + 活跃持锁工单 #101（即使不在 taskById 或强传目标也严禁碰）
        string leaseLockFile = Path.Combine(snapshotsRoot, markerFileName);
        await File.WriteAllTextAsync(leaseLockFile, "{\"taskId\":101,\"createdAtUtc\":\"2026-01-01T00:00:00Z\"}", TestGitHelper.Utf8NoBom);
        string leasedDir = CreateSnapshotDir($"{vcsDirPrefix}101", withCheckpoints: true);
        string? leasedWt = CreateIsolatedWorktreeDir(101);

        // ② 红线 2 + ④ 红线 4：活跃 Running 工单 #102 & 休眠 Waiting(WaitResumeStatus=Running) 工单 #103，均含 checkpoints/
        string runningDir = CreateSnapshotDir($"{vcsDirPrefix}102", withCheckpoints: true);
        string? runningWt = CreateIsolatedWorktreeDir(102);
        string hibernatedDir = CreateSnapshotDir($"{vcsDirPrefix}103", withCheckpoints: true);
        string? hibernatedWt = CreateIsolatedWorktreeDir(103);

        // ③ 红线 3：AutoMerge=false 未合入交付快照工单 #104（Status=Done, MergedCommitHash=null, AutoMerge=false）
        string unmergedDir = CreateSnapshotDir($"{vcsDirPrefix}104", withCheckpoints: false);
        string? unmergedWt = CreateIsolatedWorktreeDir(104);

        // 可清理孤儿：已撤销工单 #201、已合入主干终态工单 #202、已从看板删库的孤儿工单 #203
        string cancelledDir = CreateSnapshotDir($"{vcsDirPrefix}201", withCheckpoints: true);
        string? cancelledWt = CreateIsolatedWorktreeDir(201);
        string mergedDoneDir = CreateSnapshotDir($"{vcsDirPrefix}202", withCheckpoints: false);
        string? mergedDoneWt = CreateIsolatedWorktreeDir(202);
        string deletedFromDbDir = CreateSnapshotDir($"{vcsDirPrefix}203", withCheckpoints: false);
        string? deletedFromDbWt = CreateIsolatedWorktreeDir(203);

        Dictionary<long, TaskItem> taskById = new()
        {
            [102] = new TaskItem { Id = 102, Title = "Running", Status = Enum_TaskStatus.Running },
            [103] = new TaskItem { Id = 103, Title = "Hibernated", Status = Enum_TaskStatus.Waiting, WaitResumeStatus = Enum_TaskStatus.Running },
            [104] = new TaskItem { Id = 104, Title = "UnmergedDelivery", Status = Enum_TaskStatus.Done, AutoMerge = false, DeliveredBranchHash = "snap-104", MergedCommitHash = null },
            [201] = new TaskItem { Id = 201, Title = "Cancelled", Status = Enum_TaskStatus.Cancelled },
            [202] = new TaskItem { Id = 202, Title = "MergedDone", Status = Enum_TaskStatus.Done, AutoMerge = true, MergedCommitHash = "abc123456789" }
        };

        IVcsWorkspaceProvider provider = vcsKind switch
        {
            Enum_VcsKind.Git => new GitVcsWorkspaceProvider(new GitWorkspaceManager(config, _realRunner), config, _realRunner),
            Enum_VcsKind.Svn => new SvnWorkspaceProvider(config, new FakeSvnProcessRunner(_ => new CommandExecutionResult { ExitCode = 0 })),
            _ => new DirectorySnapshotWorkspaceProvider(config)
        };

        try
        {
            IReadOnlyList<VcsOrphanWorkspaceInfo> orphans = await provider.ListOrphanWorkspacesAsync(taskById, CancellationToken.None);
            HashSet<string> listedPaths = orphans.Select(o => Path.GetFullPath(o.WorkspacePath)).ToHashSet(StringComparer.OrdinalIgnoreCase);

            // 保护红线 1-4：绝不得出现在孤儿列表中
            Assert.DoesNotContain(Path.GetFullPath(leaseLockFile), listedPaths);
            Assert.DoesNotContain(Path.GetFullPath(leasedDir), listedPaths);
            Assert.DoesNotContain(Path.GetFullPath(runningDir), listedPaths);
            Assert.DoesNotContain(Path.GetFullPath(hibernatedDir), listedPaths);
            Assert.DoesNotContain(Path.GetFullPath(unmergedDir), listedPaths);
            if (leasedWt is not null) Assert.DoesNotContain(Path.GetFullPath(leasedWt), listedPaths);
            if (runningWt is not null) Assert.DoesNotContain(Path.GetFullPath(runningWt), listedPaths);
            if (hibernatedWt is not null) Assert.DoesNotContain(Path.GetFullPath(hibernatedWt), listedPaths);
            if (unmergedWt is not null) Assert.DoesNotContain(Path.GetFullPath(unmergedWt), listedPaths);

            // 可清理孤儿必须被准确检出
            Assert.Contains(Path.GetFullPath(cancelledDir), listedPaths);
            Assert.Contains(Path.GetFullPath(mergedDoneDir), listedPaths);
            Assert.Contains(Path.GetFullPath(deletedFromDbDir), listedPaths);
            if (cancelledWt is not null) Assert.Contains(Path.GetFullPath(cancelledWt), listedPaths);
            if (mergedDoneWt is not null) Assert.Contains(Path.GetFullPath(mergedDoneWt), listedPaths);
            if (deletedFromDbWt is not null) Assert.Contains(Path.GetFullPath(deletedFromDbWt), listedPaths);

            // 红线 1-5 强传攻击测试：即使调用方构造越界/受保护目标列表传给 CleanupOrphanWorkspacesAsync，也必须 100% 拒绝删除
            List<VcsOrphanWorkspaceInfo> forgedProtectedTargets =
            [
                new VcsOrphanWorkspaceInfo { WorkspacePath = leaseLockFile, IsSnapshotOrphan = true },
                new VcsOrphanWorkspaceInfo { WorkspacePath = leasedDir, IsSnapshotOrphan = true },
                new VcsOrphanWorkspaceInfo { WorkspacePath = runningDir, IsSnapshotOrphan = true },
                new VcsOrphanWorkspaceInfo { WorkspacePath = Path.Combine(runningDir, "checkpoints"), IsSnapshotOrphan = true },
                new VcsOrphanWorkspaceInfo { WorkspacePath = hibernatedDir, IsSnapshotOrphan = true },
                new VcsOrphanWorkspaceInfo { WorkspacePath = unmergedDir, IsSnapshotOrphan = true },
                new VcsOrphanWorkspaceInfo { WorkspacePath = repoDir, IsSnapshotOrphan = true },
                new VcsOrphanWorkspaceInfo { WorkspacePath = caseDir, IsSnapshotOrphan = true },
                new VcsOrphanWorkspaceInfo { WorkspacePath = snapshotsRoot, IsSnapshotOrphan = true },
                new VcsOrphanWorkspaceInfo { WorkspacePath = outsideDir, IsSnapshotOrphan = true }
            ];
            if (unmergedWt is not null)
            {
                forgedProtectedTargets.Add(new VcsOrphanWorkspaceInfo { WorkspacePath = unmergedWt, IsSnapshotOrphan = true });
            }

            int rejectedCount = await provider.CleanupOrphanWorkspacesAsync(forgedProtectedTargets, deleteBranches: false, taskById, CancellationToken.None);
            Assert.Equal(0, rejectedCount);
            Assert.True(File.Exists(leaseLockFile));
            Assert.True(Directory.Exists(Path.Combine(leasedDir, "checkpoints")));
            Assert.True(Directory.Exists(Path.Combine(runningDir, "checkpoints")));
            Assert.True(Directory.Exists(Path.Combine(hibernatedDir, "checkpoints")));
            Assert.True(Directory.Exists(unmergedDir));
            Assert.True(File.Exists(Path.Combine(repoDir, "README.md")));
            Assert.True(File.Exists(Path.Combine(outsideDir, "keep.txt")));
            if (unmergedWt is not null) Assert.True(Directory.Exists(unmergedWt));

            // 正常清理全部合法孤儿
            int cleaned = await provider.CleanupOrphanWorkspacesAsync(orphans, deleteBranches: false, taskById, CancellationToken.None);
            Assert.Equal(orphans.Count, cleaned);
            Assert.False(Directory.Exists(cancelledDir));
            Assert.False(Directory.Exists(mergedDoneDir));
            Assert.False(Directory.Exists(deletedFromDbDir));
            if (cancelledWt is not null) Assert.False(Directory.Exists(cancelledWt));
            if (mergedDoneWt is not null) Assert.False(Directory.Exists(mergedDoneWt));
            if (deletedFromDbWt is not null) Assert.False(Directory.Exists(deletedFromDbWt));

            // 再次确认 5 条红线保护对象全部完好
            Assert.True(File.Exists(leaseLockFile));
            Assert.True(Directory.Exists(Path.Combine(runningDir, "checkpoints")));
            Assert.True(Directory.Exists(Path.Combine(hibernatedDir, "checkpoints")));
            Assert.True(Directory.Exists(unmergedDir));
            if (unmergedWt is not null) Assert.True(Directory.Exists(unmergedWt));

            // 端到端验证 TaskExecutionCoordinator 在无 gitManager 注入时也可通过 IVcsWorkspaceProvider 巡检并清理孤儿快照
            if (vcsKind != Enum_VcsKind.Git)
            {
                string coordDb = Path.Combine(caseDir, "coord.db");
                SqliteTaskRepository coordRepo = new(coordDb);
                coordRepo.Initialize();
                BoardChangeNotifier coordNotifier = new();
                TaskBoardService coordBoard = new(coordRepo, config, coordNotifier);
                TaskItem coordCancelled = coordBoard.CreateTask(new CreateTaskRequest { Title = "CoordCancelled", PublishImmediately = true });
                coordBoard.CancelTask(coordCancelled.Id, Enum_CancelCascadePolicy.KeepDependentsBlocked, "test");
                string coordOrphanWt = CreateIsolatedWorktreeDir(coordCancelled.Id)!;

                using TaskExecutionCoordinator coordinator = new(
                    coordBoard,
                    gitManager: null,
                    new HarnessAdapterRegistry([]),
                    new SessionWakeHub(coordNotifier),
                    NullLogger<TaskExecutionCoordinator>.Instance,
                    vcsProvider: provider);
                IReadOnlyList<OrphanWorktreeInfo> coordListed = await coordinator.ListOrphanWorktreesAsync(CancellationToken.None);
                Assert.Contains(coordListed, o => string.Equals(Path.GetFullPath(o.WorktreePath), Path.GetFullPath(coordOrphanWt), StringComparison.OrdinalIgnoreCase));

                int coordCleaned = await coordinator.CleanupOrphanWorktreesAsync([coordOrphanWt], deleteBranches: false, CancellationToken.None);
                Assert.Equal(1, coordCleaned);
                Assert.False(Directory.Exists(coordOrphanWt));
            }
        }
        finally
        {
            if (provider is IDisposable d)
            {
                d.Dispose();
            }
        }
    }

    // 行为: VcsDetectionHelper 统一探测 Git 目录/Git Worktree .git 文件/SVN/.Directory，FileSystemBrowseService 与三套 VCS 主仓防篡改快照均收口无裸探测
    [Fact]
    public async Task VcsDetectionHelper_And_MainWorkspaceTamperGuard_WorkAcrossAllVcsKinds()
    {
        string caseDir = Path.Combine(_tempRoot, "vcs-detect-and-tamper");
        string gitRepoDir = Path.Combine(caseDir, "git-repo");
        string gitWtDir = Path.Combine(caseDir, "git-wt");
        string svnRepoDir = Path.Combine(caseDir, "svn-repo");
        string plainDir = Path.Combine(caseDir, "plain-dir");
        Directory.CreateDirectory(gitRepoDir);
        Directory.CreateDirectory(gitWtDir);
        Directory.CreateDirectory(Path.Combine(svnRepoDir, ".svn"));
        Directory.CreateDirectory(plainDir);

        await TestGitHelper.InitRepoAsync(_realRunner, gitRepoDir, defaultBranch: "main");
        await File.WriteAllTextAsync(Path.Combine(gitRepoDir, "app.txt"), "v1\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.CommitAllAsync(_realRunner, gitRepoDir, "init");
        await File.WriteAllTextAsync(Path.Combine(gitWtDir, ".git"), "gitdir: ../git-repo/.git/worktrees/wt1\n", TestGitHelper.Utf8NoBom);
        await File.WriteAllTextAsync(Path.Combine(plainDir, "app.txt"), "v1\n", TestGitHelper.Utf8NoBom);

        Assert.Equal(Enum_VcsKind.Git, VcsDetectionHelper.DetectVcsKind(gitRepoDir));
        Assert.Equal(Enum_VcsKind.Git, VcsDetectionHelper.DetectVcsKind(gitWtDir));
        Assert.Equal(Enum_VcsKind.Svn, VcsDetectionHelper.DetectVcsKind(svnRepoDir));
        Assert.Equal(Enum_VcsKind.Directory, VcsDetectionHelper.DetectVcsKind(plainDir));

        FileSystemBrowseResult browse = FileSystemBrowseService.Browse(caseDir);
        Assert.Contains(browse.Entries, e => e.Name == "git-repo" && e.IsGitRepository && e.VcsKind == "Git");
        Assert.Contains(browse.Entries, e => e.Name == "git-wt" && e.IsGitRepository && e.VcsKind == "Git");
        Assert.Contains(browse.Entries, e => e.Name == "svn-repo" && !e.IsGitRepository && e.VcsKind == "Svn");
        Assert.Contains(browse.Entries, e => e.Name == "plain-dir" && !e.IsGitRepository && e.VcsKind == "Directory");

        // 主仓防篡改快照：Git 与 Directory 均可经 IVcsWorkspaceProvider 感知主仓变更
        BoardProjectConfig gitCfg = new()
        {
            RepositoryName = "TamperGit",
            RepositoryRoot = gitRepoDir,
            DataDirectory = Path.Combine(caseDir, "git-data"),
            WorktreeRoot = Path.Combine(caseDir, "git-wt-root"),
            BaseBranch = "main",
            VcsKind = Enum_VcsKind.Git
        };
        GitVcsWorkspaceProvider gitProvider = new(new GitWorkspaceManager(gitCfg, _realRunner), gitCfg, _realRunner);
        string gitHash1 = await gitProvider.CaptureMainWorkspaceTamperGuardAsync([], CancellationToken.None);
        await File.WriteAllTextAsync(Path.Combine(gitRepoDir, "app.txt"), "v2\n", TestGitHelper.Utf8NoBom);
        string gitHash2 = await gitProvider.CaptureMainWorkspaceTamperGuardAsync([], CancellationToken.None);
        Assert.NotEqual(gitHash1, gitHash2);

        BoardProjectConfig dirCfg = new()
        {
            RepositoryName = "TamperDir",
            RepositoryRoot = plainDir,
            DataDirectory = Path.Combine(caseDir, "dir-data"),
            WorktreeRoot = Path.Combine(caseDir, "dir-wt-root"),
            VcsKind = Enum_VcsKind.Directory
        };
        using DirectorySnapshotWorkspaceProvider dirProvider = new(dirCfg);
        TaskItem sub = new() { Id = 1, Title = "Sub", ChangedFiles = ["app.txt"] };
        string dirHash1 = await dirProvider.CaptureMainWorkspaceTamperGuardAsync([sub], CancellationToken.None);
        await File.WriteAllTextAsync(Path.Combine(plainDir, "app.txt"), "v2\n", TestGitHelper.Utf8NoBom);
        string dirHash2 = await dirProvider.CaptureMainWorkspaceTamperGuardAsync([sub], CancellationToken.None);
        Assert.NotEqual(dirHash1, dirHash2);
    }

    private async Task<bool> BranchExistsAsync(string repoDir, string branchName)
    {
        CommandExecutionResult res = await _realRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            ["show-ref", "--verify", "--quiet", $"refs/heads/{branchName}"],
            repoDir,
            TimeSpan.FromSeconds(10),
            CancellationToken.None);
        return res.Succeeded;
    }

    private sealed class ScriptedAdapter(
        string name,
        Enum_HarnessTransportKind transportKind,
        Func<AdapterLaunchRequest, CancellationToken, Task<AdapterLaunchResult>> onLaunch,
        Func<string, Task<bool>>? onCancel = null,
        Func<string, Task<AdapterSessionStatus>>? onStatus = null) : IHarnessAdapter
    {
        public string Name => name;
        public bool IsAvailable => true;
        public string StatusSummary => "scripted";
        public HarnessCapabilities Capabilities => new()
        {
            DisplayName = name,
            TransportKind = transportKind,
            SupportsSessionResume = true,
            SupportsLiveSteering = true
        };
        public string BuildSessionOpenHint(string sessionId) => $"{name}:{sessionId}";
        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            onLaunch(request, cancellationToken);
        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            onStatus is not null ? onStatus(sessionId) : Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            onCancel is not null ? onCancel(sessionId) : Task.FromResult(true);
    }

    private sealed class InterceptingProcessRunner(
        IProcessRunner inner,
        Func<IReadOnlyList<string>, string, CommandExecutionResult?> interceptor) : IProcessRunner
    {
        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => RunAsync(fileName, arguments, workingDirectory, timeout, options: null, cancellationToken);

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            ProcessExecutionOptions? options,
            CancellationToken cancellationToken)
        {
            CommandExecutionResult? intercepted = interceptor(arguments, workingDirectory);
            if (intercepted is not null)
            {
                return Task.FromResult(intercepted);
            }

            return inner.RunAsync(fileName, arguments, workingDirectory, timeout, options, cancellationToken);
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string command,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => inner.RunShellCommandAsync(command, workingDirectory, timeout, cancellationToken);

        public Task<RawCommandExecutionResult> RunRawBytesAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => inner.RunRawBytesAsync(fileName, arguments, workingDirectory, timeout, cancellationToken);
    }

    private sealed class FakeSvnProcessRunner(Func<IReadOnlyList<string>, CommandExecutionResult> handler) : IProcessRunner
    {
        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => Task.FromResult(handler(arguments));

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            ProcessExecutionOptions? options,
            CancellationToken cancellationToken)
            => Task.FromResult(handler(arguments));

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string command,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => Task.FromResult(new CommandExecutionResult { ExitCode = 0 });

        public Task<RawCommandExecutionResult> RunRawBytesAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => Task.FromResult(new RawCommandExecutionResult { ExitCode = 0, StandardOutputBytes = [] });
    }

    private sealed class QueuePaseoRunner : IPaseoCliRunner
    {
        private readonly Queue<PaseoCliResult> _queue = new();
        public bool IsCliInstalled => true;
        public bool SupportsDirectMultiLineArgs => true;
        public string? ResolvedCliPath => "paseo";
        public void Enqueue(PaseoCliResult result) => _queue.Enqueue(result);

        public Task<PaseoCliResult> RunAsync(IReadOnlyList<string> arguments, string? workingDirectory, CancellationToken cancellationToken)
        {
            return Task.FromResult(_queue.Count > 0 ? _queue.Dequeue() : new PaseoCliResult(0, "{}", string.Empty));
        }
    }

    private sealed class RecordingLogger : ILogger
    {
        public List<(LogLevel Level, string Message)> Entries { get; } = [];
        public IDisposable? BeginScope<TState>(TState state) where TState : notnull => null;
        public bool IsEnabled(LogLevel logLevel) => true;

        public void Log<TState>(LogLevel logLevel, EventId eventId, TState state, Exception? exception, Func<TState, Exception?, string> formatter)
        {
            Entries.Add((logLevel, formatter(state, exception)));
        }
    }

    private sealed class DirectoryCoordinatorFixture : IDisposable
    {
        public string RepoRoot { get; }
        public BoardProjectConfig Config { get; }
        public TaskBoardService BoardService { get; }
        public TaskGovernanceService GovernanceService { get; }
        public TaskSteeringService SteeringService { get; }
        public DirectorySnapshotWorkspaceProvider VcsProvider { get; }
        public HarnessAdapterRegistry AdapterRegistry { get; }
        public TaskExecutionCoordinator Coordinator { get; }

        public DirectoryCoordinatorFixture(string rootDir, string name, Enum_WorkspaceIsolationMode mode, IHarnessAdapter adapter)
        {
            string caseDir = Path.Combine(rootDir, name);
            RepoRoot = Path.Combine(caseDir, "repo");
            string dataDir = Path.Combine(caseDir, "data");
            Directory.CreateDirectory(Path.Combine(RepoRoot, "Src"));
            Directory.CreateDirectory(dataDir);
            File.WriteAllText(Path.Combine(RepoRoot, "Src", "A.cs"), "class A {}\n", TestGitHelper.Utf8NoBom);

            Config = new BoardProjectConfig
            {
                RepositoryId = $"repo-{name}",
                RepositoryName = name,
                RepositoryRoot = RepoRoot,
                DataDirectory = dataDir,
                VcsKind = Enum_VcsKind.Directory,
                WorkspaceIsolationMode = mode,
                DefaultAdapter = adapter.Name,
                DispatchLaunchTimeoutSeconds = 0,
                MaxTransientDispatchRetries = 2,
                DispatchLaunchMaxRetries = 2,
                DispatchLaunchRetryBaseDelayMs = 2000
            };

            BoardChangeNotifier notifier = new();
            SqliteTaskRepository taskRepo = new(Config.ResolveDatabasePath());
            taskRepo.Initialize();
            SqliteTaskAttachmentRepository attachRepo = new(Config.ResolveDatabasePath());
            TaskAttachmentService attachService = new(attachRepo, taskRepo, Config, notifier);
            TaskStorageService storage = new(taskRepo, Config, notifier, attachService);
            TaskMessageService msgService = new(taskRepo, new SqliteTaskMessageRepository(Config.ResolveDatabasePath()), notifier);
            GovernanceService = new TaskGovernanceService(taskRepo, new SqliteTaskGovernanceRepository(taskRepo), Config, storage, notifier, msgService);
            SteeringService = new TaskSteeringService(taskRepo, new SqliteSteeringNoteRepository(Config.ResolveDatabasePath(), taskRepo), notifier);
            BoardRuntimeController runtime = new(Config, notifier);

            BoardService = new TaskBoardService(
                taskRepo, Config, notifier, null, null, msgService, runtime, null, attachService, storage, GovernanceService);
            VcsProvider = new DirectorySnapshotWorkspaceProvider(Config);
            runtime.SetWorkspaceIsolationState(VcsProvider.Capabilities.EffectiveIsolationMode, VcsProvider.Capabilities.UsesInPlaceWorkspace, null);
            AdapterRegistry = new HarnessAdapterRegistry([adapter]);
            SessionWakeHub wakeHub = new(notifier);
            CollaborationWaitHub collabHub = new(BoardService, msgService, notifier);
            MergeWaitHub mergeHub = new(BoardService, notifier);

            Coordinator = new TaskExecutionCoordinator(
                BoardService,
                gitManager: null,
                AdapterRegistry,
                wakeHub,
                NullLogger<TaskExecutionCoordinator>.Instance,
                tagService: null,
                collabHub,
                mergeHub,
                msgService,
                mergeProgressObserver: null,
                promptProfileResolver: new AdapterPromptProfileResolver(AdapterRegistry, BoardService),
                vcsProvider: VcsProvider,
                governanceService: GovernanceService,
                processRunner: new ProcessRunner(),
                deliveryGateService: null,
                independentDiffReviewService: null,
                ledgerService: null,
                testQueueService: null,
                steeringService: SteeringService);
        }

        public void Dispose()
        {
            VcsProvider.Dispose();
            TempDirectoryScope.ClearSqlitePoolsUnderDirectory(Config.DataDirectory);
        }
    }
}
