using System.Text.RegularExpressions;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;

namespace AgentBoard.Server.Services;

/// <summary>
/// 工单归档协作服务：回收单个工单（及可选子工单树）历史产生过的全部关联会话与已终结工单残留工作区并同步执行归档/取消归档。
/// </summary>
public sealed partial class TaskSessionArchiveService
{
    private const string SYNTHETIC_BOUND_PREFIX = "bound-";
    private const int MAX_PARALLEL_ADAPTER_CALLS = 4;

    private readonly TaskBoardService _boardService;
    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly ILogger _logger;
    private readonly IVcsWorkspaceProvider? _vcsProvider;
    private readonly TestExecutionQueueService? _testQueueService;

    public TaskSessionArchiveService(
        TaskBoardService boardService,
        HarnessAdapterRegistry adapterRegistry,
        ILogger logger,
        GitWorkspaceManager? gitManager = null,
        IVcsWorkspaceProvider? vcsProvider = null,
        TestExecutionQueueService? testQueueService = null)
    {
        _boardService = boardService;
        _adapterRegistry = adapterRegistry;
        _logger = logger;
        _vcsProvider = vcsProvider ?? (gitManager is not null
            ? new GitVcsWorkspaceProvider(gitManager, boardService.Config, new ProcessRunner())
            : null);
        _testQueueService = testQueueService;
    }

    public async Task<TaskArchiveResult> ArchiveTaskAsync(
        long taskId,
        bool archived,
        bool includeSubtasks,
        CancellationToken cancellationToken,
        bool syncSessionsInBackground = false)
    {
        TaskDetailSnapshot rootDetail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        bool effectiveIncludeSubtasks = archived || includeSubtasks;
        List<long> targetTaskIds = CollectTargetTaskIds([taskId], effectiveIncludeSubtasks);
        string actionText = archived ? "归档" : "取消归档";

        List<TaskDetailSnapshot> targetDetails = [];
        foreach (long currentTaskId in targetTaskIds)
        {
            TaskDetailSnapshot? detail = currentTaskId == taskId
                ? rootDetail
                : _boardService.GetTaskDetail(currentTaskId);
            if (detail is not null)
            {
                targetDetails.Add(detail);
            }
        }

        if (archived)
        {
            await ReleaseTerminalTaskWorktreesAsync(targetDetails, cancellationToken).ConfigureAwait(false);
        }

        if (syncSessionsInBackground)
        {
            return ArchiveTasksImmediatelyWithBackgroundSessionSync(taskId, rootDetail, targetDetails, targetTaskIds, archived, actionText);
        }

        return await ArchiveTasksSynchronouslyAsync(taskId, rootDetail, targetDetails, targetTaskIds, archived, actionText, cancellationToken).ConfigureAwait(false);
    }

    public async Task<TaskArchiveResult> ArchiveTasksBatchAsync(
        IReadOnlyList<long> taskIds,
        bool archived,
        CancellationToken cancellationToken,
        bool syncSessionsInBackground = true)
    {
        List<long> uniqueIds = taskIds
            .Where(id => id > 0)
            .Distinct()
            .ToList();
        if (uniqueIds.Count == 0)
        {
            throw new ArgumentException("批量归档的工单编号列表不能为空。", nameof(taskIds));
        }

        List<long> targetTaskIds = archived
            ? CollectTargetTaskIds(uniqueIds, includeSubtasks: true)
            : uniqueIds;

        string actionText = archived ? "归档" : "取消归档";
        List<TaskDetailSnapshot> targetDetails = [];
        List<long> resolvedIds = [];
        foreach (long currentId in targetTaskIds)
        {
            TaskDetailSnapshot? detail = _boardService.GetTaskDetail(currentId);
            if (detail is not null)
            {
                targetDetails.Add(detail);
                resolvedIds.Add(currentId);
            }
        }

        if (targetDetails.Count == 0)
        {
            throw new KeyNotFoundException("未找到任何可归档的有效工单。");
        }

        TaskDetailSnapshot primaryDetail = targetDetails[0];
        long primaryId = primaryDetail.Task.Id;
        if (archived)
        {
            await ReleaseTerminalTaskWorktreesAsync(targetDetails, cancellationToken).ConfigureAwait(false);
        }

        if (syncSessionsInBackground)
        {
            return ArchiveTasksImmediatelyWithBackgroundSessionSync(primaryId, primaryDetail, targetDetails, resolvedIds, archived, actionText);
        }

        return await ArchiveTasksSynchronouslyAsync(primaryId, primaryDetail, targetDetails, resolvedIds, archived, actionText, cancellationToken).ConfigureAwait(false);
    }

    private async Task<TaskArchiveResult> ArchiveTasksSynchronouslyAsync(
        long taskId,
        TaskDetailSnapshot rootDetail,
        List<TaskDetailSnapshot> targetDetails,
        List<long> targetTaskIds,
        bool archived,
        string actionText,
        CancellationToken cancellationToken)
    {

        // 并行拉取各工单外部会话列表与归档同步，避免树形归档时 N+1 串行阻塞。
        Dictionary<long, List<(string AdapterName, string SessionId)>> sessionsByTask =
            await CollectAllTaskSessionsParallelAsync(targetDetails, cancellationToken).ConfigureAwait(false);
        HashSet<string> succeededKeys =
            await SyncUniqueSessionsParallelAsync(targetDetails, sessionsByTask, archived, actionText, cancellationToken).ConfigureAwait(false);

        HashSet<string> uniqueKeys = new(StringComparer.OrdinalIgnoreCase);
        List<string> allArchivedSessionIds = [];
        TaskItem? updatedRoot = null;

        foreach (TaskDetailSnapshot detail in targetDetails)
        {
            List<(string AdapterName, string SessionId)> taskSessions = sessionsByTask[detail.Task.Id];
            int taskArchivedCount = 0;
            int taskFailedCount = 0;

            foreach ((string adapterName, string sessionId) in taskSessions)
            {
                string dedupKey = $"{adapterName}:{sessionId}";
                bool isFirst = uniqueKeys.Add(dedupKey);
                if (succeededKeys.Contains(dedupKey))
                {
                    taskArchivedCount++;
                    if (isFirst)
                    {
                        allArchivedSessionIds.Add(sessionId);
                    }
                }
                else
                {
                    taskFailedCount++;
                }
            }

            string taskNote = BuildPerTaskNote(
                detail.Task.AdapterName,
                actionText,
                taskSessions.Select(s => s.SessionId).ToList(),
                taskArchivedCount,
                taskFailedCount);
            TaskItem updated = _boardService.ArchiveTask(detail.Task.Id, archived, taskNote);
            if (detail.Task.Id == taskId)
            {
                updatedRoot = updated;
            }
        }

        updatedRoot ??= _boardService.GetTaskDetail(taskId)?.Task ?? rootDetail.Task;
        string summaryMessage = BuildSummaryMessage(
            rootDetail.Task.AdapterName,
            actionText,
            targetTaskIds.Count,
            uniqueKeys.Count,
            allArchivedSessionIds);

        return new TaskArchiveResult
        {
            Task = updatedRoot,
            SessionArchived = allArchivedSessionIds.Count > 0,
            SessionSyncPending = false,
            ArchivedSessionCount = allArchivedSessionIds.Count,
            TotalSessionCount = uniqueKeys.Count,
            ArchivedSessionIds = allArchivedSessionIds,
            ArchivedTaskCount = targetTaskIds.Count,
            ArchivedTaskIds = targetTaskIds,
            Message = summaryMessage
        };
    }

    private TaskArchiveResult ArchiveTasksImmediatelyWithBackgroundSessionSync(
        long rootTaskId,
        TaskDetailSnapshot rootDetail,
        List<TaskDetailSnapshot> targetDetails,
        List<long> targetTaskIds,
        bool archived,
        string actionText)
    {
        TaskItem? updatedRoot = null;
        string pendingNote = $"工单已{actionText}（关联会话正在后台同步{actionText}）。";
        foreach (TaskDetailSnapshot detail in targetDetails)
        {
            TaskItem updated = _boardService.ArchiveTask(detail.Task.Id, archived, pendingNote);
            if (detail.Task.Id == rootTaskId)
            {
                updatedRoot = updated;
            }
        }

        _ = Task.Run(() => SyncSessionsInBackgroundAsync(rootTaskId, targetDetails, archived, actionText));

        updatedRoot ??= _boardService.GetTaskDetail(rootTaskId)?.Task ?? rootDetail.Task;
        string summary = targetTaskIds.Count <= 1
            ? $"工单已{actionText}，正在后台同步{actionText}关联会话。"
            : $"已立即{actionText} {targetTaskIds.Count} 个工单（含子单），正在后台同步{actionText}关联会话。";

        return new TaskArchiveResult
        {
            Task = updatedRoot,
            SessionArchived = false,
            SessionSyncPending = true,
            ArchivedSessionCount = 0,
            TotalSessionCount = 0,
            ArchivedSessionIds = [],
            ArchivedTaskCount = targetTaskIds.Count,
            ArchivedTaskIds = targetTaskIds,
            Message = summary
        };
    }

    private async Task SyncSessionsInBackgroundAsync(
        long rootTaskId,
        List<TaskDetailSnapshot> targetDetails,
        bool archived,
        string actionText)
    {
        try
        {
            Dictionary<long, List<(string AdapterName, string SessionId)>> sessionsByTask =
                await CollectAllTaskSessionsParallelAsync(targetDetails, CancellationToken.None).ConfigureAwait(false);
            HashSet<string> succeededKeys =
                await SyncUniqueSessionsParallelAsync(targetDetails, sessionsByTask, archived, actionText, CancellationToken.None).ConfigureAwait(false);

            HashSet<string> uniqueKeys = new(StringComparer.OrdinalIgnoreCase);
            foreach (TaskDetailSnapshot detail in targetDetails)
            {
                foreach ((string adapterName, string sid) in sessionsByTask[detail.Task.Id])
                {
                    uniqueKeys.Add($"{adapterName}:{sid}");
                }
            }

            if (uniqueKeys.Count == 0)
            {
                return;
            }

            string notice = succeededKeys.Count == uniqueKeys.Count
                ? $"后台会话同步完成：已同步{actionText}全部 {succeededKeys.Count} 个关联会话。"
                : $"后台会话同步完成：已同步{actionText} {succeededKeys.Count}/{uniqueKeys.Count} 个关联会话。";
            _boardService.AppendTaskNotice(rootTaskId, notice);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "后台同步{Action}工单 #{TaskId} 关联会话时发生异常", actionText, rootTaskId);
        }
    }

    private async Task<Dictionary<long, List<(string AdapterName, string SessionId)>>> CollectAllTaskSessionsParallelAsync(
        List<TaskDetailSnapshot> targetDetails,
        CancellationToken cancellationToken)
    {
        using SemaphoreSlim gate = new(MAX_PARALLEL_ADAPTER_CALLS);
        Task<(long TaskId, List<(string AdapterName, string SessionId)> Sessions)>[] tasks = targetDetails.Select(async detail =>
        {
            await gate.WaitAsync(cancellationToken).ConfigureAwait(false);
            try
            {
                List<(string AdapterName, string SessionId)> sessions =
                    await CollectTaskSessionsWithAdaptersAsync(detail, cancellationToken).ConfigureAwait(false);
                return (detail.Task.Id, sessions);
            }
            finally
            {
                gate.Release();
            }
        }).ToArray();

        var results = await Task.WhenAll(tasks).ConfigureAwait(false);
        return results.ToDictionary(item => item.TaskId, item => item.Sessions);
    }

    private async Task<HashSet<string>> SyncUniqueSessionsParallelAsync(
        List<TaskDetailSnapshot> targetDetails,
        Dictionary<long, List<(string AdapterName, string SessionId)>> sessionsByTask,
        bool archived,
        string actionText,
        CancellationToken cancellationToken)
    {
        Dictionary<string, (long TaskId, IHarnessAdapter? Adapter, string SessionId)> uniqueTargets = new(StringComparer.OrdinalIgnoreCase);
        foreach (TaskDetailSnapshot detail in targetDetails)
        {
            List<(string AdapterName, string SessionId)> sessions = sessionsByTask[detail.Task.Id];
            foreach ((string adapterName, string sessionId) in sessions)
            {
                string dedupKey = $"{adapterName}:{sessionId}";
                if (!uniqueTargets.ContainsKey(dedupKey))
                {
                    uniqueTargets[dedupKey] = (detail.Task.Id, TryResolveAdapter(adapterName), sessionId);
                }
            }
        }

        HashSet<string> succeededKeys = new(StringComparer.OrdinalIgnoreCase);
        Lock succeededLock = new();
        using SemaphoreSlim gate = new(MAX_PARALLEL_ADAPTER_CALLS);

        Task[] syncTasks = uniqueTargets.Select(async kvp =>
        {
            (long currentTaskId, IHarnessAdapter? adapter, string sessionId) = kvp.Value;
            if (adapter is null || !adapter.IsAvailable)
            {
                return;
            }

            await gate.WaitAsync(cancellationToken).ConfigureAwait(false);
            try
            {
                bool ok = await adapter.ArchiveSessionAsync(sessionId, archived, cancellationToken).ConfigureAwait(false);
                if (ok)
                {
                    lock (succeededLock)
                    {
                        succeededKeys.Add(kvp.Key);
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.LogWarning(
                    ex,
                    "同步{Action}工单 #{TaskId} 关联会话 {SessionId} 时发生异常",
                    actionText,
                    currentTaskId,
                    sessionId);
            }
            finally
            {
                gate.Release();
            }
        }).ToArray();

        await Task.WhenAll(syncTasks).ConfigureAwait(false);
        return succeededKeys;
    }

    public static List<string> ExtractSessionIdsFromEvents(IReadOnlyList<TaskEvent> events)
    {
        List<string> results = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);

        foreach (TaskEvent ev in events)
        {
            if (!string.IsNullOrWhiteSpace(ev.Detail))
            {
                foreach (Match match in SessionIdDetailRegex().Matches(ev.Detail))
                {
                    AddValidSessionId(results, seen, match.Groups["id"].Value);
                }
            }

            if (!string.IsNullOrWhiteSpace(ev.Message) &&
                (ev.Kind == Enum_EventKind.SessionStarted || ev.Kind == Enum_EventKind.SystemNotice))
            {
                foreach (Match match in SessionIdMessageRegex().Matches(ev.Message))
                {
                    AddValidSessionId(results, seen, match.Groups["id"].Value);
                }
            }
        }

        return results;
    }

    internal static bool ShouldDeleteBranchOnArchive(TaskItem task)
    {
        ArgumentNullException.ThrowIfNull(task);
        if (!TaskStateMachine.IsTerminal(task.Status))
        {
            return false;
        }

        if (task.Status == Enum_TaskStatus.Cancelled)
        {
            return true;
        }

        if (task.Status == Enum_TaskStatus.Done)
        {
            // 严格红线：分支交付未合入主干的成果严禁在归档时删除分支。
            if (!string.IsNullOrWhiteSpace(task.DeliveredBranchHash) && string.IsNullOrWhiteSpace(task.MergedCommitHash))
            {
                return false;
            }

            return !string.IsNullOrWhiteSpace(task.MergedCommitHash);
        }

        return false;
    }

    private async Task ReleaseTerminalTaskWorktreesAsync(
        IReadOnlyList<TaskDetailSnapshot> targetDetails,
        CancellationToken cancellationToken)
    {
        if (_vcsProvider is null)
        {
            return;
        }

        foreach (TaskDetailSnapshot detail in targetDetails)
        {
            TaskItem task = detail.Task;
            if (!TaskStateMachine.IsTerminal(task.Status))
            {
                continue;
            }

            bool canDeleteBranch = ShouldDeleteBranchOnArchive(task);
            bool hasWorktreePath = !string.IsNullOrWhiteSpace(task.WorktreePath);
            bool hasResidualTaskBranch = !hasWorktreePath
                && canDeleteBranch
                && !string.IsNullOrWhiteSpace(task.BranchName)
                && task.BranchName.StartsWith(Core.Constants.BoardCoreConsts.TASK_BRANCH_PREFIX, StringComparison.Ordinal);

            if (!hasWorktreePath && !hasResidualTaskBranch)
            {
                continue;
            }

            try
            {
                if (_testQueueService is not null)
                {
                    await _testQueueService
                        .CancelRunsForTaskAsync(task.Id, "归档工单释放工作区前清理残留测试", cancellationToken: cancellationToken)
                        .ConfigureAwait(false);
                }

                if (hasWorktreePath)
                {
                    await _vcsProvider.ReleaseIsolationAsync(task, deleteBranch: canDeleteBranch, cancellationToken).ConfigureAwait(false);
                    _boardService.ClearWorktreeLocation(task.Id);
                }
                else if (hasResidualTaskBranch && _vcsProvider.Capabilities.SupportsBranch)
                {
                    // 工作树已释放但残留已合入/已撤销的 task/t-* 分支，仅安全删除当前工单的专属分支。
                    await _vcsProvider.DeleteResidualTaskBranchAsync(task.BranchName!, cancellationToken).ConfigureAwait(false);
                }
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "归档工单 #{TaskId} 时归还工作区/清理分支发生异常", task.Id);
            }
        }
    }

    private List<long> CollectTargetTaskIds(IReadOnlyList<long> rootTaskIds, bool includeSubtasks)
    {
        if (!includeSubtasks)
        {
            return rootTaskIds.Distinct().ToList();
        }

        IReadOnlyList<TaskItem> allTasks = _boardService.ListTasks(new TaskFilterQuery { IncludeArchived = true });
        Dictionary<long, List<long>> childrenByParent = [];
        foreach (TaskItem item in allTasks)
        {
            if (!item.ParentTaskId.HasValue)
            {
                continue;
            }

            if (!childrenByParent.TryGetValue(item.ParentTaskId.Value, out List<long>? list))
            {
                list = [];
                childrenByParent[item.ParentTaskId.Value] = list;
            }
            list.Add(item.Id);
        }

        List<long> ordered = [];
        HashSet<long> visited = [];
        Queue<long> queue = new();
        foreach (long rootTaskId in rootTaskIds)
        {
            queue.Enqueue(rootTaskId);
        }

        while (queue.Count > 0)
        {
            long current = queue.Dequeue();
            if (!visited.Add(current))
            {
                continue;
            }

            ordered.Add(current);
            if (childrenByParent.TryGetValue(current, out List<long>? children))
            {
                foreach (long childId in children)
                {
                    queue.Enqueue(childId);
                }
            }
        }

        return ordered;
    }

    private static readonly HashSet<string> ExternalSessionPurposes = new(StringComparer.OrdinalIgnoreCase)
    {
        "SourceDesign",
        "OrchestratorBindWait",
        "ExternalSession",
        "Attached",
        "External",
        "Creator"
    };

    /// <summary>
    /// 识别并非由 AgentBoard 经 LaunchSessionAsync 主动拉起的外部/人工/协调者会话：
    /// 严禁在工单归档、取消或清理时将其归档（含 SourceDesign / OrchestratorBindWait / ExternalSession / WakeBoundSession / CreatorSessionId）。
    /// </summary>
    internal static HashSet<string> CollectProtectedExternalSessionIds(TaskDetailSnapshot detail)
    {
        HashSet<string> protectedIds = new(StringComparer.OrdinalIgnoreCase);
        HashSet<string> explicitlyLaunchedIds = new(StringComparer.OrdinalIgnoreCase);
        TaskItem task = detail.Task;

        foreach (TaskEvent ev in detail.Events)
        {
            if (ev.Kind == Enum_EventKind.SessionStarted && !string.IsNullOrWhiteSpace(ev.Detail))
            {
                foreach (Match match in SessionIdDetailRegex().Matches(ev.Detail))
                {
                    string sid = match.Groups["id"].Value.Trim();
                    if (!string.IsNullOrWhiteSpace(sid))
                    {
                        explicitlyLaunchedIds.Add(sid);
                    }
                }
            }
            else if (ev.Kind == Enum_EventKind.SystemNotice &&
                     (!string.IsNullOrWhiteSpace(ev.Detail) || !string.IsNullOrWhiteSpace(ev.Message)))
            {
                bool isExternalBindEvent =
                    (!string.IsNullOrWhiteSpace(ev.Detail) &&
                     (ev.Detail.Contains("Purpose=SourceDesign", StringComparison.OrdinalIgnoreCase) ||
                      ev.Detail.Contains("Purpose=OrchestratorBindWait", StringComparison.OrdinalIgnoreCase) ||
                      ev.Detail.Contains("Purpose=ExternalSession", StringComparison.OrdinalIgnoreCase))) ||
                    (!string.IsNullOrWhiteSpace(ev.Message) &&
                     (ev.Message.Contains("已登记原设计会话", StringComparison.Ordinal) ||
                      ev.Message.Contains("已绑定现有会话", StringComparison.Ordinal) ||
                      ev.Message.Contains("已绑定外部会话", StringComparison.Ordinal) ||
                      ev.Message.Contains("工单已绑定原会话唤醒模式", StringComparison.Ordinal)));

                if (isExternalBindEvent)
                {
                    if (!string.IsNullOrWhiteSpace(ev.Detail))
                    {
                        foreach (Match match in SessionIdDetailRegex().Matches(ev.Detail))
                        {
                            string sid = match.Groups["id"].Value.Trim();
                            if (!string.IsNullOrWhiteSpace(sid))
                            {
                                protectedIds.Add(sid);
                            }
                        }
                    }
                    if (!string.IsNullOrWhiteSpace(ev.Message))
                    {
                        foreach (Match match in SessionIdMessageRegex().Matches(ev.Message))
                        {
                            string sid = match.Groups["id"].Value.Trim();
                            if (!string.IsNullOrWhiteSpace(sid))
                            {
                                protectedIds.Add(sid);
                            }
                        }
                    }
                }
            }
        }

        foreach (TaskSessionRecord rec in task.SessionRecords)
        {
            if (string.IsNullOrWhiteSpace(rec.SessionId))
            {
                continue;
            }

            string sid = rec.SessionId.Trim();
            if (!string.IsNullOrWhiteSpace(rec.Purpose) && ExternalSessionPurposes.Contains(rec.Purpose.Trim()))
            {
                protectedIds.Add(sid);
            }
        }

        if ((task.ExecutionMode == Enum_ExecutionMode.ExternalSession ||
             task.DispatchMode == Enum_SessionDispatchMode.WakeBoundSession) &&
            !string.IsNullOrWhiteSpace(task.SessionId))
        {
            protectedIds.Add(task.SessionId.Trim());
        }

        if (!string.IsNullOrWhiteSpace(task.CreatorSessionId))
        {
            string creatorSid = task.CreatorSessionId.Trim();
            if (!explicitlyLaunchedIds.Contains(creatorSid))
            {
                protectedIds.Add(creatorSid);
            }
        }

        return protectedIds;
    }

    private async Task<List<(string AdapterName, string SessionId)>> CollectTaskSessionsWithAdaptersAsync(
        TaskDetailSnapshot detail,
        CancellationToken cancellationToken)
    {
        List<(string AdapterName, string SessionId)> sessions = [];
        HashSet<string> seenKeys = new(StringComparer.OrdinalIgnoreCase);
        HashSet<string> adaptersToQuery = new(StringComparer.OrdinalIgnoreCase);
        HashSet<string> protectedExternalIds = CollectProtectedExternalSessionIds(detail);

        void AddSession(string? rawSessionId, string? explicitAdapterName = null)
        {
            if (string.IsNullOrWhiteSpace(rawSessionId))
            {
                return;
            }

            string trimmed = rawSessionId.Trim();
            if (trimmed.StartsWith(SYNTHETIC_BOUND_PREFIX, StringComparison.OrdinalIgnoreCase))
            {
                return;
            }

            if (protectedExternalIds.Contains(trimmed))
            {
                return;
            }

            string adapterName = !string.IsNullOrWhiteSpace(explicitAdapterName)
                ? explicitAdapterName.Trim()
                : TaskBoardService.ResolveCurrentSessionAdapter(detail.Task, trimmed);
            string key = $"{adapterName}:{trimmed}";
            if (seenKeys.Add(key))
            {
                sessions.Add((adapterName, trimmed));
            }
            adaptersToQuery.Add(adapterName);
        }

        if (!string.IsNullOrWhiteSpace(detail.Task.AdapterName))
        {
            adaptersToQuery.Add(detail.Task.AdapterName.Trim());
        }

        foreach (TaskSessionRecord rec in detail.Task.SessionRecords)
        {
            AddSession(rec.SessionId, rec.AdapterName);
        }

        foreach (string sid in detail.Task.SessionIds)
        {
            AddSession(sid);
        }

        AddSession(detail.Task.SessionId);

        foreach (string sid in ExtractSessionIdsFromEvents(detail.Events))
        {
            AddSession(sid);
        }

        foreach (string adapterName in adaptersToQuery.ToList())
        {
            IHarnessAdapter? adapter = TryResolveAdapter(adapterName);
            if (adapter is null || !adapter.IsAvailable)
            {
                continue;
            }

            try
            {
                IReadOnlyList<string> discovered = await adapter
                    .ListTaskSessionIdsAsync(detail.Task.Id, cancellationToken)
                    .ConfigureAwait(false);
                foreach (string sid in discovered)
                {
                    AddSession(sid, adapterName);
                }
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "查询工单 #{TaskId} 在适配器 {Adapter} 的外部关联会话列表失败，将仅使用本地记录", detail.Task.Id, adapterName);
            }
        }

        return sessions;
    }

    private IHarnessAdapter? TryResolveAdapter(string adapterName)
    {
        try
        {
            return _adapterRegistry.Resolve(adapterName);
        }
        catch
        {
            return null;
        }
    }

    private static void AddValidSessionId(List<string> target, HashSet<string> seen, string? rawSessionId)
    {
        if (string.IsNullOrWhiteSpace(rawSessionId))
        {
            return;
        }

        string trimmed = rawSessionId.Trim();
        if (trimmed.StartsWith(SYNTHETIC_BOUND_PREFIX, StringComparison.OrdinalIgnoreCase))
        {
            return;
        }

        if (seen.Add(trimmed))
        {
            target.Add(trimmed);
        }
    }

    private static string BuildPerTaskNote(
        string adapterName,
        string actionText,
        IReadOnlyList<string> sessionIds,
        int archivedCount,
        int failedCount)
    {
        if (sessionIds.Count == 0)
        {
            return $"工单已{actionText}（未关联外部会话）。";
        }

        if (archivedCount == sessionIds.Count)
        {
            return sessionIds.Count == 1
                ? $"工单已{actionText}，并已同步{actionText} {adapterName} 会话（{sessionIds[0]}）。"
                : $"工单已{actionText}，并已同步{actionText}全部 {archivedCount} 个 {adapterName} 关联会话。";
        }

        if (archivedCount > 0)
        {
            return $"工单已{actionText}，已同步{actionText} {archivedCount}/{sessionIds.Count} 个 {adapterName} 关联会话（{failedCount} 个未能同步）。";
        }

        return $"工单已{actionText}（未能同步{actionText} {sessionIds.Count} 个 {adapterName} 关联会话，可能未连接或适配器不支持）。";
    }

    private static string BuildSummaryMessage(
        string adapterName,
        string actionText,
        int taskCount,
        int totalUniqueSessions,
        IReadOnlyList<string> archivedSessionIds)
    {
        if (taskCount <= 1)
        {
            int failed = Math.Max(0, totalUniqueSessions - archivedSessionIds.Count);
            return BuildPerTaskNote(adapterName, actionText, archivedSessionIds.Count == totalUniqueSessions ? archivedSessionIds : new string[totalUniqueSessions], archivedSessionIds.Count, failed);
        }

        if (totalUniqueSessions == 0)
        {
            return $"已{actionText} {taskCount} 个工单（含子单），均未关联外部会话。";
        }

        if (archivedSessionIds.Count == totalUniqueSessions)
        {
            return $"已{actionText} {taskCount} 个工单（含子单），并同步{actionText}全部 {archivedSessionIds.Count} 个关联会话。";
        }

        return $"已{actionText} {taskCount} 个工单（含子单），已同步{actionText} {archivedSessionIds.Count}/{totalUniqueSessions} 个关联会话。";
    }

    [GeneratedRegex(@"SessionId=(?<id>[^;\s]+)", RegexOptions.IgnoreCase)]
    private static partial Regex SessionIdDetailRegex();

    [GeneratedRegex(@"(?:已基于现有会话创建追踪工单：|已绑定现有会话等待唤醒：)(?<id>[^\s（(]+)", RegexOptions.None)]
    private static partial Regex SessionIdMessageRegex();
}
