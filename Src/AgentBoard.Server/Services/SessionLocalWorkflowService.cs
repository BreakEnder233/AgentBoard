using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Services;

public sealed class SessionLocalWorkflowStartRequest
{
    public required string WorkflowRef { get; init; }
    public string? RepoId { get; init; }
    public string? RepoRoot { get; init; }
    public IReadOnlyDictionary<string, string>? Inputs { get; init; }
    public string? SessionId { get; init; }
    public string? AdapterName { get; init; }
    public string? Model { get; init; }
    public DateTimeOffset? NowUtc { get; init; }
}

public sealed class SessionLocalWorkflowAdvanceRequest
{
    public required string StepToken { get; init; }
    public string? ExpectedStepId { get; init; }
    public bool Succeeded { get; init; } = true;
    public string? BranchName { get; init; }
    public string? Verdict { get; init; }
    public string? Summary { get; init; }
    public string? Output { get; init; }
    public string? ArtifactPath { get; init; }
    public IReadOnlyDictionary<string, string>? Artifacts { get; init; }
    public IReadOnlyDictionary<string, string>? Fields { get; init; }
    public string? SessionId { get; init; }
    public string? AdapterName { get; init; }
    public string? Model { get; init; }
    public string? Error { get; init; }
    public DateTimeOffset? NowUtc { get; init; }
}

public sealed record SessionLocalWorkflowOperationResult(
    bool Succeeded,
    WorkflowRunRecord? Run,
    CompiledWorkflowGraph? Graph,
    IReadOnlyList<WorkflowStepExecutionRecord> Executions,
    IReadOnlyList<WorkflowStepExecutionRecord> AutoAdvancedExecutions,
    ComposedWorkflowStepPrompt? CurrentPrompt,
    IReadOnlyList<WorkflowDiagnostic> Diagnostics);

public sealed record SessionLocalWorkflowRunSnapshot(
    WorkflowRunRecord Run,
    CompiledWorkflowGraph Graph,
    IReadOnlyList<WorkflowStepExecutionRecord> Executions,
    ComposedWorkflowStepPrompt? CurrentPrompt);

public sealed record SessionLocalPendingApproval(
    string RunId,
    string WorkflowId,
    string WorkflowName,
    string StepId,
    string StepTitle,
    string Prompt,
    IReadOnlyList<string> ArtifactPaths,
    string? StorageDirPath,
    bool RequireNoteOnReject,
    string ApprovalNonce,
    DateTimeOffset CreatedAtUtc,
    DateTimeOffset UpdatedAtUtc);

/// <summary>
/// 全局 session_local 工作流运行服务：
/// - 持久化至 ~/.agentboard/workflow-runs.db（运行 ID 前缀 wfl_&lt;ulid&gt;）；
/// - 隔离产物目录 ~/.agentboard/workflow-runs/&lt;runId&gt;/artifacts/；
/// - 自动按 200 条 / 30 天 TTL 清理已终结运行记录及对应产物目录；
/// - 启动期拦截 test_queue / merge_queue / branch_only / isolated / command，并按 sessionLocalFallback 降级 fresh 会话。
/// </summary>
public sealed class SessionLocalWorkflowService
{
    public const int DefaultMaxRetainedTerminalRuns = 200;
    public static readonly TimeSpan DefaultTerminalRunRetention = TimeSpan.FromDays(30);
    public const string SessionLocalRunIdPrefix = "wfl_";

    private readonly SqliteWorkflowRunRepository _repository;
    private readonly WorkflowRuntimeEngine _engine = new();
    private readonly HarnessAdapterRegistry? _adapterRegistry;
    private readonly BoardChangeNotifier? _notifier;
    private readonly ILogger<SessionLocalWorkflowService>? _logger;
    private readonly Lock _syncRoot = new();

    public SessionLocalWorkflowService(
        UserBoardConfigStore userConfigStore,
        BoardChangeNotifier? notifier = null,
        ILogger<SessionLocalWorkflowService>? logger = null,
        HarnessAdapterRegistry? adapterRegistry = null)
        : this(
            (userConfigStore ?? throw new ArgumentNullException(nameof(userConfigStore))).UserHomeDirectory,
            notifier,
            logger,
            adapterRegistry: adapterRegistry)
    {
    }

    public SessionLocalWorkflowService(
        string userHomeDirectory,
        BoardChangeNotifier? notifier = null,
        ILogger<SessionLocalWorkflowService>? logger = null,
        int maxRetainedTerminalRuns = DefaultMaxRetainedTerminalRuns,
        TimeSpan? terminalRunRetention = null,
        HarnessAdapterRegistry? adapterRegistry = null)
    {
        if (string.IsNullOrWhiteSpace(userHomeDirectory))
        {
            throw new ArgumentException("用户配置目录不能为空。", nameof(userHomeDirectory));
        }

        UserHomeDirectory = Path.GetFullPath(userHomeDirectory);
        GlobalWorkflowsRoot = Path.Combine(UserHomeDirectory, "workflows");
        DatabasePath = Path.Combine(UserHomeDirectory, "workflow-runs.db");
        RunsRootDirectory = Path.Combine(UserHomeDirectory, "workflow-runs");
        MaxRetainedTerminalRuns = Math.Max(0, maxRetainedTerminalRuns);
        TerminalRunRetention = terminalRunRetention ?? DefaultTerminalRunRetention;
        _adapterRegistry = adapterRegistry;
        _notifier = notifier;
        _logger = logger;

        Directory.CreateDirectory(UserHomeDirectory);
        Directory.CreateDirectory(RunsRootDirectory);

        _repository = new SqliteWorkflowRunRepository(DatabasePath);
        _repository.Initialize();
    }

    public string UserHomeDirectory { get; }
    public string GlobalWorkflowsRoot { get; }
    public string GlobalSkillsRoot => Path.Combine(UserHomeDirectory, "skills");
    public string DatabasePath { get; }
    public string RunsRootDirectory { get; }
    public int MaxRetainedTerminalRuns { get; }
    public TimeSpan TerminalRunRetention { get; }

    public WorkflowSkillStore CreateSkillStore(string? repoRoot = null, string? userProfileRoot = null)
    {
        return new WorkflowSkillStore(GlobalSkillsRoot, repoRoot, userProfileRoot);
    }

    public WorkflowLibraryStore CreateLibraryStore(string? repoRoot = null)
    {
        return new WorkflowLibraryStore(GlobalWorkflowsRoot, repoRoot, skillStore: CreateSkillStore(repoRoot));
    }

    public IReadOnlyList<WorkflowRunAnalyticsInput> CollectAnalyticsInputs(string? workflowId = null, int limit = 50)
    {
        int clampedLimit = Math.Clamp(limit, 1, 500);
        int fetchLimit = string.IsNullOrWhiteSpace(workflowId) ? clampedLimit : Math.Min(1000, clampedLimit * 4);
        IReadOnlyList<WorkflowRunRecord> runs = _repository.ListRuns(
            carrierKind: WorkflowCarrierKind.SessionLocal,
            status: null,
            activeOnly: false,
            limit: fetchLimit,
            offset: 0);

        List<WorkflowRunAnalyticsInput> results = [];
        string? normalizedFilter = string.IsNullOrWhiteSpace(workflowId) ? null : workflowId.Trim();
        foreach (WorkflowRunRecord run in runs)
        {
            if (normalizedFilter is not null
                && !WorkflowAnalyticsAggregator.MatchesWorkflowFilter(run.WorkflowId, normalizedFilter))
            {
                continue;
            }

            IReadOnlyList<WorkflowStepExecutionRecord> executions = _repository.GetStepExecutions(run.RunId);
            results.Add(new WorkflowRunAnalyticsInput(run, executions));
            if (results.Count >= clampedLimit)
            {
                break;
            }
        }

        return results;
    }

    public string ResolveRunDirectory(string runId)
    {
        ValidateSessionLocalRunId(runId);
        if (!WorkflowLibraryStore.TryResolveSandboxedPath(RunsRootDirectory, runId, out string? fullPath, out string? error)
            || fullPath is null)
        {
            throw new ArgumentException(error ?? $"无效的工作流运行 ID：{runId}");
        }

        return fullPath;
    }

    public string ResolveRunArtifactsDirectory(string runId)
    {
        return Path.Combine(ResolveRunDirectory(runId), "artifacts");
    }

    public SessionLocalWorkflowOperationResult StartRun(SessionLocalWorkflowStartRequest request)
    {
        ArgumentNullException.ThrowIfNull(request);
        if (string.IsNullOrWhiteSpace(request.WorkflowRef))
        {
            return FailureResult([new WorkflowDiagnostic("WORKFLOW_REF_REQUIRED", "启动工作流必须提供 workflowId。")]);
        }

        WorkflowLibraryStore library = CreateLibraryStore(request.RepoRoot);
        WorkflowCompileResult compileResult = library.LoadAndCompile(request.WorkflowRef.Trim());
        if (!compileResult.Succeeded || compileResult.Graph is null)
        {
            return FailureResult(compileResult.Diagnostics);
        }

        CompiledWorkflowGraph graph = compileResult.Graph;
        if (graph.HasCommandVerify)
        {
            return FailureResult([new WorkflowDiagnostic(
                "SESSION_LOCAL_COMMAND_VERIFY_UNSUPPORTED",
                "session_local 模式没有隔离工单工作区，不支持 verify(mode: command) 步骤，请通过 task_bound 工单运行。")]);
        }

        if (graph.HasCheckPresetVerify)
        {
            return FailureResult([new WorkflowDiagnostic(
                "SESSION_LOCAL_CHECK_PRESET_UNSUPPORTED",
                "session_local 模式没有隔离工单工作区与主仓受信任环境，不支持 verify(mode: check_preset) 步骤，请通过 task_bound 工单运行。")]);
        }

        if (graph.HasPublish)
        {
            return FailureResult([new WorkflowDiagnostic(
                "SESSION_LOCAL_PUBLISH_UNSUPPORTED",
                "session_local 模式没有隔离工单工作区与 Git 任务分支，不支持 kind: publish 步骤，请通过 task_bound 工单运行。")]);
        }

        DateTimeOffset now = request.NowUtc ?? DateTimeOffset.UtcNow;
        WorkflowStartResult startResult = _engine.StartRun(graph, new WorkflowStartOptions
        {
            CarrierKind = WorkflowCarrierKind.SessionLocal,
            RepoId = request.RepoId,
            Inputs = request.Inputs,
            SessionId = request.SessionId,
            AdapterName = request.AdapterName,
            Model = request.Model,
            NowUtc = now
        });

        if (!startResult.Succeeded || startResult.Run is null || startResult.InitialExecution is null)
        {
            return FailureResult(startResult.Diagnostics);
        }

        WorkflowRunRecord run = startResult.Run;
        WorkflowStepExecutionRecord initialExecution = startResult.InitialExecution;
        run.StorageDirPath = ResolveRunArtifactsDirectory(run.RunId);
        Directory.CreateDirectory(run.StorageDirPath);

        List<WorkflowStepExecutionRecord> autoAdvanced;
        IReadOnlyList<WorkflowStepExecutionRecord> allExecutions;
        List<string> prunedRunIds;

        lock (_syncRoot)
        {
            (autoAdvanced, allExecutions, prunedRunIds) = _repository.ExecuteInTransaction(() =>
            {
                _repository.InsertRun(run);
                _repository.InsertStepExecution(initialExecution);

                List<WorkflowStepExecutionRecord> driven = AutoDriveDeterministicStepsInTransaction(
                    run,
                    graph,
                    initialExecution,
                    now,
                    explicitVerdictHint: null);

                List<string> pruned = PruneTerminalRecordsInTransaction(now);
                IReadOnlyList<WorkflowStepExecutionRecord> executions = _repository.GetStepExecutions(run.RunId);
                return (driven, executions, pruned);
            });
        }

        CleanupPrunedRunDirectories(prunedRunIds);
        ComposedWorkflowStepPrompt? currentPrompt = TryComposeCurrentStep(run, graph);
        _notifier?.NotifyChanged($"workflow_run_started:{run.RunId}");

        return new SessionLocalWorkflowOperationResult(
            Succeeded: true,
            Run: run,
            Graph: graph,
            Executions: allExecutions,
            AutoAdvancedExecutions: autoAdvanced,
            CurrentPrompt: currentPrompt,
            Diagnostics: startResult.Diagnostics);
    }

    public IReadOnlyList<WorkflowRunRecord> ListRuns(
        WorkflowRunStatus? status = null,
        bool activeOnly = false,
        int limit = 100,
        int offset = 0)
    {
        lock (_syncRoot)
        {
            return _repository.ListRuns(
                carrierKind: WorkflowCarrierKind.SessionLocal,
                status: status,
                activeOnly: activeOnly,
                limit: limit,
                offset: offset);
        }
    }

    public SessionLocalWorkflowRunSnapshot? GetRunSnapshot(string runId)
    {
        ValidateSessionLocalRunId(runId);
        lock (_syncRoot)
        {
            WorkflowRunRecord? run = _repository.GetRun(runId);
            if (run is null)
            {
                return null;
            }

            CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
            IReadOnlyList<WorkflowStepExecutionRecord> executions = _repository.GetStepExecutions(runId);
            ComposedWorkflowStepPrompt? currentPrompt = TryComposeCurrentStep(run, graph);
            return new SessionLocalWorkflowRunSnapshot(run, graph, executions, currentPrompt);
        }
    }

    public SessionLocalWorkflowRunSnapshot GetRunSnapshotRequired(string runId)
    {
        return GetRunSnapshot(runId)
            ?? throw new KeyNotFoundException($"找不到 session_local 工作流运行 '{runId}'。");
    }

    public SessionLocalWorkflowOperationResult AdvanceFromAgent(string runId, SessionLocalWorkflowAdvanceRequest request)
    {
        ArgumentNullException.ThrowIfNull(request);
        ValidateSessionLocalRunId(runId);

        DateTimeOffset now = request.NowUtc ?? DateTimeOffset.UtcNow;
        List<string> prunedRunIds = [];
        SessionLocalWorkflowOperationResult result;

        lock (_syncRoot)
        {
            result = _repository.ExecuteInTransaction(() =>
            {
                WorkflowRunRecord run = _repository.GetRun(runId)
                    ?? throw new KeyNotFoundException($"找不到 session_local 工作流运行 '{runId}'。");
                CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
                IReadOnlyList<WorkflowStepExecutionRecord> existingExecs = _repository.GetStepExecutions(runId);

                if (run.IsTerminal)
                {
                    return new SessionLocalWorkflowOperationResult(
                        false,
                        run,
                        graph,
                        existingExecs,
                        [],
                        null,
                        [new WorkflowDiagnostic("RUN_ALREADY_TERMINAL", $"工作流运行 '{runId}' 已终结（状态：{run.Status}），无法继续推进。")]);
                }

                if (string.IsNullOrWhiteSpace(run.CurrentStepId) || string.IsNullOrWhiteSpace(run.CurrentExecutionId))
                {
                    return new SessionLocalWorkflowOperationResult(
                        false,
                        run,
                        graph,
                        existingExecs,
                        [],
                        null,
                        [new WorkflowDiagnostic("NO_CURRENT_STEP", $"工作流运行 '{runId}' 没有活跃步骤。")]);
                }

                CompiledWorkflowStep currentStep = graph.GetStepRequired(run.CurrentStepId);
                if (currentStep.Kind == WorkflowStepKind.Approval)
                {
                    return new SessionLocalWorkflowOperationResult(
                        false,
                        run,
                        graph,
                        existingExecs,
                        [],
                        TryComposeCurrentStep(run, graph),
                        [new WorkflowDiagnostic(
                            "APPROVAL_REQUIRES_HUMAN",
                            $"步骤 '{currentStep.Id}' 为人工审批门禁（Approval），AI 不可直接通过 advance 推进，请等待人工在审批接口或看板完成审批。",
                            currentStep.Id)]);
                }

                if (currentStep.Kind is WorkflowStepKind.Deliver or WorkflowStepKind.Publish
                    || (currentStep.Kind == WorkflowStepKind.Verify && currentStep.VerifyMode != WorkflowVerifyMode.Check))
                {
                    return new SessionLocalWorkflowOperationResult(
                        false,
                        run,
                        graph,
                        existingExecs,
                        [],
                        null,
                        [new WorkflowDiagnostic(
                            currentStep.Kind == WorkflowStepKind.Verify ? "VERIFY_STEP_SERVER_MANAGED" : "STEP_SERVER_MANAGED",
                            $"步骤 '{currentStep.Id}'（{currentStep.Kind}）为服务端托管步骤，不可由 AI 手动 advance。",
                            currentStep.Id)]);
                }

                if (string.IsNullOrWhiteSpace(request.StepToken))
                {
                    return new SessionLocalWorkflowOperationResult(
                        false,
                        run,
                        graph,
                        existingExecs,
                        [],
                        TryComposeCurrentStep(run, graph),
                        [new WorkflowDiagnostic("MISSING_STEP_TOKEN", "推进步骤必须提供当前 stepToken。", currentStep.Id)]);
                }

                WorkflowStepExecutionRecord currentExec = _repository.GetStepExecution(run.CurrentExecutionId)
                    ?? throw new InvalidOperationException($"找不到当前步骤执行记录 '{run.CurrentExecutionId}'。");

                if (!string.Equals(request.StepToken, run.CurrentStepToken, StringComparison.Ordinal))
                {
                    return new SessionLocalWorkflowOperationResult(
                        false,
                        run,
                        graph,
                        existingExecs,
                        [],
                        TryComposeCurrentStep(run, graph),
                        [new WorkflowDiagnostic("STALE_STEP_TOKEN", "StepToken 不匹配或已过期，已拒绝过时回调。", currentStep.Id)]);
                }

                if (!string.IsNullOrWhiteSpace(request.ExpectedStepId)
                    && !string.Equals(request.ExpectedStepId, run.CurrentStepId, StringComparison.Ordinal))
                {
                    return new SessionLocalWorkflowOperationResult(
                        false,
                        run,
                        graph,
                        existingExecs,
                        [],
                        TryComposeCurrentStep(run, graph),
                        [new WorkflowDiagnostic("STEP_ID_MISMATCH", $"期望推进步骤 '{request.ExpectedStepId}'，但当前活跃步骤为 '{run.CurrentStepId}'。", currentStep.Id)]);
                }

                if (currentStep.Kind == WorkflowStepKind.Agent && currentStep.ExitConditions is { Checks.Count: > 0 } exitConds)
                {
                    ComposedWorkflowStepPrompt composedForExit = WorkflowPromptComposer.Compose(
                        run,
                        graph,
                        currentStep,
                        BuildComposeOptions(run, graph, currentStep));
                    WorkflowCheckEvaluationContext exitCheckCtx = BuildSessionLocalCheckContext(
                        run,
                        graph,
                        currentStep,
                        currentExec,
                        existingExecs,
                        composedForExit,
                        request,
                        explicitVerdictHint: request.Verdict);
                    WorkflowCheckResult exitCheckResult = WorkflowGuardEvaluator.EvaluateExitConditions(currentStep, exitCheckCtx);
                    if (!exitCheckResult.Passed)
                    {
                        currentExec.AdvanceRejectionCount++;
                        int currentRejections = currentExec.AdvanceRejectionCount;
                        int maxRejections = exitConds.MaxRejections;

                        if (currentRejections >= maxRejections)
                        {
                            string escalationMsg = $"步骤 '{currentStep.Id}' 退出门禁连续未通过达到上限（{currentRejections}/{maxRejections}），已自动升级人工处理：{exitCheckResult.Summary}";
                            currentExec.Status = WorkflowStepExecutionStatus.Failed;
                            currentExec.Verdict = "escalated";
                            currentExec.NextStepId = WorkflowTargets.Escalate;
                            currentExec.TransitionEdgeKind = "ExitConditionEscalated";
                            currentExec.Error = escalationMsg;
                            currentExec.EndedAtUtc = now;

                            run.Status = WorkflowRunStatus.Escalated;
                            run.CurrentStepId = null;
                            run.CurrentExecutionId = null;
                            run.CurrentStepToken = null;
                            run.ApprovalNonce = null;
                            run.LastError = escalationMsg;
                            run.OutcomeSummary = escalationMsg;
                            run.CompletedAtUtc = now;
                            run.UpdatedAtUtc = now;

                            _repository.UpdateStepExecution(currentExec);
                            _repository.UpdateRun(run);
                            prunedRunIds = PruneTerminalRecordsInTransaction(now);

                            return new SessionLocalWorkflowOperationResult(
                                false,
                                run,
                                graph,
                                _repository.GetStepExecutions(runId),
                                [],
                                CurrentPrompt: null,
                                Diagnostics:
                                [
                                    new WorkflowDiagnostic("EXIT_CONDITION_ESCALATED", escalationMsg, currentStep.Id),
                                    new WorkflowDiagnostic("EXIT_CONDITION_FAILED", exitCheckResult.Summary, currentStep.Id)
                                ]);
                        }

                        currentExec.Error = exitCheckResult.Summary;
                        run.LastError = exitCheckResult.Summary;
                        run.UpdatedAtUtc = now;
                        _repository.UpdateStepExecution(currentExec);
                        _repository.UpdateRun(run);

                        int remaining = Math.Max(0, maxRejections - currentRejections);
                        return new SessionLocalWorkflowOperationResult(
                            false,
                            run,
                            graph,
                            _repository.GetStepExecutions(runId),
                            [],
                            TryComposeCurrentStep(run, graph),
                            Diagnostics:
                            [
                                new WorkflowDiagnostic(
                                    "EXIT_CONDITION_FAILED",
                                    $"步骤 '{currentStep.Id}' 退出门禁未通过（第 {currentRejections}/{maxRejections} 次拒绝，剩余 {remaining} 次机会；当前 StepToken 保持不变，请补齐后重新 advance）：{exitCheckResult.Summary}",
                                    currentStep.Id)
                            ]);
                    }
                }

                WorkflowAdvanceResult adv = _engine.Advance(run, currentExec, graph, new WorkflowAdvanceRequest
                {
                    StepToken = request.StepToken,
                    ExpectedStepId = request.ExpectedStepId,
                    Succeeded = request.Succeeded,
                    BranchName = request.BranchName,
                    Verdict = request.Verdict,
                    Summary = request.Summary,
                    Output = request.Output,
                    ArtifactPath = request.ArtifactPath,
                    Artifacts = request.Artifacts,
                    Fields = request.Fields,
                    SessionId = request.SessionId,
                    AdapterName = request.AdapterName,
                    Model = request.Model,
                    Error = request.Error,
                    NowUtc = now
                });

                if (!adv.Succeeded)
                {
                    return new SessionLocalWorkflowOperationResult(
                        false,
                        run,
                        graph,
                        existingExecs,
                        [],
                        TryComposeCurrentStep(run, graph),
                        adv.Error is not null ? [adv.Error] : [new WorkflowDiagnostic("ADVANCE_FAILED", "推进工作流失败。")]);
                }

                if (adv.CompletedExecution is not null)
                {
                    _repository.UpdateStepExecution(adv.CompletedExecution);
                }

                if (adv.NextExecution is not null)
                {
                    _repository.InsertStepExecution(adv.NextExecution);
                }

                _repository.UpdateRun(run);

                List<WorkflowStepExecutionRecord> autoDriven = AutoDriveDeterministicStepsInTransaction(
                    run,
                    graph,
                    adv.NextExecution,
                    now,
                    explicitVerdictHint: request.Verdict);

                if (run.IsTerminal)
                {
                    prunedRunIds = PruneTerminalRecordsInTransaction(now);
                }

                IReadOnlyList<WorkflowStepExecutionRecord> updatedExecs = _repository.GetStepExecutions(runId);
                return new SessionLocalWorkflowOperationResult(
                    true,
                    run,
                    graph,
                    updatedExecs,
                    autoDriven,
                    TryComposeCurrentStep(run, graph),
                    []);
            });
        }

        CleanupPrunedRunDirectories(prunedRunIds);
        if (result.Succeeded)
        {
            _notifier?.NotifyChanged($"workflow_run_advanced:{runId}");
        }
        else if (result.Run?.Status == WorkflowRunStatus.Escalated)
        {
            _notifier?.NotifyChanged($"workflow_run_escalated:{runId}");
        }

        return result;
    }

    public SessionLocalPendingApproval? GetPendingApproval(string runId)
    {
        ValidateSessionLocalRunId(runId);
        lock (_syncRoot)
        {
            WorkflowRunRecord run = _repository.GetRun(runId)
                ?? throw new KeyNotFoundException($"找不到 session_local 工作流运行 '{runId}'。");

            if (run.Status != WorkflowRunStatus.WaitingApproval
                || string.IsNullOrWhiteSpace(run.CurrentStepId)
                || string.IsNullOrWhiteSpace(run.ApprovalNonce))
            {
                return null;
            }

            CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
            CompiledWorkflowStep step = graph.GetStepRequired(run.CurrentStepId);
            ComposedWorkflowStepPrompt composed = WorkflowPromptComposer.Compose(
                run,
                graph,
                step,
                BuildComposeOptions(run, graph, step));

            return new SessionLocalPendingApproval(
                RunId: run.RunId,
                WorkflowId: run.WorkflowId,
                WorkflowName: run.WorkflowName,
                StepId: step.Id,
                StepTitle: composed.StepTitle,
                Prompt: composed.RenderedPrompt,
                ArtifactPaths: composed.RenderedArtifactPaths,
                StorageDirPath: run.StorageDirPath,
                RequireNoteOnReject: step.RequireNoteOnReject,
                ApprovalNonce: run.ApprovalNonce,
                CreatedAtUtc: run.CreatedAtUtc,
                UpdatedAtUtc: run.UpdatedAtUtc);
        }
    }

    public SessionLocalWorkflowOperationResult ResolveApproval(
        string runId,
        bool approved,
        string approvalNonce,
        string? note = null,
        DateTimeOffset? nowUtc = null)
    {
        ValidateSessionLocalRunId(runId);
        DateTimeOffset now = nowUtc ?? DateTimeOffset.UtcNow;
        List<string> prunedRunIds = [];
        SessionLocalWorkflowOperationResult result;

        lock (_syncRoot)
        {
            result = _repository.ExecuteInTransaction(() =>
            {
                WorkflowRunRecord run = _repository.GetRun(runId)
                    ?? throw new KeyNotFoundException($"找不到 session_local 工作流运行 '{runId}'。");
                CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
                IReadOnlyList<WorkflowStepExecutionRecord> existingExecs = _repository.GetStepExecutions(runId);

                if (run.Status != WorkflowRunStatus.WaitingApproval
                    || string.IsNullOrWhiteSpace(run.CurrentStepId)
                    || string.IsNullOrWhiteSpace(run.CurrentExecutionId)
                    || string.IsNullOrWhiteSpace(run.CurrentStepToken))
                {
                    return new SessionLocalWorkflowOperationResult(
                        false,
                        run,
                        graph,
                        existingExecs,
                        [],
                        TryComposeCurrentStep(run, graph),
                        [new WorkflowDiagnostic("NOT_WAITING_APPROVAL", $"工作流运行 '{runId}' 当前未处于等待审批状态（状态：{run.Status}）。")]);
                }

                CompiledWorkflowStep step = graph.GetStepRequired(run.CurrentStepId);
                if (!approved && step.RequireNoteOnReject && string.IsNullOrWhiteSpace(note))
                {
                    return new SessionLocalWorkflowOperationResult(
                        false,
                        run,
                        graph,
                        existingExecs,
                        [],
                        TryComposeCurrentStep(run, graph),
                        [new WorkflowDiagnostic("APPROVAL_REJECT_NOTE_REQUIRED", $"审批步骤 '{step.Id}' 驳回时必须填写审批意见（note）。", step.Id)]);
                }

                WorkflowStepExecutionRecord currentExec = _repository.GetStepExecution(run.CurrentExecutionId)
                    ?? throw new InvalidOperationException($"找不到当前步骤执行记录 '{run.CurrentExecutionId}'。");

                WorkflowAdvanceResult adv = _engine.Advance(run, currentExec, graph, new WorkflowAdvanceRequest
                {
                    StepToken = run.CurrentStepToken,
                    Approved = approved,
                    ApprovalNonce = approvalNonce,
                    Summary = note,
                    NowUtc = now
                });

                if (!adv.Succeeded)
                {
                    return new SessionLocalWorkflowOperationResult(
                        false,
                        run,
                        graph,
                        existingExecs,
                        [],
                        TryComposeCurrentStep(run, graph),
                        adv.Error is not null ? [adv.Error] : [new WorkflowDiagnostic("APPROVAL_FAILED", "审批推进失败。")]);
                }

                if (adv.CompletedExecution is not null)
                {
                    _repository.UpdateStepExecution(adv.CompletedExecution);
                }

                if (adv.NextExecution is not null)
                {
                    _repository.InsertStepExecution(adv.NextExecution);
                }

                _repository.UpdateRun(run);

                List<WorkflowStepExecutionRecord> autoDriven = AutoDriveDeterministicStepsInTransaction(
                    run,
                    graph,
                    adv.NextExecution,
                    now,
                    explicitVerdictHint: null);

                if (run.IsTerminal)
                {
                    prunedRunIds = PruneTerminalRecordsInTransaction(now);
                }

                IReadOnlyList<WorkflowStepExecutionRecord> updatedExecs = _repository.GetStepExecutions(runId);
                return new SessionLocalWorkflowOperationResult(
                    true,
                    run,
                    graph,
                    updatedExecs,
                    autoDriven,
                    TryComposeCurrentStep(run, graph),
                    []);
            });
        }

        CleanupPrunedRunDirectories(prunedRunIds);
        if (result.Succeeded)
        {
            _notifier?.NotifyChanged($"workflow_run_approval_resolved:{runId}");
        }

        return result;
    }

    public SessionLocalWorkflowOperationResult CancelRun(
        string runId,
        string? reason = null,
        DateTimeOffset? nowUtc = null)
    {
        ValidateSessionLocalRunId(runId);
        DateTimeOffset now = nowUtc ?? DateTimeOffset.UtcNow;
        List<string> prunedRunIds = [];
        SessionLocalWorkflowOperationResult result;

        lock (_syncRoot)
        {
            result = _repository.ExecuteInTransaction(() =>
            {
                WorkflowRunRecord run = _repository.GetRun(runId)
                    ?? throw new KeyNotFoundException($"找不到 session_local 工作流运行 '{runId}'。");
                CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
                IReadOnlyList<WorkflowStepExecutionRecord> existingExecs = _repository.GetStepExecutions(runId);

                if (run.IsTerminal)
                {
                    return new SessionLocalWorkflowOperationResult(
                        false,
                        run,
                        graph,
                        existingExecs,
                        [],
                        null,
                        [new WorkflowDiagnostic("RUN_ALREADY_TERMINAL", $"工作流运行 '{runId}' 已终结（状态：{run.Status}），无需取消。")]);
                }

                WorkflowStepExecutionRecord? currentExec = string.IsNullOrWhiteSpace(run.CurrentExecutionId)
                    ? null
                    : _repository.GetStepExecution(run.CurrentExecutionId);

                string cancelReason = string.IsNullOrWhiteSpace(reason) ? "会话主动取消工作流运行。" : reason.Trim();
                _engine.Cancel(run, currentExec, cancelReason, now);
                if (currentExec is not null)
                {
                    _repository.UpdateStepExecution(currentExec);
                }

                _repository.UpdateRun(run);
                prunedRunIds = PruneTerminalRecordsInTransaction(now);

                IReadOnlyList<WorkflowStepExecutionRecord> updatedExecs = _repository.GetStepExecutions(runId);
                return new SessionLocalWorkflowOperationResult(
                    true,
                    run,
                    graph,
                    updatedExecs,
                    [],
                    null,
                    []);
            });
        }

        CleanupPrunedRunDirectories(prunedRunIds);
        if (result.Succeeded)
        {
            _notifier?.NotifyChanged($"workflow_run_cancelled:{runId}");
        }

        return result;
    }

    public IReadOnlyList<string> PruneExpiredRuns(DateTimeOffset? nowUtc = null)
    {
        DateTimeOffset now = nowUtc ?? DateTimeOffset.UtcNow;
        List<string> prunedRunIds;
        lock (_syncRoot)
        {
            prunedRunIds = _repository.ExecuteInTransaction(() => PruneTerminalRecordsInTransaction(now));
        }

        CleanupPrunedRunDirectories(prunedRunIds);
        return prunedRunIds;
    }

    private List<WorkflowStepExecutionRecord> AutoDriveDeterministicStepsInTransaction(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        WorkflowStepExecutionRecord? currentExec,
        DateTimeOffset now,
        string? explicitVerdictHint)
    {
        List<WorkflowStepExecutionRecord> driven = [];
        int guard = 0;
        int maxGuard = Math.Max(graph.MaxTotalSteps + 5, 16);

        while (!run.IsTerminal && currentExec is not null && !string.IsNullOrWhiteSpace(run.CurrentStepId) && guard++ < maxGuard)
        {
            CompiledWorkflowStep step = graph.GetStepRequired(run.CurrentStepId);

            if (step.Kind is WorkflowStepKind.Agent or WorkflowStepKind.Approval
                && !string.IsNullOrWhiteSpace(step.When)
                && !WorkflowGuardEvaluator.EvaluateWhenCondition(run, graph, step))
            {
                WorkflowAdvanceResult skipAdv = _engine.SkipCurrentStep(
                    run,
                    currentExec,
                    graph,
                    reason: $"条件 when ({step.When}) 为 false，自动跳过步骤 '{step.Id}'。",
                    nowUtc: now);
                if (!skipAdv.Succeeded)
                {
                    _logger?.LogWarning("自动跳过步骤 {StepId} 失败：{Error}", step.Id, skipAdv.Error?.Message);
                    break;
                }

                if (skipAdv.CompletedExecution is not null)
                {
                    _repository.UpdateStepExecution(skipAdv.CompletedExecution);
                    driven.Add(skipAdv.CompletedExecution);
                }

                if (skipAdv.NextExecution is not null)
                {
                    _repository.InsertStepExecution(skipAdv.NextExecution);
                }

                _repository.UpdateRun(run);
                currentExec = skipAdv.NextExecution;
                continue;
            }

            if (step.Kind == WorkflowStepKind.Verify && step.VerifyMode == WorkflowVerifyMode.Check)
            {
                IReadOnlyList<WorkflowStepExecutionRecord> currentExecs = _repository.GetStepExecutions(run.RunId);
                WorkflowCheckEvaluationContext checkCtx = BuildSessionLocalCheckContext(
                    run,
                    graph,
                    step,
                    currentExec,
                    currentExecs,
                    composedForExit: null,
                    advanceRequest: null,
                    explicitVerdictHint: explicitVerdictHint);
                explicitVerdictHint = null;

                WorkflowCheckResult checkResult = WorkflowGuardEvaluator.EvaluateCheckStep(step, checkCtx);
                WorkflowAdvanceResult adv = _engine.Advance(run, currentExec, graph, new WorkflowAdvanceRequest
                {
                    StepToken = run.CurrentStepToken!,
                    Succeeded = checkResult.Passed,
                    Verdict = checkResult.Verdict,
                    Summary = checkResult.Summary,
                    ArtifactPath = checkResult.ResolvedArtifactPath,
                    Error = checkResult.Passed ? null : checkResult.Summary,
                    NowUtc = now
                });

                if (!adv.Succeeded)
                {
                    _logger?.LogWarning("自动推进 verify(check) 步骤 {StepId} 失败：{Error}", step.Id, adv.Error?.Message);
                    break;
                }

                if (adv.CompletedExecution is not null)
                {
                    _repository.UpdateStepExecution(adv.CompletedExecution);
                    driven.Add(adv.CompletedExecution);
                }

                if (adv.NextExecution is not null)
                {
                    _repository.InsertStepExecution(adv.NextExecution);
                }

                _repository.UpdateRun(run);
                currentExec = adv.NextExecution;
                continue;
            }

            if (step.Kind == WorkflowStepKind.Deliver
                && step.DeliverMode is WorkflowDeliverMode.Complete or WorkflowDeliverMode.Auto)
            {
                ComposedWorkflowStepPrompt composed = WorkflowPromptComposer.Compose(
                run,
                graph,
                step,
                BuildComposeOptions(run, graph, step));
                string summary = !string.IsNullOrWhiteSpace(composed.RenderedSummary)
                    ? composed.RenderedSummary
                    : $"工作流 '{graph.WorkflowId}' 已完成交付。";

                WorkflowAdvanceResult adv = _engine.Advance(run, currentExec, graph, new WorkflowAdvanceRequest
                {
                    StepToken = run.CurrentStepToken!,
                    Succeeded = true,
                    Summary = summary,
                    NowUtc = now
                });

                if (!adv.Succeeded)
                {
                    _logger?.LogWarning("自动推进 deliver 步骤 {StepId} 失败：{Error}", step.Id, adv.Error?.Message);
                    break;
                }

                if (adv.CompletedExecution is not null)
                {
                    _repository.UpdateStepExecution(adv.CompletedExecution);
                    driven.Add(adv.CompletedExecution);
                }

                if (adv.NextExecution is not null)
                {
                    _repository.InsertStepExecution(adv.NextExecution);
                }

                _repository.UpdateRun(run);
                currentExec = adv.NextExecution;
                continue;
            }

            break;
        }

        return driven;
    }

    private List<string> PruneTerminalRecordsInTransaction(DateTimeOffset nowUtc)
    {
        IReadOnlyList<string> pruned = _repository.PruneTerminalRuns(
            WorkflowCarrierKind.SessionLocal,
            MaxRetainedTerminalRuns,
            TerminalRunRetention,
            nowUtc);
        return pruned.Count == 0 ? [] : [.. pruned];
    }

    private void CleanupPrunedRunDirectories(IReadOnlyList<string> prunedRunIds)
    {
        if (prunedRunIds.Count == 0)
        {
            return;
        }

        foreach (string runId in prunedRunIds)
        {
            try
            {
                if (!WorkflowLibraryStore.TryResolveSandboxedPath(RunsRootDirectory, runId, out string? runDir, out _)
                    || runDir is null)
                {
                    continue;
                }

                if (Directory.Exists(runDir))
                {
                    Directory.Delete(runDir, recursive: true);
                }
            }
            catch (Exception ex)
            {
                _logger?.LogWarning(ex, "清理已过期工作流运行产物目录失败：{RunId}", runId);
            }
        }
    }

    private ComposedWorkflowStepPrompt? TryComposeCurrentStep(WorkflowRunRecord run, CompiledWorkflowGraph graph)
    {
        if (run.IsTerminal || string.IsNullOrWhiteSpace(run.CurrentStepId))
        {
            return null;
        }

        CompiledWorkflowStep? step = graph.FindStep(run.CurrentStepId);
        return step is null
            ? null
            : WorkflowPromptComposer.Compose(run, graph, step, BuildComposeOptions(run, graph, step));
    }

    private WorkflowPromptComposeOptions BuildComposeOptions(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step)
    {
        (string? stepAdapter, _) = WorkflowPromptComposer.RenderStepRouting(run, graph, step);
        string? effectiveAdapter = !string.IsNullOrWhiteSpace(stepAdapter) ? stepAdapter : run.AdapterName;
        HarnessPromptProfile profile = ResolvePromptProfile(effectiveAdapter);
        return new WorkflowPromptComposeOptions
        {
            AuditSubagentGuidance = !string.IsNullOrWhiteSpace(profile.AuditSubagentGuidance)
                ? profile.AuditSubagentGuidance
                : WorkflowPromptComposeOptions.DefaultAuditSubagentGuidance,
            SubagentGuidance = profile.SubagentGuidance ?? string.Empty
        };
    }

    private HarnessPromptProfile ResolvePromptProfile(string? adapterName)
    {
        if (!string.IsNullOrWhiteSpace(adapterName))
        {
            string trimmed = adapterName.Trim();
            if (_adapterRegistry is not null
                && _adapterRegistry.TryResolve(trimmed, out IHarnessAdapter? adapter)
                && adapter is not null)
            {
                return adapter.Capabilities.PromptProfile ?? HarnessPromptProfile.Generic;
            }

            if (string.Equals(trimmed, AdapterConsts.ADAPTER_ANTIGRAVITY, StringComparison.OrdinalIgnoreCase))
            {
                return HarnessPromptProfile.Antigravity;
            }

            if (string.Equals(trimmed, AdapterConsts.ADAPTER_PASEO, StringComparison.OrdinalIgnoreCase))
            {
                return HarnessPromptProfile.Paseo;
            }

            if (string.Equals(trimmed, AdapterConsts.ADAPTER_CLAUDE_CODE, StringComparison.OrdinalIgnoreCase))
            {
                return HarnessPromptProfile.ClaudeCode;
            }

            if (string.Equals(trimmed, AdapterConsts.ADAPTER_CODEX, StringComparison.OrdinalIgnoreCase))
            {
                return HarnessPromptProfile.Codex;
            }
        }

        return HarnessPromptProfile.Generic;
    }

    private WorkflowCheckEvaluationContext BuildSessionLocalCheckContext(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        WorkflowStepExecutionRecord currentExec,
        IReadOnlyList<WorkflowStepExecutionRecord> executions,
        ComposedWorkflowStepPrompt? composedForExit,
        SessionLocalWorkflowAdvanceRequest? advanceRequest,
        string? explicitVerdictHint)
    {
        WorkflowTemplateContext tplCtx = composedForExit?.TemplateContext
            ?? WorkflowPromptComposer.BuildTemplateContext(run, graph, step, BuildComposeOptions(run, graph, step));

        WorkflowStepExecutionRecord? latestCompleted = null;
        HashSet<string> previousAuditorIds = new(StringComparer.OrdinalIgnoreCase);
        Dictionary<string, string?> stepSessionIds = new(StringComparer.Ordinal);
        foreach (WorkflowStepExecutionRecord ex in executions)
        {
            if (ex.Status != WorkflowStepExecutionStatus.Completed
                || string.Equals(ex.ExecutionId, currentExec.ExecutionId, StringComparison.Ordinal))
            {
                continue;
            }

            latestCompleted = ex;
            if (!string.IsNullOrWhiteSpace(ex.SessionId))
            {
                stepSessionIds[ex.StepId] = ex.SessionId;
            }

            string? prevAuditor = ExtractAuditorIdFromFields(ex.Output?.Fields);
            if (!string.IsNullOrWhiteSpace(prevAuditor))
            {
                previousAuditorIds.Add(prevAuditor);
            }
        }

        IReadOnlyList<string> requiredOutputs;
        if (composedForExit is not null)
        {
            requiredOutputs = composedForExit.RenderedOutputs
                .Where(o => o.Required)
                .Select(o => o.Path)
                .ToList();
        }
        else if (latestCompleted is not null && graph.FindStep(latestCompleted.StepId) is { Outputs.Count: > 0 } prevStep)
        {
            WorkflowTemplateContext prevCtx = WorkflowPromptComposer.BuildTemplateContext(run, graph, prevStep, BuildComposeOptions(run, graph, prevStep));
            requiredOutputs = prevStep.Outputs
                .Where(o => o.Required)
                .Select(o => WorkflowTemplateRenderer.Render(o.Path, prevCtx))
                .ToList();
        }
        else
        {
            requiredOutputs = [];
        }

        bool isExitMode = advanceRequest is not null;
        IReadOnlyDictionary<string, string>? fields = isExitMode
            ? advanceRequest!.Fields
            : latestCompleted?.Output?.Fields;
        string? outputText = isExitMode
            ? (advanceRequest!.Output ?? advanceRequest.Summary)
            : (latestCompleted?.Output?.Output ?? latestCompleted?.Output?.Summary);
        string? defaultArtifactPath = isExitMode
            ? (advanceRequest!.ArtifactPath ?? composedForExit?.RenderedOutputs.FirstOrDefault()?.Path)
            : latestCompleted?.Output?.ArtifactPath;
        string? explicitVerdict = explicitVerdictHint ?? (isExitMode ? advanceRequest!.Verdict : latestCompleted?.Verdict);
        string? auditorId = ExtractAuditorIdFromFields(fields);

        return new WorkflowCheckEvaluationContext
        {
            TemplateContext = tplCtx,
            CarrierKind = WorkflowCarrierKind.SessionLocal,
            StorageDirPath = run.StorageDirPath,
            HasActiveWorkspace = false,
            ExplicitVerdict = explicitVerdict,
            RequiredOutputPaths = requiredOutputs,
            StepFields = fields,
            StepOutputText = outputText,
            DefaultArtifactPath = defaultArtifactPath,
            CurrentSessionId = (isExitMode ? advanceRequest!.SessionId : null) ?? currentExec.SessionId ?? run.SessionId,
            ImplementationSessionId = run.SessionId,
            StepSessionIds = stepSessionIds,
            ReviewerAuditorId = auditorId,
            PreviousAuditorIds = previousAuditorIds
        };
    }

    private static string? ExtractAuditorIdFromFields(IReadOnlyDictionary<string, string>? fields)
    {
        if (fields is null)
        {
            return null;
        }

        foreach ((string k, string v) in fields)
        {
            if ((string.Equals(k, "auditorId", StringComparison.OrdinalIgnoreCase)
                 || string.Equals(k, "auditor_id", StringComparison.OrdinalIgnoreCase))
                && !string.IsNullOrWhiteSpace(v))
            {
                return v.Trim();
            }
        }

        return null;
    }

    private static SessionLocalWorkflowOperationResult FailureResult(IReadOnlyList<WorkflowDiagnostic> diagnostics)
    {
        return new SessionLocalWorkflowOperationResult(false, null, null, [], [], null, diagnostics);
    }

    public static void ValidateSessionLocalRunId(string runId)
    {
        if (string.IsNullOrWhiteSpace(runId)
            || !runId.StartsWith(SessionLocalRunIdPrefix, StringComparison.Ordinal)
            || runId.Contains("..", StringComparison.Ordinal)
            || runId.Contains('/', StringComparison.Ordinal)
            || runId.Contains('\\', StringComparison.Ordinal))
        {
            throw new ArgumentException($"无效的 session_local 运行 ID '{runId}'（须以 '{SessionLocalRunIdPrefix}' 开头且不含路径字符）。", nameof(runId));
        }
    }
}
