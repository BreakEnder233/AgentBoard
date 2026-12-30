using System.Text;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Services;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Storage;
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

/// <summary>
/// v0.13.0 Wave 2 (Pkg-W2-1) 单元测试：
/// - BoardProjectConfig / BoardConfigLoader / BoardConfigHotReloader 看门狗与防抖配置默认值、钳位与热重载兼容性；
/// - TaskGovernanceService.HasPendingScopeExpansion 与 RequestExpandScope 孤儿单（ParentTaskId=0）完整事件载荷发射；
/// - ParentEscalationCoordinator.ResolveOrchestratorSession（父单优先 / 孤儿回退 CreatorSessionId / Antigravity 降级 / 常驻主管 >6 轮永不轮换 / 防自唤醒与终态父单保护）；
/// - 事件总线 10s 防抖与 terminal_failure 同组去重、Running 态 SupportsLiveSteering 通道隔离防双启；
/// - ExternalSessionMonitorBackgroundService 四重前置守卫、Parallel 逐分支独立计时、max(idleObservedSince, StartedAtUtc) 基准与 SQLite 两段式重启幂等；
/// - TryWakeWorkerAfterScopeApprovedAsync 扩范围水合后按 Running/Idle 能力自动唤醒与安全降级。
/// </summary>
public sealed class V013OrchestratorWakeBusAndWatchdogTests : IDisposable
{
    private readonly string _tempRoot;

    public V013OrchestratorWakeBusAndWatchdogTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-v013-w2-1-{Guid.NewGuid():N}");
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

    // 行为: 旧 .agentboard.json 零破坏沿用默认阈值（90/180/10），非法值安全钳位，且支持 BoardConfigHotReloader 热重载与指纹更新
    [Fact]
    public void Config_WatchdogAndDebounceDefaults_ClampingAndHotReload_AreBackwardCompatible()
    {
        string legacyRepo = CreateSubDir("cfg-legacy");
        File.WriteAllText(
            Path.Combine(legacyRepo, BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME),
            """
            {
              "baseBranch": "main",
              "defaultAdapter": "paseo"
            }
            """,
            new UTF8Encoding(false));

        BoardProjectConfig legacyCfg = BoardConfigLoader.Load(legacyRepo);
        Assert.Equal(90, legacyCfg.ChildIdleNudgeAfterSeconds);
        Assert.Equal(180, legacyCfg.ChildIdleEscalateAfterSeconds);
        Assert.Equal(10, legacyCfg.OrchestratorEventDebounceSeconds);

        // 非法小值与负值安全钳位
        string clampRepo = CreateSubDir("cfg-clamp");
        File.WriteAllText(
            Path.Combine(clampRepo, BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME),
            """
            {
              "childIdleNudgeAfterSeconds": 10,
              "childIdleEscalateAfterSeconds": 40,
              "orchestratorEventDebounceSeconds": -5
            }
            """,
            new UTF8Encoding(false));

        BoardProjectConfig clamped = BoardConfigLoader.Load(clampRepo);
        Assert.Equal(30, clamped.ChildIdleNudgeAfterSeconds);
        Assert.Equal(60, clamped.ChildIdleEscalateAfterSeconds);
        Assert.Equal(10, clamped.OrchestratorEventDebounceSeconds);

        // 热重载实时刷新并变更配置指纹
        string fpBefore = BoardConfigHotReloader.ComputeVerifyFingerprint(legacyCfg);
        File.WriteAllText(
            Path.Combine(legacyRepo, BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME),
            """
            {
              "baseBranch": "main",
              "defaultAdapter": "paseo",
              "childIdleNudgeAfterSeconds": 120,
              "childIdleEscalateAfterSeconds": 240,
              "orchestratorEventDebounceSeconds": 20
            }
            """,
            new UTF8Encoding(false));

        bool refreshed = BoardConfigHotReloader.TryRefreshMainConfigInPlace(legacyCfg);
        Assert.True(refreshed);
        Assert.Equal(120, legacyCfg.ChildIdleNudgeAfterSeconds);
        Assert.Equal(240, legacyCfg.ChildIdleEscalateAfterSeconds);
        Assert.Equal(20, legacyCfg.OrchestratorEventDebounceSeconds);
        Assert.NotEqual(fpBefore, BoardConfigHotReloader.ComputeVerifyFingerprint(legacyCfg));
    }

    // 行为: ResolveOrchestratorSession 优先父单常驻主管会话，按记录自身适配器严格校验能力；无父单回退 CreatorSessionId，并阻止自唤醒与终态父单唤醒
    [Fact]
    public void ResolveOrchestratorSession_ParentPriority_OrphanCreatorFallback_AndGuards()
    {
        TestHarnessStack s = CreateStack("resolve-orch");

        StubAdapter paseo = new("paseo", supportsResume: true, supportsLiveSteering: true);
        StubAdapter antigravity = new("antigravity", supportsResume: false, supportsLiveSteering: false);
        StubAdapter codex = new("codex", supportsResume: true, supportsLiveSteering: false);
        HarnessAdapterRegistry registry = new([paseo, antigravity, codex]);

        ParentEscalationCoordinator coordinator = CreateEscalationCoordinator(s, registry);

        // 1) 父单登记 OrchestratorBindWait (paseo) -> 命中常驻主管会话
        TaskItem parent1 = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "常驻主管父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "codex",
            PublishImmediately = false
        });
        s.Board.BindWaitingSession(parent1.Id, "paseo-bind-1", "Paseo 主管", adapterName: "paseo");
        TaskItem child1 = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "子单1",
            ParentTaskId = parent1.Id,
            CreatorSessionId = "codex-creator-9",
            CreatorAdapterName = "codex",
            PublishImmediately = true
        });

        OrchestratorSessionResolution? res1 = coordinator.ResolveOrchestratorSession(child1);
        Assert.NotNull(res1);
        Assert.Equal("paseo-bind-1", res1!.SessionId);
        Assert.Equal("paseo", res1.AdapterName);
        Assert.Equal("OrchestratorBindWait", res1.SourceKind);
        Assert.Equal(parent1.Id, res1.ParentTaskId);
        Assert.True(res1.IsPersistentOrchestrator);

        // 2) 父单仅登记 Antigravity SourceDesign（SupportsSessionResume=false, SupportsLiveSteering=false）-> 跳过返回 null
        TaskItem parentAg = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "AG父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "paseo",
            PublishImmediately = false
        });
        s.Board.RegisterSourceSessionForWrapUp(parentAg.Id, "ag-src-1", "AG 源设计", adapterName: "antigravity");
        TaskItem childAg = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "AG子单",
            ParentTaskId = parentAg.Id,
            PublishImmediately = true
        });
        Assert.Null(coordinator.ResolveOrchestratorSession(childAg));

        // 3) 终态父单（Cancelled）永不解析唤醒
        s.Board.CancelTask(parent1.Id, Enum_CancelCascadePolicy.KeepDependentsBlocked, "done");
        Assert.Null(coordinator.ResolveOrchestratorSession(child1));

        // 4) 孤儿单（无父单）回退 CreatorSessionId / CreatorAdapterName
        TaskItem orphan = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "孤儿单",
            AdapterName = "codex",
            CreatorSessionId = "creator-paseo-77",
            CreatorAdapterName = "paseo",
            PublishImmediately = true
        });
        s.Board.TryClaimNextQueuedTask(t => t.Id == orphan.Id);
        s.Board.BindExecutionContext(orphan.Id, "worker-codex-88", orphan.Title, null, null, adapterName: "codex");
        TaskItem orphanRefreshed = s.Board.GetTaskDetail(orphan.Id)!.Task;

        OrchestratorSessionResolution? resOrphan = coordinator.ResolveOrchestratorSession(orphanRefreshed);
        Assert.NotNull(resOrphan);
        Assert.Equal("creator-paseo-77", resOrphan!.SessionId);
        Assert.Equal("paseo", resOrphan.AdapterName);
        Assert.Equal("TaskCreator", resOrphan.SourceKind);
        Assert.Null(resOrphan.ParentTaskId);
        Assert.True(resOrphan.IsPersistentOrchestrator);

        // 5) 防自唤醒守卫：若 CreatorSessionId 与子单当前施工 SessionId 相同，禁止解析为协调者
        TaskItem selfOrphan = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "自引用孤儿单",
            AdapterName = "paseo",
            CreatorSessionId = "same-sess-1",
            CreatorAdapterName = "paseo",
            PublishImmediately = true
        });
        s.Board.TryClaimNextQueuedTask(t => t.Id == selfOrphan.Id);
        s.Board.BindExecutionContext(selfOrphan.Id, "same-sess-1", selfOrphan.Title, null, null, adapterName: "paseo");
        Assert.Null(coordinator.ResolveOrchestratorSession(s.Board.GetTaskDetail(selfOrphan.Id)!.Task));
    }

    // 行为: 常驻主管会话（OrchestratorBindWait 与孤儿 CreatorSessionId）连续 >6 轮唤醒永不触发 MaxArbitrationTurnsPerSession 轮换
    [Fact]
    public async Task PersistentOrchestratorSessions_NeverRotatePastMaxArbitrationTurns()
    {
        TestHarnessStack s = CreateStack("no-rotate");
        s.Config.ArbitrationBurstCooldownSeconds = 0;
        s.Config.OrchestratorEventDebounceSeconds = 0;
        s.Config.MaxArbitrationTurnsPerSession = 6;

        StubAdapter paseo = new("paseo", supportsResume: true, supportsLiveSteering: true);
        ParentEscalationCoordinator coordinator = CreateEscalationCoordinator(s, new HarnessAdapterRegistry([paseo]));

        // A) 父单 OrchestratorBindWait 连续 9 轮 -> 全程复用原会话，零新启仲裁会话
        TaskItem parent = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "常驻父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "paseo",
            PublishImmediately = false
        });
        s.Board.BindWaitingSession(parent.Id, "bind-orch-1", "绑定主管", adapterName: "paseo");
        TaskItem child = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "子单",
            ParentTaskId = parent.Id,
            PublishImmediately = true
        });

        for (int i = 1; i <= 9; i++)
        {
            bool ok = await coordinator.TryWakeParentDesignerAsync(new ParentEscalationEvent
            {
                ParentTaskId = parent.Id,
                ChildTaskId = child.Id,
                ChildTaskTitle = child.Title,
                EscalationKind = "CHILD_WAITING_APPROVAL",
                Summary = $"第 {i} 轮审批",
                ApprovalMode = "orchestrator_or_human",
                RunId = $"wft-{i}"
            }, CancellationToken.None);
            Assert.True(ok);
        }

        Assert.Empty(paseo.LaunchedRequests);
        Assert.Equal(9, paseo.SentPrompts.Count(p => p.SessionId == "bind-orch-1"));

        // B) 孤儿单 CreatorSessionId 连续 8 轮 -> 全程复用发起会话
        TaskItem orphan = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "孤儿单",
            AdapterName = "paseo",
            CreatorSessionId = "creator-orch-2",
            CreatorAdapterName = "paseo",
            PublishImmediately = true
        });

        for (int i = 1; i <= 8; i++)
        {
            bool ok = await coordinator.TryWakeParentDesignerAsync(new ParentEscalationEvent
            {
                ParentTaskId = 0,
                ChildTaskId = orphan.Id,
                ChildTaskTitle = orphan.Title,
                EscalationKind = "CHILD_TOOL_FAULT_HANDOFF",
                Summary = $"工具故障 #{i}",
                FaultKind = "tool_script",
                RunId = $"wft-orphan-{i}"
            }, CancellationToken.None);
            Assert.True(ok);
        }

        Assert.Empty(paseo.LaunchedRequests);
        Assert.Equal(8, paseo.SentPrompts.Count(p => p.SessionId == "creator-orch-2"));
    }

    // 行为: 10s 防抖去重使 CHILD_ESCALATED + CHILD_FAILED 同属 terminal_failure 仅唤醒 1 次；孤儿 RequestExpandScope 发射完整事件载荷且 HasPendingScopeExpansion 精确反映状态
    [Fact]
    public async Task EventBus_Debounce10s_TerminalFailureDedupe_AndOrphanRequestExpandScopePayload()
    {
        TestHarnessStack s = CreateStack("debounce-orphan");
        s.Config.ArbitrationBurstCooldownSeconds = 0;
        s.Config.OrchestratorEventDebounceSeconds = 10;

        DateTimeOffset fakeNow = new(2026, 6, 1, 12, 0, 0, TimeSpan.Zero);
        StubAdapter paseo = new("paseo", supportsResume: true, supportsLiveSteering: true);
        ParentEscalationCoordinator coordinator = CreateEscalationCoordinator(s, new HarnessAdapterRegistry([paseo]));
        coordinator.UtcNowProvider = () => fakeNow;

        TaskItem orphan = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "孤儿扩范围与失败去重",
            AdapterName = "paseo",
            CreatorSessionId = "creator-session-10s",
            CreatorAdapterName = "paseo",
            AllowedScopes = ["Src/A.cs"],
            PublishImmediately = true
        });

        // 1) CHILD_ESCALATED 后 2s 紧接 CHILD_FAILED（同 RunId，均归 terminal_failure 组）-> 仅发 1 次
        bool firstFail = await coordinator.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = 0,
            ChildTaskId = orphan.Id,
            ChildTaskTitle = orphan.Title,
            EscalationKind = "CHILD_ESCALATED",
            Summary = "步骤失败升级",
            RunId = "wft-dup-1",
            StepId = "implement"
        }, CancellationToken.None);
        Assert.True(firstFail);
        Assert.Single(paseo.SentPrompts);
        Assert.True(Encoding.UTF8.GetByteCount(paseo.SentPrompts[0].Prompt) <= ParentEscalationCoordinator.MAX_EVENT_WAKE_PROMPT_BYTES);

        fakeNow = fakeNow.AddSeconds(2);
        bool secondFail = await coordinator.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = 0,
            ChildTaskId = orphan.Id,
            ChildTaskTitle = orphan.Title,
            EscalationKind = "CHILD_FAILED",
            Summary = "工单标记失败",
            RunId = "wft-dup-1"
        }, CancellationToken.None);
        Assert.False(secondFail);
        Assert.Single(paseo.SentPrompts);

        // 超过 10s 窗口后再次到达可重新通过
        fakeNow = fakeNow.AddSeconds(11);
        bool afterWindow = await coordinator.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = 0,
            ChildTaskId = orphan.Id,
            ChildTaskTitle = orphan.Title,
            EscalationKind = "CHILD_FAILED",
            Summary = "超时后新失败",
            RunId = "wft-dup-1"
        }, CancellationToken.None);
        Assert.True(afterWindow);
        Assert.Equal(2, paseo.SentPrompts.Count);

        // 2) 孤儿单调用 RequestExpandScope -> HasPendingScopeExpansion=true，且 ParentEscalationRaised 携带完整 AddedPaths/PendingScopeRevisionId/Reason/EventGroup/CorrelationId 且 ParentTaskId=0
        Assert.False(s.Governance.HasPendingScopeExpansion(orphan.Id));
        List<ParentEscalationEvent> emitted = [];
        s.Governance.ParentEscalationRaised += emitted.Add;

        var (pendingRev, autoApproved, _) = s.Governance.RequestExpandScope(
            orphan.Id,
            ["Src/B.cs", "Src/C.cs"],
            "需要补充两个协作文件");
        Assert.False(autoApproved);
        Assert.True(s.Governance.HasPendingScopeExpansion(orphan.Id));

        ParentEscalationEvent scopeEvt = Assert.Single(emitted);
        Assert.Equal(0, scopeEvt.ParentTaskId);
        Assert.False(scopeEvt.HasParentTask);
        Assert.Equal(orphan.Id, scopeEvt.ChildTaskId);
        Assert.Equal(pendingRev.Id, scopeEvt.PendingScopeRevisionId);
        Assert.Equal(["Src/B.cs", "Src/C.cs"], scopeEvt.AddedPaths);
        Assert.Equal(["Src/B.cs", "Src/C.cs"], scopeEvt.RequestedPaths);
        Assert.Equal("需要补充两个协作文件", scopeEvt.Reason);
        Assert.Equal("scope_expand", scopeEvt.EventGroup);
        Assert.Equal($"scope-rev:{pendingRev.Id}", scopeEvt.CorrelationId);

        // 投递给协调者总线能直接唤醒孤儿单的 CreatorSessionId
        bool wokeCreator = await coordinator.TryWakeParentDesignerAsync(scopeEvt, CancellationToken.None);
        Assert.True(wokeCreator);
        Assert.Equal(3, paseo.SentPrompts.Count);
        Assert.Contains("Src/B.cs", paseo.SentPrompts[^1].Prompt, StringComparison.Ordinal);

        // 批准后 HasPendingScopeExpansion 恢复 false
        s.Governance.ApproveExpandScope(
            orphan.Id,
            pendingRevisionId: pendingRev.Id,
            approvalText: "允许",
            approvedBy: "user",
            approvalSource: "user:ui");
        Assert.False(s.Governance.HasPendingScopeExpansion(orphan.Id));
    }

    // 行为: Running 态仅 SupportsLiveSteering 调 SendLiveSteeringPromptAsync；仅 SupportsSessionResume（Codex/Claude）绝不双启，转延后补投；Antigravity 安全降级记 SystemNotice
    [Fact]
    public async Task RunningDelivery_UsesLiveSteeringWhenSupported_BlocksDoubleSpawnForResumeOnly_AndDegradesAntigravity()
    {
        TestHarnessStack s = CreateStack("running-delivery");
        s.Config.ArbitrationBurstCooldownSeconds = 0;
        s.Config.OrchestratorEventDebounceSeconds = 0;

        StubAdapter paseo = new("paseo", supportsResume: true, supportsLiveSteering: true)
        {
            RunState = Enum_SessionRunState.Running
        };
        StubAdapter codex = new("codex", supportsResume: true, supportsLiveSteering: false)
        {
            RunState = Enum_SessionRunState.Running
        };
        StubAdapter antigravity = new("antigravity", supportsResume: false, supportsLiveSteering: false)
        {
            RunState = Enum_SessionRunState.Idle
        };
        HarnessAdapterRegistry registry = new([paseo, codex, antigravity]);
        ParentEscalationCoordinator coordinator = CreateEscalationCoordinator(s, registry);
        coordinator.DeferredWakePollDelay = TimeSpan.FromMilliseconds(25);
        coordinator.MaxDeferredWakeAttempts = 10;

        // 1) Paseo Running 态 -> 精准走 SendLiveSteeringPromptAsync，不调 SendPromptToSessionAsync
        TaskItem paseoOrphan = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "Paseo热插话单",
            AdapterName = "paseo",
            CreatorSessionId = "paseo-live-1",
            CreatorAdapterName = "paseo",
            PublishImmediately = true
        });
        bool liveOk = await coordinator.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = 0,
            ChildTaskId = paseoOrphan.Id,
            ChildTaskTitle = paseoOrphan.Title,
            EscalationKind = "CHILD_TOOL_FAULT_HANDOFF",
            Summary = "测试脚本故障"
        }, CancellationToken.None);
        Assert.True(liveOk);
        Assert.Single(paseo.LiveSteeringPrompts);
        Assert.Equal("paseo-live-1", paseo.LiveSteeringPrompts[0].SessionId);
        Assert.Empty(paseo.SentPrompts);

        // 2) Codex Running 态（SupportsLiveSteering=false, SupportsSessionResume=true）-> 绝不调 SendPromptToSessionAsync 并发双启，登记延后补投并在转 Idle 后成功送达
        TaskCompletionSource<string> codexDeliveredTcs = new(TaskCreationOptions.RunContinuationsAsynchronously);
        codex.OnSendPrompt = (sid, _) => codexDeliveredTcs.TrySetResult(sid);

        TaskItem codexOrphan = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "Codex防双启单",
            AdapterName = "codex",
            CreatorSessionId = "codex-running-1",
            CreatorAdapterName = "codex",
            PublishImmediately = true
        });
        bool codexFirst = await coordinator.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = 0,
            ChildTaskId = codexOrphan.Id,
            ChildTaskTitle = codexOrphan.Title,
            EscalationKind = "CHILD_SESSION_IDLE_STALL",
            Summary = "子会话停滞"
        }, CancellationToken.None);
        Assert.False(codexFirst);
        Assert.Empty(codex.SentPrompts);
        Assert.Empty(codex.LiveSteeringPrompts);
        Assert.Contains(
            s.Board.GetTaskDetail(codexOrphan.Id)!.Events,
            e => e.Kind == Enum_EventKind.SystemNotice &&
                 (e.Detail?.Contains("OrchestratorWakeDeferred", StringComparison.Ordinal) ?? false));

        // Codex 转 Idle 后，延后调度自动通过 SendPromptToSessionAsync 补投成功
        codex.RunState = Enum_SessionRunState.Idle;
        string deliveredSid = await codexDeliveredTcs.Task.WaitAsync(TimeSpan.FromSeconds(5));
        Assert.Equal("codex-running-1", deliveredSid);
        Assert.Single(codex.SentPrompts);

        // 3) Antigravity（不支持 resume 也不支持 live steering）孤儿单 -> 安全降级记 SystemNotice，零异常
        TaskItem agOrphan = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "AG降级单",
            AdapterName = "antigravity",
            CreatorSessionId = "ag-creator-1",
            CreatorAdapterName = "antigravity",
            PublishImmediately = true
        });
        bool agResult = await coordinator.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = 0,
            ChildTaskId = agOrphan.Id,
            ChildTaskTitle = agOrphan.Title,
            EscalationKind = "CHILD_FAILED",
            Summary = "执行失败"
        }, CancellationToken.None);
        Assert.False(agResult);
        Assert.Empty(antigravity.SentPrompts);
        Assert.Empty(antigravity.LiveSteeringPrompts);
        Assert.Contains(
            s.Board.GetTaskDetail(agOrphan.Id)!.Events,
            e => e.Kind == Enum_EventKind.SystemNotice &&
                 (e.Detail?.Contains("OrchestratorWakeDegraded", StringComparison.Ordinal) ?? false) &&
                 (e.Detail?.Contains("AdapterNoResume", StringComparison.Ordinal) ?? false));
    }

    // 行为: 空闲看门狗严格执行四重前置守卫（Status==Running / !IsServerSideStepActive / !ResolveLocalWaitingKind / !HasPendingScopeExpansion），任一不满足均不轻推不升级
    [Fact]
    public async Task Watchdog_EnforcesFourPreconditions_BeforeNudgingOrEscalating()
    {
        TestHarnessStack s = CreateStack("watchdog-guards");
        s.Config.ChildIdleNudgeAfterSeconds = 90;
        s.Config.ChildIdleEscalateAfterSeconds = 180;

        StubAdapter paseo = new("paseo", supportsResume: true, supportsLiveSteering: true)
        {
            RunState = Enum_SessionRunState.Idle
        };
        HarnessAdapterRegistry registry = new([paseo]);
        ParentEscalationCoordinator escalation = CreateEscalationCoordinator(s, registry);
        TestExecutionQueueService testQueue = CreateTestQueue(s);
        using TaskExecutionCoordinator execCoord = CreateExecutionCoordinator(s, registry, testQueue);
        ExternalSessionMonitorBackgroundService monitor = new(
            s.Board,
            execCoord,
            s.CollabHub,
            s.MergeHub,
            testQueue,
            NullLogger<ExternalSessionMonitorBackgroundService>.Instance,
            wakeHub: s.WakeHub,
            governanceService: s.Governance,
            escalationCoordinator: escalation,
            workflowRunRepository: s.WorkflowRepo,
            adapterRegistry: registry);

        DateTimeOffset t0 = new(2026, 6, 1, 10, 0, 0, TimeSpan.Zero);

        // 构造 Running 工单 + 活跃工作流步骤
        TaskItem task = CreateRunningTaskWithWorkflowStep(
            s,
            "看门狗守卫工单",
            creatorSessionId: "orch-paseo-1",
            workerSessionId: "worker-guard-1",
            runId: "wft-guard-1",
            execId: "exec-guard-1",
            stepStartedAtUtc: t0);

        // 守卫 2：IsServerSideStepActive == true -> 抑制
        FakeWorkflowProbe probe = new() { ServerSideActive = true };
        s.Board.AttachWorkflowRuntimeStateProbe(probe);
        await monitor.PollManagedSessionHealthAsync(t0);
        await monitor.PollManagedSessionHealthAsync(t0.AddSeconds(200));
        Assert.Empty(paseo.SentPrompts);
        Assert.Null(s.WorkflowRepo.GetStepExecution("exec-guard-1")!.IdleNudgedAtUtc);
        probe.ServerSideActive = false;

        // 守卫 3：ResolveLocalWaitingKind.HasValue（SessionWakeHub 活跃 waiter）-> 抑制
        using CancellationTokenSource waitCts = new();
        Task<SessionWakeSignal> waitTask = s.WakeHub.WaitForDispatchAsync(task.Id, waitCts.Token);
        await monitor.PollManagedSessionHealthAsync(t0.AddSeconds(220));
        await monitor.PollManagedSessionHealthAsync(t0.AddSeconds(450));
        Assert.Empty(paseo.SentPrompts);
        Assert.Null(s.WorkflowRepo.GetStepExecution("exec-guard-1")!.IdleNudgedAtUtc);
        waitCts.Cancel();
        await Assert.ThrowsAnyAsync<OperationCanceledException>(() => waitTask);

        // 守卫 4：HasPendingScopeExpansion == true -> 抑制
        var (pendingRev, _, _) = s.Governance.RequestExpandScope(task.Id, ["Src/Extra.cs"], "等待审批");
        Assert.True(s.Governance.HasPendingScopeExpansion(task.Id));
        await monitor.PollManagedSessionHealthAsync(t0.AddSeconds(500));
        await monitor.PollManagedSessionHealthAsync(t0.AddSeconds(720));
        Assert.Empty(paseo.SentPrompts);
        Assert.Null(s.WorkflowRepo.GetStepExecution("exec-guard-1")!.IdleNudgedAtUtc);

        s.Governance.ApproveExpandScope(task.Id, pendingRev.Id, approvalText: "批准", approvedBy: "user", approvalSource: "user:ui");
        Assert.False(s.Governance.HasPendingScopeExpansion(task.Id));

        // 守卫 1：task.Status != Running（Waiting）-> 抑制
        s.Board.BeginWaitingForTasks(task.Id, [], Enum_WaitMode.All, 600, "waiting");
        await monitor.PollManagedSessionHealthAsync(t0.AddSeconds(800));
        await monitor.PollManagedSessionHealthAsync(t0.AddSeconds(1050));
        Assert.Empty(paseo.SentPrompts);
        Assert.Null(s.WorkflowRepo.GetStepExecution("exec-guard-1")!.IdleNudgedAtUtc);
    }

    // 行为: 两段式持久化空闲看门狗遵守 max(idleObservedSince, StartedAtUtc)、90s 轻推一次、180s 升级协调者一次，且服务重启后幂等不风暴
    [Fact]
    public async Task Watchdog_TwoStagePersistentNudgeAndEscalate_SurvivesRestartWithoutStorm()
    {
        TestHarnessStack s = CreateStack("watchdog-two-stage");
        s.Config.ChildIdleNudgeAfterSeconds = 90;
        s.Config.ChildIdleEscalateAfterSeconds = 180;
        s.Config.OrchestratorEventDebounceSeconds = 0;

        StubAdapter paseo = new("paseo", supportsResume: true, supportsLiveSteering: true)
        {
            RunState = Enum_SessionRunState.Idle
        };
        HarnessAdapterRegistry registry = new([paseo]);
        ParentEscalationCoordinator escalation = CreateEscalationCoordinator(s, registry);
        TestExecutionQueueService testQueue = CreateTestQueue(s);
        using TaskExecutionCoordinator execCoord = CreateExecutionCoordinator(s, registry, testQueue);

        ExternalSessionMonitorBackgroundService CreateMonitor() => new(
            s.Board,
            execCoord,
            s.CollabHub,
            s.MergeHub,
            testQueue,
            NullLogger<ExternalSessionMonitorBackgroundService>.Instance,
            wakeHub: s.WakeHub,
            governanceService: s.Governance,
            escalationCoordinator: escalation,
            workflowRunRepository: s.WorkflowRepo,
            adapterRegistry: registry);

        DateTimeOffset t0 = new(2026, 6, 1, 14, 0, 0, TimeSpan.Zero);
        // stepExec.StartedAtUtc 故意比首次观测晚 40s，验证基准取 max(idleObservedSince, StartedAtUtc)
        DateTimeOffset stepStart = t0.AddSeconds(40);
        CreateRunningTaskWithWorkflowStep(
            s,
            "两段看门狗子单",
            creatorSessionId: "orch-watchdog-1",
            workerSessionId: "worker-stall-1",
            runId: "wft-stall-1",
            execId: "exec-stall-1",
            stepStartedAtUtc: stepStart);

        ExternalSessionMonitorBackgroundService monitor1 = CreateMonitor();

        // t0: 记录首次空闲观测
        await monitor1.PollManagedSessionHealthAsync(t0);
        // t0 + 100s: 距 t0 已 100s，但距 StartedAtUtc (t0+40s) 仅 60s < 90s -> 不得提前轻推！
        await monitor1.PollManagedSessionHealthAsync(t0.AddSeconds(100));
        Assert.Empty(paseo.SentPrompts);
        Assert.Null(s.WorkflowRepo.GetStepExecution("exec-stall-1")!.IdleNudgedAtUtc);

        // stepStart + 95s (t0 + 135s): 触发阶段 1 轻推并原子落库 IdleNudgedAtUtc
        DateTimeOffset nudgeTime = stepStart.AddSeconds(95);
        await monitor1.PollManagedSessionHealthAsync(nudgeTime);
        Assert.Single(paseo.SentPrompts);
        Assert.Equal("worker-stall-1", paseo.SentPrompts[0].SessionId);
        Assert.Contains("wf advance wft-stall-1", paseo.SentPrompts[0].Prompt, StringComparison.Ordinal);
        Assert.Contains("tok-exec-stall-1", paseo.SentPrompts[0].Prompt, StringComparison.Ordinal);

        WorkflowStepExecutionRecord afterNudge = s.WorkflowRepo.GetStepExecution("exec-stall-1")!;
        Assert.NotNull(afterNudge.IdleNudgedAtUtc);
        Assert.Null(afterNudge.IdleEscalatedAtUtc);

        // 模拟服务端重启：重建 monitor2，在 nudgeTime + 20s 轮询 -> 绝不重复轻推，也不提前升级
        ExternalSessionMonitorBackgroundService monitor2 = CreateMonitor();
        await monitor2.PollManagedSessionHealthAsync(nudgeTime.AddSeconds(20));
        Assert.Single(paseo.SentPrompts);
        Assert.Null(s.WorkflowRepo.GetStepExecution("exec-stall-1")!.IdleEscalatedAtUtc);

        // nudgeTime + 95s (> 90s 轻推后宽限窗): 触发阶段 2 升级，落库 IdleEscalatedAtUtc 并唤醒协调者
        DateTimeOffset escalateTime = nudgeTime.AddSeconds(95);
        await monitor2.PollManagedSessionHealthAsync(escalateTime);
        Assert.Equal(2, paseo.SentPrompts.Count);
        Assert.Equal("orch-watchdog-1", paseo.SentPrompts[1].SessionId);
        Assert.Contains("CHILD_SESSION_IDLE_STALL", paseo.SentPrompts[1].Prompt, StringComparison.Ordinal);

        WorkflowStepExecutionRecord afterEscalate = s.WorkflowRepo.GetStepExecution("exec-stall-1")!;
        Assert.NotNull(afterEscalate.IdleEscalatedAtUtc);

        // 再次模拟重启：重建 monitor3，在 +200s 轮询 -> 彻底幂等，零风暴！
        ExternalSessionMonitorBackgroundService monitor3 = CreateMonitor();
        await monitor3.PollManagedSessionHealthAsync(escalateTime.AddSeconds(200));
        Assert.Equal(2, paseo.SentPrompts.Count);
    }

    // 行为: Parallel 步骤按 ActiveParallelBranches.Where(b => !b.IsTerminal) 逐分支 (taskId, branch.ExecutionId) 独立计时与落库
    [Fact]
    public async Task Watchdog_ParallelBranches_TrackedAndPersistedIndependently()
    {
        TestHarnessStack s = CreateStack("watchdog-parallel");
        s.Config.ChildIdleNudgeAfterSeconds = 90;
        s.Config.ChildIdleEscalateAfterSeconds = 180;
        s.Config.OrchestratorEventDebounceSeconds = 0;

        StubAdapter paseo = new("paseo", supportsResume: true, supportsLiveSteering: true)
        {
            OnGetStatus = sid => sid switch
            {
                "branch-active-sess" => Enum_SessionRunState.Running,
                "branch-stalled-sess" => Enum_SessionRunState.Idle,
                _ => Enum_SessionRunState.Idle
            }
        };
        HarnessAdapterRegistry registry = new([paseo]);
        ParentEscalationCoordinator escalation = CreateEscalationCoordinator(s, registry);
        TestExecutionQueueService testQueue = CreateTestQueue(s);
        using TaskExecutionCoordinator execCoord = CreateExecutionCoordinator(s, registry, testQueue);
        ExternalSessionMonitorBackgroundService monitor = new(
            s.Board,
            execCoord,
            s.CollabHub,
            s.MergeHub,
            testQueue,
            NullLogger<ExternalSessionMonitorBackgroundService>.Instance,
            wakeHub: s.WakeHub,
            governanceService: s.Governance,
            escalationCoordinator: escalation,
            workflowRunRepository: s.WorkflowRepo,
            adapterRegistry: registry);

        DateTimeOffset t0 = new(2026, 6, 1, 16, 0, 0, TimeSpan.Zero);
        TaskItem task = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = "并行看门狗工单",
            AdapterName = "paseo",
            CreatorSessionId = "orch-parallel-1",
            CreatorAdapterName = "paseo",
            PublishImmediately = true
        });
        s.Board.TryClaimNextQueuedTask(t => t.Id == task.Id);
        s.Board.BindExecutionContext(task.Id, "branch-active-sess", task.Title, null, null, adapterName: "paseo");

        WorkflowRunRecord run = new()
        {
            RunId = "wft-par-1",
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = task.Id,
            RepoId = s.Config.RepositoryId,
            WorkflowId = "builtin:parallel-review",
            WorkflowName = "parallel-review",
            WorkflowSourceSha256 = "sha-par",
            CompiledGraphJson = "{}",
            Status = WorkflowRunStatus.Running,
            CurrentStepId = "parallel_review",
            CurrentExecutionId = "exec-par-parent",
            AdapterName = "paseo",
            ActiveParallelBranches =
            [
                new WorkflowActiveParallelBranch
                {
                    BranchId = "review_a",
                    CompiledBranchId = "parallel_review.review_a",
                    ExecutionId = "exec-br-a",
                    StepToken = "tok-br-a",
                    Status = WorkflowStepExecutionStatus.Running,
                    SessionId = "branch-active-sess",
                    AdapterName = "paseo",
                    StartedAtUtc = t0
                },
                new WorkflowActiveParallelBranch
                {
                    BranchId = "review_b",
                    CompiledBranchId = "parallel_review.review_b",
                    ExecutionId = "exec-br-b",
                    StepToken = "tok-br-b",
                    Status = WorkflowStepExecutionStatus.Running,
                    SessionId = "branch-stalled-sess",
                    AdapterName = "paseo",
                    StartedAtUtc = t0
                },
                new WorkflowActiveParallelBranch
                {
                    BranchId = "review_done",
                    CompiledBranchId = "parallel_review.review_done",
                    ExecutionId = "exec-br-done",
                    StepToken = "tok-br-done",
                    Status = WorkflowStepExecutionStatus.Completed,
                    SessionId = "branch-done-sess",
                    AdapterName = "paseo",
                    StartedAtUtc = t0,
                    EndedAtUtc = t0.AddSeconds(10)
                }
            ],
            CreatedAtUtc = t0,
            UpdatedAtUtc = t0
        };
        s.WorkflowRepo.InsertRun(run);
        s.WorkflowRepo.InsertStepExecution(new WorkflowStepExecutionRecord
        {
            ExecutionId = "exec-br-a",
            RunId = run.RunId,
            Sequence = 1,
            StepId = "review_a",
            StepKind = WorkflowStepKind.Agent,
            ParallelBranchId = "review_a",
            StepToken = "tok-br-a",
            Status = WorkflowStepExecutionStatus.Running,
            SessionId = "branch-active-sess",
            AdapterName = "paseo",
            StartedAtUtc = t0
        });
        s.WorkflowRepo.InsertStepExecution(new WorkflowStepExecutionRecord
        {
            ExecutionId = "exec-br-b",
            RunId = run.RunId,
            Sequence = 2,
            StepId = "review_b",
            StepKind = WorkflowStepKind.Agent,
            ParallelBranchId = "review_b",
            StepToken = "tok-br-b",
            Status = WorkflowStepExecutionStatus.Running,
            SessionId = "branch-stalled-sess",
            AdapterName = "paseo",
            StartedAtUtc = t0
        });
        s.WorkflowRepo.InsertStepExecution(new WorkflowStepExecutionRecord
        {
            ExecutionId = "exec-br-done",
            RunId = run.RunId,
            Sequence = 3,
            StepId = "review_done",
            StepKind = WorkflowStepKind.Agent,
            ParallelBranchId = "review_done",
            StepToken = "tok-br-done",
            Status = WorkflowStepExecutionStatus.Completed,
            SessionId = "branch-done-sess",
            AdapterName = "paseo",
            StartedAtUtc = t0,
            EndedAtUtc = t0.AddSeconds(10)
        });

        await monitor.PollManagedSessionHealthAsync(t0);
        await monitor.PollManagedSessionHealthAsync(t0.AddSeconds(95));

        // 仅 branch-stalled-sess 被轻推，Running 的 branch-active-sess 与已终结的 branch-done-sess 均不受影响
        Assert.Single(paseo.SentPrompts);
        Assert.Equal("branch-stalled-sess", paseo.SentPrompts[0].SessionId);
        Assert.Contains("tok-br-b", paseo.SentPrompts[0].Prompt, StringComparison.Ordinal);
        Assert.Null(s.WorkflowRepo.GetStepExecution("exec-br-a")!.IdleNudgedAtUtc);
        Assert.NotNull(s.WorkflowRepo.GetStepExecution("exec-br-b")!.IdleNudgedAtUtc);
        Assert.Null(s.WorkflowRepo.GetStepExecution("exec-br-done")!.IdleNudgedAtUtc);

        // 再过 95s -> 仅 branch-stalled-sess 升级唤醒协调者
        await monitor.PollManagedSessionHealthAsync(t0.AddSeconds(190));
        Assert.Equal(2, paseo.SentPrompts.Count);
        Assert.Equal("orch-parallel-1", paseo.SentPrompts[1].SessionId);
        Assert.Contains("review_b", paseo.SentPrompts[1].Prompt, StringComparison.Ordinal);
        Assert.NotNull(s.WorkflowRepo.GetStepExecution("exec-br-b")!.IdleEscalatedAtUtc);
        Assert.Null(s.WorkflowRepo.GetStepExecution("exec-br-a")!.IdleEscalatedAtUtc);
    }

    // 行为: approve-expand 水合后 TryWakeWorkerAfterScopeApprovedAsync 按 Running(SupportsLiveSteering) 与 Idle(SupportsSessionResume) 精准唤醒，不支持时安全降级为 SteeringNote + SystemNotice
    [Fact]
    public async Task ApproveExpand_TryWakeWorkerAfterScopeApproved_RespectsCapabilitiesAndDegradesSafely()
    {
        TestHarnessStack s = CreateStack("scope-approved-wake");

        StubAdapter paseo = new("paseo", supportsResume: true, supportsLiveSteering: true);
        StubAdapter codex = new("codex", supportsResume: true, supportsLiveSteering: false);
        StubAdapter antigravity = new("antigravity", supportsResume: false, supportsLiveSteering: false);
        HarnessAdapterRegistry registry = new([paseo, codex, antigravity]);
        ParentEscalationCoordinator coordinator = CreateEscalationCoordinator(s, registry);

        // 1) Idle + SupportsSessionResume (codex) -> 走 SendPromptToSessionAsync，消息 <= 260B
        codex.RunState = Enum_SessionRunState.Idle;
        TaskItem idleTask = s.Board.CreateTask(new CreateTaskRequest { Title = "空闲施工单", AdapterName = "codex", PublishImmediately = true });
        s.Board.TryClaimNextQueuedTask(t => t.Id == idleTask.Id);
        s.Board.BindExecutionContext(idleTask.Id, "codex-worker-idle", idleTask.Title, null, null, adapterName: "codex");

        bool wokeIdle = await coordinator.TryWakeWorkerAfterScopeApprovedAsync(idleTask.Id, ["Src/NewA.cs", "Src/NewB.cs"], scopeRevision: 2, CancellationToken.None);
        Assert.True(wokeIdle);
        Assert.Single(codex.SentPrompts);
        Assert.Equal("codex-worker-idle", codex.SentPrompts[0].SessionId);
        Assert.True(Encoding.UTF8.GetByteCount(codex.SentPrompts[0].Prompt) <= ParentEscalationCoordinator.MAX_SCOPE_APPROVED_WORKER_WAKE_BYTES);

        // 2) Running + SupportsLiveSteering (paseo) -> 走 SendLiveSteeringPromptAsync，不调 SendPromptToSessionAsync
        paseo.RunState = Enum_SessionRunState.Running;
        TaskItem runningPaseo = s.Board.CreateTask(new CreateTaskRequest { Title = "运行中Paseo施工单", AdapterName = "paseo", PublishImmediately = true });
        s.Board.TryClaimNextQueuedTask(t => t.Id == runningPaseo.Id);
        s.Board.BindExecutionContext(runningPaseo.Id, "paseo-worker-live", runningPaseo.Title, null, null, adapterName: "paseo");

        bool wokeLive = await coordinator.TryWakeWorkerAfterScopeApprovedAsync(runningPaseo.Id, ["Src/Live.cs"], scopeRevision: 3, CancellationToken.None);
        Assert.True(wokeLive);
        Assert.Single(paseo.LiveSteeringPrompts);
        Assert.Equal("paseo-worker-live", paseo.LiveSteeringPrompts[0].SessionId);
        Assert.Empty(paseo.SentPrompts);

        // 3) Running + 仅 SupportsSessionResume (codex) -> 绝不并发双启，安全降级写入 SteeringNote + SystemNotice
        codex.RunState = Enum_SessionRunState.Running;
        TaskItem runningCodex = s.Board.CreateTask(new CreateTaskRequest { Title = "运行中Codex施工单", AdapterName = "codex", PublishImmediately = true });
        s.Board.TryClaimNextQueuedTask(t => t.Id == runningCodex.Id);
        s.Board.BindExecutionContext(runningCodex.Id, "codex-worker-run", runningCodex.Title, null, null, adapterName: "codex");

        bool degradedCodex = await coordinator.TryWakeWorkerAfterScopeApprovedAsync(runningCodex.Id, ["Src/Safe.cs"], scopeRevision: 4, CancellationToken.None);
        Assert.False(degradedCodex);
        Assert.Single(codex.SentPrompts); // 仍只有场景 1 的那 1 次，未对 Running 并发调 SendPrompt
        Assert.Single(s.Steering.GetNotes(runningCodex.Id, pendingOnly: true));
        Assert.Contains(
            s.Board.GetTaskDetail(runningCodex.Id)!.Events,
            e => e.Kind == Enum_EventKind.SystemNotice &&
                 (e.Detail?.Contains("RunningNoLiveSteering", StringComparison.Ordinal) ?? false));

        // 4) Antigravity（不支持 resume 也不支持 live steering）-> 安全降级写入 SteeringNote + SystemNotice
        antigravity.RunState = Enum_SessionRunState.Idle;
        TaskItem agTask = s.Board.CreateTask(new CreateTaskRequest { Title = "AG施工单", AdapterName = "antigravity", PublishImmediately = true });
        s.Board.TryClaimNextQueuedTask(t => t.Id == agTask.Id);
        s.Board.BindExecutionContext(agTask.Id, "ag-worker-1", agTask.Title, null, null, adapterName: "antigravity");

        bool degradedAg = await coordinator.TryWakeWorkerAfterScopeApprovedAsync(agTask.Id, ["Src/Ag.cs"], scopeRevision: 5, CancellationToken.None);
        Assert.False(degradedAg);
        Assert.Empty(antigravity.SentPrompts);
        Assert.Single(s.Steering.GetNotes(agTask.Id, pendingOnly: true));
        Assert.Contains(
            s.Board.GetTaskDetail(agTask.Id)!.Events,
            e => e.Kind == Enum_EventKind.SystemNotice &&
                 (e.Detail?.Contains("ScopeApprovedWakeDegraded", StringComparison.Ordinal) ?? false) &&
                 (e.Detail?.Contains("AdapterNoResume", StringComparison.Ordinal) ?? false));
    }

    private TaskItem CreateRunningTaskWithWorkflowStep(
        TestHarnessStack s,
        string title,
        string creatorSessionId,
        string workerSessionId,
        string runId,
        string execId,
        DateTimeOffset stepStartedAtUtc)
    {
        TaskItem task = s.Board.CreateTask(new CreateTaskRequest
        {
            Title = title,
            AdapterName = "paseo",
            CreatorSessionId = creatorSessionId,
            CreatorAdapterName = "paseo",
            AllowedScopes = ["Src/A.cs"],
            PublishImmediately = true
        });
        s.Board.TryClaimNextQueuedTask(t => t.Id == task.Id);
        s.Board.BindExecutionContext(task.Id, workerSessionId, task.Title, null, null, adapterName: "paseo");

        WorkflowRunRecord run = new()
        {
            RunId = runId,
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = task.Id,
            RepoId = s.Config.RepositoryId,
            WorkflowId = "builtin:direct-feature",
            WorkflowName = "direct-feature",
            WorkflowSourceSha256 = "sha-test",
            CompiledGraphJson = "{}",
            Status = WorkflowRunStatus.Running,
            CurrentStepId = "implement",
            CurrentExecutionId = execId,
            CurrentStepToken = $"tok-{execId}",
            SessionId = workerSessionId,
            AdapterName = "paseo",
            CreatedAtUtc = stepStartedAtUtc,
            UpdatedAtUtc = stepStartedAtUtc
        };
        s.WorkflowRepo.InsertRun(run);
        s.WorkflowRepo.InsertStepExecution(new WorkflowStepExecutionRecord
        {
            ExecutionId = execId,
            RunId = runId,
            Sequence = 1,
            StepId = "implement",
            StepKind = WorkflowStepKind.Agent,
            StepToken = $"tok-{execId}",
            Status = WorkflowStepExecutionStatus.Running,
            SessionId = workerSessionId,
            AdapterName = "paseo",
            StartedAtUtc = stepStartedAtUtc
        });
        return s.Board.GetTaskDetail(task.Id)!.Task;
    }

    private ParentEscalationCoordinator CreateEscalationCoordinator(TestHarnessStack s, HarnessAdapterRegistry registry) =>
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

    private static TestExecutionQueueService CreateTestQueue(TestHarnessStack s) =>
        new(
            s.Board,
            new ProcessRunner(),
            s.Notifier,
            NullLogger<TestExecutionQueueService>.Instance);

    private static TaskExecutionCoordinator CreateExecutionCoordinator(
        TestHarnessStack s,
        HarnessAdapterRegistry registry,
        TestExecutionQueueService testQueue) =>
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
            testQueueService: testQueue,
            steeringService: s.Steering);

    private TestHarnessStack CreateStack(string caseName)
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
        return new TestHarnessStack(config, notifier, board, msg, gov, storage, steering, wfRepo, collabHub, mergeHub, wakeHub);
    }

    private string CreateSubDir(string name)
    {
        string path = Path.Combine(_tempRoot, name);
        Directory.CreateDirectory(path);
        return path;
    }

    private sealed record TestHarnessStack(
        BoardProjectConfig Config,
        BoardChangeNotifier Notifier,
        TaskBoardService Board,
        TaskMessageService Messages,
        TaskGovernanceService Governance,
        TaskStorageService Storage,
        TaskSteeringService Steering,
        SqliteWorkflowRunRepository WorkflowRepo,
        CollaborationWaitHub CollabHub,
        MergeWaitHub MergeHub,
        SessionWakeHub WakeHub);

    private sealed class FakeWorkflowProbe : IWorkflowRuntimeStateProbe
    {
        public bool ServerSideActive { get; set; }
        public bool IsServerSideStepActive(long taskId) => ServerSideActive;
        public bool RequiresInPlaceWorkspace(TaskItem task) => false;
        public bool IsWaitingVerify(long taskId) => false;
    }

    private sealed class StubAdapter(string name, bool supportsResume, bool supportsLiveSteering) : IHarnessAdapter
    {
        private int _seq;
        public string Name => name;
        public bool IsAvailable { get; set; } = true;
        public string StatusSummary => "ready";
        public Enum_SessionRunState RunState { get; set; } = Enum_SessionRunState.Idle;
        public Func<string, Enum_SessionRunState>? OnGetStatus { get; set; }
        public Action<string, string>? OnSendPrompt { get; set; }
        public bool SendPromptResult { get; set; } = true;

        public HarnessCapabilities Capabilities => new()
        {
            DisplayName = name,
            SupportsSessionResume = supportsResume,
            SupportsLiveSteering = supportsLiveSteering
        };

        public List<(string SessionId, string Prompt)> SentPrompts { get; } = [];
        public List<(string SessionId, string Prompt)> LiveSteeringPrompts { get; } = [];
        public List<AdapterLaunchRequest> LaunchedRequests { get; } = [];

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            LaunchedRequests.Add(request);
            string id = $"{name}-launched-{Interlocked.Increment(ref _seq)}";
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = id,
                SessionTitle = request.SessionTitle,
                OpenHint = id
            });
        }

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            SentPrompts.Add((sessionId, prompt));
            OnSendPrompt?.Invoke(sessionId, prompt);
            return Task.FromResult(SendPromptResult);
        }

        public Task<bool> SendLiveSteeringPromptAsync(string sessionId, string prompt, CancellationToken cancellationToken = default)
        {
            LiveSteeringPrompts.Add((sessionId, prompt));
            return Task.FromResult(SendPromptResult);
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
        {
            Enum_SessionRunState state = OnGetStatus is not null ? OnGetStatus(sessionId) : RunState;
            return Task.FromResult(new AdapterSessionStatus { RunState = state, OpenHint = sessionId });
        }

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }
}
