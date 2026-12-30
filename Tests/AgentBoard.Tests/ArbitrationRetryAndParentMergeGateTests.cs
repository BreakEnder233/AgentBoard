using System.Collections.Concurrent;
using System.Diagnostics;
using System.Net;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Protocol;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class ArbitrationRetryAndParentMergeGateTests : IDisposable
{
    private static readonly JsonSerializerOptions WebJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly string _tempRoot;
    private readonly IProcessRunner _runner = new ProcessRunner();

    public ArbitrationRetryAndParentMergeGateTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-t70-{Guid.NewGuid():N}");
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
            // 忽略临时目录清理异常
        }
    }

    // 行为: 同秒双事件由 per-parent 串行锁串行化并锁内复核，杜绝双生仲裁会话；且已裁决/终态/在线等待均安全跳过
    [Fact]
    public async Task ConcurrentEscalations_SerializedPerParent_PreventsTwinArbitrationSessions_AndRechecksUnderLock()
    {
        (BoardProjectConfig config, TaskBoardService board, TaskMessageService msg, TaskGovernanceService gov, CollaborationWaitHub collabHub, SessionWakeHub wakeHub) =
            CreateCoreServices("serial-lock");
        config.ArbitrationBurstCooldownSeconds = 15;

        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "并发仲裁防双生父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "paseo",
            PublishImmediately = true
        });
        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "并发子单",
            ParentTaskId = parent.Id,
            AllowedScopes = ["Src/A.cs"],
            PublishImmediately = true
        });
        var (pending, _, _) = gov.RequestExpandScope(child.Id, ["Src/B.cs"], "申请扩范围");

        TaskCompletionSource<bool> firstEnteredLaunch = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource<bool> allowFirstLaunchFinish = new(TaskCreationOptions.RunContinuationsAsynchronously);
        int activeLaunches = 0;
        int maxConcurrentLaunches = 0;

        ControlledHarnessAdapter adapter = new("paseo")
        {
            DefaultRunState = Enum_SessionRunState.Idle,
            OnLaunchAsync = async (_, _) =>
            {
                int current = Interlocked.Increment(ref activeLaunches);
                int prevMax;
                do
                {
                    prevMax = maxConcurrentLaunches;
                    if (current <= prevMax)
                    {
                        break;
                    }
                } while (Interlocked.CompareExchange(ref maxConcurrentLaunches, current, prevMax) != prevMax);

                firstEnteredLaunch.TrySetResult(true);
                await allowFirstLaunchFinish.Task.WaitAsync(TimeSpan.FromSeconds(5));
                Interlocked.Decrement(ref activeLaunches);
            }
        };

        ParentEscalationCoordinator coordinator = new(
            board,
            new HarnessAdapterRegistry([adapter]),
            collabHub,
            wakeHub,
            NullLogger.Instance,
            msg,
            gov);

        ParentEscalationEvent ev = new()
        {
            ParentTaskId = parent.Id,
            ChildTaskId = child.Id,
            ChildTaskTitle = child.Title,
            EscalationKind = "ScopeExpandPending",
            PendingScopeRevisionId = pending.Id,
            RequestedPaths = ["Src/B.cs"],
            Reason = "申请扩范围"
        };

        Task<bool> call1 = coordinator.TryWakeParentDesignerAsync(ev, CancellationToken.None);
        await firstEnteredLaunch.Task.WaitAsync(TimeSpan.FromSeconds(5));
        Task<bool> call2 = coordinator.TryWakeParentDesignerAsync(ev, CancellationToken.None);

        // 稍微等待确认 call2 在信号量外阻塞，未并发进入 LaunchSessionAsync
        await Task.Delay(80);
        Assert.Single(adapter.LaunchedRequests);
        allowFirstLaunchFinish.TrySetResult(true);

        bool[] results = await Task.WhenAll(call1, call2);
        Assert.Equal(1, maxConcurrentLaunches);
        Assert.True(results[0]);
        Assert.False(results[1]);
        Assert.Single(adapter.LaunchedRequests);

        TaskItem refreshedParent = board.GetTaskDetail(parent.Id)!.Task;
        TaskSessionRecord arbRecord = Assert.Single(refreshedParent.SessionRecords, r => r.Purpose == "Arbitration");
        Assert.Equal("paseo", arbRecord.AdapterName);

        // 已裁决的 PendingScopeRevisionId 进锁复核直接跳过，不追发也不新开
        gov.ApproveExpandScope(child.Id, pending.Id, approvalText: "已批准", approvedBy: "task:#1", approvalSource: $"agent:parent_task:{parent.Id}", callerFromTaskId: parent.Id);
        bool afterDecided = await coordinator.TryWakeParentDesignerAsync(ev, CancellationToken.None);
        Assert.True(afterDecided);
        Assert.Single(adapter.LaunchedRequests);
        Assert.Empty(adapter.SentPrompts);
    }

    // 行为: 15s 智能冷却抑制非新 PendingScopeRevisionId 的二次唤醒，但携带新 PendingScopeRevisionId 时允许穿透防漏批
    [Fact]
    public async Task SmartBurstCooldown_SuppressesRepeatedNonRevisionWake_ButAllowsNewPendingScopeRevision()
    {
        (BoardProjectConfig config, TaskBoardService board, TaskMessageService msg, TaskGovernanceService gov, CollaborationWaitHub collabHub, SessionWakeHub wakeHub) =
            CreateCoreServices("cooldown");
        config.ArbitrationBurstCooldownSeconds = 15;

        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "冷却测试父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "paseo",
            PublishImmediately = true
        });
        board.RegisterAssociatedSession(parent.Id, "arb-sess-1", adapterName: "paseo", purpose: "Arbitration");

        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "子单",
            ParentTaskId = parent.Id,
            AllowedScopes = ["Src/A.cs"],
            PublishImmediately = true
        });

        ControlledHarnessAdapter adapter = new("paseo")
        {
            DefaultRunState = Enum_SessionRunState.Idle,
            SendPromptResult = true
        };
        ParentEscalationCoordinator coordinator = new(
            board,
            new HarnessAdapterRegistry([adapter]),
            collabHub,
            wakeHub,
            NullLogger.Instance,
            msg,
            gov);

        // 第 1 次（ChildQuestion）：正常追发
        bool wake1 = await coordinator.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = parent.Id,
            ChildTaskId = child.Id,
            ChildTaskTitle = child.Title,
            EscalationKind = "ChildQuestion",
            Summary = "问题 1"
        }, CancellationToken.None);
        Assert.True(wake1);
        Assert.Single(adapter.SentPrompts);

        // 第 2 次（15s 内另一条无 PendingScopeRevisionId 的事件）：命中冷却被抑制
        bool wake2 = await coordinator.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = parent.Id,
            ChildTaskId = child.Id,
            ChildTaskTitle = child.Title,
            EscalationKind = "ChildBlocked",
            Summary = "紧随其后的阻塞"
        }, CancellationToken.None);
        Assert.False(wake2);
        Assert.Single(adapter.SentPrompts);

        // 第 3 次（15s 内携带新的未处理 PendingScopeRevisionId）：允许进锁复核并唤醒防漏批
        var (newRev, _, _) = gov.RequestExpandScope(child.Id, ["Src/NewNeeded.cs"], "新扩范围申请");
        bool wake3 = await coordinator.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = parent.Id,
            ChildTaskId = child.Id,
            ChildTaskTitle = child.Title,
            EscalationKind = "ScopeExpandPending",
            PendingScopeRevisionId = newRev.Id,
            RequestedPaths = ["Src/NewNeeded.cs"],
            Reason = "新扩范围申请"
        }, CancellationToken.None);
        Assert.True(wake3);
        Assert.Equal(2, adapter.SentPrompts.Count);

        // 第 4 次（同一 PendingScopeRevisionId 在 15s 内重复触发）：命中同 rev 冷却抑制
        bool wake4 = await coordinator.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = parent.Id,
            ChildTaskId = child.Id,
            ChildTaskTitle = child.Title,
            EscalationKind = "ScopeExpandPending",
            PendingScopeRevisionId = newRev.Id,
            RequestedPaths = ["Src/NewNeeded.cs"],
            Reason = "重复触发"
        }, CancellationToken.None);
        Assert.False(wake4);
        Assert.Equal(2, adapter.SentPrompts.Count);
    }

    // 行为: Running 仲裁会话追发前与追发失败后均不打断、不双开；仅 NotFound/Exited 或不可追发时轮换
    [Fact]
    public async Task BusyVsDead_SkipsWhenRunning_BeforeAndAfterSend_AndRotatesOnlyWhenNotRunning()
    {
        (BoardProjectConfig config, TaskBoardService board, TaskMessageService msg, TaskGovernanceService gov, CollaborationWaitHub collabHub, SessionWakeHub wakeHub) =
            CreateCoreServices("busy-vs-dead");
        config.ArbitrationBurstCooldownSeconds = 0;
        config.OrchestratorEventDebounceSeconds = 0;

        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "Busy判断父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "paseo",
            PublishImmediately = true
        });
        board.RegisterAssociatedSession(parent.Id, "active-arb-1", adapterName: "paseo", purpose: "Arbitration");

        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "子单",
            ParentTaskId = parent.Id,
            PublishImmediately = true
        });

        ControlledHarnessAdapter adapter = new("paseo")
        {
            DefaultRunState = Enum_SessionRunState.Running,
            SendPromptResult = true
        };
        ParentEscalationCoordinator coordinator = new(
            board,
            new HarnessAdapterRegistry([adapter]),
            collabHub,
            wakeHub,
            NullLogger.Instance,
            msg,
            gov);

        ParentEscalationEvent ev = new()
        {
            ParentTaskId = parent.Id,
            ChildTaskId = child.Id,
            ChildTaskTitle = child.Title,
            EscalationKind = "ChildQuestion",
            Summary = "请示"
        };

        // 1) 追发前已处于 Running -> 不调用 SendPrompt、不拉起新会话
        Assert.False(await coordinator.TryWakeParentDesignerAsync(ev, CancellationToken.None));
        Assert.Empty(adapter.SentPrompts);
        Assert.Empty(adapter.LaunchedRequests);

        // 2) 追发前为 Idle，SendPrompt 返回 false，追发后变为 Running -> 仍不双开新会话
        int statusCalls = 0;
        adapter.SendPromptResult = false;
        adapter.OnGetStatus = _ =>
        {
            statusCalls++;
            return statusCalls == 1 ? Enum_SessionRunState.Idle : Enum_SessionRunState.Running;
        };
        Assert.False(await coordinator.TryWakeParentDesignerAsync(ev, CancellationToken.None));
        Assert.Single(adapter.SentPrompts);
        Assert.Empty(adapter.LaunchedRequests);

        // 3) 确认会话已 NotFound -> 直接干净轮换新仲裁会话（不再徒劳 SendPrompt）
        adapter.OnGetStatus = _ => Enum_SessionRunState.NotFound;
        Assert.True(await coordinator.TryWakeParentDesignerAsync(ev, CancellationToken.None));
        Assert.Single(adapter.SentPrompts);
        Assert.Single(adapter.LaunchedRequests);
    }

    // 行为: 单仲裁会话达 MaxArbitrationTurnsPerSession (默认6) 自动轮换干净新会话，登记 AdapterName+Purpose=Arbitration 并携带≤2.5KB裁决摘要
    [Fact]
    public async Task ArbitrationTurnLimit_RotatesCleanSessionAfterSixTurns_WithBoundedDecisionSummary()
    {
        (BoardProjectConfig config, TaskBoardService board, TaskMessageService msg, TaskGovernanceService gov, CollaborationWaitHub collabHub, SessionWakeHub wakeHub) =
            CreateCoreServices("turn-limit");
        config.ArbitrationBurstCooldownSeconds = 0;
        config.OrchestratorEventDebounceSeconds = 0;
        Assert.Equal(6, config.MaxArbitrationTurnsPerSession);

        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "轮换测试父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "paseo",
            PublishImmediately = true
        });
        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "子单",
            ParentTaskId = parent.Id,
            AllowedScopes = ["Src/A.cs"],
            PublishImmediately = true
        });

        // 预先沉淀历史裁决（扩范围批准 + 父单指导回复）
        var (r1, _, _) = gov.RequestExpandScope(child.Id, ["Src/Extra1.cs"], "扩范围1");
        gov.ApproveExpandScope(child.Id, r1.Id, approvalText: "同意补充 Extra1", approvedBy: $"task:#{parent.Id}", approvalSource: $"agent:parent_task:{parent.Id}", callerFromTaskId: parent.Id);
        msg.SendMessage(child.Id, new SendTaskMessageRequest
        {
            FromTaskId = parent.Id,
            SenderRole = Enum_MessageSenderRole.Agent,
            Kind = Enum_MessageKind.Reply,
            Content = "请保持接口向后兼容，不要改动公共签名。"
        });

        ControlledHarnessAdapter adapter = new("paseo")
        {
            DefaultRunState = Enum_SessionRunState.Idle,
            SendPromptResult = true
        };
        ParentEscalationCoordinator coordinator = new(
            board,
            new HarnessAdapterRegistry([adapter]),
            collabHub,
            wakeHub,
            NullLogger.Instance,
            msg,
            gov);

        ParentEscalationEvent ev = new()
        {
            ParentTaskId = parent.Id,
            ChildTaskId = child.Id,
            ChildTaskTitle = child.Title,
            EscalationKind = "ChildFailed",
            Summary = "执行失败需仲裁"
        };

        // 第 1 轮：无可用会话 -> 拉起第 1 个仲裁会话 (turns=1)
        Assert.True(await coordinator.TryWakeParentDesignerAsync(ev, CancellationToken.None));
        Assert.Single(adapter.LaunchedRequests);
        string firstArbSession = adapter.LaunchedSessionIds[0];

        // 第 2..6 轮：复用第 1 个仲裁会话追发 5 次 (turns=2..6)
        for (int turn = 2; turn <= 6; turn++)
        {
            Assert.True(await coordinator.TryWakeParentDesignerAsync(ev, CancellationToken.None));
            Assert.Single(adapter.LaunchedRequests);
            Assert.Equal(turn - 1, adapter.SentPrompts.Count);
            Assert.Equal(firstArbSession, adapter.SentPrompts[^1].SessionId);
        }

        // 第 7 轮：已达 6 轮上限 -> 自动轮换拉起第 2 个干净仲裁会话
        Assert.True(await coordinator.TryWakeParentDesignerAsync(ev, CancellationToken.None));
        Assert.Equal(2, adapter.LaunchedRequests.Count);
        Assert.Equal(5, adapter.SentPrompts.Count);

        string rotatedPrompt = adapter.LaunchedRequests[1].Prompt;
        Assert.Contains("最近裁决摘要", rotatedPrompt, StringComparison.Ordinal);
        Assert.Contains("同意补充 Extra1", rotatedPrompt, StringComparison.Ordinal);
        Assert.Contains("不要改动公共签名", rotatedPrompt, StringComparison.Ordinal);
        Assert.Contains($"agentboard msg send {child.Id} --from-task-id {parent.Id} --kind Instruction", rotatedPrompt, StringComparison.Ordinal);
        Assert.Contains($"agentboard task retry {child.Id} --from-task-id {parent.Id} --reason", rotatedPrompt, StringComparison.Ordinal);
        Assert.Contains("agentboard task commits", rotatedPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("board_", rotatedPrompt, StringComparison.Ordinal);

        string boundedCtx = coordinator.BuildBoundedArbitrationContext(parent, ev);
        Assert.True(Encoding.UTF8.GetByteCount(boundedCtx) <= ParentEscalationCoordinator.MAX_ARBITRATION_CONTEXT_BYTES);

        TaskItem refreshedParent = board.GetTaskDetail(parent.Id)!.Task;
        string secondArbSession = adapter.LaunchedSessionIds[1];
        TaskSessionRecord secondRecord = Assert.Single(refreshedParent.SessionRecords, r => r.SessionId == secondArbSession);
        Assert.Equal("paseo", secondRecord.AdapterName);
        Assert.Equal("Arbitration", secondRecord.Purpose);
        Assert.Equal(secondArbSession, ParentEscalationCoordinator.ResolveDesignerSessionId(refreshedParent, "paseo"));
    }

    // 行为: SourceDesign 默认跳过防跨适配器错投；仅显式 WakeBoundSession+适配器匹配才允许；RegisterAssociatedSession(Purpose=null) 保持兼容；bind-wait 透传 adapterName
    [Fact]
    public async Task SourceDesignSession_IsSkippedByDefault_WhileAssociatedSessionRemainsWakeable_AndBindWaitPassesAdapter()
    {
        (BoardProjectConfig config, TaskBoardService board, TaskMessageService msg, TaskGovernanceService gov, CollaborationWaitHub collabHub, SessionWakeHub wakeHub) =
            CreateCoreServices("source-design");

        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "AG设计Paseo执行父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "paseo",
            PublishImmediately = false
        });
        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "子单",
            ParentTaskId = parent.Id,
            PublishImmediately = true
        });

        ControlledHarnessAdapter agAdapter = new("antigravity")
        {
            SendPromptResult = true,
            SupportsSessionResume = false,
            SupportsLiveSteering = false
        };
        ControlledHarnessAdapter paseoAdapter = new("paseo")
        {
            SendPromptResult = true,
            SupportsSessionResume = true,
            SupportsLiveSteering = false
        };
        HarnessAdapterRegistry registry = new([agAdapter, paseoAdapter]);

        TaskExecutionCoordinator execCoord = new(board, null, registry, wakeHub, NullLogger<TaskExecutionCoordinator>.Instance, messageService: msg, governanceService: gov);
        BoardMcpToolDispatcher mcp = new(board, execCoord, registry, wakeHub, messageService: msg, governanceService: gov);

        // 通过 board_bind_wait_session 透传 adapterName=antigravity 登记 SourceDesign
        string rpc = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new
            {
                name = "board_bind_wait_session",
                arguments = new
                {
                    taskId = parent.Id,
                    sessionId = "ag-conv-001",
                    sessionTitle = "AG 原设计会话",
                    adapterName = "antigravity"
                }
            }
        });
        string? respJson = await mcp.HandleJsonRpcAsync(rpc, CancellationToken.None);
        Assert.NotNull(respJson);

        TaskItem afterBind = board.GetTaskDetail(parent.Id)!.Task;
        TaskSessionRecord srcRec = Assert.Single(afterBind.SessionRecords, r => r.SessionId == "ag-conv-001");
        Assert.Equal("antigravity", srcRec.AdapterName);
        Assert.Equal("SourceDesign", srcRec.Purpose);

        // 默认 CreateNewSession 下必须跳过 SourceDesign，不投递给 antigravity 也不错投给 paseo，直接拉起 paseo 仲裁会话
        Assert.Null(ParentEscalationCoordinator.ResolveDesignerSessionId(afterBind, "paseo"));

        ParentEscalationCoordinator escalation = new(board, registry, collabHub, wakeHub, NullLogger.Instance, msg, gov);
        bool woke = await escalation.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = parent.Id,
            ChildTaskId = child.Id,
            ChildTaskTitle = child.Title,
            EscalationKind = "ChildQuestion",
            Summary = "需要裁决"
        }, CancellationToken.None);
        Assert.True(woke);
        Assert.Empty(agAdapter.SentPrompts);
        Assert.Empty(paseoAdapter.SentPrompts);
        Assert.Single(paseoAdapter.LaunchedRequests);

        // 仅显式 WakeBoundSession 且适配器匹配时才允许追发 SourceDesign
        TaskItem wakeMismatch = new()
        {
            Id = 9001,
            AdapterName = "paseo",
            DispatchMode = Enum_SessionDispatchMode.WakeBoundSession,
            SessionId = "ag-conv-002",
            SessionIds = ["ag-conv-002"],
            SessionRecords = [new TaskSessionRecord("ag-conv-002", "antigravity", "pro", Purpose: "SourceDesign")]
        };
        Assert.Null(ParentEscalationCoordinator.ResolveDesignerSessionId(wakeMismatch, "paseo"));

        TaskItem wakeMatch = new()
        {
            Id = 9002,
            AdapterName = "antigravity",
            DispatchMode = Enum_SessionDispatchMode.WakeBoundSession,
            SessionId = "ag-conv-003",
            SessionIds = ["ag-conv-003"],
            SessionRecords = [new TaskSessionRecord("ag-conv-003", "antigravity", "pro", Purpose: "SourceDesign")]
        };
        Assert.Equal("ag-conv-003", ParentEscalationCoordinator.ResolveDesignerSessionId(wakeMatch, "antigravity"));

        // R1-P0-3 正例：Paseo SourceDesign（SupportsSessionResume = true）直接追发原设计会话，不新开仲裁会话且超过 6 轮永不触发轮换
        config.ArbitrationBurstCooldownSeconds = 0;
        config.OrchestratorEventDebounceSeconds = 0;
        TaskItem paseoDesignParent = board.CreateTask(new CreateTaskRequest
        {
            Title = "Paseo设计常驻父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "paseo",
            PublishImmediately = false
        });
        board.RegisterSourceSessionForWrapUp(paseoDesignParent.Id, "paseo-src-001", "Paseo 原设计会话", adapterName: "paseo");
        TaskItem paseoDesignChild = board.CreateTask(new CreateTaskRequest
        {
            Title = "Paseo设计子单",
            ParentTaskId = paseoDesignParent.Id,
            PublishImmediately = true
        });

        OrchestratorSessionResolution? resolvedPaseo = escalation.ResolveOrchestratorSession(paseoDesignChild);
        Assert.NotNull(resolvedPaseo);
        Assert.Equal("paseo-src-001", resolvedPaseo!.SessionId);
        Assert.Equal("paseo", resolvedPaseo.AdapterName);
        Assert.Equal("SourceDesign", resolvedPaseo.SourceKind);
        Assert.True(resolvedPaseo.IsPersistentOrchestrator);

        int launchesBeforePaseoDesign = paseoAdapter.LaunchedRequests.Count;
        for (int turn = 1; turn <= 8; turn++)
        {
            bool wokePaseo = await escalation.TryWakeParentDesignerAsync(new ParentEscalationEvent
            {
                ParentTaskId = paseoDesignParent.Id,
                ChildTaskId = paseoDesignChild.Id,
                ChildTaskTitle = paseoDesignChild.Title,
                EscalationKind = "ChildQuestion",
                Summary = $"第 {turn} 轮请示"
            }, CancellationToken.None);
            Assert.True(wokePaseo);
        }

        Assert.Equal(launchesBeforePaseoDesign, paseoAdapter.LaunchedRequests.Count);
        Assert.Equal(8, paseoAdapter.SentPrompts.Count(p => p.SessionId == "paseo-src-001"));

        // RegisterAssociatedSession（Purpose == null）保持可追发兼容
        TaskItem legacyParent = board.CreateTask(new CreateTaskRequest
        {
            Title = "传统关联会话父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "paseo",
            PublishImmediately = true
        });
        board.RegisterAssociatedSession(legacyParent.Id, "legacy-sess-99", "原设计师");
        TaskItem legacyRefreshed = board.GetTaskDetail(legacyParent.Id)!.Task;
        Assert.Equal("legacy-sess-99", ParentEscalationCoordinator.ResolveDesignerSessionId(legacyRefreshed, "paseo"));
    }

    // 行为: POST /api/cli/tasks/{id}/retry 校验 loopback/禁worker/父子归属/仅Failed禁复活Cancelled/3次上限，并保持 board_retry_task 为 appOnly，CLI task retry 端到端贯通
    [Fact]
    public async Task CliTaskRetryEndpoint_AndCliCommand_EnforceAllGuards_NeverReviveCancelled_AndKeepBoardRetryAppOnly()
    {
        Assert.True(McpToolCatalog.IsAppOnlyTool("board_retry_task"));
        Assert.False(McpToolCatalog.IsModelVisibleTool("board_retry_task"));

        string userHome = CreateSubDir("retry-endpoint-home");
        string repoPath = CreateSubDir("retry-endpoint-repo");
        File.WriteAllText(Path.Combine(repoPath, "README.md"), "# retry test\n", new UTF8Encoding(false));

        await using CliTestHost host = await StartCliTestHostAsync(userHome);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoPath,
            name: "RetryEndpointRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);
        BoardRepositoryContext ctx = host.Manager.ResolveRequiredContext(repo.Id);

        TaskItem parent = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = true
        });
        TaskItem otherParent = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "无关父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = true
        });
        TaskItem child = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "失败子单",
            ParentTaskId = parent.Id,
            PublishImmediately = true
        });
        ctx.BoardService.MarkBlockedOrFailed(child.Id, "ACP transient error", isBlockedReport: false);

        TaskItem cancelledChild = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "已撤销子单",
            ParentTaskId = parent.Id,
            PublishImmediately = true
        });
        ctx.BoardService.CancelTask(cancelledChild.Id, Enum_CancelCascadePolicy.KeepDependentsBlocked, "no longer needed");

        // 0) board_retry_task 仍必须被 /api/cli/invoke 返回 403 CLI_TOOL_FORBIDDEN
        using (HttpResponseMessage appOnlyResp = await PostJsonAsync(host.Client, ProtocolConsts.ROUTE_CLI_INVOKE, new { tool = "board_retry_task", args = new { taskId = child.Id }, repoId = repo.Id }))
        {
            Assert.Equal(HttpStatusCode.Forbidden, appOnlyResp.StatusCode);
            Assert.Contains(CliErrorCodes.CLI_TOOL_FORBIDDEN, await appOnlyResp.Content.ReadAsStringAsync(), StringComparison.Ordinal);
        }

        string childRetryRoute = $"{ProtocolConsts.ROUTE_CLI_TASKS_PREFIX}/{child.Id}/retry";

        // 1) role=worker（含双头收窄）一律 403 CLI_ROLE_FORBIDDEN
        using (HttpResponseMessage workerResp = await PostJsonAsync(
            host.Client,
            childRetryRoute,
            new { fromTaskId = parent.Id, reason = "worker try", repoId = repo.Id },
            new Dictionary<string, string> { [ProtocolConsts.HEADER_ROLE] = ProtocolConsts.ROLE_WORKER }))
        {
            Assert.Equal(HttpStatusCode.Forbidden, workerResp.StatusCode);
            Assert.Contains(CliErrorCodes.CLI_ROLE_FORBIDDEN, await workerResp.Content.ReadAsStringAsync(), StringComparison.Ordinal);
        }

        using (HttpResponseMessage narrowResp = await PostJsonAsync(
            host.Client,
            $"{childRetryRoute}?role=orchestrator",
            new { fromTaskId = parent.Id, reason = "narrow try", repoId = repo.Id },
            new Dictionary<string, string> { [ProtocolConsts.HEADER_TOOL_PROFILE] = ProtocolConsts.ROLE_WORKER }))
        {
            Assert.Equal(HttpStatusCode.Forbidden, narrowResp.StatusCode);
            Assert.Contains(CliErrorCodes.CLI_ROLE_FORBIDDEN, await narrowResp.Content.ReadAsStringAsync(), StringComparison.Ordinal);
        }

        // 2) 空 reason / 非法 fromTaskId 返回 400 INVALID_ARGUMENTS
        using (HttpResponseMessage emptyReasonResp = await PostJsonAsync(host.Client, childRetryRoute, new { fromTaskId = parent.Id, reason = "   ", repoId = repo.Id }))
        {
            Assert.Equal(HttpStatusCode.BadRequest, emptyReasonResp.StatusCode);
            Assert.Contains(CliErrorCodes.INVALID_ARGUMENTS, await emptyReasonResp.Content.ReadAsStringAsync(), StringComparison.Ordinal);
        }

        // 3) 自批或非直属父单返回 403 CLI_ROLE_FORBIDDEN
        using (HttpResponseMessage selfResp = await PostJsonAsync(host.Client, childRetryRoute, new { fromTaskId = child.Id, reason = "self", repoId = repo.Id }))
        {
            Assert.Equal(HttpStatusCode.Forbidden, selfResp.StatusCode);
            Assert.Contains(CliErrorCodes.CLI_ROLE_FORBIDDEN, await selfResp.Content.ReadAsStringAsync(), StringComparison.Ordinal);
        }
        using (HttpResponseMessage wrongParentResp = await PostJsonAsync(host.Client, childRetryRoute, new { fromTaskId = otherParent.Id, reason = "wrong", repoId = repo.Id }))
        {
            Assert.Equal(HttpStatusCode.Forbidden, wrongParentResp.StatusCode);
            Assert.Contains(CliErrorCodes.CLI_ROLE_FORBIDDEN, await wrongParentResp.Content.ReadAsStringAsync(), StringComparison.Ordinal);
        }

        // 4) Cancelled 工单严禁被复活（409 GOVERNANCE_GATE / RETRY_ONLY_FAILED_ALLOWED）
        using (HttpResponseMessage cancelledResp = await PostJsonAsync(
            host.Client,
            $"{ProtocolConsts.ROUTE_CLI_TASKS_PREFIX}/{cancelledChild.Id}/retry",
            new { fromTaskId = parent.Id, reason = "try revive cancelled", repoId = repo.Id }))
        {
            Assert.Equal(HttpStatusCode.Conflict, cancelledResp.StatusCode);
            string body = await cancelledResp.Content.ReadAsStringAsync();
            Assert.Contains("RETRY_ONLY_FAILED_ALLOWED", body, StringComparison.Ordinal);
            Assert.Equal(Enum_TaskStatus.Cancelled, ctx.BoardService.GetTaskDetail(cancelledChild.Id)!.Task.Status);
        }

        // 5) 乐观锁冲突返回 409 STALE_REVISION（保留全字段 retryable=false）
        long childRev = ctx.BoardService.GetTaskRevision(child.Id);
        using (HttpResponseMessage staleResp = await PostJsonAsync(
            host.Client,
            childRetryRoute,
            new { fromTaskId = parent.Id, reason = "stale", repoId = repo.Id, ifRevision = childRev + 10 }))
        {
            Assert.Equal(HttpStatusCode.Conflict, staleResp.StatusCode);
            string staleBody = await staleResp.Content.ReadAsStringAsync();
            Assert.Contains(CliErrorCodes.STALE_REVISION, staleBody, StringComparison.Ordinal);
            Assert.Contains("\"retryable\":false", staleBody, StringComparison.Ordinal);
        }

        // 5b) 不存在的目标子单返回 404 NOT_FOUND（绝不被吞成 409）
        using (HttpResponseMessage notFoundResp = await PostJsonAsync(
            host.Client,
            $"{ProtocolConsts.ROUTE_CLI_TASKS_PREFIX}/999999/retry",
            new { fromTaskId = parent.Id, reason = "missing child", repoId = repo.Id }))
        {
            Assert.Equal(HttpStatusCode.NotFound, notFoundResp.StatusCode);
            Assert.Contains(CliErrorCodes.NOT_FOUND, await notFoundResp.Content.ReadAsStringAsync(), StringComparison.Ordinal);
        }

        // 6) 默认上限 3 次：第 1、2 次通过 HTTP 端点、第 3 次通过真实 CLI `agentboard task retry` 成功；第 4 次触发熔断升级人工
        for (int attempt = 1; attempt <= 2; attempt++)
        {
            using HttpResponseMessage okResp = await PostJsonAsync(
                host.Client,
                childRetryRoute,
                new { fromTaskId = parent.Id, reason = $"瞬时故障重试 #{attempt}", repoId = repo.Id },
                new Dictionary<string, string> { [ProtocolConsts.HEADER_ROLE] = ProtocolConsts.ROLE_ORCHESTRATOR });
            Assert.Equal(HttpStatusCode.OK, okResp.StatusCode);
            TaskDetailSnapshot after = ctx.BoardService.GetTaskDetail(child.Id)!;
            Assert.Equal(Enum_TaskStatus.Queued, after.Task.Status);
            Assert.Contains(after.Events, e =>
                e.Kind == Enum_EventKind.Retried &&
                e.Message.Contains($"瞬时故障重试 #{attempt}", StringComparison.Ordinal) &&
                (e.Detail?.Contains($"from_task={parent.Id}", StringComparison.Ordinal) ?? false));

            ctx.BoardService.MarkBlockedOrFailed(child.Id, $"fail after retry #{attempt}", isBlockedReport: false);
        }

        // 第 3 次使用真实 CLI 命令：先验证 worker 被拒 (exit 5)，再验证 orchestrator 成功 (exit 0)
        (int cliWorkerExit, _, string cliWorkerErr) = await RunCliAsync(
            ["--no-auto-start", "--no-sync-env", "--repo", repo.Id, "--role", "worker",
                "task", "retry", child.Id.ToString(), "--from-task-id", parent.Id.ToString(), "--reason", "worker blocked"],
            host.BaseUrl,
            userHome);
        Assert.Equal(CliExitCodes.Forbidden, cliWorkerExit);
        Assert.Contains(CliErrorCodes.CLI_ROLE_FORBIDDEN, cliWorkerErr, StringComparison.Ordinal);

        (int cliOrchExit, string cliOrchOut, string cliOrchErr) = await RunCliAsync(
            ["--no-auto-start", "--no-sync-env", "--repo", repo.Id, "--role", "orchestrator",
                "task", "retry", child.Id.ToString(), "--from-task-id", parent.Id.ToString(), "--reason", "CLI第3次受控重试"],
            host.BaseUrl,
            userHome);
        Assert.True(cliOrchExit == CliExitCodes.Success, $"exit={cliOrchExit}, out={cliOrchOut}, err={cliOrchErr}");
        Assert.Equal(Enum_TaskStatus.Queued, ctx.BoardService.GetTaskDetail(child.Id)!.Task.Status);
        Assert.Equal(3, ctx.BoardService.CountConsecutiveParentArbitrationRetries(child.Id));

        // 第 4 次超过默认 3 次上限 -> 409 PARENT_RETRY_LIMIT_EXCEEDED + escalateToHuman=true
        ctx.BoardService.MarkBlockedOrFailed(child.Id, "fail 4th time", isBlockedReport: false);
        using (HttpResponseMessage capResp = await PostJsonAsync(
            host.Client,
            childRetryRoute,
            new { fromTaskId = parent.Id, reason = "4th try blocked", repoId = repo.Id }))
        {
            Assert.Equal(HttpStatusCode.Conflict, capResp.StatusCode);
            string body = await capResp.Content.ReadAsStringAsync();
            Assert.Contains("PARENT_RETRY_LIMIT_EXCEEDED", body, StringComparison.Ordinal);
            Assert.Contains("\"escalateToHuman\":true", body, StringComparison.Ordinal);
        }

        // 7) Workflow 失败子单受控重试：覆盖 HTTP workflowRetryMode=restart_workflow、CLI --workflow-retry-mode restart_workflow 与 gov retry-child --workflow-retry-mode
        Assert.True(WorkflowRetryModeParser.TryParse("restart_workflow", out Enum_WorkflowRetryMode parsedRestart));
        Assert.Equal(Enum_WorkflowRetryMode.RestartWorkflow, parsedRestart);
        Assert.True(WorkflowRetryModeParser.TryParse("resume_failed_step", out Enum_WorkflowRetryMode parsedResume));
        Assert.Equal(Enum_WorkflowRetryMode.ResumeFailedStep, parsedResume);
        Assert.True(WorkflowRetryModeParser.TryParse("restart-workflow", out Enum_WorkflowRetryMode parsedKebab));
        Assert.Equal(Enum_WorkflowRetryMode.RestartWorkflow, parsedKebab);
        Assert.False(WorkflowRetryModeParser.TryParse("unknown_mode", out _));

        TaskItem wfChild = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "工作流失败子单",
            ParentTaskId = parent.Id,
            WorkflowId = "builtin:plan-review-implement",
            AllowedScopes = ["README.md"],
            PublishImmediately = true
        });
        ctx.BoardService.MarkBlockedOrFailed(wfChild.Id, "wf failed", isBlockedReport: false);
        using (HttpResponseMessage wfResp = await PostJsonAsync(
            host.Client,
            $"{ProtocolConsts.ROUTE_CLI_TASKS_PREFIX}/{wfChild.Id}/retry",
            new { fromTaskId = parent.Id, reason = "从头重启工作流", workflowRetryMode = "restart_workflow", repoId = repo.Id }))
        {
            Assert.Equal(HttpStatusCode.OK, wfResp.StatusCode);
            string wfRespText = await wfResp.Content.ReadAsStringAsync();
            Assert.Contains("\"retryMode\":\"RestartWorkflow\"", wfRespText, StringComparison.Ordinal);
            Assert.Equal(Enum_TaskStatus.Queued, ctx.BoardService.GetTaskDetail(wfChild.Id)!.Task.Status);
        }

        ctx.BoardService.MarkBlockedOrFailed(wfChild.Id, "wf failed 2", isBlockedReport: false);
        (int cliWfRestartExit, string cliWfRestartOut, string cliWfRestartErr) = await RunCliAsync(
            ["--no-auto-start", "--no-sync-env", "--repo", repo.Id, "--role", "orchestrator",
                "task", "retry", wfChild.Id.ToString(), "--from-task-id", parent.Id.ToString(),
                "--workflow-retry-mode", "restart_workflow", "--reason", "CLI重跑工作流"],
            host.BaseUrl,
            userHome);
        Assert.True(cliWfRestartExit == CliExitCodes.Success, $"exit={cliWfRestartExit}, out={cliWfRestartOut}, err={cliWfRestartErr}");
        Assert.Contains("\"retryMode\":\"RestartWorkflow\"", cliWfRestartOut, StringComparison.Ordinal);

        ctx.BoardService.MarkBlockedOrFailed(wfChild.Id, "wf failed 3", isBlockedReport: false);
        (int cliGovRetryExit, string cliGovRetryOut, string cliGovRetryErr) = await RunCliAsync(
            ["--no-auto-start", "--no-sync-env", "--repo", repo.Id, "--role", "orchestrator",
                "gov", "retry-child", wfChild.Id.ToString(), "--from-task-id", parent.Id.ToString(),
                "--workflow-retry-mode", "restart_workflow", "--reason", "gov重跑工作流"],
            host.BaseUrl,
            userHome);
        Assert.True(cliGovRetryExit == CliExitCodes.Success, $"exit={cliGovRetryExit}, out={cliGovRetryOut}, err={cliGovRetryErr}");
        Assert.Contains("\"retryMode\":\"RestartWorkflow\"", cliGovRetryOut, StringComparison.Ordinal);

        // 8) CliCapabilitiesCatalog 包含 task retry、submit --auto-merge 与 session --adapter
        CliCapabilitiesSchemaResponse taskSchema = CliCapabilitiesCatalog.BuildSchema("task", role: "orchestrator", includeExamples: true);
        var retryCmdSchema = Assert.Single(taskSchema.Commands, c => c.Command.Contains("task retry", StringComparison.Ordinal));
        Assert.Contains("--workflow-retry-mode", retryCmdSchema.Parameters.Properties["retryMode"].Flag, StringComparison.Ordinal);
        CliCapabilitiesSchemaResponse submitSchema = CliCapabilitiesCatalog.BuildSchema("submit", role: "worker", includeExamples: true);
        Assert.True(submitSchema.Commands.Single().Parameters.Properties.ContainsKey("autoMerge"));
        CliCapabilitiesSchemaResponse sessionSchema = CliCapabilitiesCatalog.BuildSchema("session", role: "orchestrator", includeExamples: true);
        Assert.Equal(3, sessionSchema.Commands.Count);
        Assert.True(sessionSchema.Commands.Single(c => c.Tool == "board_attach_session").Parameters.Properties.ContainsKey("adapterName"));
        Assert.True(sessionSchema.Commands.Single(c => c.Tool == "board_bind_wait_session").Parameters.Properties.ContainsKey("adapterName"));
        Assert.Contains(sessionSchema.Commands, c => c.Tool == "board_switch_to_new_session");
    }

    // 行为: 已有工作区的 Failed 子单在全 6 种 VCS+隔离模式下受控重试并重派发幂等成功，不报错不破坏既有改动
    [Theory]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task FailedChildWithExistingWorkspace_RetryAndRedispatch_IsIdempotentAcrossAllSixVcsModes(
        Enum_VcsKind vcsKind,
        Enum_WorkspaceIsolationMode isolationMode)
    {
        (BoardProjectConfig config, TaskBoardService board, TaskGovernanceService gov, TaskMessageService msg, IVcsWorkspaceProvider provider, GitWorkspaceManager? gitManager) =
            await CreateVcsRuntimeAsync($"retry-6vcs-{vcsKind}-{isolationMode}", vcsKind, isolationMode);

        ControlledHarnessAdapter adapter = new("paseo") { DefaultRunState = Enum_SessionRunState.Idle };
        SessionWakeHub wakeHub = new(new BoardChangeNotifier());
        TaskExecutionCoordinator coordinator = new(
            board,
            gitManager,
            new HarnessAdapterRegistry([adapter]),
            wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            messageService: msg,
            governanceService: gov,
            vcsProvider: provider);

        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "paseo",
            PublishImmediately = false
        });
        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = $"6VCS重试子单-{vcsKind}-{isolationMode}",
            ParentTaskId = parent.Id,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "paseo",
            AllowedScopes = ["Src/**"],
            PublishImmediately = true
        });

        // 首次派发创建工作区并模拟在工作区内已产生局部修改后失败
        TaskItem claimed1 = board.TryClaimNextQueuedTask(_ => true)!;
        await coordinator.DispatchClaimedTaskAsync(claimed1, CancellationToken.None);

        TaskItem afterFirstDispatch = board.GetTaskDetail(child.Id)!.Task;
        Assert.False(string.IsNullOrWhiteSpace(afterFirstDispatch.WorktreePath));
        string firstWorkspace = afterFirstDispatch.WorktreePath!;
        Assert.True(Directory.Exists(firstWorkspace));
        File.WriteAllText(Path.Combine(firstWorkspace, "Src", "App.cs"), "// wip edit before failure\n", new UTF8Encoding(false));

        board.MarkBlockedOrFailed(child.Id, "模拟首次会话中途失败", isBlockedReport: false);
        Assert.Equal(Enum_TaskStatus.Failed, board.GetTaskDetail(child.Id)!.Task.Status);

        // 父单发送修复指导并触发受控重试
        msg.SendMessage(child.Id, new SendTaskMessageRequest
        {
            FromTaskId = parent.Id,
            SenderRole = Enum_MessageSenderRole.Agent,
            Kind = Enum_MessageKind.Instruction,
            Content = "继续基于现有修改补完单元测试"
        });
        TaskItem retried = await coordinator.RetryTaskAsync(
            child.Id,
            Enum_WorkflowRetryMode.ResumeFailedStep,
            CancellationToken.None,
            eventMessageOverride: "父单受控重试",
            eventDetail: $"{BoardCoreConsts.PARENT_ARBITRATION_RETRY_MARKER}|from_task={parent.Id}");
        Assert.Equal(Enum_TaskStatus.Queued, retried.Status);

        // 重派发：在已有工作区状态下幂等成功，不报错，并把父单未读 Instruction 自动内联到新会话 Prompt
        TaskItem claimed2 = board.TryClaimNextQueuedTask(_ => true)!;
        await coordinator.DispatchClaimedTaskAsync(claimed2, CancellationToken.None);

        TaskItem afterSecondDispatch = board.GetTaskDetail(child.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Running, afterSecondDispatch.Status);
        Assert.Equal(2, adapter.LaunchedRequests.Count);
        Assert.Contains("继续基于现有修改补完单元测试", adapter.LaunchedRequests[1].Prompt, StringComparison.Ordinal);
        Assert.False(string.IsNullOrWhiteSpace(afterSecondDispatch.WorktreePath));
        Assert.True(Directory.Exists(afterSecondDispatch.WorktreePath!));
        Assert.Contains(
            "wip edit before failure",
            File.ReadAllText(Path.Combine(afterSecondDispatch.WorktreePath!, "Src", "App.cs")),
            StringComparison.Ordinal);
    }

    // 行为: 顶层父单有代码改动且 AutoMerge=false 时拦截 PARENT_CODE_FIX_UNMERGED；--auto-merge true 合入回执准确；--auto-merge false 显式放行分支/隔离交付（全 6 VCS）
    [Theory]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task TopLevelParentCodeFix_UnmergedGate_AndAutoMergeOverrideReceipt_WorkAcrossAllSixVcsModes(
        Enum_VcsKind vcsKind,
        Enum_WorkspaceIsolationMode isolationMode)
    {
        (BoardProjectConfig config, TaskBoardService board, TaskGovernanceService gov, TaskMessageService msg, IVcsWorkspaceProvider provider, GitWorkspaceManager? gitManager) =
            await CreateVcsRuntimeAsync($"parent-gate-{vcsKind}-{isolationMode}", vcsKind, isolationMode);
        config.AutoMergeByDefault = true;
        config.RequireParentAuditRound = false;
        config.RequireTestBeforeSubmit = false;
        config.ReviewPolicy = Enum_ReviewPolicy.Agent;
        config.EnableAsyncSubmitVerification = true;
        config.RequireWaitMergeAfterSubmit = false;

        ControlledHarnessAdapter adapter = new("paseo");
        HarnessAdapterRegistry registry = new([adapter]);
        SessionWakeHub wakeHub = new(new BoardChangeNotifier());
        TaskExecutionCoordinator coordinator = new(
            board,
            gitManager,
            registry,
            wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            messageService: msg,
            governanceService: gov,
            vcsProvider: provider);
        BoardMcpToolDispatcher mcp = new(
            board,
            coordinator,
            registry,
            wakeHub,
            messageService: msg,
            governanceService: gov,
            vcsProvider: provider);

        // 1) 创建顶层父单（AutoMerge=false）+ 1 个已完成子单
        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = $"顶层父单-{vcsKind}-{isolationMode}",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AutoMerge = false,
            AdapterName = "paseo",
            AllowedScopes = ["Src/**"],
            PublishImmediately = false
        });
        TaskItem doneChild = board.CreateTask(new CreateTaskRequest
        {
            Title = "已完成子单",
            ParentTaskId = parent.Id,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "paseo",
            PublishImmediately = true
        });
        Assert.Equal(doneChild.Id, board.TryClaimNextQueuedTask(_ => true)!.Id);
        board.MarkCompletedManually(doneChild.Id, "commit-child-1", "子单已完成");
        board.PublishTask(parent.Id);

        TaskItem claimedParent = board.TryClaimNextQueuedTask(_ => true)!;
        Assert.Equal(parent.Id, claimedParent.Id);
        await coordinator.DispatchClaimedTaskAsync(claimedParent, CancellationToken.None);

        TaskItem runningParent = board.GetTaskDetail(parent.Id)!.Task;
        string workDir = runningParent.WorktreePath!;
        File.WriteAllText(Path.Combine(workDir, "Src", "App.cs"), "// parent wrap-up audit fix\n", new UTF8Encoding(false));

        // 2) 不传 autoMerge -> 命中 PARENT_CODE_FIX_UNMERGED 并给出二选一指引
        GovernanceGateException gateEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coordinator.SubmitTaskDeliverableAsync(parent.Id, "父单收尾修复", CancellationToken.None, skipTestCheck: true));
        Assert.Equal("PARENT_CODE_FIX_UNMERGED", gateEx.Code);
        Assert.Contains(gateEx.SuggestedActions, a => a.Contains("--auto-merge true", StringComparison.Ordinal));
        Assert.Contains(gateEx.SuggestedActions, a => a.Contains("--auto-merge false", StringComparison.Ordinal));

        // 3) 经 BoardMcpToolDispatcher 显式传 autoMerge=true -> 成功入队 MergeQueued，且回执 autoMerge/asyncVerificationQueued/message 全基于 effectiveAutoMerge（不与旧 Task.AutoMerge=false 矛盾！）
        string submitMergeRpc = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 10,
            method = "tools/call",
            @params = new
            {
                name = "board_submit_for_merge",
                arguments = new
                {
                    taskId = parent.Id,
                    summary = "父单收尾修复并合入主干",
                    autoMerge = true,
                    skipTestCheck = true
                }
            }
        });
        string? submitMergeResp = await mcp.HandleJsonRpcAsync(submitMergeRpc, CancellationToken.None);
        Assert.NotNull(submitMergeResp);
        using (JsonDocument doc = JsonDocument.Parse(submitMergeResp!))
        {
            Assert.False(doc.RootElement.GetProperty("result").GetProperty("isError").GetBoolean());
            string payloadText = doc.RootElement.GetProperty("result").GetProperty("content")[0].GetProperty("text").GetString()!;
            using JsonDocument payload = JsonDocument.Parse(payloadText);
            Assert.Equal("MergeQueued", payload.RootElement.GetProperty("status").GetString());
            Assert.True(payload.RootElement.GetProperty("autoMerge").GetBoolean());
            Assert.True(payload.RootElement.GetProperty("asyncVerificationQueued").GetBoolean());
            Assert.Contains("异步队列", payload.RootElement.GetProperty("message").GetString(), StringComparison.Ordinal);
        }

        // 4) 另一个顶层父单：显式传 autoMerge=false -> 放行分支/隔离交付，不抛 PARENT_CODE_FIX_UNMERGED
        // 先释放第 1 个父单占用（InPlaceBackup 模式单仓一次仅 1 个原地工作区）
        if (provider.Capabilities.UsesInPlaceWorkspace)
        {
            await provider.ReleaseIsolationAsync(board.GetTaskDetail(parent.Id)!.Task, deleteBranch: false, CancellationToken.None);
            board.ClearWorktreeLocation(parent.Id);
        }
        board.MarkCompletedManually(parent.Id, "merged-parent-1", "done");

        TaskItem parentBranchOnly = board.CreateTask(new CreateTaskRequest
        {
            Title = $"顶层父单分支交付-{vcsKind}-{isolationMode}",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AutoMerge = false,
            AdapterName = "paseo",
            AllowedScopes = ["Src/**"],
            PublishImmediately = false
        });
        TaskItem child2 = board.CreateTask(new CreateTaskRequest
        {
            Title = "子单2",
            ParentTaskId = parentBranchOnly.Id,
            PublishImmediately = true
        });
        Assert.Equal(child2.Id, board.TryClaimNextQueuedTask(_ => true)!.Id);
        board.MarkCompletedManually(child2.Id, "commit-child-2", "子单2完成");
        board.PublishTask(parentBranchOnly.Id);

        TaskItem claimedParent2 = board.TryClaimNextQueuedTask(_ => true)!;
        await coordinator.DispatchClaimedTaskAsync(claimedParent2, CancellationToken.None);
        string workDir2 = board.GetTaskDetail(parentBranchOnly.Id)!.Task.WorktreePath!;
        File.WriteAllText(Path.Combine(workDir2, "Src", "App.cs"), "// branch-only fix\n", new UTF8Encoding(false));

        string submitBranchRpc = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 11,
            method = "tools/call",
            @params = new
            {
                name = "board_submit_for_merge",
                arguments = new
                {
                    taskId = parentBranchOnly.Id,
                    summary = "显式确认仅保留分支/隔离交付",
                    autoMerge = false,
                    skipTestCheck = true
                }
            }
        });
        string? submitBranchResp = await mcp.HandleJsonRpcAsync(submitBranchRpc, CancellationToken.None);
        Assert.NotNull(submitBranchResp);
        using (JsonDocument doc = JsonDocument.Parse(submitBranchResp!))
        {
            Assert.False(doc.RootElement.GetProperty("result").GetProperty("isError").GetBoolean());
            string payloadText = doc.RootElement.GetProperty("result").GetProperty("content")[0].GetProperty("text").GetString()!;
            using JsonDocument payload = JsonDocument.Parse(payloadText);
            Assert.Equal("Done", payload.RootElement.GetProperty("status").GetString());
            Assert.False(payload.RootElement.GetProperty("autoMerge").GetBoolean());
            Assert.False(payload.RootElement.GetProperty("asyncVerificationQueued").GetBoolean());
            Assert.False(string.IsNullOrWhiteSpace(payload.RootElement.GetProperty("deliveredBranchHash").GetString()));
            Assert.Contains("交付", payload.RootElement.GetProperty("message").GetString(), StringComparison.Ordinal);
        }
    }

    private string CreateSubDir(string name)
    {
        string path = Path.Combine(_tempRoot, name);
        Directory.CreateDirectory(path);
        return path;
    }

    private (
        BoardProjectConfig Config,
        TaskBoardService Board,
        TaskMessageService MessageService,
        TaskGovernanceService GovernanceService,
        CollaborationWaitHub CollabHub,
        SessionWakeHub WakeHub) CreateCoreServices(string caseName)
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
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            AllowAgentSelfExpandScope = false,
            DispatchLaunchMaxRetries = 0,
            DispatchLaunchRetryBaseDelayMs = 0
        };

        BoardChangeNotifier notifier = new();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskMessageRepository msgRepo = new(dbPath);
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);

        TaskStorageService storage = new(taskRepo, config, notifier);
        TaskMessageService msgService = new(taskRepo, msgRepo, notifier);
        TaskGovernanceService govService = new(taskRepo, govRepo, config, storage, notifier, msgService);
        BoardRuntimeController runtime = new(config, notifier);
        TaskBoardService board = new(taskRepo, config, notifier, runtimeController: runtime, governanceService: govService);
        CollaborationWaitHub collabHub = new(board, msgService, notifier);
        SessionWakeHub wakeHub = new(notifier);
        return (config, board, msgService, govService, collabHub, wakeHub);
    }

    private async Task<(
        BoardProjectConfig Config,
        TaskBoardService Board,
        TaskGovernanceService Gov,
        TaskMessageService Msg,
        IVcsWorkspaceProvider Provider,
        GitWorkspaceManager? GitManager)> CreateVcsRuntimeAsync(
        string caseName,
        Enum_VcsKind vcsKind,
        Enum_WorkspaceIsolationMode isolationMode)
    {
        string repoDir = CreateSubDir($"{caseName}-repo");
        string dataDir = CreateSubDir($"{caseName}-data");
        string wtDir = CreateSubDir($"{caseName}-wt");
        Directory.CreateDirectory(Path.Combine(repoDir, "Src"));
        File.WriteAllText(Path.Combine(repoDir, "Src", "App.cs"), "// initial\n", new UTF8Encoding(false));

        BoardProjectConfig config = new()
        {
            RepositoryId = $"repo-{caseName}",
            RepositoryName = caseName,
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            VcsKind = vcsKind,
            WorkspaceIsolationMode = isolationMode,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            AllowAgentSelfExpandScope = false,
            AutoStageInScopeChangesOnVerifyOrSubmit = true,
            EnableWorkspaceGitHookGuards = false,
            DispatchLaunchMaxRetries = 0,
            DispatchLaunchRetryBaseDelayMs = 0
        };

        IVcsWorkspaceProvider provider;
        GitWorkspaceManager? gitManager = null;
        if (vcsKind == Enum_VcsKind.Git)
        {
            await TestGitHelper.InitRepoAsync(_runner, repoDir);
            await TestGitHelper.CommitAllAsync(_runner, repoDir, "init");
            gitManager = new GitWorkspaceManager(config, _runner);
            provider = new GitVcsWorkspaceProvider(gitManager, config, _runner);
        }
        else if (vcsKind == Enum_VcsKind.Svn)
        {
            FakeSvnRunner svnRunner = new(new Dictionary<string, byte[]>(StringComparer.OrdinalIgnoreCase)
            {
                ["Src/App.cs"] = File.ReadAllBytes(Path.Combine(repoDir, "Src", "App.cs"))
            });
            provider = new SvnWorkspaceProvider(config, svnRunner);
        }
        else
        {
            provider = new DirectorySnapshotWorkspaceProvider(config);
        }

        string dbPath = Path.Combine(dataDir, "board.db");
        BoardChangeNotifier notifier = new();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskMessageRepository msgRepo = new(dbPath);
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        TaskStorageService storage = new(taskRepo, config, notifier);
        TaskMessageService msgService = new(taskRepo, msgRepo, notifier);
        TaskGovernanceService govService = new(taskRepo, govRepo, config, storage, notifier, msgService);
        BoardRuntimeController runtime = new(config, notifier);
        TaskBoardService board = new(taskRepo, config, notifier, messageService: msgService, runtimeController: runtime, storageService: storage, governanceService: govService);
        return (config, board, govService, msgService, provider, gitManager);
    }

    private static async Task<HttpResponseMessage> PostJsonAsync(
        HttpClient client,
        string path,
        object payload,
        IDictionary<string, string>? headers = null)
    {
        using HttpRequestMessage req = new(HttpMethod.Post, path)
        {
            Content = new StringContent(JsonSerializer.Serialize(payload, WebJsonOptions), Encoding.UTF8, "application/json")
        };
        if (headers is not null)
        {
            foreach (KeyValuePair<string, string> kv in headers)
            {
                req.Headers.TryAddWithoutValidation(kv.Key, kv.Value);
            }
        }

        return await client.SendAsync(req);
    }

    private static async Task<CliTestHost> StartCliTestHostAsync(string userHome)
    {
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new ControlledHarnessAdapter(AdapterConsts.ADAPTER_PASEO)]);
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

        string baseUrl = app.Urls.First();
        HttpClient client = new() { BaseAddress = new Uri(baseUrl) };
        return new CliTestHost(app, client, manager, baseUrl);
    }

    private static async Task<(int ExitCode, string StdOut, string StdErr)> RunCliAsync(
        IReadOnlyList<string> args,
        string serverUrl,
        string userHome)
    {
        string baseDir = AppContext.BaseDirectory;
        string exeName = OperatingSystem.IsWindows() ? "agentboard.exe" : "agentboard";
        string besideTest = Path.Combine(baseDir, exeName);
        string cliBin = File.Exists(besideTest) ? besideTest : Path.Combine(baseDir, "agentboard.dll");
        bool viaDotnet = cliBin.EndsWith(".dll", StringComparison.OrdinalIgnoreCase);

        ProcessStartInfo psi = new()
        {
            FileName = viaDotnet ? "dotnet" : cliBin,
            WorkingDirectory = baseDir,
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

    private sealed class CliTestHost(
        WebApplication app,
        HttpClient client,
        BoardRepositoryManager manager,
        string baseUrl) : IAsyncDisposable
    {
        public BoardRepositoryManager Manager => manager;
        public HttpClient Client => client;
        public string BaseUrl => baseUrl;

        public async ValueTask DisposeAsync()
        {
            client.Dispose();
            await app.StopAsync();
            await app.DisposeAsync();
            await manager.DisposeAsync();
        }
    }

    private sealed class ControlledHarnessAdapter(string name) : IHarnessAdapter
    {
        private int _seq;
        public string Name => name;
        public bool IsAvailable => true;
        public string StatusSummary => "ready";
        public bool SupportsSessionResume { get; set; } = true;
        public bool SupportsLiveSteering { get; set; } = false;
        public HarnessCapabilities Capabilities => new()
        {
            DisplayName = name,
            SupportsSessionResume = SupportsSessionResume,
            SupportsLiveSteering = SupportsLiveSteering
        };
        public bool SendPromptResult { get; set; } = true;
        public Enum_SessionRunState DefaultRunState { get; set; } = Enum_SessionRunState.Idle;
        public Func<string, Enum_SessionRunState>? OnGetStatus { get; set; }
        public Func<AdapterLaunchRequest, CancellationToken, Task>? OnLaunchAsync { get; set; }

        public List<(string SessionId, string Prompt)> SentPrompts { get; } = [];
        public List<(string SessionId, string Prompt)> LiveSteeringPrompts { get; } = [];
        public List<AdapterLaunchRequest> LaunchedRequests { get; } = [];
        public List<string> LaunchedSessionIds { get; } = [];

        public async Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            LaunchedRequests.Add(request);
            if (OnLaunchAsync is not null)
            {
                await OnLaunchAsync(request, cancellationToken).ConfigureAwait(false);
            }

            string id = $"{name}-session-{Interlocked.Increment(ref _seq)}";
            LaunchedSessionIds.Add(id);
            return new AdapterLaunchResult
            {
                SessionId = id,
                SessionTitle = request.SessionTitle,
                OpenHint = id
            };
        }

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            SentPrompts.Add((sessionId, prompt));
            return Task.FromResult(SendPromptResult);
        }

        public Task<bool> SendLiveSteeringPromptAsync(string sessionId, string prompt, CancellationToken cancellationToken = default)
        {
            LiveSteeringPrompts.Add((sessionId, prompt));
            return Task.FromResult(SendPromptResult);
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
        {
            Enum_SessionRunState state = OnGetStatus is not null ? OnGetStatus(sessionId) : DefaultRunState;
            return Task.FromResult(new AdapterSessionStatus { RunState = state, OpenHint = sessionId });
        }

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class FakeSvnRunner(Dictionary<string, byte[]> baseFiles) : IProcessRunner
    {
        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            if (arguments.Count > 0 && string.Equals(arguments[0], "info", StringComparison.OrdinalIgnoreCase))
            {
                return Task.FromResult(new CommandExecutionResult
                {
                    ExitCode = 0,
                    StandardOutput = "Revision: 100\n"
                });
            }

            if (arguments.Count > 0 && string.Equals(arguments[0], "export", StringComparison.OrdinalIgnoreCase))
            {
                return Task.FromResult(new CommandExecutionResult
                {
                    ExitCode = 1,
                    StandardError = "simulated export fallback"
                });
            }

            return Task.FromResult(new CommandExecutionResult { ExitCode = 0 });
        }

        public Task<RawCommandExecutionResult> RunRawBytesAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            ProcessExecutionOptions? options,
            CancellationToken cancellationToken)
        {
            if (arguments.Count >= 4 &&
                string.Equals(arguments[0], "cat", StringComparison.OrdinalIgnoreCase) &&
                string.Equals(arguments[1], "-r", StringComparison.OrdinalIgnoreCase) &&
                string.Equals(arguments[2], "BASE", StringComparison.OrdinalIgnoreCase))
            {
                string target = arguments[3].TrimEnd('@').Replace('\\', '/');
                if (baseFiles.TryGetValue(target, out byte[]? bytes))
                {
                    return Task.FromResult(new RawCommandExecutionResult
                    {
                        ExitCode = 0,
                        StandardOutputBytes = [.. bytes]
                    });
                }

                return Task.FromResult(new RawCommandExecutionResult
                {
                    ExitCode = 1,
                    StandardError = $"not found: {target}"
                });
            }

            return Task.FromResult(new RawCommandExecutionResult { ExitCode = 0, StandardOutputBytes = [] });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken) =>
            Task.FromResult(new CommandExecutionResult { ExitCode = 0 });
    }
}
