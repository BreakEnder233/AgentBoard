using System.Net;
using System.Net.Http.Json;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Cli;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Services;
using AgentBoard.Protocol;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Storage;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

/// <summary>
/// v0.13.1 Track A 生命周期与事件驱动可靠性回归测试：
/// - #A1: approve-expand 单点唤醒防双路竞态、审批 Reply 标已读防泄漏到 review、5s 去重窗口与活跃步骤校验、仲裁/唤醒消息去重瘦身；
/// - #A2: session bind-wait --wake-existing 在支持直连唤醒适配器下返回 null waitCommand，且重复无参调用不静默降级覆盖；
/// - #A3: DelegatedWorkflowService.RecoverInterruptedRunsAsync 启动预探活可探活适配器并重挂 Running/Idle 活跃委派；
/// - #B3: SessionUsageLedgerCollector 在同步采集返回 null/0 时对支持 WaitForSessionExitAndUsageAsync 的适配器异步补采台账；
/// - #B5: MultiRepoMcpDispatcher 与 BoardMcpToolDispatcher 对未知 MCP 方法返回标准 -32601 + LogDebug（无 WRN 堆栈），并支持 prompts/list 与 resources/templates/list。
/// </summary>
public sealed class V0131LifecycleAndReliabilityTests : IDisposable
{
    private readonly string _tempRoot;

    public V0131LifecycleAndReliabilityTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-v0131-a-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        AgentBoard.Tests.TestHelpers.TempDirectoryScope.ClearSqlitePoolsUnderDirectory(_tempRoot);
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理延迟。
        }
    }

    // 行为: #A1 approve-expand 对处于 Waiting 态的子单仅单点唤醒 1 次（不触发 OnTaskMessageSent 双路竞态），自动恢复状态、附审批意见摘要并将审批 Reply 标已读防泄漏到后续 review
    [Fact]
    public async Task ApproveExpand_WaitingChild_WakesExactlyOnce_ResumesStatus_IncludesApprovalSummary_AndMarksReplyRead()
    {
        TestStack s = CreateStack("a1-approve-single-wake");
        StubAdapter paseo = new("paseo", supportsResume: true, supportsLiveSteering: true)
        {
            RunState = Enum_SessionRunState.Idle
        };
        HarnessAdapterRegistry registry = new([paseo]);
        ParentEscalationCoordinator escalation = CreateEscalationCoordinator(s, registry);
        // 挂载真实 MessageSent 事件链，验证 approve-expand 不会触发双路唤醒竞态
        s.Messages.MessageSent += escalation.OnTaskMessageSent;

        TaskExecutionCoordinator execCoord = CreateExecutionCoordinator(s, registry);
        BoardMcpToolDispatcher dispatcher = new(
            s.Board,
            execCoord,
            registry,
            s.WakeHub,
            messageService: s.Messages,
            collabWaitHub: s.CollabHub,
            governanceService: s.Governance,
            parentEscalationCoordinator: escalation,
            steeringService: s.Steering);

        TaskItem parent = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "统筹父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "paseo",
            CreatorSessionId = "paseo-orch-1",
            CreatorAdapterName = "paseo"
        }, out string? parentToken);

        TaskItem child = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "待扩范围子单",
            ParentTaskId = parent.Id,
            AllowedScopes = ["Src/A.cs"],
            AdapterName = "paseo",
            PublishImmediately = true
        });
        s.Board.TryClaimNextQueuedTask(t => t.Id == child.Id);
        s.Board.BindExecutionContext(child.Id, "paseo-worker-1", child.Title, null, s.Config.RepositoryRoot, adapterName: "paseo");
        s.Board.BeginWaitingForTasks(child.Id, [], Enum_WaitMode.Any, 300, "等待父单审批扩范围");
        Assert.Equal(Enum_TaskStatus.Waiting, s.Board.GetTaskDetail(child.Id)!.Task.Status);

        var (pendingRev, autoApproved, _) = s.Governance.RequestExpandScope(child.Id, ["Src/B.cs"], "需联动修改 B.cs 签名");
        Assert.False(autoApproved);

        const string approvalNote = "父单已确认无兄弟冲突，放行 Src/B.cs，请继续实现并补单测。";
        using JsonDocument argsDoc = JsonDocument.Parse(JsonSerializer.Serialize(new
        {
            action = "approve_expand",
            taskId = child.Id,
            pendingRevisionId = pendingRev.Id,
            fromTaskId = parent.Id,
            approvalText = approvalNote
        }));

        McpToolExecutionResult result = await dispatcher.ExecuteToolAsync(
            "board_manage_governance",
            argsDoc.RootElement,
            new McpToolCallContext(
                DefaultTaskId: parent.Id,
                Channel: ToolInvocationChannel.Cli,
                Role: "orchestrator",
                CallerSessionId: "paseo-orch-1",
                CallerAdapterName: "paseo",
                OrchestratorToken: parentToken),
            CancellationToken.None);

        // 等待短暂时间确认没有异步 OnTaskMessageSent 幽灵二次唤醒
        await Task.Delay(80);

        Assert.False(result.IsError, result.TextContent);
        // 1) 状态已从 Waiting 恢复为 Running
        Assert.Equal(Enum_TaskStatus.Running, s.Board.GetTaskDetail(child.Id)!.Task.Status);
        // 2) 仅发送 1 次唤醒，且包含审批意见摘要
        Assert.Single(paseo.SentPrompts);
        Assert.Equal("paseo-worker-1", paseo.SentPrompts[0].SessionId);
        Assert.Contains("Rev.2", paseo.SentPrompts[0].Prompt);
        Assert.Contains(approvalNote, paseo.SentPrompts[0].Prompt);
        // 3) 审批 Reply 通知已标为已读，不会泄漏给后续 review 步骤
        Assert.Empty(s.Messages.GetMessages(child.Id, unreadOnly: true));
        Assert.Single(s.Messages.GetMessages(child.Id, unreadOnly: false), m => m.Kind == Enum_MessageKind.Reply);
    }

    // 行为: #A1 (taskId, sessionId) 5s 短去重窗口防重复唤醒，且步骤已推进到新步骤会话时拒绝唤醒旧步骤会话
    [Fact]
    public async Task SessionWake_DedupeWindowAndActiveStepValidation_BlocksDuplicateAndStaleStepWakes()
    {
        TestStack s = CreateStack("a1-dedupe-and-step-guard");
        StubAdapter paseo = new("paseo", supportsResume: true, supportsLiveSteering: true)
        {
            RunState = Enum_SessionRunState.Idle
        };
        HarnessAdapterRegistry registry = new([paseo]);
        DateTimeOffset fakeNow = new(2026, 12, 31, 10, 0, 0, TimeSpan.Zero);
        ParentEscalationCoordinator escalation = CreateEscalationCoordinator(s, registry);
        escalation.UtcNowProvider = () => fakeNow;

        TaskItem task = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "工作流去重与步骤校验工单",
            AdapterName = "paseo",
            PublishImmediately = true
        });
        s.Board.TryClaimNextQueuedTask(t => t.Id == task.Id);
        s.Board.BindExecutionContext(task.Id, "sess-impl-1", task.Title, null, s.Config.RepositoryRoot, adapterName: "paseo");

        // 1) 同 (taskId, sessionId) 5s 内重复扩范围唤醒与无新消息的离线唤醒均被去重
        bool firstWake = await escalation.TryWakeWorkerAfterScopeApprovedAsync(task.Id, ["Src/X.cs"], scopeRevision: 1, CancellationToken.None);
        Assert.True(firstWake);
        Assert.Single(paseo.SentPrompts);

        fakeNow = fakeNow.AddSeconds(2);
        bool secondWake = await escalation.TryWakeWorkerAfterScopeApprovedAsync(task.Id, ["Src/X.cs"], scopeRevision: 1, CancellationToken.None);
        Assert.False(secondWake);
        bool dupOfflineWake = await escalation.TryWakeOfflineSessionAsync(task.Id, "重复提醒", CancellationToken.None);
        Assert.False(dupOfflineWake);
        Assert.Single(paseo.SentPrompts);

        // 超过 5s 去重窗口后恢复允许
        fakeNow = fakeNow.AddSeconds(4);
        bool afterWindowWake = await escalation.TryWakeWorkerAfterScopeApprovedAsync(task.Id, ["Src/Y.cs"], scopeRevision: 2, CancellationToken.None);
        Assert.True(afterWindowWake);
        Assert.Equal(2, paseo.SentPrompts.Count);

        // 2) 工作流已推进至 review 步骤（新会话 sess-review-2），task.SessionId 若尚未刷新仍指向旧 sess-impl-1，
        //    TryWakeOfflineSessionAsync 不得误唤醒旧步骤会话 sess-impl-1
        WorkflowRunRecord run = new()
        {
            RunId = "wfr_step_guard_1",
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = task.Id,
            RepoId = s.Config.RepositoryId,
            WorkflowId = "builtin:dev-flow",
            WorkflowName = "Dev Flow",
            Status = WorkflowRunStatus.Running,
            CurrentStepId = "review",
            CurrentExecutionId = "exec-review-2",
            SessionId = "sess-review-2",
            AdapterName = "paseo",
            CreatedAtUtc = fakeNow,
            UpdatedAtUtc = fakeNow
        };
        s.WorkflowRepo.InsertRun(run);
        s.WorkflowRepo.InsertStepExecution(new WorkflowStepExecutionRecord
        {
            ExecutionId = "exec-review-2",
            RunId = run.RunId,
            StepId = "review",
            StepKind = AgentBoard.Workflow.Dsl.WorkflowStepKind.Agent,
            Status = WorkflowStepExecutionStatus.Running,
            SessionId = "sess-review-2",
            AdapterName = "paseo",
            StartedAtUtc = fakeNow
        });

        fakeNow = fakeNow.AddSeconds(10);
        bool staleStepWake = await escalation.TryWakeOfflineSessionAsync(task.Id, "迟到的实施期唤醒", CancellationToken.None);
        Assert.False(staleStepWake);
        Assert.Equal(2, paseo.SentPrompts.Count);
    }

    // 行为: #A1/#B4 [父单设计师仲裁] 消除扩范围申请三重复读并控制体量，[AgentBoard 会话唤醒] 已内联未读消息时原因栏仅输出 1 行元信息
    [Fact]
    public async Task ArbitrationAndOfflineWakePrompts_EliminateTripleRepetitionAndDuplicateInlineBody()
    {
        TestStack s = CreateStack("a1-prompt-dedupe");
        StubAdapter paseo = new("paseo", supportsResume: true, supportsLiveSteering: true);
        HarnessAdapterRegistry registry = new([paseo]);
        ParentEscalationCoordinator escalation = CreateEscalationCoordinator(s, registry);

        TaskItem parent = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "父单瘦身验证",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "paseo"
        });
        TaskItem child = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "子单扩范围",
            ParentTaskId = parent.Id,
            AllowedScopes = ["Src/A.cs", "Src/B.cs", "Src/C.cs", "Src/D.cs", "Src/E.cs", "Src/F.cs"],
            AdapterName = "paseo",
            PublishImmediately = true
        });
        s.Board.TryClaimNextQueuedTask(t => t.Id == child.Id);
        s.Board.BindExecutionContext(child.Id, "paseo-child-1", child.Title, null, s.Config.RepositoryRoot, adapterName: "paseo");

        const string uniqueReason = "UNIQUE_EXPAND_REASON_42 需要同步更新路由注册";
        ParentEscalationEvent? captured = null;
        s.Governance.ParentEscalationRaised += ev => captured = ev;
        s.Governance.RequestExpandScope(child.Id, ["Src/Router.cs"], uniqueReason);
        Assert.NotNull(captured);

        string arbitrationPrompt = await escalation.BuildDesignerArbitrationPromptAsync(parent, captured!, HarnessPromptProfile.Paseo);
        int reasonOccurrences = CountOccurrences(arbitrationPrompt, uniqueReason);
        Assert.Equal(1, reasonOccurrences);
        Assert.Contains($"- 待审批 ID：`{captured!.PendingScopeRevisionId}`", arbitrationPrompt);
        Assert.Contains("等共 6 项", arbitrationPrompt);
        Assert.True(Encoding.UTF8.GetByteCount(arbitrationPrompt) <= 1800,
            $"预期精简后仲裁提示词 <= 1.8KB，实际 {Encoding.UTF8.GetByteCount(arbitrationPrompt)} 字节：\n{arbitrationPrompt}");

        // [AgentBoard 会话唤醒] 当未读消息完整内联时，原因栏仅保留 1 行元信息不复读正文
        const string replyBody = "UNIQUE_REPLY_BODY_802 这是父单给出的详细裁决意见正文，不应在原因栏和未读消息栏各贴一遍。";
        TaskMessage replyMsg = s.Messages.SendMessage(child.Id, new SendTaskMessageRequest
        {
            FromTaskId = parent.Id,
            SenderRole = Enum_MessageSenderRole.Agent,
            Kind = Enum_MessageKind.Reply,
            Content = replyBody
        });

        bool woken = await escalation.TryHandleOfflineMessageWakeAsync(replyMsg, child, resumeFromWaiting: false, CancellationToken.None);
        Assert.True(woken);
        Assert.Single(paseo.SentPrompts);
        string wakePrompt = paseo.SentPrompts[0].Prompt;
        Assert.Equal(1, CountOccurrences(wakePrompt, replyBody));
        Assert.Contains($"- 原因：收到来自 工单 #{parent.Id} 的新消息（#{replyMsg.Id} / Reply）", wakePrompt);
        Assert.DoesNotContain($"（#{replyMsg.Id} / Reply）：", wakePrompt);
    }

    // 行为: #A2 session bind-wait --wake-existing 在支持直连唤醒的适配器下返回 null waitCommand；同 sessionId 无 --wake-existing 重复调用保持 WakeBoundSession 不被静默降级
    [Fact]
    public async Task BindWaitSession_WakeExistingOnResumeCapableAdapter_ReturnsNullWaitCommand_AndPreservesModeOnRepeatCall()
    {
        TestStack s = CreateStack("a2-bind-wait");
        StubAdapter paseo = new("paseo", supportsResume: true, supportsLiveSteering: true);
        StubAdapter antigravity = new("antigravity", supportsResume: false, supportsLiveSteering: false);
        HarnessAdapterRegistry registry = new([paseo, antigravity]);
        TaskExecutionCoordinator execCoord = CreateExecutionCoordinator(s, registry);
        BoardMcpToolDispatcher dispatcher = new(
            s.Board,
            execCoord,
            registry,
            s.WakeHub,
            messageService: s.Messages,
            collabWaitHub: s.CollabHub,
            governanceService: s.Governance);

        TaskItem paseoParent = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "Paseo 常驻主管父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "paseo"
        });
        s.Board.CreateTask(new CreateTaskRequest { Title = "子单1", ParentTaskId = paseoParent.Id });

        // 1) Paseo 支持 SupportsSessionResume + --wake-existing -> waitCommand 为 null，提示事件驱动原地唤醒
        JsonElement wakeResp = await InvokeToolAsync(dispatcher, "board_bind_wait_session", new
        {
            taskId = paseoParent.Id,
            sessionId = "paseo-lead-1",
            adapterName = "paseo",
            wakeExistingSession = true
        });
        Assert.Equal("WakeBoundSession", wakeResp.GetProperty("dispatchMode").GetString());
        Assert.Equal(JsonValueKind.Null, wakeResp.GetProperty("waitCommand").ValueKind);
        Assert.Contains("事件驱动原地唤醒模式", wakeResp.GetProperty("instruction").GetString());
        Assert.Contains("无需运行任何后台 wait 命令", wakeResp.GetProperty("instruction").GetString());

        // 2) 以同一 sessionId 不带 wakeExistingSession 重复调用 -> 保持 WakeBoundSession 且返回 preservedWakeExisting=true
        JsonElement repeatResp = await InvokeToolAsync(dispatcher, "board_bind_wait_session", new
        {
            taskId = paseoParent.Id,
            sessionId = "paseo-lead-1",
            adapterName = "paseo",
            wakeExistingSession = false
        });
        Assert.Equal("WakeBoundSession", repeatResp.GetProperty("dispatchMode").GetString());
        Assert.True(repeatResp.GetProperty("preservedWakeExisting").GetBoolean());
        Assert.Equal(JsonValueKind.Null, repeatResp.GetProperty("waitCommand").ValueKind);
        TaskItem afterRepeat = s.Board.GetTaskDetail(paseoParent.Id)!.Task;
        Assert.Equal(Enum_SessionDispatchMode.WakeBoundSession, afterRepeat.DispatchMode);
        Assert.Contains(afterRepeat.SessionRecords, r => r.SessionId == "paseo-lead-1" && r.Purpose == "OrchestratorBindWait");

        // 3) 显式切换为新开会话才改变模式
        JsonElement switchResp = await InvokeToolAsync(dispatcher, "board_switch_to_new_session", new { taskId = paseoParent.Id });
        Assert.Equal("CreateNewSession", switchResp.GetProperty("dispatchMode").GetString());

        // 4) 不支持 SupportsSessionResume 的降级适配器（antigravity）使用 --wake-existing 仍返回 waitCommand
        TaskItem agParent = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "AG 降级父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "antigravity"
        });
        JsonElement agWakeResp = await InvokeToolAsync(dispatcher, "board_bind_wait_session", new
        {
            taskId = agParent.Id,
            sessionId = "ag-lead-1",
            adapterName = "antigravity",
            wakeExistingSession = true
        });
        Assert.Equal("WakeBoundSession", agWakeResp.GetProperty("dispatchMode").GetString());
        Assert.Equal(JsonValueKind.String, agWakeResp.GetProperty("waitCommand").ValueKind);
        Assert.False(string.IsNullOrWhiteSpace(agWakeResp.GetProperty("waitCommand").GetString()));
    }

    // 行为: #A3 DelegatedWorkflowService.RecoverInterruptedRunsAsync 在适配器冷态不可用时先有界预探活再判活，并保留未超时的 Running/Idle 托管委派不误杀
    [Fact]
    public async Task DelegatedWorkflowService_RecoverInterruptedRuns_PreProbesColdAdapterAndReattachesRunningOrIdleRun()
    {
        string userHome = CreateSubDir("a3-home");
        string repoDir = CreateSubDir("a3-repo");

        ColdProbeableAdapter coldAdapter = new("paseo");
        coldAdapter.StateBySession["sess-idle-alive"] = Enum_SessionRunState.Idle;
        coldAdapter.StateBySession["sess-running-alive"] = Enum_SessionRunState.Running;
        coldAdapter.StateBySession["sess-exited-dead"] = Enum_SessionRunState.Exited;
        HarnessAdapterRegistry registry = new([coldAdapter]);

        // 构造一个已落库的“重启前遗留活跃 wfd_*”集合（使用独立 SQLite 写入模拟服务重启）
        string dbPath = Path.Combine(userHome, "workflow-runs.db");
        SqliteWorkflowRunRepository repo = new(dbPath);
        repo.Initialize();
        DateTimeOffset now = DateTimeOffset.UtcNow;

        void InsertManagedRun(string runId, string sessionId)
        {
            repo.InsertRun(new WorkflowRunRecord
            {
                RunId = runId,
                RootRunId = runId,
                CarrierKind = WorkflowCarrierKind.Delegated,
                RepoId = "repo-a3",
                WorkflowId = "builtin:bricks/codebase-scout",
                WorkflowName = "Scout",
                Status = WorkflowRunStatus.Running,
                EffectiveDispatchMode = DelegatedWorkflowService.DispatchModeManaged,
                IsolationGuarantee = DelegatedWorkflowService.IsolationSharedRoWorktree,
                SessionId = sessionId,
                AdapterName = "paseo",
                CurrentStepId = "scout",
                CreatedAtUtc = now.AddMinutes(-2),
                UpdatedAtUtc = now.AddMinutes(-1)
            });
        }

        InsertManagedRun("wfd_idle_alive", "sess-idle-alive");
        InsertManagedRun("wfd_running_alive", "sess-running-alive");
        InsertManagedRun("wfd_exited_dead", "sess-exited-dead");

        Assert.False(coldAdapter.IsAvailable);

        BoardChangeNotifier notifier = new();
        DelegatedWorkflowWaitHub waitHub = new(notifier);
        DelegatedWorkflowService service = new(
            userHome,
            waitHub,
            new ProcessRunner(),
            repoContextResolver: null,
            adapterRegistry: registry,
            notifier: notifier,
            logger: NullLogger<DelegatedWorkflowService>.Instance)
        {
            StartupAdapterProbeTimeout = TimeSpan.FromSeconds(5)
        };

        DelegatedStartupRecoveryReport report = await service.RecoverInterruptedRunsAsync(repoIdFilter: null, CancellationToken.None);

        Assert.Equal(1, coldAdapter.ProbeCallCount);
        Assert.True(coldAdapter.IsAvailable);
        Assert.Equal(3, report.ScannedActiveRuns);
        Assert.Equal(3, report.RecoveredOrTerminatedRuns);

        // Idle 与 Running 均已重挂恢复为 Running，不被误杀
        Assert.Equal(WorkflowRunStatus.Running, service.GetRun("wfd_idle_alive")?.Status);
        Assert.Equal(WorkflowRunStatus.Running, service.GetRun("wfd_running_alive")?.Status);
        // Exited 确定性收口为 Failed
        Assert.Equal(WorkflowRunStatus.Failed, service.GetRun("wfd_exited_dead")?.Status);

        // 清理活跃运行
        await service.CancelRunAsync("wfd_idle_alive", "cleanup", CancellationToken.None);
        await service.CancelRunAsync("wfd_running_alive", "cleanup", CancellationToken.None);
    }

    // 行为: #B3 SessionUsageLedgerCollector 同步采集返回 null 时，仅对重写 WaitForSessionExitAndUsageAsync 的适配器异步补采并回写台账
    [Fact]
    public async Task SessionUsageLedgerCollector_AsyncBackfillsUsageWhenSyncQueryReturnsNull_ForBackfillCapableAdapterOnly()
    {
        TestStack s = CreateStack("b3-ledger-backfill");
        SqliteTaskLedgerRepository ledgerRepo = new(s.TaskRepo);
        TaskLedgerService ledgerService = new(ledgerRepo, s.TaskRepo, s.Notifier);

        TaskItem task = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "异步补采台账测试",
            AdapterName = "paseo",
            PublishImmediately = true
        });

        BackfillCapableAdapter backfillAdapter = new("paseo")
        {
            BackfilledUsage = new AdapterSessionUsage
            {
                SessionId = "sess-backfill-1",
                AdapterName = "paseo",
                Model = "gemini-4-neon",
                InputTokens = 91379,
                OutputTokens = 1096,
                CachedTokens = 85757,
                EstimatedCostUsd = 0.035m,
                Source = "paseo:inspect"
            }
        };
        StubAdapter nonBackfillAdapter = new("antigravity", supportsResume: false, supportsLiveSteering: false);

        Assert.True(SessionUsageLedgerCollector.SupportsAsyncExitUsageBackfill(backfillAdapter));
        Assert.False(SessionUsageLedgerCollector.SupportsAsyncExitUsageBackfill(nonBackfillAdapter));

        await SessionUsageLedgerCollector.TryCollectAndRecordAsync(
            ledgerService,
            backfillAdapter,
            NullLogger.Instance,
            task.Id,
            "sess-backfill-1",
            "gemini-4-neon",
            "complete",
            durationMs: 1200,
            CancellationToken.None,
            asyncBackfillInitialDelayOverride: TimeSpan.FromMilliseconds(20),
            asyncBackfillTimeoutOverride: TimeSpan.FromSeconds(5),
            repoId: s.Config.RepositoryId);

        // 等待后台补采完成并回写同一条台账记录
        DateTimeOffset deadline = DateTimeOffset.UtcNow.AddSeconds(5);
        TaskLedgerEntry? entry = null;
        while (DateTimeOffset.UtcNow < deadline)
        {
            entry = ledgerService.GetTaskLedger(task.Id).FirstOrDefault(e => e.SessionId == "sess-backfill-1");
            if (entry is not null && entry.InputTokens == 91379)
            {
                break;
            }
            await Task.Delay(30);
        }

        Assert.NotNull(entry);
        Assert.Equal(1, backfillAdapter.WaitBackfillCalls);
        Assert.Equal(91379L, entry!.InputTokens);
        Assert.Equal(1096L, entry.OutputTokens);
        Assert.Equal(85757L, entry.CachedTokens);
        Assert.Equal("paseo:inspect", entry.UsageSource);
        Assert.Single(ledgerService.GetTaskLedger(task.Id));
    }

    // 行为: #B5 MultiRepoMcpDispatcher 与 BoardMcpToolDispatcher 对未知 MCP 方法返回标准 -32601 且仅打 LogDebug（无 WRN 堆栈），并支持 prompts/list 与 resources/templates/list
    [Fact]
    public async Task McpDispatchers_UnknownMethodReturnsJsonRpc32601WithDebugLog_AndSupportsStandardEmptyListMethods()
    {
        TestStack s = CreateStack("b5-mcp-unknown");
        StubAdapter paseo = new("paseo", supportsResume: true, supportsLiveSteering: true);
        HarnessAdapterRegistry registry = new([paseo]);
        TaskExecutionCoordinator execCoord = CreateExecutionCoordinator(s, registry);

        // 1) BoardMcpToolDispatcher
        RecordingLogger<BoardMcpToolDispatcher> boardLogger = new();
        BoardMcpToolDispatcher boardDispatcher = new(
            s.Board,
            execCoord,
            registry,
            s.WakeHub,
            logger: boardLogger);

        string? boardUnknownRaw = await boardDispatcher.HandleJsonRpcAsync(
            """{"jsonrpc":"2.0","id":101,"method":"server/discover","params":{}}""",
            CancellationToken.None);
        Assert.NotNull(boardUnknownRaw);
        using (JsonDocument doc = JsonDocument.Parse(boardUnknownRaw!))
        {
            Assert.Equal(-32601, doc.RootElement.GetProperty("error").GetProperty("code").GetInt32());
            Assert.Contains("server/discover", doc.RootElement.GetProperty("error").GetProperty("message").GetString());
        }
        Assert.DoesNotContain(boardLogger.Entries, e => e.Level >= LogLevel.Warning);
        Assert.Contains(boardLogger.Entries, e => e.Level == LogLevel.Debug && e.Exception is null);

        string? boardPromptsRaw = await boardDispatcher.HandleJsonRpcAsync(
            """{"jsonrpc":"2.0","id":102,"method":"prompts/list"}""",
            CancellationToken.None);
        using (JsonDocument doc = JsonDocument.Parse(boardPromptsRaw!))
        {
            Assert.Equal(JsonValueKind.Array, doc.RootElement.GetProperty("result").GetProperty("prompts").ValueKind);
            Assert.Equal(0, doc.RootElement.GetProperty("result").GetProperty("prompts").GetArrayLength());
        }

        string? boardTemplatesRaw = await boardDispatcher.HandleJsonRpcAsync(
            """{"jsonrpc":"2.0","id":103,"method":"resources/templates/list"}""",
            CancellationToken.None);
        using (JsonDocument doc = JsonDocument.Parse(boardTemplatesRaw!))
        {
            Assert.Equal(JsonValueKind.Array, doc.RootElement.GetProperty("result").GetProperty("resourceTemplates").ValueKind);
            Assert.Equal(0, doc.RootElement.GetProperty("result").GetProperty("resourceTemplates").GetArrayLength());
        }

        // 2) MultiRepoMcpDispatcher
        string userHome = CreateSubDir("b5-home");
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        BoardRepositoryManager manager = new(userConfigStore, s.Notifier, registry, new ProcessRunner(), logStore, NullLoggerFactory.Instance);
        RecordingLogger<MultiRepoMcpDispatcher> multiLogger = new();
        MultiRepoMcpDispatcher multiDispatcher = new(manager, multiLogger);

        McpJsonRpcHttpResult multiUnknown = await multiDispatcher.HandleHttpJsonRpcAsync(
            """{"jsonrpc":"2.0","id":201,"method":"server/discover","params":{}}""",
            sessionIdHeader: null,
            CancellationToken.None);
        Assert.NotNull(multiUnknown.ResponseJson);
        using (JsonDocument doc = JsonDocument.Parse(multiUnknown.ResponseJson!))
        {
            Assert.Equal(-32601, doc.RootElement.GetProperty("error").GetProperty("code").GetInt32());
            Assert.Contains("server/discover", doc.RootElement.GetProperty("error").GetProperty("message").GetString());
        }
        Assert.DoesNotContain(multiLogger.Entries, e => e.Level >= LogLevel.Warning);
        Assert.Contains(multiLogger.Entries, e => e.Level == LogLevel.Debug && e.Exception is null);

        McpJsonRpcHttpResult multiPrompts = await multiDispatcher.HandleHttpJsonRpcAsync(
            """{"jsonrpc":"2.0","id":202,"method":"prompts/list"}""",
            sessionIdHeader: null,
            CancellationToken.None);
        using (JsonDocument doc = JsonDocument.Parse(multiPrompts.ResponseJson!))
        {
            Assert.Equal(0, doc.RootElement.GetProperty("result").GetProperty("prompts").GetArrayLength());
        }

        McpJsonRpcHttpResult multiTemplates = await multiDispatcher.HandleHttpJsonRpcAsync(
            """{"jsonrpc":"2.0","id":203,"method":"resources/templates/list"}""",
            sessionIdHeader: null,
            CancellationToken.None);
        using (JsonDocument doc = JsonDocument.Parse(multiTemplates.ResponseJson!))
        {
            Assert.Equal(0, doc.RootElement.GetProperty("result").GetProperty("resourceTemplates").GetArrayLength());
        }
    }

    // 行为: 委派树预算扣除前缀缓存命中仅统计未缓存输入+输出，且触发超预算级联取消时直投 DELEGATION_COMPLETED 唤醒发起者
    [Fact]
    public async Task DelegatedWorkflowService_BudgetExcludesCachedPrefix_AndNotifiesCreatorWhenBudgetExceeded()
    {
        string userHome = CreateSubDir("budget-cached-home");
        string repoRoot = CreateSubDir("budget-cached-repo");
        string workflowsDir = Path.Combine(userHome, "workflows");
        Directory.CreateDirectory(workflowsDir);
        File.WriteAllText(Path.Combine(workflowsDir, "budget-test.yaml"), """
            schemaVersion: 1
            id: budget-test
            name: 预算口径测试
            entry: explore
            steps:
              - id: explore
                kind: agent
                workspace: read_only
                prompt: 探索
                next: complete
              - id: complete
                kind: deliver
                mode: complete
            """, new UTF8Encoding(false));

        StubAdapter paseo = new("paseo", supportsResume: true, supportsLiveSteering: true)
        {
            RunState = Enum_SessionRunState.Idle
        };
        HarnessAdapterRegistry registry = new([paseo]);
        DelegatedWorkflowService svc = new(
            userHome,
            new DelegatedWorkflowWaitHub(),
            new ProcessRunner(),
            repoContextResolver: null,
            adapterRegistry: registry);

        DelegatedWorkflowOperationResult started = await svc.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:budget-test",
            RepoRoot = repoRoot,
            AdapterName = "paseo",
            CreatorSessionId = "lead-budget-sess",
            CreatorAdapterName = "paseo",
            MaxTokens = 250_000
        });
        Assert.True(started.Succeeded);
        string runId = started.Run!.RunId;

        // 1) 95% 为缓存命中：Input=9,000,000 / Cached=8,800,000 / Output=30,000 => 有效 Token = 230,000 < 250,000，不误杀！
        DelegatedUsageBackfillResult cachedHeavy = await svc.RecordUsageBackfillAsync(
            runId,
            inputTokensDelta: 9_000_000,
            outputTokensDelta: 30_000,
            cachedTokensDelta: 8_800_000,
            estimatedCostUsdDelta: 0m,
            executionId: started.Run.CurrentExecutionId,
            usageSource: "paseo:inspect");
        Assert.True(cachedHeavy.Recorded);
        Assert.False(cachedHeavy.BudgetExceeded);
        Assert.Equal(230_000, cachedHeavy.TreeTotalTokens);
        Assert.Equal(WorkflowRunStatus.Running, svc.GetRun(runId)!.Status);

        // 2) 再新增 30,000 未缓存输入 -> 有效 Token = 260,000 >= 250,000 -> 触发超预算取消并立即直投 DELEGATION_COMPLETED 唤醒发起者
        DelegatedUsageBackfillResult overBudget = await svc.RecordUsageBackfillAsync(
            runId,
            inputTokensDelta: 30_000,
            outputTokensDelta: 0,
            cachedTokensDelta: 0,
            estimatedCostUsdDelta: 0m,
            executionId: started.Run.CurrentExecutionId,
            usageSource: "paseo:inspect");
        Assert.True(overBudget.BudgetExceeded);
        Assert.Equal(WorkflowRunStatus.Cancelled, svc.GetRun(runId)!.Status);
        Assert.Contains(
            paseo.SentPrompts,
            p => p.SessionId == "lead-budget-sess"
                 && p.Prompt.Contains("DELEGATION_COMPLETED", StringComparison.Ordinal)
                 && p.Prompt.Contains("Cancelled", StringComparison.Ordinal));
    }

    // 行为: session bind-wait 存在性核验：权威适配器 NotFound 硬拒 400 INVALID_ARGUMENTS，Idle 放行无告警，Unknown/超时/异常/离线及 ProcessCli（ClaudeCode/Codex）安全降级放行并告警
    [Fact]
    public async Task BindWaitSession_ExistenceValidation_RejectsAuthoritativeNotFound_AndDegradesSafelyOnUnknownTimeoutExceptionUnavailableOrProcessCli()
    {
        TestStack s = CreateStack("bind-wait-existence-mcp");
        StubAdapter paseo = new("paseo", supportsResume: true, supportsLiveSteering: true, supportsAuthoritativeLookup: true);
        StubAdapter claudeCode = new("claudecode", supportsResume: false, supportsLiveSteering: false, supportsAuthoritativeLookup: false)
        {
            RunState = Enum_SessionRunState.NotFound
        };
        HarnessAdapterRegistry registry = new([paseo, claudeCode]);
        TaskExecutionCoordinator execCoord = CreateExecutionCoordinator(s, registry);
        BoardMcpToolDispatcher dispatcher = new(
            s.Board,
            execCoord,
            registry,
            s.WakeHub,
            messageService: s.Messages,
            collabWaitHub: s.CollabHub,
            governanceService: s.Governance)
        {
            BindWaitSessionLookupTimeout = TimeSpan.FromMilliseconds(80)
        };

        TaskItem parent = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "权威存在性核验父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "paseo"
        });
        s.Board.CreateTask(new CreateTaskRequest { Title = "子单1", ParentTaskId = parent.Id });

        // 1) 权威适配器 NotFound -> 400 INVALID_ARGUMENTS，且不得落库修改工单
        paseo.RunState = Enum_SessionRunState.NotFound;
        McpToolExecutionResult notFoundRes = await ExecuteBindWaitRawAsync(dispatcher, new
        {
            taskId = parent.Id,
            sessionId = "ghost-session-404",
            adapterName = "paseo",
            wakeExistingSession = true
        });
        Assert.True(notFoundRes.IsError);
        Assert.Equal(CliErrorCodes.INVALID_ARGUMENTS, notFoundRes.ErrorCode);
        Assert.Equal(400, notFoundRes.SuggestedHttpStatusCode);
        Assert.Contains("NotFound", notFoundRes.TextContent, StringComparison.Ordinal);
        TaskItem untouched = s.Board.GetTask(parent.Id)!;
        Assert.Null(untouched.SessionId);
        Assert.Equal(Enum_SessionDispatchMode.CreateNewSession, untouched.DispatchMode);

        // 2) 权威适配器 Idle -> 正常放行且无告警
        paseo.RunState = Enum_SessionRunState.Idle;
        JsonElement okResp = await InvokeToolAsync(dispatcher, "board_bind_wait_session", new
        {
            taskId = parent.Id,
            sessionId = "paseo-live-01",
            adapterName = "paseo",
            wakeExistingSession = true
        });
        Assert.Equal("paseo-live-01", okResp.GetProperty("sessionId").GetString());
        Assert.Equal(JsonValueKind.Null, okResp.GetProperty("warning").ValueKind);

        // 3) 权威适配器 Unknown -> 安全降级放行并输出告警
        paseo.RunState = Enum_SessionRunState.Unknown;
        JsonElement unknownResp = await InvokeToolAsync(dispatcher, "board_bind_wait_session", new
        {
            taskId = parent.Id,
            sessionId = "paseo-unknown-02",
            adapterName = "paseo",
            wakeExistingSession = true
        });
        Assert.Equal("paseo-unknown-02", unknownResp.GetProperty("sessionId").GetString());
        Assert.Contains("Unknown", unknownResp.GetProperty("warning").GetString(), StringComparison.Ordinal);

        // 4) 权威适配器查询超时 -> 安全降级放行并输出告警
        paseo.StatusHandler = async (_, ct) =>
        {
            await Task.Delay(TimeSpan.FromSeconds(5), ct);
            return new AdapterSessionStatus { RunState = Enum_SessionRunState.Idle };
        };
        JsonElement timeoutResp = await InvokeToolAsync(dispatcher, "board_bind_wait_session", new
        {
            taskId = parent.Id,
            sessionId = "paseo-timeout-03",
            adapterName = "paseo",
            wakeExistingSession = true
        });
        Assert.Equal("paseo-timeout-03", timeoutResp.GetProperty("sessionId").GetString());
        Assert.Contains("超时", timeoutResp.GetProperty("warning").GetString(), StringComparison.Ordinal);

        // 5) 权威适配器查询抛异常 -> 安全降级放行并输出告警
        paseo.StatusHandler = (_, _) => throw new InvalidOperationException("bridge disconnected");
        JsonElement exResp = await InvokeToolAsync(dispatcher, "board_bind_wait_session", new
        {
            taskId = parent.Id,
            sessionId = "paseo-error-04",
            adapterName = "paseo",
            wakeExistingSession = true
        });
        Assert.Equal("paseo-error-04", exResp.GetProperty("sessionId").GetString());
        Assert.Contains("异常", exResp.GetProperty("warning").GetString(), StringComparison.Ordinal);

        // 6) 权威适配器不可用（IsAvailable = false）-> 不发查询，安全降级放行并输出告警
        paseo.StatusHandler = null;
        paseo.IsAvailable = false;
        int callsBeforeUnavailable = paseo.LookupCalls;
        JsonElement unavailableResp = await InvokeToolAsync(dispatcher, "board_bind_wait_session", new
        {
            taskId = parent.Id,
            sessionId = "paseo-offline-05",
            adapterName = "paseo",
            wakeExistingSession = true
        });
        Assert.Equal(callsBeforeUnavailable, paseo.LookupCalls);
        Assert.Contains("不可用", unavailableResp.GetProperty("warning").GetString(), StringComparison.Ordinal);

        // 7) ProcessCli 适配器（ClaudeCode，SupportsAuthoritativeSessionLookup = false）-> 跳过查询，安全降级放行并输出告警
        int cliCallsBefore = claudeCode.LookupCalls;
        JsonElement cliResp = await InvokeToolAsync(dispatcher, "board_bind_wait_session", new
        {
            taskId = parent.Id,
            sessionId = "claude-cli-sess-06",
            adapterName = "claudecode",
            wakeExistingSession = false
        });
        Assert.Equal(cliCallsBefore, claudeCode.LookupCalls);
        Assert.Contains("SupportsAuthoritativeSessionLookup=false", cliResp.GetProperty("warning").GetString(), StringComparison.Ordinal);
    }

    // 行为: MCP 与 REST /api/tasks/{taskId}/bind-wait-session 省略 sessionId 时回退 CallerSessionId/Header，双缺时拒 400 INVALID_ARGUMENTS，REST 同步执行权威存在性核验
    [Fact]
    public async Task BindWaitSession_OmittingSessionId_FallsBackToCallerContext_AndValidatesExistenceAcrossMcpAndRest()
    {
        TestStack s = CreateStack("bind-wait-fallback-mcp");
        StubAdapter paseo = new("paseo", supportsResume: true, supportsLiveSteering: true, supportsAuthoritativeLookup: true)
        {
            RunState = Enum_SessionRunState.Idle
        };
        HarnessAdapterRegistry registry = new([paseo]);
        TaskExecutionCoordinator execCoord = CreateExecutionCoordinator(s, registry);
        BoardMcpToolDispatcher dispatcher = new(
            s.Board,
            execCoord,
            registry,
            s.WakeHub,
            messageService: s.Messages,
            collabWaitHub: s.CollabHub,
            governanceService: s.Governance);

        TaskItem parent = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "省略 sessionId 回退父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "paseo"
        });
        s.Board.CreateTask(new CreateTaskRequest { Title = "子单1", ParentTaskId = parent.Id });

        // 1) MCP 省略 sessionId，从 CallerSessionId + CallerAdapterName 回退成功
        McpToolExecutionResult fallbackOk = await ExecuteBindWaitRawAsync(
            dispatcher,
            new { taskId = parent.Id, wakeExistingSession = true },
            new McpToolCallContext(
                Channel: ToolInvocationChannel.Cli,
                CallerSessionId: "paseo-caller-auto-1",
                CallerAdapterName: "paseo"));
        Assert.False(fallbackOk.IsError, fallbackOk.TextContent);
        using (JsonDocument doc = JsonDocument.Parse(fallbackOk.TextContent))
        {
            Assert.Equal("paseo-caller-auto-1", doc.RootElement.GetProperty("sessionId").GetString());
        }

        // 2) MCP 省略 sessionId 且无 CallerSessionId -> 400 INVALID_ARGUMENTS
        McpToolExecutionResult missingBoth = await ExecuteBindWaitRawAsync(
            dispatcher,
            new { taskId = parent.Id, wakeExistingSession = true },
            new McpToolCallContext(Channel: ToolInvocationChannel.Cli, CallerSessionId: null));
        Assert.True(missingBoth.IsError);
        Assert.Equal(CliErrorCodes.INVALID_ARGUMENTS, missingBoth.ErrorCode);
        Assert.Equal(400, missingBoth.SuggestedHttpStatusCode);

        // 3) HTTP REST /api/tasks/{taskId}/bind-wait-session 端到端核验
        string restHome = CreateSubDir("bind-wait-rest-home");
        string restRepoRoot = CreateSubDir("bind-wait-rest-repo");
        StubAdapter restPaseo = new("paseo", supportsResume: true, supportsLiveSteering: true, supportsAuthoritativeLookup: true)
        {
            RunState = Enum_SessionRunState.Idle
        };
        StubAdapter restCodex = new("codex", supportsResume: false, supportsLiveSteering: false, supportsAuthoritativeLookup: false)
        {
            RunState = Enum_SessionRunState.NotFound
        };
        HarnessAdapterRegistry restRegistry = new([restPaseo, restCodex]);

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.Logging.ClearProviders();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Services.ConfigureHttpJsonOptions(o =>
        {
            o.SerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.CamelCase;
            o.SerializerOptions.Converters.Add(new JsonStringEnumConverter());
        });

        BoardChangeNotifier notifier = new();
        UserBoardConfigStore userStore = new(restHome);
        ProcessRunner processRunner = new();
        BoardLogStore globalLogStore = new(Path.Combine(restHome, "logs"), Path.Combine(restHome, "test-logs"));
        BoardRepositoryManager repoManager = new(userStore, notifier, restRegistry, processRunner, globalLogStore, NullLoggerFactory.Instance);
        builder.Services.AddSingleton(userStore);
        builder.Services.AddSingleton(notifier);
        builder.Services.AddSingleton(new AntigravityConnectionStore(Path.Combine(restHome, "ag-conn.json")));
        builder.Services.AddSingleton<IProcessRunner>(processRunner);
        builder.Services.AddSingleton(repoManager);
        builder.Services.AddSingleton(restRegistry);

        WebApplication app = builder.Build();
        app.MapBoardApi();
        await app.StartAsync();

        try
        {
            BoardRepositorySummary reg = await repoManager.AddOrCreateRepositoryAsync(
                restRepoRoot,
                name: "BindWaitRestRepo",
                vcsKind: Enum_VcsKind.Directory,
                workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
                activate: true);
            BoardRepositoryContext ctx = repoManager.ResolveRequiredContext(reg.Id);
            TaskItem restParent = ctx.BoardService.CreateTask(new CreateTaskRequest
            {
                Title = "REST 核验父单",
                ExecutionMode = Enum_ExecutionMode.PlanOnly,
                AdapterName = "paseo"
            });
            ctx.BoardService.CreateTask(new CreateTaskRequest { Title = "REST 子单", ParentTaskId = restParent.Id });

            string baseUrl = app.Urls.First();
            using HttpClient http = new(new SocketsHttpHandler { UseProxy = false, UseCookies = false })
            {
                BaseAddress = new Uri(baseUrl)
            };

            // 3a) REST 省略 body.sessionId，从 X-AgentBoard-Session / X-AgentBoard-Adapter 回退成功
            using (HttpRequestMessage req = new(HttpMethod.Post, $"/api/tasks/{restParent.Id}/bind-wait-session"))
            {
                req.Headers.Add(ProtocolConsts.HEADER_REPO, reg.Id);
                req.Headers.Add(ProtocolConsts.HEADER_SESSION, "paseo-rest-header-1");
                req.Headers.Add(ProtocolConsts.HEADER_ADAPTER, "paseo");
                req.Content = JsonContent.Create(new { sessionTitle = "REST 自动回退" });
                using HttpResponseMessage resp = await http.SendAsync(req);
                string respText = await resp.Content.ReadAsStringAsync();
                Assert.True(resp.StatusCode == HttpStatusCode.OK, $"Expected 200 OK, got {(int)resp.StatusCode} ({resp.StatusCode}): {respText}");
                using JsonDocument body = JsonDocument.Parse(respText);
                Assert.Equal("paseo-rest-header-1", body.RootElement.GetProperty("sessionId").GetString());
            }

            // 3b) REST 省略 body.sessionId 且无 Header/Query -> 400 INVALID_ARGUMENTS
            using (HttpRequestMessage req = new(HttpMethod.Post, $"/api/tasks/{restParent.Id}/bind-wait-session"))
            {
                req.Headers.Add(ProtocolConsts.HEADER_REPO, reg.Id);
                req.Content = JsonContent.Create(new { });
                using HttpResponseMessage resp = await http.SendAsync(req);
                Assert.Equal(HttpStatusCode.BadRequest, resp.StatusCode);
                using JsonDocument body = JsonDocument.Parse(await resp.Content.ReadAsStringAsync());
                Assert.Equal(CliErrorCodes.INVALID_ARGUMENTS, body.RootElement.GetProperty("code").GetString());
            }

            // 3c) REST 权威适配器返回 NotFound -> 400 INVALID_ARGUMENTS
            restPaseo.RunState = Enum_SessionRunState.NotFound;
            using (HttpRequestMessage req = new(HttpMethod.Post, $"/api/tasks/{restParent.Id}/bind-wait-session"))
            {
                req.Headers.Add(ProtocolConsts.HEADER_REPO, reg.Id);
                req.Content = JsonContent.Create(new { sessionId = "missing-rest-sess", adapterName = "paseo" });
                using HttpResponseMessage resp = await http.SendAsync(req);
                Assert.Equal(HttpStatusCode.BadRequest, resp.StatusCode);
                using JsonDocument body = JsonDocument.Parse(await resp.Content.ReadAsStringAsync());
                Assert.Equal(CliErrorCodes.INVALID_ARGUMENTS, body.RootElement.GetProperty("code").GetString());
            }

            // 3d) REST 权威适配器返回 Unknown -> 200 放行并带 warning
            restPaseo.RunState = Enum_SessionRunState.Unknown;
            using (HttpRequestMessage req = new(HttpMethod.Post, $"/api/tasks/{restParent.Id}/bind-wait-session"))
            {
                req.Headers.Add(ProtocolConsts.HEADER_REPO, reg.Id);
                req.Content = JsonContent.Create(new { sessionId = "unknown-rest-sess", adapterName = "paseo" });
                using HttpResponseMessage resp = await http.SendAsync(req);
                string respText = await resp.Content.ReadAsStringAsync();
                Assert.True(resp.StatusCode == HttpStatusCode.OK, $"Expected 200 OK, got {(int)resp.StatusCode} ({resp.StatusCode}): {respText}");
                using JsonDocument body = JsonDocument.Parse(respText);
                Assert.Contains("Unknown", body.RootElement.GetProperty("warning").GetString(), StringComparison.Ordinal);
            }

            // 3e) REST ProcessCli（codex，SupportsAuthoritativeSessionLookup = false）-> 200 放行、带 warning、零查询
            using (HttpRequestMessage req = new(HttpMethod.Post, $"/api/tasks/{restParent.Id}/bind-wait-session"))
            {
                req.Headers.Add(ProtocolConsts.HEADER_REPO, reg.Id);
                req.Content = JsonContent.Create(new { sessionId = "codex-rest-sess", adapterName = "codex" });
                using HttpResponseMessage resp = await http.SendAsync(req);
                string respText = await resp.Content.ReadAsStringAsync();
                Assert.True(resp.StatusCode == HttpStatusCode.OK, $"Expected 200 OK, got {(int)resp.StatusCode} ({resp.StatusCode}): {respText}");
                using JsonDocument body = JsonDocument.Parse(respText);
                Assert.Contains("SupportsAuthoritativeSessionLookup=false", body.RootElement.GetProperty("warning").GetString(), StringComparison.Ordinal);
                Assert.Equal(0, restCodex.LookupCalls);
            }
        }
        finally
        {
            await app.StopAsync();
            await app.DisposeAsync();
            await repoManager.DisposeAsync();
        }
    }

    // 行为: CliContext 优先检测 PASEO_AGENT_ID 高于 AGENTBOARD_SESSION_ID；CommandRouter 支持省略 sessionId 自动回退 context.SessionId/AdapterName；Schema 同步更新为 [sessionId] 可选
    [Fact]
    public void CliContextAndCommandRouter_PrioritizesPaseoAgentId_AllowsOmittedBindWaitSessionId_AndUpdatesCatalogSchemas()
    {
        // 1) PASEO_AGENT_ID 优先级严格高于 AGENTBOARD_SESSION_ID（防脏壳环境变量劫持）
        Dictionary<string, string?> pollutedShellEnv = new(StringComparer.Ordinal)
        {
            [ProtocolConsts.ENV_PASEO_AGENT_ID] = "paseo-live-agent-1",
            [ProtocolConsts.ENV_SESSION_ID] = "stale-agentboard-sess-0",
            [ProtocolConsts.ENV_ANTIGRAVITY_CONVERSATION_ID] = "ag-conv-0"
        };
        Assert.Equal("paseo-live-agent-1", ResolvedCliContext.ResolveSessionId(k => pollutedShellEnv.GetValueOrDefault(k)));

        // 2) 无 PASEO_AGENT_ID 时依次回退 AGENTBOARD_SESSION_ID > ANTIGRAVITY_CONVERSATION_ID > CLAUDE_CODE_SESSION_ID > CODEX_THREAD_ID > DSH_SESSION_ID > DEEPSEEK_HARNESS_SESSION_ID
        Dictionary<string, string?> nonPaseoEnv = new(StringComparer.Ordinal)
        {
            [ProtocolConsts.ENV_SESSION_ID] = "ab-sess-2",
            [ProtocolConsts.ENV_ANTIGRAVITY_CONVERSATION_ID] = "ag-conv-2"
        };
        Assert.Equal("ab-sess-2", ResolvedCliContext.ResolveSessionId(k => nonPaseoEnv.GetValueOrDefault(k)));

        Dictionary<string, string?> codexFallbackEnv = new(StringComparer.Ordinal)
        {
            ["CODEX_THREAD_ID"] = "codex-thread-3",
            ["DSH_SESSION_ID"] = "dsh-sess-3"
        };
        Assert.Equal("codex-thread-3", ResolvedCliContext.ResolveSessionId(k => codexFallbackEnv.GetValueOrDefault(k)));

        // 3) CommandRouter.BuildBindWaitSessionPayload 省略 <sessionId> 自动填充 context.SessionId 与 context.AdapterName
        ResolvedCliContext cliContext = new()
        {
            ServerBaseUrl = "http://127.0.0.1:5000",
            UserHomeDirectory = _tempRoot,
            SessionId = "paseo-auto-sess-42",
            AdapterName = "Paseo"
        };
        ParsedCommandArgs omittedArgs = ParsedCommandArgs.Parse(["session", "bind-wait", "61", "--wake-existing"]);
        JsonObject omittedPayload = CommandRouter.BuildBindWaitSessionPayload(omittedArgs, cliContext, out long omittedTaskId);
        Assert.Equal(61L, omittedTaskId);
        Assert.Equal("paseo-auto-sess-42", omittedPayload["sessionId"]?.GetValue<string>());
        Assert.Equal("Paseo", omittedPayload["adapterName"]?.GetValue<string>());
        Assert.True(omittedPayload["wakeExistingSession"]?.GetValue<bool>());

        // 4) 显式传入 positional[3] 与 --adapter 时优先覆盖 context
        ParsedCommandArgs explicitArgs = ParsedCommandArgs.Parse(["session", "bind-wait", "61", "explicit-sess-99", "--adapter", "antigravity"]);
        JsonObject explicitPayload = CommandRouter.BuildBindWaitSessionPayload(explicitArgs, cliContext, out long explicitTaskId);
        Assert.Equal(61L, explicitTaskId);
        Assert.Equal("explicit-sess-99", explicitPayload["sessionId"]?.GetValue<string>());
        Assert.Equal("antigravity", explicitPayload["adapterName"]?.GetValue<string>());

        // 5) CliCapabilitiesCatalog 与 McpToolCatalog 同步将 sessionId 标记为可选（required 仅 ['taskId']）
        CliCapabilitiesSchemaResponse cliSchema = CliCapabilitiesCatalog.BuildSchema(topic: "session", role: null, includeExamples: false);
        CliCommandSchemaDescriptor bindWaitCmd = Assert.Single(cliSchema.Commands, c => c.Tool == "board_bind_wait_session");
        Assert.Equal("session bind-wait <taskId> [sessionId]", bindWaitCmd.Command);
        Assert.Equal(["taskId"], bindWaitCmd.Parameters.Required);

        string mcpCatalogJson = JsonSerializer.Serialize(McpToolCatalog.BuildToolDefinitions());
        using JsonDocument mcpDoc = JsonDocument.Parse(mcpCatalogJson);
        JsonElement bindWaitTool = mcpDoc.RootElement.EnumerateArray()
            .Single(t => string.Equals(t.GetProperty("name").GetString(), "board_bind_wait_session", StringComparison.Ordinal));
        List<string> mcpRequired = bindWaitTool.GetProperty("inputSchema").GetProperty("required")
            .EnumerateArray()
            .Select(e => e.GetString()!)
            .ToList();
        Assert.Equal(["taskId"], mcpRequired);
    }

    private static async Task<McpToolExecutionResult> ExecuteBindWaitRawAsync(
        BoardMcpToolDispatcher dispatcher,
        object args,
        McpToolCallContext? context = null)
    {
        using JsonDocument doc = JsonDocument.Parse(JsonSerializer.Serialize(args));
        return await dispatcher.ExecuteToolAsync(
            "board_bind_wait_session",
            doc.RootElement,
            context ?? new McpToolCallContext(Channel: ToolInvocationChannel.Cli),
            CancellationToken.None);
    }

    private static async Task<JsonElement> InvokeToolAsync(BoardMcpToolDispatcher dispatcher, string toolName, object args)
    {
        using JsonDocument doc = JsonDocument.Parse(JsonSerializer.Serialize(args));
        McpToolExecutionResult result = await dispatcher.ExecuteToolAsync(
            toolName,
            doc.RootElement,
            new McpToolCallContext(Channel: ToolInvocationChannel.Cli),
            CancellationToken.None);
        Assert.False(result.IsError, result.TextContent);
        return JsonDocument.Parse(result.TextContent).RootElement.Clone();
    }

    private static int CountOccurrences(string haystack, string needle)
    {
        int count = 0;
        int idx = 0;
        while ((idx = haystack.IndexOf(needle, idx, StringComparison.Ordinal)) >= 0)
        {
            count++;
            idx += needle.Length;
        }
        return count;
    }

    private ParentEscalationCoordinator CreateEscalationCoordinator(TestStack s, HarnessAdapterRegistry registry) =>
        new(
            s.Board,
            registry,
            s.CollabHub,
            s.WakeHub,
            NullLogger.Instance,
            s.Messages,
            s.Governance,
            s.Storage,
            vcsProvider: null,
            ledgerService: null,
            workflowRunRepository: s.WorkflowRepo,
            steeringService: s.Steering);

    private static TaskExecutionCoordinator CreateExecutionCoordinator(TestStack s, HarnessAdapterRegistry registry) =>
        new(
            s.Board,
            gitManager: null,
            registry,
            s.WakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            collaborationWaitHub: s.CollabHub,
            mergeWaitHub: s.MergeHub,
            messageService: s.Messages,
            governanceService: s.Governance,
            steeringService: s.Steering);

    private TestStack CreateStack(string caseName)
    {
        string dir = CreateSubDir(caseName);
        string dbPath = Path.Combine(dir, "board.db");
        BoardProjectConfig config = new()
        {
            RepositoryId = $"repo-{caseName}",
            RepositoryName = caseName,
            RepositoryRoot = dir,
            BaseBranch = "main",
            DataDirectory = dir,
            DefaultAdapter = "paseo",
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            AllowAgentSelfExpandScope = false
        };

        BoardChangeNotifier notifier = new();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteWorkflowRunRepository wfRepo = new(taskRepo);
        wfRepo.Initialize();
        SqliteTaskMessageRepository msgRepo = new(dbPath, taskRepo);
        SqliteSteeringNoteRepository steeringRepo = new(dbPath, taskRepo);
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);

        TaskStorageService storage = new(taskRepo, config, notifier);
        TaskMessageService msg = new(taskRepo, msgRepo, notifier);
        TaskSteeringService steering = new(taskRepo, steeringRepo, notifier, config.RepositoryId);
        TaskGovernanceService gov = new(taskRepo, govRepo, config, storage, notifier, msg);
        BoardRuntimeController runtime = new(config, notifier);
        TaskBoardService board = new(
            taskRepo,
            config,
            notifier,
            messageService: msg,
            runtimeController: runtime,
            storageService: storage,
            governanceService: gov);

        CollaborationWaitHub collabHub = new(board, msg, notifier);
        MergeWaitHub mergeHub = new(board, notifier);
        SessionWakeHub wakeHub = new(notifier);
        return new TestStack(config, notifier, taskRepo, board, msg, gov, storage, steering, wfRepo, collabHub, mergeHub, wakeHub);
    }

    private string CreateSubDir(string name)
    {
        string path = Path.Combine(_tempRoot, name);
        Directory.CreateDirectory(path);
        return path;
    }

    private sealed record TestStack(
        BoardProjectConfig Config,
        BoardChangeNotifier Notifier,
        SqliteTaskRepository TaskRepo,
        TaskBoardService Board,
        TaskMessageService Messages,
        TaskGovernanceService Governance,
        TaskStorageService Storage,
        TaskSteeringService Steering,
        SqliteWorkflowRunRepository WorkflowRepo,
        CollaborationWaitHub CollabHub,
        MergeWaitHub MergeHub,
        SessionWakeHub WakeHub);

    private sealed class StubAdapter(
        string name,
        bool supportsResume,
        bool supportsLiveSteering,
        bool supportsAuthoritativeLookup = false) : IHarnessAdapter
    {
        private int _seq;
        private int _lookupCalls;
        public string Name => name;
        public bool IsAvailable { get; set; } = true;
        public string StatusSummary => IsAvailable ? "ready" : "offline";
        public Enum_SessionRunState RunState { get; set; } = Enum_SessionRunState.Idle;
        public int LookupCalls => Volatile.Read(ref _lookupCalls);
        public Func<string, CancellationToken, Task<AdapterSessionStatus>>? StatusHandler { get; set; }
        public HarnessCapabilities Capabilities => new()
        {
            DisplayName = name,
            SupportsSessionResume = supportsResume,
            SupportsLiveSteering = supportsLiveSteering,
            SupportsAuthoritativeSessionLookup = supportsAuthoritativeLookup
        };

        public List<(string SessionId, string Prompt)> SentPrompts { get; } = [];
        public List<(string SessionId, string Prompt)> LiveSteeringPrompts { get; } = [];

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            string id = $"{name}-{Interlocked.Increment(ref _seq)}";
            return Task.FromResult(new AdapterLaunchResult { SessionId = id, SessionTitle = request.SessionTitle, OpenHint = id });
        }

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            SentPrompts.Add((sessionId, prompt));
            return Task.FromResult(true);
        }

        public Task<bool> SendLiveSteeringPromptAsync(string sessionId, string prompt, CancellationToken cancellationToken = default)
        {
            LiveSteeringPrompts.Add((sessionId, prompt));
            return Task.FromResult(true);
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
        {
            Interlocked.Increment(ref _lookupCalls);
            if (StatusHandler is not null)
            {
                return StatusHandler(sessionId, cancellationToken);
            }

            return Task.FromResult(new AdapterSessionStatus { RunState = RunState, OpenHint = sessionId });
        }

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class ColdProbeableAdapter(string name) : IHarnessAdapter, IProbeableHarnessAdapter
    {
        private int _probeCount;
        public string Name => name;
        public bool IsAvailable { get; private set; }
        public string StatusSummary => IsAvailable ? "ready" : "probing";
        public int ProbeCallCount => _probeCount;
        public Dictionary<string, Enum_SessionRunState> StateBySession { get; } = new(StringComparer.OrdinalIgnoreCase);

        public HarnessCapabilities Capabilities => new()
        {
            DisplayName = name,
            SupportsLiveProbe = true,
            SupportsSessionResume = true,
            SupportsLiveSteering = true
        };

        public Task<HarnessProbeResult> ProbeAsync(bool clearOnFailure, CancellationToken cancellationToken)
        {
            Interlocked.Increment(ref _probeCount);
            IsAvailable = true;
            return Task.FromResult(new HarnessProbeResult
            {
                AdapterName = name,
                Connected = true,
                StatusSummary = "ready",
                Message = "ready"
            });
        }

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterLaunchResult { SessionId = "s-1", SessionTitle = request.SessionTitle, OpenHint = "s-1" });

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
        {
            Enum_SessionRunState state = StateBySession.TryGetValue(sessionId, out Enum_SessionRunState s)
                ? s
                : Enum_SessionRunState.NotFound;
            return Task.FromResult(new AdapterSessionStatus { RunState = state, OpenHint = sessionId });
        }

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class BackfillCapableAdapter(string name) : IHarnessAdapter
    {
        private int _waitCalls;
        public string Name => name;
        public bool IsAvailable => true;
        public string StatusSummary => "ready";
        public int WaitBackfillCalls => _waitCalls;
        public AdapterSessionUsage? BackfilledUsage { get; set; }

        public HarnessCapabilities Capabilities => new()
        {
            DisplayName = name,
            SupportsSessionResume = true,
            SupportsLiveSteering = true
        };

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterLaunchResult { SessionId = "s-1", SessionTitle = request.SessionTitle, OpenHint = "s-1" });

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Idle, OpenHint = sessionId });

        public Task<AdapterSessionUsage?> GetSessionUsageAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult<AdapterSessionUsage?>(null);

        public Task<AdapterSessionUsage?> WaitForSessionExitAndUsageAsync(string sessionId, CancellationToken cancellationToken)
        {
            Interlocked.Increment(ref _waitCalls);
            return Task.FromResult(BackfilledUsage);
        }

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class RecordingLogger<T> : ILogger<T>
    {
        public List<(LogLevel Level, string Message, Exception? Exception)> Entries { get; } = [];
        public IDisposable? BeginScope<TState>(TState state) where TState : notnull => null;
        public bool IsEnabled(LogLevel logLevel) => true;
        public void Log<TState>(LogLevel logLevel, EventId eventId, TState state, Exception? exception, Func<TState, Exception?, string> formatter)
        {
            Entries.Add((logLevel, formatter(state, exception), exception));
        }
    }
}
