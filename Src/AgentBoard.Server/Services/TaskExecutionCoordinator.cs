using System.Collections.Concurrent;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Configuration;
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
    long InPlaceHolderTaskId = 0);

public sealed record ManualAssistSessionLaunchResult(
    TaskItem Task,
    string SessionId,
    string SessionTitle,
    string AdapterName,
    string Model,
    string? SessionOpenHint);

public sealed class TaskExecutionCoordinator : IDisposable
{
    private readonly TaskBoardService _boardService;
    private readonly IVcsWorkspaceProvider _vcsProvider;
    private readonly IProcessRunner _processRunner;
    private readonly TaskGovernanceService? _governanceService;
    private readonly TaskDeliveryGateService? _deliveryGateService;
    private readonly IndependentDiffReviewService? _independentDiffReviewService;
    private readonly TaskLedgerService? _ledgerService;
    private readonly TestExecutionQueueService? _testQueueService;
    private readonly TaskSteeringService? _steeringService;
    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly SessionWakeHub _wakeHub;
    private readonly TagService? _tagService;
    private readonly CollaborationWaitHub? _collaborationWaitHub;
    private readonly MergeWaitHub? _mergeWaitHub;
    private readonly TaskMessageService? _messageService;
    private readonly IMergeProgressObserver? _mergeProgressObserver;
    private readonly AdapterPromptProfileResolver _promptProfileResolver;
    private readonly TaskSessionArchiveService _archiveService;
    private readonly MergeRetryCoordinator _mergeRetryCoordinator;
    private readonly ILogger<TaskExecutionCoordinator> _logger;
    private readonly ConcurrentDictionary<long, DateTimeOffset> _inFlightDispatches = new();
    private readonly ConcurrentDictionary<long, byte> _resumingUserPausedTaskIds = new();
    private readonly Dictionary<long, int> _inFlightRefCounts = [];
    private readonly Lock _inFlightDrainLock = new();
    private readonly SemaphoreSlim _inPlaceAcquireGate = new(1, 1);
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

    private sealed record CachedLiveSessionStatus(AdapterSessionStatus? Status, DateTimeOffset FetchedAtUtc);
    private readonly ConcurrentDictionary<string, CachedLiveSessionStatus> _liveStatusCache = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, Task<AdapterSessionStatus?>> _inFlightLiveStatusChecks = new(StringComparer.Ordinal);
    private static readonly TimeSpan LiveStatusCacheTtl = TimeSpan.FromSeconds(10);
    private static readonly TimeSpan FastLiveStatusTimeout = TimeSpan.FromMilliseconds(350);
    private const int MaxLiveStatusCacheEntries = 256;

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
        _deliveryGateService = deliveryGateService;
        _independentDiffReviewService = independentDiffReviewService;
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
        _mergeProgressObserver = mergeProgressObserver;
        _promptProfileResolver = promptProfileResolver ?? new AdapterPromptProfileResolver(adapterRegistry, boardService);
        _archiveService = new TaskSessionArchiveService(boardService, adapterRegistry, logger, vcsProvider: _vcsProvider, testQueueService: testQueueService);
        _mergeRetryCoordinator = new MergeRetryCoordinator(
            boardService,
            adapterRegistry,
            mergeWaitHub,
            messageService,
            logger,
            onEnterInFlight: EnterInFlightDispatch,
            onExitInFlight: ExitInFlightDispatch);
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
            _boardService.HasActiveInPlaceWorkspaceHolder(task.Id, out _))
        {
            return false;
        }

        if (task.DispatchMode == Enum_SessionDispatchMode.WakeBoundSession)
        {
            return _wakeHub.HasActiveWaiter(task.Id);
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

    /// <summary>
    /// 为工作流隔离步骤按需获取或复用任务工作区（懒隔离）：
    /// - 若工单已持有有效活跃工作区，直接复用并返回 NewlyAcquired=false，严禁重复调用 IsolateAsync；
    /// - 若处于 InPlaceBackup 模式且主工作区正被其他工单占用，返回 BlockedByInPlaceHolder=true 供调用方单事务退回 Queued 释槽；
    /// - 仅在首次创建并返回 NewlyAcquired=true 时，后续派发失败才允许回滚原地工作区。
    /// </summary>
    public async Task<StepWorkspaceEnsureResult> EnsureTaskWorkspaceForStepAsync(
        TaskItem task,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(task);
        EnsureTaskScopeConfigNotCorrupted(task, "准备工作流步骤工作区");
        SyncIsolationStateToRuntime();

        if (!_vcsProvider.Capabilities.UsesInPlaceWorkspace)
        {
            return await EnsureTaskWorkspaceCoreAsync(task, cancellationToken).ConfigureAwait(false);
        }

        await _inPlaceAcquireGate.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            TaskItem latestTask = _boardService.GetTaskDetail(task.Id)?.Task ?? task;
            return await EnsureTaskWorkspaceCoreAsync(latestTask, cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            _inPlaceAcquireGate.Release();
        }
    }

    private async Task<StepWorkspaceEnsureResult> EnsureTaskWorkspaceCoreAsync(
        TaskItem task,
        CancellationToken cancellationToken)
    {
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
            && _boardService.HasActiveInPlaceWorkspaceHolder(task.Id, out long holderTaskId))
        {
            return new StepWorkspaceEnsureResult(
                Lease: null,
                NewlyAcquired: false,
                BlockedByInPlaceHolder: true,
                InPlaceHolderTaskId: holderTaskId);
        }

        VcsWorkspaceLease lease;
        try
        {
            lease = await IsolateWithTimeoutAsync(task, cancellationToken).ConfigureAwait(false);
        }
        catch (InvalidOperationException ex) when (_vcsProvider.Capabilities.UsesInPlaceWorkspace && IsInPlaceContentionException(ex))
        {
            _boardService.HasActiveInPlaceWorkspaceHolder(task.Id, out long conflictHolderId);
            _logger.LogInformation(
                "工单 #{TaskId} 原地工作区抢占冲突，安全转为 BlockedByInPlaceHolder（holder=#{HolderTaskId}）：{Reason}",
                task.Id,
                conflictHolderId,
                ex.Message);
            return new StepWorkspaceEnsureResult(
                Lease: null,
                NewlyAcquired: false,
                BlockedByInPlaceHolder: true,
                InPlaceHolderTaskId: conflictHolderId);
        }

        SyncIsolationStateToRuntime();
        _boardService.BindWorktreeLocation(task.Id, lease.BranchName, lease.WorkspacePath, lease.BaselineId);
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
        EnterInFlightDispatch(task.Id);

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

                await _workflowCoordinator.DispatchClaimedWorkflowTaskAsync(task, cancellationToken).ConfigureAwait(false);
                return;
            }

            if (task.ExecutionMode == Enum_ExecutionMode.AutoImplement)
            {
                _governanceService?.ValidatePlanAndResolveStartScope(task);

                bool hasExistingWorkspace = !string.IsNullOrWhiteSpace(worktreePath)
                    && await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false);
                if (!hasExistingWorkspace)
                {
                    int worktreeTimeoutSeconds = _boardService.Config.DispatchWorktreeTimeoutSeconds;
                    if (worktreeTimeoutSeconds > 0)
                    {
                        using CancellationTokenSource worktreeCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
                        worktreeCts.CancelAfter(TimeSpan.FromSeconds(worktreeTimeoutSeconds));
                        try
                        {
                            VcsWorkspaceLease lease = await _vcsProvider.IsolateAsync(task, worktreeCts.Token).ConfigureAwait(false);
                            SyncIsolationStateToRuntime();
                            acquiredInPlaceLease = lease.IsInPlace;
                            branchName = lease.BranchName;
                            worktreePath = lease.WorkspacePath;
                            _boardService.BindWorktreeLocation(task.Id, branchName, worktreePath, lease.BaselineId);
                        }
                        catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
                        {
                            throw new TimeoutException($"创建专属隔离工作区超时（超过 {worktreeTimeoutSeconds} 秒）。");
                        }
                    }
                    else
                    {
                        VcsWorkspaceLease lease = await _vcsProvider.IsolateAsync(task, cancellationToken).ConfigureAwait(false);
                        SyncIsolationStateToRuntime();
                        acquiredInPlaceLease = lease.IsInPlace;
                        branchName = lease.BranchName;
                        worktreePath = lease.WorkspacePath;
                        _boardService.BindWorktreeLocation(task.Id, branchName, worktreePath, lease.BaselineId);
                    }
                }
                else
                {
                    SyncIsolationStateToRuntime();
                }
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
                if (!delivered)
                {
                    _boardService.ReturnClaimedTaskToQueued(
                        task.Id,
                        "绑定的等待会话在派发瞬间已断开连接，已回退为排队等待重连（或可切换为新开会话启动）。");
                    return;
                }

                string boundSessionId = string.IsNullOrWhiteSpace(task.SessionId) ? $"bound-{task.Id}" : task.SessionId;
                string boundTitle = string.IsNullOrWhiteSpace(task.SessionTitle) ? sessionTitle : task.SessionTitle;
                _boardService.BindExecutionContext(task.Id, boundSessionId, boundTitle, branchName, worktreePath);
                _logger.LogInformation("工单 #{TaskId} 已唤醒绑定的原会话 {SessionId}", task.Id, boundSessionId);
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
                PromptTempDirectory = detail.StorageDirPath,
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
                cancellationToken: cancellationToken).ConfigureAwait(false);

            _boardService.BindExecutionContext(
                task.Id,
                launchResult.SessionId,
                launchResult.SessionTitle,
                branchName,
                worktreePath,
                sessionLaunchedReadOnly: launchReadOnly);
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
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            await ReleaseInPlaceOnDispatchFailureAsync(acquiredInPlaceLease, task.Id, branchName, worktreePath).ConfigureAwait(false);
            _logger.LogWarning("工单 #{TaskId} 在派发过程中因服务停机被中断，正在退回排队", task.Id);
            _boardService.ReturnClaimedTaskToQueued(task.Id, "服务停机导致派发中断，已退回排队等待重启后继续。");
        }
        catch (Exception ex)
        {
            await ReleaseInPlaceOnDispatchFailureAsync(acquiredInPlaceLease, task.Id, branchName, worktreePath).ConfigureAwait(false);
            _logger.LogError(ex, "派发工单 #{TaskId} 失败", task.Id);
            _boardService.MarkBlockedOrFailed(task.Id, $"派发任务失败：{ex.Message}", isBlockedReport: false);
        }
        finally
        {
            ExitInFlightDispatch(task.Id);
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

    internal void MarkDispatchInFlight(long taskId) => EnterInFlightDispatch(taskId);
    internal void UnmarkDispatchInFlight(long taskId) => ExitInFlightDispatch(taskId);

    private void EnterInFlightDispatch(long taskId)
    {
        lock (_inFlightDrainLock)
        {
            int next = _inFlightRefCounts.TryGetValue(taskId, out int cur) ? cur + 1 : 1;
            _inFlightRefCounts[taskId] = next;
            if (next == 1)
            {
                _inFlightDispatches[taskId] = DateTimeOffset.UtcNow;
            }
        }
    }

    private void ExitInFlightDispatch(long taskId)
    {
        lock (_inFlightDrainLock)
        {
            if (_inFlightRefCounts.TryGetValue(taskId, out int cur) && cur > 1)
            {
                _inFlightRefCounts[taskId] = cur - 1;
                return;
            }

            _inFlightRefCounts.Remove(taskId);
            _inFlightDispatches.TryRemove(taskId, out _);
            if (_inFlightDispatches.IsEmpty && _inFlightDrainTcs is not null)
            {
                _inFlightDrainTcs.TrySetResult(true);
                _inFlightDrainTcs = null;
            }
        }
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
            PromptTempDirectory = detail.StorageDirPath,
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

    public async Task<AdapterSessionStatus?> TryGetLiveSessionStatusAsync(TaskItem task, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(task.SessionId))
        {
            return null;
        }

        string resolvedAdapterName = TaskBoardService.ResolveCurrentSessionAdapter(task);
        return await TryGetLiveSessionStatusForSessionAsync(resolvedAdapterName, task.SessionId, cancellationToken)
            .ConfigureAwait(false);
    }

    public async Task<AdapterSessionStatus?> TryGetLiveSessionStatusForSessionAsync(
        string adapterName,
        string sessionId,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(adapterName) || string.IsNullOrWhiteSpace(sessionId))
        {
            return null;
        }

        string cacheKey = BuildLiveStatusCacheKey(adapterName, sessionId);
        try
        {
            IHarnessAdapter adapter = _adapterRegistry.Resolve(adapterName);
            if (!adapter.IsAvailable)
            {
                return null;
            }

            AdapterSessionStatus? status = await adapter.GetSessionStatusAsync(sessionId, cancellationToken).ConfigureAwait(false);
            CacheLiveSessionStatus(cacheKey, status, DateTimeOffset.UtcNow);
            return status;
        }
        catch
        {
            return null;
        }
    }

    public async Task<AdapterSessionStatus?> TryGetLiveSessionStatusFastAsync(
        TaskItem task,
        CancellationToken cancellationToken,
        TimeSpan? timeout = null)
    {
        if (!ShouldProbeLiveSessionForDetail(task))
        {
            return null;
        }

        string resolvedAdapterName = TaskBoardService.ResolveCurrentSessionAdapter(task);
        string cacheKey = BuildLiveStatusCacheKey(resolvedAdapterName, task.SessionId!);
        DateTimeOffset now = DateTimeOffset.UtcNow;
        if (_liveStatusCache.TryGetValue(cacheKey, out CachedLiveSessionStatus? cached)
            && now - cached.FetchedAtUtc <= LiveStatusCacheTtl)
        {
            return cached.Status;
        }

        Task<AdapterSessionStatus?> probeTask = _inFlightLiveStatusChecks.GetOrAdd(
            cacheKey,
            _ => ProbeAndCacheLiveStatusAsync(task, cacheKey));

        TimeSpan effectiveTimeout = timeout ?? FastLiveStatusTimeout;
        if (effectiveTimeout <= TimeSpan.Zero)
        {
            if (probeTask.IsCompleted)
            {
                return await probeTask.ConfigureAwait(false);
            }

            return cached?.Status;
        }

        Task completed = await Task.WhenAny(
            probeTask,
            Task.Delay(effectiveTimeout, cancellationToken)).ConfigureAwait(false);

        if (completed == probeTask)
        {
            return await probeTask.ConfigureAwait(false);
        }

        return cached?.Status;
    }

    private static bool ShouldProbeLiveSessionForDetail(TaskItem task)
    {
        if (task.IsArchived || string.IsNullOrWhiteSpace(task.SessionId))
        {
            return false;
        }

        return task.Status is Enum_TaskStatus.Planning
            or Enum_TaskStatus.PlanReady
            or Enum_TaskStatus.Running
            or Enum_TaskStatus.Waiting
            or Enum_TaskStatus.MergeQueued
            or Enum_TaskStatus.Failed;
    }

    private static string BuildLiveStatusCacheKey(string? adapterName, string sessionId)
    {
        return $"{adapterName ?? string.Empty}|{sessionId}";
    }

    private async Task<AdapterSessionStatus?> ProbeAndCacheLiveStatusAsync(TaskItem task, string cacheKey)
    {
        using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(4));
        try
        {
            IHarnessAdapter adapter = _adapterRegistry.Resolve(TaskBoardService.ResolveCurrentSessionAdapter(task));
            if (!adapter.IsAvailable || string.IsNullOrWhiteSpace(task.SessionId))
            {
                return null;
            }

            AdapterSessionStatus? status = await adapter.GetSessionStatusAsync(task.SessionId, cts.Token).ConfigureAwait(false);
            CacheLiveSessionStatus(cacheKey, status, DateTimeOffset.UtcNow);
            return status;
        }
        catch
        {
            return null;
        }
        finally
        {
            _inFlightLiveStatusChecks.TryRemove(cacheKey, out _);
        }
    }

    private void CacheLiveSessionStatus(string cacheKey, AdapterSessionStatus? status, DateTimeOffset nowUtc)
    {
        if (_liveStatusCache.Count >= MaxLiveStatusCacheEntries)
        {
            foreach ((string key, CachedLiveSessionStatus entry) in _liveStatusCache)
            {
                if (nowUtc - entry.FetchedAtUtc > LiveStatusCacheTtl)
                {
                    _liveStatusCache.TryRemove(key, out _);
                }
            }

            if (_liveStatusCache.Count >= MaxLiveStatusCacheEntries)
            {
                _liveStatusCache.Clear();
            }
        }

        _liveStatusCache[cacheKey] = new CachedLiveSessionStatus(status, nowUtc);
    }

    public void Dispose()
    {
        _inPlaceAcquireGate.Dispose();
    }

    public async Task<AdapterSubagentActivity?> TryGetSubagentActivityAsync(TaskItem task, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(task.SessionId))
        {
            return null;
        }

        try
        {
            IHarnessAdapter adapter = _adapterRegistry.Resolve(TaskBoardService.ResolveCurrentSessionAdapter(task));
            if (!adapter.IsAvailable)
            {
                return null;
            }

            return await adapter.GetSubagentActivityAsync(task.SessionId, cancellationToken).ConfigureAwait(false);
        }
        catch
        {
            return null;
        }
    }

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

        SyncIsolationStateToRuntime();
        if (_vcsProvider.Capabilities.UsesInPlaceWorkspace &&
            _boardService.HasActiveInPlaceWorkspaceHolder(taskId, out long holderTaskId))
        {
            throw new InvalidOperationException(
                $"当前仓库处于原地受影响文件备份模式（串行执行），工单 #{holderTaskId} 正在占用主工作区，请待其完成或撤销后再启动工单 #{taskId}。");
        }

        // 防只读沙箱死锁：若原 PlanOnly 会话以原生只读模式启动且无法原地切写，自动升级为新开可写 [Dev] 会话。
        bool effectiveLaunchNewSession = launchNewSession || detail.Task.SessionLaunchedReadOnly;
        TaskItem isolationTask = CloneTaskForIsolation(detail.Task, resolvedScopes);
        if (effectiveLaunchNewSession)
        {
            EnterInFlightDispatch(taskId);
        }

        try
        {
            VcsWorkspaceLease lease = await _vcsProvider.IsolateAsync(isolationTask, cancellationToken).ConfigureAwait(false);
            SyncIsolationStateToRuntime();
            TaskItem updated = _boardService.MarkImplementationStarted(
                taskId,
                lease.BranchName,
                lease.WorkspacePath,
                lease.BaselineId,
                planVersionId,
                resolvedScopes,
                approvalText,
                approvedBy,
                approvalSource);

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
                        PromptTempDirectory = latestDetail.StorageDirPath,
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
                    cancellationToken: cancellationToken).ConfigureAwait(false);

                updated = _boardService.BindExecutionContext(
                    updated.Id,
                    launch.SessionId,
                    launch.SessionTitle,
                    lease.BranchName,
                    lease.WorkspacePath,
                    sessionLaunchedReadOnly: false);
            }

            return updated;
        }
        finally
        {
            if (effectiveLaunchNewSession)
            {
                ExitInFlightDispatch(taskId);
            }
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
                .RetryWorkflowTaskAsync(taskId, retryMode, cancellationToken, eventMessageOverride, eventDetail)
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
        CancellationToken cancellationToken)
    {
        IReadOnlyList<TaskItem> cancelledTasks = _boardService.CancelTask(taskId, cascadePolicy, reason);

        foreach (TaskItem item in cancelledTasks)
        {
            _governanceService?.ClearTaskReadOnlyBaselines(item.Id);
            _workflowCoordinator?.CancelActiveRunForTask(item.Id, reason ?? "工单已撤销");
            _wakeHub.NotifyCancelled(item.Id, reason ?? "工单已撤销");
            if (!(item.Status == Enum_TaskStatus.Waiting && item.WaitKind == Enum_WaitKind.WorkflowApproval))
            {
                try
                {
                    _collaborationWaitHub?.ForceWake(item.Id, reason ?? "工单已撤销");
                }
                catch (InvalidOperationException)
                {
                    // 忽略等待状态已变更导致的唤醒异常。
                }
            }
            _mergeWaitHub?.NotifyCancelled(item.Id, reason ?? "工单已撤销");

            string? skipBoundSessionId = item.DispatchMode == Enum_SessionDispatchMode.WakeBoundSession &&
                                         !string.IsNullOrWhiteSpace(item.SessionId)
                ? item.SessionId.Trim()
                : null;
            List<string> sessionIdsToCancel = CollectAssociatedSessionIdsForCancel(item, skipBoundSessionId);
            bool cancelledAnySession = false;
            foreach (string sid in sessionIdsToCancel)
            {
                try
                {
                    string adapterName = TaskBoardService.ResolveCurrentSessionAdapter(item, sid);
                    IHarnessAdapter adapter = _adapterRegistry.Resolve(adapterName);
                    await adapter.CancelSessionAsync(sid, cancellationToken).ConfigureAwait(false);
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
                    await TryRecordTaskLedgerAsync(item, ResolveLedgerPhase(item), cancellationToken).ConfigureAwait(false);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "记录已取消工单 #{TaskId} 的账本用量时发生异常", item.Id);
                }
            }

            if (_testQueueService is not null)
            {
                try
                {
                    await _testQueueService
                        .CancelRunsForTaskAsync(item.Id, reason ?? "工单已撤销", cancellationToken: cancellationToken)
                        .ConfigureAwait(false);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "取消工单 #{TaskId} 残留托管测试队列时发生异常", item.Id);
                }
            }

            bool mustForceReleaseInPlace = _vcsProvider.Capabilities.UsesInPlaceWorkspace
                && (!string.IsNullOrWhiteSpace(item.WorktreePath)
                    || await _vcsProvider.HasActiveWorkspaceAsync(item, cancellationToken).ConfigureAwait(false));
            bool shouldReleaseWorkspace = (cleanupWorktree && !string.IsNullOrWhiteSpace(item.WorktreePath))
                || mustForceReleaseInPlace;

            if (shouldReleaseWorkspace)
            {
                try
                {
                    await _vcsProvider.ReleaseIsolationAsync(item, deleteBranch: false, cancellationToken).ConfigureAwait(false);
                    _boardService.ClearWorktreeLocation(item.Id);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "清理工单 #{TaskId} 的工作区时发生异常", item.Id);
                }
            }
        }

        return cancelledTasks;
    }

    public async Task ProcessMergeAsync(TaskItem task, CancellationToken cancellationToken)
    {
        _logger.LogInformation("开始处理工单 #{TaskId} 的串行校验与交付", task.Id);
        _mergeProgressObserver?.BeginMerge(task.Id, task.Title);
        try
        {
            EnsureTaskScopeConfigNotCorrupted(task, "合入交付");
            TaskDetailSnapshot? preMergeDetail = _boardService.GetTaskDetail(task.Id);
            if (preMergeDetail is not null)
            {
                EnsureTaskScopeConfigNotCorrupted(preMergeDetail.Task, "合入交付");
            }

            IReadOnlySet<string>? preMergeChangedPaths = null;
            try
            {
                preMergeChangedPaths = await _vcsProvider.ListChangedPathsAsync(task, cancellationToken).ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "工单 #{TaskId} 合并前采集改动文件列表失败（不影响合入）", task.Id);
            }

            TaskRoundRecord? submittedRound = _governanceService?.GetLatestSubmittedRound(task.Id);
            VcsCandidateSnapshot? expectedSubmitted = BuildExpectedCandidateSnapshot(task, submittedRound);
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard = BuildPreCommitGuard(task, expectedSubmitted, cancellationToken);
            string? targetBranchOverride = _workflowMergeObserver is WorkflowCoordinator wfCoordinator
                ? wfCoordinator.ResolveActiveDeliverTargetBranch(task.Id)
                : null;

            TaskDetailSnapshot? taskDetailSnapshot = _boardService.GetTaskDetail(task.Id);
            bool isParentWrapUpWithoutWorktree = taskDetailSnapshot?.Subtasks.Count > 0 &&
                string.IsNullOrWhiteSpace(task.WorktreePath) &&
                string.IsNullOrWhiteSpace(task.BranchName);
            bool requiresIndependentDiffReview = !isParentWrapUpWithoutWorktree &&
                _boardService.Config.IndependentDiffReview.Enabled &&
                _boardService.Config.ReviewPolicy == Enum_ReviewPolicy.Agent &&
                _independentDiffReviewService is not null &&
                !HasMatchingPassedReview(task, expectedSubmitted?.Fingerprint);

            VcsApplyResult applyResult;
            if (requiresIndependentDiffReview && _vcsProvider.Capabilities.UsesInPlaceWorkspace)
            {
                // InPlaceBackup 模式仅有一份工作区，严禁并发运行独立审查与测试/合入，必须先串行执行只读 Diff 审查。
                IndependentDiffReviewResult serialReview = await _independentDiffReviewService!
                    .ReviewCandidateAsync(task, expectedSubmitted, cancellationToken)
                    .ConfigureAwait(false);
                if (!serialReview.Passed)
                {
                    Enum_MergeFailureKind serialKind = string.Equals(serialReview.FailureCode, "READ_ONLY_REVIEW_MUTATED_WORKTREE", StringComparison.Ordinal)
                        ? Enum_MergeFailureKind.DeliveryVerificationFailed
                        : Enum_MergeFailureKind.VerifyFailed;
                    applyResult = new VcsApplyResult
                    {
                        Succeeded = false,
                        FailureKind = serialKind,
                        FailureReason = FormatDiffReviewFailure(serialReview),
                        OutputLog = FormatDiffReviewLog(serialReview)
                    };
                }
                else
                {
                    applyResult = await _vcsProvider.ApplyToBaselineAsync(
                        task,
                        expectedSubmitted,
                        preCommitGuard,
                        targetBranchOverride,
                        cancellationToken).ConfigureAwait(false);
                }
            }
            else if (requiresIndependentDiffReview)
            {
                using CancellationTokenSource reviewCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
                Task<IndependentDiffReviewResult> parallelReviewTask = _independentDiffReviewService!
                    .ReviewCandidateAsync(task, expectedSubmitted, reviewCts.Token);
                IndependentDiffReviewResult? completedReviewInGuard = null;
                Func<VcsPreCommitGuardContext, Task<string?>> effectiveGuard = async ctx =>
                {
                    if (preCommitGuard is not null)
                    {
                        string? baseErr = await preCommitGuard(ctx).ConfigureAwait(false);
                        if (!string.IsNullOrWhiteSpace(baseErr))
                        {
                            return baseErr;
                        }
                    }

                    IndependentDiffReviewResult reviewRes = await parallelReviewTask.ConfigureAwait(false);
                    completedReviewInGuard = reviewRes;
                    return reviewRes.Passed ? null : FormatDiffReviewFailure(reviewRes);
                };

                try
                {
                    applyResult = await _vcsProvider.ApplyToBaselineAsync(
                        task,
                        expectedSubmitted,
                        effectiveGuard,
                        targetBranchOverride,
                        cancellationToken).ConfigureAwait(false);
                }
                finally
                {
                    if (!parallelReviewTask.IsCompleted)
                    {
                        reviewCts.Cancel();
                    }
                    try
                    {
                        await parallelReviewTask.ConfigureAwait(false);
                    }
                    catch
                    {
                        // 已在 guard 中处理或提前中止清理，吞掉避免未观察异常。
                    }
                }

                // 正常审查驳回（NeedsChanges/Timeout）退回开发修复并自动重试（VerifyFailed）；仅只读篡改工作区保留 DeliveryVerificationFailed 阻断。
                if (!applyResult.Succeeded &&
                    completedReviewInGuard is { Passed: false } &&
                    applyResult.FailureKind == Enum_MergeFailureKind.DeliveryVerificationFailed &&
                    !string.Equals(completedReviewInGuard.FailureCode, "READ_ONLY_REVIEW_MUTATED_WORKTREE", StringComparison.Ordinal) &&
                    !string.IsNullOrWhiteSpace(applyResult.FailureReason) &&
                    applyResult.FailureReason.StartsWith(completedReviewInGuard.FailureCode ?? "INDEPENDENT_REVIEW_FAILED", StringComparison.Ordinal))
                {
                    applyResult = new VcsApplyResult
                    {
                        Succeeded = false,
                        DeliveredRef = applyResult.DeliveredRef,
                        TreeOrManifestHash = applyResult.TreeOrManifestHash,
                        BaseHeadHash = applyResult.BaseHeadHash,
                        DeliveredFiles = applyResult.DeliveredFiles,
                        AutoMergedFiles = applyResult.AutoMergedFiles,
                        Conflicts = applyResult.Conflicts,
                        FailureKind = Enum_MergeFailureKind.VerifyFailed,
                        FailureReason = applyResult.FailureReason,
                        OutputLog = string.IsNullOrWhiteSpace(applyResult.OutputLog)
                            ? FormatDiffReviewLog(completedReviewInGuard)
                            : $"{applyResult.OutputLog}\n\n{FormatDiffReviewLog(completedReviewInGuard)}"
                    };
                }
            }
            else
            {
                applyResult = await _vcsProvider.ApplyToBaselineAsync(
                    task,
                    expectedSubmitted,
                    preCommitGuard,
                    targetBranchOverride,
                    cancellationToken).ConfigureAwait(false);
            }

            if (applyResult.Succeeded && !string.IsNullOrWhiteSpace(applyResult.DeliveredRef))
            {
                _mergeProgressObserver?.ReportStage(task.Id, Enum_MergeStage.CleaningWorktree, "归还或清理任务工作区");
                bool worktreeCleaned = true;
                string? cleanupWarning = null;
                try
                {
                    if (_testQueueService is not null)
                    {
                        await _testQueueService
                            .CancelRunsForTaskAsync(task.Id, "工单合入完成释放工作区前清理残留测试", cancellationToken: cancellationToken)
                            .ConfigureAwait(false);
                    }

                    await _vcsProvider.ReleaseIsolationAsync(
                        task,
                        deleteBranch: _vcsProvider.Capabilities.SupportsLocalCommit,
                        cancellationToken).ConfigureAwait(false);
                }
                catch (Exception ex)
                {
                    worktreeCleaned = false;
                    cleanupWarning = ex.Message;
                    _logger.LogWarning(ex, "工单 #{TaskId} 交付成功，但清理隔离工作区时出现警告", task.Id);
                }

                _governanceService?.RecordDeliveredChangeSet(task, _boardService.Config.VcsKind, applyResult, expectedSubmitted);

                IReadOnlySet<string>? deliveredChangedPaths = applyResult.DeliveredFiles.Count > 0
                    ? applyResult.DeliveredFiles.Keys.ToHashSet(StringComparer.OrdinalIgnoreCase)
                    : preMergeChangedPaths;

                bool handledByWorkflow = false;
                if (_workflowMergeObserver?.HasActiveWorkflowRun(task.Id) == true)
                {
                    handledByWorkflow = await _workflowMergeObserver
                        .OnMergeSucceededAsync(task, applyResult, worktreeCleaned, deliveredChangedPaths, cancellationToken)
                        .ConfigureAwait(false);
                }

                if (!handledByWorkflow)
                {
                    _boardService.MarkMergeSucceeded(
                        task.Id,
                        applyResult.DeliveredRef,
                        applyResult.OutputLog,
                        clearWorktreeLocation: worktreeCleaned,
                        changedFiles: deliveredChangedPaths);
                }

                if (applyResult.PushedToRemote && !applyResult.LocalBaseBranchUpdated && !string.IsNullOrWhiteSpace(applyResult.LocalBaseBranchSyncMessage))
                {
                    _boardService.AppendTaskNotice(task.Id, $"远端合入已完成，但本地主分支暂未快进：{applyResult.LocalBaseBranchSyncMessage}");
                }

                if (!worktreeCleaned && !string.IsNullOrWhiteSpace(cleanupWarning))
                {
                    _boardService.AppendTaskNotice(task.Id, $"交付已完成，但清理隔离工作区失败，请稍后手动清理：{cleanupWarning}");
                }

                await NotifyOriginalSessionMergedAsync(task, applyResult.DeliveredRef, worktreeCleaned, targetBranchOverride, cancellationToken).ConfigureAwait(false);
                await TryRecordTaskLedgerAsync(task, ResolveLedgerPhase(task), cancellationToken).ConfigureAwait(false);
                _logger.LogInformation("工单 #{TaskId} 已成功交付，Ref={Commit}", task.Id, applyResult.DeliveredRef);
                return;
            }

            string failureReason = applyResult.FailureReason ?? "未知交付错误";

            // 活跃 Workflow 拥有合并失败单控权：彻底跳过 MarkMergeRetryNeededWithOutcome 与 MergeRetryCoordinator，
            // 由 IWorkflowMergeObserver 清 MergeLockTaskId 并单事务推进 onMergeFail。
            if (_workflowMergeObserver?.HasActiveWorkflowRun(task.Id) == true)
            {
                bool handledByWorkflow = await _workflowMergeObserver
                    .OnMergeFailedAsync(task, applyResult, failureReason, cancellationToken)
                    .ConfigureAwait(false);
                if (handledByWorkflow)
                {
                    return;
                }
            }

            MergeRetryOutcome retryOutcome = _boardService.MarkMergeRetryNeededWithOutcome(
                task.Id,
                failureReason,
                applyResult.OutputLog,
                applyResult.FailureKind,
                applyResult.BaseHeadHash);
            TaskItem updated = retryOutcome.Task;

            if (updated.Status == Enum_TaskStatus.Running)
            {
                string? fullLogFilePath = TryPersistMergeFailureLog(updated, applyResult.OutputLog);
                MergeFailureDiagnostics diagnostics = MergeFailureDiagnosticsExtractor.Extract(
                    applyResult.FailureKind,
                    failureReason,
                    applyResult.OutputLog,
                    applyResult.Conflicts,
                    fullLogFilePath);
                HarnessPromptProfile retryProfile = _promptProfileResolver.ResolveForAdapter(TaskBoardService.ResolveCurrentSessionAdapter(updated));
                string retryPrompt = TaskPromptBuilder.BuildMergeRetryPrompt(
                    updated,
                    failureReason,
                    applyResult.OutputLog,
                    applyResult.FailureKind,
                    retryProfile,
                    _boardService.Config,
                    _vcsProvider.Capabilities,
                    diagnostics,
                    fullLogFilePath);
                await _mergeRetryCoordinator.HandleRetryableFailureAsync(
                    retryOutcome,
                    failureReason,
                    retryPrompt,
                    cancellationToken,
                    diagnostics).ConfigureAwait(false);
            }
            else if (updated.Status == Enum_TaskStatus.Failed)
            {
                await TryRecordTaskLedgerAsync(updated, ResolveLedgerPhase(updated), cancellationToken).ConfigureAwait(false);
                _mergeWaitHub?.NotifyMergeFailed(updated.Id, _boardService.Config.BaseBranch, failureReason);
            }
        }
        finally
        {
            _mergeProgressObserver?.EndMerge(task.Id);
        }
    }

    private async Task NotifyOriginalSessionMergedAsync(
        TaskItem task,
        string mergedCommitHash,
        bool worktreeCleaned,
        string? targetBranchOverride,
        CancellationToken cancellationToken)
    {
        string baseBranch = !string.IsNullOrWhiteSpace(targetBranchOverride)
            ? targetBranchOverride.Trim()
            : (!string.IsNullOrWhiteSpace(task.BaseBranchOverride) ? task.BaseBranchOverride.Trim() : _boardService.Config.BaseBranch);
        string shortCommit = mergedCommitHash[..Math.Min(12, mergedCommitHash.Length)];
        string cleanupSuffix = worktreeCleaned ? "分支与 Worktree 已自动清理" : "Worktree 清理出现警告，请留意事件日志";
        string mergedMessage = $"工单 #{task.Id} 已正式合入 {baseBranch}（提交：{shortCommit}），{cleanupSuffix}，任务已完成。";

        _governanceService?.ClearTaskReadOnlyBaselines(task.Id);
        // 合法合入主干后同步推进共享主仓上的活跃只读基线，避免并发 PlanOnly / Workflow(read_only) 被误判篡改
        _governanceService?.RefreshSharedMainReadOnlyBaselines(_boardService.Config.RepositoryRoot);
        bool wokeWaiter = _mergeWaitHub?.NotifyMerged(task.Id, mergedCommitHash, baseBranch, mergedMessage) == true;
        bool updatedMetadata = false;

        List<string> allSessionIds = [];
        HashSet<string> seenSessions = new(StringComparer.OrdinalIgnoreCase);
        if (!string.IsNullOrWhiteSpace(task.SessionId) && seenSessions.Add(task.SessionId.Trim()))
        {
            allSessionIds.Add(task.SessionId.Trim());
        }
        foreach (string sid in task.SessionIds)
        {
            if (!string.IsNullOrWhiteSpace(sid) && seenSessions.Add(sid.Trim()))
            {
                allSessionIds.Add(sid.Trim());
            }
        }

        foreach (TaskSessionRecord rec in task.SessionRecords)
        {
            if (!string.IsNullOrWhiteSpace(rec.SessionId) && seenSessions.Add(rec.SessionId.Trim()))
            {
                allSessionIds.Add(rec.SessionId.Trim());
            }
        }

        if (allSessionIds.Count > 0)
        {
            foreach (string sid in allSessionIds)
            {
                try
                {
                    string sessionAdapterName = TaskBoardService.ResolveCurrentSessionAdapter(task, sid);
                    IHarnessAdapter adapter = _adapterRegistry.Resolve(sessionAdapterName);
                    if (!adapter.IsAvailable)
                    {
                        continue;
                    }

                    bool isCurrentSession = string.Equals(sid, task.SessionId, StringComparison.OrdinalIgnoreCase);
                    bool ok = await adapter.MarkSessionMergedAsync(
                        sid,
                        task.Id,
                        isCurrentSession ? task.SessionTitle : null,
                        mergedCommitHash,
                        cancellationToken).ConfigureAwait(false);
                    updatedMetadata |= ok;
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "同步更新工单 #{TaskId} 关联会话 {SessionId} 合入状态失败", task.Id, sid);
                }
            }
        }

        if (wokeWaiter || !worktreeCleaned)
        {
            try
            {
                _messageService?.SendMessage(task.Id, new SendTaskMessageRequest
                {
                    SenderRole = Enum_MessageSenderRole.System,
                    Kind = Enum_MessageKind.Notice,
                    Content = mergedMessage
                });
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "写入工单 #{TaskId} 合入系统通知消息失败", task.Id);
            }
        }

        if (wokeWaiter || updatedMetadata)
        {
            string notifyDetail = wokeWaiter && updatedMetadata
                ? "已唤醒等待中的原会话并同步更新会话合入标识。"
                : wokeWaiter
                    ? "已唤醒等待中的原会话告知合入完成。"
                    : "已同步更新原会话标题与 merged 标签标识合入完成。";
            _boardService.AppendTaskNotice(task.Id, notifyDetail);
        }
    }

    public async Task<TaskItem> SubmitTaskDeliverableAsync(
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
    {
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        EnsureTaskScopeConfigNotCorrupted(detail.Task, "提交交付物");

        // 入口优先校验 Walkthrough（若附带 walkthroughContent 则先行落盘），未填写时立即拦截。
        string? validatedWalkthrough = _boardService.PrepareAndValidateWalkthroughForClosure(
            taskId,
            walkthroughDocPath,
            walkthroughContent);

        _mergeWaitHub?.ClearPendingRetry(taskId);

        BoardConfigHotReloader.TryRefreshMainConfigInPlace(_boardService.Config);

        bool isParentWrapUpWithoutWorktree = detail.Subtasks.Count > 0 &&
            string.IsNullOrWhiteSpace(detail.Task.WorktreePath) &&
            string.IsNullOrWhiteSpace(detail.Task.BranchName);
        bool isUnscopedExternal = detail.Task.ExecutionMode == Enum_ExecutionMode.ExternalSession &&
            detail.Task.AllowedScopes.Count == 0 &&
            _boardService.Config.ScopeEnforcement != Enum_ScopeEnforcementMode.RequireScope &&
            _boardService.Config.ReviewPolicy == Enum_ReviewPolicy.None;
        bool applyCodeGates = !isParentWrapUpWithoutWorktree && !isUnscopedExternal;
        bool effectiveAutoMerge = autoMergeOverride ?? detail.Task.AutoMerge;
        bool asyncSubmitEligible = _boardService.Config.EnableAsyncSubmitVerification &&
            effectiveAutoMerge &&
            _boardService.Config.ReviewPolicy != Enum_ReviewPolicy.RequiredHuman;
        bool asyncIndependentReviewEnabled = asyncSubmitEligible &&
            _boardService.Config.IndependentDiffReview.Enabled &&
            _boardService.Config.ReviewPolicy == Enum_ReviewPolicy.Agent &&
            _independentDiffReviewService is not null;

        if (applyCodeGates &&
            _boardService.Config.AutoStageInScopeChangesOnVerifyOrSubmit &&
            _vcsProvider.Capabilities.SupportsAutoStageCommit)
        {
            IReadOnlyList<string> approvedExcludedExemptions = _governanceService?.GetApprovedExcludedScopeExemptions(detail.Task.Id) ?? [];
            VcsPrepareCandidateResult prepResult = await _vcsProvider.PrepareCandidateAsync(
                detail.Task,
                completionSummary,
                detail.Task.AllowedScopes,
                detail.Task.ExcludedScopes,
                approvedExcludedExemptions,
                cancellationToken).ConfigureAwait(false);
            if (prepResult.AutoCommitted && !string.IsNullOrWhiteSpace(prepResult.Notice))
            {
                _boardService.AppendTaskNotice(taskId, prepResult.Notice);
            }
        }

        VcsCandidateSnapshot? candidate = null;
        IReadOnlySet<string>? preChangedPaths = null;

        // 防父单 [收尾] 审计修复静默遗落在未合入分支/隔离目录（全 6 VCS 统一提前拦截，避免被前置门禁遮蔽或写入 SubmittedCandidate 副作用）：
        // 仅当顶层父单存在实际代码改动、当前 AutoMerge=false、仓库默认合入主干、且调用方未显式传 autoMergeOverride=false 时阻断。
        bool isTopLevelParent = detail.Subtasks.Count > 0 && !detail.Task.ParentTaskId.HasValue;
        if (isTopLevelParent &&
            applyCodeGates &&
            !effectiveAutoMerge &&
            _boardService.Config.AutoMergeByDefault &&
            autoMergeOverride != false)
        {
            try
            {
                preChangedPaths = await _vcsProvider.ListChangedPathsAsync(detail.Task, cancellationToken).ConfigureAwait(false);
            }
            catch
            {
                // 无法探测时按工作区存在潜在改动保守检查
            }

            bool hasActualCodeChanges = preChangedPaths is null
                ? !string.IsNullOrWhiteSpace(detail.Task.WorktreePath)
                : preChangedPaths.Count > 0;
            if (hasActualCodeChanges)
            {
                string changedPreview = preChangedPaths is { Count: > 0 }
                    ? string.Join("、", preChangedPaths.OrderBy(p => p, StringComparer.OrdinalIgnoreCase).Take(6).Select(p => $"`{p}`")) +
                      (preChangedPaths.Count > 6 ? $" 等共 {preChangedPaths.Count} 个文件" : string.Empty)
                    : "收尾工作区存在代码改动";
                throw new GovernanceGateException(
                    "PARENT_CODE_FIX_UNMERGED",
                    detail.Task.Id,
                    $"顶层父单 #{detail.Task.Id} 在收尾工作区存在实际代码改动（{changedPreview}），但当前 AutoMerge=false 且仓库默认合入主干（AutoMergeByDefault=true），直接分支交付会导致修复静默遗落在未合入分支/隔离目录。请显式二选一确认交付方式。",
                    suggestedActions:
                    [
                        $"agentboard submit {detail.Task.Id} --auto-merge true -m \"...\"（合入主干）",
                        $"agentboard submit {detail.Task.Id} --auto-merge false -m \"...\"（确认仅留分支/隔离交付）"
                    ]);
            }
        }

        if (applyCodeGates && _deliveryGateService is not null && !asyncSubmitEligible)
        {
            await _deliveryGateService
                .EnsureSubmitTestVerificationAsync(detail.Task, effectiveAutoMerge, skipTestCheck, cancellationToken)
                .ConfigureAwait(false);
        }

        if (applyCodeGates && (_governanceService is not null || !_vcsProvider.Capabilities.SupportsLocalCommit))
        {
            preChangedPaths ??= await _vcsProvider.ListChangedPathsAsync(detail.Task, cancellationToken).ConfigureAwait(false);
            if (_governanceService is not null && preChangedPaths is not null)
            {
                _governanceService.EnsureScopeAllowedForDelivery(detail.Task, preChangedPaths, notifyParentOnBlock: true);
            }

            if (_vcsProvider.Capabilities.SupportsLocalCommit && !effectiveAutoMerge)
            {
                // 分支交付模式先跑分支/干净度校验，保留原有标准报错信息。
                await _vcsProvider.VerifyReadyForDeliveryAsync(detail.Task, cancellationToken).ConfigureAwait(false);
            }

            candidate = await _vcsProvider.CaptureCandidateAsync(detail.Task, cancellationToken).ConfigureAwait(false);
            if (_vcsProvider.Capabilities.SupportsLocalCommit &&
                candidate.Files.Count == 0 &&
                preChangedPaths is { Count: > 0 })
            {
                // 兼容仅存在 mock Git manager 返回路径列表的场景。
                Dictionary<string, VcsFileEntry> synthesized = new(StringComparer.OrdinalIgnoreCase);
                foreach (string p in preChangedPaths)
                {
                    synthesized[p] = new VcsFileEntry
                    {
                        RelativePath = p,
                        ChangeKind = VcsFileChangeKind.Modified
                    };
                }
                candidate = new VcsCandidateSnapshot
                {
                    BaselineId = candidate.BaselineId,
                    Fingerprint = !string.IsNullOrWhiteSpace(candidate.Fingerprint) ? candidate.Fingerprint : (detail.Task.BranchName ?? $"branch-{taskId}"),
                    CommitOrRevision = candidate.CommitOrRevision,
                    Files = synthesized,
                    ChangedPaths = new HashSet<string>(preChangedPaths, StringComparer.OrdinalIgnoreCase),
                    IsClean = candidate.IsClean,
                    DirtyFiles = candidate.DirtyFiles
                };
            }

            if (_governanceService is not null)
            {
                IReadOnlySet<string> changedForScope = candidate.ChangedPaths.Count > 0
                    ? candidate.ChangedPaths
                    : (preChangedPaths ?? new HashSet<string>(StringComparer.OrdinalIgnoreCase));
                _governanceService.EnsureScopeAllowedForDelivery(detail.Task, changedForScope, candidate.Fingerprint, notifyParentOnBlock: true);
                if (_governanceService.GetEvidenceBackedTestRepairApprovedPaths(detail.Task.Id).Count > 0)
                {
                    TaskDeliveryGateService repairGate = _deliveryGateService
                        ?? new TaskDeliveryGateService(_boardService, _vcsProvider, _governanceService);
                    await repairGate
                        .EnsureEvidenceBackedTestRepairsValidAsync(detail.Task, changedForScope, cancellationToken, candidate.Fingerprint)
                        .ConfigureAwait(false);
                }
                if (TaskGovernanceService.HasEffectiveSubtasks(detail.Subtasks))
                {
                    _governanceService.ValidateParentAuditForClosure(detail.Task, detail.Subtasks, candidate.Fingerprint);
                }

                VerifyScalePolicyConfig scalePolicy = _boardService.Config.VerifyScalePolicy ?? new VerifyScalePolicyConfig();
                if (scalePolicy.Enabled && !string.IsNullOrWhiteSpace(detail.Task.WorktreePath))
                {
                    Dictionary<string, VcsFileEntry> filesToEvaluate = BuildFilesForScaleEvaluation(candidate);
                    if (filesToEvaluate.Count > 0)
                    {
                        TaskScaleWaiver? activeWaiver = _governanceService.GetActiveScaleWaiver(detail.Task.Id, candidate.Fingerprint);
                        TestDiffGuardResult guardResult = await TestDiffGuardEvaluator.EvaluateAsync(
                            detail.Task.WorktreePath,
                            candidate.BaselineId,
                            filesToEvaluate,
                            scalePolicy,
                            activeWaiver,
                            _processRunner,
                            supportsGitDiff: _vcsProvider.Capabilities.SupportsLocalCommit,
                            vcsProvider: _vcsProvider,
                            task: detail.Task,
                            cancellationToken: cancellationToken).ConfigureAwait(false);
                        if (!guardResult.Passed)
                        {
                            string summaryText = $"测试体量/规范门禁未通过：{string.Join("；", guardResult.Violations)}";
                            if (scalePolicy.BlockOnViolation)
                            {
                                List<string> suggestions = detail.Task.ParentTaskId.HasValue
                                    ? [$"agentboard msg send {detail.Task.ParentTaskId.Value} --from-task-id {detail.Task.Id} --kind Question -m \"申请测试体量豁免：{string.Join("；", guardResult.Violations)}\""]
                                    : [$"请经看板 UI 人工授予定量豁免（/api/tasks/{detail.Task.Id}/governance/grant-scale-waiver），或精简/拆分新增测试规模。"];
                                throw new GovernanceGateException(
                                    "TEST_SCALE_POLICY_VIOLATION",
                                    detail.Task.Id,
                                    summaryText,
                                    candidateFingerprint: candidate.Fingerprint,
                                    suggestedActions: suggestions);
                            }

                            _boardService.AppendTaskNotice(detail.Task.Id, $"[ScalePolicyWarning] {summaryText}");
                        }
                    }
                }

                if (!asyncIndependentReviewEnabled)
                {
                    bool allowInlineSelfReview = _boardService.Config.ReviewPolicy == Enum_ReviewPolicy.Agent &&
                        !_boardService.Config.IndependentDiffReview.Enabled;
                    if (allowInlineSelfReview)
                    {
                        _governanceService.TryRecordInlineSelfReviewForSubmit(
                            detail.Task,
                            candidate.BaselineId,
                            candidate.Fingerprint,
                            candidate.Files,
                            selfReviewSummary,
                            completionSummary,
                            reviewFindings);
                    }

                    _governanceService.ValidateReviewForSubmit(detail.Task, candidate.Fingerprint);
                }

                _governanceService.RecordSubmittedCandidate(detail.Task, candidate, unresolved);
            }
        }
        else if (_governanceService is not null && TaskGovernanceService.HasEffectiveSubtasks(detail.Subtasks))
        {
            _governanceService.ValidateParentAuditForClosure(detail.Task, detail.Subtasks, parentCandidateFingerprint: null);
        }

        if (!effectiveAutoMerge)
        {
            string? verifiedRef = _vcsProvider.Capabilities.SupportsLocalCommit
                ? await _vcsProvider.VerifyReadyForDeliveryAsync(detail.Task, cancellationToken).ConfigureAwait(false)
                : null;
            string deliveredRef = !string.IsNullOrWhiteSpace(verifiedRef)
                ? verifiedRef
                : (!string.IsNullOrWhiteSpace(candidate?.CommitOrRevision)
                    ? candidate.CommitOrRevision
                    : (candidate?.Fingerprint ?? $"snap-{taskId}"));

            VcsBranchPublishResult? pushedBranchResult = null;
            if (pushBranchOnBranchOnly)
            {
                pushedBranchResult = await _vcsProvider.PushBranchAsync(
                    detail.Task,
                    remoteBranchOnBranchOnly,
                    allowForceWithLease: true,
                    cancellationToken).ConfigureAwait(false);
                if (!pushedBranchResult.Succeeded)
                {
                    throw new InvalidOperationException(
                        pushedBranchResult.FailureReason ?? $"推送分支到远端 '{remoteBranchOnBranchOnly ?? detail.Task.BranchName}' 失败。");
                }
            }

            IReadOnlySet<string>? branchChangedPaths = candidate?.ChangedPaths is { Count: > 0 }
                ? candidate.ChangedPaths
                : preChangedPaths;
            if (branchChangedPaths is null)
            {
                try
                {
                    branchChangedPaths = await _vcsProvider.ListChangedPathsAsync(detail.Task, cancellationToken).ConfigureAwait(false);
                }
                catch (Exception ex)
                {
                    _logger.LogDebug(ex, "工单 #{TaskId} 分支交付前采集改动文件列表失败（不影响交付）", taskId);
                }
            }

            TaskItem deliveredTask = _boardService.MarkDeliveredOnBranch(
                taskId,
                deliveredRef,
                completionSummary,
                validatedWalkthrough,
                changedFiles: branchChangedPaths,
                allowWorkflowEngineCaller: allowWorkflowEngineCaller);

            if (pushedBranchResult is { Succeeded: true })
            {
                _boardService.AppendTaskNotice(
                    taskId,
                    $"分支交付已完成并推送至远端分支 '{pushedBranchResult.RemoteBranch}'（提交：{deliveredRef[..Math.Min(12, deliveredRef.Length)]}）。");
            }

            if (applyCodeGates && _governanceService is not null && candidate is not null)
            {
                _governanceService.RecordDeliveredChangeSet(
                    deliveredTask,
                    _boardService.Config.VcsKind,
                    new VcsApplyResult
                    {
                        Succeeded = true,
                        DeliveredRef = deliveredRef,
                        TreeOrManifestHash = candidate.Fingerprint,
                        BaseHeadHash = candidate.BaselineId,
                        DeliveredFiles = candidate.Files,
                        PushedToRemote = pushedBranchResult?.PushedToRemote ?? false,
                        OutputLog = pushedBranchResult is { Succeeded: true }
                            ? $"已通过范围与审阅门禁并推送至远端分支 {pushedBranchResult.RemoteBranch}。"
                            : "已通过范围与审阅门禁（保留隔离分支/目录交付）。"
                    },
                    candidate);
            }

            if (_vcsProvider.Capabilities.UsesInPlaceWorkspace)
            {
                if (_testQueueService is not null)
                {
                    await _testQueueService
                        .CancelRunsForTaskAsync(taskId, "分支/隔离交付释放原地工作区前清理残留测试", cancellationToken: cancellationToken)
                        .ConfigureAwait(false);
                }

                await _vcsProvider.ReleaseIsolationAsync(deliveredTask, deleteBranch: false, cancellationToken).ConfigureAwait(false);
                _boardService.ClearWorktreeLocation(taskId);
            }

            await TryRecordTaskLedgerAsync(deliveredTask, ResolveLedgerPhase(deliveredTask), cancellationToken).ConfigureAwait(false);
            return deliveredTask;
        }

        return _boardService.MarkSubmittedForMerge(
            taskId,
            completionSummary,
            validatedWalkthrough,
            allowWorkflowEngineCaller: allowWorkflowEngineCaller);
    }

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

    public async Task<FastForwardMainResult> ForceFastForwardLocalMainAsync(
        bool cleanUntracked,
        CancellationToken cancellationToken)
    {
        if (!_vcsProvider.Capabilities.SupportsLocalCommit)
        {
            return new FastForwardMainResult
            {
                Succeeded = true,
                BaseBranch = _boardService.Config.BaseBranch,
                Message = "当前仓库为非 Git 模式，无需快进本地主分支。"
            };
        }

        FastForwardMainResult result = await _vcsProvider
            .ForceFastForwardLocalMainAsync(cleanUntracked, cancellationToken)
            .ConfigureAwait(false);
        if (result.Succeeded)
        {
            _governanceService?.RefreshSharedMainReadOnlyBaselines(_boardService.Config.RepositoryRoot);
        }

        return result;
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
            onClaimed: t => EnterInFlightDispatch(t.Id));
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
                ExitInFlightDispatch(claimed.Id);
            }
        });
        return claimed;
    }

    private static VcsCandidateSnapshot? BuildExpectedCandidateSnapshot(TaskItem task, TaskRoundRecord? submittedRound)
    {
        if (submittedRound is null || string.IsNullOrWhiteSpace(submittedRound.CandidateFingerprint))
        {
            return null;
        }

        return new VcsCandidateSnapshot
        {
            BaselineId = submittedRound.SubmittedBaselineId ?? task.BaselineCommitHash ?? string.Empty,
            Fingerprint = submittedRound.CandidateFingerprint,
            Files = new Dictionary<string, VcsFileEntry>(submittedRound.SubmittedCandidateFiles, StringComparer.OrdinalIgnoreCase),
            ChangedPaths = new HashSet<string>(submittedRound.SubmittedCandidateFiles.Keys, StringComparer.OrdinalIgnoreCase),
            IsClean = true
        };
    }

    private Func<VcsPreCommitGuardContext, Task<string?>>? BuildPreCommitGuard(
        TaskItem task,
        VcsCandidateSnapshot? expectedSubmitted,
        CancellationToken cancellationToken)
    {
        if (_governanceService is null)
        {
            return null;
        }

        return async ctx =>
        {
            ScopeEvaluationResult eval = _governanceService.EvaluateChangedPaths(task, ctx.CandidateFiles.Keys);
            if (eval.ShouldBlock)
            {
                if (eval.ExcludedViolations.Count > 0)
                {
                    return $"推送前门禁拦截：存在触犯已排除黑名单的文件改动：{string.Join("、", eval.ExcludedViolations.Take(8))}";
                }
                if (eval.OutOfScopeFiles.Count > 0)
                {
                    return $"推送前门禁拦截：存在超出批准范围的文件改动：{string.Join("、", eval.OutOfScopeFiles.Take(8))}";
                }
                return "推送前门禁拦截：工单未声明批准改动范围（RequireScope）。";
            }

            if (_governanceService.GetEvidenceBackedTestRepairApprovedPaths(task.Id).Count > 0)
            {
                TaskDeliveryGateService repairGate = _deliveryGateService
                    ?? new TaskDeliveryGateService(_boardService, _vcsProvider, _governanceService);
                try
                {
                    await repairGate.EnsureEvidenceBackedTestRepairsValidAsync(
                        task,
                        ctx.CandidateFiles.Keys.ToList(),
                        cancellationToken,
                        expectedSubmitted?.Fingerprint,
                        candidateWorkspacePathOverride: ctx.CandidateWorkspacePath,
                        baselineRefOverride: ctx.BaselineRefOverride).ConfigureAwait(false);
                }
                catch (GovernanceGateException gex)
                {
                    return $"推送前门禁拦截（{gex.Code}）：{gex.Message}";
                }
            }

            if (expectedSubmitted is not null && expectedSubmitted.Files.Count > 0)
            {
                foreach ((string relPath, VcsFileEntry actualEntry) in ctx.CandidateFiles)
                {
                    if (!expectedSubmitted.Files.TryGetValue(relPath, out VcsFileEntry? expectedEntry))
                    {
                        if (ctx.IsGitRebase && ctx.UpstreamChangedPaths.Contains(relPath))
                        {
                            ctx.AutoMergedFiles.Add(relPath);
                            continue;
                        }

                        return $"交付字节校验失败：推送前出现了交卷清单之外的文件改动 {relPath}（当前 {actualEntry.Sha256 ?? actualEntry.ChangeKind.ToString()}）。";
                    }

                    bool hasExpectedSha = !string.IsNullOrWhiteSpace(expectedEntry.Sha256) || expectedEntry.ChangeKind == VcsFileChangeKind.Deleted;
                    if (actualEntry.ChangeKind != expectedEntry.ChangeKind ||
                        (hasExpectedSha && !string.Equals(actualEntry.Sha256, expectedEntry.Sha256, StringComparison.OrdinalIgnoreCase)))
                    {
                        if (ctx.IsGitRebase && ctx.UpstreamChangedPaths.Contains(relPath))
                        {
                            ctx.AutoMergedFiles.Add(relPath);
                            if (_boardService.Config.BlockPushOnAutoMergedByteDrift)
                            {
                                return $"交付字节校验失败：文件 {relPath} 因并发变基自动合并导致内容偏移（策略 BlockPushOnAutoMergedByteDrift=true）。";
                            }
                            continue;
                        }

                        return $"交付字节校验失败：文件 {relPath} 交付内容与交卷版本不一致（期望 {expectedEntry.Sha256 ?? expectedEntry.ChangeKind.ToString()}，实测 {actualEntry.Sha256 ?? actualEntry.ChangeKind.ToString()}）。";
                    }
                }
            }

            return null;
        };
    }

    private static List<string> CollectAssociatedSessionIdsForCancel(TaskItem item, string? skipBoundSessionId)
    {
        List<string> result = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);

        void TryAdd(string? rawSid)
        {
            if (string.IsNullOrWhiteSpace(rawSid))
            {
                return;
            }

            string trimmed = rawSid.Trim();
            if (!string.IsNullOrWhiteSpace(skipBoundSessionId) &&
                string.Equals(trimmed, skipBoundSessionId, StringComparison.OrdinalIgnoreCase))
            {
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
    {
        if (!task.ScopeConfigCorrupted)
        {
            return;
        }

        string detail = string.IsNullOrWhiteSpace(task.ScopeCorruptionError)
            ? "AllowedScopesJson 或 ExcludedScopesJson 损坏"
            : task.ScopeCorruptionError;
        throw new GovernanceGateException(
            "SCOPE_CONFIG_CORRUPTED",
            task.Id,
            $"工单 #{task.Id} 的范围配置损坏（{detail}），已触发 Fail-Closed 安全拦截，禁止执行「{operationName}」。请修复工单范围配置后再继续。",
            suggestedActions:
            [
                "检查数据库或工单配置中的 AllowedScopesJson / ExcludedScopesJson 字段并修复为合法 JSON 数组"
            ]);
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

    private bool HasMatchingPassedReview(TaskItem task, string? expectedFingerprint)
    {
        if (_governanceService is null)
        {
            return false;
        }

        TaskReviewRecord? latest = _governanceService.GetGovernanceDetail(task.Id).LatestReview;
        if (latest is null || latest.Verdict != Enum_ReviewVerdict.Passed)
        {
            return false;
        }

        if (string.IsNullOrWhiteSpace(expectedFingerprint))
        {
            return true;
        }

        return string.Equals(latest.CandidateFingerprint, expectedFingerprint, StringComparison.OrdinalIgnoreCase);
    }

    private static string FormatDiffReviewFailure(IndependentDiffReviewResult reviewRes)
    {
        string findingsText = reviewRes.Findings.Count > 0
            ? $"（发现 {reviewRes.Findings.Count} 项：{string.Join("；", reviewRes.Findings.Take(5))}）"
            : string.Empty;
        string codePart = string.IsNullOrWhiteSpace(reviewRes.FailureCode) ? "INDEPENDENT_REVIEW_FAILED" : reviewRes.FailureCode;
        return $"{codePart}：{reviewRes.Summary}{findingsText}";
    }

    private static Dictionary<string, VcsFileEntry> BuildFilesForScaleEvaluation(VcsCandidateSnapshot candidate)
    {
        Dictionary<string, VcsFileEntry> result = new(candidate.Files, StringComparer.OrdinalIgnoreCase);
        foreach (string dirtyLine in candidate.DirtyFiles)
        {
            if (string.IsNullOrWhiteSpace(dirtyLine))
            {
                continue;
            }

            VcsFileChangeKind kind = VcsFileChangeKind.Modified;
            string relRaw = dirtyLine;
            if (dirtyLine.Length > 3 && dirtyLine[2] == ' ')
            {
                string code = dirtyLine[..2];
                relRaw = dirtyLine[3..].Trim();
                if (code == "??" || code.Contains('A'))
                {
                    kind = VcsFileChangeKind.Added;
                }
                else if (code.Contains('D'))
                {
                    kind = VcsFileChangeKind.Deleted;
                }
            }

            int arrowIdx = relRaw.IndexOf(" -> ", StringComparison.Ordinal);
            if (arrowIdx >= 0)
            {
                relRaw = relRaw[(arrowIdx + 4)..];
            }

            string norm = ScopePathMatcher.NormalizePath(relRaw.Trim('"'), allowTrailingSlash: false);
            if (!string.IsNullOrWhiteSpace(norm) &&
                (!result.TryGetValue(norm, out VcsFileEntry? existing) ||
                 (kind != VcsFileChangeKind.Modified && existing.ChangeKind == VcsFileChangeKind.Modified)))
            {
                result[norm] = new VcsFileEntry
                {
                    RelativePath = norm,
                    ChangeKind = kind
                };
            }
        }

        foreach (string cleanPath in candidate.ChangedPaths)
        {
            string norm = ScopePathMatcher.NormalizePath(cleanPath, allowTrailingSlash: false);
            if (!string.IsNullOrWhiteSpace(norm) && !result.ContainsKey(norm))
            {
                result[norm] = new VcsFileEntry
                {
                    RelativePath = norm,
                    ChangeKind = VcsFileChangeKind.Modified
                };
            }
        }

        return result;
    }

    private static string FormatDiffReviewLog(IndependentDiffReviewResult reviewRes)
    {
        if (reviewRes.Findings.Count == 0)
        {
            return reviewRes.Summary;
        }

        return $"{reviewRes.Summary}\n" + string.Join("\n", reviewRes.Findings.Select(f => $"- {f}"));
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
            cancellationToken);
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

    private string? TryPersistMergeFailureLog(TaskItem task, string? outputLog)
    {
        if (string.IsNullOrWhiteSpace(outputLog))
        {
            return null;
        }

        try
        {
            string storageDir = _boardService.Storage.GetTaskStorageDir(task.Id, createIfMissing: true);
            string diagDir = Path.Combine(storageDir, "merge-failures");
            Directory.CreateDirectory(diagDir);
            string fileName = $"retry-{task.RetryCount}-{DateTimeOffset.UtcNow:yyyyMMddHHmmss}-{Guid.NewGuid().ToString("N")[..6]}.log";
            string fullPath = Path.Combine(diagDir, fileName);
            File.WriteAllText(fullPath, outputLog, System.Text.Encoding.UTF8);
            return fullPath;
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "落盘工单 #{TaskId} 合并失败完整日志失败（忽略非致命异常）", task.Id);
            return null;
        }
    }

    private static string ResolveLedgerPhase(TaskItem task)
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
    {
        ArgumentNullException.ThrowIfNull(task);
        if (task.ScopeConfigCorrupted)
        {
            deferReason = $"工单 #{task.Id} 的范围配置损坏（{task.ScopeCorruptionError ?? "AllowedScopesJson/ExcludedScopesJson 无效"}），Fail-Closed 阻断自动恢复。";
            return false;
        }

        SyncIsolationStateToRuntime();

        IReadOnlyList<TaskItem> activeTasks = _boardService.ListTasks(new TaskFilterQuery { IncludeArchived = false });
        int activeSlots = activeTasks.Count(TaskStateMachine.OccupiesExecutionSlot);
        if (activeSlots >= _boardService.Runtime.EffectiveMaxConcurrency)
        {
            deferReason = $"当前并发槽位已满（{activeSlots}/{_boardService.Runtime.EffectiveMaxConcurrency}），待空槽释放后自动按优先级恢复。";
            return false;
        }

        if (_vcsProvider.Capabilities.UsesInPlaceWorkspace &&
            _boardService.RequiresInPlaceWorkspace(task) &&
            _boardService.HasActiveInPlaceWorkspaceHolder(task.Id, out long holderTaskId))
        {
            deferReason = $"InPlaceBackup 主工作区正被工单 #{holderTaskId} 占用，待释放后自动恢复。";
            return false;
        }

        if (task.ExecutionMode == Enum_ExecutionMode.Workflow && _workflowCoordinator is not null)
        {
            if (!_workflowCoordinator.IsNextStepResourceLockAvailable(task, out string? lockReason))
            {
                deferReason = lockReason ?? "工作流下一步所需的宿主资源锁正被占用，暂缓自动恢复。";
                return false;
            }

            IReadOnlyList<string> requiredAdapters = _workflowCoordinator.ResolveNextStepAdapters(task, out bool requiresAdapter);
            if (requiresAdapter)
            {
                if (requiredAdapters.Count == 0)
                {
                    if (!IsAdapterAvailable(task.AdapterName))
                    {
                        deferReason = $"工作流适配器 {task.AdapterName} 当前不可用，暂缓自动恢复。";
                        return false;
                    }
                }
                else
                {
                    foreach (string adapterName in requiredAdapters)
                    {
                        string effectiveAdapter = string.IsNullOrWhiteSpace(adapterName) ? task.AdapterName : adapterName;
                        if (!IsAdapterAvailable(effectiveAdapter))
                        {
                            deferReason = $"工作流适配器 {effectiveAdapter} 当前不可用，暂缓自动恢复。";
                            return false;
                        }
                    }
                }
            }
        }
        else
        {
            string adapterName = TaskBoardService.ResolveCurrentSessionAdapter(task);
            if (!IsAdapterAvailable(adapterName))
            {
                deferReason = $"运行环境适配器 {adapterName} 当前不可用，暂缓自动恢复。";
                return false;
            }
        }

        deferReason = null;
        return true;
    }

    /// <summary>
    /// 供后台调度器在非休眠且未暂停派发时，按优先级自动恢复因并发槽位限制延后的 UserPaused 工单。
    /// </summary>
    public async Task<TaskResumeAttemptResult?> TryResumeNextDeferredUserPausedTaskAsync(
        CancellationToken cancellationToken,
        ISet<long>? excludedTaskIds = null)
    {
        if (_boardService.Runtime.HibernateActive || _boardService.Runtime.DispatchPaused)
        {
            return null;
        }

        IReadOnlyList<TaskItem> pausedTasks = _boardService.ListUserPausedTasks();
        foreach (TaskItem candidate in pausedTasks)
        {
            if (excludedTaskIds is not null && excludedTaskIds.Contains(candidate.Id))
            {
                continue;
            }

            if (IsDispatchInFlight(candidate.Id) || _resumingUserPausedTaskIds.ContainsKey(candidate.Id))
            {
                continue;
            }

            if (!CanResumeUserPausedTask(candidate, out _))
            {
                continue;
            }

            return await ResumeUserPausedTaskAsync(
                candidate.Id,
                reason: "空余并发槽位已释放，自动恢复延后的休眠工单",
                cancellationToken).ConfigureAwait(false);
        }

        return null;
    }

    /// <summary>
    /// 恢复单个处于 UserPaused 状态的托管工单：
    /// 1) 优先尝试原会话原地续跑（SendPromptToSessionAsync）；
    /// 2) 若不支持、返回 false 或抛出异常，则在同一保留工作区内拉起续跑新会话并注入 VCS 中立断点摘要；
    /// 3) 若适配器不可用或拉起失败，安全回退为 UserPaused，绝不破坏工作区或误标 Failed。
    /// </summary>
    public async Task<TaskResumeAttemptResult> ResumeUserPausedTaskAsync(
        long taskId,
        string? reason = null,
        CancellationToken cancellationToken = default)
    {
        string effectiveReason = string.IsNullOrWhiteSpace(reason) ? "休眠恢复继续执行" : reason.Trim();
        TaskDetailSnapshot? initialDetail = _boardService.GetTaskDetail(taskId);
        if (initialDetail is null)
        {
            throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        }

        EnsureTaskScopeConfigNotCorrupted(initialDetail.Task, "续跑休眠工单");

        string initialAdapterName = TaskBoardService.ResolveCurrentSessionAdapter(initialDetail.Task);
        if (!_resumingUserPausedTaskIds.TryAdd(taskId, 0))
        {
            return new TaskResumeAttemptResult(
                Resumed: false,
                InPlace: false,
                SessionId: initialDetail.Task.SessionId,
                AdapterName: initialAdapterName,
                Mode: "already_resuming",
                Note: "该工单已在其他路径恢复中，已跳过重复恢复",
                Error: null,
                TaskId: taskId);
        }

        EnterInFlightDispatch(taskId);
        bool restoredState = false;
        try
        {
            TaskItem restored = _boardService.RestoreUserPausedTaskForResume(taskId, effectiveReason);
            restoredState = true;

            string checkpointSummary = await BuildVcsNeutralResumeCheckpointAsync(
                restored,
                effectiveReason,
                cancellationToken).ConfigureAwait(false);

            if (restored.ExecutionMode == Enum_ExecutionMode.Workflow)
            {
                if (_workflowCoordinator is null)
                {
                    throw new InvalidOperationException($"工单 #{taskId} 为 Workflow 模式，但当前上下文尚未装配 WorkflowCoordinator。");
                }

                (bool wfResumed, bool wfInPlace, string? wfSessionId, string? wfNote) = await _workflowCoordinator
                    .ResumeUserPausedWorkflowTaskAsync(restored, effectiveReason, checkpointSummary, cancellationToken)
                    .ConfigureAwait(false);

                return new TaskResumeAttemptResult(
                    Resumed: wfResumed,
                    InPlace: wfInPlace,
                    SessionId: wfSessionId,
                    AdapterName: initialAdapterName,
                    Mode: wfInPlace ? "in_place" : "fresh_session",
                    Note: wfNote,
                    Error: null,
                    TaskId: taskId);
            }

            string adapterName = TaskBoardService.ResolveCurrentSessionAdapter(restored);
            IHarnessAdapter adapter = _adapterRegistry.Resolve(adapterName);
            if (!adapter.IsAvailable)
            {
                throw new InvalidOperationException($"运行环境 {adapter.Name} 当前不可用，无法恢复工单 #{taskId}。");
            }

            // 1) 优先原地续跑原会话
            if (!string.IsNullOrWhiteSpace(restored.SessionId) && adapter.Capabilities.SupportsSessionResume)
            {
                if (adapter is CliHarnessAdapter cliAdapter)
                {
                    string preferredDir = !string.IsNullOrWhiteSpace(restored.WorktreePath)
                        ? restored.WorktreePath
                        : _boardService.Config.RepositoryRoot;
                    cliAdapter.RememberSessionWorkingDirectory(restored.SessionId, preferredDir);
                }

                string inPlacePrompt = BuildInPlaceResumePrompt(restored, effectiveReason, checkpointSummary);
                IReadOnlyList<TaskSteeringNote>? resumeInPlaceSteering = _steeringService?.ConsumePendingForStep(
                    restored.Id,
                    restored.WorkflowRunId,
                    $"task-resume-inplace:{restored.Id}:{DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()}");
                string resumeInPlaceSteeringMd = TaskSteeringService.FormatSteeringUpdatesMarkdown(resumeInPlaceSteering);
                if (!string.IsNullOrWhiteSpace(resumeInPlaceSteeringMd))
                {
                    inPlacePrompt = $"{inPlacePrompt}\n\n{resumeInPlaceSteeringMd}";
                }
                try
                {
                    bool sent = await adapter
                        .SendPromptToSessionAsync(restored.SessionId, inPlacePrompt, cancellationToken)
                        .ConfigureAwait(false);
                    if (sent)
                    {
                        _boardService.AppendTaskNotice(
                            restored.Id,
                            $"休眠恢复：已原地向会话 {restored.SessionId}（{adapter.Name}）追发断点续跑指令。");
                        _logger.LogInformation(
                            "工单 #{TaskId} 已通过 {Adapter} 原地续跑原会话 {SessionId}",
                            restored.Id,
                            adapter.Name,
                            restored.SessionId);
                        return new TaskResumeAttemptResult(
                            Resumed: true,
                            InPlace: true,
                            SessionId: restored.SessionId,
                            AdapterName: adapter.Name,
                            Mode: "in_place",
                            Note: "已原地追发断点续跑指令",
                            Error: null,
                            TaskId: taskId);
                    }
                }
                catch (Exception ex) when (ex is not OperationCanceledException)
                {
                    _logger.LogWarning(
                        ex,
                        "工单 #{TaskId} 原地续跑原会话 {SessionId}（{Adapter}）失败，将降级在保留工作区拉起续跑新会话",
                        restored.Id,
                        restored.SessionId,
                        adapter.Name);
                }

                if (!string.IsNullOrWhiteSpace(resumeInPlaceSteeringMd))
                {
                    checkpointSummary = string.IsNullOrWhiteSpace(checkpointSummary)
                        ? resumeInPlaceSteeringMd
                        : $"{checkpointSummary}\n\n{resumeInPlaceSteeringMd}";
                }
            }

            // 2) 兜底：在保留的同一工作区内拉起续跑新会话并注入 VCS 中立断点摘要
            string? branchName = restored.BranchName;
            string? worktreePath = restored.WorktreePath;
            bool hasActiveWorkspace = !string.IsNullOrWhiteSpace(worktreePath)
                && await _vcsProvider.HasActiveWorkspaceAsync(restored, cancellationToken).ConfigureAwait(false);

            if (restored.ExecutionMode == Enum_ExecutionMode.AutoImplement && !hasActiveWorkspace)
            {
                VcsWorkspaceLease lease = await _vcsProvider.IsolateAsync(restored, cancellationToken).ConfigureAwait(false);
                SyncIsolationStateToRuntime();
                branchName = lease.BranchName;
                worktreePath = lease.WorkspacePath;
                _boardService.BindWorktreeLocation(restored.Id, branchName, worktreePath, lease.BaselineId);
            }

            TaskDetailSnapshot latestDetail = _boardService.GetTaskDetail(restored.Id)
                ?? throw new KeyNotFoundException($"找不到工单 #{restored.Id}。");
            IReadOnlyList<string>? tagHints = _tagService?.CollectPromptHints(restored.TagIds);
            HarnessPromptProfile promptProfile = _promptProfileResolver.ResolveForAdapter(adapter.Name);
            string hydrationRoot = !string.IsNullOrWhiteSpace(worktreePath)
                ? worktreePath
                : _boardService.Config.RepositoryRoot;
            HydratedContextPack hydratedContext = TaskContextHydrator.Hydrate(
                hydrationRoot,
                latestDetail.Task.ContextRefs,
                _boardService.Config,
                _boardService.Config.RepositoryRoot,
                latestDetail.StorageDirPath);

            string basePrompt = TaskPromptBuilder.BuildInitialPrompt(
                latestDetail,
                _boardService.Config,
                worktreePath,
                branchName,
                tagHints,
                promptProfile,
                hydratedContext,
                _vcsProvider.Capabilities);
            IReadOnlyList<TaskSteeringNote>? consumedFallbackSteering = _steeringService?.ConsumePendingForStep(
                restored.Id,
                restored.WorkflowRunId,
                $"task-resume-fresh:{restored.Id}:{DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()}");
            string fallbackSteeringMd = TaskSteeringService.FormatSteeringUpdatesMarkdown(consumedFallbackSteering);
            string resumePrompt = string.IsNullOrWhiteSpace(fallbackSteeringMd)
                ? $"{basePrompt}\n\n## 休眠断点续跑摘要\n{checkpointSummary}"
                : $"{basePrompt}\n\n## 休眠断点续跑摘要\n{checkpointSummary}\n\n{fallbackSteeringMd}";

            (bool isPlanOnlyLeaf, bool launchReadOnly, Enum_ReadOnlyModeKind readOnlyModeKind) =
                ResolvePlanOnlyLaunchPolicy(restored, latestDetail.Subtasks.Count, adapter);

            if (isPlanOnlyLeaf)
            {
                string baselineDir = !string.IsNullOrWhiteSpace(worktreePath) && Directory.Exists(worktreePath)
                    ? worktreePath
                    : _boardService.Config.RepositoryRoot;
                _governanceService?.RecordReadOnlyWorkspaceBaseline(
                    restored.Id,
                    $"plan:{restored.Id}",
                    baselineDir,
                    _vcsProvider.Capabilities.VcsKind,
                    _vcsProvider.Capabilities.UsesInPlaceWorkspace ? Enum_WorkspaceIsolationMode.InPlaceBackup : Enum_WorkspaceIsolationMode.Isolated);
            }

            string baseTitle = TaskPromptBuilder.BuildSessionTitle(latestDetail);
            string resumeTitle = baseTitle.Contains("[续跑]", StringComparison.Ordinal)
                ? baseTitle
                : $"{baseTitle} [续跑]";

            AdapterLaunchRequest launchRequest = new()
            {
                Task = latestDetail.Task,
                SessionTitle = resumeTitle,
                Prompt = resumePrompt,
                ExecutionMode = latestDetail.Task.ExecutionMode,
                RepositoryRoot = _boardService.Config.RepositoryRoot,
                WorktreePath = worktreePath,
                ModelOverride = ResolveEffectiveLaunchModel(latestDetail.Task, adapter),
                ReadOnlyModeKind = readOnlyModeKind,
                PromptTempDirectory = latestDetail.StorageDirPath,
                RepositoryId = _boardService.Config.RepositoryId,
                ToolProfile = ResolveLaunchToolProfile(
                    latestDetail.Task.ExecutionMode,
                    latestDetail.Subtasks.Count > 0,
                    latestDetail.Task.ParentTaskId.HasValue),
                Tags =
                [
                    AdapterConsts.TAG_AGENT_BOARD,
                    $"task-{restored.Id}",
                    restored.ExecutionMode == Enum_ExecutionMode.PlanOnly
                        ? AdapterConsts.TAG_PLAN_ONLY
                        : AdapterConsts.TAG_AUTO_IMPL,
                    "hibernate-resume"
                ]
            };

            int launchTimeoutSeconds = _boardService.Config.DispatchLaunchTimeoutSeconds;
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
                        "工单 #{TaskId} 休眠恢复拉起 {Adapter} 会话遇瞬时异常，将在 {DelayMs}ms 后进行第 {RetryAttempt}/{MaxRetries} 次重试",
                        restored.Id,
                        adapter.Name,
                        (int)delay.TotalMilliseconds,
                        retryAttempt,
                        maxRetries);
                    _boardService.AppendTaskNotice(
                        restored.Id,
                        $"休眠恢复拉起 {adapter.Name} 会话遇瞬时异常（第 {retryAttempt}/{maxRetries} 次重试，{delay.TotalSeconds:0.#}s 后重试）：{ex.Message}");
                },
                delayAsync: DispatchRetryDelayAsync,
                cancellationToken: cancellationToken).ConfigureAwait(false);

            _boardService.BindExecutionContext(
                restored.Id,
                launchResult.SessionId,
                launchResult.SessionTitle,
                branchName,
                worktreePath,
                sessionLaunchedReadOnly: launchReadOnly);
            _boardService.AppendTaskNotice(
                restored.Id,
                $"休眠恢复：已在保留工作区拉起续跑新会话 {launchResult.SessionId}（{adapter.Name}，已注入 VCS 中立断点摘要）。");

            _logger.LogInformation(
                "工单 #{TaskId} 已在保留工作区通过 {Adapter} 拉起续跑新会话 {SessionId}",
                restored.Id,
                adapter.Name,
                launchResult.SessionId);

            return new TaskResumeAttemptResult(
                Resumed: true,
                InPlace: false,
                SessionId: launchResult.SessionId,
                AdapterName: adapter.Name,
                Mode: "fresh_session",
                Note: "已在保留工作区拉起续跑新会话并注入断点摘要",
                Error: null,
                TaskId: taskId);
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            if (restoredState)
            {
                try
                {
                    _boardService.MarkTaskUserPaused(
                        taskId,
                        $"休眠恢复失败，已回退保持休眠态等待重试：{ex.Message}",
                        suspendedBy: "hibernate_resume_rollback");
                }
                catch
                {
                    // 回退失败时仅记录原错误。
                }
            }

            _logger.LogWarning(ex, "恢复休眠工单 #{TaskId} 失败", taskId);
            return new TaskResumeAttemptResult(
                Resumed: false,
                InPlace: false,
                SessionId: initialDetail.Task.SessionId,
                AdapterName: initialAdapterName,
                Mode: "failed",
                Note: null,
                Error: ex.Message,
                TaskId: taskId);
        }
        finally
        {
            ExitInFlightDispatch(taskId);
            _resumingUserPausedTaskIds.TryRemove(taskId, out _);
        }
    }

    /// <summary>
    /// 通过 VCS 中立接口（IVcsWorkspaceProvider.ListChangedPathsAsync 等）构造断点续跑摘要，
    /// 统一支持 Git（Worktree / InPlaceBackup）、SVN（Isolated / InPlaceBackup）与 Directory（Isolated / InPlaceBackup）。
    /// </summary>
    public async Task<string> BuildVcsNeutralResumeCheckpointAsync(
        TaskItem task,
        string reason,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(task);

        VcsCapabilities caps = _vcsProvider.Capabilities;
        bool hasActiveWorkspace = false;
        IReadOnlySet<string>? changedPaths = null;
        try
        {
            hasActiveWorkspace = !string.IsNullOrWhiteSpace(task.WorktreePath)
                && await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false);
            if (hasActiveWorkspace)
            {
                changedPaths = await _vcsProvider.ListChangedPathsAsync(task, cancellationToken).ConfigureAwait(false);
            }
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "采集工单 #{TaskId} VCS 断点摘要失败（降级为元信息摘要）", task.Id);
        }

        List<string> lines =
        [
            $"- 恢复原因：{reason}",
            $"- VCS 模式：{caps.VcsKind}（隔离策略：{caps.EffectiveIsolationMode}，原地模式：{(caps.UsesInPlaceWorkspace ? "是" : "否")}）",
            $"- 保留工作区：{(!string.IsNullOrWhiteSpace(task.WorktreePath) ? task.WorktreePath : _boardService.Config.RepositoryRoot)}（活跃工作区存在：{(hasActiveWorkspace ? "是" : "否")}）"
        ];

        if (!string.IsNullOrWhiteSpace(task.BranchName))
        {
            lines.Add($"- 保留分支：{task.BranchName}");
        }

        if (!string.IsNullOrWhiteSpace(task.BaselineCommitHash))
        {
            lines.Add($"- 基线快照/提交：{task.BaselineCommitHash}");
        }

        if (!string.IsNullOrWhiteSpace(task.SessionId))
        {
            lines.Add($"- 挂起前会话 ID：{task.SessionId}");
        }

        if (changedPaths is { Count: > 0 })
        {
            const int MaxShownPaths = 25;
            List<string> sorted = changedPaths
                .Where(p => !string.IsNullOrWhiteSpace(p))
                .OrderBy(p => p, StringComparer.OrdinalIgnoreCase)
                .ToList();
            lines.Add($"- 相对基线已修改文件（共 {sorted.Count} 个）：");
            foreach (string relPath in sorted.Take(MaxShownPaths))
            {
                lines.Add($"  - `{relPath}`");
            }

            if (sorted.Count > MaxShownPaths)
            {
                lines.Add($"  - ... 以及其余 {sorted.Count - MaxShownPaths} 个已改动文件");
            }
        }
        else
        {
            lines.Add("- 相对基线已修改文件：当前未检测到相对基线的改动文件（或工作区尚未产出改动）。");
        }

        lines.Add("- 续跑要求：当前工单正从休眠挂起中恢复，请先核对保留工作区内的既有改动与测试进度，切勿重复覆盖或重置已完成工作，直接从断点继续完成并交付。");
        return string.Join("\n", lines);
    }

    private static string BuildInPlaceResumePrompt(TaskItem task, string reason, string checkpointSummary)
    {
        return $"""
            [AgentBoard 休眠恢复通知]
            工单 #{task.Id}（{task.Title}）已从休眠挂起状态恢复，请继续之前的开发与验证工作。

            {checkpointSummary}
            """;
    }

    public (string AdapterName, bool SupportsLiveSteering, string? SteeringDegradationReason) GetTaskSteeringCapabilities(long taskId)
    {
        TaskItem? task = _boardService.GetTaskDetail(taskId)?.Task;
        string adapterName = task is not null
            ? TaskBoardService.ResolveCurrentSessionAdapter(task)
            : _boardService.Config.DefaultAdapter;
        if (_adapterRegistry.TryResolve(adapterName, out IHarnessAdapter? adapter) && adapter is not null)
        {
            HarnessCapabilities caps = adapter.Capabilities;
            return (adapter.Name, caps.SupportsLiveSteering, caps.SteeringDegradationReason);
        }

        return (adapterName, false, $"未找到运行环境适配器 {adapterName}，补充指令将在下一步骤边界注入。");
    }

    /// <summary>
    /// 登记运行中补充指令（Mid-flight Steering）：
    /// - 持久化入队、校验 ExpectedRevision 并原子递增工单 Revision；
    /// - 若 DeliveryMode=LiveIfSupported：校验适配器 SupportsLiveSteering 与活跃会话状态，支持则即时追发并标记已投递；
    ///   不支持、会话非活跃或投递失败时自动安全降级至 NextStepBoundary 队列并记录降级审计事件。
    /// </summary>
    public async Task<SteeringEnqueueResult> SteerTaskAsync(
        long taskId,
        EnqueueSteeringNoteRequest request,
        CancellationToken cancellationToken)
    {
        TaskSteeringService steeringService = _steeringService
            ?? throw new InvalidOperationException("运行中补充指令服务未启用。");
        SteeringEnqueueResult enqueued = steeringService.EnqueueNote(taskId, request);

        TaskItem? task = _boardService.GetTaskDetail(taskId)?.Task;
        string adapterName = task is not null
            ? TaskBoardService.ResolveCurrentSessionAdapter(task)
            : _boardService.Config.DefaultAdapter;
        bool hasAdapter = _adapterRegistry.TryResolve(adapterName, out IHarnessAdapter? adapter) && adapter is not null;
        HarnessCapabilities? caps = hasAdapter ? adapter!.Capabilities : null;
        bool supportsLive = caps?.SupportsLiveSteering ?? false;
        string? capReason = caps?.SteeringDegradationReason;

        if (request.DeliveryMode != Enum_SteeringDeliveryMode.LiveIfSupported)
        {
            return enqueued with
            {
                AdapterName = hasAdapter ? adapter!.Name : adapterName,
                SupportsLiveSteering = supportsLive,
                DegradationReason = supportsLive ? null : capReason
            };
        }

        if (!hasAdapter)
        {
            string reason = $"未找到运行环境适配器 {adapterName}，补充指令已安全降级至下一步骤边界队列。";
            TaskSteeringNote degraded = steeringService.MarkDegradedToStepBoundary(taskId, enqueued.Note.Id, reason);
            return enqueued with
            {
                Note = degraded,
                LiveDelivered = false,
                DegradedToQueue = true,
                DegradationReason = reason,
                AdapterName = adapterName,
                SupportsLiveSteering = false
            };
        }

        if (!supportsLive)
        {
            string reason = !string.IsNullOrWhiteSpace(capReason)
                ? capReason
                : $"{adapter!.Name} 不支持运行中原地追发，补充指令已安全降级至下一步骤边界队列。";
            TaskSteeringNote degraded = steeringService.MarkDegradedToStepBoundary(taskId, enqueued.Note.Id, reason);
            return enqueued with
            {
                Note = degraded,
                LiveDelivered = false,
                DegradedToQueue = true,
                DegradationReason = reason,
                AdapterName = adapter!.Name,
                SupportsLiveSteering = false
            };
        }

        if (task is null || string.IsNullOrWhiteSpace(task.SessionId) || !adapter!.IsAvailable || task.Status != Enum_TaskStatus.Running)
        {
            string reason = !adapter!.IsAvailable
                ? $"适配器 {adapter.Name} 当前不可用，补充指令已安全降级至下一步骤边界队列。"
                : string.IsNullOrWhiteSpace(task?.SessionId)
                    ? "工单当前尚未持有活跃会话，补充指令已安全降级至下一步骤边界队列。"
                    : $"工单当前状态为 {task.Status}（非活跃运行态），补充指令已安全降级至下一步骤边界队列。";
            TaskSteeringNote degraded = steeringService.MarkDegradedToStepBoundary(taskId, enqueued.Note.Id, reason);
            return enqueued with
            {
                Note = degraded,
                LiveDelivered = false,
                DegradedToQueue = true,
                DegradationReason = reason,
                AdapterName = adapter.Name,
                SupportsLiveSteering = true
            };
        }

        try
        {
            AdapterSessionStatus liveStatus = await adapter
                .GetSessionStatusAsync(task.SessionId, cancellationToken)
                .ConfigureAwait(false);
            if (liveStatus.RunState is Enum_SessionRunState.Exited or Enum_SessionRunState.NotFound or Enum_SessionRunState.Cancelling)
            {
                string reason = $"会话 {task.SessionId} 当前状态为 {liveStatus.RunState}（非活跃会话），补充指令已安全降级至下一步骤边界队列。";
                TaskSteeringNote degraded = steeringService.MarkDegradedToStepBoundary(taskId, enqueued.Note.Id, reason);
                return enqueued with
                {
                    Note = degraded,
                    LiveDelivered = false,
                    DegradedToQueue = true,
                    DegradationReason = reason,
                    AdapterName = adapter.Name,
                    SupportsLiveSteering = true
                };
            }
        }
        catch (OperationCanceledException)
        {
            throw;
        }
        catch
        {
            // 状态探查异常时仍尝试一次原地追发，失败则安全降级。
        }

        try
        {
            string livePrompt = TaskSteeringService.FormatLiveSteeringPrompt(enqueued.Note);
            bool sent = await adapter
                .SendLiveSteeringPromptAsync(task.SessionId, livePrompt, cancellationToken)
                .ConfigureAwait(false);
            if (sent)
            {
                TaskSteeringNote delivered = steeringService.MarkLiveDelivered(taskId, enqueued.Note.Id, adapter.Name, task.SessionId);
                return enqueued with
                {
                    Note = delivered,
                    LiveDelivered = true,
                    DegradedToQueue = false,
                    DegradationReason = null,
                    AdapterName = adapter.Name,
                    SupportsLiveSteering = true
                };
            }
        }
        catch (OperationCanceledException)
        {
            throw;
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "工单 #{TaskId} 通过 {Adapter} 向会话 {SessionId} 即时追发补充指令异常，安全降级至步骤边界队列",
                taskId, adapter.Name, task.SessionId);
        }

        string fallbackReason = $"向 {adapter.Name} 活跃会话 {task.SessionId} 即时追发失败，补充指令已安全降级至下一步骤边界队列。";
        TaskSteeringNote fallbackNote = steeringService.MarkDegradedToStepBoundary(taskId, enqueued.Note.Id, fallbackReason);
        return enqueued with
        {
            Note = fallbackNote,
            LiveDelivered = false,
            DegradedToQueue = true,
            DegradationReason = fallbackReason,
            AdapterName = adapter.Name,
            SupportsLiveSteering = true
        };
    }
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
