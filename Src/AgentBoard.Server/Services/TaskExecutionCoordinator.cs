using System.Collections.Concurrent;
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
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Protocol;

namespace AgentBoard.Server.Services;

public sealed record StepWorkspaceEnsureResult(
    VcsWorkspaceLease? Lease,
    bool NewlyAcquired,
    bool BlockedByInPlaceHolder = false,
    long InPlaceHolderTaskId = 0,
    bool BlockedByInPlaceReadLease = false,
    bool TaskNoLongerActive = false);

public sealed record ManualAssistSessionLaunchResult(
    TaskItem Task,
    string SessionId,
    string SessionTitle,
    string AdapterName,
    string Model,
    string? SessionOpenHint);

public sealed class InFlightDispatchLease : IDisposable
{
    private Action? _onDispose;

    public InFlightDispatchLease(
        CancellationToken token,
        Action? onDispose = null,
        long generation = 0,
        object? entry = null)
    {
        Token = token;
        _onDispose = onDispose;
        Generation = generation;
        Entry = entry;
    }

    public CancellationToken Token { get; }
    public long Generation { get; }
    internal object? Entry { get; }

    public void Dispose()
    {
        Interlocked.Exchange(ref _onDispose, null)?.Invoke();
    }
}

public sealed class TaskExecutionCoordinator : IDisposable
{
    /// <summary>
    /// 按代次引用计数的在途派发取消源：保证锁外取消且仅在全部持有者释放后才销毁底层 CTS，
    /// 彻底避免旧派发取消后毒化新派发或与 ExitInFlightDispatch 产生 Dispose 竞态。
    /// </summary>
    private sealed class RefCountedDispatchCts
    {
        private readonly CancellationTokenSource _cts = new();
        private readonly Lock _sync = new();
        private int _refCount;
        private bool _retired;
        private bool _disposed;

        public long Generation { get; }
        public DateTimeOffset StartedAtUtc { get; }

        public RefCountedDispatchCts(long generation, DateTimeOffset startedAtUtc)
        {
            Generation = generation;
            StartedAtUtc = startedAtUtc;
        }

        public bool IsCancelledOrRetired
        {
            get
            {
                lock (_sync)
                {
                    return _retired || _disposed || _cts.IsCancellationRequested;
                }
            }
        }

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

        public bool ReleaseRef(out bool shouldDispose)
        {
            shouldDispose = false;
            bool isZero;
            lock (_sync)
            {
                if (_refCount > 0)
                {
                    _refCount--;
                }

                isZero = _refCount == 0;
                if (_retired && isZero && !_disposed)
                {
                    _disposed = true;
                    shouldDispose = true;
                }
            }

            return isZero;
        }

        public void DisposeCts()
        {
            try
            {
                _cts.Dispose();
            }
            catch
            {
                // 忽略释放异常。
            }
        }

        private void ReleaseRef()
        {
            ReleaseRef(out bool shouldDispose);
            if (shouldDispose)
            {
                DisposeCts();
            }
        }
    }

    private readonly TaskBoardService _boardService;
    private readonly IVcsWorkspaceProvider _vcsProvider;
    private readonly IProcessRunner _processRunner;
    private readonly TaskGovernanceService? _governanceService;
    private readonly TaskLedgerService? _ledgerService;
    private readonly TestExecutionQueueService? _testQueueService;
    private readonly TaskSteeringService? _steeringService;
    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly SessionWakeHub _wakeHub;
    private readonly TagService? _tagService;
    private readonly CollaborationWaitHub? _collaborationWaitHub;
    private readonly MergeWaitHub? _mergeWaitHub;
    private readonly TaskMessageService? _messageService;
    private readonly AdapterPromptProfileResolver _promptProfileResolver;
    private readonly TaskSessionArchiveService _archiveService;
    private readonly MergeRetryCoordinator _mergeRetryCoordinator;
    private readonly LiveSessionStatusProbeCache _liveStatusProbeCache;
    private readonly TaskMergeOrchestrator _mergeOrchestrator;
    private readonly TaskResumeAndSteeringService _resumeAndSteeringService;
    private readonly ILogger<TaskExecutionCoordinator> _logger;
    private readonly ConcurrentDictionary<long, DateTimeOffset> _inFlightDispatches = new();
    private readonly Dictionary<long, int> _inFlightRefCounts = [];
    private readonly Dictionary<long, RefCountedDispatchCts> _inFlightDispatchCts = [];
    private readonly Lock _inFlightDrainLock = new();
    private readonly RefCountedAsyncLock _inPlaceAcquireGate = new();
    private long _nextDispatchGeneration;
    private int _disposed;
    private TaskCompletionSource<bool>? _inFlightDrainTcs;
    private WorkflowCoordinator? _workflowCoordinator;
    private IWorkflowMergeObserver? _workflowMergeObserver;
    private Func<TimeSpan, CancellationToken, Task> _dispatchRetryDelayAsync =
        static (delay, ct) => Task.Delay(delay, ct);

    public Func<TimeSpan, CancellationToken, Task> DispatchRetryDelayAsync
    {
        get => _dispatchRetryDelayAsync;
        set
        {
            _dispatchRetryDelayAsync = value ?? (static (delay, ct) => Task.Delay(delay, ct));
            _mergeRetryCoordinator.DispatchRetryDelayAsync = _dispatchRetryDelayAsync;
        }
    }

    public TaskExecutionCoordinator(
        TaskBoardService boardService,
        HarnessAdapterRegistry adapterRegistry,
        SessionWakeHub wakeHub,
        ILogger<TaskExecutionCoordinator> logger,
        IVcsWorkspaceProvider? vcsProvider = null,
        TagService? tagService = null,
        CollaborationWaitHub? collaborationWaitHub = null,
        MergeWaitHub? mergeWaitHub = null,
        TaskMessageService? messageService = null,
        IMergeProgressObserver? mergeProgressObserver = null,
        AdapterPromptProfileResolver? promptProfileResolver = null,
        TaskGovernanceService? governanceService = null,
        IProcessRunner? processRunner = null,
        TaskDeliveryGateService? deliveryGateService = null,
        IndependentDiffReviewService? independentDiffReviewService = null,
        TaskLedgerService? ledgerService = null,
        TestExecutionQueueService? testQueueService = null,
        TaskSteeringService? steeringService = null)
    {
        _boardService = boardService;
        _processRunner = processRunner ?? new ProcessRunner();
        _vcsProvider = vcsProvider ?? new DirectorySnapshotWorkspaceProvider(boardService.Config);
        _governanceService = governanceService;
        _ledgerService = ledgerService;
        _testQueueService = testQueueService;
        _steeringService = steeringService;
        _adapterRegistry = adapterRegistry;
        _wakeHub = wakeHub;
        _logger = logger;
        _tagService = tagService;
        _collaborationWaitHub = collaborationWaitHub;
        _mergeWaitHub = mergeWaitHub;
        _messageService = messageService;
        _promptProfileResolver = promptProfileResolver ?? new AdapterPromptProfileResolver(adapterRegistry, boardService);
        _archiveService = new TaskSessionArchiveService(boardService, adapterRegistry, logger, vcsProvider: _vcsProvider, testQueueService: testQueueService);
        _mergeRetryCoordinator = new MergeRetryCoordinator(
            boardService,
            adapterRegistry,
            mergeWaitHub,
            messageService,
            logger,
            onEnterInFlight: MarkDispatchInFlight,
            onExitInFlight: UnmarkDispatchInFlight);
        _liveStatusProbeCache = new LiveSessionStatusProbeCache(adapterRegistry);
        _mergeOrchestrator = new TaskMergeOrchestrator(
            boardService,
            _vcsProvider,
            _processRunner,
            adapterRegistry,
            _promptProfileResolver,
            _mergeRetryCoordinator,
            logger,
            () => _workflowMergeObserver,
            TryRecordTaskLedgerAsync,
            governanceService: governanceService,
            deliveryGateService: deliveryGateService,
            independentDiffReviewService: independentDiffReviewService,
            testQueueService: testQueueService,
            mergeWaitHub: mergeWaitHub,
            messageService: messageService,
            mergeProgressObserver: mergeProgressObserver);
        _resumeAndSteeringService = new TaskResumeAndSteeringService(
            boardService,
            _vcsProvider,
            adapterRegistry,
            _promptProfileResolver,
            logger,
            () => _workflowCoordinator,
            IsAdapterAvailable,
            SyncIsolationStateToRuntime,
            IsDispatchInFlight,
            AcquireInFlightDispatchLease,
            ResolvePlanOnlyLaunchPolicy,
            ResolveEffectiveLaunchModel,
            () => _dispatchRetryDelayAsync,
            EnsureIsolatedWorkspaceUnderGateAsync,
            ReleaseNewlyAcquiredWorkspaceOnAbortAsync,
            governanceService: governanceService,
            steeringService: steeringService,
            tagService: tagService);
    }

    public TaskExecutionCoordinator(
        TaskBoardService boardService,
        GitWorkspaceManager? gitManager,
        HarnessAdapterRegistry adapterRegistry,
        SessionWakeHub wakeHub,
        ILogger<TaskExecutionCoordinator> logger,
        TagService? tagService = null,
        CollaborationWaitHub? collaborationWaitHub = null,
        MergeWaitHub? mergeWaitHub = null,
        TaskMessageService? messageService = null,
        IMergeProgressObserver? mergeProgressObserver = null,
        AdapterPromptProfileResolver? promptProfileResolver = null,
        IVcsWorkspaceProvider? vcsProvider = null,
        TaskGovernanceService? governanceService = null,
        IProcessRunner? processRunner = null,
        TaskDeliveryGateService? deliveryGateService = null,
        IndependentDiffReviewService? independentDiffReviewService = null,
        TaskLedgerService? ledgerService = null,
        TestExecutionQueueService? testQueueService = null,
        TaskSteeringService? steeringService = null)
        : this(
            boardService,
            adapterRegistry,
            wakeHub,
            logger,
            vcsProvider ?? (gitManager is not null
                ? new GitVcsWorkspaceProvider(gitManager, boardService.Config, processRunner ?? new ProcessRunner())
                : null),
            tagService,
            collaborationWaitHub,
            mergeWaitHub,
            messageService,
            mergeProgressObserver,
            promptProfileResolver,
            governanceService,
            processRunner,
            deliveryGateService,
            independentDiffReviewService,
            ledgerService,
            testQueueService,
            steeringService)
    {
    }

    public void AttachWorkflowCoordinator(WorkflowCoordinator workflowCoordinator)
    {
        _workflowCoordinator = workflowCoordinator ?? throw new ArgumentNullException(nameof(workflowCoordinator));
        _workflowMergeObserver = workflowCoordinator;
    }

    public void AttachWorkflowMergeObserver(IWorkflowMergeObserver? observer)
    {
        _workflowMergeObserver = observer;
    }

    internal WorkflowRuntimeStateProbe? WorkflowStateProbe => _workflowCoordinator?.StateProbe;
    internal bool HasWorkflowCoordinator => _workflowCoordinator is not null;

    public bool HasActiveWorkflowRun(long taskId)
    {
        return _workflowCoordinator?.HasActiveWorkflowRun(taskId) ?? false;
    }

    public bool IsAdapterAvailable(string adapterName)
    {
        try
        {
            return _adapterRegistry.Resolve(adapterName).IsAvailable;
        }
        catch
        {
            return false;
        }
    }

    public bool CanDispatchTask(TaskItem task)
    {
        if (task.ScopeConfigCorrupted)
        {
            return false;
        }

        if (task.ExecutionMode == Enum_ExecutionMode.Manual)
        {
            return false;
        }

        SyncIsolationStateToRuntime();
        if (_vcsProvider.Capabilities.UsesInPlaceWorkspace &&
            _boardService.RequiresInPlaceWorkspace(task) &&
            _boardService.HasActiveInPlaceContention(task.Id, out _, out _))
        {
            return false;
        }

        if (task.DispatchMode == Enum_SessionDispatchMode.WakeBoundSession)
        {
            return _wakeHub.HasActiveWaiter(task.Id) || CanDirectWakeBoundSession(task);
        }

        if (task.ExecutionMode == Enum_ExecutionMode.Workflow && _workflowCoordinator is not null)
        {
            // 全局固定锁序：L_inplace 已在上方校验，此处再校验 L_res（宿主资源锁）与全部目标分支适配器可用性。
            if (!_workflowCoordinator.IsNextStepResourceLockAvailable(task, out _))
            {
                return false;
            }

            IReadOnlyList<string> requiredAdapters = _workflowCoordinator.ResolveNextStepAdapters(task, out bool requiresAdapter);
            if (!requiresAdapter)
            {
                return true;
            }

            if (requiredAdapters.Count == 0)
            {
                return IsAdapterAvailable(task.AdapterName);
            }

            foreach (string adapterName in requiredAdapters)
            {
                if (!IsAdapterAvailable(string.IsNullOrWhiteSpace(adapterName) ? task.AdapterName : adapterName))
                {
                    return false;
                }
            }

            return true;
        }

        return IsAdapterAvailable(task.AdapterName);
    }

    private bool CanDirectWakeBoundSession(TaskItem task)
    {
        if (string.IsNullOrWhiteSpace(task.SessionId))
        {
            return false;
        }

        string sid = task.SessionId.Trim();
        if (sid.StartsWith("bound-", StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }

        string adapterName = TaskBoardService.ResolveCurrentSessionAdapter(task, sid);
        if (!_adapterRegistry.TryResolve(adapterName, out IHarnessAdapter? adapter) || adapter is null || !adapter.IsAvailable)
        {
            return false;
        }

        return adapter.Capabilities.SupportsSessionResume || adapter.Capabilities.SupportsLiveSteering;
    }

    private async Task<(bool Delivered, string Channel)> TryDirectWakeBoundSessionAsync(
        TaskItem task,
        string prompt,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(task.SessionId))
        {
            return (false, "None");
        }

        string sid = task.SessionId.Trim();
        string adapterName = TaskBoardService.ResolveCurrentSessionAdapter(task, sid);
        if (!_adapterRegistry.TryResolve(adapterName, out IHarnessAdapter? adapter) || adapter is null || !adapter.IsAvailable)
        {
            return (false, "Unavailable");
        }

        try
        {
            AdapterSessionStatus? liveStatus = null;
            if (adapter.Capabilities.SupportsLiveProbe)
            {
                try
                {
                    using CancellationTokenSource probeCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
                    probeCts.CancelAfter(TimeSpan.FromSeconds(5));
                    liveStatus = await adapter.GetSessionStatusAsync(sid, probeCts.Token).ConfigureAwait(false);
                }
                catch
                {
                    // 探测异常时按空闲/可续跑尝试投递
                }
            }

            if (liveStatus?.RunState == Enum_SessionRunState.NotFound)
            {
                _logger.LogWarning("工单 #{TaskId} 绑定会话 {SessionId}（{Adapter}）远端已不存在，无法原地直唤。", task.Id, sid, adapter.Name);
                return (false, $"{adapter.Name}:NotFound");
            }

            if (liveStatus?.RunState == Enum_SessionRunState.Running && adapter.Capabilities.SupportsLiveSteering)
            {
                bool steered = await adapter.SendLiveSteeringPromptAsync(sid, prompt, cancellationToken).ConfigureAwait(false);
                if (steered)
                {
                    return (true, $"{adapter.Name}:LiveSteering");
                }
            }

            if (adapter.Capabilities.SupportsSessionResume)
            {
                bool resumed = await adapter.SendPromptToSessionAsync(sid, prompt, cancellationToken).ConfigureAwait(false);
                if (resumed)
                {
                    return (true, $"{adapter.Name}:SessionResume");
                }
            }

            if (adapter.Capabilities.SupportsLiveSteering)
            {
                bool fallbackSteered = await adapter.SendLiveSteeringPromptAsync(sid, prompt, cancellationToken).ConfigureAwait(false);
                if (fallbackSteered)
                {
                    return (true, $"{adapter.Name}:LiveSteeringFallback");
                }
            }
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "工单 #{TaskId} 通过适配器 {Adapter} 原地直唤绑定会话 {SessionId} 失败", task.Id, adapter.Name, sid);
        }

        return (false, $"{adapter.Name}:Failed");
    }

    private bool ShouldUseInPlaceAcquireGate()
    {
        return _vcsProvider.Capabilities.UsesInPlaceWorkspace
            || _boardService.Config.WorkspaceIsolationMode == Enum_WorkspaceIsolationMode.Auto;
    }

    private async Task<T> ExecuteUnderInPlaceGateAsync<T>(
        Func<CancellationToken, Task<T>> action,
        CancellationToken cancellationToken)
    {
        ObjectDisposedException.ThrowIf(Volatile.Read(ref _disposed) != 0 || !_inPlaceAcquireGate.TryAddRef(), this);
        bool entered = false;
        try
        {
            await _inPlaceAcquireGate.WaitAsync(cancellationToken).ConfigureAwait(false);
            entered = true;
            return await action(cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            if (entered)
            {
                _inPlaceAcquireGate.ReleaseSemaphore();
            }

            _inPlaceAcquireGate.ReleaseRef();
        }
    }

    /// <summary>
    /// 严格遵循全局单向锁序 <c>_inPlaceAcquireGate → TaskBoardService._mutationLock → InPlaceReadLeaseRegistry._sync</c>
    /// 为只读委派原子申请原地读租约。
    /// </summary>
    public Task<(bool Acquired, long ActiveWriteHolderTaskId)> TryAcquireInPlaceReadLeaseAsync(
        string runId,
        CancellationToken cancellationToken = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(runId);
        return ExecuteUnderInPlaceGateAsync(
            _ =>
            {
                bool acquired = _boardService.TryAcquireInPlaceReadLease(runId, out long holderTaskId);
                return Task.FromResult((acquired, holderTaskId));
            },
            cancellationToken);
    }

    /// <summary>
    /// 为工作流隔离步骤按需获取或复用任务工作区（懒隔离）：
    /// - 若工单已持有有效活跃工作区，直接复用并返回 NewlyAcquired=false，严禁重复调用 IsolateAsync；
    /// - 若处于 InPlaceBackup 模式且主工作区正被其他工单占用，返回 BlockedByInPlaceHolder=true 供调用方单事务退回 Queued 释槽；
    /// - 仅在首次创建并返回 NewlyAcquired=true 时，后续派发失败才允许回滚原地工作区。
    /// </summary>
    public Task<StepWorkspaceEnsureResult> EnsureTaskWorkspaceForStepAsync(
        TaskItem task,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(task);
        EnsureTaskScopeConfigNotCorrupted(task, "准备工作流步骤工作区");
        return EnsureIsolatedWorkspaceUnderGateAsync(task, cancellationToken);
    }

    /// <summary>
    /// 统一工作区隔离入口：覆盖 <see cref="Enum_WorkspaceIsolationMode.InPlaceBackup"/> 与 <see cref="Enum_WorkspaceIsolationMode.Auto"/> 升级，
    /// 在 <c>_inPlaceAcquireGate</c> 内复核 <see cref="TaskBoardService.HasActiveInPlaceContention"/>（含只读委派租约），
    /// 并在工单已终结或休眠挂起时原子回滚新建隔离区。
    /// </summary>
    internal async Task<StepWorkspaceEnsureResult> EnsureIsolatedWorkspaceUnderGateAsync(
        TaskItem task,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(task);
        SyncIsolationStateToRuntime();

        if (!ShouldUseInPlaceAcquireGate())
        {
            return await EnsureTaskWorkspaceCoreAsync(task, cancellationToken).ConfigureAwait(false);
        }

        return await ExecuteUnderInPlaceGateAsync(
            async ct =>
            {
                TaskItem latestTask = _boardService.GetTaskDetail(task.Id)?.Task ?? task;
                return await EnsureTaskWorkspaceCoreAsync(latestTask, ct).ConfigureAwait(false);
            },
            cancellationToken).ConfigureAwait(false);
    }

    private async Task<StepWorkspaceEnsureResult> EnsureTaskWorkspaceCoreAsync(
        TaskItem task,
        CancellationToken cancellationToken)
    {
        if (TaskStateMachine.IsTerminal(task.Status)
            || (task.Status == Enum_TaskStatus.Waiting && task.WaitKind == Enum_WaitKind.UserPaused))
        {
            return new StepWorkspaceEnsureResult(
                Lease: null,
                NewlyAcquired: false,
                TaskNoLongerActive: true);
        }

        if (!string.IsNullOrWhiteSpace(task.WorktreePath)
            && await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false))
        {
            VcsWorkspaceLease existingLease = new()
            {
                WorkspacePath = task.WorktreePath,
                BranchName = task.BranchName,
                BaselineId = task.BaselineCommitHash ?? string.Empty,
                IsInPlace = _vcsProvider.Capabilities.UsesInPlaceWorkspace
            };
            return new StepWorkspaceEnsureResult(existingLease, NewlyAcquired: false);
        }

        if (_vcsProvider.Capabilities.UsesInPlaceWorkspace
            && _boardService.HasActiveInPlaceContention(task.Id, out long holderTaskId, out bool blockedByReadLease))
        {
            return new StepWorkspaceEnsureResult(
                Lease: null,
                NewlyAcquired: false,
                BlockedByInPlaceHolder: true,
                InPlaceHolderTaskId: holderTaskId,
                BlockedByInPlaceReadLease: blockedByReadLease);
        }

        VcsWorkspaceLease lease;
        try
        {
            lease = await IsolateWithTimeoutAsync(task, cancellationToken).ConfigureAwait(false);
        }
        catch (InvalidOperationException ex) when (ShouldUseInPlaceAcquireGate() && IsInPlaceContentionException(ex))
        {
            _boardService.HasActiveInPlaceContention(task.Id, out long conflictHolderId, out bool conflictReadLease);
            _logger.LogInformation(
                "工单 #{TaskId} 原地工作区抢占冲突，安全转为 BlockedByInPlaceHolder（holder=#{HolderTaskId}, readLease={ReadLease}）：{Reason}",
                task.Id,
                conflictHolderId,
                conflictReadLease,
                ex.Message);
            return new StepWorkspaceEnsureResult(
                Lease: null,
                NewlyAcquired: false,
                BlockedByInPlaceHolder: true,
                InPlaceHolderTaskId: conflictHolderId,
                BlockedByInPlaceReadLease: conflictReadLease);
        }

        SyncIsolationStateToRuntime();
        if (!_boardService.TryBindWorktreeLocationIfActive(
            task.Id,
            lease.BranchName,
            lease.WorkspacePath,
            lease.BaselineId,
            out _))
        {
            await ReleaseNewlyAcquiredWorkspaceOnAbortCoreAsync(
                newlyAcquired: true,
                lease,
                task.Id,
                ownerEntry: null,
                wasBoundToTask: false).ConfigureAwait(false);
            return new StepWorkspaceEnsureResult(
                Lease: null,
                NewlyAcquired: false,
                TaskNoLongerActive: true);
        }

        return new StepWorkspaceEnsureResult(lease, NewlyAcquired: true);
    }

    private static bool IsInPlaceContentionException(InvalidOperationException ex)
    {
        return ex.Message.Contains("占用主工作区", StringComparison.Ordinal)
            || ex.Message.Contains("原地局部备份", StringComparison.Ordinal)
            || ex.Message.Contains("原地备份", StringComparison.Ordinal);
    }

    public async Task ReleaseInPlaceOnStepFailureAsync(
        bool newlyAcquired,
        VcsWorkspaceLease? lease,
        long taskId)
    {
        if (!newlyAcquired || lease is null || !lease.IsInPlace)
        {
            return;
        }

        await ReleaseInPlaceOnDispatchFailureAsync(true, taskId, lease.BranchName, lease.WorkspacePath)
            .ConfigureAwait(false);
    }

    private async Task<VcsWorkspaceLease> IsolateWithTimeoutAsync(TaskItem task, CancellationToken cancellationToken)
    {
        int worktreeTimeoutSeconds = _boardService.Config.DispatchWorktreeTimeoutSeconds;
        if (worktreeTimeoutSeconds > 0)
        {
            using CancellationTokenSource worktreeCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
            worktreeCts.CancelAfter(TimeSpan.FromSeconds(worktreeTimeoutSeconds));
            try
            {
                return await _vcsProvider.IsolateAsync(task, worktreeCts.Token).ConfigureAwait(false);
            }
            catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
            {
                throw new TimeoutException($"创建专属隔离工作区超时（超过 {worktreeTimeoutSeconds} 秒）。");
            }
        }

        return await _vcsProvider.IsolateAsync(task, cancellationToken).ConfigureAwait(false);
    }

    private void SyncIsolationStateToRuntime()
    {
        VcsCapabilities caps = _vcsProvider.Capabilities;
        _boardService.Runtime.SetWorkspaceIsolationState(
            caps.EffectiveIsolationMode,
            caps.UsesInPlaceWorkspace,
            caps.IsolationModeReason);
    }

    public bool IsDispatchInFlight(long taskId)
    {
        return _inFlightDispatches.ContainsKey(taskId);
    }

    public bool TryGetDispatchStartedAtUtc(long taskId, out DateTimeOffset startedAtUtc)
    {
        return _inFlightDispatches.TryGetValue(taskId, out startedAtUtc);
    }

    public async Task WaitForInFlightDispatchesAsync(TimeSpan timeout, CancellationToken cancellationToken = default)
    {
        Task? waitTask;
        lock (_inFlightDrainLock)
        {
            if (_inFlightDispatches.IsEmpty)
            {
                return;
            }

            _inFlightDrainTcs ??= new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously);
            waitTask = _inFlightDrainTcs.Task;
        }

        try
        {
            await waitTask.WaitAsync(timeout, cancellationToken).ConfigureAwait(false);
        }
        catch (TimeoutException)
        {
            _logger.LogWarning("等待在途派发排空超时（{TimeoutSeconds}s），仍有 {Count} 个工单处于派发阶段", timeout.TotalSeconds, _inFlightDispatches.Count);
        }
        catch (OperationCanceledException)
        {
            // 停机取消令牌触发，直接退出等待。
        }
    }

    public async Task DispatchClaimedTaskAsync(TaskItem task, CancellationToken cancellationToken)
    {
        string? branchName = task.BranchName;
        string? worktreePath = task.WorktreePath;
        bool acquiredInPlaceLease = false;
        bool newlyAcquiredWorkspace = false;
        VcsWorkspaceLease? acquiredLease = null;
        using InFlightDispatchLease dispatchLease = AcquireInFlightDispatchLease(task.Id);
        CancellationToken dispatchToken = dispatchLease.Token;
        using CancellationTokenSource linkedDispatchCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken, dispatchToken);
        CancellationToken effectiveCt = linkedDispatchCts.Token;

        try
        {
            EnsureTaskScopeConfigNotCorrupted(task, "派发执行");

            if (task.ExecutionMode == Enum_ExecutionMode.Manual)
            {
                _logger.LogInformation("工单 #{TaskId} 为【人工参与】模式，跳过 AI 自动派发。", task.Id);
                return;
            }

            if (task.ExecutionMode == Enum_ExecutionMode.Workflow)
            {
                if (_workflowCoordinator is null)
                {
                    throw new InvalidOperationException($"工单 #{task.Id} 为 Workflow 模式，但当前上下文尚未装配 WorkflowCoordinator。");
                }

                await _workflowCoordinator.DispatchClaimedWorkflowTaskAsync(task, effectiveCt).ConfigureAwait(false);
                return;
            }

            if (task.ExecutionMode == Enum_ExecutionMode.AutoImplement)
            {
                _governanceService?.ValidatePlanAndResolveStartScope(task);

                // 当 DispatchWorktreeTimeoutSeconds==0、OrphanDispatchGraceSeconds==0 且外部令牌不可取消时，
                // 保持透传原始不可取消令牌给 IsolateAsync（遵守默认不限时契约）；隔离前后仍显式检查 dispatchToken 并在取消时回滚新建隔离区。
                CancellationToken isolateCt = (_boardService.Config.DispatchWorktreeTimeoutSeconds > 0
                    || _boardService.Config.OrphanDispatchGraceSeconds > 0
                    || cancellationToken.CanBeCanceled)
                    ? effectiveCt
                    : cancellationToken;
                dispatchToken.ThrowIfCancellationRequested();

                StepWorkspaceEnsureResult ensureResult = await EnsureIsolatedWorkspaceUnderGateAsync(task, isolateCt)
                    .ConfigureAwait(false);
                if (ensureResult.TaskNoLongerActive)
                {
                    _logger.LogInformation("工单 #{TaskId} 在隔离工作区期间已进入终态或休眠挂起，安全中止派发。", task.Id);
                    return;
                }

                if (ensureResult.BlockedByInPlaceHolder)
                {
                    string contentionReason = ensureResult.BlockedByInPlaceReadLease
                        ? "原地工作区存在活跃只读委派租约，已退回排队待只读委派释放后自动派发。"
                        : $"原地工作区正被工单 #{ensureResult.InPlaceHolderTaskId} 占用，已退回排队待释放后自动派发。";
                    _boardService.TryReturnOrphanedClaimedTaskToQueued(task.Id, contentionReason);
                    return;
                }

                acquiredLease = ensureResult.Lease;
                newlyAcquiredWorkspace = ensureResult.NewlyAcquired;
                acquiredInPlaceLease = ensureResult.NewlyAcquired && (ensureResult.Lease?.IsInPlace == true || _vcsProvider.Capabilities.UsesInPlaceWorkspace);
                if (ensureResult.Lease is not null)
                {
                    branchName = ensureResult.Lease.BranchName;
                    worktreePath = ensureResult.Lease.WorkspacePath;
                }

                dispatchToken.ThrowIfCancellationRequested();
            }

            TaskDetailSnapshot detail = _boardService.GetTaskDetail(task.Id)
                ?? throw new KeyNotFoundException($"找不到工单 #{task.Id}。");

            string sessionTitle = TaskPromptBuilder.BuildSessionTitle(detail);
            IReadOnlyList<string>? tagHints = _tagService?.CollectPromptHints(task.TagIds);
            HarnessPromptProfile promptProfile = _promptProfileResolver.ResolveForAdapter(task.AdapterName);
            string hydrationRoot = !string.IsNullOrWhiteSpace(worktreePath)
                ? worktreePath
                : _boardService.Config.RepositoryRoot;
            HydratedContextPack hydratedContext = TaskContextHydrator.Hydrate(
                hydrationRoot,
                detail.Task.ContextRefs,
                _boardService.Config,
                _boardService.Config.RepositoryRoot,
                detail.StorageDirPath);
            string prompt = TaskPromptBuilder.BuildInitialPrompt(
                detail,
                _boardService.Config,
                worktreePath,
                branchName,
                tagHints,
                promptProfile,
                hydratedContext,
                _vcsProvider.Capabilities);
            IReadOnlyList<TaskSteeringNote>? consumedLaunchSteering = _steeringService?.ConsumePendingForStep(
                task.Id,
                task.WorkflowRunId,
                $"task-launch:{task.Id}:{DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()}");
            string launchSteeringMd = TaskSteeringService.FormatSteeringUpdatesMarkdown(consumedLaunchSteering);
            if (!string.IsNullOrWhiteSpace(launchSteeringMd))
            {
                prompt = $"{prompt}\n\n{launchSteeringMd}";
            }

            if (hydratedContext.HasContent || !string.IsNullOrWhiteSpace(detail.ParentContext?.SharedContextInlineContent))
            {
                List<string> summaryParts = [];
                if (!string.IsNullOrWhiteSpace(detail.ParentContext?.SharedContextInlineContent))
                {
                    int parentBytes = System.Text.Encoding.UTF8.GetByteCount(detail.ParentContext.SharedContextInlineContent);
                    summaryParts.Add($"父单底稿 {parentBytes / 1024.0:F1} KB");
                }
                if (hydratedContext.Snippets.Count > 0)
                {
                    summaryParts.Add($"{hydratedContext.Snippets.Count} 段代码切片 {hydratedContext.TotalBytes / 1024.0:F1} KB");
                }
                if (hydratedContext.DeferredRefs.Count > 0)
                {
                    summaryParts.Add($"延后/跳过 {hydratedContext.DeferredRefs.Count} 条锚点");
                }
                string hydrationSummary = $"派发上下文水合完成：{string.Join("，", summaryParts)}。";
                _boardService.AppendTaskNotice(task.Id, hydrationSummary);
                _logger.LogInformation("工单 #{TaskId} {Summary}", task.Id, hydrationSummary);
            }

            if (task.DispatchMode == Enum_SessionDispatchMode.WakeBoundSession)
            {
                effectiveCt.ThrowIfCancellationRequested();
                SessionWakeSignal signal = new()
                {
                    Outcome = "DISPATCHED",
                    TaskId = task.Id,
                    Title = task.Title,
                    ExecutionMode = task.ExecutionMode.ToString(),
                    BranchName = branchName,
                    WorktreePath = worktreePath,
                    Prompt = prompt
                };

                bool delivered = _wakeHub.TryDeliverDispatch(task.Id, signal);
                string wakeChannel = "WaitHub";
                if (!delivered && CanDirectWakeBoundSession(task))
                {
                    (bool directOk, string directChannel) = await TryDirectWakeBoundSessionAsync(task, prompt, effectiveCt)
                        .ConfigureAwait(false);
                    if (directOk)
                    {
                        delivered = true;
                        wakeChannel = directChannel;
                    }
                }

                if (!delivered)
                {
                    await ReleaseInPlaceOnDispatchFailureAsync(acquiredInPlaceLease, task.Id, branchName, worktreePath).ConfigureAwait(false);
                    _boardService.TryReturnOrphanedClaimedTaskToQueued(
                        task.Id,
                        "绑定的等待会话当前离线且无法通过适配器原地直唤，已回退为排队等待重连（或可切换为新开会话启动）。");
                    return;
                }

                string boundSessionId = string.IsNullOrWhiteSpace(task.SessionId) ? $"bound-{task.Id}" : task.SessionId;
                string boundTitle = string.IsNullOrWhiteSpace(task.SessionTitle) ? sessionTitle : task.SessionTitle;
                if (effectiveCt.IsCancellationRequested
                    || !_boardService.TryBindExecutionContextIfActive(task.Id, boundSessionId, boundTitle, branchName, worktreePath, out _))
                {
                    await ReleaseNewlyAcquiredWorkspaceOnAbortAsync(newlyAcquiredWorkspace, acquiredLease, task.Id, dispatchLease).ConfigureAwait(false);
                    _logger.LogWarning("工单 #{TaskId} 在唤醒绑定会话期间已退出活跃态或派发已取消，已放弃写回并按安全条件回收隔离区。", task.Id);
                    return;
                }
                _logger.LogInformation("工单 #{TaskId} 已通过 {Channel} 唤醒绑定的原会话 {SessionId}", task.Id, wakeChannel, boundSessionId);
                return;
            }

            IHarnessAdapter adapter = _adapterRegistry.Resolve(task.AdapterName);
            (bool isPlanOnlyLeaf, bool launchReadOnly, Enum_ReadOnlyModeKind readOnlyModeKind) =
                ResolvePlanOnlyLaunchPolicy(task, detail.Subtasks.Count, adapter);

            if (isPlanOnlyLeaf)
            {
                string baselineDir = !string.IsNullOrWhiteSpace(worktreePath) && Directory.Exists(worktreePath)
                    ? worktreePath
                    : _boardService.Config.RepositoryRoot;
                _governanceService?.RecordReadOnlyWorkspaceBaseline(
                    task.Id,
                    $"plan:{task.Id}",
                    baselineDir,
                    _vcsProvider.Capabilities.VcsKind,
                    _vcsProvider.Capabilities.UsesInPlaceWorkspace ? Enum_WorkspaceIsolationMode.InPlaceBackup : Enum_WorkspaceIsolationMode.Isolated);
            }

            // 原单重开热续跑（Option B）：优先复用原子单执行会话保留完整设计与建模上下文，不具备条件时透明降级冷启新会话。
            if (!string.IsNullOrWhiteSpace(task.ReopenResumeSessionId))
            {
                string resumeSid = task.ReopenResumeSessionId.Trim();
                bool resumed = false;
                string fallbackReason = string.Empty;

                if (!adapter.IsAvailable)
                {
                    fallbackReason = $"适配器 {adapter.Name} 不可用";
                }
                else if (!adapter.CanResumeSessionInWorkingDirectory(resumeSid, worktreePath))
                {
                    fallbackReason = adapter.Capabilities.SupportsSessionResume
                        ? $"适配器 {adapter.Name} 绑定旧工作目录与新隔离区不一致"
                        : $"适配器 {adapter.Name} 不支持原会话续跑";
                }
                else
                {
                    AdapterSessionStatus? liveStatus = null;
                    if (adapter.Capabilities.SupportsLiveProbe)
                    {
                        try
                        {
                            using CancellationTokenSource probeCts = CancellationTokenSource.CreateLinkedTokenSource(effectiveCt);
                            probeCts.CancelAfter(TimeSpan.FromSeconds(5));
                            liveStatus = await adapter.GetSessionStatusAsync(resumeSid, probeCts.Token).ConfigureAwait(false);
                        }
                        catch
                        {
                            // 探测超时按可续跑尝试投递
                        }
                    }

                    if (liveStatus?.RunState == Enum_SessionRunState.NotFound)
                    {
                        fallbackReason = $"原会话 {resumeSid} 在远端已不存在";
                    }
                    else if (liveStatus?.RunState == Enum_SessionRunState.Running)
                    {
                        fallbackReason = $"原会话 {resumeSid} 仍在运行中，避免并发双写";
                    }
                    else
                    {
                        IReadOnlyList<TaskMessage> unreadForResume = TaskPromptBuilder.SelectUnreadMessagesWithinBudget(detail.Messages);
                        string reopenResumePrompt = TaskPromptBuilder.BuildReopenResumePrompt(
                            detail,
                            _boardService.Config,
                            worktreePath,
                            branchName,
                            promptProfile,
                            _vcsProvider.Capabilities,
                            unreadForResume,
                            launchSteeringMd);
                        try
                        {
                            resumed = await adapter
                                .SendPromptToSessionAsync(resumeSid, reopenResumePrompt, effectiveCt)
                                .ConfigureAwait(false);
                            if (!resumed)
                            {
                                fallbackReason = $"适配器 {adapter.Name} 续跑调用返回 false";
                            }
                            else if (_messageService is not null && unreadForResume.Count > 0)
                            {
                                _messageService.MarkMessagesRead(task.Id, unreadForResume.Select(m => m.Id).Where(id => id > 0));
                            }
                        }
                        catch (OperationCanceledException) when (effectiveCt.IsCancellationRequested)
                        {
                            throw;
                        }
                        catch (Exception ex)
                        {
                            fallbackReason = $"适配器 {adapter.Name} 续跑异常：{ex.Message}";
                            resumed = false;
                        }
                    }
                }

                _boardService.ClearReopenResumeSessionId(task.Id);
                if (resumed)
                {
                    if (effectiveCt.IsCancellationRequested
                        || !_boardService.TryBindExecutionContextIfActive(
                            task.Id,
                            resumeSid,
                            task.SessionTitle ?? sessionTitle,
                            branchName,
                            worktreePath,
                            out _,
                            adapter.Name,
                            ResolveEffectiveLaunchModel(task, adapter),
                            stepId: null,
                            sessionLaunchedReadOnly: launchReadOnly))
                    {
                        await ReleaseNewlyAcquiredWorkspaceOnAbortAsync(newlyAcquiredWorkspace, acquiredLease, task.Id, dispatchLease).ConfigureAwait(false);
                        _logger.LogWarning("工单 #{TaskId} 原单重开热续跑会话 {SessionId} 返回前任务已退出活跃态，已安全中止写回。", task.Id, resumeSid);
                        return;
                    }

                    _boardService.AppendTaskNotice(
                        task.Id,
                        $"原单重开已热续跑原执行会话 {resumeSid}（Adapter={adapter.Name}），新隔离工作区：{worktreePath ?? _boardService.Config.RepositoryRoot}。");
                    _logger.LogInformation("工单 #{TaskId} 原单重开已热续跑原执行会话 {SessionId}（{Adapter}）", task.Id, resumeSid, adapter.Name);
                    return;
                }

                _boardService.AppendTaskNotice(
                    task.Id,
                    $"原单重开未能热续跑原会话 {resumeSid}（{fallbackReason}），已自动安全降级为携带完整返工上下文冷启新会话。");
            }

            List<string> tags =
            [
                AdapterConsts.TAG_AGENT_BOARD,
                $"task-{task.Id}",
                task.ExecutionMode == Enum_ExecutionMode.PlanOnly ? AdapterConsts.TAG_PLAN_ONLY : AdapterConsts.TAG_AUTO_IMPL
            ];

            int launchTimeoutSeconds = _boardService.Config.DispatchLaunchTimeoutSeconds;
            string? effectiveLaunchModel = ResolveEffectiveLaunchModel(task, adapter);
            AdapterLaunchRequest launchRequest = new()
            {
                Task = task,
                SessionTitle = sessionTitle,
                Prompt = prompt,
                ExecutionMode = task.ExecutionMode,
                RepositoryRoot = _boardService.Config.RepositoryRoot,
                WorktreePath = worktreePath,
                ModelOverride = effectiveLaunchModel,
                ReadOnlyModeKind = readOnlyModeKind,
                PromptTempDirectory = ResolveInternalPromptTempDirectory(detail.StorageDirPath),
                RepositoryId = _boardService.Config.RepositoryId,
                ToolProfile = ResolveLaunchToolProfile(task.ExecutionMode, detail.Subtasks.Count > 0, task.ParentTaskId.HasValue),
                Tags = tags
            };
            AdapterLaunchResult launchResult = await TransientHarnessFailureClassifier.LaunchWithRetryAsync(
                adapter,
                launchRequest,
                launchTimeoutSeconds,
                _boardService.Config.ResolveTransientDispatchMaxRetries(),
                _boardService.Config.DispatchLaunchRetryBaseDelayMs,
                onRetrying: (retryAttempt, maxRetries, delay, ex) =>
                {
                    _logger.LogWarning(
                        ex,
                        "工单 #{TaskId} 通过 {Adapter} 拉起会话遇瞬时异常，将在 {DelayMs}ms 后进行第 {RetryAttempt}/{MaxRetries} 次重试",
                        task.Id,
                        adapter.Name,
                        (int)delay.TotalMilliseconds,
                        retryAttempt,
                        maxRetries);
                    _boardService.AppendTaskNotice(
                        task.Id,
                        $"通过 {adapter.Name} 拉起会话遇瞬时异常（第 {retryAttempt}/{maxRetries} 次重试，{delay.TotalSeconds:0.#}s 后重试）：{ex.Message}");
                },
                delayAsync: DispatchRetryDelayAsync,
                cancellationToken: effectiveCt).ConfigureAwait(false);

            if (effectiveCt.IsCancellationRequested)
            {
                _logger.LogWarning(
                    "工单 #{TaskId} 拉起会话 {SessionId}（{Adapter}）返回前当前派发已取消（慢适配器忽略取消），立即取消孤儿会话而不覆盖写回。",
                    task.Id,
                    launchResult.SessionId,
                    adapter.Name);
                await CancelOrphanSessionSafeAsync(adapter, launchResult.SessionId, task.Id).ConfigureAwait(false);
                if (!dispatchToken.IsCancellationRequested)
                {
                    _boardService.TryReturnOrphanedClaimedTaskToQueued(task.Id, "服务停机导致派发中断，已退回排队等待重启后继续。");
                }

                await ReleaseNewlyAcquiredWorkspaceOnAbortAsync(newlyAcquiredWorkspace, acquiredLease, task.Id, dispatchLease).ConfigureAwait(false);
                return;
            }

            if (!_boardService.TryBindExecutionContextIfActive(
                task.Id,
                launchResult.SessionId,
                launchResult.SessionTitle,
                branchName,
                worktreePath,
                out _,
                sessionLaunchedReadOnly: launchReadOnly))
            {
                _logger.LogWarning(
                    "工单 #{TaskId} 在拉起会话 {SessionId}（{Adapter}）期间已进入终态、休眠挂起或已回队，立即取消孤儿会话并回收新建隔离区。",
                    task.Id,
                    launchResult.SessionId,
                    adapter.Name);
                await CancelOrphanSessionSafeAsync(adapter, launchResult.SessionId, task.Id).ConfigureAwait(false);
                await ReleaseNewlyAcquiredWorkspaceOnAbortAsync(newlyAcquiredWorkspace, acquiredLease, task.Id, dispatchLease).ConfigureAwait(false);
                return;
            }

            _logger.LogInformation(
                "工单 #{TaskId} 已派发至 {Adapter}，会话 {SessionId}（ReadOnly={ReadOnly}）",
                task.Id,
                adapter.Name,
                launchResult.SessionId,
                launchReadOnly);
        }
        catch (GovernanceGateException gex)
        {
            await ReleaseInPlaceOnDispatchFailureAsync(acquiredInPlaceLease, task.Id, branchName, worktreePath).ConfigureAwait(false);
            _logger.LogWarning("工单 #{TaskId} 派发被治理门禁拦截：{Reason}", task.Id, gex.Message);
            _boardService.MarkBlockedOrFailed(task.Id, gex.Message, isBlockedReport: true);
        }
        catch (OperationCanceledException) when (effectiveCt.IsCancellationRequested)
        {
            if (dispatchToken.IsCancellationRequested)
            {
                _logger.LogWarning("工单 #{TaskId} 在途派发已被巡检或取消操作中断。", task.Id);
            }
            else
            {
                _logger.LogWarning("工单 #{TaskId} 在派发过程中因服务停机被中断，正在退回排队", task.Id);
                _boardService.TryReturnOrphanedClaimedTaskToQueued(task.Id, "服务停机导致派发中断，已退回排队等待重启后继续。");
            }

            await ReleaseNewlyAcquiredWorkspaceOnAbortAsync(newlyAcquiredWorkspace, acquiredLease, task.Id, dispatchLease).ConfigureAwait(false);
        }
        catch (Exception ex)
        {
            await ReleaseInPlaceOnDispatchFailureAsync(acquiredInPlaceLease, task.Id, branchName, worktreePath).ConfigureAwait(false);
            _logger.LogError(ex, "派发工单 #{TaskId} 失败", task.Id);
            _boardService.MarkBlockedOrFailed(task.Id, $"派发任务失败：{ex.Message}", isBlockedReport: false);
        }
    }

    private (bool IsPlanOnlyLeaf, bool LaunchReadOnly, Enum_ReadOnlyModeKind ReadOnlyModeKind) ResolvePlanOnlyLaunchPolicy(
        TaskItem task,
        int subtaskCount,
        IHarnessAdapter adapter)
    {
        bool isPlanOnlyLeaf =
            task.ExecutionMode == Enum_ExecutionMode.PlanOnly &&
            subtaskCount == 0;
        bool enforceReadOnlyLaunch =
            isPlanOnlyLeaf &&
            _boardService.Config.EnforceReadOnlyInPlanOnly;
        bool launchReadOnly =
            enforceReadOnlyLaunch &&
            adapter.Capabilities.SupportsReadOnlyLaunchMode;
        Enum_ReadOnlyModeKind readOnlyModeKind = enforceReadOnlyLaunch
            ? Enum_ReadOnlyModeKind.InteractiveCli
            : Enum_ReadOnlyModeKind.None;
        return (isPlanOnlyLeaf, launchReadOnly, readOnlyModeKind);
    }

    private async Task ReleaseInPlaceOnDispatchFailureAsync(
        bool acquiredInPlaceLease,
        long taskId,
        string? branchName,
        string? worktreePath)
    {
        if (!acquiredInPlaceLease)
        {
            return;
        }

        try
        {
            await _vcsProvider.ReleaseIsolationAsync(
                new TaskItem
                {
                    Id = taskId,
                    BranchName = branchName,
                    WorktreePath = worktreePath,
                    Status = Enum_TaskStatus.Failed
                },
                deleteBranch: _vcsProvider.Capabilities.SupportsLocalCommit,
                CancellationToken.None).ConfigureAwait(false);
            _boardService.ClearWorktreeLocation(taskId);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "工单 #{TaskId} 派发失败后回滚原地工作区失败", taskId);
        }
    }

    private async Task ReleaseNewlyAcquiredWorkspaceOnAbortAsync(
        bool newlyAcquired,
        VcsWorkspaceLease? lease,
        long taskId,
        InFlightDispatchLease? ownerLease = null)
    {
        if (!newlyAcquired || lease is null)
        {
            return;
        }

        RefCountedDispatchCts? ownerEntry = ownerLease?.Entry as RefCountedDispatchCts;
        if (ShouldUseInPlaceAcquireGate())
        {
            await ExecuteUnderInPlaceGateAsync(
                async _ =>
                {
                    await ReleaseNewlyAcquiredWorkspaceOnAbortCoreAsync(
                        newlyAcquired,
                        lease,
                        taskId,
                        ownerEntry,
                        wasBoundToTask: true).ConfigureAwait(false);
                    return 0;
                },
                CancellationToken.None).ConfigureAwait(false);
            return;
        }

        await ReleaseNewlyAcquiredWorkspaceOnAbortCoreAsync(
            newlyAcquired,
            lease,
            taskId,
            ownerEntry,
            wasBoundToTask: true).ConfigureAwait(false);
    }

    private async Task ReleaseNewlyAcquiredWorkspaceOnAbortCoreAsync(
        bool newlyAcquired,
        VcsWorkspaceLease? lease,
        long taskId,
        RefCountedDispatchCts? ownerEntry,
        bool wasBoundToTask)
    {
        if (!newlyAcquired || lease is null)
        {
            return;
        }

        if (HasDifferentActiveDispatch(taskId, ownerEntry))
        {
            _logger.LogWarning(
                "工单 #{TaskId} 已存在更新代次的活跃派发，跳过旧派发对隔离工作区 {WorkspacePath} 的中止清理以避免破坏新派发工作区。",
                taskId,
                lease.WorkspacePath);
            return;
        }

        if (wasBoundToTask)
        {
            TaskItem? currentTask = _boardService.GetTaskDetail(taskId)?.Task;
            bool sameWorkspace = currentTask is not null
                && string.Equals(currentTask.WorktreePath, lease.WorkspacePath, StringComparison.OrdinalIgnoreCase);
            if (!sameWorkspace)
            {
                _logger.LogInformation(
                    "工单 #{TaskId} 当前已不再指向旧隔离工作区 {WorkspacePath}（现为 {CurrentWorktree}），跳过旧派发中止清理。",
                    taskId,
                    lease.WorkspacePath,
                    currentTask?.WorktreePath ?? "<empty>");
                return;
            }

            bool isActiveNonPaused = currentTask!.Status is Enum_TaskStatus.Running
                or Enum_TaskStatus.Planning
                or Enum_TaskStatus.MergeQueued
                || (currentTask.Status == Enum_TaskStatus.Waiting && currentTask.WaitKind != Enum_WaitKind.UserPaused);
            bool hasBoundSession = !string.IsNullOrWhiteSpace(currentTask.SessionId);
            if (isActiveNonPaused && (hasBoundSession || ownerEntry?.IsCancelledOrRetired == true))
            {
                _logger.LogWarning(
                    "工单 #{TaskId} 当前已处于活跃态（Status={Status}, SessionId={SessionId}），跳过旧派发对隔离工作区 {WorkspacePath} 的中止清理以避免破坏新派发工作区。",
                    taskId,
                    currentTask.Status,
                    currentTask.SessionId ?? "<none>",
                    lease.WorkspacePath);
                return;
            }
        }

        try
        {
            await _vcsProvider.ReleaseIsolationAsync(
                new TaskItem
                {
                    Id = taskId,
                    BranchName = lease.BranchName,
                    WorktreePath = lease.WorkspacePath,
                    BaselineCommitHash = lease.BaselineId,
                    Status = Enum_TaskStatus.Cancelled
                },
                deleteBranch: _vcsProvider.Capabilities.SupportsLocalCommit,
                CancellationToken.None).ConfigureAwait(false);
            if (wasBoundToTask)
            {
                _boardService.ClearWorktreeLocation(taskId);
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "工单 #{TaskId} 派发中止后释放新建隔离工作区失败", taskId);
        }
    }

    private bool HasDifferentActiveDispatch(long taskId, RefCountedDispatchCts? ownerEntry)
    {
        lock (_inFlightDrainLock)
        {
            if (!_inFlightDispatchCts.TryGetValue(taskId, out RefCountedDispatchCts? current))
            {
                return false;
            }

            return ownerEntry is null
                ? !current.IsCancelledOrRetired
                : !ReferenceEquals(current, ownerEntry);
        }
    }

    private async Task CancelOrphanSessionSafeAsync(IHarnessAdapter adapter, string sessionId, long taskId)
    {
        try
        {
            if (adapter.IsAvailable)
            {
                await adapter.CancelSessionAsync(sessionId, CancellationToken.None).ConfigureAwait(false);
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "取消工单 #{TaskId} 孤儿会话 {SessionId}（{Adapter}）失败", taskId, sessionId, adapter.Name);
        }
    }

    internal void MarkDispatchInFlight(long taskId)
    {
        lock (_inFlightDrainLock)
        {
            int next = _inFlightRefCounts.TryGetValue(taskId, out int cur) ? cur + 1 : 1;
            _inFlightRefCounts[taskId] = next;
            if (!_inFlightDispatchCts.ContainsKey(taskId))
            {
                _inFlightDispatches[taskId] = DateTimeOffset.UtcNow;
            }
            else
            {
                _inFlightDispatches.TryAdd(taskId, DateTimeOffset.UtcNow);
            }
        }
    }

    internal void UnmarkDispatchInFlight(long taskId)
    {
        RefCountedDispatchCts? entryToRetire = null;
        lock (_inFlightDrainLock)
        {
            if (_inFlightRefCounts.TryGetValue(taskId, out int cur))
            {
                if (cur > 1)
                {
                    _inFlightRefCounts[taskId] = cur - 1;
                }
                else
                {
                    _inFlightRefCounts.Remove(taskId);
                    _inFlightDispatches.TryRemove(taskId, out _);
                    if (_inFlightDispatchCts.Remove(taskId, out RefCountedDispatchCts? removed))
                    {
                        entryToRetire = removed;
                    }

                    if (_inFlightDispatches.IsEmpty && _inFlightDrainTcs is not null)
                    {
                        _inFlightDrainTcs.TrySetResult(true);
                        _inFlightDrainTcs = null;
                    }
                }
            }
        }

        entryToRetire?.Retire();
    }

    /// <summary>
    /// 取消并摘除指定工单当前代次在途派发（锁内摘除，锁外 CancelAndRetire），
    /// 保证取消与释放线程安全且后续新派发必定获得全新未取消令牌。
    /// </summary>
    public bool CancelInFlightDispatch(long taskId)
    {
        RefCountedDispatchCts? entryToCancel = null;
        lock (_inFlightDrainLock)
        {
            if (_inFlightDispatchCts.Remove(taskId, out RefCountedDispatchCts? existing))
            {
                entryToCancel = existing;
            }
        }

        if (entryToCancel is null)
        {
            return false;
        }

        entryToCancel.CancelAndRetire();
        return true;
    }

    private InFlightDispatchLease AcquireInFlightDispatchLease(long taskId)
    {
        RefCountedDispatchCts entry;
        CancellationToken token;
        lock (_inFlightDrainLock)
        {
            int next = _inFlightRefCounts.TryGetValue(taskId, out int cur) ? cur + 1 : 1;
            _inFlightRefCounts[taskId] = next;

            if (_inFlightDispatchCts.TryGetValue(taskId, out RefCountedDispatchCts? existing)
                && existing.TryAddRef(out token))
            {
                entry = existing;
                _inFlightDispatches.TryAdd(taskId, existing.StartedAtUtc);
            }
            else
            {
                DateTimeOffset now = DateTimeOffset.UtcNow;
                entry = new RefCountedDispatchCts(Interlocked.Increment(ref _nextDispatchGeneration), now);
                entry.TryAddRef(out token);
                _inFlightDispatchCts[taskId] = entry;
                _inFlightDispatches[taskId] = now;
            }
        }

        return new InFlightDispatchLease(
            token,
            onDispose: () => ReleaseInFlightDispatchLease(taskId, entry),
            generation: entry.Generation,
            entry: entry);
    }

    private void ReleaseInFlightDispatchLease(long taskId, RefCountedDispatchCts entry)
    {
        bool shouldDisposeEntry;
        RefCountedDispatchCts? entryToRetire = null;
        lock (_inFlightDrainLock)
        {
            bool entryZero = entry.ReleaseRef(out shouldDisposeEntry);
            if (entryZero
                && _inFlightDispatchCts.TryGetValue(taskId, out RefCountedDispatchCts? current)
                && ReferenceEquals(current, entry))
            {
                _inFlightDispatchCts.Remove(taskId);
                entryToRetire = entry;
            }

            if (_inFlightRefCounts.TryGetValue(taskId, out int cur))
            {
                if (cur > 1)
                {
                    _inFlightRefCounts[taskId] = cur - 1;
                }
                else
                {
                    _inFlightRefCounts.Remove(taskId);
                    _inFlightDispatches.TryRemove(taskId, out _);
                    if (_inFlightDispatchCts.Remove(taskId, out RefCountedDispatchCts? removed))
                    {
                        entryToRetire ??= removed;
                    }

                    if (_inFlightDispatches.IsEmpty && _inFlightDrainTcs is not null)
                    {
                        _inFlightDrainTcs.TrySetResult(true);
                        _inFlightDrainTcs = null;
                    }
                }
            }
        }

        if (shouldDisposeEntry)
        {
            entry.DisposeCts();
        }

        entryToRetire?.Retire();
    }

    public async Task<TaskItem> AttachExistingSessionAsync(
        AttachSessionTaskRequest request,
        CancellationToken cancellationToken)
    {
        string adapterName = string.IsNullOrWhiteSpace(request.AdapterName)
            ? _boardService.Config.DefaultAdapter
            : request.AdapterName.Trim();

        string resolvedTitle = request.Title?.Trim() ?? string.Empty;
        if (string.IsNullOrWhiteSpace(resolvedTitle))
        {
            try
            {
                IHarnessAdapter adapter = _adapterRegistry.Resolve(adapterName);
                if (adapter.IsAvailable)
                {
                    AdapterSessionStatus status = await adapter.GetSessionStatusAsync(request.SessionId.Trim(), cancellationToken).ConfigureAwait(false);
                    if (!string.IsNullOrWhiteSpace(status.Title))
                    {
                        resolvedTitle = status.Title.Trim();
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "读取现有会话 {SessionId} 标题失败，将使用默认标题", request.SessionId);
            }
        }

        string? baselineHash = await _vcsProvider.GetBaselineIdAsync(refreshRemote: true, cancellationToken).ConfigureAwait(false);
        return _boardService.AttachExistingSession(request, resolvedTitle, baselineHash);
    }

    public async Task<TaskItem> CompleteTaskManuallyAsync(
        long taskId,
        string? commitHash,
        string? completionSummary,
        bool autoDetected,
        CancellationToken cancellationToken,
        string? walkthroughDocPath = null,
        string? walkthroughContent = null)
    {
        TaskDetailSnapshot? detail = _boardService.GetTaskDetail(taskId);
        bool isManualTask = detail?.Task.ExecutionMode == Enum_ExecutionMode.Manual;
        if (!isManualTask && _governanceService is not null && detail is not null && TaskGovernanceService.HasEffectiveSubtasks(detail.Subtasks))
        {
            string? parentCandidateFingerprint = null;
            if (!string.IsNullOrWhiteSpace(detail.Task.WorktreePath))
            {
                VcsCandidateSnapshot snap = await _vcsProvider.CaptureCandidateAsync(detail.Task, cancellationToken).ConfigureAwait(false);
                if (!string.IsNullOrWhiteSpace(snap.Fingerprint))
                {
                    parentCandidateFingerprint = snap.Fingerprint;
                }
            }

            _governanceService.ValidateParentAuditForClosure(detail.Task, detail.Subtasks, parentCandidateFingerprint);
        }

        // 先校验 Walkthrough（如提供内容则先写入），避免未填 Walkthrough 时多余执行 git 查询。
        string? validatedWalkthrough = _boardService.PrepareAndValidateWalkthroughForClosure(
            taskId,
            walkthroughDocPath,
            walkthroughContent);

        string? resolvedHash = !string.IsNullOrWhiteSpace(commitHash)
            ? commitHash.Trim()
            : isManualTask
                ? null
                : await _vcsProvider.GetBaselineIdAsync(refreshRemote: false, cancellationToken).ConfigureAwait(false);

        TaskItem updated = _boardService.MarkCompletedManually(
            taskId,
            resolvedHash,
            completionSummary,
            autoDetected,
            validatedWalkthrough,
            skipParentAuditValidation: true);

        if (_workflowCoordinator is not null && _workflowCoordinator.HasActiveWorkflowRun(taskId))
        {
            _workflowCoordinator.CancelActiveRunForTask(
                taskId,
                "工单已由人工手动标记完成，关联活跃工作流运行已同步安全取消。");
        }
        string hashText = string.IsNullOrWhiteSpace(resolvedHash) ? "-" : resolvedHash[..Math.Min(12, resolvedHash.Length)];
        _governanceService?.ClearTaskReadOnlyBaselines(taskId);
        _mergeWaitHub?.NotifyMerged(
            taskId,
            resolvedHash,
            _boardService.Config.BaseBranch,
            $"工单 #{taskId} 已标记完成（提交：{hashText}）。");
        await TryRecordTaskLedgerAsync(updated, ResolveLedgerPhase(updated), cancellationToken).ConfigureAwait(false);
        return updated;
    }

    /// <summary>
    /// 由人工从【人工参与】工单主动拉起 AI 协助会话（不改变工单 Waiting/HumanAction 状态、不创建 Worktree、不占并发槽）。
    /// 统一走 IHarnessAdapter.LaunchSessionAsync，同步兼容所有已支持的 Harness。
    /// </summary>
    public async Task<ManualAssistSessionLaunchResult> LaunchManualAssistSessionAsync(
        long taskId,
        string? userInstruction,
        string? adapterNameOverride,
        string? modelOverride,
        CancellationToken cancellationToken)
    {
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        TaskItem task = detail.Task;
        if (task.ExecutionMode != Enum_ExecutionMode.Manual)
        {
            throw new InvalidOperationException($"工单 #{taskId} 不是【人工参与】类型工单，无法通过该入口拉起人工协助会话。");
        }

        if (TaskStateMachine.IsTerminal(task.Status))
        {
            throw new InvalidOperationException($"工单 #{taskId} 已处于终态 {task.Status}，不能再拉起协助会话。");
        }

        EnsureTaskScopeConfigNotCorrupted(task, "拉起人工协助会话");

        (string resolvedAdapterName, string resolvedModel) = _boardService.Config.UserModelTiers.ResolveAdapterAndModel(
            requestedAdapter: !string.IsNullOrWhiteSpace(adapterNameOverride) ? adapterNameOverride.Trim() : task.AdapterName,
            requestedModel: !string.IsNullOrWhiteSpace(modelOverride) ? modelOverride.Trim() : task.Model,
            inheritedTagModel: null,
            _boardService.Config.DefaultAdapter,
            _boardService.Config.DefaultModel,
            unconfiguredTierFallback: ResolveUnconfiguredTierFallbackForAdapter);

        IHarnessAdapter adapter = _adapterRegistry.Resolve(resolvedAdapterName);
        if (!adapter.IsAvailable)
        {
            throw new InvalidOperationException($"目标执行环境 {adapter.Name} 当前不可用（{adapter.StatusSummary}），请切换其他可用环境或先恢复连接。");
        }

        string? effectiveLaunchModel = string.IsNullOrWhiteSpace(resolvedModel)
            ? ResolveEffectiveLaunchModel(task, adapter)
            : resolvedModel;
        string sessionTitle = TaskPromptBuilder.BuildManualAssistSessionTitle(task);
        IReadOnlyList<string>? tagHints = _tagService?.CollectPromptHints(task.TagIds);
        HarnessPromptProfile promptProfile = _promptProfileResolver.ResolveForAdapter(adapter.Name);
        HydratedContextPack hydratedContext = TaskContextHydrator.Hydrate(
            _boardService.Config.RepositoryRoot,
            task.ContextRefs,
            _boardService.Config,
            _boardService.Config.RepositoryRoot,
            detail.StorageDirPath);

        string prompt = TaskPromptBuilder.BuildManualAssistPrompt(
            detail,
            _boardService.Config,
            userInstruction,
            tagHints,
            promptProfile,
            hydratedContext,
            _vcsProvider.Capabilities);

        AdapterLaunchRequest launchRequest = new()
        {
            Task = task,
            SessionTitle = sessionTitle,
            Prompt = prompt,
            ExecutionMode = Enum_ExecutionMode.Manual,
            RepositoryRoot = _boardService.Config.RepositoryRoot,
            WorktreePath = null,
            ModelOverride = effectiveLaunchModel,
            ReadOnlyModeKind = Enum_ReadOnlyModeKind.None,
            PromptTempDirectory = ResolveInternalPromptTempDirectory(detail.StorageDirPath),
            RepositoryId = _boardService.Config.RepositoryId,
            ToolProfile = null,
            Tags =
            [
                AdapterConsts.TAG_AGENT_BOARD,
                $"task-{task.Id}",
                AdapterConsts.TAG_MANUAL_ASSIST
            ]
        };

        int launchTimeoutSeconds = _boardService.Config.DispatchLaunchTimeoutSeconds;
        AdapterLaunchResult launchResult = await TransientHarnessFailureClassifier.LaunchWithRetryAsync(
            adapter,
            launchRequest,
            launchTimeoutSeconds,
            _boardService.Config.ResolveTransientDispatchMaxRetries(),
            _boardService.Config.DispatchLaunchRetryBaseDelayMs,
            timeoutMessagePrefix: $"调用 {adapter.Name} 拉起人工协助会话超时",
            onRetrying: (retryAttempt, maxRetries, delay, ex) =>
            {
                _logger.LogWarning(
                    ex,
                    "人工协助工单 #{TaskId} 通过 {Adapter} 拉起会话遇瞬时异常，将在 {DelayMs}ms 后进行第 {RetryAttempt}/{MaxRetries} 次重试",
                    task.Id,
                    adapter.Name,
                    (int)delay.TotalMilliseconds,
                    retryAttempt,
                    maxRetries);
                _boardService.AppendTaskNotice(
                    task.Id,
                    $"通过 {adapter.Name} 拉起人工协助会话遇瞬时异常（第 {retryAttempt}/{maxRetries} 次重试，{delay.TotalSeconds:0.#}s 后重试）：{ex.Message}");
            },
            delayAsync: DispatchRetryDelayAsync,
            cancellationToken: cancellationToken).ConfigureAwait(false);

        string recordedModel = string.IsNullOrWhiteSpace(effectiveLaunchModel) ? task.Model : effectiveLaunchModel;
        TaskItem updated = _boardService.BindAssistSessionForManualTask(
            taskId,
            launchResult.SessionId,
            launchResult.SessionTitle,
            adapter.Name,
            recordedModel,
            userInstruction);
        string? openHint = adapter.BuildSessionOpenHint(launchResult.SessionId);

        _logger.LogInformation(
            "人工参与工单 #{TaskId} 已由用户拉起 AI 协助会话 {SessionId}（Adapter={Adapter}, Model={Model}）",
            taskId,
            launchResult.SessionId,
            adapter.Name,
            recordedModel);

        return new ManualAssistSessionLaunchResult(
            updated,
            launchResult.SessionId,
            launchResult.SessionTitle,
            adapter.Name,
            recordedModel,
            openHint);
    }

    public Task<TaskArchiveResult> ArchiveTaskAsync(
        long taskId,
        bool archived,
        CancellationToken cancellationToken)
    {
        return _archiveService.ArchiveTaskAsync(taskId, archived, includeSubtasks: false, cancellationToken);
    }

    public Task<TaskArchiveResult> ArchiveTaskAsync(
        long taskId,
        bool archived,
        bool includeSubtasks,
        CancellationToken cancellationToken,
        bool syncSessionsInBackground = false)
    {
        return _archiveService.ArchiveTaskAsync(taskId, archived, includeSubtasks, cancellationToken, syncSessionsInBackground);
    }

    public Task<TaskArchiveResult> ArchiveTasksBatchAsync(
        IReadOnlyList<long> taskIds,
        bool archived,
        CancellationToken cancellationToken,
        bool syncSessionsInBackground = true)
    {
        return _archiveService.ArchiveTasksBatchAsync(taskIds, archived, cancellationToken, syncSessionsInBackground);
    }

    public Task ProcessPendingMergeRetryFallbacksAsync(
        CancellationToken cancellationToken,
        DateTimeOffset? nowOverride = null)
    {
        return _mergeRetryCoordinator.ProcessPendingFallbacksAsync(cancellationToken, nowOverride);
    }

    public Task<AdapterSessionStatus?> TryGetLiveSessionStatusAsync(TaskItem task, CancellationToken cancellationToken)
        => _liveStatusProbeCache.TryGetLiveSessionStatusAsync(task, cancellationToken);

    public Task<AdapterSessionStatus?> TryGetLiveSessionStatusForSessionAsync(
        string adapterName,
        string sessionId,
        CancellationToken cancellationToken)
        => _liveStatusProbeCache.TryGetLiveSessionStatusForSessionAsync(adapterName, sessionId, cancellationToken);

    public Task<AdapterSessionStatus?> TryGetLiveSessionStatusFastAsync(
        TaskItem task,
        CancellationToken cancellationToken,
        TimeSpan? timeout = null)
        => _liveStatusProbeCache.TryGetLiveSessionStatusFastAsync(task, cancellationToken, timeout);

    public void Dispose()
    {
        if (Interlocked.Exchange(ref _disposed, 1) != 0)
        {
            return;
        }

        _inPlaceAcquireGate.RetireAndDisposeIfUnreferenced();

        List<RefCountedDispatchCts> toCancel = [];
        lock (_inFlightDrainLock)
        {
            toCancel.AddRange(_inFlightDispatchCts.Values);
            _inFlightDispatchCts.Clear();
        }

        foreach (RefCountedDispatchCts entry in toCancel)
        {
            entry.CancelAndRetire();
        }
    }

    public Task<AdapterSubagentActivity?> TryGetSubagentActivityAsync(TaskItem task, CancellationToken cancellationToken)
        => _liveStatusProbeCache.TryGetSubagentActivityAsync(task, cancellationToken);

    public async Task<TaskItem> StartImplementationAsync(
        long taskId,
        bool launchNewSession,
        CancellationToken cancellationToken,
        IReadOnlyList<string>? approvedScopes = null,
        string? approvalText = null,
        string? expectedPlanSha256 = null,
        string approvedBy = "user",
        string approvalSource = ProtocolConsts.CHANNEL_APPROVAL_SOURCE_USER_UI)
    {
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        EnsureTaskScopeConfigNotCorrupted(detail.Task, "启动开发");

        if (detail.Task.Status == Enum_TaskStatus.Waiting && detail.Task.WaitKind == Enum_WaitKind.WorkflowApproval)
        {
            throw new InvalidOperationException(
                $"工单 #{taskId} 当前处于工作流人工审批门禁（Waiting/WorkflowApproval），禁止通过「启动开发」绕过审批。");
        }

        if (detail.Task.ExecutionMode == Enum_ExecutionMode.Workflow
            && !string.IsNullOrWhiteSpace(detail.Task.WorkflowRunId))
        {
            throw new InvalidOperationException(
                $"工单 #{taskId} 正由活跃工作流运行 {detail.Task.WorkflowRunId} 编排，禁止直接调用旧生命周期操作「启动开发」。");
        }

        List<string>? resolvedScopes = approvedScopes is not null ? [.. approvedScopes] : null;
        long? planVersionId = null;
        if (_governanceService is not null)
        {
            (resolvedScopes, planVersionId) = _governanceService.ValidatePlanAndResolveStartScope(
                detail.Task,
                approvedScopes,
                expectedPlanSha256);
        }

        // 防只读沙箱死锁：若原 PlanOnly 会话以原生只读模式启动且无法原地切写，自动升级为新开可写 [Dev] 会话。
        bool effectiveLaunchNewSession = launchNewSession || detail.Task.SessionLaunchedReadOnly;
        TaskItem isolationTask = CloneTaskForIsolation(detail.Task, resolvedScopes);
        using InFlightDispatchLease? dispatchLease = effectiveLaunchNewSession
            ? AcquireInFlightDispatchLease(taskId)
            : null;
        CancellationToken dispatchToken = dispatchLease?.Token ?? CancellationToken.None;
        using CancellationTokenSource? linkedStartCts = effectiveLaunchNewSession
            ? CancellationTokenSource.CreateLinkedTokenSource(cancellationToken, dispatchToken)
            : null;
        CancellationToken effectiveCt = linkedStartCts?.Token ?? cancellationToken;

        try
        {
            async Task<(VcsWorkspaceLease Lease, TaskItem Updated)> IsolateAndMarkStartedAsync(CancellationToken ct)
            {
                SyncIsolationStateToRuntime();
                if (_vcsProvider.Capabilities.UsesInPlaceWorkspace
                    && _boardService.HasActiveInPlaceContention(taskId, out long holderTaskId, out bool blockedByReadLease))
                {
                    if (blockedByReadLease)
                    {
                        throw new InvalidOperationException(
                            $"当前仓库处于原地受影响文件备份模式，存在活跃只读委派租约，请待只读委派结束后再启动工单 #{taskId}。");
                    }

                    throw new InvalidOperationException(
                        $"当前仓库处于原地受影响文件备份模式（串行执行），工单 #{holderTaskId} 正在占用主工作区，请待其完成或撤销后再启动工单 #{taskId}。");
                }

                VcsWorkspaceLease acquired = await _vcsProvider.IsolateAsync(isolationTask, ct).ConfigureAwait(false);
                SyncIsolationStateToRuntime();
                try
                {
                    TaskItem started = _boardService.MarkImplementationStarted(
                        taskId,
                        acquired.BranchName,
                        acquired.WorkspacePath,
                        acquired.BaselineId,
                        planVersionId,
                        resolvedScopes,
                        approvalText,
                        approvedBy,
                        approvalSource);
                    return (acquired, started);
                }
                catch
                {
                    try
                    {
                        TaskItem rollbackTask = CloneTaskForIsolation(detail.Task, resolvedScopes);
                        rollbackTask.WorktreePath = acquired.WorkspacePath;
                        rollbackTask.BranchName = acquired.BranchName;
                        rollbackTask.BaselineCommitHash = acquired.BaselineId;
                        await _vcsProvider.ReleaseIsolationAsync(
                                rollbackTask,
                                deleteBranch: _vcsProvider.Capabilities.SupportsLocalCommit,
                                CancellationToken.None)
                            .ConfigureAwait(false);
                    }
                    catch
                    {
                        // 回滚失败不掩盖原始状态转换异常。
                    }

                    throw;
                }
            }

            (VcsWorkspaceLease lease, TaskItem updated) = ShouldUseInPlaceAcquireGate()
                ? await ExecuteUnderInPlaceGateAsync(IsolateAndMarkStartedAsync, effectiveCt).ConfigureAwait(false)
                : await IsolateAndMarkStartedAsync(effectiveCt).ConfigureAwait(false);

            if (effectiveLaunchNewSession)
            {
                IHarnessAdapter adapter = _adapterRegistry.Resolve(updated.AdapterName);
                if (!adapter.IsAvailable)
                {
                    throw new InvalidOperationException($"运行环境 {adapter.Name} 当前不可用，无法自动拉起开发会话。");
                }

                TaskDetailSnapshot latestDetail = _boardService.GetTaskDetail(taskId) ?? detail;
                TaskItem autoModeClone = CloneAsAutoImplement(latestDetail.Task);
                TaskDetailSnapshot autoDetail = new()
                {
                    Task = autoModeClone,
                    ParentTask = latestDetail.ParentTask,
                    ParentContext = latestDetail.ParentContext,
                    Subtasks = latestDetail.Subtasks,
                    SubtaskProgress = latestDetail.SubtaskProgress,
                    Tags = latestDetail.Tags,
                    Prerequisites = latestDetail.Prerequisites,
                    Dependents = latestDetail.Dependents,
                    Events = latestDetail.Events,
                    Messages = latestDetail.Messages,
                    Attachments = latestDetail.Attachments,
                    StorageDirPath = latestDetail.StorageDirPath,
                    WorkspaceFiles = latestDetail.WorkspaceFiles,
                    Governance = latestDetail.Governance
                };

                HydratedContextPack? implHydratedContext = autoDetail.Task.ContextRefs.Count > 0
                    ? TaskContextHydrator.Hydrate(
                        lease.WorkspacePath,
                        autoDetail.Task.ContextRefs,
                        _boardService.Config,
                        _boardService.Config.RepositoryRoot,
                        latestDetail.StorageDirPath)
                    : null;
                string basePrompt = TaskPromptBuilder.BuildInitialPrompt(
                    autoDetail,
                    _boardService.Config,
                    lease.WorkspacePath,
                    lease.BranchName,
                    _tagService?.CollectPromptHints(updated.TagIds),
                    adapter.Capabilities.PromptProfile,
                    hydratedContext: implHydratedContext,
                    vcsCapabilities: _vcsProvider.Capabilities);
                string fullPrompt = string.IsNullOrWhiteSpace(updated.PlanSummary)
                    ? basePrompt
                    : $"{basePrompt}\n\n## 已批准方案摘要\n{updated.PlanSummary}\n{(string.IsNullOrWhiteSpace(updated.PlanDocPath) ? string.Empty : $"方案文件：`{updated.PlanDocPath}`")}";

                string sessionTitle = $"[#{updated.Id}][Dev] {updated.Title}";
                AdapterLaunchResult launch = await TransientHarnessFailureClassifier.LaunchWithRetryAsync(
                    adapter,
                    new AdapterLaunchRequest
                    {
                        Task = updated,
                        SessionTitle = sessionTitle,
                        Prompt = fullPrompt,
                        ExecutionMode = Enum_ExecutionMode.AutoImplement,
                        RepositoryRoot = _boardService.Config.RepositoryRoot,
                        WorktreePath = lease.WorkspacePath,
                        ModelOverride = ResolveEffectiveLaunchModel(updated, adapter),
                        ReadOnlyMode = false,
                        PromptTempDirectory = ResolveInternalPromptTempDirectory(latestDetail.StorageDirPath),
                        RepositoryId = _boardService.Config.RepositoryId,
                        ToolProfile = ResolveLaunchToolProfile(Enum_ExecutionMode.AutoImplement, autoDetail.Subtasks.Count > 0, updated.ParentTaskId.HasValue),
                        Tags = [AdapterConsts.TAG_AGENT_BOARD, $"task-{updated.Id}", AdapterConsts.TAG_AUTO_IMPL]
                    },
                    _boardService.Config.DispatchLaunchTimeoutSeconds,
                    _boardService.Config.ResolveTransientDispatchMaxRetries(),
                    _boardService.Config.DispatchLaunchRetryBaseDelayMs,
                    onRetrying: (retryAttempt, maxRetries, delay, ex) =>
                    {
                        _logger.LogWarning(
                            ex,
                            "工单 #{TaskId} 方案开工拉起 {Adapter} 会话遇瞬时异常，将在 {DelayMs}ms 后进行第 {RetryAttempt}/{MaxRetries} 次重试",
                            updated.Id,
                            adapter.Name,
                            (int)delay.TotalMilliseconds,
                            retryAttempt,
                            maxRetries);
                        _boardService.AppendTaskNotice(
                            updated.Id,
                            $"通过 {adapter.Name} 拉起会话遇瞬时异常（第 {retryAttempt}/{maxRetries} 次重试，{delay.TotalSeconds:0.#}s 后重试）：{ex.Message}");
                    },
                    delayAsync: DispatchRetryDelayAsync,
                    cancellationToken: effectiveCt).ConfigureAwait(false);

                if (effectiveCt.IsCancellationRequested)
                {
                    _logger.LogWarning(
                        "工单 #{TaskId} 方案开工拉起会话 {SessionId}（{Adapter}）返回前当前派发已取消（慢适配器忽略取消），立即取消孤儿会话而不覆盖写回。",
                        updated.Id,
                        launch.SessionId,
                        adapter.Name);
                    await CancelOrphanSessionSafeAsync(adapter, launch.SessionId, updated.Id).ConfigureAwait(false);
                    return updated;
                }

                if (_boardService.TryBindExecutionContextIfActive(
                    updated.Id,
                    launch.SessionId,
                    launch.SessionTitle,
                    lease.BranchName,
                    lease.WorkspacePath,
                    out TaskItem? boundTask,
                    sessionLaunchedReadOnly: false))
                {
                    updated = boundTask ?? updated;
                }
                else
                {
                    _logger.LogWarning(
                        "工单 #{TaskId} 方案开工拉起会话 {SessionId}（{Adapter}）期间已进入终态或休眠挂起，立即取消孤儿会话。",
                        updated.Id,
                        launch.SessionId,
                        adapter.Name);
                    await CancelOrphanSessionSafeAsync(adapter, launch.SessionId, updated.Id).ConfigureAwait(false);
                    updated = boundTask ?? updated;
                }
            }

            return updated;
        }
        finally
        {
            // dispatchLease 通过 using 释放当前代次引用，无需再调用无代次退计数。
        }
    }

    public async Task<TaskItem> RetryTaskAsync(
        long taskId,
        Enum_WorkflowRetryMode retryMode = Enum_WorkflowRetryMode.ResumeFailedStep,
        CancellationToken cancellationToken = default,
        string? eventMessageOverride = null,
        string? eventDetail = null,
        bool requireFailedOnly = false,
        long? expectedRevision = null,
        string? revisionOperationName = null,
        bool switchToNewSessionIfNonWorkflow = false)
    {
        TaskDetailSnapshot? detail = _boardService.GetTaskDetail(taskId);
        if (detail is not null
            && detail.Task.ExecutionMode == Enum_ExecutionMode.Workflow
            && _workflowCoordinator is not null)
        {
            if (requireFailedOnly && detail.Task.Status != Enum_TaskStatus.Failed)
            {
                throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {detail.Task.Status}，受控父单重试仅允许 Failed 状态子单（严禁复活 Cancelled 或干扰其他状态工单）。");
            }
            if (expectedRevision.HasValue)
            {
                _boardService.EnsureExpectedRevision(taskId, expectedRevision, revisionOperationName ?? "retry_task");
            }
            return await _workflowCoordinator
                .RetryWorkflowTaskAsync(
                    taskId,
                    retryMode,
                    cancellationToken,
                    eventMessageOverride,
                    eventDetail,
                    expectedRevision,
                    revisionOperationName ?? "retry_task")
                .ConfigureAwait(false);
        }

        return _boardService.RetryTask(
            taskId,
            eventMessageOverride,
            eventDetail,
            requireFailedOnly: requireFailedOnly,
            expectedRevision: expectedRevision,
            revisionOperationName: revisionOperationName,
            switchToNewSessionIfNonWorkflow: switchToNewSessionIfNonWorkflow);
    }

    public Task<TaskItem> ReopenTaskAsync(
        long taskId,
        string reason,
        bool resumePreviousSession = true,
        long? fromTaskId = null,
        long? expectedRevision = null,
        string? actor = null,
        CancellationToken cancellationToken = default)
    {
        _ = cancellationToken;
        string? preferredWorkflowAuthorSid = null;
        if (resumePreviousSession && _workflowCoordinator is not null)
        {
            TaskItem? snapshot = _boardService.GetTaskDetail(taskId)?.Task;
            if (snapshot is not null && snapshot.ExecutionMode == Enum_ExecutionMode.Workflow)
            {
                preferredWorkflowAuthorSid = _workflowCoordinator.TryResolvePreferredReopenAuthorSessionId(taskId, snapshot.WorkflowRunId);
            }
        }

        TaskItem reopened = _boardService.ReopenTask(
            taskId,
            reason,
            resumePreviousSession: resumePreviousSession,
            fromTaskId: fromTaskId,
            expectedRevision: expectedRevision,
            actor: actor,
            preferredResumeSessionIdOverride: preferredWorkflowAuthorSid);
        return Task.FromResult(reopened);
    }

    public async Task<TaskItem> RequeueTaskAsync(
        long taskId,
        string? reason = null,
        CancellationToken cancellationToken = default)
    {
        TaskDetailSnapshot? detail = _boardService.GetTaskDetail(taskId);
        if (detail is not null
            && detail.Task.ExecutionMode == Enum_ExecutionMode.Workflow
            && _workflowCoordinator is not null)
        {
            return await _workflowCoordinator
                .RequeueWorkflowTaskAsync(taskId, reason, cancellationToken)
                .ConfigureAwait(false);
        }

        if (detail is not null
            && !string.IsNullOrWhiteSpace(detail.Task.SessionId)
            && detail.Task.DispatchMode != Enum_SessionDispatchMode.WakeBoundSession
            && !(detail.Task.Status == Enum_TaskStatus.Waiting && detail.Task.WaitKind == Enum_WaitKind.WorkflowApproval))
        {
            try
            {
                string adapterName = TaskBoardService.ResolveCurrentSessionAdapter(detail.Task);
                IHarnessAdapter adapter = _adapterRegistry.Resolve(adapterName);
                if (adapter.IsAvailable)
                {
                    await adapter.CancelSessionAsync(detail.Task.SessionId, cancellationToken).ConfigureAwait(false);
                }
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "重置工单 #{TaskId} 回排队前中止旧会话 {SessionId} 失败", taskId, detail.Task.SessionId);
            }
        }

        if (_testQueueService is not null)
        {
            try
            {
                await _testQueueService
                    .CancelRunsForTaskAsync(taskId, reason ?? "工单重置回排队", cancellationToken: cancellationToken)
                    .ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "重置工单 #{TaskId} 回排队前取消残留托管测试失败", taskId);
            }
        }

        return _boardService.RequeueActiveOrStaleTask(taskId, reason);
    }

    public async Task<IReadOnlyList<TaskItem>> CancelTaskAsync(
        long taskId,
        Enum_CancelCascadePolicy cascadePolicy,
        bool cleanupWorktree,
        string? reason,
        CancellationToken cancellationToken,
        string? callerSessionId = null)
    {
        IReadOnlyList<TaskItem> cancelledTasks = _boardService.CancelTask(taskId, cascadePolicy, reason);
        string effectiveReason = string.IsNullOrWhiteSpace(reason) ? "工单已撤销" : reason.Trim();

        // 终态落库后全量清理/释锁/通知免疫外部取消令牌（CancellationToken.None），且严格按
        // CancelInFlight -> NotifyWaitHub -> ReleaseResources/Workspace -> CancelSessions 顺序置于 try/finally。
        foreach (TaskItem item in cancelledTasks)
        {
            try
            {
                CancelInFlightDispatch(item.Id);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "取消工单 #{TaskId} 在途派发时发生异常", item.Id);
            }

            try
            {
                _wakeHub.NotifyCancelled(item.Id, effectiveReason);
                if (!(item.Status == Enum_TaskStatus.Waiting && item.WaitKind == Enum_WaitKind.WorkflowApproval))
                {
                    try
                    {
                        _collaborationWaitHub?.ForceWake(item.Id, effectiveReason);
                    }
                    catch (InvalidOperationException)
                    {
                        // 忽略等待状态已变更导致的唤醒异常。
                    }
                }
                _mergeWaitHub?.NotifyCancelled(item.Id, effectiveReason);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "广播工单 #{TaskId} 取消唤醒信号时发生异常", item.Id);
            }

            try
            {
                try
                {
                    _governanceService?.ClearTaskReadOnlyBaselines(item.Id);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "清理已取消工单 #{TaskId} 只读基线时发生异常", item.Id);
                }

                try
                {
                    _workflowCoordinator?.CancelActiveRunForTask(item.Id, effectiveReason);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "取消已取消工单 #{TaskId} 活跃工作流运行时发生异常", item.Id);
                }

                if (_testQueueService is not null)
                {
                    try
                    {
                        await _testQueueService
                            .CancelRunsForTaskAsync(item.Id, effectiveReason, cancellationToken: CancellationToken.None)
                            .ConfigureAwait(false);
                    }
                    catch (Exception ex)
                    {
                        _logger.LogWarning(ex, "取消工单 #{TaskId} 残留托管测试队列时发生异常", item.Id);
                    }
                }

                bool hasActiveWorkspace = false;
                if (_vcsProvider.Capabilities.UsesInPlaceWorkspace && string.IsNullOrWhiteSpace(item.WorktreePath))
                {
                    try
                    {
                        hasActiveWorkspace = await _vcsProvider
                            .HasActiveWorkspaceAsync(item, CancellationToken.None)
                            .ConfigureAwait(false);
                    }
                    catch (Exception ex)
                    {
                        _logger.LogWarning(ex, "检查已取消工单 #{TaskId} 原地工作区状态时发生异常", item.Id);
                    }
                }

                bool mustForceReleaseInPlace = _vcsProvider.Capabilities.UsesInPlaceWorkspace
                    && (!string.IsNullOrWhiteSpace(item.WorktreePath) || hasActiveWorkspace);
                bool shouldReleaseWorkspace = (cleanupWorktree && !string.IsNullOrWhiteSpace(item.WorktreePath))
                    || mustForceReleaseInPlace;

                if (shouldReleaseWorkspace)
                {
                    try
                    {
                        await _vcsProvider
                            .ReleaseIsolationAsync(item, deleteBranch: false, CancellationToken.None)
                            .ConfigureAwait(false);
                        _boardService.ClearWorktreeLocation(item.Id);
                    }
                    catch (Exception ex)
                    {
                        _logger.LogWarning(ex, "清理工单 #{TaskId} 的工作区时发生异常", item.Id);
                    }
                }
            }
            finally
            {
                List<string> sessionIdsToCancel = CollectAssociatedSessionIdsForCancel(
                    item,
                    callerSessionId,
                    out List<string> protectedSessionIds);
                if (protectedSessionIds.Count > 0)
                {
                    try
                    {
                        _boardService.AppendTaskNotice(
                            item.Id,
                            $"取消工单时已保护并跳过 {protectedSessionIds.Count} 个发起者/协调者会话（仅解除关联，未中止原会话）：{string.Join(", ", protectedSessionIds)}");
                    }
                    catch (Exception ex)
                    {
                        _logger.LogDebug(ex, "写入已取消工单 #{TaskId} 保护会话提示失败", item.Id);
                    }
                }

                bool cancelledAnySession = false;
                foreach (string sid in sessionIdsToCancel)
                {
                    try
                    {
                        string adapterName = TaskBoardService.ResolveCurrentSessionAdapter(item, sid);
                        IHarnessAdapter adapter = _adapterRegistry.Resolve(adapterName);
                        await adapter.CancelSessionAsync(sid, CancellationToken.None).ConfigureAwait(false);
                        cancelledAnySession = true;
                    }
                    catch (Exception ex)
                    {
                        _logger.LogWarning(ex, "中止工单 #{TaskId} 的会话 {SessionId} 时发生异常", item.Id, sid);
                    }
                }

                if (cancelledAnySession)
                {
                    try
                    {
                        await TryRecordTaskLedgerAsync(item, ResolveLedgerPhase(item), CancellationToken.None).ConfigureAwait(false);
                    }
                    catch (Exception ex)
                    {
                        _logger.LogWarning(ex, "记录已取消工单 #{TaskId} 的账本用量时发生异常", item.Id);
                    }
                }
            }
        }

        return cancelledTasks;
    }

    public Task ProcessMergeAsync(TaskItem task, CancellationToken cancellationToken)
        => _mergeOrchestrator.ProcessMergeAsync(task, cancellationToken);

    public Task<TaskItem> SubmitTaskDeliverableAsync(
        long taskId,
        string? completionSummary,
        CancellationToken cancellationToken,
        string? walkthroughDocPath = null,
        string? walkthroughContent = null,
        IReadOnlyList<string>? unresolved = null,
        bool? autoMergeOverride = null,
        bool skipTestCheck = false,
        bool allowWorkflowEngineCaller = false,
        bool pushBranchOnBranchOnly = false,
        string? remoteBranchOnBranchOnly = null,
        string? selfReviewSummary = null,
        IReadOnlyList<string>? reviewFindings = null)
        => _mergeOrchestrator.SubmitTaskDeliverableAsync(
            taskId,
            completionSummary,
            cancellationToken,
            walkthroughDocPath,
            walkthroughContent,
            unresolved,
            autoMergeOverride,
            skipTestCheck,
            allowWorkflowEngineCaller,
            pushBranchOnBranchOnly,
            remoteBranchOnBranchOnly,
            selfReviewSummary,
            reviewFindings);

    public Task<SubmitTaskDeliverableOutcome> SubmitTaskDeliverableWithOutcomeAsync(
        long taskId,
        string? completionSummary,
        CancellationToken cancellationToken,
        string? walkthroughDocPath = null,
        string? walkthroughContent = null,
        IReadOnlyList<string>? unresolved = null,
        bool? autoMergeOverride = null,
        bool skipTestCheck = false,
        bool allowWorkflowEngineCaller = false,
        bool pushBranchOnBranchOnly = false,
        string? remoteBranchOnBranchOnly = null,
        string? selfReviewSummary = null,
        IReadOnlyList<string>? reviewFindings = null)
        => _mergeOrchestrator.SubmitTaskDeliverableWithOutcomeAsync(
            taskId,
            completionSummary,
            cancellationToken,
            walkthroughDocPath,
            walkthroughContent,
            unresolved,
            autoMergeOverride,
            skipTestCheck,
            allowWorkflowEngineCaller,
            pushBranchOnBranchOnly,
            remoteBranchOnBranchOnly,
            selfReviewSummary,
            reviewFindings);

    public async Task<TaskCommitInspection> InspectTaskCommitsAsync(
        long taskId,
        int maxCommits,
        bool includeDiffStat,
        CancellationToken cancellationToken)
    {
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        TaskCommitInspection inspection;
        IReadOnlyList<string> changedPaths = [];
        string? fingerprint = null;
        VcsCommitInspection? vcsInspection = _vcsProvider.Capabilities.SupportsLocalCommit
            ? await _vcsProvider.InspectCommitsAsync(detail.Task, maxCommits, includeDiffStat, cancellationToken).ConfigureAwait(false)
            : null;
        if (vcsInspection is not null)
        {
            inspection = MapToTaskCommitInspection(vcsInspection);
            IReadOnlySet<string>? listed = await _vcsProvider.ListChangedPathsAsync(detail.Task, cancellationToken).ConfigureAwait(false);
            if (listed is not null && listed.Count > 0)
            {
                changedPaths = listed.OrderBy(p => p, StringComparer.OrdinalIgnoreCase).ToList();
            }

            if (_governanceService is not null)
            {
                try
                {
                    VcsCandidateSnapshot snap = await _vcsProvider.CaptureCandidateAsync(detail.Task, cancellationToken).ConfigureAwait(false);
                    fingerprint = snap.Fingerprint;
                    if (changedPaths.Count == 0 && snap.ChangedPaths.Count > 0)
                    {
                        changedPaths = snap.ChangedPaths.OrderBy(p => p, StringComparer.OrdinalIgnoreCase).ToList();
                    }
                }
                catch
                {
                    // 仅附加指纹，不影响已有分支检查结果。
                }
            }
        }
        else
        {
            VcsCandidateSnapshot snap = await _vcsProvider.CaptureCandidateAsync(detail.Task, cancellationToken).ConfigureAwait(false);
            fingerprint = snap.Fingerprint;
            changedPaths = snap.ChangedPaths.OrderBy(p => p, StringComparer.OrdinalIgnoreCase).ToList();
            inspection = new TaskCommitInspection
            {
                TaskId = detail.Task.Id,
                BranchName = detail.Task.BranchName ?? string.Empty,
                WorktreePath = detail.Task.WorktreePath,
                WorktreeExists = !string.IsNullOrWhiteSpace(detail.Task.WorktreePath) && Directory.Exists(detail.Task.WorktreePath),
                BranchExists = false,
                BaseRef = snap.BaselineId,
                MergedCommitHash = detail.Task.MergedCommitHash,
                DeliveredBranchHash = detail.Task.DeliveredBranchHash,
                DirtyFiles = changedPaths,
                Note = $"非 Git 隔离模式（{_vcsProvider.Capabilities.VcsKind}），已对比基线检测 {changedPaths.Count} 个改动文件。"
            };
        }

        if (_governanceService is not null)
        {
            IReadOnlyList<string> pathsForEval = changedPaths.Count > 0
                ? changedPaths
                : inspection.DirtyFiles;
            ScopeEvaluationResult eval = _governanceService.EvaluateChangedPaths(detail.Task, pathsForEval);
            inspection.OutOfScopeFiles = [.. eval.OutOfScopeFiles];
            inspection.ExcludedViolations = [.. eval.ExcludedViolations];
            inspection.CandidateFingerprint = fingerprint;
        }

        return inspection;
    }

    public async Task<IReadOnlyList<OrphanWorktreeInfo>> ListOrphanWorktreesAsync(CancellationToken cancellationToken)
    {
        Dictionary<long, TaskItem> taskById = _boardService
            .ListTasks(new TaskFilterQuery { IncludeArchived = true })
            .ToDictionary(t => t.Id);
        IReadOnlyList<VcsOrphanWorkspaceInfo> orphans = await _vcsProvider
            .ListOrphanWorkspacesAsync(taskById, cancellationToken)
            .ConfigureAwait(false);
        return orphans.Select(MapToOrphanWorktreeInfo).ToList();
    }

    public async Task<int> CleanupOrphanWorktreesAsync(
        IReadOnlyList<string>? targetPaths,
        bool deleteBranches,
        CancellationToken cancellationToken)
    {
        Dictionary<long, TaskItem> taskById = _boardService
            .ListTasks(new TaskFilterQuery { IncludeArchived = true })
            .ToDictionary(t => t.Id);
        IReadOnlyList<VcsOrphanWorkspaceInfo> orphans = await _vcsProvider
            .ListOrphanWorkspacesAsync(taskById, cancellationToken)
            .ConfigureAwait(false);
        IReadOnlyList<VcsOrphanWorkspaceInfo> selected = targetPaths is not null && targetPaths.Count > 0
            ? orphans.Where(o => targetPaths.Any(p => string.Equals(Path.GetFullPath(p), Path.GetFullPath(o.WorkspacePath), StringComparison.OrdinalIgnoreCase))).ToList()
            : orphans;

        int cleaned = 0;
        if (selected.Count > 0)
        {
            cleaned = await _vcsProvider
                .CleanupOrphanWorkspacesAsync(selected, deleteBranches, taskById, cancellationToken)
                .ConfigureAwait(false);
        }

        if (deleteBranches && _vcsProvider.Capabilities.SupportsBranch && (targetPaths is null || targetPaths.Count == 0))
        {
            cleaned += await _vcsProvider.CleanupOrphanBranchesAsync(taskById, cancellationToken).ConfigureAwait(false);
        }

        return cleaned;
    }

    public Task<FastForwardMainResult> ForceFastForwardLocalMainAsync(
        bool cleanUntracked,
        CancellationToken cancellationToken)
    {
        if (!_vcsProvider.Capabilities.SupportsLocalCommit)
        {
            return Task.FromResult(new FastForwardMainResult
            {
                Succeeded = true,
                BaseBranch = _boardService.Config.BaseBranch,
                Message = "当前仓库为非 Git 模式，无需快进本地主分支。"
            });
        }

        // 严格遵循全局单向锁序：_inPlaceAcquireGate → TaskBoardService._mutationLock / _gitMutationLock，
        // 锁内复核原地写占用与只读委派租约，彻底关闭与 TryAcquireInPlaceReadLeaseAsync 的竞态窗口。
        return ExecuteUnderInPlaceGateAsync(
            async ct =>
            {
                SyncIsolationStateToRuntime();
                if (_vcsProvider.Capabilities.UsesInPlaceWorkspace
                    && _boardService.HasActiveInPlaceContention(excludeTaskId: null, out long holderTaskId, out bool blockedByReadLease))
                {
                    string blockedMessage = blockedByReadLease
                        ? "当前仓库处于原地备份模式且存在活跃只读委派租约，禁止强行快进本地主分支，请待只读委派结束后再试。"
                        : $"当前仓库处于原地备份模式且工单 #{holderTaskId} 正在占用主工作区，禁止强行快进本地主分支，请待其释放后再试。";
                    return new FastForwardMainResult
                    {
                        Succeeded = false,
                        BaseBranch = _boardService.Config.BaseBranch,
                        Message = blockedMessage
                    };
                }

                if (!_vcsProvider.Capabilities.UsesInPlaceWorkspace
                    && _boardService.InPlaceReadLeaseRegistry?.HasActiveReaders == true)
                {
                    return new FastForwardMainResult
                    {
                        Succeeded = false,
                        BaseBranch = _boardService.Config.BaseBranch,
                        Message = "当前主工作区存在活跃只读委派租约，禁止强行快进本地主分支，请待只读委派结束后再试。"
                    };
                }

                FastForwardMainResult result = await _vcsProvider
                    .ForceFastForwardLocalMainAsync(cleanUntracked, ct)
                    .ConfigureAwait(false);
                if (result.Succeeded)
                {
                    _governanceService?.RefreshSharedMainReadOnlyBaselines(_boardService.Config.RepositoryRoot);
                }

                return result;
            },
            cancellationToken);
    }

    private static TaskCommitInspection MapToTaskCommitInspection(VcsCommitInspection src) => new()
    {
        TaskId = src.TaskId,
        BranchName = src.BranchName,
        WorktreePath = src.WorktreePath,
        WorktreeExists = src.WorktreeExists,
        BranchExists = src.BranchExists,
        BaseRef = src.BaseRef,
        AheadCount = src.AheadCount,
        BehindCount = src.BehindCount,
        MergedCommitHash = src.MergedCommitHash,
        DeliveredBranchHash = src.DeliveredBranchHash,
        DirtyFiles = src.DirtyFiles,
        Commits = src.Commits.Select(c => new TaskCommitInfo
        {
            Hash = c.Hash,
            ShortHash = c.ShortHash,
            Subject = c.Subject,
            Author = c.Author,
            CommittedAtUtc = c.CommittedAtUtc
        }).ToList(),
        DiffStat = src.DiffStat,
        Note = src.Note,
        OutOfScopeFiles = src.OutOfScopeFiles,
        ExcludedViolations = src.ExcludedViolations,
        CandidateFingerprint = src.CandidateFingerprint
    };

    private static OrphanWorktreeInfo MapToOrphanWorktreeInfo(VcsOrphanWorkspaceInfo src) => new()
    {
        WorktreePath = src.WorkspacePath,
        BranchName = src.BranchName,
        ParsedTaskId = src.ParsedTaskId,
        Reason = src.Reason,
        ResetPoolSlotToDetached = src.ResetPoolSlotToDetached,
        ProtectUnmergedBranch = src.ProtectUnmergedBranch
    };

    /// <summary>
    /// 手动认领指定排队工单并在后台立即拉起执行（忽略暂停派发开关）。
    /// </summary>
    public TaskItem ManualStartQueuedTask(long taskId)
    {
        TaskDetailSnapshot? preDetail = _boardService.GetTaskDetail(taskId);
        if (preDetail is not null)
        {
            EnsureTaskScopeConfigNotCorrupted(preDetail.Task, "手动启动工单");
        }

        TaskItem claimed = _boardService.ClaimSpecificQueuedTask(
            taskId,
            CanDispatchTask,
            onClaimed: t => MarkDispatchInFlight(t.Id));
        _ = Task.Run(async () =>
        {
            try
            {
                await DispatchClaimedTaskAsync(claimed, CancellationToken.None).ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "手动启动工单 #{TaskId} 时出现未捕获异常", claimed.Id);
            }
            finally
            {
                UnmarkDispatchInFlight(claimed.Id);
            }
        });
        return claimed;
    }

    private static List<string> CollectAssociatedSessionIdsForCancel(
        TaskItem item,
        string? callerSessionId,
        out List<string> protectedSessionIds)
    {
        HashSet<string> excludedSessionIds = new(StringComparer.OrdinalIgnoreCase);

        if (!string.IsNullOrWhiteSpace(callerSessionId))
        {
            excludedSessionIds.Add(callerSessionId.Trim());
        }

        foreach (TaskSessionRecord rec in item.SessionRecords)
        {
            if (string.IsNullOrWhiteSpace(rec.SessionId))
            {
                continue;
            }

            if (string.Equals(rec.Purpose, "SourceDesign", StringComparison.OrdinalIgnoreCase)
                || string.Equals(rec.Purpose, "OrchestratorBindWait", StringComparison.OrdinalIgnoreCase)
                || string.Equals(rec.Purpose, "ExternalSession", StringComparison.OrdinalIgnoreCase)
                || string.Equals(rec.Purpose, "Attached", StringComparison.OrdinalIgnoreCase)
                || string.Equals(rec.Purpose, "External", StringComparison.OrdinalIgnoreCase)
                || string.Equals(rec.Purpose, "Creator", StringComparison.OrdinalIgnoreCase))
            {
                excludedSessionIds.Add(rec.SessionId.Trim());
            }
        }

        if ((item.DispatchMode == Enum_SessionDispatchMode.WakeBoundSession
             || item.ExecutionMode == Enum_ExecutionMode.ExternalSession)
            && !string.IsNullOrWhiteSpace(item.SessionId))
        {
            excludedSessionIds.Add(item.SessionId.Trim());
        }

        if (!string.IsNullOrWhiteSpace(item.CreatorSessionId))
        {
            string creatorSid = item.CreatorSessionId.Trim();
            bool isDispatchedPrimaryWorkerSession = item.DispatchMode != Enum_SessionDispatchMode.WakeBoundSession
                && !string.IsNullOrWhiteSpace(item.SessionId)
                && string.Equals(item.SessionId.Trim(), creatorSid, StringComparison.OrdinalIgnoreCase)
                && !excludedSessionIds.Contains(creatorSid);
            if (!isDispatchedPrimaryWorkerSession)
            {
                excludedSessionIds.Add(creatorSid);
            }
        }

        List<string> result = [];
        List<string> skippedProtected = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);
        HashSet<string> seenProtected = new(StringComparer.OrdinalIgnoreCase);

        void TryAdd(string? rawSid)
        {
            if (string.IsNullOrWhiteSpace(rawSid))
            {
                return;
            }

            string trimmed = rawSid.Trim();
            if (excludedSessionIds.Contains(trimmed))
            {
                if (seenProtected.Add(trimmed))
                {
                    skippedProtected.Add(trimmed);
                }
                return;
            }

            if (seen.Add(trimmed))
            {
                result.Add(trimmed);
            }
        }

        TryAdd(item.SessionId);
        foreach (string sid in item.SessionIds)
        {
            TryAdd(sid);
        }
        foreach (TaskSessionRecord rec in item.SessionRecords)
        {
            TryAdd(rec.SessionId);
        }

        protectedSessionIds = skippedProtected;
        return result;
    }

    private static TaskItem CloneTaskForIsolation(TaskItem source, IReadOnlyList<string>? overrideAllowedScopes)
    {
        return new TaskItem
        {
            Id = source.Id,
            ParentTaskId = source.ParentTaskId,
            Title = source.Title,
            Description = source.Description,
            Priority = source.Priority,
            ExecutionMode = source.ExecutionMode,
            DispatchMode = source.DispatchMode,
            Status = source.Status,
            AutoMerge = source.AutoMerge,
            RequireWalkthrough = source.RequireWalkthrough,
            WalkthroughDocPath = source.WalkthroughDocPath,
            PlanDocPath = source.PlanDocPath,
            PlanSummary = source.PlanSummary,
            BaselineCommitHash = source.BaselineCommitHash,
            AdapterName = source.AdapterName,
            Model = source.Model,
            VerifyPreset = source.VerifyPreset,
            DependencyIds = [.. source.DependencyIds],
            TagIds = [.. source.TagIds],
            ContextRefs = [.. source.ContextRefs],
            ExcludedScopes = [.. source.ExcludedScopes],
            AllowedScopes = overrideAllowedScopes is not null ? [.. overrideAllowedScopes] : [.. source.AllowedScopes],
            ScopeConfigCorrupted = source.ScopeConfigCorrupted,
            ScopeCorruptionError = source.ScopeCorruptionError,
            CurrentPlanVersion = source.CurrentPlanVersion,
            CurrentPlanSha256 = source.CurrentPlanSha256,
            CurrentScopeRevision = source.CurrentScopeRevision
        };
    }

    private static void EnsureTaskScopeConfigNotCorrupted(TaskItem task, string operationName)
        => TaskGovernanceService.EnsureTaskScopeConfigNotCorrupted(task, operationName);

    private static string? ResolveInternalPromptTempDirectory(string? storageDirPath)
    {
        if (string.IsNullOrWhiteSpace(storageDirPath))
        {
            return null;
        }

        return Path.Combine(storageDirPath, BoardCoreConsts.INTERNAL_STORAGE_DIR_NAME);
    }

    private string ResolveUnconfiguredTierFallbackForAdapter(string adapterName, string tierKey, string fallbackModel)
    {
        try
        {
            IHarnessAdapter resolved = _adapterRegistry.Resolve(adapterName);
            return resolved.ResolveUnconfiguredTierFallback(tierKey, fallbackModel);
        }
        catch
        {
            return fallbackModel;
        }
    }

    private string? ResolveEffectiveLaunchModel(TaskItem task, IHarnessAdapter adapter)
    {
        if (string.IsNullOrWhiteSpace(task.Model)
            || !UserModelTiersConfig.TryNormalizeTierKey(task.Model, out _))
        {
            return null;
        }

        (_, string resolvedModel) = _boardService.Config.UserModelTiers.ResolveAdapterAndModel(
            requestedAdapter: adapter.Name,
            requestedModel: task.Model,
            inheritedTagModel: null,
            defaultAdapter: _boardService.Config.DefaultAdapter,
            defaultModel: _boardService.Config.DefaultModel,
            unconfiguredTierFallback: (_, tierKey, fallback) => adapter.ResolveUnconfiguredTierFallback(tierKey, fallback));

        return string.IsNullOrWhiteSpace(resolvedModel) ? null : resolvedModel.Trim();
    }

    private static TaskItem CloneAsAutoImplement(TaskItem source)
    {
        return new TaskItem
        {
            Id = source.Id,
            ParentTaskId = source.ParentTaskId,
            Title = source.Title,
            Description = source.Description,
            Priority = source.Priority,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            DispatchMode = source.DispatchMode,
            Status = source.Status,
            AutoMerge = source.AutoMerge,
            RequireWalkthrough = source.RequireWalkthrough,
            WalkthroughDocPath = source.WalkthroughDocPath,
            PlanDocPath = source.PlanDocPath,
            PlanSummary = source.PlanSummary,
            CompletionSummary = source.CompletionSummary,
            BaselineCommitHash = source.BaselineCommitHash,
            AdapterName = source.AdapterName,
            Model = source.Model,
            VerifyPreset = source.VerifyPreset,
            SessionIds = [.. source.SessionIds],
            DependencyIds = [.. source.DependencyIds],
            TagIds = [.. source.TagIds],
            ContextRefs = [.. source.ContextRefs],
            ExcludedScopes = [.. source.ExcludedScopes],
            AllowedScopes = [.. source.AllowedScopes],
            CurrentPlanVersion = source.CurrentPlanVersion,
            CurrentPlanSha256 = source.CurrentPlanSha256,
            CurrentScopeRevision = source.CurrentScopeRevision,
            LatestReviewVerdict = source.LatestReviewVerdict,
            LatestReviewCandidateHash = source.LatestReviewCandidateHash
        };
    }

    private Task TryRecordTaskLedgerAsync(TaskItem task, string phase, CancellationToken cancellationToken)
    {
        if (_ledgerService is null)
        {
            return Task.CompletedTask;
        }

        long durationMs = 0;
        DateTimeOffset endUtc = task.CompletedAtUtc ?? DateTimeOffset.UtcNow;
        if (endUtc > task.CreatedAtUtc)
        {
            durationMs = (long)(endUtc - task.CreatedAtUtc).TotalMilliseconds;
        }

        string effectiveAdapter = TaskBoardService.ResolveCurrentSessionAdapter(task);
        string? effectiveModel = !string.IsNullOrWhiteSpace(task.SessionId)
            ? task.SessionRecords.FirstOrDefault(r => string.Equals(r.SessionId, task.SessionId, StringComparison.OrdinalIgnoreCase))?.Model ?? task.Model
            : task.Model;

        return SessionUsageLedgerCollector.TryCollectAndRecordAsync(
            _ledgerService,
            _adapterRegistry,
            _logger,
            task.Id,
            effectiveAdapter,
            task.SessionId,
            effectiveModel,
            phase,
            durationMs,
            cancellationToken,
            repoId: _boardService.Config.RepositoryId);
    }

    public static string? ResolveLaunchToolProfile(Enum_ExecutionMode executionMode, bool hasSubtasks, bool isSubtask)
    {
        // 仅对纯执行叶子子单（AutoImplement 且无子单且归属父单）裁剪为 worker 工具集；
        // 独立顶层 AutoImplement 工单仍保留跨工单协同工具以与 TaskPromptBuilder 提示词保持一致。
        if (executionMode != Enum_ExecutionMode.AutoImplement || hasSubtasks || !isSubtask)
        {
            return null;
        }

        return AdapterConsts.TOOL_PROFILE_WORKER;
    }

    internal static string ResolveLedgerPhase(TaskItem task)
    {
        return task.ExecutionMode switch
        {
            Enum_ExecutionMode.PlanOnly => "plan",
            Enum_ExecutionMode.Workflow => "workflow",
            Enum_ExecutionMode.ExternalSession => "external",
            _ => "execution"
        };
    }

    /// <summary>
    /// 检查单个处于 UserPaused 休眠态的工单当前是否满足并发槽位、InPlaceBackup 单占位与适配器可用性门禁。
    /// </summary>
    public bool CanResumeUserPausedTask(TaskItem task, out string? deferReason)
        => _resumeAndSteeringService.CanResumeUserPausedTask(task, out deferReason);

    /// <summary>
    /// 供后台调度器在非休眠且未暂停派发时，按优先级自动恢复因并发槽位限制延后的 UserPaused 工单。
    /// </summary>
    public Task<TaskResumeAttemptResult?> TryResumeNextDeferredUserPausedTaskAsync(
        CancellationToken cancellationToken,
        ISet<long>? excludedTaskIds = null)
        => _resumeAndSteeringService.TryResumeNextDeferredUserPausedTaskAsync(cancellationToken, excludedTaskIds);

    /// <summary>
    /// 恢复单个处于 UserPaused 状态的托管工单：
    /// 1) 优先尝试原会话原地续跑（SendPromptToSessionAsync）；
    /// 2) 若不支持、返回 false 或抛出异常，则在同一保留工作区内拉起续跑新会话并注入 VCS 中立断点摘要；
    /// 3) 若适配器不可用或拉起失败，安全回退为 UserPaused，绝不破坏工作区或误标 Failed。
    /// </summary>
    public Task<TaskResumeAttemptResult> ResumeUserPausedTaskAsync(
        long taskId,
        string? reason = null,
        CancellationToken cancellationToken = default)
        => _resumeAndSteeringService.ResumeUserPausedTaskAsync(taskId, reason, cancellationToken);

    /// <summary>
    /// 通过 VCS 中立接口（IVcsWorkspaceProvider.ListChangedPathsAsync 等）构造断点续跑摘要，
    /// 统一支持 Git（Worktree / InPlaceBackup）、SVN（Isolated / InPlaceBackup）与 Directory（Isolated / InPlaceBackup）。
    /// </summary>
    public Task<string> BuildVcsNeutralResumeCheckpointAsync(
        TaskItem task,
        string reason,
        CancellationToken cancellationToken)
        => _resumeAndSteeringService.BuildVcsNeutralResumeCheckpointAsync(task, reason, cancellationToken);

    public (string AdapterName, bool SupportsLiveSteering, string? SteeringDegradationReason) GetTaskSteeringCapabilities(long taskId)
        => _resumeAndSteeringService.GetTaskSteeringCapabilities(taskId);

    /// <summary>
    /// 登记运行中补充指令（Mid-flight Steering）：
    /// - 持久化入队、校验 ExpectedRevision 并原子递增工单 Revision；
    /// - 若 DeliveryMode=LiveIfSupported：校验适配器 SupportsLiveSteering 与活跃会话状态，支持则即时追发并标记已投递；
    ///   不支持、会话非活跃或投递失败时自动安全降级至 NextStepBoundary 队列并记录降级审计事件。
    /// </summary>
    public Task<SteeringEnqueueResult> SteerTaskAsync(
        long taskId,
        EnqueueSteeringNoteRequest request,
        CancellationToken cancellationToken)
        => _resumeAndSteeringService.SteerTaskAsync(taskId, request, cancellationToken);
}

public sealed record TaskResumeAttemptResult(
    bool Resumed,
    bool InPlace,
    string? SessionId,
    string AdapterName,
    string Mode,
    string? Note,
    string? Error,
    long TaskId = 0);
