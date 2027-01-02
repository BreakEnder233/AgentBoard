using System.Collections.Concurrent;
using System.Globalization;
using System.Text;
using System.Text.Json;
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
using AgentBoard.Protocol;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Services;

/// <summary>
/// 编译期门禁令牌：由 <see cref="WorkflowCoordinator"/> 最外层公共入口在获取 <c>_runAdvanceGates[runId]</c> 后签发，
/// 内部 <c>*UnderGateAsync(..., RunGateToken gate)</c> 方法凭此令牌静态保证绝不二次获锁，彻底根治 <see cref="SemaphoreSlim"/> 重入自死锁。
/// </summary>
public readonly record struct RunGateToken(string RunId);

public sealed record WorkflowSpliceOperationResult(
    bool Succeeded,
    bool Replayed,
    string? SpliceId,
    string RunId,
    long? TaskId,
    int GraphVersionBefore,
    int GraphVersionAfter,
    string? CanonicalBrickRef,
    string? InsertedDomainId,
    string? InsertedEntryStepId,
    IReadOnlyList<string> InsertedStepIds,
    bool AnchorIsSubflowDomain,
    bool AutoAttachedBeforeCheckpoint,
    IReadOnlyList<WorkflowDiagnostic> Diagnostics,
    WorkflowRunRecord? Run = null,
    CompiledWorkflowGraph? Graph = null);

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
    DateTimeOffset UpdatedAtUtc,
    long? TaskRevision = null,
    WorkflowApprovalMode ApprovalMode = WorkflowApprovalMode.RequiredHuman);

public sealed class WorkflowRetryStepRequest
{
    public string? StepId { get; init; }
    public string? Reason { get; init; }
    public OrchestratorCallerIdentity? Caller { get; init; }
    public long? ExpectedTaskRevision { get; init; }
}

public sealed class WorkflowOrchestratorApprovalRequest
{
    public required bool Approved { get; init; }
    public string? Note { get; init; }
    public IReadOnlyList<string>? ApprovedScopes { get; init; }
    public required OrchestratorCallerIdentity Caller { get; init; }
    public long? ExpectedTaskRevision { get; init; }
}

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
    private readonly TaskLedgerService? _taskLedgerService;
    private readonly RepoKnowledgeService? _knowledgeService;
    private readonly TaskSteeringService? _steeringService;
    private readonly TaskMessageService? _messageService;
    private readonly WorkflowResourceLockManager _resourceLockManager;
    private readonly string _globalWorkflowsRoot;
    private readonly ILogger<WorkflowCoordinator> _logger;
    private readonly ConcurrentDictionary<string, RefCountedAsyncLock> _runAdvanceGates = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, RefCountedRunCts> _runCancellationSources = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, string> _sessionWorkingDirs = new(StringComparer.Ordinal);
    private readonly CancellationTokenSource _disposeCts = new();
    private readonly WorkflowStepUsageBackfillService _usageBackfillService;
    private readonly WorkflowStepPromptBuilder _promptBuilder;
    private readonly WorkflowVerifyStepExecutor _verifyExecutor;
    private readonly WorkflowPublishDeliverExecutor _publishDeliverExecutor;
    private IWorkflowRecipeDraftResolver? _draftResolver;

    // 保留静态字段供既有契约测试校验步骤用量查询超时（真源位于 WorkflowStepUsageBackfillService）。
    internal static readonly TimeSpan StepUsageQueryTimeout = WorkflowStepUsageBackfillService.StepUsageQueryTimeout;

    public int ActiveAdvanceGateCount => _runAdvanceGates.Count;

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
        RepoKnowledgeService? knowledgeService = null,
        WorkflowResourceLockManager? resourceLockManager = null,
        TaskSteeringService? steeringService = null,
        WorkflowDraftService? draftService = null,
        TaskMessageService? messageService = null)
    {
        _boardService = boardService ?? throw new ArgumentNullException(nameof(boardService));
        _workflowRepository = workflowRepository ?? throw new ArgumentNullException(nameof(workflowRepository));
        _vcsProvider = vcsProvider ?? throw new ArgumentNullException(nameof(vcsProvider));
        _adapterRegistry = adapterRegistry ?? throw new ArgumentNullException(nameof(adapterRegistry));
        _promptProfileResolver = promptProfileResolver ?? throw new ArgumentNullException(nameof(promptProfileResolver));
        _deliveryGateService = deliveryGateService ?? throw new ArgumentNullException(nameof(deliveryGateService));
        WaitHub = waitHub ?? throw new ArgumentNullException(nameof(waitHub));
        ArgumentNullException.ThrowIfNull(processRunner);
        _globalWorkflowsRoot = globalWorkflowsRoot ?? throw new ArgumentNullException(nameof(globalWorkflowsRoot));
        _logger = logger ?? throw new ArgumentNullException(nameof(logger));
        _testQueueService = testQueueService;
        _governanceService = governanceService;
        _storageService = storageService;
        _tagService = tagService;
        _taskLedgerService = taskLedgerService;
        _knowledgeService = knowledgeService;
        _steeringService = steeringService;
        _messageService = messageService;
        _resourceLockManager = resourceLockManager ?? new WorkflowResourceLockManager();
        if (draftService is not null)
        {
            _draftResolver = new WorkflowDraftServiceRecipeResolver(draftService);
        }

        GraphResolver = new WorkflowGraphResolver(_boardService.Repository, CreateLibraryStore);
        StateProbe = new WorkflowRuntimeStateProbe(_workflowRepository, CreateLibraryStore, _resourceLockManager, GraphResolver);
        _boardService.AttachWorkflowRuntimeStateProbe(StateProbe);
        _deliveryGateService.AttachWorkflowPolicyRuntime(_workflowRepository, GraphResolver, _tagService);
        _boardService.AttachWorkflowRecipeCompiler(CompileTaskWorkflowRecipe);
        _boardService.AttachTaskPolicyValidator(_deliveryGateService.ValidateTaskPolicyForCreateOrUpdate);
        _governanceService?.AttachScopePolicyValidator(_deliveryGateService.ValidateScopeExpansionPolicy);

        _usageBackfillService = new WorkflowStepUsageBackfillService(
            _boardService,
            _workflowRepository,
            _adapterRegistry,
            _logger,
            _disposeCts.Token);

        _promptBuilder = new WorkflowStepPromptBuilder(
            _boardService,
            _workflowRepository,
            _vcsProvider,
            _promptProfileResolver,
            ResolveStepAdapterAndModel,
            _logger,
            _knowledgeService);

        _verifyExecutor = new WorkflowVerifyStepExecutor(
            _boardService,
            _workflowRepository,
            _engine,
            StateProbe,
            WaitHub,
            _resourceLockManager,
            _vcsProvider,
            processRunner,
            _promptBuilder,
            new WorkflowVerifyCoordinatorCallbacks(
                AdvanceServerStepUnderGateAsync,
                DriveCurrentStepUnderGateAsync,
                OnManagedTestCompletedAsync,
                TryPrepareCandidateBeforeWorkflowGateAsync,
                MarkRunAndTaskFailedInTransaction,
                BuildOperationSuccess,
                BuildOperationFailure),
            _logger,
            _testQueueService,
            _governanceService,
            _disposeCts.Token);

        _publishDeliverExecutor = new WorkflowPublishDeliverExecutor(
            _boardService,
            _workflowRepository,
            _engine,
            StateProbe,
            WaitHub,
            _resourceLockManager,
            _vcsProvider,
            _adapterRegistry,
            _deliveryGateService,
            _promptBuilder,
            new WorkflowPublishDeliverCallbacks(
                () => _taskCoordinator,
                AdvanceServerStepUnderGateAsync,
                ScheduleAsyncDriveAfterMergeFail,
                TryPrepareCandidateBeforeWorkflowGateAsync,
                ClearRunUsageWatermarks),
            _logger,
            _testQueueService,
            _governanceService,
            _storageService,
            mergeWaitHub,
            _taskLedgerService,
            _knowledgeService);

        _testQueueService?.SetWorkflowTestCancelHandler(HandleManagedTestCancelled);
    }

    public void AttachDraftService(WorkflowDraftService draftService)
    {
        ArgumentNullException.ThrowIfNull(draftService);
        _draftResolver = new WorkflowDraftServiceRecipeResolver(draftService);
    }

    public IWorkflowGraphResolver GraphResolver { get; }
    public WorkflowRuntimeStateProbe StateProbe { get; }
    public WorkflowWaitHub WaitHub { get; }
    public WorkflowResourceLockManager ResourceLockManager => _resourceLockManager;
    public IWorkflowRunRepository RunRepository => _workflowRepository;

    /// <summary>
    /// 协调者升级/唤醒事件（R2-P0-1 事件解耦）：在进入 WaitingApproval、Escalated、Failed 或子代理上报 tool_script 工具故障时
    /// 于事务锁外发射结构化事件，供上层事件总线订阅唤醒协调者，零编译依赖 ParentEscalationCoordinator。
    /// </summary>
    public event Action<ParentEscalationEvent>? OrchestratorEscalationRaised;

    private CompiledTaskWorkflowRecipe CompileTaskWorkflowRecipe(string recipeJson, TaskItem? existingTask)
    {
        RecipeCompiler compiler = new(CreateLibraryStore(), CreateSkillStore(), _draftResolver);
        RecipeCompileResult compiled = compiler.CompileFromJson(recipeJson);
        if (!compiled.Succeeded || compiled.Graph is null
            || string.IsNullOrWhiteSpace(compiled.CanonicalRecipeJson)
            || string.IsNullOrWhiteSpace(compiled.CompiledGraphJson)
            || string.IsNullOrWhiteSpace(compiled.CompiledSha256))
        {
            throw new InvalidOperationException(
                $"Dynamic Recipe 编译校验失败：{FormatDiagnostics(compiled.Diagnostics)}");
        }

        return new CompiledTaskWorkflowRecipe(
            compiled.CanonicalRecipeJson,
            compiled.CompiledGraphJson,
            compiled.CompiledSha256,
            compiled.Graph.WorkflowId);
    }

    private static bool ShouldEnforceReadOnlyBaselineGuard(CompiledWorkflowStep step, WorkflowWorkspaceMode effectiveWorkspace)
    {
        return effectiveWorkspace == WorkflowWorkspaceMode.ReadOnly
            || step.Kind == WorkflowStepKind.Decision;
    }

    /// <summary>
    /// 为工作流工单原单重开（reopen）精准解析历史可写作者会话 ID，
    /// 绝不把只读独立评审会话或只读辅助步骤会话误当成可写作者热续跑。
    /// </summary>
    public string? TryResolvePreferredReopenAuthorSessionId(long taskId, string? workflowRunId)
    {
        WorkflowRunRecord? run = !string.IsNullOrWhiteSpace(workflowRunId)
            ? _workflowRepository.GetRun(workflowRunId.Trim())
            : _workflowRepository.GetLatestRunByTaskId(taskId);
        if (run is null)
        {
            return null;
        }

        // 1. 优先非评审且非只读的显式 author 槽或最近使用的可写槽位
        if (run.SessionSlots.TryGetValue("author", out WorkflowSessionSlot? authorSlot)
            && !authorSlot.IsReviewRole
            && authorSlot.WorkspaceMode != WorkflowWorkspaceMode.ReadOnly
            && !string.IsNullOrWhiteSpace(authorSlot.SessionId))
        {
            return authorSlot.SessionId.Trim();
        }

        WorkflowSessionSlot? latestWritableSlot = run.SessionSlots.Values
            .Where(s => !s.IsReviewRole
                && s.WorkspaceMode != WorkflowWorkspaceMode.ReadOnly
                && !string.IsNullOrWhiteSpace(s.SessionId))
            .OrderByDescending(s => s.LastUsedAtUtc)
            .FirstOrDefault();
        if (latestWritableSlot is not null)
        {
            return latestWritableSlot.SessionId.Trim();
        }

        // 2. 回退：倒序扫描历史执行记录，按编译图筛选最近一次非只读且非评审的 Agent 施工步骤会话
        CompiledWorkflowGraph? graph = null;
        try
        {
            graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
        }
        catch
        {
            // 编译图异常时安全降级返回 null（交由 TaskBoardService 兜底筛选）
        }

        if (graph is null)
        {
            return null;
        }

        IReadOnlyList<WorkflowStepExecutionRecord> executions = _workflowRepository.GetStepExecutions(run.RunId);
        for (int i = executions.Count - 1; i >= 0; i--)
        {
            WorkflowStepExecutionRecord ex = executions[i];
            if (string.IsNullOrWhiteSpace(ex.SessionId))
            {
                continue;
            }

            CompiledWorkflowStep? exStep = graph.FindStep(ex.StepId);
            if (exStep is null || exStep.Kind != WorkflowStepKind.Agent)
            {
                continue;
            }

            if (exStep.Workspace == WorkflowWorkspaceMode.ReadOnly || IsIndependentReviewRoleStep(graph, exStep))
            {
                continue;
            }

            return ex.SessionId.Trim();
        }

        return null;
    }

    private static void RemoveSessionSlotsBySessionIds(WorkflowRunRecord run, IReadOnlySet<string> sessionIds)
    {
        if (sessionIds.Count == 0 || run.SessionSlots.Count == 0)
        {
            return;
        }

        List<string> staleSlotKeys = run.SessionSlots
            .Where(kv => !string.IsNullOrWhiteSpace(kv.Value.SessionId) && sessionIds.Contains(kv.Value.SessionId.Trim()))
            .Select(kv => kv.Key)
            .ToList();
        foreach (string key in staleSlotKeys)
        {
            run.SessionSlots.Remove(key);
        }
    }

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

    /// <summary>
    /// 组装工单启动与治理策略预检共享的有效工作流输入：
    /// 1) 保留工单显式传入的 <see cref="TaskItem.WorkflowInputs"/>；
    /// 2) 未显式指定 <c>verifyPreset</c> 时继承 <see cref="TaskItem.VerifyPreset"/>；
    /// 3) 当工单显式指定模型（<see cref="TaskItem.ModelSource"/> 非 <c>default</c>）且未在 <c>workflowInputs</c> 中覆盖时，
    ///    自动向 <c>implementModel</c>/<c>fixModel</c> 透传工单模型，并向 <c>reviewModel</c> 在不降级模板默认评审档位的前提下透传
    ///    （防止 <c>--model pro</c> 被 <c>builtin:direct-feature</c> 默认 <c>flash</c> 静默降级）。
    /// </summary>
    public static Dictionary<string, string> BuildEffectiveTaskWorkflowInputs(
        CompiledWorkflowGraph graph,
        TaskItem task)
    {
        ArgumentNullException.ThrowIfNull(graph);
        ArgumentNullException.ThrowIfNull(task);

        Dictionary<string, string> effective = task.WorkflowInputs is { Count: > 0 }
            ? new Dictionary<string, string>(task.WorkflowInputs, StringComparer.Ordinal)
            : new Dictionary<string, string>(StringComparer.Ordinal);

        if (graph.Inputs.ContainsKey("verifyPreset")
            && !effective.ContainsKey("verifyPreset")
            && !string.IsNullOrWhiteSpace(task.VerifyPreset))
        {
            effective["verifyPreset"] = task.VerifyPreset.Trim();
        }

        bool hasExplicitTaskModel = !string.IsNullOrWhiteSpace(task.Model)
            && !string.IsNullOrWhiteSpace(task.ModelSource)
            && !string.Equals(task.ModelSource.Trim(), BoardCoreConsts.MODEL_SOURCE_DEFAULT, StringComparison.OrdinalIgnoreCase);

        if (hasExplicitTaskModel)
        {
            string explicitModel = TaskModelSourceHelper.TryParseTierModelSource(task.ModelSource, out string tierKey)
                ? tierKey
                : task.Model.Trim();

            foreach (string codingInputKey in new[] { "implementModel", "fixModel" })
            {
                if (graph.Inputs.ContainsKey(codingInputKey) && !effective.ContainsKey(codingInputKey))
                {
                    effective[codingInputKey] = explicitModel;
                }
            }

            if (graph.Inputs.TryGetValue("reviewModel", out WorkflowInputSpec? reviewInput)
                && !effective.ContainsKey("reviewModel"))
            {
                int defaultRank = GetModelTierRank(reviewInput.Default);
                int taskRank = GetModelTierRank(explicitModel);
                if (defaultRank <= 0 || taskRank <= 0 || taskRank >= defaultRank)
                {
                    effective["reviewModel"] = explicitModel;
                }
            }
        }

        return effective;
    }

    private static int GetModelTierRank(string? modelOrTier)
    {
        if (string.IsNullOrWhiteSpace(modelOrTier))
        {
            return 0;
        }

        return modelOrTier.Trim().ToLowerInvariant() switch
        {
            "lite" => 1,
            "flash" => 2,
            "pro" => 3,
            _ => 0
        };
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
    /// 只读判断工作流工单下一步所需的宿主资源锁是否可用（供调度器与休眠恢复前置门禁调用）。
    /// </summary>
    public bool IsNextStepResourceLockAvailable(TaskItem task, out string? contentionReason)
    {
        ArgumentNullException.ThrowIfNull(task);
        return !StateProbe.TryGetResourceLockContentionReason(task, out contentionReason);
    }

    /// <summary>
    /// 解析工作流工单下一步需要的全部目标 Adapter（含 <c>kind: parallel</c> 全部活跃分支）。
    /// 当下一步为服务端步骤（verify / deliver / publish / approval）时 requiresAdapter=false。
    /// </summary>
    public IReadOnlyList<string> ResolveNextStepAdapters(TaskItem task, out bool requiresAdapter)
    {
        ArgumentNullException.ThrowIfNull(task);

        WorkflowRuntimeStateProbe.TaskWorkflowProbeSnapshot? snapshot = StateProbe.GetSnapshot(task.Id);
        if (snapshot is not null)
        {
            if (snapshot.CurrentStepKind is WorkflowStepKind.Agent or WorkflowStepKind.Decision)
            {
                requiresAdapter = true;
                (string? stepAdapter, string? stepModel) = ResolveSnapshotStepRouting(snapshot);
                return [ResolveStepAdapterAndModel(task, stepAdapter, stepModel).AdapterName];
            }

            if (snapshot.CurrentStepKind == WorkflowStepKind.Parallel)
            {
                List<string> branchAdapters = ResolveActiveParallelAdaptersForTask(task, snapshot);
                requiresAdapter = branchAdapters.Count > 0;
                return branchAdapters;
            }

            requiresAdapter = false;
            return [];
        }

        if (!task.HasWorkflowRecipe && string.IsNullOrWhiteSpace(task.WorkflowId))
        {
            requiresAdapter = false;
            return [];
        }

        try
        {
            WorkflowEntryMetadata? entryMeta = GraphResolver.ResolveEntryMetadata(task);
            if (entryMeta is null || entryMeta.EntryAdapters.Count == 0)
            {
                requiresAdapter = false;
                return [];
            }

            List<string> adapters = [];
            foreach (WorkflowEntryAdapterSpec spec in entryMeta.EntryAdapters)
            {
                string resolved = ResolveStepAdapterAndModel(task, spec.Adapter, spec.Model).AdapterName;
                if (!adapters.Contains(resolved, StringComparer.OrdinalIgnoreCase))
                {
                    adapters.Add(resolved);
                }
            }

            requiresAdapter = adapters.Count > 0;
            return adapters;
        }
        catch
        {
            requiresAdapter = false;
            return [];
        }
    }

    private List<string> ResolveActiveParallelAdaptersForTask(
        TaskItem task,
        WorkflowRuntimeStateProbe.TaskWorkflowProbeSnapshot snapshot)
    {
        List<string> adapters = [];
        try
        {
            WorkflowRunRecord? activeRun = _workflowRepository.GetRun(snapshot.RunId);
            if (activeRun is not null && !activeRun.IsTerminal && !string.IsNullOrWhiteSpace(activeRun.CurrentStepId))
            {
                CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(activeRun);
                CompiledWorkflowStep? parallelStep = graph.FindStep(activeRun.CurrentStepId);
                if (parallelStep?.Kind == WorkflowStepKind.Parallel)
                {
                    foreach (WorkflowActiveParallelBranch ab in activeRun.ActiveParallelBranches.Where(b => !b.IsTerminal))
                    {
                        CompiledWorkflowParallelBranch? branchDef = parallelStep.ParallelBranches.FirstOrDefault(
                            b => string.Equals(b.CompiledBranchId, ab.CompiledBranchId, StringComparison.Ordinal));
                        string? renderedAdapter = ab.AdapterName;
                        string? renderedModel = ab.Model;
                        if (branchDef is not null)
                        {
                            (renderedAdapter, renderedModel) = WorkflowPromptComposer.RenderStepRouting(
                                activeRun,
                                graph,
                                branchDef.ToSyntheticAgentStep(parallelStep.Next));
                        }

                        string resolved = ResolveStepAdapterAndModel(task, renderedAdapter, renderedModel).AdapterName;
                        if (!adapters.Contains(resolved, StringComparer.OrdinalIgnoreCase))
                        {
                            adapters.Add(resolved);
                        }
                    }

                    return adapters;
                }
            }
        }
        catch
        {
            // 退回探针缓存的适配器列表。
        }

        if (snapshot.ActiveParallelAdapters is { Count: > 0 })
        {
            foreach (string rawAdapter in snapshot.ActiveParallelAdapters)
            {
                string resolved = ResolveStepAdapterAndModel(task, rawAdapter, null).AdapterName;
                if (!adapters.Contains(resolved, StringComparer.OrdinalIgnoreCase))
                {
                    adapters.Add(resolved);
                }
            }
        }

        return adapters;
    }

    /// <summary>
    /// 查询工单当前活跃并行步骤（<c>kind: parallel</c>）全部未终结分支的会话与适配器清单（供休眠/巡检/取消使用）。
    /// </summary>
    public IReadOnlyList<(string BranchId, string SessionId, string AdapterName)> GetActiveParallelBranchSessions(long taskId)
    {
        WorkflowRunRecord? run = _workflowRepository.GetActiveRunByTaskId(taskId);
        if (run is null || run.IsTerminal || run.ActiveParallelBranches.Count == 0)
        {
            return [];
        }

        TaskItem? task = _boardService.GetTaskDetail(taskId)?.Task;
        List<(string BranchId, string SessionId, string AdapterName)> results = [];
        foreach (WorkflowActiveParallelBranch branch in run.ActiveParallelBranches)
        {
            if (branch.IsTerminal || string.IsNullOrWhiteSpace(branch.SessionId))
            {
                continue;
            }

            string sid = branch.SessionId.Trim();
            string adapterName = !string.IsNullOrWhiteSpace(branch.AdapterName)
                ? branch.AdapterName.Trim()
                : (task is not null
                    ? TaskBoardService.ResolveCurrentSessionAdapter(task, sid)
                    : _boardService.Config.DefaultAdapter);
            results.Add((branch.CompiledBranchId, sid, adapterName));
        }

        return results;
    }

    /// <summary>
    /// 解析工作流工单下一步需要的目标 Adapter（供 TaskExecutionCoordinator.CanDispatchTask 检查可用性）。
    /// 当下一步为服务端步骤（verify / deliver / approval）时 requiresAdapter=false。
    /// </summary>
    public string? ResolveNextStepAdapter(TaskItem task, out bool requiresAdapter)
    {
        IReadOnlyList<string> adapters = ResolveNextStepAdapters(task, out requiresAdapter);
        return adapters.Count > 0 ? adapters[0] : null;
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
        ComposedWorkflowStepPrompt? prompt = _promptBuilder.TryComposeCurrentStep(run, graph, task);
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
        ComposedWorkflowStepPrompt composed = _promptBuilder.ComposeStepPrompt(run, graph, step, task);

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
            UpdatedAtUtc: run.UpdatedAtUtc,
            TaskRevision: task?.Revision,
            ApprovalMode: step.ApprovalMode);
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
                if (!detail.Task.HasWorkflowRecipe && string.IsNullOrWhiteSpace(detail.Task.WorkflowId))
                {
                    string err = $"工单 #{detail.Task.Id} 为 Workflow 模式但未配置 WorkflowId 或 WorkflowRecipe。";
                    _boardService.MarkBlockedOrFailed(detail.Task.Id, err, isBlockedReport: false);
                    return FailureResult([new WorkflowDiagnostic("WORKFLOW_ID_MISSING", err)]);
                }

                WorkflowGraphResolveResult resolved = GraphResolver.ResolveForTask(detail.Task);
                if (!resolved.Succeeded || resolved.Graph is null)
                {
                    string workflowLabel = detail.Task.HasWorkflowRecipe
                        ? $"recipe:{detail.Task.CompiledRecipeSha256 ?? detail.Task.WorkflowId ?? detail.Task.Id.ToString()}"
                        : (detail.Task.WorkflowId?.Trim() ?? "-");
                    string err = $"工作流 '{workflowLabel}' 解析/编译校验失败：{FormatDiagnostics(resolved.Diagnostics)}";
                    _boardService.MarkBlockedOrFailed(detail.Task.Id, err, isBlockedReport: false);
                    return FailureResult(resolved.Diagnostics);
                }

                CompiledWorkflowGraph graph = resolved.Graph;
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

                Dictionary<string, string> startInputs = BuildEffectiveTaskWorkflowInputs(graph, detail.Task);

                WorkflowStartResult startResult = _engine.StartRun(graph, new WorkflowStartOptions
                {
                    CarrierKind = WorkflowCarrierKind.TaskBound,
                    TaskId = detail.Task.Id,
                    RepoId = _boardService.Config.RepositoryId,
                    StorageDirPath = storageDir,
                    Inputs = startInputs,
                    AdapterName = detail.Task.AdapterName,
                    Model = detail.Task.Model,
                    NowUtc = DateTimeOffset.UtcNow,
                    SkillResolver = CreateSkillStore()
                });

                if (!startResult.Succeeded || startResult.Run is null || startResult.InitialExecution is null)
                {
                    string err = $"启动工作流 '{graph.WorkflowId}' 失败：{FormatDiagnostics(startResult.Diagnostics)}";
                    _boardService.MarkBlockedOrFailed(detail.Task.Id, err, isBlockedReport: false);
                    return FailureResult(startResult.Diagnostics);
                }

                WorkflowRunRecord newRun = startResult.Run;
                WorkflowStepExecutionRecord initialExec = startResult.InitialExecution;
                CompiledWorkflowGraph effectiveGraph = WorkflowRuntimeEngine.DeserializeCompiledGraph(newRun);

                _boardService.ExecuteWorkflowTaskTransaction(repo =>
                {
                    TaskItem task = repo.GetTask(detail.Task.Id)
                        ?? throw new KeyNotFoundException($"找不到工单 #{detail.Task.Id}。");
                    _workflowRepository.InsertRun(newRun);
                    _workflowRepository.InsertStepExecution(initialExec);
                    if (startResult.BranchExecutions is { Count: > 0 })
                    {
                        foreach (WorkflowStepExecutionRecord branchExec in startResult.BranchExecutions)
                        {
                            _workflowRepository.InsertStepExecution(branchExec);
                        }
                    }
                    task.WorkflowRunId = newRun.RunId;
                    task.UpdatedAtUtc = newRun.CreatedAtUtc;
                    repo.UpdateTask(task);
                    repo.AppendEvent(
                        task.Id,
                        Enum_EventKind.SystemNotice,
                        $"已启动工作流运行 {newRun.RunId}（{newRun.WorkflowId}，入口步骤：{newRun.CurrentStepId}）。",
                        $"RunId={newRun.RunId}; WorkflowId={newRun.WorkflowId}");
                }, $"workflow_run_started:{detail.Task.Id}");

                StateProbe.UpdateFromRun(detail.Task.Id, newRun, effectiveGraph);
                activeRun = newRun;
            }
            else
            {
                StateProbe.UpdateFromRun(detail.Task.Id, activeRun);
            }

            CancellationToken observedEffectiveCt = cancellationToken;
            try
            {
                return await ExecuteUnderAdvanceGateAsync(
                    activeRun.RunId,
                    (gate, effectiveCt) => DriveCurrentStepUnderGateAsync(detail.Task.Id, activeRun.RunId, gate, effectiveCt),
                    cancellationToken,
                    linkRunCancellation: true,
                    onEffectiveTokenBound: token => observedEffectiveCt = token).ConfigureAwait(false);
            }
            catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested && observedEffectiveCt.IsCancellationRequested)
            {
                _logger.LogInformation(
                    "工作流工单 #{TaskId} 派发因运行取消令牌或停机信号干净退出（Run={RunId}）。",
                    detail.Task.Id,
                    activeRun.RunId);
                return FailureResult([new WorkflowDiagnostic("WORKFLOW_RUN_CANCELLED", "工作流运行已被取消或重置回排队。")]);
            }
        }
        finally
        {
            StateProbe.ExitServerSideTransition(claimedTask.Id);
        }
    }

    /// <summary>
    /// 引用计数每运行取消源：确保在锁外调用 <see cref="CancellationTokenSource.Cancel"/>，且仅在所有在途步骤释放引用后才释放底层 CTS。
    /// </summary>
    private sealed class RefCountedRunCts
    {
        private readonly CancellationTokenSource _cts = new();
        private readonly Lock _sync = new();
        private int _refCount;
        private bool _retired;
        private bool _disposed;

        public bool TryAddRef(out CancellationToken token)
        {
            lock (_sync)
            {
                if (_retired || _disposed)
                {
                    token = default;
                    return false;
                }

                _refCount++;
                token = _cts.Token;
                return true;
            }
        }

        public void CancelAndRetire()
        {
            bool shouldCancel = false;
            lock (_sync)
            {
                _retired = true;
                if (!_disposed)
                {
                    _refCount++;
                    shouldCancel = true;
                }
            }

            if (shouldCancel)
            {
                try
                {
                    _cts.Cancel();
                }
                catch (ObjectDisposedException)
                {
                    // 已释放忽略。
                }
                finally
                {
                    ReleaseRef();
                }
            }
        }

        public void Retire()
        {
            bool shouldDispose = false;
            lock (_sync)
            {
                _retired = true;
                if (_refCount == 0 && !_disposed)
                {
                    _disposed = true;
                    shouldDispose = true;
                }
            }

            if (shouldDispose)
            {
                _cts.Dispose();
            }
        }

        public void ReleaseRef()
        {
            bool shouldDispose = false;
            lock (_sync)
            {
                if (_refCount > 0)
                {
                    _refCount--;
                }

                if (_retired && _refCount == 0 && !_disposed)
                {
                    _disposed = true;
                    shouldDispose = true;
                }
            }

            if (shouldDispose)
            {
                _cts.Dispose();
            }
        }
    }

    private RefCountedRunCts AcquireRunCancellationEntry(string runId, out CancellationToken token)
    {
        while (true)
        {
            RefCountedRunCts entry = _runCancellationSources.GetOrAdd(runId, static _ => new RefCountedRunCts());
            if (entry.TryAddRef(out token))
            {
                return entry;
            }

            _runCancellationSources.TryRemove(new KeyValuePair<string, RefCountedRunCts>(runId, entry));
        }
    }

    private void CancelRunExecutionToken(string? runId)
    {
        if (string.IsNullOrWhiteSpace(runId))
        {
            return;
        }

        if (_runCancellationSources.TryRemove(runId, out RefCountedRunCts? entry))
        {
            entry.CancelAndRetire();
        }
    }

    private void RetireRunCancellationToken(string? runId)
    {
        if (string.IsNullOrWhiteSpace(runId))
        {
            return;
        }

        if (_runCancellationSources.TryRemove(runId, out RefCountedRunCts? entry))
        {
            entry.Retire();
        }
    }

    private RefCountedAsyncLock AcquireAdvanceGate(string runId)
    {
        while (true)
        {
            RefCountedAsyncLock gate = _runAdvanceGates.GetOrAdd(runId, static _ => new RefCountedAsyncLock());
            if (gate.TryAddRef())
            {
                return gate;
            }

            _runAdvanceGates.TryRemove(new KeyValuePair<string, RefCountedAsyncLock>(runId, gate));
        }
    }

    private Task<T> ExecuteUnderAdvanceGateAsync<T>(
        string runId,
        Func<RunGateToken, Task<T>> action,
        CancellationToken cancellationToken)
        => ExecuteUnderAdvanceGateAsync(runId, (gate, _) => action(gate), cancellationToken, linkRunCancellation: false);

    private async Task<T> ExecuteUnderAdvanceGateAsync<T>(
        string runId,
        Func<RunGateToken, CancellationToken, Task<T>> action,
        CancellationToken cancellationToken,
        bool linkRunCancellation,
        Action<CancellationToken>? onEffectiveTokenBound = null)
    {
        RefCountedAsyncLock advanceGate = AcquireAdvanceGate(runId);
        RefCountedRunCts? runCtsEntry = null;
        CancellationTokenSource? linkedCts = null;
        CancellationToken effectiveCt = cancellationToken;
        bool enteredSemaphore = false;
        try
        {
            if (linkRunCancellation)
            {
                runCtsEntry = AcquireRunCancellationEntry(runId, out CancellationToken runToken);
                linkedCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken, _disposeCts.Token, runToken);
                effectiveCt = linkedCts.Token;
            }

            onEffectiveTokenBound?.Invoke(effectiveCt);

            await advanceGate.WaitAsync(effectiveCt).ConfigureAwait(false);
            enteredSemaphore = true;
            return await action(new RunGateToken(runId), effectiveCt).ConfigureAwait(false);
        }
        finally
        {
            if (enteredSemaphore)
            {
                advanceGate.ReleaseSemaphore();
            }

            linkedCts?.Dispose();
            runCtsEntry?.ReleaseRef();

            bool shouldRetire = false;
            try
            {
                WorkflowRunRecord? afterRun = _workflowRepository.GetRun(runId);
                shouldRetire = afterRun is null || afterRun.IsTerminal;
            }
            catch
            {
                // 仓库读取异常时不提前回收，待后续调用或 Dispose 清理。
            }

            if (shouldRetire)
            {
                advanceGate.MarkRetired();
                _runAdvanceGates.TryRemove(new KeyValuePair<string, RefCountedAsyncLock>(runId, advanceGate));
                ClearRunUsageWatermarks(runId);
            }

            advanceGate.ReleaseRef();
        }
    }

    public Task<WorkflowTaskOperationResult> AdvanceFromAgentAsync(
        string runId,
        WorkflowAdvanceRequest request,
        CancellationToken cancellationToken)
    {
        return AdvanceFromAgentAsync(runId, request, faultKind: null, cancellationToken);
    }

    public Task<WorkflowTaskOperationResult> AdvanceFromAgentAsync(
        string runId,
        WorkflowAdvanceRequest request,
        string? faultKind,
        CancellationToken cancellationToken = default)
    {
        ArgumentNullException.ThrowIfNull(request);
        return ExecuteUnderAdvanceGateAsync(
            runId,
            (gate, effectiveCt) => AdvanceFromAgentUnderGateAsync(runId, request, faultKind, gate, effectiveCt),
            cancellationToken,
            linkRunCancellation: true);
    }

    public Task<WorkflowSpliceOperationResult> SpliceAsync(
        string runId,
        WorkflowSpliceRequest request,
        CancellationToken cancellationToken = default)
    {
        return SpliceAsync(runId, request, caller: null, cancellationToken);
    }

    public Task<WorkflowSpliceOperationResult> SpliceAsync(
        string runId,
        WorkflowSpliceRequest request,
        OrchestratorCallerIdentity? caller,
        CancellationToken cancellationToken = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(runId);
        ArgumentNullException.ThrowIfNull(request);
        return ExecuteUnderAdvanceGateAsync(
            runId.Trim(),
            gate => SpliceUnderGateAsync(runId.Trim(), request, caller, gate, cancellationToken),
            cancellationToken);
    }

    public Task<WorkflowTaskOperationResult> RetryStepAsync(
        string runId,
        WorkflowRetryStepRequest request,
        CancellationToken cancellationToken = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(runId);
        ArgumentNullException.ThrowIfNull(request);
        return ExecuteUnderAdvanceGateAsync(
            runId.Trim(),
            (gate, effectiveCt) => RetryStepUnderGateAsync(runId.Trim(), request, gate, effectiveCt),
            cancellationToken,
            linkRunCancellation: true);
    }

    public Task<WorkflowTaskOperationResult> ResolveApprovalByOrchestratorAsync(
        string runId,
        WorkflowOrchestratorApprovalRequest request,
        CancellationToken cancellationToken = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(runId);
        ArgumentNullException.ThrowIfNull(request);
        return ExecuteUnderAdvanceGateAsync(
            runId.Trim(),
            (gate, effectiveCt) => ResolveApprovalByOrchestratorUnderGateAsync(runId.Trim(), request, gate, effectiveCt),
            cancellationToken,
            linkRunCancellation: true);
    }

    public Task CancelRunAsync(
        string runId,
        string reason,
        CancellationToken cancellationToken = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(runId);
        return ExecuteUnderAdvanceGateAsync<int>(
            runId.Trim(),
            gate =>
            {
                CancelRunUnderGate(runId.Trim(), reason, gate);
                return Task.FromResult(0);
            },
            cancellationToken);
    }

    public Task OnManagedTestCompletedAsync(
        long taskId,
        string runId,
        string executionId,
        string stepToken,
        string testRunId,
        TestRunRecord finished,
        CancellationToken cancellationToken = default)
    {
        return ExecuteUnderAdvanceGateAsync<int>(
            runId,
            async (gate, effectiveCt) =>
            {
                await _verifyExecutor.CompleteManagedTestUnderGateAsync(
                    taskId,
                    runId,
                    executionId,
                    stepToken,
                    testRunId,
                    finished,
                    gate,
                    effectiveCt).ConfigureAwait(false);
                return 0;
            },
            cancellationToken,
            linkRunCancellation: true);
    }

    private void ScheduleAsyncDriveAfterMergeFail(long taskId, string runId)
    {
        if (_disposeCts.IsCancellationRequested || _boardService.Runtime.HibernateActive)
        {
            return;
        }

        // 在 Task.Run 之前同步登记在途派发与服务端流转深度，杜绝休眠排空或孤儿巡检抢跑。
        TaskExecutionCoordinator? taskCoordinator = _taskCoordinator;
        taskCoordinator?.MarkDispatchInFlight(taskId);
        StateProbe.EnterServerSideTransition(taskId);

        _ = Task.Run(async () =>
        {
            CancellationToken ct = _disposeCts.Token;
            CancellationToken observedEffectiveCt = ct;
            try
            {
                if (ct.IsCancellationRequested || _boardService.Runtime.HibernateActive)
                {
                    return;
                }

                if (IsTaskNoLongerEligibleForMergeFailDrive(taskId))
                {
                    return;
                }

                await ExecuteUnderAdvanceGateAsync<int>(
                    runId,
                    async (gate, effectiveCt) =>
                    {
                        if (effectiveCt.IsCancellationRequested || _boardService.Runtime.HibernateActive)
                        {
                            return 0;
                        }

                        if (IsTaskNoLongerEligibleForMergeFailDrive(taskId))
                        {
                            return 0;
                        }

                        await DriveCurrentStepUnderGateAsync(taskId, runId, gate, effectiveCt).ConfigureAwait(false);
                        return 0;
                    },
                    ct,
                    linkRunCancellation: true,
                    onEffectiveTokenBound: token => observedEffectiveCt = token).ConfigureAwait(false);
            }
            catch (OperationCanceledException) when (
                ct.IsCancellationRequested
                || observedEffectiveCt.IsCancellationRequested
                || _boardService.Runtime.HibernateActive
                || (_workflowRepository.GetRun(runId)?.IsTerminal == true)
                || IsTaskNoLongerEligibleForMergeFailDrive(taskId))
            {
                // 服务停机、运行取消令牌触发（如并发回队/重启/取消）、休眠或运行已终结期间干净退出，绝不误标 Failed。
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "工作流工单 #{TaskId} 合并失败后异步驱动 onMergeFail 步骤异常（Run={RunId}）", taskId, runId);
                try
                {
                    if (!IsTaskNoLongerEligibleForMergeFailDrive(taskId)
                        && !_boardService.Runtime.HibernateActive)
                    {
                        _boardService.MarkBlockedOrFailed(taskId, $"驱动 onMergeFail 步骤失败：{ex.Message}", isBlockedReport: false);
                    }
                }
                catch
                {
                    // 忽略二次错误
                }
            }
            finally
            {
                StateProbe.ExitServerSideTransition(taskId);
                taskCoordinator?.UnmarkDispatchInFlight(taskId);
            }
        });
    }

    private bool IsTaskNoLongerEligibleForMergeFailDrive(long taskId)
    {
        TaskItem? task = _boardService.GetTaskDetail(taskId)?.Task;
        return task is null
            || TaskStateMachine.IsTerminal(task.Status)
            || task.Status == Enum_TaskStatus.Queued
            || (task.Status == Enum_TaskStatus.Waiting && task.WaitKind == Enum_WaitKind.UserPaused);
    }

    private async Task<WorkflowTaskOperationResult> AdvanceFromAgentUnderGateAsync(
        string runId,
        WorkflowAdvanceRequest request,
        string? faultKind,
        RunGateToken gate,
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

        if (currentStep.Kind == WorkflowStepKind.Parallel)
        {
            return await AdvanceParallelBranchUnderGateAsync(
                runId,
                taskId,
                initialRun,
                graph,
                currentStep,
                request,
                faultKind,
                gate,
                cancellationToken).ConfigureAwait(false);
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

        string? effectiveFaultKind = ResolveEffectiveFaultKind(faultKind, request.Fields);
        if (string.Equals(effectiveFaultKind, "tool_script", StringComparison.OrdinalIgnoreCase))
        {
            return HandleToolScriptFaultHandoffUnderGate(
                taskId,
                runId,
                initialRun,
                graph,
                currentStep,
                request,
                effectiveFaultKind!);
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

            // 6-VCS InteractiveCli 只读步骤（含 kind: decision 与无隔离工作区的 inherit 默认只读防线）零篡改强校验：严禁在 read_only / decision 步骤改动源码树。
            WorkflowWorkspaceMode advanceEffectiveWorkspace = currentStep.Workspace == WorkflowWorkspaceMode.Inherit
                ? (!string.IsNullOrWhiteSpace(detail.Task.WorktreePath) ? WorkflowWorkspaceMode.Isolated : WorkflowWorkspaceMode.ReadOnly)
                : currentStep.Workspace;
            if (ShouldEnforceReadOnlyBaselineGuard(currentStep, advanceEffectiveWorkspace) && _governanceService is not null)
            {
                string roScopeKey = $"wf:{initialRun.RunId}:{initialRun.CurrentExecutionId}";
                ReadOnlyWorkspaceVerificationResult roCheck = _governanceService.VerifyReadOnlyWorkspaceUntampered(
                    taskId,
                    roScopeKey,
                    throwOnViolation: false);
                if (!roCheck.Passed)
                {
                    return BuildOperationFailure(
                        initialRun,
                        graph,
                        "READ_ONLY_WORKSPACE_MUTATED",
                        roCheck.ViolationMessage ?? $"只读工作流步骤 '{currentStep.Id}' 检测到源码树发生未授权篡改，已拒绝推进。",
                        currentStep.Id);
                }

                _governanceService.ClearReadOnlyWorkspaceBaseline(roScopeKey);
            }

            // 若当前 agent 步骤配置了退出门禁（exitConditions），在执行 governanceBridge 与状态机推进前先做确定性拦截。
            if (currentStep.Kind == WorkflowStepKind.Agent && currentStep.ExitConditions is { Checks.Count: > 0 } exitConds)
            {
                ComposedWorkflowStepPrompt composedForExit = _promptBuilder.ComposeStepPrompt(initialRun, graph, currentStep, detail.Task);
                WorkflowCheckEvaluationContext exitCheckCtx = await _verifyExecutor.BuildCheckEvaluationContextAsync(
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

                            WorkflowExitRejectionOutcome outcome = WorkflowExitConditionHelper.ApplyRejection(
                                run,
                                exec,
                                currentStep.Id,
                                maxRejections,
                                exitCheckResult.Summary,
                                rejectNow);

                            _workflowRepository.UpdateStepExecution(exec);
                            _workflowRepository.UpdateRun(run);
                            if (outcome.Escalated)
                            {
                                SyncTaskAfterRunTransitionInTransaction(repo, taskId, run, exec, rejectNow);
                            }
                            else
                            {
                                repo.AppendEvent(
                                    taskId,
                                    Enum_EventKind.SystemNotice,
                                    $"步骤 '{currentStep.Id}' 退出门禁未通过（第 {outcome.RejectionCount}/{maxRejections} 次原地拒绝，StepToken 保持不变）：{exitCheckResult.Summary}",
                                    $"RunId={run.RunId}; StepId={currentStep.Id}; Rejections={outcome.RejectionCount}/{maxRejections}");
                            }

                            return (run, outcome.RejectionCount, outcome.Escalated, outcome.EscalationMessage);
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
                    IReadOnlyList<WorkflowDiagnostic> rejectionDiagnostics = WorkflowExitConditionHelper.BuildRejectionDiagnostics(
                        currentStep.Id,
                        rejectionCount,
                        maxRejections,
                        escalated,
                        escalationMessage,
                        exitCheckResult.Summary);
                    if (escalated)
                    {
                        _resourceLockManager.ReleaseAllForRun(runId);
                        ClearRunUsageWatermarks(runId);
                        _promptBuilder.TryIndexTerminalWorkflowRunQuietly(rejectedRun);
                        WaitHub.NotifyExecutionChanged(runId, previousExecIdForReject, taskId);
                        RaiseTerminalFailureEscalationIfNeeded(taskId, rejectedRun, currentStep.Id, previousExecIdForReject);
                        return new WorkflowTaskOperationResult(
                            false,
                            rejectedRun,
                            graph,
                            _workflowRepository.GetStepExecutions(runId),
                            CurrentPrompt: null,
                            Diagnostics: rejectionDiagnostics);
                    }

                    return new WorkflowTaskOperationResult(
                        false,
                        rejectedRun,
                        graph,
                        _workflowRepository.GetStepExecutions(runId),
                        _promptBuilder.TryComposeCurrentStep(rejectedRun, graph, detail.Task),
                        Diagnostics: rejectionDiagnostics);
                }
            }

            // 若当前步骤配置且启用了 governanceBridge，先同步方案/评审/父单审计治理记录，再进入单事务推进。
            WorkflowGovernanceBridgeOutcome bridgeOutcome = new();
            if (currentStep.GovernanceBridge != WorkflowGovernanceBridge.None)
            {
                ComposedWorkflowStepPrompt composed = _promptBuilder.ComposeStepPrompt(initialRun, graph, currentStep, detail.Task);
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
                ? await _usageBackfillService.TryQueryStepSessionUsageAsync(effectiveAdapterName, effectiveSessionId, cancellationToken).ConfigureAwait(false)
                : null;

            // 步骤成功且声明 checkpoint: after | both 时，在事务前捕获幂等 AfterCheckpointId。
            string? afterCheckpointId = currentExecSnapshot.AfterCheckpointId;
            if (request.Succeeded
                && string.IsNullOrWhiteSpace(afterCheckpointId)
                && currentStep.Checkpoint is WorkflowCheckpointMode.After or WorkflowCheckpointMode.Both)
            {
                afterCheckpointId = await _promptBuilder.TrySaveAfterCheckpointAsync(
                    detail.Task,
                    initialRun,
                    graph,
                    currentStep,
                    cancellationToken).ConfigureAwait(false);
            }

            // 非评审槽自写 contextPrefix 或 record_lesson（含 pinned 知识）时，在事务外重算最新 StablePrefixSha256，
            // 仅刷新该槽位自身哈希，避免自造冷启，同时严格保护评审槽及其他槽位的跨轮安全轮转。
            (string? selfRefreshSlotKey, string? refreshedStablePrefixSha256) = TryComputeSelfWrittenStablePrefixRefresh(
                initialRun,
                graph,
                currentStep,
                detail.Task,
                effectiveSessionId,
                request.Succeeded);

            string previousExecutionId = initialRun.CurrentExecutionId;
            DateTimeOffset advanceNow = request.NowUtc ?? DateTimeOffset.UtcNow;
            (WorkflowAdvanceResult adv,
                WorkflowRunRecord updatedRun,
                CompiledWorkflowGraph latestGraph,
                (string Key, WorkflowSessionUsageWatermark Watermark)? pendingWatermark,
                bool recordedZeroTokens) =
                _boardService.ExecuteWorkflowTaskTransaction(repo =>
            {
                WorkflowRunRecord run = _workflowRepository.GetRun(runId)
                    ?? throw new KeyNotFoundException($"找不到工作流运行 '{runId}'。");
                int expectedGraphVersion = run.GraphVersion;
                string? expectedExecId = run.CurrentExecutionId;
                CompiledWorkflowGraph txGraph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
                WorkflowStepExecutionRecord exec = string.IsNullOrWhiteSpace(run.CurrentExecutionId)
                    ? throw new InvalidOperationException($"工作流运行 '{runId}' 没有活跃步骤执行记录。")
                    : _workflowRepository.GetStepExecution(run.CurrentExecutionId)
                      ?? throw new InvalidOperationException($"找不到步骤执行记录 '{run.CurrentExecutionId}'。");

                // 事务内先计算本步 usage delta 装入 WorkflowAdvanceRequest 再调 _engine.Advance，确保预算判定包含本步消耗。
                WorkflowStepUsageDeltaResult usageDelta = _usageBackfillService.ComputeStepUsageDeltaInTransaction(
                    run.RunId,
                    exec,
                    effectiveSessionId,
                    effectiveAdapterName,
                    cumulativeUsage);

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
                    NowUtc = advanceNow,
                    InputTokensDelta = usageDelta.InputTokensDelta,
                    OutputTokensDelta = usageDelta.OutputTokensDelta,
                    CachedTokensDelta = usageDelta.CachedTokensDelta,
                    EstimatedCostUsdDelta = usageDelta.EstimatedCostUsdDelta,
                    UsageSource = usageDelta.UsageSource,
                    MetricsJson = request.MetricsJson,
                    BeforeCheckpointId = request.BeforeCheckpointId ?? exec.BeforeCheckpointId,
                    AfterCheckpointId = request.AfterCheckpointId ?? afterCheckpointId
                };

                WorkflowAdvanceResult advanceResult = _engine.Advance(run, exec, txGraph, enrichedRequest);
                if (!advanceResult.Succeeded)
                {
                    return (advanceResult, run, txGraph, ((string Key, WorkflowSessionUsageWatermark Watermark)?)null, false);
                }

                if (advanceResult.CompletedExecution is not null)
                {
                    _workflowRepository.UpdateStepExecution(advanceResult.CompletedExecution);
                }

                if (advanceResult.NextExecution is not null)
                {
                    _workflowRepository.InsertStepExecution(advanceResult.NextExecution);
                }

                if (advanceResult.NextBranchExecutions is { Count: > 0 })
                {
                    foreach (WorkflowStepExecutionRecord nextBranch in advanceResult.NextBranchExecutions)
                    {
                        _workflowRepository.InsertStepExecution(nextBranch);
                    }
                }

                if (!string.IsNullOrWhiteSpace(selfRefreshSlotKey)
                    && !string.IsNullOrWhiteSpace(refreshedStablePrefixSha256)
                    && !run.IsTerminal
                    && run.SessionSlots.TryGetValue(selfRefreshSlotKey, out WorkflowSessionSlot? txSlot)
                    && !txSlot.IsReviewRole
                    && string.Equals(txSlot.SessionId, effectiveSessionId, StringComparison.OrdinalIgnoreCase))
                {
                    txSlot.StablePrefixSha256 = refreshedStablePrefixSha256;
                }

                _workflowRepository.UpdateRunWithCasOrThrow(run, expectedGraphVersion, expectedExecId);
                SyncTaskAfterRunTransitionInTransaction(repo, taskId, run, advanceResult.CompletedExecution, advanceNow);
                bool zeroTokens = usageDelta.InputTokensDelta == 0
                    && usageDelta.OutputTokensDelta == 0
                    && usageDelta.CachedTokensDelta == 0
                    && usageDelta.EstimatedCostUsdDelta == 0m;
                return (advanceResult, run, txGraph, usageDelta.NextWatermark, zeroTokens);
            }, $"workflow_step_advanced:{taskId}");

            if (!adv.Succeeded)
            {
                return new WorkflowTaskOperationResult(
                    false,
                    updatedRun,
                    latestGraph,
                    _workflowRepository.GetStepExecutions(runId),
                    _promptBuilder.TryComposeCurrentStep(updatedRun, latestGraph, _boardService.GetTaskDetail(taskId)?.Task),
                    adv.Error is not null ? [adv.Error] : [new WorkflowDiagnostic("ADVANCE_FAILED", "推进工作流失败。")]);
            }

            if (pendingWatermark.HasValue && !updatedRun.IsTerminal)
            {
                _usageBackfillService.RecordWatermark(pendingWatermark.Value.Key, pendingWatermark.Value.Watermark);
            }

            _resourceLockManager.ReleaseByExecution(runId, previousExecutionId);
            if (recordedZeroTokens
                && currentStep.Kind is WorkflowStepKind.Agent or WorkflowStepKind.Decision
                && !string.IsNullOrWhiteSpace(effectiveSessionId))
            {
                _usageBackfillService.ScheduleAsyncTokenBackfillIfNeeded(
                    taskId,
                    runId,
                    previousExecutionId,
                    effectiveAdapterName,
                    effectiveSessionId);
            }

            StateProbe.UpdateFromRun(taskId, updatedRun, latestGraph);
            WaitHub.NotifyExecutionChanged(runId, previousExecutionId, taskId);

            if (updatedRun.IsTerminal)
            {
                _resourceLockManager.ReleaseAllForRun(runId);
                ClearRunUsageWatermarks(runId);
                _promptBuilder.TryIndexTerminalWorkflowRunQuietly(updatedRun);
                RaiseTerminalFailureEscalationIfNeeded(taskId, updatedRun, currentStep.Id, previousExecutionId);
                return BuildOperationSuccess(updatedRun, latestGraph, taskId);
            }

            // 事务已提交：驱动后续服务端步骤必须脱离调用方 HTTP RequestAborted，仅响应宿主停机令牌。
            return await DriveCurrentStepUnderGateAsync(taskId, runId, gate, _disposeCts.Token).ConfigureAwait(false);
        }
        finally
        {
            StateProbe.ExitServerSideTransition(taskId);
        }
    }

    private async Task<WorkflowTaskOperationResult> AdvanceParallelBranchUnderGateAsync(
        string runId,
        long taskId,
        WorkflowRunRecord initialRun,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep parallelStep,
        WorkflowAdvanceRequest request,
        string? faultKind,
        RunGateToken gate,
        CancellationToken cancellationToken)
    {
        WorkflowActiveParallelBranch? activeBranch = initialRun.ActiveParallelBranches
            .FirstOrDefault(b => string.Equals(b.StepToken, request.StepToken, StringComparison.Ordinal));
        if (activeBranch is null)
        {
            return BuildOperationFailure(initialRun, graph, "STALE_STEP_TOKEN", "并行分支 StepToken 不匹配或已过期，已拒绝过时回调。", parallelStep.Id);
        }

        if (activeBranch.IsTerminal)
        {
            return BuildOperationFailure(
                initialRun,
                graph,
                "PARALLEL_BRANCH_ALREADY_COMPLETED",
                $"并行分支 '{activeBranch.CompiledBranchId}' 已终结（{activeBranch.Status}），禁止重复推进。",
                activeBranch.CompiledBranchId);
        }

        if (!string.IsNullOrWhiteSpace(request.ExpectedStepId)
            && !string.Equals(request.ExpectedStepId, activeBranch.CompiledBranchId, StringComparison.Ordinal)
            && !string.Equals(request.ExpectedStepId, activeBranch.BranchId, StringComparison.Ordinal))
        {
            return BuildOperationFailure(
                initialRun,
                graph,
                "STEP_ID_MISMATCH",
                $"期望推进并行分支 '{request.ExpectedStepId}'，但 Token 对应 '{activeBranch.CompiledBranchId}'。",
                activeBranch.CompiledBranchId);
        }

        string? effectiveFaultKind = ResolveEffectiveFaultKind(faultKind, request.Fields);
        if (string.Equals(effectiveFaultKind, "tool_script", StringComparison.OrdinalIgnoreCase))
        {
            return await HandleParallelToolScriptFaultHandoffUnderGateAsync(
                taskId,
                runId,
                initialRun,
                graph,
                parallelStep,
                activeBranch,
                request,
                effectiveFaultKind!,
                cancellationToken).ConfigureAwait(false);
        }

        CompiledWorkflowParallelBranch branchDef = parallelStep.ParallelBranches.FirstOrDefault(
            b => string.Equals(b.CompiledBranchId, activeBranch.CompiledBranchId, StringComparison.Ordinal))
            ?? throw new InvalidOperationException($"并行步骤 '{parallelStep.Id}' 中找不到分支定义 '{activeBranch.CompiledBranchId}'。");
        CompiledWorkflowStep syntheticBranchStep = branchDef.ToSyntheticAgentStep(parallelStep.Next);

        StateProbe.EnterServerSideTransition(taskId);
        try
        {
            TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
                ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
            WorkflowStepExecutionRecord branchExecSnapshot = _workflowRepository.GetStepExecution(activeBranch.ExecutionId)
                ?? throw new InvalidOperationException($"找不到并行分支执行记录 '{activeBranch.ExecutionId}'。");
            string parentExecutionId = initialRun.CurrentExecutionId!;

            string? effectiveSessionId = request.SessionId ?? branchExecSnapshot.SessionId ?? activeBranch.SessionId;
            string effectiveAdapterName = request.AdapterName
                ?? branchExecSnapshot.AdapterName
                ?? activeBranch.AdapterName
                ?? detail.Task.AdapterName;
            string effectiveModelName = request.Model
                ?? branchExecSnapshot.Model
                ?? activeBranch.Model
                ?? detail.Task.Model;

            // 单父只读基线 wf:{runId}:{parentExecId}：每分支 advance 强验未篡改，末分支 join/取消/失败时才清理。
            string parentRoScopeKey = $"wf:{initialRun.RunId}:{parentExecutionId}";
            if (_governanceService is not null)
            {
                ReadOnlyWorkspaceVerificationResult roCheck = _governanceService.VerifyReadOnlyWorkspaceUntampered(
                    taskId,
                    parentRoScopeKey,
                    throwOnViolation: false);
                if (!roCheck.Passed)
                {
                    return BuildOperationFailure(
                        initialRun,
                        graph,
                        "READ_ONLY_WORKSPACE_MUTATED",
                        roCheck.ViolationMessage ?? $"并行只读分支 '{branchDef.CompiledBranchId}' 检测到源码树发生未授权篡改，已拒绝推进。",
                        branchDef.CompiledBranchId);
                }
            }

            // 分支级退出门禁校验
            if (syntheticBranchStep.ExitConditions is { Checks.Count: > 0 } exitConds)
            {
                ComposedWorkflowStepPrompt composedForExit = _promptBuilder.ComposeStepPrompt(
                    initialRun,
                    graph,
                    syntheticBranchStep,
                    detail.Task,
                    stepTokenOverride: activeBranch.StepToken);
                WorkflowCheckEvaluationContext exitCheckCtx = await _verifyExecutor.BuildCheckEvaluationContextAsync(
                    detail.Task,
                    initialRun,
                    graph,
                    syntheticBranchStep,
                    branchExecSnapshot,
                    composedForExit,
                    request,
                    effectiveSessionId,
                    cancellationToken).ConfigureAwait(false);
                WorkflowCheckResult exitCheckResult = WorkflowGuardEvaluator.EvaluateExitConditions(syntheticBranchStep, exitCheckCtx);
                if (!exitCheckResult.Passed)
                {
                    DateTimeOffset rejectNow = request.NowUtc ?? DateTimeOffset.UtcNow;
                    int maxRejections = exitConds.MaxRejections;
                    List<(string SessionId, string AdapterName)> siblingSessionsToCancel = [];

                    (WorkflowRunRecord rejectedRun, int rejectionCount, bool escalated, string? escalationMessage) =
                        _boardService.ExecuteWorkflowTaskTransaction(repo =>
                        {
                            WorkflowRunRecord run = _workflowRepository.GetRun(runId)
                                ?? throw new KeyNotFoundException($"找不到工作流运行 '{runId}'。");
                            WorkflowActiveParallelBranch? latestBranch = run.ActiveParallelBranches
                                .FirstOrDefault(b => string.Equals(b.StepToken, request.StepToken, StringComparison.Ordinal));
                            if (run.IsTerminal || latestBranch is null || latestBranch.IsTerminal)
                            {
                                return (run, 0, false, (string?)null);
                            }

                            WorkflowStepExecutionRecord exec = _workflowRepository.GetStepExecution(latestBranch.ExecutionId)
                                ?? throw new InvalidOperationException($"找不到分支执行记录 '{latestBranch.ExecutionId}'。");

                            WorkflowExitRejectionOutcome outcome = WorkflowExitConditionHelper.ApplyRejection(
                                run,
                                exec,
                                branchDef.CompiledBranchId,
                                maxRejections,
                                exitCheckResult.Summary,
                                rejectNow);

                            _workflowRepository.UpdateStepExecution(exec);
                            if (outcome.Escalated)
                            {
                                WorkflowStepExecutionRecord? parentExec = _workflowRepository.GetStepExecution(parentExecutionId);
                                if (parentExec is not null && !parentExec.EndedAtUtc.HasValue)
                                {
                                    parentExec.Status = WorkflowStepExecutionStatus.Failed;
                                    parentExec.Verdict = "escalated";
                                    parentExec.Error = outcome.EscalationMessage;
                                    parentExec.EndedAtUtc = rejectNow;
                                    _workflowRepository.UpdateStepExecution(parentExec);
                                }

                                foreach (WorkflowActiveParallelBranch other in run.ActiveParallelBranches)
                                {
                                    if (!other.IsTerminal && !string.Equals(other.ExecutionId, exec.ExecutionId, StringComparison.Ordinal))
                                    {
                                        if (!string.IsNullOrWhiteSpace(other.SessionId))
                                        {
                                            siblingSessionsToCancel.Add((other.SessionId, other.AdapterName ?? detail.Task.AdapterName));
                                        }
                                        WorkflowStepExecutionRecord? sibExec = _workflowRepository.GetStepExecution(other.ExecutionId);
                                        if (sibExec is not null && !sibExec.EndedAtUtc.HasValue)
                                        {
                                            sibExec.Status = WorkflowStepExecutionStatus.Cancelled;
                                            sibExec.Verdict = "cancelled";
                                            sibExec.Error = outcome.EscalationMessage;
                                            sibExec.EndedAtUtc = rejectNow;
                                            _workflowRepository.UpdateStepExecution(sibExec);
                                        }
                                    }
                                }

                                run.ActiveParallelBranches.Clear();
                                _workflowRepository.UpdateRun(run);
                                SyncTaskAfterRunTransitionInTransaction(repo, taskId, run, exec, rejectNow);
                            }
                            else
                            {
                                _workflowRepository.UpdateRun(run);
                                repo.AppendEvent(
                                    taskId,
                                    Enum_EventKind.SystemNotice,
                                    $"并行分支 '{branchDef.CompiledBranchId}' 退出门禁未通过（第 {outcome.RejectionCount}/{maxRejections} 次原地拒绝，StepToken 保持不变）：{exitCheckResult.Summary}",
                                    $"RunId={run.RunId}; BranchId={branchDef.CompiledBranchId}; Rejections={outcome.RejectionCount}/{maxRejections}");
                            }

                            return (run, outcome.RejectionCount, outcome.Escalated, outcome.EscalationMessage);
                        }, $"workflow_exit_condition_rejected:{taskId}");

                    if (rejectionCount == 0)
                    {
                        return BuildOperationFailure(
                            rejectedRun,
                            graph,
                            "STALE_STEP_TOKEN",
                            "并行分支 StepToken 不匹配或运行状态已变更，已拒绝过时回调。",
                            branchDef.CompiledBranchId);
                    }

                    StateProbe.UpdateFromRun(taskId, rejectedRun, graph);
                    IReadOnlyList<WorkflowDiagnostic> rejectionDiagnostics = WorkflowExitConditionHelper.BuildRejectionDiagnostics(
                        branchDef.CompiledBranchId,
                        rejectionCount,
                        maxRejections,
                        escalated,
                        escalationMessage,
                        exitCheckResult.Summary);
                    if (escalated)
                    {
                        _governanceService?.ClearReadOnlyWorkspaceBaseline(parentRoScopeKey);
                        _resourceLockManager.ReleaseAllForRun(runId);
                        foreach ((string sid, string adp) in siblingSessionsToCancel)
                        {
                            await TryCancelSessionWithAdapterSafeAsync(taskId, adp, sid, CancellationToken.None).ConfigureAwait(false);
                        }
                        ClearRunUsageWatermarks(runId);
                        _promptBuilder.TryIndexTerminalWorkflowRunQuietly(rejectedRun);
                        WaitHub.NotifyExecutionChanged(runId, activeBranch.ExecutionId, taskId);
                        WaitHub.NotifyExecutionChanged(runId, parentExecutionId, taskId);
                        RaiseTerminalFailureEscalationIfNeeded(taskId, rejectedRun, branchDef.CompiledBranchId, activeBranch.ExecutionId);
                        return new WorkflowTaskOperationResult(
                            false,
                            rejectedRun,
                            graph,
                            _workflowRepository.GetStepExecutions(runId),
                            CurrentPrompt: null,
                            Diagnostics: rejectionDiagnostics);
                    }

                    return new WorkflowTaskOperationResult(
                        false,
                        rejectedRun,
                        graph,
                        _workflowRepository.GetStepExecutions(runId),
                        _promptBuilder.TryComposeCurrentStep(rejectedRun, graph, detail.Task),
                        Diagnostics: rejectionDiagnostics);
                }
            }

            // 分支级 governanceBridge：record_review / record_parent_audit 暂存结论待 join 合取回写，其余桥接即时生效。
            WorkflowGovernanceBridgeOutcome bridgeOutcome = new();
            if (syntheticBranchStep.GovernanceBridge != WorkflowGovernanceBridge.None)
            {
                ComposedWorkflowStepPrompt composed = _promptBuilder.ComposeStepPrompt(
                    initialRun,
                    graph,
                    syntheticBranchStep,
                    detail.Task,
                    stepTokenOverride: activeBranch.StepToken);
                if (WorkflowGuardEvaluator.IsGovernanceBridgeEnabled(syntheticBranchStep, composed.TemplateContext))
                {
                    if (syntheticBranchStep.GovernanceBridge is WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit)
                    {
                        bridgeOutcome = await _deliveryGateService.ResolveParallelBranchReviewOutcomeAsync(
                            detail,
                            initialRun,
                            syntheticBranchStep,
                            composed,
                            request,
                            cancellationToken).ConfigureAwait(false);
                    }
                    else
                    {
                        bridgeOutcome = await _deliveryGateService.ApplyGovernanceBridgeAsync(
                            detail,
                            initialRun,
                            branchExecSnapshot,
                            syntheticBranchStep,
                            composed,
                            request,
                            cancellationToken,
                            _knowledgeService).ConfigureAwait(false);
                    }
                }
            }

            string? resolvedBranchCandidateFingerprint = request.CandidateFingerprint ?? bridgeOutcome.CandidateFingerprint;
            if (string.IsNullOrWhiteSpace(resolvedBranchCandidateFingerprint)
                && (syntheticBranchStep.EvidenceKind == WorkflowEvidenceKind.Review
                    || syntheticBranchStep.GovernanceBridge is WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit))
            {
                resolvedBranchCandidateFingerprint = await _deliveryGateService
                    .ResolveCandidateFingerprintAsync(detail.Task, null, cancellationToken)
                    .ConfigureAwait(false);
            }

            AdapterSessionUsage? cumulativeUsage = await _usageBackfillService.TryQueryStepSessionUsageAsync(
                effectiveAdapterName,
                effectiveSessionId,
                cancellationToken).ConfigureAwait(false);

            DateTimeOffset advanceNow = request.NowUtc ?? DateTimeOffset.UtcNow;
            (WorkflowAdvanceResult adv,
                WorkflowRunRecord updatedRun,
                CompiledWorkflowGraph latestGraph,
                (string Key, WorkflowSessionUsageWatermark Watermark)? pendingWatermark,
                bool recordedZeroTokens,
                List<(string SessionId, string AdapterName)> cancelledSiblingSessions,
                List<WorkflowStepExecutionRecord> joinedBranchExecs) =
                _boardService.ExecuteWorkflowTaskTransaction(repo =>
                {
                    WorkflowRunRecord run = _workflowRepository.GetRun(runId)
                        ?? throw new KeyNotFoundException($"找不到工作流运行 '{runId}'。");
                    int expectedGraphVersion = run.GraphVersion;
                    string? expectedExecId = run.CurrentExecutionId;
                    CompiledWorkflowGraph txGraph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
                    WorkflowStepExecutionRecord? parentExec = string.IsNullOrWhiteSpace(run.CurrentExecutionId)
                        ? null
                        : _workflowRepository.GetStepExecution(run.CurrentExecutionId);
                    WorkflowStepExecutionRecord? branchExec = _workflowRepository.GetStepExecution(activeBranch.ExecutionId);
                    if (branchExec is null)
                    {
                        throw new InvalidOperationException($"找不到并行分支执行记录 '{activeBranch.ExecutionId}'。");
                    }

                    List<WorkflowStepExecutionRecord> siblings = [];
                    foreach (WorkflowActiveParallelBranch ab in run.ActiveParallelBranches)
                    {
                        if (!string.Equals(ab.ExecutionId, branchExec.ExecutionId, StringComparison.Ordinal))
                        {
                            WorkflowStepExecutionRecord? sib = _workflowRepository.GetStepExecution(ab.ExecutionId);
                            if (sib is not null)
                            {
                                siblings.Add(sib);
                            }
                        }
                    }

                    WorkflowStepUsageDeltaResult usageDelta = _usageBackfillService.ComputeStepUsageDeltaInTransaction(
                        run.RunId,
                        branchExec,
                        effectiveSessionId,
                        effectiveAdapterName,
                        cumulativeUsage);

                    WorkflowAdvanceRequest enrichedRequest = new()
                    {
                        StepToken = request.StepToken,
                        ExpectedStepId = request.ExpectedStepId,
                        Succeeded = request.Succeeded,
                        BranchName = request.BranchName,
                        Verdict = request.Verdict ?? bridgeOutcome.ResolvedVerdict,
                        Summary = request.Summary,
                        Output = request.Output,
                        ArtifactPath = request.ArtifactPath ?? bridgeOutcome.ResolvedArtifactPath,
                        Artifacts = request.Artifacts,
                        Fields = request.Fields,
                        CandidateFingerprint = resolvedBranchCandidateFingerprint,
                        SessionId = effectiveSessionId,
                        AdapterName = effectiveAdapterName,
                        Model = effectiveModelName,
                        Error = request.Error,
                        NowUtc = advanceNow,
                        InputTokensDelta = usageDelta.InputTokensDelta,
                        OutputTokensDelta = usageDelta.OutputTokensDelta,
                        CachedTokensDelta = usageDelta.CachedTokensDelta,
                        EstimatedCostUsdDelta = usageDelta.EstimatedCostUsdDelta,
                        UsageSource = usageDelta.UsageSource,
                        MetricsJson = request.MetricsJson
                    };

                    WorkflowAdvanceResult advanceResult = _engine.Advance(
                        run,
                        branchExec,
                        txGraph,
                        enrichedRequest,
                        parentExecution: parentExec,
                        siblingExecutions: siblings);
                    if (!advanceResult.Succeeded)
                    {
                        return (advanceResult,
                            run,
                            txGraph,
                            ((string Key, WorkflowSessionUsageWatermark Watermark)?)null,
                            false,
                            new List<(string, string)>(),
                            new List<WorkflowStepExecutionRecord>());
                    }

                    if (advanceResult.CompletedExecution is not null)
                    {
                        _workflowRepository.UpdateStepExecution(advanceResult.CompletedExecution);
                    }

                    List<(string SessionId, string AdapterName)> toCancel = [];
                    if (advanceResult.CancelledBranchExecutions is { Count: > 0 })
                    {
                        foreach (WorkflowStepExecutionRecord cancelledSib in advanceResult.CancelledBranchExecutions)
                        {
                            _workflowRepository.UpdateStepExecution(cancelledSib);
                            if (!string.IsNullOrWhiteSpace(cancelledSib.SessionId))
                            {
                                toCancel.Add((cancelledSib.SessionId, cancelledSib.AdapterName ?? detail.Task.AdapterName));
                            }
                        }
                    }

                    List<WorkflowStepExecutionRecord> allJoinedExecs = [];
                    if (!advanceResult.ParallelJoinPending)
                    {
                        if (parentExec is not null)
                        {
                            _workflowRepository.UpdateStepExecution(parentExec);
                        }

                        allJoinedExecs.Add(branchExec);
                        allJoinedExecs.AddRange(siblings);

                        if (advanceResult.NextExecution is not null)
                        {
                            _workflowRepository.InsertStepExecution(advanceResult.NextExecution);
                        }

                        if (advanceResult.NextBranchExecutions is { Count: > 0 })
                        {
                            foreach (WorkflowStepExecutionRecord nextBranch in advanceResult.NextBranchExecutions)
                            {
                                _workflowRepository.InsertStepExecution(nextBranch);
                            }
                        }
                    }

                    _workflowRepository.UpdateRunWithCasOrThrow(run, expectedGraphVersion, expectedExecId);
                    if (!advanceResult.ParallelJoinPending)
                    {
                        SyncTaskAfterRunTransitionInTransaction(repo, taskId, run, parentExec ?? advanceResult.CompletedExecution, advanceNow);
                    }
                    else
                    {
                        repo.AppendEvent(
                            taskId,
                            Enum_EventKind.SystemNotice,
                            $"并行分支 '{branchDef.CompiledBranchId}' 已完成（verdict={branchExec.Verdict ?? "-"}），等待其余分支汇合。",
                            $"RunId={run.RunId}; BranchId={branchDef.CompiledBranchId}");
                    }

                    bool zeroTokens = usageDelta.InputTokensDelta == 0
                        && usageDelta.OutputTokensDelta == 0
                        && usageDelta.CachedTokensDelta == 0
                        && usageDelta.EstimatedCostUsdDelta == 0m;
                    return (advanceResult, run, txGraph, usageDelta.NextWatermark, zeroTokens, toCancel, allJoinedExecs);
                }, $"workflow_step_advanced:{taskId}");

            if (!adv.Succeeded)
            {
                return new WorkflowTaskOperationResult(
                    false,
                    updatedRun,
                    latestGraph,
                    _workflowRepository.GetStepExecutions(runId),
                    _promptBuilder.TryComposeCurrentStep(updatedRun, latestGraph, _boardService.GetTaskDetail(taskId)?.Task),
                    adv.Error is not null ? [adv.Error] : [new WorkflowDiagnostic("ADVANCE_FAILED", "推进并行分支失败。")]);
            }

            if (pendingWatermark.HasValue && !updatedRun.IsTerminal)
            {
                _usageBackfillService.RecordWatermark(pendingWatermark.Value.Key, pendingWatermark.Value.Watermark);
            }

            if (recordedZeroTokens && !string.IsNullOrWhiteSpace(effectiveSessionId))
            {
                _usageBackfillService.ScheduleAsyncTokenBackfillIfNeeded(
                    taskId,
                    runId,
                    activeBranch.ExecutionId,
                    effectiveAdapterName,
                    effectiveSessionId);
            }

            // fail_fast 触发时取消已拉起的兄弟会话
            foreach ((string sid, string adp) in cancelledSiblingSessions)
            {
                await TryCancelSessionWithAdapterSafeAsync(taskId, adp, sid, CancellationToken.None).ConfigureAwait(false);
            }

            WaitHub.NotifyExecutionChanged(runId, activeBranch.ExecutionId, taskId);

            if (!adv.ParallelJoinPending)
            {
                _governanceService?.ClearReadOnlyWorkspaceBaseline(parentRoScopeKey);
                _resourceLockManager.ReleaseByExecution(runId, parentExecutionId);

                // 并行 join 合取回写 record_review / record_parent_audit（全部参与分支均通过才写入 Passed）
                List<(CompiledWorkflowParallelBranch Branch, WorkflowStepExecutionRecord Execution)> reviewBranches = [];
                foreach (WorkflowStepExecutionRecord jExec in joinedBranchExecs)
                {
                    CompiledWorkflowParallelBranch? bDef = parallelStep.ParallelBranches.FirstOrDefault(
                        b => string.Equals(b.CompiledBranchId, jExec.StepId, StringComparison.Ordinal));
                    if (bDef is null || bDef.GovernanceBridge is not (WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit))
                    {
                        continue;
                    }

                    CompiledWorkflowStep syn = bDef.ToSyntheticAgentStep(parallelStep.Next);
                    WorkflowTemplateContext bTpl = WorkflowPromptComposer.BuildTemplateContext(updatedRun, graph, syn, _promptBuilder.BuildComposeOptions(detail.Task));
                    if (WorkflowGuardEvaluator.IsGovernanceBridgeEnabled(syn, bTpl))
                    {
                        reviewBranches.Add((bDef, jExec));
                    }
                }

                if (reviewBranches.Count > 0)
                {
                    TaskDetailSnapshot latestDetail = _boardService.GetTaskDetail(taskId) ?? detail;
                    await _deliveryGateService.ApplyParallelJoinReviewBridgeAsync(
                        latestDetail,
                        updatedRun,
                        parallelStep,
                        parentExecutionId,
                        reviewBranches,
                        cancellationToken).ConfigureAwait(false);
                }

                // parallel 节点声明 checkpoint: after | both 且 join 成功时落盘 AfterCheckpointId
                if (parallelStep.Checkpoint is WorkflowCheckpointMode.After or WorkflowCheckpointMode.Both
                    && string.Equals(updatedRun.StepOutputs.TryGetValue(parallelStep.Id, out WorkflowStepOutput? pOut) ? pOut.Verdict : null, "pass", StringComparison.OrdinalIgnoreCase))
                {
                    string? afterCpId = await _promptBuilder.TrySaveAfterCheckpointAsync(
                        detail.Task,
                        updatedRun,
                        graph,
                        parallelStep,
                        cancellationToken).ConfigureAwait(false);
                    if (!string.IsNullOrWhiteSpace(afterCpId))
                    {
                        _boardService.ExecuteWorkflowTaskTransaction(_ =>
                        {
                            WorkflowRunRecord? r = _workflowRepository.GetRun(runId);
                            WorkflowStepExecutionRecord? pe = _workflowRepository.GetStepExecution(parentExecutionId);
                            if (pe is not null)
                            {
                                pe.AfterCheckpointId = afterCpId;
                                _workflowRepository.UpdateStepExecution(pe);
                            }
                            if (r is not null)
                            {
                                r.LastCheckpointId = afterCpId;
                                _workflowRepository.UpdateRun(r);
                            }
                        });
                        updatedRun.LastCheckpointId = afterCpId;
                    }
                }

                WaitHub.NotifyExecutionChanged(runId, parentExecutionId, taskId);
            }

            StateProbe.UpdateFromRun(taskId, updatedRun, latestGraph);

            if (updatedRun.IsTerminal)
            {
                _resourceLockManager.ReleaseAllForRun(runId);
                ClearRunUsageWatermarks(runId);
                _promptBuilder.TryIndexTerminalWorkflowRunQuietly(updatedRun);
                RaiseTerminalFailureEscalationIfNeeded(taskId, updatedRun, parallelStep.Id, parentExecutionId);
                return BuildOperationSuccess(updatedRun, latestGraph, taskId);
            }

            if (adv.ParallelJoinPending)
            {
                return BuildOperationSuccess(updatedRun, latestGraph, taskId);
            }

            return await DriveCurrentStepUnderGateAsync(taskId, runId, gate, cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            StateProbe.ExitServerSideTransition(taskId);
        }
    }

    private static bool IsHumanUiApprovalSource(string? approvalSource)
    {
        if (string.IsNullOrWhiteSpace(approvalSource))
        {
            return false;
        }

        string normalized = approvalSource.Trim();
        return string.Equals(normalized, ProtocolConsts.CHANNEL_APPROVAL_SOURCE_USER_UI, StringComparison.OrdinalIgnoreCase)
            || string.Equals(normalized, "user:http_api", StringComparison.OrdinalIgnoreCase)
            || string.Equals(normalized, "user:mcp_app", StringComparison.OrdinalIgnoreCase);
    }

    public Task<WorkflowTaskOperationResult> ResolveEscalationAsync(
        string runId,
        string decision,
        string? note = null,
        string approvedBy = "user",
        string approvalSource = "user:ui",
        bool autoApprovePreDeliveryApproval = true,
        CancellationToken cancellationToken = default,
        long? expectedTaskRevision = null)
    {
        return ExecuteUnderAdvanceGateAsync(
            runId,
            gate => ResolveEscalationUnderGateAsync(
                runId,
                decision,
                note,
                approvedBy,
                approvalSource,
                autoApprovePreDeliveryApproval,
                gate,
                cancellationToken,
                expectedTaskRevision),
            cancellationToken);
    }

    private async Task<WorkflowTaskOperationResult> ResolveEscalationUnderGateAsync(
        string runId,
        string decision,
        string? note,
        string approvedBy,
        string approvalSource,
        bool autoApprovePreDeliveryApproval,
        RunGateToken gate,
        CancellationToken cancellationToken,
        long? expectedTaskRevision)
    {
        WorkflowRunRecord initialRun = _workflowRepository.GetRun(runId)
            ?? throw new KeyNotFoundException($"找不到 task_bound 工作流运行 '{runId}'。");
        if (!initialRun.TaskId.HasValue)
        {
            throw new InvalidOperationException($"工作流运行 '{runId}' 未绑定工单。");
        }

        long taskId = initialRun.TaskId.Value;
        CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(initialRun);

        if (!IsHumanUiApprovalSource(approvalSource))
        {
            throw new GovernanceGateException(
                CliErrorCodes.APPROVAL_REQUIRES_HUMAN,
                taskId,
                $"工作流运行 '{runId}' 的升级人工裁决仅允许人类经受信任 UI 通道操作，禁止代理或未授权通道绕过。");
        }

        if (expectedTaskRevision.HasValue)
        {
            _boardService.EnsureExpectedRevision(taskId, expectedTaskRevision.Value, "workflow_resolve_escalation");
        }

        if (initialRun.Status != WorkflowRunStatus.Escalated)
        {
            return BuildOperationFailure(
                initialRun,
                graph,
                "RUN_NOT_ESCALATED",
                $"工作流运行 '{runId}' 当前状态为 {initialRun.Status}，并非 Escalated 升级待裁决状态。");
        }

        string normalizedDecision = (decision ?? string.Empty).Trim().ToLowerInvariant();
        if (normalizedDecision is "remediate" or "reject" or "fix")
        {
            string trimmedNote = note?.Trim() ?? string.Empty;
            long? effectiveRevisionForResume = expectedTaskRevision;
            if (!string.IsNullOrWhiteSpace(trimmedNote))
            {
                if (_steeringService is not null)
                {
                    SteeringEnqueueResult enqueued = _steeringService.EnqueueNote(
                        taskId,
                        new EnqueueSteeringNoteRequest
                        {
                            Content = $"【人类升级裁决修订意见】{trimmedNote}",
                            Author = string.IsNullOrWhiteSpace(approvedBy) ? "user" : approvedBy.Trim(),
                            DeliveryMode = Enum_SteeringDeliveryMode.NextStepBoundary,
                            WorkflowRunId = runId,
                            ExpectedRevision = effectiveRevisionForResume,
                            DeliveryChannel = approvalSource
                        });
                    effectiveRevisionForResume = effectiveRevisionForResume.HasValue ? enqueued.RevisionAfter : null;
                }
                else
                {
                    _boardService.AppendTaskNotice(
                        taskId,
                        $"人类对升级工单下达修订意见并退回精修：{trimmedNote}");
                    effectiveRevisionForResume = null;
                }
            }

            await ResumeFailedWorkflowStepCoreAsync(
                taskId,
                cancellationToken,
                expectedRevision: effectiveRevisionForResume,
                revisionOperationName: "workflow_resolve_escalation",
                eventMessageOverride: string.IsNullOrWhiteSpace(trimmedNote)
                    ? $"人类在升级裁决中选择退回精修（run={runId}）。"
                    : $"人类在升级裁决中附带修订意见退回精修（run={runId}）：{trimmedNote}",
                eventDetail: $"EscalationResolved; Decision=remediate; Source={approvalSource}").ConfigureAwait(false);

            WorkflowRunRecord refreshedRun = _workflowRepository.GetRun(runId) ?? initialRun;
            CompiledWorkflowGraph refreshedGraph = WorkflowRuntimeEngine.DeserializeCompiledGraph(refreshedRun);
            return BuildOperationSuccess(refreshedRun, refreshedGraph, taskId);
        }

        if (normalizedDecision is not ("approve" or "override" or "override_pass"))
        {
            return BuildOperationFailure(
                initialRun,
                graph,
                "INVALID_ESCALATION_DECISION",
                $"不支持的升级裁决动作 '{decision}'（支持 approve / remediate）。");
        }

        // 核验候选工作区必须干净（存在活跃隔离工作区时采集实时候选指纹，防止脏工作区进入交付）。
        VcsCandidateSnapshot? candidateSnapshot = null;
        TaskItem? preTask = _boardService.GetTaskDetail(taskId)?.Task;
        if (preTask is not null
            && await _vcsProvider.HasActiveWorkspaceAsync(preTask, cancellationToken).ConfigureAwait(false))
        {
            VcsCandidateSnapshot snap = await _vcsProvider.CaptureCandidateAsync(preTask, cancellationToken).ConfigureAwait(false);
            if (!snap.IsClean)
            {
                return BuildOperationFailure(
                    initialRun,
                    graph,
                    "WORKSPACE_NOT_CLEAN",
                    "当前工单隔离工作区存在未提交改动，拒绝直接放行交付；请先提交或选择退回精修。");
            }

            candidateSnapshot = snap;
        }

        StateProbe.EnterServerSideTransition(taskId);
        try
        {
            DateTimeOffset now = DateTimeOffset.UtcNow;
            string effectiveApprover = string.IsNullOrWhiteSpace(approvedBy) ? "user" : approvedBy.Trim();

            (WorkflowEscalationOverrideResult overrideRes, WorkflowRunRecord updatedRun, CompiledWorkflowGraph latestGraph, bool shouldDriveNext) =
                _boardService.ExecuteWorkflowTaskTransaction(repo =>
                {
                    WorkflowRunRecord run = _workflowRepository.GetRun(runId)
                        ?? throw new KeyNotFoundException($"找不到工作流运行 '{runId}'。");
                    int expectedGraphVersion = run.GraphVersion;
                    string? expectedExecId = run.CurrentExecutionId;
                    CompiledWorkflowGraph txGraph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
                    if (expectedTaskRevision.HasValue)
                    {
                        repo.EnsureTaskRevision(taskId, expectedTaskRevision.Value, "workflow_resolve_escalation");
                    }

                    IReadOnlyList<WorkflowStepExecutionRecord> existingExecs = _workflowRepository.GetStepExecutions(runId);
                    int nextSeq = existingExecs.Count > 0 ? existingExecs.Max(e => e.Sequence) + 1 : 1;
                    string? effectiveFingerprint = candidateSnapshot?.Fingerprint;
                    if (string.IsNullOrWhiteSpace(effectiveFingerprint))
                    {
                        effectiveFingerprint = existingExecs
                            .OrderByDescending(e => e.Sequence)
                            .Select(e => e.CandidateFingerprint)
                            .FirstOrDefault(fp => !string.IsNullOrWhiteSpace(fp));
                    }

                    WorkflowEscalationOverrideResult res = _engine.OverrideEscalatedStep(
                        run,
                        txGraph,
                        nextSeq,
                        effectiveFingerprint,
                        note,
                        effectiveApprover,
                        approvalSource,
                        autoApprovePreDeliveryApproval,
                        nowUtc: now,
                        executions: existingExecs);

                    if (!res.Succeeded || res.Run is null || res.OverrideExecution is null || res.NextExecution is null)
                    {
                        return (res, run, txGraph, false);
                    }

                    _workflowRepository.InsertStepExecution(res.OverrideExecution);
                    if (res.AutoApprovedExecution is not null)
                    {
                        _workflowRepository.InsertStepExecution(res.AutoApprovedExecution);
                    }
                    _workflowRepository.InsertStepExecution(res.NextExecution);
                    if (res.NextBranchExecutions is { Count: > 0 })
                    {
                        foreach (WorkflowStepExecutionRecord bExec in res.NextBranchExecutions)
                        {
                            _workflowRepository.InsertStepExecution(bExec);
                        }
                    }

                    _workflowRepository.UpdateRunWithCasOrThrow(res.Run, expectedGraphVersion, expectedExecId);

                    TaskItem task = repo.GetTask(taskId)
                        ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
                    ClearTaskWaitingFields(task);
                    task.LastError = null;
                    task.RetryCount = 0;

                    CompiledWorkflowStep nextStep = txGraph.GetStepRequired(res.NextExecution.StepId);
                    bool dispatchPaused = _boardService.Runtime.DispatchPaused;
                    int maxConcurrent = _boardService.Runtime.EffectiveMaxConcurrency;
                    int activeSlots = repo.GetAllTasks().Count(t =>
                        t.Id != taskId
                        && t.ExecutionMode != Enum_ExecutionMode.ExternalSession
                        && t.Status is Enum_TaskStatus.Running or Enum_TaskStatus.Planning);
                    // Deliver / Approval 属于服务端步，不占用 LLM 并发槽，可直接驱动入合并队列或等待审批。
                    bool canDriveImmediately = nextStep.Kind is WorkflowStepKind.Deliver or WorkflowStepKind.Approval
                        || (!dispatchPaused && activeSlots < maxConcurrent);

                    string noteSuffix = string.IsNullOrWhiteSpace(note) ? string.Empty : $"：{note.Trim()}";
                    string approvedLabel = res.AutoApprovedExecution is not null
                        ? $"人类升级裁决批准放行（豁免 {res.OverrideExecution.StepId} 并批准 {res.AutoApprovedExecution.StepId} → {nextStep.Id}）"
                        : $"人类升级裁决批准放行（豁免 {res.OverrideExecution.StepId} → {nextStep.Id}）";

                    if (canDriveImmediately)
                    {
                        task.Status = Enum_TaskStatus.Running;
                        task.UpdatedAtUtc = now;
                        repo.UpdateTask(task);
                        repo.RecordStageTransition(task.Id, Enum_TaskStatus.Running, now, approvedLabel);
                        repo.AppendEvent(
                            task.Id,
                            Enum_EventKind.WaitingResumed,
                            $"{approvedLabel}{noteSuffix}",
                            detail: $"EscalationResolved; Decision=approve; Source={approvalSource}; NextStep={nextStep.Id}");
                    }
                    else
                    {
                        task.Status = Enum_TaskStatus.Queued;
                        task.UpdatedAtUtc = now;
                        repo.UpdateTask(task);
                        repo.RecordStageTransition(task.Id, Enum_TaskStatus.Queued, now, $"{approvedLabel}（等待调度槽位）");
                        repo.AppendEvent(
                            task.Id,
                            Enum_EventKind.WaitingResumed,
                            $"{approvedLabel}（等待调度槽位）{noteSuffix}",
                            detail: $"EscalationResolved; Decision=approve; Source={approvalSource}; NextStep={nextStep.Id}");
                    }

                    if (task.ParentTaskId.HasValue)
                    {
                        IReadOnlyList<TaskItem> allTasks = repo.GetAllTasks();
                        Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(t => t.Id);
                        _boardService.ReconcileParentPrerequisiteStatesInTransaction(
                            [task.ParentTaskId.Value],
                            allTasks,
                            taskById,
                            now,
                            triggerChildTaskId: task.Id,
                            triggerAction: "人类升级裁决放行");
                    }

                    return (res, res.Run, txGraph, canDriveImmediately);
                }, $"workflow_escalation_resolved:{taskId}");

            if (!overrideRes.Succeeded)
            {
                return new WorkflowTaskOperationResult(
                    false,
                    updatedRun,
                    latestGraph,
                    _workflowRepository.GetStepExecutions(runId),
                    _promptBuilder.TryComposeCurrentStep(updatedRun, latestGraph, _boardService.GetTaskDetail(taskId)?.Task),
                    overrideRes.Diagnostics);
            }

            if (overrideRes.PassedPreDeliveryApproval && candidateSnapshot is not null && _governanceService is not null)
            {
                _governanceService.RecordReview(
                    taskId,
                    Enum_ReviewVerdict.Passed,
                    baseRef: candidateSnapshot.BaselineId,
                    candidateFingerprint: candidateSnapshot.Fingerprint,
                    candidateFiles: candidateSnapshot.Files,
                    reportPath: null,
                    reportContent: string.IsNullOrWhiteSpace(note)
                        ? $"人类升级裁决已批准放行（豁免 {overrideRes.OverrideExecution?.StepId}）。"
                        : note.Trim(),
                    findings: null,
                    reviewer: effectiveApprover,
                    reviewerRole: "user");
            }

            StateProbe.UpdateFromRun(taskId, updatedRun, latestGraph);
            WaitHub.NotifyExecutionChanged(runId, overrideRes.OverrideExecution?.ExecutionId, taskId);

            if (shouldDriveNext && !updatedRun.IsTerminal)
            {
                return await DriveCurrentStepUnderGateAsync(taskId, runId, gate, _disposeCts.Token).ConfigureAwait(false);
            }

            return BuildOperationSuccess(updatedRun, latestGraph, taskId);
        }
        finally
        {
            StateProbe.ExitServerSideTransition(taskId);
        }
    }

    public Task<WorkflowTaskOperationResult> ResolveApprovalAsync(
        string runId,
        bool approved,
        string approvalNonce,
        string? note = null,
        IReadOnlyList<string>? approvedScopes = null,
        string approvedBy = "user",
        string approvalSource = "user:ui",
        CancellationToken cancellationToken = default,
        long? expectedTaskRevision = null)
    {
        return ExecuteUnderAdvanceGateAsync(
            runId,
            gate => ResolveApprovalUnderGateAsync(
                runId,
                approved,
                approvalNonce,
                note,
                approvedScopes,
                approvedBy,
                approvalSource,
                gate,
                cancellationToken,
                expectedTaskRevision),
            cancellationToken);
    }

    private async Task<WorkflowTaskOperationResult> ResolveApprovalUnderGateAsync(
        string runId,
        bool approved,
        string approvalNonce,
        string? note,
        IReadOnlyList<string>? approvedScopes,
        string approvedBy,
        string approvalSource,
        RunGateToken gate,
        CancellationToken cancellationToken,
        long? expectedTaskRevision)
    {
        WorkflowRunRecord initialRun = _workflowRepository.GetRun(runId)
            ?? throw new KeyNotFoundException($"找不到 task_bound 工作流运行 '{runId}'。");
        if (!initialRun.TaskId.HasValue)
        {
            throw new InvalidOperationException($"工作流运行 '{runId}' 未绑定工单。");
        }

        long taskId = initialRun.TaskId.Value;
        if (expectedTaskRevision.HasValue)
        {
            _boardService.EnsureExpectedRevision(taskId, expectedTaskRevision.Value, "workflow_approval");
        }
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
            // 若当前审批通过且存在活跃干净工作区，预先采集候选指纹（写入 Approval 执行记录以供 Stage 3 交付账本核验 human_approval，
            // 并在属于“交付前人工审批”时同步签发 user 评审记录以满足 RequiredHuman）。
            bool isHumanUiChannel = IsHumanUiApprovalSource(approvalSource);
            VcsCandidateSnapshot? humanReviewSnapshot = null;
            string? approvalCandidateFingerprint = null;
            bool isPreDeliveryApproval = approved
                && isHumanUiChannel
                && _governanceService is not null
                && TaskDeliveryGateService.IsPreDeliveryHumanApprovalStep(graph, approvalStep);
            if (approved)
            {
                TaskItem? preApprovalTask = _boardService.GetTaskDetail(taskId)?.Task;
                if (preApprovalTask is not null
                    && await _vcsProvider.HasActiveWorkspaceAsync(preApprovalTask, cancellationToken).ConfigureAwait(false))
                {
                    VcsCandidateSnapshot snap = await _vcsProvider.CaptureCandidateAsync(preApprovalTask, cancellationToken).ConfigureAwait(false);
                    if (snap.IsClean && !string.IsNullOrWhiteSpace(snap.Fingerprint))
                    {
                        approvalCandidateFingerprint = snap.Fingerprint;
                        if (isPreDeliveryApproval)
                        {
                            humanReviewSnapshot = snap;
                        }
                    }
                }
            }

            string previousExecutionId = initialRun.CurrentExecutionId;
            DateTimeOffset now = DateTimeOffset.UtcNow;

            (WorkflowAdvanceResult adv, WorkflowRunRecord updatedRun, CompiledWorkflowGraph latestGraph, bool shouldDriveNext) =
                _boardService.ExecuteWorkflowTaskTransaction(repo =>
                {
                    WorkflowRunRecord run = _workflowRepository.GetRun(runId)
                        ?? throw new KeyNotFoundException($"找不到工作流运行 '{runId}'。");
                    int expectedGraphVersion = run.GraphVersion;
                    string? expectedExecId = run.CurrentExecutionId;
                    CompiledWorkflowGraph txGraph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
                    if (expectedTaskRevision.HasValue)
                    {
                        repo.EnsureTaskRevision(taskId, expectedTaskRevision.Value, "workflow_approval");
                    }
                    if (run.Status != WorkflowRunStatus.WaitingApproval || string.IsNullOrWhiteSpace(run.CurrentExecutionId))
                    {
                        WorkflowAdvanceResult invalid = new(
                            false,
                            run,
                            null,
                            null,
                            new WorkflowStepDirective(WorkflowDirectiveKind.Failed, run.RunId, run.Status, run.CurrentStepId, run.CurrentExecutionId, null, null, "状态已变更"),
                            Error: new WorkflowDiagnostic("NOT_WAITING_APPROVAL", $"工作流运行 '{runId}' 当前未处于等待审批状态。"));
                        return (invalid, run, txGraph, false);
                    }

                    WorkflowStepExecutionRecord exec = _workflowRepository.GetStepExecution(run.CurrentExecutionId)
                        ?? throw new InvalidOperationException($"找不到审批步骤执行记录 '{run.CurrentExecutionId}'。");

                    WorkflowAdvanceResult advanceResult = _engine.Advance(run, exec, txGraph, new WorkflowAdvanceRequest
                    {
                        StepToken = run.CurrentStepToken!,
                        Approved = approved,
                        ApprovalNonce = approvalNonce,
                        Summary = note,
                        CandidateFingerprint = approvalCandidateFingerprint,
                        NowUtc = now
                    });

                    if (!advanceResult.Succeeded)
                    {
                        return (advanceResult, run, txGraph, false);
                    }

                    if (advanceResult.CompletedExecution is not null)
                    {
                        _workflowRepository.UpdateStepExecution(advanceResult.CompletedExecution);
                    }

                    if (advanceResult.NextExecution is not null)
                    {
                        _workflowRepository.InsertStepExecution(advanceResult.NextExecution);
                    }

                    if (advanceResult.NextBranchExecutions is { Count: > 0 })
                    {
                        foreach (WorkflowStepExecutionRecord nextBranch in advanceResult.NextBranchExecutions)
                        {
                            _workflowRepository.InsertStepExecution(nextBranch);
                        }
                    }

                    _workflowRepository.UpdateRunWithCasOrThrow(run, expectedGraphVersion, expectedExecId);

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
                        return (advanceResult, run, txGraph, false);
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
                        return (advanceResult, run, txGraph, true);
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
                    return (advanceResult, run, txGraph, false);
                }, $"workflow_approval_resolved:{taskId}");

            if (!adv.Succeeded)
            {
                return new WorkflowTaskOperationResult(
                    false,
                    updatedRun,
                    latestGraph,
                    _workflowRepository.GetStepExecutions(runId),
                    _promptBuilder.TryComposeCurrentStep(updatedRun, latestGraph, _boardService.GetTaskDetail(taskId)?.Task),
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

            _resourceLockManager.ReleaseByExecution(runId, previousExecutionId);
            StateProbe.UpdateFromRun(taskId, updatedRun, latestGraph);
            WaitHub.NotifyExecutionChanged(runId, previousExecutionId, taskId);

            if (updatedRun.IsTerminal)
            {
                _resourceLockManager.ReleaseAllForRun(runId);
                ClearRunUsageWatermarks(runId);
                _promptBuilder.TryIndexTerminalWorkflowRunQuietly(updatedRun);
                RaiseTerminalFailureEscalationIfNeeded(taskId, updatedRun, approvalStep.Id, previousExecutionId);
            }

            if (shouldDriveNext && !updatedRun.IsTerminal)
            {
                // 审批决议已提交落库：驱动后续服务端步骤（如 confirm_tests_after_approval -> deliver）必须脱离 HTTP RequestAborted，
                // 仅响应宿主停机令牌，彻底杜绝代理超时中断导致工作流永久停在 WaitingMerge 却未入合并队列。
                return await DriveCurrentStepUnderGateAsync(taskId, runId, gate, _disposeCts.Token).ConfigureAwait(false);
            }

            return BuildOperationSuccess(updatedRun, latestGraph, taskId);
        }
        finally
        {
            StateProbe.ExitServerSideTransition(taskId);
        }
    }

    private async Task<WorkflowTaskOperationResult> ResolveApprovalByOrchestratorUnderGateAsync(
        string runId,
        WorkflowOrchestratorApprovalRequest request,
        RunGateToken gate,
        CancellationToken cancellationToken)
    {
        WorkflowRunRecord initialRun = _workflowRepository.GetRun(runId)
            ?? throw new KeyNotFoundException($"找不到 task_bound 工作流运行 '{runId}'。");
        if (!initialRun.TaskId.HasValue)
        {
            throw new InvalidOperationException($"工作流运行 '{runId}' 未绑定工单。");
        }

        long taskId = initialRun.TaskId.Value;
        TaskItem targetTask = _boardService.GetTask(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        TaskItem? parentTask = targetTask.ParentTaskId.HasValue
            ? _boardService.GetTask(targetTask.ParentTaskId.Value)
            : null;
        IReadOnlyList<TaskItem> allTasks = _boardService.Repository.GetAllTasks();
        IReadOnlyList<WorkflowStepExecutionRecord> executions = _workflowRepository.GetStepExecutions(runId);

        // 安全铁律：先鉴权，防止施工子会话探测审批状态或审批门禁配置
        OrchestratorIdentity identity = OrchestratorAccessGuard.AuthorizeOrchestratorAction(
            targetTask,
            parentTask,
            request.Caller,
            allTasksInRepo: allTasks,
            repositoryRoot: _boardService.Config.RepositoryRoot,
            stepExecutions: executions,
            runTokenHash: initialRun.OrchestratorTokenHash,
            requireHumanApproval: false,
            actionName: "wf resolve-approval");

        CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(initialRun);
        if (initialRun.Status != WorkflowRunStatus.WaitingApproval
            || string.IsNullOrWhiteSpace(initialRun.CurrentStepId)
            || string.IsNullOrWhiteSpace(initialRun.CurrentExecutionId)
            || string.IsNullOrWhiteSpace(initialRun.ApprovalNonce))
        {
            return BuildOperationFailure(
                initialRun,
                graph,
                "NOT_WAITING_APPROVAL",
                $"工作流运行 '{runId}' 当前未处于等待审批状态（状态：{initialRun.Status}）。");
        }

        CompiledWorkflowStep approvalStep = graph.GetStepRequired(initialRun.CurrentStepId);
        bool requiresHuman = approvalStep.ApprovalMode == WorkflowApprovalMode.RequiredHuman
            || TaskDeliveryGateService.IsPreDeliveryHumanApprovalStep(graph, approvalStep);
        if (requiresHuman && !identity.IsUi)
        {
            throw new GovernanceGateException(
                CliErrorCodes.APPROVAL_REQUIRES_HUMAN,
                taskId,
                $"审批步骤 '{approvalStep.Id}' 配置为 RequiredHuman（或属于交付前人工审批门禁），仅允许人类经本机 UI 审批，禁止协调者代批。");
        }

        if (!identity.IsUi && string.IsNullOrWhiteSpace(request.Note))
        {
            return BuildOperationFailure(
                initialRun,
                graph,
                "ORCHESTRATOR_APPROVAL_NOTE_REQUIRED",
                $"协调者对步骤 '{approvalStep.Id}' 执行审批放行/驳回时必须填写非空审批说明（note）。",
                approvalStep.Id);
        }

        return await ResolveApprovalUnderGateAsync(
            runId,
            request.Approved,
            initialRun.ApprovalNonce,
            request.Note,
            request.ApprovedScopes,
            approvedBy: identity.Actor,
            approvalSource: identity.ApprovalSource,
            gate,
            cancellationToken,
            request.ExpectedTaskRevision).ConfigureAwait(false);
    }

    private async Task<WorkflowTaskOperationResult> RetryStepUnderGateAsync(
        string runId,
        WorkflowRetryStepRequest request,
        RunGateToken gate,
        CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();

        WorkflowRunRecord initialRun = _workflowRepository.GetRun(runId)
            ?? throw new KeyNotFoundException($"找不到 task_bound 工作流运行 '{runId}'。");
        if (!initialRun.TaskId.HasValue)
        {
            throw new InvalidOperationException($"工作流运行 '{runId}' 未绑定工单。");
        }

        long taskId = initialRun.TaskId.Value;
        TaskItem targetTask = _boardService.GetTask(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        TaskItem? parentTask = targetTask.ParentTaskId.HasValue
            ? _boardService.GetTask(targetTask.ParentTaskId.Value)
            : null;
        IReadOnlyList<TaskItem> allTasks = _boardService.Repository.GetAllTasks();
        IReadOnlyList<WorkflowStepExecutionRecord> executions = _workflowRepository.GetStepExecutions(runId);

        OrchestratorIdentity identity = OrchestratorAccessGuard.AuthorizeOrchestratorAction(
            targetTask,
            parentTask,
            request.Caller ?? new OrchestratorCallerIdentity(),
            allTasksInRepo: allTasks,
            repositoryRoot: _boardService.Config.RepositoryRoot,
            stepExecutions: executions,
            runTokenHash: initialRun.OrchestratorTokenHash,
            requireHumanApproval: false,
            actionName: "wf retry-step");

        if (request.ExpectedTaskRevision.HasValue)
        {
            _boardService.EnsureExpectedRevision(taskId, request.ExpectedTaskRevision.Value, "workflow_retry_step");
        }

        CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(initialRun);

        // 1) 状态白名单：{ Failed, Escalated, WaitingApproval }，以及工单未进合并队列的孤立 WaitingMerge 逃生口
        bool isOrphanedWaitingMerge = initialRun.Status == WorkflowRunStatus.WaitingMerge
            && targetTask.Status != Enum_TaskStatus.MergeQueued
            && !TaskStateMachine.IsTerminal(targetTask.Status);
        if (initialRun.Status is not (WorkflowRunStatus.Failed or WorkflowRunStatus.Escalated or WorkflowRunStatus.WaitingApproval)
            && !isOrphanedWaitingMerge)
        {
            return BuildOperationFailure(
                initialRun,
                graph,
                "RETRY_STEP_INVALID_STATUS",
                $"wf retry-step 仅允许在 Failed / Escalated / WaitingApproval（或工单未入合并队列的孤立 WaitingMerge）状态下执行，当前运行 '{runId}' 状态为 {initialRun.Status}。");
        }

        string? anchorCurrentStepId = !string.IsNullOrWhiteSpace(initialRun.CurrentStepId)
            ? initialRun.CurrentStepId.Trim()
            : executions
                .OrderByDescending(e => e.Sequence)
                .Select(e => e.StepId)
                .FirstOrDefault(id => !string.IsNullOrWhiteSpace(id) && graph.FindStep(id) is not null);
        if (string.IsNullOrWhiteSpace(anchorCurrentStepId))
        {
            return BuildOperationFailure(
                initialRun,
                graph,
                "RETRY_STEP_NO_ANCHOR",
                $"工作流运行 '{runId}' 缺少可定位的当前/最近执行步骤，无法校验祖先拓扑。");
        }

        string targetStepId = string.IsNullOrWhiteSpace(request.StepId)
            ? anchorCurrentStepId
            : request.StepId.Trim();

        // 2) 禁止指定 parallel 内单分支，必须指定父 parallel 步本身
        if (graph.FindBranch(targetStepId) is not null)
        {
            return BuildOperationFailure(
                initialRun,
                graph,
                "RETRY_STEP_PARALLEL_BRANCH_FORBIDDEN",
                $"禁止对 parallel 内单分支 '{targetStepId}' 执行 wf retry-step，请改为重试父 parallel 步骤。",
                targetStepId);
        }

        CompiledWorkflowStep? targetStep = graph.FindStep(targetStepId);
        if (targetStep is null)
        {
            return BuildOperationFailure(
                initialRun,
                graph,
                "RETRY_STEP_NOT_FOUND",
                $"工作流运行 '{runId}' 中不存在步骤 '{targetStepId}'。",
                targetStepId);
        }

        // 3) 禁止重放 deliver / publish 节点（孤立 WaitingMerge 的当前 deliver 步除外：仅允许恢复未真正入队的同一步骤）
        bool allowOrphanedDeliverRecovery = isOrphanedWaitingMerge
            && targetStep.Kind == WorkflowStepKind.Deliver
            && string.Equals(targetStepId, anchorCurrentStepId, StringComparison.OrdinalIgnoreCase);
        if ((targetStep.Kind is WorkflowStepKind.Deliver or WorkflowStepKind.Publish) && !allowOrphanedDeliverRecovery)
        {
            return BuildOperationFailure(
                initialRun,
                graph,
                "RETRY_STEP_FORBIDDEN_KIND",
                $"步骤 '{targetStepId}' 类型为 {targetStep.Kind}，禁止通过 wf retry-step 重放交付/发布节点。",
                targetStepId);
        }

        // 4) 目标步必须在本次 run 历史中实际执行过且非 Skipped
        bool executedInHistory = executions.Any(e =>
            string.Equals(e.StepId, targetStepId, StringComparison.Ordinal)
            && e.Status != WorkflowStepExecutionStatus.Skipped);
        if (!executedInHistory)
        {
            return BuildOperationFailure(
                initialRun,
                graph,
                "RETRY_STEP_NOT_EXECUTED",
                $"步骤 '{targetStepId}' 在运行 '{runId}' 历史中从未实际执行过（或仅被 Skipped），禁止跳转重试。",
                targetStepId);
        }

        // 5) 编译图中必须存在 targetStepId -> currentStepId 有向路径，且严禁在 WaitingApproval(RequiredHuman) 下前跳至 OnApprove 严格下游
        if (!HasDirectedPath(graph, targetStepId, anchorCurrentStepId))
        {
            return BuildOperationFailure(
                initialRun,
                graph,
                "RETRY_STEP_NOT_ANCESTOR",
                $"步骤 '{targetStepId}' 不是当前步骤 '{anchorCurrentStepId}' 的拓扑祖先（图中不存在 '{targetStepId}' -> '{anchorCurrentStepId}' 有向路径），禁止前跳或跨分支跳转。",
                targetStepId);
        }

        CompiledWorkflowStep? anchorStep = graph.FindStep(anchorCurrentStepId);
        if (initialRun.Status == WorkflowRunStatus.WaitingApproval
            && anchorStep is { Kind: WorkflowStepKind.Approval }
            && (anchorStep.ApprovalMode == WorkflowApprovalMode.RequiredHuman
                || TaskDeliveryGateService.IsPreDeliveryHumanApprovalStep(graph, anchorStep))
            && !string.Equals(targetStepId, anchorCurrentStepId, StringComparison.Ordinal)
            && IsStrictPostApprovalDescendant(graph, anchorCurrentStepId, targetStepId))
        {
            return BuildOperationFailure(
                initialRun,
                graph,
                "RETRY_STEP_NOT_ANCESTOR",
                $"当前正等待人类审批步骤 '{anchorCurrentStepId}'（RequiredHuman），禁止经环路前跳至审批下游步骤 '{targetStepId}' 绕过人类审批。",
                targetStepId);
        }

        string effectiveReason = string.IsNullOrWhiteSpace(request.Reason)
            ? $"协调者（{identity.Actor}）触发 wf retry-step 重试步骤 '{targetStepId}'"
            : request.Reason.Trim();
        DateTimeOffset now = DateTimeOffset.UtcNow;

        StateProbe.EnterServerSideTransition(taskId);
        try
        {
            (bool transitioned,
                WorkflowRunRecord? updatedRun,
                CompiledWorkflowGraph? latestGraph,
                string? previousExecutionId,
                List<string> previousBranchExecIds,
                bool shouldDriveNext,
                IReadOnlyList<WorkflowDiagnostic> txDiagnostics) =
                _boardService.ExecuteWorkflowTaskTransaction(repo =>
            {
                IReadOnlyList<TaskItem> txAllTasks = repo.GetAllTasks();
                Dictionary<long, TaskItem> taskById = txAllTasks.ToDictionary(t => t.Id);
                if (!taskById.TryGetValue(taskId, out TaskItem? txTask))
                {
                    throw new KeyNotFoundException($"找不到工单 #{taskId}。");
                }

                if (request.ExpectedTaskRevision.HasValue)
                {
                    repo.EnsureTaskRevision(taskId, request.ExpectedTaskRevision.Value, "workflow_retry_step");
                }

                WorkflowRunRecord run = _workflowRepository.GetRun(runId)
                    ?? throw new KeyNotFoundException($"找不到工作流运行 '{runId}'。");
                CompiledWorkflowGraph txGraph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
                bool txOrphanedWaitingMerge = run.Status == WorkflowRunStatus.WaitingMerge
                    && txTask.Status != Enum_TaskStatus.MergeQueued
                    && !TaskStateMachine.IsTerminal(txTask.Status);
                if (run.Status is not (WorkflowRunStatus.Failed or WorkflowRunStatus.Escalated or WorkflowRunStatus.WaitingApproval)
                    && !txOrphanedWaitingMerge)
                {
                    return (
                        false,
                        run,
                        txGraph,
                        (string?)null,
                        new List<string>(),
                        false,
                        (IReadOnlyList<WorkflowDiagnostic>)[new WorkflowDiagnostic("RETRY_STEP_INVALID_STATUS", $"运行 '{runId}' 状态已变更为 {run.Status}，无法执行 wf retry-step。")]);
                }

                int expectedGraphVersion = run.GraphVersion;
                string? prevExecId = run.CurrentExecutionId;
                List<string> prevBranchIds = [];
                HashSet<string> cancelledSlotSessions = new(StringComparer.OrdinalIgnoreCase);

                // 终结当前执行记录及活跃并行分支为 Cancelled
                if (!string.IsNullOrWhiteSpace(prevExecId))
                {
                    WorkflowStepExecutionRecord? prevExec = _workflowRepository.GetStepExecution(prevExecId);
                    if (prevExec is not null && !IsStepExecutionTerminal(prevExec))
                    {
                        if (!string.IsNullOrWhiteSpace(prevExec.SessionId))
                        {
                            cancelledSlotSessions.Add(prevExec.SessionId.Trim());
                        }
                        prevExec.Status = WorkflowStepExecutionStatus.Cancelled;
                        prevExec.Verdict = "cancelled";
                        prevExec.Error = effectiveReason;
                        prevExec.EndedAtUtc = now;
                        _workflowRepository.UpdateStepExecution(prevExec);
                    }
                }

                foreach (WorkflowActiveParallelBranch ab in run.ActiveParallelBranches)
                {
                    if (!ab.IsTerminal)
                    {
                        if (!string.IsNullOrWhiteSpace(ab.SessionId))
                        {
                            cancelledSlotSessions.Add(ab.SessionId.Trim());
                        }
                        prevBranchIds.Add(ab.ExecutionId);
                        WorkflowStepExecutionRecord? bExec = _workflowRepository.GetStepExecution(ab.ExecutionId);
                        if (bExec is not null && !IsStepExecutionTerminal(bExec))
                        {
                            if (!string.IsNullOrWhiteSpace(bExec.SessionId))
                            {
                                cancelledSlotSessions.Add(bExec.SessionId.Trim());
                            }
                            bExec.Status = WorkflowStepExecutionStatus.Cancelled;
                            bExec.Verdict = "cancelled";
                            bExec.Error = effectiveReason;
                            bExec.EndedAtUtc = now;
                            _workflowRepository.UpdateStepExecution(bExec);
                        }
                    }
                }

                RemoveSessionSlotsBySessionIds(run, cancelledSlotSessions);

                run.ActiveParallelBranches.Clear();
                run.ApprovalNonce = null;
                run.CurrentStepToken = null;
                run.LastError = null;
                run.OutcomeSummary = null;
                run.CompletedAtUtc = null;

                // 清理目标步及其下游可达节点的 ReviewBranchStates
                HashSet<string> downstreamIds = CollectReachableStepsAndBranches(txGraph, targetStepId);
                foreach (string key in run.ReviewBranchStates.Keys.Where(downstreamIds.Contains).ToList())
                {
                    run.ReviewBranchStates.Remove(key);
                }

                // 若目标步所在循环域已达上限导致先前 Escalated，清零该域计数以便协调者重试恢复
                CompiledWorkflowStep txTargetStep = txGraph.GetStepRequired(targetStepId);
                string targetLoopKey = WorkflowRuntimeEngine.BuildLoopKey(txTargetStep.SubflowDomainId, txTargetStep.Id);
                if (run.Status == WorkflowRunStatus.Escalated && run.LoopDomainIterations.ContainsKey(targetLoopKey))
                {
                    run.LoopDomainIterations[targetLoopKey] = 0;
                }

                // 复用状态机 ResumeFailedStep 激活目标步（置 Failed 确保严格按 targetStepId 激活而不擅跳 OnFail）
                IReadOnlyList<WorkflowStepExecutionRecord> txExecs = _workflowRepository.GetStepExecutions(run.RunId);
                int nextSeq = txExecs.Count > 0 ? txExecs.Max(e => e.Sequence) + 1 : 1;
                run.Status = WorkflowRunStatus.Failed;
                run.CurrentStepId = targetStepId;
                WorkflowStartResult resumed = _engine.ResumeFailedStep(run, txGraph, nextSeq, now, fallbackStepId: targetStepId);
                if (!resumed.Succeeded || resumed.Run is null || resumed.InitialExecution is null)
                {
                    return (
                        false,
                        run,
                        txGraph,
                        prevExecId,
                        prevBranchIds,
                        false,
                        resumed.Diagnostics);
                }

                if (txTargetStep.Kind != WorkflowStepKind.Approval)
                {
                    resumed.Run.ApprovalNonce = null;
                }

                _workflowRepository.InsertStepExecution(resumed.InitialExecution);
                if (resumed.BranchExecutions is { Count: > 0 })
                {
                    foreach (WorkflowStepExecutionRecord branchExec in resumed.BranchExecutions)
                    {
                        _workflowRepository.InsertStepExecution(branchExec);
                    }
                }

                _workflowRepository.UpdateRunWithCasOrThrow(resumed.Run, expectedGraphVersion, prevExecId);

                ClearTaskWaitingFields(txTask);
                txTask.LastError = null;
                txTask.UpdatedAtUtc = now;

                bool dispatchPaused = _boardService.Runtime.DispatchPaused;
                int maxConcurrent = _boardService.Runtime.EffectiveMaxConcurrency;
                int activeSlots = txAllTasks.Count(t =>
                    t.Id != taskId
                    && t.ExecutionMode != Enum_ExecutionMode.ExternalSession
                    && t.Status is Enum_TaskStatus.Running or Enum_TaskStatus.Planning);
                bool prereqsOk = TaskBoardService.AreTaskPrerequisitesSatisfied(txTask, txAllTasks, taskById);
                bool canRunImmediately = prereqsOk && !dispatchPaused && activeSlots < maxConcurrent;

                if (canRunImmediately)
                {
                    txTask.Status = Enum_TaskStatus.Running;
                }
                else
                {
                    txTask.Status = prereqsOk ? Enum_TaskStatus.Queued : Enum_TaskStatus.Blocked;
                }

                repo.UpdateTask(txTask);
                repo.RecordStageTransition(txTask.Id, txTask.Status, now, $"协调者重试工作流步骤 '{targetStepId}'");
                repo.AppendEvent(
                    txTask.Id,
                    Enum_EventKind.Retried,
                    $"协调者（{identity.Actor}）执行 wf retry-step：回退并重试步骤 '{targetStepId}'（原因：{effectiveReason}），工单进入 {txTask.Status}。",
                    $"RunId={runId}; TargetStepId={targetStepId}; PreviousExecId={prevExecId ?? "-"}; NewExecId={resumed.InitialExecution.ExecutionId}; Actor={identity.ApprovalSource}");

                return (true, resumed.Run, txGraph, prevExecId, prevBranchIds, canRunImmediately, (IReadOnlyList<WorkflowDiagnostic>)[]);
            }, r => r.Item1 ? $"workflow_retry_step:{taskId}" : null);

            if (!transitioned || updatedRun is null || latestGraph is null)
            {
                return new WorkflowTaskOperationResult(
                    false,
                    updatedRun ?? initialRun,
                    latestGraph ?? graph,
                    _workflowRepository.GetStepExecutions(runId),
                    _promptBuilder.TryComposeCurrentStep(updatedRun ?? initialRun, latestGraph ?? graph, _boardService.GetTaskDetail(taskId)?.Task),
                    txDiagnostics.Count > 0
                        ? txDiagnostics
                        : [new WorkflowDiagnostic("RETRY_STEP_FAILED", "工作流步骤重试失败。", targetStepId)]);
            }

            // 事务外释放旧步骤资源锁、只读基线并通知 WaitHub
            if (!string.IsNullOrWhiteSpace(previousExecutionId))
            {
                _resourceLockManager.ReleaseByExecution(runId, previousExecutionId);
                _governanceService?.ClearReadOnlyWorkspaceBaseline($"wf:{runId}:{previousExecutionId}");
            }

            foreach (string prevBranchId in previousBranchExecIds)
            {
                _resourceLockManager.ReleaseByExecution(runId, prevBranchId);
                _governanceService?.ClearReadOnlyWorkspaceBaseline($"wf:{runId}:{prevBranchId}");
            }

            StateProbe.UpdateFromRun(taskId, updatedRun, latestGraph);
            WaitHub.NotifyExecutionChanged(runId, previousExecutionId, taskId);
            foreach (string prevBranchId in previousBranchExecIds)
            {
                WaitHub.NotifyExecutionChanged(runId, prevBranchId, taskId);
            }

            bool canDriveNow = shouldDriveNext
                && !updatedRun.IsTerminal
                && (_taskCoordinator is not null
                    || targetStep.Kind is not (WorkflowStepKind.Agent or WorkflowStepKind.Decision));
            if (canDriveNow)
            {
                return await DriveCurrentStepUnderGateAsync(taskId, runId, gate, _disposeCts.Token).ConfigureAwait(false);
            }

            return BuildOperationSuccess(updatedRun, latestGraph, taskId);
        }
        finally
        {
            StateProbe.ExitServerSideTransition(taskId);
        }
    }

    private WorkflowTaskOperationResult HandleToolScriptFaultHandoffUnderGate(
        long taskId,
        string runId,
        WorkflowRunRecord initialRun,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep currentStep,
        WorkflowAdvanceRequest request,
        string faultKind)
    {
        DateTimeOffset now = request.NowUtc ?? DateTimeOffset.UtcNow;
        string previousExecutionId = initialRun.CurrentExecutionId!;
        string detailMessage = !string.IsNullOrWhiteSpace(request.Error)
            ? request.Error.Trim()
            : (!string.IsNullOrWhiteSpace(request.Summary)
                ? request.Summary.Trim()
                : $"步骤 '{currentStep.Id}' 上报工具/脚本故障（faultKind={faultKind}），需要协调者介入处置。");
        string faultSummary = $"[TOOL_SCRIPT_FAULT] 步骤 '{currentStep.Id}' 上报工具/脚本故障（faultKind={faultKind}）：{detailMessage}";

        WorkflowRunRecord updatedRun = _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            WorkflowRunRecord run = _workflowRepository.GetRun(runId)
                ?? throw new KeyNotFoundException($"找不到工作流运行 '{runId}'。");
            int expectedGraphVersion = run.GraphVersion;
            string? expectedExecId = run.CurrentExecutionId;
            WorkflowStepExecutionRecord? exec = !string.IsNullOrWhiteSpace(run.CurrentExecutionId)
                ? _workflowRepository.GetStepExecution(run.CurrentExecutionId)
                : null;

            Dictionary<string, string> fields = request.Fields is not null
                ? new Dictionary<string, string>(request.Fields, StringComparer.Ordinal)
                : new Dictionary<string, string>(StringComparer.Ordinal);
            fields["faultKind"] = faultKind;

            if (exec is not null)
            {
                exec.Status = WorkflowStepExecutionStatus.Failed;
                exec.Verdict = "tool_script_fault";
                exec.Error = faultSummary;
                exec.EndedAtUtc = now;
                exec.ReworkCauseKind = request.ReworkCauseKind ?? Enum_ReworkCauseKind.ToolOrEnvError;
                exec.ReworkCauseConfidence = request.ReworkCauseConfidence ?? Enum_CauseConfidence.Explicit;
                exec.ReworkCauseNote = string.IsNullOrWhiteSpace(request.ReworkCauseNote)
                    ? $"faultKind={faultKind}: {detailMessage}"
                    : request.ReworkCauseNote.Trim();
                exec.Output = new WorkflowStepOutput
                {
                    StepId = currentStep.Id,
                    GlobalAttempt = exec.GlobalAttempt,
                    LoopIteration = exec.LoopIteration,
                    Verdict = "tool_script_fault",
                    Summary = faultSummary,
                    ArtifactPath = request.ArtifactPath,
                    Fields = fields
                };
                _workflowRepository.UpdateStepExecution(exec);
            }

            run.StepOutputs[currentStep.Id] = new WorkflowStepOutput
            {
                StepId = currentStep.Id,
                GlobalAttempt = exec?.GlobalAttempt ?? 1,
                LoopIteration = exec?.LoopIteration ?? 0,
                Verdict = "tool_script_fault",
                Summary = faultSummary,
                ArtifactPath = request.ArtifactPath,
                Fields = fields
            };
            run.Status = WorkflowRunStatus.Escalated;
            run.CurrentStepToken = null;
            run.ApprovalNonce = null;
            run.LastError = faultSummary;
            run.OutcomeSummary = faultSummary;
            run.CompletedAtUtc = now;
            run.UpdatedAtUtc = now;
            _workflowRepository.UpdateRunWithCasOrThrow(run, expectedGraphVersion, expectedExecId);

            TaskItem? task = repo.GetTask(taskId);
            if (task is not null && !TaskStateMachine.IsTerminal(task.Status))
            {
                task.Status = Enum_TaskStatus.Failed;
                task.LastError = faultSummary;
                ClearTaskWaitingFields(task);
                task.UpdatedAtUtc = now;
                repo.UpdateTask(task);
                repo.RecordStageTransition(task.Id, Enum_TaskStatus.Failed, now, $"工具/脚本故障转交协调者（{faultKind}）");
                repo.AppendEvent(
                    task.Id,
                    Enum_EventKind.StatusChanged,
                    faultSummary,
                    $"RunId={runId}; StepId={currentStep.Id}; ExecId={previousExecutionId}; FaultKind={faultKind}");
            }

            return run;
        }, $"workflow_tool_fault_handoff:{taskId}");

        _resourceLockManager.ReleaseAllForRun(runId);
        _governanceService?.ClearReadOnlyWorkspaceBaseline($"wf:{runId}:{previousExecutionId}");
        StateProbe.ClearTask(taskId);
        ClearRunUsageWatermarks(runId);
        _promptBuilder.TryIndexTerminalWorkflowRunQuietly(updatedRun);
        WaitHub.NotifyExecutionChanged(runId, previousExecutionId, taskId);

        TaskItem? taskSnap = _boardService.GetTask(taskId);
        RaiseOrchestratorEscalation(new ParentEscalationEvent
        {
            ParentTaskId = taskSnap?.ParentTaskId ?? 0,
            ChildTaskId = taskId,
            ChildTaskTitle = taskSnap?.Title ?? string.Empty,
            EscalationKind = "CHILD_TOOL_FAULT_HANDOFF",
            Summary = faultSummary,
            Reason = detailMessage,
            StepId = currentStep.Id,
            RunId = runId,
            ArtifactPath = request.ArtifactPath,
            FaultKind = faultKind,
            EventGroup = "tool_fault",
            CorrelationId = $"{runId}:{previousExecutionId}"
        });

        return BuildOperationSuccess(updatedRun, graph, taskId);
    }

    private async Task<WorkflowTaskOperationResult> HandleParallelToolScriptFaultHandoffUnderGateAsync(
        long taskId,
        string runId,
        WorkflowRunRecord initialRun,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep parallelStep,
        WorkflowActiveParallelBranch activeBranch,
        WorkflowAdvanceRequest request,
        string faultKind,
        CancellationToken cancellationToken)
    {
        DateTimeOffset now = request.NowUtc ?? DateTimeOffset.UtcNow;
        string parentExecutionId = initialRun.CurrentExecutionId!;
        string detailMessage = !string.IsNullOrWhiteSpace(request.Error)
            ? request.Error.Trim()
            : (!string.IsNullOrWhiteSpace(request.Summary)
                ? request.Summary.Trim()
                : $"并行分支 '{activeBranch.CompiledBranchId}' 上报工具/脚本故障（faultKind={faultKind}），需要协调者介入处置。");
        string faultSummary = $"[TOOL_SCRIPT_FAULT] 并行分支 '{activeBranch.CompiledBranchId}' 上报工具/脚本故障（faultKind={faultKind}）：{detailMessage}";

        List<(string SessionId, string AdapterName)> siblingSessionsToCancel = [];
        TaskItem? taskPreSnap = _boardService.GetTask(taskId);

        WorkflowRunRecord updatedRun = _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            WorkflowRunRecord run = _workflowRepository.GetRun(runId)
                ?? throw new KeyNotFoundException($"找不到工作流运行 '{runId}'。");
            int expectedGraphVersion = run.GraphVersion;
            string? expectedExecId = run.CurrentExecutionId;

            Dictionary<string, string> fields = request.Fields is not null
                ? new Dictionary<string, string>(request.Fields, StringComparer.Ordinal)
                : new Dictionary<string, string>(StringComparer.Ordinal);
            fields["faultKind"] = faultKind;

            WorkflowStepExecutionRecord? branchExec = _workflowRepository.GetStepExecution(activeBranch.ExecutionId);
            if (branchExec is not null)
            {
                branchExec.Status = WorkflowStepExecutionStatus.Failed;
                branchExec.Verdict = "tool_script_fault";
                branchExec.Error = faultSummary;
                branchExec.EndedAtUtc = now;
                branchExec.ReworkCauseKind = request.ReworkCauseKind ?? Enum_ReworkCauseKind.ToolOrEnvError;
                branchExec.ReworkCauseConfidence = request.ReworkCauseConfidence ?? Enum_CauseConfidence.Explicit;
                branchExec.ReworkCauseNote = $"faultKind={faultKind}: {detailMessage}";
                branchExec.Output = new WorkflowStepOutput
                {
                    StepId = activeBranch.CompiledBranchId,
                    GlobalAttempt = branchExec.GlobalAttempt,
                    LoopIteration = branchExec.LoopIteration,
                    Verdict = "tool_script_fault",
                    Summary = faultSummary,
                    ArtifactPath = request.ArtifactPath,
                    Fields = fields
                };
                _workflowRepository.UpdateStepExecution(branchExec);
            }

            foreach (WorkflowActiveParallelBranch other in run.ActiveParallelBranches)
            {
                if (!other.IsTerminal && !string.Equals(other.ExecutionId, activeBranch.ExecutionId, StringComparison.Ordinal))
                {
                    if (!string.IsNullOrWhiteSpace(other.SessionId))
                    {
                        siblingSessionsToCancel.Add((other.SessionId, other.AdapterName ?? taskPreSnap?.AdapterName ?? BoardCoreConsts.DEFAULT_ADAPTER_NAME));
                    }

                    WorkflowStepExecutionRecord? sibExec = _workflowRepository.GetStepExecution(other.ExecutionId);
                    if (sibExec is not null && !IsStepExecutionTerminal(sibExec))
                    {
                        sibExec.Status = WorkflowStepExecutionStatus.Cancelled;
                        sibExec.Verdict = "cancelled";
                        sibExec.Error = faultSummary;
                        sibExec.EndedAtUtc = now;
                        _workflowRepository.UpdateStepExecution(sibExec);
                    }
                }
            }

            WorkflowStepExecutionRecord? parentExec = _workflowRepository.GetStepExecution(parentExecutionId);
            if (parentExec is not null && !IsStepExecutionTerminal(parentExec))
            {
                parentExec.Status = WorkflowStepExecutionStatus.Failed;
                parentExec.Verdict = "tool_script_fault";
                parentExec.Error = faultSummary;
                parentExec.EndedAtUtc = now;
                _workflowRepository.UpdateStepExecution(parentExec);
            }

            run.ActiveParallelBranches.Clear();
            run.Status = WorkflowRunStatus.Escalated;
            run.CurrentStepToken = null;
            run.ApprovalNonce = null;
            run.LastError = faultSummary;
            run.OutcomeSummary = faultSummary;
            run.CompletedAtUtc = now;
            run.UpdatedAtUtc = now;
            _workflowRepository.UpdateRunWithCasOrThrow(run, expectedGraphVersion, expectedExecId);

            TaskItem? task = repo.GetTask(taskId);
            if (task is not null && !TaskStateMachine.IsTerminal(task.Status))
            {
                task.Status = Enum_TaskStatus.Failed;
                task.LastError = faultSummary;
                ClearTaskWaitingFields(task);
                task.UpdatedAtUtc = now;
                repo.UpdateTask(task);
                repo.RecordStageTransition(task.Id, Enum_TaskStatus.Failed, now, $"并行分支工具/脚本故障转交协调者（{faultKind}）");
                repo.AppendEvent(
                    task.Id,
                    Enum_EventKind.StatusChanged,
                    faultSummary,
                    $"RunId={runId}; StepId={activeBranch.CompiledBranchId}; ExecId={activeBranch.ExecutionId}; FaultKind={faultKind}");
            }

            return run;
        }, $"workflow_tool_fault_handoff:{taskId}");

        foreach ((string sid, string adp) in siblingSessionsToCancel)
        {
            await TryCancelSessionWithAdapterSafeAsync(taskId, adp, sid, cancellationToken).ConfigureAwait(false);
        }

        _governanceService?.ClearReadOnlyWorkspaceBaseline($"wf:{runId}:{parentExecutionId}");
        _resourceLockManager.ReleaseAllForRun(runId);
        StateProbe.ClearTask(taskId);
        ClearRunUsageWatermarks(runId);
        _promptBuilder.TryIndexTerminalWorkflowRunQuietly(updatedRun);
        WaitHub.NotifyExecutionChanged(runId, activeBranch.ExecutionId, taskId);
        WaitHub.NotifyExecutionChanged(runId, parentExecutionId, taskId);

        TaskItem? taskSnap = _boardService.GetTask(taskId);
        RaiseOrchestratorEscalation(new ParentEscalationEvent
        {
            ParentTaskId = taskSnap?.ParentTaskId ?? 0,
            ChildTaskId = taskId,
            ChildTaskTitle = taskSnap?.Title ?? string.Empty,
            EscalationKind = "CHILD_TOOL_FAULT_HANDOFF",
            Summary = faultSummary,
            Reason = detailMessage,
            StepId = activeBranch.CompiledBranchId,
            RunId = runId,
            ArtifactPath = request.ArtifactPath,
            FaultKind = faultKind,
            EventGroup = "tool_fault",
            CorrelationId = $"{runId}:{activeBranch.ExecutionId}"
        });

        return BuildOperationSuccess(updatedRun, graph, taskId);
    }

    private static string? ResolveEffectiveFaultKind(string? explicitFaultKind, IReadOnlyDictionary<string, string>? fields)
    {
        if (!string.IsNullOrWhiteSpace(explicitFaultKind))
        {
            return explicitFaultKind.Trim();
        }

        if (fields is not null)
        {
            if (fields.TryGetValue("faultKind", out string? fk) && !string.IsNullOrWhiteSpace(fk))
            {
                return fk.Trim();
            }

            if (fields.TryGetValue("fault_kind", out string? fkSnake) && !string.IsNullOrWhiteSpace(fkSnake))
            {
                return fkSnake.Trim();
            }
        }

        return null;
    }

    private void RaiseOrchestratorEscalation(ParentEscalationEvent evt)
    {
        Action<ParentEscalationEvent>? handler = OrchestratorEscalationRaised;
        if (handler is null)
        {
            return;
        }

        try
        {
            handler(evt);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(
                ex,
                "发射协调者升级事件 {Kind}（TaskId=#{TaskId}, RunId={RunId}）时订阅者异常，已安全吞吐",
                evt.EscalationKind,
                evt.ChildTaskId,
                evt.RunId);
        }
    }

    private void RaiseTerminalFailureEscalationIfNeeded(
        long taskId,
        WorkflowRunRecord run,
        string? stepId,
        string? executionId,
        string? artifactPath = null)
    {
        if (run.Status is not (WorkflowRunStatus.Escalated or WorkflowRunStatus.Failed))
        {
            return;
        }

        TaskItem? task = _boardService.GetTask(taskId);
        string kind = run.Status == WorkflowRunStatus.Escalated ? "CHILD_ESCALATED" : "CHILD_FAILED";
        string summary = run.LastError ?? run.OutcomeSummary ?? $"工作流运行 '{run.RunId}' 进入 {run.Status} 状态。";
        string correlationId = !string.IsNullOrWhiteSpace(executionId)
            ? $"{run.RunId}:{executionId}"
            : run.RunId;

        RaiseOrchestratorEscalation(new ParentEscalationEvent
        {
            ParentTaskId = task?.ParentTaskId ?? 0,
            ChildTaskId = taskId,
            ChildTaskTitle = task?.Title ?? string.Empty,
            EscalationKind = kind,
            Summary = summary,
            Reason = run.LastError,
            StepId = stepId ?? run.CurrentStepId,
            RunId = run.RunId,
            ArtifactPath = artifactPath,
            EventGroup = "terminal_failure",
            CorrelationId = correlationId
        });
    }

    internal static bool HasDirectedPath(CompiledWorkflowGraph graph, string fromStepId, string toStepId)
    {
        if (string.Equals(fromStepId, toStepId, StringComparison.Ordinal))
        {
            return true;
        }

        HashSet<string> visited = new(StringComparer.Ordinal) { fromStepId };
        Queue<string> queue = new();
        queue.Enqueue(fromStepId);

        while (queue.Count > 0)
        {
            string current = queue.Dequeue();
            CompiledWorkflowStep? step = graph.FindStep(current);
            if (step is null)
            {
                continue;
            }

            foreach (CompiledWorkflowEdge edge in step.OutgoingEdges)
            {
                if (string.IsNullOrWhiteSpace(edge.ToStepId) || WorkflowTargets.IsBuiltinTerminal(edge.ToStepId))
                {
                    continue;
                }

                if (string.Equals(edge.ToStepId, toStepId, StringComparison.Ordinal))
                {
                    return true;
                }

                if (visited.Add(edge.ToStepId))
                {
                    queue.Enqueue(edge.ToStepId);
                }
            }
        }

        return false;
    }

    /// <summary>
    /// 检测在存在环路的图中，目标步是否属于当前审批节点 <c>OnApprove</c> 的严格下游
    /// （即不走回边时位于审批之后、且从目标步不走回边无法到达该审批节点），防止经环路回边前跳绕过 <c>RequiredHuman</c>。
    /// </summary>
    private static bool IsStrictPostApprovalDescendant(
        CompiledWorkflowGraph graph,
        string approvalStepId,
        string candidateTargetStepId)
    {
        CompiledWorkflowStep? approvalStep = graph.FindStep(approvalStepId);
        if (approvalStep is null)
        {
            return false;
        }

        // 1) 从 approvalStep 的 OnApprove 边沿非回边出发，检查能否到达 candidateTargetStepId
        HashSet<string> postApprovalForward = new(StringComparer.Ordinal);
        Queue<string> q = new();
        foreach (CompiledWorkflowEdge edge in approvalStep.OutgoingEdges)
        {
            if (edge.Kind == WorkflowEdgeKind.OnApprove
                && !string.IsNullOrWhiteSpace(edge.ToStepId)
                && !WorkflowTargets.IsBuiltinTerminal(edge.ToStepId)
                && postApprovalForward.Add(edge.ToStepId))
            {
                q.Enqueue(edge.ToStepId);
            }
        }

        while (q.Count > 0)
        {
            string cur = q.Dequeue();
            CompiledWorkflowStep? step = graph.FindStep(cur);
            if (step is null)
            {
                continue;
            }

            foreach (CompiledWorkflowEdge edge in step.OutgoingEdges)
            {
                if (edge.IsLoopEdge
                    || string.IsNullOrWhiteSpace(edge.ToStepId)
                    || WorkflowTargets.IsBuiltinTerminal(edge.ToStepId))
                {
                    continue;
                }

                if (postApprovalForward.Add(edge.ToStepId))
                {
                    q.Enqueue(edge.ToStepId);
                }
            }
        }

        if (!postApprovalForward.Contains(candidateTargetStepId))
        {
            return false;
        }

        // 2) 检查从 candidateTargetStepId 沿非回边能否到达 approvalStepId；若不能，则 candidate 严格位于审批下游
        HashSet<string> visited = new(StringComparer.Ordinal) { candidateTargetStepId };
        Queue<string> forwardToApproval = new();
        forwardToApproval.Enqueue(candidateTargetStepId);
        while (forwardToApproval.Count > 0)
        {
            string cur = forwardToApproval.Dequeue();
            CompiledWorkflowStep? step = graph.FindStep(cur);
            if (step is null)
            {
                continue;
            }

            foreach (CompiledWorkflowEdge edge in step.OutgoingEdges)
            {
                if (edge.IsLoopEdge
                    || string.IsNullOrWhiteSpace(edge.ToStepId)
                    || WorkflowTargets.IsBuiltinTerminal(edge.ToStepId))
                {
                    continue;
                }

                if (string.Equals(edge.ToStepId, approvalStepId, StringComparison.Ordinal))
                {
                    return false;
                }

                if (visited.Add(edge.ToStepId))
                {
                    forwardToApproval.Enqueue(edge.ToStepId);
                }
            }
        }

        return true;
    }

    private static HashSet<string> CollectReachableStepsAndBranches(CompiledWorkflowGraph graph, string startStepId)
    {
        HashSet<string> visited = new(StringComparer.Ordinal);
        Queue<string> queue = new();
        if (visited.Add(startStepId))
        {
            queue.Enqueue(startStepId);
        }

        while (queue.Count > 0)
        {
            string current = queue.Dequeue();
            CompiledWorkflowStep? step = graph.FindStep(current);
            if (step is null)
            {
                continue;
            }

            foreach (CompiledWorkflowParallelBranch branch in step.ParallelBranches)
            {
                visited.Add(branch.CompiledBranchId);
            }

            foreach (CompiledWorkflowEdge edge in step.OutgoingEdges)
            {
                if (!string.IsNullOrWhiteSpace(edge.ToStepId)
                    && !WorkflowTargets.IsBuiltinTerminal(edge.ToStepId)
                    && visited.Add(edge.ToStepId))
                {
                    queue.Enqueue(edge.ToStepId);
                }
            }
        }

        return visited;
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
            bool isActiveParallelBranch = !latestRun.IsTerminal
                && latestRun.ActiveParallelBranches.Any(b =>
                    string.Equals(b.ExecutionId, executionId, StringComparison.Ordinal) && !b.IsTerminal);
            bool stillActiveOnExecution = !latestRun.IsTerminal
                && (string.Equals(latestRun.CurrentExecutionId, executionId, StringComparison.Ordinal) || isActiveParallelBranch)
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
        CancellationToken cancellationToken,
        string? eventMessageOverride = null,
        string? eventDetail = null,
        long? expectedRevision = null,
        string? revisionOperationName = null)
    {
        return retryMode == Enum_WorkflowRetryMode.RestartWorkflow
            ? RestartWorkflowTaskAsync(taskId, cancellationToken, expectedRevision, revisionOperationName)
            : ResumeFailedWorkflowStepAsync(taskId, cancellationToken, eventMessageOverride, eventDetail, expectedRevision, revisionOperationName);
    }

    public Task<TaskItem> RequeueWorkflowTaskAsync(
        long taskId,
        string? reason,
        CancellationToken cancellationToken)
    {
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        ValidateRequeueWorkflowEligibility(taskId, detail.Task);

        string? runId = !string.IsNullOrWhiteSpace(detail.Task.WorkflowRunId)
            ? detail.Task.WorkflowRunId.Trim()
            : _workflowRepository.GetActiveRunByTaskId(taskId)?.RunId;

        if (!string.IsNullOrWhiteSpace(runId))
        {
            // 先完成前置只读快检再取消旧代次运行 CTS，防止非法回队请求误杀活跃步骤，随后进入 _runAdvanceGates[runId] 二次复核。
            CancelRunExecutionToken(runId);
            return ExecuteUnderAdvanceGateAsync(
                runId,
                (gate, ct) => RequeueWorkflowTaskUnderGateAsync(taskId, reason, gate, ct),
                cancellationToken,
                linkRunCancellation: false);
        }

        return RequeueWorkflowTaskCoreAsync(taskId, reason, cancellationToken);
    }

    private static void ValidateRequeueWorkflowEligibility(long taskId, TaskItem snapshot)
    {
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
    }

    private Task<TaskItem> RequeueWorkflowTaskUnderGateAsync(
        long taskId,
        string? reason,
        RunGateToken gate,
        CancellationToken cancellationToken)
        => RequeueWorkflowTaskCoreAsync(taskId, reason, cancellationToken);

    private async Task<TaskItem> RequeueWorkflowTaskCoreAsync(
        long taskId,
        string? reason,
        CancellationToken cancellationToken)
    {
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        TaskItem snapshot = detail.Task;
        ValidateRequeueWorkflowEligibility(taskId, snapshot);

        // 先尝试中止旧会话（含主会话及全部并行活跃分支会话，使用各自真实 Adapter）。
        HashSet<string> cancelledSessionIds = new(StringComparer.OrdinalIgnoreCase);
        if (!string.IsNullOrWhiteSpace(snapshot.SessionId) && snapshot.DispatchMode != Enum_SessionDispatchMode.WakeBoundSession)
        {
            cancelledSessionIds.Add(snapshot.SessionId.Trim());
            await TryCancelSessionSafeAsync(snapshot, snapshot.SessionId, cancellationToken).ConfigureAwait(false);
        }

        IReadOnlyList<(string BranchId, string SessionId, string AdapterName)> activeParallelSessions =
            GetActiveParallelBranchSessions(taskId);
        foreach ((_, string branchSid, string branchAdapter) in activeParallelSessions)
        {
            if (cancelledSessionIds.Add(branchSid))
            {
                await TryCancelSessionWithAdapterSafeAsync(taskId, branchAdapter, branchSid, cancellationToken)
                    .ConfigureAwait(false);
            }
        }

        DateTimeOffset now = DateTimeOffset.UtcNow;
        (TaskItem updated, WorkflowRunRecord? rotatedRun, string? activeExecutionId, List<string> rotatedBranchExecIds) =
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
                List<string> branchExecIds = [];
                if (activeRun is not null && !activeRun.IsTerminal && !string.IsNullOrWhiteSpace(activeRun.CurrentExecutionId))
                {
                    WorkflowStepExecutionRecord? currentExec = _workflowRepository.GetStepExecution(activeRun.CurrentExecutionId);
                    if (currentExec is not null)
                    {
                        _engine.RotateStepToken(activeRun, currentExec, now);
                        _workflowRepository.UpdateStepExecution(currentExec);
                        execId = currentExec.ExecutionId;
                    }

                    if (activeRun.ActiveParallelBranches.Count > 0)
                    {
                        foreach (WorkflowActiveParallelBranch ab in activeRun.ActiveParallelBranches)
                        {
                            if (ab.IsTerminal)
                            {
                                continue;
                            }

                            WorkflowStepExecutionRecord? bExec = _workflowRepository.GetStepExecution(ab.ExecutionId);
                            if (bExec is not null)
                            {
                                _engine.RotateStepToken(activeRun, bExec, now);
                                bExec.SessionId = null;
                                bExec.Status = WorkflowStepExecutionStatus.Pending;
                                _workflowRepository.UpdateStepExecution(bExec);
                                branchExecIds.Add(bExec.ExecutionId);
                            }

                            ab.SessionId = null;
                            ab.Status = WorkflowStepExecutionStatus.Pending;
                        }
                    }

                    RemoveSessionSlotsBySessionIds(activeRun, cancelledSessionIds);
                    _workflowRepository.UpdateRun(activeRun);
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
                    task.SessionLaunchedReadOnly = false;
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
                return (task, activeRun, execId, branchExecIds);
            }, $"task_requeued:{taskId}");

        _resourceLockManager.ReleaseAllForTask(_boardService.Config.RepositoryId, taskId);
        if (rotatedRun is not null && !string.IsNullOrWhiteSpace(activeExecutionId))
        {
            _governanceService?.ClearReadOnlyWorkspaceBaseline($"wf:{rotatedRun.RunId}:{activeExecutionId}");
        }

        _boardService.Runtime.RemoveStaleSessionTaskId(updated.Id);
        if (rotatedRun is not null)
        {
            StateProbe.UpdateFromRun(taskId, rotatedRun);
            WaitHub.NotifyExecutionChanged(rotatedRun.RunId, activeExecutionId, taskId);
            foreach (string bExecId in rotatedBranchExecIds)
            {
                WaitHub.NotifyExecutionChanged(rotatedRun.RunId, bExecId, taskId);
            }
        }

        return updated;
    }

    public void CancelActiveRunForTask(long taskId, string reason)
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        string effectiveReason = string.IsNullOrWhiteSpace(reason) ? "工单已撤销" : reason.Trim();
        string? probeRunId = StateProbe.GetSnapshot(taskId)?.RunId;

        // 严禁在此方法重入 ExecuteUnderAdvanceGateAsync（CancelRunUnderGate 已持有门禁）；
        // 改为事务落库取消后通过每运行取消 CTS 中断在途步骤并退役当前门禁代次。
        (WorkflowRunRecord? cancelledRun, string? execId, List<string> cancelledBranchExecIds) =
            _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            WorkflowRunRecord? run = _workflowRepository.GetActiveRunByTaskId(taskId);
            if (run is null || run.IsTerminal)
            {
                return ((WorkflowRunRecord?)null, (string?)null, new List<string>());
            }

            WorkflowStepExecutionRecord? currentExec = string.IsNullOrWhiteSpace(run.CurrentExecutionId)
                ? null
                : _workflowRepository.GetStepExecution(run.CurrentExecutionId);

            List<string> branchExecIds = [];
            foreach (WorkflowActiveParallelBranch ab in run.ActiveParallelBranches)
            {
                if (!ab.IsTerminal)
                {
                    WorkflowStepExecutionRecord? bExec = _workflowRepository.GetStepExecution(ab.ExecutionId);
                    if (bExec is not null && !bExec.EndedAtUtc.HasValue)
                    {
                        bExec.Status = WorkflowStepExecutionStatus.Cancelled;
                        bExec.Error = effectiveReason;
                        bExec.EndedAtUtc = now;
                        _workflowRepository.UpdateStepExecution(bExec);
                        branchExecIds.Add(bExec.ExecutionId);
                    }
                }
            }

            _engine.Cancel(run, currentExec, effectiveReason, now);
            if (currentExec is not null)
            {
                _workflowRepository.UpdateStepExecution(currentExec);
            }

            _workflowRepository.UpdateRun(run);
            return (run, currentExec?.ExecutionId, branchExecIds);
        }, $"workflow_run_cancelled:{taskId}");

        string? targetRunId = cancelledRun?.RunId ?? probeRunId;
        CancelRunExecutionToken(targetRunId);

        _resourceLockManager.ReleaseAllForTask(_boardService.Config.RepositoryId, taskId);
        StateProbe.ClearTask(taskId);
        if (cancelledRun is not null)
        {
            _resourceLockManager.ReleaseAllForRun(cancelledRun.RunId);
            if (!string.IsNullOrWhiteSpace(execId))
            {
                _governanceService?.ClearReadOnlyWorkspaceBaseline($"wf:{cancelledRun.RunId}:{execId}");
            }
            ClearRunUsageWatermarks(cancelledRun.RunId);
            if (cancelledRun.IsTerminal)
            {
                _promptBuilder.TryIndexTerminalWorkflowRunQuietly(cancelledRun);
            }
            WaitHub.NotifyExecutionChanged(cancelledRun.RunId, execId, taskId);
            foreach (string bExecId in cancelledBranchExecIds)
            {
                WaitHub.NotifyExecutionChanged(cancelledRun.RunId, bExecId, taskId);
            }
        }
        else
        {
            WaitHub.NotifyTaskChanged(taskId);
        }
    }

    private void CancelRunUnderGate(string runId, string reason, RunGateToken gate)
    {
        WorkflowRunRecord? existing = _workflowRepository.GetRun(runId);
        if (existing is null || existing.IsTerminal)
        {
            return;
        }

        if (existing.TaskId.HasValue)
        {
            CancelActiveRunForTask(existing.TaskId.Value, reason);
            return;
        }

        DateTimeOffset now = DateTimeOffset.UtcNow;
        string effectiveReason = string.IsNullOrWhiteSpace(reason) ? "工作流运行已取消" : reason.Trim();
        _boardService.ExecuteWorkflowTaskTransaction(_ =>
        {
            WorkflowRunRecord? run = _workflowRepository.GetRun(runId);
            if (run is null || run.IsTerminal)
            {
                return;
            }

            int expectedGraphVersion = run.GraphVersion;
            string? expectedExecId = run.CurrentExecutionId;
            WorkflowStepExecutionRecord? currentExec = string.IsNullOrWhiteSpace(run.CurrentExecutionId)
                ? null
                : _workflowRepository.GetStepExecution(run.CurrentExecutionId);
            _engine.Cancel(run, currentExec, effectiveReason, now);
            if (currentExec is not null)
            {
                _workflowRepository.UpdateStepExecution(currentExec);
            }

            _workflowRepository.TryUpdateRunWithCas(run, expectedGraphVersion, expectedExecId);
        }, $"workflow_run_cancelled:{runId}");
    }

    private Task<WorkflowSpliceOperationResult> SpliceUnderGateAsync(
        string runId,
        WorkflowSpliceRequest request,
        OrchestratorCallerIdentity? caller,
        RunGateToken gate,
        CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();

        // 若调用方传入了身份上下文，在任何幂等查重与状态探针之前先做三权分立硬鉴权
        string? authorizedActor = null;
        if (caller is not null)
        {
            WorkflowRunRecord authRun = _workflowRepository.GetRun(runId)
                ?? throw new KeyNotFoundException($"找不到 task_bound 工作流运行 '{runId}'。");
            if (!authRun.TaskId.HasValue)
            {
                throw new InvalidOperationException($"工作流运行 '{runId}' 未绑定工单。");
            }

            TaskItem authTask = _boardService.GetTask(authRun.TaskId.Value)
                ?? throw new KeyNotFoundException($"找不到工单 #{authRun.TaskId.Value}。");
            TaskItem? authParent = authTask.ParentTaskId.HasValue
                ? _boardService.GetTask(authTask.ParentTaskId.Value)
                : null;
            IReadOnlyList<TaskItem> allTasksForAuth = _boardService.Repository.GetAllTasks();
            IReadOnlyList<WorkflowStepExecutionRecord> execsForAuth = _workflowRepository.GetStepExecutions(runId);
            OrchestratorIdentity identity = OrchestratorAccessGuard.AuthorizeOrchestratorAction(
                authTask,
                authParent,
                caller,
                allTasksInRepo: allTasksForAuth,
                repositoryRoot: _boardService.Config.RepositoryRoot,
                stepExecutions: execsForAuth,
                runTokenHash: authRun.OrchestratorTokenHash,
                requireHumanApproval: false,
                actionName: "wf splice");
            authorizedActor = identity.Actor;
        }

        string idempotencyKey = (request.IdempotencyKey ?? string.Empty).Trim();
        if (string.IsNullOrWhiteSpace(idempotencyKey) || !ProtocolConsts.IsValidIdempotencyKey(idempotencyKey))
        {
            throw new ArgumentException(
                $"运行期热插桩必须提供合法的幂等键 --key（须匹配 {ProtocolConsts.IDEMPOTENCY_KEY_PATTERN}）。");
        }

        if (request.ExpectedGraphVersion < 1)
        {
            throw new ArgumentException("运行期热插桩必须提供正整数 --if-graph-version。");
        }

        if (string.IsNullOrWhiteSpace(request.Reason))
        {
            throw new ArgumentException("运行期热插桩必须提供非空 --reason 说明插桩原因。");
        }

        string requestSha256 = request.ComputeCanonicalRequestSha256();

        // 1) 独立幂等表优先查重（支持崩溃重启后同 --key 无副作用重放）
        WorkflowSpliceOperationRecord? existingOp = _workflowRepository.GetSpliceOperationByIdempotencyKey(runId, idempotencyKey);
        if (existingOp is not null)
        {
            return Task.FromResult(ReplayExistingSpliceOperation(runId, existingOp, requestSha256));
        }

        WorkflowRunRecord initialRun = _workflowRepository.GetRun(runId)
            ?? throw new KeyNotFoundException($"找不到 task_bound 工作流运行 '{runId}'。");
        if (!initialRun.TaskId.HasValue)
        {
            throw new InvalidOperationException($"工作流运行 '{runId}' 未绑定工单。");
        }

        long taskId = initialRun.TaskId.Value;

        if (request.ExpectedTaskRevision.HasValue)
        {
            _boardService.EnsureExpectedRevision(taskId, request.ExpectedTaskRevision.Value, "workflow_splice");
        }

        if (initialRun.GraphVersion != request.ExpectedGraphVersion)
        {
            throw new GovernanceGateException(
                "STALE_GRAPH_VERSION",
                taskId,
                $"工作流运行 '{runId}' 图版本冲突（期望 GraphVersion={request.ExpectedGraphVersion}，实际 GraphVersion={initialRun.GraphVersion}），请重新读取最新状态后重试。",
                suggestedActions: [$"agentboard wf status {runId}"]);
        }

        if (initialRun.IsTerminal)
        {
            return Task.FromResult(BuildSpliceFailure(
                runId,
                taskId,
                initialRun.GraphVersion,
                [new WorkflowDiagnostic("RUN_ALREADY_TERMINAL", $"工作流运行 '{runId}' 已终结（{initialRun.Status}），禁止热插桩。")]));
        }

        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        CompiledWorkflowGraph oldGraph = WorkflowRuntimeEngine.DeserializeCompiledGraph(initialRun);
        IReadOnlyList<WorkflowStepExecutionRecord> executions = _workflowRepository.GetStepExecutions(runId);

        // 2) RuntimeSpliceEngine 构图、外边界重连、局部 Skill 绑定、自动检查点、WorkflowValidator + Carrier + MaxTotalSteps 全量校验
        RuntimeSpliceEngine spliceEngine = new(CreateLibraryStore(), CreateSkillStore(), _draftResolver);
        WorkflowSpliceResult spliceRes = spliceEngine.ApplySplice(initialRun, oldGraph, executions, request);
        if (!spliceRes.Succeeded || spliceRes.MutatedGraph is null)
        {
            return Task.FromResult(BuildSpliceFailure(
                runId,
                taskId,
                initialRun.GraphVersion,
                spliceRes.Diagnostics,
                spliceRes.CanonicalBrickRef));
        }

        CompiledWorkflowGraph mutatedGraph = spliceRes.MutatedGraph;

        // 3) 单调 Policy 校验（含完整 Post-Last-Write 支配校验）
        List<string> taskTags = ResolveTaskTagNamesForPolicy(detail.Task);
        WorkflowPolicyContext policyCtx = new()
        {
            Config = _boardService.Config,
            Stage = WorkflowPolicyEvaluationStage.Splice,
            AllowedScopes = detail.Task.AllowedScopes,
            TaskTags = taskTags,
            WorkflowInputs = detail.Task.WorkflowInputs,
            TaskVerifyPreset = detail.Task.VerifyPreset,
            ExecutionMode = Enum_ExecutionMode.Workflow,
            DefaultModel = detail.Task.Model
        };

        WorkflowMonotonicSpliceResult policyRes = WorkflowPolicyEvaluator.ValidateMonotonicSplice(
            oldGraph,
            mutatedGraph,
            policyCtx);
        if (!policyRes.Passed)
        {
            List<WorkflowDiagnostic> policyDiags = policyRes.Violations
                .Select(v => new WorkflowDiagnostic(v.Code, v.Message))
                .ToList();
            return Task.FromResult(BuildSpliceFailure(
                runId,
                taskId,
                initialRun.GraphVersion,
                policyDiags,
                spliceRes.CanonicalBrickRef));
        }

        // 4) 治理策略与 VCS 能力兼容性复验
        IReadOnlyList<WorkflowDiagnostic> govDiags =
            _deliveryGateService.ValidateWorkflowGovernanceCompatibility(detail, mutatedGraph);
        if (govDiags.Any(d => !d.IsWarning))
        {
            return Task.FromResult(BuildSpliceFailure(
                runId,
                taskId,
                initialRun.GraphVersion,
                govDiags,
                spliceRes.CanonicalBrickRef));
        }

        // 5) 单事务重读 + graph_version + current_execution_id CAS 原子落库 + 写入独立幂等表 WorkflowSpliceOperations
        string spliceId = "wsp_" + WorkflowIdGenerator.NewUlidLower();
        DateTimeOffset now = DateTimeOffset.UtcNow;
        int graphVersionBefore = request.ExpectedGraphVersion;
        int graphVersionAfter = graphVersionBefore + 1;
        string? expectedExecId = initialRun.CurrentExecutionId;
        string serializedMutatedGraph = JsonSerializer.Serialize(mutatedGraph, BoardJsonOptions.McpCompact);

        WorkflowSpliceHistoryEntry historyEntry = new()
        {
            SpliceId = spliceId,
            GraphVersionBefore = graphVersionBefore,
            GraphVersionAfter = graphVersionAfter,
            Operation = (request.Operation ?? string.Empty).Trim().ToLowerInvariant(),
            AnchorStepId = request.AnchorStepId.Trim(),
            AnchorExit = string.IsNullOrWhiteSpace(request.AnchorExit) ? null : request.AnchorExit.Trim(),
            AnchorBranch = string.IsNullOrWhiteSpace(request.AnchorBranch) ? null : request.AnchorBranch.Trim(),
            AnchorIsSubflowDomain = spliceRes.AnchorIsSubflowDomain,
            BrickRef = spliceRes.CanonicalBrickRef ?? request.BrickRef?.Trim() ?? string.Empty,
            DraftId = request.DraftRef?.DraftId?.Trim(),
            InsertedDomainId = spliceRes.InsertedDomainId ?? string.Empty,
            InsertedEntryStepId = spliceRes.InsertedEntryStepId ?? string.Empty,
            InsertedStepIds = [.. spliceRes.InsertedStepIds],
            Reason = request.Reason.Trim(),
            IdempotencyKey = idempotencyKey,
            Actor = !string.IsNullOrWhiteSpace(authorizedActor)
                ? authorizedActor
                : (string.IsNullOrWhiteSpace(request.Actor) ? "orchestrator" : request.Actor.Trim()),
            CreatedAtUtc = now
        };

        WorkflowSpliceOperationResult persistedSummaryResult = new(
            Succeeded: true,
            Replayed: false,
            SpliceId: spliceId,
            RunId: runId,
            TaskId: taskId,
            GraphVersionBefore: graphVersionBefore,
            GraphVersionAfter: graphVersionAfter,
            CanonicalBrickRef: spliceRes.CanonicalBrickRef,
            InsertedDomainId: spliceRes.InsertedDomainId,
            InsertedEntryStepId: spliceRes.InsertedEntryStepId,
            InsertedStepIds: spliceRes.InsertedStepIds,
            AnchorIsSubflowDomain: spliceRes.AnchorIsSubflowDomain,
            AutoAttachedBeforeCheckpoint: spliceRes.AutoAttachedBeforeCheckpoint,
            Diagnostics: spliceRes.Diagnostics);
        string responseJson = JsonSerializer.Serialize(persistedSummaryResult, BoardJsonOptions.McpCompact);

        (WorkflowSpliceOperationResult finalResult, WorkflowRunRecord? committedRun) =
            _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            WorkflowSpliceOperationRecord? txExisting = _workflowRepository.GetSpliceOperationByIdempotencyKey(runId, idempotencyKey);
            if (txExisting is not null)
            {
                return (ReplayExistingSpliceOperation(runId, txExisting, requestSha256), (WorkflowRunRecord?)null);
            }

            if (request.ExpectedTaskRevision.HasValue)
            {
                repo.EnsureTaskRevision(taskId, request.ExpectedTaskRevision.Value, "workflow_splice");
            }

            WorkflowRunRecord latestRun = _workflowRepository.GetRun(runId)
                ?? throw new KeyNotFoundException($"找不到工作流运行 '{runId}'。");
            if (latestRun.IsTerminal)
            {
                throw new GovernanceGateException(
                    "RUN_ALREADY_TERMINAL",
                    taskId,
                    $"工作流运行 '{runId}' 已终结（{latestRun.Status}），禁止热插桩。",
                    suggestedActions: [$"agentboard wf status {runId}"]);
            }

            if (latestRun.GraphVersion != graphVersionBefore
                || !string.Equals(latestRun.CurrentExecutionId, expectedExecId, StringComparison.Ordinal))
            {
                throw new GovernanceGateException(
                    "STALE_GRAPH_VERSION",
                    taskId,
                    $"工作流运行 '{runId}' 在热插桩提交期间发生并发变更（期望 GraphVersion={graphVersionBefore}, Exec={expectedExecId ?? "<null>"}；实际 GraphVersion={latestRun.GraphVersion}, Exec={latestRun.CurrentExecutionId ?? "<null>"}）。",
                    suggestedActions: [$"agentboard wf status {runId}"]);
            }

            List<WorkflowSpliceHistoryEntry> history = DeserializeSpliceHistory(latestRun.SpliceHistoryJson);
            history.Add(historyEntry);

            latestRun.CompiledGraphJson = serializedMutatedGraph;
            latestRun.WorkflowSourceSha256 = mutatedGraph.SourceSha256;
            latestRun.GraphVersion = graphVersionAfter;
            latestRun.SpliceHistoryJson = JsonSerializer.Serialize(history, BoardJsonOptions.McpCompact);
            latestRun.UpdatedAtUtc = now;

            _workflowRepository.UpdateRunWithCasOrThrow(
                latestRun,
                graphVersionBefore,
                expectedExecId,
                checkCurrentExecutionId: true);

            _workflowRepository.InsertSpliceOperation(new WorkflowSpliceOperationRecord
            {
                SpliceId = spliceId,
                RunId = runId,
                GraphVersionBefore = graphVersionBefore,
                GraphVersionAfter = graphVersionAfter,
                IdempotencyKey = idempotencyKey,
                RequestSha256 = requestSha256,
                ResponseJson = responseJson,
                CreatedAtUtc = now
            });

            repo.AppendEvent(
                taskId,
                Enum_EventKind.SystemNotice,
                $"运行期热插桩完成（{spliceId}，GraphVersion {graphVersionBefore} -> {graphVersionAfter}）：{request.Operation} '{request.AnchorStepId}' 插入 Brick '{spliceRes.CanonicalBrickRef}'（域：{spliceRes.InsertedDomainId}，原因：{request.Reason.Trim()}）。",
                $"RunId={runId}; SpliceId={spliceId}; Key={idempotencyKey}; Steps={string.Join(",", spliceRes.InsertedStepIds)}");

            return (persistedSummaryResult with { Run = latestRun, Graph = mutatedGraph }, latestRun);
        }, $"workflow_spliced:{taskId}");

        if (committedRun is not null)
        {
            StateProbe.UpdateFromRun(taskId, committedRun, mutatedGraph);
            WaitHub.NotifyTaskChanged(taskId);
        }

        return Task.FromResult(finalResult);
    }

    private WorkflowSpliceOperationResult ReplayExistingSpliceOperation(
        string runId,
        WorkflowSpliceOperationRecord existingOp,
        string requestSha256)
    {
        WorkflowRunRecord? currentRun = _workflowRepository.GetRun(runId);
        long taskId = currentRun?.TaskId ?? 0;
        if (!string.Equals(existingOp.RequestSha256, requestSha256, StringComparison.OrdinalIgnoreCase))
        {
            throw new GovernanceGateException(
                CliErrorCodes.IDEMPOTENCY_KEY_CONFLICT,
                taskId,
                $"热插桩幂等键 '{existingOp.IdempotencyKey}' 已被用于不同的请求参数（原始 SpliceId={existingOp.SpliceId}），禁止复用同一 --key 提交不同热插桩。");
        }

        WorkflowSpliceOperationResult? cached = null;
        if (!string.IsNullOrWhiteSpace(existingOp.ResponseJson))
        {
            try
            {
                cached = JsonSerializer.Deserialize<WorkflowSpliceOperationResult>(
                    existingOp.ResponseJson,
                    BoardJsonOptions.McpCompact);
            }
            catch (JsonException)
            {
                cached = null;
            }
        }

        CompiledWorkflowGraph? currentGraph = currentRun is not null
            ? WorkflowRuntimeEngine.DeserializeCompiledGraph(currentRun)
            : null;

        if (cached is not null)
        {
            return cached with
            {
                Replayed = true,
                Run = currentRun,
                Graph = currentGraph
            };
        }

        return new WorkflowSpliceOperationResult(
            Succeeded: true,
            Replayed: true,
            SpliceId: existingOp.SpliceId,
            RunId: existingOp.RunId,
            TaskId: currentRun?.TaskId,
            GraphVersionBefore: existingOp.GraphVersionBefore,
            GraphVersionAfter: existingOp.GraphVersionAfter,
            CanonicalBrickRef: null,
            InsertedDomainId: null,
            InsertedEntryStepId: null,
            InsertedStepIds: [],
            AnchorIsSubflowDomain: false,
            AutoAttachedBeforeCheckpoint: false,
            Diagnostics: [],
            Run: currentRun,
            Graph: currentGraph);
    }

    private List<string> ResolveTaskTagNamesForPolicy(TaskItem task)
    {
        if (task.TagIds is not { Count: > 0 } || _tagService is null)
        {
            return [];
        }

        IReadOnlyList<TagItem> allTags = _tagService.GetAllTags();
        Dictionary<long, string> byId = allTags.ToDictionary(t => t.Id, t => t.Name);
        List<string> names = [];
        foreach (long id in task.TagIds)
        {
            if (byId.TryGetValue(id, out string? name) && !string.IsNullOrWhiteSpace(name))
            {
                names.Add(name.Trim());
            }
        }

        return names;
    }

    private static List<WorkflowSpliceHistoryEntry> DeserializeSpliceHistory(string? json)
    {
        if (string.IsNullOrWhiteSpace(json))
        {
            return [];
        }

        try
        {
            return JsonSerializer.Deserialize<List<WorkflowSpliceHistoryEntry>>(json, BoardJsonOptions.McpCompact) ?? [];
        }
        catch (JsonException)
        {
            return [];
        }
    }

    private static WorkflowSpliceOperationResult BuildSpliceFailure(
        string runId,
        long? taskId,
        int graphVersion,
        IReadOnlyList<WorkflowDiagnostic> diagnostics,
        string? canonicalBrickRef = null)
    {
        return new WorkflowSpliceOperationResult(
            Succeeded: false,
            Replayed: false,
            SpliceId: null,
            RunId: runId,
            TaskId: taskId,
            GraphVersionBefore: graphVersion,
            GraphVersionAfter: graphVersion,
            CanonicalBrickRef: canonicalBrickRef,
            InsertedDomainId: null,
            InsertedEntryStepId: null,
            InsertedStepIds: [],
            AnchorIsSubflowDomain: false,
            AutoAttachedBeforeCheckpoint: false,
            Diagnostics: diagnostics);
    }

    private sealed class WorkflowDraftServiceRecipeResolver(WorkflowDraftService draftService) : IWorkflowRecipeDraftResolver
    {
        public WorkflowRecipeDraftResolution ResolveApprovedDraft(WorkflowRecipeDraftRef draftRef)
        {
            WorkflowDraftTrialVerificationResult check = draftService.VerifyApprovedForTrial(
                new WorkflowDraftRef(draftRef.DraftId, draftRef.Sha256),
                expectedKind: WorkflowDraftAssetKind.Brick,
                throwOnViolation: false);
            if (!check.Approved || check.Draft is null)
            {
                return new WorkflowRecipeDraftResolution(
                    Approved: false,
                    Document: null,
                    ErrorCode: check.ErrorCode ?? "DRAFT_BRICK_UNAPPROVED",
                    ErrorMessage: check.Reason ?? "草稿 Brick 未通过独立审批。");
            }

            // 未晋升的 TrialApproved 草稿必须始终以 draft:<draftId> 标识，严禁伪装为受信任 repo: 前缀，
            // 既防止绕过 WorkflowPolicyEvaluator.IsTrustedBrickSubflowRef 授予策略能力，也防止 DraftOverlaySourceResolver 遮蔽同 Recipe 内真实 repo: Brick。
            string canonicalRef = $"draft:{check.Draft.DraftId}";
            WorkflowSourceDocument doc = new(
                CanonicalRef: canonicalRef,
                BareId: check.Draft.BareId,
                Layer: WorkflowSourceLayer.Repo,
                YamlContent: check.Draft.ContentText,
                SourceSha256: check.Draft.ContentSha256,
                RootDirectory: null,
                FilePath: null,
                IsReadOnly: true);

            return new WorkflowRecipeDraftResolution(true, doc);
        }
    }

    /// <summary>
    /// 托管测试被 UI 手动取消时的单事务处理：
    /// 不消耗 LoopDomainIterations（不耗 maxRounds），单事务转为可重试 Failed 并唤醒 WorkflowWaitHub。
    /// 若当前处于休眠态（HibernateActive）或工单已切入 UserPaused，则绝不标 Failed，仅清理 TestRunId 等待恢复后重驱。
    /// </summary>
    public void HandleManagedTestCancelled(long taskId, string testRunId, string reason)
    {
        _verifyExecutor.HandleManagedTestCancelled(taskId, testRunId, reason);
    }

    /// <summary>
    /// 休眠挂起活跃工作流工单时调用：不标记步骤或运行失败，释放宿主资源锁并刷新探针。
    /// </summary>
    public void SuspendActiveRunForHibernate(long taskId, string reason)
    {
        _resourceLockManager.ReleaseAllForTask(_boardService.Config.RepositoryId, taskId);

        WorkflowRunRecord? run = _workflowRepository.GetActiveRunByTaskId(taskId);
        if (run is null || run.IsTerminal)
        {
            return;
        }

        _resourceLockManager.ReleaseAllForRun(run.RunId);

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

        WorkflowRunRecord? initialRun = _workflowRepository.GetActiveRunByTaskId(restoredTask.Id);
        if (initialRun is null)
        {
            await DispatchClaimedWorkflowTaskAsync(restoredTask, cancellationToken).ConfigureAwait(false);
            TaskItem? refreshed = _boardService.GetTaskDetail(restoredTask.Id)?.Task;
            return (true, false, refreshed?.SessionId, "工作流尚未创建运行实例，已按入口步骤重新驱动。");
        }

        return await ExecuteUnderAdvanceGateAsync(
            initialRun.RunId,
            (gate, effectiveCt) => ResumeUserPausedWorkflowTaskUnderGateAsync(
                restoredTask,
                initialRun.RunId,
                reason,
                checkpointSummary,
                gate,
                effectiveCt),
            cancellationToken,
            linkRunCancellation: true).ConfigureAwait(false);
    }

    private async Task<(bool Resumed, bool InPlace, string? SessionId, string? Note)> ResumeUserPausedWorkflowTaskUnderGateAsync(
        TaskItem restoredTask,
        string runId,
        string reason,
        string? checkpointSummary,
        RunGateToken gate,
        CancellationToken cancellationToken)
    {
        WorkflowRunRecord? run = _workflowRepository.GetRun(runId);
        if (run is null || run.IsTerminal || string.IsNullOrWhiteSpace(run.CurrentStepId) || string.IsNullOrWhiteSpace(run.CurrentExecutionId))
        {
            return (true, false, restoredTask.SessionId, "工作流运行已终结，无需重新拉起步骤。");
        }

        CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
        CompiledWorkflowStep step = graph.GetStepRequired(run.CurrentStepId);
        WorkflowStepExecutionRecord exec = _workflowRepository.GetStepExecution(run.CurrentExecutionId)
            ?? throw new InvalidOperationException($"找不到工作流步骤执行记录 '{run.CurrentExecutionId}'。");

        if (step.Kind == WorkflowStepKind.Parallel)
        {
            return await ResumeUserPausedParallelStepAsync(
                restoredTask,
                run,
                exec,
                graph,
                step,
                reason,
                checkpointSummary,
                cancellationToken).ConfigureAwait(false);
        }

        if (step.Kind is WorkflowStepKind.Agent or WorkflowStepKind.Decision)
        {
            string? resourceLockKey = WorkflowPromptComposer.RenderResourceLock(run, graph, step);
            bool acquiredLock = false;
            if (!string.IsNullOrWhiteSpace(resourceLockKey))
            {
                if (!_resourceLockManager.TryAcquire(
                    resourceLockKey,
                    _boardService.Config.RepositoryId,
                    restoredTask.Id,
                    run.RunId,
                    exec.ExecutionId,
                    out WorkflowResourceLockOwner? holder))
                {
                    throw new InvalidOperationException(
                        $"工作流步骤 '{step.Id}' 所需宿主资源锁 '{resourceLockKey}' 正被仓库 {holder?.RepoId ?? "-"} 工单 #{holder?.TaskId ?? 0} 占用。");
                }
                acquiredLock = true;
            }

            try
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

                    string stepAdvanceFooter = _promptBuilder.BuildStepAdvanceInstruction(run, step);
                    IReadOnlyList<TaskSteeringNote>? resumeSteeringNotes = _steeringService?.ConsumePendingForStep(
                        restoredTask.Id,
                        run.RunId,
                        $"{exec.ExecutionId}:resume");
                    string steeringMarkdown = TaskSteeringService.FormatSteeringUpdatesMarkdown(resumeSteeringNotes);
                    bool isReadOnlyStep = step.Workspace == WorkflowWorkspaceMode.ReadOnly
                        || step.EvidenceKind == WorkflowEvidenceKind.Review;
                    string resumeBody = TaskResumeAndSteeringService.BuildWorkflowInPlaceResumePrompt(
                        step.Id,
                        reason,
                        isReadOnlyStep);
                    string inPlacePrompt = string.IsNullOrWhiteSpace(steeringMarkdown)
                        ? $"{resumeBody}\n\n{stepAdvanceFooter}"
                        : $"{resumeBody}\n\n{steeringMarkdown}\n\n{stepAdvanceFooter}";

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

                    if (!string.IsNullOrWhiteSpace(steeringMarkdown))
                    {
                        checkpointSummary = string.IsNullOrWhiteSpace(checkpointSummary)
                            ? steeringMarkdown
                            : $"{checkpointSummary}\n\n{steeringMarkdown}";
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
            catch
            {
                if (acquiredLock)
                {
                    _resourceLockManager.ReleaseByExecution(run.RunId, exec.ExecutionId);
                }
                throw;
            }
        }

        // 已持有 _runAdvanceGates[runId] 门禁：严禁重入外层 ResumeInterruptedServerStepAsync，必须调用持令牌内部方法防自死锁。
        await ResumeInterruptedServerStepUnderGateAsync(restoredTask.Id, run.RunId, gate, cancellationToken).ConfigureAwait(false);
        return (true, false, restoredTask.SessionId, $"工作流服务端步骤 '{step.Id}' 已重新驱动");
    }

    public int ActiveTestWatcherCount => _verifyExecutor.ActiveTestWatcherCount;

    public Task AttachToExistingTestRunAsync(
        long taskId,
        string runId,
        string executionId,
        string stepToken,
        string testRunId)
    {
        return _verifyExecutor.AttachToExistingTestRunAsync(taskId, runId, executionId, stepToken, testRunId);
    }

    public async Task ResumeInterruptedServerStepAsync(long taskId, string runId, CancellationToken cancellationToken)
    {
        StateProbe.EnterServerSideTransition(taskId);
        try
        {
            await ExecuteUnderAdvanceGateAsync<int>(
                runId,
                async (gate, effectiveCt) =>
                {
                    await ResumeInterruptedServerStepUnderGateAsync(taskId, runId, gate, effectiveCt).ConfigureAwait(false);
                    return 0;
                },
                cancellationToken,
                linkRunCancellation: true).ConfigureAwait(false);
        }
        finally
        {
            StateProbe.ExitServerSideTransition(taskId);
        }
    }

    private async Task ResumeInterruptedServerStepUnderGateAsync(
        long taskId,
        string runId,
        RunGateToken gate,
        CancellationToken cancellationToken)
    {
        StateProbe.EnterServerSideTransition(taskId);
        try
        {
            await DriveCurrentStepUnderGateAsync(taskId, runId, gate, cancellationToken).ConfigureAwait(false);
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
        return _publishDeliverExecutor.OnMergeSucceededAsync(
            task,
            applyResult,
            worktreeCleaned,
            deliveredChangedPaths,
            cancellationToken);
    }

    public Task<bool> OnMergeFailedAsync(
        TaskItem task,
        VcsApplyResult applyResult,
        string failureReason,
        CancellationToken cancellationToken)
    {
        return _publishDeliverExecutor.OnMergeFailedAsync(
            task,
            applyResult,
            failureReason,
            cancellationToken);
    }

    private async Task<WorkflowTaskOperationResult> DriveCurrentStepUnderGateAsync(
        long taskId,
        string runId,
        RunGateToken gate,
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
                bool skipped = SkipConditionalStepUnderGate(taskId, run.RunId, exec.ExecutionId, step, gate);
                if (!skipped)
                {
                    WorkflowRunRecord latest = _workflowRepository.GetRun(runId) ?? run;
                    return BuildOperationSuccess(latest, WorkflowRuntimeEngine.DeserializeCompiledGraph(latest), taskId);
                }
                continue;
            }

            switch (step.Kind)
            {
                case WorkflowStepKind.Agent:
                case WorkflowStepKind.Decision:
                    return await DispatchAgentOrDecisionStepAsync(taskId, run, exec, graph, step, cancellationToken)
                        .ConfigureAwait(false);

                case WorkflowStepKind.Parallel:
                    return await DispatchParallelStepAsync(taskId, run, exec, graph, step, cancellationToken)
                        .ConfigureAwait(false);

                case WorkflowStepKind.Approval:
                    return EnterApprovalWait(taskId, run, exec, graph, step);

                case WorkflowStepKind.Verify:
                {
                    if (!TryAcquireStepResourceLockOrBounce(taskId, run, exec, graph, step))
                    {
                        return BuildOperationSuccess(run, graph, taskId);
                    }

                    try
                    {
                        (bool shouldContinue, WorkflowTaskOperationResult? verifyResult) =
                            await _verifyExecutor.DriveVerifyStepUnderGateAsync(taskId, run, exec, graph, step, gate, cancellationToken)
                                .ConfigureAwait(false);
                        if (!shouldContinue)
                        {
                            return verifyResult ?? BuildOperationSuccess(_workflowRepository.GetRun(runId) ?? run, graph, taskId);
                        }
                        continue;
                    }
                    catch
                    {
                        _resourceLockManager.ReleaseByExecution(run.RunId, exec.ExecutionId);
                        throw;
                    }
                }

                case WorkflowStepKind.Deliver:
                {
                    if (!TryAcquireStepResourceLockOrBounce(taskId, run, exec, graph, step))
                    {
                        return BuildOperationSuccess(run, graph, taskId);
                    }

                    try
                    {
                        bool shouldContinue = await _publishDeliverExecutor.ExecuteDeliverStepUnderGateAsync(taskId, run, exec, graph, step, gate, cancellationToken)
                            .ConfigureAwait(false);
                        if (!shouldContinue)
                        {
                            WorkflowRunRecord latest = _workflowRepository.GetRun(runId) ?? run;
                            return BuildOperationSuccess(latest, graph, taskId);
                        }
                        continue;
                    }
                    catch
                    {
                        _resourceLockManager.ReleaseByExecution(run.RunId, exec.ExecutionId);
                        throw;
                    }
                }

                case WorkflowStepKind.Publish:
                {
                    if (!TryAcquireStepResourceLockOrBounce(taskId, run, exec, graph, step))
                    {
                        return BuildOperationSuccess(run, graph, taskId);
                    }

                    try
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

                        bool shouldContinue = await _publishDeliverExecutor.ExecutePublishStepUnderGateAsync(taskId, run, exec, graph, step, gate, cancellationToken)
                            .ConfigureAwait(false);
                        if (!shouldContinue)
                        {
                            WorkflowRunRecord latest = _workflowRepository.GetRun(runId) ?? run;
                            return BuildOperationSuccess(latest, graph, taskId);
                        }
                        continue;
                    }
                    catch
                    {
                        _resourceLockManager.ReleaseByExecution(run.RunId, exec.ExecutionId);
                        throw;
                    }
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

            if (ensureResult.TaskNoLongerActive)
            {
                return BuildOperationSuccess(run, graph, taskId);
            }

            if (ensureResult.BlockedByInPlaceHolder)
            {
                // 同会话 read_only → isolated 遇 InPlace 占锁：立即单事务退回 Queued 释放并发槽（Invariant A）！
                BounceTaskToQueuedForInPlaceContention(taskId, run, graph, step, ensureResult.InPlaceHolderTaskId);
                return new WorkflowTaskOperationResult(
                    Succeeded: true,
                    Run: run,
                    Graph: graph,
                    Executions: _workflowRepository.GetStepExecutions(run.RunId),
                    CurrentPrompt: _promptBuilder.TryComposeCurrentStep(run, graph, task),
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

        // 1.5) 全局固定锁序 L_inplace → L_res：在工作区就绪之后尝试获取步级宿主资源锁。
        string? resourceLockKey = WorkflowPromptComposer.RenderResourceLock(run, graph, step);
        if (!string.IsNullOrWhiteSpace(resourceLockKey)
            && !_resourceLockManager.TryAcquire(
                resourceLockKey,
                _boardService.Config.RepositoryId,
                taskId,
                run.RunId,
                exec.ExecutionId,
                out WorkflowResourceLockOwner? lockHolder))
        {
            await taskCoordinator.ReleaseInPlaceOnStepFailureAsync(newlyAcquiredLease, acquiredLease, taskId).ConfigureAwait(false);
            BounceTaskToQueuedForResourceLockContention(taskId, run, graph, step, resourceLockKey, lockHolder);
            return BuildOperationSuccess(run, graph, taskId);
        }

        try
        {
            bool hasActiveIsolatedWorkspace = !string.IsNullOrWhiteSpace(worktreePath)
                && await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false);

            // 有活跃工作区进入 review 或需要 includeDiff 前，先按范围自动提交未提交改动（尊重 AutoStageInScopeChangesOnVerifyOrSubmit）。
            bool isReviewStep = step.EvidenceKind == WorkflowEvidenceKind.Review
                || step.GovernanceBridge is WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit;
            if (hasActiveIsolatedWorkspace && (isReviewStep || step.IncludeDiff != WorkflowDiffMode.None))
            {
                await TryPrepareCandidateBeforeWorkflowGateAsync(task, $"step:{step.Id}", cancellationToken)
                    .ConfigureAwait(false);
            }

            // 1.8) 幂等 checkpoint: before（严格位于 EnsureTaskWorkspaceForStepAsync + TryAcquire(resourceLock) 之后、会话启动之前）
            if (step.Checkpoint is WorkflowCheckpointMode.Before or WorkflowCheckpointMode.Both)
            {
                await _promptBuilder.EnsureBeforeCheckpointAsync(task, run, exec, graph, step, cancellationToken)
                    .ConfigureAwait(false);
            }

            string reviewScopeKey = !string.IsNullOrWhiteSpace(step.SubflowDomainId)
                ? step.SubflowDomainId!
                : step.Id;

            string? diffMarkdown = step.IncludeDiff != WorkflowDiffMode.None
                ? await _promptBuilder.TryBuildStepDiffMarkdownAsync(
                    task,
                    run,
                    step.IncludeDiff,
                    step.DiffMaxBytes,
                    persistToPatchFile: true,
                    reviewScopeKey: step.IncludeDiff == WorkflowDiffMode.SinceLastReview ? reviewScopeKey : null,
                    stepAttempt: exec.GlobalAttempt,
                    cancellationToken: cancellationToken).ConfigureAwait(false)
                : null;
            bool shouldSaveReviewCheckpointAfterCommit = hasActiveIsolatedWorkspace
                && step.IncludeDiff == WorkflowDiffMode.SinceLastReview;

            // 2) 组装提示词（保留 HadWorktreeBeforeStep 触发首次 null → isolated 非 InPlace 自动升级 fresh，同时渲染新 worktreePath）
            (string? renderedStepAdapter, string? renderedStepModel) =
                WorkflowPromptComposer.RenderStepRouting(run, graph, step);
            (string targetAdapterName, string effectiveModel, string? targetModelOverride) =
                ResolveStepAdapterAndModel(task, renderedStepAdapter, renderedStepModel);

            HarnessPromptProfile promptProfile = _promptProfileResolver.ResolveForAdapter(targetAdapterName);
            IReadOnlyList<TaskSteeringNote>? consumedSteeringNotes = _steeringService?.ConsumePendingForStep(
                task.Id,
                run.RunId,
                exec.ExecutionId);
            ComposedWorkflowStepPrompt composed = _promptBuilder.ComposeStepPrompt(
                run,
                graph,
                step,
                task,
                hadWorktreeBeforeOverride: hadWorktreeBefore,
                worktreePathOverride: worktreePath,
                branchNameOverride: branchName,
                promptProfileOverride: promptProfile,
                diffMarkdownOverride: diffMarkdown,
                steeringNotesOverride: consumedSteeringNotes);

            // 运行期归一化残余 Inherit：有活跃隔离工作区视为 Isolated，否则严格收敛为 ReadOnly（绝不允许在主仓根目录获得无保护写权限）
            WorkflowWorkspaceMode effectiveWorkspace = step.Workspace == WorkflowWorkspaceMode.Inherit
                ? (hasActiveIsolatedWorkspace ? WorkflowWorkspaceMode.Isolated : WorkflowWorkspaceMode.ReadOnly)
                : step.Workspace;

            // read_only 有活跃隔离工作区时直接观察 task.WorktreePath，否则观察 RepositoryRoot
            string effectiveWorkingDir = effectiveWorkspace switch
            {
                WorkflowWorkspaceMode.ReadOnly => hasActiveIsolatedWorkspace ? worktreePath! : _boardService.Config.RepositoryRoot,
                WorkflowWorkspaceMode.Isolated => !string.IsNullOrWhiteSpace(worktreePath) ? worktreePath! : _boardService.Config.RepositoryRoot,
                _ => hasActiveIsolatedWorkspace ? worktreePath! : _boardService.Config.RepositoryRoot
            };

            if (ShouldEnforceReadOnlyBaselineGuard(step, effectiveWorkspace))
            {
                _governanceService?.RecordReadOnlyWorkspaceBaseline(
                    task.Id,
                    $"wf:{run.RunId}:{exec.ExecutionId}",
                    effectiveWorkingDir,
                    _vcsProvider.Capabilities.VcsKind,
                    _vcsProvider.Capabilities.UsesInPlaceWorkspace ? Enum_WorkspaceIsolationMode.InPlaceBackup : Enum_WorkspaceIsolationMode.Isolated);
            }

            string stepActionFooter = _promptBuilder.BuildStepAdvanceInstruction(run, step, promptProfile);
            string volatileStepBodyPrompt = string.IsNullOrWhiteSpace(resumeContextFooter)
                ? $"{composed.VolatileStepPrompt}\n\n{stepActionFooter}"
                : $"{composed.VolatileStepPrompt}\n\n## 休眠断点续跑摘要\n{resumeContextFooter}\n\n{stepActionFooter}";

            IHarnessAdapter adapter;
            try
            {
                adapter = _adapterRegistry.Resolve(targetAdapterName);
            }
            catch (Exception ex)
            {
                _resourceLockManager.ReleaseByExecution(run.RunId, exec.ExecutionId);
                await taskCoordinator.ReleaseInPlaceOnStepFailureAsync(newlyAcquiredLease, acquiredLease, taskId).ConfigureAwait(false);
                BounceTaskToQueuedForAdapterUnavailable(taskId, run, graph, step, $"无法解析适配器 {targetAdapterName}：{ex.Message}");
                return BuildOperationSuccess(run, graph, taskId);
            }

            if (!adapter.IsAvailable)
            {
                _resourceLockManager.ReleaseByExecution(run.RunId, exec.ExecutionId);
                await taskCoordinator.ReleaseInPlaceOnStepFailureAsync(newlyAcquiredLease, acquiredLease, taskId).ConfigureAwait(false);
                BounceTaskToQueuedForAdapterUnavailable(taskId, run, graph, step, $"步骤 '{step.Id}' 目标适配器 {adapter.Name} 当前不可用。");
                return BuildOperationSuccess(run, graph, taskId);
            }

            // 防吞未读消息：按预算筛选待注入未读消息；仅当非只读作者步派发成功后才标已读，只读评审步绝不标已读
            IReadOnlyList<TaskMessage> injectedUnreadMessages = TaskPromptBuilder.SelectUnreadMessagesWithinBudget(detail.Messages);
            List<long> injectedMessageIds = injectedUnreadMessages
                .Select(m => m.Id)
                .Where(id => id > 0)
                .ToList();
            bool shouldConsumeUnreadOnSuccess = effectiveWorkspace != WorkflowWorkspaceMode.ReadOnly
                && _messageService is not null
                && injectedMessageIds.Count > 0;

            // 3) 角色级有界会话槽统一解析（9 项合取条件）
            SlotResolutionResult slotResolution = TryResolveReusableSlot(
                run,
                graph,
                step,
                composed,
                adapter,
                targetAdapterName,
                effectiveModel,
                effectiveWorkingDir,
                effectiveWorkspace,
                forceFreshSession,
                isParallelBranch: false,
                siblingClaimedSessionIds: null);

            WorkflowSessionSlot? retiredSlotForUsage = slotResolution.RetiredSlotForUsageCollection;

            // 原单重开热续跑（Option B · 工作流首步作者会话）：若当前为重开后首个可写非评审步骤且存在可安全续跑的原会话，优先热续跑并写入槽位。
            if (slotResolution.ReusableSlot is null
                && !forceFreshSession
                && effectiveWorkspace != WorkflowWorkspaceMode.ReadOnly
                && !slotResolution.IsReviewRole
                && !string.IsNullOrWhiteSpace(task.ReopenResumeSessionId))
            {
                string reopenSid = task.ReopenResumeSessionId.Trim();
                string reopenAdapterName = TaskBoardService.ResolveCurrentSessionAdapter(task, reopenSid);
                bool adapterMatches = string.Equals(reopenAdapterName, targetAdapterName, StringComparison.OrdinalIgnoreCase);
                bool canResume = adapterMatches && adapter.CanResumeSessionInWorkingDirectory(reopenSid, effectiveWorkingDir);
                if (canResume && adapter.Capabilities.SupportsLiveProbe)
                {
                    try
                    {
                        using CancellationTokenSource probeCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
                        probeCts.CancelAfter(TimeSpan.FromSeconds(5));
                        AdapterSessionStatus? liveStatus = await adapter.GetSessionStatusAsync(reopenSid, probeCts.Token).ConfigureAwait(false);
                        if (liveStatus?.RunState is Enum_SessionRunState.NotFound or Enum_SessionRunState.Running)
                        {
                            canResume = false;
                        }
                    }
                    catch
                    {
                        // 探测超时继续尝试续跑，失败则透明降级冷启
                    }
                }

                _boardService.ClearReopenResumeSessionId(task.Id);
                if (canResume)
                {
                    // 原单重开属于全新工作流运行首步，发送完整 VolatileStepPrompt（含步级技能与退出门禁），绝不套用 2KB Delta 裁剪版
                    string reopenDeltaBody = BuildReuseDeltaBodyForStep(
                        composed,
                        stepActionFooter,
                        run.CurrentStepToken,
                        resumeContextFooter,
                        useReuseDelta: false);
                    string reopenHeader =
                        $"[AgentBoard 工作流原单重开返工 #{Math.Max(1, task.ReopenCount)}] 工单 #{task.Id}（新运行 `{run.RunId}` / 步骤 `{step.Id}`）\n" +
                        $"- 打回原因：{(string.IsNullOrWhiteSpace(task.ReopenReason) ? "父单或人工打回精修" : task.ReopenReason.Trim())}\n" +
                        $"- ⚠️ 新隔离工作区：`{effectiveWorkingDir}`" +
                        (!string.IsNullOrWhiteSpace(branchName) ? $"（分支 `{branchName}`）" : string.Empty) +
                        "（请务必切换到该新工作区执行修改，严禁操作旧路径）\n\n";
                    string reopenStepPrompt = reopenHeader + BuildReuseDeltaPrompt(
                        slotResolution.ResolvedSlotKey ?? step.LocalStepId,
                        nextTurnNumber: 1,
                        maxTurns: Math.Max(1, slotResolution.EffectiveMaxTurns),
                        reopenDeltaBody,
                        injectedUnreadMessages);

                    bool sentReopen;
                    try
                    {
                        sentReopen = await adapter
                            .SendPromptToSessionAsync(reopenSid, reopenStepPrompt, cancellationToken)
                            .ConfigureAwait(false);
                    }
                    catch (Exception ex) when (ex is not OperationCanceledException || !cancellationToken.IsCancellationRequested)
                    {
                        _logger.LogWarning(ex, "工作流工单 #{TaskId} 重开热续跑原会话 {SessionId} 失败，降级冷启新会话", task.Id, reopenSid);
                        sentReopen = false;
                    }

                    if (sentReopen)
                    {
                        DateTimeOffset now = DateTimeOffset.UtcNow;
                        string resolvedKey = slotResolution.ResolvedSlotKey ?? step.LocalStepId;
                        (bool updatedReopen, WorkflowRunRecord currentRunReopen) = _boardService.ExecuteWorkflowTaskTransaction(repo =>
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
                                || TaskStateMachine.IsTerminal(latestTask.Status)
                                || (latestTask.Status == Enum_TaskStatus.Waiting && latestTask.WaitKind == Enum_WaitKind.UserPaused))
                            {
                                return (false, latestRun ?? run);
                            }

                            latestExec.SessionId = reopenSid;
                            latestExec.AdapterName = targetAdapterName;
                            latestExec.Model = effectiveModel;
                            latestExec.Status = WorkflowStepExecutionStatus.Running;
                            _workflowRepository.UpdateStepExecution(latestExec);

                            latestRun.SessionSlots[resolvedKey] = new WorkflowSessionSlot
                            {
                                SlotKey = resolvedKey,
                                SessionId = reopenSid,
                                AdapterName = targetAdapterName,
                                WorkingDir = effectiveWorkingDir,
                                WorkspaceMode = effectiveWorkspace,
                                Model = effectiveModel,
                                TurnCount = 1,
                                StablePrefixSha256 = slotResolution.StablePrefixSha256,
                                IsReviewRole = false,
                                SubflowDomainId = step.SubflowDomainId,
                                CreatedAtUtc = now,
                                LastUsedAtUtc = now
                            };
                            latestRun.SessionId = reopenSid;
                            latestRun.AdapterName = targetAdapterName;
                            latestRun.Model = effectiveModel;
                            latestRun.UpdatedAtUtc = now;
                            _workflowRepository.UpdateRun(latestRun);

                            latestTask.SessionId = reopenSid;
                            latestTask.SessionTitle = TaskPromptBuilder.BuildWorkflowStepSessionTitle(latestTask, step.LocalStepId);
                            latestTask.SessionLaunchedReadOnly = false;
                            TaskBoardService.RecordReusedSessionInTransaction(
                                latestTask,
                                reopenSid,
                                targetAdapterName,
                                effectiveModel,
                                step.Id,
                                now,
                                isReadOnly: false);
                            latestTask.UpdatedAtUtc = now;
                            repo.UpdateTask(latestTask);

                            repo.AppendEvent(
                                task.Id,
                                Enum_EventKind.SystemNotice,
                                $"工作流原单重开步骤 '{step.Id}' 已热续跑原执行会话 {reopenSid}（Adapter={targetAdapterName}），新隔离工作区：{effectiveWorkingDir}。",
                                $"StepId={step.Id}; SessionId={reopenSid}; RunId={run.RunId}");
                            return (true, latestRun);
                        }, r => r.Item1 ? $"workflow_step_dispatched:{taskId}" : null);

                        if (updatedReopen)
                        {
                            _sessionWorkingDirs[reopenSid] = effectiveWorkingDir;
                            if (shouldSaveReviewCheckpointAfterCommit)
                            {
                                await TrySaveReviewCheckpointSafeAsync(task, currentRunReopen, reviewScopeKey, exec.GlobalAttempt, cancellationToken)
                                    .ConfigureAwait(false);
                            }
                            if (shouldConsumeUnreadOnSuccess)
                            {
                                _messageService!.MarkMessagesRead(task.Id, injectedMessageIds);
                            }
                            StateProbe.UpdateFromRun(taskId, currentRunReopen, graph);
                        }
                        else
                        {
                            _resourceLockManager.ReleaseByExecution(run.RunId, exec.ExecutionId);
                        }

                        return BuildOperationSuccess(currentRunReopen, graph, taskId, composed);
                    }
                }
                else
                {
                    _boardService.AppendTaskNotice(
                        task.Id,
                        $"工作流原单重开步骤 '{step.Id}' 无法热续跑原会话 {reopenSid}（适配器不匹配、不支持或工作目录变更），已自动降级携带完整返工上下文冷启新会话。");
                }
            }

            bool sendPromptFallbackTriggered = false;
            if (slotResolution.ReusableSlot is { } reusableSlot && !string.IsNullOrWhiteSpace(slotResolution.ResolvedSlotKey))
            {
                string reuseDeltaBodyPrompt = BuildReuseDeltaBodyForStep(
                    composed,
                    stepActionFooter,
                    run.CurrentStepToken,
                    resumeContextFooter);
                string reuseDeltaPrompt = BuildReuseDeltaPrompt(
                    slotResolution.ResolvedSlotKey,
                    reusableSlot.TurnCount + 1,
                    slotResolution.EffectiveMaxTurns,
                    reuseDeltaBodyPrompt,
                    effectiveWorkspace != WorkflowWorkspaceMode.ReadOnly ? injectedUnreadMessages : null);

                bool sent;
                try
                {
                    sent = await adapter
                        .SendPromptToSessionAsync(reusableSlot.SessionId, reuseDeltaPrompt, cancellationToken)
                        .ConfigureAwait(false);
                }
                catch (Exception ex) when (ex is not OperationCanceledException || !cancellationToken.IsCancellationRequested)
                {
                    _logger.LogWarning(
                        ex,
                        "工作流步骤 '{StepId}' 复用槽位 '{SlotKey}'（SessionId={SessionId}）追发异常，回退完整冷启动 Prompt",
                        step.Id,
                        slotResolution.ResolvedSlotKey,
                        reusableSlot.SessionId);
                    sent = false;
                }

                if (sent)
                {
                    DateTimeOffset now = DateTimeOffset.UtcNow;
                    (bool updated, WorkflowRunRecord currentRun) = _boardService.ExecuteWorkflowTaskTransaction(repo =>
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
                            || TaskStateMachine.IsTerminal(latestTask.Status)
                            || (latestTask.Status == Enum_TaskStatus.Waiting && latestTask.WaitKind == Enum_WaitKind.UserPaused))
                        {
                            return (false, latestRun ?? run);
                        }

                        latestExec.SessionId = reusableSlot.SessionId;
                        latestExec.AdapterName = targetAdapterName;
                        latestExec.Model = effectiveModel;
                        latestExec.Status = WorkflowStepExecutionStatus.Running;
                        _workflowRepository.UpdateStepExecution(latestExec);

                        if (latestRun.SessionSlots.TryGetValue(slotResolution.ResolvedSlotKey, out WorkflowSessionSlot? latestSlot))
                        {
                            latestSlot.TurnCount++;
                            latestSlot.LastUsedAtUtc = now;
                            latestSlot.StablePrefixSha256 = slotResolution.StablePrefixSha256;
                            if (string.IsNullOrWhiteSpace(latestSlot.SubflowDomainId) && !string.IsNullOrWhiteSpace(step.SubflowDomainId))
                            {
                                latestSlot.SubflowDomainId = step.SubflowDomainId;
                            }
                        }
                        else
                        {
                            latestRun.SessionSlots[slotResolution.ResolvedSlotKey] = new WorkflowSessionSlot
                            {
                                SlotKey = slotResolution.ResolvedSlotKey,
                                SessionId = reusableSlot.SessionId,
                                AdapterName = targetAdapterName,
                                WorkingDir = effectiveWorkingDir,
                                WorkspaceMode = effectiveWorkspace,
                                Model = effectiveModel,
                                TurnCount = reusableSlot.TurnCount + 1,
                                StablePrefixSha256 = slotResolution.StablePrefixSha256,
                                IsReviewRole = slotResolution.IsReviewRole,
                                SubflowDomainId = step.SubflowDomainId,
                                CreatedAtUtc = reusableSlot.CreatedAtUtc,
                                LastUsedAtUtc = now
                            };
                        }

                        latestRun.SessionId = reusableSlot.SessionId;
                        latestRun.AdapterName = targetAdapterName;
                        latestRun.Model = effectiveModel;
                        latestRun.UpdatedAtUtc = now;
                        _workflowRepository.UpdateRun(latestRun);

                        string reusedStepTitle = TaskPromptBuilder.BuildWorkflowStepSessionTitle(latestTask, step.LocalStepId);
                        bool isStepReadOnly = effectiveWorkspace == WorkflowWorkspaceMode.ReadOnly;
                        latestTask.SessionId = reusableSlot.SessionId;
                        latestTask.SessionTitle = reusedStepTitle;
                        latestTask.SessionLaunchedReadOnly = isStepReadOnly;
                        TaskBoardService.RecordReusedSessionInTransaction(
                            latestTask,
                            reusableSlot.SessionId,
                            targetAdapterName,
                            effectiveModel,
                            step.Id,
                            now,
                            isReadOnly: isStepReadOnly);
                        latestTask.UpdatedAtUtc = now;
                        repo.UpdateTask(latestTask);

                        repo.AppendEvent(
                            task.Id,
                            Enum_EventKind.SystemNotice,
                            $"工作流步骤 '{step.Id}' 已增量复用角色槽位 '{slotResolution.ResolvedSlotKey}' 会话 {reusableSlot.SessionId}（第 {reusableSlot.TurnCount + 1}/{slotResolution.EffectiveMaxTurns} 轮，Adapter={targetAdapterName}）。",
                            $"StepId={step.Id}; SlotKey={slotResolution.ResolvedSlotKey}; SessionId={reusableSlot.SessionId}");
                        return (true, latestRun);
                    }, r => r.Item1 ? $"workflow_step_dispatched:{taskId}" : null);

                    if (updated)
                    {
                        _sessionWorkingDirs[reusableSlot.SessionId] = effectiveWorkingDir;
                        if (shouldSaveReviewCheckpointAfterCommit)
                        {
                            await TrySaveReviewCheckpointSafeAsync(task, currentRun, reviewScopeKey, exec.GlobalAttempt, cancellationToken)
                                .ConfigureAwait(false);
                        }
                        if (shouldConsumeUnreadOnSuccess)
                        {
                            _messageService!.MarkMessagesRead(task.Id, injectedMessageIds);
                        }
                        StateProbe.UpdateFromRun(taskId, currentRun, graph);
                    }
                    else
                    {
                        _resourceLockManager.ReleaseByExecution(run.RunId, exec.ExecutionId);
                        _logger.LogWarning(
                            "工作流运行 {RunId} 步骤 '{StepId}'（Exec={ExecId}）在追发原会话期间已终结、暂停或步骤已切换，放弃覆盖写回",
                            run.RunId,
                            step.Id,
                            exec.ExecutionId);
                    }

                    return BuildOperationSuccess(currentRun, graph, taskId, composed);
                }

                // 追发失败：标记旧槽采集用量，并严格回退完整冷启动 Prompt 新建会话
                sendPromptFallbackTriggered = true;
                retiredSlotForUsage = reusableSlot;
            }

            // 4) 新开独立会话（fresh / 首次 null→isolated / 跨 Adapter / 跨 Model / 工作目录变更 / 槽位轮转 / 追发返回 false 透明冷启）
            // 账本去重与防漏记：
            // - 被轮转退役的旧槽记录一次 slot_rotate；
            // - 若上一活跃会话 task.SessionId 与 retiredSlot 不同，且它不属于 run.SessionSlots 中仍在保活的槽位（如刚结束的 Fresh 审图会话），
            //   则单独补记一次 handoff（避免既双计活跃槽、又在轮转时漏记上一轮 Fresh 会话）；
            // - handoff 耗时以该会话对应的前序执行记录 StartedAtUtc 计算，而非刚被 wf advance 刷新的 task.UpdatedAtUtc。
            HashSet<string> collectedSessionIds = new(StringComparer.OrdinalIgnoreCase);
            if (retiredSlotForUsage is not null && !string.IsNullOrWhiteSpace(retiredSlotForUsage.SessionId))
            {
                string retiredSid = retiredSlotForUsage.SessionId.Trim();
                collectedSessionIds.Add(retiredSid);
                long retiredDurationMs = Math.Max(0, (long)(DateTimeOffset.UtcNow - retiredSlotForUsage.LastUsedAtUtc).TotalMilliseconds);
                await SessionUsageLedgerCollector.TryCollectAndRecordAsync(
                    _taskLedgerService,
                    _adapterRegistry,
                    _logger,
                    task.Id,
                    retiredSlotForUsage.AdapterName,
                    retiredSid,
                    retiredSlotForUsage.Model,
                    phase: $"workflow:{step.LocalStepId}:slot_rotate",
                    durationMs: retiredDurationMs,
                    cancellationToken,
                    repoId: _boardService.Config.RepositoryId,
                    backfillShutdownToken: _disposeCts.Token).ConfigureAwait(false);
            }

            if (!string.IsNullOrWhiteSpace(task.SessionId))
            {
                string prevSid = task.SessionId.Trim();
                bool isStillActiveInSlot = run.SessionSlots.Values.Any(s =>
                    !string.IsNullOrWhiteSpace(s.SessionId)
                    && string.Equals(s.SessionId.Trim(), prevSid, StringComparison.OrdinalIgnoreCase)
                    && !string.Equals(retiredSlotForUsage?.SessionId?.Trim(), prevSid, StringComparison.OrdinalIgnoreCase));
                if (!collectedSessionIds.Contains(prevSid) && !isStillActiveInSlot)
                {
                    DateTimeOffset prevStartedAt = _workflowRepository.GetStepExecutions(run.RunId)
                        .Where(e => !string.Equals(e.ExecutionId, exec.ExecutionId, StringComparison.Ordinal)
                            && !string.IsNullOrWhiteSpace(e.SessionId)
                            && string.Equals(e.SessionId.Trim(), prevSid, StringComparison.OrdinalIgnoreCase))
                        .OrderByDescending(e => e.Sequence)
                        .Select(e => e.StartedAtUtc)
                        .FirstOrDefault();
                    DateTimeOffset durationAnchor = prevStartedAt != default ? prevStartedAt : task.UpdatedAtUtc;
                    long handoffDurationMs = Math.Max(0, (long)(DateTimeOffset.UtcNow - durationAnchor).TotalMilliseconds);
                    await SessionUsageLedgerCollector.TryCollectAndRecordAsync(
                        _taskLedgerService,
                        _adapterRegistry,
                        _logger,
                        task.Id,
                        TaskBoardService.ResolveCurrentSessionAdapter(task, prevSid),
                        prevSid,
                        ResolveCurrentSessionModel(task),
                        phase: $"workflow:{step.LocalStepId}:handoff",
                        durationMs: handoffDurationMs,
                        cancellationToken,
                        repoId: _boardService.Config.RepositoryId,
                        backfillShutdownToken: _disposeCts.Token).ConfigureAwait(false);
                }
            }

            IReadOnlyList<string>? tagHints = _tagService?.CollectPromptHints(task.TagIds);
            bool skipHydrationForDiffReview = effectiveWorkspace == WorkflowWorkspaceMode.ReadOnly
                && step.EvidenceKind == WorkflowEvidenceKind.Review
                && step.IncludeDiff != WorkflowDiffMode.None;
            HydratedContextPack? hydratedContext = skipHydrationForDiffReview
                ? null
                : TaskContextHydrator.Hydrate(
                    effectiveWorkingDir,
                    task.ContextRefs,
                    _boardService.Config,
                    _boardService.Config.RepositoryRoot,
                    detail.StorageDirPath);

            string? externalTaskSpecPath = TaskSpecFileStore.EnsureWrittenIfLong(
                detail.StorageDirPath,
                detail.Task.Description);

            string fullInitialPrompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
                detail,
                _boardService.Config,
                step.Id,
                volatileStepBodyPrompt,
                worktreePath: effectiveWorkspace == WorkflowWorkspaceMode.ReadOnly ? null : worktreePath,
                branchName: effectiveWorkspace == WorkflowWorkspaceMode.ReadOnly ? (hasActiveIsolatedWorkspace ? branchName : null) : branchName,
                workspaceMode: effectiveWorkspace.ToString().ToLowerInvariant(),
                tagPromptHints: tagHints,
                promptProfile: promptProfile,
                hydratedContext: hydratedContext,
                vcsCapabilities: _vcsProvider.Capabilities,
                stableWorkflowPrefix: composed.StablePrefix,
                readOnlyWorkingDir: effectiveWorkspace == WorkflowWorkspaceMode.ReadOnly && hasActiveIsolatedWorkspace ? effectiveWorkingDir : null,
                externalTaskSpecPath: externalTaskSpecPath,
                isReviewStep: step.EvidenceKind == WorkflowEvidenceKind.Review);

            string? promptTempDir = string.IsNullOrWhiteSpace(detail.StorageDirPath)
                ? null
                : Path.Combine(detail.StorageDirPath, BoardCoreConsts.INTERNAL_STORAGE_DIR_NAME);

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
                ReadOnlyModeKind = effectiveWorkspace == WorkflowWorkspaceMode.ReadOnly
                    ? Enum_ReadOnlyModeKind.InteractiveCli
                    : Enum_ReadOnlyModeKind.None,
                PromptTempDirectory = promptTempDir,
                Tags = [AdapterConsts.TAG_AGENT_BOARD, $"task-{task.Id}", "workflow", $"wf-step-{step.LocalStepId}"]
            };

            AdapterLaunchResult launched = await LaunchWithTimeoutAsync(adapter, launchRequest, cancellationToken)
                .ConfigureAwait(false);

            bool shouldPersistSlot = !string.IsNullOrWhiteSpace(slotResolution.ResolvedSlotKey)
                && (step.Session == WorkflowSessionMode.Reuse || !string.IsNullOrWhiteSpace(step.SessionKey));
            string? effectiveMissReason = sendPromptFallbackTriggered
                ? "send_prompt_failed"
                : slotResolution.RejectionReason;

            DateTimeOffset boundAt = DateTimeOffset.UtcNow;
            (bool updatedAfterLaunch, WorkflowRunRecord currentRunAfterLaunch, string? persistedSlotKey, bool companionSlotApplied) = _boardService.ExecuteWorkflowTaskTransaction(repo =>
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
                    || TaskStateMachine.IsTerminal(latestTask.Status)
                    || (latestTask.Status == Enum_TaskStatus.Waiting && latestTask.WaitKind == Enum_WaitKind.UserPaused))
                {
                    return (false, latestRun ?? run, (string?)null, false);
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
                    nowUtc: boundAt,
                    sessionLaunchedReadOnly: effectiveWorkspace == WorkflowWorkspaceMode.ReadOnly);

                latestExec.SessionId = launched.SessionId;
                latestExec.AdapterName = targetAdapterName;
                latestExec.Model = effectiveModel;
                latestExec.Status = WorkflowStepExecutionStatus.Running;
                _workflowRepository.UpdateStepExecution(latestExec);

                string? writeSlotKey = null;
                bool usedCompanion = slotResolution.UsedReadOnlyCompanionSlot;
                if (shouldPersistSlot)
                {
                    writeSlotKey = slotResolution.ResolvedSlotKey!;
                    // 并发/事务兜底：ReadOnly 步骤绝不覆写同一 slotKey 下已有的可写（非 ReadOnly）会话槽，防止乒乓击穿。
                    if (effectiveWorkspace == WorkflowWorkspaceMode.ReadOnly
                        && !writeSlotKey.EndsWith(ReadOnlyCompanionSlotSuffix, StringComparison.Ordinal)
                        && latestRun.SessionSlots.TryGetValue(writeSlotKey, out WorkflowSessionSlot? existingAtWrite)
                        && existingAtWrite.WorkspaceMode != WorkflowWorkspaceMode.ReadOnly)
                    {
                        writeSlotKey += ReadOnlyCompanionSlotSuffix;
                        usedCompanion = true;
                    }
                    // 对称保护：当可写步骤升级覆盖原 ReadOnly 主槽时，将原只读会话无损迁移至 `<key>::readonly`（若尚未存在），避免后续只读步二次冷启。
                    else if (effectiveWorkspace != WorkflowWorkspaceMode.ReadOnly
                        && !writeSlotKey.EndsWith(ReadOnlyCompanionSlotSuffix, StringComparison.Ordinal)
                        && latestRun.SessionSlots.TryGetValue(writeSlotKey, out WorkflowSessionSlot? existingReadOnly)
                        && existingReadOnly.WorkspaceMode == WorkflowWorkspaceMode.ReadOnly
                        && !existingReadOnly.IsReviewRole)
                    {
                        string companionKey = writeSlotKey + ReadOnlyCompanionSlotSuffix;
                        if (!latestRun.SessionSlots.ContainsKey(companionKey))
                        {
                            latestRun.SessionSlots[companionKey] = new WorkflowSessionSlot
                            {
                                SlotKey = companionKey,
                                SessionId = existingReadOnly.SessionId,
                                AdapterName = existingReadOnly.AdapterName,
                                WorkingDir = existingReadOnly.WorkingDir,
                                WorkspaceMode = existingReadOnly.WorkspaceMode,
                                Model = existingReadOnly.Model,
                                TurnCount = existingReadOnly.TurnCount,
                                StablePrefixSha256 = existingReadOnly.StablePrefixSha256,
                                IsReviewRole = false,
                                SubflowDomainId = existingReadOnly.SubflowDomainId,
                                CreatedAtUtc = existingReadOnly.CreatedAtUtc,
                                LastUsedAtUtc = existingReadOnly.LastUsedAtUtc
                            };
                        }
                    }

                    latestRun.SessionSlots[writeSlotKey] = new WorkflowSessionSlot
                    {
                        SlotKey = writeSlotKey,
                        SessionId = launched.SessionId,
                        AdapterName = targetAdapterName,
                        WorkingDir = effectiveWorkingDir,
                        WorkspaceMode = effectiveWorkspace,
                        Model = effectiveModel,
                        TurnCount = 1,
                        StablePrefixSha256 = slotResolution.StablePrefixSha256,
                        IsReviewRole = slotResolution.IsReviewRole,
                        SubflowDomainId = step.SubflowDomainId,
                        CreatedAtUtc = boundAt,
                        LastUsedAtUtc = boundAt
                    };
                }

                if (ShouldRecordSlotMissDiagnosticEvent(effectiveMissReason))
                {
                    string displaySlotKey = writeSlotKey ?? slotResolution.ResolvedSlotKey ?? "-";
                    repo.AppendEvent(
                        task.Id,
                        Enum_EventKind.SystemNotice,
                        $"工作流步骤 '{step.Id}' 未复用角色槽位 '{displaySlotKey}'（原因：{effectiveMissReason}），已冷启新会话 {launched.SessionId}。",
                        $"StepId={step.Id}; SlotKey={displaySlotKey}; RejectionReason={effectiveMissReason}; SessionId={launched.SessionId}");
                }
                else if (usedCompanion && !string.IsNullOrWhiteSpace(writeSlotKey))
                {
                    repo.AppendEvent(
                        task.Id,
                        Enum_EventKind.SystemNotice,
                        $"工作流步骤 '{step.Id}'（只读）主槽位已被可写会话占用，已自动隔离至只读伴生槽 '{writeSlotKey}'（会话 {launched.SessionId}，不覆写原可写槽）。",
                        $"StepId={step.Id}; SlotKey={writeSlotKey}; CompanionSlot=true; SessionId={launched.SessionId}");
                }

                latestRun.SessionId = launched.SessionId;
                latestRun.AdapterName = targetAdapterName;
                latestRun.Model = effectiveModel;
                latestRun.UpdatedAtUtc = boundAt;
                _workflowRepository.UpdateRun(latestRun);
                return (true, latestRun, writeSlotKey, usedCompanion);
            }, r => r.Item1 ? $"workflow_step_dispatched:{taskId}" : null);

            if (updatedAfterLaunch)
            {
                if (ShouldRecordSlotMissDiagnosticEvent(effectiveMissReason))
                {
                    _logger.LogInformation(
                        "工作流步骤 '{StepId}'（工单 #{TaskId}）未复用槽位 '{SlotKey}'（原因：{Reason}），已冷启新会话 {SessionId}",
                        step.Id,
                        taskId,
                        persistedSlotKey ?? slotResolution.ResolvedSlotKey ?? "-",
                        effectiveMissReason,
                        launched.SessionId);
                }
                else if (companionSlotApplied)
                {
                    _logger.LogInformation(
                        "工作流步骤 '{StepId}'（工单 #{TaskId}，ReadOnly）因主槽位已被可写会话占用，已隔离至只读伴生槽 '{SlotKey}'（SessionId={SessionId}）",
                        step.Id,
                        taskId,
                        persistedSlotKey ?? slotResolution.ResolvedSlotKey ?? "-",
                        launched.SessionId);
                }

                _sessionWorkingDirs[launched.SessionId] = effectiveWorkingDir;
                if (shouldSaveReviewCheckpointAfterCommit)
                {
                    await TrySaveReviewCheckpointSafeAsync(task, currentRunAfterLaunch, reviewScopeKey, exec.GlobalAttempt, cancellationToken)
                        .ConfigureAwait(false);
                }
                if (shouldConsumeUnreadOnSuccess)
                {
                    _messageService!.MarkMessagesRead(task.Id, injectedMessageIds);
                }
                StateProbe.UpdateFromRun(taskId, currentRunAfterLaunch, graph);
            }
            else
            {
                _resourceLockManager.ReleaseByExecution(run.RunId, exec.ExecutionId);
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
            _resourceLockManager.ReleaseByExecution(run.RunId, exec.ExecutionId);
            await taskCoordinator.ReleaseInPlaceOnStepFailureAsync(newlyAcquiredLease, acquiredLease, taskId).ConfigureAwait(false);
            throw;
        }
        catch (Exception ex)
        {
            _resourceLockManager.ReleaseByExecution(run.RunId, exec.ExecutionId);
            await taskCoordinator.ReleaseInPlaceOnStepFailureAsync(newlyAcquiredLease, acquiredLease, taskId).ConfigureAwait(false);
            _logger.LogError(ex, "派发工作流步骤 '{StepId}'（工单 #{TaskId}）失败", step.Id, taskId);
            if (markFailedOnError)
            {
                MarkRunAndTaskFailedInTransaction(taskId, run.RunId, exec.ExecutionId, $"派发工作流步骤 '{step.Id}' 失败：{ex.Message}");
            }
            throw;
        }
    }

    private const string ReadOnlyCompanionSlotSuffix = "::readonly";

    private sealed record SlotResolutionResult(
        string? ResolvedSlotKey,
        bool IsReviewRole,
        int EffectiveMaxTurns,
        string StablePrefixSha256,
        WorkflowSessionSlot? ReusableSlot,
        WorkflowSessionSlot? RetiredSlotForUsageCollection,
        string? RejectionReason,
        bool UsedReadOnlyCompanionSlot = false);

    private static bool ShouldRecordSlotMissDiagnosticEvent(string? reason)
    {
        return !string.IsNullOrWhiteSpace(reason)
            && !string.Equals(reason, "session_fresh_or_forced", StringComparison.Ordinal)
            && !string.Equals(reason, "slot_miss", StringComparison.Ordinal);
    }

    private sealed record ParallelBranchLaunchPlan(
        WorkflowActiveParallelBranch ActiveBranch,
        CompiledWorkflowParallelBranch BranchDef,
        CompiledWorkflowStep SyntheticStep,
        IHarnessAdapter Adapter,
        string TargetAdapterName,
        string EffectiveModel,
        string? TargetModelOverride,
        ComposedWorkflowStepPrompt ComposedPrompt,
        AdapterLaunchRequest LaunchRequest,
        SlotResolutionResult SlotResolution,
        string? ReuseDeltaPrompt);

    private sealed record ParallelBranchDispatchOutcome(
        ParallelBranchLaunchPlan Plan,
        string? SessionId,
        string? SessionTitle,
        bool WasReusedFromSlot,
        Exception? Error);

    private static bool IsReferencedByReviewerIndependentCheck(CompiledWorkflowGraph graph, string stepId)
    {
        foreach (CompiledWorkflowStep s in graph.Steps)
        {
            foreach (CompiledWorkflowCheckItem chk in s.Checks)
            {
                if (chk.Kind == WorkflowCheckKind.ReviewerIndependent
                    && chk.StepIds.Any(id => string.Equals(id, stepId, StringComparison.Ordinal)))
                {
                    return true;
                }
            }
        }

        return false;
    }

    private static bool IsIndependentReviewRoleStep(CompiledWorkflowGraph graph, CompiledWorkflowStep step)
    {
        return step.Workspace == WorkflowWorkspaceMode.ReadOnly
            && (step.EvidenceKind == WorkflowEvidenceKind.Review
                || step.GovernanceBridge is WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit
                || IsReferencedByReviewerIndependentCheck(graph, step.Id));
    }

    private static string? ResolveEffectiveSlotKey(
        WorkflowRunRecord? run,
        CompiledWorkflowStep step,
        WorkflowTemplateContext templateContext,
        WorkflowWorkspaceMode effectiveWorkspace,
        bool isParallelBranch,
        bool isReviewRole,
        out bool usedReadOnlyCompanionSlot)
    {
        usedReadOnlyCompanionSlot = false;
        if (!string.IsNullOrWhiteSpace(step.SessionKey))
        {
            string rendered = WorkflowTemplateRenderer.ContainsTemplateToken(step.SessionKey)
                ? WorkflowTemplateRenderer.Render(step.SessionKey, templateContext).Trim()
                : step.SessionKey.Trim();
            if (!string.IsNullOrEmpty(rendered))
            {
                // 防乒乓覆写：若显式 sessionKey 已被可写（非 ReadOnly）会话占用，而当前步为 ReadOnly，
                // 自动路由至独立的只读伴生槽 `<key>::readonly`，保留原可写槽不被覆写，同时让同类只读步跨轮自复用。
                if (effectiveWorkspace == WorkflowWorkspaceMode.ReadOnly
                    && run is not null
                    && !rendered.EndsWith(ReadOnlyCompanionSlotSuffix, StringComparison.Ordinal)
                    && run.SessionSlots.TryGetValue(rendered, out WorkflowSessionSlot? existingPrimary)
                    && existingPrimary.WorkspaceMode != WorkflowWorkspaceMode.ReadOnly)
                {
                    usedReadOnlyCompanionSlot = true;
                    return rendered + ReadOnlyCompanionSlotSuffix;
                }

                return rendered;
            }
        }

        if (isParallelBranch)
        {
            // 未声明 sessionKey 的并行分支恒 Fresh 不写槽位，永不污染隐式槽
            return null;
        }

        if (effectiveWorkspace == WorkflowWorkspaceMode.ReadOnly)
        {
            return isReviewRole ? "__implicit_review_readonly" : "__implicit_readonly";
        }

        return "__implicit_writable";
    }

    private static int ResolveEffectiveMaxSlotReuseTurns(CompiledWorkflowStep step)
    {
        int raw = step.MaxSlotReuseTurns is > 0
            ? step.MaxSlotReuseTurns.Value
            : WorkflowLimits.DefaultMaxSlotReuseTurns;
        return Math.Clamp(raw, WorkflowLimits.MinMaxSlotReuseTurns, WorkflowLimits.MaxMaxSlotReuseTurns);
    }

    private static string ComputeStablePrefixSha256(string? stablePrefix)
    {
        return TaskGovernanceService.ComputeBytesSha256(Encoding.UTF8.GetBytes(stablePrefix ?? string.Empty));
    }

    private (string? SlotKey, string? RefreshedStablePrefixSha256) TryComputeSelfWrittenStablePrefixRefresh(
        WorkflowRunRecord initialRun,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep currentStep,
        TaskItem task,
        string? effectiveSessionId,
        bool stepSucceeded)
    {
        if (!stepSucceeded
            || string.IsNullOrWhiteSpace(effectiveSessionId)
            || IsIndependentReviewRoleStep(graph, currentStep))
        {
            return (null, null);
        }

        if (currentStep.Session == WorkflowSessionMode.Fresh && string.IsNullOrWhiteSpace(currentStep.SessionKey))
        {
            return (null, null);
        }

        try
        {
            WorkflowTemplateContext stepTplCtx = WorkflowPromptComposer.BuildTemplateContext(
                initialRun,
                graph,
                currentStep,
                _promptBuilder.BuildComposeOptions(task));

            WorkflowWorkspaceMode selfRefreshEffectiveWorkspace = currentStep.Workspace == WorkflowWorkspaceMode.Inherit
                ? (!string.IsNullOrWhiteSpace(task.WorktreePath) ? WorkflowWorkspaceMode.Isolated : WorkflowWorkspaceMode.ReadOnly)
                : currentStep.Workspace;
            string? slotKey = ResolveEffectiveSlotKey(
                initialRun,
                currentStep,
                stepTplCtx,
                selfRefreshEffectiveWorkspace,
                isParallelBranch: false,
                isReviewRole: false,
                out _);
            if (string.IsNullOrWhiteSpace(slotKey)
                || !initialRun.SessionSlots.TryGetValue(slotKey, out WorkflowSessionSlot? slot)
                || slot.IsReviewRole
                || !string.Equals(slot.SessionId, effectiveSessionId, StringComparison.OrdinalIgnoreCase))
            {
                return (null, null);
            }

            bool selfWroteContextPrefix = StepOutputsIntersectContextPrefix(initialRun, graph, currentStep, stepTplCtx);
            bool selfWrotePinnedLesson = currentStep.GovernanceBridge == WorkflowGovernanceBridge.RecordLesson
                && currentStep.Knowledge is { Enabled: true }
                && string.Equals(currentStep.Knowledge.Mode, "pinned", StringComparison.OrdinalIgnoreCase);

            if (!selfWroteContextPrefix && !selfWrotePinnedLesson)
            {
                return (null, null);
            }

            ComposedWorkflowStepPrompt postBridgeComposed = _promptBuilder.ComposeStepPrompt(
                initialRun,
                graph,
                currentStep,
                task,
                worktreePathOverride: slot.WorkingDir);
            string refreshedSha256 = ComputeStablePrefixSha256(postBridgeComposed.StablePrefix);
            return (slotKey, refreshedSha256);
        }
        catch (Exception ex)
        {
            _logger.LogDebug(
                ex,
                "计算自写 contextPrefix/record_lesson 槽位 StablePrefixSha256 刷新失败（step={StepId}），已安全降级跳过",
                currentStep.Id);
            return (null, null);
        }
    }

    private static bool StepOutputsIntersectContextPrefix(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        WorkflowTemplateContext stepTplCtx)
    {
        if (graph.ContextPrefix is not { Files.Count: > 0 } || step.Outputs.Count == 0)
        {
            return false;
        }

        WorkflowTemplateContext inputsCtx = WorkflowPromptComposer.BuildInputsOnlyContextForStep(
            graph,
            step,
            WorkflowPromptComposer.ResolveRootInputs(run, graph));

        HashSet<string> contextFiles = new(StringComparer.OrdinalIgnoreCase);
        foreach (string rawPattern in graph.ContextPrefix.Files)
        {
            string rendered = WorkflowTemplateRenderer.ContainsTemplateToken(rawPattern)
                ? WorkflowTemplateRenderer.Render(rawPattern, inputsCtx).Trim()
                : rawPattern.Trim();
            string? normalized = NormalizeContextPrefixMatchPath(rendered);
            if (!string.IsNullOrEmpty(normalized))
            {
                contextFiles.Add(normalized);
            }
        }

        if (contextFiles.Count == 0)
        {
            return false;
        }

        foreach (WorkflowArtifactSpec output in step.Outputs)
        {
            if (string.IsNullOrWhiteSpace(output.Path))
            {
                continue;
            }

            string renderedOut = WorkflowTemplateRenderer.ContainsTemplateToken(output.Path)
                ? WorkflowTemplateRenderer.Render(output.Path, stepTplCtx).Trim()
                : output.Path.Trim();
            string? normalizedOut = NormalizeContextPrefixMatchPath(renderedOut);
            if (!string.IsNullOrEmpty(normalizedOut) && contextFiles.Contains(normalizedOut))
            {
                return true;
            }
        }

        return false;
    }

    internal static string? NormalizeContextPrefixMatchPath(string? rawPath)
    {
        if (string.IsNullOrWhiteSpace(rawPath))
        {
            return null;
        }

        string normalized = rawPath.Trim();
        if (normalized.StartsWith("storage:", StringComparison.OrdinalIgnoreCase))
        {
            normalized = normalized["storage:".Length..].Trim();
        }
        else if (normalized.StartsWith("workspace:", StringComparison.OrdinalIgnoreCase))
        {
            normalized = normalized["workspace:".Length..].Trim();
        }

        normalized = normalized.Replace('\\', '/').TrimStart('/');
        while (normalized.StartsWith("./", StringComparison.Ordinal))
        {
            normalized = normalized[2..];
        }

        return string.IsNullOrWhiteSpace(normalized) ? null : normalized;
    }

    private static SlotResolutionResult TryResolveReusableSlot(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        ComposedWorkflowStepPrompt composed,
        IHarnessAdapter adapter,
        string targetAdapterName,
        string effectiveModel,
        string effectiveWorkingDir,
        WorkflowWorkspaceMode effectiveWorkspace,
        bool forceFreshSession,
        bool isParallelBranch,
        HashSet<string>? siblingClaimedSessionIds)
    {
        bool isReviewRole = IsIndependentReviewRoleStep(graph, step);
        string? resolvedSlotKey = ResolveEffectiveSlotKey(
            run,
            step,
            composed.TemplateContext,
            effectiveWorkspace,
            isParallelBranch,
            isReviewRole,
            out bool usedReadOnlyCompanionSlot);
        int effectiveMaxTurns = ResolveEffectiveMaxSlotReuseTurns(step);
        string currentStablePrefixSha256 = ComputeStablePrefixSha256(composed.StablePrefix);

        // 条件 1: !forceFreshSession && effectiveSessionMode == Reuse
        if (forceFreshSession || composed.EffectiveSessionMode != WorkflowSessionMode.Reuse)
        {
            return new SlotResolutionResult(resolvedSlotKey, isReviewRole, effectiveMaxTurns, currentStablePrefixSha256, null, null, "session_fresh_or_forced", usedReadOnlyCompanionSlot);
        }

        // 条件 2: resolvedSlotKey 非空且命中 run.SessionSlots（先于 adapter_no_resume 检查，避免不支持续跑的适配器在首次冷启时刷屏告警）
        if (string.IsNullOrWhiteSpace(resolvedSlotKey)
            || !run.SessionSlots.TryGetValue(resolvedSlotKey, out WorkflowSessionSlot? slot)
            || string.IsNullOrWhiteSpace(slot.SessionId))
        {
            return new SlotResolutionResult(resolvedSlotKey, isReviewRole, effectiveMaxTurns, currentStablePrefixSha256, null, null, "slot_miss", usedReadOnlyCompanionSlot);
        }

        // 条件 3: adapter.Capabilities.SupportsSessionResume == true
        if (!adapter.Capabilities.SupportsSessionResume)
        {
            return new SlotResolutionResult(resolvedSlotKey, isReviewRole, effectiveMaxTurns, currentStablePrefixSha256, null, null, "adapter_no_resume", usedReadOnlyCompanionSlot);
        }

        // 条件 4: 有界轮转 slot.TurnCount < effectiveMaxTurns
        if (slot.TurnCount >= effectiveMaxTurns)
        {
            return new SlotResolutionResult(resolvedSlotKey, isReviewRole, effectiveMaxTurns, currentStablePrefixSha256, null, slot, "turn_limit_reached", usedReadOnlyCompanionSlot);
        }

        // 条件 5: AdapterName 忽略大小写一致
        if (!string.Equals(slot.AdapterName, targetAdapterName, StringComparison.OrdinalIgnoreCase))
        {
            return new SlotResolutionResult(resolvedSlotKey, isReviewRole, effectiveMaxTurns, currentStablePrefixSha256, null, slot, "adapter_mismatch", usedReadOnlyCompanionSlot);
        }

        // 条件 6: Model 忽略大小写一致
        if (!string.Equals(slot.Model, effectiveModel, StringComparison.OrdinalIgnoreCase))
        {
            return new SlotResolutionResult(resolvedSlotKey, isReviewRole, effectiveMaxTurns, currentStablePrefixSha256, null, slot, "model_mismatch", usedReadOnlyCompanionSlot);
        }

        // 条件 7: ReadOnly/Writable 模式匹配且 WorkingDir 一致
        bool workspaceModeMatch = (slot.WorkspaceMode == WorkflowWorkspaceMode.ReadOnly) == (effectiveWorkspace == WorkflowWorkspaceMode.ReadOnly);
        bool workingDirMatch = UserBoardConfigStore.PathsEqual(slot.WorkingDir, effectiveWorkingDir);
        if (!workspaceModeMatch || !workingDirMatch)
        {
            return new SlotResolutionResult(resolvedSlotKey, isReviewRole, effectiveMaxTurns, currentStablePrefixSha256, null, slot, "workspace_or_dir_mismatch", usedReadOnlyCompanionSlot);
        }

        // 条件 8: StablePrefixSha256 一致
        if (!string.Equals(slot.StablePrefixSha256 ?? string.Empty, currentStablePrefixSha256, StringComparison.OrdinalIgnoreCase))
        {
            return new SlotResolutionResult(resolvedSlotKey, isReviewRole, effectiveMaxTurns, currentStablePrefixSha256, null, slot, "stable_prefix_changed", usedReadOnlyCompanionSlot);
        }

        // 条件 9: 运行期独立性二次兜底（评审角色槽严禁复用非评审槽或同并行兄弟分支的 SessionId，反之亦然）
        if (isReviewRole)
        {
            bool sharesNonReviewSession = run.SessionSlots.Values.Any(other =>
                !other.IsReviewRole
                && !string.IsNullOrWhiteSpace(other.SessionId)
                && string.Equals(other.SessionId, slot.SessionId, StringComparison.OrdinalIgnoreCase));
            if (sharesNonReviewSession)
            {
                return new SlotResolutionResult(resolvedSlotKey, isReviewRole, effectiveMaxTurns, currentStablePrefixSha256, null, slot, "review_shares_non_review_session", usedReadOnlyCompanionSlot);
            }

            if (siblingClaimedSessionIds is not null && siblingClaimedSessionIds.Contains(slot.SessionId))
            {
                return new SlotResolutionResult(resolvedSlotKey, isReviewRole, effectiveMaxTurns, currentStablePrefixSha256, null, slot, "review_shares_sibling_session", usedReadOnlyCompanionSlot);
            }
        }
        else
        {
            bool sharesReviewSession = run.SessionSlots.Values.Any(other =>
                other.IsReviewRole
                && !string.IsNullOrWhiteSpace(other.SessionId)
                && string.Equals(other.SessionId, slot.SessionId, StringComparison.OrdinalIgnoreCase));
            if (sharesReviewSession)
            {
                return new SlotResolutionResult(resolvedSlotKey, isReviewRole, effectiveMaxTurns, currentStablePrefixSha256, null, slot, "author_shares_review_session", usedReadOnlyCompanionSlot);
            }
        }

        siblingClaimedSessionIds?.Add(slot.SessionId);
        return new SlotResolutionResult(resolvedSlotKey, isReviewRole, effectiveMaxTurns, currentStablePrefixSha256, slot, null, null, usedReadOnlyCompanionSlot);
    }

    private static string BuildReuseDeltaBodyForStep(
        ComposedWorkflowStepPrompt composed,
        string stepActionFooter,
        string? expectedStepToken,
        string? resumeContextFooter,
        bool useReuseDelta = true)
    {
        string core = useReuseDelta && !string.IsNullOrWhiteSpace(composed.ReuseDeltaVolatileStepPrompt)
            ? composed.ReuseDeltaVolatileStepPrompt
            : composed.VolatileStepPrompt;

        StringBuilder sb = new();
        sb.Append(core.Trim());
        if (!string.IsNullOrWhiteSpace(resumeContextFooter))
        {
            sb.AppendLine();
            sb.AppendLine();
            sb.AppendLine("## 休眠断点续跑摘要");
            sb.Append(resumeContextFooter.Trim());
        }

        if (!string.IsNullOrWhiteSpace(expectedStepToken)
            && !core.Contains(expectedStepToken, StringComparison.Ordinal)
            && !string.IsNullOrWhiteSpace(stepActionFooter))
        {
            sb.AppendLine();
            sb.AppendLine();
            sb.Append(stepActionFooter.Trim());
        }

        return sb.ToString();
    }

    private static string BuildReuseDeltaPrompt(
        string slotKey,
        int nextTurnNumber,
        int maxTurns,
        string volatileStepBodyPrompt,
        IReadOnlyList<TaskMessage>? unreadMessages = null)
    {
        StringBuilder sb = new();
        sb.AppendLine($"[工作流角色槽位复用 `{slotKey}` | 第 {nextTurnNumber}/{maxTurns} 轮 | 已保留同会话上下文与顶部稳定前缀]");
        if (unreadMessages is { Count: > 0 })
        {
            sb.AppendLine();
            sb.AppendLine("### 新增未读信箱消息");
            foreach (TaskMessage msg in unreadMessages)
            {
                string sender = msg.SenderRole == Enum_MessageSenderRole.User
                    ? "用户"
                    : msg.FromTaskId.HasValue ? $"工单 #{msg.FromTaskId.Value}" : msg.SenderRole.ToString();
                string contentText = string.IsNullOrWhiteSpace(msg.Content) ? "（仅附带附件）" : msg.Content.Trim();
                sb.AppendLine($"- [消息#{msg.Id}][{msg.Kind}][{sender}] {contentText}");
            }
        }

        sb.AppendLine();
        sb.Append(volatileStepBodyPrompt.Trim());
        return sb.ToString();
    }

    private async Task TrySaveReviewCheckpointSafeAsync(
        TaskItem task,
        WorkflowRunRecord run,
        string reviewScopeKey,
        int attempt,
        CancellationToken cancellationToken)
    {
        try
        {
            if (!await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false))
            {
                return;
            }

            string safeScope = WorkflowStepPromptBuilder.SanitizeDiffScopeFileSegment(reviewScopeKey);
            string label = $"wf:review:{safeScope}:a{Math.Max(1, attempt)}";
            VcsCheckpointInfo cp = await _vcsProvider.SaveCheckpointAsync(task, label, cancellationToken).ConfigureAwait(false);
            if (string.IsNullOrWhiteSpace(cp.CheckpointId))
            {
                return;
            }

            string cpId = cp.CheckpointId.Trim();
            run.ReviewCheckpoints[reviewScopeKey] = cpId;

            _boardService.ExecuteWorkflowTaskTransaction(_ =>
            {
                WorkflowRunRecord? latestRun = _workflowRepository.GetRun(run.RunId);
                if (latestRun is null || latestRun.IsTerminal)
                {
                    return;
                }

                latestRun.ReviewCheckpoints[reviewScopeKey] = cpId;
                latestRun.UpdatedAtUtc = DateTimeOffset.UtcNow;
                _workflowRepository.UpdateRun(latestRun);
            });
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception ex)
        {
            _logger.LogWarning(
                ex,
                "保存评审检查点（runId={RunId}, scope={Scope}, attempt={Attempt}）失败，已安全降级继续派发",
                run.RunId,
                reviewScopeKey,
                attempt);
        }
    }

    private async Task<WorkflowTaskOperationResult> DispatchParallelStepAsync(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord parentExec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep parallelStep,
        CancellationToken cancellationToken,
        ISet<string>? onlyBranchExecIds = null,
        bool forceFreshSession = false,
        string? resumeContextFooter = null,
        bool markFailedOnError = true)
    {
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        TaskItem task = detail.Task;

        // 1) 资源锁（L_res）
        if (!TryAcquireStepResourceLockOrBounce(taskId, run, parentExec, graph, parallelStep))
        {
            return BuildOperationSuccess(run, graph, taskId);
        }

        string parentRoScopeKey = $"wf:{run.RunId}:{parentExec.ExecutionId}";
        try
        {
            List<WorkflowActiveParallelBranch> pendingBranches = run.ActiveParallelBranches
                .Where(b => !b.IsTerminal
                    && (onlyBranchExecIds is null || onlyBranchExecIds.Contains(b.ExecutionId))
                    && (forceFreshSession || string.IsNullOrWhiteSpace(b.SessionId)))
                .ToList();

            if (pendingBranches.Count == 0)
            {
                if (!run.ActiveParallelBranches.Any(b => !b.IsTerminal))
                {
                    _resourceLockManager.ReleaseByExecution(run.RunId, parentExec.ExecutionId);
                    throw new InvalidOperationException(
                        $"并行步骤 '{parallelStep.Id}' 缺少任何活跃分支执行状态（ActiveParallelBranches 为空或均已终结），无法派发。");
                }

                StateProbe.UpdateFromRun(taskId, run, graph);
                return BuildOperationSuccess(run, graph, taskId);
            }

            // 2) 并发派发前一次性预检全部分支 Adapter 可用性（任一不可用则整批退回排队，严禁半拉起）
            List<(WorkflowActiveParallelBranch ActiveBranch, CompiledWorkflowParallelBranch BranchDef, CompiledWorkflowStep SyntheticStep, IHarnessAdapter Adapter, string AdapterName, string Model, string? ModelOverride)> resolvedBranches = [];
            foreach (WorkflowActiveParallelBranch ab in pendingBranches)
            {
                CompiledWorkflowParallelBranch branchDef = parallelStep.ParallelBranches.FirstOrDefault(
                    b => string.Equals(b.CompiledBranchId, ab.CompiledBranchId, StringComparison.Ordinal))
                    ?? throw new InvalidOperationException($"并行步骤 '{parallelStep.Id}' 中找不到分支定义 '{ab.CompiledBranchId}'。");
                CompiledWorkflowStep synthetic = branchDef.ToSyntheticAgentStep(parallelStep.Next);

                (string? renderedAdapter, string? renderedModel) =
                    WorkflowPromptComposer.RenderStepRouting(run, graph, synthetic);
                (string targetAdapterName, string effectiveModel, string? targetModelOverride) =
                    ResolveStepAdapterAndModel(task, renderedAdapter, renderedModel);

                IHarnessAdapter adapter;
                try
                {
                    adapter = _adapterRegistry.Resolve(targetAdapterName);
                }
                catch (Exception ex)
                {
                    _resourceLockManager.ReleaseByExecution(run.RunId, parentExec.ExecutionId);
                    BounceTaskToQueuedForAdapterUnavailable(taskId, run, graph, parallelStep, $"并行分支 '{branchDef.BranchId}' 无法解析适配器 {targetAdapterName}：{ex.Message}");
                    return BuildOperationSuccess(run, graph, taskId);
                }

                if (!adapter.IsAvailable)
                {
                    _resourceLockManager.ReleaseByExecution(run.RunId, parentExec.ExecutionId);
                    BounceTaskToQueuedForAdapterUnavailable(taskId, run, graph, parallelStep, $"并行分支 '{branchDef.BranchId}' 目标适配器 {adapter.Name} 当前不可用。");
                    return BuildOperationSuccess(run, graph, taskId);
                }

                resolvedBranches.Add((ab, branchDef, synthetic, adapter, targetAdapterName, effectiveModel, targetModelOverride));
            }

            bool hasActiveIsolatedWorkspace = !string.IsNullOrWhiteSpace(task.WorktreePath)
                && await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false);
            string effectiveWorkingDir = hasActiveIsolatedWorkspace ? task.WorktreePath! : _boardService.Config.RepositoryRoot;

            // 3) 有活跃工作区进入 parallel(review) 或需要 diff 前先按范围自动提交
            bool anyReviewOrDiffBranch = parallelStep.IncludeDiff != WorkflowDiffMode.None
                || resolvedBranches.Any(rb =>
                    rb.BranchDef.EvidenceKind == WorkflowEvidenceKind.Review
                    || rb.BranchDef.GovernanceBridge is WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit
                    || rb.BranchDef.IncludeDiff != WorkflowDiffMode.None);
            if (hasActiveIsolatedWorkspace && anyReviewOrDiffBranch)
            {
                await TryPrepareCandidateBeforeWorkflowGateAsync(task, $"parallel:{parallelStep.Id}", cancellationToken)
                    .ConfigureAwait(false);
            }

            // 4) 幂等 checkpoint: before（在资源锁之后、会话启动之前）
            if (parallelStep.Checkpoint is WorkflowCheckpointMode.Before or WorkflowCheckpointMode.Both)
            {
                await _promptBuilder.EnsureBeforeCheckpointAsync(task, run, parentExec, graph, parallelStep, cancellationToken)
                    .ConfigureAwait(false);
            }

            // 5) 单父只读基线 wf:{runId}:{parentExecId}
            _governanceService?.RecordReadOnlyWorkspaceBaseline(
                task.Id,
                parentRoScopeKey,
                effectiveWorkingDir,
                _vcsProvider.Capabilities.VcsKind,
                _vcsProvider.Capabilities.UsesInPlaceWorkspace ? Enum_WorkspaceIsolationMode.InPlaceBackup : Enum_WorkspaceIsolationMode.Isolated);

            // 6) contextPrefix、includeDiff 与 HydratedContext 均由父协调器仅计算一次并在全部分支共享
            string parallelReviewScopeKey = !string.IsNullOrWhiteSpace(parallelStep.SubflowDomainId)
                ? parallelStep.SubflowDomainId!
                : parallelStep.Id;
            string? sharedContextPrefix = _promptBuilder.LoadContextPrefixMarkdown(run, graph, parallelStep, effectiveWorkingDir);
            Dictionary<WorkflowDiffMode, string?> diffCacheByMode = [];
            foreach (var rb in resolvedBranches)
            {
                WorkflowDiffMode effectiveDiffMode = rb.BranchDef.IncludeDiff != WorkflowDiffMode.None
                    ? rb.BranchDef.IncludeDiff
                    : parallelStep.IncludeDiff;
                if (effectiveDiffMode == WorkflowDiffMode.None || diffCacheByMode.ContainsKey(effectiveDiffMode))
                {
                    continue;
                }

                int maxDiffBytes = resolvedBranches
                    .Select(x => x.BranchDef.IncludeDiff == effectiveDiffMode ? x.BranchDef.DiffMaxBytes : parallelStep.DiffMaxBytes)
                    .DefaultIfEmpty(parallelStep.DiffMaxBytes)
                    .Max();

                diffCacheByMode[effectiveDiffMode] = await _promptBuilder.TryBuildStepDiffMarkdownAsync(
                    task,
                    run,
                    effectiveDiffMode,
                    maxDiffBytes,
                    persistToPatchFile: true,
                    reviewScopeKey: effectiveDiffMode == WorkflowDiffMode.SinceLastReview ? parallelReviewScopeKey : null,
                    stepAttempt: parentExec.GlobalAttempt,
                    cancellationToken: cancellationToken).ConfigureAwait(false);
            }

            bool shouldSaveParallelReviewCheckpointAfterCommit = hasActiveIsolatedWorkspace
                && diffCacheByMode.ContainsKey(WorkflowDiffMode.SinceLastReview);

            IReadOnlyList<string>? tagHints = _tagService?.CollectPromptHints(task.TagIds);
            bool anyBranchNeedsHydration = resolvedBranches.Any(rb =>
            {
                WorkflowDiffMode effectiveDiffMode = rb.BranchDef.IncludeDiff != WorkflowDiffMode.None
                    ? rb.BranchDef.IncludeDiff
                    : parallelStep.IncludeDiff;
                bool skipForDiffReview = rb.BranchDef.Workspace == WorkflowWorkspaceMode.ReadOnly
                    && rb.BranchDef.EvidenceKind == WorkflowEvidenceKind.Review
                    && effectiveDiffMode != WorkflowDiffMode.None;
                return !skipForDiffReview;
            });
            HydratedContextPack? sharedHydratedContext = anyBranchNeedsHydration
                ? TaskContextHydrator.Hydrate(
                    effectiveWorkingDir,
                    task.ContextRefs,
                    _boardService.Config,
                    _boardService.Config.RepositoryRoot,
                    detail.StorageDirPath)
                : null;

            IReadOnlyList<TaskSteeringNote>? consumedSteeringNotes = _steeringService?.ConsumePendingForStep(
                task.Id,
                run.RunId,
                parentExec.ExecutionId);

            string? promptTempDir = string.IsNullOrWhiteSpace(detail.StorageDirPath)
                ? null
                : Path.Combine(detail.StorageDirPath, BoardCoreConsts.INTERNAL_STORAGE_DIR_NAME);

            string? externalTaskSpecPath = TaskSpecFileStore.EnsureWrittenIfLong(
                detail.StorageDirPath,
                detail.Task.Description);

            HashSet<string> siblingClaimedSessionIds = new(StringComparer.OrdinalIgnoreCase);
            List<ParallelBranchLaunchPlan> plans = new(resolvedBranches.Count);
            foreach (var rb in resolvedBranches)
            {
                HarnessPromptProfile promptProfile = _promptProfileResolver.ResolveForAdapter(rb.AdapterName);
                WorkflowDiffMode effectiveDiffMode = rb.BranchDef.IncludeDiff != WorkflowDiffMode.None
                    ? rb.BranchDef.IncludeDiff
                    : parallelStep.IncludeDiff;
                diffCacheByMode.TryGetValue(effectiveDiffMode, out string? branchDiffMarkdown);

                ComposedWorkflowStepPrompt composed = _promptBuilder.ComposeStepPrompt(
                    run,
                    graph,
                    rb.SyntheticStep,
                    task,
                    hadWorktreeBeforeOverride: hasActiveIsolatedWorkspace,
                    worktreePathOverride: hasActiveIsolatedWorkspace ? task.WorktreePath : null,
                    branchNameOverride: hasActiveIsolatedWorkspace ? task.BranchName : null,
                    promptProfileOverride: promptProfile,
                    contextPrefixMarkdownOverride: sharedContextPrefix,
                    diffMarkdownOverride: branchDiffMarkdown,
                    stepTokenOverride: rb.ActiveBranch.StepToken,
                    steeringNotesOverride: consumedSteeringNotes);

                string branchActionFooter = _promptBuilder.BuildStepAdvanceInstruction(run, rb.SyntheticStep, promptProfile, rb.ActiveBranch.StepToken);
                string volatileBranchPrompt = string.IsNullOrWhiteSpace(resumeContextFooter)
                    ? $"{composed.VolatileStepPrompt}\n\n{branchActionFooter}"
                    : $"{composed.VolatileStepPrompt}\n\n## 休眠断点续跑摘要\n{resumeContextFooter}\n\n{branchActionFooter}";

                bool skipBranchHydration = rb.BranchDef.Workspace == WorkflowWorkspaceMode.ReadOnly
                    && rb.BranchDef.EvidenceKind == WorkflowEvidenceKind.Review
                    && effectiveDiffMode != WorkflowDiffMode.None;

                string fullInitialPrompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
                    detail,
                    _boardService.Config,
                    rb.BranchDef.CompiledBranchId,
                    volatileBranchPrompt,
                    worktreePath: null,
                    branchName: hasActiveIsolatedWorkspace ? task.BranchName : null,
                    workspaceMode: "read_only",
                    tagPromptHints: tagHints,
                    promptProfile: promptProfile,
                    hydratedContext: skipBranchHydration ? null : sharedHydratedContext,
                    vcsCapabilities: _vcsProvider.Capabilities,
                    stableWorkflowPrefix: composed.StablePrefix,
                    readOnlyWorkingDir: hasActiveIsolatedWorkspace ? effectiveWorkingDir : null,
                    externalTaskSpecPath: externalTaskSpecPath,
                    isReviewStep: rb.BranchDef.EvidenceKind == WorkflowEvidenceKind.Review);

                string sessionTitle = TaskPromptBuilder.BuildWorkflowStepSessionTitle(task, rb.BranchDef.BranchId);
                AdapterLaunchRequest launchRequest = new()
                {
                    Task = task,
                    SessionTitle = sessionTitle,
                    Prompt = fullInitialPrompt,
                    ExecutionMode = Enum_ExecutionMode.Workflow,
                    RepositoryRoot = _boardService.Config.RepositoryRoot,
                    RepositoryId = _boardService.Config.RepositoryId,
                    WorktreePath = effectiveWorkingDir,
                    ModelOverride = rb.ModelOverride,
                    ReadOnlyModeKind = Enum_ReadOnlyModeKind.InteractiveCli,
                    PromptTempDirectory = promptTempDir,
                    Tags = [AdapterConsts.TAG_AGENT_BOARD, $"task-{task.Id}", "workflow", "wf-parallel", $"wf-branch-{rb.BranchDef.BranchId}"]
                };

                SlotResolutionResult branchSlotResolution = TryResolveReusableSlot(
                    run,
                    graph,
                    rb.SyntheticStep,
                    composed,
                    rb.Adapter,
                    rb.AdapterName,
                    rb.Model,
                    effectiveWorkingDir,
                    WorkflowWorkspaceMode.ReadOnly,
                    forceFreshSession,
                    isParallelBranch: true,
                    siblingClaimedSessionIds: siblingClaimedSessionIds);

                string? branchReuseDeltaPrompt = branchSlotResolution.ReusableSlot is { } branchReusableSlot
                    && !string.IsNullOrWhiteSpace(branchSlotResolution.ResolvedSlotKey)
                    ? BuildReuseDeltaPrompt(
                        branchSlotResolution.ResolvedSlotKey,
                        branchReusableSlot.TurnCount + 1,
                        branchSlotResolution.EffectiveMaxTurns,
                        BuildReuseDeltaBodyForStep(composed, branchActionFooter, rb.ActiveBranch.StepToken, resumeContextFooter))
                    : null;

                plans.Add(new ParallelBranchLaunchPlan(
                    rb.ActiveBranch,
                    rb.BranchDef,
                    rb.SyntheticStep,
                    rb.Adapter,
                    rb.AdapterName,
                    rb.Model,
                    rb.ModelOverride,
                    composed,
                    launchRequest,
                    branchSlotResolution,
                    branchReuseDeltaPrompt));
            }

            // 7) 锁外 Task.WhenAll 并发派发全部并行分支（支持角色槽增量追发；追发返回 false 时强制回退完整 LaunchRequest 冷启动）
            Task<ParallelBranchDispatchOutcome>[] launchTasks = plans
                .Select(async plan =>
                {
                    try
                    {
                        WorkflowSessionSlot? retiredSlot = plan.SlotResolution.RetiredSlotForUsageCollection;

                        if (plan.SlotResolution.ReusableSlot is { } reusableSlot
                            && !string.IsNullOrWhiteSpace(plan.ReuseDeltaPrompt))
                        {
                            bool sent;
                            try
                            {
                                sent = await plan.Adapter
                                    .SendPromptToSessionAsync(reusableSlot.SessionId, plan.ReuseDeltaPrompt, cancellationToken)
                                    .ConfigureAwait(false);
                            }
                            catch (Exception ex) when (ex is not OperationCanceledException || !cancellationToken.IsCancellationRequested)
                            {
                                _logger.LogWarning(
                                    ex,
                                    "并行分支 '{BranchId}' 复用槽位 '{SlotKey}'（SessionId={SessionId}）追发异常，回退完整冷启动 Prompt",
                                    plan.BranchDef.CompiledBranchId,
                                    plan.SlotResolution.ResolvedSlotKey,
                                    reusableSlot.SessionId);
                                sent = false;
                            }

                            if (sent)
                            {
                                return new ParallelBranchDispatchOutcome(
                                    plan,
                                    reusableSlot.SessionId,
                                    plan.LaunchRequest.SessionTitle,
                                    WasReusedFromSlot: true,
                                    Error: null);
                            }

                            retiredSlot = reusableSlot;
                        }

                        if (retiredSlot is not null && !string.IsNullOrWhiteSpace(retiredSlot.SessionId))
                        {
                            long retiredDurationMs = Math.Max(0, (long)(DateTimeOffset.UtcNow - retiredSlot.LastUsedAtUtc).TotalMilliseconds);
                            await SessionUsageLedgerCollector.TryCollectAndRecordAsync(
                                _taskLedgerService,
                                _adapterRegistry,
                                _logger,
                                task.Id,
                                retiredSlot.AdapterName,
                                retiredSlot.SessionId,
                                retiredSlot.Model,
                                phase: $"workflow:{plan.BranchDef.BranchId}:slot_rotate",
                                durationMs: retiredDurationMs,
                                cancellationToken).ConfigureAwait(false);
                        }

                        AdapterLaunchResult launched = await LaunchWithTimeoutAsync(plan.Adapter, plan.LaunchRequest, cancellationToken)
                            .ConfigureAwait(false);
                        return new ParallelBranchDispatchOutcome(
                            plan,
                            launched.SessionId,
                            launched.SessionTitle,
                            WasReusedFromSlot: false,
                            Error: null);
                    }
                    catch (Exception ex)
                    {
                        return new ParallelBranchDispatchOutcome(plan, null, null, WasReusedFromSlot: false, Error: ex);
                    }
                })
                .ToArray();

            ParallelBranchDispatchOutcome[] outcomes = await Task.WhenAll(launchTasks).ConfigureAwait(false);
            Exception? firstError = outcomes.FirstOrDefault(o => o.Error is not null)?.Error;
            if (firstError is not null)
            {
                // 部分失败：仅取消本次新建会话（!WasReusedFromSlot），严禁误杀已存续的复用槽兄弟会话！
                foreach (ParallelBranchDispatchOutcome ok in outcomes.Where(o => !string.IsNullOrWhiteSpace(o.SessionId) && !o.WasReusedFromSlot))
                {
                    await TryCancelSessionWithAdapterSafeAsync(taskId, ok.Plan.TargetAdapterName, ok.SessionId!, CancellationToken.None)
                        .ConfigureAwait(false);
                }

                _governanceService?.ClearReadOnlyWorkspaceBaseline(parentRoScopeKey);
                _resourceLockManager.ReleaseByExecution(run.RunId, parentExec.ExecutionId);
                if (firstError is OperationCanceledException && cancellationToken.IsCancellationRequested)
                {
                    throw firstError;
                }

                _logger.LogError(firstError, "并发派发工作流 parallel 步骤 '{StepId}'（工单 #{TaskId}）部分分支失败", parallelStep.Id, taskId);
                if (markFailedOnError)
                {
                    MarkRunAndTaskFailedInTransaction(taskId, run.RunId, parentExec.ExecutionId, $"并发派发工作流步骤 '{parallelStep.Id}' 失败：{firstError.Message}");
                }
                throw firstError;
            }

            // 8) 单事务原子登记 task.SessionIds / SessionRecords、并行分支执行记录与角色槽位（仅提交成功才递增 TurnCount）
            DateTimeOffset boundAt = DateTimeOffset.UtcNow;
            (bool updatedAfterLaunch, WorkflowRunRecord currentRunAfterLaunch) = _boardService.ExecuteWorkflowTaskTransaction(repo =>
            {
                WorkflowRunRecord? latestRun = _workflowRepository.GetRun(run.RunId);
                WorkflowStepExecutionRecord? latestParent = _workflowRepository.GetStepExecution(parentExec.ExecutionId);
                TaskItem? latestTask = repo.GetTask(task.Id);
                if (latestRun is null
                    || latestRun.IsTerminal
                    || latestParent is null
                    || IsStepExecutionTerminal(latestParent)
                    || !string.Equals(latestRun.CurrentExecutionId, parentExec.ExecutionId, StringComparison.Ordinal)
                    || latestTask is null
                    || TaskStateMachine.IsTerminal(latestTask.Status)
                    || (latestTask.Status == Enum_TaskStatus.Waiting && latestTask.WaitKind == Enum_WaitKind.UserPaused))
                {
                    return (false, latestRun ?? run);
                }

                List<(string SessionId, string SessionTitle, string AdapterName, string Model, string StepId)> branchSessions = [];
                foreach (ParallelBranchDispatchOutcome item in outcomes)
                {
                    string sid = item.SessionId!;
                    string title = item.SessionTitle ?? item.Plan.LaunchRequest.SessionTitle;
                    branchSessions.Add((
                        sid,
                        title,
                        item.Plan.TargetAdapterName,
                        item.Plan.EffectiveModel,
                        item.Plan.BranchDef.CompiledBranchId));

                    WorkflowStepExecutionRecord? bExec = _workflowRepository.GetStepExecution(item.Plan.ActiveBranch.ExecutionId);
                    if (bExec is not null && !IsStepExecutionTerminal(bExec))
                    {
                        bExec.SessionId = sid;
                        bExec.AdapterName = item.Plan.TargetAdapterName;
                        bExec.Model = item.Plan.EffectiveModel;
                        bExec.Status = WorkflowStepExecutionStatus.Running;
                        _workflowRepository.UpdateStepExecution(bExec);
                    }

                    WorkflowActiveParallelBranch? latestActiveBranch = latestRun.ActiveParallelBranches
                        .FirstOrDefault(b => string.Equals(b.ExecutionId, item.Plan.ActiveBranch.ExecutionId, StringComparison.Ordinal));
                    if (latestActiveBranch is not null && !latestActiveBranch.IsTerminal)
                    {
                        latestActiveBranch.SessionId = sid;
                        latestActiveBranch.AdapterName = item.Plan.TargetAdapterName;
                        latestActiveBranch.Model = item.Plan.EffectiveModel;
                        latestActiveBranch.Status = WorkflowStepExecutionStatus.Running;
                    }

                    string? slotKey = item.Plan.SlotResolution.ResolvedSlotKey;
                    if (!string.IsNullOrWhiteSpace(slotKey))
                    {
                        if (item.WasReusedFromSlot)
                        {
                            if (latestRun.SessionSlots.TryGetValue(slotKey, out WorkflowSessionSlot? existingSlot))
                            {
                                existingSlot.TurnCount++;
                                existingSlot.LastUsedAtUtc = boundAt;
                                existingSlot.StablePrefixSha256 = item.Plan.SlotResolution.StablePrefixSha256;
                            }
                            else if (item.Plan.SlotResolution.ReusableSlot is { } priorSlot)
                            {
                                latestRun.SessionSlots[slotKey] = new WorkflowSessionSlot
                                {
                                    SlotKey = slotKey,
                                    SessionId = sid,
                                    AdapterName = item.Plan.TargetAdapterName,
                                    WorkingDir = effectiveWorkingDir,
                                    WorkspaceMode = item.Plan.BranchDef.Workspace,
                                    Model = item.Plan.EffectiveModel,
                                    TurnCount = priorSlot.TurnCount + 1,
                                    StablePrefixSha256 = item.Plan.SlotResolution.StablePrefixSha256,
                                    IsReviewRole = item.Plan.SlotResolution.IsReviewRole,
                                    CreatedAtUtc = priorSlot.CreatedAtUtc,
                                    LastUsedAtUtc = boundAt
                                };
                            }

                            int reusedTurn = latestRun.SessionSlots.TryGetValue(slotKey, out WorkflowSessionSlot? refreshedSlot)
                                ? refreshedSlot.TurnCount
                                : (item.Plan.SlotResolution.ReusableSlot?.TurnCount ?? 1) + 1;
                            repo.AppendEvent(
                                task.Id,
                                Enum_EventKind.SystemNotice,
                                $"并行分支 '{item.Plan.BranchDef.CompiledBranchId}' 已增量复用角色槽位 '{slotKey}' 会话 {sid}（第 {reusedTurn}/{item.Plan.SlotResolution.EffectiveMaxTurns} 轮，Adapter={item.Plan.TargetAdapterName}）。",
                                $"StepId={item.Plan.BranchDef.CompiledBranchId}; SlotKey={slotKey}; SessionId={sid}");
                        }
                        else if (item.Plan.BranchDef.Session == WorkflowSessionMode.Reuse
                            || !string.IsNullOrWhiteSpace(item.Plan.BranchDef.SessionKey))
                        {
                            string writeSlotKey = slotKey;
                            bool usedBranchCompanion = item.Plan.SlotResolution.UsedReadOnlyCompanionSlot;
                            if (item.Plan.BranchDef.Workspace == WorkflowWorkspaceMode.ReadOnly
                                && !writeSlotKey.EndsWith(ReadOnlyCompanionSlotSuffix, StringComparison.Ordinal)
                                && latestRun.SessionSlots.TryGetValue(writeSlotKey, out WorkflowSessionSlot? existingAtWrite)
                                && existingAtWrite.WorkspaceMode != WorkflowWorkspaceMode.ReadOnly)
                            {
                                writeSlotKey += ReadOnlyCompanionSlotSuffix;
                                usedBranchCompanion = true;
                            }

                            latestRun.SessionSlots[writeSlotKey] = new WorkflowSessionSlot
                            {
                                SlotKey = writeSlotKey,
                                SessionId = sid,
                                AdapterName = item.Plan.TargetAdapterName,
                                WorkingDir = effectiveWorkingDir,
                                WorkspaceMode = item.Plan.BranchDef.Workspace,
                                Model = item.Plan.EffectiveModel,
                                TurnCount = 1,
                                StablePrefixSha256 = item.Plan.SlotResolution.StablePrefixSha256,
                                IsReviewRole = item.Plan.SlotResolution.IsReviewRole,
                                SubflowDomainId = item.Plan.BranchDef.SubflowDomainId,
                                CreatedAtUtc = boundAt,
                                LastUsedAtUtc = boundAt
                            };

                            string? branchMissReason = item.Plan.SlotResolution.ReusableSlot is not null
                                ? "send_prompt_failed"
                                : item.Plan.SlotResolution.RejectionReason;
                            if (ShouldRecordSlotMissDiagnosticEvent(branchMissReason))
                            {
                                repo.AppendEvent(
                                    task.Id,
                                    Enum_EventKind.SystemNotice,
                                    $"并行分支 '{item.Plan.BranchDef.CompiledBranchId}' 未复用角色槽位 '{writeSlotKey}'（原因：{branchMissReason}），已冷启新会话 {sid}。",
                                    $"StepId={item.Plan.BranchDef.CompiledBranchId}; SlotKey={writeSlotKey}; RejectionReason={branchMissReason}; SessionId={sid}");
                            }
                            else if (usedBranchCompanion)
                            {
                                repo.AppendEvent(
                                    task.Id,
                                    Enum_EventKind.SystemNotice,
                                    $"并行分支 '{item.Plan.BranchDef.CompiledBranchId}'（只读）主槽位已被可写会话占用，已自动隔离至只读伴生槽 '{writeSlotKey}'（会话 {sid}）。",
                                    $"StepId={item.Plan.BranchDef.CompiledBranchId}; SlotKey={writeSlotKey}; CompanionSlot=true; SessionId={sid}");
                            }
                        }
                    }
                }

                TaskBoardService.RegisterParallelSessionsInTransaction(
                    repo,
                    latestTask,
                    branchSessions,
                    hasActiveIsolatedWorkspace ? task.BranchName : null,
                    hasActiveIsolatedWorkspace ? task.WorktreePath : null,
                    boundAt);

                latestParent.Status = WorkflowStepExecutionStatus.Running;
                _workflowRepository.UpdateStepExecution(latestParent);

                if (string.IsNullOrWhiteSpace(latestRun.SessionId))
                {
                    latestRun.SessionId = branchSessions[0].SessionId;
                }
                latestRun.UpdatedAtUtc = boundAt;
                _workflowRepository.UpdateRun(latestRun);
                return (true, latestRun);
            }, r => r.Item1 ? $"workflow_step_dispatched:{taskId}" : null);

            if (updatedAfterLaunch)
            {
                foreach (ParallelBranchDispatchOutcome item in outcomes)
                {
                    _sessionWorkingDirs[item.SessionId!] = effectiveWorkingDir;
                }
                if (shouldSaveParallelReviewCheckpointAfterCommit)
                {
                    await TrySaveReviewCheckpointSafeAsync(
                        task,
                        currentRunAfterLaunch,
                        parallelReviewScopeKey,
                        parentExec.GlobalAttempt,
                        cancellationToken).ConfigureAwait(false);
                }
                StateProbe.UpdateFromRun(taskId, currentRunAfterLaunch, graph);
            }
            else
            {
                _governanceService?.ClearReadOnlyWorkspaceBaseline(parentRoScopeKey);
                _resourceLockManager.ReleaseByExecution(run.RunId, parentExec.ExecutionId);
                foreach (ParallelBranchDispatchOutcome item in outcomes.Where(o => !string.IsNullOrWhiteSpace(o.SessionId) && !o.WasReusedFromSlot))
                {
                    await TryCancelSessionWithAdapterSafeAsync(taskId, item.Plan.TargetAdapterName, item.SessionId!, CancellationToken.None)
                        .ConfigureAwait(false);
                }
            }

            return BuildOperationSuccess(currentRunAfterLaunch, graph, taskId);
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            _governanceService?.ClearReadOnlyWorkspaceBaseline(parentRoScopeKey);
            _resourceLockManager.ReleaseByExecution(run.RunId, parentExec.ExecutionId);
            throw;
        }
        catch (Exception ex)
        {
            _governanceService?.ClearReadOnlyWorkspaceBaseline(parentRoScopeKey);
            _resourceLockManager.ReleaseByExecution(run.RunId, parentExec.ExecutionId);
            if (markFailedOnError)
            {
                MarkRunAndTaskFailedInTransaction(taskId, run.RunId, parentExec.ExecutionId, $"并发派发工作流步骤 '{parallelStep.Id}' 失败：{ex.Message}");
            }
            throw;
        }
    }

    private async Task<(bool Resumed, bool InPlace, string? SessionId, string? Note)> ResumeUserPausedParallelStepAsync(
        TaskItem restoredTask,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord parentExec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep parallelStep,
        string reason,
        string? checkpointSummary,
        CancellationToken cancellationToken)
    {
        string? resourceLockKey = WorkflowPromptComposer.RenderResourceLock(run, graph, parallelStep);
        bool acquiredLock = false;
        if (!string.IsNullOrWhiteSpace(resourceLockKey))
        {
            if (!_resourceLockManager.TryAcquire(
                resourceLockKey,
                _boardService.Config.RepositoryId,
                restoredTask.Id,
                run.RunId,
                parentExec.ExecutionId,
                out WorkflowResourceLockOwner? holder))
            {
                throw new InvalidOperationException(
                    $"并行工作流步骤 '{parallelStep.Id}' 所需宿主资源锁 '{resourceLockKey}' 正被仓库 {holder?.RepoId ?? "-"} 工单 #{holder?.TaskId ?? 0} 占用。");
            }
            acquiredLock = true;
        }

        string parentRoScopeKey = $"wf:{run.RunId}:{parentExec.ExecutionId}";
        try
        {
            bool hasActiveIsolatedWorkspace = !string.IsNullOrWhiteSpace(restoredTask.WorktreePath)
                && await _vcsProvider.HasActiveWorkspaceAsync(restoredTask, cancellationToken).ConfigureAwait(false);
            string effectiveWorkingDir = hasActiveIsolatedWorkspace ? restoredTask.WorktreePath! : _boardService.Config.RepositoryRoot;

            // 恢复时重新登记单父只读基线
            _governanceService?.RecordReadOnlyWorkspaceBaseline(
                restoredTask.Id,
                parentRoScopeKey,
                effectiveWorkingDir,
                _vcsProvider.Capabilities.VcsKind,
                _vcsProvider.Capabilities.UsesInPlaceWorkspace ? Enum_WorkspaceIsolationMode.InPlaceBackup : Enum_WorkspaceIsolationMode.Isolated);

            int inPlaceCount = 0;
            HashSet<string> branchesNeedingFresh = new(StringComparer.Ordinal);
            string? primarySessionId = null;

            foreach (WorkflowActiveParallelBranch ab in run.ActiveParallelBranches.Where(b => !b.IsTerminal))
            {
                CompiledWorkflowParallelBranch? branchDef = parallelStep.ParallelBranches.FirstOrDefault(
                    b => string.Equals(b.CompiledBranchId, ab.CompiledBranchId, StringComparison.Ordinal));
                if (branchDef is null)
                {
                    continue;
                }

                CompiledWorkflowStep synthetic = branchDef.ToSyntheticAgentStep(parallelStep.Next);
                (string? renderedAdapter, string? renderedModel) =
                    WorkflowPromptComposer.RenderStepRouting(run, graph, synthetic);
                (string targetAdapterName, _, _) =
                    ResolveStepAdapterAndModel(restoredTask, renderedAdapter, renderedModel);

                IHarnessAdapter adapter = _adapterRegistry.Resolve(targetAdapterName);
                if (!adapter.IsAvailable)
                {
                    throw new InvalidOperationException($"并行分支 '{branchDef.BranchId}' 目标适配器 {adapter.Name} 当前不可用。");
                }

                bool resumedThisBranchInPlace = false;
                if (!string.IsNullOrWhiteSpace(ab.SessionId)
                    && adapter.Capabilities.SupportsSessionResume
                    && string.Equals(ab.AdapterName ?? targetAdapterName, targetAdapterName, StringComparison.OrdinalIgnoreCase))
                {
                    if (adapter is CliHarnessAdapter cliAdapter)
                    {
                        cliAdapter.RememberSessionWorkingDirectory(ab.SessionId, effectiveWorkingDir);
                    }

                    string advanceFooter = _promptBuilder.BuildStepAdvanceInstruction(run, synthetic, adapter.Capabilities.PromptProfile, ab.StepToken);
                    string resumeBody = TaskResumeAndSteeringService.BuildWorkflowInPlaceResumePrompt(
                        branchDef.CompiledBranchId,
                        reason,
                        isReadOnly: true);
                    string inPlacePrompt = $"{resumeBody}\n\n{advanceFooter}";

                    try
                    {
                        if (await adapter.SendPromptToSessionAsync(ab.SessionId, inPlacePrompt, cancellationToken).ConfigureAwait(false))
                        {
                            resumedThisBranchInPlace = true;
                            inPlaceCount++;
                            primarySessionId ??= ab.SessionId;
                        }
                    }
                    catch (Exception ex) when (ex is not OperationCanceledException)
                    {
                        _logger.LogWarning(ex, "并行分支 '{BranchId}' 原地续跑失败，将降级新会话恢复", branchDef.CompiledBranchId);
                    }
                }

                if (!resumedThisBranchInPlace)
                {
                    branchesNeedingFresh.Add(ab.ExecutionId);
                }
            }

            if (branchesNeedingFresh.Count > 0)
            {
                await DispatchParallelStepAsync(
                    restoredTask.Id,
                    run,
                    parentExec,
                    graph,
                    parallelStep,
                    cancellationToken,
                    onlyBranchExecIds: branchesNeedingFresh,
                    forceFreshSession: true,
                    resumeContextFooter: checkpointSummary,
                    markFailedOnError: false).ConfigureAwait(false);
                TaskItem? refreshed = _boardService.GetTaskDetail(restoredTask.Id)?.Task;
                primarySessionId ??= refreshed?.SessionId;
            }
            else
            {
                StateProbe.UpdateFromRun(restoredTask.Id, run, graph);
            }

            bool allInPlace = branchesNeedingFresh.Count == 0 && inPlaceCount > 0;
            string note = allInPlace
                ? $"并行步骤 '{parallelStep.Id}' 全部 {inPlaceCount} 个活跃分支已原地续跑"
                : $"并行步骤 '{parallelStep.Id}' 已恢复（原地续跑={inPlaceCount}，新会话续跑={branchesNeedingFresh.Count}）";
            return (true, allInPlace, primarySessionId, note);
        }
        catch
        {
            _governanceService?.ClearReadOnlyWorkspaceBaseline(parentRoScopeKey);
            if (acquiredLock)
            {
                _resourceLockManager.ReleaseByExecution(run.RunId, parentExec.ExecutionId);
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
        ComposedWorkflowStepPrompt composed = _promptBuilder.ComposeStepPrompt(run, graph, step, taskSnapshot);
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

        TaskItem? waitingTaskSnap = _boardService.GetTask(taskId) ?? taskSnapshot;
        RaiseOrchestratorEscalation(new ParentEscalationEvent
        {
            ParentTaskId = waitingTaskSnap?.ParentTaskId ?? 0,
            ChildTaskId = taskId,
            ChildTaskTitle = waitingTaskSnap?.Title ?? string.Empty,
            EscalationKind = "CHILD_WAITING_APPROVAL",
            Summary = $"工作流步骤 '{step.Id}' 等待审批（mode={step.ApprovalMode}）：{composed.StepTitle}",
            StepId = step.Id,
            RunId = run.RunId,
            ArtifactPath = composed.RenderedArtifactPaths.FirstOrDefault(),
            ApprovalMode = step.ApprovalMode.ToString(),
            EventGroup = "waiting_approval",
            CorrelationId = $"{run.RunId}:{exec.ExecutionId}"
        });

        return BuildOperationSuccess(run, graph, taskId, composed);
    }

    /// <summary>
    /// 查询当前工单活跃工作流中正在执行的 deliver 步骤的目标分支覆盖（deliver.targetBranch），供合并队列使用。
    /// </summary>
    public string? ResolveActiveDeliverTargetBranch(long taskId)
    {
        return _publishDeliverExecutor.ResolveActiveDeliverTargetBranch(taskId);
    }

    private bool SkipConditionalStepUnderGate(
        long taskId,
        string runId,
        string executionId,
        CompiledWorkflowStep step,
        RunGateToken gate)
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        string reason = $"条件 when ({step.When}) 评估为 false，已自动无副作用跳过步骤 '{step.Id}'。";
        (bool skipped, WorkflowRunRecord? updatedRun, CompiledWorkflowGraph? latestGraph) = _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            WorkflowRunRecord? currentRun = _workflowRepository.GetRun(runId);
            if (currentRun is null || currentRun.IsTerminal || !string.Equals(currentRun.CurrentExecutionId, executionId, StringComparison.Ordinal))
            {
                return (false, currentRun, (CompiledWorkflowGraph?)null);
            }

            int expectedGraphVersion = currentRun.GraphVersion;
            string? expectedExecId = currentRun.CurrentExecutionId;
            CompiledWorkflowGraph txGraph = WorkflowRuntimeEngine.DeserializeCompiledGraph(currentRun);

            WorkflowStepExecutionRecord? currentExec = _workflowRepository.GetStepExecution(executionId);
            if (currentExec is null)
            {
                return (false, currentRun, txGraph);
            }

            WorkflowAdvanceResult adv = _engine.SkipCurrentStep(currentRun, currentExec, txGraph, reason, now);
            if (!adv.Succeeded)
            {
                return (false, currentRun, txGraph);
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

            if (!_workflowRepository.TryUpdateRunWithCas(currentRun, expectedGraphVersion, expectedExecId))
            {
                return (false, currentRun, txGraph);
            }
            repo.AppendEvent(
                taskId,
                Enum_EventKind.SystemNotice,
                $"工作流步骤 '{step.Id}' 已按 when 条件自动跳过 -> {(currentRun.CurrentStepId ?? currentRun.Status.ToString())}。",
                reason);
            SyncTaskAfterRunTransitionInTransaction(repo, taskId, currentRun, adv.CompletedExecution, now);
            return (true, currentRun, txGraph);
        }, $"workflow_step_skipped:{taskId}");

        if (skipped && updatedRun is not null)
        {
            _resourceLockManager.ReleaseByExecution(runId, executionId);
            if (updatedRun.IsTerminal)
            {
                _resourceLockManager.ReleaseAllForRun(runId);
                StateProbe.ClearTask(taskId);
                ClearRunUsageWatermarks(runId);
                _promptBuilder.TryIndexTerminalWorkflowRunQuietly(updatedRun);
            }
            else if (latestGraph is not null)
            {
                StateProbe.UpdateFromRun(taskId, updatedRun, latestGraph);
            }
            WaitHub.NotifyExecutionChanged(runId, executionId, taskId);
        }

        return skipped && updatedRun is not null && !updatedRun.IsTerminal;
    }

    private async Task<bool> AdvanceServerStepUnderGateAsync(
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
        IReadOnlyDictionary<string, string>? fields = null)
    {
        string? afterCheckpointId = null;
        if (succeeded)
        {
            WorkflowRunRecord? preRun = _workflowRepository.GetRun(runId);
            WorkflowStepExecutionRecord? preExec = _workflowRepository.GetStepExecution(executionId);
            CompiledWorkflowGraph preGraph = preRun is not null
                ? WorkflowRuntimeEngine.DeserializeCompiledGraph(preRun)
                : graph;
            CompiledWorkflowStep? preStep = preRun is not null && !string.IsNullOrWhiteSpace(preRun.CurrentStepId)
                ? preGraph.FindStep(preRun.CurrentStepId)
                : null;
            if (preRun is not null
                && preStep is not null
                && preStep.Checkpoint is WorkflowCheckpointMode.After or WorkflowCheckpointMode.Both
                && string.IsNullOrWhiteSpace(preExec?.AfterCheckpointId))
            {
                TaskItem? preTask = _boardService.GetTaskDetail(taskId)?.Task;
                if (preTask is not null)
                {
                    afterCheckpointId = await _promptBuilder.TrySaveAfterCheckpointAsync(preTask, preRun, preGraph, preStep, CancellationToken.None)
                        .ConfigureAwait(false);
                }
            }
        }

        DateTimeOffset now = DateTimeOffset.UtcNow;
        (bool advanced, WorkflowRunRecord? updatedRun, CompiledWorkflowGraph? latestGraph) = _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            WorkflowRunRecord? run = _workflowRepository.GetRun(runId);
            if (run is null || run.IsTerminal || !string.Equals(run.CurrentStepToken, stepToken, StringComparison.Ordinal))
            {
                return (false, run, (CompiledWorkflowGraph?)null);
            }

            int expectedGraphVersion = run.GraphVersion;
            string? expectedExecId = run.CurrentExecutionId;
            CompiledWorkflowGraph txGraph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);

            WorkflowStepExecutionRecord? exec = _workflowRepository.GetStepExecution(executionId);
            if (exec is null)
            {
                return (false, run, txGraph);
            }

            WorkflowAdvanceResult adv = _engine.Advance(run, exec, txGraph, new WorkflowAdvanceRequest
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
                AfterCheckpointId = afterCheckpointId,
                NowUtc = now
            });

            if (!adv.Succeeded)
            {
                return (false, run, txGraph);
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
                return (false, run, txGraph);
            }
            SyncTaskAfterRunTransitionInTransaction(repo, taskId, run, adv.CompletedExecution, now);
            return (true, run, txGraph);
        }, $"workflow_step_advanced:{taskId}");

        if (advanced && updatedRun is not null)
        {
            _resourceLockManager.ReleaseByExecution(runId, executionId);
            StateProbe.UpdateFromRun(taskId, updatedRun, latestGraph ?? graph);
            if (updatedRun.IsTerminal)
            {
                _resourceLockManager.ReleaseAllForRun(runId);
                ClearRunUsageWatermarks(runId);
                _promptBuilder.TryIndexTerminalWorkflowRunQuietly(updatedRun);
                RaiseTerminalFailureEscalationIfNeeded(taskId, updatedRun, updatedRun.CurrentStepId, executionId, artifactPath);
            }
            WaitHub.NotifyExecutionChanged(runId, executionId, taskId);
        }

        return advanced && updatedRun is not null && !updatedRun.IsTerminal;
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

    private bool TryAcquireStepResourceLockOrBounce(
        long taskId,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step)
    {
        string? lockKey = WorkflowPromptComposer.RenderResourceLock(run, graph, step);
        if (string.IsNullOrWhiteSpace(lockKey))
        {
            return true;
        }

        if (_resourceLockManager.TryAcquire(
            lockKey,
            _boardService.Config.RepositoryId,
            taskId,
            run.RunId,
            exec.ExecutionId,
            out WorkflowResourceLockOwner? holder))
        {
            return true;
        }

        BounceTaskToQueuedForResourceLockContention(taskId, run, graph, step, lockKey, holder);
        return false;
    }

    private void BounceTaskToQueuedForResourceLockContention(
        long taskId,
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        string resourceLockKey,
        WorkflowResourceLockOwner? holder)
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

            task.Status = TaskBoardService.AreTaskPrerequisitesSatisfied(task, allTasks, taskById)
                ? Enum_TaskStatus.Queued
                : Enum_TaskStatus.Blocked;
            ClearTaskWaitingFields(task);
            task.UpdatedAtUtc = now;

            string holderDesc = holder is not null
                ? $"仓库 {holder.RepoId} 工单 #{holder.TaskId}（Run={holder.RunId}）"
                : "其他工作流";
            repo.UpdateTask(task);
            repo.RecordStageTransition(task.Id, task.Status, now, $"宿主资源锁 '{resourceLockKey}' 被占用，退回排队释槽");
            repo.AppendEvent(
                task.Id,
                Enum_EventKind.StatusChanged,
                $"工作流步骤 '{step.Id}' 需要宿主资源锁 '{resourceLockKey}'，当前正被 {holderDesc} 占用，已退回 {task.Status} 释放执行槽，待释锁后将自动唤醒续跑。");
        }, $"task_requeued_resource_lock_wait:{taskId}");

        StateProbe.UpdateFromRun(taskId, run, graph);
        WaitHub.NotifyTaskChanged(taskId);
    }

    private async Task TryPrepareCandidateBeforeWorkflowGateAsync(
        TaskItem task,
        string gateReason,
        CancellationToken cancellationToken)
    {
        if (!_boardService.Config.AutoStageInScopeChangesOnVerifyOrSubmit
            || !_vcsProvider.Capabilities.SupportsAutoStageCommit)
        {
            return;
        }

        if (!await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false))
        {
            return;
        }

        IReadOnlyList<string> approvedExcludedExemptions =
            _governanceService?.GetApprovedExcludedScopeExemptions(task.Id) ?? [];
        string commitSummary = $"chore(task-#{task.Id}): auto-commit before workflow {gateReason}";
        VcsPrepareCandidateResult prepResult = approvedExcludedExemptions.Count > 0
            ? await _vcsProvider.PrepareCandidateAsync(
                task,
                commitSummary,
                task.AllowedScopes,
                task.ExcludedScopes,
                approvedExcludedExemptions,
                cancellationToken).ConfigureAwait(false)
            : await _vcsProvider.PrepareCandidateAsync(
                task,
                commitSummary,
                task.AllowedScopes,
                task.ExcludedScopes,
                cancellationToken).ConfigureAwait(false);
        if (prepResult.AutoCommitted && !string.IsNullOrWhiteSpace(prepResult.Notice))
        {
            _boardService.AppendTaskNotice(task.Id, prepResult.Notice);
        }
    }

    private void MarkRunAndTaskFailedInTransaction(long taskId, string runId, string executionId, string error)
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        List<string> failedBranchExecIds = [];
        _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            WorkflowRunRecord? run = _workflowRepository.GetRun(runId);
            WorkflowStepExecutionRecord? exec = _workflowRepository.GetStepExecution(executionId);
            if (run is not null && !run.IsTerminal)
            {
                foreach (WorkflowActiveParallelBranch ab in run.ActiveParallelBranches)
                {
                    if (!ab.IsTerminal)
                    {
                        WorkflowStepExecutionRecord? bExec = _workflowRepository.GetStepExecution(ab.ExecutionId);
                        if (bExec is not null && !bExec.EndedAtUtc.HasValue)
                        {
                            bExec.Status = WorkflowStepExecutionStatus.Failed;
                            bExec.Error = error;
                            bExec.EndedAtUtc = now;
                            _workflowRepository.UpdateStepExecution(bExec);
                            failedBranchExecIds.Add(bExec.ExecutionId);
                        }
                    }
                }

                run.ActiveParallelBranches.Clear();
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

        _resourceLockManager.ReleaseAllForRun(runId);
        _resourceLockManager.ReleaseAllForTask(_boardService.Config.RepositoryId, taskId);
        _governanceService?.ClearReadOnlyWorkspaceBaseline($"wf:{runId}:{executionId}");
        StateProbe.ClearTask(taskId);
        ClearRunUsageWatermarks(runId);
        WorkflowRunRecord? failedRunSnapshot = _workflowRepository.GetRun(runId);
        if (failedRunSnapshot is not null && failedRunSnapshot.IsTerminal)
        {
            _promptBuilder.TryIndexTerminalWorkflowRunQuietly(failedRunSnapshot);
        }
        WaitHub.NotifyExecutionChanged(runId, executionId, taskId);
        foreach (string bExecId in failedBranchExecIds)
        {
            WaitHub.NotifyExecutionChanged(runId, bExecId, taskId);
        }

        if (failedRunSnapshot is not null)
        {
            RaiseTerminalFailureEscalationIfNeeded(taskId, failedRunSnapshot, failedRunSnapshot.CurrentStepId, executionId);
        }
    }

    private Task<TaskItem> ResumeFailedWorkflowStepAsync(
        long taskId,
        CancellationToken cancellationToken,
        string? eventMessageOverride = null,
        string? eventDetail = null,
        long? expectedRevision = null,
        string? revisionOperationName = null)
    {
        TaskItem? snapshot = _boardService.GetTaskDetail(taskId)?.Task;
        string? runId = !string.IsNullOrWhiteSpace(snapshot?.WorkflowRunId)
            ? snapshot.WorkflowRunId.Trim()
            : _workflowRepository.GetLatestRunByTaskId(taskId)?.RunId;

        if (!string.IsNullOrWhiteSpace(runId))
        {
            return ExecuteUnderAdvanceGateAsync(
                runId,
                (gate, ct) => ResumeFailedWorkflowStepUnderGateAsync(
                    taskId,
                    runId,
                    gate,
                    ct,
                    eventMessageOverride,
                    eventDetail,
                    expectedRevision,
                    revisionOperationName),
                cancellationToken,
                linkRunCancellation: false);
        }

        return ResumeFailedWorkflowStepCoreAsync(
            taskId,
            cancellationToken,
            eventMessageOverride,
            eventDetail,
            expectedRevision,
            revisionOperationName);
    }

    private async Task<TaskItem> ResumeFailedWorkflowStepUnderGateAsync(
        long taskId,
        string runId,
        RunGateToken gate,
        CancellationToken cancellationToken,
        string? eventMessageOverride,
        string? eventDetail,
        long? expectedRevision,
        string? revisionOperationName)
    {
        TaskItem updated = await ResumeFailedWorkflowStepCoreAsync(
            taskId,
            cancellationToken,
            eventMessageOverride,
            eventDetail,
            expectedRevision,
            revisionOperationName).ConfigureAwait(false);
        // 终态复活提交成功后清理旧代次取消源，避免上一轮取消令牌污染恢复后的新步骤执行，同时确保被拒绝的请求零副作用。
        RetireRunCancellationToken(runId);
        return updated;
    }

    private Task<TaskItem> ResumeFailedWorkflowStepCoreAsync(
        long taskId,
        CancellationToken cancellationToken,
        string? eventMessageOverride = null,
        string? eventDetail = null,
        long? expectedRevision = null,
        string? revisionOperationName = null)
    {
        cancellationToken.ThrowIfCancellationRequested();
        DateTimeOffset now = DateTimeOffset.UtcNow;

        (TaskItem updated, WorkflowRunRecord? resumedRun, CompiledWorkflowGraph? graph) =
            _boardService.ExecuteWorkflowTaskTransaction(repo =>
            {
                if (expectedRevision.HasValue)
                {
                    repo.EnsureTaskRevision(taskId, expectedRevision.Value, revisionOperationName ?? "retry_task");
                }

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
                    string unstartedMsg = !string.IsNullOrWhiteSpace(eventMessageOverride)
                        ? eventMessageOverride.Trim()
                        : $"工作流工单已重新激活，进入状态：{task.Status}";
                    repo.AppendEvent(task.Id, Enum_EventKind.Retried, unstartedMsg, eventDetail);
                    if (task.ParentTaskId.HasValue)
                    {
                        _boardService.ReconcileParentPrerequisiteStatesInTransaction(
                            [task.ParentTaskId.Value],
                            allTasks,
                            taskById,
                            now,
                            triggerChildTaskId: task.Id,
                            triggerAction: "重新激活工作流工单");
                    }
                    return (task, (WorkflowRunRecord?)null, (CompiledWorkflowGraph?)null);
                }

                CompiledWorkflowGraph compiledGraph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
                bool wasEscalated = run.Status == WorkflowRunStatus.Escalated;
                if (run.Status is WorkflowRunStatus.Failed or WorkflowRunStatus.Escalated)
                {
                    IReadOnlyList<WorkflowStepExecutionRecord> existingExecs = _workflowRepository.GetStepExecutions(run.RunId);
                    int nextSeq = existingExecs.Count > 0 ? existingExecs.Max(e => e.Sequence) + 1 : 1;
                    string? fallbackStepId = existingExecs
                        .OrderByDescending(e => e.Sequence)
                        .Select(e => e.StepId)
                        .FirstOrDefault(id => !string.IsNullOrWhiteSpace(id) && compiledGraph.FindStep(id) is not null);

                    // 清理失败执行记录所对应的故障会话槽，避免 resume_failed_step 再次追发到刚崩溃的会话
                    HashSet<string> failedSessionIds = new(StringComparer.OrdinalIgnoreCase);
                    if (!wasEscalated && !string.IsNullOrWhiteSpace(run.CurrentExecutionId))
                    {
                        WorkflowStepExecutionRecord? failedExec = existingExecs
                            .FirstOrDefault(e => string.Equals(e.ExecutionId, run.CurrentExecutionId, StringComparison.Ordinal));
                        if (!string.IsNullOrWhiteSpace(failedExec?.SessionId))
                        {
                            failedSessionIds.Add(failedExec.SessionId.Trim());
                        }
                    }

                    WorkflowStartResult resumed = _engine.ResumeFailedStep(run, compiledGraph, nextSeq, now, fallbackStepId);
                    if (!resumed.Succeeded || resumed.Run is null || resumed.InitialExecution is null)
                    {
                        throw new InvalidOperationException(
                            $"无法从失败/升级步骤恢复工作流 '{run.RunId}'：{FormatDiagnostics(resumed.Diagnostics)}");
                    }

                    RemoveSessionSlotsBySessionIds(resumed.Run, failedSessionIds);

                    _workflowRepository.InsertStepExecution(resumed.InitialExecution);
                    if (resumed.BranchExecutions is { Count: > 0 })
                    {
                        foreach (WorkflowStepExecutionRecord branchExec in resumed.BranchExecutions)
                        {
                            _workflowRepository.InsertStepExecution(branchExec);
                        }
                    }
                    _workflowRepository.UpdateRun(resumed.Run);
                    run = resumed.Run;

                    if (wasEscalated)
                    {
                        // 升级恢复时保留既有 Worktree、分支与提交，但清理旧的终止会话引用，确保下一修订/恢复步骤拉起干净新会话。
                        task.SessionId = null;
                        task.SessionTitle = null;
                        task.SessionLaunchedReadOnly = false;
                        task.DispatchMode = Enum_SessionDispatchMode.CreateNewSession;
                    }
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
                string resumedMsg = !string.IsNullOrWhiteSpace(eventMessageOverride)
                    ? eventMessageOverride.Trim()
                    : $"已按 resume_failed_step 恢复工作流运行 {run.RunId}（步骤：{run.CurrentStepId}，保留既有循环计数与产物），进入状态：{task.Status}";
                repo.AppendEvent(
                    task.Id,
                    Enum_EventKind.Retried,
                    resumedMsg,
                    eventDetail);
                if (task.ParentTaskId.HasValue)
                {
                    _boardService.ReconcileParentPrerequisiteStatesInTransaction(
                        [task.ParentTaskId.Value],
                        allTasks,
                        taskById,
                        now,
                        triggerChildTaskId: task.Id,
                        triggerAction: "恢复工作流步骤");
                }
                return (task, run, compiledGraph);
            }, $"task_retried:{taskId}");

        if (resumedRun is not null)
        {
            StateProbe.UpdateFromRun(taskId, resumedRun, graph);
            WaitHub.NotifyExecutionChanged(resumedRun.RunId, null, taskId);
        }

        return Task.FromResult(updated);
    }

    private Task<TaskItem> RestartWorkflowTaskAsync(
        long taskId,
        CancellationToken cancellationToken,
        long? expectedRevision = null,
        string? revisionOperationName = null)
    {
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        ValidateRestartWorkflowEligibility(taskId, detail.Task, expectedRevision, revisionOperationName);

        string? existingRunId = !string.IsNullOrWhiteSpace(detail.Task.WorkflowRunId)
            ? detail.Task.WorkflowRunId.Trim()
            : _workflowRepository.GetActiveRunByTaskId(taskId)?.RunId;

        if (!string.IsNullOrWhiteSpace(existingRunId))
        {
            // 先完成 CanRetry 与 expectedRevision 只读快检，确认请求合法后再取消旧代次运行 CTS，
            // 防止非法或过期请求误杀当前活跃步骤；进入门禁与事务后再执行二次原子复核。
            CancelRunExecutionToken(existingRunId);
            return ExecuteUnderAdvanceGateAsync(
                existingRunId,
                (_, ct) => RestartWorkflowTaskCoreAsync(taskId, ct, expectedRevision, revisionOperationName),
                cancellationToken,
                linkRunCancellation: false);
        }

        return RestartWorkflowTaskCoreAsync(taskId, cancellationToken, expectedRevision, revisionOperationName);
    }

    private void ValidateRestartWorkflowEligibility(
        long taskId,
        TaskItem snapshot,
        long? expectedRevision,
        string? revisionOperationName)
    {
        if (!TaskStateMachine.CanRetry(snapshot.Status))
        {
            throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {snapshot.Status}，不能重启工作流。");
        }

        if (expectedRevision.HasValue)
        {
            _boardService.EnsureExpectedRevision(taskId, expectedRevision.Value, revisionOperationName ?? "retry_task");
        }
    }

    private async Task<TaskItem> RestartWorkflowTaskCoreAsync(
        long taskId,
        CancellationToken cancellationToken,
        long? expectedRevision = null,
        string? revisionOperationName = null)
    {
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        TaskItem snapshot = detail.Task;
        ValidateRestartWorkflowEligibility(taskId, snapshot, expectedRevision, revisionOperationName);

        // 先中止旧会话（含全部并行分支会话）并清理残留托管测试，再释放旧隔离工作区（含 InPlaceBackup 锁），避免重启后工作区污染或锁泄漏。
        HashSet<string> cancelledSessionIds = new(StringComparer.OrdinalIgnoreCase);
        if (!string.IsNullOrWhiteSpace(snapshot.SessionId) && snapshot.DispatchMode != Enum_SessionDispatchMode.WakeBoundSession)
        {
            cancelledSessionIds.Add(snapshot.SessionId.Trim());
            await TryCancelSessionSafeAsync(snapshot, snapshot.SessionId, cancellationToken).ConfigureAwait(false);
        }

        foreach ((_, string branchSid, string branchAdapter) in GetActiveParallelBranchSessions(taskId))
        {
            if (cancelledSessionIds.Add(branchSid))
            {
                await TryCancelSessionWithAdapterSafeAsync(taskId, branchAdapter, branchSid, cancellationToken)
                    .ConfigureAwait(false);
            }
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
            if (expectedRevision.HasValue)
            {
                repo.EnsureTaskRevision(taskId, expectedRevision.Value, revisionOperationName ?? "retry_task");
            }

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
                foreach (WorkflowActiveParallelBranch ab in oldRun.ActiveParallelBranches)
                {
                    if (!ab.IsTerminal)
                    {
                        WorkflowStepExecutionRecord? bExec = _workflowRepository.GetStepExecution(ab.ExecutionId);
                        if (bExec is not null && !bExec.EndedAtUtc.HasValue)
                        {
                            bExec.Status = WorkflowStepExecutionStatus.Cancelled;
                            bExec.Error = "用户选择 restart_workflow 重启工作流。";
                            bExec.EndedAtUtc = now;
                            _workflowRepository.UpdateStepExecution(bExec);
                        }
                    }
                }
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
            task.SessionLaunchedReadOnly = false;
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
            if (task.ParentTaskId.HasValue)
            {
                _boardService.ReconcileParentPrerequisiteStatesInTransaction(
                    [task.ParentTaskId.Value],
                    allTasks,
                    taskById,
                    now,
                    triggerChildTaskId: task.Id,
                    triggerAction: "重启工作流");
            }
            return (task, oldRun?.RunId);
        }, $"task_retried:{taskId}");

        _resourceLockManager.ReleaseAllForTask(_boardService.Config.RepositoryId, taskId);
        StateProbe.ClearTask(taskId);
        if (!string.IsNullOrWhiteSpace(oldRunId))
        {
            _resourceLockManager.ReleaseAllForRun(oldRunId);
            ClearRunUsageWatermarks(oldRunId);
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
            _governanceService?.ClosePendingScopeRevisionsOnTerminalUnderTransaction(task.Id, "工作流执行完成（Done）");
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

    private Task<AdapterLaunchResult> LaunchWithTimeoutAsync(
        IHarnessAdapter adapter,
        AdapterLaunchRequest launchRequest,
        CancellationToken cancellationToken)
    {
        return TransientHarnessFailureClassifier.LaunchWithRetryAsync(
            adapter,
            launchRequest,
            _boardService.Config.DispatchLaunchTimeoutSeconds,
            _boardService.Config.ResolveTransientDispatchMaxRetries(),
            _boardService.Config.DispatchLaunchRetryBaseDelayMs,
            timeoutMessagePrefix: $"调用 {adapter.Name} 拉起工作流会话超时",
            onRetrying: (retryAttempt, maxRetries, delay, ex) =>
            {
                _logger.LogWarning(
                    ex,
                    "工作流工单 #{TaskId} 通过 {Adapter} 拉起会话遇瞬时异常，将在 {DelayMs}ms 后进行第 {RetryAttempt}/{MaxRetries} 次重试",
                    launchRequest.Task.Id,
                    adapter.Name,
                    (int)delay.TotalMilliseconds,
                    retryAttempt,
                    maxRetries);
                _boardService.AppendTaskNotice(
                    launchRequest.Task.Id,
                    $"工作流通过 {adapter.Name} 拉起会话遇瞬时异常（第 {retryAttempt}/{maxRetries} 次重试，{delay.TotalSeconds:0.#}s 后重试）：{ex.Message}");
            },
            cancellationToken: cancellationToken);
    }

    private static bool IsStepExecutionTerminal(WorkflowStepExecutionRecord exec) =>
        exec.Status is WorkflowStepExecutionStatus.Completed
            or WorkflowStepExecutionStatus.Failed
            or WorkflowStepExecutionStatus.Skipped
            or WorkflowStepExecutionStatus.Cancelled;

    private async Task TryCancelSessionSafeAsync(TaskItem task, string sessionId, CancellationToken cancellationToken)
    {
        string adapterName = TaskBoardService.ResolveCurrentSessionAdapter(task, sessionId);
        await TryCancelSessionWithAdapterSafeAsync(task.Id, adapterName, sessionId, cancellationToken)
            .ConfigureAwait(false);
    }

    private async Task TryCancelSessionWithAdapterSafeAsync(
        long taskId,
        string adapterName,
        string sessionId,
        CancellationToken cancellationToken)
    {
        try
        {
            IHarnessAdapter adapter = _adapterRegistry.Resolve(adapterName);
            if (adapter.IsAvailable)
            {
                await adapter.CancelSessionAsync(sessionId, cancellationToken).ConfigureAwait(false);
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "中止工作流工单 #{TaskId} 旧会话 {SessionId}（{Adapter}）时发生异常", taskId, sessionId, adapterName);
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
        ComposedWorkflowStepPrompt? prompt = promptOverride ?? _promptBuilder.TryComposeCurrentStep(run, graph, task);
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
            _promptBuilder.TryComposeCurrentStep(run, graph, task),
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

    private void ClearRunUsageWatermarks(string runId)
    {
        _usageBackfillService.ClearRunUsageWatermarks(runId);
        RetireAdvanceGate(runId);
    }

    private void RetireAdvanceGate(string runId)
    {
        if (string.IsNullOrWhiteSpace(runId))
        {
            return;
        }

        RetireRunCancellationToken(runId);

        if (_runAdvanceGates.TryRemove(runId, out RefCountedAsyncLock? gate))
        {
            gate.RetireAndDisposeIfUnreferenced();
        }
    }

    public void Dispose()
    {
        try
        {
            _disposeCts.Cancel();
        }
        catch
        {
            // Ignore cancel errors on shutdown
        }
        _disposeCts.Dispose();
        _resourceLockManager.ReleaseAllForRepo(_boardService.Config.RepositoryId);

        foreach (string key in _runCancellationSources.Keys.ToList())
        {
            if (_runCancellationSources.TryRemove(key, out RefCountedRunCts? runCts))
            {
                try
                {
                    runCts.CancelAndRetire();
                }
                catch
                {
                    // Ignore cancel/dispose errors on shutdown
                }
            }
        }

        foreach (string key in _runAdvanceGates.Keys.ToList())
        {
            if (_runAdvanceGates.TryRemove(key, out RefCountedAsyncLock? gate))
            {
                try
                {
                    gate.RetireAndDisposeIfUnreferenced();
                }
                catch
                {
                    // Ignore dispose errors on shutdown
                }
            }
        }
    }

    public static string BuildWaitWorkflowStepCommand(string runId, string executionId, string? repoId = null)
    {
        return ServerHostCommandResolver.FormatWaitCommand(
            "wf-step",
            [runId, executionId],
            repoId: repoId);
    }
}
