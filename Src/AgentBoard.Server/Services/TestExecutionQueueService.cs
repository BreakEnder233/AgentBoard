using System.Collections.Concurrent;
using System.Diagnostics;
using System.Diagnostics.CodeAnalysis;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Threading.Channels;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Services.Presets;
using AgentBoard.Git.Vcs;
using Microsoft.Extensions.Logging;

namespace AgentBoard.Server.Services;

/// <summary>
/// 全局托管测试队列服务：统一限制并发测试任务槽位，支持合并队列高优先插队但不顶替正在运行的测试，
/// 实时上报步骤进度并持久化测试并发时段，同时记录干净代码树的完整预设通过哈希供合并队列复用。
/// </summary>
public sealed class TestExecutionQueueService : ITestSlotCoordinator, ITestFailureEvidenceProvider, IAsyncDisposable
{
    private const string DEFAULT_FALLBACK_TEST_TARGET = ".";
    private const string DOTNET_EXECUTABLE = "dotnet";
    private const int STEP_SNIPPET_LIMIT = 2400;

    private readonly TaskBoardService _boardService;
    private readonly IProcessRunner _processRunner;
    private readonly BoardChangeNotifier _notifier;
    private readonly ILogger<TestExecutionQueueService> _logger;
    private readonly ITaskTimelineRepository? _timelineRepository;
    private readonly ITestQueueStateRepository? _stateRepository;
    private readonly TestDurationStatsService? _durationStats;
    private readonly TestProfilerService? _testProfiler;
    private readonly SmartTestAdvisorService _smartTestAdvisor;
    private readonly Channel<PersistenceWorkItem>? _persistenceChannel;
    private readonly Task? _persistenceWorkerTask;
    private readonly ConcurrentDictionary<string, long> _latestQueuedRunPersistenceVersions = new(StringComparer.OrdinalIgnoreCase);
    private readonly ConcurrentDictionary<(long TaskId, string PresetKey), long> _latestVerifiedTreePersistenceVersions = new();
    private volatile IVcsWorkspaceProvider? _vcsProvider;
    private volatile Action<long, string, string>? _workflowTestCancelHandler;
    private readonly Lock _syncRoot = new();
    private readonly List<TestQueueEntry> _queued = [];
    private readonly Dictionary<string, TestQueueEntry> _running = new(StringComparer.OrdinalIgnoreCase);
    private readonly Dictionary<string, TestQueueEntry> _allRuns = new(StringComparer.OrdinalIgnoreCase);
    private readonly Dictionary<string, long> _runEnqueueSequence = new(StringComparer.OrdinalIgnoreCase);
    private readonly LinkedList<string> _completedOrder = [];
    private readonly Dictionary<(long TaskId, string PresetKey), VerifiedTreeRecord> _verifiedTrees = [];
    private readonly Dictionary<long, TestFailureEvidence> _latestFailureEvidence = [];
    private long _persistenceVersion;
    private long _nextEnqueueSequence;
    private int _disposed;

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
        _timelineRepository = timelineRepository;
        _stateRepository = stateRepository;
        _durationStats = durationStats;
        _vcsProvider = vcsProvider;
        _testProfiler = testProfiler;
        _smartTestAdvisor = smartTestAdvisor ?? new SmartTestAdvisorService(
            boardService,
            processRunner,
            notifier,
            durationStats,
            testProfiler);
        if (_stateRepository is not null || _timelineRepository is not null)
        {
            _persistenceChannel = Channel.CreateUnbounded<PersistenceWorkItem>(new UnboundedChannelOptions
            {
                SingleReader = true,
                SingleWriter = false,
                AllowSynchronousContinuations = false
            });
            _persistenceWorkerTask = Task.Run(ProcessPersistenceQueueAsync);
        }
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

    public async Task<MergeConflictPrecheckResult> CheckMergeConflictsBeforeTestAsync(
        long taskId,
        string? verifyPreset,
        string? filter,
        CancellationToken cancellationToken)
    {
        if (!string.IsNullOrWhiteSpace(filter))
        {
            return MergeConflictPrecheckResult.NoConflict();
        }

        if (_vcsProvider is not null && !_vcsProvider.Capabilities.SupportsMerge)
        {
            return MergeConflictPrecheckResult.NoConflict();
        }

        TaskDetailSnapshot? detail = _boardService.GetTaskDetail(taskId);
        if (detail is null || string.IsNullOrWhiteSpace(detail.Task.WorktreePath) || !Directory.Exists(detail.Task.WorktreePath))
        {
            return MergeConflictPrecheckResult.NoConflict();
        }

        string resolvedPreset = string.IsNullOrWhiteSpace(verifyPreset) ? detail.Task.VerifyPreset : verifyPreset.Trim();
        if (string.Equals(resolvedPreset, BoardCoreConsts.VERIFY_PRESET_SKIP, StringComparison.OrdinalIgnoreCase) ||
            VerifiedTreeReuseMatcher.IsDocsOnlyPreset(resolvedPreset))
        {
            return MergeConflictPrecheckResult.NoConflict();
        }

        return await GitMergeConflictPrechecker
            .CheckAsync(_processRunner, _boardService.Config, detail.Task.WorktreePath, cancellationToken)
            .ConfigureAwait(false);
    }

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

    public async Task<DocsOnlyShortcutResult> TryCheckDocsOnlyShortcutAsync(
        long taskId,
        string? filter,
        string? testTarget,
        CancellationToken cancellationToken)
    {
        if (!string.IsNullOrWhiteSpace(filter) || !string.IsNullOrWhiteSpace(testTarget))
        {
            return new DocsOnlyShortcutResult(IsDocsOnly: false, ChangedPaths: []);
        }

        TaskItem? task = _boardService.GetTask(taskId);
        if (task is null ||
            task.IsArchived ||
            task.Status is Enum_TaskStatus.Done or Enum_TaskStatus.Cancelled ||
            _boardService.WorkflowStateProbe?.IsWaitingVerify(task.Id) == true ||
            string.IsNullOrWhiteSpace(task.WorktreePath) ||
            !Directory.Exists(task.WorktreePath))
        {
            return new DocsOnlyShortcutResult(IsDocsOnly: false, ChangedPaths: []);
        }

        BoardProjectConfig effectiveConfig = BoardConfigHotReloader
            .ResolveEffectiveVerifyConfig(_boardService.Config, task.WorktreePath)
            .EffectiveConfig;

        await PrepareCandidateIfEnabledAsync(task, effectiveConfig, cancellationToken).ConfigureAwait(false);

        (bool isDocsOnly, IReadOnlyList<string> changedPaths) = await EvaluateDocsOnlyChangedPathsAsync(
            task,
            effectiveConfig,
            cancellationToken).ConfigureAwait(false);
        bool needsManualCommit = false;
        if (isDocsOnly &&
            (_vcsProvider is null || _vcsProvider.Capabilities.SupportsLocalCommit) &&
            !effectiveConfig.AutoStageInScopeChangesOnVerifyOrSubmit)
        {
            (bool clean, _, _) = await CaptureWorktreeTreeStateAsync(task.WorktreePath, task).ConfigureAwait(false);
            needsManualCommit = !clean;
        }

        return new DocsOnlyShortcutResult(isDocsOnly, changedPaths, needsManualCommit);
    }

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

        await PrepareCandidateIfEnabledAsync(task, effectiveConfig, cancellationToken).ConfigureAwait(false);

        bool stepsExpanded = false;
        bool isFullSuiteRun = false;
        List<TestDiagnosticItem> diagnostics = [.. reloadDiagnostics];
        if (kind == Enum_TestRunKind.Preset &&
            steps.Any(s => s.ShellCommand is not null && SmartTestStepExpander.IsSmartToken(s.ShellCommand)))
        {
            List<string> rawCommands = steps
                .Select(s => s.ShellCommand ?? s.DisplayCommand)
                .ToList();
            SmartTestExpansionResult expandResult = await SmartTestStepExpander.ExpandDetailedAsync(
                rawCommands,
                task.WorktreePath!,
                effectiveConfig,
                _processRunner,
                cancellationToken,
                _boardService.Runtime.EffectiveTestMaxCpuCores,
                vcsProvider: _vcsProvider,
                task: task,
                historicalSuiteDurationsMs: _testProfiler?.GetHistoricalSuiteMedians()).ConfigureAwait(false);
            steps = expandResult.Steps
                .Select(TestRunStepSpec.FromExpandedVerifyStep)
                .ToList();
            diagnostics = expandResult.Diagnostics;
            stepsExpanded = true;
            isFullSuiteRun = expandResult.IsFullSuiteRun ||
                (!expandResult.ContainsSmartToken &&
                 kind == Enum_TestRunKind.Preset &&
                 TestCoverageDropGuard.IsImplicitFullSuitePreset(resolvedPreset, rawCommands));
        }
        else
        {
            isFullSuiteRun = kind == Enum_TestRunKind.Preset &&
                TestCoverageDropGuard.IsImplicitFullSuitePreset(resolvedPreset, steps.Select(s => s.DisplayCommand ?? s.ShellCommand));
        }

        return EnqueuePreparedTestRun(task, effectiveConfig, resolvedPreset, normalizedFilter, normalizedTarget, kind, steps, stepsExpanded, initialDiagnostics: diagnostics, isWorkflowManaged: isWorkflowManaged, isFullSuiteRun: isFullSuiteRun, fastSlot: fastSlot);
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
        (Enum_TestRunKind kind, List<TestRunStepSpec> steps) = BuildSteps(resolvedPreset, normalizedFilter, normalizedTarget, task.WorktreePath, reloadResult.EffectiveConfig);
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
        bool isFastLightweight = kind == Enum_TestRunKind.Preset && steps.Count > 0 && !ContainsHeavyBuildOrTestStep(steps);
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
                    EnqueueDeleteQueuedRunUnderLock(existing.RunId);
                    existing.MarkCancelled($"已被工单 #{task.Id} 的新测试请求 {runId} 替代。");
                    existing.DisposeCancellation();
                    RecordCompletedUnderLock(existing);
                    EnqueueRecordSpanCompletedUnderLock(existing.SpanRunId, Enum_TestRunStatus.Cancelled, existing.CompletedAtUtc ?? DateTimeOffset.UtcNow);
                    cancelledOld.Add(existing);
                }
            }

            _allRuns[runId] = entry;
            _runEnqueueSequence[runId] = ++_nextEnqueueSequence;
            InsertQueuedSortedUnderLock(entry);
            EnqueuePersistQueuedRunUnderLock(entry, normalizedTarget);
            EnqueueRecordSpanEnqueuedUnderLock(entry);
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
            _allRuns[runId] = entry;
            _runEnqueueSequence[runId] = ++_nextEnqueueSequence;
            InsertQueuedSortedUnderLock(entry);
            EnqueueRecordSpanEnqueuedUnderLock(entry);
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
                        EnqueueRecordSpanCompletedUnderLock(entry.SpanRunId, Enum_TestRunStatus.Cancelled, entry.CompletedAtUtc ?? DateTimeOffset.UtcNow);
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
        out string? verifiedRunId) =>
        TryFindReusableVerifiedTree(taskId, verifyPreset, treeHash, effectiveConfig: null, out verifiedRunId);

    public bool TryFindReusableVerifiedTree(
        long taskId,
        string verifyPreset,
        string treeHash,
        BoardProjectConfig? effectiveConfig,
        out string? verifiedRunId)
    {
        verifiedRunId = null;
        if (string.IsNullOrWhiteSpace(treeHash))
        {
            return false;
        }

        BoardProjectConfig dominanceConfig = ResolveEffectiveDominanceConfig(effectiveConfig);
        string presetKey = NormalizePresetKey(verifyPreset);
        string normalizedTree = treeHash.Trim();
        lock (_syncRoot)
        {
            if (_verifiedTrees.TryGetValue((taskId, presetKey), out VerifiedTreeRecord? exact) &&
                string.Equals(exact.TreeHash, normalizedTree, StringComparison.OrdinalIgnoreCase))
            {
                verifiedRunId = exact.RunId;
                return true;
            }

            VerifiedTreeRecord? covering = _verifiedTrees
                .Where(pair => pair.Key.TaskId == taskId &&
                               string.Equals(pair.Value.TreeHash, normalizedTree, StringComparison.OrdinalIgnoreCase) &&
                               dominanceConfig.DoesVerifyPresetCover(pair.Key.PresetKey, presetKey))
                .Select(pair => pair.Value)
                .OrderByDescending(v => v.VerifiedAtUtc)
                .FirstOrDefault();
            if (covering is not null)
            {
                verifiedRunId = covering.RunId;
                return true;
            }
        }

        return false;
    }

    public bool TryGetVerifiedTreeRecord(
        long taskId,
        string? verifyPreset,
        [NotNullWhen(true)] out PersistedVerifiedTree? record) =>
        TryGetVerifiedTreeRecord(taskId, verifyPreset, effectiveConfig: null, out record);

    public bool TryGetVerifiedTreeRecord(
        long taskId,
        string? verifyPreset,
        BoardProjectConfig? effectiveConfig,
        [NotNullWhen(true)] out PersistedVerifiedTree? record)
    {
        BoardProjectConfig dominanceConfig = ResolveEffectiveDominanceConfig(effectiveConfig);
        string presetKey = NormalizePresetKey(verifyPreset);
        lock (_syncRoot)
        {
            KeyValuePair<(long TaskId, string PresetKey), VerifiedTreeRecord>? best = _verifiedTrees
                .Where(pair => pair.Key.TaskId == taskId &&
                               (string.Equals(pair.Key.PresetKey, presetKey, StringComparison.OrdinalIgnoreCase) ||
                                dominanceConfig.DoesVerifyPresetCover(pair.Key.PresetKey, presetKey)))
                .OrderByDescending(pair => pair.Value.VerifiedAtUtc)
                .ThenByDescending(pair => string.Equals(pair.Key.PresetKey, presetKey, StringComparison.OrdinalIgnoreCase) ? 1 : 0)
                .Cast<KeyValuePair<(long TaskId, string PresetKey), VerifiedTreeRecord>?>()
                .FirstOrDefault();
            if (best is { } matched)
            {
                record = new PersistedVerifiedTree
                {
                    TaskId = taskId,
                    PresetKey = matched.Key.PresetKey,
                    TreeHash = matched.Value.TreeHash,
                    CommitHash = matched.Value.CommitHash,
                    RunId = matched.Value.RunId,
                    VerifiedAtUtc = matched.Value.VerifiedAtUtc
                };
                return true;
            }
        }

        record = null;
        return false;
    }

    private BoardProjectConfig ResolveEffectiveDominanceConfig(BoardProjectConfig? overrideConfig)
    {
        if (overrideConfig is not null)
        {
            return overrideConfig;
        }

        return BoardConfigHotReloader.ResolveEffectiveVerifyConfig(_boardService.Config, _boardService.Config.RepositoryRoot).EffectiveConfig;
    }

    public bool HasAnyVerifiedTreeForTask(long taskId, string verifyPreset)
    {
        return TryGetVerifiedTreeRecord(taskId, verifyPreset, out _);
    }

    public async Task<SubmitTestVerificationCheckResult> CheckTaskVerifiedForSubmitAsync(
        TaskItem task,
        CancellationToken cancellationToken)
    {
        if (!_boardService.Config.RequireTestBeforeSubmit ||
            string.Equals(task.VerifyPreset, BoardCoreConsts.VERIFY_PRESET_SKIP, StringComparison.OrdinalIgnoreCase))
        {
            return new SubmitTestVerificationCheckResult(IsAllowed: true);
        }

        if (string.IsNullOrWhiteSpace(task.WorktreePath) || !Directory.Exists(task.WorktreePath))
        {
            return new SubmitTestVerificationCheckResult(IsAllowed: true);
        }

        (bool clean, _, string? treeHash) = await CaptureWorktreeTreeStateAsync(task.WorktreePath, task).ConfigureAwait(false);
        if (!clean || string.IsNullOrWhiteSpace(treeHash))
        {
            // 留给后续 git 交付校验给出标准的工作区未提交报错。
            return new SubmitTestVerificationCheckResult(IsAllowed: true);
        }

        List<VerifiedTreeRecord> taskRecords;
        lock (_syncRoot)
        {
            taskRecords = _verifiedTrees
                .Where(pair => pair.Key.TaskId == task.Id)
                .Select(pair => pair.Value)
                .ToList();
        }

        foreach (VerifiedTreeRecord record in taskRecords)
        {
            if (string.Equals(record.TreeHash, treeHash, StringComparison.OrdinalIgnoreCase))
            {
                return new SubmitTestVerificationCheckResult(IsAllowed: true, HeadTreeHash: treeHash);
            }

            if ((_vcsProvider is null || _vcsProvider.Capabilities.SupportsLocalCommit) &&
                await VerifiedTreeReuseMatcher.AreDiffTreeChangesOnlyNonCodeDocsAsync(
                    _processRunner,
                    task.WorktreePath,
                    record.TreeHash,
                    treeHash,
                    cancellationToken,
                    _boardService.Config.NonCodeDocPatterns,
                    ProcessTimeoutHelper.Resolve(_boardService.Config.GitCommandTimeoutSeconds)).ConfigureAwait(false))
            {
                return new SubmitTestVerificationCheckResult(IsAllowed: true, HeadTreeHash: treeHash);
            }
        }

        BoardProjectConfig effectiveConfig = BoardConfigHotReloader
            .ResolveEffectiveVerifyConfig(_boardService.Config, task.WorktreePath)
            .EffectiveConfig;
        (bool isDocsOnly, _) = await EvaluateDocsOnlyChangedPathsAsync(task, effectiveConfig, cancellationToken)
            .ConfigureAwait(false);
        if (isDocsOnly)
        {
            return new SubmitTestVerificationCheckResult(IsAllowed: true, HeadTreeHash: treeHash);
        }

        string recommendedPreset = _boardService.Config.VerifyPresets.ContainsKey("affected")
            ? "affected"
            : BoardCoreConsts.VERIFY_PRESET_DEFAULT;
        return new SubmitTestVerificationCheckResult(
            IsAllowed: false,
            HeadTreeHash: treeHash,
            RecommendedPreset: recommendedPreset,
            BlockReason: $"提交前校验未通过：当前提交（tree {treeHash[..Math.Min(12, treeHash.Length)]}）尚未通过任何托管测试预设。请先执行 `agentboard test run {task.Id} --preset \"{recommendedPreset}\" --wait`（或默认预设）验证并修复受影响的旧测试后再提交。");
    }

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
            return entry.ToRecord(pos, _durationStats, cpuCores, waitEst);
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
                return running.ToRecord(0, _durationStats, cpuCores);
            }

            for (int i = 0; i < _queued.Count; i++)
            {
                if (_queued[i].TaskId == taskId)
                {
                    long? waitEst = ComputeQueuedWaitEstimatesUnderLock(cpuCores).GetValueOrDefault(_queued[i].RunId);
                    return _queued[i].ToRecord(i + 1, _durationStats, cpuCores, waitEst);
                }
            }

            foreach (string id in _completedOrder)
            {
                if (_allRuns.TryGetValue(id, out TestQueueEntry? item) && item.TaskId == taskId)
                {
                    return item.ToRecord(0, _durationStats, cpuCores);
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
                return entry.ToRecord(0);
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

            EnqueueDeleteQueuedRunUnderLock(entry.RunId);
            entry.MarkCancelled(string.IsNullOrWhiteSpace(reason) ? "排队中的测试任务已被取消。" : reason.Trim());
            entry.DisposeCancellation();
            RecordCompletedUnderLock(entry);
            EnqueueRecordSpanCompletedUnderLock(entry.SpanRunId, Enum_TestRunStatus.Cancelled, entry.CompletedAtUtc ?? DateTimeOffset.UtcNow);
            cancelled = entry;
        }

        cancelled.SlotGrantedTcs?.TrySetCanceled();
        cancelled.SignalCompleted();
        _notifier.NotifyChanged($"test_queue_cancelled:{cancelled.TaskId}");

        if (cancelled.IsWorkflowManaged || _boardService.WorkflowStateProbe?.IsWaitingVerify(cancelled.TaskId) == true)
        {
            try
            {
                _workflowTestCancelHandler?.Invoke(
                    cancelled.TaskId,
                    cancelled.RunId,
                    cancelled.Summary ?? "排队中的工作流托管测试任务已被人工取消。");
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "回调处理工作流托管测试取消事件失败（TaskId={TaskId}, RunId={RunId}）", cancelled.TaskId, cancelled.RunId);
            }
        }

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
        if (runningTasks.Count > 0)
        {
            TimeSpan timeout = waitRunningTimeout ?? TimeSpan.FromSeconds(10);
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
                _logger.LogWarning(
                    "等待工单 #{TaskId} 运行中测试中止退出超时（>{TimeoutMs}ms），继续后续清理。",
                    taskId,
                    timeout.TotalMilliseconds);
            }
            catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
            {
                // 运行任务以取消状态收尾，属于预期行为。
            }
        }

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
                    EnqueueDeleteQueuedRunUnderLock(queuedEntry.RunId);
                }

                queuedEntry.MarkCancelled(effectiveReason);
                queuedEntry.DisposeCancellation();
                RecordCompletedUnderLock(queuedEntry);
                EnqueueRecordSpanCompletedUnderLock(queuedEntry.SpanRunId, Enum_TestRunStatus.Cancelled, queuedEntry.CompletedAtUtc ?? DateTimeOffset.UtcNow);
                cancelledQueued.Add(queuedEntry);
            }

            foreach (TestQueueEntry runningEntry in _running.Values)
            {
                if (runningEntry.TaskId != taskId || runningEntry.IsExternalSlotLease)
                {
                    continue;
                }

                runningEntry.RequestCancellation(effectiveReason);
                runningToCancel.Add(runningEntry);
            }

            _latestFailureEvidence.Remove(taskId);
        }

        foreach (TestQueueEntry q in cancelledQueued)
        {
            q.SlotGrantedTcs?.TrySetCanceled();
            q.SignalCompleted();

            if (q.IsWorkflowManaged || _boardService.WorkflowStateProbe?.IsWaitingVerify(q.TaskId) == true)
            {
                try
                {
                    _workflowTestCancelHandler?.Invoke(q.TaskId, q.RunId, effectiveReason);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "回调处理工作流托管测试取消事件失败（TaskId={TaskId}, RunId={RunId}）", q.TaskId, q.RunId);
                }
            }
        }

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
                EnqueueDeleteQueuedRunUnderLock(queuedEntry.RunId);
                queuedEntry.MarkCancelled(effectiveReason);
                queuedEntry.DisposeCancellation();
                RecordCompletedUnderLock(queuedEntry);
                EnqueueRecordSpanCompletedUnderLock(queuedEntry.SpanRunId, Enum_TestRunStatus.Cancelled, queuedEntry.CompletedAtUtc ?? DateTimeOffset.UtcNow);
                cancelledQueued.Add(queuedEntry);
            }

            foreach (TestQueueEntry runningEntry in _running.Values)
            {
                if (runningEntry.IsExternalSlotLease)
                {
                    continue;
                }

                runningEntry.RequestCancellation(effectiveReason);
                runningToCancel.Add(runningEntry);
            }
        }

        foreach (TestQueueEntry q in cancelledQueued)
        {
            q.SlotGrantedTcs?.TrySetCanceled();
            q.SignalCompleted();

            if (q.IsWorkflowManaged || _boardService.WorkflowStateProbe?.IsWaitingVerify(q.TaskId) == true)
            {
                try
                {
                    _workflowTestCancelHandler?.Invoke(q.TaskId, q.RunId, effectiveReason);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "休眠取消排队中工作流托管测试回调失败（TaskId={TaskId}, RunId={RunId}）", q.TaskId, q.RunId);
                }
            }
        }

        if (cancelledQueued.Count == 0 && runningToCancel.Count == 0)
        {
            return 0;
        }

        _notifier.NotifyChanged("test_queue_suspended_for_hibernate");

        if (runningToCancel.Count > 0)
        {
            TimeSpan timeout = waitRunningTimeout ?? TimeSpan.FromSeconds(10);
            Task waitAll = Task.WhenAll(runningToCancel.Select(e => (Task)e.CompletionTcs.Task));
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
                _logger.LogWarning(
                    "休眠挂起等待 {Count} 个运行中托管测试中止退出超时（>{TimeoutMs}ms），继续后续休眠流程。",
                    runningToCancel.Count,
                    timeout.TotalMilliseconds);
            }
            catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
            {
                // 运行任务以取消状态收尾，属于预期行为。
            }
        }

        await FlushPersistenceAsync(cancellationToken).ConfigureAwait(false);
        return cancelledQueued.Count + runningToCancel.Count;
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
                .Select(item => item.ToRecord(0, _durationStats, cpuCores))
                .ToList();

            List<TestRunRecord> queued = _queued
                .Select((item, idx) => item.ToRecord(idx + 1, _durationStats, cpuCores, waitEstimates.GetValueOrDefault(item.RunId)))
                .ToList();

            List<TestRunRecord> recentCompleted = [];
            foreach (string id in _completedOrder)
            {
                if (_allRuns.TryGetValue(id, out TestQueueEntry? item))
                {
                    recentCompleted.Add(item.ToRecord(0, _durationStats, cpuCores));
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
            EnqueueRecordSpanCompletedUnderLock(entry.SpanRunId, finalStatus, endedAtUtc);
            PumpQueueUnderLock(hasExecutableMergeWork);
        }

        entry.DisposeCancellation();
        await FlushPersistenceAsync(CancellationToken.None).ConfigureAwait(false);
        entry.SignalCompleted();
        _notifier.NotifyChanged($"test_queue_completed:{entry.TaskId}", _boardService.Config.RepositoryId);
    }

    private bool PumpQueueUnderLock(bool hasExecutableMergeWork)
    {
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

            if (!next.IsExternalSlotLease && !TryValidateTaskLeaseSync(next, out _, out string? leaseReason))
            {
                EnqueueDeleteQueuedRunUnderLock(next.RunId);
                next.MarkCancelled(leaseReason!);
                next.DisposeCancellation();
                RecordCompletedUnderLock(next);
                EnqueueRecordSpanCompletedUnderLock(next.SpanRunId, Enum_TestRunStatus.Cancelled, next.CompletedAtUtc ?? DateTimeOffset.UtcNow);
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
                EnqueueDeleteQueuedRunUnderLock(next.RunId);
            }

            EnqueueRecordSpanStartedUnderLock(next);

            if (next.IsExternalSlotLease)
            {
                next.SlotGrantedTcs!.TrySetResult(true);
            }
            else
            {
                _ = Task.Run(() => ExecuteManagedTestEntryAsync(next));
            }
        }

        return startedAny;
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
                await ValidateTaskLeaseAsync(entry, runToken).ConfigureAwait(false);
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
                        entry.AddDiagnostics(reloadResult.Diagnostics);
                    }

                    if (entry.Kind == Enum_TestRunKind.Preset)
                    {
                        (bool preClean, string? preCommitHash, string? preTreeHash) = await CaptureWorktreeTreeStateAsync(entry.WorkingDirectory, entryTask, runToken).ConfigureAwait(false);
                        entry.PreClean = preClean;
                        entry.CommitHash = preCommitHash;
                        entry.TreeHash = preTreeHash;
                        fullLog.AppendLine($"[GitBefore] clean={preClean} commit={preCommitHash ?? "-"} tree={preTreeHash ?? "-"}");
                    }

                    if (!entry.StepsExpanded && entry.Steps.Any(s => s.ShellCommand is not null && SmartTestStepExpander.IsSmartToken(s.ShellCommand)))
                    {
                        List<string> rawCommands = entry.Steps
                            .Select(s => s.ShellCommand ?? s.DisplayCommand)
                            .ToList();
                        SmartTestExpansionResult expandResult = await SmartTestStepExpander.ExpandDetailedAsync(
                            rawCommands,
                            entry.WorkingDirectory,
                            effectiveConfig,
                            _processRunner,
                            runToken,
                            _boardService.Runtime.EffectiveTestMaxCpuCores,
                            vcsProvider: _vcsProvider,
                            task: entryTask,
                            historicalSuiteDurationsMs: _testProfiler?.GetHistoricalSuiteMedians()).ConfigureAwait(false);
                        List<TestRunStepSpec> expandedSpecs = expandResult.Steps
                            .Select(TestRunStepSpec.FromExpandedVerifyStep)
                            .ToList();
                        lock (_syncRoot)
                        {
                            entry.ReplaceSteps(expandedSpecs);
                            entry.AddDiagnostics(expandResult.Diagnostics);
                            entry.IsFullSuiteRun = expandResult.IsFullSuiteRun ||
                                (!expandResult.ContainsSmartToken &&
                                 entry.Kind == Enum_TestRunKind.Preset &&
                                 TestCoverageDropGuard.IsImplicitFullSuitePreset(entry.VerifyPreset, rawCommands));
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

                    foreach (TestDiagnosticItem diag in entry.Diagnostics)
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
                string? cancelLogPath = TryPersistLogFile(entry.RunId, fullLog.ToString());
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
                    (bool postClean, string? postCommitHash, string? postTreeHash) = await CaptureWorktreeTreeStateAsync(entry.WorkingDirectory, entryTask, runToken).ConfigureAwait(false);
                    if (postClean && !string.IsNullOrWhiteSpace(postTreeHash))
                    {
                        if (string.Equals(entry.TreeHash, postTreeHash, StringComparison.OrdinalIgnoreCase))
                        {
                            reusableForMerge = true;
                            verifiedTreeHash = postTreeHash;
                            verifiedCommitHash = !string.IsNullOrWhiteSpace(postCommitHash) ? postCommitHash : entry.CommitHash;
                        }
                        else if ((_vcsProvider is null || _vcsProvider.Capabilities.SupportsLocalCommit) &&
                                 await VerifiedTreeReuseMatcher.AreDiffTreeChangesOnlyNonCodeDocsAsync(
                                     _processRunner,
                                     entry.WorkingDirectory,
                                     entry.TreeHash,
                                     postTreeHash,
                                     runToken,
                                     _boardService.Config.NonCodeDocPatterns,
                                     ProcessTimeoutHelper.Resolve(_boardService.Config.GitCommandTimeoutSeconds)).ConfigureAwait(false))
                        {
                            reusableForMerge = true;
                            verifiedTreeHash = postTreeHash;
                            verifiedCommitHash = !string.IsNullOrWhiteSpace(postCommitHash) ? postCommitHash : entry.CommitHash;
                            fullLog.AppendLine("[GitAfter] 测试期间仅非代码文档变更，仍保持已验证代码树缓存有效。");
                        }
                    }

                    fullLog.AppendLine($"[GitAfter] clean={postClean} tree={postTreeHash ?? "-"} commit={verifiedCommitHash ?? "-"} reusableForMerge={reusableForMerge}");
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
                string? cancelLogPath = TryPersistLogFile(entry.RunId, fullLog.ToString());
                await CompleteCancelledManagedEntryAsync(entry, cancelReason, cancelLogPath).ConfigureAwait(false);
                finalized = true;
                return;
            }

            if (entry.IsRunCancellationRequested || runToken.IsCancellationRequested)
            {
                string cancelReason = entry.CancelReason ?? $"工单 #{entry.TaskId} 的托管测试任务已被取消。";
                fullLog.AppendLine($"[Cancelled] {cancelReason}");
                string? cancelLogPath = TryPersistLogFile(entry.RunId, fullLog.ToString());
                await CompleteCancelledManagedEntryAsync(entry, cancelReason, cancelLogPath).ConfigureAwait(false);
                finalized = true;
                return;
            }

            // 第三层归属校验：写入已验证缓存或失败证据前再次核验工单非终态且租约未漂移；漂移立即按 Cancelled 结单。
            (bool postLeaseValid, _, string? postLeaseReason) =
                await ValidateTaskLeaseAsync(entry, CancellationToken.None).ConfigureAwait(false);
            if (!postLeaseValid)
            {
                string driftReason = postLeaseReason ?? $"工单 #{entry.TaskId} 工作区租约已漂移，取消本次托管测试结果。";
                fullLog.AppendLine($"[LeaseDrift] {driftReason}（禁止写入已验证代码树缓存与失败证据）");
                string? driftLogPath = TryPersistLogFile(entry.RunId, fullLog.ToString());
                await CompleteCancelledManagedEntryAsync(entry, driftReason, driftLogPath).ConfigureAwait(false);
                finalized = true;
                return;
            }

            if (_testProfiler is not null && profilingEnabled && stepResults.Count > 0)
            {
                long totalWallMs = entry.StartedAtUtc.HasValue
                    ? Math.Max(1, (long)(DateTimeOffset.UtcNow - entry.StartedAtUtc.Value).TotalMilliseconds)
                    : stepResults.Sum(s => Math.Max(0, s.DurationMs));
                int defaultCores = _boardService.Runtime.EffectiveTestMaxCpuCores > 0
                    ? _boardService.Runtime.EffectiveTestMaxCpuCores
                    : Math.Max(1, CpuTopologyHelper.GetSystemTopology().Count);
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
                    InitialDiagnostics = entry.Diagnostics
                });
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

            string fullLogText = fullLog.ToString();
            TestFailureEvidence? capturedFailureEvidence = null;
            if (!allSucceeded)
            {
                IReadOnlyList<string> discoveredRoots = MergeDiscoveredTestRoots(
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

            string? logPath = TryPersistLogFile(entry.RunId, fullLogText);
            string summary = allSucceeded
                ? (reusableForMerge
                    ? $"全部 {stepResults.Count} 步验证通过（代码树干净，合并队列变基无代码文件冲突时将直接复用本次结果）。"
                    : $"全部 {stepResults.Count} 步测试验证通过。")
                : failureMessage ?? "托管测试未通过。";

            Enum_TestRunStatus finalStatus = allSucceeded ? Enum_TestRunStatus.Succeeded : Enum_TestRunStatus.Failed;
            bool hasExecutableMergeWork = _boardService.HasExecutableMergeWork();
            DateTimeOffset endedAtUtc;
            lock (_syncRoot)
            {
                _running.Remove(entry.RunId);
                entry.LogFilePath = logPath;
                entry.StepResults = [.. stepResults];
                entry.MarkCompleted(finalStatus, summary, allSucceeded ? null : failureMessage, reusableForMerge);
                endedAtUtc = entry.CompletedAtUtc ?? DateTimeOffset.UtcNow;

                if (allSucceeded)
                {
                    _latestFailureEvidence.Remove(entry.TaskId);
                    if (reusableForMerge && !string.IsNullOrWhiteSpace(verifiedTreeHash))
                    {
                        string presetKey = NormalizePresetKey(entry.VerifyPreset);
                        long currentSeq = _runEnqueueSequence.GetValueOrDefault(entry.RunId);
                        if (!_verifiedTrees.TryGetValue((entry.TaskId, presetKey), out VerifiedTreeRecord? existingTree) ||
                            currentSeq >= existingTree.EnqueueSequence)
                        {
                            DateTimeOffset verifiedAtUtc = DateTimeOffset.UtcNow;
                            _verifiedTrees[(entry.TaskId, presetKey)] = new VerifiedTreeRecord(verifiedTreeHash, verifiedCommitHash, entry.RunId, verifiedAtUtc, currentSeq);
                            EnqueuePersistVerifiedTreeUnderLock(entry.TaskId, presetKey, verifiedTreeHash, verifiedCommitHash, entry.RunId, verifiedAtUtc);
                        }
                    }
                }
                else if (capturedFailureEvidence is not null)
                {
                    _latestFailureEvidence[entry.TaskId] = capturedFailureEvidence;
                }

                RecordCompletedUnderLock(entry);
                EnqueueRecordSpanCompletedUnderLock(entry.SpanRunId, finalStatus, endedAtUtc);
                PumpQueueUnderLock(hasExecutableMergeWork);
            }

            entry.DisposeCancellation();
            await FlushPersistenceAsync(CancellationToken.None).ConfigureAwait(false);
            entry.SignalCompleted();
            _notifier.NotifyChanged($"test_queue_completed:{entry.TaskId}", _boardService.Config.RepositoryId);
            finalized = true;
        }
        catch (OperationCanceledException)
        {
            if (!finalized)
            {
                string cancelReason = entry.CancelReason ?? $"工单 #{entry.TaskId} 的托管测试任务已被取消。";
                fullLog.AppendLine($"[Cancelled] {cancelReason}");
                string? cancelLogPath = TryPersistLogFile(entry.RunId, fullLog.ToString());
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
                string? errLogPath = TryPersistLogFile(entry.RunId, fullLog.ToString());
                bool hasExecutableMergeWorkOnError = _boardService.HasExecutableMergeWork();
                DateTimeOffset endedAtUtc;
                lock (_syncRoot)
                {
                    _running.Remove(entry.RunId);
                    entry.LogFilePath = errLogPath;
                    entry.StepResults = [.. entry.AccumulatedStepResults];
                    entry.MarkCompleted(Enum_TestRunStatus.Failed, $"托管测试异常终止：{ex.Message}", ex.Message, reusableForMerge: false);
                    endedAtUtc = entry.CompletedAtUtc ?? DateTimeOffset.UtcNow;
                    RecordCompletedUnderLock(entry);
                    EnqueueRecordSpanCompletedUnderLock(entry.SpanRunId, Enum_TestRunStatus.Failed, endedAtUtc);
                    PumpQueueUnderLock(hasExecutableMergeWorkOnError);
                }

                entry.DisposeCancellation();
                await FlushPersistenceAsync(CancellationToken.None).ConfigureAwait(false);
                entry.SignalCompleted();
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

    private static IReadOnlyList<string> MergeDiscoveredTestRoots(
        string? repoRoot,
        string? workingDirectory,
        SmartTestConfig? smartTestConfig)
    {
        List<string> merged = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);

        void CollectFrom(string? dir)
        {
            if (string.IsNullOrWhiteSpace(dir) || !Directory.Exists(dir))
            {
                return;
            }

            foreach (string root in SmartTestPresetResolver.DiscoverTestProjectRoots(dir, smartTestConfig))
            {
                if (!string.IsNullOrWhiteSpace(root) && seen.Add(root))
                {
                    merged.Add(root);
                }
            }
        }

        CollectFrom(repoRoot);
        if (!string.IsNullOrWhiteSpace(workingDirectory) &&
            !string.Equals(NormalizeDirectoryPath(workingDirectory), NormalizeDirectoryPath(repoRoot ?? string.Empty), StringComparison.OrdinalIgnoreCase))
        {
            CollectFrom(workingDirectory);
        }

        return merged;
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
            EnqueueRecordSpanCompletedUnderLock(entry.SpanRunId, Enum_TestRunStatus.Cancelled, endedAtUtc);
            PumpQueueUnderLock(hasExecutableMergeWork);
        }

        entry.DisposeCancellation();
        await FlushPersistenceAsync(CancellationToken.None).ConfigureAwait(false);
        entry.SignalCompleted();
        _notifier.NotifyChanged($"test_queue_cancelled:{entry.TaskId}");
    }

    private bool TryValidateTaskLeaseSync(TestQueueEntry entry, out TaskItem? task, out string? mismatchReason)
    {
        task = _boardService.GetTask(entry.TaskId);
        if (task is null)
        {
            mismatchReason = $"工单 #{entry.TaskId} 已不存在，取消残留托管测试。";
            return false;
        }

        if (task.IsArchived || task.Status is Enum_TaskStatus.Done or Enum_TaskStatus.Cancelled)
        {
            mismatchReason = $"工单 #{entry.TaskId} 已处于终态（{task.Status}），取消残留托管测试。";
            return false;
        }

        if (task.Status == Enum_TaskStatus.Waiting && task.WaitKind == Enum_WaitKind.UserPaused)
        {
            mismatchReason = $"工单 #{entry.TaskId} 当前处于休眠挂起状态，取消或延后托管测试以避免越权占用工作区。";
            return false;
        }

        if (string.IsNullOrWhiteSpace(task.WorktreePath) ||
            !Directory.Exists(entry.WorkingDirectory) ||
            !string.Equals(
                NormalizeDirectoryPath(task.WorktreePath),
                NormalizeDirectoryPath(entry.WorkingDirectory),
                StringComparison.OrdinalIgnoreCase))
        {
            mismatchReason = $"工单 #{entry.TaskId} 绑定工作区已变更或已释放，取消残留托管测试。";
            return false;
        }

        bool isGitMode = _vcsProvider is null || _vcsProvider.Capabilities.SupportsLocalCommit;
        if (isGitMode &&
            !string.IsNullOrWhiteSpace(entry.ExpectedBranchName) &&
            !string.Equals(task.BranchName?.Trim(), entry.ExpectedBranchName, StringComparison.OrdinalIgnoreCase))
        {
            mismatchReason = $"工单 #{entry.TaskId} 绑定分支已变更（预期 {entry.ExpectedBranchName}，实际 {task.BranchName ?? "-"}），取消残留托管测试。";
            return false;
        }

        mismatchReason = null;
        return true;
    }

    private async Task<(bool Valid, TaskItem? Task, string? Reason)> ValidateTaskLeaseAsync(
        TestQueueEntry entry,
        CancellationToken cancellationToken)
    {
        if (!TryValidateTaskLeaseSync(entry, out TaskItem? task, out string? syncReason))
        {
            return (false, task, syncReason);
        }

        if (_vcsProvider is not null)
        {
            bool hasActive;
            try
            {
                hasActive = await _vcsProvider.HasActiveWorkspaceAsync(task!, cancellationToken).ConfigureAwait(false);
            }
            catch (OperationCanceledException)
            {
                return (false, task, entry.CancelReason ?? $"工单 #{entry.TaskId} 托管测试已被取消。");
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "校验工单 #{TaskId} 活动工作区租约失败", entry.TaskId);
                hasActive = false;
            }

            if (!hasActive)
            {
                return (false, task, $"工单 #{entry.TaskId} 已不再持有有效工作区租约（VCS 校验未通过），取消残留托管测试。");
            }
        }

        return (true, task, null);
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
        EnqueueRecordSpanCompleted(previousSpanId, Enum_TestRunStatus.Yielded, yieldedAtUtc);
        await FlushPersistenceAsync(CancellationToken.None).ConfigureAwait(false);

        bool hasExecutableMergeWork = _boardService.HasExecutableMergeWork();
        lock (_syncRoot)
        {
            _running.Remove(entry.RunId);
            entry.StepResults = [.. entry.AccumulatedStepResults];
            entry.MarkYieldedToQueue(nextStepIndex, waitReason);
            InsertQueuedSortedUnderLock(entry);
            EnqueuePersistQueuedRunUnderLock(entry, entry.TestTarget);
            EnqueueRecordSpanEnqueuedUnderLock(entry, yieldedAtUtc);
            PumpQueueUnderLock(hasExecutableMergeWork);
        }

        _notifier.NotifyChanged($"test_queue_yielded:{entry.TaskId}");
    }

    private void EnqueueRecordSpanEnqueuedUnderLock(TestQueueEntry entry, DateTimeOffset? overrideEnqueuedAtUtc = null)
    {
        if (_timelineRepository is null || _persistenceChannel is null)
        {
            return;
        }

        long version = ++_persistenceVersion;
        _persistenceChannel.Writer.TryWrite(new PersistenceWorkItem(
            PersistenceOpKind.RecordSpanEnqueued,
            version,
            RunId: entry.SpanRunId,
            TaskId: entry.TaskId,
            RunKind: entry.Kind,
            VerifyPreset: entry.VerifyPreset,
            TimestampUtc: overrideEnqueuedAtUtc ?? entry.EnqueuedAtUtc));
    }

    private void EnqueueRecordSpanStartedUnderLock(TestQueueEntry entry)
    {
        if (_timelineRepository is null || _persistenceChannel is null)
        {
            return;
        }

        long version = ++_persistenceVersion;
        _persistenceChannel.Writer.TryWrite(new PersistenceWorkItem(
            PersistenceOpKind.RecordSpanStarted,
            version,
            RunId: entry.SpanRunId,
            TaskId: entry.TaskId,
            RunKind: entry.Kind,
            VerifyPreset: entry.VerifyPreset,
            TimestampUtc: DateTimeOffset.UtcNow));
    }

    private void EnqueueRecordSpanCompletedUnderLock(string runId, Enum_TestRunStatus status, DateTimeOffset endedAtUtc)
    {
        if (_timelineRepository is null || _persistenceChannel is null || string.IsNullOrWhiteSpace(runId))
        {
            return;
        }

        long version = ++_persistenceVersion;
        _persistenceChannel.Writer.TryWrite(new PersistenceWorkItem(
            PersistenceOpKind.RecordSpanCompleted,
            version,
            RunId: runId,
            RunStatus: status,
            TimestampUtc: endedAtUtc));
    }

    private void EnqueueRecordSpanCompleted(string runId, Enum_TestRunStatus status, DateTimeOffset endedAtUtc)
    {
        if (_timelineRepository is null || _persistenceChannel is null || string.IsNullOrWhiteSpace(runId))
        {
            return;
        }

        lock (_syncRoot)
        {
            EnqueueRecordSpanCompletedUnderLock(runId, status, endedAtUtc);
        }
    }

    private async Task PrepareCandidateIfEnabledAsync(
        TaskItem task,
        BoardProjectConfig effectiveConfig,
        CancellationToken cancellationToken)
    {
        if (_vcsProvider is null ||
            !effectiveConfig.AutoStageInScopeChangesOnVerifyOrSubmit ||
            !_vcsProvider.Capabilities.SupportsAutoStageCommit)
        {
            return;
        }

        IReadOnlyList<string> approvedExcludedExemptions = _boardService.Governance?.GetApprovedExcludedScopeExemptions(task.Id) ?? [];
        VcsPrepareCandidateResult prepResult = await _vcsProvider.PrepareCandidateAsync(
            task,
            commitSummary: null,
            task.AllowedScopes,
            task.ExcludedScopes,
            approvedExcludedExemptions,
            cancellationToken).ConfigureAwait(false);
        if (prepResult.AutoCommitted && !string.IsNullOrWhiteSpace(prepResult.Notice))
        {
            _boardService.AppendTaskNotice(task.Id, prepResult.Notice);
        }
    }

    private async Task<(bool IsDocsOnly, IReadOnlyList<string> ChangedPaths)> EvaluateDocsOnlyChangedPathsAsync(
        TaskItem task,
        BoardProjectConfig effectiveConfig,
        CancellationToken cancellationToken)
    {
        IReadOnlyList<string> changedPaths = await SmartTestStepExpander
            .CollectChangedPathsAsync(task.WorktreePath!, effectiveConfig, _processRunner, cancellationToken, _vcsProvider, task)
            .ConfigureAwait(false);
        bool isDocsOnly = changedPaths.Count > 0 &&
            NonCodePathClassifier.AreAllNonCodeDocPaths(changedPaths, effectiveConfig.NonCodeDocPatterns);
        return (isDocsOnly, changedPaths);
    }

    private async Task<(bool IsClean, string? CommitHash, string? TreeHash)> CaptureWorktreeTreeStateAsync(
        string worktreePath,
        TaskItem? task = null,
        CancellationToken cancellationToken = default)
    {
        if (_vcsProvider is not null && (!_vcsProvider.Capabilities.SupportsLocalCommit || _vcsProvider.Capabilities.UsesInPlaceWorkspace))
        {
            try
            {
                TaskItem targetTask = task ?? new TaskItem { WorktreePath = worktreePath };
                VcsCandidateSnapshot snap = await _vcsProvider.CaptureCandidateAsync(targetTask, cancellationToken).ConfigureAwait(false);
                return (snap.IsClean, snap.CommitOrRevision, snap.Fingerprint);
            }
            catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
            {
                throw;
            }
            catch
            {
                return (false, null, null);
            }
        }

        try
        {
            TimeSpan gitTimeout = ProcessTimeoutHelper.Resolve(_boardService.Config.GitCommandTimeoutSeconds);
            CommandExecutionResult statusRes = await _processRunner.RunAsync(
                GitConsts.GIT_EXECUTABLE,
                ["status", "--porcelain"],
                worktreePath,
                gitTimeout,
                cancellationToken).ConfigureAwait(false);

            bool clean = statusRes.Succeeded && string.IsNullOrWhiteSpace(statusRes.StandardOutput);

            CommandExecutionResult headRes = await _processRunner.RunAsync(
                GitConsts.GIT_EXECUTABLE,
                ["rev-parse", "HEAD"],
                worktreePath,
                gitTimeout,
                cancellationToken).ConfigureAwait(false);

            CommandExecutionResult treeRes = await _processRunner.RunAsync(
                GitConsts.GIT_EXECUTABLE,
                ["rev-parse", "HEAD^{tree}"],
                worktreePath,
                gitTimeout,
                cancellationToken).ConfigureAwait(false);

            string? commitHash = headRes.Succeeded ? headRes.StandardOutput.Trim() : null;
            string? treeHash = treeRes.Succeeded ? treeRes.StandardOutput.Trim() : null;
            return (clean, commitHash, treeHash);
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch
        {
            return (false, null, null);
        }
    }

    private string? TryPersistLogFile(string runId, string content)
    {
        try
        {
            string dbDir = Path.GetDirectoryName(_boardService.Config.ResolveDatabasePath()) ?? _boardService.Config.RepositoryRoot;
            string logDir = Path.Combine(dbDir, BoardCoreConsts.DEFAULT_TEST_LOG_SUBDIR);
            Directory.CreateDirectory(logDir);
            string logPath = Path.Combine(logDir, $"run-{runId}.log");
            File.WriteAllText(logPath, content, Encoding.UTF8);
            return logPath;
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "保存托管测试日志 {RunId} 失败", runId);
            return null;
        }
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
            }
        }
    }

    private static string BuildRunId(long taskId, string prefix = "t")
    {
        return $"{prefix}{taskId}-{DateTimeOffset.UtcNow:HHmmss}-{Guid.NewGuid().ToString("N")[..6]}";
    }

    private static string NormalizePresetKey(string? verifyPreset)
    {
        return string.IsNullOrWhiteSpace(verifyPreset)
            ? BoardCoreConsts.VERIFY_PRESET_DEFAULT
            : verifyPreset.Trim().ToLowerInvariant();
    }

    private static string TrimTail(string text, int maxLength)
    {
        if (string.IsNullOrEmpty(text) || text.Length <= maxLength)
        {
            return text;
        }

        return text[^maxLength..];
    }

    private static bool ContainsHeavyBuildOrTestStep(IReadOnlyList<TestRunStepSpec> steps)
    {
        foreach (TestRunStepSpec step in steps)
        {
            if (string.Equals(step.Executable, DOTNET_EXECUTABLE, StringComparison.OrdinalIgnoreCase) &&
                step.Arguments is { Count: > 0 } &&
                (string.Equals(step.Arguments[0], "build", StringComparison.OrdinalIgnoreCase) ||
                 string.Equals(step.Arguments[0], "test", StringComparison.OrdinalIgnoreCase)))
            {
                return true;
            }

            string commandText = !string.IsNullOrWhiteSpace(step.ShellCommand)
                ? step.ShellCommand
                : step.DisplayCommand;
            if (commandText.Contains("dotnet build", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("dotnet test", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("pytest", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("vitest", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("jest", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("cargo test", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("cargo build", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("go test", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("npm test", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("pnpm test", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("yarn test", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("mvn test", StringComparison.OrdinalIgnoreCase) ||
                commandText.Contains("gradle test", StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }
        }

        return false;
    }

    private (Enum_TestRunKind Kind, List<TestRunStepSpec> Steps) BuildSteps(
        string resolvedPreset,
        string? normalizedFilter,
        string? normalizedTarget,
        string? workingDirectory,
        BoardProjectConfig? overrideConfig = null)
    {
        BoardProjectConfig cfg = overrideConfig ?? _boardService.Config;
        if (normalizedFilter is not null)
        {
            string? customTemplate = cfg.SmartTest?.FilterCommandTemplate;
            if (!string.IsNullOrWhiteSpace(customTemplate))
            {
                string renderedTarget = !string.IsNullOrWhiteSpace(normalizedTarget)
                    ? normalizedTarget
                    : (!string.IsNullOrWhiteSpace(cfg.DefaultTestTarget)
                        ? cfg.DefaultTestTarget.Trim()
                        : string.Empty);
                string cmd = customTemplate.Trim()
                    .Replace("{filter}", normalizedFilter, StringComparison.OrdinalIgnoreCase)
                    .Replace("{target}", renderedTarget, StringComparison.OrdinalIgnoreCase)
                    .Trim();
                return (Enum_TestRunKind.Filtered,
                [
                    new TestRunStepSpec
                    {
                        DisplayCommand = cmd,
                        ShellCommand = cmd
                    }
                ]);
            }

            string target = ResolveDefaultFilterTestTarget(normalizedTarget, workingDirectory, cfg);
            return (Enum_TestRunKind.Filtered,
            [
                new TestRunStepSpec
                {
                    DisplayCommand = $"dotnet build {target}",
                    Executable = DOTNET_EXECUTABLE,
                    Arguments = ["build", target]
                },
                new TestRunStepSpec
                {
                    DisplayCommand = $"dotnet test {target} --no-build --filter \"{normalizedFilter}\"",
                    Executable = DOTNET_EXECUTABLE,
                    Arguments = ["test", target, "--no-build", "--filter", normalizedFilter]
                }
            ]);
        }

        List<TestRunStepSpec> steps = cfg
            .ResolveVerifyCommands(resolvedPreset)
            .Where(cmd => !string.IsNullOrWhiteSpace(cmd))
            .Select(cmd => new TestRunStepSpec
            {
                DisplayCommand = cmd.Trim(),
                ShellCommand = cmd.Trim()
            })
            .ToList();

        if (steps.Count == 0)
        {
            throw new InvalidOperationException($"验证预设 '{resolvedPreset}' 未配置任何可执行命令。");
        }

        return (Enum_TestRunKind.Preset, steps);
    }

    private string ResolveDefaultFilterTestTarget(string? normalizedTarget, string? workingDirectory, BoardProjectConfig? overrideConfig = null)
    {
        BoardProjectConfig cfg = overrideConfig ?? _boardService.Config;
        if (!string.IsNullOrWhiteSpace(normalizedTarget))
        {
            return normalizedTarget;
        }

        if (!string.IsNullOrWhiteSpace(cfg.DefaultTestTarget))
        {
            return cfg.DefaultTestTarget.Trim();
        }

        string? searchRoot = !string.IsNullOrWhiteSpace(workingDirectory) && Directory.Exists(workingDirectory)
            ? workingDirectory
            : (!string.IsNullOrWhiteSpace(_boardService.Config.RepositoryRoot) && Directory.Exists(_boardService.Config.RepositoryRoot)
                ? _boardService.Config.RepositoryRoot
                : null);

        if (!string.IsNullOrWhiteSpace(searchRoot))
        {
            string? detected = TryDetectDotnetTarget(searchRoot);
            if (!string.IsNullOrWhiteSpace(detected))
            {
                return detected;
            }
        }

        return DEFAULT_FALLBACK_TEST_TARGET;
    }

    private static string? TryDetectDotnetTarget(string rootDir)
    {
        try
        {
            string? rootSln = Directory.EnumerateFiles(rootDir, "*.sln", SearchOption.TopDirectoryOnly)
                .Concat(Directory.EnumerateFiles(rootDir, "*.slnx", SearchOption.TopDirectoryOnly))
                .OrderBy(p => p, StringComparer.OrdinalIgnoreCase)
                .FirstOrDefault();
            if (!string.IsNullOrWhiteSpace(rootSln))
            {
                return Path.GetRelativePath(rootDir, rootSln).Replace('\\', '/');
            }

            foreach (string subDir in Directory.EnumerateDirectories(rootDir).OrderBy(p => p, StringComparer.OrdinalIgnoreCase))
            {
                string dirName = Path.GetFileName(subDir);
                if (dirName.StartsWith('.') ||
                    string.Equals(dirName, "node_modules", StringComparison.OrdinalIgnoreCase) ||
                    string.Equals(dirName, "bin", StringComparison.OrdinalIgnoreCase) ||
                    string.Equals(dirName, "obj", StringComparison.OrdinalIgnoreCase) ||
                    string.Equals(dirName, "local", StringComparison.OrdinalIgnoreCase) ||
                    string.Equals(dirName, "Temp", StringComparison.OrdinalIgnoreCase))
                {
                    continue;
                }

                string? childSln = Directory.EnumerateFiles(subDir, "*.sln", SearchOption.TopDirectoryOnly)
                    .Concat(Directory.EnumerateFiles(subDir, "*.slnx", SearchOption.TopDirectoryOnly))
                    .OrderBy(p => p, StringComparer.OrdinalIgnoreCase)
                    .FirstOrDefault();
                if (!string.IsNullOrWhiteSpace(childSln))
                {
                    return Path.GetRelativePath(rootDir, childSln).Replace('\\', '/');
                }
            }
        }
        catch
        {
            // 自动探测失败时退化为当前目录 "."。
        }

        return null;
    }

    private void RestorePersistedState()
    {
        if (_stateRepository is null)
        {
            return;
        }

        try
        {
            IReadOnlyList<PersistedVerifiedTree> trees = _stateRepository.LoadVerifiedTrees();
            IReadOnlyList<PersistedQueuedTestRun> queuedRuns = _stateRepository.LoadQueuedRuns();
            Dictionary<long, TaskItem> taskById = _boardService
                .ListTasks(new TaskFilterQuery { IncludeArchived = true })
                .ToDictionary(item => item.Id);
            bool hasExecutableMergeWork = _boardService.HasExecutableMergeWork();
            List<string> staleRunIdsToDelete = [];
            int restoredQueuedCount = 0;

            lock (_syncRoot)
            {
                foreach (PersistedVerifiedTree tree in trees)
                {
                    _verifiedTrees[(tree.TaskId, NormalizePresetKey(tree.PresetKey))] =
                        new VerifiedTreeRecord(tree.TreeHash, tree.CommitHash, tree.RunId, tree.VerifiedAtUtc, EnqueueSequence: 0);
                }

                foreach (PersistedQueuedTestRun persisted in queuedRuns)
                {
                    if (!CanRestorePersistedQueuedRun(persisted, taskById))
                    {
                        staleRunIdsToDelete.Add(persisted.RunId);
                        _logger.LogInformation(
                            "丢弃过期排队测试记录 {RunId}（工单 #{TaskId} 不存在、状态不可测试或工作区路径已变更）。",
                            persisted.RunId,
                            persisted.TaskId);
                        continue;
                    }

                    try
                    {
                        (Enum_TestRunKind kind, List<TestRunStepSpec> steps) = BuildSteps(
                            persisted.VerifyPreset,
                            persisted.Filter,
                            persisted.TestTarget,
                            persisted.WorkingDirectory);
                        TestQueueEntry entry = new(
                            persisted.RunId,
                            persisted.TaskId,
                            persisted.TaskTitle,
                            kind,
                            persisted.VerifyPreset,
                            persisted.Filter,
                            persisted.WorkingDirectory,
                            persisted.Priority,
                            steps,
                            persisted.EnqueuedAtUtc,
                            isExternalSlotLease: false,
                            testTarget: persisted.TestTarget,
                            stepLabelRules: _boardService.Config.StepLabelRules,
                            expectedBranchName: taskById.TryGetValue(persisted.TaskId, out TaskItem? restoredTask) ? restoredTask.BranchName : null)
                        {
                            IsFullSuiteRun = kind == Enum_TestRunKind.Preset &&
                                !steps.Any(s => s.ShellCommand is not null && SmartTestStepExpander.IsSmartToken(s.ShellCommand)) &&
                                TestCoverageDropGuard.IsImplicitFullSuitePreset(
                                    persisted.VerifyPreset,
                                    steps.Select(s => s.DisplayCommand ?? s.ShellCommand))
                        };
                        _allRuns[entry.RunId] = entry;
                        _runEnqueueSequence[entry.RunId] = ++_nextEnqueueSequence;
                        InsertQueuedSortedUnderLock(entry);
                        EnqueueRecordSpanEnqueuedUnderLock(entry);
                        restoredQueuedCount++;
                    }
                    catch (Exception ex)
                    {
                        _logger.LogWarning(ex, "跳过无法恢复的排队测试 {RunId}（工单 #{TaskId}）", persisted.RunId, persisted.TaskId);
                        staleRunIdsToDelete.Add(persisted.RunId);
                    }
                }

                if (restoredQueuedCount > 0)
                {
                    PumpQueueUnderLock(hasExecutableMergeWork);
                }
            }

            foreach (string staleRunId in staleRunIdsToDelete)
            {
                try
                {
                    _stateRepository.DeleteQueuedRun(staleRunId);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "清理启动恢复过期排队测试记录 {RunId} 失败", staleRunId);
                }
            }

            if (trees.Count > 0 || restoredQueuedCount > 0)
            {
                _logger.LogInformation(
                    "已从数据库恢复托管测试队列状态：排队测试 {QueuedCount} 条，已验证代码树缓存 {TreeCount} 条。",
                    restoredQueuedCount,
                    trees.Count);
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "启动恢复托管测试队列持久化状态时发生异常");
        }
    }

    private static bool CanRestorePersistedQueuedRun(
        PersistedQueuedTestRun persisted,
        IReadOnlyDictionary<long, TaskItem> taskById)
    {
        if (string.IsNullOrWhiteSpace(persisted.WorkingDirectory) || !Directory.Exists(persisted.WorkingDirectory))
        {
            return false;
        }

        if (!taskById.TryGetValue(persisted.TaskId, out TaskItem? task) || task.IsArchived)
        {
            return false;
        }

        if (task.Status is not (Enum_TaskStatus.Running or Enum_TaskStatus.MergeQueued or Enum_TaskStatus.Waiting))
        {
            return false;
        }

        if (string.IsNullOrWhiteSpace(task.WorktreePath))
        {
            return false;
        }

        return string.Equals(
            NormalizeDirectoryPath(task.WorktreePath),
            NormalizeDirectoryPath(persisted.WorkingDirectory),
            StringComparison.OrdinalIgnoreCase);
    }

    private static string NormalizeDirectoryPath(string path)
    {
        return Path.GetFullPath(path).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
    }

    public async Task FlushPersistenceAsync(CancellationToken cancellationToken = default)
    {
        if (_persistenceChannel is null || _persistenceWorkerTask is null)
        {
            return;
        }

        TaskCompletionSource flushTcs = new(TaskCreationOptions.RunContinuationsAsynchronously);
        if (_persistenceChannel.Writer.TryWrite(new PersistenceWorkItem(PersistenceOpKind.Flush, 0, FlushTcs: flushTcs)))
        {
            await flushTcs.Task.WaitAsync(cancellationToken).ConfigureAwait(false);
        }
        else
        {
            await _persistenceWorkerTask.WaitAsync(cancellationToken).ConfigureAwait(false);
        }
    }

    public async ValueTask DisposeAsync()
    {
        if (Interlocked.Exchange(ref _disposed, 1) != 0)
        {
            return;
        }

        if (_persistenceChannel is not null)
        {
            _persistenceChannel.Writer.TryComplete();
        }

        if (_persistenceWorkerTask is not null)
        {
            try
            {
                await _persistenceWorkerTask.ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "排空托管测试队列后台持久化 Channel 时发生异常");
            }
        }
    }

    private void EnqueuePersistQueuedRunUnderLock(TestQueueEntry entry, string? testTarget)
    {
        if (_stateRepository is null || _persistenceChannel is null)
        {
            return;
        }

        long version = ++_persistenceVersion;
        _latestQueuedRunPersistenceVersions[entry.RunId] = version;
        _persistenceChannel.Writer.TryWrite(new PersistenceWorkItem(
            PersistenceOpKind.UpsertQueuedRun,
            version,
            RunId: entry.RunId,
            QueuedRun: new PersistedQueuedTestRun
            {
                RunId = entry.RunId,
                TaskId = entry.TaskId,
                TaskTitle = entry.TaskTitle,
                Kind = entry.Kind,
                VerifyPreset = entry.VerifyPreset,
                Filter = entry.Filter,
                TestTarget = testTarget,
                WorkingDirectory = entry.WorkingDirectory,
                Priority = entry.Priority,
                EnqueuedAtUtc = entry.EnqueuedAtUtc
            }));
    }

    private void EnqueueDeleteQueuedRunUnderLock(string runId)
    {
        if (_stateRepository is null || _persistenceChannel is null || string.IsNullOrWhiteSpace(runId))
        {
            return;
        }

        long version = ++_persistenceVersion;
        _latestQueuedRunPersistenceVersions[runId] = version;
        _persistenceChannel.Writer.TryWrite(new PersistenceWorkItem(
            PersistenceOpKind.DeleteQueuedRun,
            version,
            RunId: runId));
    }

    private void EnqueuePersistVerifiedTreeUnderLock(
        long taskId,
        string presetKey,
        string treeHash,
        string? commitHash,
        string runId,
        DateTimeOffset verifiedAtUtc)
    {
        if (_stateRepository is null || _persistenceChannel is null)
        {
            return;
        }

        long version = ++_persistenceVersion;
        _latestVerifiedTreePersistenceVersions[(taskId, presetKey)] = version;
        _persistenceChannel.Writer.TryWrite(new PersistenceWorkItem(
            PersistenceOpKind.UpsertVerifiedTree,
            version,
            RunId: runId,
            VerifiedTree: new PersistedVerifiedTree
            {
                TaskId = taskId,
                PresetKey = presetKey,
                TreeHash = treeHash,
                CommitHash = commitHash,
                RunId = runId,
                VerifiedAtUtc = verifiedAtUtc
            }));
    }

    private async Task ProcessPersistenceQueueAsync()
    {
        if (_persistenceChannel is null)
        {
            return;
        }

        try
        {
            await foreach (PersistenceWorkItem item in _persistenceChannel.Reader.ReadAllAsync().ConfigureAwait(false))
            {
                ExecutePersistenceWorkItem(item);
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "托管测试队列后台持久化循环异常退出");
        }
    }

    private void ExecutePersistenceWorkItem(PersistenceWorkItem item)
    {
        switch (item.Kind)
        {
            case PersistenceOpKind.UpsertQueuedRun:
                if (_stateRepository is null || item.QueuedRun is null)
                {
                    return;
                }

                if (_latestQueuedRunPersistenceVersions.TryGetValue(item.QueuedRun.RunId, out long latestUpsertVer) &&
                    item.Version < latestUpsertVer)
                {
                    return;
                }

                try
                {
                    _stateRepository.UpsertQueuedRun(item.QueuedRun);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "持久化排队测试 {RunId} 失败", item.QueuedRun.RunId);
                }
                break;

            case PersistenceOpKind.DeleteQueuedRun:
                if (_stateRepository is null || string.IsNullOrWhiteSpace(item.RunId))
                {
                    return;
                }

                if (_latestQueuedRunPersistenceVersions.TryGetValue(item.RunId, out long latestDeleteVer) &&
                    item.Version < latestDeleteVer)
                {
                    return;
                }

                try
                {
                    _stateRepository.DeleteQueuedRun(item.RunId);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "清理已出队测试记录 {RunId} 失败", item.RunId);
                }
                finally
                {
                    _latestQueuedRunPersistenceVersions.TryRemove(
                        new KeyValuePair<string, long>(item.RunId, item.Version));
                }
                break;

            case PersistenceOpKind.UpsertVerifiedTree:
                if (_stateRepository is null || item.VerifiedTree is null)
                {
                    return;
                }

                (long TaskId, string PresetKey) treeKey = (item.VerifiedTree.TaskId, item.VerifiedTree.PresetKey);
                if (_latestVerifiedTreePersistenceVersions.TryGetValue(treeKey, out long latestTreeVer) &&
                    item.Version < latestTreeVer)
                {
                    return;
                }

                try
                {
                    _stateRepository.UpsertVerifiedTree(item.VerifiedTree);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "持久化已验证代码树缓存失败（工单 #{TaskId}）", item.VerifiedTree.TaskId);
                }
                break;

            case PersistenceOpKind.RecordSpanEnqueued:
                if (_timelineRepository is null || string.IsNullOrWhiteSpace(item.RunId))
                {
                    return;
                }

                try
                {
                    _timelineRepository.RecordTestRunEnqueued(
                        item.RunId,
                        item.TaskId,
                        item.RunKind,
                        item.VerifyPreset ?? BoardCoreConsts.VERIFY_PRESET_DEFAULT,
                        item.TimestampUtc);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "记录测试排队开始失败：{RunId}", item.RunId);
                }
                break;

            case PersistenceOpKind.RecordSpanStarted:
                if (_timelineRepository is null || string.IsNullOrWhiteSpace(item.RunId))
                {
                    return;
                }

                try
                {
                    _timelineRepository.RecordTestRunStarted(
                        item.RunId,
                        item.TaskId,
                        item.RunKind,
                        item.VerifyPreset ?? BoardCoreConsts.VERIFY_PRESET_DEFAULT,
                        item.TimestampUtc);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "记录测试时段开始失败：{RunId}", item.RunId);
                }
                break;

            case PersistenceOpKind.RecordSpanCompleted:
                if (_timelineRepository is null || string.IsNullOrWhiteSpace(item.RunId))
                {
                    return;
                }

                try
                {
                    _timelineRepository.RecordTestRunCompleted(item.RunId, item.RunStatus, item.TimestampUtc);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "记录测试时段结束失败：{RunId}", item.RunId);
                }
                break;

            case PersistenceOpKind.Flush:
                item.FlushTcs?.TrySetResult();
                break;
        }
    }

    private enum PersistenceOpKind
    {
        UpsertQueuedRun,
        DeleteQueuedRun,
        UpsertVerifiedTree,
        RecordSpanEnqueued,
        RecordSpanStarted,
        RecordSpanCompleted,
        Flush
    }

    private readonly record struct PersistenceWorkItem(
        PersistenceOpKind Kind,
        long Version,
        string? RunId = null,
        PersistedQueuedTestRun? QueuedRun = null,
        PersistedVerifiedTree? VerifiedTree = null,
        long TaskId = 0,
        Enum_TestRunKind RunKind = Enum_TestRunKind.Preset,
        string? VerifyPreset = null,
        Enum_TestRunStatus RunStatus = Enum_TestRunStatus.Queued,
        DateTimeOffset TimestampUtc = default,
        TaskCompletionSource? FlushTcs = null);

    private sealed record VerifiedTreeRecord(
        string TreeHash,
        string? CommitHash,
        string RunId,
        DateTimeOffset VerifiedAtUtc,
        long EnqueueSequence = 0);
}

public sealed record DocsOnlyShortcutResult(
    bool IsDocsOnly,
    IReadOnlyList<string> ChangedPaths,
    bool NeedsManualCommit = false);
