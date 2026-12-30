using System.Collections.Concurrent;
using System.Text;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Protocol;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.AspNetCore.Http;
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

/// <summary>
/// AgentBoard v0.13.0 服务层全链路端到端回归测试（零依赖 Pkg-W3-1）：
/// 1) 事件驱动多子单闭环（覆盖全部 5-Harness 能力矩阵：Paseo / DeepSeek Harness RemoteBridge / Claude Code / Codex / Antigravity），零定时巡检；
/// 2) 工具脚本故障转交（faultKind=tool_script）+ 协调者 wf retry-step 回退上游重跑 + 双 403 防线（子会话伪造父单 sessionId 403、协调者越权/前跳 RequiredHuman 403）；
/// 3) 全 6-VCS（Git / SVN / Directory × Isolated / InPlaceBackup）端到端闭环：同树指纹测试短路、TaskContextHydrator 符号行号地图、TaskPromptBuilder 工作流 1 行前置交付与单次存储目录、Reuse 双产物冷启回退；
/// 4) wfd_* 非阻塞委派热插话（wf steer --live 与安全降级）、仓外 amendments.md 自动注入与 DELEGATION_COMPLETED 终态直投回调。
/// </summary>
public sealed class V013EndToEndOrchestrationTests : IDisposable
{
    private readonly string _tempRoot;

    public V013EndToEndOrchestrationTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-v013-e2e-{Guid.NewGuid():N}");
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
            // 忽略临时目录清理句柄延迟。
        }
    }

    // 行为: 事件驱动多子单全链路闭环（覆盖 5-Harness 能力矩阵）：create-batch 顶层 parentTaskId 继承 -> 扩范围自动唤醒 Paseo 主管（验证 Antigravity 降级、Claude/Codex Running 不双启、RemoteBridge 热插话）-> approve-expand 唤醒空闲/运行施工会话 -> 看门狗两段持久化 -> 全部子单终态唤醒父单（全程 0 定时巡检）
    [Fact]
    public async Task EventDrivenMultiChildLifecycle_CoversAllFiveHarnesses_WithZeroPolling()
    {
        using E2EOrchestrationHarness h = new(_tempRoot, Enum_VcsKind.Directory, usesInPlaceWorkspace: false, registerAllFiveHarnesses: true);
        h.Config.ArbitrationBurstCooldownSeconds = 0;
        h.Config.OrchestratorEventDebounceSeconds = 0;
        h.Config.ChildIdleNudgeAfterSeconds = 90;
        h.Config.ChildIdleEscalateAfterSeconds = 180;
        h.Config.ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared;
        h.Config.AllowAgentSelfExpandScope = false;

        // 1) 创建 PlanOnly 父单，并使用 create-batch 顶层 defaultParentTaskId 批量建子单
        TaskItem parent = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "v0.13.0 事件驱动总父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            PublishImmediately = false
        });

        IReadOnlyList<TaskItem> children = h.BoardService.CreateTaskBatch(
            [
                new BatchTaskSpec
                {
                    TempKey = "child-a",
                    Title = "子单A-Codex施工",
                    AdapterName = AdapterConsts.ADAPTER_CODEX,
                    AllowedScopes = ["Src/A.cs"],
                    PublishImmediately = true
                },
                new BatchTaskSpec
                {
                    TempKey = "child-b",
                    Title = "子单B-RemoteBridge施工",
                    AdapterName = "dsh",
                    AllowedScopes = ["Src/B.cs"],
                    PublishImmediately = true
                }
            ],
            defaultParentTaskId: parent.Id,
            out string? batchToken,
            creatorSessionId: "orch-paseo-lead",
            creatorAdapterName: AdapterConsts.ADAPTER_PASEO);

        Assert.False(string.IsNullOrWhiteSpace(batchToken));
        Assert.Equal(2, children.Count);
        Assert.All(children, c =>
        {
            Assert.Equal(parent.Id, c.ParentTaskId);
            Assert.Equal("orch-paseo-lead", c.CreatorSessionId);
            Assert.True(OrchestratorTokenHelper.VerifyToken(batchToken, c.OrchestratorTokenHash));
        });

        // 绑定常驻 Paseo 主管会话并发布父单（已有子单，无 0 子单 warning）
        h.BoardService.BindWaitingSession(
            parent.Id,
            "orch-paseo-lead",
            "Paseo 常驻主管",
            adapterName: AdapterConsts.ADAPTER_PASEO,
            out string? parentToken,
            out string? bindWarning);
        Assert.False(string.IsNullOrWhiteSpace(parentToken));
        Assert.Null(bindWarning);
        h.BoardService.PublishTask(parent.Id, out string? publishWarning);
        Assert.Null(publishWarning);

        TaskItem childA = children[0];
        TaskItem childB = children[1];

        // 认领并绑定两个子单的施工会话：childA(codex Idle)，childB(dsh Running)
        h.BoardService.TryClaimNextQueuedTask(t => t.Id == childA.Id);
        h.BoardService.BindExecutionContext(childA.Id, "worker-codex-a", childA.Title, "task/a", h.RepoRoot, adapterName: AdapterConsts.ADAPTER_CODEX);
        h.BoardService.TryClaimNextQueuedTask(t => t.Id == childB.Id);
        h.BoardService.BindExecutionContext(childB.Id, "worker-dsh-b", childB.Title, "task/b", h.RepoRoot, adapterName: "dsh");

        h.Adapters[AdapterConsts.ADAPTER_PASEO].SessionStates["orch-paseo-lead"] = Enum_SessionRunState.Idle;
        h.Adapters[AdapterConsts.ADAPTER_CODEX].SessionStates["worker-codex-a"] = Enum_SessionRunState.Idle;
        h.Adapters["dsh"].SessionStates["worker-dsh-b"] = Enum_SessionRunState.Running;

        // 2) childA 申请扩范围 -> 发射事件并由事件总线自动唤醒 Paseo 主管
        List<ParentEscalationEvent> govEvents = [];
        h.GovernanceService.ParentEscalationRaised += govEvents.Add;

        var (pendingRevA, autoApprovedA, _) = h.GovernanceService.RequestExpandScope(
            childA.Id,
            ["Src/SharedHelper.cs"],
            "需要同步更新公共帮助类");
        Assert.False(autoApprovedA);
        Assert.True(h.GovernanceService.HasPendingScopeExpansion(childA.Id));

        ParentEscalationEvent scopeEvtA = Assert.Single(govEvents, e => e.ChildTaskId == childA.Id);
        Assert.Equal(parent.Id, scopeEvtA.ParentTaskId);
        Assert.Equal("scope_expand", scopeEvtA.EventGroup);
        Assert.Contains("Src/SharedHelper.cs", scopeEvtA.AddedPaths);

        bool wokePaseoLead = await h.EscalationCoordinator.TryWakeParentDesignerAsync(scopeEvtA, CancellationToken.None);
        Assert.True(wokePaseoLead);
        Assert.Single(h.Adapters[AdapterConsts.ADAPTER_PASEO].SentFollowups, x => x.SessionId == "orch-paseo-lead");
        Assert.Contains("Src/SharedHelper.cs", h.Adapters[AdapterConsts.ADAPTER_PASEO].SentFollowups[0].Prompt, StringComparison.Ordinal);

        // 3) 校验 5-Harness 主管唤醒能力矩阵：
        //    (a) Antigravity（不支持 resume/liveSteering）-> 跳过并写 OrchestratorWakeDegraded SystemNotice
        TaskItem agParent = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "AG父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = AdapterConsts.ADAPTER_ANTIGRAVITY,
            PublishImmediately = false
        });
        h.BoardService.RegisterSourceSessionForWrapUp(agParent.Id, "ag-lead-1", "AG主管", adapterName: AdapterConsts.ADAPTER_ANTIGRAVITY);
        TaskItem agChild = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "AG子单",
            ParentTaskId = agParent.Id,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            PublishImmediately = true
        });
        bool agWoke = await h.EscalationCoordinator.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = agParent.Id,
            ChildTaskId = agChild.Id,
            ChildTaskTitle = agChild.Title,
            EscalationKind = "CHILD_SCOPE_EXPAND_REQUESTED",
            Summary = "AG 降级测试",
            AddedPaths = ["Src/X.cs"]
        }, CancellationToken.None);
        Assert.False(agWoke);
        Assert.Empty(h.Adapters[AdapterConsts.ADAPTER_ANTIGRAVITY].SentFollowups);
        Assert.Empty(h.Adapters[AdapterConsts.ADAPTER_ANTIGRAVITY].LiveSteerings);
        Assert.Contains(
            h.BoardService.GetTaskDetail(agChild.Id)!.Events,
            e => e.Kind == Enum_EventKind.SystemNotice &&
                 (e.Detail?.Contains("OrchestratorWakeDegraded", StringComparison.Ordinal) ?? false));

        //    (b) Claude Code & Codex Running 态（SupportsSessionResume=true, SupportsLiveSteering=false）-> 绝不并发双启 SendPromptToSessionAsync，转延后补投
        h.EscalationCoordinator.DeferredWakePollDelay = TimeSpan.FromMilliseconds(20);
        h.EscalationCoordinator.MaxDeferredWakeAttempts = 12;

        foreach (string cliAdapterName in new[] { AdapterConsts.ADAPTER_CLAUDE_CODE, AdapterConsts.ADAPTER_CODEX })
        {
            ControllableHarnessAdapter cliAdapter = h.Adapters[cliAdapterName];
            string leadSid = $"{cliAdapterName}-lead-running";
            cliAdapter.SessionStates[leadSid] = Enum_SessionRunState.Running;

            TaskCompletionSource<string> deferredDelivered = new(TaskCreationOptions.RunContinuationsAsynchronously);
            cliAdapter.OnSendPrompt = (sid, _) =>
            {
                if (string.Equals(sid, leadSid, StringComparison.Ordinal))
                {
                    deferredDelivered.TrySetResult(sid);
                }
            };

            TaskItem cliOrphan = h.BoardService.CreateTask(new CreateTaskRequest
            {
                Title = $"{cliAdapterName}防双启孤儿单",
                AdapterName = cliAdapterName,
                CreatorSessionId = leadSid,
                CreatorAdapterName = cliAdapterName,
                PublishImmediately = true
            });

            bool immediateResult = await h.EscalationCoordinator.TryWakeParentDesignerAsync(new ParentEscalationEvent
            {
                ParentTaskId = 0,
                ChildTaskId = cliOrphan.Id,
                ChildTaskTitle = cliOrphan.Title,
                EscalationKind = "CHILD_SCOPE_EXPAND_REQUESTED",
                Summary = $"{cliAdapterName} Running 防双启",
                AddedPaths = ["Src/Safe.cs"]
            }, CancellationToken.None);

            Assert.False(immediateResult);
            Assert.DoesNotContain(cliAdapter.SentFollowups, x => x.SessionId == leadSid);
            Assert.Empty(cliAdapter.LiveSteerings);

            // 主管转 Idle 后延后队列自动投送成功
            cliAdapter.SessionStates[leadSid] = Enum_SessionRunState.Idle;
            string deliveredSid = await deferredDelivered.Task.WaitAsync(TimeSpan.FromSeconds(5));
            Assert.Equal(leadSid, deliveredSid);
            cliAdapter.OnSendPrompt = null;
        }

        //    (c) DeepSeek Harness RemoteBridge ("dsh", SupportsLiveSteering=true) Running 态 -> 直接走 SendLiveSteeringPromptAsync
        h.Adapters["dsh"].SessionStates["dsh-lead-running"] = Enum_SessionRunState.Running;
        TaskItem dshOrphan = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "DSH热插话单",
            AdapterName = "dsh",
            CreatorSessionId = "dsh-lead-running",
            CreatorAdapterName = "dsh",
            PublishImmediately = true
        });
        bool dshLiveWoke = await h.EscalationCoordinator.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = 0,
            ChildTaskId = dshOrphan.Id,
            ChildTaskTitle = dshOrphan.Title,
            EscalationKind = "CHILD_WAITING_APPROVAL",
            ApprovalMode = nameof(WorkflowApprovalMode.OrchestratorOrHuman),
            Summary = "等待 DSH 主管放行"
        }, CancellationToken.None);
        Assert.True(dshLiveWoke);
        Assert.Single(h.Adapters["dsh"].LiveSteerings, x => x.SessionId == "dsh-lead-running");

        // 4) 主管批准 childA 与 childB 扩范围 -> 空闲 Codex 施工会话自动走 SendPromptToSessionAsync，运行中 DSH 施工会话自动走 SendLiveSteeringPromptAsync
        (TaskScopeRevision approvedRevA, IReadOnlyList<string> newlyAddedA) = h.GovernanceService.ApproveExpandScope(
            childA.Id,
            pendingRevisionId: pendingRevA.Id,
            approvalText: "批准扩展公共帮助类",
            approvedBy: "orch-paseo-lead",
            approvalSource: "orchestrator:parent_session:orch-paseo-lead");
        Assert.False(h.GovernanceService.HasPendingScopeExpansion(childA.Id));

        bool wokeWorkerA = await h.EscalationCoordinator.TryWakeWorkerAfterScopeApprovedAsync(
            childA.Id,
            approvedRevA,
            newlyAddedA,
            CancellationToken.None);
        Assert.True(wokeWorkerA);
        Assert.Single(h.Adapters[AdapterConsts.ADAPTER_CODEX].SentFollowups, x => x.SessionId == "worker-codex-a");

        var (pendingRevB, _, _) = h.GovernanceService.RequestExpandScope(childB.Id, ["Src/ExtraB.cs"], "补充文件 B");
        (TaskScopeRevision approvedRevB, IReadOnlyList<string> newlyAddedB) = h.GovernanceService.ApproveExpandScope(
            childB.Id,
            pendingRevisionId: pendingRevB.Id,
            approvalText: "批准 B",
            approvedBy: "orch-paseo-lead",
            approvalSource: "orchestrator:parent_session:orch-paseo-lead");

        bool wokeWorkerB = await h.EscalationCoordinator.TryWakeWorkerAfterScopeApprovedAsync(
            childB.Id,
            approvedRevB,
            newlyAddedB,
            CancellationToken.None);
        Assert.True(wokeWorkerB);
        Assert.Single(h.Adapters["dsh"].LiveSteerings, x => x.SessionId == "worker-dsh-b");

        // 5) 服务端空闲看门狗（零自建定时巡检）在 childA 静止超时后先轻推、再升级唤醒 Paseo 主管
        DateTimeOffset t0 = new(2026, 7, 1, 9, 0, 0, TimeSpan.Zero);
        h.WorkflowRepo.InsertRun(new WorkflowRunRecord
        {
            RunId = "wft-e2e-idle-1",
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = childA.Id,
            RepoId = h.Config.RepositoryId,
            WorkflowId = "builtin:direct-feature",
            WorkflowName = "direct-feature",
            WorkflowSourceSha256 = "sha-e2e",
            CompiledGraphJson = "{}",
            Status = WorkflowRunStatus.Running,
            CurrentStepId = "implement",
            CurrentExecutionId = "exec-e2e-idle-1",
            CurrentStepToken = "tok-e2e-idle-1",
            SessionId = "worker-codex-a",
            AdapterName = AdapterConsts.ADAPTER_CODEX,
            CreatedAtUtc = t0,
            UpdatedAtUtc = t0
        });
        h.WorkflowRepo.InsertStepExecution(new WorkflowStepExecutionRecord
        {
            ExecutionId = "exec-e2e-idle-1",
            RunId = "wft-e2e-idle-1",
            Sequence = 1,
            StepId = "implement",
            StepKind = WorkflowStepKind.Agent,
            StepToken = "tok-e2e-idle-1",
            Status = WorkflowStepExecutionStatus.Running,
            SessionId = "worker-codex-a",
            AdapterName = AdapterConsts.ADAPTER_CODEX,
            StartedAtUtc = t0
        });

        ExternalSessionMonitorBackgroundService monitor = new(
            h.BoardService,
            h.Coordinator,
            h.CollaborationWaitHub,
            h.MergeWaitHub,
            h.TestQueueService,
            NullLogger<ExternalSessionMonitorBackgroundService>.Instance,
            wakeHub: h.WakeHub,
            governanceService: h.GovernanceService,
            escalationCoordinator: h.EscalationCoordinator,
            workflowRunRepository: h.WorkflowRepo,
            adapterRegistry: h.AdapterRegistry);

        await monitor.PollManagedSessionHealthAsync(t0);
        await monitor.PollManagedSessionHealthAsync(t0.AddSeconds(95));
        Assert.NotNull(h.WorkflowRepo.GetStepExecution("exec-e2e-idle-1")!.IdleNudgedAtUtc);

        await monitor.PollManagedSessionHealthAsync(t0.AddSeconds(190));
        Assert.NotNull(h.WorkflowRepo.GetStepExecution("exec-e2e-idle-1")!.IdleEscalatedAtUtc);
        Assert.Contains(
            h.Adapters[AdapterConsts.ADAPTER_PASEO].SentFollowups,
            x => x.SessionId == "orch-paseo-lead" && x.Prompt.Contains("CHILD_SESSION_IDLE_STALL", StringComparison.Ordinal));

        // 6) 全部子单进入终态 Done -> 触发 ALL_CHILDREN_TERMINAL 自动唤醒父单 Paseo 主管收尾
        h.BoardService.MarkCompletedManually(childA.Id, "commit-a", "子单A完成");
        h.BoardService.MarkCompletedManually(childB.Id, "commit-b", "子单B完成");
        Assert.Equal(Enum_TaskStatus.Done, h.BoardService.GetTask(childA.Id)!.Status);
        Assert.Equal(Enum_TaskStatus.Done, h.BoardService.GetTask(childB.Id)!.Status);

        bool wokeTerminal = await h.EscalationCoordinator.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = parent.Id,
            ChildTaskId = childB.Id,
            ChildTaskTitle = childB.Title,
            EscalationKind = "ALL_CHILDREN_TERMINAL",
            Summary = "父单名下全部 2 个子单已到达终态"
        }, CancellationToken.None);
        Assert.True(wokeTerminal);
        Assert.Contains(
            h.Adapters[AdapterConsts.ADAPTER_PASEO].SentFollowups,
            x => x.SessionId == "orch-paseo-lead" &&
                 x.Prompt.Contains("ALL_CHILDREN_TERMINAL", StringComparison.Ordinal) &&
                 x.Prompt.Contains($"agentboard task get {parent.Id}", StringComparison.Ordinal));
    }

    // 行为: 工具故障转交（faultKind=tool_script）+ 协调者 wf retry-step 回退上游步骤重跑闭环；同步强验子会话伪造父单 sessionId 403 与协调者越权/前跳 RequiredHuman 403
    [Fact]
    public async Task ToolFaultHandoff_AndOrchestratorRetryStep_RecoversFromUpstreamAndBlocks403Bypass()
    {
        using E2EOrchestrationHarness h = new(_tempRoot, Enum_VcsKind.Directory, usesInPlaceWorkspace: false);
        h.Config.ArbitrationBurstCooldownSeconds = 0;
        h.Config.OrchestratorEventDebounceSeconds = 0;

        const string yaml = """
            schemaVersion: 1
            id: e2e-tool-fault-recovery
            name: 工具故障转交与上游重跑闭环
            entry: prepare
            steps:
              - id: prepare
                kind: agent
                workspace: read_only
                prompt: 校验生成脚本与构建依赖
                next: implement
              - id: implement
                kind: agent
                workspace: isolated
                prompt: 执行脚本并输出产物
                outputs:
                  - path: generated-output.md
                    required: true
                exitConditions:
                  checks:
                    - kind: required_outputs
                next: stage_gate
              - id: stage_gate
                kind: approval
                approvalMode: orchestrator_or_human
                maxIterations: 3
                onApprove: human_gate
                onReject: prepare
                onMaxIterations: $escalate
              - id: human_gate
                kind: approval
                approvalMode: required_human
                maxIterations: 3
                onApprove: deliver
                onReject: implement
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("e2e-tool-fault-recovery", yaml);

        TaskItem parent = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "故障恢复父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            CreatorSessionId = "orch-lead-fault",
            CreatorAdapterName = AdapterConsts.ADAPTER_PASEO,
            PublishImmediately = false
        });
        h.BoardService.BindWaitingSession(
            parent.Id,
            "orch-lead-fault",
            "Paseo 主管",
            adapterName: AdapterConsts.ADAPTER_PASEO,
            out string? parentPlainToken,
            out _);
        Assert.False(string.IsNullOrWhiteSpace(parentPlainToken));

        TaskItem child = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "脚本生成子单",
            ParentTaskId = parent.Id,
            WorkflowId = "repo:e2e-tool-fault-recovery",
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            Model = "model-a",
            PublishImmediately = true
        });

        List<ParentEscalationEvent> workflowEscalations = [];
        h.WorkflowCoordinator.OrchestratorEscalationRaised += workflowEscalations.Add;

        // 1) 派发子单，完成 prepare -> 进入 implement
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        string runId = h.BoardService.GetTask(child.Id)!.WorkflowRunId!;
        WorkflowRunRecord runPrepare = h.WorkflowRepo.GetRun(runId)!;
        WorkflowTaskOperationResult enterImpl = await h.WorkflowCoordinator.AdvanceFromAgentAsync(
            runId,
            new WorkflowAdvanceRequest { StepToken = runPrepare.CurrentStepToken!, Summary = "准备完毕" },
            CancellationToken.None);
        Assert.True(enterImpl.Succeeded);
        Assert.Equal("implement", enterImpl.Run!.CurrentStepId);

        string workerSessionId = h.BoardService.GetTask(child.Id)!.SessionId!;
        string workerWorktree = h.BoardService.GetTask(child.Id)!.WorktreePath!;

        // 2) 子单在缺少必需产物 generated-output.md 时上报 faultKind="tool_script" -> 转交父单主管而非卡死 exitConditions
        WorkflowTaskOperationResult faultHandoff = await h.WorkflowCoordinator.AdvanceFromAgentAsync(
            runId,
            new WorkflowAdvanceRequest
            {
                StepToken = enterImpl.Run.CurrentStepToken!,
                Succeeded = false,
                Summary = "tools/codegen.py 缺少依赖导致退出码 2"
            },
            faultKind: "tool_script",
            CancellationToken.None);
        Assert.True(faultHandoff.Succeeded);
        Assert.Equal(WorkflowRunStatus.Escalated, faultHandoff.Run!.Status);

        ParentEscalationEvent faultEvt = Assert.Single(workflowEscalations, e => e.EscalationKind == "CHILD_TOOL_FAULT_HANDOFF");
        Assert.Equal(parent.Id, faultEvt.ParentTaskId);
        Assert.Equal("tool_script", faultEvt.FaultKind);
        Assert.Equal("implement", faultEvt.StepId);

        bool wokeLead = await h.EscalationCoordinator.TryWakeParentDesignerAsync(faultEvt, CancellationToken.None);
        Assert.True(wokeLead);
        Assert.Contains(
            h.Adapters[AdapterConsts.ADAPTER_PASEO].SentFollowups,
            x => x.SessionId == "orch-lead-fault" && x.Prompt.Contains($"wf retry-step {runId}", StringComparison.Ordinal));

        // 3) 安全防线 A：施工子会话伪造父单 sessionId（无令牌或错令牌）或从子单隔离区发起 -> 均返回 403
        GovernanceGateException spoofMissingTok = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            h.WorkflowCoordinator.RetryStepAsync(
                runId,
                new WorkflowRetryStepRequest
                {
                    StepId = "prepare",
                    Reason = "伪造父单会话无令牌",
                    Caller = new OrchestratorCallerIdentity(CallerSessionId: "orch-lead-fault", OrchestratorToken: null)
                }));
        Assert.Equal(CliErrorCodes.ORCHESTRATOR_TOKEN_INVALID, spoofMissingTok.Code);
        Assert.Equal(StatusCodes.Status403Forbidden, BoardExceptionClassifier.Classify(spoofMissingTok, BoardExceptionSurface.McpOrCli).HttpStatusCode);
        Assert.Equal(CliExitCodes.Forbidden, CliExitCodes.FromHttpStatusAndErrorCode(403, spoofMissingTok.Code));

        GovernanceGateException spoofWrongTok = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            h.WorkflowCoordinator.RetryStepAsync(
                runId,
                new WorkflowRetryStepRequest
                {
                    StepId = "prepare",
                    Reason = "伪造父单会话错令牌",
                    Caller = new OrchestratorCallerIdentity(CallerSessionId: "orch-lead-fault", OrchestratorToken: "abt_forged_token_xyz")
                }));
        Assert.Equal(CliErrorCodes.ORCHESTRATOR_TOKEN_INVALID, spoofWrongTok.Code);

        GovernanceGateException workerDirectCall = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            h.WorkflowCoordinator.RetryStepAsync(
                runId,
                new WorkflowRetryStepRequest
                {
                    StepId = "prepare",
                    Reason = "子会话直调",
                    Caller = new OrchestratorCallerIdentity(CallerSessionId: workerSessionId, OrchestratorToken: parentPlainToken)
                }));
        Assert.Equal(CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN, workerDirectCall.Code);

        GovernanceGateException cwdEscapeCall = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            h.WorkflowCoordinator.RetryStepAsync(
                runId,
                new WorkflowRetryStepRequest
                {
                    StepId = "prepare",
                    Reason = "子单隔离区目录提权",
                    Caller = new OrchestratorCallerIdentity(
                        CallerSessionId: "orch-lead-fault",
                        CallerCwd: Path.Combine(workerWorktree, "sub"),
                        OrchestratorToken: parentPlainToken)
                }));
        Assert.Equal(CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN, cwdEscapeCall.Code);

        // 4) 合法父单主管持有能力令牌调用 RetryStepAsync 回退到上游祖先步骤 prepare 重跑
        OrchestratorCallerIdentity validLead = new(
            CallerSessionId: "orch-lead-fault",
            CallerCwd: h.RepoRoot,
            OrchestratorToken: parentPlainToken);

        WorkflowTaskOperationResult retriedPrepare = await h.WorkflowCoordinator.RetryStepAsync(
            runId,
            new WorkflowRetryStepRequest
            {
                StepId = "prepare",
                Reason = "已修复 codegen.py，回退上游 prepare 重跑",
                Caller = validLead
            });
        Assert.True(retriedPrepare.Succeeded);
        Assert.Equal("prepare", retriedPrepare.Run!.CurrentStepId);
        Assert.Equal(WorkflowRunStatus.Running, retriedPrepare.Run.Status);

        // 重跑 prepare -> 落盘必需产物 -> 推进 implement -> 进入 stage_gate (OrchestratorOrHuman)
        WorkflowRunRecord runPrepare2 = h.WorkflowRepo.GetRun(runId)!;
        WorkflowTaskOperationResult toImpl2 = await h.WorkflowCoordinator.AdvanceFromAgentAsync(
            runId,
            new WorkflowAdvanceRequest { StepToken = runPrepare2.CurrentStepToken!, Summary = "二次准备通过" },
            CancellationToken.None);
        Assert.True(toImpl2.Succeeded);
        Assert.Equal("implement", toImpl2.Run!.CurrentStepId);

        File.WriteAllText(
            Path.Combine(toImpl2.Run.StorageDirPath!, "generated-output.md"),
            "# Generated OK\n",
            new UTF8Encoding(false));

        WorkflowTaskOperationResult toStageGate = await h.WorkflowCoordinator.AdvanceFromAgentAsync(
            runId,
            new WorkflowAdvanceRequest { StepToken = toImpl2.Run.CurrentStepToken!, Summary = "脚本执行成功" },
            CancellationToken.None);
        Assert.True(toStageGate.Succeeded);
        Assert.Equal("stage_gate", toStageGate.Run!.CurrentStepId);
        Assert.Equal(WorkflowRunStatus.WaitingApproval, toStageGate.Run.Status);

        // 主管放行 OrchestratorOrHuman 阶段审批 -> 进入 human_gate (RequiredHuman)
        WorkflowTaskOperationResult toHumanGate = await h.WorkflowCoordinator.ResolveApprovalByOrchestratorAsync(
            runId,
            new WorkflowOrchestratorApprovalRequest
            {
                Approved = true,
                Note = "阶段验收通过",
                Caller = validLead
            });
        Assert.True(toHumanGate.Succeeded);
        Assert.Equal("human_gate", toHumanGate.Run!.CurrentStepId);
        Assert.Equal(WorkflowRunStatus.WaitingApproval, toHumanGate.Run.Status);

        // 5) 安全防线 B：协调者尝试直接放行 RequiredHuman -> 403 APPROVAL_REQUIRES_HUMAN；尝试前跳绕过 RequiredHuman -> 拒绝
        GovernanceGateException reqHumanErr = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            h.WorkflowCoordinator.ResolveApprovalByOrchestratorAsync(
                runId,
                new WorkflowOrchestratorApprovalRequest
                {
                    Approved = true,
                    Note = "企图代批 RequiredHuman",
                    Caller = validLead
                }));
        Assert.Equal(CliErrorCodes.APPROVAL_REQUIRES_HUMAN, reqHumanErr.Code);
        Assert.Equal(StatusCodes.Status403Forbidden, BoardExceptionClassifier.Classify(reqHumanErr, BoardExceptionSurface.RestApi).HttpStatusCode);
        Assert.Equal(CliExitCodes.Forbidden, CliExitCodes.FromHttpStatusAndErrorCode(403, reqHumanErr.Code));

        WorkflowTaskOperationResult forwardJumpDeliver = await h.WorkflowCoordinator.RetryStepAsync(
            runId,
            new WorkflowRetryStepRequest
            {
                StepId = "deliver",
                Reason = "企图前跳绕过人工门禁",
                Caller = validLead
            });
        Assert.False(forwardJumpDeliver.Succeeded);

        // 人类受信任 UI 通道最终批准 -> 交付完成
        WorkflowTaskOperationResult uiDone = await h.WorkflowCoordinator.ResolveApprovalByOrchestratorAsync(
            runId,
            new WorkflowOrchestratorApprovalRequest
            {
                Approved = true,
                Note = "人类最终批准",
                Caller = new OrchestratorCallerIdentity(IsTrustedUiChannel: true)
            });
        Assert.True(uiDone.Succeeded);
        Assert.Equal(WorkflowRunStatus.Completed, uiDone.Run!.Status);
        Assert.Equal(Enum_TaskStatus.Done, h.BoardService.GetTask(child.Id)!.Status);
    }

    // 行为: 全 6-VCS（Git/SVN/Directory × Isolated/InPlaceBackup）端到端验证：同树指纹测试短路 + TaskContextHydrator 符号行号地图 + TaskPromptBuilder 1 行前置交付与单次存储目录 + Reuse 双产物冷启回退
    [Theory]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task AllSixVcsModes_EndToEnd_TreeReuse_SymbolMap_WorkflowPromptSlimming_AndReuseColdFallback(
        Enum_VcsKind vcsKind,
        Enum_WorkspaceIsolationMode isolationMode)
    {
        bool usesInPlace = isolationMode == Enum_WorkspaceIsolationMode.InPlaceBackup;
        using E2EOrchestrationHarness h = new(_tempRoot, vcsKind, usesInPlace);

        // 1) 在仓库写入真实 C# 源码与稳定前缀，验证 TaskContextHydrator 符号+行号地图与单写注释
        string srcDir = Path.Combine(h.RepoRoot, "Src");
        Directory.CreateDirectory(srcDir);
        List<string> engineLines = ["namespace Core;", "public sealed class RenderPipeline", "{"];
        for (int i = 4; i <= 180; i++)
        {
            if (i == 20) engineLines.Add("    public void PrepareFrame(int frame) {");
            else if (i == 60) engineLines.Add("    }");
            else if (i == 110) engineLines.Add("    public void FlushCommandBuffer() {");
            else if (i == 150) engineLines.Add("    }");
            else if (i == 180) engineLines.Add("}");
            else engineLines.Add($"    // pad {i}");
        }
        File.WriteAllLines(Path.Combine(srcDir, "RenderPipeline.cs"), engineLines);
        File.WriteAllText(Path.Combine(h.RepoRoot, "STABLE_PREFIX.md"), "E2E_STABLE_PREFIX_V013\n", new UTF8Encoding(false));

        HydratedContextPack hydrated = TaskContextHydrator.Hydrate(
            h.RepoRoot,
            [
                @"Src\RenderPipeline.cs:1-80,100-160 | 核心渲染管线",
                @"Src\PendingNew.cs:1-20 | 待新增模块"
            ],
            h.Config,
            repositoryRootFallback: null,
            storageDirPath: Path.Combine(h.DataDir, "hydrate-storage"));

        List<HydratedContextSnippet> pipeSnippets = hydrated.Snippets.Where(s => s.RelativePath == "Src/RenderPipeline.cs").ToList();
        Assert.Equal(2, pipeSnippets.Count);
        Assert.All(pipeSnippets, s =>
        {
            Assert.True(s.IsIndexOnly);
            Assert.InRange(s.ContentBytes, 1, 250);
        });
        Assert.Contains("PrepareFrame L20-L60", pipeSnippets[0].Content, StringComparison.Ordinal);
        Assert.Contains("FlushCommandBuffer L110-L150", pipeSnippets[1].Content, StringComparison.Ordinal);
        Assert.Null(hydrated.DiskPackPath);
        DeferredContextRef pendingRef = Assert.Single(hydrated.DeferredRefs, r => r.RelativePath == "Src/PendingNew.cs");
        Assert.Equal("Src/PendingNew.cs:1-20", pendingRef.OriginalRef);
        Assert.Equal("待新增模块", pendingRef.Note);

        // 2) 验证 TaskPromptBuilder 工作流路径：前置交付 1 行化、存储目录仅出现 1 次、注释不双写
        TaskDetailSnapshot promptSnapshot = new()
        {
            Task = new TaskItem
            {
                Id = 700,
                Title = $"经济性验证-{vcsKind}-{isolationMode}",
                ExecutionMode = Enum_ExecutionMode.Workflow,
                AllowedScopes = ["Src/**"]
            },
            StorageDirPath = Path.Combine(h.DataDir, "task-700"),
            Prerequisites =
            [
                new PrerequisiteHandoff
                {
                    TaskId = 699,
                    Title = "前置管线",
                    Status = Enum_TaskStatus.Done,
                    MergedCommitHash = "abcdef1234567890",
                    ChangedFiles = ["Src/Core/A.cs", "Src/Core/B.cs"],
                    ReviewSummary = "Passed（rev）：通过"
                }
            ],
            Attachments =
            [
                new TaskAttachment
                {
                    Id = "att-e2e",
                    FileName = "frame.png",
                    RelativePath = "assets/frame.png",
                    MimeType = "image/png",
                    IsImage = true,
                    SizeBytes = 512,
                    StoragePath = Path.Combine(h.DataDir, "task-700", "assets", "frame.png")
                }
            ],
            Dependents = [],
            Events = []
        };

        string wfPrompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
            promptSnapshot,
            h.Config,
            stepId: "implement",
            stepPrompt: "## 工作流步骤：实现 (`implement`)\n完成实现",
            worktreePath: h.RepoRoot,
            branchName: "task/700",
            workspaceMode: "isolated",
            hydratedContext: hydrated,
            promptProfile: HarnessPromptProfile.Paseo);

        Assert.Contains("- #699《前置管线》| abcdef12 | 2 文件 | 主目录：Src/Core | 审查：Passed（rev）：通过", wfPrompt, StringComparison.Ordinal);
        Assert.Equal(1, CountOccurrences(wfPrompt, "存储目录"));
        Assert.Equal(1, CountOccurrences(wfPrompt, "待新增模块"));
        Assert.DoesNotContain("## 当前工作流步骤指令", wfPrompt, StringComparison.Ordinal);

        // 3) 端到端工作流：Reuse 双产物（R1 冷启完整 -> R2 追发瘦身 -> R3 追发返回 false 自动回退完整冷启）+ 6-VCS 同树指纹测试短路
        const string yaml = """
            schemaVersion: 1
            id: e2e-6vcs-reuse-and-verify
            name: 6VCS复用与Reuse双产物回退
            entry: implement
            contextPrefix:
              files:
                - STABLE_PREFIX.md
            steps:
              - id: implement
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                prompt: |
                  请实现功能。
                  要求：
                  1. FULL_COLD_ONLY_MARKER_6VCS 仅冷启或冷启回退出现，追发瘦身必须省略。
                next: check_loop
              - id: check_loop
                kind: verify
                mode: check
                maxIterations: 4
                onPass: run_tests
                onFail: implement
                onMaxIterations: $escalate
                checks:
                  - kind: expression
                    expression: "{{steps.implement.verdict}} == 'ready_for_verify'"
              - id: run_tests
                kind: verify
                mode: test_queue
                requireCleanCandidate: true
                maxIterations: 3
                onPass: done
                onFail: implement
                onMaxIterations: $escalate
              - id: done
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("e2e-6vcs-reuse-and-verify", yaml);

        string verifiedFingerprint = $"e2e-fp-{vcsKind}-{isolationMode}-001";
        h.VcsProvider.CurrentFingerprint = verifiedFingerprint;
        h.VcsProvider.CurrentIsClean = true;
        h.VcsProvider.CurrentIsFingerprintReliable = true;

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = $"6VCS-E2E-{vcsKind}-{isolationMode}",
            WorkflowId = "repo:e2e-6vcs-reuse-and-verify",
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            Model = "model-a",
            PublishImmediately = true
        });

        // R1 冷启：完整 VolatileStepPrompt + StablePrefix
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        string runId = h.BoardService.GetTask(task.Id)!.WorkflowRunId!;
        WorkflowRunRecord runR1 = h.WorkflowRepo.GetRun(runId)!;
        string authorSid = runR1.SessionSlots["author"].SessionId;
        Assert.Contains("FULL_COLD_ONLY_MARKER_6VCS", h.PrimaryAdapter.LaunchedRequests[^1].Prompt, StringComparison.Ordinal);
        Assert.Contains("E2E_STABLE_PREFIX_V013", h.PrimaryAdapter.LaunchedRequests[^1].Prompt, StringComparison.Ordinal);

        // R2 复用追发成功：走瘦身 ReuseDeltaVolatileStepPrompt（省略样板与稳定前缀）
        WorkflowTaskOperationResult toR2 = await h.WorkflowCoordinator.AdvanceFromAgentAsync(
            runId,
            new WorkflowAdvanceRequest { StepToken = runR1.CurrentStepToken!, Verdict = "loop_once", Summary = "R1" },
            CancellationToken.None);
        Assert.True(toR2.Succeeded);
        Assert.Equal("implement", toR2.Run!.CurrentStepId);
        (string sentSidR2, string sentPromptR2) = Assert.Single(h.PrimaryAdapter.SentFollowups);
        Assert.Equal(authorSid, sentSidR2);
        Assert.DoesNotContain("FULL_COLD_ONLY_MARKER_6VCS", sentPromptR2, StringComparison.Ordinal);
        Assert.DoesNotContain("E2E_STABLE_PREFIX_V013", sentPromptR2, StringComparison.Ordinal);

        // R3 追发返回 false -> 自动冷启回退，必须发送完整 VolatileStepPrompt + StablePrefix
        h.PrimaryAdapter.SendPromptFilter = _ => false;
        int launchesBeforeFallback = h.PrimaryAdapter.LaunchedRequests.Count;
        WorkflowTaskOperationResult toR3 = await h.WorkflowCoordinator.AdvanceFromAgentAsync(
            runId,
            new WorkflowAdvanceRequest { StepToken = toR2.Run.CurrentStepToken!, Verdict = "loop_twice", Summary = "R2" },
            CancellationToken.None);
        Assert.True(toR3.Succeeded);
        Assert.Equal("implement", toR3.Run!.CurrentStepId);
        Assert.Equal(launchesBeforeFallback + 1, h.PrimaryAdapter.LaunchedRequests.Count);
        Assert.Contains("FULL_COLD_ONLY_MARKER_6VCS", h.PrimaryAdapter.LaunchedRequests[^1].Prompt, StringComparison.Ordinal);
        Assert.Contains("E2E_STABLE_PREFIX_V013", h.PrimaryAdapter.LaunchedRequests[^1].Prompt, StringComparison.Ordinal);
        h.PrimaryAdapter.SendPromptFilter = null;

        // 4) 先在当前干净树上通过一次托管测试（登记精确 TreeHash + PresetCommandHash）
        TestRunRecord seedRun = await h.TestQueueService.EnqueueTaskTestRunAsync(task.Id, "default", cancellationToken: CancellationToken.None);
        TestRunRecord? seedDone = await h.TestQueueService.WaitForCompletionAsync(seedRun.RunId, CancellationToken.None);
        Assert.NotNull(seedDone);
        Assert.Equal(Enum_TestRunStatus.Succeeded, seedDone!.Status);

        int runnerCallsBeforeVerify = h.ProcessRunner.CallCount;

        // 推进 implement(ready_for_verify) -> check_loop(pass) -> run_tests(同树指纹短路) -> done(Completed)
        WorkflowTaskOperationResult finalAdv = await h.WorkflowCoordinator.AdvanceFromAgentAsync(
            runId,
            new WorkflowAdvanceRequest { StepToken = toR3.Run.CurrentStepToken!, Verdict = "ready_for_verify", Summary = "R3就绪" },
            CancellationToken.None);
        Assert.True(finalAdv.Succeeded);
        Assert.Equal(WorkflowRunStatus.Completed, finalAdv.Run!.Status);
        Assert.Equal(runnerCallsBeforeVerify, h.ProcessRunner.CallCount);

        WorkflowStepExecutionRecord verifyExec = h.WorkflowRepo.GetStepExecutions(runId)
            .Single(e => e.StepId == "run_tests");
        Assert.Equal(WorkflowStepExecutionStatus.Completed, verifyExec.Status);
        Assert.Equal("pass", verifyExec.Verdict);
        Assert.Equal(verifiedFingerprint, verifyExec.CandidateFingerprint);
        Assert.Equal(seedRun.RunId, verifyExec.TestRunId);
        Assert.Equal("true", verifyExec.Output?.Fields["reusedCleanCommitTestPass"]);
    }

    // 行为: wfd_* 非阻塞委派 + wf steer --live 热插话（仓外 amendments.md + 自动注入后续步/子委派 + 非 LiveSteering 降级）+ 终态直投 DELEGATION_COMPLETED 回调
    [Fact]
    public async Task DelegatedWorkflow_LiveSteer_OutOfWorkspaceAmendments_AndDirectCompletionCallback_EndToEnd()
    {
        string userHome = Path.Combine(_tempRoot, "wfd-e2e-home");
        string repoRoot = Path.Combine(_tempRoot, "wfd-e2e-repo");
        Directory.CreateDirectory(userHome);
        Directory.CreateDirectory(repoRoot);
        File.WriteAllText(Path.Combine(repoRoot, "README.md"), "# E2E Repo\n", new UTF8Encoding(false));

        string workflowsDir = Path.Combine(userHome, "workflows");
        Directory.CreateDirectory(workflowsDir);
        const string wfdYaml = """
            schemaVersion: 1
            id: e2e-delegation-steer
            name: E2E委派热插话与完成回调
            entry: explore
            steps:
              - id: explore
                kind: agent
                workspace: read_only
                prompt: 探索上下文
                next: draft_brief
              - id: draft_brief
                kind: agent
                workspace: read_only
                prompt: 生成决策简报
                next: finish
              - id: finish
                kind: deliver
                mode: complete
            """;
        File.WriteAllText(Path.Combine(workflowsDir, "e2e-delegation-steer.yaml"), wfdYaml, new UTF8Encoding(false));

        ControllableHarnessAdapter paseo = new(AdapterConsts.ADAPTER_PASEO, supportsLiveSteering: true, supportsSessionResume: true);
        ControllableHarnessAdapter codex = new(AdapterConsts.ADAPTER_CODEX, supportsLiveSteering: false, supportsSessionResume: true);
        ControllableHarnessAdapter antigravity = new(AdapterConsts.ADAPTER_ANTIGRAVITY, supportsLiveSteering: false, supportsSessionResume: false);

        HarnessAdapterRegistry registry = new([paseo, codex, antigravity]);
        DelegatedWorkflowWaitHub waitHub = new();
        DelegatedWorkflowService delegatedService = new(
            userHome,
            waitHub,
            new FakeProcessRunner(),
            repoContextResolver: null,
            adapterRegistry: registry);

        // 1) 非阻塞启动 Depth 1 wfd_*，发起者为常驻 Paseo 主管会话（Running 态 -> 终态直投应走 SendLiveSteeringPromptAsync）
        paseo.SessionStates["lead-paseo-e2e"] = Enum_SessionRunState.Running;
        DelegatedWorkflowOperationResult started = await delegatedService.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:e2e-delegation-steer",
            RepoRoot = repoRoot,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            CreatorSessionId = "lead-paseo-e2e",
            CreatorAdapterName = AdapterConsts.ADAPTER_PASEO
        });
        Assert.True(started.Succeeded);
        WorkflowRunRecord run = started.Run!;
        Assert.StartsWith("wfd_", run.RunId, StringComparison.Ordinal);
        string exploreSessionId = run.SessionId!;
        paseo.SessionStates[exploreSessionId] = Enum_SessionRunState.Running;

        // 2) 热插话：Running Paseo 走 LiveSteering，且 amendments.md 严格落盘仓外委派目录
        DelegatedWorkflowSteerResult steer = await delegatedService.SteerDelegationAsync(
            run.RunId,
            "新增红线：严禁新增外部 NuGet 依赖",
            live: true,
            actor: "orchestrator:lead-paseo-e2e");
        Assert.True(steer.Succeeded);
        Assert.True(steer.DeliveredLive);
        Assert.Equal("LiveSteering", steer.DeliveryMode);
        Assert.True(File.Exists(steer.AmendmentsFilePath));
        Assert.True(OrchestratorAccessGuard.IsPathWithinDirectory(steer.AmendmentsFilePath, delegatedService.DelegationsRootDirectory));
        Assert.False(OrchestratorAccessGuard.IsPathWithinDirectory(steer.AmendmentsFilePath, repoRoot));
        Assert.Single(paseo.LiveSteerings, x => x.SessionId == exploreSessionId && x.Prompt.Contains("严禁新增外部 NuGet 依赖", StringComparison.Ordinal));

        // 3) 推进到 draft_brief -> 下一步 Prompt 与 Depth 2 子委派均自动吸收 amendments.md
        DelegatedWorkflowOperationResult adv1 = await delegatedService.AdvanceStepAsync(
            run.RunId,
            new DelegatedWorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Summary = "探索完成" });
        Assert.True(adv1.Succeeded);
        Assert.Equal("draft_brief", adv1.Run!.CurrentStepId);
        Assert.Contains("严禁新增外部 NuGet 依赖", adv1.CurrentPrompt!.FullPrompt, StringComparison.Ordinal);

        DelegatedWorkflowOperationResult subDelegation = await delegatedService.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:e2e-delegation-steer",
            RepoRoot = repoRoot,
            ParentRunId = run.RunId,
            ForceCallerDriven = true
        });
        Assert.True(subDelegation.Succeeded);
        Assert.Equal(2, subDelegation.Run!.DelegationDepth);
        Assert.Contains("严禁新增外部 NuGet 依赖", subDelegation.CurrentPrompt!.FullPrompt, StringComparison.Ordinal);

        // 4) 落盘 decision-brief.md 并终结 Depth 1 wfd_* -> 自动向 lead-paseo-e2e 直投 DELEGATION_COMPLETED
        File.WriteAllText(
            Path.Combine(run.StorageDirPath!, "decision-brief.md"),
            "# Decision Brief\n- 共识已达成\n",
            new UTF8Encoding(false));

        DelegatedWorkflowOperationResult adv2 = await delegatedService.AdvanceStepAsync(
            run.RunId,
            new DelegatedWorkflowAdvanceRequest { StepToken = adv1.Run.CurrentStepToken!, Summary = "简报完成" });
        Assert.True(adv2.Succeeded);
        Assert.Equal(WorkflowRunStatus.Completed, adv2.Run!.Status);

        Assert.Contains(
            paseo.LiveSteerings,
            x => x.SessionId == "lead-paseo-e2e" &&
                 x.Prompt.Contains("DELEGATION_COMPLETED", StringComparison.Ordinal) &&
                 x.Prompt.Contains(run.RunId, StringComparison.Ordinal) &&
                 x.Prompt.Contains("decision-brief.md", StringComparison.Ordinal));

        // 5) 非 LiveSteering 适配器（Codex Running）热插话安全降级为 NextStepBoundary，且 Antigravity 发起者终态回调零异常安全降级
        DelegatedWorkflowOperationResult codexStart = await delegatedService.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:e2e-delegation-steer",
            RepoRoot = repoRoot,
            AdapterName = AdapterConsts.ADAPTER_CODEX,
            CreatorSessionId = "ag-creator-e2e",
            CreatorAdapterName = AdapterConsts.ADAPTER_ANTIGRAVITY
        });
        Assert.True(codexStart.Succeeded);
        codex.SessionStates[codexStart.Run!.SessionId!] = Enum_SessionRunState.Running;

        DelegatedWorkflowSteerResult degradedSteer = await delegatedService.SteerDelegationAsync(
            codexStart.Run.RunId,
            "下一步边界吸收此补充",
            live: true,
            actor: "orchestrator:ag-creator-e2e");
        Assert.True(degradedSteer.Succeeded);
        Assert.False(degradedSteer.DeliveredLive);
        Assert.Equal("NextStepBoundary", degradedSteer.DeliveryMode);
        Assert.Equal("ADAPTER_NO_LIVE_STEERING", degradedSteer.DegradedReason);
        Assert.Empty(codex.SentFollowups);

        DelegatedWorkflowOperationResult cAdv1 = await delegatedService.AdvanceStepAsync(
            codexStart.Run.RunId,
            new DelegatedWorkflowAdvanceRequest { StepToken = codexStart.Run.CurrentStepToken!, Summary = "ok1" });
        DelegatedWorkflowOperationResult cAdv2 = await delegatedService.AdvanceStepAsync(
            codexStart.Run.RunId,
            new DelegatedWorkflowAdvanceRequest { StepToken = cAdv1.Run!.CurrentStepToken!, Summary = "ok2" });
        Assert.Equal(WorkflowRunStatus.Completed, cAdv2.Run!.Status);
        Assert.Empty(antigravity.SentFollowups);
        Assert.Empty(antigravity.LiveSteerings);
    }

    private static int CountOccurrences(string text, string value)
    {
        int count = 0;
        int idx = 0;
        while ((idx = text.IndexOf(value, idx, StringComparison.Ordinal)) >= 0)
        {
            count++;
            idx += value.Length;
        }
        return count;
    }

    private sealed class E2EOrchestrationHarness : IDisposable
    {
        public string RepoRoot { get; }
        public string DataDir { get; }
        public string GlobalWorkflowsRoot { get; }
        public BoardProjectConfig Config { get; }
        public BoardChangeNotifier Notifier { get; } = new();
        public SqliteTaskRepository TaskRepo { get; }
        public SqliteWorkflowRunRepository WorkflowRepo { get; }
        public TaskStorageService StorageService { get; }
        public TaskMessageService MessageService { get; }
        public TaskSteeringService SteeringService { get; }
        public TaskGovernanceService GovernanceService { get; }
        public TaskBoardService BoardService { get; }
        public FakeProcessRunner ProcessRunner { get; }
        public FakeVcsWorkspaceProvider VcsProvider { get; }
        public TestExecutionQueueService TestQueueService { get; }
        public Dictionary<string, ControllableHarnessAdapter> Adapters { get; }
        public ControllableHarnessAdapter PrimaryAdapter { get; }
        public HarnessAdapterRegistry AdapterRegistry { get; }
        public AdapterPromptProfileResolver PromptProfileResolver { get; }
        public SessionWakeHub WakeHub { get; }
        public CollaborationWaitHub CollaborationWaitHub { get; }
        public MergeWaitHub MergeWaitHub { get; }
        public WorkflowWaitHub WorkflowWaitHub { get; }
        public TaskDeliveryGateService DeliveryGateService { get; }
        public ParentEscalationCoordinator EscalationCoordinator { get; }
        public WorkflowCoordinator WorkflowCoordinator { get; }
        public TaskExecutionCoordinator Coordinator { get; }

        public E2EOrchestrationHarness(
            string root,
            Enum_VcsKind vcsKind,
            bool usesInPlaceWorkspace,
            bool registerAllFiveHarnesses = false)
        {
            string instanceDir = Path.Combine(root, $"e2e-{Guid.NewGuid():N}");
            RepoRoot = Path.Combine(instanceDir, "repo");
            DataDir = Path.Combine(instanceDir, "data");
            GlobalWorkflowsRoot = Path.Combine(instanceDir, "global-workflows");
            Directory.CreateDirectory(RepoRoot);
            Directory.CreateDirectory(DataDir);
            Directory.CreateDirectory(GlobalWorkflowsRoot);

            Config = new BoardProjectConfig
            {
                RepositoryId = $"v013-e2e-{vcsKind.ToString().ToLowerInvariant()}",
                RepositoryName = "V013E2ERepo",
                RepositoryRoot = RepoRoot,
                DataDirectory = DataDir,
                BaseBranch = "main",
                DefaultAdapter = AdapterConsts.ADAPTER_PASEO,
                DefaultModel = "model-a",
                VcsKind = vcsKind,
                WorkspaceIsolationMode = usesInPlaceWorkspace
                    ? Enum_WorkspaceIsolationMode.InPlaceBackup
                    : Enum_WorkspaceIsolationMode.Isolated,
                ReviewPolicy = Enum_ReviewPolicy.None,
                RequireTestBeforeSubmit = false,
                RequireWalkthroughByDefault = false,
                RequireParentAuditRound = false,
                VerifyCommands = ["echo ok"],
                VerifyPresets = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase)
                {
                    ["default"] = ["echo ok"]
                }
            };

            string dbPath = Config.ResolveDatabasePath();
            TaskRepo = new SqliteTaskRepository(dbPath);
            TaskRepo.Initialize();
            WorkflowRepo = new SqliteWorkflowRunRepository(TaskRepo);
            WorkflowRepo.Initialize();

            SqliteTaskAttachmentRepository attachRepo = new(dbPath);
            TaskAttachmentService attachService = new(attachRepo, TaskRepo, Config, Notifier);
            StorageService = new TaskStorageService(TaskRepo, Config, Notifier, attachService);
            SqliteTaskMessageRepository msgRepo = new(dbPath, TaskRepo);
            MessageService = new TaskMessageService(TaskRepo, msgRepo, Notifier);
            SqliteSteeringNoteRepository steeringRepo = new(dbPath, TaskRepo);
            SteeringService = new TaskSteeringService(TaskRepo, steeringRepo, Notifier, Config.RepositoryId);
            SqliteTaskGovernanceRepository govRepo = new(TaskRepo);
            GovernanceService = new TaskGovernanceService(TaskRepo, govRepo, Config, StorageService, Notifier, MessageService);

            BoardRuntimeController runtime = new(Config, Notifier);
            BoardService = new TaskBoardService(
                TaskRepo,
                Config,
                Notifier,
                tagService: null,
                timelineRepository: null,
                messageService: MessageService,
                runtimeController: runtime,
                scheduledTaskRepository: null,
                attachmentService: attachService,
                storageService: StorageService,
                governanceService: GovernanceService);

            ProcessRunner = new FakeProcessRunner();
            VcsProvider = new FakeVcsWorkspaceProvider(RepoRoot, vcsKind, usesInPlaceWorkspace);
            ProcessRunner.GitCommandHandler = (args, _) =>
            {
                if (args.Count >= 2 && string.Equals(args[0], "status", StringComparison.OrdinalIgnoreCase))
                {
                    return Task.FromResult(new CommandExecutionResult
                    {
                        ExitCode = 0,
                        StandardOutput = VcsProvider.CurrentIsClean ? string.Empty : " M Src/Dirty.cs\n"
                    });
                }

                if (args.Count >= 2 && string.Equals(args[0], "rev-parse", StringComparison.OrdinalIgnoreCase))
                {
                    return Task.FromResult(new CommandExecutionResult
                    {
                        ExitCode = 0,
                        StandardOutput = VcsProvider.CurrentFingerprint + "\n"
                    });
                }

                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty });
            };
            runtime.SetWorkspaceIsolationState(
                VcsProvider.Capabilities.EffectiveIsolationMode,
                VcsProvider.Capabilities.UsesInPlaceWorkspace,
                null);

            TestQueueService = new TestExecutionQueueService(
                BoardService,
                ProcessRunner,
                Notifier,
                NullLogger<TestExecutionQueueService>.Instance,
                vcsProvider: VcsProvider);

            PrimaryAdapter = new ControllableHarnessAdapter(AdapterConsts.ADAPTER_PASEO, supportsLiveSteering: true, supportsSessionResume: true);
            Adapters = new Dictionary<string, ControllableHarnessAdapter>(StringComparer.OrdinalIgnoreCase)
            {
                [AdapterConsts.ADAPTER_PASEO] = PrimaryAdapter
            };
            if (registerAllFiveHarnesses)
            {
                Adapters["dsh"] = new ControllableHarnessAdapter("dsh", supportsLiveSteering: true, supportsSessionResume: true);
                Adapters[AdapterConsts.ADAPTER_CLAUDE_CODE] = new ControllableHarnessAdapter(AdapterConsts.ADAPTER_CLAUDE_CODE, supportsLiveSteering: false, supportsSessionResume: true);
                Adapters[AdapterConsts.ADAPTER_CODEX] = new ControllableHarnessAdapter(AdapterConsts.ADAPTER_CODEX, supportsLiveSteering: false, supportsSessionResume: true);
                Adapters[AdapterConsts.ADAPTER_ANTIGRAVITY] = new ControllableHarnessAdapter(AdapterConsts.ADAPTER_ANTIGRAVITY, supportsLiveSteering: false, supportsSessionResume: false);
            }

            AdapterRegistry = new HarnessAdapterRegistry(Adapters.Values);
            PromptProfileResolver = new AdapterPromptProfileResolver(AdapterRegistry, BoardService);
            WakeHub = new SessionWakeHub(Notifier);
            CollaborationWaitHub = new CollaborationWaitHub(BoardService, MessageService, Notifier);
            MergeWaitHub = new MergeWaitHub(BoardService, Notifier);
            WorkflowWaitHub = new WorkflowWaitHub(Notifier);

            DeliveryGateService = new TaskDeliveryGateService(
                BoardService,
                VcsProvider,
                GovernanceService,
                TestQueueService,
                StorageService);

            EscalationCoordinator = new ParentEscalationCoordinator(
                BoardService,
                AdapterRegistry,
                CollaborationWaitHub,
                WakeHub,
                NullLogger.Instance,
                MessageService,
                GovernanceService,
                StorageService,
                VcsProvider,
                ledgerService: null,
                workflowRunRepository: WorkflowRepo,
                steeringService: SteeringService);

            WorkflowCoordinator = new WorkflowCoordinator(
                BoardService,
                WorkflowRepo,
                VcsProvider,
                AdapterRegistry,
                PromptProfileResolver,
                DeliveryGateService,
                WorkflowWaitHub,
                ProcessRunner,
                GlobalWorkflowsRoot,
                NullLogger<WorkflowCoordinator>.Instance,
                TestQueueService,
                GovernanceService,
                StorageService,
                tagService: null,
                mergeWaitHub: MergeWaitHub);

            Coordinator = new TaskExecutionCoordinator(
                BoardService,
                gitManager: null,
                AdapterRegistry,
                WakeHub,
                NullLogger<TaskExecutionCoordinator>.Instance,
                tagService: null,
                CollaborationWaitHub,
                MergeWaitHub,
                MessageService,
                mergeProgressObserver: null,
                PromptProfileResolver,
                VcsProvider,
                GovernanceService,
                ProcessRunner,
                DeliveryGateService,
                testQueueService: TestQueueService,
                steeringService: SteeringService);

            Coordinator.AttachWorkflowCoordinator(WorkflowCoordinator);
            WorkflowCoordinator.AttachTaskCoordinator(Coordinator);
        }

        public void SaveRepoWorkflow(string bareId, string yaml)
        {
            string dir = Path.Combine(RepoRoot, ".agentboard", "workflows");
            Directory.CreateDirectory(dir);
            File.WriteAllText(Path.Combine(dir, $"{bareId}.yaml"), yaml, new UTF8Encoding(false));
        }

        public void Dispose()
        {
            WorkflowCoordinator.Dispose();
            Coordinator.Dispose();
            AgentBoard.Tests.TestHelpers.TempDirectoryScope.ClearSqlitePoolsUnderDirectory(DataDir);
        }
    }

    private sealed class FakeProcessRunner : IProcessRunner
    {
        private int _callCount;
        public int CallCount => Volatile.Read(ref _callCount);
        public Func<IReadOnlyList<string>, CancellationToken, Task<CommandExecutionResult>>? GitCommandHandler { get; set; }

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            Interlocked.Increment(ref _callCount);
            if (GitCommandHandler is not null && string.Equals(fileName, "git", StringComparison.OrdinalIgnoreCase))
            {
                return GitCommandHandler(arguments, cancellationToken);
            }

            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            Interlocked.Increment(ref _callCount);
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        }
    }

    private sealed class FakeVcsWorkspaceProvider : IVcsWorkspaceProvider
    {
        private readonly string _repoRoot;
        private readonly ConcurrentDictionary<long, string> _activeWorkspaces = new();

        public FakeVcsWorkspaceProvider(string repoRoot, Enum_VcsKind vcsKind, bool usesInPlace)
        {
            _repoRoot = repoRoot;
            Capabilities = new VcsCapabilities
            {
                VcsKind = vcsKind,
                SupportsLocalCommit = vcsKind == Enum_VcsKind.Git,
                SupportsMerge = true,
                SupportsParallelTest = !usesInPlace,
                EffectiveIsolationMode = usesInPlace ? Enum_WorkspaceIsolationMode.InPlaceBackup : Enum_WorkspaceIsolationMode.Isolated,
                UsesInPlaceWorkspace = usesInPlace
            };
        }

        public VcsCapabilities Capabilities { get; }
        public string CurrentFingerprint { get; set; } = "fp-e2e-clean-001";
        public bool CurrentIsClean { get; set; } = true;
        public bool CurrentIsFingerprintReliable { get; set; } = true;

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) =>
            Task.FromResult<string?>("base-e2e-001");

        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(_activeWorkspaces.ContainsKey(task.Id));

        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
        {
            string path = Capabilities.UsesInPlaceWorkspace
                ? _repoRoot
                : Path.Combine(_repoRoot, "..", $"wt-e2e-{task.Id}-{Guid.NewGuid():N}");
            Directory.CreateDirectory(path);
            if (!Capabilities.UsesInPlaceWorkspace && Directory.Exists(_repoRoot))
            {
                foreach (string srcFile in Directory.EnumerateFiles(_repoRoot, "*", SearchOption.AllDirectories))
                {
                    string rel = Path.GetRelativePath(_repoRoot, srcFile);
                    if (rel.StartsWith(".agentboard", StringComparison.OrdinalIgnoreCase))
                    {
                        continue;
                    }

                    string dst = Path.Combine(path, rel);
                    string? dstDir = Path.GetDirectoryName(dst);
                    if (!string.IsNullOrWhiteSpace(dstDir))
                    {
                        Directory.CreateDirectory(dstDir);
                    }
                    File.Copy(srcFile, dst, overwrite: true);
                }
            }

            _activeWorkspaces[task.Id] = path;
            return Task.FromResult(new VcsWorkspaceLease
            {
                WorkspacePath = path,
                BranchName = $"task/e2e-{task.Id}",
                BaselineId = "base-e2e-001",
                IsInPlace = Capabilities.UsesInPlaceWorkspace
            });
        }

        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken)
        {
            _activeWorkspaces.TryRemove(task.Id, out _);
            return Task.CompletedTask;
        }

        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>(["Src/RenderPipeline.cs"], StringComparer.OrdinalIgnoreCase));

        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken)
        {
            Dictionary<string, VcsFileEntry> files = new(StringComparer.OrdinalIgnoreCase)
            {
                ["Src/RenderPipeline.cs"] = new VcsFileEntry
                {
                    RelativePath = "Src/RenderPipeline.cs",
                    ChangeKind = VcsFileChangeKind.Modified,
                    Sha256 = "sha-e2e-render-1"
                }
            };
            return Task.FromResult(new VcsCandidateSnapshot
            {
                BaselineId = "base-e2e-001",
                Fingerprint = CurrentFingerprint,
                CommitOrRevision = CurrentFingerprint,
                Files = files,
                ChangedPaths = new HashSet<string>(files.Keys, StringComparer.OrdinalIgnoreCase),
                IsClean = CurrentIsClean,
                DirtyFiles = CurrentIsClean ? [] : ["Src/Dirty.cs"],
                IsFingerprintReliable = CurrentIsFingerprintReliable
            });
        }

        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) =>
            Task.FromResult<byte[]?>(null);

        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(CurrentIsClean);

        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmitted,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken) =>
            Task.FromResult(new VcsApplyResult
            {
                Succeeded = true,
                DeliveredRef = "commit-e2e-merged-001",
                TreeOrManifestHash = CurrentFingerprint,
                BaseHeadHash = "base-e2e-001",
                OutputLog = "Merged cleanly"
            });
    }

    private sealed class ControllableHarnessAdapter : IHarnessAdapter
    {
        private readonly Lock _recordLock = new();
        private readonly List<AdapterLaunchRequest> _launchedRequests = [];
        private readonly List<(string SessionId, string Prompt)> _sentFollowups = [];
        private readonly List<(string SessionId, string Prompt)> _liveSteerings = [];
        private int _seq;

        public ControllableHarnessAdapter(string name, bool supportsLiveSteering, bool supportsSessionResume)
        {
            Name = name;
            Capabilities = new HarnessCapabilities
            {
                DisplayName = name,
                SupportsLiveSteering = supportsLiveSteering,
                SupportsSessionResume = supportsSessionResume,
                PromptProfile = new HarnessPromptProfile
                {
                    SupportsSessionResume = supportsSessionResume
                }
            };
        }

        public string Name { get; }
        public bool IsAvailable { get; set; } = true;
        public string StatusSummary => IsAvailable ? "ready" : "offline";
        public HarnessCapabilities Capabilities { get; }
        public IReadOnlyList<AdapterLaunchRequest> LaunchedRequests { get { lock (_recordLock) { return [.. _launchedRequests]; } } }
        public IReadOnlyList<(string SessionId, string Prompt)> SentFollowups { get { lock (_recordLock) { return [.. _sentFollowups]; } } }
        public IReadOnlyList<(string SessionId, string Prompt)> LiveSteerings { get { lock (_recordLock) { return [.. _liveSteerings]; } } }
        public ConcurrentDictionary<string, Enum_SessionRunState> SessionStates { get; } = new(StringComparer.OrdinalIgnoreCase);
        public Func<string, bool>? SendPromptFilter { get; set; }
        public Action<string, string>? OnSendPrompt { get; set; }

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            lock (_recordLock)
            {
                _launchedRequests.Add(request);
            }
            string sid = $"{Name}-e2e-sess-{Interlocked.Increment(ref _seq)}";
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = sid,
                SessionTitle = request.SessionTitle
            });
        }

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            lock (_recordLock)
            {
                _sentFollowups.Add((sessionId, prompt));
            }
            OnSendPrompt?.Invoke(sessionId, prompt);
            bool ok = SendPromptFilter?.Invoke(sessionId) ?? true;
            return Task.FromResult(ok);
        }

        public Task<bool> SendLiveSteeringPromptAsync(string sessionId, string prompt, CancellationToken cancellationToken = default)
        {
            lock (_recordLock)
            {
                _liveSteerings.Add((sessionId, prompt));
            }
            return Task.FromResult(true);
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
        {
            Enum_SessionRunState state = SessionStates.TryGetValue(sessionId, out Enum_SessionRunState s)
                ? s
                : Enum_SessionRunState.Idle;
            return Task.FromResult(new AdapterSessionStatus { RunState = state, OpenHint = sessionId });
        }

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public string BuildSessionOpenHint(string sessionId) => $"{Name}://{sessionId}";
    }
}
