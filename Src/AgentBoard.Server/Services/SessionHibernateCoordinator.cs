using System.Diagnostics;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;

namespace AgentBoard.Server.Services;

/// <summary>
/// 全局/单仓一键休眠与断点恢复编排器：
/// - 全 VCS 兼容（Git Worktree/InPlaceBackup、SVN Isolated/InPlaceBackup、Directory Isolated/InPlaceBackup），休眠时严禁清理任何工作区/分支/备份；
/// - 排空在途原子合并锁（绝不强杀正在写主分支或原子写回主目录的合并操作）；
/// - 按 5 大 Harness 能力位区分无归档中断（Paseo/ClaudeCode/Codex/DSH）与需人工停止（Antigravity）；
/// - 恢复时遵守并发上限与 InPlaceBackup 单占位约束，优先原地续跑并在不可原地续跑时同工作区拉起带 VCS 中立断点摘要的新会话。
/// </summary>
public sealed class SessionHibernateCoordinator : ISessionHibernateCoordinator, IDisposable
{
    private const int DEFAULT_DRAIN_MERGE_TIMEOUT_SECONDS = 15;
    private const int MERGE_DRAIN_POLL_MS = 100;
    private const int IN_FLIGHT_DISPATCH_DRAIN_SECONDS = 5;

    private readonly BoardRepositoryManager _repoManager;
    private readonly ILogger<SessionHibernateCoordinator> _logger;
    private readonly RefCountedAsyncLock _operationGate = new();
    private readonly Lock _snapshotLock = new();
    private int _disposed;
    private HibernateOperationReport? _lastSuspendReport;
    private ResumeOperationReport? _lastResumeReport;

    public SessionHibernateCoordinator(
        BoardRepositoryManager repoManager,
        ILogger<SessionHibernateCoordinator> logger)
    {
        _repoManager = repoManager;
        _logger = logger;
    }

    public async Task<HibernateOperationReport> SuspendAsync(
        string scope = "all",
        string? repoId = null,
        string? reason = null,
        string? triggeredBy = null,
        int drainMergeTimeoutSeconds = DEFAULT_DRAIN_MERGE_TIMEOUT_SECONDS,
        CancellationToken cancellationToken = default)
    {
        string normalizedScope = NormalizeScope(scope);
        string effectiveReason = string.IsNullOrWhiteSpace(reason) ? "用户触发全局休眠" : reason.Trim();
        string effectiveTriggeredBy = string.IsNullOrWhiteSpace(triggeredBy) ? "manual" : triggeredBy.Trim();
        ObjectDisposedException.ThrowIf(Volatile.Read(ref _disposed) != 0 || !_operationGate.TryAddRef(), this);
        int effectiveDrainSeconds = Math.Clamp(drainMergeTimeoutSeconds, 0, 300);

        bool entered = false;
        try
        {
            await _operationGate.WaitAsync(cancellationToken).ConfigureAwait(false);
            entered = true;
            IReadOnlyList<BoardRepositoryContext> targets = ResolveTargetContexts(normalizedScope, repoId);
            string? resolvedRepoId = normalizedScope == "current" ? targets.FirstOrDefault()?.RepoId : null;

            // 1) 持久化冻结目标仓 HibernateActive / DispatchPaused / QueuesPaused（同步阻止定时工单、调度器与新合并/测试）
            bool reconcileWithPerformancePlan = !effectiveTriggeredBy.StartsWith("performance_plan:", StringComparison.OrdinalIgnoreCase);
            foreach (BoardRepositoryContext ctx in targets)
            {
                ctx.RuntimeController.SetHibernateState(
                    hibernateActive: true,
                    dispatchPaused: true,
                    queuesPaused: true,
                    persist: true,
                    reconcileWithPerformancePlan: reconcileWithPerformancePlan);
            }

            // 等待在途派发（瞬时启动动作）收敛，避免刚派发完成尚未落盘 SessionId 的竞态。
            foreach (BoardRepositoryContext ctx in targets)
            {
                try
                {
                    await ctx.Coordinator
                        .WaitForInFlightDispatchesAsync(TimeSpan.FromSeconds(IN_FLIGHT_DISPATCH_DRAIN_SECONDS), cancellationToken)
                        .ConfigureAwait(false);
                }
                catch (Exception ex) when (ex is not OperationCanceledException)
                {
                    _logger.LogDebug(ex, "休眠等待仓库 {RepoId} 在途派发收敛时出现非致命异常", ctx.RepoId);
                }
            }

            // 2) 排空在途原子合并锁（实时监测 ActiveMergeTaskId，绝不强杀正在写主分支/原子写回主目录的合并）
            HashSet<string> observedActiveMergeRepoIds = new(StringComparer.OrdinalIgnoreCase);
            void CaptureLiveActiveMerges()
            {
                foreach (BoardRepositoryContext ctx in targets)
                {
                    if (ctx.RuntimeController.ActiveMergeTaskId.HasValue)
                    {
                        observedActiveMergeRepoIds.Add(ctx.RepoId);
                    }
                }
            }

            CaptureLiveActiveMerges();
            if (effectiveDrainSeconds > 0)
            {
                Stopwatch sw = Stopwatch.StartNew();
                TimeSpan maxWait = TimeSpan.FromSeconds(effectiveDrainSeconds);
                while (targets.Any(ctx => ctx.RuntimeController.ActiveMergeTaskId.HasValue)
                       && sw.Elapsed < maxWait
                       && !cancellationToken.IsCancellationRequested)
                {
                    CaptureLiveActiveMerges();
                    await Task.Delay(MERGE_DRAIN_POLL_MS, cancellationToken).ConfigureAwait(false);
                }

                CaptureLiveActiveMerges();
            }

            int drainedMergeCount = 0;
            List<HibernatePendingMergeItem> pendingMerges = [];
            foreach (BoardRepositoryContext ctx in targets)
            {
                long? currentMergeTaskId = ctx.RuntimeController.ActiveMergeTaskId;
                if (currentMergeTaskId.HasValue)
                {
                    string? mergeTitle = ctx.BoardService.GetTaskDetail(currentMergeTaskId.Value)?.Task.Title;
                    pendingMerges.Add(new HibernatePendingMergeItem
                    {
                        RepoId = ctx.RepoId,
                        RepoName = ctx.Config.RepositoryName,
                        TaskId = currentMergeTaskId.Value,
                        Title = mergeTitle,
                        Message = "在途原子合并/写回主目录尚未结束，为保护仓库完整性未强行中断，请待其完成后再关机。"
                    });
                }
                else if (observedActiveMergeRepoIds.Contains(ctx.RepoId))
                {
                    drainedMergeCount++;
                }
            }

            // 3) 优雅中止每个目标仓当前运行中的托管测试（不标工单 Failed，不碰工作区与 InPlaceBackup 备份）
            int cancelledTestRunCount = 0;
            List<string> errors = [];
            foreach (BoardRepositoryContext ctx in targets)
            {
                try
                {
                    int cancelled = await ctx.TestQueueService
                        .SuspendRunningTestsForHibernateAsync(
                            $"休眠挂起：{effectiveReason}",
                            waitRunningTimeout: TimeSpan.FromSeconds(10),
                            cancellationToken: cancellationToken)
                        .ConfigureAwait(false);
                    cancelledTestRunCount += cancelled;
                }
                catch (Exception ex) when (ex is not OperationCanceledException)
                {
                    string err = $"仓库 {ctx.Config.RepositoryName} 挂起运行中测试失败：{ex.Message}";
                    errors.Add(err);
                    _logger.LogWarning(ex, "{Error}", err);
                }
            }

            // 4) 遍历全部目标仓 Running / Planning 托管工单（跳过 ExternalSession 与 MergeQueued），保留工作区与备份完好不动
            List<HibernateSuspendedTaskItem> suspendedTasks = [];
            List<HibernateManualStopItem> manualStopRequired = [];

            foreach (BoardRepositoryContext ctx in targets)
            {
                long? activeMergeId = ctx.RuntimeController.ActiveMergeTaskId;
                IReadOnlyList<TaskItem> activeTasks = ctx.BoardService.ListTasks(new TaskFilterQuery
                {
                    IncludeArchived = false
                });

                List<TaskItem> suspendableTasks = activeTasks
                    .Where(t => t.ExecutionMode != Enum_ExecutionMode.ExternalSession &&
                                t.Status is Enum_TaskStatus.Running or Enum_TaskStatus.Planning &&
                                (!activeMergeId.HasValue || t.Id != activeMergeId.Value))
                    .OrderByDescending(t => t.Priority)
                    .ThenBy(t => t.Id)
                    .ToList();

                foreach (TaskItem task in suspendableTasks)
                {
                    string previousStatus = task.Status.ToString();
                    string adapterName = TaskBoardService.ResolveCurrentSessionAdapter(task);
                    IHarnessAdapter? adapter = TryResolveAdapter(adapterName);

                    bool sessionInterrupted = false;
                    bool requiresManualStop = false;
                    string? itemNote = null;

                    // 收集需要中断的全部活跃会话：对 kind: parallel 并行步骤涵盖全部未终结分支会话，否则为主会话。
                    List<(string SessionId, string AdapterName, string? BranchLabel)> sessionsToInterrupt = [];
                    HashSet<string> seenSessionIds = new(StringComparer.OrdinalIgnoreCase);
                    if (task.ExecutionMode == Enum_ExecutionMode.Workflow)
                    {
                        foreach ((string branchId, string branchSid, string branchAdapter) in ctx.WorkflowCoordinator.GetActiveParallelBranchSessions(task.Id))
                        {
                            if (seenSessionIds.Add(branchSid))
                            {
                                sessionsToInterrupt.Add((branchSid, branchAdapter, branchId));
                            }
                        }
                    }

                    if (!string.IsNullOrWhiteSpace(task.SessionId) && seenSessionIds.Add(task.SessionId.Trim()))
                    {
                        sessionsToInterrupt.Add((task.SessionId.Trim(), adapterName, null));
                    }

                    if (sessionsToInterrupt.Count > 0)
                    {
                        int interruptedCount = 0;
                        int manualStopCount = 0;
                        foreach ((string sid, string sAdapterName, string? branchLabel) in sessionsToInterrupt)
                        {
                            IHarnessAdapter? targetAdapter = TryResolveAdapter(sAdapterName);
                            if (targetAdapter is not null && targetAdapter.Capabilities.SupportsInterruptWithoutArchive)
                            {
                                try
                                {
                                    bool cancelled = await targetAdapter
                                        .CancelSessionAsync(sid, cancellationToken)
                                        .ConfigureAwait(false);
                                    if (cancelled)
                                    {
                                        interruptedCount++;
                                    }
                                    sessionInterrupted = sessionInterrupted || cancelled;
                                }
                                catch (Exception ex) when (ex is not OperationCanceledException)
                                {
                                    string err = $"工单 #{task.Id}（{targetAdapter.Name}，会话 {sid}）中断推理会话失败：{ex.Message}";
                                    errors.Add(err);
                                    _logger.LogWarning(ex, "{Error}", err);
                                }
                            }
                            else
                            {
                                // Antigravity 等不支持无归档中断的运行环境：严禁调用会归档/打 cancelled 标签的 CancelSessionAsync！
                                requiresManualStop = true;
                                manualStopCount++;
                                string openHint = targetAdapter?.BuildSessionOpenHint(sid) ?? sid;
                                string branchSuffix = string.IsNullOrWhiteSpace(branchLabel) ? string.Empty : $"（并行分支 {branchLabel}）";
                                string manualReason = $"{sAdapterName} 不支持远程无归档停止推理{branchSuffix}，为避免误归档已跳过自动取消；工单已切入休眠并锁定队列，请在 {sAdapterName} 中手动停止该会话生成。";

                                manualStopRequired.Add(new HibernateManualStopItem
                                {
                                    RepoId = ctx.RepoId,
                                    RepoName = ctx.Config.RepositoryName,
                                    TaskId = task.Id,
                                    Title = task.Title,
                                    AdapterName = sAdapterName,
                                    SessionId = sid,
                                    SessionOpenHint = openHint,
                                    Reason = manualReason
                                });
                            }
                        }

                        if (sessionsToInterrupt.Count > 1)
                        {
                            itemNote = $"并行步骤共 {sessionsToInterrupt.Count} 个活跃会话（已无归档中断 {interruptedCount} 个，需人工停止 {manualStopCount} 个），工作区已保留";
                        }
                        else if (manualStopCount > 0)
                        {
                            itemNote = manualStopRequired[^1].Reason;
                        }
                        else
                        {
                            itemNote = sessionInterrupted
                                ? $"已无归档中断 {adapterName} 推理会话并保留工作区"
                                : $"已请求中断 {adapterName} 会话（会话可能已处于空闲态），工作区已保留";
                        }
                    }
                    else
                    {
                        itemNote = "工单尚未绑定会话，已直接切入 UserPaused 并保留工作区";
                    }

                    try
                    {
                        if (task.ExecutionMode == Enum_ExecutionMode.Workflow)
                        {
                            ctx.WorkflowCoordinator.SuspendActiveRunForHibernate(task.Id, effectiveReason);
                        }

                        ctx.BoardService.MarkTaskUserPaused(task.Id, effectiveReason, effectiveTriggeredBy);

                        suspendedTasks.Add(new HibernateSuspendedTaskItem
                        {
                            RepoId = ctx.RepoId,
                            RepoName = ctx.Config.RepositoryName,
                            TaskId = task.Id,
                            Title = task.Title,
                            AdapterName = adapterName,
                            SessionId = task.SessionId,
                            PreviousStatus = previousStatus,
                            ExecutionMode = task.ExecutionMode.ToString(),
                            VcsKind = ctx.EffectiveVcsKind.ToString(),
                            WorktreePath = task.WorktreePath,
                            BranchName = task.BranchName,
                            SessionInterrupted = sessionInterrupted,
                            ManualStopRequired = requiresManualStop,
                            Note = itemNote
                        });
                    }
                    catch (Exception ex)
                    {
                        string err = $"工单 #{task.Id} 切入 UserPaused 休眠状态失败：{ex.Message}";
                        errors.Add(err);
                        _logger.LogWarning(ex, "{Error}", err);
                    }
                }
            }

            HibernateOperationReport report = new()
            {
                SafeToShutdown = pendingMerges.Count == 0 && manualStopRequired.Count == 0,
                HibernateActive = targets.Count > 0 && targets.All(c => c.RuntimeController.HibernateActive),
                Scope = normalizedScope,
                RepoId = resolvedRepoId,
                Reason = effectiveReason,
                TriggeredBy = effectiveTriggeredBy,
                CompletedAtUtc = DateTimeOffset.UtcNow,
                PausedRepoCount = targets.Count,
                SuspendedTaskCount = suspendedTasks.Count,
                CancelledTestRunCount = cancelledTestRunCount,
                DrainedMergeCount = drainedMergeCount,
                SuspendedTasks = suspendedTasks,
                PendingMerges = pendingMerges,
                ManualStopRequired = manualStopRequired,
                Errors = errors
            };

            lock (_snapshotLock)
            {
                _lastSuspendReport = report;
            }

            _repoManager.Notifier.NotifyChanged("hibernate_suspended");
            _logger.LogInformation(
                "休眠执行完成：Scope={Scope} | PausedRepos={Repos} | SuspendedTasks={Tasks} | CancelledTests={Tests} | DrainedMerges={Drained} | PendingMerges={Pending} | ManualStop={Manual} | SafeToShutdown={Safe}",
                report.Scope,
                report.PausedRepoCount,
                report.SuspendedTaskCount,
                report.CancelledTestRunCount,
                report.DrainedMergeCount,
                report.PendingMerges.Count,
                report.ManualStopRequired.Count,
                report.SafeToShutdown);

            return report;
        }
        finally
        {
            if (entered)
            {
                _operationGate.ReleaseSemaphore();
            }

            _operationGate.ReleaseRef();
        }
    }

    public async Task<ResumeOperationReport> ResumeAsync(
        string scope = "all",
        string? repoId = null,
        string? reason = null,
        string? triggeredBy = null,
        CancellationToken cancellationToken = default)
    {
        string normalizedScope = NormalizeScope(scope);
        string effectiveReason = string.IsNullOrWhiteSpace(reason) ? "用户触发休眠恢复" : reason.Trim();
        ObjectDisposedException.ThrowIf(Volatile.Read(ref _disposed) != 0 || !_operationGate.TryAddRef(), this);
        string effectiveTriggeredBy = string.IsNullOrWhiteSpace(triggeredBy) ? "manual" : triggeredBy.Trim();

        bool entered = false;
        try
        {
            await _operationGate.WaitAsync(cancellationToken).ConfigureAwait(false);
            entered = true;
            IReadOnlyList<BoardRepositoryContext> targets = ResolveTargetContexts(normalizedScope, repoId);
            string? resolvedRepoId = normalizedScope == "current" ? targets.FirstOrDefault()?.RepoId : null;

            int resumedRepoCount = 0;
            int resumedInPlaceCount = 0;
            int resumedFreshSessionCount = 0;
            int deferredByConcurrencyCount = 0;
            List<ResumeTaskResultItem> resumedTasks = [];
            List<string> errors = [];
            bool reconcileWithPerformancePlan = !effectiveTriggeredBy.StartsWith("performance_plan:", StringComparison.OrdinalIgnoreCase);
            HashSet<string> resumedRepoIds = new(StringComparer.OrdinalIgnoreCase);

            foreach (BoardRepositoryContext ctx in targets)
            {
                resumedRepoIds.Add(ctx.RepoId);

                // 先在保持派发/队列冻结的状态下按优先级分批恢复 UserPaused 工单，
                // 避免解除冻结瞬间唤醒 TaskSchedulerBackgroundService 发生同工单恢复竞态或并发槽/InPlaceBackup 抢占；
                // 批量恢复完成后在 finally 中统一解除冻结并唤醒调度器、合并与测试队列。
                try
                {
                    IReadOnlyList<TaskItem> pausedTasks = ctx.BoardService.ListUserPausedTasks();
                    foreach (TaskItem pausedTask in pausedTasks)
                    {
                        if (!ctx.Coordinator.CanResumeUserPausedTask(pausedTask, out string? deferReason))
                        {
                            deferredByConcurrencyCount++;
                            resumedTasks.Add(new ResumeTaskResultItem
                            {
                                RepoId = ctx.RepoId,
                                RepoName = ctx.Config.RepositoryName,
                                TaskId = pausedTask.Id,
                                Title = pausedTask.Title,
                                AdapterName = TaskBoardService.ResolveCurrentSessionAdapter(pausedTask),
                                SessionId = pausedTask.SessionId,
                                Mode = "deferred",
                                Note = deferReason ?? "超出当前并发上限，已保持休眠态待空槽释放后自动按序恢复。"
                            });
                            continue;
                        }

                        TaskResumeAttemptResult attempt = await ctx.Coordinator
                            .ResumeUserPausedTaskAsync(pausedTask.Id, effectiveReason, cancellationToken)
                            .ConfigureAwait(false);

                        if (attempt.Resumed)
                        {
                            if (attempt.InPlace)
                            {
                                resumedInPlaceCount++;
                            }
                            else
                            {
                                resumedFreshSessionCount++;
                            }

                            resumedTasks.Add(new ResumeTaskResultItem
                            {
                                RepoId = ctx.RepoId,
                                RepoName = ctx.Config.RepositoryName,
                                TaskId = pausedTask.Id,
                                Title = pausedTask.Title,
                                AdapterName = attempt.AdapterName,
                                SessionId = attempt.SessionId,
                                Mode = attempt.Mode,
                                Note = attempt.Note
                            });
                        }
                        else if (string.Equals(attempt.Mode, "already_resuming", StringComparison.Ordinal))
                        {
                            resumedTasks.Add(new ResumeTaskResultItem
                            {
                                RepoId = ctx.RepoId,
                                RepoName = ctx.Config.RepositoryName,
                                TaskId = pausedTask.Id,
                                Title = pausedTask.Title,
                                AdapterName = attempt.AdapterName,
                                SessionId = attempt.SessionId,
                                Mode = attempt.Mode,
                                Note = attempt.Note
                            });
                        }
                        else
                        {
                            string err = $"仓库 {ctx.Config.RepositoryName} 工单 #{pausedTask.Id} 恢复失败：{attempt.Error ?? "未知错误"}";
                            errors.Add(err);
                            resumedTasks.Add(new ResumeTaskResultItem
                            {
                                RepoId = ctx.RepoId,
                                RepoName = ctx.Config.RepositoryName,
                                TaskId = pausedTask.Id,
                                Title = pausedTask.Title,
                                AdapterName = attempt.AdapterName,
                                SessionId = attempt.SessionId,
                                Mode = "failed",
                                Note = attempt.Error
                            });
                        }
                    }
                }
                finally
                {
                    ctx.RuntimeController.SetHibernateState(
                        hibernateActive: false,
                        dispatchPaused: false,
                        queuesPaused: false,
                        persist: true,
                        reconcileWithPerformancePlan: reconcileWithPerformancePlan);
                    ctx.TestQueueService.NotifyConcurrencyLimitChanged();
                    resumedRepoCount++;
                }
            }

            ResumeOperationReport report = new()
            {
                Scope = normalizedScope,
                RepoId = resolvedRepoId,
                Reason = effectiveReason,
                TriggeredBy = effectiveTriggeredBy,
                CompletedAtUtc = DateTimeOffset.UtcNow,
                ResumedRepoCount = resumedRepoCount,
                ResumedInPlaceCount = resumedInPlaceCount,
                ResumedFreshSessionCount = resumedFreshSessionCount,
                DeferredByConcurrencyCount = deferredByConcurrencyCount,
                ResumedTasks = resumedTasks,
                Errors = errors
            };

            lock (_snapshotLock)
            {
                _lastResumeReport = report;
                if (normalizedScope == "all")
                {
                    _lastSuspendReport = null;
                }
                else if (_lastSuspendReport is not null)
                {
                    List<HibernateManualStopItem> remainingManual = _lastSuspendReport.ManualStopRequired
                        .Where(m => !resumedRepoIds.Contains(m.RepoId))
                        .ToList();
                    List<HibernatePendingMergeItem> remainingPending = _lastSuspendReport.PendingMerges
                        .Where(m => !resumedRepoIds.Contains(m.RepoId))
                        .ToList();
                    if (remainingManual.Count == 0 && remainingPending.Count == 0 &&
                        !_repoManager.GetAllLoadedContexts().Any(c => c.RuntimeController.HibernateActive))
                    {
                        _lastSuspendReport = null;
                    }
                    else
                    {
                        _lastSuspendReport.ManualStopRequired = remainingManual;
                        _lastSuspendReport.PendingMerges = remainingPending;
                    }
                }
            }

            _repoManager.Notifier.NotifyChanged("hibernate_resumed");
            _logger.LogInformation(
                "休眠恢复完成：Scope={Scope} | ResumedRepos={Repos} | InPlace={InPlace} | FreshSession={Fresh} | Deferred={Deferred} | Errors={Errors}",
                report.Scope,
                report.ResumedRepoCount,
                report.ResumedInPlaceCount,
                report.ResumedFreshSessionCount,
                report.DeferredByConcurrencyCount,
                report.Errors.Count);

            return report;
        }
        finally
        {
            if (entered)
            {
                _operationGate.ReleaseSemaphore();
            }

            _operationGate.ReleaseRef();
        }
    }

    public HibernateStatusSnapshot GetStatusSnapshot(
        string scope = "all",
        string? repoId = null)
    {
        string normalizedScope = NormalizeScope(scope);
        IReadOnlyList<BoardRepositoryContext> targets = normalizedScope == "current"
            ? ResolveOptionalCurrentTarget(repoId)
            : _repoManager.GetAllLoadedContexts();

        List<HibernateRepoStatusItem> repos = [];
        List<HibernatePendingMergeItem> livePendingMerges = [];
        Dictionary<string, HashSet<long>> pausedTaskIdsByRepo = new(StringComparer.OrdinalIgnoreCase);
        HashSet<string> hibernatedRepoIds = new(StringComparer.OrdinalIgnoreCase);
        int hibernatedRepoCount = 0;
        int totalUserPaused = 0;
        int totalRunning = 0;
        int totalActiveMerges = 0;
        int totalActiveTests = 0;

        foreach (BoardRepositoryContext ctx in targets)
        {
            IReadOnlyList<TaskItem> activeTasks = ctx.BoardService.ListTasks(new TaskFilterQuery { IncludeArchived = false });
            HashSet<long> pausedIds = activeTasks
                .Where(t => t.ExecutionMode != Enum_ExecutionMode.ExternalSession &&
                            t.Status == Enum_TaskStatus.Waiting &&
                            t.WaitKind == Enum_WaitKind.UserPaused)
                .Select(t => t.Id)
                .ToHashSet();
            pausedTaskIdsByRepo[ctx.RepoId] = pausedIds;

            int userPausedCount = pausedIds.Count;
            int runningCount = activeTasks.Count(t =>
                t.ExecutionMode != Enum_ExecutionMode.ExternalSession &&
                t.Status is Enum_TaskStatus.Running or Enum_TaskStatus.Planning);
            long? activeMergeTaskId = ctx.RuntimeController.ActiveMergeTaskId;
            int activeTestCount = ctx.TestQueueService.ActiveCount;

            if (ctx.RuntimeController.HibernateActive)
            {
                hibernatedRepoCount++;
                hibernatedRepoIds.Add(ctx.RepoId);
            }

            totalUserPaused += userPausedCount;
            totalRunning += runningCount;
            if (activeMergeTaskId.HasValue)
            {
                totalActiveMerges++;
                string? mergeTitle = activeTasks.FirstOrDefault(t => t.Id == activeMergeTaskId.Value)?.Title
                    ?? ctx.BoardService.GetTaskDetail(activeMergeTaskId.Value)?.Task.Title;
                livePendingMerges.Add(new HibernatePendingMergeItem
                {
                    RepoId = ctx.RepoId,
                    RepoName = ctx.Config.RepositoryName,
                    TaskId = activeMergeTaskId.Value,
                    Title = mergeTitle,
                    Message = "在途原子合并/写回主目录仍在进行中，请待其完成后再关机。"
                });
            }

            totalActiveTests += activeTestCount;

            repos.Add(new HibernateRepoStatusItem
            {
                RepoId = ctx.RepoId,
                RepoName = ctx.Config.RepositoryName,
                VcsKind = ctx.EffectiveVcsKind.ToString(),
                HibernateActive = ctx.RuntimeController.HibernateActive,
                DispatchPaused = ctx.RuntimeController.DispatchPaused,
                QueuesPaused = ctx.RuntimeController.QueuesPaused,
                UserPausedTaskCount = userPausedCount,
                RunningTaskCount = runningCount,
                ActiveMergeTaskId = activeMergeTaskId,
                ActiveTestCount = activeTestCount
            });
        }

        HibernateOperationReport? lastSuspend;
        ResumeOperationReport? lastResume;
        lock (_snapshotLock)
        {
            lastSuspend = _lastSuspendReport;
            lastResume = _lastResumeReport;
        }

        List<HibernateManualStopItem> liveManualStops = hibernatedRepoCount > 0 && lastSuspend?.ManualStopRequired.Count > 0
            ? lastSuspend.ManualStopRequired
                .Where(item =>
                    hibernatedRepoIds.Contains(item.RepoId) &&
                    pausedTaskIdsByRepo.TryGetValue(item.RepoId, out HashSet<long>? pausedSet) &&
                    pausedSet.Contains(item.TaskId))
                .ToList()
            : [];

        return new HibernateStatusSnapshot
        {
            Scope = normalizedScope,
            HibernateActive = hibernatedRepoCount > 0,
            AllReposHibernated = targets.Count > 0 && hibernatedRepoCount == targets.Count,
            TotalRepoCount = targets.Count,
            HibernatedRepoCount = hibernatedRepoCount,
            UserPausedTaskCount = totalUserPaused,
            RunningTaskCount = totalRunning,
            ActiveMergeCount = totalActiveMerges,
            ActiveTestCount = totalActiveTests,
            SafeToShutdown = totalActiveMerges == 0 && totalRunning == 0 && totalActiveTests == 0 && liveManualStops.Count == 0,
            Repositories = repos,
            PendingMerges = livePendingMerges,
            ManualStopRequired = liveManualStops,
            LastSuspendReport = lastSuspend,
            LastResumeReport = lastResume
        };
    }

    private IReadOnlyList<BoardRepositoryContext> ResolveTargetContexts(string normalizedScope, string? repoId)
    {
        if (string.Equals(normalizedScope, "current", StringComparison.OrdinalIgnoreCase))
        {
            BoardRepositoryContext target = _repoManager.ResolveRequiredContext(repoId);
            return [target];
        }

        return _repoManager.GetAllLoadedContexts();
    }

    private IReadOnlyList<BoardRepositoryContext> ResolveOptionalCurrentTarget(string? repoId)
    {
        BoardRepositoryContext? target = _repoManager.TryGetContext(repoId);
        return target is null ? [] : [target];
    }

    private IHarnessAdapter? TryResolveAdapter(string adapterName)
    {
        if (string.IsNullOrWhiteSpace(adapterName))
        {
            return null;
        }

        try
        {
            return _repoManager.AdapterRegistry.Resolve(adapterName);
        }
        catch
        {
            return null;
        }
    }

    private static string NormalizeScope(string? scope)
    {
        return string.Equals(scope?.Trim(), "current", StringComparison.OrdinalIgnoreCase)
            ? "current"
            : "all";
    }

    public void Dispose()
    {
        if (Interlocked.Exchange(ref _disposed, 1) == 0)
        {
            _operationGate.RetireAndDisposeIfUnreferenced();
        }
    }
}
