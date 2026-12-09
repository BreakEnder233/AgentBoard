using System.Collections.Concurrent;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;

namespace AgentBoard.Server.Services;

public sealed class TaskExecutionCoordinator
{
    private readonly TaskBoardService _boardService;
    private readonly IGitWorkspaceManager _gitManager;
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
    private readonly Lock _inFlightDrainLock = new();
    private TaskCompletionSource<bool>? _inFlightDrainTcs;

    private sealed record CachedLiveSessionStatus(AdapterSessionStatus? Status, DateTimeOffset FetchedAtUtc);
    private readonly ConcurrentDictionary<string, CachedLiveSessionStatus> _liveStatusCache = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, Task<AdapterSessionStatus?>> _inFlightLiveStatusChecks = new(StringComparer.Ordinal);
    private static readonly TimeSpan LiveStatusCacheTtl = TimeSpan.FromSeconds(10);
    private static readonly TimeSpan FastLiveStatusTimeout = TimeSpan.FromMilliseconds(350);

    public TaskExecutionCoordinator(
        TaskBoardService boardService,
        IGitWorkspaceManager gitManager,
        HarnessAdapterRegistry adapterRegistry,
        SessionWakeHub wakeHub,
        ILogger<TaskExecutionCoordinator> logger,
        TagService? tagService = null,
        CollaborationWaitHub? collaborationWaitHub = null,
        MergeWaitHub? mergeWaitHub = null,
        TaskMessageService? messageService = null,
        IMergeProgressObserver? mergeProgressObserver = null,
        AdapterPromptProfileResolver? promptProfileResolver = null)
    {
        _boardService = boardService;
        _gitManager = gitManager;
        _adapterRegistry = adapterRegistry;
        _wakeHub = wakeHub;
        _logger = logger;
        _tagService = tagService;
        _collaborationWaitHub = collaborationWaitHub;
        _mergeWaitHub = mergeWaitHub;
        _messageService = messageService;
        _mergeProgressObserver = mergeProgressObserver;
        _promptProfileResolver = promptProfileResolver ?? new AdapterPromptProfileResolver(adapterRegistry, boardService);
        _archiveService = new TaskSessionArchiveService(boardService, adapterRegistry, logger, gitManager);
        _mergeRetryCoordinator = new MergeRetryCoordinator(boardService, adapterRegistry, mergeWaitHub, messageService, logger);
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
        if (task.DispatchMode == Enum_SessionDispatchMode.WakeBoundSession)
        {
            return _wakeHub.HasActiveWaiter(task.Id);
        }

        return IsAdapterAvailable(task.AdapterName);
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
        EnterInFlightDispatch(task.Id);

        try
        {
            if (task.ExecutionMode == Enum_ExecutionMode.AutoImplement)
            {
                int worktreeTimeoutSeconds = Math.Max(1, _boardService.Config.DispatchWorktreeTimeoutSeconds);
                using CancellationTokenSource worktreeCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
                worktreeCts.CancelAfter(TimeSpan.FromSeconds(worktreeTimeoutSeconds));
                try
                {
                    WorktreeLease lease = await _gitManager.CreateTaskWorktreeAsync(task.Id, worktreeCts.Token).ConfigureAwait(false);
                    branchName = lease.BranchName;
                    worktreePath = lease.WorktreePath;
                    _boardService.BindWorktreeLocation(task.Id, branchName, worktreePath);
                }
                catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
                {
                    throw new TimeoutException($"创建专属 Worktree 超时（超过 {worktreeTimeoutSeconds} 秒）。");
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
                _boardService.Config.RepositoryRoot);
            string prompt = TaskPromptBuilder.BuildInitialPrompt(
                detail,
                _boardService.Config,
                worktreePath,
                branchName,
                tagHints,
                promptProfile,
                hydratedContext);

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

            List<string> tags =
            [
                AdapterConsts.TAG_AGENT_BOARD,
                $"task-{task.Id}",
                task.ExecutionMode == Enum_ExecutionMode.PlanOnly ? AdapterConsts.TAG_PLAN_ONLY : AdapterConsts.TAG_AUTO_IMPL
            ];

            int launchTimeoutSeconds = Math.Max(1, _boardService.Config.DispatchLaunchTimeoutSeconds);
            using CancellationTokenSource launchCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
            launchCts.CancelAfter(TimeSpan.FromSeconds(launchTimeoutSeconds));
            AdapterLaunchResult launchResult;
            try
            {
                launchResult = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
                {
                    Task = task,
                    SessionTitle = sessionTitle,
                    Prompt = prompt,
                    ExecutionMode = task.ExecutionMode,
                    RepositoryRoot = _boardService.Config.RepositoryRoot,
                    WorktreePath = worktreePath,
                    Tags = tags
                }, launchCts.Token).ConfigureAwait(false);
            }
            catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
            {
                throw new TimeoutException($"调用 {adapter.Name} 拉起会话超时（超过 {launchTimeoutSeconds} 秒）。");
            }

            _boardService.BindExecutionContext(task.Id, launchResult.SessionId, launchResult.SessionTitle, branchName, worktreePath);
            _logger.LogInformation("工单 #{TaskId} 已派发至 {Adapter}，会话 {SessionId}", task.Id, adapter.Name, launchResult.SessionId);
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            _logger.LogWarning("工单 #{TaskId} 在派发过程中因服务停机被中断，正在退回排队", task.Id);
            _boardService.ReturnClaimedTaskToQueued(task.Id, "服务停机导致派发中断，已退回排队等待重启后继续。");
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "派发工单 #{TaskId} 失败", task.Id);
            _boardService.MarkBlockedOrFailed(task.Id, $"派发任务失败：{ex.Message}", isBlockedReport: false);
        }
        finally
        {
            ExitInFlightDispatch(task.Id);
        }
    }

    private void EnterInFlightDispatch(long taskId)
    {
        lock (_inFlightDrainLock)
        {
            _inFlightDispatches[taskId] = DateTimeOffset.UtcNow;
        }
    }

    private void ExitInFlightDispatch(long taskId)
    {
        lock (_inFlightDrainLock)
        {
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

        string? baselineHash = await _gitManager.GetBaseBranchHeadHashAsync(fetchRemote: true, cancellationToken).ConfigureAwait(false);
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
        // 先校验 Walkthrough（如提供内容则先写入），避免未填 Walkthrough 时多余执行 git 查询。
        string? validatedWalkthrough = _boardService.PrepareAndValidateWalkthroughForClosure(
            taskId,
            walkthroughDocPath,
            walkthroughContent);

        string? resolvedHash = string.IsNullOrWhiteSpace(commitHash)
            ? await _gitManager.GetBaseBranchHeadHashAsync(fetchRemote: false, cancellationToken).ConfigureAwait(false)
            : commitHash.Trim();

        TaskItem updated = _boardService.MarkCompletedManually(
            taskId,
            resolvedHash,
            completionSummary,
            autoDetected,
            validatedWalkthrough);
        string hashText = string.IsNullOrWhiteSpace(resolvedHash) ? "-" : resolvedHash[..Math.Min(12, resolvedHash.Length)];
        _mergeWaitHub?.NotifyMerged(
            taskId,
            resolvedHash,
            _boardService.Config.BaseBranch,
            $"工单 #{taskId} 已标记完成（提交：{hashText}）。");
        return updated;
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

        string cacheKey = BuildLiveStatusCacheKey(task.AdapterName, task.SessionId);
        try
        {
            IHarnessAdapter adapter = _adapterRegistry.Resolve(task.AdapterName);
            if (!adapter.IsAvailable)
            {
                return null;
            }

            AdapterSessionStatus? status = await adapter.GetSessionStatusAsync(task.SessionId, cancellationToken).ConfigureAwait(false);
            _liveStatusCache[cacheKey] = new CachedLiveSessionStatus(status, DateTimeOffset.UtcNow);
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

        string cacheKey = BuildLiveStatusCacheKey(task.AdapterName, task.SessionId!);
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
            IHarnessAdapter adapter = _adapterRegistry.Resolve(task.AdapterName);
            if (!adapter.IsAvailable || string.IsNullOrWhiteSpace(task.SessionId))
            {
                return null;
            }

            AdapterSessionStatus? status = await adapter.GetSessionStatusAsync(task.SessionId, cts.Token).ConfigureAwait(false);
            _liveStatusCache[cacheKey] = new CachedLiveSessionStatus(status, DateTimeOffset.UtcNow);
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

    public async Task<AdapterSubagentActivity?> TryGetSubagentActivityAsync(TaskItem task, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(task.SessionId))
        {
            return null;
        }

        try
        {
            IHarnessAdapter adapter = _adapterRegistry.Resolve(task.AdapterName);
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

    public async Task<TaskItem> StartImplementationAsync(long taskId, bool launchNewSession, CancellationToken cancellationToken)
    {
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        WorktreeLease lease = await _gitManager.CreateTaskWorktreeAsync(taskId, cancellationToken).ConfigureAwait(false);
        TaskItem updated = _boardService.MarkImplementationStarted(taskId, lease.BranchName, lease.WorktreePath);

        if (launchNewSession)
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
                Subtasks = latestDetail.Subtasks,
                SubtaskProgress = latestDetail.SubtaskProgress,
                Tags = latestDetail.Tags,
                Prerequisites = latestDetail.Prerequisites,
                Dependents = latestDetail.Dependents,
                Events = latestDetail.Events,
                Messages = latestDetail.Messages,
                Attachments = latestDetail.Attachments,
                StorageDirPath = latestDetail.StorageDirPath,
                WorkspaceFiles = latestDetail.WorkspaceFiles
            };

            string basePrompt = TaskPromptBuilder.BuildInitialPrompt(
                autoDetail,
                _boardService.Config,
                lease.WorktreePath,
                lease.BranchName,
                _tagService?.CollectPromptHints(updated.TagIds),
                adapter.Capabilities.PromptProfile);
            string fullPrompt = string.IsNullOrWhiteSpace(updated.PlanSummary)
                ? basePrompt
                : $"{basePrompt}\n\n## 已批准方案摘要\n{updated.PlanSummary}\n{(string.IsNullOrWhiteSpace(updated.PlanDocPath) ? string.Empty : $"方案文件：`{updated.PlanDocPath}`")}";

            string sessionTitle = $"[#{updated.Id}][Dev] {updated.Title}";
            AdapterLaunchResult launch = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
            {
                Task = updated,
                SessionTitle = sessionTitle,
                Prompt = fullPrompt,
                ExecutionMode = Enum_ExecutionMode.AutoImplement,
                RepositoryRoot = _boardService.Config.RepositoryRoot,
                WorktreePath = lease.WorktreePath,
                Tags = [AdapterConsts.TAG_AGENT_BOARD, $"task-{updated.Id}", AdapterConsts.TAG_AUTO_IMPL]
            }, cancellationToken).ConfigureAwait(false);

            updated = _boardService.BindExecutionContext(updated.Id, launch.SessionId, launch.SessionTitle, lease.BranchName, lease.WorktreePath);
        }

        return updated;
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
            _wakeHub.NotifyCancelled(item.Id, reason ?? "工单已撤销");
            _collaborationWaitHub?.ForceWake(item.Id, reason ?? "工单已撤销");
            _mergeWaitHub?.NotifyCancelled(item.Id, reason ?? "工单已撤销");

            if (!string.IsNullOrWhiteSpace(item.SessionId) && item.DispatchMode != Enum_SessionDispatchMode.WakeBoundSession)
            {
                try
                {
                    IHarnessAdapter adapter = _adapterRegistry.Resolve(item.AdapterName);
                    await adapter.CancelSessionAsync(item.SessionId, cancellationToken).ConfigureAwait(false);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "中止工单 #{TaskId} 的会话 {SessionId} 时发生异常", item.Id, item.SessionId);
                }
            }

            if (cleanupWorktree && !string.IsNullOrWhiteSpace(item.WorktreePath))
            {
                try
                {
                    await _gitManager.RemoveTaskWorktreeAsync(item.Id, item.BranchName, item.WorktreePath, deleteBranch: false, cancellationToken).ConfigureAwait(false);
                    _boardService.ClearWorktreeLocation(item.Id);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "清理工单 #{TaskId} 的 Worktree 时发生异常", item.Id);
                }
            }
        }

        return cancelledTasks;
    }

    public async Task ProcessMergeAsync(TaskItem task, CancellationToken cancellationToken)
    {
        _logger.LogInformation("开始处理工单 #{TaskId} 的串行合并与验证", task.Id);
        _mergeProgressObserver?.BeginMerge(task.Id, task.Title);
        try
        {
            IReadOnlySet<string>? preMergeChangedPaths = null;
            try
            {
                preMergeChangedPaths = await _gitManager.GetTaskChangedPathsAsync(task, cancellationToken).ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "工单 #{TaskId} 合并前采集改动文件列表失败（不影响合入）", task.Id);
            }

            MergeExecutionResult result = await _gitManager.RebaseVerifyAndMergeAsync(task, cancellationToken).ConfigureAwait(false);

            if (result.Succeeded && !string.IsNullOrWhiteSpace(result.MergedCommitHash))
            {
                _mergeProgressObserver?.ReportStage(task.Id, Enum_MergeStage.CleaningWorktree, "归还或清理任务工作树与分支");
                bool worktreeCleaned = true;
                string? cleanupWarning = null;
                try
                {
                    await _gitManager.RemoveTaskWorktreeAsync(task.Id, task.BranchName, task.WorktreePath, deleteBranch: true, cancellationToken).ConfigureAwait(false);
                }
                catch (Exception ex)
                {
                    worktreeCleaned = false;
                    cleanupWarning = ex.Message;
                    _logger.LogWarning(ex, "工单 #{TaskId} 合入成功，但清理 Worktree 时出现警告", task.Id);
                }

                _boardService.MarkMergeSucceeded(
                    task.Id,
                    result.MergedCommitHash,
                    result.OutputLog,
                    clearWorktreeLocation: worktreeCleaned,
                    changedFiles: preMergeChangedPaths);

                if (result.PushedToRemote && !result.LocalBaseBranchUpdated && !string.IsNullOrWhiteSpace(result.LocalBaseBranchSyncMessage))
                {
                    _boardService.AppendTaskNotice(task.Id, $"远端合入已完成，但本地主分支暂未快进：{result.LocalBaseBranchSyncMessage}");
                }

                if (!worktreeCleaned && !string.IsNullOrWhiteSpace(cleanupWarning))
                {
                    _boardService.AppendTaskNotice(task.Id, $"合入已完成，但清理 Worktree 失败，请稍后手动清理：{cleanupWarning}");
                }

                await NotifyOriginalSessionMergedAsync(task, result.MergedCommitHash, worktreeCleaned, cancellationToken).ConfigureAwait(false);
                _logger.LogInformation("工单 #{TaskId} 已成功合入主分支，Commit={Commit}", task.Id, result.MergedCommitHash);
                return;
            }

            string failureReason = result.FailureReason ?? "未知合并错误";
            MergeRetryOutcome retryOutcome = _boardService.MarkMergeRetryNeededWithOutcome(
                task.Id,
                failureReason,
                result.OutputLog,
                result.FailureKind,
                result.BaseHeadHash);
            TaskItem updated = retryOutcome.Task;

            if (updated.Status == Enum_TaskStatus.Running)
            {
                HarnessPromptProfile retryProfile = _promptProfileResolver.ResolveForAdapter(updated.AdapterName);
                string retryPrompt = TaskPromptBuilder.BuildMergeRetryPrompt(
                    updated,
                    failureReason,
                    result.OutputLog,
                    result.FailureKind,
                    retryProfile,
                    _boardService.Config);
                await _mergeRetryCoordinator.HandleRetryableFailureAsync(retryOutcome, failureReason, retryPrompt, cancellationToken).ConfigureAwait(false);
            }
            else if (updated.Status == Enum_TaskStatus.Failed)
            {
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
        CancellationToken cancellationToken)
    {
        string baseBranch = _boardService.Config.BaseBranch;
        string shortCommit = mergedCommitHash[..Math.Min(12, mergedCommitHash.Length)];
        string cleanupSuffix = worktreeCleaned ? "分支与 Worktree 已自动清理" : "Worktree 清理出现警告，请留意事件日志";
        string mergedMessage = $"工单 #{task.Id} 已正式合入 {baseBranch}（提交：{shortCommit}），{cleanupSuffix}，任务已完成。";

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

        if (allSessionIds.Count > 0)
        {
            try
            {
                IHarnessAdapter adapter = _adapterRegistry.Resolve(task.AdapterName);
                if (adapter.IsAvailable)
                {
                    foreach (string sid in allSessionIds)
                    {
                        bool isCurrentSession = string.Equals(sid, task.SessionId, StringComparison.OrdinalIgnoreCase);
                        bool ok = await adapter.MarkSessionMergedAsync(
                            sid,
                            task.Id,
                            isCurrentSession ? task.SessionTitle : null,
                            mergedCommitHash,
                            cancellationToken).ConfigureAwait(false);
                        updatedMetadata |= ok;
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "同步更新工单 #{TaskId} 关联会话合入状态失败", task.Id);
            }
        }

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
        string? walkthroughContent = null)
    {
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        // 入口优先校验 Walkthrough（若附带 walkthroughContent 则先行落盘），未填写时立即拦截。
        string? validatedWalkthrough = _boardService.PrepareAndValidateWalkthroughForClosure(
            taskId,
            walkthroughDocPath,
            walkthroughContent);

        _mergeWaitHub?.ClearPendingRetry(taskId);
        if (!detail.Task.AutoMerge)
        {
            string branchCommitHash = await _gitManager.VerifyBranchReadyForDeliveryAsync(detail.Task, cancellationToken).ConfigureAwait(false);
            IReadOnlySet<string>? branchChangedPaths = null;
            try
            {
                branchChangedPaths = await _gitManager.GetTaskChangedPathsAsync(detail.Task, cancellationToken).ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "工单 #{TaskId} 分支交付前采集改动文件列表失败（不影响交付）", taskId);
            }
            return _boardService.MarkDeliveredOnBranch(
                taskId,
                branchCommitHash,
                completionSummary,
                validatedWalkthrough,
                changedFiles: branchChangedPaths);
        }

        return _boardService.MarkSubmittedForMerge(taskId, completionSummary, validatedWalkthrough);
    }

    public Task<TaskCommitInspection> InspectTaskCommitsAsync(
        long taskId,
        int maxCommits,
        bool includeDiffStat,
        CancellationToken cancellationToken)
    {
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        return _gitManager.InspectTaskCommitsAsync(detail.Task, maxCommits, includeDiffStat, cancellationToken);
    }

    public Task<IReadOnlyList<OrphanWorktreeInfo>> ListOrphanWorktreesAsync(CancellationToken cancellationToken)
    {
        Dictionary<long, TaskItem> taskById = _boardService.ListTasks().ToDictionary(t => t.Id);
        return _gitManager.ListOrphanWorktreesAsync(taskById, cancellationToken);
    }

    public async Task<int> CleanupOrphanWorktreesAsync(
        IReadOnlyList<string>? targetPaths,
        bool deleteBranches,
        CancellationToken cancellationToken)
    {
        IReadOnlyList<OrphanWorktreeInfo> orphans = await ListOrphanWorktreesAsync(cancellationToken).ConfigureAwait(false);
        IReadOnlyList<OrphanWorktreeInfo> selected = targetPaths is not null && targetPaths.Count > 0
            ? orphans.Where(o => targetPaths.Any(p => string.Equals(Path.GetFullPath(p), Path.GetFullPath(o.WorktreePath), StringComparison.OrdinalIgnoreCase))).ToList()
            : orphans;

        if (selected.Count == 0)
        {
            return 0;
        }

        return await _gitManager.CleanupOrphanWorktreesAsync(selected, deleteBranches, cancellationToken).ConfigureAwait(false);
    }

    public Task<FastForwardMainResult> ForceFastForwardLocalMainAsync(
        bool cleanUntracked,
        CancellationToken cancellationToken)
    {
        return _gitManager.ForceFastForwardLocalMainAsync(cleanUntracked, cancellationToken);
    }

    /// <summary>
    /// 手动认领指定排队工单并在后台立即拉起执行（忽略暂停派发开关）。
    /// </summary>
    public TaskItem ManualStartQueuedTask(long taskId)
    {
        TaskItem claimed = _boardService.ClaimSpecificQueuedTask(taskId, CanDispatchTask);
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
        });
        return claimed;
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
            Status = source.Status,
            AutoMerge = source.AutoMerge,
            RequireWalkthrough = source.RequireWalkthrough,
            WalkthroughDocPath = source.WalkthroughDocPath,
            PlanDocPath = source.PlanDocPath,
            AdapterName = source.AdapterName,
            Model = source.Model,
            VerifyPreset = source.VerifyPreset,
            DependencyIds = [.. source.DependencyIds],
            TagIds = [.. source.TagIds]
        };
    }
}
