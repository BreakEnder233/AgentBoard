using System.Diagnostics;
using System.Text;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using Microsoft.Extensions.Logging;

namespace AgentBoard.Server.Services;

/// <summary>
/// 全局托管测试队列服务：统一限制并发测试任务槽位，支持合并队列高优先插队但不顶替正在运行的测试，
/// 为 Agent 提供零消耗等待唤醒，并记录干净代码树的完整预设通过哈希供合并队列复用。
/// </summary>
public sealed class TestExecutionQueueService : ITestSlotCoordinator
{
    private const string DEFAULT_FILTER_TEST_TARGET = "Engine/GalaxyBox.sln";
    private const string DOTNET_EXECUTABLE = "dotnet";
    private const int STEP_SNIPPET_LIMIT = 2400;

    private readonly TaskBoardService _boardService;
    private readonly IProcessRunner _processRunner;
    private readonly BoardChangeNotifier _notifier;
    private readonly ILogger<TestExecutionQueueService> _logger;
    private readonly Lock _syncRoot = new();
    private readonly List<QueueEntry> _queued = [];
    private readonly Dictionary<string, QueueEntry> _running = new(StringComparer.OrdinalIgnoreCase);
    private readonly Dictionary<string, QueueEntry> _allRuns = new(StringComparer.OrdinalIgnoreCase);
    private readonly LinkedList<string> _completedOrder = [];
    private readonly Dictionary<(long TaskId, string PresetKey), VerifiedTreeRecord> _verifiedTrees = [];

    public TestExecutionQueueService(
        TaskBoardService boardService,
        IProcessRunner processRunner,
        BoardChangeNotifier notifier,
        ILogger<TestExecutionQueueService> logger)
    {
        _boardService = boardService;
        _processRunner = processRunner;
        _notifier = notifier;
        _logger = logger;
    }

    public TestRunRecord EnqueueTaskTestRun(
        long taskId,
        string? verifyPreset = null,
        string? filter = null,
        string? testTarget = null)
    {
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        TaskItem task = detail.Task;

        if (string.IsNullOrWhiteSpace(task.WorktreePath) || !Directory.Exists(task.WorktreePath))
        {
            throw new InvalidOperationException($"工单 #{taskId} 尚未分配有效 Worktree 目录，无法托管运行测试。");
        }

        string resolvedPreset = string.IsNullOrWhiteSpace(verifyPreset) ? task.VerifyPreset : verifyPreset.Trim();
        string? normalizedFilter = string.IsNullOrWhiteSpace(filter) ? null : filter.Trim();
        Enum_TestRunKind kind;
        List<TestRunStepSpec> steps;

        if (normalizedFilter is not null)
        {
            kind = Enum_TestRunKind.Filtered;
            string target = string.IsNullOrWhiteSpace(testTarget) ? DEFAULT_FILTER_TEST_TARGET : testTarget.Trim();
            steps =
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
            ];
        }
        else
        {
            kind = Enum_TestRunKind.Preset;
            steps = _boardService.Config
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
        }

        string runId = BuildRunId(task.Id);
        int retryTotal = task.RetryCount + task.UpstreamConflictRetryCount;
        int effectivePriority = retryTotal > 0
            ? BoardCoreConsts.TEST_PRIORITY_MERGE_RETRY_BOOST
              + (retryTotal * BoardCoreConsts.TEST_PRIORITY_MERGE_RETRY_STEP)
              + task.Priority
            : task.Priority;
        QueueEntry entry = new(
            runId,
            task.Id,
            task.Title,
            kind,
            resolvedPreset,
            normalizedFilter,
            task.WorktreePath,
            effectivePriority,
            steps,
            DateTimeOffset.UtcNow);

        TestRunRecord snapshot;
        List<QueueEntry> cancelledOld = [];
        lock (_syncRoot)
        {
            // 同工单若有尚未开跑的旧排队测试，直接替换为最新请求；绝不顶替正在运行的测试任务。
            for (int i = _queued.Count - 1; i >= 0; i--)
            {
                QueueEntry existing = _queued[i];
                if (existing.TaskId == task.Id && existing.Kind != Enum_TestRunKind.MergeVerify)
                {
                    _queued.RemoveAt(i);
                    existing.MarkCancelled($"已被工单 #{task.Id} 的新测试请求 {runId} 替代。");
                    RecordCompletedUnderLock(existing);
                    cancelledOld.Add(existing);
                }
            }

            _allRuns[runId] = entry;
            InsertQueuedSortedUnderLock(entry);
            PumpQueueUnderLock();
            snapshot = entry.ToRecord(GetQueuePositionUnderLock(entry.RunId));
        }

        foreach (QueueEntry oldEntry in cancelledOld)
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
        Func<CancellationToken, Task<T>> action,
        CancellationToken cancellationToken)
    {
        string runId = BuildRunId(taskId, prefix: "merge");
        string resolvedPreset = string.IsNullOrWhiteSpace(verifyPreset) ? BoardCoreConsts.VERIFY_PRESET_DEFAULT : verifyPreset.Trim();
        QueueEntry entry = new(
            runId,
            taskId,
            taskTitle,
            Enum_TestRunKind.MergeVerify,
            resolvedPreset,
            filter: null,
            workingDirectory: _boardService.Config.RepositoryRoot,
            priority: BoardCoreConsts.TEST_PRIORITY_MERGE_VERIFY,
            steps: [],
            enqueuedAtUtc: DateTimeOffset.UtcNow,
            isExternalSlotLease: true);

        lock (_syncRoot)
        {
            _allRuns[runId] = entry;
            InsertQueuedSortedUnderLock(entry);
            PumpQueueUnderLock();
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
                        cancelledFromQueue = true;
                    }
                }

                if (cancelledFromQueue)
                {
                    entry.SlotGrantedTcs!.TrySetCanceled(cancellationToken);
                    entry.SignalCompleted();
                    _notifier.NotifyChanged($"test_queue_cancelled:{taskId}");
                }
            });

            await entry.SlotGrantedTcs!.Task.ConfigureAwait(false);
            slotAcquired = true;

            T result = await action(cancellationToken).ConfigureAwait(false);
            CompleteExternalLease(entry, Enum_TestRunStatus.Succeeded, "合并队列验证执行结束。", null);
            return result;
        }
        catch (OperationCanceledException) when (!slotAcquired)
        {
            throw;
        }
        catch (OperationCanceledException)
        {
            CompleteExternalLease(entry, Enum_TestRunStatus.Cancelled, "合并队列验证已取消。", null);
            throw;
        }
        catch (Exception ex)
        {
            CompleteExternalLease(entry, Enum_TestRunStatus.Failed, "合并队列验证异常终止。", ex.Message);
            throw;
        }
    }

    public bool TryFindReusableVerifiedTree(
        long taskId,
        string verifyPreset,
        string treeHash,
        out string? verifiedRunId)
    {
        verifiedRunId = null;
        if (string.IsNullOrWhiteSpace(treeHash))
        {
            return false;
        }

        string presetKey = NormalizePresetKey(verifyPreset);
        lock (_syncRoot)
        {
            if (_verifiedTrees.TryGetValue((taskId, presetKey), out VerifiedTreeRecord? record) &&
                string.Equals(record.TreeHash, treeHash.Trim(), StringComparison.OrdinalIgnoreCase))
            {
                verifiedRunId = record.RunId;
                return true;
            }
        }

        return false;
    }

    public void NotifyConcurrencyLimitChanged()
    {
        bool startedAny;
        lock (_syncRoot)
        {
            startedAny = PumpQueueUnderLock();
        }

        if (startedAny)
        {
            _notifier.NotifyChanged("test_queue_limit_changed");
        }
    }

    public TestRunRecord? GetRun(string runId)
    {
        lock (_syncRoot)
        {
            if (!_allRuns.TryGetValue(runId, out QueueEntry? entry))
            {
                return null;
            }

            return entry.ToRecord(GetQueuePositionUnderLock(entry.RunId));
        }
    }

    public async Task<TestRunRecord?> WaitForCompletionAsync(string runId, CancellationToken cancellationToken)
    {
        QueueEntry? entry;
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
        QueueEntry? cancelled = null;
        lock (_syncRoot)
        {
            if (!_allRuns.TryGetValue(runId, out QueueEntry? entry))
            {
                return false;
            }

            if (entry.Status != Enum_TestRunStatus.Queued || !_queued.Remove(entry))
            {
                return false;
            }

            entry.MarkCancelled(string.IsNullOrWhiteSpace(reason) ? "排队中的测试任务已被取消。" : reason.Trim());
            RecordCompletedUnderLock(entry);
            cancelled = entry;
        }

        cancelled.SlotGrantedTcs?.TrySetCanceled();
        cancelled.SignalCompleted();
        _notifier.NotifyChanged($"test_queue_cancelled:{cancelled.TaskId}");
        return true;
    }

    public TestQueueSnapshot GetSnapshot()
    {
        lock (_syncRoot)
        {
            List<TestRunRecord> running = _running.Values
                .OrderBy(item => item.StartedAtUtc)
                .Select(item => item.ToRecord(0))
                .ToList();

            List<TestRunRecord> queued = _queued
                .Select((item, idx) => item.ToRecord(idx + 1))
                .ToList();

            List<TestRunRecord> recentCompleted = [];
            foreach (string id in _completedOrder)
            {
                if (_allRuns.TryGetValue(id, out QueueEntry? item))
                {
                    recentCompleted.Add(item.ToRecord(0));
                }
            }

            return new TestQueueSnapshot
            {
                MaxConcurrentTestRuns = _boardService.Runtime.EffectiveMaxConcurrentTestRuns,
                ActiveCount = running.Count,
                QueuedCount = queued.Count,
                Running = running,
                Queued = queued,
                RecentCompleted = recentCompleted
            };
        }
    }

    private void CompleteExternalLease(QueueEntry entry, Enum_TestRunStatus finalStatus, string summary, string? error)
    {
        lock (_syncRoot)
        {
            _running.Remove(entry.RunId);
            entry.MarkCompleted(finalStatus, summary, error, reusableForMerge: false);
            RecordCompletedUnderLock(entry);
            PumpQueueUnderLock();
        }

        entry.SignalCompleted();
        _notifier.NotifyChanged($"test_queue_completed:{entry.TaskId}");
    }

    private bool PumpQueueUnderLock()
    {
        int limit = Math.Max(BoardCoreConsts.MIN_CONCURRENT_TEST_RUNS, _boardService.Runtime.EffectiveMaxConcurrentTestRuns);
        bool startedAny = false;

        while (_running.Count < limit && _queued.Count > 0)
        {
            QueueEntry next = _queued[0];
            _queued.RemoveAt(0);
            next.MarkRunning();
            _running[next.RunId] = next;
            startedAny = true;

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

    private async Task ExecuteManagedTestEntryAsync(QueueEntry entry)
    {
        _notifier.NotifyChanged($"test_queue_started:{entry.TaskId}");
        StringBuilder fullLog = new();
        fullLog.AppendLine($"[TestRun] RunId={entry.RunId} Task=#{entry.TaskId} Kind={entry.Kind} Preset={entry.VerifyPreset} Filter={entry.Filter ?? "-"}");
        fullLog.AppendLine($"[Worktree] {entry.WorkingDirectory}");

        bool preClean = false;
        string? preCommitHash = null;
        string? preTreeHash = null;
        if (entry.Kind == Enum_TestRunKind.Preset)
        {
            (preClean, preCommitHash, preTreeHash) = await CaptureWorktreeTreeStateAsync(entry.WorkingDirectory).ConfigureAwait(false);
            entry.CommitHash = preCommitHash;
            entry.TreeHash = preTreeHash;
            fullLog.AppendLine($"[GitBefore] clean={preClean} commit={preCommitHash ?? "-"} tree={preTreeHash ?? "-"}");
        }

        List<TestRunStepResult> stepResults = [];
        bool allSucceeded = true;
        string? failureMessage = null;

        try
        {
            foreach (TestRunStepSpec step in entry.Steps)
            {
                fullLog.AppendLine();
                fullLog.AppendLine($"=== [STEP] {step.DisplayCommand} ===");
                Stopwatch sw = Stopwatch.StartNew();

                CommandExecutionResult cmdResult = step.ShellCommand is not null
                    ? await _processRunner.RunShellCommandAsync(
                        step.ShellCommand,
                        entry.WorkingDirectory,
                        TimeSpan.FromSeconds(GitConsts.DEFAULT_VERIFY_TIMEOUT_SECONDS),
                        CancellationToken.None).ConfigureAwait(false)
                    : await _processRunner.RunAsync(
                        step.Executable!,
                        step.Arguments!,
                        entry.WorkingDirectory,
                        TimeSpan.FromSeconds(GitConsts.DEFAULT_VERIFY_TIMEOUT_SECONDS),
                        CancellationToken.None).ConfigureAwait(false);

                sw.Stop();
                if (!string.IsNullOrWhiteSpace(cmdResult.CombinedOutput))
                {
                    fullLog.AppendLine(cmdResult.CombinedOutput);
                }

                stepResults.Add(new TestRunStepResult
                {
                    Command = step.DisplayCommand,
                    ExitCode = cmdResult.ExitCode,
                    Succeeded = cmdResult.Succeeded,
                    DurationMs = sw.ElapsedMilliseconds,
                    OutputSnippet = TrimTail(cmdResult.CombinedOutput, STEP_SNIPPET_LIMIT)
                });

                if (!cmdResult.Succeeded)
                {
                    allSucceeded = false;
                    failureMessage = $"步骤执行失败（exit={cmdResult.ExitCode}）：{step.DisplayCommand}";
                    break;
                }
            }
        }
        catch (Exception ex)
        {
            allSucceeded = false;
            failureMessage = $"托管测试执行出现异常：{ex.Message}";
            fullLog.AppendLine($"[Exception] {ex}");
            _logger.LogError(ex, "托管测试 {RunId}（工单 #{TaskId}）执行异常", entry.RunId, entry.TaskId);
        }

        bool reusableForMerge = false;
        if (allSucceeded && entry.Kind == Enum_TestRunKind.Preset && preClean && !string.IsNullOrWhiteSpace(preTreeHash))
        {
            (bool postClean, _, string? postTreeHash) = await CaptureWorktreeTreeStateAsync(entry.WorkingDirectory).ConfigureAwait(false);
            reusableForMerge = postClean && string.Equals(preTreeHash, postTreeHash, StringComparison.OrdinalIgnoreCase);
            fullLog.AppendLine($"[GitAfter] clean={postClean} tree={postTreeHash ?? "-"} reusableForMerge={reusableForMerge}");
        }

        string? logPath = TryPersistLogFile(entry.RunId, fullLog.ToString());
        string summary = allSucceeded
            ? (reusableForMerge
                ? $"全部 {stepResults.Count} 步验证通过（代码树干净，合并队列变基无代码文件冲突时将直接复用本次结果）。"
                : $"全部 {stepResults.Count} 步测试验证通过。")
            : failureMessage ?? "托管测试未通过。";

        lock (_syncRoot)
        {
            _running.Remove(entry.RunId);
            entry.LogFilePath = logPath;
            entry.StepResults = stepResults;
            entry.MarkCompleted(
                allSucceeded ? Enum_TestRunStatus.Succeeded : Enum_TestRunStatus.Failed,
                summary,
                allSucceeded ? null : failureMessage,
                reusableForMerge);

            if (reusableForMerge && !string.IsNullOrWhiteSpace(preTreeHash))
            {
                _verifiedTrees[(entry.TaskId, NormalizePresetKey(entry.VerifyPreset))] =
                    new VerifiedTreeRecord(preTreeHash, entry.RunId, DateTimeOffset.UtcNow);
            }

            RecordCompletedUnderLock(entry);
            PumpQueueUnderLock();
        }

        entry.SignalCompleted();
        _notifier.NotifyChanged($"test_queue_completed:{entry.TaskId}");
    }

    private async Task<(bool IsClean, string? CommitHash, string? TreeHash)> CaptureWorktreeTreeStateAsync(string worktreePath)
    {
        try
        {
            CommandExecutionResult statusRes = await _processRunner.RunAsync(
                GitConsts.GIT_EXECUTABLE,
                ["status", "--porcelain"],
                worktreePath,
                TimeSpan.FromSeconds(GitConsts.DEFAULT_GIT_TIMEOUT_SECONDS),
                CancellationToken.None).ConfigureAwait(false);

            bool clean = statusRes.Succeeded && string.IsNullOrWhiteSpace(statusRes.StandardOutput);

            CommandExecutionResult headRes = await _processRunner.RunAsync(
                GitConsts.GIT_EXECUTABLE,
                ["rev-parse", "HEAD"],
                worktreePath,
                TimeSpan.FromSeconds(GitConsts.DEFAULT_GIT_TIMEOUT_SECONDS),
                CancellationToken.None).ConfigureAwait(false);

            CommandExecutionResult treeRes = await _processRunner.RunAsync(
                GitConsts.GIT_EXECUTABLE,
                ["rev-parse", "HEAD^{tree}"],
                worktreePath,
                TimeSpan.FromSeconds(GitConsts.DEFAULT_GIT_TIMEOUT_SECONDS),
                CancellationToken.None).ConfigureAwait(false);

            string? commitHash = headRes.Succeeded ? headRes.StandardOutput.Trim() : null;
            string? treeHash = treeRes.Succeeded ? treeRes.StandardOutput.Trim() : null;
            return (clean, commitHash, treeHash);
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

    private void InsertQueuedSortedUnderLock(QueueEntry entry)
    {
        int insertIndex = _queued.Count;
        for (int i = 0; i < _queued.Count; i++)
        {
            QueueEntry current = _queued[i];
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

    private void RecordCompletedUnderLock(QueueEntry entry)
    {
        _completedOrder.AddFirst(entry.RunId);
        while (_completedOrder.Count > BoardCoreConsts.DEFAULT_TEST_QUEUE_RECENT_HISTORY_LIMIT)
        {
            string oldest = _completedOrder.Last!.Value;
            _completedOrder.RemoveLast();
            if (!_running.ContainsKey(oldest) && !_queued.Any(q => string.Equals(q.RunId, oldest, StringComparison.OrdinalIgnoreCase)))
            {
                _allRuns.Remove(oldest);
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

    private sealed record VerifiedTreeRecord(string TreeHash, string RunId, DateTimeOffset VerifiedAtUtc);

    private sealed class QueueEntry
    {
        public string RunId { get; }
        public long TaskId { get; }
        public string TaskTitle { get; }
        public Enum_TestRunKind Kind { get; }
        public string VerifyPreset { get; }
        public string? Filter { get; }
        public string WorkingDirectory { get; }
        public int Priority { get; }
        public IReadOnlyList<TestRunStepSpec> Steps { get; set; }
        public DateTimeOffset EnqueuedAtUtc { get; }
        public bool IsExternalSlotLease { get; }
        public TaskCompletionSource<bool>? SlotGrantedTcs { get; }
        public TaskCompletionSource<TestRunRecord> CompletionTcs { get; } = new(TaskCreationOptions.RunContinuationsAsynchronously);

        public Enum_TestRunStatus Status { get; private set; } = Enum_TestRunStatus.Queued;
        public DateTimeOffset? StartedAtUtc { get; private set; }
        public DateTimeOffset? CompletedAtUtc { get; private set; }
        public string? CommitHash { get; set; }
        public string? TreeHash { get; set; }
        public bool ReusableForMerge { get; private set; }
        public string? Summary { get; private set; }
        public string? ErrorMessage { get; private set; }
        public string? LogFilePath { get; set; }
        public IReadOnlyList<TestRunStepResult> StepResults { get; set; } = [];

        public bool IsTerminal => Status is Enum_TestRunStatus.Succeeded or Enum_TestRunStatus.Failed or Enum_TestRunStatus.Cancelled;

        public QueueEntry(
            string runId,
            long taskId,
            string taskTitle,
            Enum_TestRunKind kind,
            string verifyPreset,
            string? filter,
            string workingDirectory,
            int priority,
            IReadOnlyList<TestRunStepSpec> steps,
            DateTimeOffset enqueuedAtUtc,
            bool isExternalSlotLease = false)
        {
            RunId = runId;
            TaskId = taskId;
            TaskTitle = taskTitle;
            Kind = kind;
            VerifyPreset = verifyPreset;
            Filter = filter;
            WorkingDirectory = workingDirectory;
            Priority = priority;
            Steps = steps;
            EnqueuedAtUtc = enqueuedAtUtc;
            IsExternalSlotLease = isExternalSlotLease;
            if (isExternalSlotLease)
            {
                SlotGrantedTcs = new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously);
            }
        }

        public void MarkRunning()
        {
            Status = Enum_TestRunStatus.Running;
            StartedAtUtc = DateTimeOffset.UtcNow;
        }

        public void MarkCancelled(string reason)
        {
            Status = Enum_TestRunStatus.Cancelled;
            CompletedAtUtc = DateTimeOffset.UtcNow;
            Summary = reason;
            ErrorMessage = reason;
        }

        public void MarkCompleted(Enum_TestRunStatus status, string summary, string? errorMessage, bool reusableForMerge)
        {
            Status = status;
            CompletedAtUtc = DateTimeOffset.UtcNow;
            Summary = summary;
            ErrorMessage = errorMessage;
            ReusableForMerge = reusableForMerge;
        }

        public void SignalCompleted()
        {
            CompletionTcs.TrySetResult(ToRecord(0));
        }

        public TestRunRecord ToRecord(int queuePosition) => new()
        {
            RunId = RunId,
            TaskId = TaskId,
            TaskTitle = TaskTitle,
            Kind = Kind,
            VerifyPreset = VerifyPreset,
            Filter = Filter,
            WorkingDirectory = WorkingDirectory,
            Priority = Priority,
            Status = Status,
            QueuePosition = queuePosition,
            CommitHash = CommitHash,
            TreeHash = TreeHash,
            ReusableForMerge = ReusableForMerge,
            EnqueuedAtUtc = EnqueuedAtUtc,
            StartedAtUtc = StartedAtUtc,
            CompletedAtUtc = CompletedAtUtc,
            Summary = Summary,
            ErrorMessage = ErrorMessage,
            LogFilePath = LogFilePath,
            Steps = StepResults
        };
    }
}
