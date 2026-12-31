using System.Collections.Concurrent;
using System.Text;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Services;

public sealed class DelegatedWorkflowStartRequest
{
    public required string WorkflowRef { get; init; }
    public string? RepoId { get; init; }
    public string? RepoRoot { get; init; }
    public string? ParentRunId { get; init; }
    public IReadOnlyDictionary<string, string>? Inputs { get; init; }
    public string? AdapterName { get; init; }
    public string? Model { get; init; }
    public string? SessionId { get; init; }
    public string? CreatorSessionId { get; init; }
    public string? CreatorAdapterName { get; init; }
    public string? OrchestratorTokenHash { get; init; }
    public long? MaxTokens { get; init; }
    public decimal? MaxCostUsd { get; init; }
    public bool AllowDirtyInPlace { get; init; }
    public bool CallerDrivenFallback { get; init; } = true;
    public bool ForceCallerDriven { get; init; }
    public TimeSpan? HardTimeout { get; init; }
    public DateTimeOffset? NowUtc { get; init; }
}

public sealed class DelegatedWorkflowAdvanceRequest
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
    public long InputTokensDelta { get; init; }
    public long OutputTokensDelta { get; init; }
    public long CachedTokensDelta { get; init; }
    public decimal EstimatedCostUsdDelta { get; init; }
    public string? UsageSource { get; init; }
    public bool VerifyReadOnlyWorkspace { get; init; } = true;
    public DateTimeOffset? NowUtc { get; init; }
}

public sealed record DelegatedWorkflowOperationResult(
    bool Succeeded,
    WorkflowRunRecord? Run,
    CompiledWorkflowGraph? Graph,
    IReadOnlyList<WorkflowStepExecutionRecord> Executions,
    IReadOnlyList<WorkflowStepExecutionRecord> AutoAdvancedExecutions,
    ComposedWorkflowStepPrompt? CurrentPrompt,
    IReadOnlyList<WorkflowDiagnostic> Diagnostics,
    string? WorkspacePath = null,
    bool DirtyWorkspaceWarning = false,
    string? EffectiveDispatchMode = null,
    string? IsolationGuarantee = null,
    IReadOnlyList<string>? CascadeCancelledRunIds = null);

public sealed record DelegatedWorkflowRunSnapshot(
    WorkflowRunRecord Run,
    CompiledWorkflowGraph Graph,
    IReadOnlyList<WorkflowStepExecutionRecord> Executions,
    ComposedWorkflowStepPrompt? CurrentPrompt,
    string? WorkspacePath,
    bool DirtyWorkspaceWarning,
    IReadOnlyList<WorkflowRunRecord> Descendants);

public sealed record DelegatedUsageBackfillResult(
    bool Recorded,
    bool BudgetExceeded,
    bool RootBudgetExceeded,
    long TreeTotalTokens,
    decimal TreeTotalCostUsd,
    IReadOnlyList<string> CascadeCancelledRunIds);

public sealed record DelegatedStartupRecoveryReport(
    int ScannedActiveRuns,
    int RecoveredOrTerminatedRuns,
    int CascadeCancelledRuns,
    int CleanedRoWorktrees);

public sealed record DelegatedWorkflowSteerResult(
    bool Succeeded,
    string RunId,
    int AmendmentSequence,
    string AmendmentsFilePath,
    bool LiveRequested,
    bool DeliveredLive,
    string DeliveryMode,
    string? DegradedReason = null,
    string? TargetSessionId = null,
    string? TargetAdapterName = null);

public sealed record DelegatedStepLaunchContext(
    WorkflowRunRecord Run,
    WorkflowStepExecutionRecord Execution,
    ComposedWorkflowStepPrompt Prompt,
    string WorkspacePath,
    string ArtifactsDirectory,
    string? AdapterName,
    string? Model,
    bool DirtyWorkspaceWarning);

public interface IDelegatedStepLauncher
{
    Task<AdapterLaunchResult?> LaunchStepAsync(DelegatedStepLaunchContext context, CancellationToken cancellationToken);
}

/// <summary>
/// 无界面多级只读对抗委派（<see cref="WorkflowCarrierKind.Delegated"/> / <c>wfd_*</c>）核心服务：
/// - 持久化至 <c>~/.agentboard/workflow-runs.db</c>，产物隔离于 <c>~/.agentboard/delegations/&lt;wfdId&gt;/artifacts/</c>（200 条 / 30 天 TTL）；
/// - 严格执行 <c>MaxDelegationDepth = 2</c> 与深度分层并发槽（Depth 1 ≤ floor(M/2)，为 Depth 2 硬预留 ≥ ceil(M/2)）杜绝嵌套等待死锁；
/// - 落地全 6-VCS 诚实只读隔离：Worktree/Isolated 与无写忙 InPlaceBackup 走 <see cref="InPlaceReadLeaseRegistry"/> 零拷贝直读 +
///   <see cref="ReadOnlyWorkspaceGuardService"/>（<c>ownerKey = wfd:&lt;runId&gt;</c>）；写忙 Git InPlaceBackup 在未超阈值且非 unborn HEAD 时按
///   <c>RootRunId</c> 共享 detached ro-worktree（终结与重启恢复强制 <c>git worktree remove --force</c> + <c>prune</c>）；超阈值/unborn HEAD 或
///   SVN/Directory 写忙默认返回 409 <c>INPLACE_WORKSPACE_BUSY</c>，支持 <c>--allow-dirty-inplace</c> 诚实降级并记录 <c>dirtyWorkspaceWarning: true</c>；
/// - 子额度切片 <c>childMaxTokens &lt;= remainingRootBudget</c>，异步 Token 回填触发根超支或父终结时原子级联取消全部后代 <c>wfd_*</c>；
/// - <c>caller_driven</c> 降级显式标 <c>caller_driven_degraded</c> / <c>best_effort</c>，绝不豁免 <c>TaskBound</c> Policy。
/// </summary>
public sealed class DelegatedWorkflowService : IDisposable
{
    public const int MaxDelegationDepth = 2;
    public const int DefaultMaxConcurrentDelegations = 6;
    public const int DefaultMaxRetainedTerminalRuns = 200;
    public static readonly TimeSpan DefaultTerminalRunRetention = TimeSpan.FromDays(30);
    public static readonly TimeSpan DefaultHardTimeout = TimeSpan.FromMinutes(60);
    public const string DelegatedRunIdPrefix = "wfd_";

    public const string DispatchModeManaged = "managed";
    public const string DispatchModeCallerDrivenDegraded = "caller_driven_degraded";

    public const string IsolationZeroCopyMain = "zero_copy_main_readonly";
    public const string IsolationInPlaceReadLease = "inplace_read_lease";
    public const string IsolationSharedRoWorktree = "shared_ro_worktree";
    public const string IsolationDirtyInPlaceDegraded = "dirty_inplace_degraded";
    public const string IsolationBestEffort = "best_effort";

    private readonly SqliteWorkflowRunRepository _repository;
    private readonly WorkflowRuntimeEngine _engine = new();
    private readonly DelegatedWorkflowWaitHub _waitHub;
    private readonly IProcessRunner _processRunner;
    private readonly HarnessAdapterRegistry? _adapterRegistry;
    private readonly AdapterPromptProfileResolver? _promptProfileResolver;
    private readonly IDelegatedStepLauncher? _customStepLauncher;
    private readonly Func<string?, BoardRepositoryContext?>? _repoContextResolver;
    private readonly BoardChangeNotifier? _notifier;
    private readonly ILogger<DelegatedWorkflowService>? _logger;
    private readonly Lock _syncRoot = new();
    private readonly RefCountedAsyncLock _roWorktreeGate = new();
    private int _disposed;

    private readonly Dictionary<string, int> _inFlightSlotDepths = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, DelegatedRunRuntimeState> _runtimeStates = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, SharedRoWorktreeEntry> _sharedRoWorktrees = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, ReadOnlyWorkspaceGuardService> _readOnlyGuards = new(StringComparer.OrdinalIgnoreCase);
    private readonly ConcurrentDictionary<string, Lock> _amendmentLocks = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, byte> _terminalNotificationSent = new(StringComparer.Ordinal);

    public const string AmendmentsFileName = "amendments.md";
    private const int MaxInjectedAmendmentsBytes = 4096;

    public DelegatedWorkflowService(
        UserBoardConfigStore userConfigStore,
        DelegatedWorkflowWaitHub waitHub,
        IProcessRunner processRunner,
        BoardRepositoryManager? repositoryManager = null,
        HarnessAdapterRegistry? adapterRegistry = null,
        BoardChangeNotifier? notifier = null,
        ILogger<DelegatedWorkflowService>? logger = null,
        int maxConcurrentDelegations = DefaultMaxConcurrentDelegations,
        int maxRetainedTerminalRuns = DefaultMaxRetainedTerminalRuns,
        TimeSpan? terminalRunRetention = null,
        TimeSpan? defaultHardTimeout = null,
        IDelegatedStepLauncher? customStepLauncher = null)
        : this(
            (userConfigStore ?? throw new ArgumentNullException(nameof(userConfigStore))).UserHomeDirectory,
            waitHub,
            processRunner,
            repoContextResolver: repositoryManager is not null
                ? repoId => !string.IsNullOrWhiteSpace(repoId)
                    ? repositoryManager.TryGetContext(repoId)
                    : repositoryManager.GetActiveContext()
                : null,
            adapterRegistry: adapterRegistry,
            notifier: notifier,
            logger: logger,
            maxConcurrentDelegations: maxConcurrentDelegations,
            maxRetainedTerminalRuns: maxRetainedTerminalRuns,
            terminalRunRetention: terminalRunRetention,
            defaultHardTimeout: defaultHardTimeout,
            customStepLauncher: customStepLauncher)
    {
    }

    public DelegatedWorkflowService(
        string userHomeDirectory,
        DelegatedWorkflowWaitHub waitHub,
        IProcessRunner processRunner,
        Func<string?, BoardRepositoryContext?>? repoContextResolver = null,
        HarnessAdapterRegistry? adapterRegistry = null,
        BoardChangeNotifier? notifier = null,
        ILogger<DelegatedWorkflowService>? logger = null,
        int maxConcurrentDelegations = DefaultMaxConcurrentDelegations,
        int maxRetainedTerminalRuns = DefaultMaxRetainedTerminalRuns,
        TimeSpan? terminalRunRetention = null,
        TimeSpan? defaultHardTimeout = null,
        IDelegatedStepLauncher? customStepLauncher = null)
    {
        if (string.IsNullOrWhiteSpace(userHomeDirectory))
        {
            throw new ArgumentException("用户配置目录不能为空。", nameof(userHomeDirectory));
        }

        UserHomeDirectory = Path.GetFullPath(userHomeDirectory);
        GlobalWorkflowsRoot = Path.Combine(UserHomeDirectory, "workflows");
        DatabasePath = Path.Combine(UserHomeDirectory, "workflow-runs.db");
        DelegationsRootDirectory = Path.Combine(UserHomeDirectory, "delegations");
        MaxConcurrentDelegations = Math.Max(2, maxConcurrentDelegations);
        MaxRetainedTerminalRuns = Math.Max(0, maxRetainedTerminalRuns);
        TerminalRunRetention = terminalRunRetention ?? DefaultTerminalRunRetention;
        HardTimeout = defaultHardTimeout ?? DefaultHardTimeout;

        _waitHub = waitHub ?? throw new ArgumentNullException(nameof(waitHub));
        _processRunner = processRunner ?? throw new ArgumentNullException(nameof(processRunner));
        _repoContextResolver = repoContextResolver;
        _adapterRegistry = adapterRegistry;
        _promptProfileResolver = adapterRegistry is not null
            ? new AdapterPromptProfileResolver(adapterRegistry)
            : null;
        _notifier = notifier;
        _logger = logger;
        _customStepLauncher = customStepLauncher;

        Directory.CreateDirectory(UserHomeDirectory);
        Directory.CreateDirectory(DelegationsRootDirectory);

        _repository = new SqliteWorkflowRunRepository(DatabasePath);
        _repository.Initialize();
    }

    public string UserHomeDirectory { get; }
    public string GlobalWorkflowsRoot { get; }
    public string GlobalSkillsRoot => Path.Combine(UserHomeDirectory, "skills");
    public string DatabasePath { get; }
    public string DelegationsRootDirectory { get; }
    public int MaxConcurrentDelegations { get; }
    public int MaxDepth1ConcurrentDelegations => MaxConcurrentDelegations / 2;
    public int ReservedDepth2Slots => MaxConcurrentDelegations - MaxDepth1ConcurrentDelegations;
    public int MaxRetainedTerminalRuns { get; }
    public TimeSpan TerminalRunRetention { get; }
    public TimeSpan HardTimeout { get; }
    public DelegatedWorkflowWaitHub WaitHub => _waitHub;

    public WorkflowSkillStore CreateSkillStore(string? repoRoot = null, string? userProfileRoot = null)
    {
        return new WorkflowSkillStore(GlobalSkillsRoot, repoRoot, userProfileRoot);
    }

    public WorkflowLibraryStore CreateLibraryStore(string? repoRoot = null)
    {
        return new WorkflowLibraryStore(GlobalWorkflowsRoot, repoRoot, skillStore: CreateSkillStore(repoRoot));
    }

    public string ResolveDelegationDirectory(string runId)
    {
        ValidateDelegatedRunId(runId);
        if (!WorkflowLibraryStore.TryResolveSandboxedPath(DelegationsRootDirectory, runId, out string? fullPath, out string? error)
            || fullPath is null)
        {
            throw new ArgumentException(error ?? $"无效的委派运行 ID：{runId}");
        }

        return fullPath;
    }

    public string ResolveDelegationArtifactsDirectory(string runId)
    {
        return Path.Combine(ResolveDelegationDirectory(runId), "artifacts");
    }

    public string ResolveSharedRoWorktreePath(string rootRunId)
    {
        return Path.Combine(ResolveDelegationDirectory(rootRunId), "ro-worktree");
    }

    public async Task<DelegatedWorkflowOperationResult> StartDelegationAsync(
        DelegatedWorkflowStartRequest request,
        CancellationToken cancellationToken = default)
    {
        ArgumentNullException.ThrowIfNull(request);
        if (string.IsNullOrWhiteSpace(request.WorkflowRef))
        {
            return FailureResult([new WorkflowDiagnostic("WORKFLOW_REF_REQUIRED", "启动只读委派必须提供 workflowId。")]);
        }

        DateTimeOffset now = request.NowUtc ?? DateTimeOffset.UtcNow;
        BoardRepositoryContext? repoCtx = ResolveRepositoryContext(request.RepoId);
        string? effectiveRepoRoot = repoCtx?.Config.RepositoryRoot ?? request.RepoRoot;
        string? effectiveRepoId = repoCtx?.RepoId ?? request.RepoId;

        // 1) 编译与载体只读门禁预检
        WorkflowLibraryStore library = CreateLibraryStore(effectiveRepoRoot);
        WorkflowCompileResult compileResult = library.LoadAndCompile(request.WorkflowRef.Trim());
        if (!compileResult.Succeeded || compileResult.Graph is null)
        {
            return FailureResult(compileResult.Diagnostics);
        }

        CompiledWorkflowGraph compiledGraph = compileResult.Graph;
        IReadOnlyList<WorkflowDiagnostic> carrierDiags = WorkflowGuardEvaluator.ValidateCarrierCompatibility(
            compiledGraph,
            WorkflowCarrierKind.Delegated);
        if (carrierDiags.Any(d => !d.IsWarning))
        {
            return FailureResult(carrierDiags);
        }

        // 2) 深度校验、父运行校验、根预算切片校验与防死锁分层槽位原子预占
        string? normalizedParentRunId = string.IsNullOrWhiteSpace(request.ParentRunId)
            ? null
            : request.ParentRunId.Trim();
        int delegationDepth;
        string? parentRootRunId = null;
        long? allocatedMaxTokens;
        decimal? allocatedMaxCostUsd;
        string reservationKey = $"pending:{Guid.NewGuid():N}";
        bool slotReserved = false;

        lock (_syncRoot)
        {
            if (normalizedParentRunId is not null)
            {
                ValidateDelegatedRunId(normalizedParentRunId);
                WorkflowRunRecord parent = _repository.GetRun(normalizedParentRunId)
                    ?? throw new KeyNotFoundException($"找不到父委派运行 '{normalizedParentRunId}'。");
                if (parent.CarrierKind != WorkflowCarrierKind.Delegated)
                {
                    throw new GovernanceGateException(
                        "DELEGATION_PARENT_INVALID",
                        0,
                        $"父运行 '{normalizedParentRunId}' 不是 delegated（wfd_*）载体，禁止作为嵌套委派父节点。");
                }

                if (parent.IsTerminal)
                {
                    throw new GovernanceGateException(
                        "DELEGATION_PARENT_TERMINAL",
                        0,
                        $"父委派运行 '{normalizedParentRunId}' 已终结（状态：{parent.Status}），禁止继续派发子委派。");
                }

                if (parent.DelegationDepth >= MaxDelegationDepth)
                {
                    throw new GovernanceGateException(
                        "DELEGATION_DEPTH_EXCEEDED",
                        0,
                        $"已达到最大委派嵌套深度 MaxDelegationDepth={MaxDelegationDepth}（父运行 '{normalizedParentRunId}' 当前 Depth={parent.DelegationDepth}，禁止继续委派）。");
                }

                delegationDepth = parent.DelegationDepth + 1;
                parentRootRunId = string.IsNullOrWhiteSpace(parent.RootRunId) ? parent.RunId : parent.RootRunId;

                if (repoCtx is null && !string.IsNullOrWhiteSpace(parent.RepoId))
                {
                    repoCtx = ResolveRepositoryContext(parent.RepoId);
                    effectiveRepoId ??= parent.RepoId;
                    effectiveRepoRoot ??= repoCtx?.Config.RepositoryRoot;
                }

                (allocatedMaxTokens, allocatedMaxCostUsd) = ValidateAndSliceChildBudgetLocked(
                    parentRootRunId,
                    request.MaxTokens,
                    request.MaxCostUsd,
                    compiledGraph.Budgets);
            }
            else
            {
                delegationDepth = 1;
                allocatedMaxTokens = CombineStricterLimit(request.MaxTokens, compiledGraph.Budgets?.MaxTotalTokens);
                allocatedMaxCostUsd = CombineStricterLimit(request.MaxCostUsd, compiledGraph.Budgets?.MaxEstimatedCostUsd);
            }

            EnforceStratifiedConcurrencyLimitLocked(delegationDepth);
            _inFlightSlotDepths[reservationKey] = delegationDepth;
            slotReserved = true;
        }

        WorkflowRunRecord? run = null;
        WorkspaceAcquisitionOutcome? acquiredWorkspace = null;
        try
        {
            // 3) 启动状态机生成 wfd_* 运行记录与初始执行记录（持久化 CreatorSessionId / CreatorAdapterName / OrchestratorTokenHash）
            string? effectiveCreatorSessionId = !string.IsNullOrWhiteSpace(request.CreatorSessionId)
                ? request.CreatorSessionId.Trim()
                : (!string.IsNullOrWhiteSpace(request.SessionId) ? request.SessionId.Trim() : null);
            string? effectiveCreatorAdapterName = !string.IsNullOrWhiteSpace(request.CreatorAdapterName)
                ? request.CreatorAdapterName.Trim()
                : null;

            WorkflowStartResult startResult = _engine.StartRun(compiledGraph, new WorkflowStartOptions
            {
                CarrierKind = WorkflowCarrierKind.Delegated,
                RepoId = effectiveRepoId,
                Inputs = request.Inputs,
                SessionId = request.SessionId,
                AdapterName = request.AdapterName,
                Model = request.Model,
                CreatorSessionId = effectiveCreatorSessionId,
                CreatorAdapterName = effectiveCreatorAdapterName,
                OrchestratorTokenHash = request.OrchestratorTokenHash,
                NowUtc = now,
                SkillResolver = CreateSkillStore(effectiveRepoRoot)
            });

            if (!startResult.Succeeded || startResult.Run is null || startResult.InitialExecution is null)
            {
                return FailureResult(startResult.Diagnostics);
            }

            run = startResult.Run;
            WorkflowStepExecutionRecord initialExecution = startResult.InitialExecution;
            CompiledWorkflowGraph effectiveGraph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
            string effectiveRootRunId = parentRootRunId ?? run.RunId;

            run.ParentRunId = normalizedParentRunId;
            run.RootRunId = effectiveRootRunId;
            run.DelegationDepth = delegationDepth;
            run.AllocatedMaxTokens = allocatedMaxTokens;
            run.AllocatedMaxCostUsd = allocatedMaxCostUsd;
            run.StorageDirPath = ResolveDelegationArtifactsDirectory(run.RunId);
            Directory.CreateDirectory(run.StorageDirPath);

            // 4) 全 6-VCS 诚实只读工作区获取与零篡改基线采集
            acquiredWorkspace = await AcquireReadWorkspaceAsync(
                run.RunId,
                effectiveRootRunId,
                repoCtx,
                effectiveRepoRoot,
                request.AllowDirtyInPlace,
                cancellationToken).ConfigureAwait(false);

            // 5) 解析派发模式：受管 Harness vs caller_driven_degraded
            (bool useCallerDriven, IHarnessAdapter? resolvedAdapter, string? degradationNotice) = ResolveDispatchStrategy(
                request,
                effectiveGraph,
                initialExecution);

            List<WorkflowDiagnostic> resultDiagnostics = [.. startResult.Diagnostics];
            if (useCallerDriven)
            {
                run.EffectiveDispatchMode = DispatchModeCallerDrivenDegraded;
                run.IsolationGuarantee = IsolationBestEffort;
                resultDiagnostics.Add(new WorkflowDiagnostic(
                    "DELEGATED_CALLER_DRIVEN_DEGRADED",
                    degradationNotice
                        ?? "当前委派降级为 caller_driven_degraded（isolationGuarantee=best_effort），仅限只读探索，绝不豁免 TaskBound Policy 治理门禁。",
                    IsWarning: true));
            }
            else
            {
                run.EffectiveDispatchMode = DispatchModeManaged;
                run.IsolationGuarantee = acquiredWorkspace.IsolationGuarantee;
            }

            if (acquiredWorkspace.DirtyWorkspaceWarning)
            {
                resultDiagnostics.Add(new WorkflowDiagnostic(
                    "DELEGATED_DIRTY_INPLACE_WARNING",
                    "当前只读委派经显式 --allow-dirty-inplace 降级直读处于写忙状态的 InPlaceBackup 主仓（dirtyWorkspaceWarning=true），读取内容可能包含在途写改动。",
                    IsWarning: true));
            }

            // 6) 持久化并驱动入口确定性步骤
            List<WorkflowStepExecutionRecord> autoAdvanced;
            IReadOnlyList<WorkflowStepExecutionRecord> allExecutions;
            List<string> prunedRunIds;

            lock (_syncRoot)
            {
                (autoAdvanced, allExecutions, prunedRunIds) = _repository.ExecuteInTransaction(() =>
                {
                    if (normalizedParentRunId is not null)
                    {
                        WorkflowRunRecord? latestParent = _repository.GetRun(normalizedParentRunId);
                        if (latestParent is null || latestParent.IsTerminal)
                        {
                            throw new GovernanceGateException(
                                "DELEGATION_PARENT_TERMINAL",
                                0,
                                $"父委派运行 '{normalizedParentRunId}' 在工作区准备期间已终结（状态：{latestParent?.Status.ToString() ?? "Missing"}），拒绝派发子委派。");
                        }

                        (long? recheckedMaxTokens, decimal? recheckedMaxCostUsd) = ValidateAndSliceChildBudgetLocked(
                            effectiveRootRunId,
                            request.MaxTokens,
                            request.MaxCostUsd,
                            effectiveGraph.Budgets);
                        run.AllocatedMaxTokens = recheckedMaxTokens;
                        run.AllocatedMaxCostUsd = recheckedMaxCostUsd;
                    }

                    _repository.InsertRun(run);
                    _repository.InsertStepExecution(initialExecution);
                    if (startResult.BranchExecutions is { Count: > 0 })
                    {
                        foreach (WorkflowStepExecutionRecord branchExec in startResult.BranchExecutions)
                        {
                            _repository.InsertStepExecution(branchExec);
                        }
                    }

                    List<WorkflowStepExecutionRecord> driven = AutoDriveDeterministicStepsInTransaction(
                        run,
                        effectiveGraph,
                        initialExecution,
                        now);

                    List<string> pruned = PruneTerminalRecordsInTransaction(now);
                    IReadOnlyList<WorkflowStepExecutionRecord> executions = _repository.GetStepExecutions(run.RunId);
                    return (driven, executions, pruned);
                });

                _inFlightSlotDepths.Remove(reservationKey);
                slotReserved = false;
            }

            DelegatedRunRuntimeState runtimeState = new(
                RunId: run.RunId,
                RootRunId: effectiveRootRunId,
                RepoId: effectiveRepoId,
                RepoRoot: effectiveRepoRoot,
                WorkspacePath: acquiredWorkspace.WorkspacePath,
                DirtyWorkspaceWarning: acquiredWorkspace.DirtyWorkspaceWarning,
                HoldsInPlaceReadLease: acquiredWorkspace.HoldsInPlaceReadLease,
                UsesSharedRoWorktree: acquiredWorkspace.UsesSharedRoWorktree,
                ReadOnlyGuard: acquiredWorkspace.ReadOnlyGuard,
                HardTimeout: request.HardTimeout ?? HardTimeout,
                CallerDrivenFallback: request.CallerDrivenFallback);
            _runtimeStates[run.RunId] = runtimeState;
            // 工作区所有权已移交 _runtimeStates，避免后续异常在 catch 中二次释放
            acquiredWorkspace = null;

            if (run.IsTerminal)
            {
                // 终态落库后统一免疫调用方取消，按 NotifyWaitHub -> ReleaseRunResources -> NotifyCreator 严格排序
                _waitHub.NotifyRunChanged(run.RunId, effectiveRootRunId);
                _notifier?.NotifyChanged($"delegated_run_completed:{run.RunId}");
                try
                {
                    await ReleaseRunResourcesAsync(run.RunId, CancellationToken.None).ConfigureAwait(false);
                }
                finally
                {
                    await CleanupPrunedDelegationDirectoriesAsync(prunedRunIds, CancellationToken.None).ConfigureAwait(false);
                    await TryNotifyCreatorOnTerminalAsync(run, CancellationToken.None).ConfigureAwait(false);
                }
            }
            else if (!useCallerDriven)
            {
                await CleanupPrunedDelegationDirectoriesAsync(prunedRunIds, cancellationToken).ConfigureAwait(false);
                try
                {
                    ManagedStepLaunchOutcome launchOutcome = await TryLaunchCurrentManagedStepAsync(
                        run,
                        effectiveGraph,
                        runtimeState,
                        resolvedAdapter,
                        cancellationToken).ConfigureAwait(false);
                    if (launchOutcome.Diagnostics.Count > 0)
                    {
                        resultDiagnostics.AddRange(launchOutcome.Diagnostics);
                    }

                    allExecutions = _repository.GetStepExecutions(run.RunId);
                }
                catch (Exception ex)
                {
                    await MarkRunFailedAndCascadeAsync(
                        run.RunId,
                        $"启动受管委派会话失败：{ex.Message}",
                        CancellationToken.None).ConfigureAwait(false);
                    throw;
                }
            }
            else
            {
                await CleanupPrunedDelegationDirectoriesAsync(prunedRunIds, cancellationToken).ConfigureAwait(false);
            }

            ComposedWorkflowStepPrompt? currentPrompt = TryComposeCurrentStep(run, effectiveGraph, runtimeState);
            _notifier?.NotifyChanged($"delegated_run_started:{run.RunId}");

            return new DelegatedWorkflowOperationResult(
                Succeeded: true,
                Run: run,
                Graph: effectiveGraph,
                Executions: allExecutions,
                AutoAdvancedExecutions: autoAdvanced,
                CurrentPrompt: currentPrompt,
                Diagnostics: resultDiagnostics,
                WorkspacePath: runtimeState.WorkspacePath,
                DirtyWorkspaceWarning: runtimeState.DirtyWorkspaceWarning,
                EffectiveDispatchMode: run.EffectiveDispatchMode,
                IsolationGuarantee: run.IsolationGuarantee);
        }
        catch
        {
            if (acquiredWorkspace is not null && run is not null)
            {
                await ReleaseWorkspaceAcquisitionOnStartFailureAsync(
                    run.RunId,
                    run.RootRunId ?? run.RunId,
                    repoCtx,
                    acquiredWorkspace).ConfigureAwait(false);
            }

            throw;
        }
        finally
        {
            if (slotReserved)
            {
                lock (_syncRoot)
                {
                    _inFlightSlotDepths.Remove(reservationKey);
                }
            }
        }
    }

    public async Task<DelegatedWorkflowOperationResult> AdvanceStepAsync(
        string runId,
        DelegatedWorkflowAdvanceRequest request,
        CancellationToken cancellationToken = default)
    {
        ArgumentNullException.ThrowIfNull(request);
        ValidateDelegatedRunId(runId);

        DateTimeOffset now = request.NowUtc ?? DateTimeOffset.UtcNow;
        _runtimeStates.TryGetValue(runId, out DelegatedRunRuntimeState? runtimeState);

        // 只读工作区零篡改校验（非 --allow-dirty-inplace 模式下强验）
        if (request.VerifyReadOnlyWorkspace
            && runtimeState is not null
            && !runtimeState.DirtyWorkspaceWarning
            && runtimeState.ReadOnlyGuard is not null)
        {
            string ownerKey = ReadOnlyBaselineOwnerKey.ForDelegation(runId);
            runtimeState.ReadOnlyGuard.EnsureReadOnlyWorkspaceUntampered(ownerKey, ownerKey);
        }

        List<string> prunedRunIds = [];
        DelegatedWorkflowOperationResult result;
        bool becameTerminal = false;
        string? rootRunId = null;

        lock (_syncRoot)
        {
            result = _repository.ExecuteInTransaction(() =>
            {
                WorkflowRunRecord run = _repository.GetRun(runId)
                    ?? throw new KeyNotFoundException($"找不到 delegated 工作流运行 '{runId}'。");
                if (run.CarrierKind != WorkflowCarrierKind.Delegated)
                {
                    throw new InvalidOperationException($"运行 '{runId}' 不是 delegated（wfd_*）运行。");
                }

                rootRunId = string.IsNullOrWhiteSpace(run.RootRunId) ? run.RunId : run.RootRunId;
                CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
                IReadOnlyList<WorkflowStepExecutionRecord> existingExecs = _repository.GetStepExecutions(runId);

                if (run.IsTerminal)
                {
                    return new DelegatedWorkflowOperationResult(
                        false,
                        run,
                        graph,
                        existingExecs,
                        [],
                        null,
                        [new WorkflowDiagnostic("RUN_ALREADY_TERMINAL", $"委派运行 '{runId}' 已终结（状态：{run.Status}），无法继续推进。")],
                        runtimeState?.WorkspacePath,
                        runtimeState?.DirtyWorkspaceWarning ?? false,
                        run.EffectiveDispatchMode,
                        run.IsolationGuarantee);
                }

                if (string.IsNullOrWhiteSpace(run.CurrentStepId) || string.IsNullOrWhiteSpace(run.CurrentExecutionId))
                {
                    return new DelegatedWorkflowOperationResult(
                        false,
                        run,
                        graph,
                        existingExecs,
                        [],
                        null,
                        [new WorkflowDiagnostic("NO_CURRENT_STEP", $"委派运行 '{runId}' 没有活跃步骤。")],
                        runtimeState?.WorkspacePath,
                        runtimeState?.DirtyWorkspaceWarning ?? false,
                        run.EffectiveDispatchMode,
                        run.IsolationGuarantee);
                }

                WorkflowStepExecutionRecord currentExec = _repository.GetStepExecution(run.CurrentExecutionId)
                    ?? throw new InvalidOperationException($"找不到步骤执行记录 '{run.CurrentExecutionId}'。");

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
                    InputTokensDelta = request.InputTokensDelta,
                    OutputTokensDelta = request.OutputTokensDelta,
                    CachedTokensDelta = request.CachedTokensDelta,
                    EstimatedCostUsdDelta = request.EstimatedCostUsdDelta,
                    UsageSource = request.UsageSource,
                    NowUtc = now
                });

                if (!adv.Succeeded)
                {
                    return new DelegatedWorkflowOperationResult(
                        false,
                        run,
                        graph,
                        existingExecs,
                        [],
                        TryComposeCurrentStep(run, graph, runtimeState),
                        adv.Error is not null ? [adv.Error] : [new WorkflowDiagnostic("ADVANCE_FAILED", "推进委派工作流失败。")],
                        runtimeState?.WorkspacePath,
                        runtimeState?.DirtyWorkspaceWarning ?? false,
                        run.EffectiveDispatchMode,
                        run.IsolationGuarantee);
                }

                if (adv.CompletedExecution is not null)
                {
                    _repository.UpdateStepExecution(adv.CompletedExecution);
                }

                if (adv.NextExecution is not null)
                {
                    _repository.InsertStepExecution(adv.NextExecution);
                }

                if (adv.NextBranchExecutions is { Count: > 0 })
                {
                    foreach (WorkflowStepExecutionRecord nb in adv.NextBranchExecutions)
                    {
                        _repository.InsertStepExecution(nb);
                    }
                }

                _repository.UpdateRun(run);

                List<WorkflowStepExecutionRecord> autoDriven = AutoDriveDeterministicStepsInTransaction(
                    run,
                    graph,
                    adv.NextExecution,
                    now);

                if (run.IsTerminal)
                {
                    becameTerminal = true;
                    prunedRunIds = PruneTerminalRecordsInTransaction(now);
                }

                return new DelegatedWorkflowOperationResult(
                    true,
                    run,
                    graph,
                    _repository.GetStepExecutions(runId),
                    autoDriven,
                    TryComposeCurrentStep(run, graph, runtimeState),
                    [],
                    runtimeState?.WorkspacePath,
                    runtimeState?.DirtyWorkspaceWarning ?? false,
                    run.EffectiveDispatchMode,
                    run.IsolationGuarantee);
            });
        }

        // 若本次推进带入了 Token/Cost 增量，复查自身切片与根树预算，触发超支则广播级联取消
        IReadOnlyList<string> cascadeCancelled = [];
        if (result.Succeeded && (request.InputTokensDelta > 0 || request.OutputTokensDelta > 0 || request.EstimatedCostUsdDelta > 0m))
        {
            DelegatedUsageBackfillResult budgetCheck = await EvaluateTreeBudgetAfterUsageUpdateAsync(
                runId,
                cancellationToken).ConfigureAwait(false);
            if (budgetCheck.CascadeCancelledRunIds.Count > 0)
            {
                cascadeCancelled = budgetCheck.CascadeCancelledRunIds;
                WorkflowRunRecord? refreshedAfterCancel = GetRun(runId);
                result = result with
                {
                    Run = refreshedAfterCancel ?? result.Run,
                    CascadeCancelledRunIds = cascadeCancelled
                };
                becameTerminal = refreshedAfterCancel?.IsTerminal ?? becameTerminal;
            }
        }

        if (becameTerminal)
        {
            // 终态后的 WaitHub 唤醒、资源释放、发起者回调与会话归档必须使用 CancellationToken.None，
            // 且严格按 NotifyWaitHub -> ReleaseRunResources -> NotifyCreator -> ArchiveSession 排序，
            // 杜绝托管子会话自杀关闭截断后续清理与通知。
            CancellationToken terminalCt = CancellationToken.None;
            _waitHub.NotifyRunChanged(runId, rootRunId);
            _notifier?.NotifyChanged($"delegated_run_terminal:{runId}");
            try
            {
                IReadOnlyList<string> orphanCancelled = await CancelActiveDescendantsAsync(
                    runId,
                    $"父委派运行 '{runId}' 已进入终态（{result.Run?.Status}），自动级联取消全部活跃后代委派。",
                    terminalCt).ConfigureAwait(false);
                if (orphanCancelled.Count > 0)
                {
                    cascadeCancelled = cascadeCancelled.Concat(orphanCancelled).Distinct(StringComparer.Ordinal).ToList();
                    result = result with { CascadeCancelledRunIds = cascadeCancelled };
                }
            }
            finally
            {
                try
                {
                    await ReleaseRunResourcesAsync(runId, terminalCt).ConfigureAwait(false);
                }
                finally
                {
                    await CleanupPrunedDelegationDirectoriesAsync(prunedRunIds, terminalCt).ConfigureAwait(false);
                    if (result.Run is not null)
                    {
                        await TryNotifyCreatorOnTerminalAsync(result.Run, terminalCt).ConfigureAwait(false);
                    }
                    await ArchiveRunAdapterSessionsAsync(result.Run, result.Executions, terminalCt).ConfigureAwait(false);
                }
            }
        }
        else if (result.Succeeded && result.Run is not null && result.Graph is not null)
        {
            await CleanupPrunedDelegationDirectoriesAsync(prunedRunIds, cancellationToken).ConfigureAwait(false);
            if (string.Equals(result.Run.EffectiveDispatchMode, DispatchModeManaged, StringComparison.Ordinal)
                && runtimeState is not null)
            {
                ManagedStepLaunchOutcome launchOutcome;
                try
                {
                    launchOutcome = await TryLaunchCurrentManagedStepAsync(
                        result.Run,
                        result.Graph,
                        runtimeState,
                        adapterOverride: null,
                        cancellationToken).ConfigureAwait(false);
                }
                catch (Exception ex) when (ex is not OperationCanceledException)
                {
                    await MarkRunFailedAndCascadeAsync(
                        runId,
                        $"推进至后续受管步骤失败，已确定性收口并释放资源：{ex.Message}",
                        CancellationToken.None).ConfigureAwait(false);
                    throw;
                }

                if (launchOutcome.Diagnostics.Count > 0 || launchOutcome.DegradedToCallerDriven)
                {
                    List<WorkflowDiagnostic> mergedDiags = [.. result.Diagnostics, .. launchOutcome.Diagnostics];
                    result = result with
                    {
                        Diagnostics = mergedDiags,
                        EffectiveDispatchMode = result.Run.EffectiveDispatchMode,
                        IsolationGuarantee = result.Run.IsolationGuarantee,
                        Executions = _repository.GetStepExecutions(runId)
                    };
                }
            }

            _waitHub.NotifyRunChanged(runId, rootRunId);
            _notifier?.NotifyChanged($"delegated_run_advanced:{runId}");
        }
        else
        {
            await CleanupPrunedDelegationDirectoriesAsync(prunedRunIds, cancellationToken).ConfigureAwait(false);
        }

        return result;
    }

    /// <summary>
    /// 异步 Token / 费用回填入口：累加至指定委派运行与步骤，并校验切片额度与根运行树预算；
    /// 一旦触发根超支，原子广播级联取消整棵委派树（根与全部活跃后代 <c>wfd_*</c>）。
    /// </summary>
    public async Task<DelegatedUsageBackfillResult> RecordUsageBackfillAsync(
        string runId,
        long inputTokensDelta,
        long outputTokensDelta,
        long cachedTokensDelta = 0,
        decimal estimatedCostUsdDelta = 0m,
        string? executionId = null,
        string? usageSource = null,
        CancellationToken cancellationToken = default)
    {
        ValidateDelegatedRunId(runId);
        long safeIn = Math.Max(0L, inputTokensDelta);
        long safeOut = Math.Max(0L, outputTokensDelta);
        long safeCached = Math.Max(0L, cachedTokensDelta);
        decimal safeCost = Math.Max(0m, estimatedCostUsdDelta);

        if (safeIn == 0 && safeOut == 0 && safeCached == 0 && safeCost == 0m)
        {
            return new DelegatedUsageBackfillResult(false, false, false, 0, 0m, []);
        }

        DateTimeOffset now = DateTimeOffset.UtcNow;
        lock (_syncRoot)
        {
            _repository.ExecuteInTransaction(() =>
            {
                WorkflowRunRecord? run = _repository.GetRun(runId);
                if (run is null)
                {
                    return 0;
                }

                run.TotalInputTokens += safeIn;
                run.TotalOutputTokens += safeOut;
                run.TotalCachedTokens += safeCached;
                run.TotalEstimatedCostUsd += safeCost;
                run.UpdatedAtUtc = now;
                _repository.UpdateRun(run);

                string? targetExecId = !string.IsNullOrWhiteSpace(executionId) ? executionId.Trim() : run.CurrentExecutionId;
                if (!string.IsNullOrWhiteSpace(targetExecId))
                {
                    WorkflowStepExecutionRecord? exec = _repository.GetStepExecution(targetExecId);
                    if (exec is not null)
                    {
                        exec.InputTokens += safeIn;
                        exec.OutputTokens += safeOut;
                        exec.CachedTokens += safeCached;
                        exec.EstimatedCostUsd += safeCost;
                        if (!string.IsNullOrWhiteSpace(usageSource))
                        {
                            exec.UsageSource = usageSource.Trim();
                        }

                        _repository.UpdateStepExecution(exec);
                    }
                }

                return 0;
            });
        }

        return await EvaluateTreeBudgetAfterUsageUpdateAsync(runId, cancellationToken).ConfigureAwait(false);
    }

    /// <summary>
    /// 原子取消指定委派运行及其全部活跃后代 <c>wfd_*</c>（释放租约、取消活会话、清理共享 ro-worktree 并唤醒等待方）。
    /// </summary>
    public async Task<IReadOnlyList<string>> CancelRunAsync(
        string runId,
        string? reason = null,
        CancellationToken cancellationToken = default)
    {
        ValidateDelegatedRunId(runId);
        string effectiveReason = string.IsNullOrWhiteSpace(reason)
            ? $"委派运行 '{runId}' 已被取消。"
            : reason.Trim();

        List<(string RunId, string RootRunId, string? AdapterName, string? SessionId)> cancelledTargets = [];
        DateTimeOffset now = DateTimeOffset.UtcNow;
        List<string> prunedRunIds = [];
        string? rootRunIdForNotify = null;

        lock (_syncRoot)
        {
            _repository.ExecuteInTransaction(() =>
            {
                WorkflowRunRecord? target = _repository.GetRun(runId);
                if (target is null)
                {
                    return 0;
                }

                string rootId = string.IsNullOrWhiteSpace(target.RootRunId) ? target.RunId : target.RootRunId;
                rootRunIdForNotify = rootId;
                IReadOnlyList<WorkflowRunRecord> treeRuns = _repository.ListRunsByRootRunId(rootId, activeOnly: false);
                List<WorkflowRunRecord> toCancel = CollectRunAndActiveDescendants(target, treeRuns);

                foreach (WorkflowRunRecord item in toCancel)
                {
                    if (item.IsTerminal)
                    {
                        continue;
                    }

                    (string? liveAdapter, string? liveSession) = ResolveActiveAdapterAndSessionInTransaction(item);
                    CancelSingleRunInTransaction(item, effectiveReason, now);
                    cancelledTargets.Add((item.RunId, rootId, liveAdapter, liveSession));
                }

                if (cancelledTargets.Count > 0)
                {
                    prunedRunIds = PruneTerminalRecordsInTransaction(now);
                }

                return cancelledTargets.Count;
            });
        }

        await FinalizeCancelledTargetsAsync(cancelledTargets, rootRunIdForNotify, prunedRunIds, cancellationToken)
            .ConfigureAwait(false);
        return cancelledTargets.Select(t => t.RunId).ToList();
    }

    /// <summary>
    /// 仅取消指定父运行的全部活跃后代（用于父运行已进入 Completed/Failed/Escalated 后防止孤儿子委派残留）。
    /// </summary>
    public async Task<IReadOnlyList<string>> CancelActiveDescendantsAsync(
        string parentRunId,
        string reason,
        CancellationToken cancellationToken = default)
    {
        ValidateDelegatedRunId(parentRunId);
        List<(string RunId, string RootRunId, string? AdapterName, string? SessionId)> cancelledTargets = [];
        DateTimeOffset now = DateTimeOffset.UtcNow;
        List<string> prunedRunIds = [];
        string? rootRunIdForNotify = null;

        lock (_syncRoot)
        {
            _repository.ExecuteInTransaction(() =>
            {
                WorkflowRunRecord? parent = _repository.GetRun(parentRunId);
                if (parent is null)
                {
                    return 0;
                }

                string rootId = string.IsNullOrWhiteSpace(parent.RootRunId) ? parent.RunId : parent.RootRunId;
                rootRunIdForNotify = rootId;
                IReadOnlyList<WorkflowRunRecord> treeRuns = _repository.ListRunsByRootRunId(rootId, activeOnly: false);
                List<WorkflowRunRecord> descendants = CollectRunAndActiveDescendants(parent, treeRuns)
                    .Where(r => !string.Equals(r.RunId, parentRunId, StringComparison.Ordinal))
                    .ToList();

                foreach (WorkflowRunRecord child in descendants)
                {
                    if (child.IsTerminal)
                    {
                        continue;
                    }

                    (string? liveAdapter, string? liveSession) = ResolveActiveAdapterAndSessionInTransaction(child);
                    CancelSingleRunInTransaction(child, reason, now);
                    cancelledTargets.Add((child.RunId, rootId, liveAdapter, liveSession));
                }

                if (cancelledTargets.Count > 0)
                {
                    prunedRunIds = PruneTerminalRecordsInTransaction(now);
                }

                return cancelledTargets.Count;
            });
        }

        if (cancelledTargets.Count > 0)
        {
            await FinalizeCancelledTargetsAsync(cancelledTargets, rootRunIdForNotify, prunedRunIds, cancellationToken)
                .ConfigureAwait(false);
        }

        return cancelledTargets.Select(t => t.RunId).ToList();
    }

    public async Task<bool> MarkRunFailedAndCascadeAsync(
        string runId,
        string errorReason,
        CancellationToken cancellationToken = default)
    {
        ValidateDelegatedRunId(runId);
        DateTimeOffset now = DateTimeOffset.UtcNow;
        string? rootRunId = null;
        string? liveSession = null;
        string? liveAdapter = null;
        bool transitioned = false;
        List<string> prunedRunIds = [];

        lock (_syncRoot)
        {
            _repository.ExecuteInTransaction(() =>
            {
                WorkflowRunRecord? run = _repository.GetRun(runId);
                if (run is null || run.IsTerminal)
                {
                    return 0;
                }

                rootRunId = string.IsNullOrWhiteSpace(run.RootRunId) ? run.RunId : run.RootRunId;
                (liveAdapter, liveSession) = ResolveActiveAdapterAndSessionInTransaction(run);

                WorkflowStepExecutionRecord? currentExec = !string.IsNullOrWhiteSpace(run.CurrentExecutionId)
                    ? _repository.GetStepExecution(run.CurrentExecutionId)
                    : null;
                _engine.MarkFailedWithoutConsumingLoop(run, currentExec, errorReason, now);
                if (currentExec is not null)
                {
                    _repository.UpdateStepExecution(currentExec);
                }

                _repository.UpdateRun(run);
                prunedRunIds = PruneTerminalRecordsInTransaction(now);
                transitioned = true;
                return 1;
            });
        }

        if (!transitioned)
        {
            return false;
        }

        // 终态落库后统一免疫调用方取消，严格按 NotifyWaitHub -> ReleaseRunResources -> NotifyCreator -> CancelSession 排序
        CancellationToken terminalCt = CancellationToken.None;
        _waitHub.NotifyRunChanged(runId, rootRunId);
        _notifier?.NotifyChanged($"delegated_run_failed:{runId}");
        try
        {
            await ReleaseRunResourcesAsync(runId, terminalCt).ConfigureAwait(false);
        }
        finally
        {
            try
            {
                await CancelActiveDescendantsAsync(
                    runId,
                    $"父委派运行 '{runId}' 异常终止（{errorReason}），自动级联取消活跃后代委派。",
                    terminalCt).ConfigureAwait(false);
                await CleanupPrunedDelegationDirectoriesAsync(prunedRunIds, terminalCt).ConfigureAwait(false);
                WorkflowRunRecord? failedRunSnap = GetRun(runId);
                if (failedRunSnap is not null)
                {
                    await TryNotifyCreatorOnTerminalAsync(failedRunSnap, terminalCt).ConfigureAwait(false);
                }
            }
            finally
            {
                await TryCancelLiveAdapterSessionAsync(liveAdapter, liveSession, terminalCt).ConfigureAwait(false);
            }
        }
        return true;
    }

    /// <summary>
    /// 向活跃只读委派运行（<c>wfd_*</c>）追加仓外补充需求（<c>{artifactsDir}/amendments.md</c>），并按需原地热插话（<c>--live</c>）。
    /// 严禁向仓库工作区写任何文件（防 <see cref="ReadOnlyWorkspaceGuardService"/> 误报）；
    /// 原地追发严格区分 <c>Running</c>（仅 <c>SupportsLiveSteering</c> 调 <c>SendLiveSteeringPromptAsync</c>）与
    /// <c>Idle</c>（仅 <c>SupportsSessionResume</c> 调 <c>SendPromptToSessionAsync</c>），不支持时安全降级为 <c>NextStepBoundary</c>。
    /// </summary>
    public async Task<DelegatedWorkflowSteerResult> SteerDelegationAsync(
        string runId,
        string message,
        bool live = false,
        string actor = "orchestrator",
        CancellationToken cancellationToken = default)
    {
        ValidateDelegatedRunId(runId);
        if (string.IsNullOrWhiteSpace(message))
        {
            throw new ArgumentException("补充需求内容（message）不能为空。", nameof(message));
        }

        string normalizedRunId = runId.Trim();
        string trimmedMessage = message.Trim();
        string effectiveActor = string.IsNullOrWhiteSpace(actor) ? "orchestrator" : actor.Trim();

        WorkflowRunRecord run;
        string? activeAdapterName;
        string? activeSessionId;
        lock (_syncRoot)
        {
            run = _repository.GetRun(normalizedRunId)
                ?? throw new KeyNotFoundException($"找不到 delegated 工作流运行 '{normalizedRunId}'。");
            if (run.CarrierKind != WorkflowCarrierKind.Delegated)
            {
                throw new InvalidOperationException($"运行 '{normalizedRunId}' 不是 delegated（wfd_*）运行。");
            }

            if (run.IsTerminal)
            {
                throw new GovernanceGateException(
                    "DELEGATION_ALREADY_TERMINAL",
                    0,
                    $"委派运行 '{normalizedRunId}' 已处于终态（{run.Status}），无法继续追加补充需求。");
            }

            (activeAdapterName, activeSessionId) = ResolveActiveAdapterAndSessionInTransaction(run);
        }

        _runtimeStates.TryGetValue(normalizedRunId, out DelegatedRunRuntimeState? runtimeState);
        BoardRepositoryContext? repoCtx = ResolveRepositoryContext(run.RepoId);

        string artifactsDir = !string.IsNullOrWhiteSpace(run.StorageDirPath)
            ? Path.GetFullPath(run.StorageDirPath)
            : Path.GetFullPath(ResolveDelegationArtifactsDirectory(normalizedRunId));
        string amendmentsPath = Path.GetFullPath(Path.Combine(artifactsDir, AmendmentsFileName));

        // 强制仓外断言：amendments.md 必须位于 DelegationsRootDirectory 下且绝不落在 WorkspacePath / RepoRoot 内
        EnsureAmendmentsPathOutsideWorkspace(
            amendmentsPath,
            runtimeState?.WorkspacePath,
            runtimeState?.RepoRoot,
            repoCtx?.Config.RepositoryRoot);

        int sequence = AppendAmendmentAtomically(normalizedRunId, artifactsDir, amendmentsPath, trimmedMessage, effectiveActor);
        _notifier?.NotifyChanged($"delegated_run_steered:{normalizedRunId}");

        if (!live)
        {
            return new DelegatedWorkflowSteerResult(
                Succeeded: true,
                RunId: normalizedRunId,
                AmendmentSequence: sequence,
                AmendmentsFilePath: amendmentsPath,
                LiveRequested: false,
                DeliveredLive: false,
                DeliveryMode: "NextStepBoundary",
                DegradedReason: null,
                TargetSessionId: activeSessionId,
                TargetAdapterName: activeAdapterName);
        }

        if (string.IsNullOrWhiteSpace(activeSessionId) || string.IsNullOrWhiteSpace(activeAdapterName) || _adapterRegistry is null)
        {
            return new DelegatedWorkflowSteerResult(
                Succeeded: true,
                RunId: normalizedRunId,
                AmendmentSequence: sequence,
                AmendmentsFilePath: amendmentsPath,
                LiveRequested: true,
                DeliveredLive: false,
                DeliveryMode: "NextStepBoundary",
                DegradedReason: "NO_ACTIVE_STEP_SESSION",
                TargetSessionId: activeSessionId,
                TargetAdapterName: activeAdapterName);
        }

        if (!_adapterRegistry.TryResolve(activeAdapterName, out IHarnessAdapter? adapter) || adapter is null || !adapter.IsAvailable)
        {
            return new DelegatedWorkflowSteerResult(
                Succeeded: true,
                RunId: normalizedRunId,
                AmendmentSequence: sequence,
                AmendmentsFilePath: amendmentsPath,
                LiveRequested: true,
                DeliveredLive: false,
                DeliveryMode: "NextStepBoundary",
                DegradedReason: "ADAPTER_UNAVAILABLE",
                TargetSessionId: activeSessionId,
                TargetAdapterName: activeAdapterName);
        }

        string livePrompt =
            $"[DELEGATION_AMENDMENT #{sequence} | {normalizedRunId}]\n" +
            $"补充需求（来自 {effectiveActor}）：{trimmedMessage}\n" +
            $"已持久化至仓外文件：`{amendmentsPath}`（请在不修改仓库源码的前提下吸收该补充要求并继续推进）。";

        (bool delivered, string deliveryMode, string? degradedReason) = await TryDeliverToAdapterSessionAsync(
            adapter,
            activeSessionId,
            livePrompt,
            cancellationToken).ConfigureAwait(false);

        return new DelegatedWorkflowSteerResult(
            Succeeded: true,
            RunId: normalizedRunId,
            AmendmentSequence: sequence,
            AmendmentsFilePath: amendmentsPath,
            LiveRequested: true,
            DeliveredLive: delivered,
            DeliveryMode: deliveryMode,
            DegradedReason: degradedReason,
            TargetSessionId: activeSessionId,
            TargetAdapterName: adapter.Name);
    }

    public WorkflowRunRecord? GetRun(string runId)
    {
        ValidateDelegatedRunId(runId);
        lock (_syncRoot)
        {
            return _repository.GetRun(runId);
        }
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
                carrierKind: WorkflowCarrierKind.Delegated,
                status: status,
                activeOnly: activeOnly,
                limit: limit,
                offset: offset);
        }
    }

    public IReadOnlyList<WorkflowRunRecord> ListTreeRuns(string rootRunId, bool activeOnly = false)
    {
        ValidateDelegatedRunId(rootRunId);
        lock (_syncRoot)
        {
            return _repository.ListRunsByRootRunId(rootRunId, activeOnly);
        }
    }

    public DelegatedWorkflowRunSnapshot? GetRunSnapshot(string runId)
    {
        ValidateDelegatedRunId(runId);
        lock (_syncRoot)
        {
            WorkflowRunRecord? run = _repository.GetRun(runId);
            if (run is null || run.CarrierKind != WorkflowCarrierKind.Delegated)
            {
                return null;
            }

            CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
            IReadOnlyList<WorkflowStepExecutionRecord> executions = _repository.GetStepExecutions(runId);
            string rootId = string.IsNullOrWhiteSpace(run.RootRunId) ? run.RunId : run.RootRunId;
            IReadOnlyList<WorkflowRunRecord> tree = _repository.ListRunsByRootRunId(rootId, activeOnly: false);
            List<WorkflowRunRecord> descendants = CollectDescendants(run.RunId, tree);
            _runtimeStates.TryGetValue(runId, out DelegatedRunRuntimeState? runtimeState);
            ComposedWorkflowStepPrompt? currentPrompt = TryComposeCurrentStep(run, graph, runtimeState);

            return new DelegatedWorkflowRunSnapshot(
                run,
                graph,
                executions,
                currentPrompt,
                runtimeState?.WorkspacePath,
                runtimeState?.DirtyWorkspaceWarning ?? false,
                descendants);
        }
    }

    public Task<DelegatedRunWaitSignal> WaitForTerminalAsync(string runId, CancellationToken cancellationToken = default)
    {
        ValidateDelegatedRunId(runId);
        return _waitHub.WaitForTerminalAsync(
            runId,
            probeTerminalState: () =>
            {
                WorkflowRunRecord? current = GetRun(runId);
                if (current is null)
                {
                    throw new KeyNotFoundException($"找不到 delegated 工作流运行 '{runId}'。");
                }

                if (!current.IsTerminal)
                {
                    return null;
                }

                _runtimeStates.TryGetValue(runId, out DelegatedRunRuntimeState? state);
                return DelegatedRunWaitSignal.FromRun(current, state?.DirtyWorkspaceWarning ?? false);
            },
            cancellationToken);
    }

    public TimeSpan ResolveHardTimeoutForRun(string runId)
    {
        return _runtimeStates.TryGetValue(runId, out DelegatedRunRuntimeState? state)
            ? state.HardTimeout
            : HardTimeout;
    }

    public TimeSpan StartupAdapterProbeTimeout { get; set; } = TimeSpan.FromSeconds(5);

    /// <summary>
    /// 启动期确定性恢复：
    /// 1) 扫描上次服务重启前中断的活跃 <c>wfd_*</c> 运行，对尚未就绪的可探活适配器先执行有界预探活再判活或收口失败并级联取消后代；
    /// 2) 扫描 <c>~/.agentboard/delegations/*/ro-worktree</c>，对已终结或孤儿只读 worktree 强制执行
    ///    <c>git worktree remove --force</c> + <c>git worktree prune</c> 与目录清理，杜绝 <c>.git/worktrees</c> 残留。
    /// </summary>
    public async Task<DelegatedStartupRecoveryReport> RecoverInterruptedRunsAsync(
        string? repoIdFilter = null,
        CancellationToken cancellationToken = default)
    {
        IReadOnlyList<WorkflowRunRecord> activeRuns = ListRuns(activeOnly: true, limit: 1000);
        List<WorkflowRunRecord> filtered = string.IsNullOrWhiteSpace(repoIdFilter)
            ? activeRuns.ToList()
            : activeRuns.Where(r => string.Equals(r.RepoId, repoIdFilter.Trim(), StringComparison.OrdinalIgnoreCase)).ToList();

        int recoveredOrTerminated = 0;
        int cascadeCancelled = 0;
        HashSet<string> preProbedAdapters = new(StringComparer.OrdinalIgnoreCase);

        foreach (WorkflowRunRecord run in filtered.OrderBy(r => r.DelegationDepth))
        {
            if (cancellationToken.IsCancellationRequested)
            {
                break;
            }

            WorkflowRunRecord? latest = GetRun(run.RunId);
            if (latest is null || latest.IsTerminal)
            {
                continue;
            }

            // 本进程内存已跟踪的存活运行不得被重复恢复误杀（如多仓库并行恢复或监控服务并发启动）
            if (_runtimeStates.ContainsKey(latest.RunId))
            {
                continue;
            }

            // 父运行已终结的孤儿子委派直接级联取消
            if (!string.IsNullOrWhiteSpace(latest.ParentRunId))
            {
                WorkflowRunRecord? parent = GetRun(latest.ParentRunId);
                if (parent is null || parent.IsTerminal)
                {
                    IReadOnlyList<string> cancelled = await CancelRunAsync(
                        latest.RunId,
                        "启动恢复检测到父委派已终结或不存在，已自动级联取消孤儿子委派。",
                        cancellationToken).ConfigureAwait(false);
                    cascadeCancelled += cancelled.Count;
                    continue;
                }
            }

            // 服务重启后内存 InPlaceReadLease 已清空，且非存活托管会话不可恢复，统一确定性失败并清理工作区
            bool sessionAlive = await IsManagedSessionStillAliveAsync(latest, preProbedAdapters, cancellationToken).ConfigureAwait(false);
            if (sessionAlive && !string.Equals(latest.IsolationGuarantee, IsolationInPlaceReadLease, StringComparison.Ordinal))
            {
                // 会话存活且无需恢复已丢失的纯内存读租约：重新挂接运行时跟踪状态（若含 ro-worktree 则补记引用）
                string rootId = string.IsNullOrWhiteSpace(latest.RootRunId) ? latest.RunId : latest.RootRunId;
                string roPath = ResolveSharedRoWorktreePath(rootId);
                bool hasRo = Directory.Exists(roPath);
                BoardRepositoryContext? ctx = ResolveRepositoryContext(latest.RepoId);
                string wsPath = hasRo ? roPath : (ctx?.Config.RepositoryRoot ?? string.Empty);
                if (hasRo && ctx is not null)
                {
                    using (await EnterRoWorktreeGateAsync(cancellationToken).ConfigureAwait(false))
                    {
                        SharedRoWorktreeEntry entry = _sharedRoWorktrees.GetOrAdd(
                            rootId,
                            _ => new SharedRoWorktreeEntry(rootId, ctx.Config.RepositoryRoot, roPath));
                        entry.AddRef(latest.RunId);
                    }
                }

                _runtimeStates[latest.RunId] = new DelegatedRunRuntimeState(
                    RunId: latest.RunId,
                    RootRunId: rootId,
                    RepoId: latest.RepoId,
                    RepoRoot: ctx?.Config.RepositoryRoot,
                    WorkspacePath: wsPath,
                    DirtyWorkspaceWarning: string.Equals(latest.IsolationGuarantee, IsolationDirtyInPlaceDegraded, StringComparison.Ordinal),
                    HoldsInPlaceReadLease: false,
                    UsesSharedRoWorktree: hasRo,
                    ReadOnlyGuard: ctx is not null ? GetOrCreateReadOnlyGuard(ctx.Config) : null,
                    HardTimeout: HardTimeout);
                recoveredOrTerminated++;
                continue;
            }

            bool marked = await MarkRunFailedAndCascadeAsync(
                latest.RunId,
                "启动恢复检测到服务重启期间委派运行已中断（会话已结束或内存原地读租约已失效），已确定性收口并清理资源。",
                cancellationToken).ConfigureAwait(false);
            if (marked)
            {
                recoveredOrTerminated++;
            }
        }

        int cleanedRoWorktrees = await CleanupOrphanedRoWorktreesAsync(repoIdFilter, cancellationToken).ConfigureAwait(false);

        if (filtered.Count > 0 || cleanedRoWorktrees > 0)
        {
            _logger?.LogInformation(
                "Delegated 工作流启动恢复完成：扫描 {Scanned} 个活跃运行，收口/恢复 {Recovered} 个，级联取消 {Cascade} 个，清理残留只读 worktree {Cleaned} 个。",
                filtered.Count,
                recoveredOrTerminated,
                cascadeCancelled,
                cleanedRoWorktrees);
        }

        return new DelegatedStartupRecoveryReport(
            ScannedActiveRuns: filtered.Count,
            RecoveredOrTerminatedRuns: recoveredOrTerminated,
            CascadeCancelledRuns: cascadeCancelled,
            CleanedRoWorktrees: cleanedRoWorktrees);
    }

    internal async Task<int> SweepActiveRunsForMonitorAsync(DateTimeOffset nowUtc, CancellationToken cancellationToken)
    {
        IReadOnlyList<WorkflowRunRecord> activeRuns = ListRuns(activeOnly: true, limit: 1000);
        int affected = 0;

        foreach (WorkflowRunRecord run in activeRuns)
        {
            if (cancellationToken.IsCancellationRequested)
            {
                break;
            }

            WorkflowRunRecord? latest = GetRun(run.RunId);
            if (latest is null || latest.IsTerminal)
            {
                continue;
            }

            // 1) 父已终结的孤儿子委派立即级联取消
            if (!string.IsNullOrWhiteSpace(latest.ParentRunId))
            {
                WorkflowRunRecord? parent = GetRun(latest.ParentRunId);
                if (parent is null || parent.IsTerminal)
                {
                    IReadOnlyList<string> cancelled = await CancelRunAsync(
                        latest.RunId,
                        $"监控巡检发现父委派 '{latest.ParentRunId}' 已终结，自动级联取消孤儿子委派。",
                        cancellationToken).ConfigureAwait(false);
                    affected += cancelled.Count;
                    continue;
                }
            }

            // 2) 硬超时检查
            TimeSpan runTimeout = ResolveHardTimeoutForRun(latest.RunId);
            if (runTimeout > TimeSpan.Zero && (nowUtc - latest.CreatedAtUtc) >= runTimeout)
            {
                bool failed = await MarkRunFailedAndCascadeAsync(
                    latest.RunId,
                    $"委派运行 '{latest.RunId}' 超过硬超时上限（{runTimeout.TotalSeconds:0.#}s），已强制终止并级联取消后代。",
                    cancellationToken).ConfigureAwait(false);
                if (failed)
                {
                    affected++;
                }
                continue;
            }

            // 3) 托管会话探活与异步 Token 回填
            if (!string.Equals(latest.EffectiveDispatchMode, DispatchModeManaged, StringComparison.Ordinal)
                || string.IsNullOrWhiteSpace(latest.SessionId)
                || string.IsNullOrWhiteSpace(latest.AdapterName)
                || _adapterRegistry is null)
            {
                continue;
            }

            if (!_adapterRegistry.TryResolve(latest.AdapterName, out IHarnessAdapter? adapter) || adapter is null || !adapter.IsAvailable)
            {
                continue;
            }

            // 3a) 尝试拉取累计 Token 使用量并增量回填
            try
            {
                AdapterSessionUsage? usage = await adapter.GetSessionUsageAsync(latest.SessionId, cancellationToken).ConfigureAwait(false);
                if (usage is not null && !string.IsNullOrWhiteSpace(latest.CurrentExecutionId))
                {
                    WorkflowStepExecutionRecord? curExec = _repository.GetStepExecution(latest.CurrentExecutionId);
                    if (curExec is not null)
                    {
                        long deltaIn = Math.Max(0L, usage.InputTokens - curExec.InputTokens);
                        long deltaOut = Math.Max(0L, usage.OutputTokens - curExec.OutputTokens);
                        long deltaCached = Math.Max(0L, usage.CachedTokens - curExec.CachedTokens);
                        decimal deltaCost = Math.Max(0m, usage.EstimatedCostUsd - curExec.EstimatedCostUsd);
                        if (deltaIn > 0 || deltaOut > 0 || deltaCached > 0 || deltaCost > 0m)
                        {
                            DelegatedUsageBackfillResult backfill = await RecordUsageBackfillAsync(
                                latest.RunId,
                                deltaIn,
                                deltaOut,
                                deltaCached,
                                deltaCost,
                                curExec.ExecutionId,
                                usage.Source,
                                cancellationToken).ConfigureAwait(false);
                            if (backfill.BudgetExceeded)
                            {
                                affected += Math.Max(1, backfill.CascadeCancelledRunIds.Count);
                                continue;
                            }
                        }
                    }
                }
            }
            catch (Exception ex) when (ex is not OperationCanceledException)
            {
                _logger?.LogDebug(ex, "巡检委派运行 {RunId} 拉取会话用量失败，稍后重试。", latest.RunId);
            }

            // 3b) 探活会话状态
            try
            {
                AdapterSessionStatus status = await adapter.GetSessionStatusAsync(latest.SessionId, cancellationToken).ConfigureAwait(false);
                if (status.RunState is Enum_SessionRunState.Exited or Enum_SessionRunState.NotFound)
                {
                    // 复读确认未在探活间隙完成推进
                    WorkflowRunRecord? recheck = GetRun(latest.RunId);
                    if (recheck is not null && !recheck.IsTerminal && string.Equals(recheck.SessionId, latest.SessionId, StringComparison.Ordinal))
                    {
                        bool failed = await MarkRunFailedAndCascadeAsync(
                            latest.RunId,
                            $"监控巡检发现委派会话 '{latest.SessionId}' 状态已变为 {status.RunState} 且未推进工作流，已自动终止并级联取消后代。",
                            cancellationToken).ConfigureAwait(false);
                        if (failed)
                        {
                            affected++;
                        }
                    }
                }
            }
            catch (Exception ex) when (ex is not OperationCanceledException)
            {
                _logger?.LogDebug(ex, "巡检委派运行 {RunId} 会话探活失败，稍后重试。", latest.RunId);
            }
        }

        return affected;
    }

    private async Task<WorkspaceAcquisitionOutcome> AcquireReadWorkspaceAsync(
        string runId,
        string rootRunId,
        BoardRepositoryContext? repoCtx,
        string? fallbackRepoRoot,
        bool allowDirtyInPlace,
        CancellationToken cancellationToken)
    {
        if (repoCtx is null)
        {
            string dir = !string.IsNullOrWhiteSpace(fallbackRepoRoot)
                ? Path.GetFullPath(fallbackRepoRoot.Trim())
                : string.Empty;
            return new WorkspaceAcquisitionOutcome(
                WorkspacePath: dir,
                IsolationGuarantee: IsolationZeroCopyMain,
                DirtyWorkspaceWarning: false,
                HoldsInPlaceReadLease: false,
                UsesSharedRoWorktree: false,
                ReadOnlyGuard: null);
        }

        BoardProjectConfig config = repoCtx.Config;
        string repoRoot = Path.GetFullPath(config.RepositoryRoot);
        VcsCapabilities caps = repoCtx.VcsProvider.Capabilities;
        ReadOnlyWorkspaceGuardService guard = GetOrCreateReadOnlyGuard(config);
        string ownerKey = ReadOnlyBaselineOwnerKey.ForDelegation(runId);

        // 情况 A：Worktree / Isolated 模式 — 写工单均在仓外副本，只读委派直接零拷贝读取主仓 + 全量零篡改基线
        if (!caps.UsesInPlaceWorkspace)
        {
            guard.RecordReadOnlyWorkspaceBaseline(ownerKey, ownerKey, repoRoot, repoCtx.EffectiveVcsKind, Enum_WorkspaceIsolationMode.Isolated);
            return new WorkspaceAcquisitionOutcome(
                WorkspacePath: repoRoot,
                IsolationGuarantee: IsolationZeroCopyMain,
                DirtyWorkspaceWarning: false,
                HoldsInPlaceReadLease: false,
                UsesSharedRoWorktree: false,
                ReadOnlyGuard: guard);
        }

        // 情况 B：InPlaceBackup 模式 — 若同 RootRunId 已创建共享 ro-worktree，则子运行直接复用
        using (await EnterRoWorktreeGateAsync(cancellationToken).ConfigureAwait(false))
        {
            if (_sharedRoWorktrees.TryGetValue(rootRunId, out SharedRoWorktreeEntry? existingRo)
                && Directory.Exists(existingRo.WorktreePath))
            {
                existingRo.AddRef(runId);
                guard.RecordReadOnlyWorkspaceBaseline(ownerKey, ownerKey, existingRo.WorktreePath, Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.Isolated);
                return new WorkspaceAcquisitionOutcome(
                    WorkspacePath: existingRo.WorktreePath,
                    IsolationGuarantee: IsolationSharedRoWorktree,
                    DirtyWorkspaceWarning: false,
                    HoldsInPlaceReadLease: false,
                    UsesSharedRoWorktree: true,
                    ReadOnlyGuard: guard);
            }
        }

        // 情况 B1：无活跃写工单 -> 严格单向锁序申请 InPlaceReadLease，零拷贝直读主仓
        (bool leaseAcquired, long activeWriteHolderTaskId) = await repoCtx.Coordinator
            .TryAcquireInPlaceReadLeaseAsync(runId, cancellationToken)
            .ConfigureAwait(false);
        if (leaseAcquired)
        {
            try
            {
                guard.RecordReadOnlyWorkspaceBaseline(ownerKey, ownerKey, repoRoot, repoCtx.EffectiveVcsKind, Enum_WorkspaceIsolationMode.InPlaceBackup);
                return new WorkspaceAcquisitionOutcome(
                    WorkspacePath: repoRoot,
                    IsolationGuarantee: IsolationInPlaceReadLease,
                    DirtyWorkspaceWarning: false,
                    HoldsInPlaceReadLease: true,
                    UsesSharedRoWorktree: false,
                    ReadOnlyGuard: guard);
            }
            catch
            {
                repoCtx.InPlaceReadLeaseRegistry.Release(runId);
                throw;
            }
        }

        // 情况 B2：存在活跃写工单
        if (repoCtx.EffectiveVcsKind == Enum_VcsKind.Git)
        {
            bool isUnbornHead = await IsGitUnbornHeadAsync(repoRoot, config, cancellationToken).ConfigureAwait(false);
            if (!isUnbornHead)
            {
                (bool exceedsLimit, int trackedFiles, long trackedBytes) = await ExceedsGitWorktreeLimitsAsync(config, cancellationToken)
                    .ConfigureAwait(false);
                if (!exceedsLimit)
                {
                    string roPath = await AcquireOrCreateSharedRoWorktreeAsync(
                        runId,
                        rootRunId,
                        repoRoot,
                        config,
                        cancellationToken).ConfigureAwait(false);
                    try
                    {
                        guard.RecordReadOnlyWorkspaceBaseline(ownerKey, ownerKey, roPath, Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.Isolated);
                        return new WorkspaceAcquisitionOutcome(
                            WorkspacePath: roPath,
                            IsolationGuarantee: IsolationSharedRoWorktree,
                            DirtyWorkspaceWarning: false,
                            HoldsInPlaceReadLease: false,
                            UsesSharedRoWorktree: true,
                            ReadOnlyGuard: guard);
                    }
                    catch
                    {
                        await ReleaseSharedRoWorktreeRefAsync(runId, rootRunId, repoRoot, config, CancellationToken.None).ConfigureAwait(false);
                        throw;
                    }
                }

                return HandleBusyInPlaceFallback(
                    allowDirtyInPlace,
                    repoRoot,
                    $"Git InPlaceBackup 主仓正由工单 #{activeWriteHolderTaskId} 占用写入，且仓库规模（{trackedFiles} 文件 / {trackedBytes} 字节）超出只读 worktree 阈值（GitWorktreeMaxFiles={config.GitWorktreeMaxFiles}, GitWorktreeMaxTotalBytes={config.GitWorktreeMaxTotalBytes}）。");
            }

            return HandleBusyInPlaceFallback(
                allowDirtyInPlace,
                repoRoot,
                $"Git InPlaceBackup 主仓正由工单 #{activeWriteHolderTaskId} 占用写入，且仓库处于 unborn HEAD（尚无任何提交），无法创建 detached HEAD 只读 worktree。");
        }

        // SVN / Directory InPlaceBackup 写忙
        return HandleBusyInPlaceFallback(
            allowDirtyInPlace,
            repoRoot,
            $"{repoCtx.EffectiveVcsKind} InPlaceBackup 主仓正由工单 #{activeWriteHolderTaskId} 占用写入，无法建立零拷贝只读租约。");
    }

    private static WorkspaceAcquisitionOutcome HandleBusyInPlaceFallback(
        bool allowDirtyInPlace,
        string repoRoot,
        string busyDetail)
    {
        if (!allowDirtyInPlace)
        {
            throw new GovernanceGateException(
                "INPLACE_WORKSPACE_BUSY",
                taskId: 0,
                message: $"{busyDetail} 请等待写工单完成，或显式传入 --allow-dirty-inplace 诚实降级直读（将标记 dirtyWorkspaceWarning=true）。",
                suggestedActions:
                [
                    "等待当前原地写工单完成释放主工作区后重试",
                    "若接受读取在途写改动，可显式附加 --allow-dirty-inplace"
                ]);
        }

        return new WorkspaceAcquisitionOutcome(
            WorkspacePath: repoRoot,
            IsolationGuarantee: IsolationDirtyInPlaceDegraded,
            DirtyWorkspaceWarning: true,
            HoldsInPlaceReadLease: false,
            UsesSharedRoWorktree: false,
            ReadOnlyGuard: null);
    }

    private async Task<bool> IsGitUnbornHeadAsync(
        string repoRoot,
        BoardProjectConfig config,
        CancellationToken cancellationToken)
    {
        CommandExecutionResult res = await _processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            ["rev-parse", "--verify", "HEAD"],
            repoRoot,
            ProcessTimeoutHelper.Resolve(config.GitCommandTimeoutSeconds),
            GitWorkspaceHookGuard.InternalGitExecutionOptions,
            cancellationToken).ConfigureAwait(false);
        return !res.Succeeded || string.IsNullOrWhiteSpace(res.StandardOutput);
    }

    private async Task<(bool ExceedsLimit, int TrackedFiles, long TrackedBytes)> ExceedsGitWorktreeLimitsAsync(
        BoardProjectConfig config,
        CancellationToken cancellationToken)
    {
        string repoRoot = Path.GetFullPath(config.RepositoryRoot);
        int maxFiles = config.GitWorktreeMaxFiles;
        long maxBytes = config.GitWorktreeMaxTotalBytes;

        CommandExecutionResult lsRes = await _processRunner.RunAsync(
            GitConsts.GIT_EXECUTABLE,
            ["ls-files", "-z"],
            repoRoot,
            ProcessTimeoutHelper.Resolve(config.GitCommandTimeoutSeconds),
            GitWorkspaceHookGuard.InternalGitExecutionOptions,
            cancellationToken).ConfigureAwait(false);

        if (!lsRes.Succeeded)
        {
            return (true, 0, 0);
        }

        int fileCount = 0;
        long totalBytes = 0;
        string[] paths = lsRes.StandardOutput.Split('\0', StringSplitOptions.RemoveEmptyEntries);
        foreach (string relPath in paths)
        {
            cancellationToken.ThrowIfCancellationRequested();
            fileCount++;
            try
            {
                string fullPath = Path.Combine(repoRoot, relPath.Replace('/', Path.DirectorySeparatorChar));
                FileInfo fi = new(fullPath);
                if (fi.Exists && string.IsNullOrEmpty(fi.LinkTarget) && (fi.Attributes & FileAttributes.ReparsePoint) == 0)
                {
                    totalBytes += fi.Length;
                }
            }
            catch
            {
                // 忽略单文件 stat 异常。
            }

            if (fileCount > maxFiles || totalBytes > maxBytes)
            {
                return (true, fileCount, totalBytes);
            }
        }

        return (false, fileCount, totalBytes);
    }

    private async Task<string> AcquireOrCreateSharedRoWorktreeAsync(
        string runId,
        string rootRunId,
        string repoRoot,
        BoardProjectConfig config,
        CancellationToken cancellationToken)
    {
        string roPath = ResolveSharedRoWorktreePath(rootRunId);
        using (await EnterRoWorktreeGateAsync(cancellationToken).ConfigureAwait(false))
        {
            if (_sharedRoWorktrees.TryGetValue(rootRunId, out SharedRoWorktreeEntry? existing)
                && Directory.Exists(existing.WorktreePath))
            {
                existing.AddRef(runId);
                return existing.WorktreePath;
            }

            string? parentDir = Path.GetDirectoryName(roPath);
            if (!string.IsNullOrWhiteSpace(parentDir))
            {
                Directory.CreateDirectory(parentDir);
            }

            if (Directory.Exists(roPath))
            {
                await ForceRemoveAndPruneGitWorktreeAsync(repoRoot, roPath, config, cancellationToken).ConfigureAwait(false);
            }

            CommandExecutionResult addRes = await _processRunner.RunAsync(
                GitConsts.GIT_EXECUTABLE,
                ["worktree", "add", "--detach", roPath, "HEAD"],
                repoRoot,
                ProcessTimeoutHelper.Resolve(config.GitCommandTimeoutSeconds),
                GitWorkspaceHookGuard.InternalGitExecutionOptions,
                cancellationToken).ConfigureAwait(false);
            if (!addRes.Succeeded)
            {
                throw new InvalidOperationException($"创建只读共享 detached worktree 失败：{addRes.CombinedOutput}");
            }

            SharedRoWorktreeEntry entry = new(rootRunId, repoRoot, roPath);
            entry.AddRef(runId);
            _sharedRoWorktrees[rootRunId] = entry;
            return roPath;
        }
    }

    private async Task ReleaseSharedRoWorktreeRefAsync(
        string runId,
        string rootRunId,
        string? repoRoot,
        BoardProjectConfig? config,
        CancellationToken cancellationToken)
    {
        using (await EnterRoWorktreeGateAsync(cancellationToken).ConfigureAwait(false))
        {
            if (_sharedRoWorktrees.TryGetValue(rootRunId, out SharedRoWorktreeEntry? entry)
                && entry.RemoveRef(runId)
                && entry.RefCount == 0)
            {
                _sharedRoWorktrees.TryRemove(rootRunId, out _);
                string effectiveRepoRoot = !string.IsNullOrWhiteSpace(repoRoot) ? repoRoot : entry.RepoRoot;
                await ForceRemoveAndPruneGitWorktreeAsync(effectiveRepoRoot, entry.WorktreePath, config, cancellationToken)
                    .ConfigureAwait(false);
            }
        }
    }

    private async Task ForceRemoveAndPruneGitWorktreeAsync(
        string repoRoot,
        string roWorktreePath,
        BoardProjectConfig? config,
        CancellationToken cancellationToken)
    {
        TimeSpan timeout = ProcessTimeoutHelper.Resolve(config?.GitCommandTimeoutSeconds ?? 0);
        if (!string.IsNullOrWhiteSpace(repoRoot) && Directory.Exists(repoRoot))
        {
            try
            {
                await _processRunner.RunAsync(
                    GitConsts.GIT_EXECUTABLE,
                    ["worktree", "remove", "--force", roWorktreePath],
                    repoRoot,
                    timeout,
                    GitWorkspaceHookGuard.InternalGitExecutionOptions,
                    cancellationToken).ConfigureAwait(false);
            }
            catch (Exception ex) when (ex is not OperationCanceledException)
            {
                _logger?.LogWarning(ex, "git worktree remove --force {Path} 失败，将继续执行 prune 与目录清理。", roWorktreePath);
            }

            try
            {
                await _processRunner.RunAsync(
                    GitConsts.GIT_EXECUTABLE,
                    ["worktree", "prune"],
                    repoRoot,
                    timeout,
                    GitWorkspaceHookGuard.InternalGitExecutionOptions,
                    cancellationToken).ConfigureAwait(false);
            }
            catch (Exception ex) when (ex is not OperationCanceledException)
            {
                _logger?.LogWarning(ex, "git worktree prune 在仓库 {RepoRoot} 失败。", repoRoot);
            }
        }

        TryDeleteDirectoryRecursive(roWorktreePath);
    }

    private async Task<int> CleanupOrphanedRoWorktreesAsync(string? repoIdFilter, CancellationToken cancellationToken)
    {
        if (!Directory.Exists(DelegationsRootDirectory))
        {
            return 0;
        }

        int cleaned = 0;
        foreach (string delegationDir in Directory.EnumerateDirectories(DelegationsRootDirectory))
        {
            if (cancellationToken.IsCancellationRequested)
            {
                break;
            }

            string roPath = Path.Combine(delegationDir, "ro-worktree");
            if (!Directory.Exists(roPath))
            {
                continue;
            }

            string folderName = Path.GetFileName(delegationDir);
            if (!folderName.StartsWith(DelegatedRunIdPrefix, StringComparison.Ordinal))
            {
                continue;
            }

            using (await EnterRoWorktreeGateAsync(cancellationToken).ConfigureAwait(false))
            {
                if (!Directory.Exists(roPath) || _sharedRoWorktrees.ContainsKey(folderName))
                {
                    continue;
                }

                WorkflowRunRecord? rootRun = null;
                bool hasActiveInTree = false;
                lock (_syncRoot)
                {
                    rootRun = _repository.GetRun(folderName);
                    IReadOnlyList<WorkflowRunRecord> activeInTree = _repository.ListRunsByRootRunId(folderName, activeOnly: true);
                    hasActiveInTree = activeInTree.Count > 0;
                }

                if (hasActiveInTree)
                {
                    continue;
                }

                if (!string.IsNullOrWhiteSpace(repoIdFilter)
                    && rootRun is not null
                    && !string.IsNullOrWhiteSpace(rootRun.RepoId)
                    && !string.Equals(rootRun.RepoId, repoIdFilter.Trim(), StringComparison.OrdinalIgnoreCase))
                {
                    continue;
                }

                BoardRepositoryContext? ctx = rootRun is not null ? ResolveRepositoryContext(rootRun.RepoId) : null;
                string? repoRoot = ctx?.Config.RepositoryRoot ?? TryResolveGitRepoRootFromWorktreePointer(roPath);
                await ForceRemoveAndPruneGitWorktreeAsync(repoRoot ?? string.Empty, roPath, ctx?.Config, cancellationToken)
                    .ConfigureAwait(false);
                cleaned++;
            }
        }

        return cleaned;
    }

    private static string? TryResolveGitRepoRootFromWorktreePointer(string roWorktreePath)
    {
        try
        {
            string dotGitFile = Path.Combine(roWorktreePath, ".git");
            if (!File.Exists(dotGitFile))
            {
                return null;
            }

            string content = File.ReadAllText(dotGitFile, Encoding.UTF8).Trim();
            const string prefix = "gitdir:";
            if (!content.StartsWith(prefix, StringComparison.OrdinalIgnoreCase))
            {
                return null;
            }

            string gitDirRaw = content[prefix.Length..].Trim();
            string gitDirFull = Path.IsPathRooted(gitDirRaw)
                ? Path.GetFullPath(gitDirRaw)
                : Path.GetFullPath(Path.Combine(roWorktreePath, gitDirRaw));

            // 常见路径形态：<repoRoot>/.git/worktrees/<name>
            DirectoryInfo? worktreesParent = Directory.GetParent(gitDirFull); // .git/worktrees
            DirectoryInfo? dotGitDir = worktreesParent?.Parent; // .git
            if (worktreesParent is not null
                && string.Equals(worktreesParent.Name, "worktrees", StringComparison.OrdinalIgnoreCase)
                && dotGitDir is not null
                && string.Equals(dotGitDir.Name, ".git", StringComparison.OrdinalIgnoreCase)
                && dotGitDir.Parent is not null)
            {
                return dotGitDir.Parent.FullName;
            }

            return null;
        }
        catch
        {
            return null;
        }
    }

    private void EnforceStratifiedConcurrencyLimitLocked(int depth)
    {
        IReadOnlyList<WorkflowRunRecord> dbActive = _repository.ListRuns(
            carrierKind: WorkflowCarrierKind.Delegated,
            activeOnly: true,
            limit: 1000);

        int activeTotal = dbActive.Count + _inFlightSlotDepths.Count;
        int activeDepth1 = dbActive.Count(r => r.DelegationDepth <= 1)
            + _inFlightSlotDepths.Values.Count(d => d <= 1);

        if (activeTotal >= MaxConcurrentDelegations)
        {
            throw new GovernanceGateException(
                "DELEGATION_CONCURRENCY_LIMIT_REACHED",
                0,
                $"全局只读委派并发槽位已满（{activeTotal}/{MaxConcurrentDelegations}，Depth 1 上限 {MaxDepth1ConcurrentDelegations}，Depth 2 预留 {ReservedDepth2Slots}）。");
        }

        if (depth == 1 && activeDepth1 >= MaxDepth1ConcurrentDelegations)
        {
            throw new GovernanceGateException(
                "DELEGATION_DEPTH1_SLOT_LIMIT_REACHED",
                0,
                $"Depth 1 只读委派槽位已达上限（{activeDepth1}/{MaxDepth1ConcurrentDelegations}；全局上限 {MaxConcurrentDelegations}，已为 Depth 2 硬预留 {ReservedDepth2Slots} 槽防止嵌套死锁）。");
        }
    }

    private (long? MaxTokens, decimal? MaxCostUsd) ValidateAndSliceChildBudgetLocked(
        string rootRunId,
        long? requestedMaxTokens,
        decimal? requestedMaxCostUsd,
        CompiledWorkflowBudgets? graphBudgets)
    {
        WorkflowRunRecord? root = _repository.GetRun(rootRunId);
        if (root is null)
        {
            return (
                CombineStricterLimit(requestedMaxTokens, graphBudgets?.MaxTotalTokens),
                CombineStricterLimit(requestedMaxCostUsd, graphBudgets?.MaxEstimatedCostUsd));
        }

        if (root.BudgetExceededTriggered)
        {
            throw new GovernanceGateException(
                "DELEGATION_BUDGET_EXCEEDED",
                0,
                $"根委派运行 '{rootRunId}' 已触发预算超支，拒绝派发子委派。");
        }

        IReadOnlyList<WorkflowRunRecord> treeRuns = _repository.ListRunsByRootRunId(rootRunId, activeOnly: false);
        long consumedTokens = treeRuns.Sum(ComputeEffectiveBudgetTokens);
        decimal consumedCost = treeRuns.Sum(r => Math.Max(0m, r.TotalEstimatedCostUsd));

        long? childMaxTokens;
        if (root.AllocatedMaxTokens.HasValue)
        {
            long remainingTokens = Math.Max(0L, root.AllocatedMaxTokens.Value - consumedTokens);
            if (remainingTokens <= 0)
            {
                throw new GovernanceGateException(
                    "DELEGATION_BUDGET_EXCEEDED",
                    0,
                    $"根委派运行 '{rootRunId}' Token 预算已耗尽（已消耗 {consumedTokens}/{root.AllocatedMaxTokens.Value}），拒绝派发子委派。");
            }

            if (requestedMaxTokens.HasValue && requestedMaxTokens.Value > remainingTokens)
            {
                throw new GovernanceGateException(
                    "DELEGATION_BUDGET_EXCEEDED",
                    0,
                    $"子委派申请额度（{requestedMaxTokens.Value} tokens）超过根运行 '{rootRunId}' 剩余预算（{remainingTokens} tokens）。");
            }

            long upper = requestedMaxTokens ?? remainingTokens;
            childMaxTokens = CombineStricterLimit(upper, graphBudgets?.MaxTotalTokens);
            if (childMaxTokens.HasValue && childMaxTokens.Value > remainingTokens)
            {
                childMaxTokens = remainingTokens;
            }
        }
        else
        {
            childMaxTokens = CombineStricterLimit(requestedMaxTokens, graphBudgets?.MaxTotalTokens);
        }

        decimal? childMaxCostUsd;
        if (root.AllocatedMaxCostUsd.HasValue)
        {
            decimal remainingCost = Math.Max(0m, root.AllocatedMaxCostUsd.Value - consumedCost);
            if (remainingCost <= 0m)
            {
                throw new GovernanceGateException(
                    "DELEGATION_BUDGET_EXCEEDED",
                    0,
                    $"根委派运行 '{rootRunId}' 费用预算已耗尽（已消耗 ${consumedCost:0.####}/${root.AllocatedMaxCostUsd.Value:0.####}），拒绝派发子委派。");
            }

            if (requestedMaxCostUsd.HasValue && requestedMaxCostUsd.Value > remainingCost)
            {
                throw new GovernanceGateException(
                    "DELEGATION_BUDGET_EXCEEDED",
                    0,
                    $"子委派申请费用额度（${requestedMaxCostUsd.Value:0.####}）超过根运行 '{rootRunId}' 剩余预算（${remainingCost:0.####}）。");
            }

            decimal upperCost = requestedMaxCostUsd ?? remainingCost;
            childMaxCostUsd = CombineStricterLimit(upperCost, graphBudgets?.MaxEstimatedCostUsd);
            if (childMaxCostUsd.HasValue && childMaxCostUsd.Value > remainingCost)
            {
                childMaxCostUsd = remainingCost;
            }
        }
        else
        {
            childMaxCostUsd = CombineStricterLimit(requestedMaxCostUsd, graphBudgets?.MaxEstimatedCostUsd);
        }

        return (childMaxTokens, childMaxCostUsd);
    }

    private async Task<DelegatedUsageBackfillResult> EvaluateTreeBudgetAfterUsageUpdateAsync(
        string runId,
        CancellationToken cancellationToken)
    {
        bool selfExceeded = false;
        bool rootExceeded = false;
        long treeTokens = 0;
        decimal treeCost = 0m;
        string? rootRunId = null;
        string? reason = null;

        lock (_syncRoot)
        {
            WorkflowRunRecord? run = _repository.GetRun(runId);
            if (run is null)
            {
                return new DelegatedUsageBackfillResult(false, false, false, 0, 0m, []);
            }

            rootRunId = string.IsNullOrWhiteSpace(run.RootRunId) ? run.RunId : run.RootRunId;
            WorkflowRunRecord root = string.Equals(rootRunId, run.RunId, StringComparison.Ordinal)
                ? run
                : (_repository.GetRun(rootRunId) ?? run);

            IReadOnlyList<WorkflowRunRecord> treeRuns = _repository.ListRunsByRootRunId(rootRunId, activeOnly: false);
            treeTokens = treeRuns.Sum(ComputeEffectiveBudgetTokens);
            treeCost = treeRuns.Sum(r => Math.Max(0m, r.TotalEstimatedCostUsd));

            if (root.AllocatedMaxTokens.HasValue && treeTokens >= root.AllocatedMaxTokens.Value)
            {
                rootExceeded = true;
                reason = $"根委派树 '{rootRunId}' 累计有效 Token（未缓存输入+输出={treeTokens}）达到或超过总预算上限（{root.AllocatedMaxTokens.Value}），触发全树级联取消。";
            }
            else if (root.AllocatedMaxCostUsd.HasValue && treeCost >= root.AllocatedMaxCostUsd.Value)
            {
                rootExceeded = true;
                reason = $"根委派树 '{rootRunId}' 累计费用（${treeCost:0.####}）达到或超过总预算上限（${root.AllocatedMaxCostUsd.Value:0.####}），触发全树级联取消。";
            }
            else
            {
                long selfTokens = ComputeEffectiveBudgetTokens(run);
                decimal selfCost = Math.Max(0m, run.TotalEstimatedCostUsd);
                if (run.AllocatedMaxTokens.HasValue && selfTokens >= run.AllocatedMaxTokens.Value)
                {
                    selfExceeded = true;
                    reason = $"委派运行 '{runId}' 累计有效 Token（未缓存输入+输出={selfTokens}）达到或超过切片预算上限（{run.AllocatedMaxTokens.Value}）。";
                }
                else if (run.AllocatedMaxCostUsd.HasValue && selfCost >= run.AllocatedMaxCostUsd.Value)
                {
                    selfExceeded = true;
                    reason = $"委派运行 '{runId}' 累计费用（${selfCost:0.####}）达到或超过切片预算上限（${run.AllocatedMaxCostUsd.Value:0.####}）。";
                }
            }

            if (rootExceeded && !root.BudgetExceededTriggered)
            {
                root.BudgetExceededTriggered = true;
                root.UpdatedAtUtc = DateTimeOffset.UtcNow;
                _repository.UpdateRun(root);
            }
            else if (selfExceeded && !run.BudgetExceededTriggered)
            {
                run.BudgetExceededTriggered = true;
                run.UpdatedAtUtc = DateTimeOffset.UtcNow;
                _repository.UpdateRun(run);
            }
        }

        if (rootExceeded && rootRunId is not null)
        {
            IReadOnlyList<string> cancelled = await CancelRunAsync(rootRunId, reason, CancellationToken.None).ConfigureAwait(false);
            WorkflowRunRecord? cancelledRoot = GetRun(rootRunId);
            if (cancelledRoot is not null)
            {
                await TryNotifyCreatorOnTerminalAsync(cancelledRoot, CancellationToken.None).ConfigureAwait(false);
            }
            return new DelegatedUsageBackfillResult(true, true, true, treeTokens, treeCost, cancelled);
        }

        if (selfExceeded)
        {
            IReadOnlyList<string> cancelled = await CancelRunAsync(runId, reason, CancellationToken.None).ConfigureAwait(false);
            WorkflowRunRecord? cancelledRun = GetRun(runId);
            if (cancelledRun is not null)
            {
                await TryNotifyCreatorOnTerminalAsync(cancelledRun, CancellationToken.None).ConfigureAwait(false);
            }
            return new DelegatedUsageBackfillResult(true, true, false, treeTokens, treeCost, cancelled);
        }

        return new DelegatedUsageBackfillResult(true, false, false, treeTokens, treeCost, []);
    }

    /// <summary>
    /// 有效预算 Token 统计：扣除前缀缓存命中（<see cref="WorkflowRunRecord.TotalCachedTokens"/>），
    /// 仅统计未缓存新增输入 + 输出，避免多轮工具调用的高缓存命中率被按 100% 重复计费误杀。
    /// 当 <c>TotalCachedTokens == 0</c> 时与 <c>TotalInputTokens + TotalOutputTokens</c> 完全一致。
    /// </summary>
    internal static long ComputeEffectiveBudgetTokens(WorkflowRunRecord run)
    {
        long totalInput = Math.Max(0L, run.TotalInputTokens);
        long cached = Math.Clamp(run.TotalCachedTokens, 0L, totalInput);
        long uncachedInput = totalInput - cached;
        return uncachedInput + Math.Max(0L, run.TotalOutputTokens);
    }

    private (bool UseCallerDriven, IHarnessAdapter? ResolvedAdapter, string? Notice) ResolveDispatchStrategy(
        DelegatedWorkflowStartRequest request,
        CompiledWorkflowGraph graph,
        WorkflowStepExecutionRecord initialExec)
    {
        if (request.ForceCallerDriven)
        {
            return (
                true,
                null,
                "已显式指定 caller_driven 降级模式（effectiveDispatchMode=caller_driven_degraded, isolationGuarantee=best_effort），永不豁免 TaskBound Policy。");
        }

        if (_customStepLauncher is not null)
        {
            return (false, null, null);
        }

        string? preferredAdapter = request.AdapterName ?? initialExec.AdapterName;
        IHarnessAdapter? adapter = ResolveAvailableAdapter(preferredAdapter);
        if (adapter is not null)
        {
            return (false, adapter, null);
        }

        if (!request.CallerDrivenFallback)
        {
            throw new GovernanceGateException(
                "DELEGATED_ADAPTER_UNAVAILABLE",
                0,
                $"没有可用的受管 Harness 适配器来启动只读委派（请求适配器：{preferredAdapter ?? "auto"}），且未启用 caller_driven 降级。");
        }

        return (
            true,
            null,
            $"无可用受管 Harness 适配器（请求：{preferredAdapter ?? "auto"}），已显式降级为 caller_driven_degraded（isolationGuarantee=best_effort），绝不豁免 TaskBound Policy。");
    }

    private IHarnessAdapter? ResolveAvailableAdapter(string? adapterName)
    {
        if (_adapterRegistry is null)
        {
            return null;
        }

        if (!string.IsNullOrWhiteSpace(adapterName)
            && !string.Equals(adapterName.Trim(), "auto", StringComparison.OrdinalIgnoreCase))
        {
            return _adapterRegistry.TryResolve(adapterName.Trim(), out IHarnessAdapter? explicitAdapter)
                && explicitAdapter is not null
                && explicitAdapter.IsAvailable
                ? explicitAdapter
                : null;
        }

        return _adapterRegistry.GetAll().FirstOrDefault(a => a.IsAvailable);
    }

    private async Task<ManagedStepLaunchOutcome> TryLaunchCurrentManagedStepAsync(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        DelegatedRunRuntimeState runtimeState,
        IHarnessAdapter? adapterOverride,
        CancellationToken cancellationToken)
    {
        if (run.IsTerminal || string.IsNullOrWhiteSpace(run.CurrentStepId) || string.IsNullOrWhiteSpace(run.CurrentExecutionId))
        {
            return ManagedStepLaunchOutcome.Empty;
        }

        CompiledWorkflowStep? step = graph.FindStep(run.CurrentStepId);
        if (step is null || step.Kind is not (WorkflowStepKind.Agent or WorkflowStepKind.Decision))
        {
            return ManagedStepLaunchOutcome.Empty;
        }

        WorkflowStepExecutionRecord? exec = _repository.GetStepExecution(run.CurrentExecutionId);
        if (exec is null)
        {
            return ManagedStepLaunchOutcome.Empty;
        }

        ComposedWorkflowStepPrompt prompt = WorkflowPromptComposer.Compose(
            run,
            graph,
            step,
            BuildComposeOptions(run, graph, step, runtimeState));

        static string? RenderNonEmpty(string? raw, WorkflowTemplateContext templateCtx)
        {
            if (string.IsNullOrWhiteSpace(raw))
            {
                return null;
            }

            string rendered = WorkflowTemplateRenderer.Render(raw, templateCtx).Trim();
            return string.IsNullOrWhiteSpace(rendered) ? null : rendered;
        }

        AdapterLaunchResult? launched = null;
        string? renderedStepAdapter = RenderNonEmpty(step.Adapter, prompt.TemplateContext)
            ?? RenderNonEmpty(exec.AdapterName, prompt.TemplateContext);
        string? effectiveAdapterName = adapterOverride?.Name ?? renderedStepAdapter ?? run.AdapterName;
        string? renderedStepModel = RenderNonEmpty(step.Model, prompt.TemplateContext)
            ?? RenderNonEmpty(exec.Model, prompt.TemplateContext);
        string? resolvedStepModel = renderedStepModel ?? run.Model;
        List<WorkflowDiagnostic> diagnostics = [];

        if (_customStepLauncher is not null)
        {
            launched = await _customStepLauncher.LaunchStepAsync(
                new DelegatedStepLaunchContext(
                    run,
                    exec,
                    prompt,
                    runtimeState.WorkspacePath,
                    run.StorageDirPath ?? ResolveDelegationArtifactsDirectory(run.RunId),
                    effectiveAdapterName,
                    resolvedStepModel,
                    runtimeState.DirtyWorkspaceWarning),
                cancellationToken).ConfigureAwait(false);
        }
        else
        {
            List<IHarnessAdapter> candidates = BuildCandidateAdapters(adapterOverride, effectiveAdapterName);
            if (candidates.Count == 0)
            {
                if (!runtimeState.CallerDrivenFallback)
                {
                    throw new GovernanceGateException(
                        "DELEGATED_ADAPTER_UNAVAILABLE",
                        0,
                        $"当前无可用受管适配器承载委派运行 '{run.RunId}'（步骤 '{step.Id}'），且未启用 caller_driven 降级。");
                }

                lock (_syncRoot)
                {
                    _repository.ExecuteInTransaction(() =>
                    {
                        WorkflowRunRecord? latestRun = _repository.GetRun(run.RunId);
                        if (latestRun is not null && !latestRun.IsTerminal)
                        {
                            latestRun.EffectiveDispatchMode = DispatchModeCallerDrivenDegraded;
                            latestRun.IsolationGuarantee = IsolationBestEffort;
                            latestRun.UpdatedAtUtc = DateTimeOffset.UtcNow;
                            _repository.UpdateRun(latestRun);
                        }

                        return 0;
                    });
                }

                run.EffectiveDispatchMode = DispatchModeCallerDrivenDegraded;
                run.IsolationGuarantee = IsolationBestEffort;
                diagnostics.Add(new WorkflowDiagnostic(
                    "DELEGATED_CALLER_DRIVEN_DEGRADED",
                    $"推进步骤 '{step.Id}' 时无可用受管适配器，已诚实降级为 caller_driven_degraded（isolationGuarantee=best_effort），绝不豁免 TaskBound Policy。",
                    IsWarning: true));
                return new ManagedStepLaunchOutcome(DegradedToCallerDriven: true, Diagnostics: diagnostics);
            }

            if (candidates.Count > 0)
            {
                string effectiveRootRunId = string.IsNullOrWhiteSpace(run.RootRunId) ? run.RunId : run.RootRunId;
                DelegationLaunchContext delegationCtx = new()
                {
                    RunId = run.RunId,
                    RootRunId = effectiveRootRunId,
                    ParentRunId = run.ParentRunId,
                    DelegationDepth = run.DelegationDepth,
                    RepoId = runtimeState.RepoId,
                    WorkingDirectory = runtimeState.WorkspacePath
                };

                AdapterLaunchRequest launchReq = new()
                {
                    OwnerKind = LaunchOwnerKind.Delegation,
                    Task = null,
                    Delegation = delegationCtx,
                    SessionTitle = $"[WFD:{run.RunId}] {step.Id}",
                    Prompt = prompt.FullPrompt,
                    ExecutionMode = Enum_ExecutionMode.PlanOnly,
                    RepositoryRoot = runtimeState.RepoRoot ?? runtimeState.WorkspacePath,
                    WorktreePath = runtimeState.WorkspacePath,
                    ModelOverride = resolvedStepModel,
                    ReadOnlyModeKind = Enum_ReadOnlyModeKind.InteractiveCli,
                    PromptTempDirectory = run.StorageDirPath,
                    RepositoryId = runtimeState.RepoId,
                    Tags =
                    [
                        AdapterConsts.TAG_AGENT_BOARD,
                        $"wfd-{run.RunId}",
                        $"wfd-root-{effectiveRootRunId}",
                        $"wfd-depth-{run.DelegationDepth}"
                    ]
                };

                string? requestedModel = resolvedStepModel;
                AdapterLaunchDegradedException? lastDegradedEx = null;
                foreach (IHarnessAdapter candidate in candidates)
                {
                    string? candidateModel = requestedModel;
                    if (!string.IsNullOrWhiteSpace(candidateModel)
                        && UserModelTiersConfig.TryNormalizeTierKey(candidateModel, out string normalizedTierKey))
                    {
                        candidateModel = candidate.ResolveUnconfiguredTierFallback(normalizedTierKey, candidateModel);
                    }

                    AdapterLaunchRequest candidateLaunchReq = new()
                    {
                        OwnerKind = launchReq.OwnerKind,
                        Task = launchReq.Task,
                        Delegation = launchReq.Delegation,
                        SessionTitle = launchReq.SessionTitle,
                        Prompt = launchReq.Prompt,
                        ExecutionMode = launchReq.ExecutionMode,
                        RepositoryRoot = launchReq.RepositoryRoot,
                        WorktreePath = launchReq.WorktreePath,
                        ModelOverride = candidateModel,
                        ReadOnlyModeKind = launchReq.ReadOnlyModeKind,
                        PromptTempDirectory = launchReq.PromptTempDirectory,
                        RepositoryId = launchReq.RepositoryId,
                        Tags = launchReq.Tags
                    };

                    try
                    {
                        launched = await candidate.LaunchSessionAsync(candidateLaunchReq, cancellationToken).ConfigureAwait(false);
                        effectiveAdapterName = candidate.Name;
                        break;
                    }
                    catch (AdapterLaunchDegradedException ex)
                    {
                        lastDegradedEx = ex;
                        diagnostics.Add(new WorkflowDiagnostic(
                            ex.ErrorCode,
                            $"适配器 '{candidate.Name}' 无法承载委派 '{run.RunId}'（{ex.ErrorCode}）：{ex.Message}",
                            IsWarning: true));
                        _logger?.LogWarning(
                            "委派运行 {RunId} 尝试适配器 {Adapter} 触发结构化降级 {ErrorCode}，将继续路由其他可用适配器或诚实降级：{Message}",
                            run.RunId,
                            candidate.Name,
                            ex.ErrorCode,
                            ex.Message);
                    }
                }

                if (launched is null && lastDegradedEx is not null)
                {
                    if (!runtimeState.CallerDrivenFallback)
                    {
                        throw new GovernanceGateException(
                            lastDegradedEx.ErrorCode,
                            0,
                            $"{lastDegradedEx.Message}（无其他可用受管适配器且未启用 caller_driven 降级）");
                    }

                    lock (_syncRoot)
                    {
                        _repository.ExecuteInTransaction(() =>
                        {
                            WorkflowRunRecord? latestRun = _repository.GetRun(run.RunId);
                            if (latestRun is not null && !latestRun.IsTerminal)
                            {
                                latestRun.EffectiveDispatchMode = DispatchModeCallerDrivenDegraded;
                                latestRun.IsolationGuarantee = IsolationBestEffort;
                                latestRun.UpdatedAtUtc = DateTimeOffset.UtcNow;
                                _repository.UpdateRun(latestRun);
                            }

                            return 0;
                        });
                    }

                    run.EffectiveDispatchMode = DispatchModeCallerDrivenDegraded;
                    run.IsolationGuarantee = IsolationBestEffort;
                    diagnostics.Add(new WorkflowDiagnostic(
                        "DELEGATED_CALLER_DRIVEN_DEGRADED",
                        $"因 {lastDegradedEx.ErrorCode} 且无其他可用受管适配器，已诚实降级为 caller_driven_degraded（isolationGuarantee=best_effort），绝不豁免 TaskBound Policy。",
                        IsWarning: true));
                    return new ManagedStepLaunchOutcome(DegradedToCallerDriven: true, Diagnostics: diagnostics);
                }
            }
        }

        if (launched is not null && !string.IsNullOrWhiteSpace(launched.SessionId))
        {
            bool boundToActiveRun = false;
            lock (_syncRoot)
            {
                _repository.ExecuteInTransaction(() =>
                {
                    WorkflowRunRecord? latestRun = _repository.GetRun(run.RunId);
                    WorkflowStepExecutionRecord? latestExec = _repository.GetStepExecution(exec.ExecutionId);
                    if (latestRun is not null && !latestRun.IsTerminal)
                    {
                        latestRun.SessionId = launched.SessionId;
                        latestRun.AdapterName = effectiveAdapterName ?? latestRun.AdapterName;
                        latestRun.UpdatedAtUtc = DateTimeOffset.UtcNow;
                        _repository.UpdateRun(latestRun);
                        run.SessionId = latestRun.SessionId;
                        run.AdapterName = latestRun.AdapterName;
                        boundToActiveRun = true;

                        if (latestExec is not null && !latestExec.EndedAtUtc.HasValue)
                        {
                            latestExec.SessionId = launched.SessionId;
                            latestExec.AdapterName = effectiveAdapterName ?? latestExec.AdapterName;
                            _repository.UpdateStepExecution(latestExec);
                        }
                    }

                    return 0;
                });
            }

            if (!boundToActiveRun)
            {
                await TryCancelLiveAdapterSessionAsync(effectiveAdapterName, launched.SessionId, CancellationToken.None)
                    .ConfigureAwait(false);
            }
        }

        return new ManagedStepLaunchOutcome(DegradedToCallerDriven: false, Diagnostics: diagnostics);
    }

    private List<IHarnessAdapter> BuildCandidateAdapters(IHarnessAdapter? adapterOverride, string? preferredAdapterName)
    {
        List<IHarnessAdapter> candidates = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);

        if (adapterOverride is not null && adapterOverride.IsAvailable && seen.Add(adapterOverride.Name))
        {
            candidates.Add(adapterOverride);
        }

        IHarnessAdapter? preferred = ResolveAvailableAdapter(preferredAdapterName);
        if (preferred is not null && seen.Add(preferred.Name))
        {
            candidates.Add(preferred);
        }

        if (_adapterRegistry is not null)
        {
            foreach (IHarnessAdapter fallback in _adapterRegistry.GetAll())
            {
                if (fallback.IsAvailable && seen.Add(fallback.Name))
                {
                    candidates.Add(fallback);
                }
            }
        }

        return candidates;
    }

    private async Task<bool> IsManagedSessionStillAliveAsync(
        WorkflowRunRecord run,
        HashSet<string>? preProbedAdapters,
        CancellationToken cancellationToken)
    {
        if (!string.Equals(run.EffectiveDispatchMode, DispatchModeManaged, StringComparison.Ordinal)
            || string.IsNullOrWhiteSpace(run.SessionId)
            || string.IsNullOrWhiteSpace(run.AdapterName)
            || _adapterRegistry is null)
        {
            return false;
        }

        // 已超过硬超时上限的托管委派不再重挂，直接由启动恢复收口。
        TimeSpan runTimeout = ResolveHardTimeoutForRun(run.RunId);
        if (runTimeout > TimeSpan.Zero && (DateTimeOffset.UtcNow - run.CreatedAtUtc) >= runTimeout)
        {
            return false;
        }

        if (!_adapterRegistry.TryResolve(run.AdapterName, out IHarnessAdapter? adapter) || adapter is null)
        {
            return false;
        }

        // 防止启动抢跑：例如 Paseo 启动冷态缓存 IsAvailable=false 时，先触发一次有界 ProbeAsync（5s）再判活。
        if (!adapter.IsAvailable &&
            adapter is IProbeableHarnessAdapter probeable &&
            (preProbedAdapters is null || preProbedAdapters.Add(adapter.Name)))
        {
            await TryProbeAdapterBeforeRecoveryAsync(probeable, adapter.Name, cancellationToken).ConfigureAwait(false);
        }

        if (!adapter.IsAvailable)
        {
            return false;
        }

        try
        {
            AdapterSessionStatus status = await adapter.GetSessionStatusAsync(run.SessionId, cancellationToken).ConfigureAwait(false);
            // 未归档且未超硬超时的 Running / Idle（含重启后可恢复持久化会话）均视为存活重挂 _runtimeStates，交由后续监控循环管理。
            return status.RunState is Enum_SessionRunState.Running or Enum_SessionRunState.Idle;
        }
        catch
        {
            return false;
        }
    }

    private async Task TryProbeAdapterBeforeRecoveryAsync(
        IProbeableHarnessAdapter probeable,
        string adapterName,
        CancellationToken cancellationToken)
    {
        TimeSpan timeout = StartupAdapterProbeTimeout > TimeSpan.Zero
            ? StartupAdapterProbeTimeout
            : TimeSpan.FromSeconds(5);
        using CancellationTokenSource probeCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        probeCts.CancelAfter(timeout);
        try
        {
            await probeable.ProbeAsync(clearOnFailure: false, probeCts.Token).ConfigureAwait(false);
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception ex)
        {
            _logger?.LogDebug(
                ex,
                "Delegated 启动恢复预探活适配器 {Adapter} 失败或超时（>{TimeoutSeconds:0.#}s），将按当前可用态继续判活。",
                adapterName,
                timeout.TotalSeconds);
        }
    }

    private async Task FinalizeCancelledTargetsAsync(
        List<(string RunId, string RootRunId, string? AdapterName, string? SessionId)> cancelledTargets,
        string? rootRunIdForNotify,
        List<string> prunedRunIds,
        CancellationToken cancellationToken)
    {
        // 终态已提交：取消后清理与通知免疫调用方 CancellationToken，
        // 严格按 NotifyWaitHub -> ReleaseRunResources -> NotifyCreator -> CancelLiveAdapterSession 排序。
        _ = cancellationToken;
        CancellationToken terminalCt = CancellationToken.None;

        if (cancelledTargets.Count > 0)
        {
            _waitHub.NotifyRunsChanged(cancelledTargets.Select(t => t.RunId), rootRunIdForNotify);
            _notifier?.NotifyChanged($"delegated_run_cancelled:{cancelledTargets[0].RunId}");
        }

        try
        {
            foreach ((string id, _, _, _) in cancelledTargets)
            {
                try
                {
                    await ReleaseRunResourcesAsync(id, terminalCt).ConfigureAwait(false);
                }
                catch (Exception ex)
                {
                    _logger?.LogWarning(ex, "取消委派运行 {RunId} 释放资源失败，继续清理其余目标。", id);
                }
            }

            await CleanupPrunedDelegationDirectoriesAsync(prunedRunIds, terminalCt).ConfigureAwait(false);

            foreach ((string id, _, _, _) in cancelledTargets)
            {
                try
                {
                    WorkflowRunRecord? snap = GetRun(id);
                    if (snap is not null)
                    {
                        await TryNotifyCreatorOnTerminalAsync(snap, terminalCt).ConfigureAwait(false);
                    }
                }
                catch (Exception ex)
                {
                    _logger?.LogWarning(ex, "取消委派运行 {RunId} 回调发起者失败，继续清理其余目标。", id);
                }
            }
        }
        finally
        {
            foreach ((string _, string _, string? adapterName, string? sessionId) in cancelledTargets)
            {
                try
                {
                    await TryCancelLiveAdapterSessionAsync(adapterName, sessionId, terminalCt).ConfigureAwait(false);
                }
                catch (Exception ex)
                {
                    _logger?.LogWarning(ex, "取消委派会话 {SessionId}（{Adapter}）时出现异常，继续清理其余会话。", sessionId, adapterName);
                }
            }
        }
    }

    private async Task TryCancelLiveAdapterSessionAsync(
        string? adapterName,
        string? sessionId,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(adapterName) || string.IsNullOrWhiteSpace(sessionId) || _adapterRegistry is null)
        {
            return;
        }

        if (!_adapterRegistry.TryResolve(adapterName, out IHarnessAdapter? adapter) || adapter is null || !adapter.IsAvailable)
        {
            return;
        }

        try
        {
            await adapter.CancelSessionAsync(sessionId, cancellationToken).ConfigureAwait(false);
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            _logger?.LogWarning(ex, "取消委派会话 {SessionId}（{Adapter}）失败。", sessionId, adapterName);
        }

        if (adapter.Capabilities.SupportsInterruptWithoutArchive)
        {
            await TryArchiveAdapterSessionAsync(adapter, sessionId, cancellationToken).ConfigureAwait(false);
        }
    }

    private async Task ArchiveRunAdapterSessionsAsync(
        WorkflowRunRecord? run,
        IReadOnlyList<WorkflowStepExecutionRecord> executions,
        CancellationToken cancellationToken)
    {
        if (_adapterRegistry is null)
        {
            return;
        }

        HashSet<(string Adapter, string SessionId)> targets = [];
        if (run is not null &&
            !string.IsNullOrWhiteSpace(run.AdapterName) &&
            !string.IsNullOrWhiteSpace(run.SessionId))
        {
            targets.Add((run.AdapterName.Trim(), run.SessionId.Trim()));
        }

        foreach (WorkflowStepExecutionRecord exec in executions)
        {
            string? adapterName = !string.IsNullOrWhiteSpace(exec.AdapterName) ? exec.AdapterName : run?.AdapterName;
            if (!string.IsNullOrWhiteSpace(adapterName) && !string.IsNullOrWhiteSpace(exec.SessionId))
            {
                targets.Add((adapterName.Trim(), exec.SessionId.Trim()));
            }
        }

        foreach ((string adapterName, string sessionId) in targets)
        {
            if (_adapterRegistry.TryResolve(adapterName, out IHarnessAdapter? adapter) && adapter is not null && adapter.IsAvailable)
            {
                await TryArchiveAdapterSessionAsync(adapter, sessionId, cancellationToken).ConfigureAwait(false);
            }
        }
    }

    private async Task TryArchiveAdapterSessionAsync(
        IHarnessAdapter adapter,
        string sessionId,
        CancellationToken cancellationToken)
    {
        try
        {
            await adapter.ArchiveSessionAsync(sessionId, archived: true, cancellationToken).ConfigureAwait(false);
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            _logger?.LogWarning(ex, "归档清理委派会话 {SessionId}（{Adapter}）失败。", sessionId, adapter.Name);
        }
    }

    private async Task ReleaseRunResourcesAsync(string runId, CancellationToken cancellationToken)
    {
        _amendmentLocks.TryRemove(runId, out _);

        if (!_runtimeStates.TryRemove(runId, out DelegatedRunRuntimeState? state))
        {
            return;
        }

        if (state.ReadOnlyGuard is not null)
        {
            state.ReadOnlyGuard.ClearReadOnlyWorkspaceBaseline(ReadOnlyBaselineOwnerKey.ForDelegation(runId));
        }

        BoardRepositoryContext? repoCtx = ResolveRepositoryContext(state.RepoId);
        if (state.HoldsInPlaceReadLease && repoCtx is not null)
        {
            // 锁外通知：末位读租约释放将经 BoardChangeNotifier 广播 inplace_read_lease_released
            repoCtx.InPlaceReadLeaseRegistry.Release(runId);
        }

        if (state.UsesSharedRoWorktree)
        {
            await ReleaseSharedRoWorktreeRefAsync(
                runId,
                state.RootRunId,
                repoCtx?.Config.RepositoryRoot ?? state.RepoRoot,
                repoCtx?.Config,
                cancellationToken).ConfigureAwait(false);
        }
    }

    private async Task ReleaseWorkspaceAcquisitionOnStartFailureAsync(
        string runId,
        string rootRunId,
        BoardRepositoryContext? repoCtx,
        WorkspaceAcquisitionOutcome acquired)
    {
        if (acquired.ReadOnlyGuard is not null)
        {
            acquired.ReadOnlyGuard.ClearReadOnlyWorkspaceBaseline(ReadOnlyBaselineOwnerKey.ForDelegation(runId));
        }

        if (acquired.HoldsInPlaceReadLease && repoCtx is not null)
        {
            repoCtx.InPlaceReadLeaseRegistry.Release(runId);
        }

        if (acquired.UsesSharedRoWorktree)
        {
            await ReleaseSharedRoWorktreeRefAsync(
                runId,
                rootRunId,
                repoCtx?.Config.RepositoryRoot,
                repoCtx?.Config,
                CancellationToken.None).ConfigureAwait(false);
        }
    }

    private List<WorkflowStepExecutionRecord> AutoDriveDeterministicStepsInTransaction(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        WorkflowStepExecutionRecord? currentExecution,
        DateTimeOffset now)
    {
        List<WorkflowStepExecutionRecord> autoAdvanced = [];
        WorkflowStepExecutionRecord? activeExec = currentExecution;
        int guard = 0;

        while (!run.IsTerminal
            && activeExec is not null
            && !string.IsNullOrWhiteSpace(run.CurrentStepId)
            && !string.IsNullOrWhiteSpace(run.CurrentStepToken)
            && guard++ < 64)
        {
            CompiledWorkflowStep step = graph.GetStepRequired(run.CurrentStepId);

            if ((step.Kind is WorkflowStepKind.Agent or WorkflowStepKind.Approval)
                && !string.IsNullOrWhiteSpace(step.When)
                && !WorkflowGuardEvaluator.EvaluateWhenCondition(run, graph, step))
            {
                WorkflowAdvanceResult skipAdv = _engine.SkipCurrentStep(
                    run,
                    activeExec,
                    graph,
                    $"步骤 '{step.Id}' 因 when 条件（{step.When}）未满足自动跳过。",
                    now);
                if (!skipAdv.Succeeded)
                {
                    break;
                }

                if (skipAdv.CompletedExecution is not null)
                {
                    _repository.UpdateStepExecution(skipAdv.CompletedExecution);
                    autoAdvanced.Add(skipAdv.CompletedExecution);
                }

                if (skipAdv.NextExecution is not null)
                {
                    _repository.InsertStepExecution(skipAdv.NextExecution);
                }

                _repository.UpdateRun(run);
                activeExec = skipAdv.NextExecution;
                continue;
            }

            if (step.Kind == WorkflowStepKind.Deliver && step.DeliverMode == WorkflowDeliverMode.Complete)
            {
                WorkflowAdvanceResult deliverAdv = _engine.Advance(run, activeExec, graph, new WorkflowAdvanceRequest
                {
                    StepToken = run.CurrentStepToken,
                    ExpectedStepId = step.Id,
                    Succeeded = true,
                    Summary = "只读委派工作流已完成。",
                    NowUtc = now
                });
                if (!deliverAdv.Succeeded)
                {
                    break;
                }

                if (deliverAdv.CompletedExecution is not null)
                {
                    _repository.UpdateStepExecution(deliverAdv.CompletedExecution);
                    autoAdvanced.Add(deliverAdv.CompletedExecution);
                }

                _repository.UpdateRun(run);
                activeExec = deliverAdv.NextExecution;
                continue;
            }

            if (step.Kind == WorkflowStepKind.Verify && step.VerifyMode == WorkflowVerifyMode.Check)
            {
                IReadOnlyList<WorkflowStepExecutionRecord> allExecs = _repository.GetStepExecutions(run.RunId);
                WorkflowTemplateContext tplCtx = WorkflowPromptComposer.BuildTemplateContext(run, graph, step);
                WorkflowExecutionHistoryScan scan = WorkflowExitConditionHelper.ScanExecutionHistory(
                    allExecs,
                    graph,
                    activeExec.ExecutionId,
                    step.Id);
                WorkflowSubmissionInputs sub = WorkflowExitConditionHelper.ExtractSubmissionInputs(
                    isExitMode: false,
                    null,
                    null,
                    null,
                    null,
                    null,
                    explicitVerdictHint: null,
                    fallbackVerdict: scan.LatestCompleted?.Verdict,
                    scan.LatestCompleted,
                    composedForExit: null);

                WorkflowCheckResult checkRes = WorkflowGuardEvaluator.EvaluateCheckStep(step, new WorkflowCheckEvaluationContext
                {
                    TemplateContext = tplCtx,
                    CarrierKind = WorkflowCarrierKind.Delegated,
                    StorageDirPath = run.StorageDirPath,
                    HasActiveWorkspace = false,
                    ExplicitVerdict = sub.ExplicitVerdict,
                    StepFields = sub.Fields,
                    StepOutputText = sub.OutputText,
                    DefaultArtifactPath = sub.DefaultArtifactPath,
                    CurrentSessionId = activeExec.SessionId ?? run.SessionId,
                    StepSessionIds = scan.StepSessionIds,
                    StepAuditorIds = scan.StepAuditorIds,
                    PreviousAuditorIds = scan.PreviousAuditorIds
                });

                WorkflowAdvanceResult checkAdv = _engine.Advance(run, activeExec, graph, new WorkflowAdvanceRequest
                {
                    StepToken = run.CurrentStepToken,
                    ExpectedStepId = step.Id,
                    Succeeded = checkRes.Passed,
                    Verdict = checkRes.Verdict,
                    Summary = checkRes.Summary,
                    ArtifactPath = checkRes.ResolvedArtifactPath,
                    Error = checkRes.Passed ? null : checkRes.Summary,
                    NowUtc = now
                });
                if (!checkAdv.Succeeded)
                {
                    break;
                }

                if (checkAdv.CompletedExecution is not null)
                {
                    _repository.UpdateStepExecution(checkAdv.CompletedExecution);
                    autoAdvanced.Add(checkAdv.CompletedExecution);
                }

                if (checkAdv.NextExecution is not null)
                {
                    _repository.InsertStepExecution(checkAdv.NextExecution);
                }

                _repository.UpdateRun(run);
                activeExec = checkAdv.NextExecution;
                continue;
            }

            break;
        }

        return autoAdvanced;
    }

    private void CancelSingleRunInTransaction(WorkflowRunRecord run, string reason, DateTimeOffset now)
    {
        if (!string.IsNullOrWhiteSpace(run.CurrentExecutionId))
        {
            WorkflowStepExecutionRecord? curExec = _repository.GetStepExecution(run.CurrentExecutionId);
            if (curExec is not null && !curExec.EndedAtUtc.HasValue)
            {
                curExec.Status = WorkflowStepExecutionStatus.Cancelled;
                curExec.Verdict = "cancelled";
                curExec.Error = reason;
                curExec.EndedAtUtc = now;
                _repository.UpdateStepExecution(curExec);
            }
        }

        foreach (WorkflowActiveParallelBranch branch in run.ActiveParallelBranches)
        {
            if (!branch.IsTerminal)
            {
                WorkflowStepExecutionRecord? bExec = _repository.GetStepExecution(branch.ExecutionId);
                if (bExec is not null && !bExec.EndedAtUtc.HasValue)
                {
                    bExec.Status = WorkflowStepExecutionStatus.Cancelled;
                    bExec.Verdict = "cancelled";
                    bExec.Error = reason;
                    bExec.EndedAtUtc = now;
                    _repository.UpdateStepExecution(bExec);
                }
            }
        }

        run.ActiveParallelBranches.Clear();
        run.Status = WorkflowRunStatus.Cancelled;
        run.CurrentStepToken = null;
        run.ApprovalNonce = null;
        run.LastError = reason;
        run.OutcomeSummary = reason;
        run.UpdatedAtUtc = now;
        run.CompletedAtUtc = now;
        _repository.UpdateRun(run);
    }

    private (string? AdapterName, string? SessionId) ResolveActiveAdapterAndSessionInTransaction(WorkflowRunRecord run)
    {
        if (!string.IsNullOrWhiteSpace(run.CurrentExecutionId))
        {
            WorkflowStepExecutionRecord? exec = _repository.GetStepExecution(run.CurrentExecutionId);
            if (!string.IsNullOrWhiteSpace(exec?.SessionId))
            {
                string? adapterName = !string.IsNullOrWhiteSpace(exec.AdapterName) ? exec.AdapterName : run.AdapterName;
                return (adapterName, exec.SessionId);
            }
        }

        return (run.AdapterName, run.SessionId);
    }

    private static List<WorkflowRunRecord> CollectRunAndActiveDescendants(
        WorkflowRunRecord target,
        IReadOnlyList<WorkflowRunRecord> treeRuns)
    {
        List<WorkflowRunRecord> result = [target];
        HashSet<string> included = new(StringComparer.Ordinal) { target.RunId };
        bool added = true;
        while (added)
        {
            added = false;
            foreach (WorkflowRunRecord candidate in treeRuns)
            {
                if (!included.Contains(candidate.RunId)
                    && !string.IsNullOrWhiteSpace(candidate.ParentRunId)
                    && included.Contains(candidate.ParentRunId))
                {
                    included.Add(candidate.RunId);
                    result.Add(candidate);
                    added = true;
                }
            }
        }

        return result;
    }

    private static List<WorkflowRunRecord> CollectDescendants(
        string parentRunId,
        IReadOnlyList<WorkflowRunRecord> treeRuns)
    {
        HashSet<string> ancestors = new(StringComparer.Ordinal) { parentRunId };
        List<WorkflowRunRecord> descendants = [];
        bool added = true;
        while (added)
        {
            added = false;
            foreach (WorkflowRunRecord candidate in treeRuns)
            {
                if (!ancestors.Contains(candidate.RunId)
                    && !string.IsNullOrWhiteSpace(candidate.ParentRunId)
                    && ancestors.Contains(candidate.ParentRunId))
                {
                    ancestors.Add(candidate.RunId);
                    descendants.Add(candidate);
                    added = true;
                }
            }
        }

        return descendants;
    }

    private List<string> PruneTerminalRecordsInTransaction(DateTimeOffset now)
    {
        List<string> pruned = _repository.PruneTerminalRuns(
            WorkflowCarrierKind.Delegated,
            MaxRetainedTerminalRuns,
            TerminalRunRetention,
            now).ToList();

        foreach (string prunedRunId in pruned)
        {
            _amendmentLocks.TryRemove(prunedRunId, out _);
            _terminalNotificationSent.TryRemove(prunedRunId, out _);
        }

        return pruned;
    }

    public void Dispose()
    {
        if (Interlocked.Exchange(ref _disposed, 1) != 0)
        {
            return;
        }

        _roWorktreeGate.RetireAndDisposeIfUnreferenced();
    }

    private async Task<RoWorktreeGateLease> EnterRoWorktreeGateAsync(CancellationToken cancellationToken)
    {
        if (!_roWorktreeGate.TryAddRef())
        {
            throw new ObjectDisposedException(nameof(DelegatedWorkflowService));
        }

        bool entered = false;
        try
        {
            await _roWorktreeGate.WaitAsync(cancellationToken).ConfigureAwait(false);
            entered = true;
            return new RoWorktreeGateLease(_roWorktreeGate);
        }
        finally
        {
            if (!entered)
            {
                _roWorktreeGate.ReleaseRef();
            }
        }
    }

    private sealed class RoWorktreeGateLease(RefCountedAsyncLock gate) : IDisposable
    {
        private RefCountedAsyncLock? _gate = gate;

        public void Dispose()
        {
            RefCountedAsyncLock? gate = Interlocked.Exchange(ref _gate, null);
            if (gate is null)
            {
                return;
            }

            try
            {
                gate.ReleaseSemaphore();
            }
            finally
            {
                gate.ReleaseRef();
            }
        }
    }

    private async Task CleanupPrunedDelegationDirectoriesAsync(
        IReadOnlyList<string> prunedRunIds,
        CancellationToken cancellationToken)
    {
        foreach (string runId in prunedRunIds)
        {
            if (_sharedRoWorktrees.ContainsKey(runId))
            {
                continue;
            }

            try
            {
                string dir = ResolveDelegationDirectory(runId);
                string roPath = Path.Combine(dir, "ro-worktree");
                if (Directory.Exists(roPath))
                {
                    using (await EnterRoWorktreeGateAsync(cancellationToken).ConfigureAwait(false))
                    {
                        if (!_sharedRoWorktrees.ContainsKey(runId) && Directory.Exists(roPath))
                        {
                            string? repoRoot = TryResolveGitRepoRootFromWorktreePointer(roPath);
                            await ForceRemoveAndPruneGitWorktreeAsync(repoRoot ?? string.Empty, roPath, config: null, cancellationToken)
                                .ConfigureAwait(false);
                        }
                    }
                }

                TryDeleteDirectoryRecursive(dir);
            }
            catch
            {
                // 清理历史目录失败不影响主流程。
            }
        }
    }

    private static void TryDeleteDirectoryRecursive(string path)
    {
        if (string.IsNullOrWhiteSpace(path) || !Directory.Exists(path))
        {
            return;
        }

        try
        {
            foreach (string file in Directory.EnumerateFiles(path, "*", SearchOption.AllDirectories))
            {
                try
                {
                    File.SetAttributes(file, FileAttributes.Normal);
                }
                catch
                {
                    // 忽略单文件属性修改异常。
                }
            }

            Directory.Delete(path, recursive: true);
        }
        catch
        {
            // 忽略目录删除瞬时异常。
        }
    }

    private ComposedWorkflowStepPrompt? TryComposeCurrentStep(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        DelegatedRunRuntimeState? runtimeState)
    {
        if (run.IsTerminal || string.IsNullOrWhiteSpace(run.CurrentStepId))
        {
            return null;
        }

        CompiledWorkflowStep? step = graph.FindStep(run.CurrentStepId);
        if (step is null)
        {
            return null;
        }

        return WorkflowPromptComposer.Compose(run, graph, step, BuildComposeOptions(run, graph, step, runtimeState));
    }

    private WorkflowPromptComposeOptions BuildComposeOptions(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        DelegatedRunRuntimeState? runtimeState)
    {
        (string? stepAdapter, _) = WorkflowPromptComposer.RenderStepRouting(run, graph, step);
        string? effectiveAdapter = !string.IsNullOrWhiteSpace(stepAdapter) ? stepAdapter : run.AdapterName;
        HarnessPromptProfile profile = ResolvePromptProfile(effectiveAdapter);
        IReadOnlyList<TaskSteeringNote>? amendmentNotes = LoadDelegationAmendmentsAsSteeringNotes(run);

        return new WorkflowPromptComposeOptions
        {
            AuditSubagentGuidance = !string.IsNullOrWhiteSpace(profile.AuditSubagentGuidance)
                ? profile.AuditSubagentGuidance
                : WorkflowPromptComposeOptions.DefaultAuditSubagentGuidance,
            SubagentGuidance = profile.SubagentGuidance ?? string.Empty,
            TaskWorktreePath = runtimeState?.WorkspacePath,
            SteeringNotes = amendmentNotes
        };
    }

    private void EnsureAmendmentsPathOutsideWorkspace(
        string amendmentsPath,
        string? workspacePath,
        string? repoRoot,
        string? ctxRepoRoot)
    {
        if (!OrchestratorAccessGuard.IsPathWithinDirectory(amendmentsPath, DelegationsRootDirectory))
        {
            throw new InvalidOperationException(
                $"AMENDMENTS_PATH_OUTSIDE_DELEGATIONS_ROOT: 补充需求文件 '{amendmentsPath}' 必须位于仓外委派目录 '{DelegationsRootDirectory}' 内。");
        }

        string?[] forbiddenDirs = [workspacePath, repoRoot, ctxRepoRoot];
        foreach (string? forbidden in forbiddenDirs)
        {
            if (!string.IsNullOrWhiteSpace(forbidden)
                && OrchestratorAccessGuard.IsPathWithinDirectory(amendmentsPath, forbidden))
            {
                throw new InvalidOperationException(
                    $"AMENDMENTS_PATH_INSIDE_WORKSPACE: 禁止将补充需求文件 '{amendmentsPath}' 写入仓库工作区 '{forbidden}' 内（防止破坏只读工作区基线）。");
            }
        }
    }

    private int AppendAmendmentAtomically(
        string runId,
        string artifactsDir,
        string amendmentsPath,
        string message,
        string actor)
    {
        Lock fileLock = _amendmentLocks.GetOrAdd(runId, static _ => new Lock());
        lock (fileLock)
        {
            Directory.CreateDirectory(artifactsDir);
            string existing = File.Exists(amendmentsPath)
                ? File.ReadAllText(amendmentsPath, Encoding.UTF8)
                : string.Empty;

            int sequence = CountAmendmentEntries(existing) + 1;
            string timestamp = DateTimeOffset.UtcNow.ToString("yyyy-MM-ddTHH:mm:ssZ");

            StringBuilder sb = new(existing.Length + message.Length + 128);
            if (!string.IsNullOrWhiteSpace(existing))
            {
                sb.Append(existing.TrimEnd());
                sb.AppendLine();
                sb.AppendLine();
            }

            sb.Append("### [Amendment #")
                .Append(sequence)
                .Append("] ")
                .Append(timestamp)
                .Append(" | actor: ")
                .AppendLine(actor);
            sb.AppendLine(message);

            string tmpPath = $"{amendmentsPath}.{Guid.NewGuid():N}.tmp";
            File.WriteAllText(tmpPath, sb.ToString(), new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
            File.Move(tmpPath, amendmentsPath, overwrite: true);
            return sequence;
        }
    }

    private static int CountAmendmentEntries(string content)
    {
        if (string.IsNullOrWhiteSpace(content))
        {
            return 0;
        }

        int count = 0;
        const string marker = "### [Amendment #";
        int idx = 0;
        while ((idx = content.IndexOf(marker, idx, StringComparison.Ordinal)) >= 0)
        {
            count++;
            idx += marker.Length;
        }

        return count;
    }

    private IReadOnlyList<TaskSteeringNote>? LoadDelegationAmendmentsAsSteeringNotes(WorkflowRunRecord run)
    {
        List<TaskSteeringNote> notes = [];

        // Depth 2 子委派同时继承父级委派运行的 amendments.md（放在自身补充需求之前，保持时间序）
        if (!string.IsNullOrWhiteSpace(run.ParentRunId))
        {
            string? parentAmendments = TryReadBoundedAmendmentsFile(ResolveDelegationArtifactsDirectory(run.ParentRunId));
            if (!string.IsNullOrWhiteSpace(parentAmendments))
            {
                notes.Add(new TaskSteeringNote
                {
                    Id = 1,
                    WorkflowRunId = run.ParentRunId,
                    Author = $"delegation:{run.ParentRunId}",
                    Content = $"[父委派 {run.ParentRunId} 补充需求]\n{parentAmendments}",
                    CreatedAtUtc = DateTimeOffset.UtcNow
                });
            }
        }

        string selfArtifactsDir = !string.IsNullOrWhiteSpace(run.StorageDirPath)
            ? run.StorageDirPath
            : ResolveDelegationArtifactsDirectory(run.RunId);
        string? selfAmendments = TryReadBoundedAmendmentsFile(selfArtifactsDir);
        if (!string.IsNullOrWhiteSpace(selfAmendments))
        {
            notes.Add(new TaskSteeringNote
            {
                Id = notes.Count + 1,
                WorkflowRunId = run.RunId,
                Author = $"delegation:{run.RunId}",
                Content = selfAmendments,
                CreatedAtUtc = DateTimeOffset.UtcNow
            });
        }

        return notes.Count > 0 ? notes : null;
    }

    private static string? TryReadBoundedAmendmentsFile(string? artifactsDir)
    {
        if (string.IsNullOrWhiteSpace(artifactsDir))
        {
            return null;
        }

        try
        {
            string path = Path.Combine(artifactsDir, AmendmentsFileName);
            if (!File.Exists(path))
            {
                return null;
            }

            string text = File.ReadAllText(path, Encoding.UTF8).Trim();
            if (string.IsNullOrWhiteSpace(text))
            {
                return null;
            }

            if (Encoding.UTF8.GetByteCount(text) <= MaxInjectedAmendmentsBytes)
            {
                return text;
            }

            // 超预算时保留最新尾部补充需求，确保最新纠偏不丢
            byte[] bytes = Encoding.UTF8.GetBytes(text);
            int start = Math.Max(0, bytes.Length - MaxInjectedAmendmentsBytes);
            while (start < bytes.Length && (bytes[start] & 0b1100_0000) == 0b1000_0000)
            {
                start++;
            }

            return "...(较早补充需求已省略)\n" + Encoding.UTF8.GetString(bytes, start, bytes.Length - start).Trim();
        }
        catch
        {
            return null;
        }
    }

    private async Task TryNotifyCreatorOnTerminalAsync(WorkflowRunRecord run, CancellationToken cancellationToken)
    {
        bool isNotifiableTerminal =
            run.Status is WorkflowRunStatus.Completed or WorkflowRunStatus.Failed or WorkflowRunStatus.Escalated
            || (run.Status == WorkflowRunStatus.Cancelled && run.BudgetExceededTriggered);
        if (!isNotifiableTerminal)
        {
            return;
        }

        string? creatorSessionId = string.IsNullOrWhiteSpace(run.CreatorSessionId)
            ? null
            : run.CreatorSessionId.Trim();
        if (creatorSessionId is null || _adapterRegistry is null)
        {
            return;
        }

        // 防止 caller_driven 场景向当前运行自身会话重复自投
        if (!string.IsNullOrWhiteSpace(run.SessionId)
            && string.Equals(creatorSessionId, run.SessionId.Trim(), StringComparison.OrdinalIgnoreCase))
        {
            return;
        }

        if (!_terminalNotificationSent.TryAdd(run.RunId, 0))
        {
            return;
        }

        IHarnessAdapter? adapter = ResolveCreatorAdapter(run);
        if (adapter is null || !adapter.IsAvailable)
        {
            _logger?.LogInformation(
                "委派运行 {RunId} 到达终态（{Status}），但发起者适配器 '{Adapter}' 不可用，已安全降级跳过直投通知。",
                run.RunId,
                run.Status,
                run.CreatorAdapterName ?? "(unspecified)");
            return;
        }

        if (!adapter.Capabilities.SupportsLiveSteering && !adapter.Capabilities.SupportsSessionResume)
        {
            _logger?.LogInformation(
                "委派运行 {RunId} 到达终态（{Status}），适配器 '{Adapter}' 不支持原地追发或会话续发，已安全降级跳过直投通知。",
                run.RunId,
                run.Status,
                adapter.Name);
            return;
        }

        string? decisionBriefPath = null;
        if (!string.IsNullOrWhiteSpace(run.StorageDirPath))
        {
            string candidateBrief = Path.Combine(run.StorageDirPath, "decision-brief.md");
            if (File.Exists(candidateBrief))
            {
                decisionBriefPath = candidateBrief;
            }
        }

        string summarySnippet = !string.IsNullOrWhiteSpace(run.OutcomeSummary)
            ? run.OutcomeSummary.Trim()
            : (!string.IsNullOrWhiteSpace(run.LastError) ? run.LastError.Trim() : run.Status.ToString());
        if (summarySnippet.Length > 200)
        {
            summarySnippet = summarySnippet[..200] + "...";
        }

        StringBuilder msg = new();
        msg.Append("[DELEGATION_COMPLETED] 委派运行 `").Append(run.RunId)
            .Append("` 已终结（状态：").Append(run.Status).AppendLine("）。");
        msg.Append("摘要：").AppendLine(summarySnippet);
        if (!string.IsNullOrWhiteSpace(decisionBriefPath))
        {
            msg.Append("Decision Brief：`").Append(decisionBriefPath).AppendLine("`");
        }
        else if (!string.IsNullOrWhiteSpace(run.StorageDirPath))
        {
            msg.Append("产物目录：`").Append(run.StorageDirPath).AppendLine("`");
        }
        msg.Append("查看详情：`agentboard wf status ").Append(run.RunId).Append('`');

        try
        {
            (bool delivered, string mode, string? degradedReason) = await TryDeliverToAdapterSessionAsync(
                adapter,
                creatorSessionId,
                msg.ToString(),
                cancellationToken).ConfigureAwait(false);
            if (!delivered)
            {
                _logger?.LogInformation(
                    "委派运行 {RunId} 终态直投通知未送达（Session={SessionId}, Adapter={Adapter}, Mode={Mode}, Reason={Reason}），已安全降级。",
                    run.RunId,
                    creatorSessionId,
                    adapter.Name,
                    mode,
                    degradedReason ?? "-");
            }
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            _logger?.LogWarning(
                ex,
                "委派运行 {RunId} 向发起者会话 {SessionId}（{Adapter}）直投 DELEGATION_COMPLETED 失败，已安全降级。",
                run.RunId,
                creatorSessionId,
                adapter.Name);
        }
    }

    private IHarnessAdapter? ResolveCreatorAdapter(WorkflowRunRecord run)
    {
        if (_adapterRegistry is null)
        {
            return null;
        }

        if (!string.IsNullOrWhiteSpace(run.CreatorAdapterName))
        {
            return _adapterRegistry.TryResolve(run.CreatorAdapterName.Trim(), out IHarnessAdapter? explicitAdapter)
                ? explicitAdapter
                : null;
        }

        BoardRepositoryContext? repoCtx = ResolveRepositoryContext(run.RepoId);
        if (!string.IsNullOrWhiteSpace(repoCtx?.Config.DefaultAdapter)
            && !string.Equals(repoCtx.Config.DefaultAdapter, "auto", StringComparison.OrdinalIgnoreCase)
            && _adapterRegistry.TryResolve(repoCtx.Config.DefaultAdapter.Trim(), out IHarnessAdapter? defaultAdapter))
        {
            return defaultAdapter;
        }

        return null;
    }

    /// <summary>
    /// 统一适配器会话投递助手：严格区分 Running（仅 SupportsLiveSteering 走 SendLiveSteeringPromptAsync）与
    /// Idle（仅 SupportsSessionResume 走 SendPromptToSessionAsync），绝不对 Running 态调用 SendPromptToSessionAsync。
    /// </summary>
    private async Task<(bool Delivered, string DeliveryMode, string? DegradedReason)> TryDeliverToAdapterSessionAsync(
        IHarnessAdapter adapter,
        string sessionId,
        string prompt,
        CancellationToken cancellationToken)
    {
        Enum_SessionRunState runState;
        try
        {
            AdapterSessionStatus status = await adapter.GetSessionStatusAsync(sessionId, cancellationToken).ConfigureAwait(false);
            runState = status.RunState;
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            _logger?.LogWarning(ex, "查询会话 {SessionId}（{Adapter}）状态失败，安全降级为 NextStepBoundary。", sessionId, adapter.Name);
            return (false, "NextStepBoundary", "SESSION_STATUS_QUERY_FAILED");
        }

        if (runState == Enum_SessionRunState.Running)
        {
            if (!adapter.Capabilities.SupportsLiveSteering)
            {
                return (false, "NextStepBoundary", "ADAPTER_NO_LIVE_STEERING");
            }

            try
            {
                bool sent = await adapter.SendLiveSteeringPromptAsync(sessionId, prompt, cancellationToken).ConfigureAwait(false);
                return sent
                    ? (true, "LiveSteering", null)
                    : (false, "NextStepBoundary", "LIVE_STEERING_RETURNED_FALSE");
            }
            catch (Exception ex) when (ex is not OperationCanceledException)
            {
                _logger?.LogWarning(ex, "向运行中会话 {SessionId}（{Adapter}）发送实时热插话失败，安全降级。", sessionId, adapter.Name);
                return (false, "NextStepBoundary", "LIVE_STEERING_EXCEPTION");
            }
        }

        if (runState == Enum_SessionRunState.Idle)
        {
            if (!adapter.Capabilities.SupportsSessionResume)
            {
                return (false, "NextStepBoundary", "ADAPTER_NO_SESSION_RESUME");
            }

            try
            {
                bool sent = await adapter.SendPromptToSessionAsync(sessionId, prompt, cancellationToken).ConfigureAwait(false);
                return sent
                    ? (true, "SessionResume", null)
                    : (false, "NextStepBoundary", "SESSION_RESUME_RETURNED_FALSE");
            }
            catch (Exception ex) when (ex is not OperationCanceledException)
            {
                _logger?.LogWarning(ex, "向空闲会话 {SessionId}（{Adapter}）发送续发通知失败，安全降级。", sessionId, adapter.Name);
                return (false, "NextStepBoundary", "SESSION_RESUME_EXCEPTION");
            }
        }

        return (false, "NextStepBoundary", $"SESSION_STATE_{runState.ToString().ToUpperInvariant()}");
    }

    private HarnessPromptProfile ResolvePromptProfile(string? adapterName)
    {
        if (string.IsNullOrWhiteSpace(adapterName))
        {
            return HarnessPromptProfile.Generic;
        }

        string trimmed = adapterName.Trim();
        if (_promptProfileResolver is not null
            && _adapterRegistry is not null
            && _adapterRegistry.TryResolve(trimmed, out _))
        {
            return _promptProfileResolver.ResolveForAdapter(trimmed);
        }

        return HarnessPromptProfile.ResolveFallbackForAdapterName(trimmed);
    }

    private BoardRepositoryContext? ResolveRepositoryContext(string? repoId)
    {
        return _repoContextResolver?.Invoke(repoId);
    }

    private ReadOnlyWorkspaceGuardService GetOrCreateReadOnlyGuard(BoardProjectConfig config)
    {
        string key = !string.IsNullOrWhiteSpace(config.RepositoryId)
            ? config.RepositoryId
            : Path.GetFullPath(config.RepositoryRoot);
        return _readOnlyGuards.GetOrAdd(key, _ => new ReadOnlyWorkspaceGuardService(config));
    }

    private static long? CombineStricterLimit(long? a, long? b)
    {
        if (a.HasValue && b.HasValue)
        {
            return Math.Min(a.Value, b.Value);
        }

        return a ?? b;
    }

    private static decimal? CombineStricterLimit(decimal? a, decimal? b)
    {
        if (a.HasValue && b.HasValue)
        {
            return Math.Min(a.Value, b.Value);
        }

        return a ?? b;
    }

    private static DelegatedWorkflowOperationResult FailureResult(IReadOnlyList<WorkflowDiagnostic> diagnostics)
    {
        return new DelegatedWorkflowOperationResult(false, null, null, [], [], null, diagnostics);
    }

    public static void ValidateDelegatedRunId(string runId)
    {
        if (string.IsNullOrWhiteSpace(runId)
            || !runId.StartsWith(DelegatedRunIdPrefix, StringComparison.Ordinal)
            || runId.Contains("..", StringComparison.Ordinal)
            || runId.Contains('/', StringComparison.Ordinal)
            || runId.Contains('\\', StringComparison.Ordinal))
        {
            throw new ArgumentException(
                $"无效的 delegated 工作流运行 ID '{runId}'（须以 '{DelegatedRunIdPrefix}' 开头且不含路径字符）。",
                nameof(runId));
        }
    }

    private sealed record WorkspaceAcquisitionOutcome(
        string WorkspacePath,
        string IsolationGuarantee,
        bool DirtyWorkspaceWarning,
        bool HoldsInPlaceReadLease,
        bool UsesSharedRoWorktree,
        ReadOnlyWorkspaceGuardService? ReadOnlyGuard);

    private sealed record DelegatedRunRuntimeState(
        string RunId,
        string RootRunId,
        string? RepoId,
        string? RepoRoot,
        string WorkspacePath,
        bool DirtyWorkspaceWarning,
        bool HoldsInPlaceReadLease,
        bool UsesSharedRoWorktree,
        ReadOnlyWorkspaceGuardService? ReadOnlyGuard,
        TimeSpan HardTimeout,
        bool CallerDrivenFallback = true);

    private sealed record ManagedStepLaunchOutcome(
        bool DegradedToCallerDriven,
        IReadOnlyList<WorkflowDiagnostic> Diagnostics)
    {
        public static readonly ManagedStepLaunchOutcome Empty = new(false, []);
    }

    private sealed class SharedRoWorktreeEntry
    {
        private readonly HashSet<string> _holders = new(StringComparer.Ordinal);

        public SharedRoWorktreeEntry(string rootRunId, string repoRoot, string worktreePath)
        {
            RootRunId = rootRunId;
            RepoRoot = repoRoot;
            WorktreePath = worktreePath;
        }

        public string RootRunId { get; }
        public string RepoRoot { get; }
        public string WorktreePath { get; }
        public int RefCount => _holders.Count;

        public void AddRef(string runId) => _holders.Add(runId);
        public bool RemoveRef(string runId) => _holders.Remove(runId);
    }
}
