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
    private readonly ILogger<TaskExecutionCoordinator> _logger;

    public TaskExecutionCoordinator(
        TaskBoardService boardService,
        IGitWorkspaceManager gitManager,
        HarnessAdapterRegistry adapterRegistry,
        SessionWakeHub wakeHub,
        ILogger<TaskExecutionCoordinator> logger,
        TagService? tagService = null,
        CollaborationWaitHub? collaborationWaitHub = null,
        MergeWaitHub? mergeWaitHub = null,
        TaskMessageService? messageService = null)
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

    public async Task DispatchClaimedTaskAsync(TaskItem task, CancellationToken cancellationToken)
    {
        string? branchName = task.BranchName;
        string? worktreePath = task.WorktreePath;

        try
        {
            if (task.ExecutionMode == Enum_ExecutionMode.AutoImplement)
            {
                WorktreeLease lease = await _gitManager.CreateTaskWorktreeAsync(task.Id, cancellationToken).ConfigureAwait(false);
                branchName = lease.BranchName;
                worktreePath = lease.WorktreePath;
            }

            TaskDetailSnapshot detail = _boardService.GetTaskDetail(task.Id)
                ?? throw new KeyNotFoundException($"找不到工单 #{task.Id}。");

            string sessionTitle = TaskPromptBuilder.BuildSessionTitle(task);
            IReadOnlyList<string>? tagHints = _tagService?.CollectPromptHints(task.TagIds);
            string prompt = TaskPromptBuilder.BuildInitialPrompt(detail, _boardService.Config, worktreePath, branchName, tagHints);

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

            AdapterLaunchResult launchResult = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
            {
                Task = task,
                SessionTitle = sessionTitle,
                Prompt = prompt,
                ExecutionMode = task.ExecutionMode,
                WorktreePath = worktreePath,
                Tags = tags
            }, cancellationToken).ConfigureAwait(false);

            _boardService.BindExecutionContext(task.Id, launchResult.SessionId, launchResult.SessionTitle, branchName, worktreePath);
            _logger.LogInformation("工单 #{TaskId} 已派发至 {Adapter}，会话 {SessionId}", task.Id, adapter.Name, launchResult.SessionId);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "派发工单 #{TaskId} 失败", task.Id);
            _boardService.MarkBlockedOrFailed(task.Id, $"派发任务失败：{ex.Message}", isBlockedReport: false);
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
        CancellationToken cancellationToken)
    {
        string? resolvedHash = string.IsNullOrWhiteSpace(commitHash)
            ? await _gitManager.GetBaseBranchHeadHashAsync(fetchRemote: true, cancellationToken).ConfigureAwait(false)
            : commitHash.Trim();

        TaskItem updated = _boardService.MarkCompletedManually(taskId, resolvedHash, completionSummary, autoDetected);
        string hashText = string.IsNullOrWhiteSpace(resolvedHash) ? "-" : resolvedHash[..Math.Min(12, resolvedHash.Length)];
        _mergeWaitHub?.NotifyMerged(
            taskId,
            resolvedHash,
            _boardService.Config.BaseBranch,
            $"工单 #{taskId} 已标记完成（提交：{hashText}）。");
        return updated;
    }

    public async Task<TaskArchiveResult> ArchiveTaskAsync(
        long taskId,
        bool archived,
        CancellationToken cancellationToken)
    {
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        bool sessionArchived = false;
        string? sessionId = detail.Task.SessionId;
        if (!string.IsNullOrWhiteSpace(sessionId))
        {
            try
            {
                IHarnessAdapter adapter = _adapterRegistry.Resolve(detail.Task.AdapterName);
                if (adapter.IsAvailable)
                {
                    sessionArchived = await adapter.ArchiveSessionAsync(sessionId, archived, cancellationToken).ConfigureAwait(false);
                }
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "同步{Action}工单 #{TaskId} 关联会话 {SessionId} 时发生异常", archived ? "归档" : "取消归档", taskId, sessionId);
            }
        }

        string actionText = archived ? "归档" : "取消归档";
        string note = sessionArchived
            ? $"工单已{actionText}，并已同步{actionText} {detail.Task.AdapterName} 会话（{sessionId}）。"
            : string.IsNullOrWhiteSpace(sessionId)
                ? $"工单已{actionText}（未关联外部会话）。"
                : $"工单已{actionText}（未能同步{actionText} {detail.Task.AdapterName} 会话，可能未连接或适配器不支持）。";

        TaskItem updated = _boardService.ArchiveTask(taskId, archived, note);
        return new TaskArchiveResult
        {
            Task = updated,
            SessionArchived = sessionArchived,
            Message = note
        };
    }

    public async Task<AdapterSessionStatus?> TryGetLiveSessionStatusAsync(TaskItem task, CancellationToken cancellationToken)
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

            return await adapter.GetSessionStatusAsync(task.SessionId, cancellationToken).ConfigureAwait(false);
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
                Prerequisites = latestDetail.Prerequisites,
                Dependents = latestDetail.Dependents,
                Events = latestDetail.Events
            };

            string basePrompt = TaskPromptBuilder.BuildInitialPrompt(
                autoDetail,
                _boardService.Config,
                lease.WorktreePath,
                lease.BranchName,
                _tagService?.CollectPromptHints(updated.TagIds));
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
        MergeExecutionResult result = await _gitManager.RebaseVerifyAndMergeAsync(task, cancellationToken).ConfigureAwait(false);

        if (result.Succeeded && !string.IsNullOrWhiteSpace(result.MergedCommitHash))
        {
            _boardService.MarkMergeSucceeded(task.Id, result.MergedCommitHash, result.OutputLog);
            if (result.PushedToRemote && !result.LocalBaseBranchUpdated && !string.IsNullOrWhiteSpace(result.LocalBaseBranchSyncMessage))
            {
                _boardService.AppendTaskNotice(task.Id, $"远端合入已完成，但本地主分支暂未快进：{result.LocalBaseBranchSyncMessage}");
            }

            bool worktreeCleaned = true;
            try
            {
                await _gitManager.RemoveTaskWorktreeAsync(task.Id, task.BranchName, task.WorktreePath, deleteBranch: true, cancellationToken).ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                worktreeCleaned = false;
                _logger.LogWarning(ex, "工单 #{TaskId} 合入成功，但清理 Worktree 时出现警告", task.Id);
                _boardService.AppendTaskNotice(task.Id, $"合入已完成，但清理 Worktree 失败，请稍后手动清理：{ex.Message}");
            }

            await NotifyOriginalSessionMergedAsync(task, result.MergedCommitHash, worktreeCleaned, cancellationToken).ConfigureAwait(false);
            _logger.LogInformation("工单 #{TaskId} 已成功合入主分支，Commit={Commit}", task.Id, result.MergedCommitHash);
            return;
        }

        string failureReason = result.FailureReason ?? "未知合并错误";
        TaskItem updated = _boardService.MarkMergeRetryNeeded(task.Id, failureReason, result.OutputLog);

        if (updated.Status == Enum_TaskStatus.Running)
        {
            string retryPrompt = TaskPromptBuilder.BuildMergeRetryPrompt(updated, failureReason, result.OutputLog);
            if (_mergeWaitHub?.NotifyMergeRetry(updated.Id, _boardService.Config.BaseBranch, failureReason, retryPrompt) == true)
            {
                _boardService.AppendTaskNotice(updated.Id, "合并验证失败，已直接唤醒正在等待合入结果的原会话进行修复。");
                _logger.LogInformation("工单 #{TaskId} 合并失败，已唤醒原会话直接修复", updated.Id);
                return;
            }

            try
            {
                IHarnessAdapter adapter = _adapterRegistry.Resolve(updated.AdapterName);
                if (adapter.IsAvailable)
                {
                    string retryTitle = $"[#{updated.Id}][Fix-{updated.RetryCount}] {updated.Title}";
                    AdapterLaunchResult launch = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
                    {
                        Task = updated,
                        SessionTitle = retryTitle,
                        Prompt = retryPrompt,
                        ExecutionMode = Enum_ExecutionMode.AutoImplement,
                        WorktreePath = updated.WorktreePath,
                        Tags = [AdapterConsts.TAG_AGENT_BOARD, $"task-{updated.Id}", "merge-fix"]
                    }, cancellationToken).ConfigureAwait(false);

                    _boardService.BindExecutionContext(updated.Id, launch.SessionId, launch.SessionTitle, updated.BranchName, updated.WorktreePath);
                }
                else
                {
                    _boardService.MarkBlockedOrFailed(updated.Id, $"合并失败且适配器 {adapter.Name} 当前不可用，无法自动拉起修复会话：{failureReason}", isBlockedReport: false);
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "为工单 #{TaskId} 拉起修复会话失败", updated.Id);
                _boardService.MarkBlockedOrFailed(updated.Id, $"合并失败且拉起修复会话出错：{ex.Message}", isBlockedReport: false);
            }
        }
        else if (updated.Status == Enum_TaskStatus.Failed)
        {
            _mergeWaitHub?.NotifyMergeFailed(updated.Id, _boardService.Config.BaseBranch, failureReason);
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

        if (!string.IsNullOrWhiteSpace(task.SessionId))
        {
            try
            {
                IHarnessAdapter adapter = _adapterRegistry.Resolve(task.AdapterName);
                if (adapter.IsAvailable)
                {
                    updatedMetadata = await adapter.MarkSessionMergedAsync(
                        task.SessionId,
                        task.Id,
                        task.SessionTitle,
                        mergedCommitHash,
                        cancellationToken).ConfigureAwait(false);
                }
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "同步更新工单 #{TaskId} 原会话 {SessionId} 合入状态失败", task.Id, task.SessionId);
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

    public async Task<TaskItem> SubmitTaskDeliverableAsync(long taskId, string? completionSummary, CancellationToken cancellationToken)
    {
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        if (!detail.Task.AutoMerge)
        {
            string branchCommitHash = await _gitManager.VerifyBranchReadyForDeliveryAsync(detail.Task, cancellationToken).ConfigureAwait(false);
            return _boardService.MarkDeliveredOnBranch(taskId, branchCommitHash, completionSummary);
        }

        return _boardService.MarkSubmittedForMerge(taskId, completionSummary);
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
            AdapterName = source.AdapterName,
            Model = source.Model,
            VerifyPreset = source.VerifyPreset,
            DependencyIds = [.. source.DependencyIds],
            TagIds = [.. source.TagIds]
        };
    }
}
