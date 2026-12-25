using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;

namespace AgentBoard.Server.Services;

/// <summary>
/// 合并失败重试投递协调器：遇到合并冲突或验证失败时优先投递回原会话，
/// 并在原会话尚未连上 wait-merge 监听时先进入缓冲宽限期，仅在原会话确认空闲/超时未接取时才兜底新开 Fix 会话。
/// </summary>
public sealed class MergeRetryCoordinator
{
    private readonly TaskBoardService _boardService;
    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly MergeWaitHub? _mergeWaitHub;
    private readonly TaskMessageService? _messageService;
    private readonly ILogger _logger;
    private readonly Action<long>? _onEnterInFlight;
    private readonly Action<long>? _onExitInFlight;

    public MergeRetryCoordinator(
        TaskBoardService boardService,
        HarnessAdapterRegistry adapterRegistry,
        MergeWaitHub? mergeWaitHub,
        TaskMessageService? messageService,
        ILogger logger,
        Action<long>? onEnterInFlight = null,
        Action<long>? onExitInFlight = null)
    {
        _boardService = boardService;
        _adapterRegistry = adapterRegistry;
        _mergeWaitHub = mergeWaitHub;
        _messageService = messageService;
        _logger = logger;
        _onEnterInFlight = onEnterInFlight;
        _onExitInFlight = onExitInFlight;
    }

    public async Task HandleRetryableFailureAsync(
        MergeRetryOutcome retryOutcome,
        string failureReason,
        string retryPrompt,
        CancellationToken cancellationToken,
        MergeFailureDiagnostics? diagnostics = null)
    {
        TaskItem updatedTask = retryOutcome.Task;
        string baseBranch = _boardService.Config.BaseBranch;
        bool hasOriginalSession = !string.IsNullOrWhiteSpace(updatedTask.SessionId);
        bool preferFreshFix = _boardService.Config.PreferFreshFixSessionOnMergeFailure;

        if (_mergeWaitHub is not null)
        {
            bool shouldQueueForOriginal = hasOriginalSession && !preferFreshFix;
            Enum_MergeRetryDeliveryStatus deliveryStatus = _mergeWaitHub.DeliverOrQueueMergeRetry(
                updatedTask.Id,
                baseBranch,
                failureReason,
                retryPrompt,
                updatedTask.SessionId,
                updatedTask.RetryCount,
                queueIfNoWaiter: shouldQueueForOriginal,
                upstreamConflictRetryCount: updatedTask.UpstreamConflictRetryCount,
                countedAsFailure: retryOutcome.CountedAsFailure);

            if (deliveryStatus == Enum_MergeRetryDeliveryStatus.DeliveredImmediately)
            {
                string immediateNotice = retryOutcome.IsUpstreamConflict
                    ? "上游主干推进导致合并冲突（不计入失败次数），已直接唤醒正在等待合入结果的原会话继续变基重提。"
                    : "合并验证失败，已直接唤醒正在等待合入结果的原会话进行修复。";
                _boardService.AppendTaskNotice(updatedTask.Id, immediateNotice);
                _logger.LogInformation("工单 #{TaskId} 合并退回，已唤醒原会话直接处理", updatedTask.Id);
                return;
            }

            if (deliveryStatus == Enum_MergeRetryDeliveryStatus.QueuedForOriginalSession)
            {
                WriteMailboxNotice(retryOutcome, failureReason, diagnostics);
                string queuedNotice = retryOutcome.IsUpstreamConflict
                    ? "上游主干推进导致合并冲突（不计入失败次数），已将修复指令投递至原会话待接取队列（等待原会话运行 waitMergeCommand 接取，不再立即新开 Fix 会话）。"
                    : "合并验证失败，已将修复指令投递至原会话待接取队列（等待原会话运行 waitMergeCommand 接取，不再立即新开 Fix 会话）。";
                _boardService.AppendTaskNotice(updatedTask.Id, queuedNotice);
                _logger.LogInformation(
                    "工单 #{TaskId} 合并退回，已缓存修复指令等待原会话 {SessionId} 接取",
                    updatedTask.Id,
                    updatedTask.SessionId);
                return;
            }
        }

        await LaunchFixSessionAsync(
            updatedTask,
            failureReason,
            retryPrompt,
            retryOutcome.CountedAsFailure,
            isFallbackAfterGrace: false,
            cancellationToken).ConfigureAwait(false);
    }

    public async Task ProcessPendingFallbacksAsync(
        CancellationToken cancellationToken,
        DateTimeOffset? nowOverride = null)
    {
        if (_mergeWaitHub is null)
        {
            return;
        }

        IReadOnlyList<PendingMergeRetrySnapshot> pendingList = _mergeWaitHub.GetPendingRetrySnapshots();
        if (pendingList.Count == 0)
        {
            return;
        }

        DateTimeOffset now = nowOverride ?? DateTimeOffset.UtcNow;
        int graceSeconds = Math.Max(0, _boardService.Config.MergeRetryOriginalSessionGraceSeconds);
        int idleConfirmSeconds = Math.Max(0, _boardService.Config.MergeRetryOriginalSessionIdleConfirmSeconds);
        int maxWaitSeconds = Math.Max(graceSeconds, _boardService.Config.MergeRetryOriginalSessionMaxWaitSeconds);

        foreach (PendingMergeRetrySnapshot pending in pendingList)
        {
            if (cancellationToken.IsCancellationRequested)
            {
                break;
            }

            TaskDetailSnapshot? detail = _boardService.GetTaskDetail(pending.TaskId);
            if (detail is null ||
                detail.Task.Status != Enum_TaskStatus.Running ||
                detail.Task.RetryCount != pending.RetryCount ||
                detail.Task.UpstreamConflictRetryCount != pending.UpstreamConflictRetryCount ||
                !string.Equals(detail.Task.SessionId, pending.OriginalSessionId, StringComparison.OrdinalIgnoreCase))
            {
                _mergeWaitHub.ClearPendingRetry(pending.TaskId);
                continue;
            }

            double elapsedSeconds = Math.Max(0, (now - pending.CreatedAtUtc).TotalSeconds);
            AdapterSessionStatus? liveStatus = await TryGetLiveSessionStatusAsync(detail.Task, cancellationToken).ConfigureAwait(false);

            if (liveStatus?.RunState == Enum_SessionRunState.Running)
            {
                _mergeWaitHub.MarkPendingRetryIdleObservation(pending.TaskId, pending.RetryToken, null);
                if (elapsedSeconds < maxWaitSeconds)
                {
                    continue;
                }
            }
            else
            {
                DateTimeOffset firstIdleAt = pending.FirstObservedIdleAtUtc ?? now;
                if (!pending.FirstObservedIdleAtUtc.HasValue)
                {
                    _mergeWaitHub.MarkPendingRetryIdleObservation(pending.TaskId, pending.RetryToken, now);
                }

                double idleSeconds = Math.Max(0, (now - firstIdleAt).TotalSeconds);
                if (elapsedSeconds < graceSeconds || idleSeconds < idleConfirmSeconds)
                {
                    continue;
                }
            }

            if (!_mergeWaitHub.TryConsumePendingRetry(pending.TaskId, pending.RetryToken, out PendingMergeRetrySnapshot? consumed) ||
                consumed is null)
            {
                continue;
            }

            if (_boardService.Config.AutoLaunchFixSessionOnMergeFallback)
            {
                await LaunchFixSessionAsync(
                    detail.Task,
                    consumed.FailureReason,
                    consumed.RetryPrompt,
                    consumed.CountedAsFailure,
                    isFallbackAfterGrace: true,
                    cancellationToken).ConfigureAwait(false);
            }
            else
            {
                _boardService.MarkBlockedOrFailed(
                    detail.Task.Id,
                    $"合并验证失败且原会话超时未接取修复指令（已禁用自动新开 Fix 会话，请在原会话或 Worktree 中修复后重新提交）：{consumed.FailureReason}",
                    isBlockedReport: false);
            }
        }
    }

    private async Task LaunchFixSessionAsync(
        TaskItem updated,
        string failureReason,
        string retryPrompt,
        bool countedAsFailure,
        bool isFallbackAfterGrace,
        CancellationToken cancellationToken)
    {
        _onEnterInFlight?.Invoke(updated.Id);
        try
        {
            IHarnessAdapter adapter = _adapterRegistry.Resolve(updated.AdapterName);
            if (!adapter.IsAvailable)
            {
                _boardService.MarkBlockedOrFailed(
                    updated.Id,
                    $"合并失败且适配器 {adapter.Name} 当前不可用，无法自动拉起修复会话：{failureReason}",
                    isBlockedReport: false);
                return;
            }

            TaskDetailSnapshot? preLaunchDetail = _boardService.GetTaskDetail(updated.Id);
            if (preLaunchDetail is null ||
                preLaunchDetail.Task.Status != Enum_TaskStatus.Running ||
                !string.Equals(preLaunchDetail.Task.SessionId, updated.SessionId, StringComparison.Ordinal))
            {
                _logger.LogInformation(
                    "工单 #{TaskId} 在拉起修复会话前状态或绑定会话已变化（Status={Status}），跳过重复拉起",
                    updated.Id,
                    preLaunchDetail?.Task.Status.ToString() ?? "Missing");
                return;
            }

            if (!string.IsNullOrWhiteSpace(updated.SessionId))
            {
                await TryCancelPreviousSessionAsync(updated, cancellationToken).ConfigureAwait(false);
            }

            TaskDetailSnapshot? afterCancelDetail = _boardService.GetTaskDetail(updated.Id);
            if (afterCancelDetail is null ||
                afterCancelDetail.Task.Status != Enum_TaskStatus.Running ||
                !string.Equals(afterCancelDetail.Task.SessionId, updated.SessionId, StringComparison.Ordinal))
            {
                _logger.LogInformation(
                    "工单 #{TaskId} 在中止原会话后状态或绑定会话已变化（Status={Status}），取消拉起新修复会话",
                    updated.Id,
                    afterCancelDetail?.Task.Status.ToString() ?? "Missing");
                return;
            }

            string retryTitle = countedAsFailure
                ? $"[#{updated.Id}][Fix-{updated.RetryCount}] {updated.Title}"
                : $"[#{updated.Id}][Rebase-{updated.UpstreamConflictRetryCount}] {updated.Title}";
            string? effectiveRetryModel = null;
            if (!string.IsNullOrWhiteSpace(updated.Model)
                && UserModelTiersConfig.TryNormalizeTierKey(updated.Model, out _))
            {
                (_, string resolvedModel) = _boardService.Config.UserModelTiers.ResolveAdapterAndModel(
                    requestedAdapter: adapter.Name,
                    requestedModel: updated.Model,
                    inheritedTagModel: null,
                    defaultAdapter: _boardService.Config.DefaultAdapter,
                    defaultModel: _boardService.Config.DefaultModel,
                    unconfiguredTierFallback: (_, tierKey, fallback) => adapter.ResolveUnconfiguredTierFallback(tierKey, fallback));
                effectiveRetryModel = string.IsNullOrWhiteSpace(resolvedModel) ? null : resolvedModel.Trim();
            }

            int timeoutSeconds = Math.Clamp(_boardService.Config.DispatchLaunchTimeoutSeconds, 10, 600);
            AdapterLaunchResult launch = await HarnessLaunchRetryHelper.LaunchWithRetryAsync(
                adapter,
                new AdapterLaunchRequest
                {
                    Task = updated,
                    SessionTitle = retryTitle,
                    Prompt = retryPrompt,
                    ExecutionMode = Enum_ExecutionMode.AutoImplement,
                    RepositoryRoot = _boardService.Config.RepositoryRoot,
                    WorktreePath = updated.WorktreePath,
                    ModelOverride = effectiveRetryModel,
                    PromptTempDirectory = _boardService.Storage.GetTaskStorageDir(updated.Id, createIfMissing: true),
                    RepositoryId = _boardService.Config.RepositoryId,
                    ToolProfile = AdapterConsts.TOOL_PROFILE_WORKER,
                    Tags = [AdapterConsts.TAG_AGENT_BOARD, $"task-{updated.Id}", "merge-fix"]
                },
                timeoutSeconds,
                _boardService.Config.DispatchLaunchMaxRetries,
                _boardService.Config.DispatchLaunchRetryBaseDelayMs,
                timeoutMessagePrefix: $"适配器 {adapter.Name} 未响应修复会话拉起请求",
                onRetrying: (retryAttempt, maxRetries, delay, ex) =>
                {
                    _logger.LogWarning(
                        ex,
                        "工单 #{TaskId} 通过 {Adapter} 拉起合并修复会话遇瞬时异常，将在 {DelayMs}ms 后进行第 {RetryAttempt}/{MaxRetries} 次重试",
                        updated.Id,
                        adapter.Name,
                        (int)delay.TotalMilliseconds,
                        retryAttempt,
                        maxRetries);
                    _boardService.AppendTaskNotice(
                        updated.Id,
                        $"通过 {adapter.Name} 拉起合并修复会话遇瞬时异常（第 {retryAttempt}/{maxRetries} 次重试，{delay.TotalSeconds:0.#}s 后重试）：{ex.Message}");
                },
                cancellationToken: cancellationToken).ConfigureAwait(false);

            TaskDetailSnapshot? postLaunchDetail = _boardService.GetTaskDetail(updated.Id);
            if (postLaunchDetail is null ||
                postLaunchDetail.Task.Status != Enum_TaskStatus.Running ||
                !string.Equals(postLaunchDetail.Task.SessionId, updated.SessionId, StringComparison.Ordinal))
            {
                _logger.LogWarning(
                    "工单 #{TaskId} 在拉起修复会话期间状态或绑定会话已变化（Status={Status}, ExpectedSessionId={ExpectedSessionId}, CurrentSessionId={CurrentSessionId}），正在尝试中止孤儿修复会话 {SessionId}",
                    updated.Id,
                    postLaunchDetail?.Task.Status.ToString() ?? "Missing",
                    updated.SessionId ?? "<none>",
                    postLaunchDetail?.Task.SessionId ?? "<none>",
                    launch.SessionId);
                try
                {
                    await adapter.CancelSessionAsync(launch.SessionId, CancellationToken.None).ConfigureAwait(false);
                }
                catch
                {
                    // 忽略孤儿会话清理异常。
                }

                return;
            }

            _boardService.BindExecutionContext(updated.Id, launch.SessionId, launch.SessionTitle, updated.BranchName, updated.WorktreePath);
            string notice = isFallbackAfterGrace
                ? $"原会话已空闲/超时未接取合并修复指令，已自动兜底拉起修复会话：{launch.SessionTitle}（新旧会话均已记录在本工单下，归档时将一并归档）。"
                : $"合并/验证失败，已自动拉起轻量化修复会话：{launch.SessionTitle}（原会话与新修复会话均已记录在本工单下，归档时将一并归档）。";
            _boardService.AppendTaskNotice(updated.Id, notice);
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            _logger.LogWarning("服务停机取消了工单 #{TaskId} 的合并修复会话拉起，保持当前状态等待恢复", updated.Id);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "为工单 #{TaskId} 拉起修复会话失败", updated.Id);
            _boardService.MarkBlockedOrFailed(updated.Id, $"合并失败且拉起修复会话出错：{ex.Message}", isBlockedReport: false);
        }
        finally
        {
            _onExitInFlight?.Invoke(updated.Id);
        }
    }

    private async Task TryCancelPreviousSessionAsync(TaskItem task, CancellationToken cancellationToken)
    {
        string? oldSessionId = task.SessionId;
        if (string.IsNullOrWhiteSpace(oldSessionId))
        {
            return;
        }

        try
        {
            string oldAdapterName = TaskBoardService.ResolveCurrentSessionAdapter(task);
            IHarnessAdapter oldAdapter = _adapterRegistry.Resolve(oldAdapterName);
            if (!oldAdapter.IsAvailable)
            {
                return;
            }

            await oldAdapter.CancelSessionAsync(oldSessionId, cancellationToken).ConfigureAwait(false);
            _logger.LogInformation(
                "工单 #{TaskId} 拉起新修复会话前已中止原活跃会话 {SessionId}（适配器 {AdapterName}）",
                task.Id,
                oldSessionId,
                oldAdapter.Name);
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception ex)
        {
            _logger.LogDebug(
                ex,
                "工单 #{TaskId} 拉起新修复会话前尝试中止原会话 {SessionId} 时忽略非致命异常",
                task.Id,
                oldSessionId);
        }
    }

    private void WriteMailboxNotice(
        MergeRetryOutcome retryOutcome,
        string failureReason,
        MergeFailureDiagnostics? diagnostics = null)
    {
        TaskItem updatedTask = retryOutcome.Task;
        try
        {
            string diagSuffix = diagnostics is not null && !string.IsNullOrWhiteSpace(diagnostics.SummaryMarkdown)
                ? $"{Environment.NewLine}{diagnostics.SummaryMarkdown}"
                : string.Empty;
            string content = retryOutcome.IsUpstreamConflict
                ? $"上游主干推进导致合并/变基冲突（不计入失败次数，上游冲突第 {updatedTask.UpstreamConflictRetryCount} 次，当前失败计数 {updatedTask.RetryCount}/{_boardService.Config.MaxMergeRetries}）：{failureReason}。修复指令已投递至原会话待接取队列，原会话运行 waitMergeCommand 后会自动收到诊断与日志并继续处理。{diagSuffix}"
                : $"合并/变基验证失败（第 {updatedTask.RetryCount}/{_boardService.Config.MaxMergeRetries} 次）：{failureReason}。修复指令已投递至原会话待接取队列，原会话运行 waitMergeCommand 后会自动收到诊断与日志并继续修复。{diagSuffix}";
            _messageService?.SendMessage(updatedTask.Id, new SendTaskMessageRequest
            {
                SenderRole = Enum_MessageSenderRole.System,
                Kind = Enum_MessageKind.Notice,
                Content = content
            });
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "写入工单 #{TaskId} 合并失败通知消息失败", updatedTask.Id);
        }
    }

    private async Task<AdapterSessionStatus?> TryGetLiveSessionStatusAsync(TaskItem task, CancellationToken cancellationToken)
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

            return await adapter.GetSessionStatusAsync(task.SessionId, cancellationToken).ConfigureAwait(false);
        }
        catch
        {
            return null;
        }
    }
}
