using System.Collections.Concurrent;
using System.Diagnostics;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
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
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class WorkflowAuditR1FixesTests : IDisposable
{
    private readonly string _tempRoot;

    public WorkflowAuditR1FixesTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-audit-r1-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                // Clean any directory junctions before recursive delete
                CleanJunctionsUnder(_tempRoot);
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // Ignore cleanup errors in temp directory
        }
    }

    private static void CleanJunctionsUnder(string root)
    {
        try
        {
            foreach (string dir in Directory.EnumerateDirectories(root, "*", SearchOption.AllDirectories))
            {
                DirectoryInfo di = new(dir);
                if (di.LinkTarget is not null)
                {
                    di.Delete();
                }
            }
        }
        catch
        {
            // Ignore
        }
    }

    // 行为: [P0-1] Waiting(WorkflowApproval) 与活跃 WorkflowRun 工单严禁经由 Core 旧生命周期或 MCP 工具旁路绕过审批；人工手动完结非审批态工单须安全取消活跃 Run
    [Fact]
    public async Task P0_1_ApprovalGateAndActiveWorkflow_BlockLegacyLifecycleAndMcpBypass_WhileManualCompleteCancelsActiveRun()
    {
        using AuditTestHarness h = new(_tempRoot);
        string yaml = """
            schemaVersion: 1
            id: approval-bypass-check
            name: 审批门禁测试
            kind: workflow
            entry: draft
            steps:
              - id: draft
                kind: agent
                workspace: read_only
                session: reuse
                prompt: 起草内容
                next: gate
              - id: gate
                kind: approval
                prompt: 请审批
                onApprove: done_step
                onReject: draft
                maxIterations: 2
                onMaxIterations: $escalate
              - id: done_step
                kind: deliver
                mode: complete
                summaryTemplate: 完成
            """;
        h.SaveRepoWorkflow("approval-bypass-check", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "P0-1 审批旁路测试",
            WorkflowId = "repo:approval-bypass-check",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        TaskItem runningTask = h.BoardService.GetTaskDetail(task.Id)!.Task;
        string runId = runningTask.WorkflowRunId!;
        WorkflowRunRecord run = h.WorkflowRepo.GetRun(runId)!;

        // 1) 活跃 Running 工作流工单：Core 旧生命周期与 MCP 工具均拒绝
        Assert.Throws<InvalidOperationException>(() =>
            h.BoardService.MarkPlanSubmitted(task.Id, "bypass", null));
        Assert.Throws<InvalidOperationException>(() =>
            h.BoardService.MarkSubmittedForMerge(task.Id, "bypass"));
        Assert.Throws<InvalidOperationException>(() =>
            h.BoardService.MarkDeliveredOnBranch(task.Id, "abc123", "bypass"));

        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            CallMcpAsync(h.McpDispatcher, "board_complete_task", new { taskId = task.Id, summary = "bypass" }));
        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            CallMcpAsync(h.McpDispatcher, "board_submit_for_merge", new { taskId = task.Id, summary = "bypass" }));
        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            CallMcpAsync(h.McpDispatcher, "board_submit_plan", new { taskId = task.Id, summary = "bypass" }));
        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            CallMcpAsync(h.McpDispatcher, "board_report_blocked", new { taskId = task.Id, reason = "bypass" }));

        // 2) 推进到 Waiting(WorkflowApproval)：Core 全部 6 个状态变更方法与 MCP 工具均拒绝
        WorkflowTaskOperationResult adv = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            Summary = "已起草"
        }, CancellationToken.None);
        Assert.True(adv.Succeeded);
        Assert.Equal(WorkflowRunStatus.WaitingApproval, adv.Run!.Status);

        Assert.Throws<InvalidOperationException>(() => h.BoardService.MarkPlanSubmitted(task.Id, "bypass", null));
        Assert.Throws<InvalidOperationException>(() => h.BoardService.MarkSubmittedForMerge(task.Id, "bypass"));
        Assert.Throws<InvalidOperationException>(() => h.BoardService.MarkDeliveredOnBranch(task.Id, "abc", "bypass"));
        Assert.Throws<InvalidOperationException>(() => h.BoardService.MarkCompletedManually(task.Id, null, "bypass"));
        Assert.Throws<InvalidOperationException>(() => h.BoardService.MarkBlockedOrFailed(task.Id, "bypass", true));
        Assert.Throws<InvalidOperationException>(() => h.BoardService.ReturnClaimedTaskToQueued(task.Id, "bypass"));
        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            h.Coordinator.CompleteTaskManuallyAsync(task.Id, null, "bypass", false, CancellationToken.None));

        // 3) 另一非审批态活跃工作流工单：人工经 CompleteTaskManuallyAsync 手动完结 -> 成功且同步取消活跃 Run
        TaskItem task2 = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "P0-1 人工手动完结非审批态工作流",
            WorkflowId = "repo:approval-bypass-check",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });
        TaskItem claimed2 = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed2, CancellationToken.None);
        string runId2 = h.BoardService.GetTaskDetail(task2.Id)!.Task.WorkflowRunId!;
        Assert.True(h.WorkflowCoordinator.HasActiveWorkflowRun(task2.Id));

        TaskItem manuallyDone = await h.Coordinator.CompleteTaskManuallyAsync(
            task2.Id,
            "deadbeef",
            "人工确认已完成",
            autoDetected: false,
            CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Done, manuallyDone.Status);
        WorkflowRunRecord cancelledRun2 = h.WorkflowRepo.GetRun(runId2)!;
        Assert.Equal(WorkflowRunStatus.Cancelled, cancelledRun2.Status);
        Assert.False(h.WorkflowCoordinator.HasActiveWorkflowRun(task2.Id));
    }

    // 行为: [P0-2] ExecuteDeliverStepAsync 异步提交合并期间若工作流已被快速合入或推进至终态，事务内重读最新状态绝不回写覆盖为 WaitingMerge
    [Fact]
    public async Task P0_2_ExecuteDeliverStep_DoesNotOverwriteTerminalRun_WhenMergedConcurrentlyDuringSubmit()
    {
        using AuditTestHarness h = new(_tempRoot, reviewPolicy: Enum_ReviewPolicy.None, requireTestBeforeSubmit: false);
        string yaml = """
            schemaVersion: 1
            id: fast-merge-toctou
            name: 快速合入 TOCTOU 测试
            kind: workflow
            entry: work
            steps:
              - id: work
                kind: agent
                workspace: isolated
                session: reuse
                prompt: 实现代码
                next: deliver_step
              - id: deliver_step
                kind: deliver
                mode: merge_queue
                summaryTemplate: 合并交付
            """;
        h.SaveRepoWorkflow("fast-merge-toctou", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "P0-2 TOCTOU 测试",
            WorkflowId = "repo:fast-merge-toctou",
            AdapterName = "primary",
            Model = "model-a",
            AutoMerge = true,
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        WorkflowRunRecord run = h.WorkflowRepo.GetRun(runId)!;

        // 挂钩：在 SubmitTaskDeliverableAsync 内部异步采集候选期间，模拟合并观察者并发将工作流推进至 Completed 终态
        bool simulatedInstantMerge = false;
        h.VcsProvider.OnCaptureCandidate = capturedTask =>
        {
            if (!simulatedInstantMerge && capturedTask.Id == task.Id)
            {
                simulatedInstantMerge = true;
                h.WorkflowCoordinator.OnMergeSucceededAsync(
                    capturedTask,
                    new VcsApplyResult { Succeeded = true, DeliveredRef = "merged-fast-sha", OutputLog = "instant merge" },
                    false,
                    null,
                    CancellationToken.None).GetAwaiter().GetResult();
            }
        };

        WorkflowTaskOperationResult adv = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            Summary = "提交代码"
        }, CancellationToken.None);

        Assert.True(adv.Succeeded);
        Assert.True(simulatedInstantMerge);

        WorkflowRunRecord finalRun = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal(WorkflowRunStatus.Completed, finalRun.Status);
        Assert.True(finalRun.IsTerminal);
        Assert.Equal(Enum_TaskStatus.Done, h.BoardService.GetTaskDetail(task.Id)!.Task.Status);
    }

    // 行为: [P0-3] 失败测试不落盘 CandidateFingerprint，且 ResolveCandidateFingerprintsForCheck / check 门禁拒绝非通过裁决
    [Fact]
    public async Task P0_3_FailedReviewOrVerify_DoesNotSatisfyCandidateMatchCheckGate()
    {
        using AuditTestHarness h = new(_tempRoot, reviewPolicy: Enum_ReviewPolicy.Agent, requireTestBeforeSubmit: false);
        string yaml = """
            schemaVersion: 1
            id: fp-verdict-check
            name: 指纹与裁决强校验
            kind: workflow
            entry: run_cmd
            steps:
              - id: run_cmd
                kind: verify
                mode: command
                executable: dotnet
                args:
                  - "--version"
                requireCleanCandidate: true
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: review_code
                onFail: fix_code
              - id: fix_code
                kind: agent
                workspace: isolated
                session: reuse
                prompt: 修复
                next: run_cmd
              - id: review_code
                kind: agent
                workspace: isolated
                session: reuse
                evidenceKind: review
                governanceBridge: record_review
                prompt: 审查代码
                outputs:
                  - path: review.md
                    required: true
                    role: review
                next: gate
              - id: gate
                kind: verify
                mode: check
                check:
                  artifactPath: review.md
                  verdictField: verdict
                  passValues: ["pass"]
                  failValues: ["needs_changes"]
                  requireCleanCandidate: true
                  requireCandidateMatch: true
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: deliver_step
                onFail: fix_code
              - id: deliver_step
                kind: deliver
                mode: complete
                summaryTemplate: 完成
            """;
        h.SaveRepoWorkflow("fp-verdict-check", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "P0-3 指纹裁决测试",
            WorkflowId = "repo:fp-verdict-check",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });
        VcsWorkspaceLease lease = await h.VcsProvider.IsolateAsync(task, CancellationToken.None);
        h.BoardService.BindWorktreeLocation(task.Id, lease.BranchName, lease.WorkspacePath, lease.BaselineId);

        // 先启动工作流 -> run_cmd 通过后停在 review_code
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        WorkflowRunRecord run = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("review_code", run.CurrentStepId);

        // 审查步骤报告 NEEDS_CHANGES（但即使产物里事后被篡改为 PASS，执行记录的 verdict 是 needs_changes，且 LatestReviewVerdict != Passed！）
        string storageDir = h.StorageService.GetTaskStorageDir(task.Id, createIfMissing: true);
        File.WriteAllText(Path.Combine(storageDir, "review.md"), "Verdict: PASS");

        WorkflowTaskOperationResult advReview = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            Summary = "审查不通过",
            Verdict = "NEEDS_CHANGES",
            ArtifactPath = "review.md"
        }, CancellationToken.None);

        Assert.True(advReview.Succeeded);
        // gate 必须因为 reviewedFingerprint 未被采信（verdict 不是通过态）而失败回流到 fix_code，绝不可进入 deliver_step！
        Assert.Equal("fix_code", advReview.Run!.CurrentStepId);
    }

    // 行为: [P0-4] InPlaceBackup 多工作流并发申请隔离工作区通过进程内门控串行化，冲突安全转为 BlockedByInPlaceHolder；GitInPlaceWorkspaceManager 立即拒绝抢占
    [Fact]
    public async Task P0_4_InPlaceConcurrencyGate_SerializesAcquires_AndConvertsContentionToBlocked()
    {
        using AuditTestHarness h = new(_tempRoot, usesInPlaceWorkspace: true, isolateDelayMs: 60);

        TaskItem t1 = h.BoardService.CreateTask(new CreateTaskRequest { Title = "原地任务 1", PublishImmediately = true });
        TaskItem t2 = h.BoardService.CreateTask(new CreateTaskRequest { Title = "原地任务 2", PublishImmediately = true });

        Task<StepWorkspaceEnsureResult> r1Task = h.Coordinator.EnsureTaskWorkspaceForStepAsync(t1, CancellationToken.None);
        Task<StepWorkspaceEnsureResult> r2Task = h.Coordinator.EnsureTaskWorkspaceForStepAsync(t2, CancellationToken.None);
        StepWorkspaceEnsureResult[] results = await Task.WhenAll(r1Task, r2Task);

        int acquiredCount = results.Count(r => r.NewlyAcquired && !r.BlockedByInPlaceHolder && r.Lease is not null);
        int blockedCount = results.Count(r => r.BlockedByInPlaceHolder && !r.NewlyAcquired && r.Lease is null);

        Assert.Equal(1, acquiredCount);
        Assert.Equal(1, blockedCount);
        Assert.Equal(1, h.VcsProvider.IsolateCallCount);

        // 同时验证模拟 GitInPlaceWorkspaceManager 抛占锁冲突异常时，安全转为 BlockedByInPlaceHolder 而非崩溃
        TaskItem t3 = h.BoardService.CreateTask(new CreateTaskRequest { Title = "原地冲突异常转换", PublishImmediately = true });
        h.VcsProvider.ThrowInPlaceConflictOnIsolate = true;
        // 清理已绑定 worktree 模拟进程内抢占冲突
        h.BoardService.CancelTask(t1.Id, Enum_CancelCascadePolicy.DetachDependents);
        h.BoardService.CancelTask(t2.Id, Enum_CancelCascadePolicy.DetachDependents);
        StepWorkspaceEnsureResult conflictRes = await h.Coordinator.EnsureTaskWorkspaceForStepAsync(t3, CancellationToken.None);
        Assert.True(conflictRes.BlockedByInPlaceHolder);
        Assert.False(conflictRes.NewlyAcquired);
    }

    // 行为: [P1-1] WorkflowInputs 端到端持久化、标签树合并继承、运行期锁定、定时任务与 precheck 透传、StartRun 注入与快照状态映射
    [Fact]
    public async Task P1_1_WorkflowInputs_EndToEnd_TagInheritance_Locking_Schedules_StartRun_AndSnapshot()
    {
        using AuditTestHarness h = new(_tempRoot);
        string yaml = """
            schemaVersion: 1
            id: required-inputs-flow
            name: 必填参数工作流
            kind: workflow
            entry: step1
            inputs:
              targetModule:
                type: string
                required: true
              verifyPreset:
                type: string
                required: false
                default: default
              extraFlag:
                type: string
                required: false
                default: none
            steps:
              - id: step1
                kind: agent
                workspace: read_only
                session: reuse
                prompt: "模块={{inputs.targetModule}}; 预设={{inputs.verifyPreset}}; 附加={{inputs.extraFlag}}"
                next: done_step
              - id: done_step
                kind: deliver
                mode: complete
                summaryTemplate: 完成
            """;
        h.SaveRepoWorkflow("required-inputs-flow", yaml);

        // 1) 标签树 DefaultWorkflowInputs 继承与子标签覆盖父标签
        TagItem parentTag = h.TagService.CreateTag(new CreateTagRequest
        {
            Name = "父研发标签",
            DefaultWorkflowId = "repo:required-inputs-flow",
            DefaultWorkflowInputs = new Dictionary<string, string>
            {
                ["targetModule"] = "parent-mod",
                ["extraFlag"] = "from-parent"
            }
        });
        TagItem childTag = h.TagService.CreateTag(new CreateTagRequest
        {
            Name = "子模块标签",
            ParentId = parentTag.Id,
            DefaultWorkflowInputs = new Dictionary<string, string>
            {
                ["targetModule"] = "child-mod"
            }
        });

        (_, _, string? inheritedWf, Dictionary<string, string>? inheritedInputs) =
            h.TagService.ResolveInheritedDefaults([childTag.Id]);
        Assert.Equal("repo:required-inputs-flow", inheritedWf);
        Assert.NotNull(inheritedInputs);
        Assert.Equal("child-mod", inheritedInputs!["targetModule"]);
        Assert.Equal("from-parent", inheritedInputs["extraFlag"]);

        // 2) 建单显式覆盖标签默认并持久化至 SQLite；未传 verifyPreset 时从 task.VerifyPreset 自动补齐
        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "带必填参数的工作流工单",
            TagIds = [childTag.Id],
            VerifyPreset = "fast",
            WorkflowInputs = new Dictionary<string, string> { ["targetModule"] = "explicit-mod" },
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });

        TaskItem reloaded = h.BoardService.GetTaskDetail(task.Id)!.Task;
        Assert.NotNull(reloaded.WorkflowInputs);
        Assert.Equal("explicit-mod", reloaded.WorkflowInputs!["targetModule"]);
        Assert.Equal("from-parent", reloaded.WorkflowInputs["extraFlag"]);

        // 执行前允许修改 WorkflowInputs
        TaskItem updatedBeforeRun = h.BoardService.UpdateTask(task.Id, new UpdateTaskRequest
        {
            WorkflowInputs = new Dictionary<string, string>
            {
                ["targetModule"] = "updated-mod",
                ["extraFlag"] = "updated-flag"
            }
        });
        Assert.Equal("updated-mod", updatedBeforeRun.WorkflowInputs!["targetModule"]);

        // 3) 派发启动工作流：必填无默认值参数 targetModule 成功注入，且 verifyPreset 自动补齐为 fast
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        TaskItem afterStart = h.BoardService.GetTaskDetail(task.Id)!.Task;
        Assert.False(string.IsNullOrWhiteSpace(afterStart.WorkflowRunId));
        Assert.Single(h.PrimaryAdapter.LaunchedRequests);
        Assert.Contains("模块=updated-mod; 预设=fast; 附加=updated-flag", h.PrimaryAdapter.LaunchedRequests[0].Prompt, StringComparison.Ordinal);

        // 4) 绑定活跃 WorkflowRunId 后禁止修改 WorkflowInputs
        Assert.Throws<InvalidOperationException>(() =>
            h.BoardService.UpdateTask(task.Id, new UpdateTaskRequest
            {
                WorkflowInputs = new Dictionary<string, string> { ["targetModule"] = "hack" }
            }));

        // 5) 快照包含 workflowRunStatusByTaskId 且严禁含 approvalNonce
        object snapObj = h.SnapshotPayloadBuilder.Build(filter: null);
        string snapJson = JsonSerializer.Serialize(snapObj);
        Assert.Contains("workflowRunStatusByTaskId", snapJson, StringComparison.Ordinal);
        Assert.Contains("Running", snapJson, StringComparison.Ordinal);
        Assert.DoesNotContain("approvalNonce", snapJson, StringComparison.OrdinalIgnoreCase);

        // 6) 定时任务持久化与派单透传 WorkflowInputs
        ScheduledTaskService schedService = new(
            new SqliteScheduledTaskRepository(h.DbPath),
            h.TaskRepo,
            h.BoardService,
            h.Config,
            h.Notifier,
            h.TagService);
        ScheduledTaskItem sched = schedService.CreateSchedule(new CreateScheduledTaskRequest
        {
            Name = "工作流定时单",
            TaskTitleTemplate = "定时工单 #{run}",
            WorkflowId = "repo:required-inputs-flow",
            WorkflowInputs = new Dictionary<string, string> { ["targetModule"] = "sched-mod" },
            PublishImmediately = false
        });
        ScheduledTaskItem reloadedSched = schedService.GetSchedule(sched.Id)!;
        Assert.Equal("sched-mod", reloadedSched.WorkflowInputs!["targetModule"]);

        ScheduleTriggerResult triggered = await schedService.TriggerNowAsync(sched.Id);
        Assert.True(triggered.Created);
        TaskItem schedTask = h.BoardService.GetTaskDetail(triggered.CreatedTask!.Id)!.Task;
        Assert.Equal("sched-mod", schedTask.WorkflowInputs!["targetModule"]);
    }

    // 行为: [P1-2] parent-wrapup-audit 复用 independent-review-loop 时默认 updatePlanOnFix=false 不污染父单方案台账；plan-review-implement 传 true 时正常更新
    [Fact]
    public async Task P1_2_IndependentReviewLoop_UpdatePlanOnFix_IsolatesParentWrapupFromPlanMetadata()
    {
        using AuditTestHarness h = new(_tempRoot);

        // 1) 编译验证两个内置流程的 GovernanceBridgeEnabled 行为
        WorkflowLibraryStore lib = h.WorkflowCoordinator.CreateLibraryStore();
        WorkflowCompileResult wrapupCompile = lib.LoadAndCompile("builtin:parent-wrapup-audit");
        Assert.True(wrapupCompile.Succeeded);
        CompiledWorkflowStep wrapupFix = wrapupCompile.Graph!.GetStepRequired("independent_audit/fix");
        Assert.Equal("{{inputs.updatePlanOnFix}}", wrapupFix.GovernanceBridgeEnabled);

        WorkflowCompileResult priCompile = lib.LoadAndCompile("builtin:plan-review-implement");
        Assert.True(priCompile.Succeeded);
        CompiledWorkflowStep priFix = priCompile.Graph!.GetStepRequired("plan_review/fix");
        Assert.Equal("{{inputs.updatePlanOnFix}}", priFix.GovernanceBridgeEnabled);

        // 2) 运行 parent-wrapup-audit 到 independent_audit/fix 并推进 -> 父单既有 PlanDocPath/PlanSummary/CurrentPlanVersion 丝毫不受污染
        TaskItem parent = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "父单收尾隔离验证",
            WorkflowId = "builtin:parent-wrapup-audit",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });
        // 预先写入原始父单方案元数据（通过直接设置 PlanDocPath/Summary 模拟已有方案）
        h.BoardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            TaskItem t = repo.GetTask(parent.Id)!;
            t.PlanDocPath = "original-plan.md";
            t.PlanSummary = "原始设计方案";
            t.CurrentPlanVersion = 2;
            repo.UpdateTask(t);
        }, "seed_plan");

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        string runId = h.BoardService.GetTaskDetail(parent.Id)!.Task.WorkflowRunId!;
        string storageDir = h.StorageService.GetTaskStorageDir(parent.Id, createIfMissing: true);
        File.WriteAllText(Path.Combine(storageDir, "wrapup-summary.md"), "# 汇总");

        // summarize_subtasks -> independent_audit/review
        WorkflowRunRecord run = h.WorkflowRepo.GetRun(runId)!;
        WorkflowTaskOperationResult adv1 = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            Summary = "汇总完成"
        }, CancellationToken.None);
        Assert.Equal("independent_audit/review", adv1.Run!.CurrentStepId);

        // independent_audit/review 输出 NEEDS_CHANGES -> verdict_gate 失败 -> independent_audit/fix
        Directory.CreateDirectory(Path.Combine(storageDir, "reviews"));
        File.WriteAllText(Path.Combine(storageDir, "reviews", "independent_audit-r1.md"), "Verdict: NEEDS_CHANGES");
        WorkflowTaskOperationResult adv2 = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = adv1.Run.CurrentStepToken!,
            Summary = "发现问题",
            Verdict = "NEEDS_CHANGES"
        }, CancellationToken.None);
        Assert.Equal("independent_audit/fix", adv2.Run!.CurrentStepId);

        // 推进 independent_audit/fix（传递 artifactPath="wrapup-summary.md"）
        WorkflowTaskOperationResult adv3 = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = adv2.Run.CurrentStepToken!,
            Summary = "已修订汇总",
            ArtifactPath = "wrapup-summary.md"
        }, CancellationToken.None);
        Assert.True(adv3.Succeeded);
        Assert.Equal("independent_audit/review", adv3.Run!.CurrentStepId);

        TaskItem afterFix = h.BoardService.GetTaskDetail(parent.Id)!.Task;
        Assert.Equal("original-plan.md", afterFix.PlanDocPath);
        Assert.Equal("原始设计方案", afterFix.PlanSummary);
        Assert.Equal(2, afterFix.CurrentPlanVersion);
    }

    // 行为: [P1-3] 父目录 Junction/Symlink 逃逸拦截（WorkflowLibraryStore & EvaluateCheckStep）以及 2MB 产物大小上限
    [Fact]
    public void P1_3_SymlinkParentDirectoryEscape_AndCheckArtifactSizeLimit_AreRejected()
    {
        string globalRoot = Path.Combine(_tempRoot, "wf-global");
        string outsideDir = Path.Combine(_tempRoot, "outside-secret");
        Directory.CreateDirectory(globalRoot);
        Directory.CreateDirectory(outsideDir);

        string secretYaml = Path.Combine(outsideDir, "escaped.yaml");
        File.WriteAllText(secretYaml, """
            schemaVersion: 1
            id: sub/escaped
            kind: workflow
            entry: s1
            steps:
              - id: s1
                kind: deliver
                mode: complete
            """);
        File.WriteAllText(Path.Combine(outsideDir, "review.md"), "Verdict: PASS");

        // 使用 NTFS Directory Junction（Windows 非管理员即可创建）模拟父目录链接逃逸
        string junctionPath = Path.Combine(globalRoot, "sub");
        bool createdLink = TryCreateDirectoryJunctionOrSymlink(junctionPath, outsideDir);
        Assert.True(createdLink, "无法在测试环境创建目录联接/符号链接");

        WorkflowLibraryStore store = new(globalRoot);
        Assert.False(WorkflowLibraryStore.EnsureNoSymlinkEscape(globalRoot, Path.Combine(junctionPath, "escaped.yaml"), out string? escapeErr));
        Assert.False(string.IsNullOrWhiteSpace(escapeErr));

        // TryGet / Save / Delete 全部拒绝
        Assert.False(store.TryGet("global:sub/escaped", out _, out string? getErr));
        Assert.False(string.IsNullOrWhiteSpace(getErr));

        WorkflowSaveResult saveRes = store.Save("global:sub/newflow", """
            schemaVersion: 1
            id: sub/newflow
            kind: workflow
            entry: d1
            steps:
              - id: d1
                kind: deliver
                mode: complete
            """, WorkflowSaveScope.Global);
        Assert.False(saveRes.Succeeded);
        Assert.Contains(saveRes.Diagnostics, d => d.Code == "PATH_SANDBOX_VIOLATION");

        Assert.False(store.Delete("global:sub/escaped", WorkflowSourceLayer.Global, out string? delErr));
        Assert.False(string.IsNullOrWhiteSpace(delErr));

        // EvaluateCheckStep 拒绝经由父目录联接读取根目录外产物，且拒绝 >2MB 产物
        CompiledWorkflowStep checkStep = new()
        {
            Id = "chk",
            LocalStepId = "chk",
            Kind = WorkflowStepKind.Verify,
            VerifyMode = WorkflowVerifyMode.Check,
            Check = new WorkflowCheckSpec { ArtifactPath = "sub/review.md", VerdictField = "verdict" }
        };
        WorkflowCheckResult escapeCheck = WorkflowGuardEvaluator.EvaluateCheckStep(checkStep, new WorkflowCheckEvaluationContext
        {
            TemplateContext = new WorkflowTemplateContext(),
            StorageDirPath = globalRoot
        });
        Assert.False(escapeCheck.Passed);
        Assert.Equal("ARTIFACT_SANDBOX_VIOLATION", escapeCheck.FailureCode);

        string hugeFile = Path.Combine(globalRoot, "huge.md");
        File.WriteAllText(hugeFile, new string('A', WorkflowLimits.MaxCheckArtifactBytes + 64));
        CompiledWorkflowStep hugeStep = new()
        {
            Id = "chk-huge",
            LocalStepId = "chk-huge",
            Kind = WorkflowStepKind.Verify,
            VerifyMode = WorkflowVerifyMode.Check,
            Check = new WorkflowCheckSpec { ArtifactPath = "huge.md", VerdictField = "verdict" }
        };
        WorkflowCheckResult hugeCheck = WorkflowGuardEvaluator.EvaluateCheckStep(hugeStep, new WorkflowCheckEvaluationContext
        {
            TemplateContext = new WorkflowTemplateContext(),
            StorageDirPath = globalRoot
        });
        Assert.False(hugeCheck.Passed);
        Assert.Equal("ARTIFACT_TOO_LARGE", hugeCheck.FailureCode);
    }

    // 行为: [P1-4] SqliteWorkflowRunRepository 共享作用域下 ExecuteInTransaction 真正开启/回滚事务，且 PruneTerminalRuns 单连接原子执行
    [Fact]
    public void P1_4_SqliteWorkflowRunRepository_SharedScopeTransactionRollback_AndAtomicPrune()
    {
        string dbPath = Path.Combine(_tempRoot, "shared-tx.db");
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteWorkflowRunRepository wfRepo = new(taskRepo);
        wfRepo.Initialize();

        WorkflowRunRecord MakeRun(string id, WorkflowRunStatus status, DateTimeOffset ts) => new()
        {
            RunId = id,
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = 1,
            WorkflowId = "builtin:quick-bugfix",
            WorkflowName = "test",
            WorkflowSourceSha256 = "sha",
            CompiledGraphJson = "{}",
            InputsJson = "{}",
            Status = status,
            CreatedAtUtc = ts,
            UpdatedAtUtc = ts,
            CompletedAtUtc = status == WorkflowRunStatus.Completed ? ts : null
        };

        DateTimeOffset now = DateTimeOffset.UtcNow;

        // 1) 共享模式外部未开事务时，ExecuteInTransaction 抛异常必须回滚先前插入的 Run
        Assert.Throws<InvalidOperationException>(() =>
        {
            wfRepo.ExecuteInTransaction<int>(() =>
            {
                wfRepo.InsertRun(MakeRun("wft_rollback_test", WorkflowRunStatus.Running, now));
                throw new InvalidOperationException("forced rollback");
            });
        });
        Assert.Null(wfRepo.GetRun("wft_rollback_test"));

        // 2) PruneTerminalRuns 在共享模式下不开启双连接且原子清理超额终态 Run
        wfRepo.InsertRun(MakeRun("wft_old_1", WorkflowRunStatus.Completed, now.AddDays(-10)));
        wfRepo.InsertRun(MakeRun("wft_old_2", WorkflowRunStatus.Completed, now.AddDays(-5)));
        wfRepo.InsertRun(MakeRun("wft_keep_1", WorkflowRunStatus.Completed, now.AddHours(-1)));

        IReadOnlyList<string> pruned = wfRepo.PruneTerminalRuns(WorkflowCarrierKind.TaskBound, maxKeepCount: 1, maxAge: TimeSpan.FromDays(30), nowUtc: now);
        Assert.Equal(2, pruned.Count);
        Assert.Null(wfRepo.GetRun("wft_old_1"));
        Assert.Null(wfRepo.GetRun("wft_old_2"));
        Assert.NotNull(wfRepo.GetRun("wft_keep_1"));
    }

    // 行为: [P1-5] board_get_task 按 ResolveCurrentSessionAdapter 路由 sessionOpenHint
    [Fact]
    public async Task P1_5_HandleGetTask_RoutesOpenHintByCurrentSessionAdapter()
    {
        using AuditTestHarness h = new(_tempRoot);
        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "多适配器路由测试",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });
        h.BoardService.BindExecutionContext(
            task.Id,
            "sec-session-42",
            "title",
            branchName: null,
            worktreePath: null,
            adapterName: "secondary",
            model: "model-b",
            stepId: "review");

        JsonElement res = await CallMcpAsync(h.McpDispatcher, "board_get_task", new { taskId = task.Id });
        string openHint = res.GetProperty("sessionOpenHint").GetString()!;
        Assert.StartsWith("secondary://", openHint, StringComparison.Ordinal);
    }

    // 行为: [P1-7] WorkflowStartupRecoveryService 检测步骤切换后 task.SessionId 非空但 currentExec.SessionId 为空并退回排队轮换 Token
    [Fact]
    public async Task P1_7_StartupRecovery_RequeuesWhenTaskHasOldSessionId_ButCurrentExecHasNoSessionId()
    {
        using AuditTestHarness h = new(_tempRoot);
        string yaml = """
            schemaVersion: 1
            id: recovery-step-switch
            name: 步骤切换崩溃恢复测试
            kind: workflow
            entry: s1
            steps:
              - id: s1
                kind: agent
                workspace: read_only
                session: reuse
                prompt: 第一步
                next: s2
              - id: s2
                kind: agent
                workspace: read_only
                session: fresh
                prompt: 第二步
                next: d1
              - id: d1
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("recovery-step-switch", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "步骤切换重启恢复",
            WorkflowId = "repo:recovery-step-switch",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        WorkflowRunRecord run = h.WorkflowRepo.GetRun(runId)!;
        string oldToken = run.CurrentStepToken!;

        // 模拟：已推进到 s2（task.SessionId 仍是 s1 的旧会话，但 s2 的 exec.SessionId 尚未绑定即发生进程崩溃）
        WorkflowStepExecutionRecord currentExec = h.WorkflowRepo.GetStepExecution(run.CurrentExecutionId!)!;
        currentExec.SessionId = null;
        h.WorkflowRepo.UpdateStepExecution(currentExec);

        TaskItem beforeRecovery = h.BoardService.GetTaskDetail(task.Id)!.Task;
        Assert.False(string.IsNullOrWhiteSpace(beforeRecovery.SessionId));

        WorkflowStartupRecoveryService recovery = new(
            h.BoardService,
            h.WorkflowRepo,
            h.WorkflowCoordinator,
            NullLogger<WorkflowStartupRecoveryService>.Instance);
        WorkflowStartupRecoveryReport report = await recovery.RecoverBeforeWorkersStartAsync(CancellationToken.None);

        Assert.Equal(1, report.RequeuedInterruptedAgentRuns);
        TaskItem afterRecovery = h.BoardService.GetTaskDetail(task.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Queued, afterRecovery.Status);
        WorkflowRunRecord afterRun = h.WorkflowRepo.GetRun(runId)!;
        Assert.NotEqual(oldToken, afterRun.CurrentStepToken);
    }

    // 行为: [P1-8] StartManagedTestVerifyStepAsync 与 ExecuteDeliverStepAsync(complete) 异常闭环不卡死；[P1-9] ResolveApprovalAsync 遵守 DispatchPaused 与 MaxConcurrency
    [Fact]
    public async Task P1_8_And_P1_9_DeliverCompleteFailureClosesCleanly_AndApprovalRespectsPauseAndConcurrencyCap()
    {
        using AuditTestHarness h = new(_tempRoot);
        string yaml = """
            schemaVersion: 1
            id: approval-cap-test
            name: 审批并发上限测试
            kind: workflow
            entry: draft
            steps:
              - id: draft
                kind: agent
                workspace: read_only
                session: reuse
                prompt: 起草
                next: approve
              - id: approve
                kind: approval
                prompt: 人工审批
                onApprove: next_work
                onReject: draft
                maxIterations: 2
                onMaxIterations: $escalate
              - id: next_work
                kind: agent
                workspace: read_only
                session: reuse
                prompt: 审批后步骤
                next: deliver_step
              - id: deliver_step
                kind: deliver
                mode: complete
                summaryTemplate: 完成
            """;
        h.SaveRepoWorkflow("approval-cap-test", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "P1-9 审批恢复限流测试",
            WorkflowId = "repo:approval-cap-test",
            AdapterName = "primary",
            Model = "model-a",
            RequireWalkthrough = true, // 稍后用于验证 deliver(complete) 缺 Walkthrough 异常闭环
            PublishImmediately = true
        });
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        WorkflowRunRecord run = h.WorkflowRepo.GetRun(runId)!;

        // 推进到 approve
        WorkflowTaskOperationResult toApproval = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            Summary = "草稿完成"
        }, CancellationToken.None);
        Assert.Equal(WorkflowRunStatus.WaitingApproval, toApproval.Run!.Status);

        // 暂停调度后再审批通过 -> 工单必须退回 Queued 而非直接 Running 超发并发槽！
        h.BoardService.Runtime.UpdateRuntimeSettings(dispatchPaused: true, maxConcurrency: null);
        WorkflowPendingApprovalSnapshot pending = h.WorkflowCoordinator.GetPendingApproval(runId)!;
        WorkflowTaskOperationResult resolved = await h.WorkflowCoordinator.ResolveApprovalAsync(
            runId,
            approved: true,
            approvalNonce: pending.ApprovalNonce,
            note: "同意",
            approvedScopes: null,
            approvedBy: "user",
            approvalSource: "user:test",
            CancellationToken.None);
        Assert.True(resolved.Succeeded);
        Assert.Equal("next_work", resolved.Run!.CurrentStepId);
        Assert.Equal(Enum_TaskStatus.Queued, h.BoardService.GetTaskDetail(task.Id)!.Task.Status);

        // 恢复调度并由调度器认领执行 next_work -> 推进到 deliver(complete)（未写 Walkthrough）-> 异常闭环将 Run 与 Task 转为 Failed 而非抛未捕获异常
        h.BoardService.Runtime.UpdateRuntimeSettings(dispatchPaused: false, maxConcurrency: null);
        TaskItem resumedClaim = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(resumedClaim, CancellationToken.None);
        WorkflowRunRecord runAtNextWork = h.WorkflowRepo.GetRun(runId)!;

        WorkflowTaskOperationResult advDeliver = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = runAtNextWork.CurrentStepToken!,
            Summary = "完成开发但漏写 Walkthrough"
        }, CancellationToken.None);
        Assert.True(advDeliver.Succeeded);
        Assert.Equal(WorkflowRunStatus.Failed, h.WorkflowRepo.GetRun(runId)!.Status);
        Assert.Equal(Enum_TaskStatus.Failed, h.BoardService.GetTaskDetail(task.Id)!.Task.Status);
    }

    // 行为: [P2] 编译器与校验器补充规则、ExtractVerdict Markdown 变体、step.Model 档位解析、AdvanceFromAgentAsync 同 runId 并发串行防护
    [Fact]
    public async Task P2_ValidatorRules_ExtractVerdictMarkdown_ModelTierResolution_AndConcurrentAdvanceSerialization()
    {
        WorkflowCompiler compiler = new();

        // 1) schemaVersion != 1 拒绝
        WorkflowCompileResult badVer = compiler.CompileFromYaml("""
            schemaVersion: 2
            id: bad-ver
            kind: workflow
            entry: d1
            steps:
              - id: d1
                kind: deliver
                mode: complete
            """);
        Assert.False(badVer.Succeeded);
        Assert.Contains(badVer.Diagnostics, d => d.Code == "UNSUPPORTED_SCHEMA_VERSION");

        // 2) defaults.verifyPreset 模板引用未声明变量拒绝
        WorkflowCompileResult badDefaultPreset = compiler.CompileFromYaml("""
            schemaVersion: 1
            id: bad-default-preset
            kind: workflow
            entry: d1
            defaults:
              verifyPreset: "{{inputs.undeclared}}"
            steps:
              - id: d1
                kind: deliver
                mode: complete
            """);
        Assert.False(badDefaultPreset.Succeeded);
        Assert.Contains(badDefaultPreset.Diagnostics, d => d.Code == "TEMPLATE_UNDECLARED_INPUT");

        // 3) 展平后不存在的 steps.<id> 引用拒绝
        WorkflowCompileResult badStepRef = compiler.CompileFromYaml("""
            schemaVersion: 1
            id: bad-step-ref
            kind: workflow
            entry: a1
            steps:
              - id: a1
                kind: agent
                prompt: "引用 {{steps.a1/nonexistent.summary}}"
                next: d1
              - id: d1
                kind: deliver
                mode: complete
            """);
        Assert.False(badStepRef.Succeeded);
        Assert.Contains(badStepRef.Diagnostics, d => d.Code == "TEMPLATE_UNKNOWN_COMPILED_STEP");

        // 4) approval.onReject 未重经代码验证直达代码交付拒绝
        WorkflowCompileResult badRejectPath = compiler.CompileFromYaml("""
            schemaVersion: 1
            id: bad-reject
            kind: workflow
            entry: ap
            steps:
              - id: ap
                kind: approval
                onApprove: d1
                onReject: fix_no_verify
                maxIterations: 2
                onMaxIterations: $escalate
              - id: fix_no_verify
                kind: agent
                prompt: 修改代码但不跑测试
                next: d1
              - id: d1
                kind: deliver
                mode: merge_queue
            """);
        Assert.False(badRejectPath.Succeeded);
        Assert.Contains(badRejectPath.Diagnostics, d => d.Code == "DELIVER_WITHOUT_REVERIFICATION");

        // 5) ExtractVerdict 支持 Markdown 变体、优先 YAML frontmatter、正文取最后一条非代码块裁决行
        Assert.Equal("PASS", WorkflowGuardEvaluator.ExtractVerdict("- **Verdict**: PASS", "verdict"));
        Assert.Equal("NEEDS_CHANGES", WorkflowGuardEvaluator.ExtractVerdict("**Verdict:** NEEDS_CHANGES", "verdict"));
        Assert.Equal("PASS", WorkflowGuardEvaluator.ExtractVerdict("Verdict: `PASS`", "verdict"));
        string frontmatterDoc = """
            ---
            verdict: APPROVED
            ---
            正文示例:
            Verdict: NEEDS_CHANGES
            """;
        Assert.Equal("APPROVED", WorkflowGuardEvaluator.ExtractVerdict(frontmatterDoc, "verdict"));
        string multiLineDoc = """
            初步意见：
            Verdict: NEEDS_CHANGES
            ```markdown
            Verdict: FAILED
            ```
            最终复核结论：
            - **Verdict:** `PASS`
            """;
        Assert.Equal("PASS", WorkflowGuardEvaluator.ExtractVerdict(multiLineDoc, "verdict"));

        // 6) TaskPromptBuilder 兼容 "readonly" 与 "read_only"
        string roPrompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
            new TaskDetailSnapshot
            {
                Task = new TaskItem { Id = 1, Title = "t", Description = "d" },
                Prerequisites = [],
                Dependents = [],
                Events = []
            },
            new BoardProjectConfig { RepositoryRoot = _tempRoot },
            "explore",
            "hello",
            worktreePath: _tempRoot,
            branchName: "main",
            workspaceMode: "readonly");
        Assert.Contains("只读（read_only）", roPrompt, StringComparison.Ordinal);

        // 7) WorkflowCoordinator 步骤级 step.Model 接入 UserModelTiersConfig 档位解析 + AdvanceFromAgentAsync 并发串行防护
        using AuditTestHarness h = new(_tempRoot);
        h.Config.UserModelTiers.Pro.AdapterName = "secondary";
        h.Config.UserModelTiers.Pro.Model = "tier-pro-model";

        string tierYaml = """
            schemaVersion: 1
            id: tier-and-concurrent-advance
            name: 档位与并发推进测试
            kind: workflow
            entry: plan_step
            steps:
              - id: plan_step
                kind: agent
                workspace: read_only
                session: reuse
                model: pro
                governanceBridge: submit_plan
                prompt: 起草方案
                next: done_step
              - id: done_step
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("tier-and-concurrent-advance", tierYaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "档位解析与并发推进测试",
            WorkflowId = "repo:tier-and-concurrent-advance",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        // 确认 step.Model="pro" 经 UserModelTiersConfig 路由到 secondary + tier-pro-model，且标题走 BuildWorkflowStepSessionTitle
        Assert.Single(h.SecondaryAdapter.LaunchedRequests);
        Assert.Equal("tier-pro-model", h.SecondaryAdapter.LaunchedRequests[0].ModelOverride);
        Assert.Contains("[Flow:plan_step]", h.SecondaryAdapter.LaunchedRequests[0].SessionTitle, StringComparison.Ordinal);

        // 同 StepToken 并发调用两次 AdvanceFromAgentAsync -> 仅一次成功且方案版本只递增一次，另一次返回终态或过时错误
        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        string token = h.WorkflowRepo.GetRun(runId)!.CurrentStepToken!;
        Task<WorkflowTaskOperationResult> c1 = h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = token,
            Summary = "方案并发提交 1"
        }, CancellationToken.None);
        Task<WorkflowTaskOperationResult> c2 = h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = token,
            Summary = "方案并发提交 2"
        }, CancellationToken.None);
        WorkflowTaskOperationResult[] concurrentResults = await Task.WhenAll(c1, c2);

        Assert.Equal(1, concurrentResults.Count(r => r.Succeeded));
        Assert.Equal(1, concurrentResults.Count(r => !r.Succeeded));
        Assert.Equal(1, h.BoardService.GetTaskDetail(task.Id)!.Task.CurrentPlanVersion);
    }

    // 行为: [R2-P0] Running(read_only) 与 Waiting(WorkflowApproval) 活跃工作流工单调用 StartImplementationAsync / MarkImplementationStarted / board_start_implementation / board_approve_plan 均被拒绝且严禁触发 IsolateAsync
    [Fact]
    public async Task R2_P0_StartImplementation_And_ApprovePlan_RejectActiveWorkflowAndApprovalWithoutCallingIsolate()
    {
        using AuditTestHarness h = new(_tempRoot);
        string yaml = """
            schemaVersion: 1
            id: r2-start-impl-bypass
            name: R2 StartImplementation 旁路封堵测试
            kind: workflow
            entry: draft
            steps:
              - id: draft
                kind: agent
                workspace: read_only
                session: reuse
                prompt: 起草内容
                next: gate
              - id: gate
                kind: approval
                prompt: 请审批
                onApprove: done_step
                onReject: draft
                maxIterations: 2
                onMaxIterations: $escalate
              - id: done_step
                kind: deliver
                mode: complete
                summaryTemplate: 完成
            """;
        h.SaveRepoWorkflow("r2-start-impl-bypass", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "R2-P0 StartImplementation 旁路测试",
            WorkflowId = "repo:r2-start-impl-bypass",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        TaskItem runningTask = h.BoardService.GetTaskDetail(task.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Running, runningTask.Status);
        Assert.Null(runningTask.WorktreePath);
        Assert.Equal(0, h.VcsProvider.IsolateCallCount);

        // 场景 1：Running(read_only) 活跃工作流 -> 全部 4 条路径拒绝，且严禁调用 IsolateAsync
        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            h.Coordinator.StartImplementationAsync(task.Id, launchNewSession: false, CancellationToken.None));
        Assert.Throws<InvalidOperationException>(() =>
            h.BoardService.MarkImplementationStarted(task.Id, "task/bypass", Path.Combine(_tempRoot, "wt-bypass")));
        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            CallMcpAsync(h.McpDispatcher, "board_start_implementation", new { taskId = task.Id }));
        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            CallMcpAsync(h.McpDispatcher, "board_approve_plan", new { taskId = task.Id }));

        Assert.Equal(0, h.VcsProvider.IsolateCallCount);
        TaskItem afterRunningAttempts = h.BoardService.GetTaskDetail(task.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Running, afterRunningAttempts.Status);
        Assert.Null(afterRunningAttempts.WorktreePath);

        // 场景 2：推进至 Waiting(WorkflowApproval) -> 全部 4 条路径拒绝，且严禁调用 IsolateAsync
        string runId = runningTask.WorkflowRunId!;
        WorkflowRunRecord run = h.WorkflowRepo.GetRun(runId)!;
        WorkflowTaskOperationResult adv = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            Summary = "已起草"
        }, CancellationToken.None);
        Assert.True(adv.Succeeded);
        Assert.Equal(WorkflowRunStatus.WaitingApproval, adv.Run!.Status);

        TaskItem waitingTask = h.BoardService.GetTaskDetail(task.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Waiting, waitingTask.Status);
        Assert.Equal(Enum_WaitKind.WorkflowApproval, waitingTask.WaitKind);

        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            h.Coordinator.StartImplementationAsync(task.Id, launchNewSession: false, CancellationToken.None));
        Assert.Throws<InvalidOperationException>(() =>
            h.BoardService.MarkImplementationStarted(task.Id, "task/bypass", Path.Combine(_tempRoot, "wt-bypass")));
        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            CallMcpAsync(h.McpDispatcher, "board_start_implementation", new { taskId = task.Id }));
        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            CallMcpAsync(h.McpDispatcher, "board_approve_plan", new { taskId = task.Id }));

        Assert.Equal(0, h.VcsProvider.IsolateCallCount);
        TaskItem afterWaitingAttempts = h.BoardService.GetTaskDetail(task.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Waiting, afterWaitingAttempts.Status);
        Assert.Equal(Enum_WaitKind.WorkflowApproval, afterWaitingAttempts.WaitKind);
        Assert.Null(afterWaitingAttempts.WorktreePath);
    }

    // 行为: [R2-P1] LaunchWithTimeoutAsync / SendPromptToSessionAsync / StartManagedTestVerifyStepAsync 异步期间若工作流已被取消，绝不写回旧对象复活 Cancelled 终态
    [Fact]
    public async Task R2_P1_WorkflowCoordinator_AsyncDispatchAndVerify_DoNotResurrectCancelledRun()
    {
        // 1) LaunchWithTimeoutAsync 期间并发取消：不写回 Run/Exec/Task，且尽力中止刚拉起的孤儿会话
        using (AuditTestHarness h = new(_tempRoot))
        {
            string yaml = """
                schemaVersion: 1
                id: r2-toctou-launch
                name: R2 拉起会话取消竞态
                kind: workflow
                entry: s1
                steps:
                  - id: s1
                    kind: agent
                    workspace: read_only
                    session: fresh
                    prompt: 启动步骤
                    next: d1
                  - id: d1
                    kind: deliver
                    mode: complete
                """;
            h.SaveRepoWorkflow("r2-toctou-launch", yaml);

            TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
            {
                Title = "R2-P1 Launch TOCTOU",
                WorkflowId = "repo:r2-toctou-launch",
                AdapterName = "primary",
                Model = "model-a",
                PublishImmediately = true
            });

            bool cancelledDuringLaunch = false;
            h.PrimaryAdapter.OnLaunchSession = (req, launchedId) =>
            {
                if (!cancelledDuringLaunch && req.Task.Id == task.Id)
                {
                    cancelledDuringLaunch = true;
                    h.Coordinator.CancelTaskAsync(
                        task.Id,
                        Enum_CancelCascadePolicy.DetachDependents,
                        cleanupWorktree: false,
                        reason: "并发取消（Launch）",
                        CancellationToken.None).GetAwaiter().GetResult();
                }
            };

            TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
            await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

            Assert.True(cancelledDuringLaunch);
            TaskItem afterTask = h.BoardService.GetTaskDetail(task.Id)!.Task;
            Assert.Equal(Enum_TaskStatus.Cancelled, afterTask.Status);
            Assert.Null(afterTask.SessionId);

            WorkflowRunRecord finalRun = h.WorkflowRepo.GetRun(afterTask.WorkflowRunId!)!;
            Assert.Equal(WorkflowRunStatus.Cancelled, finalRun.Status);
            Assert.True(finalRun.IsTerminal);
            Assert.False(h.WorkflowCoordinator.HasActiveWorkflowRun(task.Id));
            Assert.Contains("primary-sess-1", h.PrimaryAdapter.CancelledSessionIds);
        }

        // 2) SendPromptToSessionAsync 复用会话期间并发取消：不覆盖终态 Run/Exec
        using (AuditTestHarness h = new(_tempRoot))
        {
            string yaml = """
                schemaVersion: 1
                id: r2-toctou-reuse
                name: R2 复用会话取消竞态
                kind: workflow
                entry: s1
                steps:
                  - id: s1
                    kind: agent
                    workspace: read_only
                    session: reuse
                    prompt: 第一步
                    next: s2
                  - id: s2
                    kind: agent
                    workspace: read_only
                    session: reuse
                    prompt: 第二步
                    next: d1
                  - id: d1
                    kind: deliver
                    mode: complete
                """;
            h.SaveRepoWorkflow("r2-toctou-reuse", yaml);

            TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
            {
                Title = "R2-P1 SendPrompt TOCTOU",
                WorkflowId = "repo:r2-toctou-reuse",
                AdapterName = "primary",
                Model = "model-a",
                PublishImmediately = true
            });

            TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
            await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
            string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
            string token1 = h.WorkflowRepo.GetRun(runId)!.CurrentStepToken!;

            bool cancelledDuringReuse = false;
            h.PrimaryAdapter.OnSendPrompt = (sessionId, _) =>
            {
                if (!cancelledDuringReuse)
                {
                    cancelledDuringReuse = true;
                    h.Coordinator.CancelTaskAsync(
                        task.Id,
                        Enum_CancelCascadePolicy.DetachDependents,
                        cleanupWorktree: false,
                        reason: "并发取消（Reuse）",
                        CancellationToken.None).GetAwaiter().GetResult();
                }
            };

            await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
            {
                StepToken = token1,
                Summary = "第一步完成"
            }, CancellationToken.None);

            Assert.True(cancelledDuringReuse);
            WorkflowRunRecord finalRun = h.WorkflowRepo.GetRun(runId)!;
            Assert.Equal(WorkflowRunStatus.Cancelled, finalRun.Status);
            Assert.True(finalRun.IsTerminal);
            Assert.False(h.WorkflowCoordinator.HasActiveWorkflowRun(task.Id));
            WorkflowStepExecutionRecord? s2Exec = h.WorkflowRepo.GetStepExecutions(runId).LastOrDefault(e => e.StepId == "s2");
            Assert.NotNull(s2Exec);
            Assert.NotEqual(WorkflowStepExecutionStatus.Running, s2Exec!.Status);
            Assert.Equal(WorkflowStepExecutionStatus.Cancelled, s2Exec.Status);
        }

        // 3) StartManagedTestVerifyStepAsync 异步检查指纹期间并发取消：不写回 WaitingVerify 且不入队托管测试
        using (AuditTestHarness h = new(_tempRoot, enableTestQueue: true))
        {
            string yaml = """
                schemaVersion: 1
                id: r2-toctou-verify
                name: R2 托管测试入队前取消竞态
                kind: workflow
                entry: work
                steps:
                  - id: work
                    kind: agent
                    workspace: isolated
                    session: reuse
                    prompt: 实现改动
                    next: run_tests
                  - id: run_tests
                    kind: verify
                    mode: test_queue
                    requireCleanCandidate: true
                    maxIterations: 2
                    onMaxIterations: $escalate
                    onPass: d1
                    onFail: work
                  - id: d1
                    kind: deliver
                    mode: complete
                """;
            h.SaveRepoWorkflow("r2-toctou-verify", yaml);

            TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
            {
                Title = "R2-P1 StartManagedTestVerify TOCTOU",
                WorkflowId = "repo:r2-toctou-verify",
                AdapterName = "primary",
                Model = "model-a",
                PublishImmediately = true
            });

            TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
            await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
            string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
            string token1 = h.WorkflowRepo.GetRun(runId)!.CurrentStepToken!;

            bool cancelledDuringVerifyPrecheck = false;
            h.VcsProvider.OnCaptureCandidate = capturedTask =>
            {
                if (!cancelledDuringVerifyPrecheck && capturedTask.Id == task.Id)
                {
                    cancelledDuringVerifyPrecheck = true;
                    h.Coordinator.CancelTaskAsync(
                        task.Id,
                        Enum_CancelCascadePolicy.DetachDependents,
                        cleanupWorktree: false,
                        reason: "并发取消（VerifyPrecheck）",
                        CancellationToken.None).GetAwaiter().GetResult();
                }
            };

            await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
            {
                StepToken = token1,
                Summary = "代码就绪"
            }, CancellationToken.None);

            Assert.True(cancelledDuringVerifyPrecheck);
            WorkflowRunRecord finalRun = h.WorkflowRepo.GetRun(runId)!;
            Assert.Equal(WorkflowRunStatus.Cancelled, finalRun.Status);
            Assert.True(finalRun.IsTerminal);
            Assert.False(h.WorkflowCoordinator.HasActiveWorkflowRun(task.Id));
            WorkflowStepExecutionRecord? verifyExec = h.WorkflowRepo.GetStepExecutions(runId).LastOrDefault(e => e.StepId == "run_tests");
            Assert.NotNull(verifyExec);
            Assert.NotEqual(WorkflowStepExecutionStatus.WaitingVerify, verifyExec!.Status);
            Assert.Equal(WorkflowStepExecutionStatus.Cancelled, verifyExec.Status);
            TestQueueSnapshot queueSnap = h.TestQueueService!.GetSnapshot();
            Assert.Empty(queueSnap.Running);
            Assert.Empty(queueSnap.Queued);
            Assert.Empty(queueSnap.RecentCompleted);
        }
    }

    // 行为: [R2-P1] TaskDeliveryGateService.ResolveArtifactContent 拒绝符号链接逃逸与超限产物；ExecuteCommandVerifyStepAsync 拒绝 workingDirectory 符号链接逃逸
    [Fact]
    public async Task R2_P1_DeliveryGateArtifactAndCommandVerifyWorkingDir_RejectSymlinkEscapeAndOversizedArtifact()
    {
        using AuditTestHarness h = new(_tempRoot, reviewPolicy: Enum_ReviewPolicy.Agent);
        string outsideDir = Path.Combine(_tempRoot, "r2-outside-secret");
        Directory.CreateDirectory(outsideDir);
        File.WriteAllText(Path.Combine(outsideDir, "review.md"), "Verdict: PASS");

        // 1) TaskDeliveryGateService.ResolveArtifactContent：符号链接逃逸 + 超 2MB 产物拒绝
        string reviewYaml = """
            schemaVersion: 1
            id: r2-artifact-sandbox
            name: R2 桥接产物沙箱校验
            kind: workflow
            entry: review_step
            steps:
              - id: review_step
                kind: agent
                workspace: isolated
                session: reuse
                evidenceKind: review
                governanceBridge: record_review
                prompt: 审查
                next: d1
              - id: d1
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("r2-artifact-sandbox", reviewYaml);

        TaskItem reviewTask = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "R2-P1 桥接产物沙箱测试",
            WorkflowId = "repo:r2-artifact-sandbox",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });
        TaskItem claimedReview = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimedReview, CancellationToken.None);

        string reviewRunId = h.BoardService.GetTaskDetail(reviewTask.Id)!.Task.WorkflowRunId!;
        WorkflowRunRecord reviewRun = h.WorkflowRepo.GetRun(reviewRunId)!;
        string storageDir = h.StorageService.GetTaskStorageDir(reviewTask.Id, createIfMissing: true);

        string storageJunction = Path.Combine(storageDir, "sub");
        Assert.True(TryCreateDirectoryJunctionOrSymlink(storageJunction, outsideDir), "无法创建测试目录联接");

        InvalidOperationException symlinkEx = await Assert.ThrowsAsync<InvalidOperationException>(() =>
            h.WorkflowCoordinator.AdvanceFromAgentAsync(reviewRunId, new WorkflowAdvanceRequest
            {
                StepToken = reviewRun.CurrentStepToken!,
                Summary = "尝试通过联接读取外部评审文件",
                ArtifactPath = "sub/review.md"
            }, CancellationToken.None));
        Assert.Contains("ARTIFACT_SANDBOX_VIOLATION", symlinkEx.Message, StringComparison.Ordinal);

        string hugePath = Path.Combine(storageDir, "huge-review.md");
        File.WriteAllText(hugePath, new string('X', WorkflowLimits.MaxCheckArtifactBytes + 64));
        InvalidOperationException sizeEx = await Assert.ThrowsAsync<InvalidOperationException>(() =>
            h.WorkflowCoordinator.AdvanceFromAgentAsync(reviewRunId, new WorkflowAdvanceRequest
            {
                StepToken = reviewRun.CurrentStepToken!,
                Summary = "尝试读取超限评审文件",
                ArtifactPath = "huge-review.md"
            }, CancellationToken.None));
        Assert.Contains("ARTIFACT_TOO_LARGE", sizeEx.Message, StringComparison.Ordinal);

        // 2) WorkflowCoordinator.ExecuteCommandVerifyStepAsync：workingDirectory 符号链接逃逸返回 WORKING_DIR_SANDBOX_VIOLATION
        string cmdYaml = """
            schemaVersion: 1
            id: r2-cmd-workdir-sandbox
            name: R2 命令验证工作目录符号链接沙箱
            kind: workflow
            entry: run_cmd
            steps:
              - id: run_cmd
                kind: verify
                mode: command
                workingDirectory: escaped_dir
                executable: dotnet
                args:
                  - "--version"
                requireCleanCandidate: true
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: d1
                onFail: fix_step
              - id: fix_step
                kind: agent
                workspace: isolated
                session: reuse
                prompt: 修复
                next: run_cmd
              - id: d1
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("r2-cmd-workdir-sandbox", cmdYaml);

        TaskItem cmdTask = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "R2-P1 workingDirectory 联接逃逸测试",
            WorkflowId = "repo:r2-cmd-workdir-sandbox",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });
        VcsWorkspaceLease cmdLease = await h.VcsProvider.IsolateAsync(cmdTask, CancellationToken.None);
        h.BoardService.BindWorktreeLocation(cmdTask.Id, cmdLease.BranchName, cmdLease.WorkspacePath, cmdLease.BaselineId);

        string worktreeJunction = Path.Combine(cmdLease.WorkspacePath, "escaped_dir");
        Assert.True(TryCreateDirectoryJunctionOrSymlink(worktreeJunction, outsideDir), "无法创建工作区目录联接");

        TaskItem claimedCmd = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimedCmd, CancellationToken.None);

        string cmdRunId = h.BoardService.GetTaskDetail(cmdTask.Id)!.Task.WorkflowRunId!;
        WorkflowRunRecord cmdRun = h.WorkflowRepo.GetRun(cmdRunId)!;
        Assert.Equal("fix_step", cmdRun.CurrentStepId);
        WorkflowStepExecutionRecord? cmdExec = h.WorkflowRepo.GetStepExecutions(cmdRunId).FirstOrDefault(e => e.StepId == "run_cmd");
        Assert.NotNull(cmdExec);
        Assert.Equal("WORKING_DIR_SANDBOX_VIOLATION", cmdExec!.Error);
    }

    private static bool TryCreateDirectoryJunctionOrSymlink(string linkPath, string targetPath)
    {
        if (OperatingSystem.IsWindows())
        {
            ProcessStartInfo psi = new("cmd.exe", $"/c mklink /J \"{linkPath}\" \"{targetPath}\"")
            {
                UseShellExecute = false,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                CreateNoWindow = true
            };
            TestAsyncWaitHelper.ProcessRunResult result = TestAsyncWaitHelper.RunProcessWithTimeout(psi, TimeSpan.FromSeconds(15));
            if (result.Succeeded && Directory.Exists(linkPath))
            {
                return true;
            }
        }

        try
        {
            Directory.CreateSymbolicLink(linkPath, targetPath);
            return Directory.Exists(linkPath);
        }
        catch
        {
            return false;
        }
    }

    private static async Task<JsonElement> CallMcpAsync(BoardMcpToolDispatcher dispatcher, string toolName, object args)
    {
        string rpcReq = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new { name = toolName, arguments = args }
        });
        string? rpcResp = await dispatcher.HandleJsonRpcAsync(rpcReq, CancellationToken.None);
        Assert.False(string.IsNullOrWhiteSpace(rpcResp));
        using JsonDocument respDoc = JsonDocument.Parse(rpcResp!);
        if (respDoc.RootElement.TryGetProperty("error", out JsonElement errEl))
        {
            throw new InvalidOperationException(errEl.GetProperty("message").GetString() ?? errEl.GetRawText());
        }

        JsonElement resultEl = respDoc.RootElement.GetProperty("result");
        if (resultEl.TryGetProperty("isError", out JsonElement isErr) && isErr.GetBoolean())
        {
            string errText = resultEl.GetProperty("content")[0].GetProperty("text").GetString() ?? "MCP error";
            throw new InvalidOperationException(errText);
        }

        string text = resultEl.GetProperty("content")[0].GetProperty("text").GetString() ?? "{}";
        using JsonDocument payloadDoc = JsonDocument.Parse(text);
        return payloadDoc.RootElement.Clone();
    }

    private sealed class AuditTestHarness : IDisposable
    {
        public string RootDir { get; }
        public string RepoRoot { get; }
        public string DbPath { get; }
        public BoardProjectConfig Config { get; }
        public BoardChangeNotifier Notifier { get; } = new();
        public SqliteTaskRepository TaskRepo { get; }
        public SqliteWorkflowRunRepository WorkflowRepo { get; }
        public TagService TagService { get; }
        public TaskStorageService StorageService { get; }
        public TaskGovernanceService GovernanceService { get; }
        public TaskBoardService BoardService { get; }
        public StubVcsProvider VcsProvider { get; }
        public StubAdapter PrimaryAdapter { get; }
        public StubAdapter SecondaryAdapter { get; }
        public HarnessAdapterRegistry AdapterRegistry { get; }
        public TestExecutionQueueService? TestQueueService { get; }
        public WorkflowCoordinator WorkflowCoordinator { get; }
        public TaskExecutionCoordinator Coordinator { get; }
        public BoardSnapshotPayloadBuilder SnapshotPayloadBuilder { get; }
        public BoardMcpToolDispatcher McpDispatcher { get; }

        public AuditTestHarness(
            string parentTempRoot,
            Enum_ReviewPolicy reviewPolicy = Enum_ReviewPolicy.None,
            bool requireTestBeforeSubmit = false,
            bool usesInPlaceWorkspace = false,
            int isolateDelayMs = 0,
            bool enableTestQueue = false)
        {
            RootDir = Path.Combine(parentTempRoot, $"h-{Guid.NewGuid():N}");
            RepoRoot = Path.Combine(RootDir, "repo");
            string dataDir = Path.Combine(RootDir, "data");
            string globalWfDir = Path.Combine(RootDir, "global-workflows");
            Directory.CreateDirectory(RepoRoot);
            Directory.CreateDirectory(dataDir);
            Directory.CreateDirectory(globalWfDir);

            Config = new BoardProjectConfig
            {
                RepositoryId = "audit-repo",
                RepositoryName = "AuditRepo",
                RepositoryRoot = RepoRoot,
                DataDirectory = dataDir,
                WorktreeRoot = Path.Combine(RootDir, "wt"),
                DefaultAdapter = "primary",
                DefaultModel = "model-a",
                ReviewPolicy = reviewPolicy,
                RequireTestBeforeSubmit = requireTestBeforeSubmit,
                RequireParentAuditRound = false,
                MaxConcurrency = 2,
                DefaultWaitTimeoutSeconds = 60,
                MaxWaitTimeoutSeconds = 300
            };
            DbPath = Config.ResolveDatabasePath();

            TaskRepo = new SqliteTaskRepository(DbPath);
            TaskRepo.Initialize();
            WorkflowRepo = new SqliteWorkflowRunRepository(TaskRepo);
            WorkflowRepo.Initialize();

            TagService = new TagService(new SqliteTagRepository(DbPath), Notifier);
            SqliteTaskAttachmentRepository attachRepo = new(DbPath);
            TaskAttachmentService attachService = new(attachRepo, TaskRepo, Config, Notifier);
            StorageService = new TaskStorageService(TaskRepo, Config, Notifier, attachService);
            SqliteTaskMessageRepository msgRepo = new(DbPath);
            TaskMessageService msgService = new(TaskRepo, msgRepo, Notifier);
            SqliteTaskGovernanceRepository govRepo = new(TaskRepo);
            GovernanceService = new TaskGovernanceService(TaskRepo, govRepo, Config, StorageService, Notifier, msgService);
            BoardRuntimeController runtime = new(Config, Notifier);
            BoardService = new TaskBoardService(
                TaskRepo,
                Config,
                Notifier,
                tagService: TagService,
                timelineRepository: null,
                messageService: msgService,
                runtimeController: runtime,
                scheduledTaskRepository: null,
                attachmentService: attachService,
                storageService: StorageService,
                governanceService: GovernanceService);

            VcsProvider = new StubVcsProvider(RootDir, RepoRoot, usesInPlaceWorkspace, isolateDelayMs);
            runtime.SetWorkspaceIsolationState(
                VcsProvider.Capabilities.EffectiveIsolationMode,
                VcsProvider.Capabilities.UsesInPlaceWorkspace,
                null);
            PrimaryAdapter = new StubAdapter("primary");
            SecondaryAdapter = new StubAdapter("secondary");
            AdapterRegistry = new HarnessAdapterRegistry([PrimaryAdapter, SecondaryAdapter]);

            SessionWakeHub wakeHub = new(Notifier);
            CollaborationWaitHub collabHub = new(BoardService, msgService, Notifier);
            MergeWaitHub mergeHub = new(BoardService, Notifier);
            WorkflowWaitHub wfWaitHub = new(Notifier);
            AdapterPromptProfileResolver profileResolver = new(AdapterRegistry, BoardService);
            ProcessRunner processRunner = new();
            if (enableTestQueue)
            {
                TestQueueService = new TestExecutionQueueService(
                    BoardService,
                    processRunner,
                    Notifier,
                    NullLogger<TestExecutionQueueService>.Instance,
                    vcsProvider: VcsProvider);
            }

            TaskDeliveryGateService gateService = new(BoardService, VcsProvider, GovernanceService, testQueueService: TestQueueService, storageService: StorageService);

            WorkflowCoordinator = new WorkflowCoordinator(
                BoardService,
                WorkflowRepo,
                VcsProvider,
                AdapterRegistry,
                profileResolver,
                gateService,
                wfWaitHub,
                processRunner,
                globalWfDir,
                NullLogger<WorkflowCoordinator>.Instance,
                testQueueService: TestQueueService,
                governanceService: GovernanceService,
                storageService: StorageService,
                tagService: TagService,
                mergeWaitHub: mergeHub);

            Coordinator = new TaskExecutionCoordinator(
                BoardService,
                gitManager: null,
                AdapterRegistry,
                wakeHub,
                NullLogger<TaskExecutionCoordinator>.Instance,
                TagService,
                collabHub,
                mergeHub,
                msgService,
                promptProfileResolver: profileResolver,
                vcsProvider: VcsProvider,
                governanceService: GovernanceService,
                deliveryGateService: gateService);
            Coordinator.AttachWorkflowCoordinator(WorkflowCoordinator);
            WorkflowCoordinator.AttachTaskCoordinator(Coordinator);

            SnapshotPayloadBuilder = new BoardSnapshotPayloadBuilder(
                BoardService,
                AdapterRegistry,
                wakeHub,
                collabWaitHub: collabHub,
                mergeWaitHub: mergeHub,
                vcsProvider: VcsProvider,
                workflowStateProbe: WorkflowCoordinator.StateProbe);

            McpDispatcher = new BoardMcpToolDispatcher(
                BoardService,
                Coordinator,
                AdapterRegistry,
                wakeHub,
                TagService,
                messageService: msgService,
                vcsProvider: VcsProvider,
                governanceService: GovernanceService);
        }

        public void SaveRepoWorkflow(string bareId, string yaml)
        {
            string dir = Path.Combine(RepoRoot, ".agentboard", "workflows");
            Directory.CreateDirectory(dir);
            File.WriteAllText(Path.Combine(dir, $"{bareId}.yaml"), yaml, new UTF8Encoding(false));
        }

        public void Dispose()
        {
            Coordinator.Dispose();
            WorkflowCoordinator.Dispose();
        }
    }

    private sealed class StubAdapter(string name) : IHarnessAdapter
    {
        private int _seq;
        public List<AdapterLaunchRequest> LaunchedRequests { get; } = [];
        public List<(string SessionId, string Prompt)> SentFollowups { get; } = [];
        public List<string> CancelledSessionIds { get; } = [];
        public Action<AdapterLaunchRequest, string>? OnLaunchSession { get; set; }
        public Action<string, string>? OnSendPrompt { get; set; }

        public string Name => name;
        public HarnessCapabilities Capabilities => new() { DisplayName = name, SupportsSessionResume = true };
        public bool IsAvailable => true;
        public string StatusSummary => "ok";

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            LaunchedRequests.Add(request);
            string id = $"{name}-sess-{Interlocked.Increment(ref _seq)}";
            OnLaunchSession?.Invoke(request, id);
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = id,
                SessionTitle = request.SessionTitle
            });
        }

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            SentFollowups.Add((sessionId, prompt));
            OnSendPrompt?.Invoke(sessionId, prompt);
            return Task.FromResult(true);
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
        {
            CancelledSessionIds.Add(sessionId);
            return Task.FromResult(true);
        }
        public Task<bool> ArchiveSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> UnarchiveSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> SetSessionMergedStatusAsync(string sessionId, bool merged, string? commitHash, CancellationToken cancellationToken) => Task.FromResult(true);
        public string BuildSessionOpenHint(string sessionId) => $"{name}://{sessionId}";
        public IReadOnlyList<AdapterModelOption> GetBuiltInModels() => [];
    }

    private sealed class StubVcsProvider : IVcsWorkspaceProvider
    {
        private readonly string _rootDir;
        private readonly string _repoRoot;
        private readonly int _isolateDelayMs;
        private int _isolateCount;
        private readonly ConcurrentDictionary<long, string> _activeWorkspaces = new();

        public int IsolateCallCount => Volatile.Read(ref _isolateCount);
        public bool ThrowInPlaceConflictOnIsolate { get; set; }
        public Action<TaskItem>? OnCaptureCandidate { get; set; }
        public VcsCapabilities Capabilities { get; }

        public StubVcsProvider(string rootDir, string repoRoot, bool usesInPlace, int isolateDelayMs)
        {
            _rootDir = rootDir;
            _repoRoot = repoRoot;
            _isolateDelayMs = isolateDelayMs;
            Capabilities = new VcsCapabilities
            {
                EffectiveIsolationMode = usesInPlace ? Enum_WorkspaceIsolationMode.InPlaceBackup : Enum_WorkspaceIsolationMode.Isolated,
                UsesInPlaceWorkspace = usesInPlace,
                SupportsLocalCommit = true
            };
        }

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) =>
            Task.FromResult<string?>("base-sha-1");

        public async Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
        {
            if (_isolateDelayMs > 0)
            {
                await Task.Delay(_isolateDelayMs, cancellationToken).ConfigureAwait(false);
            }

            if (ThrowInPlaceConflictOnIsolate)
            {
                throw new InvalidOperationException("当前 Git 仓库处于原地局部备份模式（串行执行），工单 #999 正在占用主工作区。");
            }

            Interlocked.Increment(ref _isolateCount);
            string wsPath = Capabilities.UsesInPlaceWorkspace
                ? _repoRoot
                : Path.Combine(_rootDir, "wt", $"t-{task.Id}");
            Directory.CreateDirectory(wsPath);
            _activeWorkspaces[task.Id] = wsPath;
            return new VcsWorkspaceLease
            {
                WorkspacePath = wsPath,
                BranchName = $"task/t-{task.Id}",
                BaselineId = "base-sha-1",
                IsInPlace = Capabilities.UsesInPlaceWorkspace
            };
        }

        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken)
        {
            _activeWorkspaces.TryRemove(task.Id, out _);
            return Task.CompletedTask;
        }

        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>(["Src/Demo.cs"], StringComparer.OrdinalIgnoreCase));

        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) =>
            Task.FromResult<byte[]?>(null);

        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmittedCandidate,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken) =>
            Task.FromResult(new VcsApplyResult { Succeeded = true, DeliveredRef = "merged-sha" });

        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(_activeWorkspaces.ContainsKey(task.Id));

        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken)
        {
            OnCaptureCandidate?.Invoke(task);
            return Task.FromResult(new VcsCandidateSnapshot
            {
                Fingerprint = $"fp-t{task.Id}",
                BaselineId = "base-sha-1",
                IsClean = true,
                ChangedPaths = ["Src/Demo.cs"]
            });
        }
    }
}
