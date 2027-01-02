using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Services;

namespace AgentBoard.Server.Services;

public sealed record SubmitTaskDeliverableOutcome(
    TaskItem Task,
    IReadOnlyList<string> AdvisoryWarnings);

/// <summary>
/// 工单交付与串行合入编排协作者：
/// 负责 <see cref="SubmitTaskDeliverableAsync"/> 全门禁交卷、<see cref="ProcessMergeAsync"/> 串行合入/独立 Diff 审阅/失败重试编排，
/// 以及 <see cref="NotifyOriginalSessionMergedAsync"/> 合入完成后的跨会话通知与只读基线刷新。
/// </summary>
public sealed class TaskMergeOrchestrator
{
    private readonly TaskBoardService _boardService;
    private readonly IVcsWorkspaceProvider _vcsProvider;
    private readonly IProcessRunner _processRunner;
    private readonly TaskGovernanceService? _governanceService;
    private readonly TaskDeliveryGateService? _deliveryGateService;
    private readonly IndependentDiffReviewService? _independentDiffReviewService;
    private readonly TestExecutionQueueService? _testQueueService;
    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly MergeWaitHub? _mergeWaitHub;
    private readonly TaskMessageService? _messageService;
    private readonly IMergeProgressObserver? _mergeProgressObserver;
    private readonly AdapterPromptProfileResolver _promptProfileResolver;
    private readonly MergeRetryCoordinator _mergeRetryCoordinator;
    private readonly ILogger _logger;
    private readonly Func<IWorkflowMergeObserver?> _getWorkflowMergeObserver;
    private readonly Func<TaskItem, string, CancellationToken, Task> _tryRecordTaskLedgerAsync;

    public TaskMergeOrchestrator(
        TaskBoardService boardService,
        IVcsWorkspaceProvider vcsProvider,
        IProcessRunner processRunner,
        HarnessAdapterRegistry adapterRegistry,
        AdapterPromptProfileResolver promptProfileResolver,
        MergeRetryCoordinator mergeRetryCoordinator,
        ILogger logger,
        Func<IWorkflowMergeObserver?> getWorkflowMergeObserver,
        Func<TaskItem, string, CancellationToken, Task> tryRecordTaskLedgerAsync,
        TaskGovernanceService? governanceService = null,
        TaskDeliveryGateService? deliveryGateService = null,
        IndependentDiffReviewService? independentDiffReviewService = null,
        TestExecutionQueueService? testQueueService = null,
        MergeWaitHub? mergeWaitHub = null,
        TaskMessageService? messageService = null,
        IMergeProgressObserver? mergeProgressObserver = null)
    {
        _boardService = boardService ?? throw new ArgumentNullException(nameof(boardService));
        _vcsProvider = vcsProvider ?? throw new ArgumentNullException(nameof(vcsProvider));
        _processRunner = processRunner ?? throw new ArgumentNullException(nameof(processRunner));
        _adapterRegistry = adapterRegistry ?? throw new ArgumentNullException(nameof(adapterRegistry));
        _promptProfileResolver = promptProfileResolver ?? throw new ArgumentNullException(nameof(promptProfileResolver));
        _mergeRetryCoordinator = mergeRetryCoordinator ?? throw new ArgumentNullException(nameof(mergeRetryCoordinator));
        _logger = logger ?? throw new ArgumentNullException(nameof(logger));
        _getWorkflowMergeObserver = getWorkflowMergeObserver ?? throw new ArgumentNullException(nameof(getWorkflowMergeObserver));
        _tryRecordTaskLedgerAsync = tryRecordTaskLedgerAsync ?? throw new ArgumentNullException(nameof(tryRecordTaskLedgerAsync));
        _governanceService = governanceService;
        _deliveryGateService = deliveryGateService;
        _independentDiffReviewService = independentDiffReviewService;
        _testQueueService = testQueueService;
        _mergeWaitHub = mergeWaitHub;
        _messageService = messageService;
        _mergeProgressObserver = mergeProgressObserver;
    }

    public async Task ProcessMergeAsync(TaskItem task, CancellationToken cancellationToken)
    {
        _logger.LogInformation("开始处理工单 #{TaskId} 的串行校验与交付", task.Id);
        _mergeProgressObserver?.BeginMerge(task.Id, task.Title);
        try
        {
            TaskGovernanceService.EnsureTaskScopeConfigNotCorrupted(task, "合入交付");
            TaskDetailSnapshot? preMergeDetail = _boardService.GetTaskDetail(task.Id);
            if (preMergeDetail is not null)
            {
                TaskGovernanceService.EnsureTaskScopeConfigNotCorrupted(preMergeDetail.Task, "合入交付");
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
            IWorkflowMergeObserver? workflowMergeObserver = _getWorkflowMergeObserver();
            string? targetBranchOverride = workflowMergeObserver is WorkflowCoordinator wfCoordinator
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
                    // 先等待并行独立 Diff 审查完成并落库 RecordReview，再执行 preCommitGuard（含 Stage 3 策略账本终验），
                    // 避免在独立审查尚未写库前就误判缺失 independent_review；等待外部 LLM 审查期间释放本地测试队列抢占权。
                    IndependentDiffReviewResult reviewRes;
                    bool markedExternalReviewWait = false;
                    if (!parallelReviewTask.IsCompleted)
                    {
                        _boardService.Runtime.SetMergeWaitingExternalReview(task.Id, true);
                        markedExternalReviewWait = true;
                        _testQueueService?.NotifyConcurrencyLimitChanged();
                    }

                    try
                    {
                        reviewRes = await parallelReviewTask.ConfigureAwait(false);
                    }
                    finally
                    {
                        if (markedExternalReviewWait)
                        {
                            _boardService.Runtime.SetMergeWaitingExternalReview(task.Id, false);
                            _testQueueService?.NotifyConcurrencyLimitChanged();
                        }
                    }

                    completedReviewInGuard = reviewRes;
                    if (!reviewRes.Passed)
                    {
                        return FormatDiffReviewFailure(reviewRes);
                    }

                    if (preCommitGuard is not null)
                    {
                        string? baseErr = await preCommitGuard(ctx).ConfigureAwait(false);
                        if (!string.IsNullOrWhiteSpace(baseErr))
                        {
                            return baseErr;
                        }
                    }

                    return null;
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
                // ApplyToBaselineAsync 成功后变更已落地远端/主基线：后续全量清理、落库与通知免疫外部取消令牌（CancellationToken.None）。
                _mergeProgressObserver?.ReportStage(task.Id, Enum_MergeStage.CleaningWorktree, "归还或清理任务工作区");
                bool worktreeCleaned = true;
                string? cleanupWarning = null;
                try
                {
                    if (_testQueueService is not null)
                    {
                        await _testQueueService
                            .CancelRunsForTaskAsync(task.Id, "工单合入完成释放工作区前清理残留测试", cancellationToken: CancellationToken.None)
                            .ConfigureAwait(false);
                    }

                    await _vcsProvider.ReleaseIsolationAsync(
                        task,
                        deleteBranch: _vcsProvider.Capabilities.SupportsLocalCommit,
                        CancellationToken.None).ConfigureAwait(false);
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
                if (workflowMergeObserver?.HasActiveWorkflowRun(task.Id) == true)
                {
                    handledByWorkflow = await workflowMergeObserver
                        .OnMergeSucceededAsync(task, applyResult, worktreeCleaned, deliveredChangedPaths, CancellationToken.None)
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

                try
                {
                    if (applyResult.PushedToRemote && !applyResult.LocalBaseBranchUpdated && !string.IsNullOrWhiteSpace(applyResult.LocalBaseBranchSyncMessage))
                    {
                        _boardService.AppendTaskNotice(task.Id, $"远端合入已完成，但本地主分支暂未快进：{applyResult.LocalBaseBranchSyncMessage}");
                    }

                    if (!worktreeCleaned && !string.IsNullOrWhiteSpace(cleanupWarning))
                    {
                        _boardService.AppendTaskNotice(task.Id, $"交付已完成，但清理隔离工作区失败，请稍后手动清理：{cleanupWarning}");
                    }
                }
                finally
                {
                    try
                    {
                        await NotifyOriginalSessionMergedAsync(
                            task,
                            applyResult.DeliveredRef,
                            worktreeCleaned,
                            targetBranchOverride,
                            CancellationToken.None).ConfigureAwait(false);
                    }
                    catch (Exception ex)
                    {
                        _logger.LogWarning(ex, "工单 #{TaskId} 合入成功后通知原会话时发生异常", task.Id);
                    }

                    try
                    {
                        await _tryRecordTaskLedgerAsync(task, TaskExecutionCoordinator.ResolveLedgerPhase(task), CancellationToken.None).ConfigureAwait(false);
                    }
                    catch (Exception ex)
                    {
                        _logger.LogWarning(ex, "工单 #{TaskId} 合入成功后记录账本用量时发生异常", task.Id);
                    }
                }

                _logger.LogInformation("工单 #{TaskId} 已成功交付，Ref={Commit}", task.Id, applyResult.DeliveredRef);
                return;
            }

            string failureReason = applyResult.FailureReason ?? "未知交付错误";

            // 活跃 Workflow 拥有合并失败单控权：彻底跳过 MarkMergeRetryNeededWithOutcome 与 MergeRetryCoordinator，
            // 由 IWorkflowMergeObserver 清 MergeLockTaskId 并单事务推进 onMergeFail。
            if (workflowMergeObserver?.HasActiveWorkflowRun(task.Id) == true)
            {
                bool handledByWorkflow = await workflowMergeObserver
                    .OnMergeFailedAsync(task, applyResult, failureReason, cancellationToken)
                    .ConfigureAwait(false);
                if (handledByWorkflow)
                {
                    return;
                }
            }

            // 以 BeginRetryPreparation 屏障包裹 MarkMergeRetryNeededWithOutcome -> HandleRetryableFailureAsync，
            // 防止准备期状态切回 Running 触发等待方误收 STATE_CHANGED 而丢 MERGE_RETRY，且退出时自动兜底防挂死。
            using (_mergeWaitHub?.BeginRetryPreparation(task.Id))
            {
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
                    try
                    {
                        _mergeWaitHub?.NotifyMergeFailed(updated.Id, _boardService.Config.BaseBranch, failureReason);
                    }
                    finally
                    {
                        try
                        {
                            await _tryRecordTaskLedgerAsync(updated, TaskExecutionCoordinator.ResolveLedgerPhase(updated), CancellationToken.None).ConfigureAwait(false);
                        }
                        catch (Exception ex)
                        {
                            _logger.LogWarning(ex, "工单 #{TaskId} 合并失败终结后记录账本用量时发生异常", updated.Id);
                        }
                    }
                }
            }
        }
        finally
        {
            _mergeProgressObserver?.EndMerge(task.Id);
        }
    }

    public async Task NotifyOriginalSessionMergedAsync(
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
        SubmitTaskDeliverableOutcome outcome = await SubmitTaskDeliverableWithOutcomeAsync(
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
            reviewFindings).ConfigureAwait(false);
        return outcome.Task;
    }

    public async Task<SubmitTaskDeliverableOutcome> SubmitTaskDeliverableWithOutcomeAsync(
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

        List<string> advisoryWarnings = [];

        TaskGovernanceService.EnsureTaskScopeConfigNotCorrupted(detail.Task, "提交交付物");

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
        bool mergePipelineIndependentReviewEnabled = effectiveAutoMerge &&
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
                if (_boardService.Config.WorkflowPolicies is { Count: > 0 })
                {
                    TaskDeliveryGateService policyGate = _deliveryGateService
                        ?? new TaskDeliveryGateService(_boardService, _vcsProvider, _governanceService, _testQueueService);
                    bool deferAutoImplementLedger = asyncSubmitEligible
                        && detail.Task.ExecutionMode == Enum_ExecutionMode.AutoImplement
                        && _vcsProvider.Capabilities.SupportsLocalCommit;
                    bool deferAutoImplementIndependentReview = mergePipelineIndependentReviewEnabled
                        && detail.Task.ExecutionMode == Enum_ExecutionMode.AutoImplement;
                    await policyGate
                        .EnsureWorkflowPolicyComplianceForDeliveryAsync(
                            detail,
                            changedForScope,
                            candidate.Fingerprint,
                            cancellationToken,
                            deferAutoImplementVerificationLedger: deferAutoImplementLedger,
                            deferAutoImplementIndependentReview: deferAutoImplementIndependentReview)
                        .ConfigureAwait(false);
                }
                if (TaskGovernanceService.HasEffectiveSubtasks(detail.Subtasks))
                {
                    _governanceService.ValidateParentAuditForClosure(detail.Task, detail.Subtasks, candidate.Fingerprint);
                }

                await EvaluateDeliveryQualityGuardsIfNeededAsync(
                    detail,
                    candidate,
                    advisoryWarnings,
                    cancellationToken).ConfigureAwait(false);

                if (!mergePipelineIndependentReviewEnabled)
                {
                    bool allowInlineSelfReview = _boardService.Config.ReviewPolicy == Enum_ReviewPolicy.Agent &&
                        !_boardService.Config.IndependentDiffReview.Enabled &&
                        _boardService.Config.AllowInlineSelfReviewOnSubmit;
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
            else if (candidate is not null)
            {
                await EvaluateDeliveryQualityGuardsIfNeededAsync(
                    detail,
                    candidate,
                    advisoryWarnings,
                    cancellationToken).ConfigureAwait(false);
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

            // DB 已提交 Done 终态：后续释锁、工作区清理、只读基线清理与账本采集一律使用 CancellationToken.None 并置于 finally。
            try
            {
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
            }
            finally
            {
                _governanceService?.ClearTaskReadOnlyBaselines(taskId);

                if (_vcsProvider.Capabilities.UsesInPlaceWorkspace)
                {
                    try
                    {
                        if (_testQueueService is not null)
                        {
                            await _testQueueService
                                .CancelRunsForTaskAsync(taskId, "分支/隔离交付释放原地工作区前清理残留测试", cancellationToken: CancellationToken.None)
                                .ConfigureAwait(false);
                        }

                        await _vcsProvider.ReleaseIsolationAsync(deliveredTask, deleteBranch: false, CancellationToken.None).ConfigureAwait(false);
                        _boardService.ClearWorktreeLocation(taskId);
                    }
                    catch (Exception ex)
                    {
                        _logger.LogWarning(ex, "工单 #{TaskId} 分支/隔离交付终态落库后释放原地工作区失败", taskId);
                    }
                }

                try
                {
                    await _tryRecordTaskLedgerAsync(deliveredTask, TaskExecutionCoordinator.ResolveLedgerPhase(deliveredTask), CancellationToken.None).ConfigureAwait(false);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "工单 #{TaskId} 分支/隔离交付终态落库后记录用量账本失败", taskId);
                }
            }

            return new SubmitTaskDeliverableOutcome(deliveredTask, advisoryWarnings);
        }

        TaskItem queuedTask = _boardService.MarkSubmittedForMerge(
            taskId,
            completionSummary,
            validatedWalkthrough,
            allowWorkflowEngineCaller: allowWorkflowEngineCaller);
        return new SubmitTaskDeliverableOutcome(queuedTask, advisoryWarnings);
    }

    public static Dictionary<string, VcsFileEntry> BuildFilesForScaleEvaluation(VcsCandidateSnapshot candidate)
    {
        Dictionary<string, VcsFileEntry> result = new(candidate.Files, StringComparer.OrdinalIgnoreCase);
        foreach (string dirtyLine in candidate.DirtyFiles)
        {
            (string norm, VcsFileChangeKind kind) = ParseDirtyEntryPathAndKind(dirtyLine);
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

    /// <summary>
    /// 将 Git <c>status --porcelain</c> 原始脏行（如 <c>" M Src/Auth/Login.cs"</c>、<c>"?? New.cs"</c>、<c>"R  a.cs -&gt; b.cs"</c>）
    /// 与非 Git VCS 的纯相对路径统一归一化为干净相对路径及变更类型。
    /// </summary>
    public static (string NormalizedPath, VcsFileChangeKind ChangeKind) ParseDirtyEntryPathAndKind(string? dirtyLine)
    {
        if (string.IsNullOrWhiteSpace(dirtyLine))
        {
            return (string.Empty, VcsFileChangeKind.Modified);
        }

        VcsFileChangeKind kind = VcsFileChangeKind.Modified;
        string relRaw = dirtyLine;
        if (dirtyLine.Length > 3
            && dirtyLine[2] == ' '
            && IsGitPorcelainStatusChar(dirtyLine[0])
            && IsGitPorcelainStatusChar(dirtyLine[1])
            && !(dirtyLine[0] == ' ' && dirtyLine[1] == ' '))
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

        string norm = ScopePathMatcher.NormalizePath(relRaw.Trim().Trim('"'), allowTrailingSlash: false);
        return (norm, kind);
    }

    private static bool IsGitPorcelainStatusChar(char c) =>
        c is ' ' or 'M' or 'T' or 'A' or 'D' or 'R' or 'C' or 'U' or '?' or '!';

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

            if (_boardService.Config.WorkflowPolicies is { Count: > 0 })
            {
                TaskDetailSnapshot? latestDetail = _boardService.GetTaskDetail(task.Id);
                if (latestDetail is not null)
                {
                    TaskDeliveryGateService policyGate = _deliveryGateService
                        ?? new TaskDeliveryGateService(_boardService, _vcsProvider, _governanceService, _testQueueService);
                    try
                    {
                        await policyGate.EnsureWorkflowPolicyComplianceForDeliveryAsync(
                            latestDetail,
                            ctx.CandidateFiles.Keys.ToList(),
                            expectedSubmitted?.Fingerprint,
                            cancellationToken,
                            candidateWorkspacePathOverride: ctx.CandidateWorkspacePath,
                            baselineRefOverride: ctx.BaselineRefOverride,
                            mergeVerificationPassedInPipeline: ctx.MergeVerificationPassed).ConfigureAwait(false);
                    }
                    catch (GovernanceGateException gex)
                    {
                        return $"推送前策略门禁拦截（{gex.Code}）：{gex.Message}";
                    }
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

    private bool HasMatchingPassedReview(TaskItem task, string? expectedFingerprint)
    {
        if (_governanceService is null)
        {
            return false;
        }

        TaskReviewRecord? latest = _governanceService.GetGovernanceDetail(task.Id).LatestReview;
        if (latest is null || !TaskDeliveryGateService.IsIndependentReviewRecord(latest))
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

    private static string FormatDiffReviewLog(IndependentDiffReviewResult reviewRes)
    {
        if (reviewRes.Findings.Count == 0)
        {
            return reviewRes.Summary;
        }

        return $"{reviewRes.Summary}\n" + string.Join("\n", reviewRes.Findings.Select(f => $"- {f}"));
    }

    private async Task EvaluateDeliveryQualityGuardsIfNeededAsync(
        TaskDetailSnapshot detail,
        VcsCandidateSnapshot candidate,
        List<string> advisoryWarnings,
        CancellationToken cancellationToken)
    {
        Dictionary<string, VcsFileEntry> filesToEvaluate = BuildFilesForScaleEvaluation(candidate);
        if (filesToEvaluate.Count == 0)
        {
            return;
        }

        TaskDeliveryGateService qualityGate = _deliveryGateService
            ?? new TaskDeliveryGateService(_boardService, _vcsProvider, _governanceService, _testQueueService);
        DeliveryQualityGuardsEvaluationOutcome guardOutcome = await qualityGate
            .EvaluateDeliveryQualityGuardsAsync(
                detail,
                candidate,
                filesToEvaluate,
                _processRunner,
                _logger,
                cancellationToken)
            .ConfigureAwait(false);
        if (guardOutcome.AdvisoryWarnings.Count > 0)
        {
            advisoryWarnings.AddRange(guardOutcome.AdvisoryWarnings);
        }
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
}
