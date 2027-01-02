using System.Collections.Concurrent;
using System.Text;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Services;

public delegate Task<bool> WorkflowAdvanceServerStepDelegate(
    long taskId,
    string runId,
    string executionId,
    string stepToken,
    CompiledWorkflowGraph graph,
    bool succeeded,
    string verdict,
    string summary,
    string? error,
    string? candidateFingerprint,
    string? testRunId,
    string? artifactPath,
    IReadOnlyDictionary<string, string>? fields = null);

public delegate Task<bool> WorkflowAdvanceServerStepUnderGateDelegate(
    long taskId,
    string runId,
    string executionId,
    string stepToken,
    CompiledWorkflowGraph graph,
    bool succeeded,
    string verdict,
    string summary,
    string? error,
    string? candidateFingerprint,
    string? testRunId,
    string? artifactPath,
    RunGateToken gate,
    IReadOnlyDictionary<string, string>? fields = null);

public delegate Task WorkflowManagedTestCompletedDelegate(
    long taskId,
    string runId,
    string executionId,
    string stepToken,
    string testRunId,
    TestRunRecord finished,
    CancellationToken cancellationToken);

public sealed record WorkflowVerifyCoordinatorCallbacks(
    WorkflowAdvanceServerStepUnderGateDelegate AdvanceServerStepUnderGateAsync,
    Func<long, string, RunGateToken, CancellationToken, Task<WorkflowTaskOperationResult>> DriveCurrentStepUnderGateAsync,
    WorkflowManagedTestCompletedDelegate OnManagedTestCompletedAsync,
    Func<TaskItem, string, CancellationToken, Task> TryPrepareCandidateAsync,
    Action<long, string, string, string> MarkRunAndTaskFailedInTransaction,
    Func<WorkflowRunRecord, CompiledWorkflowGraph, long, ComposedWorkflowStepPrompt?, WorkflowTaskOperationResult> BuildOperationSuccess,
    Func<WorkflowRunRecord, CompiledWorkflowGraph, string, string, string?, WorkflowTaskOperationResult> BuildOperationFailure)
{
    public WorkflowVerifyCoordinatorCallbacks(
        WorkflowAdvanceServerStepDelegate advanceServerStepAsync,
        Func<long, string, CancellationToken, Task<WorkflowTaskOperationResult>> driveCurrentStepAsync,
        Func<TaskItem, string, CancellationToken, Task> tryPrepareCandidateAsync,
        Action<long, string, string, string> markRunAndTaskFailedInTransaction,
        Func<WorkflowRunRecord, CompiledWorkflowGraph, long, ComposedWorkflowStepPrompt?, WorkflowTaskOperationResult> buildOperationSuccess,
        Func<WorkflowRunRecord, CompiledWorkflowGraph, string, string, string?, WorkflowTaskOperationResult> buildOperationFailure)
        : this(
            (taskId, runId, execId, stepToken, graph, succeeded, verdict, summary, error, fp, testRunId, artifactPath, _, fields) =>
                advanceServerStepAsync(taskId, runId, execId, stepToken, graph, succeeded, verdict, summary, error, fp, testRunId, artifactPath, fields),
            (taskId, runId, _, ct) => driveCurrentStepAsync(taskId, runId, ct),
            (_, _, _, _, _, _, _) => Task.CompletedTask,
            tryPrepareCandidateAsync,
            markRunAndTaskFailedInTransaction,
            buildOperationSuccess,
            buildOperationFailure)
    {
    }
}

/// <summary>
/// 工作流验证步骤执行器：收口 <c>verify(mode: test_queue | command | check_preset | check)</c>、
/// 托管测试观察器（<c>_attachedTestWatchers</c>）、取消处理与确定性检查上下文构建。
/// 所有跨表更新严格经由 <see cref="TaskBoardService.ExecuteWorkflowTaskTransaction"/>（锁序 <c>_mutationLock -&gt; _syncRoot</c>）。
/// </summary>
public sealed class WorkflowVerifyStepExecutor
{
    private readonly TaskBoardService _boardService;
    private readonly IWorkflowRunRepository _workflowRepository;
    private readonly WorkflowRuntimeEngine _engine;
    private readonly WorkflowRuntimeStateProbe _stateProbe;
    private readonly WorkflowWaitHub _waitHub;
    private readonly WorkflowResourceLockManager _resourceLockManager;
    private readonly IVcsWorkspaceProvider _vcsProvider;
    private readonly IProcessRunner _processRunner;
    private readonly WorkflowStepPromptBuilder _promptBuilder;
    private readonly TestExecutionQueueService? _testQueueService;
    private readonly TaskGovernanceService? _governanceService;
    private readonly WorkflowVerifyCoordinatorCallbacks _callbacks;
    private readonly ILogger _logger;
    private readonly CancellationToken _shutdownToken;
    private readonly ConcurrentDictionary<string, byte> _attachedTestWatchers = new(StringComparer.OrdinalIgnoreCase);

    public WorkflowVerifyStepExecutor(
        TaskBoardService boardService,
        IWorkflowRunRepository workflowRepository,
        WorkflowRuntimeEngine engine,
        WorkflowRuntimeStateProbe stateProbe,
        WorkflowWaitHub waitHub,
        WorkflowResourceLockManager resourceLockManager,
        IVcsWorkspaceProvider vcsProvider,
        IProcessRunner processRunner,
        WorkflowStepPromptBuilder promptBuilder,
        WorkflowVerifyCoordinatorCallbacks callbacks,
        ILogger logger,
        TestExecutionQueueService? testQueueService = null,
        TaskGovernanceService? governanceService = null,
        CancellationToken shutdownToken = default)
    {
        _boardService = boardService ?? throw new ArgumentNullException(nameof(boardService));
        _workflowRepository = workflowRepository ?? throw new ArgumentNullException(nameof(workflowRepository));
        _engine = engine ?? throw new ArgumentNullException(nameof(engine));
        _stateProbe = stateProbe ?? throw new ArgumentNullException(nameof(stateProbe));
        _waitHub = waitHub ?? throw new ArgumentNullException(nameof(waitHub));
        _resourceLockManager = resourceLockManager ?? throw new ArgumentNullException(nameof(resourceLockManager));
        _vcsProvider = vcsProvider ?? throw new ArgumentNullException(nameof(vcsProvider));
        _processRunner = processRunner ?? throw new ArgumentNullException(nameof(processRunner));
        _promptBuilder = promptBuilder ?? throw new ArgumentNullException(nameof(promptBuilder));
        _callbacks = callbacks ?? throw new ArgumentNullException(nameof(callbacks));
        _logger = logger ?? throw new ArgumentNullException(nameof(logger));
        _testQueueService = testQueueService;
        _governanceService = governanceService;
        _shutdownToken = shutdownToken;
    }

    public int ActiveTestWatcherCount => _attachedTestWatchers.Count;

    public async Task<(bool ShouldContinueLoop, WorkflowTaskOperationResult? Result)> DriveVerifyStepUnderGateAsync(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        RunGateToken gate,
        CancellationToken cancellationToken)
    {
        if (step.Checkpoint is WorkflowCheckpointMode.Before or WorkflowCheckpointMode.Both)
        {
            TaskItem? preTask = _boardService.GetTaskDetail(taskId)?.Task;
            if (preTask is not null)
            {
                await _promptBuilder.EnsureBeforeCheckpointAsync(preTask, run, exec, graph, step, cancellationToken)
                    .ConfigureAwait(false);
            }
        }

        if (step.VerifyMode == WorkflowVerifyMode.TestQueue)
        {
            WorkflowTaskOperationResult result = await StartManagedTestVerifyStepUnderGateAsync(
                taskId,
                run,
                exec,
                graph,
                step,
                gate,
                cancellationToken).ConfigureAwait(false);
            return (false, result);
        }

        if (step.VerifyMode == WorkflowVerifyMode.Command)
        {
            bool shouldContinue = await ExecuteCommandVerifyStepUnderGateAsync(taskId, run, exec, graph, step, gate, cancellationToken)
                .ConfigureAwait(false);
            return shouldContinue
                ? (true, null)
                : (false, _callbacks.BuildOperationSuccess(_workflowRepository.GetRun(run.RunId) ?? run, graph, taskId, null));
        }

        if (step.VerifyMode == WorkflowVerifyMode.Check)
        {
            bool shouldContinue = await ExecuteCheckVerifyStepUnderGateAsync(taskId, run, exec, graph, step, gate, cancellationToken)
                .ConfigureAwait(false);
            return shouldContinue
                ? (true, null)
                : (false, _callbacks.BuildOperationSuccess(_workflowRepository.GetRun(run.RunId) ?? run, graph, taskId, null));
        }

        if (step.VerifyMode == WorkflowVerifyMode.CheckPreset)
        {
            bool shouldContinue = await ExecuteCheckPresetVerifyStepUnderGateAsync(taskId, run, exec, graph, step, gate, cancellationToken)
                .ConfigureAwait(false);
            return shouldContinue
                ? (true, null)
                : (false, _callbacks.BuildOperationSuccess(_workflowRepository.GetRun(run.RunId) ?? run, graph, taskId, null));
        }

        throw new InvalidOperationException($"不支持的 verify 模式：{step.VerifyMode}。");
    }

    public Task AttachToExistingTestRunAsync(
        long taskId,
        string runId,
        string executionId,
        string stepToken,
        string testRunId)
    {
        StartManagedTestObserver(taskId, runId, executionId, stepToken, testRunId);
        return Task.CompletedTask;
    }

    /// <summary>
    /// 托管测试被 UI 手动取消时的单事务处理：
    /// 不消耗 LoopDomainIterations（不耗 maxRounds），单事务转为可重试 Failed 并唤醒 WorkflowWaitHub。
    /// 若当前处于休眠态（HibernateActive）或工单已切入 UserPaused，则绝不标 Failed，仅清理 TestRunId 等待恢复后重驱。
    /// </summary>
    public void HandleManagedTestCancelled(long taskId, string testRunId, string reason)
    {
        if (_shutdownToken.IsCancellationRequested)
        {
            return;
        }

        DateTimeOffset now = DateTimeOffset.UtcNow;
        bool isHibernateSuspend = _boardService.Runtime.HibernateActive;
        string effectiveReason = string.IsNullOrWhiteSpace(reason)
            ? $"托管测试 {testRunId} 已被人工取消（不计入循环轮次，可直接重试恢复当前步骤）。"
            : $"{reason.Trim()}（不计入循环轮次，可直接重试恢复当前步骤）。";

        (bool transitioned, bool suspendedForHibernate, string? runId, string? executionId) = _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            WorkflowRunRecord? run = _workflowRepository.GetActiveRunByTaskId(taskId);
            if (run is null || run.Status != WorkflowRunStatus.WaitingVerify || string.IsNullOrWhiteSpace(run.CurrentExecutionId))
            {
                return (false, false, (string?)null, (string?)null);
            }

            WorkflowStepExecutionRecord? currentExec = _workflowRepository.GetStepExecution(run.CurrentExecutionId);
            if (currentExec is null
                || (!string.IsNullOrWhiteSpace(currentExec.TestRunId)
                    && !string.Equals(currentExec.TestRunId, testRunId, StringComparison.OrdinalIgnoreCase)))
            {
                return (false, false, (string?)null, (string?)null);
            }

            TaskItem? task = repo.GetTask(taskId);
            bool taskUserPaused = task is not null && task.Status == Enum_TaskStatus.Waiting && task.WaitKind == Enum_WaitKind.UserPaused;
            if (isHibernateSuspend || taskUserPaused)
            {
                currentExec.TestRunId = null;
                _workflowRepository.UpdateStepExecution(currentExec);
                run.UpdatedAtUtc = now;
                _workflowRepository.UpdateRun(run);
                if (task is not null)
                {
                    repo.AppendEvent(
                        task.Id,
                        Enum_EventKind.SystemNotice,
                        $"休眠挂起已中止托管测试 {testRunId}，保留当前工作流步骤（不计失败、不消耗循环轮次），待休眠恢复后自动续跑。",
                        $"RunId={run.RunId}; TestRunId={testRunId}");
                }

                return (false, true, run.RunId, currentExec.ExecutionId);
            }

            _engine.MarkFailedWithoutConsumingLoop(run, currentExec, effectiveReason, now);
            _workflowRepository.UpdateStepExecution(currentExec);
            _workflowRepository.UpdateRun(run);

            if (task is not null && !TaskStateMachine.IsTerminal(task.Status))
            {
                task.Status = Enum_TaskStatus.Failed;
                task.LastError = effectiveReason;
                ClearTaskWaitingFields(task);
                task.UpdatedAtUtc = now;
                repo.UpdateTask(task);
                repo.RecordStageTransition(task.Id, Enum_TaskStatus.Failed, now, "托管验证被取消（可重试）");
                repo.AppendEvent(task.Id, Enum_EventKind.StatusChanged, effectiveReason, $"RunId={run.RunId}; TestRunId={testRunId}");
            }

            return (true, false, run.RunId, currentExec.ExecutionId);
        }, r => r.Item1 ? $"workflow_verify_cancelled:{taskId}" : (r.Item2 ? $"workflow_verify_suspended:{taskId}" : null));

        if (transitioned)
        {
            _resourceLockManager.ReleaseAllForTask(_boardService.Config.RepositoryId, taskId);
            _stateProbe.ClearTask(taskId);
            _waitHub.NotifyExecutionChanged(runId!, executionId, taskId);
        }
        else if (suspendedForHibernate && !string.IsNullOrWhiteSpace(runId))
        {
            _resourceLockManager.ReleaseAllForTask(_boardService.Config.RepositoryId, taskId);
            _waitHub.NotifyExecutionChanged(runId, executionId, taskId);
        }
    }

    public async Task<WorkflowTaskOperationResult> StartManagedTestVerifyStepUnderGateAsync(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        RunGateToken gate,
        CancellationToken cancellationToken)
    {
        if (_testQueueService is null)
        {
            throw new InvalidOperationException("当前上下文未配置 TestExecutionQueueService，无法执行 verify(mode: test_queue)。");
        }

        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        TaskItem task = detail.Task;

        // 防御性幂等续挂：若当前步骤已绑定仍在排队或执行中的托管测试，直接续挂观察器，严禁重复入队导致同工作区双测。
        if (!string.IsNullOrWhiteSpace(exec.TestRunId))
        {
            TestRunRecord? existingTest = _testQueueService.GetRun(exec.TestRunId);
            if (existingTest is not null && existingTest.Status is Enum_TestRunStatus.Queued or Enum_TestRunStatus.Running)
            {
                await AttachToExistingTestRunAsync(
                    taskId,
                    run.RunId,
                    exec.ExecutionId,
                    run.CurrentStepToken ?? exec.StepToken,
                    existingTest.RunId).ConfigureAwait(false);
                _stateProbe.UpdateFromRun(taskId, run, graph);
                ComposedWorkflowStepPrompt existingComposed = _promptBuilder.ComposeStepPrompt(run, graph, step, task);
                return _callbacks.BuildOperationSuccess(run, graph, taskId, existingComposed);
            }
        }

        bool hasWorkspace = await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false);
        if (!hasWorkspace)
        {
            await _callbacks.AdvanceServerStepUnderGateAsync(
                taskId,
                run.RunId,
                exec.ExecutionId,
                run.CurrentStepToken!,
                graph,
                succeeded: false,
                verdict: "fail",
                summary: "当前工单缺少活跃隔离工作区，无法执行托管测试验证。",
                error: "NO_ACTIVE_WORKSPACE",
                candidateFingerprint: null,
                testRunId: null,
                artifactPath: null,
                gate).ConfigureAwait(false);

            return await _callbacks.DriveCurrentStepUnderGateAsync(taskId, run.RunId, gate, cancellationToken).ConfigureAwait(false);
        }

        // 托管测试门禁前先按范围自动提交未提交改动（严格在采集 preSnap 与检查 preSnap.IsClean 之前）
        await _callbacks.TryPrepareCandidateAsync(task, $"verify:test_queue:{step.Id}", cancellationToken)
            .ConfigureAwait(false);

        // 全 6-VCS 统一在 PrepareCandidateAsync 之后采集候选快照，同时服务 RequireCleanCandidate 与 Fail-Closed 同树指纹复用
        VcsCandidateSnapshot preSnap = await _vcsProvider.CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false);

        if (step.RequireCleanCandidate && !preSnap.IsClean)
        {
            string dirtyList = preSnap.DirtyFiles.Count > 0
                ? string.Join(", ", preSnap.DirtyFiles.Take(8))
                : (_vcsProvider.Capabilities.SupportsLocalCommit ? "存在未提交变更" : "存在未清理变更");
            string dirtySummary = _vcsProvider.Capabilities.SupportsLocalCommit
                ? $"执行托管测试前工作区不干净（requireCleanCandidate=true）：{dirtyList}，请先 git commit 后再重测。"
                : $"执行托管测试前工作区不干净（requireCleanCandidate=true）：{dirtyList}，请先清理或确认工作区改动后再重测。";
            await _callbacks.AdvanceServerStepUnderGateAsync(
                taskId,
                run.RunId,
                exec.ExecutionId,
                run.CurrentStepToken!,
                graph,
                succeeded: false,
                verdict: "fail",
                summary: dirtySummary,
                error: "WORKSPACE_DIRTY_BEFORE_TEST",
                candidateFingerprint: null,
                testRunId: null,
                artifactPath: null,
                gate).ConfigureAwait(false);

            return await _callbacks.DriveCurrentStepUnderGateAsync(taskId, run.RunId, gate, cancellationToken).ConfigureAwait(false);
        }

        ComposedWorkflowStepPrompt composed = _promptBuilder.ComposeStepPrompt(run, graph, step, task);
        string? verifyPreset = string.IsNullOrWhiteSpace(composed.RenderedVerifyPreset)
            ? task.VerifyPreset
            : composed.RenderedVerifyPreset.Trim();
        string? filter = string.IsNullOrWhiteSpace(composed.RenderedFilter) ? null : composed.RenderedFilter.Trim();
        string? testTarget = string.IsNullOrWhiteSpace(composed.RenderedTestTarget) ? null : composed.RenderedTestTarget.Trim();

        // 全 6-VCS Fail-Closed 同树指纹测试复用：命中时直接沿 onPass 短路推进并写回 candidateFingerprint 与 testRunId
        BoardProjectConfig effectiveVerifyConfig = BoardConfigHotReloader
            .ResolveEffectiveVerifyConfig(_boardService.Config, task.WorktreePath)
            .EffectiveConfig;
        if (_testQueueService.TryFindReusableVerifiedCandidate(
            taskId,
            verifyPreset,
            filter,
            testTarget,
            preSnap,
            effectiveVerifyConfig,
            out PersistedVerifiedTree? matchedVerified,
            out _))
        {
            string shortFp = preSnap.Fingerprint[..Math.Min(12, preSnap.Fingerprint.Length)];
            string reuseSummary =
                $"reused_clean_commit_test_pass: 当前工作区干净且精确候选指纹（{shortFp}）与预设命令哈希已通过托管测试（preset={matchedVerified.PresetKey}, testRunId={matchedVerified.RunId}），短路跳过重复测试。";
            Dictionary<string, string> reuseFields = new(StringComparer.Ordinal)
            {
                ["reusedCleanCommitTestPass"] = "true",
                ["reusedTestRunId"] = matchedVerified.RunId,
                ["verifiedPreset"] = matchedVerified.PresetKey,
                ["candidateFingerprint"] = preSnap.Fingerprint
            };

            _boardService.AppendTaskNotice(
                taskId,
                $"工作流验证步骤 '{step.Id}' 命中同树指纹测试复用（reused_clean_commit_test_pass，Fingerprint={shortFp}, ReusedTestRunId={matchedVerified.RunId}, Preset={matchedVerified.PresetKey}）。");

            bool advanced = await _callbacks.AdvanceServerStepUnderGateAsync(
                taskId,
                run.RunId,
                exec.ExecutionId,
                run.CurrentStepToken!,
                graph,
                succeeded: true,
                verdict: "pass",
                summary: reuseSummary,
                error: null,
                candidateFingerprint: preSnap.Fingerprint,
                testRunId: matchedVerified.RunId,
                artifactPath: null,
                gate,
                fields: reuseFields).ConfigureAwait(false);

            if (advanced)
            {
                return await _callbacks.DriveCurrentStepUnderGateAsync(taskId, run.RunId, gate, cancellationToken)
                    .ConfigureAwait(false);
            }

            WorkflowRunRecord latestAfterReuse = _workflowRepository.GetRun(run.RunId) ?? run;
            return _callbacks.BuildOperationSuccess(latestAfterReuse, graph, taskId, composed);
        }

        // 先落盘 WaitingVerify 状态并更新探针，防止入队瞬间有外部测试请求顶替；
        // 异步检查工作区/指纹期间若工作流已被取消或步骤已切换，严禁写回旧状态或继续入队测试。
        DateTimeOffset now = DateTimeOffset.UtcNow;
        (bool enteredWaitingVerify, WorkflowRunRecord currentRunBeforeEnqueue) = _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            WorkflowRunRecord? latestRun = _workflowRepository.GetRun(run.RunId);
            WorkflowStepExecutionRecord? latestExec = _workflowRepository.GetStepExecution(exec.ExecutionId);
            if (latestRun is null
                || latestRun.IsTerminal
                || latestExec is null
                || IsStepExecutionTerminal(latestExec)
                || !string.Equals(latestRun.CurrentExecutionId, exec.ExecutionId, StringComparison.Ordinal))
            {
                return (false, latestRun ?? run);
            }

            latestRun.Status = WorkflowRunStatus.WaitingVerify;
            latestRun.UpdatedAtUtc = now;
            latestExec.Status = WorkflowStepExecutionStatus.WaitingVerify;
            _workflowRepository.UpdateStepExecution(latestExec);
            _workflowRepository.UpdateRun(latestRun);
            return (true, latestRun);
        }, r => r.Item1 ? $"workflow_waiting_verify:{taskId}" : null);

        if (!enteredWaitingVerify)
        {
            _logger.LogWarning(
                "工作流运行 {RunId} 验证步骤 '{StepId}'（Exec={ExecId}）在入队前已终结或步骤已切换，放弃入队托管测试",
                run.RunId,
                step.Id,
                exec.ExecutionId);
            return _callbacks.BuildOperationSuccess(currentRunBeforeEnqueue, graph, taskId, composed);
        }

        _stateProbe.UpdateFromRun(taskId, currentRunBeforeEnqueue, graph);

        TestRunRecord testRun;
        try
        {
            testRun = await _testQueueService
                .EnqueueWorkflowManagedTestRunAsync(taskId, verifyPreset, filter, testTarget, cancellationToken)
                .ConfigureAwait(false);
        }
        catch (Exception ex) when (ex is not OperationCanceledException || !cancellationToken.IsCancellationRequested)
        {
            string err = $"工作流验证步骤 '{step.Id}' 提交托管测试队列失败：{ex.Message}";
            _logger.LogError(ex, "工单 #{TaskId} 工作流验证步骤 '{StepId}' 提交托管测试失败", taskId, step.Id);
            _callbacks.MarkRunAndTaskFailedInTransaction(taskId, run.RunId, exec.ExecutionId, err);
            WorkflowRunRecord latestFailedRun = _workflowRepository.GetRun(run.RunId) ?? run;
            return _callbacks.BuildOperationFailure(latestFailedRun, graph, "TEST_QUEUE_ENQUEUE_FAILED", err, step.Id);
        }

        (bool shouldObserve, WorkflowRunRecord latestRunAfterEnqueue) = _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            WorkflowRunRecord? latestRun = _workflowRepository.GetRun(run.RunId);
            WorkflowStepExecutionRecord? latestExec = _workflowRepository.GetStepExecution(exec.ExecutionId);
            if (latestRun is null
                || latestRun.IsTerminal
                || !string.Equals(latestRun.CurrentExecutionId, exec.ExecutionId, StringComparison.Ordinal)
                || latestExec is null
                || latestExec.Status != WorkflowStepExecutionStatus.WaitingVerify)
            {
                return (false, latestRun ?? run);
            }

            latestExec.TestRunId = testRun.RunId;
            _workflowRepository.UpdateStepExecution(latestExec);
            repo.AppendEvent(
                taskId,
                Enum_EventKind.SystemNotice,
                $"工作流验证步骤 '{step.Id}' 已提交托管测试队列（TestRunId={testRun.RunId}, Preset={verifyPreset}）。",
                $"RunId={latestRun.RunId}; StepId={step.Id}; TestRunId={testRun.RunId}");
            return (true, latestRun);
        }, $"workflow_verify_enqueued:{taskId}");

        if (shouldObserve)
        {
            StartManagedTestObserver(taskId, latestRunAfterEnqueue.RunId, exec.ExecutionId, latestRunAfterEnqueue.CurrentStepToken ?? exec.StepToken, testRun.RunId);
        }

        return _callbacks.BuildOperationSuccess(latestRunAfterEnqueue, graph, taskId, composed);
    }

    public Task<bool> ExecuteCommandVerifyStepAsync(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        CancellationToken cancellationToken) =>
        ExecuteCommandVerifyStepUnderGateAsync(taskId, run, exec, graph, step, new RunGateToken(run.RunId), cancellationToken);

    public Task<bool> ExecuteCheckPresetVerifyStepAsync(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        CancellationToken cancellationToken) =>
        ExecuteCheckPresetVerifyStepUnderGateAsync(taskId, run, exec, graph, step, new RunGateToken(run.RunId), cancellationToken);

    public Task<bool> ExecuteCheckVerifyStepAsync(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        CancellationToken cancellationToken) =>
        ExecuteCheckVerifyStepUnderGateAsync(taskId, run, exec, graph, step, new RunGateToken(run.RunId), cancellationToken);

    public async Task<bool> ExecuteCommandVerifyStepUnderGateAsync(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        RunGateToken gate,
        CancellationToken cancellationToken)
    {
        IReadOnlyList<WorkflowDiagnostic> safetyErrors = WorkflowGuardEvaluator.ValidateCommandStepSafety(step);
        if (safetyErrors.Any(d => !d.IsWarning))
        {
            string err = FormatDiagnostics(safetyErrors);
            return await _callbacks.AdvanceServerStepUnderGateAsync(
                taskId,
                run.RunId,
                exec.ExecutionId,
                run.CurrentStepToken!,
                graph,
                succeeded: false,
                verdict: "fail",
                summary: $"verify(mode: command) 安全校验失败：{err}",
                error: err,
                candidateFingerprint: null,
                testRunId: null,
                artifactPath: null,
                gate).ConfigureAwait(false);
        }

        TaskItem task = _boardService.GetTaskDetail(taskId)?.Task
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        bool hasActiveWorkspace = await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false);
        if (hasActiveWorkspace)
        {
            await _callbacks.TryPrepareCandidateAsync(task, $"verify:command:{step.Id}", cancellationToken)
                .ConfigureAwait(false);
        }
        VcsCandidateSnapshot? before = hasActiveWorkspace
            ? await _vcsProvider.CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false)
            : null;

        if (!hasActiveWorkspace || before is null || !before.IsClean || string.IsNullOrWhiteSpace(before.Fingerprint))
        {
            WorkflowCandidateIntegrityResult preIntegrity = WorkflowGuardEvaluator.VerifyCommandCandidateIntegrity(
                hasActiveWorkspace,
                before?.IsClean ?? false,
                before?.Fingerprint,
                before?.IsClean ?? false,
                before?.Fingerprint);
            return await _callbacks.AdvanceServerStepUnderGateAsync(
                taskId,
                run.RunId,
                exec.ExecutionId,
                run.CurrentStepToken!,
                graph,
                succeeded: false,
                verdict: "fail",
                summary: preIntegrity.Summary,
                error: preIntegrity.FailureCode ?? preIntegrity.Summary,
                candidateFingerprint: null,
                testRunId: null,
                artifactPath: null,
                gate).ConfigureAwait(false);
        }

        string workingDir = task.WorktreePath!;
        if (!string.IsNullOrWhiteSpace(step.WorkingDirectory))
        {
            if (!WorkflowLibraryStore.TryResolveSandboxedPath(workingDir, step.WorkingDirectory, out string? resolvedWorkDir, out string? dirErr)
                || resolvedWorkDir is null
                || !WorkflowLibraryStore.EnsureNoSymlinkEscape(workingDir, resolvedWorkDir, out dirErr))
            {
                return await _callbacks.AdvanceServerStepUnderGateAsync(
                    taskId,
                    run.RunId,
                    exec.ExecutionId,
                    run.CurrentStepToken!,
                    graph,
                    succeeded: false,
                    verdict: "fail",
                    summary: dirErr ?? "verify(mode: command) workingDirectory 越出隔离工作区。",
                    error: "WORKING_DIR_SANDBOX_VIOLATION",
                    candidateFingerprint: null,
                    testRunId: null,
                    artifactPath: null,
                    gate).ConfigureAwait(false);
            }

            workingDir = resolvedWorkDir;
        }

        TimeSpan timeout = TimeSpan.FromSeconds(Math.Clamp(step.TimeoutSeconds ?? 300, 1, 3600));
        CommandExecutionResult cmdResult;
        try
        {
            cmdResult = !string.IsNullOrWhiteSpace(step.Executable)
                ? await _processRunner.RunAsync(step.Executable, step.Args, workingDir, timeout, cancellationToken).ConfigureAwait(false)
                : await _processRunner.RunShellCommandAsync(step.Command!, workingDir, timeout, cancellationToken).ConfigureAwait(false);
        }
        catch (Exception ex) when (ex is not OperationCanceledException || !cancellationToken.IsCancellationRequested)
        {
            return await _callbacks.AdvanceServerStepUnderGateAsync(
                taskId,
                run.RunId,
                exec.ExecutionId,
                run.CurrentStepToken!,
                graph,
                succeeded: false,
                verdict: "fail",
                summary: $"verify(mode: command) 执行异常：{ex.Message}",
                error: ex.Message,
                candidateFingerprint: null,
                testRunId: null,
                artifactPath: null,
                gate).ConfigureAwait(false);
        }

        VcsCandidateSnapshot after = await _vcsProvider.CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false);
        WorkflowCandidateIntegrityResult integrity = WorkflowGuardEvaluator.VerifyCommandCandidateIntegrity(
            hasActiveWorkspace,
            before.IsClean,
            before.Fingerprint,
            after.IsClean,
            after.Fingerprint);

        bool passed = cmdResult.Succeeded && integrity.Valid;
        string outputTail = TrimOutputSnippet(cmdResult.CombinedOutput);
        string summary = passed
            ? $"verify(mode: command) 通过（exit=0, fingerprint={after.Fingerprint[..Math.Min(12, after.Fingerprint.Length)]}）。"
            : !integrity.Valid
                ? $"verify(mode: command) 候选完整性失败：{integrity.Summary}"
                : $"verify(mode: command) 失败（exit={cmdResult.ExitCode}）：{outputTail}";

        return await _callbacks.AdvanceServerStepUnderGateAsync(
            taskId,
            run.RunId,
            exec.ExecutionId,
            run.CurrentStepToken!,
            graph,
            succeeded: passed,
            verdict: passed ? "pass" : "fail",
            summary: summary,
            error: passed ? null : (!integrity.Valid ? integrity.FailureCode : summary),
            candidateFingerprint: passed ? after.Fingerprint : null,
            testRunId: null,
            artifactPath: null,
            gate).ConfigureAwait(false);
    }

    public async Task<bool> ExecuteCheckPresetVerifyStepUnderGateAsync(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        RunGateToken gate,
        CancellationToken cancellationToken)
    {
        string? resolvedPresetName = WorkflowPromptComposer.RenderCheckPreset(run, graph, step);
        if (string.IsNullOrWhiteSpace(resolvedPresetName))
        {
            return await _callbacks.AdvanceServerStepUnderGateAsync(
                taskId,
                run.RunId,
                exec.ExecutionId,
                run.CurrentStepToken!,
                graph,
                succeeded: false,
                verdict: "fail",
                summary: $"verify(mode: check_preset) 步骤 '{step.Id}' 的 checkPreset 渲染结果为空。",
                error: "CHECK_PRESET_EMPTY",
                candidateFingerprint: null,
                testRunId: null,
                artifactPath: null,
                gate).ConfigureAwait(false);
        }

        // 安全红线：严禁读取任务 Worktree 内的 .agentboard.json，必须且仅能从主仓库受信任的 _boardService.Config.CheckPresets 读取。
        if (!_boardService.Config.TryGetCheckPreset(resolvedPresetName, out WorkflowCheckPresetConfig? preset) || preset is null)
        {
            return await _callbacks.AdvanceServerStepUnderGateAsync(
                taskId,
                run.RunId,
                exec.ExecutionId,
                run.CurrentStepToken!,
                graph,
                succeeded: false,
                verdict: "fail",
                summary: $"主仓库受信任配置（CheckPresets）中未找到校验预设 '{resolvedPresetName}'。",
                error: "CHECK_PRESET_NOT_FOUND",
                candidateFingerprint: null,
                testRunId: null,
                artifactPath: null,
                gate).ConfigureAwait(false);
        }

        IReadOnlyList<WorkflowDiagnostic> presetSafetyErrors = WorkflowGuardEvaluator.ValidateCheckPresetConfigSafety(
            step.Id,
            resolvedPresetName,
            preset);
        if (presetSafetyErrors.Any(d => !d.IsWarning))
        {
            string err = FormatDiagnostics(presetSafetyErrors);
            return await _callbacks.AdvanceServerStepUnderGateAsync(
                taskId,
                run.RunId,
                exec.ExecutionId,
                run.CurrentStepToken!,
                graph,
                succeeded: false,
                verdict: "fail",
                summary: $"verify(mode: check_preset '{resolvedPresetName}') 安全校验失败：{err}",
                error: err,
                candidateFingerprint: null,
                testRunId: null,
                artifactPath: null,
                gate).ConfigureAwait(false);
        }

        TaskItem task = _boardService.GetTaskDetail(taskId)?.Task
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        bool hasActiveWorkspace = await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false);
        if (hasActiveWorkspace)
        {
            await _callbacks.TryPrepareCandidateAsync(task, $"verify:check_preset:{step.Id}", cancellationToken)
                .ConfigureAwait(false);
        }
        VcsCandidateSnapshot? before = hasActiveWorkspace
            ? await _vcsProvider.CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false)
            : null;

        if (!hasActiveWorkspace || before is null || !before.IsClean || string.IsNullOrWhiteSpace(before.Fingerprint))
        {
            WorkflowCandidateIntegrityResult preIntegrity = WorkflowGuardEvaluator.VerifyCommandCandidateIntegrity(
                hasActiveWorkspace,
                before?.IsClean ?? false,
                before?.Fingerprint,
                before?.IsClean ?? false,
                before?.Fingerprint);
            return await _callbacks.AdvanceServerStepUnderGateAsync(
                taskId,
                run.RunId,
                exec.ExecutionId,
                run.CurrentStepToken!,
                graph,
                succeeded: false,
                verdict: "fail",
                summary: $"verify(mode: check_preset '{resolvedPresetName}') 执行前候选完整性校验失败：{preIntegrity.Summary}",
                error: preIntegrity.FailureCode ?? preIntegrity.Summary,
                candidateFingerprint: null,
                testRunId: null,
                artifactPath: null,
                gate).ConfigureAwait(false);
        }

        string workingDir = task.WorktreePath!;
        if (!string.IsNullOrWhiteSpace(preset.WorkingDirectory))
        {
            if (!WorkflowLibraryStore.TryResolveSandboxedPath(workingDir, preset.WorkingDirectory, out string? resolvedWorkDir, out string? dirErr)
                || resolvedWorkDir is null
                || !WorkflowLibraryStore.EnsureNoSymlinkEscape(workingDir, resolvedWorkDir, out dirErr))
            {
                return await _callbacks.AdvanceServerStepUnderGateAsync(
                    taskId,
                    run.RunId,
                    exec.ExecutionId,
                    run.CurrentStepToken!,
                    graph,
                    succeeded: false,
                    verdict: "fail",
                    summary: dirErr ?? $"verify(mode: check_preset '{resolvedPresetName}') workingDirectory 越出隔离工作区。",
                    error: "WORKING_DIR_SANDBOX_VIOLATION",
                    candidateFingerprint: null,
                    testRunId: null,
                    artifactPath: null,
                    gate).ConfigureAwait(false);
            }

            workingDir = resolvedWorkDir;
        }

        TimeSpan timeout = TimeSpan.FromSeconds(Math.Clamp(step.TimeoutSeconds ?? preset.TimeoutSeconds ?? 300, 1, 3600));
        CommandExecutionResult cmdResult;
        try
        {
            cmdResult = !string.IsNullOrWhiteSpace(preset.Executable)
                ? await _processRunner.RunAsync(preset.Executable, preset.Args ?? [], workingDir, timeout, cancellationToken).ConfigureAwait(false)
                : await _processRunner.RunShellCommandAsync(preset.Command!, workingDir, timeout, cancellationToken).ConfigureAwait(false);
        }
        catch (Exception ex) when (ex is not OperationCanceledException || !cancellationToken.IsCancellationRequested)
        {
            return await _callbacks.AdvanceServerStepUnderGateAsync(
                taskId,
                run.RunId,
                exec.ExecutionId,
                run.CurrentStepToken!,
                graph,
                succeeded: false,
                verdict: "fail",
                summary: $"verify(mode: check_preset '{resolvedPresetName}') 执行异常：{ex.Message}",
                error: ex.Message,
                candidateFingerprint: null,
                testRunId: null,
                artifactPath: null,
                gate).ConfigureAwait(false);
        }

        VcsCandidateSnapshot after = await _vcsProvider.CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false);
        WorkflowCandidateIntegrityResult integrity = WorkflowGuardEvaluator.VerifyCommandCandidateIntegrity(
            hasActiveWorkspace,
            before.IsClean,
            before.Fingerprint,
            after.IsClean,
            after.Fingerprint);

        bool passed = cmdResult.Succeeded && integrity.Valid;
        string outputTail = TrimOutputSnippet(cmdResult.CombinedOutput);
        string summary = passed
            ? $"verify(mode: check_preset '{resolvedPresetName}') 通过（exit=0, fingerprint={after.Fingerprint[..Math.Min(12, after.Fingerprint.Length)]}）。"
            : !integrity.Valid
                ? $"verify(mode: check_preset '{resolvedPresetName}') 候选完整性失败：{integrity.Summary}"
                : $"verify(mode: check_preset '{resolvedPresetName}') 失败（exit={cmdResult.ExitCode}）：{outputTail}";

        return await _callbacks.AdvanceServerStepUnderGateAsync(
            taskId,
            run.RunId,
            exec.ExecutionId,
            run.CurrentStepToken!,
            graph,
            succeeded: passed,
            verdict: passed ? "pass" : "fail",
            summary: summary,
            error: passed ? null : (!integrity.Valid ? integrity.FailureCode : summary),
            candidateFingerprint: passed ? after.Fingerprint : null,
            testRunId: null,
            artifactPath: null,
            gate).ConfigureAwait(false);
    }

    public async Task<bool> ExecuteCheckVerifyStepUnderGateAsync(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        RunGateToken gate,
        CancellationToken cancellationToken)
    {
        TaskItem task = _boardService.GetTaskDetail(taskId)?.Task
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        WorkflowCheckEvaluationContext checkCtx = await BuildCheckEvaluationContextAsync(
            task,
            run,
            graph,
            step,
            exec,
            composedForExit: null,
            advanceRequest: null,
            effectiveSessionId: null,
            cancellationToken).ConfigureAwait(false);
        WorkflowCheckResult checkResult = WorkflowGuardEvaluator.EvaluateCheckStep(step, checkCtx);

        UpdateReviewBranchStatesAfterCheckInTransaction(run, graph, step, checkCtx, checkResult);

        bool effectiveSucceeded = checkResult.Passed;
        string effectiveVerdict = checkResult.Verdict;
        string effectiveSummary = checkResult.Summary;
        string? effectiveError = checkResult.Passed ? null : (checkResult.FailureCode ?? checkResult.Summary);

        if (!checkResult.Passed
            && TryEvaluateTerminalP0Convergence(run, graph, step, checkCtx, checkResult, out string convergedSummary))
        {
            effectiveSucceeded = true;
            effectiveVerdict = "pass_converged_no_p0";
            effectiveSummary = convergedSummary;
            effectiveError = null;
        }

        return await _callbacks.AdvanceServerStepUnderGateAsync(
            taskId,
            run.RunId,
            exec.ExecutionId,
            run.CurrentStepToken!,
            graph,
            succeeded: effectiveSucceeded,
            verdict: effectiveVerdict,
            summary: effectiveSummary,
            error: effectiveError,
            candidateFingerprint: effectiveSucceeded ? checkCtx.CurrentCandidateFingerprint : null,
            testRunId: null,
            artifactPath: checkResult.ResolvedArtifactPath,
            gate).ConfigureAwait(false);
    }

    public async Task<WorkflowCheckEvaluationContext> BuildCheckEvaluationContextAsync(
        TaskItem task,
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        WorkflowStepExecutionRecord currentExec,
        ComposedWorkflowStepPrompt? composedForExit,
        WorkflowAdvanceRequest? advanceRequest,
        string? effectiveSessionId,
        CancellationToken cancellationToken)
    {
        bool hasActiveWorkspace = await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false);
        bool candidateIsClean = true;
        string? currentFingerprint = null;
        IReadOnlyList<string>? dirtyFiles = null;
        bool? hasChanges = null;
        int? changedPathsCount = null;
        bool? scopeIsCompliant = null;
        string? scopeFailureSummary = null;

        if (hasActiveWorkspace)
        {
            VcsCandidateSnapshot snap = await _vcsProvider.CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false);
            candidateIsClean = snap.IsClean;
            currentFingerprint = snap.Fingerprint;
            dirtyFiles = snap.DirtyFiles;
            changedPathsCount = snap.ChangedPaths.Count;
            hasChanges = snap.ChangedPaths.Count > 0 || snap.Files.Count > 0 || !snap.IsClean;

            ScopeEvaluationResult scopeEval = _governanceService is not null
                ? _governanceService.EvaluateChangedPaths(task, snap.ChangedPaths)
                : ScopePathMatcher.Evaluate(
                    snap.ChangedPaths,
                    task.AllowedScopes,
                    task.ExcludedScopes,
                    _boardService.Config.ScopeExemptPatterns,
                    _boardService.Config.ScopeEnforcement);
            scopeIsCompliant = !scopeEval.IsViolation;
            if (scopeEval.IsViolation)
            {
                StringBuilder sb = new();
                if (scopeEval.MissingRequiredScope)
                {
                    sb.Append($"工单 #{task.Id} 未声明 AllowedScopes（RequireScope）。");
                }
                if (scopeEval.ExcludedViolations.Count > 0)
                {
                    sb.Append($"触犯黑名单文件（{scopeEval.ExcludedViolations.Count} 个）：{string.Join("、", scopeEval.ExcludedViolations.Take(8))}。");
                }
                if (scopeEval.OutOfScopeFiles.Count > 0)
                {
                    sb.Append($"超出批准范围文件（{scopeEval.OutOfScopeFiles.Count} 个）：{string.Join("、", scopeEval.OutOfScopeFiles.Take(8))}。");
                }
                scopeFailureSummary = sb.ToString();
            }
        }

        IReadOnlyList<WorkflowStepExecutionRecord> executions = _workflowRepository.GetStepExecutions(run.RunId);
        (string? verifiedFingerprint, string? reviewedFingerprint, string? latestExplicitVerdict) =
            ResolveCandidateFingerprintsForCheck(executions, graph, task);

        WorkflowExecutionHistoryScan historyScan = WorkflowExitConditionHelper.ScanExecutionHistory(
            executions,
            graph,
            currentExec.ExecutionId,
            step.Id);

        List<WorkflowVerifiedTestEvidence> testEvidences = [];
        foreach (WorkflowStepExecutionRecord ex in historyScan.CompletedVerifyTestQueueExecs)
        {
            CompiledWorkflowStep? exStep = graph.FindStep(ex.StepId);
            if (exStep is null)
            {
                continue;
            }

            WorkflowTemplateContext exTplCtx = WorkflowPromptComposer.BuildTemplateContext(run, graph, exStep, _promptBuilder.BuildComposeOptions(task));
            string? renderedStepPreset = exStep.VerifyPreset is not null
                ? WorkflowTemplateRenderer.Render(exStep.VerifyPreset, exTplCtx).Trim()
                : null;
            string effectiveVerifiedPreset = !string.IsNullOrWhiteSpace(renderedStepPreset)
                ? renderedStepPreset
                : (!string.IsNullOrWhiteSpace(task.VerifyPreset) ? task.VerifyPreset.Trim() : BoardCoreConsts.VERIFY_PRESET_DEFAULT);
            testEvidences.Add(new WorkflowVerifiedTestEvidence(effectiveVerifiedPreset, ex.CandidateFingerprint!, ex.TestRunId));
        }

        WorkflowTemplateContext tplCtx = composedForExit?.TemplateContext
            ?? WorkflowPromptComposer.BuildTemplateContext(run, graph, step, _promptBuilder.BuildComposeOptions(task));

        IReadOnlyList<string> requiredOutputs = WorkflowExitConditionHelper.ResolveRequiredOutputPaths(
            graph,
            historyScan.LatestCompleted,
            composedForExit,
            prevStep => WorkflowPromptComposer.BuildTemplateContext(run, graph, prevStep, _promptBuilder.BuildComposeOptions(task)));

        bool isExitConditionMode = advanceRequest is not null;
        WorkflowSubmissionInputs submission = WorkflowExitConditionHelper.ExtractSubmissionInputs(
            isExitConditionMode,
            advanceRequest?.Fields,
            advanceRequest?.Output,
            advanceRequest?.Summary,
            advanceRequest?.ArtifactPath,
            advanceRequest?.Verdict,
            explicitVerdictHint: null,
            fallbackVerdict: latestExplicitVerdict,
            historyScan.LatestCompleted,
            composedForExit);

        string? reviewerSessionId = isExitConditionMode
            ? effectiveSessionId
            : (historyScan.LatestCompletedReview?.SessionId ?? historyScan.LatestCompleted?.SessionId);
        string? reviewerFp = isExitConditionMode
            ? (advanceRequest!.CandidateFingerprint ?? (candidateIsClean ? currentFingerprint : null))
            : (historyScan.LatestCompletedReview?.CandidateFingerprint ?? reviewedFingerprint);

        Dictionary<string, string?> effectiveStepSessionIds = new(historyScan.StepSessionIds, StringComparer.Ordinal);
        Dictionary<string, string?> effectiveStepCandidateFingerprints = historyScan.StepCandidateFingerprints is not null
            ? new Dictionary<string, string?>(historyScan.StepCandidateFingerprints, StringComparer.Ordinal)
            : new Dictionary<string, string?>(StringComparer.Ordinal);
        HashSet<string> carriedForwardPassedBranchIds = new(StringComparer.Ordinal);

        if (run.ReviewBranchStates.Count > 0)
        {
            foreach ((string compiledBranchId, WorkflowReviewBranchState priorState) in run.ReviewBranchStates)
            {
                if (priorState is null || string.IsNullOrWhiteSpace(compiledBranchId))
                {
                    continue;
                }

                CompiledWorkflowStep? parentParallel = graph.FindParentStepOfBranch(compiledBranchId);
                if (parentParallel is not null
                    && run.StepGlobalAttempts.TryGetValue(parentParallel.Id, out int parentParallelGlobalAttempt)
                    && parentParallelGlobalAttempt >= 2
                    && priorState.Passed
                    && priorState.CarriedForwardInParallelAttempt == parentParallelGlobalAttempt)
                {
                    carriedForwardPassedBranchIds.Add(compiledBranchId);
                    if (!string.IsNullOrWhiteSpace(priorState.SessionId)
                        && (!effectiveStepSessionIds.TryGetValue(compiledBranchId, out string? existingSid)
                            || string.IsNullOrWhiteSpace(existingSid)))
                    {
                        effectiveStepSessionIds[compiledBranchId] = priorState.SessionId;
                    }

                    if (!string.IsNullOrWhiteSpace(priorState.CandidateFingerprint)
                        && (!effectiveStepCandidateFingerprints.TryGetValue(compiledBranchId, out string? existingFp)
                            || string.IsNullOrWhiteSpace(existingFp)))
                    {
                        effectiveStepCandidateFingerprints[compiledBranchId] = priorState.CandidateFingerprint;
                    }
                }
            }
        }

        return new WorkflowCheckEvaluationContext
        {
            TemplateContext = tplCtx,
            CarrierKind = WorkflowCarrierKind.TaskBound,
            StorageDirPath = run.StorageDirPath,
            WorkspaceDirPath = hasActiveWorkspace ? task.WorktreePath : null,
            HasActiveWorkspace = hasActiveWorkspace,
            ExplicitVerdict = submission.ExplicitVerdict,
            CandidateIsClean = candidateIsClean,
            DirtyFiles = dirtyFiles,
            HasChanges = hasChanges,
            ChangedPathsCount = changedPathsCount,
            ScopeIsCompliant = scopeIsCompliant,
            ScopeFailureSummary = scopeFailureSummary,
            CurrentCandidateFingerprint = currentFingerprint,
            VerifiedCandidateFingerprint = verifiedFingerprint,
            ReviewedCandidateFingerprint = reviewedFingerprint,
            RequiredOutputPaths = requiredOutputs,
            StepFields = submission.Fields,
            StepOutputText = submission.OutputText,
            DefaultArtifactPath = submission.DefaultArtifactPath,
            CurrentSessionId = reviewerSessionId,
            ImplementationSessionId = historyScan.LatestCompletedImpl?.SessionId,
            ImplementationStepId = historyScan.LatestCompletedImpl?.StepId,
            ImplementationSessionIds = historyScan.ImplementationSessionIds,
            StepSessionIds = effectiveStepSessionIds,
            StepCandidateFingerprints = effectiveStepCandidateFingerprints,
            StepAuditorIds = historyScan.StepAuditorIds,
            Graph = graph,
            CarriedForwardPassedBranchIds = carriedForwardPassedBranchIds.Count > 0 ? carriedForwardPassedBranchIds : null,
            ReviewerCandidateFingerprint = reviewerFp,
            ReviewerAuditorId = submission.AuditorId,
            PreviousAuditorIds = historyScan.PreviousAuditorIds,
            DefaultVerifyPreset = task.VerifyPreset,
            VerifiedTestEvidences = testEvidences,
            DoesVerifyPresetCover = _boardService.Config.DoesVerifyPresetCover,
            TestPassedChecker = requiredPreset =>
            {
                if (_testQueueService is not null
                    && !string.IsNullOrWhiteSpace(currentFingerprint)
                    && _testQueueService.TryGetVerifiedTreeRecord(task.Id, requiredPreset, _boardService.Config, out PersistedVerifiedTree? verifiedRecord)
                    && string.Equals(verifiedRecord.TreeHash, currentFingerprint, StringComparison.OrdinalIgnoreCase))
                {
                    return (true, verifiedRecord.PresetKey, null,
                        $"当前候选指纹（{currentFingerprint[..Math.Min(12, currentFingerprint.Length)]}）已通过托管测试队列验证（verifiedPreset={verifiedRecord.PresetKey}，覆盖 {requiredPreset}，runId={verifiedRecord.RunId}）。");
                }

                return (false, null, "TEST_NOT_PASSED",
                    $"当前候选指纹（{(string.IsNullOrWhiteSpace(currentFingerprint) ? "-" : currentFingerprint[..Math.Min(12, currentFingerprint.Length)])}）尚未通过覆盖 '{requiredPreset}' 的托管测试。");
            }
        };
    }

    public static (string? VerifiedFingerprint, string? ReviewedFingerprint, string? LatestVerdict)
        ResolveCandidateFingerprintsForCheck(
            IReadOnlyList<WorkflowStepExecutionRecord> executions,
            CompiledWorkflowGraph graph,
            TaskItem task)
    {
        string? verifiedFp = null;
        string? reviewedFp = null;
        string? latestVerdict = null;

        for (int i = executions.Count - 1; i >= 0; i--)
        {
            WorkflowStepExecutionRecord exec = executions[i];
            if (exec.Status != WorkflowStepExecutionStatus.Completed)
            {
                continue;
            }

            CompiledWorkflowStep? step = graph.FindStep(exec.StepId);
            if (step is null)
            {
                CompiledWorkflowParallelBranch? branch = graph.FindBranch(exec.StepId);
                if (branch is not null)
                {
                    if (latestVerdict is null && !string.IsNullOrWhiteSpace(exec.Verdict))
                    {
                        latestVerdict = exec.Verdict;
                    }

                    if (reviewedFp is null
                        && (branch.EvidenceKind == WorkflowEvidenceKind.Review
                            || branch.GovernanceBridge is WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit)
                        && IsPassingReviewVerdict(exec.Verdict)
                        && !string.IsNullOrWhiteSpace(exec.CandidateFingerprint))
                    {
                        reviewedFp = exec.CandidateFingerprint;
                    }
                }
                continue;
            }

            if (latestVerdict is null && !string.IsNullOrWhiteSpace(exec.Verdict))
            {
                latestVerdict = exec.Verdict;
            }

            if (verifiedFp is null
                && step.Kind == WorkflowStepKind.Verify
                && step.VerifyMode is WorkflowVerifyMode.TestQueue or WorkflowVerifyMode.Command or WorkflowVerifyMode.CheckPreset
                && string.Equals(exec.Verdict, "pass", StringComparison.OrdinalIgnoreCase)
                && !string.IsNullOrWhiteSpace(exec.CandidateFingerprint))
            {
                verifiedFp = exec.CandidateFingerprint;
            }

            if (reviewedFp is null
                && step.Kind == WorkflowStepKind.Agent
                && (step.EvidenceKind == WorkflowEvidenceKind.Review
                    || step.GovernanceBridge is WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit)
                && IsPassingReviewVerdict(exec.Verdict)
                && !string.IsNullOrWhiteSpace(exec.CandidateFingerprint))
            {
                reviewedFp = exec.CandidateFingerprint;
            }
        }

        if (reviewedFp is null && task.LatestReviewVerdict == Enum_ReviewVerdict.Passed)
        {
            reviewedFp = task.LatestReviewCandidateHash;
        }

        return (verifiedFp, reviewedFp, latestVerdict);
    }

    public static bool IsPassingReviewVerdict(string? verdict)
    {
        if (string.IsNullOrWhiteSpace(verdict))
        {
            return false;
        }

        return verdict.Trim().ToLowerInvariant() is "pass" or "passed" or "consensus" or "approved";
    }

    public static string TrimOutputSnippet(string? output)
    {
        if (string.IsNullOrWhiteSpace(output))
        {
            return string.Empty;
        }

        string trimmed = output.Trim();
        return trimmed.Length <= 1200 ? trimmed : trimmed[^1200..];
    }

    private void StartManagedTestObserver(
        long taskId,
        string runId,
        string executionId,
        string stepToken,
        string testRunId)
    {
        if (_testQueueService is null)
        {
            return;
        }

        string watchKey = $"{runId}:{executionId}:{testRunId}";
        if (!_attachedTestWatchers.TryAdd(watchKey, 0))
        {
            return;
        }

        _ = Task.Run(async () =>
        {
            try
            {
                if (_shutdownToken.IsCancellationRequested)
                {
                    return;
                }

                TestRunRecord? finished = await _testQueueService
                    .WaitForCompletionAsync(testRunId, _shutdownToken)
                    .ConfigureAwait(false);

                if (finished is null || _shutdownToken.IsCancellationRequested)
                {
                    return;
                }

                if (finished.Status == Enum_TestRunStatus.Cancelled)
                {
                    if (_shutdownToken.IsCancellationRequested)
                    {
                        return;
                    }

                    HandleManagedTestCancelled(
                        taskId,
                        testRunId,
                        finished.Summary ?? "托管测试任务已取消。");
                    return;
                }

                await _callbacks.OnManagedTestCompletedAsync(
                    taskId,
                    runId,
                    executionId,
                    stepToken,
                    testRunId,
                    finished,
                    _shutdownToken).ConfigureAwait(false);
            }
            catch (OperationCanceledException) when (_shutdownToken.IsCancellationRequested)
            {
                // 服务停机释放期间干净退出，绝不误判步骤或工单 Failed。
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "监听工作流托管测试 {TestRunId}（工单 #{TaskId}）时发生异常", testRunId, taskId);
            }
            finally
            {
                _attachedTestWatchers.TryRemove(watchKey, out _);
            }
        });
    }

    internal async Task CompleteManagedTestUnderGateAsync(
        long taskId,
        string runId,
        string executionId,
        string stepToken,
        string testRunId,
        TestRunRecord finished,
        RunGateToken gate,
        CancellationToken cancellationToken)
    {
        WorkflowRunRecord? latestRun = _workflowRepository.GetRun(runId);
        if (latestRun is null
            || latestRun.IsTerminal
            || !string.Equals(latestRun.CurrentStepToken, stepToken, StringComparison.Ordinal))
        {
            return;
        }

        CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(latestRun);
        CompiledWorkflowStep step = graph.GetStepRequired(latestRun.CurrentStepId!);
        TaskItem? task = _boardService.GetTaskDetail(taskId)?.Task;

        bool passed = finished.Status == Enum_TestRunStatus.Succeeded;
        string? fingerprint = null;
        string? extraError = null;
        if (task is not null && await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false))
        {
            VcsCandidateSnapshot postSnap = await _vcsProvider.CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false);
            if (step.RequireCleanCandidate && !postSnap.IsClean)
            {
                passed = false;
                extraError = "托管测试结束后工作区出现未提交脏改动（requireCleanCandidate=true）。";
            }
            else
            {
                fingerprint = postSnap.Fingerprint;
            }
        }

        // 原子 Flaky 自动重试（硬上限 1 次，先 SQLite CAS 落库 FlakyAutoRetried=1 后在事务外重入队；不耗 LoopDomainIterations、不推进失败边）
        if (!passed
            && extraError is null
            && finished.AllFailuresKnownFlakyPriorToRun
            && _testQueueService is not null
            && task is not null)
        {
            string matchedCasesText = finished.PriorFlakyMatchedCases.Count > 0
                ? string.Join(", ", finished.PriorFlakyMatchedCases.Take(5))
                : string.Join(", ", finished.FailedCases.Take(5).Select(static fc => fc.DisplayName));

            bool markedForFlakyRetry = _boardService.ExecuteWorkflowTaskTransaction(repo =>
            {
                WorkflowRunRecord? txRun = _workflowRepository.GetRun(runId);
                if (txRun is null
                    || txRun.IsTerminal
                    || !string.Equals(txRun.CurrentStepToken, stepToken, StringComparison.Ordinal)
                    || !string.Equals(txRun.CurrentExecutionId, executionId, StringComparison.Ordinal))
                {
                    return false;
                }

                if (!_workflowRepository.TryMarkStepFlakyAutoRetried(runId, executionId))
                {
                    return false;
                }

                repo.AppendEvent(
                    taskId,
                    Enum_EventKind.SystemNotice,
                    $"[FLAKY_TEST_DETECTED] 托管测试 {testRunId} 的全部失败用例均命中运行前历史波动快照（{matchedCasesText}），已自动触发唯一 1 次 Flaky 重试（不消耗循环轮次、不推进失败边；请后续治理该不稳定用例技术债）。",
                    $"RunId={runId}; StepId={step.Id}; ExecId={executionId}; TestRunId={testRunId}; FlakyAutoRetried=1");
                return true;
            }, r => r ? $"workflow_flaky_auto_retry:{taskId}" : null);

            if (markedForFlakyRetry)
            {
                ComposedWorkflowStepPrompt retryComposed = _promptBuilder.ComposeStepPrompt(latestRun, graph, step, task);
                string? retryPreset = string.IsNullOrWhiteSpace(retryComposed.RenderedVerifyPreset)
                    ? task.VerifyPreset
                    : retryComposed.RenderedVerifyPreset.Trim();
                string? retryFilter = string.IsNullOrWhiteSpace(retryComposed.RenderedFilter)
                    ? null
                    : retryComposed.RenderedFilter.Trim();
                string? retryTarget = string.IsNullOrWhiteSpace(retryComposed.RenderedTestTarget)
                    ? null
                    : retryComposed.RenderedTestTarget.Trim();

                try
                {
                    TestRunRecord retryTestRun = await _testQueueService
                        .EnqueueWorkflowManagedTestRunAsync(taskId, retryPreset, retryFilter, retryTarget, cancellationToken)
                        .ConfigureAwait(false);

                    bool shouldObserveRetry = _boardService.ExecuteWorkflowTaskTransaction(repo =>
                    {
                        WorkflowRunRecord? txRun = _workflowRepository.GetRun(runId);
                        WorkflowStepExecutionRecord? txExec = _workflowRepository.GetStepExecution(executionId);
                        if (txRun is null
                            || txRun.IsTerminal
                            || !string.Equals(txRun.CurrentExecutionId, executionId, StringComparison.Ordinal)
                            || !string.Equals(txRun.CurrentStepToken, stepToken, StringComparison.Ordinal)
                            || txExec is null
                            || txExec.Status != WorkflowStepExecutionStatus.WaitingVerify)
                        {
                            return false;
                        }

                        txExec.TestRunId = retryTestRun.RunId;
                        _workflowRepository.UpdateStepExecution(txExec);
                        repo.AppendEvent(
                            taskId,
                            Enum_EventKind.SystemNotice,
                            $"工作流验证步骤 '{step.Id}' 已提交 Flaky 自动重试托管测试（TestRunId={retryTestRun.RunId}，前次失败 TestRunId={testRunId}）。",
                            $"RunId={runId}; StepId={step.Id}; RetryTestRunId={retryTestRun.RunId}; PreviousTestRunId={testRunId}");
                        return true;
                    }, r => r ? $"workflow_flaky_retry_enqueued:{taskId}" : null);

                    if (shouldObserveRetry)
                    {
                        StartManagedTestObserver(taskId, runId, executionId, stepToken, retryTestRun.RunId);
                        return;
                    }
                }
                catch (Exception ex) when (ex is not OperationCanceledException || !cancellationToken.IsCancellationRequested)
                {
                    _logger.LogWarning(
                        ex,
                        "工单 #{TaskId} 工作流验证步骤 '{StepId}'（Exec={ExecId}）Flaky 自动重试重入队失败，回退常规失败推进",
                        taskId,
                        step.Id,
                        executionId);
                }
            }
        }

        string? failureDiagnostic = passed ? null : finished.BuildFailureDiagnosticSummary();
        string summary = passed
            ? (finished.Summary ?? "托管测试验证通过。")
            : (extraError is not null
                ? (string.IsNullOrWhiteSpace(finished.LogFilePath)
                    ? extraError
                    : $"{extraError}\n完整日志：{finished.LogFilePath.Trim()}")
                : failureDiagnostic!);
        string? error = passed ? null : (extraError ?? failureDiagnostic);

        _stateProbe.EnterServerSideTransition(taskId);
        try
        {
            bool advanced = await _callbacks.AdvanceServerStepUnderGateAsync(
                taskId,
                runId,
                executionId,
                stepToken,
                graph,
                succeeded: passed,
                verdict: passed ? "pass" : "fail",
                summary: summary,
                error: error,
                candidateFingerprint: passed ? fingerprint : null,
                testRunId: testRunId,
                artifactPath: finished.LogFilePath,
                gate).ConfigureAwait(false);

            if (advanced)
            {
                WorkflowRunRecord? postRun = _workflowRepository.GetRun(runId);
                if (postRun is not null && !postRun.IsTerminal)
                {
                    await _callbacks.DriveCurrentStepUnderGateAsync(taskId, runId, gate, cancellationToken).ConfigureAwait(false);
                }
            }
        }
        finally
        {
            _stateProbe.ExitServerSideTransition(taskId);
        }
    }

    private static bool IsStepExecutionTerminal(WorkflowStepExecutionRecord exec) =>
        exec.Status is WorkflowStepExecutionStatus.Completed
            or WorkflowStepExecutionStatus.Failed
            or WorkflowStepExecutionStatus.Cancelled
            or WorkflowStepExecutionStatus.Skipped;

    private static bool ResolveEffectiveAutoConvergeAtMaxIterations(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step)
    {
        if (!string.IsNullOrWhiteSpace(step.AutoConvergeAtMaxIterationsTemplate))
        {
            WorkflowTemplateContext inputsCtx = WorkflowPromptComposer.BuildInputsOnlyContextForStep(
                graph,
                step,
                WorkflowPromptComposer.ResolveRootInputs(run, graph));
            string rendered = WorkflowTemplateRenderer.ContainsTemplateToken(step.AutoConvergeAtMaxIterationsTemplate)
                ? WorkflowTemplateRenderer.Render(step.AutoConvergeAtMaxIterationsTemplate, inputsCtx).Trim()
                : step.AutoConvergeAtMaxIterationsTemplate.Trim();
            if (string.Equals(rendered, "true", StringComparison.OrdinalIgnoreCase)
                || string.Equals(rendered, "1", StringComparison.Ordinal))
            {
                return true;
            }

            if (string.Equals(rendered, "false", StringComparison.OrdinalIgnoreCase)
                || string.Equals(rendered, "0", StringComparison.Ordinal))
            {
                return false;
            }
        }

        return step.AutoConvergeAtMaxIterations;
    }

    private void UpdateReviewBranchStatesAfterCheckInTransaction(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        WorkflowCheckEvaluationContext checkCtx,
        WorkflowCheckResult checkResult)
    {
        HashSet<string> candidateBranchIds = new(StringComparer.Ordinal);
        foreach (CompiledWorkflowCheckItem item in step.Checks)
        {
            if (item.Kind == WorkflowCheckKind.ReviewerIndependent && item.StepIds.Count > 0)
            {
                foreach (string stepId in item.StepIds)
                {
                    if (graph.FindBranch(stepId) is not null)
                    {
                        candidateBranchIds.Add(stepId);
                    }
                }
            }
        }

        if (candidateBranchIds.Count == 0)
        {
            return;
        }

        IReadOnlyList<WorkflowStepExecutionRecord> executions = _workflowRepository.GetStepExecutions(run.RunId);
        int currentRound = Math.Max(1, run.CurrentRound);
        Dictionary<string, WorkflowReviewBranchState> updates = new(StringComparer.Ordinal);

        foreach (string compiledBranchId in candidateBranchIds)
        {
            CompiledWorkflowParallelBranch? branch = graph.FindBranch(compiledBranchId);
            if (branch is null)
            {
                continue;
            }

            bool isCarriedForward = checkCtx.CarriedForwardPassedBranchIds?.Contains(compiledBranchId) == true;
            WorkflowStepExecutionRecord? latestBranchExec = null;
            for (int i = executions.Count - 1; i >= 0; i--)
            {
                WorkflowStepExecutionRecord ex = executions[i];
                if (ex.Status == WorkflowStepExecutionStatus.Completed
                    && string.Equals(ex.StepId, compiledBranchId, StringComparison.Ordinal)
                    && ex.RoundIndex == currentRound)
                {
                    latestBranchExec = ex;
                    break;
                }
            }

            run.ReviewBranchStates.TryGetValue(compiledBranchId, out WorkflowReviewBranchState? existing);
            if (latestBranchExec is null && existing is null)
            {
                continue;
            }

            string? resolvedSessionId = !string.IsNullOrWhiteSpace(latestBranchExec?.SessionId)
                ? latestBranchExec.SessionId
                : existing?.SessionId;
            if (string.IsNullOrWhiteSpace(resolvedSessionId)
                && checkCtx.StepSessionIds is not null
                && checkCtx.StepSessionIds.TryGetValue(compiledBranchId, out string? ctxSid))
            {
                resolvedSessionId = ctxSid;
            }

            string? artifactPath = latestBranchExec?.Output?.ArtifactPath ?? existing?.ArtifactPath;
            bool branchPassed;
            if (isCarriedForward && existing is not null)
            {
                branchPassed = existing.Passed;
            }
            else if (TryResolveBranchVerdictOutcome(step, branch, latestBranchExec, checkCtx, checkResult, out bool matchedPassed, out string? matchedArtifactPath))
            {
                branchPassed = matchedPassed;
                if (!string.IsNullOrWhiteSpace(matchedArtifactPath))
                {
                    artifactPath = matchedArtifactPath;
                }
            }
            else
            {
                branchPassed = checkResult.Passed || IsPassingReviewVerdict(latestBranchExec?.Verdict);
            }

            WorkflowReviewBranchState nextState = new()
            {
                CompiledBranchId = compiledBranchId,
                SubflowDomainId = branch.SubflowDomainId,
                RoundIndex = currentRound,
                LastGlobalAttempt = latestBranchExec?.GlobalAttempt ?? existing?.LastGlobalAttempt ?? 1,
                CarriedForwardInParallelAttempt = existing?.CarriedForwardInParallelAttempt ?? 0,
                Passed = branchPassed,
                Verdict = latestBranchExec?.Verdict ?? existing?.Verdict ?? (branchPassed ? "pass" : "fail"),
                SessionId = resolvedSessionId,
                ArtifactPath = artifactPath,
                CandidateFingerprint = latestBranchExec?.CandidateFingerprint ?? existing?.CandidateFingerprint
            };

            run.ReviewBranchStates[compiledBranchId] = nextState;
            updates[compiledBranchId] = nextState;
        }

        if (updates.Count == 0)
        {
            return;
        }

        _boardService.ExecuteWorkflowTaskTransaction(_ =>
        {
            WorkflowRunRecord? latestRun = _workflowRepository.GetRun(run.RunId);
            if (latestRun is null || latestRun.IsTerminal)
            {
                return;
            }

            foreach ((string branchId, WorkflowReviewBranchState state) in updates)
            {
                latestRun.ReviewBranchStates[branchId] = state;
            }

            latestRun.UpdatedAtUtc = DateTimeOffset.UtcNow;
            _workflowRepository.UpdateRun(latestRun);
        });
    }

    private static bool TryResolveBranchVerdictOutcome(
        CompiledWorkflowStep checkStep,
        CompiledWorkflowParallelBranch branch,
        WorkflowStepExecutionRecord? latestBranchExec,
        WorkflowCheckEvaluationContext checkCtx,
        WorkflowCheckResult checkResult,
        out bool passed,
        out string? resolvedArtifactPath)
    {
        passed = false;
        resolvedArtifactPath = null;
        if (checkResult.ItemResults is null || checkResult.ItemResults.Count != checkStep.Checks.Count)
        {
            return false;
        }

        string? branchOutputRelPath = latestBranchExec?.Output?.ArtifactPath;
        if (string.IsNullOrWhiteSpace(branchOutputRelPath) && branch.Outputs.Count > 0)
        {
            branchOutputRelPath = WorkflowTemplateRenderer.Render(branch.Outputs[0].Path, checkCtx.TemplateContext).Trim();
        }

        bool foundAny = false;
        bool allMatchedPassed = true;

        for (int i = 0; i < checkStep.Checks.Count; i++)
        {
            CompiledWorkflowCheckItem item = checkStep.Checks[i];
            if (item.Kind != WorkflowCheckKind.Verdict)
            {
                continue;
            }

            WorkflowCheckItemOutcome outcome = checkResult.ItemResults[i];
            string rawPathTemplate = item.ArtifactPath ?? string.Empty;
            string renderedPath = !string.IsNullOrWhiteSpace(rawPathTemplate)
                ? WorkflowTemplateRenderer.Render(rawPathTemplate, checkCtx.TemplateContext).Trim()
                : string.Empty;

            bool matchesBranch =
                (!string.IsNullOrWhiteSpace(rawPathTemplate)
                    && (rawPathTemplate.Contains(branch.CompiledBranchId, StringComparison.OrdinalIgnoreCase)
                        || rawPathTemplate.Contains(branch.BranchId, StringComparison.OrdinalIgnoreCase)))
                || (!string.IsNullOrWhiteSpace(renderedPath)
                    && !string.IsNullOrWhiteSpace(branchOutputRelPath)
                    && string.Equals(
                        renderedPath.Replace('\\', '/'),
                        branchOutputRelPath.Replace('\\', '/'),
                        StringComparison.OrdinalIgnoreCase))
                || (!string.IsNullOrWhiteSpace(outcome.ResolvedArtifactPath)
                    && !string.IsNullOrWhiteSpace(branchOutputRelPath)
                    && outcome.ResolvedArtifactPath.Replace('\\', '/').EndsWith(
                        branchOutputRelPath.Replace('\\', '/'),
                        StringComparison.OrdinalIgnoreCase));

            if (!matchesBranch)
            {
                continue;
            }

            foundAny = true;
            if (!outcome.Passed)
            {
                allMatchedPassed = false;
            }

            if (!string.IsNullOrWhiteSpace(outcome.ResolvedArtifactPath))
            {
                resolvedArtifactPath ??= outcome.ResolvedArtifactPath;
            }
        }

        if (!foundAny)
        {
            return false;
        }

        passed = allMatchedPassed;
        return true;
    }

    private static bool TryEvaluateTerminalP0Convergence(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        WorkflowCheckEvaluationContext checkCtx,
        WorkflowCheckResult checkResult,
        out string convergedSummary)
    {
        convergedSummary = string.Empty;

        if (!ResolveEffectiveAutoConvergeAtMaxIterations(run, graph, step))
        {
            return false;
        }

        int? effectiveMax = WorkflowRuntimeEngine.ResolveEffectiveMaxIterations(run, graph, step);
        if (!effectiveMax.HasValue || effectiveMax.Value <= 0)
        {
            return false;
        }

        bool hasLoopOnFail = step.OutgoingEdges.Any(e => e.Kind == WorkflowEdgeKind.OnFail && e.IsLoopEdge);
        bool hasOnPass = step.OutgoingEdges.Any(e => e.Kind == WorkflowEdgeKind.OnPass);
        if (!hasLoopOnFail || !hasOnPass)
        {
            return false;
        }

        string loopKey = WorkflowRuntimeEngine.BuildLoopKey(step.SubflowDomainId, step.Id);
        int currentLoopCountBefore = run.LoopDomainIterations.TryGetValue(loopKey, out int lc) ? lc : 0;
        int nextLoopCount = currentLoopCountBefore + 1;
        if (nextLoopCount < effectiveMax.Value)
        {
            return false;
        }

        if (checkResult.ItemResults is null || checkResult.ItemResults.Count == 0)
        {
            return false;
        }

        List<(int Index, WorkflowCheckItemOutcome Outcome)> failedItems = [];
        for (int i = 0; i < checkResult.ItemResults.Count; i++)
        {
            WorkflowCheckItemOutcome outcome = checkResult.ItemResults[i];
            if (!outcome.Passed)
            {
                failedItems.Add((i, outcome));
            }
        }

        if (failedItems.Count == 0)
        {
            return false;
        }

        // 所有非 Verdict 硬约束必须 100% 通过（严禁绕过 workspace_clean / reviewer_independent / scope_compliant / test_passed / artifact_exists 等）
        if (failedItems.Any(f => f.Outcome.Kind != WorkflowCheckKind.Verdict))
        {
            return false;
        }

        List<string> analysisNotes = [];
        foreach ((int idx, WorkflowCheckItemOutcome failedVerdict) in failedItems)
        {
            if (!string.Equals(failedVerdict.FailureCode, "VERDICT_FAILED", StringComparison.OrdinalIgnoreCase)
                && !string.Equals(failedVerdict.FailureCode, "BLOCKING_FINDINGS_EXCEEDED", StringComparison.OrdinalIgnoreCase))
            {
                return false;
            }

            string? reportContent = null;
            if (!string.IsNullOrWhiteSpace(failedVerdict.ResolvedArtifactPath)
                && File.Exists(failedVerdict.ResolvedArtifactPath))
            {
                FileInfo info = new(failedVerdict.ResolvedArtifactPath);
                if (info.Length > WorkflowLimits.MaxCheckArtifactBytes)
                {
                    return false;
                }

                reportContent = File.ReadAllText(failedVerdict.ResolvedArtifactPath, Encoding.UTF8);
            }
            else if (idx < step.Checks.Count && !string.IsNullOrWhiteSpace(step.Checks[idx].ArtifactPath)
                && !string.IsNullOrWhiteSpace(checkCtx.StorageDirPath))
            {
                string renderedRel = WorkflowTemplateRenderer.Render(step.Checks[idx].ArtifactPath!, checkCtx.TemplateContext).Trim();
                if (WorkflowLibraryStore.TryResolveSandboxedPath(checkCtx.StorageDirPath, renderedRel, out string? resolvedPath, out _)
                    && resolvedPath is not null
                    && File.Exists(resolvedPath)
                    && new FileInfo(resolvedPath).Length <= WorkflowLimits.MaxCheckArtifactBytes)
                {
                    reportContent = File.ReadAllText(resolvedPath, Encoding.UTF8);
                }
            }

            if (string.IsNullOrWhiteSpace(reportContent))
            {
                reportContent = checkCtx.StepOutputText;
            }

            if (string.IsNullOrWhiteSpace(reportContent)
                && (checkCtx.StepFields is null || checkCtx.StepFields.Count == 0))
            {
                return false;
            }

            WorkflowP0FindingsAnalysis analysis = WorkflowGuardEvaluator.AnalyzeP0Findings(
                reportContent,
                checkCtx.StepFields);
            if (!analysis.CanAutoConverge)
            {
                return false;
            }

            string reportLabel = !string.IsNullOrWhiteSpace(failedVerdict.ResolvedArtifactPath)
                ? Path.GetFileName(failedVerdict.ResolvedArtifactPath)
                : $"verdict#{idx + 1}";
            analysisNotes.Add($"{reportLabel}: {analysis.Summary}");
        }

        convergedSummary =
            $"终轮（{nextLoopCount}/{effectiveMax.Value}）触发 [P0] 硬收敛：全部非 Verdict 硬约束通过且无 [P0]/BLOCKED/未分类阻塞项，已将剩余非 [P0] 意见降级为 [Nit] 并沿 OnPass 放行（{string.Join("；", analysisNotes)}）。";
        return true;
    }

    private static string FormatDiagnostics(IReadOnlyList<WorkflowDiagnostic> diagnostics)
    {
        return string.Join("；", diagnostics.Select(d => $"[{d.Code}] {d.Message}"));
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
