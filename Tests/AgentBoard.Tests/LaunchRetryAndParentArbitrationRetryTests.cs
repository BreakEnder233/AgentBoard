using System.Diagnostics;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Protocol;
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
using AgentBoard.Tests.TestHelpers;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class LaunchRetryAndParentArbitrationRetryTests : IDisposable
{
    private readonly string _tempRoot;

    public LaunchRetryAndParentArbitrationRetryTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-launch-retry-{Guid.NewGuid():N}");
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

    // 行为: TransientHarnessFailureClassifier 对跨 Harness 瞬时错误自动退避重试，对永久/权限/治理错误立即快速失败
    [Theory]
    [InlineData("通过 Paseo 拉起会话失败：{\"error\":{\"code\":\"AGENT_CREATE_FAILED\",\"message\":\"Failed to create agent: ACP session does not expose model configuration\"}}")]
    [InlineData("调用 Antigravity 接口失败（HTTP 503）：Service Unavailable")]
    [InlineData("远程插件 dsh 启动会话失败（HTTP 502）：Bad Gateway")]
    [InlineData("remote error: rate limit exceeded, please try again")]
    [InlineData("connection reset by peer while spawning CLI")]
    [InlineData("request timed out waiting for daemon")]
    public async Task LaunchWithRetryAsync_RetriesTransientErrorsAcrossHarnesses_AndSucceeds(string errorMessage)
    {
        int calls = 0;
        List<int> recordedRetries = [];
        List<TimeSpan> recordedDelays = [];
        ScriptedHarnessAdapter adapter = new("paseo", (_, _) =>
        {
            calls++;
            if (calls == 1)
            {
                throw new InvalidOperationException(errorMessage);
            }

            return Task.FromResult(new AdapterLaunchResult { SessionId = $"ok-{calls}", SessionTitle = "t" });
        });

        AdapterLaunchResult result = await TransientHarnessFailureClassifier.LaunchWithRetryAsync(
            adapter,
            CreateDummyLaunchRequest(),
            launchTimeoutSeconds: 0,
            maxRetries: 2,
            baseDelayMs: 50,
            onRetrying: (attempt, _, delay, _) =>
            {
                recordedRetries.Add(attempt);
                recordedDelays.Add(delay);
            },
            delayAsync: (_, _) => Task.CompletedTask);

        Assert.Equal("ok-2", result.SessionId);
        Assert.Equal(2, calls);
        Assert.Equal([1], recordedRetries);
        Assert.Equal([TimeSpan.FromMilliseconds(50)], recordedDelays);
    }

    // 行为: TransientHarnessFailureClassifier 对 HttpRequestException(5xx/429/network)、TimeoutException、SocketException、IOException 重试，对 4xx 与确定性异常快速失败
    [Fact]
    public async Task IsTransientLaunchException_ClassifiesTypedAndPermanentErrorsAccurately()
    {
        Assert.True(TransientHarnessFailureClassifier.IsTransient(new TimeoutException("timeout")));
        Assert.True(TransientHarnessFailureClassifier.IsTransient(new SocketException((int)SocketError.ConnectionReset), AdapterConsts.ADAPTER_PASEO));
        Assert.True(TransientHarnessFailureClassifier.IsTransient(new SocketException((int)SocketError.ConnectionReset), AdapterConsts.ADAPTER_ANTIGRAVITY));
        Assert.True(TransientHarnessFailureClassifier.IsTransient(new SocketException((int)SocketError.ConnectionRefused), "remote-bridge"));
        Assert.True(TransientHarnessFailureClassifier.IsTransient(new IOException("pipe broken")));
        Assert.True(TransientHarnessFailureClassifier.IsTransient(new HttpRequestException("net down", null)));
        Assert.True(TransientHarnessFailureClassifier.IsTransient(new HttpRequestException("503", null, HttpStatusCode.ServiceUnavailable)));
        Assert.True(TransientHarnessFailureClassifier.IsTransient(new HttpRequestException("429", null, HttpStatusCode.TooManyRequests)));

        // RemoteBridge 仅重试连接建立失败与 502/503/504，不盲目重放读超时防远端双开会话
        Assert.False(TransientHarnessFailureClassifier.IsTransient(new TimeoutException("timeout"), "remote-bridge"));
        Assert.True(TransientHarnessFailureClassifier.IsTransient(new HttpRequestException("503", null, HttpStatusCode.ServiceUnavailable), "remote-bridge"));

        Assert.False(TransientHarnessFailureClassifier.IsTransient(new HttpRequestException("401", null, HttpStatusCode.Unauthorized)));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(new HttpRequestException("400", null, HttpStatusCode.BadRequest)));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(new OperationCanceledException()));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(new ArgumentException("bad arg")));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(new KeyNotFoundException("missing")));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(new UnauthorizedAccessException("denied")));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(new NotSupportedException("unsupported")));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(new GovernanceGateException("GATE", 1, "blocked")));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(new InvalidOperationException("未找到 paseo CLI，无法拉起")));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(new InvalidOperationException("Antigravity 适配器尚未连接到本地语言服务器。")));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(new InvalidOperationException("HTTP 401 unauthorized invalid_api_key")));
        Assert.False(TransientHarnessFailureClassifier.IsTransient(new InvalidOperationException("boom deterministic")));

        // 永久错误不得重试
        int permanentCalls = 0;
        ScriptedHarnessAdapter permanentAdapter = new("antigravity", (_, _) =>
        {
            permanentCalls++;
            throw new InvalidOperationException("Antigravity 适配器尚未连接到本地语言服务器。");
        });
        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            TransientHarnessFailureClassifier.LaunchWithRetryAsync(
                permanentAdapter,
                CreateDummyLaunchRequest(),
                launchTimeoutSeconds: 0,
                maxRetries: 3,
                baseDelayMs: 0));
        Assert.Equal(1, permanentCalls);

        // 外层取消令牌触发时立即中断，不得继续重试
        using CancellationTokenSource cts = new();
        int cancelCalls = 0;
        ScriptedHarnessAdapter cancelAdapter = new("paseo", (_, ct) =>
        {
            cancelCalls++;
            cts.Cancel();
            ct.ThrowIfCancellationRequested();
            return Task.FromResult(new AdapterLaunchResult { SessionId = "never", SessionTitle = "t" });
        });
        await Assert.ThrowsAnyAsync<OperationCanceledException>(() =>
            TransientHarnessFailureClassifier.LaunchWithRetryAsync(
                cancelAdapter,
                CreateDummyLaunchRequest(),
                launchTimeoutSeconds: 0,
                maxRetries: 3,
                baseDelayMs: 0,
                cancellationToken: cts.Token));
        Assert.Equal(1, cancelCalls);
    }

    // 行为: 单次拉起超时转为 TimeoutException 并在 Paseo/Antigravity 适配器上自动重试，而在 RemoteBridge 上快速失败防远端双开
    [Fact]
    public async Task LaunchWithRetryAsync_ConvertsPerAttemptTimeoutAndRetries()
    {
        int calls = 0;
        ScriptedHarnessAdapter adapter = new("paseo", async (_, ct) =>
        {
            calls++;
            if (calls == 1)
            {
                await Task.Delay(TimeSpan.FromSeconds(5), ct);
            }

            return new AdapterLaunchResult { SessionId = "after-timeout", SessionTitle = "t" };
        });

        AdapterLaunchResult result = await TransientHarnessFailureClassifier.LaunchWithRetryAsync(
            adapter,
            CreateDummyLaunchRequest(),
            launchTimeoutSeconds: 1,
            maxRetries: 1,
            baseDelayMs: 0);

        Assert.Equal("after-timeout", result.SessionId);
        Assert.Equal(2, calls);

        int remoteCalls = 0;
        ScriptedHarnessAdapter remoteBridgeAdapter = new("remote-bridge", async (_, ct) =>
        {
            remoteCalls++;
            await Task.Delay(TimeSpan.FromSeconds(5), ct);
            return new AdapterLaunchResult { SessionId = "never", SessionTitle = "t" };
        });

        await Assert.ThrowsAsync<TimeoutException>(() =>
            TransientHarnessFailureClassifier.LaunchWithRetryAsync(
                remoteBridgeAdapter,
                CreateDummyLaunchRequest(),
                launchTimeoutSeconds: 1,
                maxRetries: 2,
                baseDelayMs: 0));
        Assert.Equal(1, remoteCalls);
    }

    // 行为: 非 Git（Directory）Isolated 与 InPlaceBackup 模式下瞬时 Paseo ACP 失败自动重试成功并保持租约；耗尽重试时安全释锁进入 Failed
    [Theory]
    [InlineData(Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task DispatchClaimedTaskAsync_DirectoryModes_RetriesTransientAcpError_AndReleasesLeaseOnExhaustion(
        Enum_WorkspaceIsolationMode isolationMode)
    {
        int calls = 0;
        ScriptedHarnessAdapter adapter = new(AdapterConsts.ADAPTER_PASEO, (req, _) =>
        {
            calls++;
            if (calls == 1)
            {
                throw new InvalidOperationException(
                    "通过 Paseo 拉起会话失败：{\"error\":{\"code\":\"AGENT_CREATE_FAILED\",\"message\":\"Failed to create agent: ACP session does not expose model configuration\"}}");
            }

            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = $"paseo-retry-ok-{calls}",
                SessionTitle = req.SessionTitle
            });
        });

        using TestRuntimeHarness h = new(_tempRoot, $"dispatch-{isolationMode}", isolationMode, adapter, maxRetries: 2);
        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "瞬时 ACP 重试验证",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            AllowedScopes = ["Src/**"],
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        Assert.Equal(2, calls);
        TaskDetailSnapshot detailAfterOk = h.BoardService.GetTaskDetail(task.Id)!;
        Assert.Equal(Enum_TaskStatus.Running, detailAfterOk.Task.Status);
        Assert.Equal("paseo-retry-ok-2", detailAfterOk.Task.SessionId);
        Assert.False(string.IsNullOrWhiteSpace(detailAfterOk.Task.WorktreePath));
        Assert.Contains(detailAfterOk.Events, e => e.Message.Contains("第 1/2 次重试", StringComparison.Ordinal));

        // 另起一个场景验证耗尽重试后释放原地/隔离租约并进入 Failed
        int failCalls = 0;
        ScriptedHarnessAdapter alwaysFail = new(AdapterConsts.ADAPTER_PASEO, (_, _) =>
        {
            failCalls++;
            throw new InvalidOperationException("AGENT_CREATE_FAILED: ACP session does not expose model configuration");
        });
        using TestRuntimeHarness hFail = new(_tempRoot, $"exhaust-{isolationMode}", isolationMode, alwaysFail, maxRetries: 2);
        TaskItem failTask = hFail.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "耗尽重试释锁验证",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            AllowedScopes = ["Src/**"],
            PublishImmediately = true
        });
        TaskItem failClaimed = hFail.BoardService.TryClaimNextQueuedTask(hFail.Coordinator.CanDispatchTask)!;
        await hFail.Coordinator.DispatchClaimedTaskAsync(failClaimed, CancellationToken.None);

        Assert.Equal(3, failCalls);
        TaskDetailSnapshot failDetail = hFail.BoardService.GetTaskDetail(failTask.Id)!;
        Assert.Equal(Enum_TaskStatus.Failed, failDetail.Task.Status);
        Assert.Contains("AGENT_CREATE_FAILED", failDetail.Task.LastError, StringComparison.Ordinal);
        if (isolationMode == Enum_WorkspaceIsolationMode.InPlaceBackup)
        {
            Assert.Null(failDetail.Task.WorktreePath);
        }
    }

    // 行为: WorkflowCoordinator 拉起步骤会话遇瞬时故障时自动重试并成功绑定运行态
    [Fact]
    public async Task WorkflowCoordinator_RetriesTransientStepLaunchError_AndSucceeds()
    {
        int calls = 0;
        ScriptedHarnessAdapter adapter = new(AdapterConsts.ADAPTER_PASEO, (req, _) =>
        {
            calls++;
            if (calls == 1)
            {
                throw new InvalidOperationException("AGENT_CREATE_FAILED: ACP session does not expose model configuration");
            }

            return Task.FromResult(new AdapterLaunchResult { SessionId = "wf-retry-ok", SessionTitle = req.SessionTitle });
        });

        using TestRuntimeHarness h = new(_tempRoot, "wf-retry", Enum_WorkspaceIsolationMode.Isolated, adapter, maxRetries: 2);
        TaskItem wfTask = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "工作流瞬时重试",
            WorkflowId = "builtin:plan-review-implement",
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            AllowedScopes = ["Src/**"],
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        Assert.Equal(2, calls);
        TaskDetailSnapshot detail = h.BoardService.GetTaskDetail(wfTask.Id)!;
        Assert.Equal(Enum_TaskStatus.Running, detail.Task.Status);
        Assert.Equal("wf-retry-ok", detail.Task.SessionId);
        Assert.Contains(detail.Events, e => e.Message.Contains("第 1/2 次重试", StringComparison.Ordinal));
    }

    // 行为: board_manage_governance retry_child 严格校验父子归属/状态/乐观锁/熔断上限，并支持人工重试重置与 Workflow 子单恢复
    [Fact]
    public async Task RetryChild_EnforcesAuthStatusRevisionCircuitBreaker_AndSupportsWorkflowAndNonGit()
    {
        ScriptedHarnessAdapter adapter = new(AdapterConsts.ADAPTER_PASEO, (req, _) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = "stub-ok", SessionTitle = req.SessionTitle }));

        using TestRuntimeHarness h = new(_tempRoot, "gov-retry-child", Enum_WorkspaceIsolationMode.InPlaceBackup, adapter, maxRetries: 0, maxParentArbitrationRetries: 2);

        TaskItem parent = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            PublishImmediately = true
        });
        TaskItem otherParent = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "无关父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            PublishImmediately = true
        });
        TaskItem standalone = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "独立工单",
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            PublishImmediately = true
        });
        h.BoardService.MarkBlockedOrFailed(standalone.Id, "fail standalone", isBlockedReport: false);

        TaskItem child = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "失败子单",
            ParentTaskId = parent.Id,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            PublishImmediately = true
        });
        h.BoardService.BindWaitingSession(child.Id, "bound-wait-session", "等待会话");
        h.BoardService.MarkBlockedOrFailed(child.Id, "transient launch error", isBlockedReport: false);

        // 1) 自批、错误父单、无父单独立单必须被拦截
        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            h.InvokeGovAsync(new { action = "retry_child", taskId = child.Id, fromTaskId = child.Id, reason = "self" }));
        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            h.InvokeGovAsync(new { action = "retry_child", taskId = child.Id, fromTaskId = otherParent.Id, reason = "wrong parent" }));
        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            h.InvokeGovAsync(new { action = "retry_child", taskId = standalone.Id, fromTaskId = parent.Id, reason = "no parent" }));

        // 2) 乐观并发冲突被拦截
        long currentRev = h.BoardService.GetTaskRevision(child.Id);
        await Assert.ThrowsAsync<StaleRevisionException>(() =>
            h.InvokeGovAsync(new { action = "retry_child", taskId = child.Id, fromTaskId = parent.Id, reason = "stale", expectedRevision = currentRev + 99 }));

        // 3) 合法父单第 1 次 retry_child：切 CreateNewSession + 投递 Instruction + 写入标记 Retried 事件
        await h.InvokeGovAsync(new
        {
            action = "retry_child",
            taskId = child.Id,
            fromTaskId = parent.Id,
            reason = "瞬时故障恢复",
            summary = "请按原范围继续实现",
            expectedRevision = currentRev
        });

        TaskDetailSnapshot afterRetry1 = h.BoardService.GetTaskDetail(child.Id)!;
        Assert.Equal(Enum_TaskStatus.Queued, afterRetry1.Task.Status);
        Assert.Equal(Enum_SessionDispatchMode.CreateNewSession, afterRetry1.Task.DispatchMode);
        Assert.Contains(afterRetry1.Messages, m => m.FromTaskId == parent.Id && m.Kind == Enum_MessageKind.Instruction && m.Content == "请按原范围继续实现");
        Assert.Contains(afterRetry1.Events, e => e.Kind == Enum_EventKind.Retried && (e.Detail?.Contains(BoardCoreConsts.PARENT_ARBITRATION_RETRY_MARKER, StringComparison.Ordinal) ?? false));
        Assert.Equal(1, h.BoardService.CountConsecutiveParentArbitrationRetries(child.Id));

        // 4) 非 Failed 状态（Queued / Running / Cancelled / Waiting(WorkflowApproval)）必须被拦截
        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            h.InvokeGovAsync(new { action = "retry_child", taskId = child.Id, fromTaskId = parent.Id, reason = "not failed" }));

        TaskItem cancelledChild = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "已撤销子单",
            ParentTaskId = parent.Id,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            PublishImmediately = true
        });
        h.BoardService.CancelTask(cancelledChild.Id, Enum_CancelCascadePolicy.KeepDependentsBlocked, "cancel");
        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            h.InvokeGovAsync(new { action = "retry_child", taskId = cancelledChild.Id, fromTaskId = parent.Id, reason = "retry cancelled" }));

        // 5) 连续重试达到上限（2 次）后熔断，人工 RetryTask 后重置计数
        h.BoardService.MarkBlockedOrFailed(child.Id, "fail again", isBlockedReport: false);
        await h.InvokeGovAsync(new { action = "retry_child", taskId = child.Id, fromTaskId = parent.Id, reason = "second try" });
        Assert.Equal(2, h.BoardService.CountConsecutiveParentArbitrationRetries(child.Id));

        h.BoardService.MarkBlockedOrFailed(child.Id, "fail third time", isBlockedReport: false);
        InvalidOperationException capEx = await Assert.ThrowsAsync<InvalidOperationException>(() =>
            h.InvokeGovAsync(new { action = "retry_child", taskId = child.Id, fromTaskId = parent.Id, reason = "third try blocked" }));
        Assert.Contains("上限（2/2 次）", capEx.Message, StringComparison.Ordinal);

        // 人工 UI 重试重置父单连续计数
        h.BoardService.RetryTask(child.Id);
        Assert.Equal(0, h.BoardService.CountConsecutiveParentArbitrationRetries(child.Id));
        h.BoardService.MarkBlockedOrFailed(child.Id, "fail after human retry", isBlockedReport: false);
        await h.InvokeGovAsync(new { action = "retry_child", taskId = child.Id, fromTaskId = parent.Id, reason = "allowed after human reset" });
        Assert.Equal(1, h.BoardService.CountConsecutiveParentArbitrationRetries(child.Id));

        // 6) Workflow 失败子单可通过 retry_child 按 resume_failed_step 恢复
        TaskItem wfChild = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "失败工作流子单",
            ParentTaskId = parent.Id,
            WorkflowId = "builtin:plan-review-implement",
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            AllowedScopes = ["Src/**"],
            PublishImmediately = true
        });
        h.BoardService.MarkBlockedOrFailed(wfChild.Id, "wf dispatch failed", isBlockedReport: false);
        await h.InvokeGovAsync(new { action = "retry_child", taskId = wfChild.Id, fromTaskId = parent.Id, reason = "恢复工作流子单" });
        Assert.Equal(Enum_TaskStatus.Queued, h.BoardService.GetTaskDetail(wfChild.Id)!.Task.Status);
        Assert.Equal(1, h.BoardService.CountConsecutiveParentArbitrationRetries(wfChild.Id));

        // 7) 父单仲裁 Prompt 必须明确指引 agentboard gov retry-child
        string prompt = await h.ParentEscalationCoordinator.BuildDesignerArbitrationPromptAsync(
            parent,
            new ParentEscalationEvent
            {
                ParentTaskId = parent.Id,
                ChildTaskId = child.Id,
                ChildTaskTitle = child.Title,
                EscalationKind = "ChildFailed",
                Summary = "failed",
                Reason = "AGENT_CREATE_FAILED"
            });
        Assert.Contains($"agentboard gov retry-child {child.Id} --from-task-id {parent.Id}", prompt, StringComparison.Ordinal);
    }

    // 行为: CLI 端到端验证 agentboard gov retry-child 在 worker 角色返回退出码 5，在 orchestrator 角色成功重激活失败子单
    [Fact]
    public async Task Cli_GovRetryChild_BlocksWorker_AndSucceedsForOrchestrator()
    {
        string userHome = Path.Combine(_tempRoot, "cli-home");
        string repoPath = Path.Combine(_tempRoot, "cli-repo");
        Directory.CreateDirectory(repoPath);
        File.WriteAllText(Path.Combine(repoPath, "README.md"), "# demo\n", new UTF8Encoding(false));

        await using CliServerHost host = await StartCliServerHostAsync(userHome);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoPath,
            name: "DemoRetryRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);
        BoardRepositoryContext ctx = host.Manager.ResolveRequiredContext(repo.Id);

        TaskItem parent = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "CLI 父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = true
        });
        TaskItem child = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "CLI 失败子单",
            ParentTaskId = parent.Id,
            PublishImmediately = true
        });
        ctx.BoardService.MarkBlockedOrFailed(child.Id, "transient ACP failure", isBlockedReport: false);

        (int workerExit, _, string workerErr) = await RunCliAsync(
            ["--no-auto-start", "--no-sync-env", "--repo", repo.Id, "--role", "worker",
                "gov", "retry-child", child.Id.ToString(), "--from-task-id", parent.Id.ToString(), "--reason", "try"],
            host.BaseUrl,
            userHome);
        Assert.Equal(CliExitCodes.Forbidden, workerExit);
        Assert.Contains(CliErrorCodes.CLI_ROLE_FORBIDDEN, workerErr, StringComparison.Ordinal);

        (int orchExit, string orchOut, string orchErr) = await RunCliAsync(
            ["--no-auto-start", "--no-sync-env", "--repo", repo.Id, "--role", "orchestrator",
                "gov", "retry-child", child.Id.ToString(), "--from-task-id", parent.Id.ToString(),
                "--reason", "瞬时故障恢复", "-m", "继续执行"],
            host.BaseUrl,
            userHome);
        Assert.True(orchExit == CliExitCodes.Success, $"exit={orchExit}, stdout={orchOut}, stderr={orchErr}");
        Assert.Equal(Enum_TaskStatus.Queued, ctx.BoardService.GetTaskDetail(child.Id)!.Task.Status);
        Assert.Equal(1, ctx.BoardService.CountConsecutiveParentArbitrationRetries(child.Id));
    }

    private static AdapterLaunchRequest CreateDummyLaunchRequest() => new()
    {
        Task = new TaskItem { Id = 1, Title = "dummy", ExecutionMode = Enum_ExecutionMode.AutoImplement },
        SessionTitle = "[#1] dummy",
        Prompt = "do work",
        ExecutionMode = Enum_ExecutionMode.AutoImplement,
        RepositoryRoot = Path.GetTempPath()
    };

    private sealed class ScriptedHarnessAdapter(
        string name,
        Func<AdapterLaunchRequest, CancellationToken, Task<AdapterLaunchResult>> onLaunch) : IHarnessAdapter
    {
        public string Name => name;
        public bool IsAvailable => true;
        public string StatusSummary => "scripted";
        public string BuildSessionOpenHint(string sessionId) => $"{name}:{sessionId}";
        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            onLaunch(request, cancellationToken);
        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
    }

    private sealed class TestRuntimeHarness : IDisposable
    {
        public TaskBoardService BoardService { get; }
        public TaskExecutionCoordinator Coordinator { get; }
        public ParentEscalationCoordinator ParentEscalationCoordinator { get; }
        public BoardMcpToolDispatcher Dispatcher { get; }

        private readonly string _caseDir;

        public TestRuntimeHarness(
            string rootDir,
            string caseName,
            Enum_WorkspaceIsolationMode isolationMode,
            IHarnessAdapter adapter,
            int maxRetries,
            int maxParentArbitrationRetries = 3)
        {
            string caseDir = Path.Combine(rootDir, caseName);
            _caseDir = caseDir;
            string repoRoot = Path.Combine(caseDir, "repo");
            string dataDir = Path.Combine(caseDir, "data");
            Directory.CreateDirectory(Path.Combine(repoRoot, "Src"));
            Directory.CreateDirectory(dataDir);
            File.WriteAllText(Path.Combine(repoRoot, "Src", "A.cs"), "class A {}\n", new UTF8Encoding(false));

            BoardProjectConfig config = new()
            {
                RepositoryId = $"repo-{caseName}",
                RepositoryName = caseName,
                RepositoryRoot = repoRoot,
                DataDirectory = dataDir,
                VcsKind = Enum_VcsKind.Directory,
                WorkspaceIsolationMode = isolationMode,
                DefaultAdapter = adapter.Name,
                DispatchLaunchTimeoutSeconds = 0,
                DispatchLaunchMaxRetries = maxRetries,
                DispatchLaunchRetryBaseDelayMs = 0,
                MaxParentArbitrationRetries = maxParentArbitrationRetries,
                VerifyPresets = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase)
                {
                    ["default"] = ["echo ok"]
                }
            };

            BoardChangeNotifier notifier = new();
            string dbPath = config.ResolveDatabasePath();
            SqliteTaskRepository taskRepo = new(dbPath);
            taskRepo.Initialize();
            SqliteWorkflowRunRepository workflowRepo = new(taskRepo);
            workflowRepo.Initialize();
            SqliteTaskAttachmentRepository attachRepo = new(dbPath);
            TaskAttachmentService attachService = new(attachRepo, taskRepo, config, notifier);
            TaskStorageService storage = new(taskRepo, config, notifier, attachService);
            TaskMessageService msgService = new(taskRepo, new SqliteTaskMessageRepository(dbPath), notifier);
            TaskGovernanceService govService = new(taskRepo, new SqliteTaskGovernanceRepository(taskRepo), config, storage, notifier, msgService);
            BoardRuntimeController runtime = new(config, notifier);

            BoardService = new TaskBoardService(
                taskRepo,
                config,
                notifier,
                tagService: null,
                timelineRepository: null,
                messageService: msgService,
                runtimeController: runtime,
                scheduledTaskRepository: null,
                attachmentService: attachService,
                storageService: storage,
                governanceService: govService);

            DirectorySnapshotWorkspaceProvider vcsProvider = new(config);
            runtime.SetWorkspaceIsolationState(vcsProvider.Capabilities.EffectiveIsolationMode, vcsProvider.Capabilities.UsesInPlaceWorkspace, null);
            HarnessAdapterRegistry registry = new([adapter]);
            AdapterPromptProfileResolver promptResolver = new(registry, BoardService);
            SessionWakeHub wakeHub = new(notifier);
            CollaborationWaitHub collabHub = new(BoardService, msgService, notifier);
            MergeWaitHub mergeHub = new(BoardService, notifier);
            WorkflowWaitHub wfWaitHub = new(notifier);
            IProcessRunner processRunner = new ProcessRunner();
            TestExecutionQueueService testQueue = new(BoardService, processRunner, notifier, NullLogger<TestExecutionQueueService>.Instance, vcsProvider: vcsProvider);
            TaskDeliveryGateService deliveryGate = new(BoardService, vcsProvider, govService, testQueue, storage);

            WorkflowCoordinator wfCoordinator = new(
                BoardService,
                workflowRepo,
                vcsProvider,
                registry,
                promptResolver,
                deliveryGate,
                wfWaitHub,
                processRunner,
                Path.Combine(caseDir, "global-wf"),
                NullLogger<WorkflowCoordinator>.Instance,
                testQueue,
                govService,
                storage,
                tagService: null,
                mergeWaitHub: mergeHub);

            Coordinator = new TaskExecutionCoordinator(
                BoardService,
                gitManager: null,
                registry,
                wakeHub,
                NullLogger<TaskExecutionCoordinator>.Instance,
                tagService: null,
                collabHub,
                mergeHub,
                msgService,
                mergeProgressObserver: null,
                promptResolver,
                vcsProvider,
                govService,
                processRunner,
                deliveryGate);
            Coordinator.AttachWorkflowCoordinator(wfCoordinator);
            wfCoordinator.AttachTaskCoordinator(Coordinator);

            ParentEscalationCoordinator = new ParentEscalationCoordinator(
                BoardService,
                registry,
                collabHub,
                wakeHub,
                NullLogger<ParentEscalationCoordinator>.Instance,
                msgService,
                govService,
                storage,
                vcsProvider);

            Dispatcher = new BoardMcpToolDispatcher(
                BoardService,
                Coordinator,
                registry,
                wakeHub,
                messageService: msgService,
                collabWaitHub: collabHub,
                mergeWaitHub: mergeHub,
                testQueueService: testQueue,
                promptProfileResolver: promptResolver,
                vcsProvider: vcsProvider,
                governanceService: govService,
                parentEscalationCoordinator: ParentEscalationCoordinator);
        }

        public async Task<JsonElement> InvokeGovAsync(object args)
        {
            string json = JsonSerializer.Serialize(args);
            using JsonDocument doc = JsonDocument.Parse(json);
            string? responseJson = await Dispatcher.HandleJsonRpcAsync(
                JsonSerializer.Serialize(new
                {
                    jsonrpc = "2.0",
                    id = 1,
                    method = "tools/call",
                    @params = new
                    {
                        name = "board_manage_governance",
                        arguments = doc.RootElement
                    }
                }),
                CancellationToken.None);
            using JsonDocument respDoc = JsonDocument.Parse(responseJson!);
            if (respDoc.RootElement.TryGetProperty("error", out JsonElement errEl))
            {
                string msg = errEl.GetProperty("message").GetString() ?? "unknown error";
                if (msg.Contains("修订号已过期", StringComparison.Ordinal) || msg.Contains("STALE_REVISION", StringComparison.OrdinalIgnoreCase))
                {
                    throw new StaleRevisionException(0, 0, 0, message: msg);
                }
                throw new InvalidOperationException(msg);
            }

            if (respDoc.RootElement.TryGetProperty("result", out JsonElement resEl)
                && resEl.TryGetProperty("isError", out JsonElement isErrEl)
                && isErrEl.ValueKind == JsonValueKind.True)
            {
                string msg = resEl.TryGetProperty("content", out JsonElement contentEl)
                    && contentEl.ValueKind == JsonValueKind.Array
                    && contentEl.GetArrayLength() > 0
                    && contentEl[0].TryGetProperty("text", out JsonElement textEl)
                    ? (textEl.GetString() ?? "unknown tool error")
                    : "unknown tool error";
                if (msg.Contains("修订号已过期", StringComparison.Ordinal) || msg.Contains("STALE_REVISION", StringComparison.OrdinalIgnoreCase))
                {
                    throw new StaleRevisionException(0, 0, 0, message: msg);
                }
                throw new InvalidOperationException(msg);
            }

            return respDoc.RootElement.Clone();
        }

        public void Dispose()
        {
            TempDirectoryScope.ClearSqlitePoolsUnderDirectory(_caseDir);
        }
    }

    private static async Task<CliServerHost> StartCliServerHostAsync(string userHome)
    {
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([
            new ScriptedHarnessAdapter(AdapterConsts.ADAPTER_PASEO, (req, _) =>
                Task.FromResult(new AdapterLaunchResult { SessionId = $"cli-{Guid.NewGuid():N}", SessionTitle = req.SessionTitle }))
        ]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        IProcessRunner processRunner = new ProcessRunner();
        BoardRepositoryManager manager = new(userConfigStore, notifier, registry, processRunner, logStore, NullLoggerFactory.Instance);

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
        await app.StartAsync();
        return new CliServerHost(app, manager);
    }

    private sealed class CliServerHost(WebApplication app, BoardRepositoryManager manager) : IAsyncDisposable
    {
        public BoardRepositoryManager Manager => manager;
        public string BaseUrl => app.Urls.First();

        public async ValueTask DisposeAsync()
        {
            await app.StopAsync();
            await app.DisposeAsync();
            await manager.DisposeAsync();
        }
    }

    private static string ResolveCliExecutablePath()
    {
        string baseDir = AppContext.BaseDirectory;
        string exeName = OperatingSystem.IsWindows() ? "agentboard.exe" : "agentboard";
        string besideTest = Path.Combine(baseDir, exeName);
        if (File.Exists(besideTest))
        {
            return besideTest;
        }

        string dllBesideTest = Path.Combine(baseDir, "agentboard.dll");
        if (File.Exists(dllBesideTest))
        {
            return dllBesideTest;
        }

        throw new FileNotFoundException($"无法在测试输出目录找到已构建的 {exeName} 或 agentboard.dll：{baseDir}");
    }

    private static async Task<(int ExitCode, string StdOut, string StdErr)> RunCliAsync(
        IReadOnlyList<string> args,
        string serverUrl,
        string userHome)
    {
        string cliBin = ResolveCliExecutablePath();
        bool viaDotnet = cliBin.EndsWith(".dll", StringComparison.OrdinalIgnoreCase);
        ProcessStartInfo psi = new()
        {
            FileName = viaDotnet ? "dotnet" : cliBin,
            WorkingDirectory = AppContext.BaseDirectory,
            UseShellExecute = false,
            CreateNoWindow = true,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            StandardOutputEncoding = Encoding.UTF8,
            StandardErrorEncoding = Encoding.UTF8
        };
        if (viaDotnet)
        {
            psi.ArgumentList.Add(cliBin);
        }
        foreach (string arg in args)
        {
            psi.ArgumentList.Add(arg);
        }
        psi.Environment.Remove(ProtocolConsts.ENV_ROLE);
        psi.Environment.Remove(ProtocolConsts.ENV_TOOL_PROFILE);
        psi.Environment.Remove(ProtocolConsts.ENV_TASK_ID);
        psi.Environment.Remove(ProtocolConsts.ENV_REPO_ID);
        psi.Environment.Remove(ProtocolConsts.ENV_SESSION_ID);
        psi.Environment[ProtocolConsts.ENV_SERVER_URL] = serverUrl;
        psi.Environment["AGENTBOARD_USER_HOME"] = userHome;

        using Process proc = Process.Start(psi) ?? throw new InvalidOperationException("无法启动 AgentBoard.Cli 进程");
        Task<string> outTask = proc.StandardOutput.ReadToEndAsync();
        Task<string> errTask = proc.StandardError.ReadToEndAsync();
        using CancellationTokenSource cts = new(TimeSpan.FromSeconds(25));
        await proc.WaitForExitAsync(cts.Token);
        return (proc.ExitCode, await outTask, await errTask);
    }
}
