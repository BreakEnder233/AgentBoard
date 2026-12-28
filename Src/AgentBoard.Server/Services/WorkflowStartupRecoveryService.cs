using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Services;

public sealed record WorkflowStartupRecoveryReport(
    int ScannedActiveRuns,
    int ReattachedVerifyRuns,
    int ResumedServerSteps,
    int RequeuedInterruptedAgentRuns,
    int RepairedApprovalRuns,
    int ReconciledTerminalRuns,
    int RecoveredDelegatedRuns = 0,
    int CleanedDelegatedWorktrees = 0);

/// <summary>
/// task_bound 工作流启动期确定性恢复服务：
/// 在 BoardRepositoryContext.StartWorkersAsync 启动全部后台 Worker 之前顺序执行，
/// 先预热 WorkflowRuntimeStateProbe，再恢复中断的 WaitingVerify / WaitingMerge / WaitingApproval / 服务端步骤 / 无会话 Agent 步骤，
/// 防止 TaskScheduler / ExternalSessionMonitor 在恢复完成前误判孤儿或抢占执行。
/// </summary>
public sealed class WorkflowStartupRecoveryService
{
    private readonly TaskBoardService _boardService;
    private readonly IWorkflowRunRepository _workflowRepository;
    private readonly WorkflowCoordinator _workflowCoordinator;
    private readonly TestExecutionQueueService? _testQueueService;
    private readonly WorkflowRuntimeEngine _engine = new();
    private readonly ILogger<WorkflowStartupRecoveryService> _logger;
    private volatile DelegatedWorkflowService? _delegatedWorkflowService;

    public WorkflowStartupRecoveryService(
        TaskBoardService boardService,
        IWorkflowRunRepository workflowRepository,
        WorkflowCoordinator workflowCoordinator,
        ILogger<WorkflowStartupRecoveryService> logger,
        TestExecutionQueueService? testQueueService = null,
        DelegatedWorkflowService? delegatedWorkflowService = null)
    {
        _boardService = boardService ?? throw new ArgumentNullException(nameof(boardService));
        _workflowRepository = workflowRepository ?? throw new ArgumentNullException(nameof(workflowRepository));
        _workflowCoordinator = workflowCoordinator ?? throw new ArgumentNullException(nameof(workflowCoordinator));
        _logger = logger ?? throw new ArgumentNullException(nameof(logger));
        _testQueueService = testQueueService;
        _delegatedWorkflowService = delegatedWorkflowService;
    }

    public void AttachDelegatedWorkflowService(DelegatedWorkflowService? delegatedWorkflowService)
    {
        _delegatedWorkflowService = delegatedWorkflowService;
    }

    public async Task<WorkflowStartupRecoveryReport> RecoverBeforeWorkersStartAsync(CancellationToken cancellationToken)
    {
        IReadOnlyList<WorkflowRunRecord> activeRuns = _workflowRepository.ListRuns(
            carrierKind: WorkflowCarrierKind.TaskBound,
            activeOnly: true,
            limit: 1000);

        int reattachedVerify = 0;
        int resumedServer = 0;
        int requeuedAgent = 0;
        int repairedApproval = 0;
        int reconciledTerminal = 0;

        // 1) 先批量预热探针，确保后续任意调度/巡检逻辑看到一致的活跃工作流快照。
        foreach (WorkflowRunRecord run in activeRuns)
        {
            if (run.TaskId.HasValue)
            {
                _workflowCoordinator.StateProbe.UpdateFromRun(run.TaskId.Value, run);
            }
        }

        // 2) 逐条恢复中断的活跃工作流。
        foreach (WorkflowRunRecord run in activeRuns)
        {
            if (cancellationToken.IsCancellationRequested)
            {
                break;
            }

            if (!run.TaskId.HasValue)
            {
                continue;
            }

            long taskId = run.TaskId.Value;
            TaskItem? task = _boardService.GetTaskDetail(taskId)?.Task;

            // 工单不存在或已进入终态（Cancelled/Done），对齐终结工作流记录。
            if (task is null || task.Status == Enum_TaskStatus.Cancelled)
            {
                _workflowCoordinator.CancelActiveRunForTask(taskId, "启动恢复发现关联工单已撤销或不存在，已同步取消工作流。");
                reconciledTerminal++;
                continue;
            }

            CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
            CompiledWorkflowStep? currentStep = !string.IsNullOrWhiteSpace(run.CurrentStepId)
                ? graph.FindStep(run.CurrentStepId)
                : null;
            WorkflowStepExecutionRecord? currentExec = !string.IsNullOrWhiteSpace(run.CurrentExecutionId)
                ? _workflowRepository.GetStepExecution(run.CurrentExecutionId)
                : null;

            if (task.Status == Enum_TaskStatus.Done)
            {
                ReconcileAlreadyDoneTaskRun(taskId, run, currentExec, graph);
                reconciledTerminal++;
                continue;
            }

            if (task.Status == Enum_TaskStatus.Waiting && task.WaitKind == Enum_WaitKind.UserPaused)
            {
                // 休眠挂起态（UserPaused）由休眠恢复流程按优先级显式唤醒，启动恢复严禁覆盖为 Queued 或清除 WaitKind。
                _workflowCoordinator.StateProbe.UpdateFromRun(taskId, run, graph);
                continue;
            }

            switch (run.Status)
            {
                case WorkflowRunStatus.WaitingApproval:
                {
                    if (task.Status != Enum_TaskStatus.Waiting || task.WaitKind != Enum_WaitKind.WorkflowApproval)
                    {
                        RepairApprovalTaskWaitState(taskId, run, currentStep);
                        repairedApproval++;
                    }
                    break;
                }

                case WorkflowRunStatus.WaitingVerify:
                {
                    if (currentExec is not null
                        && !string.IsNullOrWhiteSpace(currentExec.TestRunId)
                        && !string.IsNullOrWhiteSpace(run.CurrentStepToken)
                        && _testQueueService is not null)
                    {
                        TestRunRecord? testRun = _testQueueService.GetRun(currentExec.TestRunId);
                        if (testRun is not null && testRun.Status is Enum_TestRunStatus.Queued or Enum_TestRunStatus.Running)
                        {
                            await _workflowCoordinator.AttachToExistingTestRunAsync(
                                taskId,
                                run.RunId,
                                currentExec.ExecutionId,
                                run.CurrentStepToken,
                                currentExec.TestRunId).ConfigureAwait(false);
                            reattachedVerify++;
                            break;
                        }
                    }

                    // 托管测试在宕机前已丢失或被中断：退回 Queued（不消耗 LoopDomainIterations），由调度器重新驱动验证。
                    RequeueInterruptedStep(taskId, run, currentExec, graph, rotateToken: true,
                        "启动恢复发现托管验证因服务重启中断，已无损退回排队等待重新触发验证。");
                    resumedServer++;
                    break;
                }

                case WorkflowRunStatus.WaitingMerge:
                {
                    if (task.Status == Enum_TaskStatus.MergeQueued)
                    {
                        // 保持 MergeQueued，MergeQueueBackgroundService 启动后会继续合入并回调 IWorkflowMergeObserver。
                        break;
                    }

                    RequeueInterruptedStep(taskId, run, currentExec, graph, rotateToken: false,
                        "启动恢复发现工作流处于 WaitingMerge 但工单不在合并队列，已退回排队重新触发交付。");
                    resumedServer++;
                    break;
                }

                case WorkflowRunStatus.Running:
                {
                    if (currentStep is null)
                    {
                        break;
                    }

                    if (currentStep.Kind is WorkflowStepKind.Verify or WorkflowStepKind.Deliver or WorkflowStepKind.Publish)
                    {
                        RequeueInterruptedStep(taskId, run, currentExec, graph, rotateToken: true,
                            $"启动恢复发现服务端步骤 '{currentStep.Id}' 因服务重启中断，已无损退回排队等待重入驱动。");
                        resumedServer++;
                    }
                    else if (currentStep.Kind is WorkflowStepKind.Agent or WorkflowStepKind.Decision)
                    {
                        if (task.Status is Enum_TaskStatus.Running or Enum_TaskStatus.Planning
                            && (string.IsNullOrWhiteSpace(task.SessionId)
                                || (currentExec is not null && string.IsNullOrWhiteSpace(currentExec.SessionId))))
                        {
                            RequeueInterruptedStep(taskId, run, currentExec, graph, rotateToken: true,
                                $"启动恢复发现工作流步骤 '{currentStep.Id}' 未绑定会话（上次派发被重启中断），已轮换 StepToken 并退回排队。");
                            requeuedAgent++;
                        }
                    }
                    else if (currentStep.Kind == WorkflowStepKind.Parallel)
                    {
                        bool anyPendingBranchUnbound = run.ActiveParallelBranches.Count == 0
                            || run.ActiveParallelBranches.Any(b =>
                                !b.IsTerminal
                                && (string.IsNullOrWhiteSpace(b.SessionId)
                                    || string.IsNullOrWhiteSpace(_workflowRepository.GetStepExecution(b.ExecutionId)?.SessionId)));
                        if (task.Status is Enum_TaskStatus.Running or Enum_TaskStatus.Planning && anyPendingBranchUnbound)
                        {
                            RequeueInterruptedStep(taskId, run, currentExec, graph, rotateToken: true,
                                $"启动恢复发现并行步骤 '{currentStep.Id}' 存在未绑定会话的活跃分支（上次派发被重启中断），已轮换分支 StepToken 并退回排队。");
                            requeuedAgent++;
                        }
                    }

                    break;
                }
            }
        }

        int recoveredDelegated = 0;
        int cleanedDelegatedWorktrees = 0;
        DelegatedWorkflowService? delegatedService = _delegatedWorkflowService;
        if (delegatedService is not null && !cancellationToken.IsCancellationRequested)
        {
            DelegatedStartupRecoveryReport delegatedReport = await delegatedService
                .RecoverInterruptedRunsAsync(_boardService.Config.RepositoryId, cancellationToken)
                .ConfigureAwait(false);
            recoveredDelegated = delegatedReport.RecoveredOrTerminatedRuns + delegatedReport.CascadeCancelledRuns;
            cleanedDelegatedWorktrees = delegatedReport.CleanedRoWorktrees;
        }

        WorkflowStartupRecoveryReport report = new(
            ScannedActiveRuns: activeRuns.Count,
            ReattachedVerifyRuns: reattachedVerify,
            ResumedServerSteps: resumedServer,
            RequeuedInterruptedAgentRuns: requeuedAgent,
            RepairedApprovalRuns: repairedApproval,
            ReconciledTerminalRuns: reconciledTerminal,
            RecoveredDelegatedRuns: recoveredDelegated,
            CleanedDelegatedWorktrees: cleanedDelegatedWorktrees);

        if (activeRuns.Count > 0 || recoveredDelegated > 0 || cleanedDelegatedWorktrees > 0)
        {
            _logger.LogInformation(
                "工作流启动恢复完成：扫描 {Scanned} 个活跃运行（续挂验证={Verify}，重入服务端步骤={Server}，退回无会话Agent={Agent}，修复审批态={Approval}，对齐终态={Terminal}，恢复委派={Delegated}，清理只读worktree={RoWorktrees}）",
                report.ScannedActiveRuns,
                report.ReattachedVerifyRuns,
                report.ResumedServerSteps,
                report.RequeuedInterruptedAgentRuns,
                report.RepairedApprovalRuns,
                report.ReconciledTerminalRuns,
                report.RecoveredDelegatedRuns,
                report.CleanedDelegatedWorktrees);
        }

        return report;
    }

    private void ReconcileAlreadyDoneTaskRun(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord? currentExec,
        CompiledWorkflowGraph graph)
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            WorkflowRunRecord? latest = _workflowRepository.GetRun(run.RunId);
            if (latest is null || latest.IsTerminal)
            {
                return;
            }

            if (currentExec is not null && !currentExec.EndedAtUtc.HasValue)
            {
                currentExec.Status = WorkflowStepExecutionStatus.Completed;
                currentExec.EndedAtUtc = now;
                _workflowRepository.UpdateStepExecution(currentExec);
            }

            foreach (WorkflowActiveParallelBranch ab in latest.ActiveParallelBranches)
            {
                if (!ab.IsTerminal)
                {
                    WorkflowStepExecutionRecord? bExec = _workflowRepository.GetStepExecution(ab.ExecutionId);
                    if (bExec is not null && !bExec.EndedAtUtc.HasValue)
                    {
                        bExec.Status = WorkflowStepExecutionStatus.Completed;
                        bExec.EndedAtUtc = now;
                        _workflowRepository.UpdateStepExecution(bExec);
                    }
                }
            }
            latest.ActiveParallelBranches.Clear();

            latest.Status = WorkflowRunStatus.Completed;
            latest.CurrentStepId = null;
            latest.CurrentExecutionId = null;
            latest.CurrentStepToken = null;
            latest.ApprovalNonce = null;
            latest.OutcomeSummary ??= "启动恢复检测到工单已完成，已同步收口工作流运行。";
            latest.UpdatedAtUtc = now;
            latest.CompletedAtUtc = now;
            _workflowRepository.UpdateRun(latest);
        }, $"workflow_recovery_reconciled:{taskId}");

        _workflowCoordinator.StateProbe.ClearTask(taskId);
    }

    private void RepairApprovalTaskWaitState(
        long taskId,
        WorkflowRunRecord run,
        CompiledWorkflowStep? step)
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            TaskItem? task = repo.GetTask(taskId);
            if (task is null || TaskStateMachine.IsTerminal(task.Status))
            {
                return;
            }

            if (task.Status != Enum_TaskStatus.Waiting)
            {
                task.WaitResumeStatus = task.Status;
            }

            task.Status = Enum_TaskStatus.Waiting;
            task.WaitKind = Enum_WaitKind.WorkflowApproval;
            task.WaitingSinceUtc ??= now;
            task.WaitTimeoutAtUtc = null;
            task.WaitingForTaskIds = [];
            task.WaitReason = $"等待工作流审批：{step?.Title ?? step?.Id ?? run.CurrentStepId}";
            task.UpdatedAtUtc = now;
            repo.UpdateTask(task);
            repo.AppendEvent(task.Id, Enum_EventKind.SystemNotice, "启动恢复已校准工单等待审批状态（WaitKind=WorkflowApproval）。");
        }, $"workflow_recovery_approval:{taskId}");
    }

    private void RequeueInterruptedStep(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord? currentExec,
        CompiledWorkflowGraph graph,
        bool rotateToken,
        string reason)
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            IReadOnlyList<TaskItem> allTasks = repo.GetAllTasks();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(t => t.Id);
            if (!taskById.TryGetValue(taskId, out TaskItem? task) || TaskStateMachine.IsTerminal(task.Status))
            {
                return;
            }

            WorkflowRunRecord? latestRun = _workflowRepository.GetRun(run.RunId);
            if (latestRun is not null && !latestRun.IsTerminal)
            {
                latestRun.Status = WorkflowRunStatus.Running;
                if (rotateToken && currentExec is not null)
                {
                    _engine.RotateStepToken(latestRun, currentExec, now);
                    currentExec.Status = WorkflowStepExecutionStatus.Pending;
                    currentExec.TestRunId = null;
                    _workflowRepository.UpdateStepExecution(currentExec);
                }
                else if (currentExec is not null)
                {
                    currentExec.Status = WorkflowStepExecutionStatus.Pending;
                    _workflowRepository.UpdateStepExecution(currentExec);
                }

                if (latestRun.ActiveParallelBranches.Count > 0)
                {
                    foreach (WorkflowActiveParallelBranch ab in latestRun.ActiveParallelBranches)
                    {
                        if (ab.IsTerminal)
                        {
                            continue;
                        }

                        WorkflowStepExecutionRecord? bExec = _workflowRepository.GetStepExecution(ab.ExecutionId);
                        if (bExec is not null)
                        {
                            if (rotateToken)
                            {
                                _engine.RotateStepToken(latestRun, bExec, now);
                            }

                            if (string.IsNullOrWhiteSpace(ab.SessionId) || string.IsNullOrWhiteSpace(bExec.SessionId))
                            {
                                bExec.SessionId = null;
                                ab.SessionId = null;
                                bExec.Status = WorkflowStepExecutionStatus.Pending;
                                ab.Status = WorkflowStepExecutionStatus.Pending;
                            }

                            _workflowRepository.UpdateStepExecution(bExec);
                        }
                    }
                }

                latestRun.UpdatedAtUtc = now;
                _workflowRepository.UpdateRun(latestRun);
            }

            task.Status = TaskBoardService.AreTaskPrerequisitesSatisfied(task, allTasks, taskById)
                ? Enum_TaskStatus.Queued
                : Enum_TaskStatus.Blocked;
            task.WaitKind = Enum_WaitKind.None;
            task.WaitingSinceUtc = null;
            task.WaitTimeoutAtUtc = null;
            task.WaitingForTaskIds = [];
            task.WaitResumeStatus = null;
            task.WaitReason = null;
            task.UpdatedAtUtc = now;

            repo.UpdateTask(task);
            repo.RecordStageTransition(task.Id, task.Status, now, "启动恢复工作流步骤");
            repo.AppendEvent(task.Id, Enum_EventKind.StatusChanged, reason);
        }, $"workflow_recovery_requeued:{taskId}");

        _workflowCoordinator.ResourceLockManager.ReleaseAllForRun(run.RunId);
        WorkflowRunRecord? refreshed = _workflowRepository.GetRun(run.RunId);
        _workflowCoordinator.StateProbe.UpdateFromRun(taskId, refreshed, graph);
    }
}
