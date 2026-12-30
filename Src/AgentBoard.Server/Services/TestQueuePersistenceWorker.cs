using System.Collections.Concurrent;
using System.Text;
using System.Threading.Channels;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Services;
using Microsoft.Extensions.Logging;

namespace AgentBoard.Server.Services;

/// <summary>
/// 托管测试队列单线程 Channel 持久化协作者：
/// 负责排队项/已验证代码树/时间线时段的单调版本戳异步持久化、启动状态恢复、日志落盘与 <see cref="IAsyncDisposable"/> 排空收尾。
/// </summary>
public sealed class TestQueuePersistenceWorker : IAsyncDisposable
{
    private readonly ITestQueueStateRepository? _stateRepository;
    private readonly ITaskTimelineRepository? _timelineRepository;
    private readonly ILogger _logger;
    private readonly Channel<PersistenceWorkItem>? _persistenceChannel;
    private readonly Task? _persistenceWorkerTask;
    private readonly ConcurrentDictionary<string, long> _latestQueuedRunPersistenceVersions = new(StringComparer.OrdinalIgnoreCase);
    private readonly ConcurrentDictionary<(long TaskId, string PresetKey), long> _latestVerifiedTreePersistenceVersions = new();
    private long _persistenceVersion;
    private int _disposed;

    public TestQueuePersistenceWorker(
        ITestQueueStateRepository? stateRepository,
        ITaskTimelineRepository? timelineRepository,
        ILogger logger)
    {
        _stateRepository = stateRepository;
        _timelineRepository = timelineRepository;
        _logger = logger ?? throw new ArgumentNullException(nameof(logger));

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
    }

    internal void EnqueuePersistQueuedRun(TestQueueEntry entry, string? testTarget)
    {
        ArgumentNullException.ThrowIfNull(entry);
        EnqueuePersistQueuedRun(new PersistedQueuedTestRun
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
        });
    }

    public void EnqueuePersistQueuedRun(PersistedQueuedTestRun queuedRun)
    {
        ArgumentNullException.ThrowIfNull(queuedRun);
        if (_stateRepository is null || _persistenceChannel is null)
        {
            return;
        }

        long version = Interlocked.Increment(ref _persistenceVersion);
        _latestQueuedRunPersistenceVersions[queuedRun.RunId] = version;
        _persistenceChannel.Writer.TryWrite(new PersistenceWorkItem(
            PersistenceOpKind.UpsertQueuedRun,
            version,
            RunId: queuedRun.RunId,
            QueuedRun: queuedRun));
    }

    public void EnqueueDeleteQueuedRun(string runId)
    {
        if (_stateRepository is null || _persistenceChannel is null || string.IsNullOrWhiteSpace(runId))
        {
            return;
        }

        long version = Interlocked.Increment(ref _persistenceVersion);
        _latestQueuedRunPersistenceVersions[runId] = version;
        _persistenceChannel.Writer.TryWrite(new PersistenceWorkItem(
            PersistenceOpKind.DeleteQueuedRun,
            version,
            RunId: runId));
    }

    public void EnqueuePersistVerifiedTree(
        long taskId,
        string presetKey,
        string treeHash,
        string? commitHash,
        string runId,
        DateTimeOffset verifiedAtUtc,
        string? presetCommandHash = null)
    {
        if (_stateRepository is null || _persistenceChannel is null)
        {
            return;
        }

        long version = Interlocked.Increment(ref _persistenceVersion);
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
                PresetCommandHash = string.IsNullOrWhiteSpace(presetCommandHash) ? null : presetCommandHash.Trim(),
                RunId = runId,
                VerifiedAtUtc = verifiedAtUtc
            }));
    }

    internal void EnqueueRecordSpanEnqueued(TestQueueEntry entry, DateTimeOffset? overrideEnqueuedAtUtc = null)
    {
        ArgumentNullException.ThrowIfNull(entry);
        EnqueueRecordSpanEnqueued(
            entry.SpanRunId,
            entry.TaskId,
            entry.Kind,
            entry.VerifyPreset,
            overrideEnqueuedAtUtc ?? entry.EnqueuedAtUtc);
    }

    public void EnqueueRecordSpanEnqueued(
        string spanRunId,
        long taskId,
        Enum_TestRunKind runKind,
        string? verifyPreset,
        DateTimeOffset enqueuedAtUtc)
    {
        if (_timelineRepository is null || _persistenceChannel is null || string.IsNullOrWhiteSpace(spanRunId))
        {
            return;
        }

        long version = Interlocked.Increment(ref _persistenceVersion);
        _persistenceChannel.Writer.TryWrite(new PersistenceWorkItem(
            PersistenceOpKind.RecordSpanEnqueued,
            version,
            RunId: spanRunId,
            TaskId: taskId,
            RunKind: runKind,
            VerifyPreset: verifyPreset,
            TimestampUtc: enqueuedAtUtc));
    }

    internal void EnqueueRecordSpanStarted(TestQueueEntry entry)
    {
        ArgumentNullException.ThrowIfNull(entry);
        EnqueueRecordSpanStarted(
            entry.SpanRunId,
            entry.TaskId,
            entry.Kind,
            entry.VerifyPreset,
            DateTimeOffset.UtcNow);
    }

    public void EnqueueRecordSpanStarted(
        string spanRunId,
        long taskId,
        Enum_TestRunKind runKind,
        string? verifyPreset,
        DateTimeOffset startedAtUtc)
    {
        if (_timelineRepository is null || _persistenceChannel is null || string.IsNullOrWhiteSpace(spanRunId))
        {
            return;
        }

        long version = Interlocked.Increment(ref _persistenceVersion);
        _persistenceChannel.Writer.TryWrite(new PersistenceWorkItem(
            PersistenceOpKind.RecordSpanStarted,
            version,
            RunId: spanRunId,
            TaskId: taskId,
            RunKind: runKind,
            VerifyPreset: verifyPreset,
            TimestampUtc: startedAtUtc));
    }

    public void EnqueueRecordSpanCompleted(string runId, Enum_TestRunStatus status, DateTimeOffset endedAtUtc)
    {
        if (_timelineRepository is null || _persistenceChannel is null || string.IsNullOrWhiteSpace(runId))
        {
            return;
        }

        long version = Interlocked.Increment(ref _persistenceVersion);
        _persistenceChannel.Writer.TryWrite(new PersistenceWorkItem(
            PersistenceOpKind.RecordSpanCompleted,
            version,
            RunId: runId,
            RunStatus: status,
            TimestampUtc: endedAtUtc));
    }

    internal void RestorePersistedState(
        TaskBoardService boardService,
        Lock syncRoot,
        VerifiedTreeReuseService verifiedTreeService,
        Action<TestQueueEntry> enqueueRestoredEntryUnderLock,
        Action<bool> pumpQueueUnderLock)
    {
        if (_stateRepository is null)
        {
            return;
        }

        try
        {
            IReadOnlyList<PersistedVerifiedTree> trees = _stateRepository.LoadVerifiedTrees();
            IReadOnlyList<PersistedQueuedTestRun> queuedRuns = _stateRepository.LoadQueuedRuns();
            Dictionary<long, TaskItem> taskById = boardService
                .ListTasks(new TaskFilterQuery { IncludeArchived = true })
                .ToDictionary(item => item.Id);
            bool hasExecutableMergeWork = boardService.HasExecutableMergeWork();
            List<string> staleRunIdsToDelete = [];
            int restoredQueuedCount = 0;

            lock (syncRoot)
            {
                verifiedTreeService.RestoreVerifiedTreesUnderLock(trees);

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
                        (Enum_TestRunKind kind, List<TestRunStepSpec> steps) = verifiedTreeService.BuildSteps(
                            persisted.VerifyPreset,
                            persisted.Filter,
                            persisted.TestTarget,
                            persisted.WorkingDirectory);
                        taskById.TryGetValue(persisted.TaskId, out TaskItem? restoredTask);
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
                            stepLabelRules: boardService.Config.StepLabelRules,
                            expectedBranchName: restoredTask?.BranchName)
                        {
                            IsFullSuiteRun = kind == Enum_TestRunKind.Preset &&
                                !steps.Any(s => s.ShellCommand is not null && SmartTestStepExpander.IsSmartToken(s.ShellCommand)) &&
                                TestCoverageDropGuard.IsImplicitFullSuitePreset(
                                    persisted.VerifyPreset,
                                    steps.Select(s => s.DisplayCommand ?? s.ShellCommand))
                        };
                        enqueueRestoredEntryUnderLock(entry);
                        EnqueueRecordSpanEnqueued(entry);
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
                    pumpQueueUnderLock(hasExecutableMergeWork);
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

    public static bool CanRestorePersistedQueuedRun(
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

    public string? TryPersistLogFile(BoardProjectConfig config, string runId, string content)
    {
        try
        {
            string dbDir = Path.GetDirectoryName(config.ResolveDatabasePath()) ?? config.RepositoryRoot;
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

    internal static string NormalizeDirectoryPath(string path)
    {
        return Path.GetFullPath(path).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
    }

    public async Task FlushAsync(CancellationToken cancellationToken = default)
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
}
