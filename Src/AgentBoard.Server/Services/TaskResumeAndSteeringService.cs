using System.Collections.Concurrent;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;

namespace AgentBoard.Server.Services;

/// <summary>
/// 休眠工单断点续跑与运行中补充指令（Mid-flight Steering）协作者：
/// 负责 <see cref="CanResumeUserPausedTask"/>、<see cref="TryResumeNextDeferredUserPausedTaskAsync"/>、
/// <see cref="ResumeUserPausedTaskAsync"/>、VCS 中立断点摘要构造，以及 <see cref="SteerTaskAsync"/> 即时追发/安全降级编排。
/// </summary>
public sealed class TaskResumeAndSteeringService
{
    private readonly TaskBoardService _boardService;
    private readonly IVcsWorkspaceProvider _vcsProvider;
    private readonly TaskGovernanceService? _governanceService;
    private readonly TaskSteeringService? _steeringService;
    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly TagService? _tagService;
    private readonly AdapterPromptProfileResolver _promptProfileResolver;
    private readonly ILogger _logger;
    private readonly Func<WorkflowCoordinator?> _getWorkflowCoordinator;
    private readonly Func<string, bool> _isAdapterAvailable;
    private readonly Action _syncIsolationStateToRuntime;
    private readonly Func<long, bool> _isDispatchInFlight;
    private readonly Func<long, InFlightDispatchLease> _acquireInFlightDispatch;
    private readonly Func<TaskItem, int, IHarnessAdapter, (bool IsPlanOnlyLeaf, bool LaunchReadOnly, Enum_ReadOnlyModeKind ReadOnlyModeKind)> _resolvePlanOnlyLaunchPolicy;
    private readonly Func<TaskItem, IHarnessAdapter, string?> _resolveEffectiveLaunchModel;
    private readonly Func<Func<TimeSpan, CancellationToken, Task>> _getDispatchRetryDelayAsync;
    private readonly Func<TaskItem, CancellationToken, Task<StepWorkspaceEnsureResult>> _ensureIsolatedWorkspaceUnderGateAsync;
    private readonly Func<bool, VcsWorkspaceLease?, long, InFlightDispatchLease?, Task> _releaseWorkspaceOnAbortAsync;
    private readonly ConcurrentDictionary<long, byte> _resumingUserPausedTaskIds = new();

    public TaskResumeAndSteeringService(
        TaskBoardService boardService,
        IVcsWorkspaceProvider vcsProvider,
        HarnessAdapterRegistry adapterRegistry,
        AdapterPromptProfileResolver promptProfileResolver,
        ILogger logger,
        Func<WorkflowCoordinator?> getWorkflowCoordinator,
        Func<string, bool> isAdapterAvailable,
        Action syncIsolationStateToRuntime,
        Func<long, bool> isDispatchInFlight,
        Func<long, InFlightDispatchLease> acquireInFlightDispatch,
        Func<TaskItem, int, IHarnessAdapter, (bool IsPlanOnlyLeaf, bool LaunchReadOnly, Enum_ReadOnlyModeKind ReadOnlyModeKind)> resolvePlanOnlyLaunchPolicy,
        Func<TaskItem, IHarnessAdapter, string?> resolveEffectiveLaunchModel,
        Func<Func<TimeSpan, CancellationToken, Task>> getDispatchRetryDelayAsync,
        Func<TaskItem, CancellationToken, Task<StepWorkspaceEnsureResult>> ensureIsolatedWorkspaceUnderGateAsync,
        Func<bool, VcsWorkspaceLease?, long, InFlightDispatchLease?, Task> releaseWorkspaceOnAbortAsync,
        TaskGovernanceService? governanceService = null,
        TaskSteeringService? steeringService = null,
        TagService? tagService = null)
    {
        _boardService = boardService ?? throw new ArgumentNullException(nameof(boardService));
        _vcsProvider = vcsProvider ?? throw new ArgumentNullException(nameof(vcsProvider));
        _adapterRegistry = adapterRegistry ?? throw new ArgumentNullException(nameof(adapterRegistry));
        _promptProfileResolver = promptProfileResolver ?? throw new ArgumentNullException(nameof(promptProfileResolver));
        _logger = logger ?? throw new ArgumentNullException(nameof(logger));
        _getWorkflowCoordinator = getWorkflowCoordinator ?? throw new ArgumentNullException(nameof(getWorkflowCoordinator));
        _isAdapterAvailable = isAdapterAvailable ?? throw new ArgumentNullException(nameof(isAdapterAvailable));
        _syncIsolationStateToRuntime = syncIsolationStateToRuntime ?? throw new ArgumentNullException(nameof(syncIsolationStateToRuntime));
        _isDispatchInFlight = isDispatchInFlight ?? throw new ArgumentNullException(nameof(isDispatchInFlight));
        _acquireInFlightDispatch = acquireInFlightDispatch ?? throw new ArgumentNullException(nameof(acquireInFlightDispatch));
        _resolvePlanOnlyLaunchPolicy = resolvePlanOnlyLaunchPolicy ?? throw new ArgumentNullException(nameof(resolvePlanOnlyLaunchPolicy));
        _resolveEffectiveLaunchModel = resolveEffectiveLaunchModel ?? throw new ArgumentNullException(nameof(resolveEffectiveLaunchModel));
        _getDispatchRetryDelayAsync = getDispatchRetryDelayAsync ?? throw new ArgumentNullException(nameof(getDispatchRetryDelayAsync));
        _ensureIsolatedWorkspaceUnderGateAsync = ensureIsolatedWorkspaceUnderGateAsync ?? throw new ArgumentNullException(nameof(ensureIsolatedWorkspaceUnderGateAsync));
        _releaseWorkspaceOnAbortAsync = releaseWorkspaceOnAbortAsync ?? throw new ArgumentNullException(nameof(releaseWorkspaceOnAbortAsync));
        _governanceService = governanceService;
        _steeringService = steeringService;
        _tagService = tagService;
    }

    public TaskResumeAndSteeringService(
        TaskBoardService boardService,
        IVcsWorkspaceProvider vcsProvider,
        HarnessAdapterRegistry adapterRegistry,
        AdapterPromptProfileResolver promptProfileResolver,
        ILogger logger,
        Func<WorkflowCoordinator?> getWorkflowCoordinator,
        Func<string, bool> isAdapterAvailable,
        Action syncIsolationStateToRuntime,
        Func<long, bool> isDispatchInFlight,
        Action<long> enterInFlightDispatch,
        Action<long> exitInFlightDispatch,
        Func<TaskItem, int, IHarnessAdapter, (bool IsPlanOnlyLeaf, bool LaunchReadOnly, Enum_ReadOnlyModeKind ReadOnlyModeKind)> resolvePlanOnlyLaunchPolicy,
        Func<TaskItem, IHarnessAdapter, string?> resolveEffectiveLaunchModel,
        Func<Func<TimeSpan, CancellationToken, Task>> getDispatchRetryDelayAsync,
        TaskGovernanceService? governanceService = null,
        TaskSteeringService? steeringService = null,
        TagService? tagService = null)
        : this(
            boardService,
            vcsProvider,
            adapterRegistry,
            promptProfileResolver,
            logger,
            getWorkflowCoordinator,
            isAdapterAvailable,
            syncIsolationStateToRuntime,
            isDispatchInFlight,
            taskId =>
            {
                enterInFlightDispatch(taskId);
                return new InFlightDispatchLease(CancellationToken.None, () => exitInFlightDispatch(taskId));
            },
            resolvePlanOnlyLaunchPolicy,
            resolveEffectiveLaunchModel,
            getDispatchRetryDelayAsync,
            async (task, ct) =>
            {
                if (!string.IsNullOrWhiteSpace(task.WorktreePath)
                    && await vcsProvider.HasActiveWorkspaceAsync(task, ct).ConfigureAwait(false))
                {
                    return new StepWorkspaceEnsureResult(
                        new VcsWorkspaceLease
                        {
                            WorkspacePath = task.WorktreePath,
                            BranchName = task.BranchName,
                            BaselineId = task.BaselineCommitHash ?? string.Empty,
                            IsInPlace = vcsProvider.Capabilities.UsesInPlaceWorkspace
                        },
                        NewlyAcquired: false);
                }

                VcsWorkspaceLease lease = await vcsProvider.IsolateAsync(task, ct).ConfigureAwait(false);
                syncIsolationStateToRuntime();
                if (!boardService.TryBindWorktreeLocationIfActive(task.Id, lease.BranchName, lease.WorkspacePath, lease.BaselineId, out _))
                {
                    try
                    {
                        await vcsProvider.ReleaseIsolationAsync(
                            new TaskItem
                            {
                                Id = task.Id,
                                BranchName = lease.BranchName,
                                WorktreePath = lease.WorkspacePath,
                                BaselineCommitHash = lease.BaselineId,
                                Status = Enum_TaskStatus.Cancelled
                            },
                            deleteBranch: false,
                            CancellationToken.None).ConfigureAwait(false);
                    }
                    catch
                    {
                        // 忽略回滚失败。
                    }

                    return new StepWorkspaceEnsureResult(null, NewlyAcquired: false, TaskNoLongerActive: true);
                }

                return new StepWorkspaceEnsureResult(lease, NewlyAcquired: true);
            },
            async (newlyAcquired, lease, taskId, _) =>
            {
                if (!newlyAcquired || lease is null)
                {
                    return;
                }

                TaskItem? currentTask = boardService.GetTaskDetail(taskId)?.Task;
                if (currentTask is not null
                    && !string.Equals(currentTask.WorktreePath, lease.WorkspacePath, StringComparison.OrdinalIgnoreCase))
                {
                    return;
                }

                if (currentTask is not null
                    && !string.IsNullOrWhiteSpace(currentTask.SessionId)
                    && (currentTask.Status is Enum_TaskStatus.Running or Enum_TaskStatus.Planning or Enum_TaskStatus.MergeQueued
                        || (currentTask.Status == Enum_TaskStatus.Waiting && currentTask.WaitKind != Enum_WaitKind.UserPaused)))
                {
                    return;
                }

                try
                {
                    await vcsProvider.ReleaseIsolationAsync(
                        new TaskItem
                        {
                            Id = taskId,
                            BranchName = lease.BranchName,
                            WorktreePath = lease.WorkspacePath,
                            BaselineCommitHash = lease.BaselineId,
                            Status = Enum_TaskStatus.Cancelled
                        },
                        deleteBranch: vcsProvider.Capabilities.SupportsLocalCommit,
                        CancellationToken.None).ConfigureAwait(false);
                    boardService.ClearWorktreeLocation(taskId);
                }
                catch
                {
                    // 忽略回滚失败。
                }
            },
            governanceService,
            steeringService,
            tagService)
    {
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

        _syncIsolationStateToRuntime();

        IReadOnlyList<TaskItem> activeTasks = _boardService.ListTasks(new TaskFilterQuery { IncludeArchived = false });
        int activeSlots = activeTasks.Count(TaskStateMachine.OccupiesExecutionSlot);
        if (activeSlots >= _boardService.Runtime.EffectiveMaxConcurrency)
        {
            deferReason = $"当前并发槽位已满（{activeSlots}/{_boardService.Runtime.EffectiveMaxConcurrency}），待空槽释放后自动按优先级恢复。";
            return false;
        }

        if (_vcsProvider.Capabilities.UsesInPlaceWorkspace &&
            _boardService.RequiresInPlaceWorkspace(task) &&
            _boardService.HasActiveInPlaceContention(task.Id, out long holderTaskId, out bool blockedByReadLease))
        {
            deferReason = blockedByReadLease
                ? "InPlaceBackup 主工作区正被活跃只读委派租约占用，待只读委派结束后自动恢复。"
                : $"InPlaceBackup 主工作区正被工单 #{holderTaskId} 占用，待释放后自动恢复。";
            return false;
        }

        WorkflowCoordinator? workflowCoordinator = _getWorkflowCoordinator();
        if (task.ExecutionMode == Enum_ExecutionMode.Workflow && workflowCoordinator is not null)
        {
            if (!workflowCoordinator.IsNextStepResourceLockAvailable(task, out string? lockReason))
            {
                deferReason = lockReason ?? "工作流下一步所需的宿主资源锁正被占用，暂缓自动恢复。";
                return false;
            }

            IReadOnlyList<string> requiredAdapters = workflowCoordinator.ResolveNextStepAdapters(task, out bool requiresAdapter);
            if (requiresAdapter)
            {
                if (requiredAdapters.Count == 0)
                {
                    if (!_isAdapterAvailable(task.AdapterName))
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
                        if (!_isAdapterAvailable(effectiveAdapter))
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
            if (!_isAdapterAvailable(adapterName))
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

            if (_isDispatchInFlight(candidate.Id) || _resumingUserPausedTaskIds.ContainsKey(candidate.Id))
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

        TaskGovernanceService.EnsureTaskScopeConfigNotCorrupted(initialDetail.Task, "续跑休眠工单");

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

        using InFlightDispatchLease dispatchLease = _acquireInFlightDispatch(taskId);
        CancellationToken dispatchToken = dispatchLease.Token;
        using CancellationTokenSource linkedResumeCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken, dispatchToken);
        CancellationToken effectiveCt = linkedResumeCts.Token;
        bool restoredState = false;
        bool newlyAcquiredWorkspace = false;
        VcsWorkspaceLease? acquiredLease = null;
        try
        {
            TaskItem restored = _boardService.RestoreUserPausedTaskForResume(taskId, effectiveReason);
            restoredState = true;

            string checkpointSummary = await BuildVcsNeutralResumeCheckpointAsync(
                restored,
                effectiveReason,
                effectiveCt).ConfigureAwait(false);

            if (restored.ExecutionMode == Enum_ExecutionMode.Workflow)
            {
                WorkflowCoordinator? workflowCoordinator = _getWorkflowCoordinator();
                if (workflowCoordinator is null)
                {
                    throw new InvalidOperationException($"工单 #{taskId} 为 Workflow 模式，但当前上下文尚未装配 WorkflowCoordinator。");
                }

                (bool wfResumed, bool wfInPlace, string? wfSessionId, string? wfNote) = await workflowCoordinator
                    .ResumeUserPausedWorkflowTaskAsync(restored, effectiveReason, checkpointSummary, effectiveCt)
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

                string inPlacePrompt = BuildInPlaceResumePrompt(restored, effectiveReason);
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
                        .SendPromptToSessionAsync(restored.SessionId, inPlacePrompt, effectiveCt)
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

            if (restored.ExecutionMode == Enum_ExecutionMode.AutoImplement)
            {
                StepWorkspaceEnsureResult ensureResult = await _ensureIsolatedWorkspaceUnderGateAsync(restored, effectiveCt)
                    .ConfigureAwait(false);
                if (ensureResult.TaskNoLongerActive)
                {
                    return new TaskResumeAttemptResult(
                        Resumed: false,
                        InPlace: false,
                        SessionId: restored.SessionId,
                        AdapterName: adapter.Name,
                        Mode: "aborted",
                        Note: "工单在恢复准备工作区期间已进入终态或重新休眠，已放弃续跑",
                        Error: null,
                        TaskId: taskId);
                }

                if (ensureResult.BlockedByInPlaceHolder)
                {
                    string contentionReason = ensureResult.BlockedByInPlaceReadLease
                        ? "InPlaceBackup 主工作区正被活跃只读委派租约占用，暂无法恢复。"
                        : $"InPlaceBackup 主工作区正被工单 #{ensureResult.InPlaceHolderTaskId} 占用，暂无法恢复。";
                    throw new InvalidOperationException(contentionReason);
                }

                acquiredLease = ensureResult.Lease;
                newlyAcquiredWorkspace = ensureResult.NewlyAcquired;
                if (ensureResult.Lease is not null)
                {
                    branchName = ensureResult.Lease.BranchName;
                    worktreePath = ensureResult.Lease.WorkspacePath;
                }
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
                _resolvePlanOnlyLaunchPolicy(restored, latestDetail.Subtasks.Count, adapter);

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
                ModelOverride = _resolveEffectiveLaunchModel(latestDetail.Task, adapter),
                ReadOnlyModeKind = readOnlyModeKind,
                PromptTempDirectory = latestDetail.StorageDirPath,
                RepositoryId = _boardService.Config.RepositoryId,
                ToolProfile = TaskExecutionCoordinator.ResolveLaunchToolProfile(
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
                delayAsync: _getDispatchRetryDelayAsync(),
                cancellationToken: effectiveCt).ConfigureAwait(false);

            if (effectiveCt.IsCancellationRequested)
            {
                _logger.LogWarning(
                    "工单 #{TaskId} 休眠恢复拉起会话 {SessionId}（{Adapter}）返回前当前派发已取消（慢适配器忽略取消），立即取消孤儿会话而不覆盖写回。",
                    restored.Id,
                    launchResult.SessionId,
                    adapter.Name);
                try
                {
                    if (adapter.IsAvailable)
                    {
                        await adapter.CancelSessionAsync(launchResult.SessionId, CancellationToken.None).ConfigureAwait(false);
                    }
                }
                catch (Exception cancelEx)
                {
                    _logger.LogWarning(cancelEx, "取消休眠恢复孤儿会话 {SessionId} 失败", launchResult.SessionId);
                }

                await _releaseWorkspaceOnAbortAsync(newlyAcquiredWorkspace, acquiredLease, restored.Id, dispatchLease).ConfigureAwait(false);
                return new TaskResumeAttemptResult(
                    Resumed: false,
                    InPlace: false,
                    SessionId: restored.SessionId,
                    AdapterName: adapter.Name,
                    Mode: "aborted",
                    Note: "工单在恢复拉起会话期间当前派发已取消，已取消孤儿会话",
                    Error: null,
                    TaskId: taskId);
            }

            if (!_boardService.TryBindExecutionContextIfActive(
                restored.Id,
                launchResult.SessionId,
                launchResult.SessionTitle,
                branchName,
                worktreePath,
                out _,
                sessionLaunchedReadOnly: launchReadOnly))
            {
                _logger.LogWarning(
                    "工单 #{TaskId} 休眠恢复拉起会话 {SessionId}（{Adapter}）期间已退出活跃态，立即取消孤儿会话并回滚新建隔离区。",
                    restored.Id,
                    launchResult.SessionId,
                    adapter.Name);
                try
                {
                    if (adapter.IsAvailable)
                    {
                        await adapter.CancelSessionAsync(launchResult.SessionId, CancellationToken.None).ConfigureAwait(false);
                    }
                }
                catch (Exception cancelEx)
                {
                    _logger.LogWarning(cancelEx, "取消休眠恢复孤儿会话 {SessionId} 失败", launchResult.SessionId);
                }

                await _releaseWorkspaceOnAbortAsync(newlyAcquiredWorkspace, acquiredLease, restored.Id, dispatchLease).ConfigureAwait(false);
                return new TaskResumeAttemptResult(
                    Resumed: false,
                    InPlace: false,
                    SessionId: restored.SessionId,
                    AdapterName: adapter.Name,
                    Mode: "aborted",
                    Note: "工单在恢复拉起会话期间已进入终态或重新休眠，已取消孤儿会话",
                    Error: null,
                    TaskId: taskId);
            }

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
        catch (OperationCanceledException)
        {
            await _releaseWorkspaceOnAbortAsync(newlyAcquiredWorkspace, acquiredLease, taskId, dispatchLease).ConfigureAwait(false);
            if (restoredState)
            {
                try
                {
                    TaskItem? current = _boardService.GetTaskDetail(taskId)?.Task;
                    bool shouldSkipRollbackForNewDispatch = dispatchToken.IsCancellationRequested
                        && current is not null
                        && (current.Status == Enum_TaskStatus.Queued
                            || !string.IsNullOrWhiteSpace(current.SessionId));
                    if (current is not null
                        && !shouldSkipRollbackForNewDispatch
                        && !TaskStateMachine.IsTerminal(current.Status)
                        && current.Status != Enum_TaskStatus.Queued
                        && !(current.Status == Enum_TaskStatus.Waiting && current.WaitKind == Enum_WaitKind.UserPaused))
                    {
                        _boardService.MarkTaskUserPaused(
                            taskId,
                            "休眠恢复过程被取消，已回退保持休眠态等待后续恢复。",
                            suspendedBy: "hibernate_resume_cancelled");
                    }
                }
                catch
                {
                    // 回退失败不掩盖原始取消异常。
                }
            }

            throw;
        }
        catch (Exception ex)
        {
            await _releaseWorkspaceOnAbortAsync(newlyAcquiredWorkspace, acquiredLease, taskId, dispatchLease).ConfigureAwait(false);
            if (restoredState)
            {
                try
                {
                    TaskItem? current = _boardService.GetTaskDetail(taskId)?.Task;
                    if (current is not null
                        && !TaskStateMachine.IsTerminal(current.Status)
                        && current.Status != Enum_TaskStatus.Queued
                        && !(current.Status == Enum_TaskStatus.Waiting && current.WaitKind == Enum_WaitKind.UserPaused))
                    {
                        _boardService.MarkTaskUserPaused(
                            taskId,
                            $"休眠恢复失败，已回退保持休眠态等待重试：{ex.Message}",
                            suspendedBy: "hibernate_resume_rollback");
                    }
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
        CancellationToken cancellationToken,
        bool? isReadOnly = null)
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

        bool readOnlyTask = isReadOnly ?? (task.ExecutionMode == Enum_ExecutionMode.PlanOnly || task.SessionLaunchedReadOnly);
        lines.Add(readOnlyTask
            ? "- 续跑要求：当前只读工单正从休眠挂起中恢复，请基于保留工作区继续完成只读审查/分析并按原指令提交结论，切勿修改代码。"
            : "- 续跑要求：当前工单正从休眠挂起中恢复，请先核对保留工作区内的既有改动与测试进度，切勿重复覆盖或重置已完成工作，直接从断点继续完成并交付。");
        return string.Join("\n", lines);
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

    /// <summary>
    /// 构造原地续跑（InPlace）极简恢复消息：原会话已握有完整工作区/分支/历史上下文，
    /// 去掉重复原因与全量文件清单（控制在 ~350 B 以内），并严格区分只读与可写续跑指令。
    /// </summary>
    public static string BuildInPlaceResumePrompt(TaskItem task, string reason, bool? isReadOnly = null)
    {
        ArgumentNullException.ThrowIfNull(task);
        string effectiveReason = string.IsNullOrWhiteSpace(reason) ? "休眠恢复继续执行" : reason.Trim();
        bool readOnly = isReadOnly ?? (task.ExecutionMode == Enum_ExecutionMode.PlanOnly || task.SessionLaunchedReadOnly);
        return readOnly
            ? $"[休眠恢复] 工单 #{task.Id}（{effectiveReason}）。请继续完成只读审查并按原指令提交评审结论，切勿修改代码。"
            : $"[休眠恢复] 工单 #{task.Id}（{effectiveReason}）。请从断点继续完成剩余修改、验证并推进交付。";
    }

    /// <summary>
    /// 构造工作流步骤原地续跑（InPlace）极简恢复消息：严格区分只读步骤（review/audit 等）与可写步骤。
    /// </summary>
    public static string BuildWorkflowInPlaceResumePrompt(string stepId, string reason, bool isReadOnly)
    {
        string effectiveReason = string.IsNullOrWhiteSpace(reason) ? "休眠恢复继续执行" : reason.Trim();
        string effectiveStep = string.IsNullOrWhiteSpace(stepId) ? "当前步骤" : stepId.Trim();
        return isReadOnly
            ? $"[休眠恢复] {effectiveReason}。请继续完成只读步骤 `{effectiveStep}` 的审查并按原指令提交评审结论，切勿修改代码。"
            : $"[休眠恢复] {effectiveReason}。请从断点继续完成步骤 `{effectiveStep}` 的剩余修改、验证并推进。";
    }
}
