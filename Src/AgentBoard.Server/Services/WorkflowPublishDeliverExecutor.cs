using AgentBoard.Adapters.Abstractions;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Services;

public sealed record WorkflowPublishDeliverCallbacks(
    Func<TaskExecutionCoordinator?> GetTaskCoordinator,
    WorkflowAdvanceServerStepUnderGateDelegate AdvanceServerStepUnderGateAsync,
    Action<long, string> ScheduleAsyncDriveAfterMergeFail,
    Func<TaskItem, string, CancellationToken, Task> TryPrepareCandidateAsync,
    Action<string> OnTerminalRunCleanup)
{
    public WorkflowPublishDeliverCallbacks(
        Func<TaskExecutionCoordinator?> getTaskCoordinator,
        WorkflowAdvanceServerStepDelegate advanceServerStepAsync,
        Func<long, string, CancellationToken, Task<WorkflowTaskOperationResult>> driveCurrentStepAsync,
        Func<TaskItem, string, CancellationToken, Task> tryPrepareCandidateAsync,
        Action<string> onTerminalRunCleanup)
        : this(
            getTaskCoordinator,
            (taskId, runId, execId, stepToken, graph, succeeded, verdict, summary, error, fp, testRunId, artifactPath, _, fields) =>
                advanceServerStepAsync(taskId, runId, execId, stepToken, graph, succeeded, verdict, summary, error, fp, testRunId, artifactPath, fields),
            (taskId, runId) => _ = Task.Run(() => driveCurrentStepAsync(taskId, runId, CancellationToken.None)),
            tryPrepareCandidateAsync,
            onTerminalRunCleanup)
    {
    }
}

/// <summary>
/// 工作流 Publish / Deliver 步骤执行与合并队列交接协作者：
/// - 执行 <c>publish(mode: push_branch | merge_branch)</c> 与 <c>deliver(mode: auto | merge_queue | branch_only | complete)</c>；
/// - 承接 <see cref="IWorkflowMergeObserver"/> 的 <see cref="OnMergeSucceededAsync"/> / <see cref="OnMergeFailedAsync"/> 串行合并单控权回调；
/// - 严守 <see cref="TaskBoardService.ExecuteWorkflowTaskTransaction"/> 跨表锁序（<c>_mutationLock -&gt; _syncRoot</c>）与 <c>InPlaceBackup</c> 非回滚释锁规则。
/// </summary>
public sealed class WorkflowPublishDeliverExecutor
{
    private readonly TaskBoardService _boardService;
    private readonly IWorkflowRunRepository _workflowRepository;
    private readonly WorkflowRuntimeEngine _engine;
    private readonly WorkflowRuntimeStateProbe _stateProbe;
    private readonly WorkflowWaitHub _waitHub;
    private readonly WorkflowResourceLockManager _resourceLockManager;
    private readonly IVcsWorkspaceProvider _vcsProvider;
    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly TaskDeliveryGateService _deliveryGateService;
    private readonly WorkflowStepPromptBuilder _promptBuilder;
    private readonly WorkflowPublishDeliverCallbacks _callbacks;
    private readonly ILogger _logger;
    private readonly TestExecutionQueueService? _testQueueService;
    private readonly TaskGovernanceService? _governanceService;
    private readonly TaskStorageService? _storageService;
    private readonly MergeWaitHub? _mergeWaitHub;
    private readonly TaskLedgerService? _taskLedgerService;
    private readonly RepoKnowledgeService? _knowledgeService;

    public WorkflowPublishDeliverExecutor(
        TaskBoardService boardService,
        IWorkflowRunRepository workflowRepository,
        WorkflowRuntimeEngine engine,
        WorkflowRuntimeStateProbe stateProbe,
        WorkflowWaitHub waitHub,
        WorkflowResourceLockManager resourceLockManager,
        IVcsWorkspaceProvider vcsProvider,
        HarnessAdapterRegistry adapterRegistry,
        TaskDeliveryGateService deliveryGateService,
        WorkflowStepPromptBuilder promptBuilder,
        WorkflowPublishDeliverCallbacks callbacks,
        ILogger logger,
        TestExecutionQueueService? testQueueService = null,
        TaskGovernanceService? governanceService = null,
        TaskStorageService? storageService = null,
        MergeWaitHub? mergeWaitHub = null,
        TaskLedgerService? taskLedgerService = null,
        RepoKnowledgeService? knowledgeService = null)
    {
        _boardService = boardService ?? throw new ArgumentNullException(nameof(boardService));
        _workflowRepository = workflowRepository ?? throw new ArgumentNullException(nameof(workflowRepository));
        _engine = engine ?? throw new ArgumentNullException(nameof(engine));
        _stateProbe = stateProbe ?? throw new ArgumentNullException(nameof(stateProbe));
        _waitHub = waitHub ?? throw new ArgumentNullException(nameof(waitHub));
        _resourceLockManager = resourceLockManager ?? throw new ArgumentNullException(nameof(resourceLockManager));
        _vcsProvider = vcsProvider ?? throw new ArgumentNullException(nameof(vcsProvider));
        _adapterRegistry = adapterRegistry ?? throw new ArgumentNullException(nameof(adapterRegistry));
        _deliveryGateService = deliveryGateService ?? throw new ArgumentNullException(nameof(deliveryGateService));
        _promptBuilder = promptBuilder ?? throw new ArgumentNullException(nameof(promptBuilder));
        _callbacks = callbacks ?? throw new ArgumentNullException(nameof(callbacks));
        _logger = logger ?? throw new ArgumentNullException(nameof(logger));
        _testQueueService = testQueueService;
        _governanceService = governanceService;
        _storageService = storageService;
        _mergeWaitHub = mergeWaitHub;
        _taskLedgerService = taskLedgerService;
        _knowledgeService = knowledgeService;
    }

    /// <summary>
    /// 查询当前工单活跃工作流中正在执行的 deliver 步骤的目标分支覆盖（deliver.targetBranch），供合并队列使用。
    /// </summary>
    public string? ResolveActiveDeliverTargetBranch(long taskId)
    {
        WorkflowRunRecord? activeRun = _workflowRepository.GetActiveRunByTaskId(taskId);
        if (activeRun is null || activeRun.IsTerminal || string.IsNullOrWhiteSpace(activeRun.CurrentStepId))
        {
            return null;
        }

        CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(activeRun);
        CompiledWorkflowStep? step = graph.FindStep(activeRun.CurrentStepId);
        if (step is null || step.Kind != WorkflowStepKind.Deliver || string.IsNullOrWhiteSpace(step.TargetBranch))
        {
            return null;
        }

        return WorkflowPromptComposer.RenderTargetBranch(activeRun, graph, step);
    }

    public Task<bool> ExecutePublishStepAsync(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        CancellationToken cancellationToken) =>
        ExecutePublishStepUnderGateAsync(taskId, run, exec, graph, step, new RunGateToken(run.RunId), cancellationToken);

    public Task<bool> ExecuteDeliverStepAsync(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        CancellationToken cancellationToken) =>
        ExecuteDeliverStepUnderGateAsync(taskId, run, exec, graph, step, new RunGateToken(run.RunId), cancellationToken);

    public async Task<bool> ExecutePublishStepUnderGateAsync(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        RunGateToken gate,
        CancellationToken cancellationToken)
    {
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        TaskItem task = detail.Task;

        if (!await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false))
        {
            return await _callbacks.AdvanceServerStepUnderGateAsync(
                taskId,
                run.RunId,
                exec.ExecutionId,
                run.CurrentStepToken!,
                graph,
                succeeded: false,
                verdict: "publish_failed",
                summary: "当前工单缺少活跃隔离工作区，无法执行 publish 分阶段发布。",
                error: "NO_ACTIVE_WORKSPACE",
                candidateFingerprint: null,
                testRunId: null,
                artifactPath: null,
                gate).ConfigureAwait(false);
        }

        await _callbacks.TryPrepareCandidateAsync(task, $"publish:{step.Id}", cancellationToken)
            .ConfigureAwait(false);

        VcsCandidateSnapshot candidate = await _vcsProvider.CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false);
        if (!candidate.IsClean)
        {
            string dirtyList = string.Join(", ", candidate.DirtyFiles.Take(10));
            string dirtySummary = _vcsProvider.Capabilities.SupportsLocalCommit
                ? $"执行 publish 前工作区存在未提交改动：{dirtyList}，请先 git commit 后再试。"
                : $"执行 publish 前工作区存在未清理改动：{dirtyList}，请先清理或确认工作区状态后再试。";
            return await _callbacks.AdvanceServerStepUnderGateAsync(
                taskId,
                run.RunId,
                exec.ExecutionId,
                run.CurrentStepToken!,
                graph,
                succeeded: false,
                verdict: "publish_failed",
                summary: dirtySummary,
                error: "WORKSPACE_DIRTY_BEFORE_PUBLISH",
                candidateFingerprint: candidate.Fingerprint,
                testRunId: null,
                artifactPath: null,
                gate).ConfigureAwait(false);
        }

        if (_governanceService is not null)
        {
            try
            {
                _governanceService.EnsureScopeAllowedForDelivery(task, candidate.ChangedPaths, candidate.Fingerprint, notifyParentOnBlock: false);
            }
            catch (Exception ex)
            {
                return await _callbacks.AdvanceServerStepUnderGateAsync(
                    taskId,
                    run.RunId,
                    exec.ExecutionId,
                    run.CurrentStepToken!,
                    graph,
                    succeeded: false,
                    verdict: "publish_failed",
                    summary: $"publish 前修改范围校验未通过：{ex.Message}",
                    error: ex.Message,
                    candidateFingerprint: candidate.Fingerprint,
                    testRunId: null,
                    artifactPath: null,
                    gate).ConfigureAwait(false);
            }
        }

        WorkflowPublishMode mode = step.PublishMode ?? WorkflowPublishMode.PushBranch;
        VcsBranchPublishResult publishResult;

        try
        {
            if (mode == WorkflowPublishMode.PushBranch)
            {
                if (!_vcsProvider.Capabilities.SupportsRemoteBranchPush)
                {
                    publishResult = new VcsBranchPublishResult
                    {
                        Succeeded = false,
                        FailureCode = "WORKFLOW_VCS_BRANCH_UNSUPPORTED",
                        FailureReason = $"[WORKFLOW_VCS_BRANCH_UNSUPPORTED] 当前仓库 VCS（{_vcsProvider.Capabilities.VcsKind}）不支持 publish(mode: push_branch)。"
                    };
                }
                else
                {
                    string? remoteBranch = WorkflowPromptComposer.RenderRemoteBranch(run, graph, step, task.BranchName, task.Id);
                    string? refErr = null;
                    if (string.IsNullOrWhiteSpace(remoteBranch)
                        || !VcsBranchRefValidator.IsValidBranchName(remoteBranch, out refErr))
                    {
                        publishResult = new VcsBranchPublishResult
                        {
                            Succeeded = false,
                            RemoteBranch = remoteBranch,
                            FailureCode = "INVALID_REMOTE_BRANCH",
                            FailureReason = $"publish(mode: push_branch) 的远端分支名 '{remoteBranch}' 非法：{refErr ?? "不能为空"}"
                        };
                    }
                    else
                    {
                        publishResult = await _vcsProvider.PushBranchAsync(
                            task,
                            remoteBranch,
                            allowForceWithLease: true,
                            cancellationToken).ConfigureAwait(false);
                    }
                }
            }
            else if (mode == WorkflowPublishMode.MergeBranch)
            {
                if (!_vcsProvider.Capabilities.SupportsMultiBranchMerge)
                {
                    publishResult = new VcsBranchPublishResult
                    {
                        Succeeded = false,
                        FailureCode = "WORKFLOW_VCS_BRANCH_UNSUPPORTED",
                        FailureReason = $"[WORKFLOW_VCS_BRANCH_UNSUPPORTED] 当前仓库 VCS（{_vcsProvider.Capabilities.VcsKind} / {_vcsProvider.Capabilities.EffectiveIsolationMode}）不支持 publish(mode: merge_branch)（仅 Git Worktree 隔离模式可用）。"
                    };
                }
                else
                {
                    string? targetBranch = WorkflowPromptComposer.RenderTargetBranch(run, graph, step);
                    string? refErr = null;
                    if (string.IsNullOrWhiteSpace(targetBranch)
                        || !VcsBranchRefValidator.IsValidBranchName(targetBranch, out refErr))
                    {
                        publishResult = new VcsBranchPublishResult
                        {
                            Succeeded = false,
                            TargetBranch = targetBranch,
                            FailureCode = "INVALID_TARGET_BRANCH",
                            FailureReason = $"publish(mode: merge_branch) 的目标分支 '{targetBranch}' 非法：{refErr ?? "不能为空"}"
                        };
                    }
                    else
                    {
                        Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard = _governanceService is not null
                            ? async ctx =>
                            {
                                try
                                {
                                    HashSet<string> paths = ctx.CandidateFiles.Keys.ToHashSet(StringComparer.OrdinalIgnoreCase);
                                    _governanceService.EnsureScopeAllowedForDelivery(task, paths, candidate.Fingerprint, notifyParentOnBlock: false);
                                    if (_governanceService.GetEvidenceBackedTestRepairApprovedPaths(task.Id).Count > 0)
                                    {
                                        TaskDeliveryGateService repairGate = _deliveryGateService
                                            ?? new TaskDeliveryGateService(_boardService, _vcsProvider, _governanceService);
                                        await repairGate.EnsureEvidenceBackedTestRepairsValidAsync(
                                            task,
                                            ctx.CandidateFiles.Keys.ToList(),
                                            cancellationToken,
                                            candidate.Fingerprint,
                                            candidateWorkspacePathOverride: ctx.CandidateWorkspacePath,
                                            baselineRefOverride: ctx.BaselineRefOverride).ConfigureAwait(false);
                                    }
                                    if (_boardService.Config.WorkflowPolicies is { Count: > 0 })
                                    {
                                        TaskDetailSnapshot? latestDetail = _boardService.GetTaskDetail(task.Id);
                                        if (latestDetail is not null)
                                        {
                                            TaskDeliveryGateService policyGate = _deliveryGateService
                                                ?? new TaskDeliveryGateService(_boardService, _vcsProvider, _governanceService, _testQueueService);
                                            await policyGate.EnsureWorkflowPolicyComplianceForDeliveryAsync(
                                                latestDetail,
                                                ctx.CandidateFiles.Keys.ToList(),
                                                candidate.Fingerprint,
                                                cancellationToken,
                                                candidateWorkspacePathOverride: ctx.CandidateWorkspacePath,
                                                baselineRefOverride: ctx.BaselineRefOverride,
                                                activeRunOverride: run,
                                                activeGraphOverride: graph).ConfigureAwait(false);
                                        }
                                    }
                                    return null;
                                }
                                catch (Exception ex)
                                {
                                    return ex.Message;
                                }
                            }
                            : null;

                        publishResult = await _vcsProvider.MergeBranchForwardOnlyAsync(
                            task,
                            targetBranch,
                            candidate,
                            preCommitGuard,
                            cancellationToken).ConfigureAwait(false);
                    }
                }
            }
            else
            {
                publishResult = new VcsBranchPublishResult
                {
                    Succeeded = false,
                    FailureCode = "UNSUPPORTED_PUBLISH_MODE",
                    FailureReason = $"不支持的 publish 模式：{mode}。"
                };
            }
        }
        catch (Exception ex) when (ex is not OperationCanceledException || !cancellationToken.IsCancellationRequested)
        {
            _logger.LogWarning(ex, "工作流 publish 步骤 '{StepId}'（工单 #{TaskId}）执行异常", step.Id, taskId);
            publishResult = new VcsBranchPublishResult
            {
                Succeeded = false,
                FailureCode = "PUBLISH_EXCEPTION",
                FailureReason = ex.Message
            };
        }

        if (publishResult.Succeeded)
        {
            string shortCommit = !string.IsNullOrWhiteSpace(publishResult.CommitHash)
                ? publishResult.CommitHash[..Math.Min(12, publishResult.CommitHash.Length)]
                : string.Empty;
            string okSummary = mode == WorkflowPublishMode.PushBranch
                ? $"已推送任务分支至远端 '{publishResult.RemoteBranch}'（提交：{shortCommit}，任务分支与工作区保持完好）。"
                : $"已前向合入目标分支 '{publishResult.TargetBranch}'（提交：{shortCommit}，{(publishResult.PushedToRemote ? "已推送远端" : "本地快进完成")}，任务分支与工作区保持完好）。";

            Dictionary<string, string> fields = new(StringComparer.Ordinal)
            {
                ["mode"] = mode.ToString(),
                ["pushedToRemote"] = publishResult.PushedToRemote ? "true" : "false"
            };
            if (!string.IsNullOrWhiteSpace(publishResult.TargetBranch))
            {
                fields["targetBranch"] = publishResult.TargetBranch;
            }
            if (!string.IsNullOrWhiteSpace(publishResult.RemoteBranch))
            {
                fields["remoteBranch"] = publishResult.RemoteBranch;
            }
            if (!string.IsNullOrWhiteSpace(publishResult.CommitHash))
            {
                fields["commitHash"] = publishResult.CommitHash;
            }

            _boardService.AppendTaskNotice(taskId, $"[Workflow Publish:{step.Id}] {okSummary}");

            return await _callbacks.AdvanceServerStepUnderGateAsync(
                taskId,
                run.RunId,
                exec.ExecutionId,
                run.CurrentStepToken!,
                graph,
                succeeded: true,
                verdict: "published",
                summary: okSummary,
                error: null,
                candidateFingerprint: candidate.Fingerprint,
                testRunId: null,
                artifactPath: null,
                gate,
                fields: fields).ConfigureAwait(false);
        }

        string errMsg = publishResult.FailureReason ?? $"分阶段发布步骤 '{step.Id}' 失败。";
        return await _callbacks.AdvanceServerStepUnderGateAsync(
            taskId,
            run.RunId,
            exec.ExecutionId,
            run.CurrentStepToken!,
            graph,
            succeeded: false,
            verdict: "publish_failed",
            summary: $"分阶段发布失败：{errMsg}",
            error: errMsg,
            candidateFingerprint: candidate.Fingerprint,
            testRunId: null,
            artifactPath: null,
            gate).ConfigureAwait(false);
    }

    public async Task<bool> ExecuteDeliverStepUnderGateAsync(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        RunGateToken gate,
        CancellationToken cancellationToken)
    {
        TaskExecutionCoordinator taskCoordinator = _callbacks.GetTaskCoordinator()
            ?? throw new InvalidOperationException("WorkflowCoordinator 尚未绑定 TaskExecutionCoordinator。");
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        TaskItem task = detail.Task;
        bool isParentWrapUpWithoutWorktree = detail.Subtasks.Count > 0 &&
            string.IsNullOrWhiteSpace(task.WorktreePath) &&
            string.IsNullOrWhiteSpace(task.BranchName);

        ComposedWorkflowStepPrompt composed = _promptBuilder.ComposeStepPrompt(run, graph, step, task);
        string summary = !string.IsNullOrWhiteSpace(composed.RenderedSummary)
            ? composed.RenderedSummary
            : $"工作流 '{graph.WorkflowId}' 已完成交付。";
        string? walkthroughPath = string.IsNullOrWhiteSpace(composed.RenderedWalkthroughPath)
            ? null
            : composed.RenderedWalkthroughPath.Trim();

        // 当工单未强制开启 Walkthrough（RequireWalkthrough=false）时，内置模板（如 parent-wrapup-audit*）
        // 可能仍带有默认 walkthroughPath（如 "walkthrough.md"）。仅当该可选文件实际已落盘时才传给闭单校验；
        // 若文件不存在则清空为 null，避免无故阻塞闭单或触发 onMergeFail。
        // 若 RequireWalkthrough=true，或路径非法越界（normalizedWt == null），则保持原样交由下游严格拦截。
        if (!task.RequireWalkthrough && !string.IsNullOrWhiteSpace(walkthroughPath) && _storageService is not null)
        {
            string? normalizedWt = _storageService.TryNormalizeTaskStoragePath(taskId, walkthroughPath);
            if (normalizedWt is not null)
            {
                string wtFullPath = Path.Combine(
                    _storageService.GetTaskStorageDir(taskId, createIfMissing: false),
                    normalizedWt.Replace('/', Path.DirectorySeparatorChar));
                if (!File.Exists(wtFullPath))
                {
                    walkthroughPath = null;
                }
            }
        }

        WorkflowDeliverMode mode = step.DeliverMode ?? WorkflowDeliverMode.Auto;
        bool? autoMergeOverride = mode switch
        {
            WorkflowDeliverMode.MergeQueue => true,
            WorkflowDeliverMode.BranchOnly => false,
            _ => null
        };

        try
        {
            if (mode == WorkflowDeliverMode.Complete || (mode == WorkflowDeliverMode.Auto && isParentWrapUpWithoutWorktree))
            {
                await ExecuteDeliverCompleteAsync(taskId, run, exec, graph, summary, walkthroughPath, cancellationToken)
                    .ConfigureAwait(false);
                return false;
            }

            string? renderedTargetBranch = WorkflowPromptComposer.RenderTargetBranch(run, graph, step);
            if (!string.IsNullOrWhiteSpace(renderedTargetBranch))
            {
                if (!VcsBranchRefValidator.IsValidBranchName(renderedTargetBranch, out string? refErr))
                {
                    throw new InvalidOperationException($"deliver.targetBranch '{renderedTargetBranch}' 非法：{refErr}");
                }
                if (!_vcsProvider.Capabilities.SupportsBranch)
                {
                    throw new InvalidOperationException(
                        $"[WORKFLOW_VCS_BRANCH_UNSUPPORTED] 当前仓库 VCS（{_vcsProvider.Capabilities.VcsKind}）不支持 deliver.targetBranch='{renderedTargetBranch}'。");
                }
            }

            string? renderedRemoteBranch = step.PushBranch
                ? WorkflowPromptComposer.RenderRemoteBranch(run, graph, step, task.BranchName, task.Id)
                : null;
            if (step.PushBranch && !string.IsNullOrWhiteSpace(renderedRemoteBranch)
                && !VcsBranchRefValidator.IsValidBranchName(renderedRemoteBranch, out string? remoteRefErr))
            {
                throw new InvalidOperationException($"deliver.remoteBranch '{renderedRemoteBranch}' 非法：{remoteRefErr}");
            }

            TaskItem submitted = await taskCoordinator.SubmitTaskDeliverableAsync(
                taskId,
                summary,
                cancellationToken,
                walkthroughDocPath: walkthroughPath,
                walkthroughContent: null,
                unresolved: null,
                autoMergeOverride: autoMergeOverride,
                skipTestCheck: false,
                allowWorkflowEngineCaller: true,
                pushBranchOnBranchOnly: step.PushBranch,
                remoteBranchOnBranchOnly: renderedRemoteBranch).ConfigureAwait(false);

            if (submitted.Status == Enum_TaskStatus.MergeQueued)
            {
                DateTimeOffset now = DateTimeOffset.UtcNow;
                (bool updatedWaitingMerge, WorkflowRunRecord? latestRun) = _boardService.ExecuteWorkflowTaskTransaction(repo =>
                {
                    WorkflowRunRecord? currentRun = _workflowRepository.GetRun(run.RunId);
                    WorkflowStepExecutionRecord? currentExec = _workflowRepository.GetStepExecution(exec.ExecutionId);
                    if (currentRun is null
                        || currentRun.IsTerminal
                        || !string.Equals(currentRun.CurrentExecutionId, exec.ExecutionId, StringComparison.Ordinal)
                        || currentExec is null
                        || currentExec.Status is WorkflowStepExecutionStatus.Completed
                            or WorkflowStepExecutionStatus.Failed
                            or WorkflowStepExecutionStatus.Cancelled
                            or WorkflowStepExecutionStatus.WaitingMerge)
                    {
                        return (false, currentRun);
                    }

                    currentRun.Status = WorkflowRunStatus.WaitingMerge;
                    currentRun.UpdatedAtUtc = now;
                    currentExec.Status = WorkflowStepExecutionStatus.WaitingMerge;
                    _workflowRepository.UpdateStepExecution(currentExec);
                    _workflowRepository.UpdateRun(currentRun);
                    return (true, currentRun);
                }, $"workflow_waiting_merge:{taskId}");

                if (updatedWaitingMerge && latestRun is not null)
                {
                    _stateProbe.UpdateFromRun(taskId, latestRun, graph);
                }

                return false;
            }

            // 分支交付模式（BranchOnly 或 Auto && !AutoMerge）已直接完成交付 -> 原子结束工作流。
            await _callbacks.AdvanceServerStepUnderGateAsync(
                taskId,
                run.RunId,
                exec.ExecutionId,
                run.CurrentStepToken!,
                graph,
                succeeded: true,
                verdict: "delivered",
                summary: summary,
                error: null,
                candidateFingerprint: null,
                testRunId: null,
                artifactPath: walkthroughPath,
                gate).ConfigureAwait(false);
            return false;
        }
        catch (Exception ex) when (ex is not OperationCanceledException || !cancellationToken.IsCancellationRequested)
        {
            _logger.LogWarning(ex, "工作流交付步骤 '{StepId}'（工单 #{TaskId}）未通过交付门禁", step.Id, taskId);
            return await _callbacks.AdvanceServerStepUnderGateAsync(
                taskId,
                run.RunId,
                exec.ExecutionId,
                run.CurrentStepToken!,
                graph,
                succeeded: false,
                verdict: "merge_failed",
                summary: $"交付失败：{ex.Message}",
                error: ex.Message,
                candidateFingerprint: null,
                testRunId: null,
                artifactPath: null,
                gate).ConfigureAwait(false);
        }
    }

    public async Task ExecuteDeliverCompleteAsync(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph graph,
        string summary,
        string? walkthroughDocPath,
        CancellationToken cancellationToken)
    {
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        if (_governanceService is not null && TaskGovernanceService.HasEffectiveSubtasks(detail.Subtasks))
        {
            string? parentFingerprint = null;
            if (!string.IsNullOrWhiteSpace(detail.Task.WorktreePath)
                && await _vcsProvider.HasActiveWorkspaceAsync(detail.Task, cancellationToken).ConfigureAwait(false))
            {
                VcsCandidateSnapshot snap = await _vcsProvider.CaptureCandidateAsync(detail.Task, cancellationToken).ConfigureAwait(false);
                if (!string.IsNullOrWhiteSpace(snap.Fingerprint))
                {
                    parentFingerprint = snap.Fingerprint;
                }
            }

            _governanceService.ValidateParentAuditForClosure(detail.Task, detail.Subtasks, parentFingerprint);
        }

        // Stage 3 Fail-Closed 交付期策略终验（封堵 W 非空时通过 deliver(complete) 绕过治理策略与测试反作弊门禁）
        if (_boardService.Config.WorkflowPolicies is { Count: > 0 })
        {
            HashSet<string> changedForPolicy = new(StringComparer.OrdinalIgnoreCase);
            string? policyCandidateFingerprint = null;
            bool hasActiveWorkspace = await _vcsProvider.HasActiveWorkspaceAsync(detail.Task, cancellationToken).ConfigureAwait(false);
            if (hasActiveWorkspace || !string.IsNullOrWhiteSpace(detail.Task.WorktreePath))
            {
                VcsCandidateSnapshot snap = await _vcsProvider.CaptureCandidateAsync(detail.Task, cancellationToken).ConfigureAwait(false);
                policyCandidateFingerprint = string.IsNullOrWhiteSpace(snap.Fingerprint) ? null : snap.Fingerprint;
                foreach (string p in snap.ChangedPaths)
                {
                    changedForPolicy.Add(p);
                }

                if (changedForPolicy.Count == 0)
                {
                    IReadOnlySet<string>? listed = await _vcsProvider.ListChangedPathsAsync(detail.Task, cancellationToken).ConfigureAwait(false);
                    if (listed is not null)
                    {
                        foreach (string p in listed)
                        {
                            changedForPolicy.Add(p);
                        }
                    }
                }

                if (!snap.IsClean && snap.DirtyFiles is { Count: > 0 })
                {
                    foreach (string dirty in snap.DirtyFiles)
                    {
                        (string normalizedDirtyPath, _) = TaskMergeOrchestrator.ParseDirtyEntryPathAndKind(dirty);
                        if (!string.IsNullOrWhiteSpace(normalizedDirtyPath))
                        {
                            changedForPolicy.Add(normalizedDirtyPath);
                        }
                    }
                }
            }

            TaskDeliveryGateService policyGate = _deliveryGateService
                ?? new TaskDeliveryGateService(_boardService, _vcsProvider, _governanceService, _testQueueService);
            await policyGate.EnsureWorkflowPolicyComplianceForDeliveryAsync(
                detail,
                changedForPolicy,
                policyCandidateFingerprint,
                cancellationToken,
                activeRunOverride: run,
                activeGraphOverride: graph).ConfigureAwait(false);
        }

        string? validatedWalkthrough = _boardService.PrepareAndValidateWalkthroughForClosure(taskId, walkthroughDocPath, null);
        string? baselineRef = await _vcsProvider.GetBaselineIdAsync(refreshRemote: false, cancellationToken).ConfigureAwait(false);
        DateTimeOffset now = DateTimeOffset.UtcNow;

        TaskItem? doneSnapshotForInPlaceRelease = null;
        _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            WorkflowRunRecord latestRun = _workflowRepository.GetRun(run.RunId) ?? run;
            int expectedGraphVersion = latestRun.GraphVersion;
            string? expectedExecId = latestRun.CurrentExecutionId;
            CompiledWorkflowGraph latestGraph = WorkflowRuntimeEngine.DeserializeCompiledGraph(latestRun);
            WorkflowStepExecutionRecord latestExec = _workflowRepository.GetStepExecution(exec.ExecutionId) ?? exec;

            WorkflowAdvanceResult adv = _engine.Advance(latestRun, latestExec, latestGraph, new WorkflowAdvanceRequest
            {
                StepToken = latestRun.CurrentStepToken!,
                Succeeded = true,
                Summary = summary,
                NowUtc = now
            });

            if (!adv.Succeeded)
            {
                throw new InvalidOperationException(adv.Error?.Message ?? "推进 deliver(complete) 失败。");
            }

            if (adv.CompletedExecution is not null)
            {
                _workflowRepository.UpdateStepExecution(adv.CompletedExecution);
            }

            _workflowRepository.UpdateRunWithCasOrThrow(
                latestRun,
                expectedGraphVersion,
                expectedExecId,
                checkCurrentExecutionId: true);

            IReadOnlyList<TaskItem> allTasks = repo.GetAllTasks();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(t => t.Id);
            TaskItem current = taskById[taskId];

            string? existingWorktree = current.WorktreePath;
            string? existingBranch = current.BranchName;

            current.Status = Enum_TaskStatus.Done;
            current.MergedCommitHash = baselineRef;
            current.CompletionSummary = summary;
            if (!string.IsNullOrWhiteSpace(validatedWalkthrough))
            {
                current.WalkthroughDocPath = validatedWalkthrough;
            }
            current.LastError = null;
            ClearTaskWaitingFields(current);
            current.UpdatedAtUtc = now;
            current.CompletedAtUtc = now;

            repo.UpdateTask(current);
            repo.RecordStageTransition(current.Id, Enum_TaskStatus.Done, now, "工作流 deliver(complete) 完成");
            repo.AppendEvent(current.Id, Enum_EventKind.StatusChanged, summary);
            _governanceService?.ClosePendingScopeRevisionsOnTerminalUnderTransaction(current.Id, "工作流 deliver(complete) 完成（Done）");
            _boardService.UnlockEligibleDependentsInTransaction(now);

            if (!string.IsNullOrWhiteSpace(existingWorktree) || _vcsProvider.Capabilities.UsesInPlaceWorkspace)
            {
                doneSnapshotForInPlaceRelease = new TaskItem
                {
                    Id = current.Id,
                    Status = Enum_TaskStatus.Done,
                    WorktreePath = existingWorktree,
                    BranchName = existingBranch,
                    BaselineCommitHash = current.BaselineCommitHash
                };
            }
        }, $"task_done:{taskId}");

        // DB 已提交 Done 终态：后续释放原地工作区、资源锁、探针、WaitHub 通知与用量采集一律使用 CancellationToken.None 并置于 finally，
        // 严禁被外部 HTTP RequestAborted 或停机取消令牌截断。
        string deliverBaseBranch = !string.IsNullOrWhiteSpace(detail.Task.BaseBranchOverride)
            ? detail.Task.BaseBranchOverride.Trim()
            : _boardService.Config.BaseBranch;
        try
        {
            if (_vcsProvider.Capabilities.UsesInPlaceWorkspace && doneSnapshotForInPlaceRelease is not null)
            {
                try
                {
                    if (_testQueueService is not null)
                    {
                        await _testQueueService
                            .CancelRunsForTaskAsync(taskId, "工作流 deliver(complete) 释放原地工作区前清理残留测试", cancellationToken: CancellationToken.None)
                            .ConfigureAwait(false);
                    }

                    bool hasActive = !string.IsNullOrWhiteSpace(doneSnapshotForInPlaceRelease.WorktreePath)
                        || await _vcsProvider.HasActiveWorkspaceAsync(doneSnapshotForInPlaceRelease, CancellationToken.None).ConfigureAwait(false);
                    if (hasActive)
                    {
                        await _vcsProvider.ReleaseIsolationAsync(doneSnapshotForInPlaceRelease, deleteBranch: false, CancellationToken.None).ConfigureAwait(false);
                        _boardService.ClearWorktreeLocation(taskId, "工作流 deliver(complete) 已非回滚释放原地工作区锁。");
                    }
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "工作流工单 #{TaskId} deliver(complete) 终态落库后释放原地工作区失败", taskId);
                }
            }
        }
        finally
        {
            _governanceService?.ClearTaskReadOnlyBaselines(taskId);
            _resourceLockManager.ReleaseAllForTask(_boardService.Config.RepositoryId, taskId);
            _resourceLockManager.ReleaseAllForRun(run.RunId);
            _stateProbe.ClearTask(taskId);
            _callbacks.OnTerminalRunCleanup(run.RunId);
            _waitHub.NotifyExecutionChanged(run.RunId, exec.ExecutionId, taskId);
            _mergeWaitHub?.NotifyMerged(taskId, baselineRef, deliverBaseBranch, summary);

            try
            {
                long completeDurationMs = Math.Max(0, (long)(DateTimeOffset.UtcNow - detail.Task.UpdatedAtUtc).TotalMilliseconds);
                await SessionUsageLedgerCollector.TryCollectAndRecordAsync(
                    _taskLedgerService,
                    _adapterRegistry,
                    _logger,
                    taskId,
                    TaskBoardService.ResolveCurrentSessionAdapter(detail.Task),
                    detail.Task.SessionId,
                    ResolveCurrentSessionModel(detail.Task),
                    phase: "workflow:deliver_complete",
                    durationMs: completeDurationMs,
                    CancellationToken.None,
                    repoId: _boardService.Config.RepositoryId).ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "工作流工单 #{TaskId} deliver(complete) 终态落库后采集用量账本失败", taskId);
            }

            try
            {
                TaskItem? completedSnapshot = _boardService.GetTaskDetail(taskId)?.Task;
                if (completedSnapshot is not null)
                {
                    _knowledgeService?.TryIndexTaskQuietly(completedSnapshot);
                }
                WorkflowRunRecord? latestCompletedRun = _workflowRepository.GetRun(run.RunId);
                if (latestCompletedRun is not null && latestCompletedRun.IsTerminal)
                {
                    _promptBuilder.TryIndexTerminalWorkflowRunQuietly(latestCompletedRun);
                }
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "工作流工单 #{TaskId} deliver(complete) 终态落库后索引知识/经验失败", taskId);
            }
        }
    }

    public Task<bool> OnMergeSucceededAsync(
        TaskItem task,
        VcsApplyResult applyResult,
        bool worktreeCleaned,
        IReadOnlySet<string>? deliveredChangedPaths,
        CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();

        string? validatedWalkthroughPath = _boardService.PrepareAndValidateWalkthroughForClosure(task.Id);
        List<string>? normalizedChangedFiles = deliveredChangedPaths is null
            ? null
            : deliveredChangedPaths
                .Where(p => !string.IsNullOrWhiteSpace(p))
                .Select(p => p.Trim().Replace('\\', '/'))
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .OrderBy(p => p, StringComparer.OrdinalIgnoreCase)
                .ToList();

        DateTimeOffset now = DateTimeOffset.UtcNow;
        // 合并回调绝不等待包含慢 I/O 的 _runAdvanceGates[runId]，直接在事务内重读 latestRun/latestGraph + WaitingMerge CAS 原子切态。
        (bool handled, string? runId, string? completedExecId) = _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            WorkflowRunRecord? run = _workflowRepository.GetActiveRunByTaskId(task.Id);
            if (run is null
                || run.IsTerminal
                || run.Status is not (WorkflowRunStatus.WaitingMerge or WorkflowRunStatus.Running)
                || string.IsNullOrWhiteSpace(run.CurrentStepId)
                || string.IsNullOrWhiteSpace(run.CurrentExecutionId))
            {
                return (false, (string?)null, (string?)null);
            }

            int expectedGraphVersion = run.GraphVersion;
            string expectedExecId = run.CurrentExecutionId;
            CompiledWorkflowGraph latestGraph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
            CompiledWorkflowStep step = latestGraph.GetStepRequired(run.CurrentStepId);
            if (step.Kind != WorkflowStepKind.Deliver)
            {
                return (false, (string?)null, (string?)null);
            }

            WorkflowStepExecutionRecord exec = _workflowRepository.GetStepExecution(expectedExecId)
                ?? throw new InvalidOperationException($"找不到交付步骤执行记录 '{expectedExecId}'。");

            WorkflowAdvanceResult adv = _engine.Advance(run, exec, latestGraph, new WorkflowAdvanceRequest
            {
                StepToken = run.CurrentStepToken!,
                Succeeded = true,
                Summary = $"工作流交付合并成功（提交：{applyResult.DeliveredRef}）。",
                NowUtc = now
            });

            if (!adv.Succeeded)
            {
                return (false, (string?)null, (string?)null);
            }

            if (adv.CompletedExecution is not null)
            {
                _workflowRepository.UpdateStepExecution(adv.CompletedExecution);
            }

            if (!_workflowRepository.TryUpdateRunWithCas(run, expectedGraphVersion, expectedExecId))
            {
                return (false, (string?)null, (string?)null);
            }

            IReadOnlyList<TaskItem> allTasks = repo.GetAllTasks();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(t => t.Id);
            TaskItem currentTask = taskById[task.Id];

            currentTask.Status = Enum_TaskStatus.Done;
            currentTask.MergedCommitHash = applyResult.DeliveredRef;
            if (!string.IsNullOrWhiteSpace(validatedWalkthroughPath))
            {
                currentTask.WalkthroughDocPath = validatedWalkthroughPath;
            }
            if (normalizedChangedFiles is not null)
            {
                currentTask.ChangedFiles = normalizedChangedFiles;
            }
            if (worktreeCleaned)
            {
                currentTask.WorktreePath = null;
            }

            currentTask.LastError = null;
            currentTask.LastMergeConflictBaseHash = null;
            currentTask.UpstreamConflictRetryCount = 0;
            ClearTaskWaitingFields(currentTask);
            currentTask.UpdatedAtUtc = now;
            currentTask.CompletedAtUtc = now;

            repo.UpdateTask(currentTask);
            repo.RecordStageTransition(currentTask.Id, Enum_TaskStatus.Done, now, "工作流合入主分支完成");
            repo.AppendEvent(
                currentTask.Id,
                Enum_EventKind.MergeSucceeded,
                $"工作流交付已合入主分支并推送，提交哈希：{applyResult.DeliveredRef}",
                applyResult.OutputLog);
            _governanceService?.ClosePendingScopeRevisionsOnTerminalUnderTransaction(currentTask.Id, "工作流合入主分支完成（Done）");

            _boardService.UnlockEligibleDependentsInTransaction(now);
            return (true, run.RunId, exec.ExecutionId);
        }, $"task_done:{task.Id}");

        if (!handled)
        {
            return Task.FromResult(false);
        }

        _boardService.Runtime.ClearMergeLockIfHeldBy(task.Id);
        _resourceLockManager.ReleaseAllForTask(_boardService.Config.RepositoryId, task.Id);
        _stateProbe.ClearTask(task.Id);
        if (!string.IsNullOrWhiteSpace(runId))
        {
            _resourceLockManager.ReleaseAllForRun(runId);
            _callbacks.OnTerminalRunCleanup(runId);
        }
        WorkflowRunRecord? completedMergeRun = _workflowRepository.GetRun(runId!);
        if (completedMergeRun is not null && completedMergeRun.IsTerminal)
        {
            _promptBuilder.TryIndexTerminalWorkflowRunQuietly(completedMergeRun);
        }
        _waitHub.NotifyExecutionChanged(runId!, completedExecId, task.Id);
        return Task.FromResult(true);
    }

    public Task<bool> OnMergeFailedAsync(
        TaskItem task,
        VcsApplyResult applyResult,
        string failureReason,
        CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        DateTimeOffset now = DateTimeOffset.UtcNow;
        // 合并回调绝不等待包含慢 I/O 的 _runAdvanceGates[runId]，直接在事务内重读 latestRun/latestGraph + CAS 原子切态。
        (bool handled, WorkflowRunRecord? updatedRun, CompiledWorkflowGraph? graph, string? prevExecId, bool shouldDriveNext) =
            _boardService.ExecuteWorkflowTaskTransaction(repo =>
            {
                WorkflowRunRecord? run = _workflowRepository.GetActiveRunByTaskId(task.Id);
                if (run is null
                    || run.IsTerminal
                    || run.Status is not (WorkflowRunStatus.WaitingMerge or WorkflowRunStatus.Running)
                    || string.IsNullOrWhiteSpace(run.CurrentStepId)
                    || string.IsNullOrWhiteSpace(run.CurrentExecutionId))
                {
                    return (false, (WorkflowRunRecord?)null, (CompiledWorkflowGraph?)null, (string?)null, false);
                }

                int expectedGraphVersion = run.GraphVersion;
                string expectedExecId = run.CurrentExecutionId;
                CompiledWorkflowGraph compiledGraph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
                CompiledWorkflowStep step = compiledGraph.GetStepRequired(run.CurrentStepId);
                if (step.Kind != WorkflowStepKind.Deliver)
                {
                    return (false, (WorkflowRunRecord?)null, (CompiledWorkflowGraph?)null, (string?)null, false);
                }

                WorkflowStepExecutionRecord exec = _workflowRepository.GetStepExecution(expectedExecId)
                    ?? throw new InvalidOperationException($"找不到交付步骤执行记录 '{expectedExecId}'。");

                WorkflowAdvanceResult adv = _engine.Advance(run, exec, compiledGraph, new WorkflowAdvanceRequest
                {
                    StepToken = run.CurrentStepToken!,
                    Succeeded = false,
                    Summary = applyResult.OutputLog ?? failureReason,
                    Error = failureReason,
                    NowUtc = now
                });

                if (!adv.Succeeded)
                {
                    return (false, (WorkflowRunRecord?)null, (CompiledWorkflowGraph?)null, (string?)null, false);
                }

                if (adv.CompletedExecution is not null)
                {
                    _workflowRepository.UpdateStepExecution(adv.CompletedExecution);
                }

                if (adv.NextExecution is not null)
                {
                    _workflowRepository.InsertStepExecution(adv.NextExecution);
                }

                if (adv.NextBranchExecutions is { Count: > 0 })
                {
                    foreach (WorkflowStepExecutionRecord nextBranch in adv.NextBranchExecutions)
                    {
                        _workflowRepository.InsertStepExecution(nextBranch);
                    }
                }

                if (!_workflowRepository.TryUpdateRunWithCas(run, expectedGraphVersion, expectedExecId))
                {
                    return (false, (WorkflowRunRecord?)null, (CompiledWorkflowGraph?)null, (string?)null, false);
                }

                TaskItem currentTask = repo.GetTask(task.Id)
                    ?? throw new KeyNotFoundException($"找不到工单 #{task.Id}。");

                if (run.IsTerminal)
                {
                    currentTask.Status = Enum_TaskStatus.Failed;
                    currentTask.LastError = run.LastError ?? failureReason;
                    ClearTaskWaitingFields(currentTask);
                    currentTask.UpdatedAtUtc = now;
                    repo.UpdateTask(currentTask);
                    repo.RecordStageTransition(currentTask.Id, Enum_TaskStatus.Failed, now, "工作流合并交付失败");
                    repo.AppendEvent(currentTask.Id, Enum_EventKind.MergeFailed, $"工作流合并失败：{currentTask.LastError}", TaskBoardService.CapEventDetail(applyResult.OutputLog, BoardCoreConsts.MAX_FAILURE_EVENT_DETAIL_CHARS));
                    return (true, run, compiledGraph, exec.ExecutionId, false);
                }

                // 推进至 onMergeFail 分支（例如 fix_merge_conflict -> verify_and_review）。
                currentTask.Status = Enum_TaskStatus.Running;
                currentTask.LastError = failureReason;
                ClearTaskWaitingFields(currentTask);
                currentTask.UpdatedAtUtc = now;
                repo.UpdateTask(currentTask);
                repo.RecordStageTransition(currentTask.Id, Enum_TaskStatus.Running, now, $"合并失败，转入工作流分支 {run.CurrentStepId}");
                repo.AppendEvent(
                    currentTask.Id,
                    Enum_EventKind.MergeFailed,
                    $"工作流合并失败，已推进至 onMergeFail 步骤 '{run.CurrentStepId}'：{failureReason}",
                    TaskBoardService.CapEventDetail(applyResult.OutputLog, BoardCoreConsts.MAX_FAILURE_EVENT_DETAIL_CHARS));
                return (true, run, compiledGraph, exec.ExecutionId, true);
            }, $"workflow_merge_failed:{task.Id}");

        if (!handled || updatedRun is null || graph is null)
        {
            return Task.FromResult(false);
        }

        // 确认由工作流成功接管后再释放合并独占锁，避免后续修复/重测流程被旧锁卡死。
        _boardService.Runtime.ClearMergeLockIfHeldBy(task.Id);
        _resourceLockManager.ReleaseByExecution(updatedRun.RunId, prevExecId);
        _stateProbe.UpdateFromRun(task.Id, updatedRun, graph);
        _waitHub.NotifyExecutionChanged(updatedRun.RunId, prevExecId, task.Id);

        if (updatedRun.IsTerminal)
        {
            _resourceLockManager.ReleaseAllForRun(updatedRun.RunId);
            _callbacks.OnTerminalRunCleanup(updatedRun.RunId);
            _promptBuilder.TryIndexTerminalWorkflowRunQuietly(updatedRun);
            string effectiveBaseBranch = !string.IsNullOrWhiteSpace(task.BaseBranchOverride)
                ? task.BaseBranchOverride.Trim()
                : _boardService.Config.BaseBranch;
            _mergeWaitHub?.NotifyMergeFailed(task.Id, effectiveBaseBranch, updatedRun.LastError ?? failureReason);
            return Task.FromResult(true);
        }

        // onMergeFail 恢复步在合并主循环外异步投递驱动，绝不在合并线程内同步等待 LaunchSessionAsync 或 _runAdvanceGates。
        if (shouldDriveNext)
        {
            _callbacks.ScheduleAsyncDriveAfterMergeFail(task.Id, updatedRun.RunId);
        }

        return Task.FromResult(true);
    }

    private static string ResolveCurrentSessionModel(TaskItem task)
    {
        if (!string.IsNullOrWhiteSpace(task.SessionId) && task.SessionRecords.Count > 0)
        {
            for (int i = task.SessionRecords.Count - 1; i >= 0; i--)
            {
                TaskSessionRecord rec = task.SessionRecords[i];
                if (string.Equals(rec.SessionId, task.SessionId, StringComparison.OrdinalIgnoreCase)
                    && !string.IsNullOrWhiteSpace(rec.Model))
                {
                    return rec.Model.Trim();
                }
            }
        }

        return task.Model;
    }

    private static void ClearTaskWaitingFields(TaskItem task)
    {
        task.WaitKind = Enum_WaitKind.None;
        task.WaitingSinceUtc = null;
        task.WaitTimeoutAtUtc = null;
        task.WaitingForTaskIds = [];
        task.WaitResumeStatus = null;
        task.WaitReason = null;
    }
}
