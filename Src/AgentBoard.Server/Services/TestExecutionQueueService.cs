using System.Diagnostics.CodeAnalysis;
using System.Text;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Services.Presets;
using Microsoft.Extensions.Logging;

namespace AgentBoard.Server.Services;

/// <summary>
/// 全局托管测试队列服务：统一限制并发测试任务槽位，支持合并队列高优先插队但不顶替正在运行的测试，
/// 实时上报步骤进度并持久化测试并发时段，同时记录干净代码树的完整预设通过哈希供合并队列复用。
/// </summary>
public sealed class TestExecutionQueueService : ITestSlotCoordinator, ITestFailureEvidenceProvider, IAsyncDisposable
{
    private const int STEP_SNIPPET_LIMIT = 2400;

    private static readonly HashSet<string> EmptyFlakySnapshot = new(StringComparer.OrdinalIgnoreCase);

    private readonly TaskBoardService _boardService;
    private readonly IProcessRunner _processRunner;
    private readonly BoardChangeNotifier _notifier;
    private readonly ILogger<TestExecutionQueueService> _logger;
    private readonly TestDurationStatsService? _durationStats;
    private readonly TestProfilerService? _testProfiler;
    private readonly SmartTestAdvisorService _smartTestAdvisor;
    private readonly TestQueuePersistenceWorker _persistenceWorker;
    private readonly VerifiedTreeReuseService _verifiedTreeService;
    private volatile IVcsWorkspaceProvider? _vcsProvider;
    private volatile Action<long, string, string>? _workflowTestCancelHandler;
    private readonly Lock _syncRoot = new();
    private readonly List<TestQueueEntry> _queued = [];
    private readonly Dictionary<string, TestQueueEntry> _running = new(StringComparer.OrdinalIgnoreCase);
    private readonly Dictionary<string, TestQueueEntry> _allRuns = new(StringComparer.OrdinalIgnoreCase);
    private readonly Dictionary<string, long> _runEnqueueSequence = new(StringComparer.OrdinalIgnoreCase);
    private readonly LinkedList<string> _completedOrder = [];
    private readonly Dictionary<long, TestFailureEvidence> _latestFailureEvidence = [];
    private readonly Dictionary<string, TestRunFailureAnalysis> _runFailureAnalysis = new(StringComparer.OrdinalIgnoreCase);
    private readonly Dictionary<string, Task> _activeExecutionTasks = new(StringComparer.OrdinalIgnoreCase);
    private readonly System.Collections.Concurrent.ConcurrentDictionary<long, string> _lastBottleneckAdvisoryByTask = new();
    private long _nextEnqueueSequence;
    private bool _disposing;

    public TestExecutionQueueService(
        TaskBoardService boardService,
        IProcessRunner processRunner,
        BoardChangeNotifier notifier,
        ILogger<TestExecutionQueueService> logger,
        ITaskTimelineRepository? timelineRepository = null,
        ITestQueueStateRepository? stateRepository = null,
        TestDurationStatsService? durationStats = null,
        IVcsWorkspaceProvider? vcsProvider = null,
        TestProfilerService? testProfiler = null,
        SmartTestAdvisorService? smartTestAdvisor = null)
    {
        _boardService = boardService;
        _processRunner = processRunner;
        _notifier = notifier;
        _logger = logger;
        _durationStats = durationStats;
        _vcsProvider = vcsProvider;
        _testProfiler = testProfiler;
        _smartTestAdvisor = smartTestAdvisor ?? new SmartTestAdvisorService(
            boardService,
            processRunner,
            notifier,
            durationStats,
            testProfiler);
        _persistenceWorker = new TestQueuePersistenceWorker(stateRepository, timelineRepository, logger);
        _verifiedTreeService = new VerifiedTreeReuseService(boardService, processRunner, logger, _syncRoot, () => _vcsProvider);
        RestorePersistedState();
    }

    public SmartTestAdvisorService SmartTestAdvisor => _smartTestAdvisor;

    public void SetVcsProvider(IVcsWorkspaceProvider vcsProvider)
    {
        _vcsProvider = vcsProvider;
    }

    public void SetWorkflowTestCancelHandler(Action<long, string, string>? handler)
    {
        _workflowTestCancelHandler = handler;
    }

    public TestFailureEvidence? GetLatestFailureEvidence(long taskId)
    {
        lock (_syncRoot)
        {
            return _latestFailureEvidence.TryGetValue(taskId, out TestFailureEvidence? evidence)
                ? evidence
                : null;
        }
    }

    public Task<MergeConflictPrecheckResult> CheckMergeConflictsBeforeTestAsync(
        long taskId,
        string? verifyPreset,
        string? filter,
        CancellationToken cancellationToken)
        => _verifiedTreeService.CheckMergeConflictsBeforeTestAsync(taskId, verifyPreset, filter, cancellationToken);

    public TestRunRecord EnqueueTaskTestRun(
        long taskId,
        string? verifyPreset = null,
        string? filter = null,
        string? testTarget = null,
        bool fastSlot = false)
    {
        return EnqueueTaskTestRunInternal(taskId, verifyPreset, filter, testTarget, isWorkflowManaged: false, fastSlot: fastSlot);
    }

    public Task<TestRunRecord> EnqueueWorkflowManagedTestRunAsync(
        long taskId,
        string? verifyPreset = null,
        string? filter = null,
        string? testTarget = null,
        CancellationToken cancellationToken = default)
    {
        return EnqueueTaskTestRunAsyncInternal(taskId, verifyPreset, filter, testTarget, isWorkflowManaged: true, fastSlot: false, cancellationToken);
    }

    public Task<TestRunRecord> EnqueueTaskTestRunAsync(
        long taskId,
        string? verifyPreset = null,
        string? filter = null,
        string? testTarget = null,
        CancellationToken cancellationToken = default)
    {
        return EnqueueTaskTestRunAsyncInternal(taskId, verifyPreset, filter, testTarget, isWorkflowManaged: false, fastSlot: false, cancellationToken);
    }

    public Task<TestRunRecord> EnqueueTaskTestRunAsync(
        long taskId,
        string? verifyPreset,
        string? filter,
        string? testTarget,
        bool fastSlot,
        CancellationToken cancellationToken = default)
    {
        return EnqueueTaskTestRunAsyncInternal(taskId, verifyPreset, filter, testTarget, isWorkflowManaged: false, fastSlot: fastSlot, cancellationToken);
    }

    private TestRunRecord EnqueueTaskTestRunInternal(
        long taskId,
        string? verifyPreset,
        string? filter,
        string? testTarget,
        bool isWorkflowManaged,
        bool fastSlot = false)
    {
        (TaskItem task, BoardProjectConfig effectiveConfig, IReadOnlyList<TestDiagnosticItem> reloadDiagnostics, string resolvedPreset, string? normalizedFilter, string? normalizedTarget, Enum_TestRunKind kind, List<TestRunStepSpec> steps) =
            PrepareTaskTestRun(taskId, verifyPreset, filter, testTarget, isWorkflowManaged);
        return EnqueuePreparedTestRun(task, effectiveConfig, resolvedPreset, normalizedFilter, normalizedTarget, kind, steps, stepsExpanded: false, initialDiagnostics: reloadDiagnostics, isWorkflowManaged: isWorkflowManaged, fastSlot: fastSlot);
    }

    public Task<DocsOnlyShortcutResult> TryCheckDocsOnlyShortcutAsync(
        long taskId,
        string? filter,
        string? testTarget,
        CancellationToken cancellationToken)
        => _verifiedTreeService.TryCheckDocsOnlyShortcutAsync(taskId, filter, testTarget, cancellationToken);

    private async Task<TestRunRecord> EnqueueTaskTestRunAsyncInternal(
        long taskId,
        string? verifyPreset,
        string? filter,
        string? testTarget,
        bool isWorkflowManaged,
        bool fastSlot,
        CancellationToken cancellationToken)
    {
        (TaskItem task, BoardProjectConfig effectiveConfig, IReadOnlyList<TestDiagnosticItem> reloadDiagnostics, string resolvedPreset, string? normalizedFilter, string? normalizedTarget, Enum_TestRunKind kind, List<TestRunStepSpec> steps) =
            PrepareTaskTestRun(taskId, verifyPreset, filter, testTarget, isWorkflowManaged);

        await _verifiedTreeService.PrepareCandidateIfEnabledAsync(task, effectiveConfig, cancellationToken).ConfigureAwait(false);

        bool stepsExpanded = false;
        bool isFullSuiteRun = false;
        List<TestDiagnosticItem> diagnostics = [.. reloadDiagnostics];
        if (kind == Enum_TestRunKind.Preset &&
            steps.Any(s => s.ShellCommand is not null && SmartTestStepExpander.IsSmartToken(s.ShellCommand)))
        {
            (SmartTestExpansionResult expandResult, List<TestRunStepSpec> expandedSpecs, bool fullSuite) =
                await ExpandSmartStepsAsync(steps, task.WorktreePath!, effectiveConfig, task, resolvedPreset, kind, cancellationToken).ConfigureAwait(false);
            steps = expandedSpecs;
            diagnostics = expandResult.Diagnostics;
            stepsExpanded = true;
            isFullSuiteRun = fullSuite;
        }
        else
        {
            isFullSuiteRun = kind == Enum_TestRunKind.Preset &&
                TestCoverageDropGuard.IsImplicitFullSuitePreset(resolvedPreset, steps.Select(s => s.DisplayCommand ?? s.ShellCommand));
        }

        return EnqueuePreparedTestRun(task, effectiveConfig, resolvedPreset, normalizedFilter, normalizedTarget, kind, steps, stepsExpanded, initialDiagnostics: diagnostics, isWorkflowManaged: isWorkflowManaged, isFullSuiteRun: isFullSuiteRun, fastSlot: fastSlot);
    }

    private async Task<(SmartTestExpansionResult Result, List<TestRunStepSpec> Specs, bool IsFullSuiteRun)> ExpandSmartStepsAsync(
        IReadOnlyList<TestRunStepSpec> sourceSteps,
        string workingDirectory,
        BoardProjectConfig effectiveConfig,
        TaskItem? task,
        string verifyPreset,
        Enum_TestRunKind kind,
        CancellationToken cancellationToken)
    {
        List<string> rawCommands = sourceSteps
            .Select(s => s.ShellCommand ?? s.DisplayCommand)
            .ToList();
        SmartTestExpansionResult expandResult = await SmartTestStepExpander.ExpandDetailedAsync(
            rawCommands,
            workingDirectory,
            effectiveConfig,
            _processRunner,
            cancellationToken,
            _boardService.Runtime.EffectiveTestMaxCpuCores,
            vcsProvider: _vcsProvider,
            task: task,
            historicalSuiteDurationsMs: _testProfiler?.GetHistoricalSuiteMedians()).ConfigureAwait(false);
        List<TestRunStepSpec> expandedSpecs = expandResult.Steps
            .Select(TestRunStepSpec.FromExpandedVerifyStep)
            .ToList();
        bool isFullSuiteRun = expandResult.IsFullSuiteRun ||
            (!expandResult.ContainsSmartToken &&
             kind == Enum_TestRunKind.Preset &&
             TestCoverageDropGuard.IsImplicitFullSuitePreset(verifyPreset, rawCommands));
        return (expandResult, expandedSpecs, isFullSuiteRun);
    }

    private (TaskItem Task, BoardProjectConfig EffectiveConfig, IReadOnlyList<TestDiagnosticItem> ReloadDiagnostics, string ResolvedPreset, string? NormalizedFilter, string? NormalizedTarget, Enum_TestRunKind Kind, List<TestRunStepSpec> Steps) PrepareTaskTestRun(
        long taskId,
        string? verifyPreset,
        string? filter,
        string? testTarget,
        bool isWorkflowManaged)
    {
        TaskItem task = _boardService.GetTask(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        if (task.IsArchived || task.Status is Enum_TaskStatus.Done or Enum_TaskStatus.Cancelled)
        {
            throw new InvalidOperationException($"工单 #{taskId} 已处于终态或已归档（{task.Status}），禁止提交托管测试。");
        }

        if (!isWorkflowManaged && _boardService.WorkflowStateProbe?.IsWaitingVerify(task.Id) == true)
        {
            throw new InvalidOperationException($"工单 #{taskId} 当前处于工作流托管测试等待状态（WaitingVerify），禁止外部测试请求顶替或并发提交。");
        }

        if (string.IsNullOrWhiteSpace(task.WorktreePath) || !Directory.Exists(task.WorktreePath))
        {
            throw new InvalidOperationException($"工单 #{taskId} 尚未分配有效 Worktree 目录，无法托管运行测试。");
        }

        HotReloadedVerifyConfigResult reloadResult = BoardConfigHotReloader.ResolveEffectiveVerifyConfig(_boardService.Config, task.WorktreePath);
        string resolvedPreset = string.IsNullOrWhiteSpace(verifyPreset) ? task.VerifyPreset : verifyPreset.Trim();
        string? normalizedFilter = string.IsNullOrWhiteSpace(filter) ? null : filter.Trim();
        string? normalizedTarget = string.IsNullOrWhiteSpace(testTarget) ? null : testTarget.Trim();
        (Enum_TestRunKind kind, List<TestRunStepSpec> steps) = _verifiedTreeService.BuildSteps(resolvedPreset, normalizedFilter, normalizedTarget, task.WorktreePath, reloadResult.EffectiveConfig);
        return (task, reloadResult.EffectiveConfig, reloadResult.Diagnostics, resolvedPreset, normalizedFilter, normalizedTarget, kind, steps);
    }

    private TestRunRecord EnqueuePreparedTestRun(
        TaskItem task,
        BoardProjectConfig effectiveConfig,
        string resolvedPreset,
        string? normalizedFilter,
        string? normalizedTarget,
        Enum_TestRunKind kind,
        List<TestRunStepSpec> steps,
        bool stepsExpanded,
        IReadOnlyList<TestDiagnosticItem>? initialDiagnostics = null,
        bool isWorkflowManaged = false,
        bool isFullSuiteRun = false,
        bool fastSlot = false)
    {
        string runId = BuildRunId(task.Id);
        int retryTotal = task.RetryCount + task.UpstreamConflictRetryCount;
        bool isMergeLockOwner = _boardService.Runtime.MergeLockTaskId == task.Id;
        bool isFastFiltered = kind == Enum_TestRunKind.Filtered &&
            (fastSlot || !string.IsNullOrWhiteSpace(normalizedFilter) || !string.IsNullOrWhiteSpace(normalizedTarget));
        bool useFastFilteredSlot = fastSlot && kind == Enum_TestRunKind.Filtered;
        bool isFastLightweight = kind == Enum_TestRunKind.Preset && steps.Count > 0 && !VerifiedTreeReuseService.ContainsHeavyBuildOrTestStep(steps);
        int effectivePriority = isMergeLockOwner
            ? BoardCoreConsts.TEST_PRIORITY_MERGE_LOCK_BOOST + task.Priority
            : retryTotal > 0
                ? BoardCoreConsts.TEST_PRIORITY_MERGE_RETRY_BOOST
                  + (retryTotal * BoardCoreConsts.TEST_PRIORITY_MERGE_RETRY_STEP)
                  + task.Priority
                : isFastFiltered
                    ? BoardCoreConsts.TEST_PRIORITY_FAST_FILTERED_BOOST + task.Priority
                    : isFastLightweight
                        ? BoardCoreConsts.TEST_PRIORITY_FAST_LIGHTWEIGHT_BOOST + task.Priority
                        : task.Priority;
        DateTimeOffset enqueuedAtUtc = DateTimeOffset.UtcNow;
        TestQueueEntry entry = new(
            runId,
            task.Id,
            task.Title,
            kind,
            resolvedPreset,
            normalizedFilter,
            task.WorktreePath!,
            effectivePriority,
            steps,
            enqueuedAtUtc,
            isExternalSlotLease: false,
            testTarget: normalizedTarget,
            stepsExpanded: stepsExpanded,
            stepLabelRules: effectiveConfig.StepLabelRules,
            isWorkflowManaged: isWorkflowManaged,
            expectedBranchName: task.BranchName)
        {
            IsFastFilteredSlot = useFastFilteredSlot,
            IsFullSuiteRun = isFullSuiteRun ||
                (!stepsExpanded &&
                 kind == Enum_TestRunKind.Preset &&
                 !steps.Any(s => s.ShellCommand is not null && SmartTestStepExpander.IsSmartToken(s.ShellCommand)) &&
                 TestCoverageDropGuard.IsImplicitFullSuitePreset(resolvedPreset, steps.Select(s => s.DisplayCommand ?? s.ShellCommand)))
        };
        if (initialDiagnostics is { Count: > 0 })
        {
            entry.AddDiagnostics(initialDiagnostics);
        }

        TestRunRecord snapshot;
        List<TestQueueEntry> cancelledOld = [];
        bool hasExecutableMergeWork = _boardService.HasExecutableMergeWork();
        lock (_syncRoot)
        {
            if (_disposing)
            {
                entry.DisposeCancellation();
                throw new ObjectDisposedException(nameof(TestExecutionQueueService));
            }

            // 并发锁序不变量（严禁移出 _syncRoot）：
            // CancelTaskAsync 先将工单置为 Cancelled 再调用 CancelRunsForTask 获取 _syncRoot 清理排队/运行项；
            // 本处必须在持有 _syncRoot 期间读取 _boardService.GetTask(task.Id)，与取消路径构成严格 happens-before，
            // 防止已撤销/归档工单的迟到测试请求穿透入队（且 _boardService.GetTask 内部不反向获取本队列 _syncRoot，无循环锁）。
            TaskItem? latestTask = _boardService.GetTask(task.Id);
            if (latestTask is null || latestTask.IsArchived || latestTask.Status is Enum_TaskStatus.Done or Enum_TaskStatus.Cancelled)
            {
                entry.DisposeCancellation();
                throw new InvalidOperationException($"工单 #{task.Id} 已处于终态或已归档（{latestTask?.Status.ToString() ?? "不存在"}），禁止提交托管测试。");
            }

            if (!isWorkflowManaged && _boardService.WorkflowStateProbe?.IsWaitingVerify(task.Id) == true)
            {
                entry.DisposeCancellation();
                throw new InvalidOperationException($"工单 #{task.Id} 当前处于工作流托管测试等待状态（WaitingVerify），禁止外部测试请求顶替或并发提交。");
            }

            if (!isWorkflowManaged && _queued.Any(e => e.TaskId == task.Id && e.IsWorkflowManaged))
            {
                entry.DisposeCancellation();
                throw new InvalidOperationException($"工单 #{task.Id} 已有工作流托管验证测试在排队中，禁止外部测试请求顶替。");
            }

            // 同工单若有尚未开跑的旧排队测试，直接替换为最新请求；绝不顶替正在运行的测试任务。
            for (int i = _queued.Count - 1; i >= 0; i--)
            {
                TestQueueEntry existing = _queued[i];
                if (existing.TaskId == task.Id && existing.Kind != Enum_TestRunKind.MergeVerify)
                {
                    _queued.RemoveAt(i);
                    _persistenceWorker.EnqueueDeleteQueuedRun(existing.RunId);
                    existing.MarkCancelled($"已被工单 #{task.Id} 的新测试请求 {runId} 替代。");
                    existing.DisposeCancellation();
                    RecordCompletedUnderLock(existing);
                    _persistenceWorker.EnqueueRecordSpanCompleted(existing.SpanRunId, Enum_TestRunStatus.Cancelled, existing.CompletedAtUtc ?? DateTimeOffset.UtcNow);
                    cancelledOld.Add(existing);
                }
            }

            _allRuns[runId] = entry;
            _runEnqueueSequence[runId] = ++_nextEnqueueSequence;
            InsertQueuedSortedUnderLock(entry);
            _persistenceWorker.EnqueuePersistQueuedRun(entry, normalizedTarget);
            _persistenceWorker.EnqueueRecordSpanEnqueued(entry);
            PumpQueueUnderLock(hasExecutableMergeWork);
            snapshot = entry.ToRecord(GetQueuePositionUnderLock(entry.RunId));
        }

        foreach (TestQueueEntry oldEntry in cancelledOld)
        {
            oldEntry.SignalCompleted();
        }

        _notifier.NotifyChanged($"test_queue_enqueued:{task.Id}");
        return snapshot;
    }

    public async Task<T> RunWithMergeVerifySlotAsync<T>(
        long taskId,
        string taskTitle,
        string verifyPreset,
        Func<CancellationToken, Action<int, int, string>, Task<T>> action,
        CancellationToken cancellationToken)
    {
        string runId = BuildRunId(taskId, prefix: "merge");
        string resolvedPreset = string.IsNullOrWhiteSpace(verifyPreset) ? BoardCoreConsts.VERIFY_PRESET_DEFAULT : verifyPreset.Trim();
        List<TestRunStepSpec> plannedSteps = _boardService.Config
            .ResolveVerifyCommands(resolvedPreset)
            .Where(cmd => !string.IsNullOrWhiteSpace(cmd))
            .Select(cmd => new TestRunStepSpec
            {
                DisplayCommand = cmd.Trim(),
                ShellCommand = cmd.Trim()
            })
            .ToList();
        TestQueueEntry entry = new(
            runId,
            taskId,
            taskTitle,
            Enum_TestRunKind.MergeVerify,
            resolvedPreset,
            filter: null,
            workingDirectory: _boardService.Config.RepositoryRoot,
            priority: BoardCoreConsts.TEST_PRIORITY_MERGE_VERIFY,
            steps: plannedSteps,
            enqueuedAtUtc: DateTimeOffset.UtcNow,
            isExternalSlotLease: true,
            stepLabelRules: _boardService.Config.StepLabelRules);

        bool hasExecutableMergeWork = _boardService.HasExecutableMergeWork();
        lock (_syncRoot)
        {
            if (_disposing)
            {
                entry.DisposeCancellation();
                throw new ObjectDisposedException(nameof(TestExecutionQueueService));
            }

            _allRuns[runId] = entry;
            _runEnqueueSequence[runId] = ++_nextEnqueueSequence;
            InsertQueuedSortedUnderLock(entry);
            _persistenceWorker.EnqueueRecordSpanEnqueued(entry);
            PumpQueueUnderLock(hasExecutableMergeWork);
        }

        _notifier.NotifyChanged($"test_queue_merge_enqueued:{taskId}");

        bool slotAcquired = false;
        try
        {
            using CancellationTokenRegistration cancelReg = cancellationToken.Register(() =>
            {
                bool cancelledFromQueue = false;
                lock (_syncRoot)
                {
                    if (_queued.Remove(entry))
                    {
                        entry.MarkCancelled("合并验证排队期间被取消。");
                        RecordCompletedUnderLock(entry);
                        _persistenceWorker.EnqueueRecordSpanCompleted(entry.SpanRunId, Enum_TestRunStatus.Cancelled, entry.CompletedAtUtc ?? DateTimeOffset.UtcNow);
                        cancelledFromQueue = true;
                    }
                }

                if (cancelledFromQueue)
                {
                    entry.DisposeCancellation();
                    entry.SlotGrantedTcs!.TrySetCanceled(cancellationToken);
                    entry.SignalCompleted();
                    _notifier.NotifyChanged($"test_queue_cancelled:{taskId}");
                }
            });

            await entry.SlotGrantedTcs!.Task.ConfigureAwait(false);
            slotAcquired = true;

            void ReportMergeProgress(int completed, int total, string currentCommand)
            {
                lock (_syncRoot)
                {
                    entry.UpdateProgress(completed, total, currentCommand);
                }
                _notifier.NotifyChanged($"test_queue_progress:{taskId}");
            }

            T result = await action(cancellationToken, ReportMergeProgress).ConfigureAwait(false);
            await CompleteExternalLeaseAsync(entry, Enum_TestRunStatus.Succeeded, "合并队列验证执行结束。", null).ConfigureAwait(false);
            return result;
        }
        catch (OperationCanceledException) when (!slotAcquired)
        {
            throw;
        }
        catch (OperationCanceledException)
        {
            await CompleteExternalLeaseAsync(entry, Enum_TestRunStatus.Cancelled, "合并队列验证已取消。", null).ConfigureAwait(false);
            throw;
        }
        catch (Exception ex)
        {
            await CompleteExternalLeaseAsync(entry, Enum_TestRunStatus.Failed, "合并队列验证异常终止。", ex.Message).ConfigureAwait(false);
            throw;
        }
    }

    public bool TryFindReusableVerifiedTree(
        long taskId,
        string verifyPreset,
        string treeHash,
        out string? verifiedRunId)
        => _verifiedTreeService.TryFindReusableVerifiedTree(taskId, verifyPreset, treeHash, out verifiedRunId);

    public bool TryFindReusableVerifiedTree(
        long taskId,
        string verifyPreset,
        string treeHash,
        BoardProjectConfig? effectiveConfig,
        out string? verifiedRunId)
        => _verifiedTreeService.TryFindReusableVerifiedTree(taskId, verifyPreset, treeHash, effectiveConfig, out verifiedRunId);

    public bool TryFindReusableVerifiedCandidate(
        long taskId,
        string? verifyPreset,
        string? filter,
        string? testTarget,
        VcsCandidateSnapshot? candidateSnapshot,
        BoardProjectConfig? effectiveConfig,
        [NotNullWhen(true)] out PersistedVerifiedTree? matched)
        => _verifiedTreeService.TryFindReusableVerifiedCandidate(
            taskId,
            verifyPreset,
            filter,
            testTarget,
            candidateSnapshot,
            effectiveConfig,
            out matched);

    public bool TryFindReusableVerifiedCandidate(
        long taskId,
        string? verifyPreset,
        string? filter,
        string? testTarget,
        VcsCandidateSnapshot? candidateSnapshot,
        BoardProjectConfig? effectiveConfig,
        [NotNullWhen(true)] out PersistedVerifiedTree? matched,
        out string? rejectReason)
        => _verifiedTreeService.TryFindReusableVerifiedCandidate(
            taskId,
            verifyPreset,
            filter,
            testTarget,
            candidateSnapshot,
            effectiveConfig,
            out matched,
            out rejectReason);

    public bool TryGetVerifiedTreeRecord(
        long taskId,
        string? verifyPreset,
        [NotNullWhen(true)] out PersistedVerifiedTree? record)
        => _verifiedTreeService.TryGetVerifiedTreeRecord(taskId, verifyPreset, out record);

    public bool TryGetVerifiedTreeRecord(
        long taskId,
        string? verifyPreset,
        BoardProjectConfig? effectiveConfig,
        [NotNullWhen(true)] out PersistedVerifiedTree? record)
        => _verifiedTreeService.TryGetVerifiedTreeRecord(taskId, verifyPreset, effectiveConfig, out record);

    public bool HasAnyVerifiedTreeForTask(long taskId, string verifyPreset)
        => _verifiedTreeService.HasAnyVerifiedTreeForTask(taskId, verifyPreset);

    public Task<SubmitTestVerificationCheckResult> CheckTaskVerifiedForSubmitAsync(
        TaskItem task,
        CancellationToken cancellationToken)
        => _verifiedTreeService.CheckTaskVerifiedForSubmitAsync(task, cancellationToken);

    public void RecordExternalVerifyStepResult(long taskId, TestRunStepResult stepResult)
    {
        int cpuCores = _boardService.Runtime.EffectiveTestMaxCpuCores;
        bool updated = false;
        lock (_syncRoot)
        {
            TestQueueEntry? active = _running.Values
                .Where(item => item.TaskId == taskId && item.Kind == Enum_TestRunKind.MergeVerify)
                .OrderByDescending(item => item.StartedAtUtc)
                .FirstOrDefault();
            if (active is not null)
            {
                active.AppendStepResult(stepResult);
                updated = true;
            }
        }

        if (stepResult.Succeeded && stepResult.DurationMs > 0)
        {
            _durationStats?.RecordSample(stepResult.Command, cpuCores, stepResult.DurationMs);
        }

        if (updated)
        {
            _notifier.NotifyChanged($"test_queue_progress:{taskId}");
        }
    }

    public void RecordExternalVerifyProfileAndDiagnostics(
        long taskId,
        IReadOnlyList<TestDiagnosticItem> diagnostics,
        TestRunProfileSummary? profile)
    {
        bool updated = false;
        lock (_syncRoot)
        {
            TestQueueEntry? active = _running.Values
                .Where(item => item.TaskId == taskId && item.Kind == Enum_TestRunKind.MergeVerify)
                .OrderByDescending(item => item.StartedAtUtc)
                .FirstOrDefault();
            if (active is not null)
            {
                if (diagnostics.Count > 0)
                {
                    active.AddDiagnostics(diagnostics);
                    updated = true;
                }
                if (profile is not null)
                {
                    active.Profile = profile;
                    updated = true;
                }
            }
        }

        if (updated)
        {
            _notifier.NotifyChanged($"test_queue_profile:{taskId}");
        }
    }

    public string? GetActiveMergeVerifyRunId(long taskId)
    {
        lock (_syncRoot)
        {
            return _running.Values
                .Where(item => item.TaskId == taskId && item.Kind == Enum_TestRunKind.MergeVerify)
                .OrderByDescending(item => item.StartedAtUtc)
                .Select(item => item.RunId)
                .FirstOrDefault();
        }
    }

    public long? EstimatePresetDurationMs(string verifyPreset)
    {
        if (_durationStats is null)
        {
            return null;
        }

        int cpuCores = _boardService.Runtime.EffectiveTestMaxCpuCores;
        List<string> commands = _boardService.Config
            .ResolveVerifyCommands(verifyPreset)
            .Where(cmd => !string.IsNullOrWhiteSpace(cmd))
            .ToList();
        if (commands.Count == 0)
        {
            return 0;
        }

        long total = 0;
        bool any = false;
        foreach (string cmd in commands)
        {
            long? est = _durationStats.EstimateStepDurationMs(cmd, cpuCores);
            if (est.HasValue)
            {
                total += est.Value;
                any = true;
            }
        }

        return any ? total : null;
    }

    public void NotifyConcurrencyLimitChanged()
    {
        bool hasExecutableMergeWork = _boardService.HasExecutableMergeWork();
        bool startedAny;
        lock (_syncRoot)
        {
            startedAny = PumpQueueUnderLock(hasExecutableMergeWork);
        }

        if (startedAny)
        {
            _notifier.NotifyChanged("test_queue_limit_changed");
        }
    }

    public TestRunRecord? GetRun(string runId)
    {
        int cpuCores = _boardService.Runtime.EffectiveTestMaxCpuCores;
        lock (_syncRoot)
        {
            if (!_allRuns.TryGetValue(runId, out TestQueueEntry? entry))
            {
                return null;
            }

            int pos = GetQueuePositionUnderLock(entry.RunId);
            long? waitEst = pos > 0 ? ComputeQueuedWaitEstimatesUnderLock(cpuCores).GetValueOrDefault(entry.RunId) : null;
            return EnrichRecordUnderLock(entry.ToRecord(pos, _durationStats, cpuCores, waitEst));
        }
    }

    public bool HasActiveOrQueuedRunForTask(long taskId)
    {
        lock (_syncRoot)
        {
            return _running.Values.Any(item => item.TaskId == taskId) ||
                   _queued.Any(item => item.TaskId == taskId);
        }
    }

    public TestRunRecord? GetLatestRunForTask(long taskId)
    {
        int cpuCores = _boardService.Runtime.EffectiveTestMaxCpuCores;
        lock (_syncRoot)
        {
            TestQueueEntry? running = _running.Values
                .Where(item => item.TaskId == taskId)
                .OrderByDescending(item => item.StartedAtUtc)
                .FirstOrDefault();
            if (running is not null)
            {
                return EnrichRecordUnderLock(running.ToRecord(0, _durationStats, cpuCores));
            }

            for (int i = 0; i < _queued.Count; i++)
            {
                if (_queued[i].TaskId == taskId)
                {
                    long? waitEst = ComputeQueuedWaitEstimatesUnderLock(cpuCores).GetValueOrDefault(_queued[i].RunId);
                    return EnrichRecordUnderLock(_queued[i].ToRecord(i + 1, _durationStats, cpuCores, waitEst));
                }
            }

            foreach (string id in _completedOrder)
            {
                if (_allRuns.TryGetValue(id, out TestQueueEntry? item) && item.TaskId == taskId)
                {
                    return EnrichRecordUnderLock(item.ToRecord(0, _durationStats, cpuCores));
                }
            }

            return null;
        }
    }

    public async Task<TestRunRecord?> WaitForCompletionAsync(string runId, CancellationToken cancellationToken)
    {
        TestQueueEntry? entry;
        lock (_syncRoot)
        {
            if (!_allRuns.TryGetValue(runId, out entry))
            {
                return null;
            }

            if (entry.IsTerminal)
            {
                return EnrichRecordUnderLock(entry.ToRecord(0));
            }
        }

        return await entry.CompletionTcs.Task.WaitAsync(cancellationToken).ConfigureAwait(false);
    }

    public bool CancelQueuedRun(string runId, string? reason = null)
    {
        TestQueueEntry? cancelled = null;
        lock (_syncRoot)
        {
            if (!_allRuns.TryGetValue(runId, out TestQueueEntry? entry))
            {
                return false;
            }

            if (entry.Status != Enum_TestRunStatus.Queued || !_queued.Remove(entry))
            {
                return false;
            }

            _persistenceWorker.EnqueueDeleteQueuedRun(entry.RunId);
            entry.MarkCancelled(string.IsNullOrWhiteSpace(reason) ? "排队中的测试任务已被取消。" : reason.Trim());
            entry.DisposeCancellation();
            RecordCompletedUnderLock(entry);
            _persistenceWorker.EnqueueRecordSpanCompleted(entry.SpanRunId, Enum_TestRunStatus.Cancelled, entry.CompletedAtUtc ?? DateTimeOffset.UtcNow);
            cancelled = entry;
        }

        cancelled.SlotGrantedTcs?.TrySetCanceled();
        cancelled.SignalCompleted();
        _notifier.NotifyChanged($"test_queue_cancelled:{cancelled.TaskId}");
        NotifyWorkflowCancelledIfNeeded(cancelled, cancelled.Summary ?? "排队中的工作流托管测试任务已被人工取消。", "回调处理工作流托管测试取消事件失败");
        return true;
    }

    public int CancelRunsForTask(long taskId, string? reason = null)
    {
        (int totalCancelled, _) = CancelRunsForTaskCore(taskId, reason);
        return totalCancelled;
    }

    public async Task<int> CancelRunsForTaskAsync(
        long taskId,
        string? reason = null,
        TimeSpan? waitRunningTimeout = null,
        CancellationToken cancellationToken = default)
    {
        (int totalCancelled, List<Task> runningTasks) = CancelRunsForTaskCore(taskId, reason);
        await WaitForRunningCancellationsAsync(
            runningTasks,
            waitRunningTimeout ?? TimeSpan.FromSeconds(10),
            $"等待工单 #{taskId} 运行中测试中止退出超时",
            cancellationToken).ConfigureAwait(false);

        if (totalCancelled > 0)
        {
            await FlushPersistenceAsync(cancellationToken).ConfigureAwait(false);
        }

        return totalCancelled;
    }

    private (int TotalCancelled, List<Task> RunningWaitTasks) CancelRunsForTaskCore(long taskId, string? reason)
    {
        string effectiveReason = string.IsNullOrWhiteSpace(reason)
            ? $"工单 #{taskId} 的托管测试任务已被取消。"
            : reason.Trim();
        List<TestQueueEntry> cancelledQueued = [];
        List<TestQueueEntry> runningToCancel = [];
        List<TestQueueEntry> callbacksToTrigger = [];

        lock (_syncRoot)
        {
            for (int i = _queued.Count - 1; i >= 0; i--)
            {
                TestQueueEntry queuedEntry = _queued[i];
                if (queuedEntry.TaskId != taskId)
                {
                    continue;
                }

                _queued.RemoveAt(i);
                if (!queuedEntry.IsExternalSlotLease)
                {
                    _persistenceWorker.EnqueueDeleteQueuedRun(queuedEntry.RunId);
                }

                queuedEntry.MarkCancelled(effectiveReason);
                queuedEntry.DisposeCancellation();
                RecordCompletedUnderLock(queuedEntry);
                _persistenceWorker.EnqueueRecordSpanCompleted(queuedEntry.SpanRunId, Enum_TestRunStatus.Cancelled, queuedEntry.CompletedAtUtc ?? DateTimeOffset.UtcNow);
                cancelledQueued.Add(queuedEntry);
            }

            foreach (TestQueueEntry runningEntry in _running.Values)
            {
                if (runningEntry.TaskId != taskId || runningEntry.IsExternalSlotLease)
                {
                    continue;
                }

                if (runningEntry.ReserveCancellation(effectiveReason))
                {
                    callbacksToTrigger.Add(runningEntry);
                }

                runningToCancel.Add(runningEntry);
            }

            _latestFailureEvidence.Remove(taskId);
        }

        // 严禁在持有 _syncRoot 期间触发 RunCancellation.Cancel()，在锁外执行取消回调。
        foreach (TestQueueEntry runningEntry in callbacksToTrigger)
        {
            runningEntry.TriggerCancellationCallbacks();
        }

        SignalCancelledQueuedEntries(cancelledQueued, effectiveReason, "回调处理工作流托管测试取消事件失败");

        if (cancelledQueued.Count > 0 || runningToCancel.Count > 0)
        {
            _notifier.NotifyChanged($"test_queue_cancelled:{taskId}");
        }

        List<Task> runningWaitTasks = runningToCancel.Select(e => (Task)e.CompletionTcs.Task).ToList();
        return (cancelledQueued.Count + runningToCancel.Count, runningWaitTasks);
    }

    /// <summary>
    /// 全局/单仓休眠挂起时调用：优雅中止当前正在运行的托管测试进程并释放并发测试槽，
    /// 标记对应测试运行为 Cancelled（备注“休眠挂起”）；绝不修改工单状态为 Failed，
    /// 也不触碰工作区或 InPlaceBackup 备份，且绝不强杀正在执行中的合并验证外部租约（MergeVerify）。
    /// </summary>
    public Task<int> SuspendRunningTestsForHibernateAsync(CancellationToken cancellationToken = default)
        => SuspendRunningTestsForHibernateAsync(reason: null, waitRunningTimeout: null, cancellationToken: cancellationToken);

    public async Task<int> SuspendRunningTestsForHibernateAsync(
        string? reason,
        TimeSpan? waitRunningTimeout,
        CancellationToken cancellationToken = default)
    {
        string effectiveReason = string.IsNullOrWhiteSpace(reason)
            ? "休眠挂起：已优雅中止运行与排队中的托管测试并释放测试槽。"
            : reason.Trim();
        List<TestQueueEntry> cancelledQueued = [];
        List<TestQueueEntry> runningToCancel = [];
        List<TestQueueEntry> callbacksToTrigger = [];

        lock (_syncRoot)
        {
            for (int i = _queued.Count - 1; i >= 0; i--)
            {
                TestQueueEntry queuedEntry = _queued[i];
                if (queuedEntry.IsExternalSlotLease)
                {
                    continue;
                }

                _queued.RemoveAt(i);
                _persistenceWorker.EnqueueDeleteQueuedRun(queuedEntry.RunId);
                queuedEntry.MarkCancelled(effectiveReason);
                queuedEntry.DisposeCancellation();
                RecordCompletedUnderLock(queuedEntry);
                _persistenceWorker.EnqueueRecordSpanCompleted(queuedEntry.SpanRunId, Enum_TestRunStatus.Cancelled, queuedEntry.CompletedAtUtc ?? DateTimeOffset.UtcNow);
                cancelledQueued.Add(queuedEntry);
            }

            foreach (TestQueueEntry runningEntry in _running.Values)
            {
                if (runningEntry.IsExternalSlotLease)
                {
                    continue;
                }

                if (runningEntry.ReserveCancellation(effectiveReason))
                {
                    callbacksToTrigger.Add(runningEntry);
                }

                runningToCancel.Add(runningEntry);
            }
        }

        foreach (TestQueueEntry runningEntry in callbacksToTrigger)
        {
            runningEntry.TriggerCancellationCallbacks();
        }

        SignalCancelledQueuedEntries(cancelledQueued, effectiveReason, "休眠取消排队中工作流托管测试回调失败");

        if (cancelledQueued.Count == 0 && runningToCancel.Count == 0)
        {
            return 0;
        }

        _notifier.NotifyChanged("test_queue_suspended_for_hibernate");

        await WaitForRunningCancellationsAsync(
            runningToCancel.Select(e => (Task)e.CompletionTcs.Task).ToList(),
            waitRunningTimeout ?? TimeSpan.FromSeconds(10),
            $"休眠挂起等待 {runningToCancel.Count} 个运行中托管测试中止退出超时",
            cancellationToken).ConfigureAwait(false);

        await FlushPersistenceAsync(cancellationToken).ConfigureAwait(false);
        return cancelledQueued.Count + runningToCancel.Count;
    }

    private void SignalCancelledQueuedEntries(
        IReadOnlyList<TestQueueEntry> cancelledQueued,
        string reason,
        string callbackErrorLabel)
    {
        foreach (TestQueueEntry q in cancelledQueued)
        {
            q.SlotGrantedTcs?.TrySetCanceled();
            q.SignalCompleted();
            NotifyWorkflowCancelledIfNeeded(q, reason, callbackErrorLabel);
        }
    }

    private void NotifyWorkflowCancelledIfNeeded(TestQueueEntry entry, string reason, string callbackErrorLabel)
    {
        if (!entry.IsWorkflowManaged && _boardService.WorkflowStateProbe?.IsWaitingVerify(entry.TaskId) != true)
        {
            return;
        }

        try
        {
            _workflowTestCancelHandler?.Invoke(entry.TaskId, entry.RunId, reason);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "{Label}（TaskId={TaskId}, RunId={RunId}）", callbackErrorLabel, entry.TaskId, entry.RunId);
        }
    }

    private async Task WaitForRunningCancellationsAsync(
        IReadOnlyList<Task> runningTasks,
        TimeSpan timeout,
        string timeoutWarningPrefix,
        CancellationToken cancellationToken)
    {
        if (runningTasks.Count == 0)
        {
            return;
        }

        Task waitAll = Task.WhenAll(runningTasks);
        try
        {
            if (timeout > TimeSpan.Zero && timeout != Timeout.InfiniteTimeSpan)
            {
                await waitAll.WaitAsync(timeout, cancellationToken).ConfigureAwait(false);
            }
            else
            {
                await waitAll.WaitAsync(cancellationToken).ConfigureAwait(false);
            }
        }
        catch (TimeoutException)
        {
            _logger.LogWarning("{Prefix}（>{TimeoutMs}ms），继续后续流程。", timeoutWarningPrefix, timeout.TotalMilliseconds);
        }
        catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
        {
            // 运行任务以取消状态收尾，属于预期行为。
        }
    }

    private int GetEffectiveMaxConcurrentTestRuns()
    {
        if ((_vcsProvider is not null && !_vcsProvider.Capabilities.SupportsParallelTest) ||
            _boardService.Runtime.UsesInPlaceWorkspace)
        {
            return 1;
        }

        return Math.Max(BoardCoreConsts.MIN_CONCURRENT_TEST_RUNS, _boardService.Runtime.EffectiveMaxConcurrentTestRuns);
    }

    /// <summary>
    /// 轻量只读获取当前正在执行的测试任务数（纯内存 O(1)，不触发磁盘诊断或 SmartTest 目录探测）。
    /// </summary>
    public int ActiveCount
    {
        get
        {
            lock (_syncRoot)
            {
                return _running.Count;
            }
        }
    }

    public TestQueueSnapshot GetSnapshot()
    {
        int cpuCores = _boardService.Runtime.EffectiveTestMaxCpuCores;
        lock (_syncRoot)
        {
            Dictionary<string, long?> waitEstimates = ComputeQueuedWaitEstimatesUnderLock(cpuCores);

            List<TestRunRecord> running = _running.Values
                .OrderBy(item => item.StartedAtUtc)
                .Select(item => EnrichRecordUnderLock(item.ToRecord(0, _durationStats, cpuCores)))
                .ToList();

            List<TestRunRecord> queued = _queued
                .Select((item, idx) => EnrichRecordUnderLock(item.ToRecord(idx + 1, _durationStats, cpuCores, waitEstimates.GetValueOrDefault(item.RunId))))
                .ToList();

            List<TestRunRecord> recentCompleted = [];
            foreach (string id in _completedOrder)
            {
                if (_allRuns.TryGetValue(id, out TestQueueEntry? item))
                {
                    recentCompleted.Add(EnrichRecordUnderLock(item.ToRecord(0, _durationStats, cpuCores)));
                }
            }

            List<TestDiagnosticItem> snapshotDiagnostics = BuildSnapshotDiagnosticsUnderLock();

            return new TestQueueSnapshot
            {
                MaxConcurrentTestRuns = GetEffectiveMaxConcurrentTestRuns(),
                ActiveCount = running.Count,
                QueuedCount = queued.Count,
                QueuesPaused = _boardService.Runtime.QueuesPaused,
                Running = running,
                Queued = queued,
                RecentCompleted = recentCompleted,
                Diagnostics = snapshotDiagnostics
            };
        }
    }

    private List<TestDiagnosticItem> BuildSnapshotDiagnosticsUnderLock()
    {
        List<TestDiagnosticItem> list = [];
        if (_boardService.Runtime.HibernateActive)
        {
            list.Add(new TestDiagnosticItem
            {
                Code = "QUEUES_PAUSED_HIBERNATE",
                Severity = "Warning",
                Title = "当前处于全局休眠状态，队列已暂停",
                Message = "托管测试与合并交付队列已随全局休眠挂起，恢复前不会拉取排队项执行。",
                Suggestion = "请在看板顶部点击「恢复全部」解除休眠并恢复队列。"
            });
        }
        else if (_boardService.Runtime.QueuesPaused)
        {
            list.Add(new TestDiagnosticItem
            {
                Code = "QUEUES_PAUSED",
                Severity = "Warning",
                Title = "当前仓库合并与测试队列已暂停（queuesPaused=true）",
                Message = "队列处于暂停状态，排队中的托管测试与合并交付任务不会被拉取执行。",
                Suggestion = "请在队列浮层点击「恢复队列」，或调用 PUT /api/runtime {\"queuesPaused\":false} 恢复。"
            });
        }

        HotReloadedVerifyConfigResult reload = BoardConfigHotReloader.ResolveEffectiveVerifyConfig(_boardService.Config, _boardService.Config.RepositoryRoot);
        foreach (TestDiagnosticItem diag in reload.Diagnostics)
        {
            if (string.Equals(diag.Severity, "Warning", StringComparison.OrdinalIgnoreCase) ||
                string.Equals(diag.Severity, "Error", StringComparison.OrdinalIgnoreCase))
            {
                list.Add(diag);
            }
        }

        BoardProjectConfig cfg = reload.EffectiveConfig;
        bool usesSmartToken = cfg.VerifyCommands.Any(SmartTestStepExpander.IsSmartToken)
            || cfg.VerifyPresets.Values.Any(cmds => cmds.Any(SmartTestStepExpander.IsSmartToken));
        if (usesSmartToken && cfg.SmartTest is null && string.IsNullOrWhiteSpace(cfg.SmartTestConfigPath))
        {
            bool canAutoDetect = cfg.AutoDetectSmartTestWhenUnconfigured
                && SmartTestPresetResolver.DetectProvider(cfg.RepositoryRoot) is not null;
            if (!canAutoDetect)
            {
                list.Add(new TestDiagnosticItem
                {
                    Code = "SMART_TEST_UNCONFIGURED_FALLBACK",
                    Severity = "Warning",
                    Title = "已声明 @smart-test 但未配置 smartTest 规则",
                    Message = "当前仓库验证命令包含 @smart-test，但未配置 smartTest 或 smartTestConfigPath，测试将退化为全量单进程执行。",
                    Suggestion = "打开「测试画像与分片」一键扫描生成 SmartTest.json，或在 smartTest 中设置 preset: \"auto\"。"
                });
            }
        }

        if (_completedOrder.First is { Value: string latestId } &&
            _allRuns.TryGetValue(latestId, out TestQueueEntry? latestEntry))
        {
            foreach (TestDiagnosticItem diag in latestEntry.Diagnostics)
            {
                if ((string.Equals(diag.Severity, "Warning", StringComparison.OrdinalIgnoreCase) ||
                     string.Equals(diag.Severity, "Error", StringComparison.OrdinalIgnoreCase)) &&
                    !list.Any(existing =>
                        string.Equals(existing.Code, diag.Code, StringComparison.OrdinalIgnoreCase) &&
                        string.Equals(existing.StepCommand, diag.StepCommand, StringComparison.OrdinalIgnoreCase)))
                {
                    list.Add(diag);
                }
            }
        }

        return list;
    }

    public SmartTestConfigHealthSnapshot GetConfigHealthSnapshot() =>
        _smartTestAdvisor.GetConfigHealthSnapshot();

    public TestProfilerRadarReport GetProfilerRadar(int topCount = 15, int recentRunsLimit = 15)
    {
        SmartTestConfigHealthSnapshot health = _smartTestAdvisor.GetConfigHealthSnapshot();

        List<TestDiagnosticItem> extraDiagnostics;
        lock (_syncRoot)
        {
            extraDiagnostics = BuildSnapshotDiagnosticsUnderLock();
        }

        if (_testProfiler is null)
        {
            return new TestProfilerRadarReport
            {
                GeneratedAtUtc = DateTimeOffset.UtcNow,
                ActiveDiagnostics = extraDiagnostics,
                ConfigHealth = health
            };
        }

        return _testProfiler.GetRepositoryRadar(topCount, recentRunsLimit, health, extraDiagnostics);
    }

    public TestRunProfileSummary? GetRunProfile(string runId)
    {
        if (string.IsNullOrWhiteSpace(runId))
        {
            return null;
        }

        lock (_syncRoot)
        {
            if (_allRuns.TryGetValue(runId.Trim(), out TestQueueEntry? entry) && entry.Profile is not null)
            {
                return entry.Profile;
            }
        }

        return _testProfiler?.GetRunProfile(runId.Trim());
    }

    public Task<SmartTestPreviewResult> PreviewSmartTestAsync(
        string? preset = null,
        IReadOnlyList<string>? changedPaths = null,
        bool forceFull = false,
        CancellationToken cancellationToken = default) =>
        _smartTestAdvisor.PreviewSmartTestAsync(preset, changedPaths, forceFull, cancellationToken);

    public SmartTestAutoDraftResult GenerateSmartTestDraft(
        string? preset = null,
        bool writeFile = false,
        string? outputPath = null) =>
        _smartTestAdvisor.GenerateSmartTestDraft(preset, writeFile, outputPath);

    private Dictionary<string, long?> ComputeQueuedWaitEstimatesUnderLock(int cpuCores)
    {
        Dictionary<string, long?> result = new(StringComparer.OrdinalIgnoreCase);
        if (_queued.Count == 0 || _durationStats is null)
        {
            return result;
        }

        int slots = GetEffectiveMaxConcurrentTestRuns();
        List<long> slotFreeAtMs = [];
        foreach (TestQueueEntry runningItem in _running.Values)
        {
            TestRunRecord rec = runningItem.ToRecord(0, _durationStats, cpuCores);
            if (!rec.EstimatedRemainingMs.HasValue)
            {
                // 当前运行中的任务没有历史样本时，无法可靠估算后续排队等待时间。
                return result;
            }
            slotFreeAtMs.Add(Math.Max(0, rec.EstimatedRemainingMs.Value));
        }

        while (slotFreeAtMs.Count < slots)
        {
            slotFreeAtMs.Add(0);
        }

        foreach (TestQueueEntry queuedItem in _queued)
        {
            slotFreeAtMs.Sort();
            long waitMs = slotFreeAtMs[0];
            result[queuedItem.RunId] = waitMs;

            TestRunRecord rec = queuedItem.ToRecord(0, _durationStats, cpuCores);
            if (!rec.EstimatedTotalMs.HasValue)
            {
                // 队列前序存在无历史样本的任务，后续排队 ETA 不再继续虚估。
                break;
            }
            slotFreeAtMs[0] = waitMs + Math.Max(1_000, rec.EstimatedTotalMs.Value);
        }

        return result;
    }

    private async Task CompleteExternalLeaseAsync(TestQueueEntry entry, Enum_TestRunStatus finalStatus, string summary, string? error)
    {
        bool hasExecutableMergeWork = _boardService.HasExecutableMergeWork();
        DateTimeOffset endedAtUtc;
        lock (_syncRoot)
        {
            _running.Remove(entry.RunId);
            entry.MarkCompleted(finalStatus, summary, error, reusableForMerge: false);
            endedAtUtc = entry.CompletedAtUtc ?? DateTimeOffset.UtcNow;
            RecordCompletedUnderLock(entry);
            _persistenceWorker.EnqueueRecordSpanCompleted(entry.SpanRunId, finalStatus, endedAtUtc);
            PumpQueueUnderLock(hasExecutableMergeWork);
        }

        entry.DisposeCancellation();
        await FlushPersistenceAsync(CancellationToken.None).ConfigureAwait(false);
        entry.SignalCompleted();
        _notifier.NotifyChanged($"test_queue_completed:{entry.TaskId}", _boardService.Config.RepositoryId);
    }

    private bool PumpQueueUnderLock(bool hasExecutableMergeWork)
    {
        if (_disposing)
        {
            return false;
        }

        int limit = GetEffectiveMaxConcurrentTestRuns();
        bool queuesPaused = _boardService.Runtime.QueuesPaused || _boardService.Runtime.HibernateActive;
        long? activeMergeTaskId = _boardService.Runtime.ActiveMergeTaskId;
        long? mergeLockTaskId = _boardService.Runtime.MergeLockTaskId;
        bool startedAny = false;

        bool hasHighPriorityDemand = HasHighPriorityTestDemandUnderLock(mergeLockTaskId);
        bool supportsParallelTest = SupportsConcurrentTestExecutionUnderLock();
        bool hasFastLaneOccupied = supportsParallelTest && _running.Values.Any(r => r.IsFastFilteredSlot);
        bool canOpenFastExtraLane = supportsParallelTest && !queuesPaused && !hasExecutableMergeWork && !hasHighPriorityDemand && limit > 0
            && (hasFastLaneOccupied || _queued.Any(q => q.IsFastFilteredSlot));
        int effectiveLoopCap = canOpenFastExtraLane ? limit + 1 : limit;

        while (_running.Count < effectiveLoopCap && _queued.Count > 0)
        {
            int nextIndex = FindNextEligibleIndexUnderLock(
                limit,
                queuesPaused,
                activeMergeTaskId,
                mergeLockTaskId,
                hasExecutableMergeWork);
            if (nextIndex < 0)
            {
                break;
            }

            TestQueueEntry next = _queued[nextIndex];
            _queued.RemoveAt(nextIndex);

            if (!next.IsExternalSlotLease && !_verifiedTreeService.TryValidateTaskLeaseSync(next, out _, out string? leaseReason))
            {
                _persistenceWorker.EnqueueDeleteQueuedRun(next.RunId);
                next.MarkCancelled(leaseReason!);
                next.DisposeCancellation();
                RecordCompletedUnderLock(next);
                _persistenceWorker.EnqueueRecordSpanCompleted(next.SpanRunId, Enum_TestRunStatus.Cancelled, next.CompletedAtUtc ?? DateTimeOffset.UtcNow);
                next.SignalCompleted();
                TestQueueEntry stale = next;
                _ = Task.Run(() =>
                {
                    try
                    {
                        _notifier.NotifyChanged($"test_queue_cancelled:{stale.TaskId}");
                    }
                    catch (Exception ex)
                    {
                        _logger.LogWarning(ex, "异步通知过期排队测试取消失败（TaskId={TaskId}, RunId={RunId}）", stale.TaskId, stale.RunId);
                    }
                });
                continue;
            }

            next.MarkRunning();
            _running[next.RunId] = next;
            startedAny = true;

            if (!next.IsExternalSlotLease)
            {
                _persistenceWorker.EnqueueDeleteQueuedRun(next.RunId);
            }

            _persistenceWorker.EnqueueRecordSpanStarted(next);

            if (next.IsExternalSlotLease)
            {
                next.SlotGrantedTcs!.TrySetResult(true);
            }
            else
            {
                string trackedRunId = next.RunId;
                Task execTask = Task.Run(() => ExecuteManagedTestEntryTrackedAsync(next));
                _activeExecutionTasks[trackedRunId] = execTask;
            }
        }

        return startedAny;
    }

    private async Task ExecuteManagedTestEntryTrackedAsync(TestQueueEntry entry)
    {
        try
        {
            await ExecuteManagedTestEntryAsync(entry).ConfigureAwait(false);
        }
        finally
        {
            lock (_syncRoot)
            {
                _activeExecutionTasks.Remove(entry.RunId);
            }
        }
    }

    private int FindNextEligibleIndexUnderLock(
        int totalSlots,
        bool queuesPaused,
        long? activeMergeTaskId,
        long? mergeLockTaskId,
        bool hasExecutableMergeWork)
    {
        int bestIndex = -1;
        long bestRank = long.MinValue;

        for (int i = 0; i < _queued.Count; i++)
        {
            TestQueueEntry item = _queued[i];
            if (!CanStartEntryUnderLock(item, totalSlots, queuesPaused, activeMergeTaskId, mergeLockTaskId, hasExecutableMergeWork))
            {
                continue;
            }

            long rank = ComputeEffectiveDispatchRank(item, mergeLockTaskId);
            if (rank > bestRank)
            {
                bestRank = rank;
                bestIndex = i;
            }
        }

        return bestIndex;
    }

    private bool CanStartEntryUnderLock(
        TestQueueEntry item,
        int totalSlots,
        bool queuesPaused,
        long? activeMergeTaskId,
        long? mergeLockTaskId,
        bool hasExecutableMergeWork)
    {
        if (queuesPaused)
        {
            return item.IsExternalSlotLease
                && activeMergeTaskId.HasValue
                && item.TaskId == activeMergeTaskId.Value;
        }

        if (!item.IsExternalSlotLease)
        {
            TaskItem? queuedTask = _boardService.GetTask(item.TaskId);
            if (queuedTask is not null &&
                queuedTask.Status == Enum_TaskStatus.Waiting &&
                queuedTask.WaitKind == Enum_WaitKind.UserPaused)
            {
                return false;
            }
        }

        if (IsMergeVerifyEntry(item))
        {
            return true;
        }

        if (mergeLockTaskId.HasValue && item.TaskId == mergeLockTaskId.Value)
        {
            return true;
        }

        bool hasHighPriorityDemand = HasHighPriorityTestDemandUnderLock(mergeLockTaskId);
        if (item.IsFastFilteredSlot)
        {
            if (CanUseExtraFastFilteredLaneUnderLock(totalSlots, queuesPaused, mergeLockTaskId, hasExecutableMergeWork))
            {
                return true;
            }
            // 若快道已被占用或当前存在合并需求，则回落到普通槽位排队上限检查
        }

        int normalSlotLimit = TestSlotAllocationPolicy.ComputeNormalTestSlotLimit(
            totalSlots,
            queuesPaused: false,
            hasHighPriorityDemand,
            hasExecutableMergeWork);
        int runningNormalCount = CountRunningNormalTestsUnderLock(mergeLockTaskId);
        int maxTotalForNonFast = SupportsConcurrentTestExecutionUnderLock() &&
            _running.Values.Any(r => r.IsFastFilteredSlot) &&
            !hasHighPriorityDemand &&
            !hasExecutableMergeWork
            ? totalSlots + 1
            : totalSlots;
        return runningNormalCount < normalSlotLimit && _running.Count < maxTotalForNonFast;
    }

    private bool SupportsConcurrentTestExecutionUnderLock()
    {
        return !_boardService.Runtime.UsesInPlaceWorkspace &&
               (_vcsProvider is null || _vcsProvider.Capabilities.SupportsParallelTest);
    }

    private bool CanUseExtraFastFilteredLaneUnderLock(
        int totalSlots,
        bool queuesPaused,
        long? mergeLockTaskId,
        bool hasExecutableMergeWork)
    {
        if (!SupportsConcurrentTestExecutionUnderLock() || queuesPaused || hasExecutableMergeWork || totalSlots <= 0)
        {
            return false;
        }

        if (HasHighPriorityTestDemandUnderLock(mergeLockTaskId))
        {
            return false;
        }

        if (_running.Count > totalSlots)
        {
            return false;
        }

        return !_running.Values.Any(r => r.IsFastFilteredSlot);
    }

    private bool HasHighPriorityTestDemandUnderLock(long? mergeLockTaskId)
    {
        if (_queued.Any(IsMergeVerifyEntry) || _running.Values.Any(IsMergeVerifyEntry))
        {
            return true;
        }

        if (mergeLockTaskId.HasValue &&
            (_queued.Any(item => item.TaskId == mergeLockTaskId.Value) ||
             _running.Values.Any(item => item.TaskId == mergeLockTaskId.Value)))
        {
            return true;
        }

        return false;
    }

    private int CountRunningNormalTestsUnderLock(long? mergeLockTaskId)
    {
        int count = 0;
        foreach (TestQueueEntry running in _running.Values)
        {
            if (IsHighPriorityEntry(running, mergeLockTaskId) || running.IsFastFilteredSlot)
            {
                continue;
            }

            count++;
        }

        return count;
    }

    private static bool IsHighPriorityEntry(TestQueueEntry entry, long? mergeLockTaskId)
    {
        return IsMergeVerifyEntry(entry) || (mergeLockTaskId.HasValue && entry.TaskId == mergeLockTaskId.Value);
    }

    public StepResourceBudget ResolveDynamicResourceBudget(long taskId, bool isMergeVerify)
    {
        int configuredCores = _boardService.Runtime.EffectiveTestMaxCpuCores;
        bool defaultBelowNormal = _boardService.Config.TestUseBelowNormalPriority;
        long? mergeLockTaskId = _boardService.Runtime.MergeLockTaskId;

        lock (_syncRoot)
        {
            int runningTotal = Math.Max(1, _running.Count);
            int runningHighPriority = 0;
            foreach (TestQueueEntry item in _running.Values)
            {
                if (IsHighPriorityEntry(item, mergeLockTaskId))
                {
                    runningHighPriority++;
                }
            }

            bool isCurrentHighPriority = isMergeVerify || (mergeLockTaskId.HasValue && taskId == mergeLockTaskId.Value);
            return TestSlotAllocationPolicy.ResolveDynamicBudget(
                configuredCores,
                defaultBelowNormal,
                runningTotal,
                runningHighPriority,
                isCurrentHighPriority);
        }
    }

    private static bool IsMergeVerifyEntry(TestQueueEntry entry)
    {
        return entry.IsExternalSlotLease || entry.Kind == Enum_TestRunKind.MergeVerify;
    }

    private static long ComputeEffectiveDispatchRank(TestQueueEntry item, long? mergeLockTaskId)
    {
        if (IsMergeVerifyEntry(item))
        {
            return BoardCoreConsts.TEST_PRIORITY_MERGE_VERIFY + item.Priority;
        }

        if (mergeLockTaskId.HasValue && item.TaskId == mergeLockTaskId.Value)
        {
            return BoardCoreConsts.TEST_PRIORITY_MERGE_LOCK_BOOST + item.Priority;
        }

        return item.Priority;
    }

    private bool ShouldYieldForHigherPriorityWork(TestQueueEntry entry)
    {
        if (IsMergeVerifyEntry(entry))
        {
            return false;
        }

        long? mergeLockTaskId = _boardService.Runtime.MergeLockTaskId;
        if (mergeLockTaskId.HasValue && entry.TaskId == mergeLockTaskId.Value)
        {
            return false;
        }

        bool hasExecutableMergeWork = _boardService.HasExecutableMergeWork();
        lock (_syncRoot)
        {
            int limit = GetEffectiveMaxConcurrentTestRuns();
            bool queuesPaused = _boardService.Runtime.QueuesPaused || _boardService.Runtime.HibernateActive;
            long? latestMergeLockTaskId = _boardService.Runtime.MergeLockTaskId;
            if (latestMergeLockTaskId.HasValue && entry.TaskId == latestMergeLockTaskId.Value)
            {
                return false;
            }

            bool hasHighPriorityDemand = HasHighPriorityTestDemandUnderLock(latestMergeLockTaskId);
            if (entry.IsFastFilteredSlot)
            {
                return queuesPaused || hasHighPriorityDemand || hasExecutableMergeWork;
            }
            int runningNormalCount = CountRunningNormalTestsUnderLock(latestMergeLockTaskId);
            return TestSlotAllocationPolicy.ShouldYieldNormalTest(
                limit,
                runningNormalCount,
                queuesPaused,
                hasHighPriorityDemand,
                hasExecutableMergeWork);
        }
    }

    private async Task ExecuteManagedTestEntryAsync(TestQueueEntry entry)
    {
        bool finalized = false;
        StringBuilder fullLog = entry.LogBuffer;
        try
        {
            CancellationToken runToken = entry.GetRunCancellationToken();
            if (entry.IsRunCancellationRequested || runToken.IsCancellationRequested)
            {
                await CompleteCancelledManagedEntryAsync(entry, entry.CancelReason ?? $"工单 #{entry.TaskId} 的托管测试已被取消。", logPath: null).ConfigureAwait(false);
                finalized = true;
                return;
            }

            (bool preLeaseValid, TaskItem? entryTask, string? preLeaseReason) =
                await _verifiedTreeService.ValidateTaskLeaseAsync(entry, runToken).ConfigureAwait(false);
            if (!preLeaseValid)
            {
                await CompleteCancelledManagedEntryAsync(entry, preLeaseReason ?? $"工单 #{entry.TaskId} 工作区租约失效，已取消残留测试。", logPath: null).ConfigureAwait(false);
                finalized = true;
                return;
            }

            _notifier.NotifyChanged($"test_queue_started:{entry.TaskId}");

            HotReloadedVerifyConfigResult reloadResult = BoardConfigHotReloader.ResolveEffectiveVerifyConfig(_boardService.Config, entry.WorkingDirectory);
            BoardProjectConfig effectiveConfig = reloadResult.EffectiveConfig;

            List<TestRunStepResult> stepResults = entry.AccumulatedStepResults;
            List<ExpandedVerifyStep> runnerSteps = entry.Steps.Select(s => s.ToExpandedVerifyStep()).ToList();
            bool allSucceeded = true;
            bool wasCancelled = false;
            string? failureMessage = null;
            bool profilingEnabled = effectiveConfig.EnableTestProfiling && (effectiveConfig.SmartTest?.Profiling?.Enabled ?? true);

            try
            {
                if (!entry.PreStateCaptured)
                {
                    fullLog.AppendLine($"[TestRun] RunId={entry.RunId} Task=#{entry.TaskId} Kind={entry.Kind} Preset={entry.VerifyPreset} Filter={entry.Filter ?? "-"}");
                    fullLog.AppendLine($"[Worktree] {entry.WorkingDirectory}");
                    if (reloadResult.Diagnostics.Count > 0)
                    {
                        lock (_syncRoot)
                        {
                            entry.AddDiagnostics(reloadResult.Diagnostics);
                        }
                    }

                    if (entry.Kind == Enum_TestRunKind.Preset)
                    {
                        (bool preClean, string? preCommitHash, string? preTreeHash) = await _verifiedTreeService.CaptureWorktreeTreeStateAsync(entry.WorkingDirectory, entryTask, runToken).ConfigureAwait(false);
                        entry.PreClean = preClean;
                        entry.CommitHash = preCommitHash;
                        entry.TreeHash = preTreeHash;
                        fullLog.AppendLine($"[GitBefore] clean={preClean} commit={preCommitHash ?? "-"} tree={preTreeHash ?? "-"}");
                    }

                    if (!entry.StepsExpanded && entry.Steps.Any(s => s.ShellCommand is not null && SmartTestStepExpander.IsSmartToken(s.ShellCommand)))
                    {
                        (SmartTestExpansionResult expandResult, List<TestRunStepSpec> expandedSpecs, bool fullSuite) =
                            await ExpandSmartStepsAsync(entry.Steps, entry.WorkingDirectory, effectiveConfig, entryTask, entry.VerifyPreset, entry.Kind, runToken).ConfigureAwait(false);
                        lock (_syncRoot)
                        {
                            entry.ReplaceSteps(expandedSpecs);
                            entry.AddDiagnostics(expandResult.Diagnostics);
                            entry.IsFullSuiteRun = fullSuite;
                        }
                        effectiveConfig = expandResult.EffectiveConfig;
                        profilingEnabled = effectiveConfig.EnableTestProfiling && (effectiveConfig.SmartTest?.Profiling?.Enabled ?? true);
                        runnerSteps = expandResult.Steps;
                        fullLog.AppendLine($"[SmartTest] 已按改动面展开为 {expandedSpecs.Count} 个步骤（{expandResult.ModeSummary ?? "标准模式"}）。");
                    }
                    else if (entry.StepsExpanded)
                    {
                        fullLog.AppendLine($"[SmartTest] 已复用入队前按改动面展开的 {entry.Steps.Count} 个步骤。");
                    }

                    List<TestDiagnosticItem> diagnosticsSnapshot;
                    lock (_syncRoot)
                    {
                        diagnosticsSnapshot = [.. entry.Diagnostics];
                    }

                    foreach (TestDiagnosticItem diag in diagnosticsSnapshot)
                    {
                        fullLog.AppendLine($"[Diagnostic:{diag.Code}] {diag.Title} - {diag.Message}");
                    }

                    entry.PreStateCaptured = true;
                }
                else
                {
                    fullLog.AppendLine();
                    fullLog.AppendLine($"[Resume] 合并队列已排空，从步骤 {entry.NextStepIndex + 1}/{entry.Steps.Count} 继续执行。");
                }

                int totalSteps = entry.Steps.Count;
                string reportTempRoot = Path.Combine(effectiveConfig.ResolveTestReportsRootPath(), entry.RunId);

                VerifyBatchRunOutcome outcome = await VerifyStepBatchRunner.RunAsync(new VerifyBatchRunRequest
                {
                    Steps = runnerSteps,
                    StartStepIndex = entry.NextStepIndex,
                    WorkingDirectory = entry.WorkingDirectory,
                    Config = effectiveConfig,
                    EffectiveTestMaxCpuCores = _boardService.Runtime.EffectiveTestMaxCpuCores,
                    ResolveDynamicResourceBudget = () => ResolveDynamicResourceBudget(entry.TaskId, isMergeVerify: false),
                    ProcessRunner = _processRunner,
                    CancellationToken = runToken,
                    FailFastInBatch = effectiveConfig.VerifyFailFastInBatch,
                    OutputSnippetMaxLength = STEP_SNIPPET_LIMIT,
                    ReportTempRootDirectory = reportTempRoot,
                    EnableTestReportCollection = profilingEnabled,
                    ExtraReportGlobs = effectiveConfig.SmartTest?.Profiling?.ExtraReportGlobs,
                    ShouldYieldBeforeBatch = _ => ShouldYieldForHigherPriorityWork(entry),
                    OnBatchStarting = (activeNumbers, batchDisplay) =>
                    {
                        int completedSoFar = activeNumbers.Count > 0 ? activeNumbers[0] - 1 : 0;
                        lock (_syncRoot)
                        {
                            entry.UpdateProgress(completedSoFar, totalSteps, batchDisplay, activeNumbers);
                        }
                        _notifier.NotifyChanged($"test_queue_progress:{entry.TaskId}");
                    },
                    AppendLogLine = line => fullLog.AppendLine(line),
                    OnStepCommitted = (stepResult, _) =>
                    {
                        stepResults.Add(stepResult);
                        if (stepResult.Succeeded && stepResult.DurationMs > 0)
                        {
                            _durationStats?.RecordSample(
                                stepResult.Command,
                                _boardService.Runtime.EffectiveTestMaxCpuCores,
                                stepResult.DurationMs);
                        }
                    },
                    OnBatchCompleted = (completedCount, total, batchDisplay) =>
                    {
                        entry.NextStepIndex = completedCount;
                        lock (_syncRoot)
                        {
                            entry.StepResults = [.. stepResults];
                            entry.UpdateProgress(completedCount, total, batchDisplay);
                        }
                        _notifier.NotifyChanged($"test_queue_progress:{entry.TaskId}");
                    }
                }).ConfigureAwait(false);

                if (outcome.Yielded)
                {
                    await YieldEntryAtStepBoundaryAsync(entry, outcome.NextStepIndex, totalSteps).ConfigureAwait(false);
                    finalized = true;
                    return;
                }

                if (!outcome.Succeeded)
                {
                    allSucceeded = false;
                    failureMessage = outcome.FailureMessage;
                }
            }
            catch (OperationCanceledException) when (runToken.IsCancellationRequested || entry.IsRunCancellationRequested)
            {
                wasCancelled = true;
                failureMessage = entry.CancelReason ?? $"工单 #{entry.TaskId} 的托管测试任务在执行期间被取消。";
                fullLog.AppendLine($"[Cancelled] {failureMessage}");
            }
            catch (Exception ex)
            {
                if (runToken.IsCancellationRequested || entry.IsRunCancellationRequested)
                {
                    wasCancelled = true;
                    failureMessage = entry.CancelReason ?? $"工单 #{entry.TaskId} 的托管测试任务在执行期间被取消。";
                    fullLog.AppendLine($"[Cancelled] {failureMessage}");
                }
                else
                {
                    allSucceeded = false;
                    failureMessage = $"托管测试执行出现异常：{ex.Message}";
                    fullLog.AppendLine($"[Exception] {ex}");
                    _logger.LogError(ex, "托管测试 {RunId}（工单 #{TaskId}）执行异常", entry.RunId, entry.TaskId);
                }
            }

            if (wasCancelled || entry.IsRunCancellationRequested)
            {
                string cancelReason = entry.CancelReason ?? failureMessage ?? $"工单 #{entry.TaskId} 的托管测试任务已被取消。";
                string? cancelLogPath = _persistenceWorker.TryPersistLogFile(_boardService.Config, entry.RunId, fullLog.ToString());
                await CompleteCancelledManagedEntryAsync(entry, cancelReason, cancelLogPath).ConfigureAwait(false);
                finalized = true;
                return;
            }

            bool reusableForMerge = false;
            string? verifiedTreeHash = null;
            string? verifiedCommitHash = null;
            bool coverageDropTripped = false;
            try
            {
                if (allSucceeded && entry.Kind == Enum_TestRunKind.Preset && entry.PreClean && !string.IsNullOrWhiteSpace(entry.TreeHash))
                {
                    (reusableForMerge, verifiedTreeHash, verifiedCommitHash) = await _verifiedTreeService
                        .EvaluatePostRunTreeReusabilityAsync(entry, entryTask, fullLog, runToken)
                        .ConfigureAwait(false);
                }

                long? fullBaselineCases = entry.IsFullSuiteRun ? _testProfiler?.GetFullSuiteBaselineCases() : null;
                CoverageDropEvaluation dropEval = await TestCoverageDropGuard.EvaluateAsync(
                    _processRunner,
                    effectiveConfig,
                    runnerSteps,
                    stepResults,
                    entry.IsFullSuiteRun,
                    profilingEnabled,
                    allSucceeded,
                    fullBaselineCases,
                    entry.WorkingDirectory,
                    entryTask,
                    _vcsProvider,
                    runToken).ConfigureAwait(false);
                coverageDropTripped = dropEval.Tripped;
                if (dropEval.Tripped)
                {
                    allSucceeded = false;
                    reusableForMerge = false;
                    verifiedTreeHash = null;
                    verifiedCommitHash = null;
                    failureMessage = dropEval.FailureMessage;
                    if (dropEval.Diagnostic is not null)
                    {
                        lock (_syncRoot)
                        {
                            entry.AddDiagnostics([dropEval.Diagnostic]);
                        }
                        fullLog.AppendLine($"[Diagnostic:{dropEval.Diagnostic.Code}] {dropEval.Diagnostic.Title} - {dropEval.Diagnostic.Message}");
                    }
                }
            }
            catch (OperationCanceledException) when (runToken.IsCancellationRequested || entry.IsRunCancellationRequested)
            {
                string cancelReason = entry.CancelReason ?? $"工单 #{entry.TaskId} 的托管测试任务在后置校验阶段被取消。";
                fullLog.AppendLine($"[Cancelled] {cancelReason}");
                string? cancelLogPath = _persistenceWorker.TryPersistLogFile(_boardService.Config, entry.RunId, fullLog.ToString());
                await CompleteCancelledManagedEntryAsync(entry, cancelReason, cancelLogPath).ConfigureAwait(false);
                finalized = true;
                return;
            }

            if (entry.IsRunCancellationRequested || runToken.IsCancellationRequested)
            {
                string cancelReason = entry.CancelReason ?? $"工单 #{entry.TaskId} 的托管测试任务已被取消。";
                fullLog.AppendLine($"[Cancelled] {cancelReason}");
                string? cancelLogPath = _persistenceWorker.TryPersistLogFile(_boardService.Config, entry.RunId, fullLog.ToString());
                await CompleteCancelledManagedEntryAsync(entry, cancelReason, cancelLogPath).ConfigureAwait(false);
                finalized = true;
                return;
            }

            // 第三层归属校验：写入已验证缓存或失败证据前再次核验工单非终态且租约未漂移；漂移立即按 Cancelled 结单。
            (bool postLeaseValid, _, string? postLeaseReason) =
                await _verifiedTreeService.ValidateTaskLeaseAsync(entry, CancellationToken.None).ConfigureAwait(false);
            if (!postLeaseValid)
            {
                string driftReason = postLeaseReason ?? $"工单 #{entry.TaskId} 工作区租约已漂移，取消本次托管测试结果。";
                fullLog.AppendLine($"[LeaseDrift] {driftReason}（禁止写入已验证代码树缓存与失败证据）");
                string? driftLogPath = _persistenceWorker.TryPersistLogFile(_boardService.Config, entry.RunId, fullLog.ToString());
                await CompleteCancelledManagedEntryAsync(entry, driftReason, driftLogPath).ConfigureAwait(false);
                finalized = true;
                return;
            }

            // 严格在调用 _testProfiler.RecordRunResults 之前采样历史双态波动 Flaky 快照，
            // 彻底杜绝“历史一直绿、本轮首败”被当场计入 Flaky 后误判重试。
            IReadOnlySet<string> priorKnownFlakyKeys = _testProfiler?.GetKnownFlakySnapshotBeforeRecord()
                ?? EmptyFlakySnapshot;

            TestRunProfileSummary? capturedProfile = null;
            if (_testProfiler is not null && profilingEnabled && stepResults.Count > 0)
            {
                long totalWallMs = entry.StartedAtUtc.HasValue
                    ? Math.Max(1, (long)(DateTimeOffset.UtcNow - entry.StartedAtUtc.Value).TotalMilliseconds)
                    : stepResults.Sum(s => Math.Max(0, s.DurationMs));
                int defaultCores = _boardService.Runtime.EffectiveTestMaxCpuCores > 0
                    ? _boardService.Runtime.EffectiveTestMaxCpuCores
                    : Math.Max(1, CpuTopologyHelper.GetSystemTopology().Count);
                List<TestDiagnosticItem> initialDiagnosticsSnapshot;
                lock (_syncRoot)
                {
                    initialDiagnosticsSnapshot = [.. entry.Diagnostics];
                }

                TestRunProfileSummary profile = _testProfiler.RecordRunResults(new TestRunProfileInput
                {
                    RunId = entry.RunId,
                    TaskId = entry.TaskId,
                    VerifyPreset = entry.VerifyPreset,
                    IsFullSuiteRun = entry.IsFullSuiteRun && !coverageDropTripped,
                    ExcludedFromBaseline = coverageDropTripped,
                    TotalWallDurationMs = totalWallMs,
                    DefaultAllocatedCores = defaultCores,
                    Steps = stepResults,
                    StepLabelRules = effectiveConfig.StepLabelRules,
                    ProfilingConfig = effectiveConfig.SmartTest?.Profiling,
                    InitialDiagnostics = initialDiagnosticsSnapshot
                });
                capturedProfile = profile;
                lock (_syncRoot)
                {
                    entry.Profile = profile;
                    entry.AddDiagnostics(profile.Diagnostics);
                }

                if (profile.TotalCases > 0)
                {
                    string slowestHint = profile.TopSlowSuites.Count > 0
                        ? $" | Top1={profile.TopSlowSuites[0].SuiteKey}({profile.TopSlowSuites[0].LatestDurationMs / 1000.0:F1}s)"
                        : string.Empty;
                    fullLog.AppendLine($"[Profile] 用例={profile.TotalCases}（通过 {profile.PassedCases}/失败 {profile.FailedCases}）| 有效并行度={profile.EffectiveParallelism:F2}x（效率 {profile.ParallelismEfficiencyRatio * 100:F0}%）{slowestHint}");
                }

                foreach (TestDiagnosticItem diag in profile.Diagnostics)
                {
                    if (string.Equals(diag.Severity, "Warning", StringComparison.OrdinalIgnoreCase) ||
                        string.Equals(diag.Severity, "Error", StringComparison.OrdinalIgnoreCase))
                    {
                        fullLog.AppendLine($"[Diagnostic:{diag.Code}] {diag.Title} - {diag.Message}");
                    }
                }
            }

            List<TestDiagnosticItem> bottleneckAdvisories = capturedProfile?.Diagnostics
                .Where(static d =>
                    string.Equals(d.Code, "SLOW_TEST_CLASS_BOTTLENECK", StringComparison.OrdinalIgnoreCase) ||
                    string.Equals(d.Code, "SLOW_TEST_CASE_ADVISORY", StringComparison.OrdinalIgnoreCase))
                .ToList() ?? [];

            if (bottleneckAdvisories.Count > 0 && entry.TaskId > 0)
            {
                string advisorySig = string.Join(
                    "|",
                    bottleneckAdvisories
                        .Select(d => $"{d.Code}:{d.Title}")
                        .OrderBy(s => s, StringComparer.OrdinalIgnoreCase));
                bool isDuplicateForTask = _lastBottleneckAdvisoryByTask.TryGetValue(entry.TaskId, out string? prevSig)
                    && string.Equals(prevSig, advisorySig, StringComparison.OrdinalIgnoreCase);
                if (!isDuplicateForTask)
                {
                    _lastBottleneckAdvisoryByTask[entry.TaskId] = advisorySig;
                    try
                    {
                        string noticeMessage = $"[TestBottleneckAdvisory] 托管测试（{entry.RunId}）发现 {bottleneckAdvisories.Count} 项耗时短板提示：{string.Join("；", bottleneckAdvisories.Select(d => d.Title))}";
                        string noticeDetail = string.Join(
                            Environment.NewLine,
                            bottleneckAdvisories.Select(d =>
                                string.IsNullOrWhiteSpace(d.Suggestion)
                                    ? $"[{d.Code}] {d.Title}：{d.Message}"
                                    : $"[{d.Code}] {d.Title}：{d.Message} 建议：{d.Suggestion}"));
                        _boardService.AppendTaskNotice(entry.TaskId, noticeMessage, noticeDetail);
                    }
                    catch (Exception ex)
                    {
                        _logger.LogWarning(ex, "写入托管测试耗时短板提示事件失败（RunId={RunId}, TaskId={TaskId}），已降级忽略", entry.RunId, entry.TaskId);
                    }
                }
            }

            string fullLogText = fullLog.ToString();
            TestRunFailureAnalysis? failureAnalysis = allSucceeded
                ? null
                : AnalyzeRunFailure(stepResults, coverageDropTripped, failureMessage, fullLogText, priorKnownFlakyKeys);
            TestFailureEvidence? capturedFailureEvidence = null;
            if (!allSucceeded)
            {
                IReadOnlyList<string> discoveredRoots = VerifiedTreeReuseService.MergeDiscoveredTestRoots(
                    _boardService.Config.RepositoryRoot,
                    entry.WorkingDirectory,
                    effectiveConfig.SmartTest);
                capturedFailureEvidence = TestFailureEvidenceExtractor.Extract(
                    entry.RunId,
                    entry.TaskId,
                    entry.TreeHash,
                    entry.WorkingDirectory,
                    _boardService.Config.RepositoryRoot,
                    stepResults,
                    fullLogText,
                    discoveredRoots);
            }

            string? logPath = _persistenceWorker.TryPersistLogFile(_boardService.Config, entry.RunId, fullLogText);
            string summary = allSucceeded
                ? (reusableForMerge
                    ? $"全部 {stepResults.Count} 步验证通过（代码树干净，合并队列变基无代码文件冲突时将直接复用本次结果）。"
                    : $"全部 {stepResults.Count} 步测试验证通过。")
                : failureMessage ?? "托管测试未通过。";
            if (allSucceeded && bottleneckAdvisories.Count > 0)
            {
                summary = $"{summary}\n[性能短板提示] 发现 {bottleneckAdvisories.Count} 项慢测试观察项（{string.Join("、", bottleneckAdvisories.Select(d => d.Code))}），详情见诊断明细或测试雷达。";
            }

            Enum_TestRunStatus finalStatus = allSucceeded ? Enum_TestRunStatus.Succeeded : Enum_TestRunStatus.Failed;
            string? presetCommandHash = allSucceeded && reusableForMerge && !string.IsNullOrWhiteSpace(verifiedTreeHash)
                ? VerifiedTreeReuseService.ComputePresetCommandHash(effectiveConfig, entry.VerifyPreset)
                : null;
            bool hasExecutableMergeWork = _boardService.HasExecutableMergeWork();
            DateTimeOffset endedAtUtc;
            TestRunRecord completedRecord;
            lock (_syncRoot)
            {
                _running.Remove(entry.RunId);
                entry.LogFilePath = logPath;
                entry.StepResults = [.. stepResults];
                entry.MarkCompleted(finalStatus, summary, allSucceeded ? null : failureMessage, reusableForMerge);
                endedAtUtc = entry.CompletedAtUtc ?? DateTimeOffset.UtcNow;

                if (failureAnalysis is not null)
                {
                    _runFailureAnalysis[entry.RunId] = failureAnalysis;
                }
                else
                {
                    _runFailureAnalysis.Remove(entry.RunId);
                }

                if (allSucceeded)
                {
                    _latestFailureEvidence.Remove(entry.TaskId);
                    if (reusableForMerge && !string.IsNullOrWhiteSpace(verifiedTreeHash))
                    {
                        long currentSeq = _runEnqueueSequence.GetValueOrDefault(entry.RunId);
                        if (_verifiedTreeService.TryRecordVerifiedTreeUnderLock(
                                entry.TaskId,
                                entry.VerifyPreset,
                                verifiedTreeHash,
                                verifiedCommitHash,
                                presetCommandHash,
                                entry.RunId,
                                currentSeq,
                                out string presetKey,
                                out DateTimeOffset verifiedAtUtc))
                        {
                            _persistenceWorker.EnqueuePersistVerifiedTree(
                                entry.TaskId,
                                presetKey,
                                verifiedTreeHash,
                                verifiedCommitHash,
                                entry.RunId,
                                verifiedAtUtc,
                                presetCommandHash);
                        }
                    }
                }
                else if (capturedFailureEvidence is not null)
                {
                    _latestFailureEvidence[entry.TaskId] = capturedFailureEvidence;
                }

                RecordCompletedUnderLock(entry);
                _persistenceWorker.EnqueueRecordSpanCompleted(entry.SpanRunId, finalStatus, endedAtUtc);
                PumpQueueUnderLock(hasExecutableMergeWork);
                completedRecord = EnrichRecordUnderLock(entry.ToRecord(0));
            }

            entry.DisposeCancellation();
            await FlushPersistenceAsync(CancellationToken.None).ConfigureAwait(false);
            entry.CompletionTcs.TrySetResult(completedRecord);
            _notifier.NotifyChanged($"test_queue_completed:{entry.TaskId}", _boardService.Config.RepositoryId);
            finalized = true;
        }
        catch (OperationCanceledException)
        {
            if (!finalized)
            {
                string cancelReason = entry.CancelReason ?? $"工单 #{entry.TaskId} 的托管测试任务已被取消。";
                fullLog.AppendLine($"[Cancelled] {cancelReason}");
                string? cancelLogPath = _persistenceWorker.TryPersistLogFile(_boardService.Config, entry.RunId, fullLog.ToString());
                await CompleteCancelledManagedEntryAsync(entry, cancelReason, cancelLogPath).ConfigureAwait(false);
                finalized = true;
            }
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "托管测试 {RunId}（工单 #{TaskId}）出现未捕获异常，已强制回收并发槽位", entry.RunId, entry.TaskId);
            if (!finalized)
            {
                fullLog.AppendLine($"[FatalException] {ex}");
                string fatalLogText = fullLog.ToString();
                TestRunFailureAnalysis fatalAnalysis = AnalyzeRunFailure(
                    entry.AccumulatedStepResults,
                    coverageDropTripped: false,
                    ex.Message,
                    fatalLogText,
                    EmptyFlakySnapshot);
                string? errLogPath = _persistenceWorker.TryPersistLogFile(_boardService.Config, entry.RunId, fatalLogText);
                bool hasExecutableMergeWorkOnError = _boardService.HasExecutableMergeWork();
                DateTimeOffset endedAtUtc;
                TestRunRecord fatalRecord;
                lock (_syncRoot)
                {
                    _running.Remove(entry.RunId);
                    entry.LogFilePath = errLogPath;
                    entry.StepResults = [.. entry.AccumulatedStepResults];
                    entry.MarkCompleted(Enum_TestRunStatus.Failed, $"托管测试异常终止：{ex.Message}", ex.Message, reusableForMerge: false);
                    _runFailureAnalysis[entry.RunId] = fatalAnalysis;
                    endedAtUtc = entry.CompletedAtUtc ?? DateTimeOffset.UtcNow;
                    RecordCompletedUnderLock(entry);
                    _persistenceWorker.EnqueueRecordSpanCompleted(entry.SpanRunId, Enum_TestRunStatus.Failed, endedAtUtc);
                    PumpQueueUnderLock(hasExecutableMergeWorkOnError);
                    fatalRecord = EnrichRecordUnderLock(entry.ToRecord(0));
                }

                entry.DisposeCancellation();
                await FlushPersistenceAsync(CancellationToken.None).ConfigureAwait(false);
                entry.CompletionTcs.TrySetResult(fatalRecord);
                _notifier.NotifyChanged($"test_queue_completed:{entry.TaskId}", _boardService.Config.RepositoryId);
                finalized = true;
            }
        }
        finally
        {
            if (!finalized)
            {
                await CompleteCancelledManagedEntryAsync(
                    entry,
                    entry.CancelReason ?? $"工单 #{entry.TaskId} 的托管测试异常提前退出，已强制释放槽位。",
                    logPath: null).ConfigureAwait(false);
            }
        }
    }

    private async Task CompleteCancelledManagedEntryAsync(TestQueueEntry entry, string reason, string? logPath)
    {
        bool hasExecutableMergeWork = _boardService.HasExecutableMergeWork();
        DateTimeOffset endedAtUtc;
        lock (_syncRoot)
        {
            _running.Remove(entry.RunId);
            if (!string.IsNullOrWhiteSpace(logPath))
            {
                entry.LogFilePath = logPath;
            }
            entry.StepResults = [.. entry.AccumulatedStepResults];
            entry.MarkCancelled(reason);
            endedAtUtc = entry.CompletedAtUtc ?? DateTimeOffset.UtcNow;
            RecordCompletedUnderLock(entry);
            _persistenceWorker.EnqueueRecordSpanCompleted(entry.SpanRunId, Enum_TestRunStatus.Cancelled, endedAtUtc);
            PumpQueueUnderLock(hasExecutableMergeWork);
        }

        entry.DisposeCancellation();
        await FlushPersistenceAsync(CancellationToken.None).ConfigureAwait(false);
        entry.SignalCompleted();
        _notifier.NotifyChanged($"test_queue_cancelled:{entry.TaskId}");
    }

    private async Task YieldEntryAtStepBoundaryAsync(TestQueueEntry entry, int nextStepIndex, int totalSteps)
    {
        DateTimeOffset yieldedAtUtc = DateTimeOffset.UtcNow;
        string previousSpanId = entry.SpanRunId;
        string waitReason = _boardService.Runtime.HibernateActive
            ? $"休眠挂起暂停（已完成 {nextStepIndex}/{totalSteps} 步，恢复后自动继续）"
            : _boardService.Runtime.QueuesPaused
                ? $"热更新局部排空暂停（已完成 {nextStepIndex}/{totalSteps} 步，稍后自动恢复）"
                : $"已让路给高优先合并队列（已完成 {nextStepIndex}/{totalSteps} 步，排空后自动续跑）";

        entry.LogBuffer.AppendLine();
        entry.LogBuffer.AppendLine($"[Yield] {waitReason}");

        // 先通过后台串行 Channel 落盘本轮 Yielded 时段，再将内存状态切回 Queued，避免调用方看到 Queued 时段尚未写入。
        lock (_syncRoot)
        {
            _persistenceWorker.EnqueueRecordSpanCompleted(previousSpanId, Enum_TestRunStatus.Yielded, yieldedAtUtc);
        }
        await FlushPersistenceAsync(CancellationToken.None).ConfigureAwait(false);

        bool hasExecutableMergeWork = _boardService.HasExecutableMergeWork();
        bool cancelledDuringYield = false;
        lock (_syncRoot)
        {
            if (entry.IsRunCancellationRequested || _disposing)
            {
                cancelledDuringYield = true;
                string cancelReason = entry.CancelReason ?? $"工单 #{entry.TaskId} 的托管测试在让步边界期间被取消。";
                _running.Remove(entry.RunId);
                entry.StepResults = [.. entry.AccumulatedStepResults];
                entry.MarkCancelled(cancelReason);
                RecordCompletedUnderLock(entry);
                _persistenceWorker.EnqueueRecordSpanCompleted(entry.SpanRunId, Enum_TestRunStatus.Cancelled, entry.CompletedAtUtc ?? DateTimeOffset.UtcNow);
                PumpQueueUnderLock(hasExecutableMergeWork);
            }
            else
            {
                _running.Remove(entry.RunId);
                entry.StepResults = [.. entry.AccumulatedStepResults];
                entry.MarkYieldedToQueue(nextStepIndex, waitReason);
                InsertQueuedSortedUnderLock(entry);
                _persistenceWorker.EnqueuePersistQueuedRun(entry, entry.TestTarget);
                _persistenceWorker.EnqueueRecordSpanEnqueued(entry, yieldedAtUtc);
                PumpQueueUnderLock(hasExecutableMergeWork);
            }
        }

        if (cancelledDuringYield)
        {
            entry.DisposeCancellation();
            await FlushPersistenceAsync(CancellationToken.None).ConfigureAwait(false);
            entry.SignalCompleted();
            _notifier.NotifyChanged($"test_queue_cancelled:{entry.TaskId}");
            return;
        }

        _notifier.NotifyChanged($"test_queue_yielded:{entry.TaskId}");
    }

    private void InsertQueuedSortedUnderLock(TestQueueEntry entry)
    {
        int insertIndex = _queued.Count;
        for (int i = 0; i < _queued.Count; i++)
        {
            TestQueueEntry current = _queued[i];
            if (entry.Priority > current.Priority)
            {
                insertIndex = i;
                break;
            }
        }

        _queued.Insert(insertIndex, entry);
    }

    private int GetQueuePositionUnderLock(string runId)
    {
        for (int i = 0; i < _queued.Count; i++)
        {
            if (string.Equals(_queued[i].RunId, runId, StringComparison.OrdinalIgnoreCase))
            {
                return i + 1;
            }
        }

        return 0;
    }

    private void RecordCompletedUnderLock(TestQueueEntry entry)
    {
        _completedOrder.AddFirst(entry.RunId);
        while (_completedOrder.Count > BoardCoreConsts.DEFAULT_TEST_QUEUE_RECENT_HISTORY_LIMIT)
        {
            string oldest = _completedOrder.Last!.Value;
            _completedOrder.RemoveLast();
            if (!_running.ContainsKey(oldest) && !_queued.Any(q => string.Equals(q.RunId, oldest, StringComparison.OrdinalIgnoreCase)))
            {
                _allRuns.Remove(oldest);
                _runEnqueueSequence.Remove(oldest);
                _runFailureAnalysis.Remove(oldest);
            }
        }
    }

    private TestRunRecord EnrichRecordUnderLock(TestRunRecord record)
    {
        if (_runFailureAnalysis.TryGetValue(record.RunId, out TestRunFailureAnalysis? analysis))
        {
            return record.WithFailureAnalysis(
                analysis.FailedCases,
                analysis.HasCompileError,
                analysis.AllFailuresKnownFlakyPriorToRun,
                analysis.PriorFlakyMatchedCases);
        }

        return record;
    }

    public static TestRunFailureAnalysis AnalyzeRunFailure(
        IReadOnlyList<TestRunStepResult> stepResults,
        bool coverageDropTripped,
        string? failureMessage,
        string? fullLogText,
        IReadOnlySet<string> priorKnownFlakyKeys)
    {
        List<TestRunFailedCaseSummary> allFailedCases = [];
        HashSet<string> seenCaseKeys = new(StringComparer.OrdinalIgnoreCase);

        foreach (TestRunStepResult step in stepResults)
        {
            if (step.CollectedReport is null || step.CollectedReport.Cases.Count == 0)
            {
                continue;
            }

            foreach (ParsedTestCaseResult tc in step.CollectedReport.Cases)
            {
                if (!string.Equals(tc.Outcome, "Failed", StringComparison.OrdinalIgnoreCase))
                {
                    continue;
                }

                string suite = string.IsNullOrWhiteSpace(tc.SuiteKey) ? "default" : tc.SuiteKey.Trim();
                string name = tc.CaseName?.Trim() ?? string.Empty;
                string caseKey = TestProfilerService.BuildFlakyCaseKey(suite, name);
                if (!seenCaseKeys.Add(caseKey))
                {
                    continue;
                }

                allFailedCases.Add(new TestRunFailedCaseSummary
                {
                    SuiteKey = suite,
                    CaseName = name,
                    ErrorFirstLine = TestRunRecord.ExtractFirstErrorLine(tc.ErrorSummary, TestRunRecord.MAX_FAILED_CASE_LINE_CHARS)
                });
            }
        }

        bool hasCompileError = TestRunRecord.DetectHasCompileError(stepResults, failureMessage, fullLogText);
        List<TestRunFailedCaseSummary> topFailedCases = allFailedCases
            .Take(TestRunRecord.MAX_FAILED_CASES_TOP)
            .ToList();

        List<string> matchedPriorFlaky = [];
        foreach (TestRunFailedCaseSummary fc in allFailedCases)
        {
            if (priorKnownFlakyKeys.Contains(fc.CaseKey))
            {
                matchedPriorFlaky.Add(fc.CaseKey);
            }
        }

        // 5 重 Fail-Closed 判定：
        // 1) 无编译错误且非覆盖率骤降拦截；
        // 2) StepResults.Count > 0 且至少存在 1 个失败/非零步骤；
        // 3) 所有非零步均产出了结构化报告（CollectedReports > 0 && TotalCases > 0 && FailedCases > 0）；
        // 4) 1 <= 全部失败用例总数 <= 5（FailedCases.Count == 0 恒为 false）；
        // 5) 全部失败用例 100% 命中运行前采样的历史 Flaky 快照。
        List<TestRunStepResult> nonZeroSteps = stepResults
            .Where(static s => s.ExitCode != 0 || !s.Succeeded)
            .ToList();
        bool allNonZeroStepsHaveStructuredFailures = nonZeroSteps.Count > 0 &&
            nonZeroSteps.All(static s =>
                s.CollectedReport is not null &&
                s.CollectedReport.Cases.Count > 0 &&
                s.CollectedReport.Cases.Any(static c => string.Equals(c.Outcome, "Failed", StringComparison.OrdinalIgnoreCase)));

        bool allFailuresKnownFlakyPriorToRun =
            !coverageDropTripped &&
            !hasCompileError &&
            stepResults.Count > 0 &&
            allNonZeroStepsHaveStructuredFailures &&
            allFailedCases.Count >= 1 &&
            allFailedCases.Count <= 5 &&
            matchedPriorFlaky.Count == allFailedCases.Count;

        return new TestRunFailureAnalysis(
            topFailedCases,
            hasCompileError,
            allFailuresKnownFlakyPriorToRun,
            matchedPriorFlaky);
    }

    public sealed record TestRunFailureAnalysis(
        IReadOnlyList<TestRunFailedCaseSummary> FailedCases,
        bool HasCompileError,
        bool AllFailuresKnownFlakyPriorToRun,
        IReadOnlyList<string> PriorFlakyMatchedCases);

    private static string BuildRunId(long taskId, string prefix = "t")
    {
        return $"{prefix}{taskId}-{DateTimeOffset.UtcNow:HHmmss}-{Guid.NewGuid().ToString("N")[..6]}";
    }

    private void RestorePersistedState()
    {
        _persistenceWorker.RestorePersistedState(
            _boardService,
            _syncRoot,
            _verifiedTreeService,
            entry =>
            {
                _allRuns[entry.RunId] = entry;
                _runEnqueueSequence[entry.RunId] = ++_nextEnqueueSequence;
                InsertQueuedSortedUnderLock(entry);
            },
            hasExecutableMergeWork => PumpQueueUnderLock(hasExecutableMergeWork));
    }

    public Task FlushPersistenceAsync(CancellationToken cancellationToken = default)
        => _persistenceWorker.FlushAsync(cancellationToken);

    public async ValueTask DisposeAsync()
    {
        const string shutdownReason = "测试队列服务停机卸载，已优雅取消运行与排队中的托管测试。";
        List<TestQueueEntry> cancelledQueued = [];
        List<TestQueueEntry> callbacksToTrigger = [];
        List<Task> activeTasksSnapshot;

        lock (_syncRoot)
        {
            if (!_disposing)
            {
                _disposing = true;
                for (int i = _queued.Count - 1; i >= 0; i--)
                {
                    TestQueueEntry queuedEntry = _queued[i];
                    _queued.RemoveAt(i);
                    queuedEntry.MarkCancelled(shutdownReason);
                    queuedEntry.DisposeCancellation();
                    RecordCompletedUnderLock(queuedEntry);
                    cancelledQueued.Add(queuedEntry);
                }

                foreach (TestQueueEntry runningEntry in _running.Values)
                {
                    if (runningEntry.ReserveCancellation(shutdownReason))
                    {
                        callbacksToTrigger.Add(runningEntry);
                    }
                }
            }

            activeTasksSnapshot = [.. _activeExecutionTasks.Values];
        }

        foreach (TestQueueEntry runningEntry in callbacksToTrigger)
        {
            runningEntry.TriggerCancellationCallbacks();
        }

        // 停机卸载阶段不触发工作流业务失败回调，仅解除排队项等待
        foreach (TestQueueEntry q in cancelledQueued)
        {
            q.SlotGrantedTcs?.TrySetCanceled();
            q.SignalCompleted();
        }

        if (activeTasksSnapshot.Count > 0)
        {
            await WaitForRunningCancellationsAsync(
                activeTasksSnapshot,
                TimeSpan.FromSeconds(5),
                $"停机卸载等待 {activeTasksSnapshot.Count} 个运行中托管测试任务排空超时",
                CancellationToken.None).ConfigureAwait(false);
        }

        await _persistenceWorker.DisposeAsync().ConfigureAwait(false);
    }
}
