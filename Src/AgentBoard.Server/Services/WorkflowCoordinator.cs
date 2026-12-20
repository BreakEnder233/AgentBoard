using System.Collections.Concurrent;
using System.Globalization;
using System.Text;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Services;

public sealed record WorkflowTaskOperationResult(
    bool Succeeded,
    WorkflowRunRecord? Run,
    CompiledWorkflowGraph? Graph,
    IReadOnlyList<WorkflowStepExecutionRecord> Executions,
    ComposedWorkflowStepPrompt? CurrentPrompt,
    IReadOnlyList<WorkflowDiagnostic> Diagnostics,
    bool BouncedToQueuedForInPlace = false);

public sealed record WorkflowTaskRunSnapshot(
    WorkflowRunRecord Run,
    CompiledWorkflowGraph Graph,
    IReadOnlyList<WorkflowStepExecutionRecord> Executions,
    ComposedWorkflowStepPrompt? CurrentPrompt);

public sealed record WorkflowPendingApprovalSnapshot(
    string RunId,
    long TaskId,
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
/// task_bound 工作流运行时协调器：
/// - 共享仓库 agent-board.db 与 ISqliteTransactionScope，所有 Tasks + WorkflowRuns 跨表更新严格经由
///   TaskBoardService.ExecuteWorkflowTaskTransaction（锁序 _mutationLock → _syncRoot）；
/// - 实现懒隔离与 InPlaceBackup 零死锁（EnsureTaskWorkspaceForStepAsync 复用不重调 IsolateAsync、
///   read_only → isolated 占锁单事务退回 Queued 释槽、非 InPlace 自动升级 fresh、deliver(complete) 非回滚释锁）；
/// - 托管验证队列（verify.mode=test_queue）、命令验证双采指纹（verify.mode=command）与确定性检查（verify.mode=check）；
/// - 实现 IWorkflowMergeObserver 接管活跃工作流的串行合并单控权；
/// - 路由多 Adapter 步骤并同步维护无锁 WorkflowRuntimeStateProbe 与 WorkflowWaitHub。
/// </summary>
public sealed class WorkflowCoordinator : IWorkflowMergeObserver, IDisposable
{
    public const string TaskBoundRunIdPrefix = "wft_";

    private readonly TaskBoardService _boardService;
    private readonly IWorkflowRunRepository _workflowRepository;
    private readonly WorkflowRuntimeEngine _engine = new();
    private readonly IVcsWorkspaceProvider _vcsProvider;
    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly AdapterPromptProfileResolver _promptProfileResolver;
    private readonly TaskDeliveryGateService _deliveryGateService;
    private readonly TestExecutionQueueService? _testQueueService;
    private readonly TaskGovernanceService? _governanceService;
    private readonly TaskStorageService? _storageService;
    private readonly TagService? _tagService;
    private readonly MergeWaitHub? _mergeWaitHub;
    private readonly TaskLedgerService? _taskLedgerService;
    private readonly RepoKnowledgeService? _knowledgeService;
    private readonly IProcessRunner _processRunner;
    private readonly string _globalWorkflowsRoot;
    private readonly ILogger<WorkflowCoordinator> _logger;
    private readonly ConcurrentDictionary<string, byte> _attachedTestWatchers = new(StringComparer.OrdinalIgnoreCase);
    private readonly ConcurrentDictionary<string, SemaphoreSlim> _runAdvanceGates = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, SessionUsageWatermark> _sessionUsageWatermarks = new(StringComparer.Ordinal);
    private static readonly TimeSpan StepUsageQueryTimeout = TimeSpan.FromSeconds(3);

    private sealed record SessionUsageWatermark(
        long InputTokens,
        long OutputTokens,
        long CachedTokens,
        decimal EstimatedCostUsd);

    private TaskExecutionCoordinator? _taskCoordinator;

    public WorkflowCoordinator(
        TaskBoardService boardService,
        IWorkflowRunRepository workflowRepository,
        IVcsWorkspaceProvider vcsProvider,
        HarnessAdapterRegistry adapterRegistry,
        AdapterPromptProfileResolver promptProfileResolver,
        TaskDeliveryGateService deliveryGateService,
        WorkflowWaitHub waitHub,
        IProcessRunner processRunner,
        string globalWorkflowsRoot,
        ILogger<WorkflowCoordinator> logger,
        TestExecutionQueueService? testQueueService = null,
        TaskGovernanceService? governanceService = null,
        TaskStorageService? storageService = null,
        TagService? tagService = null,
        MergeWaitHub? mergeWaitHub = null,
        TaskLedgerService? taskLedgerService = null,
        RepoKnowledgeService? knowledgeService = null)
    {
        _boardService = boardService ?? throw new ArgumentNullException(nameof(boardService));
        _workflowRepository = workflowRepository ?? throw new ArgumentNullException(nameof(workflowRepository));
        _vcsProvider = vcsProvider ?? throw new ArgumentNullException(nameof(vcsProvider));
        _adapterRegistry = adapterRegistry ?? throw new ArgumentNullException(nameof(adapterRegistry));
        _promptProfileResolver = promptProfileResolver ?? throw new ArgumentNullException(nameof(promptProfileResolver));
        _deliveryGateService = deliveryGateService ?? throw new ArgumentNullException(nameof(deliveryGateService));
        WaitHub = waitHub ?? throw new ArgumentNullException(nameof(waitHub));
        _processRunner = processRunner ?? throw new ArgumentNullException(nameof(processRunner));
        _globalWorkflowsRoot = globalWorkflowsRoot ?? throw new ArgumentNullException(nameof(globalWorkflowsRoot));
        _logger = logger ?? throw new ArgumentNullException(nameof(logger));
        _testQueueService = testQueueService;
        _governanceService = governanceService;
        _storageService = storageService;
        _tagService = tagService;
        _mergeWaitHub = mergeWaitHub;
        _taskLedgerService = taskLedgerService;
        _knowledgeService = knowledgeService;

        StateProbe = new WorkflowRuntimeStateProbe(_workflowRepository, CreateLibraryStore);
        _boardService.AttachWorkflowRuntimeStateProbe(StateProbe);
        _testQueueService?.SetWorkflowTestCancelHandler(HandleManagedTestCancelled);
    }

    public WorkflowRuntimeStateProbe StateProbe { get; }
    public WorkflowWaitHub WaitHub { get; }
    public IWorkflowRunRepository RunRepository => _workflowRepository;

    public void AttachTaskCoordinator(TaskExecutionCoordinator taskCoordinator)
    {
        _taskCoordinator = taskCoordinator ?? throw new ArgumentNullException(nameof(taskCoordinator));
    }

    public WorkflowLibraryStore CreateLibraryStore()
    {
        return new WorkflowLibraryStore(_globalWorkflowsRoot, _boardService.Config.RepositoryRoot);
    }

    public WorkflowSkillStore CreateSkillStore(string? userProfileRoot = null)
    {
        string derivedGlobalSkillsRoot = Path.Combine(
            Path.GetDirectoryName(_globalWorkflowsRoot) ?? _globalWorkflowsRoot,
            "skills");
        return new WorkflowSkillStore(derivedGlobalSkillsRoot, _boardService.Config.RepositoryRoot, userProfileRoot);
    }

    public WorkflowSimulatedRouting ResolveSimulatedRouting(
        CompiledWorkflowStep step,
        string? renderedAdapter,
        string? renderedModel)
    {
        string defaultAdapter = _boardService.Config.DefaultAdapter;
        string defaultModel = _boardService.Config.DefaultModel;
        string? trimmedAdapter = string.IsNullOrWhiteSpace(renderedAdapter) ? null : renderedAdapter.Trim();
        string? trimmedModel = string.IsNullOrWhiteSpace(renderedModel) ? null : renderedModel.Trim();

        if (trimmedAdapter is null && trimmedModel is null)
        {
            return new WorkflowSimulatedRouting(step.Id, step.Kind, defaultAdapter, defaultModel, [.. step.SkillRefs]);
        }

        (string resolvedAdapter, string resolvedModel) = _boardService.Config.UserModelTiers.ResolveAdapterAndModel(
            requestedAdapter: trimmedAdapter,
            requestedModel: trimmedModel,
            inheritedTagModel: null,
            defaultAdapter: defaultAdapter,
            defaultModel: defaultModel,
            unconfiguredTierFallback: ResolveAdapterTierFallback);

        string? note = trimmedModel is not null && !string.Equals(trimmedModel, resolvedModel, StringComparison.OrdinalIgnoreCase)
            ? $"model '{trimmedModel}' -> '{resolvedModel}'"
            : null;
        return new WorkflowSimulatedRouting(step.Id, step.Kind, resolvedAdapter, resolvedModel, [.. step.SkillRefs], note);
    }

    public IReadOnlyList<WorkflowDiagnostic> BuildSimulationGovernancePrecheck(
        CompiledWorkflowGraph graph,
        IReadOnlyDictionary<string, string>? inputs)
    {
        ArgumentNullException.ThrowIfNull(graph);
        TaskItem syntheticTask = new()
        {
            Id = 0,
            Title = "simulation",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = graph.WorkflowId,
            WorkflowInputs = inputs is not null
                ? new Dictionary<string, string>(inputs, StringComparer.Ordinal)
                : new Dictionary<string, string>(StringComparer.Ordinal),
            AdapterName = _boardService.Config.DefaultAdapter,
            Model = _boardService.Config.DefaultModel,
            AutoMerge = true
        };
        TaskDetailSnapshot syntheticDetail = new()
        {
            Task = syntheticTask,
            Prerequisites = [],
            Dependents = [],
            Events = []
        };

        List<WorkflowDiagnostic> precheck = [.. _deliveryGateService.ValidateWorkflowGovernanceCompatibility(syntheticDetail, graph)];

        // Check that any static/rendered check_preset exists in main-repo trusted config
        Dictionary<string, string> rootInputs = WorkflowPromptComposer.ResolveRootInputs(graph, inputs);
        foreach (CompiledWorkflowStep step in graph.Steps.Where(s => s.Kind == WorkflowStepKind.Verify && s.VerifyMode == WorkflowVerifyMode.CheckPreset))
        {
            WorkflowTemplateContext stepCtx = WorkflowPromptComposer.BuildInputsOnlyContextForStep(graph, step, rootInputs);
            string? presetName = string.IsNullOrWhiteSpace(step.CheckPreset)
                ? null
                : (WorkflowTemplateRenderer.ContainsTemplateToken(step.CheckPreset)
                    ? WorkflowTemplateRenderer.Render(step.CheckPreset, stepCtx).Trim()
                    : step.CheckPreset.Trim());

            if (string.IsNullOrWhiteSpace(presetName)
                || !_boardService.Config.CheckPresets.ContainsKey(presetName))
            {
                precheck.Add(new WorkflowDiagnostic(
                    "CHECK_PRESET_NOT_FOUND",
                    $"步骤 '{step.Id}' 引用的 check_preset '{presetName ?? "(empty)"}' 未在主仓受信任配置 .agentboard.json 的 checkPresets 中定义。",
                    step.Id));
            }
        }

        return precheck;
    }

    /// <summary>
    /// 解析工作流工单下一步需要的目标 Adapter（供 TaskExecutionCoordinator.CanDispatchTask 检查可用性）。
    /// 当下一步为服务端步骤（verify / deliver / approval）时 requiresAdapter=false。
    /// </summary>
    public string? ResolveNextStepAdapter(TaskItem task, out bool requiresAdapter)
    {
        ArgumentNullException.ThrowIfNull(task);

        WorkflowRuntimeStateProbe.TaskWorkflowProbeSnapshot? snapshot = StateProbe.GetSnapshot(task.Id);
        if (snapshot is not null)
        {
            if (snapshot.CurrentStepKind is WorkflowStepKind.Agent or WorkflowStepKind.Decision)
            {
                requiresAdapter = true;
                (string? stepAdapter, string? stepModel) = ResolveSnapshotStepRouting(snapshot);
                return ResolveStepAdapterAndModel(task, stepAdapter, stepModel).AdapterName;
            }

            requiresAdapter = false;
            return null;
        }

        if (string.IsNullOrWhiteSpace(task.WorkflowId))
        {
            requiresAdapter = false;
            return null;
        }

        try
        {
            WorkflowCompileResult compiled = CreateLibraryStore().LoadAndCompile(task.WorkflowId.Trim());
            if (!compiled.Succeeded || compiled.Graph is null)
            {
                // 让派发阶段显式报告编译诊断错误，避免工单静默卡死在 Queued。
                requiresAdapter = false;
                return null;
            }

            CompiledWorkflowStep? entry = WorkflowRuntimeStateProbe.ResolveEffectiveEntryStep(compiled.Graph, task.WorkflowInputs);
            if (entry is not null && entry.Kind is WorkflowStepKind.Agent or WorkflowStepKind.Decision)
            {
                requiresAdapter = true;
                (string? entryAdapter, string? entryModel) =
                    WorkflowPromptComposer.RenderStepRoutingFromInputs(compiled.Graph, entry, task.WorkflowInputs);
                return ResolveStepAdapterAndModel(task, entryAdapter, entryModel).AdapterName;
            }

            requiresAdapter = false;
            return null;
        }
        catch
        {
            requiresAdapter = false;
            return null;
        }
    }

    private (string? Adapter, string? Model) ResolveSnapshotStepRouting(
        WorkflowRuntimeStateProbe.TaskWorkflowProbeSnapshot snapshot)
    {
        if (!WorkflowTemplateRenderer.ContainsTemplateToken(snapshot.CurrentStepAdapter)
            && !WorkflowTemplateRenderer.ContainsTemplateToken(snapshot.CurrentStepModel))
        {
            return (snapshot.CurrentStepAdapter, snapshot.CurrentStepModel);
        }

        try
        {
            WorkflowRunRecord? activeRun = _workflowRepository.GetRun(snapshot.RunId);
            if (activeRun is not null && !string.IsNullOrWhiteSpace(snapshot.CurrentStepId))
            {
                CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(activeRun);
                CompiledWorkflowStep? step = graph.FindStep(snapshot.CurrentStepId);
                if (step is not null)
                {
                    return WorkflowPromptComposer.RenderStepRouting(activeRun, graph, step);
                }
            }
        }
        catch
        {
            // 模板解析失败时退回原值，避免阻塞调度探测。
        }

        return (snapshot.CurrentStepAdapter, snapshot.CurrentStepModel);
    }

    public bool HasActiveWorkflowRun(long taskId)
    {
        return _workflowRepository.GetActiveRunByTaskId(taskId) is not null;
    }

    public IReadOnlyList<WorkflowRunRecord> ListRuns(
        WorkflowRunStatus? status = null,
        bool activeOnly = false,
        int limit = 100,
        int offset = 0)
    {
        return _workflowRepository.ListRuns(
            carrierKind: WorkflowCarrierKind.TaskBound,
            status: status,
            activeOnly: activeOnly,
            limit: limit,
            offset: offset);
    }

    public WorkflowTaskRunSnapshot? GetRunSnapshot(string runId)
    {
        WorkflowRunRecord? run = _workflowRepository.GetRun(runId);
        if (run is null)
        {
            return null;
        }

        CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
        IReadOnlyList<WorkflowStepExecutionRecord> executions = _workflowRepository.GetStepExecutions(runId);
        TaskItem? task = run.TaskId.HasValue ? _boardService.GetTaskDetail(run.TaskId.Value)?.Task : null;
        ComposedWorkflowStepPrompt? prompt = TryComposeCurrentStep(run, graph, task);
        return new WorkflowTaskRunSnapshot(run, graph, executions, prompt);
    }

    public WorkflowPendingApprovalSnapshot? GetPendingApproval(string runId)
    {
        WorkflowRunRecord? run = _workflowRepository.GetRun(runId);
        if (run is null
            || run.Status != WorkflowRunStatus.WaitingApproval
            || !run.TaskId.HasValue
            || string.IsNullOrWhiteSpace(run.CurrentStepId)
            || string.IsNullOrWhiteSpace(run.ApprovalNonce))
        {
            return null;
        }

        CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
        CompiledWorkflowStep step = graph.GetStepRequired(run.CurrentStepId);
        TaskItem? task = _boardService.GetTaskDetail(run.TaskId.Value)?.Task;
        ComposedWorkflowStepPrompt composed = ComposeStepPrompt(run, graph, step, task);

        return new WorkflowPendingApprovalSnapshot(
            RunId: run.RunId,
            TaskId: run.TaskId.Value,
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

    public async Task<WorkflowTaskOperationResult> DispatchClaimedWorkflowTaskAsync(
        TaskItem claimedTask,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(claimedTask);

        StateProbe.EnterServerSideTransition(claimedTask.Id);
        try
        {
            TaskDetailSnapshot detail = _boardService.GetTaskDetail(claimedTask.Id)
                ?? throw new KeyNotFoundException($"找不到工单 #{claimedTask.Id}。");

            WorkflowRunRecord? activeRun = !string.IsNullOrWhiteSpace(detail.Task.WorkflowRunId)
                ? _workflowRepository.GetRun(detail.Task.WorkflowRunId)
                : _workflowRepository.GetActiveRunByTaskId(detail.Task.Id);

            if (activeRun is null || activeRun.IsTerminal)
            {
                string? workflowRef = detail.Task.WorkflowId?.Trim();
                if (string.IsNullOrWhiteSpace(workflowRef))
                {
                    string err = $"工单 #{detail.Task.Id} 为 Workflow 模式但未配置 WorkflowId。";
                    _boardService.MarkBlockedOrFailed(detail.Task.Id, err, isBlockedReport: false);
                    return FailureResult([new WorkflowDiagnostic("WORKFLOW_ID_MISSING", err)]);
                }

                WorkflowCompileResult compileResult = CreateLibraryStore().LoadAndCompile(workflowRef);
                if (!compileResult.Succeeded || compileResult.Graph is null)
                {
                    string err = $"工作流 '{workflowRef}' 编译校验失败：{FormatDiagnostics(compileResult.Diagnostics)}";
                    _boardService.MarkBlockedOrFailed(detail.Task.Id, err, isBlockedReport: false);
                    return FailureResult(compileResult.Diagnostics);
                }

                CompiledWorkflowGraph graph = compileResult.Graph;
                IReadOnlyList<WorkflowDiagnostic> govDiagnostics =
                    _deliveryGateService.ValidateWorkflowGovernanceCompatibility(detail, graph);
                if (govDiagnostics.Any(d => !d.IsWarning))
                {
                    string err = $"工作流 '{graph.WorkflowId}' 未通过启动前治理策略兼容性预检：{FormatDiagnostics(govDiagnostics)}";
                    _boardService.MarkBlockedOrFailed(detail.Task.Id, err, isBlockedReport: true);
                    return FailureResult(govDiagnostics);
                }

                string storageDir = _storageService?.GetTaskStorageDir(detail.Task.Id, createIfMissing: true)
                    ?? _boardService.Config.ResolveTaskStoragePath(detail.Task.Id);
                Directory.CreateDirectory(storageDir);

                Dictionary<string, string> startInputs = detail.Task.WorkflowInputs is { Count: > 0 }
                    ? new Dictionary<string, string>(detail.Task.WorkflowInputs, StringComparer.Ordinal)
                    : new Dictionary<string, string>(StringComparer.Ordinal);
                if (graph.Inputs.ContainsKey("verifyPreset")
                    && !startInputs.ContainsKey("verifyPreset")
                    && !string.IsNullOrWhiteSpace(detail.Task.VerifyPreset))
                {
                    startInputs["verifyPreset"] = detail.Task.VerifyPreset.Trim();
                }

                WorkflowStartResult startResult = _engine.StartRun(graph, new WorkflowStartOptions
                {
                    CarrierKind = WorkflowCarrierKind.TaskBound,
                    TaskId = detail.Task.Id,
                    RepoId = _boardService.Config.RepositoryId,
                    StorageDirPath = storageDir,
                    Inputs = startInputs,
                    AdapterName = detail.Task.AdapterName,
                    Model = detail.Task.Model,
                    NowUtc = DateTimeOffset.UtcNow
                });

                if (!startResult.Succeeded || startResult.Run is null || startResult.InitialExecution is null)
                {
                    string err = $"启动工作流 '{graph.WorkflowId}' 失败：{FormatDiagnostics(startResult.Diagnostics)}";
                    _boardService.MarkBlockedOrFailed(detail.Task.Id, err, isBlockedReport: false);
                    return FailureResult(startResult.Diagnostics);
                }

                WorkflowRunRecord newRun = startResult.Run;
                WorkflowStepExecutionRecord initialExec = startResult.InitialExecution;

                _boardService.ExecuteWorkflowTaskTransaction(repo =>
                {
                    TaskItem task = repo.GetTask(detail.Task.Id)
                        ?? throw new KeyNotFoundException($"找不到工单 #{detail.Task.Id}。");
                    _workflowRepository.InsertRun(newRun);
                    _workflowRepository.InsertStepExecution(initialExec);
                    task.WorkflowRunId = newRun.RunId;
                    task.UpdatedAtUtc = newRun.CreatedAtUtc;
                    repo.UpdateTask(task);
                    repo.AppendEvent(
                        task.Id,
                        Enum_EventKind.SystemNotice,
                        $"已启动工作流运行 {newRun.RunId}（{newRun.WorkflowId}，入口步骤：{newRun.CurrentStepId}）。",
                        $"RunId={newRun.RunId}; WorkflowId={newRun.WorkflowId}");
                }, $"workflow_run_started:{detail.Task.Id}");

                StateProbe.UpdateFromRun(detail.Task.Id, newRun, graph);
                activeRun = newRun;
            }
            else
            {
                StateProbe.UpdateFromRun(detail.Task.Id, activeRun);
            }

            return await DriveCurrentStepAsync(detail.Task.Id, activeRun.RunId, cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            StateProbe.ExitServerSideTransition(claimedTask.Id);
        }
    }

    public async Task<WorkflowTaskOperationResult> AdvanceFromAgentAsync(
        string runId,
        WorkflowAdvanceRequest request,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(request);
        SemaphoreSlim advanceGate = _runAdvanceGates.GetOrAdd(runId, static _ => new SemaphoreSlim(1, 1));
        await advanceGate.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            return await AdvanceFromAgentCoreAsync(runId, request, cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            advanceGate.Release();
            WorkflowRunRecord? afterRun = _workflowRepository.GetRun(runId);
            if (afterRun is null || afterRun.IsTerminal)
            {
                _runAdvanceGates.TryRemove(new KeyValuePair<string, SemaphoreSlim>(runId, advanceGate));
                ClearRunUsageWatermarks(runId);
            }
        }
    }

    private async Task<WorkflowTaskOperationResult> AdvanceFromAgentCoreAsync(
        string runId,
        WorkflowAdvanceRequest request,
        CancellationToken cancellationToken)
    {
        WorkflowRunRecord initialRun = _workflowRepository.GetRun(runId)
            ?? throw new KeyNotFoundException($"找不到 task_bound 工作流运行 '{runId}'。");
        if (!initialRun.TaskId.HasValue)
        {
            throw new InvalidOperationException($"工作流运行 '{runId}' 未绑定工单。");
        }

        long taskId = initialRun.TaskId.Value;
        CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(initialRun);

        if (initialRun.IsTerminal)
        {
            return BuildOperationFailure(initialRun, graph, "RUN_ALREADY_TERMINAL", $"工作流运行 '{runId}' 已终结（状态：{initialRun.Status}）。");
        }

        if (string.IsNullOrWhiteSpace(initialRun.CurrentStepId) || string.IsNullOrWhiteSpace(initialRun.CurrentExecutionId))
        {
            return BuildOperationFailure(initialRun, graph, "NO_CURRENT_STEP", $"工作流运行 '{runId}' 没有活跃步骤。");
        }

        CompiledWorkflowStep currentStep = graph.GetStepRequired(initialRun.CurrentStepId);
        if (currentStep.Kind == WorkflowStepKind.Approval)
        {
            return BuildOperationFailure(
                initialRun,
                graph,
                "APPROVAL_REQUIRES_HUMAN",
                $"步骤 '{currentStep.Id}' 为人工审批门禁（Approval），AI 不可直接 advance，请等待人工审批。",
                currentStep.Id);
        }

        if (currentStep.Kind is WorkflowStepKind.Verify or WorkflowStepKind.Deliver or WorkflowStepKind.Publish)
        {
            return BuildOperationFailure(
                initialRun,
                graph,
                "STEP_SERVER_MANAGED",
                $"步骤 '{currentStep.Id}'（{currentStep.Kind}）由服务端托管驱动，不可由 AI 手动 advance。",
                currentStep.Id);
        }

        if (!string.Equals(request.StepToken, initialRun.CurrentStepToken, StringComparison.Ordinal))
        {
            return BuildOperationFailure(initialRun, graph, "STALE_STEP_TOKEN", "StepToken 不匹配或已过期，已拒绝过时回调。", currentStep.Id);
        }

        if (!string.IsNullOrWhiteSpace(request.ExpectedStepId)
            && !string.Equals(request.ExpectedStepId, initialRun.CurrentStepId, StringComparison.Ordinal))
        {
            return BuildOperationFailure(
                initialRun,
                graph,
                "STEP_ID_MISMATCH",
                $"期望推进步骤 '{request.ExpectedStepId}'，但当前活跃步骤为 '{initialRun.CurrentStepId}'。",
                currentStep.Id);
        }

        StateProbe.EnterServerSideTransition(taskId);
        try
        {
            TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
                ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
            WorkflowStepExecutionRecord currentExecSnapshot = _workflowRepository.GetStepExecution(initialRun.CurrentExecutionId)
                ?? throw new InvalidOperationException($"找不到步骤执行记录 '{initialRun.CurrentExecutionId}'。");

            string? effectiveSessionId = request.SessionId ?? currentExecSnapshot.SessionId ?? detail.Task.SessionId;
            string effectiveAdapterName = request.AdapterName
                ?? currentExecSnapshot.AdapterName
                ?? TaskBoardService.ResolveCurrentSessionAdapter(detail.Task);
            string effectiveModelName = request.Model
                ?? currentExecSnapshot.Model
                ?? detail.Task.Model;

            // 若当前 agent 步骤配置了退出门禁（exitConditions），在执行 governanceBridge 与状态机推进前先做确定性拦截。
            if (currentStep.Kind == WorkflowStepKind.Agent && currentStep.ExitConditions is { Checks.Count: > 0 } exitConds)
            {
                ComposedWorkflowStepPrompt composedForExit = ComposeStepPrompt(initialRun, graph, currentStep, detail.Task);
                WorkflowCheckEvaluationContext exitCheckCtx = await BuildCheckEvaluationContextAsync(
                    detail.Task,
                    initialRun,
                    graph,
                    currentStep,
                    currentExecSnapshot,
                    composedForExit,
                    request,
                    effectiveSessionId,
                    cancellationToken).ConfigureAwait(false);
                WorkflowCheckResult exitCheckResult = WorkflowGuardEvaluator.EvaluateExitConditions(currentStep, exitCheckCtx);
                if (!exitCheckResult.Passed)
                {
                    DateTimeOffset rejectNow = request.NowUtc ?? DateTimeOffset.UtcNow;
                    int maxRejections = exitConds.MaxRejections;
                    string previousExecIdForReject = initialRun.CurrentExecutionId;

                    (WorkflowRunRecord rejectedRun, int rejectionCount, bool escalated, string? escalationMessage) =
                        _boardService.ExecuteWorkflowTaskTransaction(repo =>
                        {
                            WorkflowRunRecord run = _workflowRepository.GetRun(runId)
                                ?? throw new KeyNotFoundException($"找不到工作流运行 '{runId}'。");
                            if (run.IsTerminal
                                || string.IsNullOrWhiteSpace(run.CurrentExecutionId)
                                || !string.Equals(run.CurrentStepToken, request.StepToken, StringComparison.Ordinal))
                            {
                                return (run, 0, false, (string?)null);
                            }

                            WorkflowStepExecutionRecord exec = _workflowRepository.GetStepExecution(run.CurrentExecutionId)
                                ?? throw new InvalidOperationException($"找不到步骤执行记录 '{run.CurrentExecutionId}'。");

                            exec.AdvanceRejectionCount++;
                            int currentRejections = exec.AdvanceRejectionCount;

                            if (currentRejections >= maxRejections)
                            {
                                string escMsg = $"步骤 '{currentStep.Id}' 退出门禁连续未通过达到上限（{currentRejections}/{maxRejections}），已自动升级人工处理：{exitCheckResult.Summary}";
                                exec.Status = WorkflowStepExecutionStatus.Failed;
                                exec.Verdict = "escalated";
                                exec.NextStepId = WorkflowTargets.Escalate;
                                exec.TransitionEdgeKind = "ExitConditionEscalated";
                                exec.Error = escMsg;
                                exec.EndedAtUtc = rejectNow;

                                run.Status = WorkflowRunStatus.Escalated;
                                run.CurrentStepId = null;
                                run.CurrentExecutionId = null;
                                run.CurrentStepToken = null;
                                run.ApprovalNonce = null;
                                run.LastError = escMsg;
                                run.OutcomeSummary = escMsg;
                                run.CompletedAtUtc = rejectNow;
                                run.UpdatedAtUtc = rejectNow;

                                _workflowRepository.UpdateStepExecution(exec);
                                _workflowRepository.UpdateRun(run);
                                SyncTaskAfterRunTransitionInTransaction(repo, taskId, run, exec, rejectNow);
                                return (run, currentRejections, true, escMsg);
                            }

                            exec.Error = exitCheckResult.Summary;
                            run.LastError = exitCheckResult.Summary;
                            run.UpdatedAtUtc = rejectNow;

                            _workflowRepository.UpdateStepExecution(exec);
                            _workflowRepository.UpdateRun(run);
                            repo.AppendEvent(
                                taskId,
                                Enum_EventKind.SystemNotice,
                                $"步骤 '{currentStep.Id}' 退出门禁未通过（第 {currentRejections}/{maxRejections} 次原地拒绝，StepToken 保持不变）：{exitCheckResult.Summary}",
                                $"RunId={run.RunId}; StepId={currentStep.Id}; Rejections={currentRejections}/{maxRejections}");
                            return (run, currentRejections, false, (string?)null);
                        }, $"workflow_exit_condition_rejected:{taskId}");

                    if (rejectionCount == 0)
                    {
                        return BuildOperationFailure(
                            rejectedRun,
                            graph,
                            "STALE_STEP_TOKEN",
                            "StepToken 不匹配或运行状态已变更，已拒绝过时回调。",
                            currentStep.Id);
                    }

                    StateProbe.UpdateFromRun(taskId, rejectedRun, graph);
                    if (escalated)
                    {
                        ClearRunUsageWatermarks(runId);
                        TryIndexTerminalWorkflowRunQuietly(rejectedRun);
                        WaitHub.NotifyExecutionChanged(runId, previousExecIdForReject, taskId);
                        return new WorkflowTaskOperationResult(
                            false,
                            rejectedRun,
                            graph,
                            _workflowRepository.GetStepExecutions(runId),
                            CurrentPrompt: null,
                            Diagnostics:
                            [
                                new WorkflowDiagnostic("EXIT_CONDITION_ESCALATED", escalationMessage!, currentStep.Id),
                                new WorkflowDiagnostic("EXIT_CONDITION_FAILED", exitCheckResult.Summary, currentStep.Id)
                            ]);
                    }

                    int remaining = Math.Max(0, maxRejections - rejectionCount);
                    return new WorkflowTaskOperationResult(
                        false,
                        rejectedRun,
                        graph,
                        _workflowRepository.GetStepExecutions(runId),
                        TryComposeCurrentStep(rejectedRun, graph, detail.Task),
                        Diagnostics:
                        [
                            new WorkflowDiagnostic(
                                "EXIT_CONDITION_FAILED",
                                $"步骤 '{currentStep.Id}' 退出门禁未通过（第 {rejectionCount}/{maxRejections} 次拒绝，剩余 {remaining} 次机会；当前 StepToken 保持不变，请补齐后重新 advance）：{exitCheckResult.Summary}",
                                currentStep.Id)
                        ]);
                }
            }

            // 若当前步骤配置且启用了 governanceBridge，先同步方案/评审/父单审计治理记录，再进入单事务推进。
            WorkflowGovernanceBridgeOutcome bridgeOutcome = new();
            if (currentStep.GovernanceBridge != WorkflowGovernanceBridge.None)
            {
                ComposedWorkflowStepPrompt composed = ComposeStepPrompt(initialRun, graph, currentStep, detail.Task);
                if (WorkflowGuardEvaluator.IsGovernanceBridgeEnabled(currentStep, composed.TemplateContext))
                {
                    bridgeOutcome = await _deliveryGateService.ApplyGovernanceBridgeAsync(
                        detail,
                        initialRun,
                        currentExecSnapshot,
                        currentStep,
                        composed,
                        request,
                        cancellationToken,
                        _knowledgeService).ConfigureAwait(false);
                }
            }

            // 在进入单事务前限时采集该步骤会话累计 Token 用量，避免持锁执行外部 HTTP/CLI 查询。
            AdapterSessionUsage? cumulativeUsage = currentStep.Kind is WorkflowStepKind.Agent or WorkflowStepKind.Decision
                ? await TryQueryStepSessionUsageAsync(effectiveAdapterName, effectiveSessionId, cancellationToken).ConfigureAwait(false)
                : null;

            WorkflowAdvanceRequest enrichedRequest = new()
            {
                StepToken = request.StepToken,
                ExpectedStepId = request.ExpectedStepId,
                Succeeded = request.Succeeded,
                Approved = request.Approved,
                ApprovalNonce = request.ApprovalNonce,
                BranchName = request.BranchName,
                Verdict = request.Verdict ?? bridgeOutcome.ResolvedVerdict,
                Summary = request.Summary,
                Output = request.Output,
                ArtifactPath = request.ArtifactPath ?? bridgeOutcome.ResolvedArtifactPath,
                Artifacts = request.Artifacts,
                Fields = request.Fields,
                CandidateFingerprint = request.CandidateFingerprint ?? bridgeOutcome.CandidateFingerprint,
                TestRunId = request.TestRunId,
                SessionId = effectiveSessionId,
                AdapterName = effectiveAdapterName,
                Model = effectiveModelName,
                Error = request.Error,
                NowUtc = request.NowUtc ?? DateTimeOffset.UtcNow
            };

            string previousExecutionId = initialRun.CurrentExecutionId;
            (WorkflowAdvanceResult adv, WorkflowRunRecord updatedRun, (string Key, SessionUsageWatermark Watermark)? pendingWatermark) =
                _boardService.ExecuteWorkflowTaskTransaction(repo =>
            {
                WorkflowRunRecord run = _workflowRepository.GetRun(runId)
                    ?? throw new KeyNotFoundException($"找不到工作流运行 '{runId}'。");
                WorkflowStepExecutionRecord exec = string.IsNullOrWhiteSpace(run.CurrentExecutionId)
                    ? throw new InvalidOperationException($"工作流运行 '{runId}' 没有活跃步骤执行记录。")
                    : _workflowRepository.GetStepExecution(run.CurrentExecutionId)
                      ?? throw new InvalidOperationException($"找不到步骤执行记录 '{run.CurrentExecutionId}'。");

                WorkflowAdvanceResult advanceResult = _engine.Advance(run, exec, graph, enrichedRequest);
                if (!advanceResult.Succeeded)
                {
                    return (advanceResult, run, ((string Key, SessionUsageWatermark Watermark)?)null);
                }

                (string Key, SessionUsageWatermark Watermark)? nextWatermark = null;
                if (advanceResult.CompletedExecution is not null)
                {
                    nextWatermark = ApplyStepUsageDeltaInTransaction(
                        run.RunId,
                        advanceResult.CompletedExecution,
                        effectiveSessionId,
                        effectiveAdapterName,
                        cumulativeUsage);
                    _workflowRepository.UpdateStepExecution(advanceResult.CompletedExecution);
                }

                if (advanceResult.NextExecution is not null)
                {
                    _workflowRepository.InsertStepExecution(advanceResult.NextExecution);
                }

                _workflowRepository.UpdateRun(run);
                SyncTaskAfterRunTransitionInTransaction(repo, taskId, run, advanceResult.CompletedExecution, enrichedRequest.NowUtc ?? DateTimeOffset.UtcNow);
                return (advanceResult, run, nextWatermark);
            }, $"workflow_step_advanced:{taskId}");

            if (!adv.Succeeded)
            {
                return new WorkflowTaskOperationResult(
                    false,
                    updatedRun,
                    graph,
                    _workflowRepository.GetStepExecutions(runId),
                    TryComposeCurrentStep(updatedRun, graph, _boardService.GetTaskDetail(taskId)?.Task),
                    adv.Error is not null ? [adv.Error] : [new WorkflowDiagnostic("ADVANCE_FAILED", "推进工作流失败。")]);
            }

            if (pendingWatermark.HasValue)
            {
                _sessionUsageWatermarks[pendingWatermark.Value.Key] = pendingWatermark.Value.Watermark;
            }

            StateProbe.UpdateFromRun(taskId, updatedRun, graph);
            WaitHub.NotifyExecutionChanged(runId, previousExecutionId, taskId);

            if (updatedRun.IsTerminal)
            {
                ClearRunUsageWatermarks(runId);
                TryIndexTerminalWorkflowRunQuietly(updatedRun);
                return BuildOperationSuccess(updatedRun, graph, taskId);
            }

            return await DriveCurrentStepAsync(taskId, runId, cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            StateProbe.ExitServerSideTransition(taskId);
        }
    }

    public async Task<WorkflowTaskOperationResult> ResolveApprovalAsync(
        string runId,
        bool approved,
        string approvalNonce,
        string? note = null,
        IReadOnlyList<string>? approvedScopes = null,
        string approvedBy = "user",
        string approvalSource = "user:ui",
        CancellationToken cancellationToken = default)
    {
        WorkflowRunRecord initialRun = _workflowRepository.GetRun(runId)
            ?? throw new KeyNotFoundException($"找不到 task_bound 工作流运行 '{runId}'。");
        if (!initialRun.TaskId.HasValue)
        {
            throw new InvalidOperationException($"工作流运行 '{runId}' 未绑定工单。");
        }

        long taskId = initialRun.TaskId.Value;
        CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(initialRun);

        if (initialRun.Status != WorkflowRunStatus.WaitingApproval
            || string.IsNullOrWhiteSpace(initialRun.CurrentStepId)
            || string.IsNullOrWhiteSpace(initialRun.CurrentExecutionId)
            || string.IsNullOrWhiteSpace(initialRun.CurrentStepToken))
        {
            return BuildOperationFailure(
                initialRun,
                graph,
                "NOT_WAITING_APPROVAL",
                $"工作流运行 '{runId}' 当前未处于等待审批状态（状态：{initialRun.Status}）。");
        }

        CompiledWorkflowStep approvalStep = graph.GetStepRequired(initialRun.CurrentStepId);
        if (!approved && approvalStep.RequireNoteOnReject && string.IsNullOrWhiteSpace(note))
        {
            return BuildOperationFailure(
                initialRun,
                graph,
                "APPROVAL_REJECT_NOTE_REQUIRED",
                $"审批步骤 '{approvalStep.Id}' 驳回时必须填写审批意见（note）。",
                approvalStep.Id);
        }

        StateProbe.EnterServerSideTransition(taskId);
        try
        {
            // 若当前审批步骤属于“交付前人工审批”，预先采集干净候选指纹，审批通过后同步签发 user 评审记录以满足 RequiredHuman。
            VcsCandidateSnapshot? humanReviewSnapshot = null;
            bool isPreDeliveryApproval = approved
                && _governanceService is not null
                && TaskDeliveryGateService.IsPreDeliveryHumanApprovalStep(graph, approvalStep);
            if (isPreDeliveryApproval)
            {
                TaskItem? preApprovalTask = _boardService.GetTaskDetail(taskId)?.Task;
                if (preApprovalTask is not null
                    && await _vcsProvider.HasActiveWorkspaceAsync(preApprovalTask, cancellationToken).ConfigureAwait(false))
                {
                    VcsCandidateSnapshot snap = await _vcsProvider.CaptureCandidateAsync(preApprovalTask, cancellationToken).ConfigureAwait(false);
                    if (snap.IsClean && !string.IsNullOrWhiteSpace(snap.Fingerprint))
                    {
                        humanReviewSnapshot = snap;
                    }
                }
            }

            string previousExecutionId = initialRun.CurrentExecutionId;
            DateTimeOffset now = DateTimeOffset.UtcNow;

            (WorkflowAdvanceResult adv, WorkflowRunRecord updatedRun, bool shouldDriveNext) =
                _boardService.ExecuteWorkflowTaskTransaction(repo =>
                {
                    WorkflowRunRecord run = _workflowRepository.GetRun(runId)
                        ?? throw new KeyNotFoundException($"找不到工作流运行 '{runId}'。");
                    if (run.Status != WorkflowRunStatus.WaitingApproval || string.IsNullOrWhiteSpace(run.CurrentExecutionId))
                    {
                        WorkflowAdvanceResult invalid = new(
                            false,
                            run,
                            null,
                            null,
                            new WorkflowStepDirective(WorkflowDirectiveKind.Failed, run.RunId, run.Status, run.CurrentStepId, run.CurrentExecutionId, null, null, "状态已变更"),
                            Error: new WorkflowDiagnostic("NOT_WAITING_APPROVAL", $"工作流运行 '{runId}' 当前未处于等待审批状态。"));
                        return (invalid, run, false);
                    }

                    WorkflowStepExecutionRecord exec = _workflowRepository.GetStepExecution(run.CurrentExecutionId)
                        ?? throw new InvalidOperationException($"找不到审批步骤执行记录 '{run.CurrentExecutionId}'。");

                    WorkflowAdvanceResult advanceResult = _engine.Advance(run, exec, graph, new WorkflowAdvanceRequest
                    {
                        StepToken = run.CurrentStepToken!,
                        Approved = approved,
                        ApprovalNonce = approvalNonce,
                        Summary = note,
                        NowUtc = now
                    });

                    if (!advanceResult.Succeeded)
                    {
                        return (advanceResult, run, false);
                    }

                    if (advanceResult.CompletedExecution is not null)
                    {
                        _workflowRepository.UpdateStepExecution(advanceResult.CompletedExecution);
                    }

                    if (advanceResult.NextExecution is not null)
                    {
                        _workflowRepository.InsertStepExecution(advanceResult.NextExecution);
                    }

                    _workflowRepository.UpdateRun(run);

                    TaskItem task = repo.GetTask(taskId)
                        ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

                    if (approved && _governanceService is not null)
                    {
                        List<string>? scopesToCommit = approvedScopes is { Count: > 0 }
                            ? TaskGovernanceService.ValidateAndNormalizeScopePatterns(approvedScopes, _boardService.Config.RepositoryRoot)
                            : null;
                        long? latestPlanVersionId = null;
                        if (scopesToCommit is null && task.AllowedScopes.Count == 0)
                        {
                            TaskPlanVersion? latestPlan = _governanceService
                                .GetGovernanceDetail(task.Id)
                                .PlanVersions
                                .OrderByDescending(v => v.Version)
                                .FirstOrDefault();
                            latestPlanVersionId = latestPlan?.Id;
                            if (latestPlan is { ProposedScopes.Count: > 0 })
                            {
                                scopesToCommit = [.. latestPlan.ProposedScopes];
                            }
                        }

                        if (scopesToCommit is { Count: > 0 })
                        {
                            task.AllowedScopes = [.. scopesToCommit];
                            _governanceService.CommitStartScopeUnderTransaction(
                                task,
                                planVersionId: latestPlanVersionId,
                                resolvedScopes: scopesToCommit,
                                approvalText: note ?? "工作流审批通过",
                                approvedBy: approvedBy,
                                approvalSource: approvalSource);
                        }
                    }

                    if (run.IsTerminal)
                    {
                        SyncTaskAfterRunTransitionInTransaction(repo, taskId, run, advanceResult.CompletedExecution, now);
                        return (advanceResult, run, false);
                    }

                    // 从 Waiting(WorkflowApproval) 恢复前严格检查 DispatchPaused 与 MaxConcurrentTasks，严禁超发并发槽。
                    ClearTaskWaitingFields(task);
                    bool dispatchPaused = _boardService.Runtime.DispatchPaused;
                    int maxConcurrent = _boardService.Runtime.EffectiveMaxConcurrency;
                    int activeSlots = repo.GetAllTasks().Count(t =>
                        t.Id != taskId
                        && t.ExecutionMode != Enum_ExecutionMode.ExternalSession
                        && t.Status is Enum_TaskStatus.Running or Enum_TaskStatus.Planning);
                    bool canResumeImmediately = !dispatchPaused && activeSlots < maxConcurrent;

                    string resumeLabel = approved ? "工作流审批已批准" : "工作流审批已驳回";
                    if (canResumeImmediately)
                    {
                        task.Status = Enum_TaskStatus.Running;
                        task.UpdatedAtUtc = now;
                        repo.UpdateTask(task);
                        repo.RecordStageTransition(task.Id, Enum_TaskStatus.Running, now, resumeLabel);
                        repo.AppendEvent(
                            task.Id,
                            Enum_EventKind.WaitingResumed,
                            $"{resumeLabel}（步骤：{approvalStep.Id}，下一步：{run.CurrentStepId}）{(string.IsNullOrWhiteSpace(note) ? string.Empty : $"：{note.Trim()}")}");
                        return (advanceResult, run, true);
                    }

                    string queueReason = dispatchPaused
                        ? "当前调度已暂停，工单已退回排队等待恢复调度后由 Invariant B 优先认领。"
                        : $"当前并发槽位已满（{activeSlots}/{maxConcurrent}），工单已退回排队等待空闲槽位后由 Invariant B 优先认领。";
                    task.Status = Enum_TaskStatus.Queued;
                    task.UpdatedAtUtc = now;
                    repo.UpdateTask(task);
                    repo.RecordStageTransition(task.Id, Enum_TaskStatus.Queued, now, $"{resumeLabel}（等待调度槽位）");
                    repo.AppendEvent(
                        task.Id,
                        Enum_EventKind.WaitingResumed,
                        $"{resumeLabel}（步骤：{approvalStep.Id}，下一步：{run.CurrentStepId}）；{queueReason}{(string.IsNullOrWhiteSpace(note) ? string.Empty : $" 备注：{note.Trim()}")}");
                    return (advanceResult, run, false);
                }, $"workflow_approval_resolved:{taskId}");

            if (!adv.Succeeded)
            {
                return new WorkflowTaskOperationResult(
                    false,
                    updatedRun,
                    graph,
                    _workflowRepository.GetStepExecutions(runId),
                    TryComposeCurrentStep(updatedRun, graph, _boardService.GetTaskDetail(taskId)?.Task),
                    adv.Error is not null ? [adv.Error] : [new WorkflowDiagnostic("APPROVAL_FAILED", "审批推进失败。")]);
            }

            if (isPreDeliveryApproval && humanReviewSnapshot is not null && _governanceService is not null)
            {
                _governanceService.RecordReview(
                    taskId,
                    Enum_ReviewVerdict.Passed,
                    baseRef: humanReviewSnapshot.BaselineId,
                    candidateFingerprint: humanReviewSnapshot.Fingerprint,
                    candidateFiles: humanReviewSnapshot.Files,
                    reportPath: null,
                    reportContent: string.IsNullOrWhiteSpace(note)
                        ? $"工作流交付前人工审批（步骤：{approvalStep.Id}）已通过放行。"
                        : note.Trim(),
                    findings: null,
                    reviewer: string.IsNullOrWhiteSpace(approvedBy) ? "user" : approvedBy.Trim(),
                    reviewerRole: "user");
            }

            StateProbe.UpdateFromRun(taskId, updatedRun, graph);
            WaitHub.NotifyExecutionChanged(runId, previousExecutionId, taskId);

            if (updatedRun.IsTerminal)
            {
                ClearRunUsageWatermarks(runId);
                TryIndexTerminalWorkflowRunQuietly(updatedRun);
            }

            if (shouldDriveNext && !updatedRun.IsTerminal)
            {
                return await DriveCurrentStepAsync(taskId, runId, cancellationToken).ConfigureAwait(false);
            }

            return BuildOperationSuccess(updatedRun, graph, taskId);
        }
        finally
        {
            StateProbe.ExitServerSideTransition(taskId);
        }
    }

    public async Task<WorkflowStepWaitSignal?> WaitForStepExecutionAsync(
        string runId,
        string executionId,
        CancellationToken cancellationToken)
    {
        WorkflowRunRecord? initialRun = _workflowRepository.GetRun(runId);
        if (initialRun is null)
        {
            return null;
        }

        WorkflowStepExecutionRecord? initialExec = _workflowRepository.GetStepExecution(executionId);
        if (initialExec is null || !string.Equals(initialExec.RunId, runId, StringComparison.Ordinal))
        {
            return null;
        }

        WorkflowStepWaitSignal? ProbeCompletedState()
        {
            WorkflowRunRecord? latestRun = _workflowRepository.GetRun(runId);
            if (latestRun is null)
            {
                return new WorkflowStepWaitSignal
                {
                    Outcome = "NOT_FOUND",
                    RunId = runId,
                    ExecutionId = executionId,
                    IsTerminal = true
                };
            }

            WorkflowStepExecutionRecord? latestExec = _workflowRepository.GetStepExecution(executionId);
            bool stillActiveOnExecution = !latestRun.IsTerminal
                && string.Equals(latestRun.CurrentExecutionId, executionId, StringComparison.Ordinal)
                && latestExec is not null
                && !latestExec.EndedAtUtc.HasValue;

            if (stillActiveOnExecution)
            {
                return null;
            }

            return BuildStepWaitSignal(latestRun, latestExec ?? initialExec);
        }

        return await WaitHub.WaitAsync(
            runId,
            executionId,
            initialRun.TaskId,
            ProbeCompletedState,
            cancellationToken).ConfigureAwait(false);
    }

    public Task<TaskItem> RetryWorkflowTaskAsync(
        long taskId,
        Enum_WorkflowRetryMode retryMode,
        CancellationToken cancellationToken)
    {
        return retryMode == Enum_WorkflowRetryMode.RestartWorkflow
            ? RestartWorkflowTaskAsync(taskId, cancellationToken)
            : ResumeFailedWorkflowStepAsync(taskId, cancellationToken);
    }

    public async Task<TaskItem> RequeueWorkflowTaskAsync(
        long taskId,
        string? reason,
        CancellationToken cancellationToken)
    {
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        TaskItem snapshot = detail.Task;

        if (snapshot.ExecutionMode == Enum_ExecutionMode.ExternalSession)
        {
            throw new InvalidOperationException($"工单 #{taskId} 是外部追踪工单，不支持重置回排队。");
        }

        if (snapshot.Status == Enum_TaskStatus.Waiting && snapshot.WaitKind == Enum_WaitKind.WorkflowApproval)
        {
            throw new InvalidOperationException($"工单 #{taskId} 正在等待工作流审批（WorkflowApproval），禁止直接重置回排队绕过审批门禁。");
        }

        if (snapshot.Status is not (Enum_TaskStatus.Running or Enum_TaskStatus.Planning or Enum_TaskStatus.Waiting or Enum_TaskStatus.Failed))
        {
            throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {snapshot.Status}，不支持重置回排队。");
        }

        // 先尝试中止旧会话（使用当前会话的真实 Adapter）。
        if (!string.IsNullOrWhiteSpace(snapshot.SessionId) && snapshot.DispatchMode != Enum_SessionDispatchMode.WakeBoundSession)
        {
            await TryCancelSessionSafeAsync(snapshot, snapshot.SessionId, cancellationToken).ConfigureAwait(false);
        }

        DateTimeOffset now = DateTimeOffset.UtcNow;
        (TaskItem updated, WorkflowRunRecord? rotatedRun, string? activeExecutionId) =
            _boardService.ExecuteWorkflowTaskTransaction(repo =>
            {
                IReadOnlyList<TaskItem> allTasks = repo.GetAllTasks();
                Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(t => t.Id);
                if (!taskById.TryGetValue(taskId, out TaskItem? task))
                {
                    throw new KeyNotFoundException($"找不到工单 #{taskId}。");
                }

                if (task.Status == Enum_TaskStatus.Waiting && task.WaitKind == Enum_WaitKind.WorkflowApproval)
                {
                    throw new InvalidOperationException($"工单 #{taskId} 正在等待工作流审批（WorkflowApproval），禁止直接重置回排队绕过审批门禁。");
                }

                WorkflowRunRecord? activeRun = !string.IsNullOrWhiteSpace(task.WorkflowRunId)
                    ? _workflowRepository.GetRun(task.WorkflowRunId)
                    : _workflowRepository.GetActiveRunByTaskId(task.Id);

                string? execId = null;
                if (activeRun is not null && !activeRun.IsTerminal && !string.IsNullOrWhiteSpace(activeRun.CurrentExecutionId))
                {
                    WorkflowStepExecutionRecord? currentExec = _workflowRepository.GetStepExecution(activeRun.CurrentExecutionId);
                    if (currentExec is not null)
                    {
                        _engine.RotateStepToken(activeRun, currentExec, now);
                        _workflowRepository.UpdateStepExecution(currentExec);
                        _workflowRepository.UpdateRun(activeRun);
                        execId = currentExec.ExecutionId;
                    }
                }

                if (!string.IsNullOrWhiteSpace(task.SessionId)
                    && !task.SessionIds.Contains(task.SessionId, StringComparer.OrdinalIgnoreCase))
                {
                    task.SessionIds.Add(task.SessionId);
                }

                if (task.DispatchMode != Enum_SessionDispatchMode.WakeBoundSession)
                {
                    task.SessionId = null;
                    task.SessionTitle = null;
                }

                task.Status = TaskBoardService.AreTaskPrerequisitesSatisfied(task, allTasks, taskById)
                    ? Enum_TaskStatus.Queued
                    : Enum_TaskStatus.Blocked;
                task.LastError = null;
                ClearTaskWaitingFields(task);
                task.UpdatedAtUtc = now;

                string eventReason = string.IsNullOrWhiteSpace(reason)
                    ? $"已重置工作流工单回排队（状态：{task.Status}），旧会话已中止且 StepToken 已轮换防过期回调。"
                    : reason.Trim();

                repo.UpdateTask(task);
                repo.RecordStageTransition(task.Id, task.Status, now, "重置回排队（轮换 StepToken）");
                repo.AppendEvent(task.Id, Enum_EventKind.StatusChanged, eventReason);
                return (task, activeRun, execId);
            }, $"task_requeued:{taskId}");

        _boardService.Runtime.RemoveStaleSessionTaskId(updated.Id);
        if (rotatedRun is not null)
        {
            StateProbe.UpdateFromRun(taskId, rotatedRun);
            WaitHub.NotifyExecutionChanged(rotatedRun.RunId, activeExecutionId, taskId);
        }

        return updated;
    }

    public void CancelActiveRunForTask(long taskId, string reason)
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        (WorkflowRunRecord? cancelledRun, string? execId) = _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            WorkflowRunRecord? run = _workflowRepository.GetActiveRunByTaskId(taskId);
            if (run is null || run.IsTerminal)
            {
                return ((WorkflowRunRecord?)null, (string?)null);
            }

            WorkflowStepExecutionRecord? currentExec = string.IsNullOrWhiteSpace(run.CurrentExecutionId)
                ? null
                : _workflowRepository.GetStepExecution(run.CurrentExecutionId);

            _engine.Cancel(run, currentExec, string.IsNullOrWhiteSpace(reason) ? "工单已撤销" : reason.Trim(), now);
            if (currentExec is not null)
            {
                _workflowRepository.UpdateStepExecution(currentExec);
            }

            _workflowRepository.UpdateRun(run);
            return (run, currentExec?.ExecutionId);
        }, $"workflow_run_cancelled:{taskId}");

        StateProbe.ClearTask(taskId);
        if (cancelledRun is not null)
        {
            ClearRunUsageWatermarks(cancelledRun.RunId);
            if (cancelledRun.IsTerminal)
            {
                TryIndexTerminalWorkflowRunQuietly(cancelledRun);
            }
            WaitHub.NotifyExecutionChanged(cancelledRun.RunId, execId, taskId);
        }
        else
        {
            WaitHub.NotifyTaskChanged(taskId);
        }
    }

    /// <summary>
    /// 托管测试被 UI 手动取消时的单事务处理：
    /// 不消耗 LoopDomainIterations（不耗 maxRounds），单事务转为可重试 Failed 并唤醒 WorkflowWaitHub。
    /// 若当前处于休眠态（HibernateActive）或工单已切入 UserPaused，则绝不标 Failed，仅清理 TestRunId 等待恢复后重驱。
    /// </summary>
    public void HandleManagedTestCancelled(long taskId, string testRunId, string reason)
    {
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
            StateProbe.ClearTask(taskId);
            WaitHub.NotifyExecutionChanged(runId!, executionId, taskId);
        }
        else if (suspendedForHibernate && !string.IsNullOrWhiteSpace(runId))
        {
            WaitHub.NotifyExecutionChanged(runId, executionId, taskId);
        }
    }

    /// <summary>
    /// 休眠挂起活跃工作流工单时调用：不标记步骤或运行失败，仅记录安全挂起元数据并刷新探针。
    /// </summary>
    public void SuspendActiveRunForHibernate(long taskId, string reason)
    {
        WorkflowRunRecord? run = _workflowRepository.GetActiveRunByTaskId(taskId);
        if (run is null || run.IsTerminal)
        {
            return;
        }

        try
        {
            CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
            StateProbe.UpdateFromRun(taskId, run, graph);
        }
        catch
        {
            // 忽略探针刷新失败，不阻断休眠挂起。
        }

        _logger.LogInformation(
            "工作流工单 #{TaskId}（Run={RunId}，Step={StepId}）已安全挂起（休眠）：{Reason}",
            taskId,
            run.RunId,
            run.CurrentStepId ?? "-",
            reason);
    }

    /// <summary>
    /// 恢复处于休眠挂起态（UserPaused）的工作流工单：
    /// - Agent / Decision 步骤优先尝试原地追发续跑；失败或不支持时在同一保留工作区内拉起续跑新会话；
    /// - Verify / Publish / Deliver 等服务端步骤直接重新驱动当前步骤（绝不重置或丢失已完成步骤）。
    /// </summary>
    public async Task<(bool Resumed, bool InPlace, string? SessionId, string? Note)> ResumeUserPausedWorkflowTaskAsync(
        TaskItem restoredTask,
        string reason,
        string? checkpointSummary,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(restoredTask);

        WorkflowRunRecord? run = _workflowRepository.GetActiveRunByTaskId(restoredTask.Id);
        if (run is null)
        {
            await DispatchClaimedWorkflowTaskAsync(restoredTask, cancellationToken).ConfigureAwait(false);
            TaskItem? refreshed = _boardService.GetTaskDetail(restoredTask.Id)?.Task;
            return (true, false, refreshed?.SessionId, "工作流尚未创建运行实例，已按入口步骤重新驱动。");
        }

        if (run.IsTerminal || string.IsNullOrWhiteSpace(run.CurrentStepId) || string.IsNullOrWhiteSpace(run.CurrentExecutionId))
        {
            return (true, false, restoredTask.SessionId, "工作流运行已终结，无需重新拉起步骤。");
        }

        CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
        CompiledWorkflowStep step = graph.GetStepRequired(run.CurrentStepId);
        WorkflowStepExecutionRecord exec = _workflowRepository.GetStepExecution(run.CurrentExecutionId)
            ?? throw new InvalidOperationException($"找不到工作流步骤执行记录 '{run.CurrentExecutionId}'。");

        if (step.Kind is WorkflowStepKind.Agent or WorkflowStepKind.Decision)
        {
            (string? renderedStepAdapter, string? renderedStepModel) =
                WorkflowPromptComposer.RenderStepRouting(run, graph, step);
            (string targetAdapterName, string effectiveModel, _) =
                ResolveStepAdapterAndModel(restoredTask, renderedStepAdapter, renderedStepModel);

            string? existingSessionId = !string.IsNullOrWhiteSpace(restoredTask.SessionId)
                ? restoredTask.SessionId
                : run.SessionId;
            string currentSessionAdapter = !string.IsNullOrWhiteSpace(restoredTask.SessionId)
                ? TaskBoardService.ResolveCurrentSessionAdapter(restoredTask)
                : (!string.IsNullOrWhiteSpace(run.AdapterName) ? run.AdapterName! : targetAdapterName);

            IHarnessAdapter adapter = _adapterRegistry.Resolve(targetAdapterName);
            if (!adapter.IsAvailable)
            {
                throw new InvalidOperationException($"工作流步骤 '{step.Id}' 目标适配器 {adapter.Name} 当前不可用。");
            }

            if (!string.IsNullOrWhiteSpace(existingSessionId) &&
                adapter.Capabilities.SupportsSessionResume &&
                string.Equals(currentSessionAdapter, targetAdapterName, StringComparison.OrdinalIgnoreCase))
            {
                if (adapter is CliHarnessAdapter cliAdapter)
                {
                    string preferredDir = !string.IsNullOrWhiteSpace(restoredTask.WorktreePath)
                        ? restoredTask.WorktreePath
                        : _boardService.Config.RepositoryRoot;
                    cliAdapter.RememberSessionWorkingDirectory(existingSessionId, preferredDir);
                }

                string stepAdvanceFooter = BuildStepAdvanceInstruction(run, step);
                string inPlacePrompt = string.IsNullOrWhiteSpace(checkpointSummary)
                    ? $"[休眠恢复] {reason}\n\n请基于当前保留工作区继续完成工作流步骤 `{step.Id}`。\n\n{stepAdvanceFooter}"
                    : $"[休眠恢复] {reason}\n\n{checkpointSummary}\n\n请基于当前保留工作区继续完成工作流步骤 `{step.Id}`。\n\n{stepAdvanceFooter}";

                try
                {
                    bool sent = await adapter
                        .SendPromptToSessionAsync(existingSessionId, inPlacePrompt, cancellationToken)
                        .ConfigureAwait(false);
                    if (sent)
                    {
                        _boardService.AppendTaskNotice(
                            restoredTask.Id,
                            $"休眠恢复：工作流步骤 '{step.Id}' 已原地续跑原会话 {existingSessionId}（Adapter={targetAdapterName}）。");
                        StateProbe.UpdateFromRun(restoredTask.Id, run, graph);
                        return (true, true, existingSessionId, $"工作流步骤 '{step.Id}' 原地续跑成功");
                    }
                }
                catch (Exception ex) when (ex is not OperationCanceledException)
                {
                    _logger.LogWarning(ex, "工作流工单 #{TaskId} 步骤 '{StepId}' 原地续跑失败，将降级为同工作区新会话续跑", restoredTask.Id, step.Id);
                }
            }

            await DispatchAgentOrDecisionStepAsync(
                restoredTask.Id,
                run,
                exec,
                graph,
                step,
                cancellationToken,
                forceFreshSession: true,
                resumeContextFooter: checkpointSummary,
                markFailedOnError: false).ConfigureAwait(false);
            TaskItem? refreshed = _boardService.GetTaskDetail(restoredTask.Id)?.Task;
            return (true, false, refreshed?.SessionId, $"工作流步骤 '{step.Id}' 已在保留工作区拉起续跑新会话");
        }

        await ResumeInterruptedServerStepAsync(restoredTask.Id, run.RunId, cancellationToken).ConfigureAwait(false);
        return (true, false, restoredTask.SessionId, $"工作流服务端步骤 '{step.Id}' 已重新驱动");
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

    public async Task ResumeInterruptedServerStepAsync(long taskId, string runId, CancellationToken cancellationToken)
    {
        StateProbe.EnterServerSideTransition(taskId);
        try
        {
            await DriveCurrentStepAsync(taskId, runId, cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            StateProbe.ExitServerSideTransition(taskId);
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
        (bool handled, string? runId, string? completedExecId) = _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            WorkflowRunRecord? run = _workflowRepository.GetActiveRunByTaskId(task.Id);
            if (run is null || run.IsTerminal || string.IsNullOrWhiteSpace(run.CurrentStepId) || string.IsNullOrWhiteSpace(run.CurrentExecutionId))
            {
                return (false, (string?)null, (string?)null);
            }

            CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
            CompiledWorkflowStep step = graph.GetStepRequired(run.CurrentStepId);
            if (step.Kind != WorkflowStepKind.Deliver)
            {
                return (false, (string?)null, (string?)null);
            }

            WorkflowStepExecutionRecord exec = _workflowRepository.GetStepExecution(run.CurrentExecutionId)
                ?? throw new InvalidOperationException($"找不到交付步骤执行记录 '{run.CurrentExecutionId}'。");

            WorkflowAdvanceResult adv = _engine.Advance(run, exec, graph, new WorkflowAdvanceRequest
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

            _workflowRepository.UpdateRun(run);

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

            _boardService.UnlockEligibleDependentsInTransaction(now);
            return (true, run.RunId, exec.ExecutionId);
        }, $"task_done:{task.Id}");

        if (!handled)
        {
            return Task.FromResult(false);
        }

        _boardService.Runtime.ClearMergeLockIfHeldBy(task.Id);
        StateProbe.ClearTask(task.Id);
        if (!string.IsNullOrWhiteSpace(runId))
        {
            ClearRunUsageWatermarks(runId);
        }
        WorkflowRunRecord? completedMergeRun = _workflowRepository.GetRun(runId!);
        if (completedMergeRun is not null && completedMergeRun.IsTerminal)
        {
            TryIndexTerminalWorkflowRunQuietly(completedMergeRun);
        }
        WaitHub.NotifyExecutionChanged(runId!, completedExecId, task.Id);
        return Task.FromResult(true);
    }

    public async Task<bool> OnMergeFailedAsync(
        TaskItem task,
        VcsApplyResult applyResult,
        string failureReason,
        CancellationToken cancellationToken)
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        (bool handled, WorkflowRunRecord? updatedRun, CompiledWorkflowGraph? graph, string? prevExecId, bool shouldDriveNext) =
            _boardService.ExecuteWorkflowTaskTransaction(repo =>
            {
                WorkflowRunRecord? run = _workflowRepository.GetActiveRunByTaskId(task.Id);
                if (run is null || run.IsTerminal || string.IsNullOrWhiteSpace(run.CurrentStepId) || string.IsNullOrWhiteSpace(run.CurrentExecutionId))
                {
                    return (false, (WorkflowRunRecord?)null, (CompiledWorkflowGraph?)null, (string?)null, false);
                }

                CompiledWorkflowGraph compiledGraph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
                CompiledWorkflowStep step = compiledGraph.GetStepRequired(run.CurrentStepId);
                if (step.Kind != WorkflowStepKind.Deliver)
                {
                    return (false, (WorkflowRunRecord?)null, (CompiledWorkflowGraph?)null, (string?)null, false);
                }

                WorkflowStepExecutionRecord exec = _workflowRepository.GetStepExecution(run.CurrentExecutionId)
                    ?? throw new InvalidOperationException($"找不到交付步骤执行记录 '{run.CurrentExecutionId}'。");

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

                _workflowRepository.UpdateRun(run);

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
            return false;
        }

        // 确认由工作流成功接管后再释放合并独占锁，避免后续修复/重测流程被旧锁卡死。
        _boardService.Runtime.ClearMergeLockIfHeldBy(task.Id);
        StateProbe.UpdateFromRun(task.Id, updatedRun, graph);
        WaitHub.NotifyExecutionChanged(updatedRun.RunId, prevExecId, task.Id);

        if (updatedRun.IsTerminal)
        {
            ClearRunUsageWatermarks(updatedRun.RunId);
            TryIndexTerminalWorkflowRunQuietly(updatedRun);
            string effectiveBaseBranch = !string.IsNullOrWhiteSpace(task.BaseBranchOverride)
                ? task.BaseBranchOverride.Trim()
                : _boardService.Config.BaseBranch;
            _mergeWaitHub?.NotifyMergeFailed(task.Id, effectiveBaseBranch, updatedRun.LastError ?? failureReason);
            return true;
        }

        if (shouldDriveNext)
        {
            StateProbe.EnterServerSideTransition(task.Id);
            try
            {
                await DriveCurrentStepAsync(task.Id, updatedRun.RunId, cancellationToken).ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "工作流工单 #{TaskId} 合并失败后驱动 onMergeFail 步骤 '{StepId}' 异常", task.Id, updatedRun.CurrentStepId);
                _boardService.MarkBlockedOrFailed(task.Id, $"驱动 onMergeFail 步骤失败：{ex.Message}", isBlockedReport: false);
            }
            finally
            {
                StateProbe.ExitServerSideTransition(task.Id);
            }
        }

        return true;
    }

    private async Task<WorkflowTaskOperationResult> DriveCurrentStepAsync(
        long taskId,
        string runId,
        CancellationToken cancellationToken)
    {
        int safetyGuard = 0;
        const int MaxInlineTransitions = 64;

        while (safetyGuard++ < MaxInlineTransitions)
        {
            cancellationToken.ThrowIfCancellationRequested();

            WorkflowRunRecord run = _workflowRepository.GetRun(runId)
                ?? throw new KeyNotFoundException($"找不到工作流运行 '{runId}'。");
            CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);

            if (run.IsTerminal || string.IsNullOrWhiteSpace(run.CurrentStepId) || string.IsNullOrWhiteSpace(run.CurrentExecutionId))
            {
                StateProbe.ClearTask(taskId);
                return BuildOperationSuccess(run, graph, taskId);
            }

            CompiledWorkflowStep step = graph.GetStepRequired(run.CurrentStepId);
            WorkflowStepExecutionRecord exec = _workflowRepository.GetStepExecution(run.CurrentExecutionId)
                ?? throw new InvalidOperationException($"找不到步骤执行记录 '{run.CurrentExecutionId}'。");

            StateProbe.UpdateFromRun(taskId, run, graph);

            // 条件跳过 `when`（仅 agent 与 approval 允许声明）：条件为 false 时自动无副作用跳过，不创建工作区、不拉起会话、不阻塞审批。
            if (step.Kind is WorkflowStepKind.Agent or WorkflowStepKind.Approval
                && !string.IsNullOrWhiteSpace(step.When)
                && !WorkflowGuardEvaluator.EvaluateWhenCondition(run, graph, step))
            {
                bool skipped = SkipConditionalStepAndNotify(taskId, run.RunId, exec.ExecutionId, graph, step);
                if (!skipped)
                {
                    WorkflowRunRecord latest = _workflowRepository.GetRun(runId) ?? run;
                    return BuildOperationSuccess(latest, graph, taskId);
                }
                continue;
            }

            switch (step.Kind)
            {
                case WorkflowStepKind.Agent:
                case WorkflowStepKind.Decision:
                    return await DispatchAgentOrDecisionStepAsync(taskId, run, exec, graph, step, cancellationToken)
                        .ConfigureAwait(false);

                case WorkflowStepKind.Approval:
                    return EnterApprovalWait(taskId, run, exec, graph, step);

                case WorkflowStepKind.Verify:
                {
                    if (step.VerifyMode == WorkflowVerifyMode.TestQueue)
                    {
                        return await StartManagedTestVerifyStepAsync(taskId, run, exec, graph, step, cancellationToken)
                            .ConfigureAwait(false);
                    }

                    if (step.VerifyMode == WorkflowVerifyMode.Command)
                    {
                        bool shouldContinue = await ExecuteCommandVerifyStepAsync(taskId, run, exec, graph, step, cancellationToken)
                            .ConfigureAwait(false);
                        if (!shouldContinue)
                        {
                            WorkflowRunRecord latest = _workflowRepository.GetRun(runId) ?? run;
                            return BuildOperationSuccess(latest, graph, taskId);
                        }
                        continue;
                    }

                    if (step.VerifyMode == WorkflowVerifyMode.Check)
                    {
                        bool shouldContinue = await ExecuteCheckVerifyStepAsync(taskId, run, exec, graph, step, cancellationToken)
                            .ConfigureAwait(false);
                        if (!shouldContinue)
                        {
                            WorkflowRunRecord latest = _workflowRepository.GetRun(runId) ?? run;
                            return BuildOperationSuccess(latest, graph, taskId);
                        }
                        continue;
                    }

                    if (step.VerifyMode == WorkflowVerifyMode.CheckPreset)
                    {
                        bool shouldContinue = await ExecuteCheckPresetVerifyStepAsync(taskId, run, exec, graph, step, cancellationToken)
                            .ConfigureAwait(false);
                        if (!shouldContinue)
                        {
                            WorkflowRunRecord latest = _workflowRepository.GetRun(runId) ?? run;
                            return BuildOperationSuccess(latest, graph, taskId);
                        }
                        continue;
                    }

                    throw new InvalidOperationException($"不支持的 verify 模式：{step.VerifyMode}。");
                }

                case WorkflowStepKind.Deliver:
                {
                    bool shouldContinue = await ExecuteDeliverStepAsync(taskId, run, exec, graph, step, cancellationToken)
                        .ConfigureAwait(false);
                    if (!shouldContinue)
                    {
                        WorkflowRunRecord latest = _workflowRepository.GetRun(runId) ?? run;
                        return BuildOperationSuccess(latest, graph, taskId);
                    }
                    continue;
                }

                case WorkflowStepKind.Publish:
                {
                    bool shouldContinue = await ExecutePublishStepAsync(taskId, run, exec, graph, step, cancellationToken)
                        .ConfigureAwait(false);
                    if (!shouldContinue)
                    {
                        WorkflowRunRecord latest = _workflowRepository.GetRun(runId) ?? run;
                        return BuildOperationSuccess(latest, graph, taskId);
                    }
                    continue;
                }

                default:
                    throw new InvalidOperationException($"不支持的工作流步骤类型：{step.Kind}。");
            }
        }

        throw new InvalidOperationException($"工作流运行 '{runId}' 单次连续自动流转超过安全阈值（{MaxInlineTransitions}）。");
    }

    private async Task<WorkflowTaskOperationResult> DispatchAgentOrDecisionStepAsync(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        CancellationToken cancellationToken,
        bool forceFreshSession = false,
        string? resumeContextFooter = null,
        bool markFailedOnError = true)
    {
        TaskExecutionCoordinator taskCoordinator = _taskCoordinator
            ?? throw new InvalidOperationException("WorkflowCoordinator 尚未绑定 TaskExecutionCoordinator。");

        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        TaskItem task = detail.Task;

        bool hadWorktreeBefore = !string.IsNullOrWhiteSpace(task.WorktreePath);
        string? branchName = task.BranchName;
        string? worktreePath = task.WorktreePath;
        bool newlyAcquiredLease = false;
        VcsWorkspaceLease? acquiredLease = null;

        // 1) 懒隔离 + InPlaceBackup 零死锁门控
        if (step.Workspace == WorkflowWorkspaceMode.Isolated)
        {
            StepWorkspaceEnsureResult ensureResult = await taskCoordinator
                .EnsureTaskWorkspaceForStepAsync(task, cancellationToken)
                .ConfigureAwait(false);

            if (ensureResult.BlockedByInPlaceHolder)
            {
                // 同会话 read_only → isolated 遇 InPlace 占锁：立即单事务退回 Queued 释放并发槽（Invariant A）！
                BounceTaskToQueuedForInPlaceContention(taskId, run, graph, step, ensureResult.InPlaceHolderTaskId);
                return new WorkflowTaskOperationResult(
                    Succeeded: true,
                    Run: run,
                    Graph: graph,
                    Executions: _workflowRepository.GetStepExecutions(run.RunId),
                    CurrentPrompt: TryComposeCurrentStep(run, graph, task),
                    Diagnostics: [],
                    BouncedToQueuedForInPlace: true);
            }

            acquiredLease = ensureResult.Lease;
            newlyAcquiredLease = ensureResult.NewlyAcquired;
            if (acquiredLease is not null)
            {
                branchName = acquiredLease.BranchName;
                worktreePath = acquiredLease.WorkspacePath;
            }

            detail = _boardService.GetTaskDetail(taskId) ?? detail;
            task = detail.Task;
        }

        try
        {
            // 2) 组装提示词（保留 HadWorktreeBeforeStep 触发首次 null → isolated 非 InPlace 自动升级 fresh，同时渲染新 worktreePath）
            (string? renderedStepAdapter, string? renderedStepModel) =
                WorkflowPromptComposer.RenderStepRouting(run, graph, step);
            (string targetAdapterName, string effectiveModel, string? targetModelOverride) =
                ResolveStepAdapterAndModel(task, renderedStepAdapter, renderedStepModel);

            HarnessPromptProfile promptProfile = _promptProfileResolver.ResolveForAdapter(targetAdapterName);
            ComposedWorkflowStepPrompt composed = ComposeStepPrompt(
                run,
                graph,
                step,
                task,
                hadWorktreeBeforeOverride: hadWorktreeBefore,
                worktreePathOverride: worktreePath,
                branchNameOverride: branchName,
                promptProfileOverride: promptProfile);

            string effectiveWorkingDir = step.Workspace switch
            {
                WorkflowWorkspaceMode.ReadOnly => _boardService.Config.RepositoryRoot,
                WorkflowWorkspaceMode.Isolated => !string.IsNullOrWhiteSpace(worktreePath) ? worktreePath : _boardService.Config.RepositoryRoot,
                _ => !string.IsNullOrWhiteSpace(worktreePath) ? worktreePath : _boardService.Config.RepositoryRoot
            };

            string stepActionFooter = BuildStepAdvanceInstruction(run, step);
            string stepBodyPrompt = string.IsNullOrWhiteSpace(resumeContextFooter)
                ? $"{composed.FullPrompt}\n\n{stepActionFooter}"
                : $"{composed.FullPrompt}\n\n## 休眠断点续跑摘要\n{resumeContextFooter}\n\n{stepActionFooter}";

            IHarnessAdapter adapter;
            try
            {
                adapter = _adapterRegistry.Resolve(targetAdapterName);
            }
            catch (Exception ex)
            {
                await taskCoordinator.ReleaseInPlaceOnStepFailureAsync(newlyAcquiredLease, acquiredLease, taskId).ConfigureAwait(false);
                BounceTaskToQueuedForAdapterUnavailable(taskId, run, graph, step, $"无法解析适配器 {targetAdapterName}：{ex.Message}");
                return BuildOperationSuccess(run, graph, taskId);
            }

            if (!adapter.IsAvailable)
            {
                await taskCoordinator.ReleaseInPlaceOnStepFailureAsync(newlyAcquiredLease, acquiredLease, taskId).ConfigureAwait(false);
                BounceTaskToQueuedForAdapterUnavailable(taskId, run, graph, step, $"步骤 '{step.Id}' 目标适配器 {adapter.Name} 当前不可用。");
                return BuildOperationSuccess(run, graph, taskId);
            }

            // 3) 判断是否原地复用当前会话（需满足：非 fresh + 有活跃会话 + Adapter 一致 + Model 一致 + ReadOnly/Writable 工作区模式双向匹配且不复用未验证外部会话到 ReadOnly）
            WorkflowStepExecutionRecord? lastSessionOwnerExec = _workflowRepository.GetStepExecutions(run.RunId)
                .LastOrDefault(e => !string.IsNullOrWhiteSpace(e.SessionId)
                    && string.Equals(e.SessionId, task.SessionId, StringComparison.Ordinal));
            CompiledWorkflowStep? prevStepDef = lastSessionOwnerExec is not null
                ? graph.FindStep(lastSessionOwnerExec.StepId)
                : null;
            bool workspaceModeCompatibleForReuse = prevStepDef is not null
                ? (prevStepDef.Workspace == WorkflowWorkspaceMode.ReadOnly) == (step.Workspace == WorkflowWorkspaceMode.ReadOnly)
                : step.Workspace != WorkflowWorkspaceMode.ReadOnly;
            bool canReuseExistingSession = !forceFreshSession
                && composed.EffectiveSessionMode == WorkflowSessionMode.Reuse
                && !string.IsNullOrWhiteSpace(task.SessionId)
                && workspaceModeCompatibleForReuse
                && string.Equals(TaskBoardService.ResolveCurrentSessionAdapter(task), targetAdapterName, StringComparison.OrdinalIgnoreCase)
                && (string.IsNullOrWhiteSpace(targetModelOverride)
                    || string.Equals(ResolveCurrentSessionModel(task), effectiveModel, StringComparison.OrdinalIgnoreCase));

            if (canReuseExistingSession)
            {
                bool sent = await adapter
                    .SendPromptToSessionAsync(task.SessionId!, stepBodyPrompt, cancellationToken)
                    .ConfigureAwait(false);
                if (sent)
                {
                    DateTimeOffset now = DateTimeOffset.UtcNow;
                    (bool updated, WorkflowRunRecord currentRun) = _boardService.ExecuteWorkflowTaskTransaction(repo =>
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

                        latestExec.SessionId = task.SessionId;
                        latestExec.AdapterName = targetAdapterName;
                        latestExec.Model = effectiveModel;
                        latestExec.Status = WorkflowStepExecutionStatus.Running;
                        _workflowRepository.UpdateStepExecution(latestExec);

                        latestRun.SessionId = task.SessionId;
                        latestRun.AdapterName = targetAdapterName;
                        latestRun.Model = effectiveModel;
                        latestRun.UpdatedAtUtc = now;
                        _workflowRepository.UpdateRun(latestRun);

                        repo.AppendEvent(
                            task.Id,
                            Enum_EventKind.SystemNotice,
                            $"工作流步骤 '{step.Id}' 已复用原会话 {task.SessionId}（Adapter={targetAdapterName}）。",
                            $"StepId={step.Id}; SessionId={task.SessionId}");
                        return (true, latestRun);
                    }, r => r.Item1 ? $"workflow_step_dispatched:{taskId}" : null);

                    if (updated)
                    {
                        StateProbe.UpdateFromRun(taskId, currentRun, graph);
                    }
                    else
                    {
                        _logger.LogWarning(
                            "工作流运行 {RunId} 步骤 '{StepId}'（Exec={ExecId}）在追发原会话期间已终结或步骤已切换，放弃覆盖写回",
                            run.RunId,
                            step.Id,
                            exec.ExecutionId);
                    }

                    return BuildOperationSuccess(currentRun, graph, taskId, composed);
                }
            }

            // 4) 新开独立会话（fresh / 首次 null→isolated / 跨 Adapter / 跨 Model / 原会话不可追发降级）
            if (!string.IsNullOrWhiteSpace(task.SessionId))
            {
                long handoffDurationMs = Math.Max(0, (long)(DateTimeOffset.UtcNow - task.UpdatedAtUtc).TotalMilliseconds);
                await SessionUsageLedgerCollector.TryCollectAndRecordAsync(
                    _taskLedgerService,
                    _adapterRegistry,
                    _logger,
                    task.Id,
                    TaskBoardService.ResolveCurrentSessionAdapter(task),
                    task.SessionId,
                    ResolveCurrentSessionModel(task),
                    phase: $"workflow:{step.LocalStepId}:handoff",
                    durationMs: handoffDurationMs,
                    cancellationToken).ConfigureAwait(false);
            }

            IReadOnlyList<string>? tagHints = _tagService?.CollectPromptHints(task.TagIds);
            HydratedContextPack hydratedContext = TaskContextHydrator.Hydrate(
                effectiveWorkingDir,
                task.ContextRefs,
                _boardService.Config,
                _boardService.Config.RepositoryRoot,
                detail.StorageDirPath);

            string fullInitialPrompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
                detail,
                _boardService.Config,
                step.Id,
                stepBodyPrompt,
                worktreePath: step.Workspace == WorkflowWorkspaceMode.ReadOnly ? null : worktreePath,
                branchName: step.Workspace == WorkflowWorkspaceMode.ReadOnly ? null : branchName,
                workspaceMode: step.Workspace.ToString().ToLowerInvariant(),
                tagPromptHints: tagHints,
                promptProfile: promptProfile,
                hydratedContext: hydratedContext,
                vcsCapabilities: _vcsProvider.Capabilities);

            string sessionTitle = TaskPromptBuilder.BuildWorkflowStepSessionTitle(task, step.LocalStepId);
            AdapterLaunchRequest launchRequest = new()
            {
                Task = task,
                SessionTitle = sessionTitle,
                Prompt = fullInitialPrompt,
                ExecutionMode = Enum_ExecutionMode.Workflow,
                RepositoryRoot = _boardService.Config.RepositoryRoot,
                RepositoryId = _boardService.Config.RepositoryId,
                WorktreePath = effectiveWorkingDir,
                ModelOverride = targetModelOverride,
                ReadOnlyMode = step.Workspace == WorkflowWorkspaceMode.ReadOnly,
                PromptTempDirectory = detail.StorageDirPath,
                Tags = [AdapterConsts.TAG_AGENT_BOARD, $"task-{task.Id}", "workflow", $"wf-step-{step.LocalStepId}"]
            };

            AdapterLaunchResult launched = await LaunchWithTimeoutAsync(adapter, launchRequest, cancellationToken)
                .ConfigureAwait(false);

            DateTimeOffset boundAt = DateTimeOffset.UtcNow;
            (bool updatedAfterLaunch, WorkflowRunRecord currentRunAfterLaunch) = _boardService.ExecuteWorkflowTaskTransaction(repo =>
            {
                WorkflowRunRecord? latestRun = _workflowRepository.GetRun(run.RunId);
                WorkflowStepExecutionRecord? latestExec = _workflowRepository.GetStepExecution(exec.ExecutionId);
                TaskItem? latestTask = repo.GetTask(task.Id);
                if (latestRun is null
                    || latestRun.IsTerminal
                    || latestExec is null
                    || IsStepExecutionTerminal(latestExec)
                    || !string.Equals(latestRun.CurrentExecutionId, exec.ExecutionId, StringComparison.Ordinal)
                    || latestTask is null
                    || TaskStateMachine.IsTerminal(latestTask.Status))
                {
                    return (false, latestRun ?? run);
                }

                TaskBoardService.ApplyExecutionContextInTransaction(
                    repo,
                    latestTask,
                    launched.SessionId,
                    launched.SessionTitle,
                    branchName,
                    worktreePath,
                    adapterName: targetAdapterName,
                    model: effectiveModel,
                    stepId: step.Id,
                    nowUtc: boundAt);

                latestExec.SessionId = launched.SessionId;
                latestExec.AdapterName = targetAdapterName;
                latestExec.Model = effectiveModel;
                latestExec.Status = WorkflowStepExecutionStatus.Running;
                _workflowRepository.UpdateStepExecution(latestExec);

                latestRun.SessionId = launched.SessionId;
                latestRun.AdapterName = targetAdapterName;
                latestRun.Model = effectiveModel;
                latestRun.UpdatedAtUtc = boundAt;
                _workflowRepository.UpdateRun(latestRun);
                return (true, latestRun);
            }, r => r.Item1 ? $"workflow_step_dispatched:{taskId}" : null);

            if (updatedAfterLaunch)
            {
                StateProbe.UpdateFromRun(taskId, currentRunAfterLaunch, graph);
            }
            else
            {
                _logger.LogWarning(
                    "工作流运行 {RunId} 步骤 '{StepId}'（Exec={ExecId}）在拉起新会话期间已终结或步骤已切换，放弃写回并尝试中止孤儿会话 {SessionId}",
                    run.RunId,
                    step.Id,
                    exec.ExecutionId,
                    launched.SessionId);
                try
                {
                    if (adapter.IsAvailable)
                    {
                        await adapter.CancelSessionAsync(launched.SessionId, CancellationToken.None).ConfigureAwait(false);
                    }
                }
                catch (Exception cancelEx)
                {
                    _logger.LogWarning(cancelEx, "中止工作流孤儿会话 {SessionId} 时发生异常", launched.SessionId);
                }
            }

            return BuildOperationSuccess(currentRunAfterLaunch, graph, taskId, composed);
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            await taskCoordinator.ReleaseInPlaceOnStepFailureAsync(newlyAcquiredLease, acquiredLease, taskId).ConfigureAwait(false);
            throw;
        }
        catch (Exception ex)
        {
            await taskCoordinator.ReleaseInPlaceOnStepFailureAsync(newlyAcquiredLease, acquiredLease, taskId).ConfigureAwait(false);
            _logger.LogError(ex, "派发工作流步骤 '{StepId}'（工单 #{TaskId}）失败", step.Id, taskId);
            if (markFailedOnError)
            {
                MarkRunAndTaskFailedInTransaction(taskId, run.RunId, exec.ExecutionId, $"派发工作流步骤 '{step.Id}' 失败：{ex.Message}");
            }
            throw;
        }
    }

    private WorkflowTaskOperationResult EnterApprovalWait(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step)
    {
        TaskItem? taskSnapshot = _boardService.GetTaskDetail(taskId)?.Task;
        ComposedWorkflowStepPrompt composed = ComposeStepPrompt(run, graph, step, taskSnapshot);
        DateTimeOffset now = DateTimeOffset.UtcNow;

        _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            TaskItem task = repo.GetTask(taskId)
                ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

            run.Status = WorkflowRunStatus.WaitingApproval;
            run.UpdatedAtUtc = now;
            if (string.IsNullOrWhiteSpace(run.ApprovalNonce))
            {
                run.ApprovalNonce = WorkflowIdGenerator.NewApprovalNonce();
            }

            exec.Status = WorkflowStepExecutionStatus.WaitingApproval;
            _workflowRepository.UpdateStepExecution(exec);
            _workflowRepository.UpdateRun(run);

            if (task.Status != Enum_TaskStatus.Waiting)
            {
                task.WaitResumeStatus = task.Status;
            }

            task.Status = Enum_TaskStatus.Waiting;
            task.WaitKind = Enum_WaitKind.WorkflowApproval;
            task.WaitingSinceUtc = now;
            task.WaitTimeoutAtUtc = null;
            task.WaitingForTaskIds = [];
            task.WaitReason = $"等待工作流审批：{composed.StepTitle}（{step.Id}）";
            task.UpdatedAtUtc = now;

            repo.UpdateTask(task);
            repo.RecordStageTransition(task.Id, Enum_TaskStatus.Waiting, now, task.WaitReason);
            repo.AppendEvent(
                task.Id,
                Enum_EventKind.WaitingStarted,
                $"工作流已进入人工审批门禁（已释放并发执行槽）：{composed.StepTitle}（步骤：{step.Id}）",
                $"RunId={run.RunId}; StepId={step.Id}");
        }, $"task_workflow_approval_waiting:{taskId}");

        StateProbe.UpdateFromRun(taskId, run, graph);
        WaitHub.NotifyExecutionChanged(run.RunId, exec.ExecutionId, taskId);
        return BuildOperationSuccess(run, graph, taskId, composed);
    }

    private async Task<WorkflowTaskOperationResult> StartManagedTestVerifyStepAsync(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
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
                StateProbe.UpdateFromRun(taskId, run, graph);
                ComposedWorkflowStepPrompt existingComposed = ComposeStepPrompt(run, graph, step, task);
                return BuildOperationSuccess(run, graph, taskId, existingComposed);
            }
        }

        bool hasWorkspace = await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false);
        if (!hasWorkspace)
        {
            await AdvanceServerStepAndNotifyAsync(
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
                artifactPath: null).ConfigureAwait(false);

            return await DriveCurrentStepAsync(taskId, run.RunId, cancellationToken).ConfigureAwait(false);
        }

        if (step.RequireCleanCandidate)
        {
            VcsCandidateSnapshot preSnap = await _vcsProvider.CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false);
            if (!preSnap.IsClean)
            {
                string dirtyList = preSnap.DirtyFiles.Count > 0 ? string.Join(", ", preSnap.DirtyFiles.Take(8)) : "存在未提交变更";
                await AdvanceServerStepAndNotifyAsync(
                    taskId,
                    run.RunId,
                    exec.ExecutionId,
                    run.CurrentStepToken!,
                    graph,
                    succeeded: false,
                    verdict: "fail",
                    summary: $"执行托管测试前工作区不干净（requireCleanCandidate=true）：{dirtyList}，请先 git commit 后再重测。",
                    error: "WORKSPACE_DIRTY_BEFORE_TEST",
                    candidateFingerprint: null,
                    testRunId: null,
                    artifactPath: null).ConfigureAwait(false);

                return await DriveCurrentStepAsync(taskId, run.RunId, cancellationToken).ConfigureAwait(false);
            }
        }

        ComposedWorkflowStepPrompt composed = ComposeStepPrompt(run, graph, step, task);
        string? verifyPreset = string.IsNullOrWhiteSpace(composed.RenderedVerifyPreset)
            ? task.VerifyPreset
            : composed.RenderedVerifyPreset.Trim();
        string? filter = string.IsNullOrWhiteSpace(composed.RenderedFilter) ? null : composed.RenderedFilter.Trim();
        string? testTarget = string.IsNullOrWhiteSpace(composed.RenderedTestTarget) ? null : composed.RenderedTestTarget.Trim();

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
            return BuildOperationSuccess(currentRunBeforeEnqueue, graph, taskId, composed);
        }

        StateProbe.UpdateFromRun(taskId, currentRunBeforeEnqueue, graph);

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
            MarkRunAndTaskFailedInTransaction(taskId, run.RunId, exec.ExecutionId, err);
            WorkflowRunRecord latestFailedRun = _workflowRepository.GetRun(run.RunId) ?? run;
            return BuildOperationFailure(latestFailedRun, graph, "TEST_QUEUE_ENQUEUE_FAILED", err, step.Id);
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

        return BuildOperationSuccess(latestRunAfterEnqueue, graph, taskId, composed);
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
                TestRunRecord? finished = await _testQueueService
                    .WaitForCompletionAsync(testRunId, CancellationToken.None)
                    .ConfigureAwait(false);

                if (finished is null)
                {
                    return;
                }

                if (finished.Status == Enum_TestRunStatus.Cancelled)
                {
                    HandleManagedTestCancelled(
                        taskId,
                        testRunId,
                        finished.Summary ?? "托管测试任务已取消。");
                    return;
                }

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
                if (task is not null && await _vcsProvider.HasActiveWorkspaceAsync(task, CancellationToken.None).ConfigureAwait(false))
                {
                    VcsCandidateSnapshot postSnap = await _vcsProvider.CaptureCandidateAsync(task, CancellationToken.None).ConfigureAwait(false);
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

                string summary = extraError ?? finished.Summary ?? (passed ? "托管测试验证通过。" : "托管测试验证未通过。");
                string? error = passed ? null : (extraError ?? finished.ErrorMessage ?? summary);

                StateProbe.EnterServerSideTransition(taskId);
                try
                {
                    bool advanced = await AdvanceServerStepAndNotifyAsync(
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
                        artifactPath: finished.LogFilePath).ConfigureAwait(false);

                    if (advanced)
                    {
                        WorkflowRunRecord? postRun = _workflowRepository.GetRun(runId);
                        if (postRun is not null && !postRun.IsTerminal)
                        {
                            await DriveCurrentStepAsync(taskId, runId, CancellationToken.None).ConfigureAwait(false);
                        }
                    }
                }
                finally
                {
                    StateProbe.ExitServerSideTransition(taskId);
                }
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

    private async Task<bool> ExecuteCommandVerifyStepAsync(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        CancellationToken cancellationToken)
    {
        IReadOnlyList<WorkflowDiagnostic> safetyErrors = WorkflowGuardEvaluator.ValidateCommandStepSafety(step);
        if (safetyErrors.Any(d => !d.IsWarning))
        {
            string err = FormatDiagnostics(safetyErrors);
            return await AdvanceServerStepAndNotifyAsync(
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
                artifactPath: null).ConfigureAwait(false);
        }

        TaskItem task = _boardService.GetTaskDetail(taskId)?.Task
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        bool hasActiveWorkspace = await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false);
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
            return await AdvanceServerStepAndNotifyAsync(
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
                artifactPath: null).ConfigureAwait(false);
        }

        string workingDir = task.WorktreePath!;
        if (!string.IsNullOrWhiteSpace(step.WorkingDirectory))
        {
            if (!WorkflowLibraryStore.TryResolveSandboxedPath(workingDir, step.WorkingDirectory, out string? resolvedWorkDir, out string? dirErr)
                || resolvedWorkDir is null
                || !WorkflowLibraryStore.EnsureNoSymlinkEscape(workingDir, resolvedWorkDir, out dirErr))
            {
                return await AdvanceServerStepAndNotifyAsync(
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
                    artifactPath: null).ConfigureAwait(false);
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
            return await AdvanceServerStepAndNotifyAsync(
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
                artifactPath: null).ConfigureAwait(false);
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

        return await AdvanceServerStepAndNotifyAsync(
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
            artifactPath: null).ConfigureAwait(false);
    }

    private async Task<bool> ExecuteCheckPresetVerifyStepAsync(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        CancellationToken cancellationToken)
    {
        string? resolvedPresetName = WorkflowPromptComposer.RenderCheckPreset(run, graph, step);
        if (string.IsNullOrWhiteSpace(resolvedPresetName))
        {
            return await AdvanceServerStepAndNotifyAsync(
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
                artifactPath: null).ConfigureAwait(false);
        }

        // 安全红线：严禁读取任务 Worktree 内的 .agentboard.json，必须且仅能从主仓库受信任的 _boardService.Config.CheckPresets 读取。
        if (!_boardService.Config.TryGetCheckPreset(resolvedPresetName, out WorkflowCheckPresetConfig? preset) || preset is null)
        {
            return await AdvanceServerStepAndNotifyAsync(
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
                artifactPath: null).ConfigureAwait(false);
        }

        IReadOnlyList<WorkflowDiagnostic> presetSafetyErrors = WorkflowGuardEvaluator.ValidateCheckPresetConfigSafety(
            step.Id,
            resolvedPresetName,
            preset);
        if (presetSafetyErrors.Any(d => !d.IsWarning))
        {
            string err = FormatDiagnostics(presetSafetyErrors);
            return await AdvanceServerStepAndNotifyAsync(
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
                artifactPath: null).ConfigureAwait(false);
        }

        TaskItem task = _boardService.GetTaskDetail(taskId)?.Task
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        bool hasActiveWorkspace = await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false);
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
            return await AdvanceServerStepAndNotifyAsync(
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
                artifactPath: null).ConfigureAwait(false);
        }

        string workingDir = task.WorktreePath!;
        if (!string.IsNullOrWhiteSpace(preset.WorkingDirectory))
        {
            if (!WorkflowLibraryStore.TryResolveSandboxedPath(workingDir, preset.WorkingDirectory, out string? resolvedWorkDir, out string? dirErr)
                || resolvedWorkDir is null
                || !WorkflowLibraryStore.EnsureNoSymlinkEscape(workingDir, resolvedWorkDir, out dirErr))
            {
                return await AdvanceServerStepAndNotifyAsync(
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
                    artifactPath: null).ConfigureAwait(false);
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
            return await AdvanceServerStepAndNotifyAsync(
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
                artifactPath: null).ConfigureAwait(false);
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

        return await AdvanceServerStepAndNotifyAsync(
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
            artifactPath: null).ConfigureAwait(false);
    }

    private async Task<bool> ExecuteCheckVerifyStepAsync(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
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

        return await AdvanceServerStepAndNotifyAsync(
            taskId,
            run.RunId,
            exec.ExecutionId,
            run.CurrentStepToken!,
            graph,
            succeeded: checkResult.Passed,
            verdict: checkResult.Verdict,
            summary: checkResult.Summary,
            error: checkResult.Passed ? null : (checkResult.FailureCode ?? checkResult.Summary),
            candidateFingerprint: checkResult.Passed ? checkCtx.CurrentCandidateFingerprint : null,
            testRunId: null,
            artifactPath: checkResult.ResolvedArtifactPath).ConfigureAwait(false);
    }

    private async Task<WorkflowCheckEvaluationContext> BuildCheckEvaluationContextAsync(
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

        Dictionary<string, string?> stepSessionIds = new(StringComparer.Ordinal);
        List<WorkflowVerifiedTestEvidence> testEvidences = [];
        WorkflowStepExecutionRecord? latestCompletedExec = null;
        WorkflowStepExecutionRecord? latestCompletedReviewExec = null;
        WorkflowStepExecutionRecord? latestCompletedImplExec = null;

        for (int i = 0; i < executions.Count; i++)
        {
            WorkflowStepExecutionRecord ex = executions[i];
            if (ex.Status != WorkflowStepExecutionStatus.Completed
                || string.Equals(ex.ExecutionId, currentExec.ExecutionId, StringComparison.Ordinal))
            {
                continue;
            }

            latestCompletedExec = ex;
            if (!string.IsNullOrWhiteSpace(ex.SessionId))
            {
                stepSessionIds[ex.StepId] = ex.SessionId;
            }

            CompiledWorkflowStep? exStep = graph.FindStep(ex.StepId);
            if (exStep is null)
            {
                continue;
            }

            if (exStep.Kind == WorkflowStepKind.Verify
                && exStep.VerifyMode == WorkflowVerifyMode.TestQueue
                && string.Equals(ex.Verdict, "pass", StringComparison.OrdinalIgnoreCase)
                && !string.IsNullOrWhiteSpace(ex.CandidateFingerprint))
            {
                WorkflowTemplateContext exTplCtx = WorkflowPromptComposer.BuildTemplateContext(run, graph, exStep, BuildComposeOptions(task));
                string? renderedStepPreset = exStep.VerifyPreset is not null
                    ? WorkflowTemplateRenderer.Render(exStep.VerifyPreset, exTplCtx).Trim()
                    : null;
                string effectiveVerifiedPreset = !string.IsNullOrWhiteSpace(renderedStepPreset)
                    ? renderedStepPreset
                    : (!string.IsNullOrWhiteSpace(task.VerifyPreset) ? task.VerifyPreset.Trim() : BoardCoreConsts.VERIFY_PRESET_DEFAULT);
                testEvidences.Add(new WorkflowVerifiedTestEvidence(effectiveVerifiedPreset, ex.CandidateFingerprint, ex.TestRunId));
            }

            if (exStep.Kind == WorkflowStepKind.Agent)
            {
                bool isReviewStep = exStep.EvidenceKind == WorkflowEvidenceKind.Review
                    || exStep.GovernanceBridge is WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit;
                if (isReviewStep)
                {
                    latestCompletedReviewExec = ex;
                }
                else if (exStep.EvidenceKind == WorkflowEvidenceKind.Code
                    || exStep.Workspace == WorkflowWorkspaceMode.Isolated
                    || !string.Equals(exStep.Id, step.Id, StringComparison.Ordinal))
                {
                    latestCompletedImplExec = ex;
                }
            }
        }

        WorkflowTemplateContext tplCtx = composedForExit?.TemplateContext
            ?? WorkflowPromptComposer.BuildTemplateContext(run, graph, step, BuildComposeOptions(task));

        IReadOnlyList<string> requiredOutputs;
        if (composedForExit is not null)
        {
            requiredOutputs = composedForExit.RenderedOutputs
                .Where(o => o.Required)
                .Select(o => o.Path)
                .ToList();
        }
        else if (latestCompletedExec is not null && graph.FindStep(latestCompletedExec.StepId) is { Outputs.Count: > 0 } prevStep)
        {
            WorkflowTemplateContext prevTplCtx = WorkflowPromptComposer.BuildTemplateContext(run, graph, prevStep, BuildComposeOptions(task));
            requiredOutputs = prevStep.Outputs
                .Where(o => o.Required)
                .Select(o => WorkflowTemplateRenderer.Render(o.Path, prevTplCtx))
                .ToList();
        }
        else
        {
            requiredOutputs = [];
        }

        bool isExitConditionMode = advanceRequest is not null;
        string? reviewerSessionId = isExitConditionMode
            ? effectiveSessionId
            : (latestCompletedReviewExec?.SessionId ?? latestCompletedExec?.SessionId);
        string? reviewerFp = isExitConditionMode
            ? (advanceRequest!.CandidateFingerprint ?? (candidateIsClean ? currentFingerprint : null))
            : (latestCompletedReviewExec?.CandidateFingerprint ?? reviewedFingerprint);
        string? explicitVerdict = isExitConditionMode
            ? advanceRequest!.Verdict
            : latestExplicitVerdict;
        IReadOnlyDictionary<string, string>? stepFields = isExitConditionMode
            ? advanceRequest!.Fields
            : latestCompletedExec?.Output?.Fields;
        string? stepOutputText = isExitConditionMode
            ? (advanceRequest!.Output ?? advanceRequest.Summary)
            : (latestCompletedExec?.Output?.Output ?? latestCompletedExec?.Output?.Summary);
        string? defaultArtifactPath = isExitConditionMode
            ? (advanceRequest!.ArtifactPath ?? composedForExit?.RenderedOutputs.FirstOrDefault()?.Path)
            : latestCompletedExec?.Output?.ArtifactPath;

        return new WorkflowCheckEvaluationContext
        {
            TemplateContext = tplCtx,
            CarrierKind = WorkflowCarrierKind.TaskBound,
            StorageDirPath = run.StorageDirPath,
            WorkspaceDirPath = hasActiveWorkspace ? task.WorktreePath : null,
            HasActiveWorkspace = hasActiveWorkspace,
            ExplicitVerdict = explicitVerdict,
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
            StepFields = stepFields,
            StepOutputText = stepOutputText,
            DefaultArtifactPath = defaultArtifactPath,
            CurrentSessionId = reviewerSessionId,
            ImplementationSessionId = latestCompletedImplExec?.SessionId,
            ImplementationStepId = latestCompletedImplExec?.StepId,
            StepSessionIds = stepSessionIds,
            ReviewerCandidateFingerprint = reviewerFp,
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

    private bool SkipConditionalStepAndNotify(
        long taskId,
        string runId,
        string executionId,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step)
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        string reason = $"条件 when ({step.When}) 评估为 false，已自动无副作用跳过步骤 '{step.Id}'。";
        (bool skipped, WorkflowRunRecord? updatedRun) = _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            WorkflowRunRecord? currentRun = _workflowRepository.GetRun(runId);
            if (currentRun is null || currentRun.IsTerminal || !string.Equals(currentRun.CurrentExecutionId, executionId, StringComparison.Ordinal))
            {
                return (false, currentRun);
            }

            WorkflowStepExecutionRecord? currentExec = _workflowRepository.GetStepExecution(executionId);
            if (currentExec is null)
            {
                return (false, currentRun);
            }

            WorkflowAdvanceResult adv = _engine.SkipCurrentStep(currentRun, currentExec, graph, reason, now);
            if (!adv.Succeeded)
            {
                return (false, currentRun);
            }

            if (adv.CompletedExecution is not null)
            {
                _workflowRepository.UpdateStepExecution(adv.CompletedExecution);
            }

            if (adv.NextExecution is not null)
            {
                _workflowRepository.InsertStepExecution(adv.NextExecution);
            }

            _workflowRepository.UpdateRun(currentRun);
            repo.AppendEvent(
                taskId,
                Enum_EventKind.SystemNotice,
                $"工作流步骤 '{step.Id}' 已按 when 条件自动跳过 -> {(currentRun.CurrentStepId ?? currentRun.Status.ToString())}。",
                reason);
            SyncTaskAfterRunTransitionInTransaction(repo, taskId, currentRun, adv.CompletedExecution, now);
            return (true, currentRun);
        }, $"workflow_step_skipped:{taskId}");

        if (skipped && updatedRun is not null)
        {
            if (updatedRun.IsTerminal)
            {
                StateProbe.ClearTask(taskId);
                ClearRunUsageWatermarks(runId);
                TryIndexTerminalWorkflowRunQuietly(updatedRun);
            }
            else
            {
                StateProbe.UpdateFromRun(taskId, updatedRun, graph);
            }
            WaitHub.NotifyExecutionChanged(runId, executionId, taskId);
        }

        return skipped && updatedRun is not null && !updatedRun.IsTerminal;
    }

    private async Task<bool> ExecutePublishStepAsync(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        CancellationToken cancellationToken)
    {
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        TaskItem task = detail.Task;

        if (!await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false))
        {
            return await AdvanceServerStepAndNotifyAsync(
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
                artifactPath: null).ConfigureAwait(false);
        }

        VcsCandidateSnapshot candidate = await _vcsProvider.CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false);
        if (!candidate.IsClean)
        {
            string dirtyList = string.Join(", ", candidate.DirtyFiles.Take(10));
            return await AdvanceServerStepAndNotifyAsync(
                taskId,
                run.RunId,
                exec.ExecutionId,
                run.CurrentStepToken!,
                graph,
                succeeded: false,
                verdict: "publish_failed",
                summary: $"执行 publish 前工作区存在未提交改动：{dirtyList}，请先 git commit 后再试。",
                error: "WORKSPACE_DIRTY_BEFORE_PUBLISH",
                candidateFingerprint: candidate.Fingerprint,
                testRunId: null,
                artifactPath: null).ConfigureAwait(false);
        }

        if (_governanceService is not null)
        {
            try
            {
                _governanceService.EnsureScopeAllowedForDelivery(task, candidate.ChangedPaths, candidate.Fingerprint, notifyParentOnBlock: false);
            }
            catch (Exception ex)
            {
                return await AdvanceServerStepAndNotifyAsync(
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
                    artifactPath: null).ConfigureAwait(false);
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

            return await AdvanceServerStepAndNotifyAsync(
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
                fields: fields).ConfigureAwait(false);
        }

        string errMsg = publishResult.FailureReason ?? $"分阶段发布步骤 '{step.Id}' 失败。";
        return await AdvanceServerStepAndNotifyAsync(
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
            artifactPath: null).ConfigureAwait(false);
    }

    private async Task<bool> ExecuteDeliverStepAsync(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        CancellationToken cancellationToken)
    {
        TaskExecutionCoordinator taskCoordinator = _taskCoordinator
            ?? throw new InvalidOperationException("WorkflowCoordinator 尚未绑定 TaskExecutionCoordinator。");
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        TaskItem task = detail.Task;
        bool isParentWrapUpWithoutWorktree = detail.Subtasks.Count > 0 &&
            string.IsNullOrWhiteSpace(task.WorktreePath) &&
            string.IsNullOrWhiteSpace(task.BranchName);

        ComposedWorkflowStepPrompt composed = ComposeStepPrompt(run, graph, step, task);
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
                    StateProbe.UpdateFromRun(taskId, latestRun, graph);
                }

                return false;
            }

            // 分支交付模式（BranchOnly 或 Auto && !AutoMerge）已直接完成交付 -> 原子结束工作流。
            await AdvanceServerStepAndNotifyAsync(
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
                artifactPath: walkthroughPath).ConfigureAwait(false);
            return false;
        }
        catch (Exception ex) when (ex is not OperationCanceledException || !cancellationToken.IsCancellationRequested)
        {
            _logger.LogWarning(ex, "工作流交付步骤 '{StepId}'（工单 #{TaskId}）未通过交付门禁", step.Id, taskId);
            return await AdvanceServerStepAndNotifyAsync(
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
                artifactPath: null).ConfigureAwait(false);
        }
    }

    private async Task ExecuteDeliverCompleteAsync(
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

        string? validatedWalkthrough = _boardService.PrepareAndValidateWalkthroughForClosure(taskId, walkthroughDocPath, null);
        string? baselineRef = await _vcsProvider.GetBaselineIdAsync(refreshRemote: false, cancellationToken).ConfigureAwait(false);
        DateTimeOffset now = DateTimeOffset.UtcNow;

        TaskItem? doneSnapshotForInPlaceRelease = null;
        _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            WorkflowRunRecord latestRun = _workflowRepository.GetRun(run.RunId) ?? run;
            WorkflowStepExecutionRecord latestExec = _workflowRepository.GetStepExecution(exec.ExecutionId) ?? exec;

            WorkflowAdvanceResult adv = _engine.Advance(latestRun, latestExec, graph, new WorkflowAdvanceRequest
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

            _workflowRepository.UpdateRun(latestRun);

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

        // V4 规则：deliver(complete) 非回滚释原地锁（Status == Done -> treatAsDelivered=true）！
        if (_vcsProvider.Capabilities.UsesInPlaceWorkspace && doneSnapshotForInPlaceRelease is not null)
        {
            if (_testQueueService is not null)
            {
                await _testQueueService
                    .CancelRunsForTaskAsync(taskId, "工作流 deliver(complete) 释放原地工作区前清理残留测试", cancellationToken: cancellationToken)
                    .ConfigureAwait(false);
            }

            bool hasActive = !string.IsNullOrWhiteSpace(doneSnapshotForInPlaceRelease.WorktreePath)
                || await _vcsProvider.HasActiveWorkspaceAsync(doneSnapshotForInPlaceRelease, cancellationToken).ConfigureAwait(false);
            if (hasActive)
            {
                await _vcsProvider.ReleaseIsolationAsync(doneSnapshotForInPlaceRelease, deleteBranch: false, cancellationToken).ConfigureAwait(false);
                _boardService.ClearWorktreeLocation(taskId, "工作流 deliver(complete) 已非回滚释放原地工作区锁。");
            }
        }

        StateProbe.ClearTask(taskId);
        ClearRunUsageWatermarks(run.RunId);
        WaitHub.NotifyExecutionChanged(run.RunId, exec.ExecutionId, taskId);
        string deliverBaseBranch = !string.IsNullOrWhiteSpace(detail.Task.BaseBranchOverride)
            ? detail.Task.BaseBranchOverride.Trim()
            : _boardService.Config.BaseBranch;
        _mergeWaitHub?.NotifyMerged(taskId, baselineRef, deliverBaseBranch, summary);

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
            cancellationToken).ConfigureAwait(false);

        TaskItem? completedSnapshot = _boardService.GetTaskDetail(taskId)?.Task;
        if (completedSnapshot is not null)
        {
            _knowledgeService?.TryIndexTaskQuietly(completedSnapshot);
        }
        WorkflowRunRecord? latestCompletedRun = _workflowRepository.GetRun(run.RunId);
        if (latestCompletedRun is not null && latestCompletedRun.IsTerminal)
        {
            TryIndexTerminalWorkflowRunQuietly(latestCompletedRun);
        }
    }

    private Task<bool> AdvanceServerStepAndNotifyAsync(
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
        IReadOnlyDictionary<string, string>? fields = null)
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        (bool advanced, WorkflowRunRecord? updatedRun) = _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            WorkflowRunRecord? run = _workflowRepository.GetRun(runId);
            if (run is null || run.IsTerminal || !string.Equals(run.CurrentStepToken, stepToken, StringComparison.Ordinal))
            {
                return (false, run);
            }

            WorkflowStepExecutionRecord? exec = _workflowRepository.GetStepExecution(executionId);
            if (exec is null)
            {
                return (false, run);
            }

            WorkflowAdvanceResult adv = _engine.Advance(run, exec, graph, new WorkflowAdvanceRequest
            {
                StepToken = stepToken,
                Succeeded = succeeded,
                Verdict = verdict,
                Summary = summary,
                Error = error,
                CandidateFingerprint = candidateFingerprint,
                TestRunId = testRunId,
                ArtifactPath = artifactPath,
                Fields = fields,
                NowUtc = now
            });

            if (!adv.Succeeded)
            {
                return (false, run);
            }

            if (adv.CompletedExecution is not null)
            {
                _workflowRepository.UpdateStepExecution(adv.CompletedExecution);
            }

            if (adv.NextExecution is not null)
            {
                _workflowRepository.InsertStepExecution(adv.NextExecution);
            }

            _workflowRepository.UpdateRun(run);
            SyncTaskAfterRunTransitionInTransaction(repo, taskId, run, adv.CompletedExecution, now);
            return (true, run);
        }, $"workflow_step_advanced:{taskId}");

        if (advanced && updatedRun is not null)
        {
            StateProbe.UpdateFromRun(taskId, updatedRun, graph);
            if (updatedRun.IsTerminal)
            {
                ClearRunUsageWatermarks(runId);
                TryIndexTerminalWorkflowRunQuietly(updatedRun);
            }
            WaitHub.NotifyExecutionChanged(runId, executionId, taskId);
        }

        return Task.FromResult(advanced && updatedRun is not null && !updatedRun.IsTerminal);
    }

    private void BounceTaskToQueuedForInPlaceContention(
        long taskId,
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        long holderTaskId)
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            IReadOnlyList<TaskItem> allTasks = repo.GetAllTasks();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(t => t.Id);
            TaskItem task = taskById[taskId];

            if (TaskStateMachine.IsTerminal(task.Status))
            {
                return;
            }

            task.Status = TaskBoardService.AreTaskPrerequisitesSatisfied(task, allTasks, taskById)
                ? Enum_TaskStatus.Queued
                : Enum_TaskStatus.Blocked;
            ClearTaskWaitingFields(task);
            task.UpdatedAtUtc = now;

            repo.UpdateTask(task);
            repo.RecordStageTransition(task.Id, task.Status, now, "原地工作区被占用，退回排队释槽");
            repo.AppendEvent(
                task.Id,
                Enum_EventKind.StatusChanged,
                $"工作流步骤 '{step.Id}' 需要进入隔离工作区，但原地备份工作区正被工单 #{holderTaskId} 占用，已立即单事务退回 {task.Status} 释放执行槽，待其释锁后将优先续跑。");
        }, $"task_requeued_inplace_wait:{taskId}");

        StateProbe.UpdateFromRun(taskId, run, graph);
        WaitHub.NotifyTaskChanged(taskId);
    }

    private void BounceTaskToQueuedForAdapterUnavailable(
        long taskId,
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        string reason)
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            IReadOnlyList<TaskItem> allTasks = repo.GetAllTasks();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(t => t.Id);
            TaskItem task = taskById[taskId];
            if (TaskStateMachine.IsTerminal(task.Status))
            {
                return;
            }

            task.Status = TaskBoardService.AreTaskPrerequisitesSatisfied(task, allTasks, taskById)
                ? Enum_TaskStatus.Queued
                : Enum_TaskStatus.Blocked;
            ClearTaskWaitingFields(task);
            task.UpdatedAtUtc = now;

            repo.UpdateTask(task);
            repo.RecordStageTransition(task.Id, task.Status, now, "目标适配器不可用，退回排队");
            repo.AppendEvent(task.Id, Enum_EventKind.StatusChanged, $"{reason} 已退回 {task.Status} 等待适配器恢复。");
        }, $"task_requeued_adapter_unavailable:{taskId}");

        StateProbe.UpdateFromRun(taskId, run, graph);
        WaitHub.NotifyTaskChanged(taskId);
    }

    private void MarkRunAndTaskFailedInTransaction(long taskId, string runId, string executionId, string error)
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            WorkflowRunRecord? run = _workflowRepository.GetRun(runId);
            WorkflowStepExecutionRecord? exec = _workflowRepository.GetStepExecution(executionId);
            if (run is not null && !run.IsTerminal)
            {
                _engine.MarkFailedWithoutConsumingLoop(run, exec, error, now);
                if (exec is not null)
                {
                    _workflowRepository.UpdateStepExecution(exec);
                }

                _workflowRepository.UpdateRun(run);
            }

            TaskItem? task = repo.GetTask(taskId);
            if (task is not null && !TaskStateMachine.IsTerminal(task.Status))
            {
                task.Status = Enum_TaskStatus.Failed;
                task.LastError = error;
                ClearTaskWaitingFields(task);
                task.UpdatedAtUtc = now;
                repo.UpdateTask(task);
                repo.RecordStageTransition(task.Id, Enum_TaskStatus.Failed, now, "工作流步骤执行失败");
                repo.AppendEvent(task.Id, Enum_EventKind.StatusChanged, error);
            }
        }, $"workflow_step_failed:{taskId}");

        StateProbe.ClearTask(taskId);
        ClearRunUsageWatermarks(runId);
        WorkflowRunRecord? failedRunSnapshot = _workflowRepository.GetRun(runId);
        if (failedRunSnapshot is not null && failedRunSnapshot.IsTerminal)
        {
            TryIndexTerminalWorkflowRunQuietly(failedRunSnapshot);
        }
        WaitHub.NotifyExecutionChanged(runId, executionId, taskId);
    }

    private Task<TaskItem> ResumeFailedWorkflowStepAsync(long taskId, CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        DateTimeOffset now = DateTimeOffset.UtcNow;

        (TaskItem updated, WorkflowRunRecord? resumedRun, CompiledWorkflowGraph? graph) =
            _boardService.ExecuteWorkflowTaskTransaction(repo =>
            {
                IReadOnlyList<TaskItem> allTasks = repo.GetAllTasks();
                Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(t => t.Id);
                if (!taskById.TryGetValue(taskId, out TaskItem? task))
                {
                    throw new KeyNotFoundException($"找不到工单 #{taskId}。");
                }

                if (!TaskStateMachine.CanRetry(task.Status))
                {
                    throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {task.Status}，不能重试。");
                }

                WorkflowRunRecord? run = !string.IsNullOrWhiteSpace(task.WorkflowRunId)
                    ? _workflowRepository.GetRun(task.WorkflowRunId)
                    : _workflowRepository.GetLatestRunByTaskId(task.Id);

                if (run is null)
                {
                    // 从未启动过 Run，直接按普通重试回 Queued。
                    task.Status = TaskBoardService.AreTaskPrerequisitesSatisfied(task, allTasks, taskById)
                        ? Enum_TaskStatus.Queued
                        : Enum_TaskStatus.Blocked;
                    task.LastError = null;
                    task.RetryCount = 0;
                    ClearTaskWaitingFields(task);
                    task.UpdatedAtUtc = now;
                    repo.UpdateTask(task);
                    repo.RecordStageTransition(task.Id, task.Status, now, "重新激活工作流工单");
                    repo.AppendEvent(task.Id, Enum_EventKind.Retried, $"工作流工单已重新激活，进入状态：{task.Status}");
                    return (task, (WorkflowRunRecord?)null, (CompiledWorkflowGraph?)null);
                }

                CompiledWorkflowGraph compiledGraph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
                if (run.Status == WorkflowRunStatus.Failed)
                {
                    IReadOnlyList<WorkflowStepExecutionRecord> existingExecs = _workflowRepository.GetStepExecutions(run.RunId);
                    int nextSeq = existingExecs.Count > 0 ? existingExecs.Max(e => e.Sequence) + 1 : 1;
                    WorkflowStartResult resumed = _engine.ResumeFailedStep(run, compiledGraph, nextSeq, now);
                    if (!resumed.Succeeded || resumed.Run is null || resumed.InitialExecution is null)
                    {
                        throw new InvalidOperationException(
                            $"无法从失败步骤恢复工作流 '{run.RunId}'：{FormatDiagnostics(resumed.Diagnostics)}");
                    }

                    _workflowRepository.InsertStepExecution(resumed.InitialExecution);
                    _workflowRepository.UpdateRun(resumed.Run);
                    run = resumed.Run;
                }
                else if (!run.IsTerminal && !string.IsNullOrWhiteSpace(run.CurrentExecutionId))
                {
                    WorkflowStepExecutionRecord? currentExec = _workflowRepository.GetStepExecution(run.CurrentExecutionId);
                    if (currentExec is not null)
                    {
                        _engine.RotateStepToken(run, currentExec, now);
                        _workflowRepository.UpdateStepExecution(currentExec);
                        _workflowRepository.UpdateRun(run);
                    }
                }
                else
                {
                    throw new InvalidOperationException(
                        $"工作流运行 '{run.RunId}' 当前状态为 {run.Status}，不支持 resume_failed_step，请改用 restart_workflow。");
                }

                task.WorkflowRunId = run.RunId;
                task.Status = TaskBoardService.AreTaskPrerequisitesSatisfied(task, allTasks, taskById)
                    ? Enum_TaskStatus.Queued
                    : Enum_TaskStatus.Blocked;
                task.LastError = null;
                task.RetryCount = 0;
                task.LastMergeConflictBaseHash = null;
                task.UpstreamConflictRetryCount = 0;
                ClearTaskWaitingFields(task);
                task.UpdatedAtUtc = now;

                repo.UpdateTask(task);
                repo.RecordStageTransition(task.Id, task.Status, now, $"恢复失败步骤 {run.CurrentStepId}");
                repo.AppendEvent(
                    task.Id,
                    Enum_EventKind.Retried,
                    $"已按 resume_failed_step 恢复工作流运行 {run.RunId}（步骤：{run.CurrentStepId}，保留既有循环计数与产物），进入状态：{task.Status}");
                return (task, run, compiledGraph);
            }, $"task_retried:{taskId}");

        if (resumedRun is not null)
        {
            StateProbe.UpdateFromRun(taskId, resumedRun, graph);
            WaitHub.NotifyExecutionChanged(resumedRun.RunId, null, taskId);
        }

        return Task.FromResult(updated);
    }

    private async Task<TaskItem> RestartWorkflowTaskAsync(long taskId, CancellationToken cancellationToken)
    {
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        TaskItem snapshot = detail.Task;

        if (!TaskStateMachine.CanRetry(snapshot.Status))
        {
            throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {snapshot.Status}，不能重启工作流。");
        }

        // 先中止旧会话并清理残留托管测试，再释放旧隔离工作区（含 InPlaceBackup 锁），避免重启后工作区污染或锁泄漏。
        if (!string.IsNullOrWhiteSpace(snapshot.SessionId) && snapshot.DispatchMode != Enum_SessionDispatchMode.WakeBoundSession)
        {
            await TryCancelSessionSafeAsync(snapshot, snapshot.SessionId, cancellationToken).ConfigureAwait(false);
        }

        if (_testQueueService is not null)
        {
            await _testQueueService
                .CancelRunsForTaskAsync(taskId, "重启工作流释放旧工作区前清理残留测试", cancellationToken: cancellationToken)
                .ConfigureAwait(false);
        }

        if (!string.IsNullOrWhiteSpace(snapshot.WorktreePath)
            || await _vcsProvider.HasActiveWorkspaceAsync(snapshot, cancellationToken).ConfigureAwait(false))
        {
            await _vcsProvider.ReleaseIsolationAsync(
                snapshot,
                deleteBranch: _vcsProvider.Capabilities.SupportsLocalCommit,
                cancellationToken).ConfigureAwait(false);
        }

        DateTimeOffset now = DateTimeOffset.UtcNow;
        (TaskItem updated, string? oldRunId) = _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            IReadOnlyList<TaskItem> allTasks = repo.GetAllTasks();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(t => t.Id);
            TaskItem task = taskById[taskId];

            WorkflowRunRecord? oldRun = !string.IsNullOrWhiteSpace(task.WorkflowRunId)
                ? _workflowRepository.GetRun(task.WorkflowRunId)
                : _workflowRepository.GetActiveRunByTaskId(task.Id);
            if (oldRun is not null && !oldRun.IsTerminal)
            {
                WorkflowStepExecutionRecord? oldExec = string.IsNullOrWhiteSpace(oldRun.CurrentExecutionId)
                    ? null
                    : _workflowRepository.GetStepExecution(oldRun.CurrentExecutionId);
                _engine.Cancel(oldRun, oldExec, "用户选择 restart_workflow 重启工作流。", now);
                if (oldExec is not null)
                {
                    _workflowRepository.UpdateStepExecution(oldExec);
                }

                _workflowRepository.UpdateRun(oldRun);
            }

            if (!string.IsNullOrWhiteSpace(task.SessionId)
                && !task.SessionIds.Contains(task.SessionId, StringComparer.OrdinalIgnoreCase))
            {
                task.SessionIds.Add(task.SessionId);
            }

            task.WorkflowRunId = null;
            task.WorktreePath = null;
            task.BranchName = null;
            task.SessionId = null;
            task.SessionTitle = null;
            task.LastError = null;
            task.RetryCount = 0;
            task.LastMergeConflictBaseHash = null;
            task.UpstreamConflictRetryCount = 0;
            ClearTaskWaitingFields(task);
            task.Status = TaskBoardService.AreTaskPrerequisitesSatisfied(task, allTasks, taskById)
                ? Enum_TaskStatus.Queued
                : Enum_TaskStatus.Blocked;
            task.UpdatedAtUtc = now;

            repo.UpdateTask(task);
            repo.RecordStageTransition(task.Id, task.Status, now, "重启工作流（restart_workflow）");
            repo.AppendEvent(
                task.Id,
                Enum_EventKind.Retried,
                $"已按 restart_workflow 释放旧工作区并清空旧运行上下文，工单进入状态：{task.Status}。");
            return (task, oldRun?.RunId);
        }, $"task_retried:{taskId}");

        StateProbe.ClearTask(taskId);
        if (!string.IsNullOrWhiteSpace(oldRunId))
        {
            WaitHub.NotifyExecutionChanged(oldRunId, null, taskId);
        }
        else
        {
            WaitHub.NotifyTaskChanged(taskId);
        }

        return updated;
    }

    private void SyncTaskAfterRunTransitionInTransaction(
        ITaskRepository repo,
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord? completedExec,
        DateTimeOffset now)
    {
        IReadOnlyList<TaskItem> allTasks = repo.GetAllTasks();
        Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(t => t.Id);
        if (!taskById.TryGetValue(taskId, out TaskItem? task))
        {
            return;
        }

        if (run.Status is WorkflowRunStatus.Escalated or WorkflowRunStatus.Failed)
        {
            if (!TaskStateMachine.IsTerminal(task.Status))
            {
                task.Status = Enum_TaskStatus.Failed;
                task.LastError = run.LastError ?? run.OutcomeSummary ?? $"工作流运行进入 {run.Status} 状态。";
                ClearTaskWaitingFields(task);
                task.UpdatedAtUtc = now;
                repo.UpdateTask(task);
                repo.RecordStageTransition(task.Id, Enum_TaskStatus.Failed, now, $"工作流终止（{run.Status}）");
                repo.AppendEvent(task.Id, Enum_EventKind.StatusChanged, task.LastError, $"RunId={run.RunId}; Status={run.Status}");
            }
            return;
        }

        if (run.Status == WorkflowRunStatus.Completed && task.Status != Enum_TaskStatus.Done)
        {
            task.Status = Enum_TaskStatus.Done;
            task.CompletionSummary = run.OutcomeSummary ?? task.CompletionSummary;
            task.LastError = null;
            ClearTaskWaitingFields(task);
            task.UpdatedAtUtc = now;
            task.CompletedAtUtc = now;
            repo.UpdateTask(task);
            repo.RecordStageTransition(task.Id, Enum_TaskStatus.Done, now, "工作流完成");
            repo.AppendEvent(task.Id, Enum_EventKind.StatusChanged, run.OutcomeSummary ?? "工作流执行完成。");
            _boardService.UnlockEligibleDependentsInTransaction(now);
            return;
        }

        if (completedExec is not null)
        {
            repo.AppendEvent(
                task.Id,
                Enum_EventKind.SystemNotice,
                $"工作流步骤 '{completedExec.StepId}' 已完成（verdict={completedExec.Verdict ?? "-"}），下一节点：{run.CurrentStepId ?? "(终结)"}。",
                $"RunId={run.RunId}; Edge={completedExec.TransitionEdgeKind ?? "-"}");
        }
    }

    private static (string? VerifiedFingerprint, string? ReviewedFingerprint, string? LatestVerdict)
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

    private static bool IsPassingReviewVerdict(string? verdict)
    {
        if (string.IsNullOrWhiteSpace(verdict))
        {
            return false;
        }

        return verdict.Trim().ToLowerInvariant() is "pass" or "passed" or "consensus" or "approved";
    }

    private ComposedWorkflowStepPrompt? TryComposeCurrentStep(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        TaskItem? task)
    {
        if (run.IsTerminal || string.IsNullOrWhiteSpace(run.CurrentStepId))
        {
            return null;
        }

        CompiledWorkflowStep? step = graph.FindStep(run.CurrentStepId);
        return step is null ? null : ComposeStepPrompt(run, graph, step, task);
    }

    private ComposedWorkflowStepPrompt ComposeStepPrompt(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        TaskItem? task,
        bool? hadWorktreeBeforeOverride = null,
        string? worktreePathOverride = null,
        string? branchNameOverride = null,
        HarnessPromptProfile? promptProfileOverride = null)
    {
        HarnessPromptProfile effectiveProfile = promptProfileOverride
            ?? ResolvePromptProfileForStep(run, graph, step, task);
        WorkflowPromptComposeOptions baseOptions = BuildComposeOptions(
            task,
            hadWorktreeBeforeOverride,
            worktreePathOverride,
            branchNameOverride,
            effectiveProfile);

        IReadOnlyList<WorkflowInjectedKnowledgeItem>? injectedKnowledge =
            ResolveStepKnowledgeItems(run, graph, step, task, baseOptions);
        WorkflowPromptComposeOptions finalOptions = injectedKnowledge is { Count: > 0 }
            ? new WorkflowPromptComposeOptions
            {
                AuditSubagentGuidance = baseOptions.AuditSubagentGuidance,
                SubagentGuidance = baseOptions.SubagentGuidance,
                TaskId = baseOptions.TaskId,
                TaskTitle = baseOptions.TaskTitle,
                TaskDescription = baseOptions.TaskDescription,
                TaskBranch = baseOptions.TaskBranch,
                TaskWorktreePath = baseOptions.TaskWorktreePath,
                HadWorktreeBeforeStep = baseOptions.HadWorktreeBeforeStep,
                IsInPlaceWorkspace = baseOptions.IsInPlaceWorkspace,
                InjectedKnowledge = injectedKnowledge,
                KnowledgeMaxBytes = step.Knowledge?.MaxBytes
            }
            : baseOptions;

        return WorkflowPromptComposer.Compose(
            run,
            graph,
            step,
            finalOptions);
    }

    private IReadOnlyList<WorkflowInjectedKnowledgeItem>? ResolveStepKnowledgeItems(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        TaskItem? task,
        WorkflowPromptComposeOptions baseOptions)
    {
        if (_knowledgeService is null || step.Knowledge is not { Enabled: true } kCfg)
        {
            return null;
        }

        try
        {
            string? effectiveQuery = null;
            if (!string.IsNullOrWhiteSpace(kCfg.Query))
            {
                WorkflowTemplateContext ctx = WorkflowPromptComposer.BuildTemplateContext(run, graph, step, baseOptions);
                effectiveQuery = WorkflowTemplateRenderer.Render(kCfg.Query, ctx).Trim();
            }

            if (string.IsNullOrWhiteSpace(effectiveQuery))
            {
                effectiveQuery = !string.IsNullOrWhiteSpace(task?.Title)
                    ? task.Title.Trim()
                    : graph.Name?.Trim();
            }

            if (!string.IsNullOrWhiteSpace(effectiveQuery))
            {
                KnowledgeSearchResult searchResult = _knowledgeService.Search(
                    effectiveQuery,
                    sourceKind: kCfg.SourceKind,
                    limit: kCfg.MaxItems);
                if (searchResult.Hits.Count > 0)
                {
                    return searchResult.Hits
                        .Select(h => new WorkflowInjectedKnowledgeItem(
                            h.SourceKind,
                            h.SourceId,
                            h.Title,
                            h.Snippet,
                            h.Tags))
                        .ToList();
                }
            }

            // 若未指定显式查询且来源为 lesson，则回退返回最近的高价值教训（按 maxItems 上限）
            if (string.IsNullOrWhiteSpace(kCfg.Query)
                && string.Equals(kCfg.SourceKind, "lesson", StringComparison.OrdinalIgnoreCase))
            {
                IReadOnlyList<RepoLesson> recentLessons = _knowledgeService.ListLessons(limit: kCfg.MaxItems);
                if (recentLessons.Count > 0)
                {
                    return recentLessons
                        .Select(l => new WorkflowInjectedKnowledgeItem(
                            "lesson",
                            $"lesson:{l.Id}",
                            l.Title,
                            $"[{l.Category}] {l.Content}",
                            l.Tags.Count > 0 ? string.Join(' ', l.Tags) : null))
                        .ToList();
                }
            }

            return null;
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "工作流步骤 '{StepId}' 检索仓库知识库失败（已安全降级跳过）", step.Id);
            return null;
        }
    }

    private void TryIndexTerminalWorkflowRunQuietly(WorkflowRunRecord run)
    {
        if (_knowledgeService is null || run is null || !run.IsTerminal)
        {
            return;
        }

        try
        {
            IReadOnlyList<WorkflowStepExecutionRecord> executions = _workflowRepository.GetStepExecutions(run.RunId);
            StringBuilder stepSummary = new();
            foreach (WorkflowStepExecutionRecord exec in executions.OrderBy(e => e.Sequence).Take(25))
            {
                stepSummary.Append("- ").Append(exec.StepId)
                    .Append(" (").Append(exec.StepKind).Append(", ").Append(exec.Status);
                if (!string.IsNullOrWhiteSpace(exec.Verdict))
                {
                    stepSummary.Append(", verdict=").Append(exec.Verdict);
                }
                stepSummary.Append(')');
                if (!string.IsNullOrWhiteSpace(exec.Output?.Summary))
                {
                    string s = exec.Output.Summary.Trim();
                    stepSummary.Append(": ").Append(s.Length > 160 ? s[..160] + "..." : s);
                }
                stepSummary.AppendLine();
            }

            _knowledgeService.TryIndexWorkflowRunQuietly(
                runId: run.RunId,
                workflowId: run.WorkflowId,
                workflowName: run.WorkflowName,
                status: run.Status.ToString(),
                taskId: run.TaskId,
                outcomeSummary: run.OutcomeSummary ?? run.LastError,
                stepSummaryText: stepSummary.ToString().Trim());
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "索引终态工作流运行 {RunId} 至知识库失败（已安全忽略）", run.RunId);
        }
    }

    private HarnessPromptProfile ResolvePromptProfileForStep(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        TaskItem? task)
    {
        string? adapterName;
        if (task is not null)
        {
            (string? renderedAdapter, string? renderedModel) = WorkflowPromptComposer.RenderStepRouting(run, graph, step);
            adapterName = ResolveStepAdapterAndModel(task, renderedAdapter, renderedModel).AdapterName;
        }
        else
        {
            (string? renderedAdapter, _) = WorkflowPromptComposer.RenderStepRouting(run, graph, step);
            adapterName = !string.IsNullOrWhiteSpace(renderedAdapter) ? renderedAdapter : run.AdapterName;
        }

        return _promptProfileResolver.ResolveForAdapter(adapterName);
    }

    private WorkflowPromptComposeOptions BuildComposeOptions(
        TaskItem? task,
        bool? hadWorktreeBeforeOverride = null,
        string? worktreePathOverride = null,
        string? branchNameOverride = null,
        HarnessPromptProfile? promptProfile = null)
    {
        HarnessPromptProfile effectiveProfile = promptProfile
            ?? (task is not null
                ? _promptProfileResolver.ResolveForAdapter(TaskBoardService.ResolveCurrentSessionAdapter(task))
                : HarnessPromptProfile.Generic);

        return new WorkflowPromptComposeOptions
        {
            AuditSubagentGuidance = !string.IsNullOrWhiteSpace(effectiveProfile.AuditSubagentGuidance)
                ? effectiveProfile.AuditSubagentGuidance
                : WorkflowPromptComposeOptions.DefaultAuditSubagentGuidance,
            SubagentGuidance = effectiveProfile.SubagentGuidance ?? string.Empty,
            TaskId = task?.Id,
            TaskTitle = task?.Title,
            TaskDescription = task?.Description,
            TaskBranch = branchNameOverride ?? task?.BranchName,
            TaskWorktreePath = worktreePathOverride ?? task?.WorktreePath,
            HadWorktreeBeforeStep = hadWorktreeBeforeOverride,
            IsInPlaceWorkspace = _vcsProvider.Capabilities.UsesInPlaceWorkspace
        };
    }

    private string BuildStepAdvanceInstruction(WorkflowRunRecord run, CompiledWorkflowStep step)
    {
        string repoArg = string.IsNullOrWhiteSpace(_boardService.Config.RepositoryId)
            ? string.Empty
            : $", repoId=\"{_boardService.Config.RepositoryId}\"";
        StringBuilder sb = new();
        sb.AppendLine("### 步骤完成回传约定");
        if (step.Kind == WorkflowStepKind.Decision)
        {
            sb.AppendLine(
                $"完成决策后请调用 `board_workflow_run(action=\"advance\", runId=\"{run.RunId}\", stepToken=\"{run.CurrentStepToken}\", branchName=\"<所选分支>\", summary=\"决策摘要\"{repoArg})`。");
        }
        else
        {
            sb.AppendLine(
                $"完成本步骤后请调用 `board_workflow_run(action=\"advance\", runId=\"{run.RunId}\", stepToken=\"{run.CurrentStepToken}\", summary=\"本步产出摘要\"{repoArg})`（如产出关键文档或审查报告，请附带 `artifactPath` / `verdict`）。");
        }

        return sb.ToString().TrimEnd();
    }

    private async Task<AdapterLaunchResult> LaunchWithTimeoutAsync(
        IHarnessAdapter adapter,
        AdapterLaunchRequest launchRequest,
        CancellationToken cancellationToken)
    {
        int launchTimeoutSeconds = _boardService.Config.DispatchLaunchTimeoutSeconds;
        if (launchTimeoutSeconds > 0)
        {
            using CancellationTokenSource launchCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
            launchCts.CancelAfter(TimeSpan.FromSeconds(launchTimeoutSeconds));
            try
            {
                return await adapter.LaunchSessionAsync(launchRequest, launchCts.Token).ConfigureAwait(false);
            }
            catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
            {
                throw new TimeoutException($"调用 {adapter.Name} 拉起工作流会话超时（超过 {launchTimeoutSeconds} 秒）。");
            }
        }

        return await adapter.LaunchSessionAsync(launchRequest, cancellationToken).ConfigureAwait(false);
    }

    private static bool IsStepExecutionTerminal(WorkflowStepExecutionRecord exec) =>
        exec.Status is WorkflowStepExecutionStatus.Completed
            or WorkflowStepExecutionStatus.Failed
            or WorkflowStepExecutionStatus.Skipped
            or WorkflowStepExecutionStatus.Cancelled;

    private async Task TryCancelSessionSafeAsync(TaskItem task, string sessionId, CancellationToken cancellationToken)
    {
        try
        {
            string adapterName = TaskBoardService.ResolveCurrentSessionAdapter(task, sessionId);
            IHarnessAdapter adapter = _adapterRegistry.Resolve(adapterName);
            if (adapter.IsAvailable)
            {
                await adapter.CancelSessionAsync(sessionId, cancellationToken).ConfigureAwait(false);
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "中止工作流工单 #{TaskId} 旧会话 {SessionId} 时发生异常", task.Id, sessionId);
        }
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

    internal static WorkflowStepWaitSignal BuildStepWaitSignal(
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord targetExecution,
        CompiledWorkflowGraph? preloadedGraph = null)
    {
        string outcome = run.Status switch
        {
            WorkflowRunStatus.Completed => "RUN_COMPLETED",
            WorkflowRunStatus.Escalated => "RUN_ESCALATED",
            WorkflowRunStatus.Failed => "RUN_FAILED",
            WorkflowRunStatus.Cancelled => "RUN_CANCELLED",
            WorkflowRunStatus.WaitingApproval => "APPROVAL_WAITING",
            _ => targetExecution.Status == WorkflowStepExecutionStatus.Failed
                ? "STEP_FAILED"
                : "STEP_COMPLETED"
        };

        WorkflowStepKind? nextStepKind = null;
        if (!string.IsNullOrWhiteSpace(run.CurrentStepId))
        {
            try
            {
                CompiledWorkflowGraph graph = preloadedGraph ?? WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
                nextStepKind = graph.FindStep(run.CurrentStepId)?.Kind;
            }
            catch
            {
                // 忽略反序列化异常。
            }
        }

        return new WorkflowStepWaitSignal
        {
            Outcome = outcome,
            RunId = run.RunId,
            ExecutionId = targetExecution.ExecutionId,
            TaskId = run.TaskId,
            RunStatus = run.Status,
            ExecutionStatus = targetExecution.Status,
            StepId = targetExecution.StepId,
            StepKind = targetExecution.StepKind,
            NextStepId = run.CurrentStepId,
            NextExecutionId = run.CurrentExecutionId,
            NextStepKind = nextStepKind,
            Verdict = targetExecution.Verdict,
            Summary = targetExecution.Output?.Summary ?? run.OutcomeSummary,
            Error = targetExecution.Error ?? run.LastError,
            IsTerminal = run.IsTerminal,
            SignaledAtUtc = DateTimeOffset.UtcNow
        };
    }

    private WorkflowTaskOperationResult BuildOperationSuccess(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        long taskId,
        ComposedWorkflowStepPrompt? promptOverride = null)
    {
        IReadOnlyList<WorkflowStepExecutionRecord> executions = _workflowRepository.GetStepExecutions(run.RunId);
        TaskItem? task = _boardService.GetTaskDetail(taskId)?.Task;
        ComposedWorkflowStepPrompt? prompt = promptOverride ?? TryComposeCurrentStep(run, graph, task);
        return new WorkflowTaskOperationResult(true, run, graph, executions, prompt, []);
    }

    private WorkflowTaskOperationResult BuildOperationFailure(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        string code,
        string message,
        string? stepId = null)
    {
        TaskItem? task = run.TaskId.HasValue ? _boardService.GetTaskDetail(run.TaskId.Value)?.Task : null;
        return new WorkflowTaskOperationResult(
            false,
            run,
            graph,
            _workflowRepository.GetStepExecutions(run.RunId),
            TryComposeCurrentStep(run, graph, task),
            [new WorkflowDiagnostic(code, message, stepId)]);
    }

    private static WorkflowTaskOperationResult FailureResult(IReadOnlyList<WorkflowDiagnostic> diagnostics)
    {
        return new WorkflowTaskOperationResult(false, null, null, [], null, diagnostics);
    }

    private static string FormatDiagnostics(IReadOnlyList<WorkflowDiagnostic> diagnostics)
    {
        return string.Join("；", diagnostics.Select(d => $"[{d.Code}] {d.Message}"));
    }

    private static string TrimOutputSnippet(string? output)
    {
        if (string.IsNullOrWhiteSpace(output))
        {
            return string.Empty;
        }

        string trimmed = output.Trim();
        return trimmed.Length <= 1200 ? trimmed : trimmed[^1200..];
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

    private (string AdapterName, string Model, string? ModelOverride) ResolveStepAdapterAndModel(
        TaskItem task,
        string? stepAdapter,
        string? stepModel)
    {
        string? trimmedAdapter = string.IsNullOrWhiteSpace(stepAdapter) ? null : stepAdapter.Trim();
        string? trimmedModel = string.IsNullOrWhiteSpace(stepModel) ? null : stepModel.Trim();
        if (trimmedAdapter is null && trimmedModel is null)
        {
            return (task.AdapterName, task.Model, null);
        }

        (string resolvedAdapter, string resolvedModel) = _boardService.Config.UserModelTiers.ResolveAdapterAndModel(
            requestedAdapter: trimmedAdapter,
            requestedModel: trimmedModel,
            inheritedTagModel: null,
            defaultAdapter: task.AdapterName,
            defaultModel: task.Model,
            unconfiguredTierFallback: ResolveAdapterTierFallback);

        string? modelOverride = trimmedModel is not null || !string.Equals(resolvedModel, task.Model, StringComparison.OrdinalIgnoreCase)
            ? resolvedModel
            : null;
        return (resolvedAdapter, resolvedModel, modelOverride);
    }

    private string ResolveAdapterTierFallback(string adapterName, string tierKey, string fallbackModel)
    {
        if (_adapterRegistry.TryResolve(adapterName, out IHarnessAdapter? adapter) && adapter is not null)
        {
            return adapter.ResolveUnconfiguredTierFallback(tierKey, fallbackModel);
        }

        return fallbackModel;
    }

    private async Task<AdapterSessionUsage?> TryQueryStepSessionUsageAsync(
        string? adapterName,
        string? sessionId,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(adapterName) || string.IsNullOrWhiteSpace(sessionId) || cancellationToken.IsCancellationRequested)
        {
            return null;
        }

        if (!_adapterRegistry.TryResolve(adapterName.Trim(), out IHarnessAdapter? adapter) || adapter is null)
        {
            return null;
        }

        using CancellationTokenSource timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        timeoutCts.CancelAfter(StepUsageQueryTimeout);
        try
        {
            return await adapter.GetSessionUsageAsync(sessionId.Trim(), timeoutCts.Token).ConfigureAwait(false);
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "采集工作流步骤会话 {SessionId}（{Adapter}）Token 用量失败（已安全忽略）", sessionId, adapterName);
            return null;
        }
    }

    private (string Key, SessionUsageWatermark Watermark)? ApplyStepUsageDeltaInTransaction(
        string runId,
        WorkflowStepExecutionRecord completedExecution,
        string? sessionId,
        string? adapterName,
        AdapterSessionUsage? cumulativeUsage)
    {
        if (cumulativeUsage is null)
        {
            return null;
        }

        long cumInput = Math.Max(0L, cumulativeUsage.InputTokens);
        long cumOutput = Math.Max(0L, cumulativeUsage.OutputTokens);
        long cumCached = Math.Max(0L, cumulativeUsage.CachedTokens);
        decimal cumCost = Math.Max(0m, cumulativeUsage.EstimatedCostUsd);

        string effectiveSessionId = !string.IsNullOrWhiteSpace(completedExecution.SessionId)
            ? completedExecution.SessionId.Trim()
            : (!string.IsNullOrWhiteSpace(sessionId) ? sessionId.Trim() : string.Empty);

        string watermarkKey = $"{runId}|{effectiveSessionId}";
        SessionUsageWatermark baseline;
        if (!string.IsNullOrEmpty(effectiveSessionId)
            && _sessionUsageWatermarks.TryGetValue(watermarkKey, out SessionUsageWatermark? cached))
        {
            baseline = cached;
        }
        else if (!string.IsNullOrEmpty(effectiveSessionId))
        {
            // 服务重启后从已落盘的同 SessionId 完成步骤重建累计基线，杜绝重复计数。
            long priorIn = 0L;
            long priorOut = 0L;
            long priorCached = 0L;
            decimal priorCost = 0m;
            foreach (WorkflowStepExecutionRecord prev in _workflowRepository.GetStepExecutions(runId))
            {
                if (string.Equals(prev.ExecutionId, completedExecution.ExecutionId, StringComparison.Ordinal))
                {
                    continue;
                }

                if (prev.Status == WorkflowStepExecutionStatus.Completed
                    && !string.IsNullOrWhiteSpace(prev.SessionId)
                    && string.Equals(prev.SessionId.Trim(), effectiveSessionId, StringComparison.Ordinal))
                {
                    priorIn += Math.Max(0L, prev.InputTokens);
                    priorOut += Math.Max(0L, prev.OutputTokens);
                    priorCached += Math.Max(0L, prev.CachedTokens);
                    priorCost += Math.Max(0m, prev.EstimatedCostUsd);
                }
            }

            baseline = new SessionUsageWatermark(priorIn, priorOut, priorCached, priorCost);
        }
        else
        {
            baseline = new SessionUsageWatermark(0L, 0L, 0L, 0m);
        }

        long deltaIn = Math.Max(0L, cumInput - baseline.InputTokens);
        long deltaOut = Math.Max(0L, cumOutput - baseline.OutputTokens);
        long deltaCached = Math.Max(0L, cumCached - baseline.CachedTokens);
        decimal deltaCost = Math.Max(0m, cumCost - baseline.EstimatedCostUsd);

        completedExecution.InputTokens = deltaIn;
        completedExecution.OutputTokens = deltaOut;
        completedExecution.CachedTokens = deltaCached;
        completedExecution.EstimatedCostUsd = deltaCost;
        completedExecution.UsageSource = !string.IsNullOrWhiteSpace(cumulativeUsage.Source)
            ? cumulativeUsage.Source.Trim()
            : (!string.IsNullOrWhiteSpace(cumulativeUsage.AdapterName)
                ? cumulativeUsage.AdapterName.Trim()
                : (string.IsNullOrWhiteSpace(adapterName) ? null : adapterName.Trim()));

        if (string.IsNullOrEmpty(effectiveSessionId))
        {
            return null;
        }

        SessionUsageWatermark updatedWatermark = new(
            InputTokens: Math.Max(baseline.InputTokens, cumInput),
            OutputTokens: Math.Max(baseline.OutputTokens, cumOutput),
            CachedTokens: Math.Max(baseline.CachedTokens, cumCached),
            EstimatedCostUsd: Math.Max(baseline.EstimatedCostUsd, cumCost));

        return (watermarkKey, updatedWatermark);
    }

    private void ClearRunUsageWatermarks(string runId)
    {
        if (string.IsNullOrWhiteSpace(runId))
        {
            return;
        }

        string prefix = $"{runId}|";
        foreach (string key in _sessionUsageWatermarks.Keys)
        {
            if (key.StartsWith(prefix, StringComparison.Ordinal))
            {
                _sessionUsageWatermarks.TryRemove(key, out _);
            }
        }
    }

    public void Dispose()
    {
        foreach (SemaphoreSlim gate in _runAdvanceGates.Values)
        {
            try
            {
                gate.Dispose();
            }
            catch
            {
                // Ignore dispose errors on shutdown
            }
        }

        _runAdvanceGates.Clear();
    }

    public static string BuildWaitWorkflowStepCommand(string runId, string executionId, string? repoId = null)
    {
        string serverUrl = Environment.GetEnvironmentVariable("AGENTBOARD_SERVER_URL")
            ?? $"http://{BoardCoreConsts.DEFAULT_HOST}:{BoardCoreConsts.DEFAULT_PORT}";
        List<string> args =
        [
            "--wait-workflow-step",
            runId,
            "--execution-id",
            executionId,
            "--server-url",
            serverUrl
        ];
        if (!string.IsNullOrWhiteSpace(repoId))
        {
            args.Add("--repo-id");
            args.Add(repoId);
        }

        return ServerHostCommandResolver.ResolveCurrent().FormatCommandLine([.. args]);
    }
}
