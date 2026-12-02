using System.Text.RegularExpressions;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;

namespace AgentBoard.Server.Services;

/// <summary>
/// 工单归档协作服务：回收单个工单（及可选子工单树）历史产生过的全部关联会话并同步执行归档/取消归档。
/// </summary>
public sealed partial class TaskSessionArchiveService
{
    private const string SYNTHETIC_BOUND_PREFIX = "bound-";

    private readonly TaskBoardService _boardService;
    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly ILogger _logger;

    public TaskSessionArchiveService(
        TaskBoardService boardService,
        HarnessAdapterRegistry adapterRegistry,
        ILogger logger)
    {
        _boardService = boardService;
        _adapterRegistry = adapterRegistry;
        _logger = logger;
    }

    public async Task<TaskArchiveResult> ArchiveTaskAsync(
        long taskId,
        bool archived,
        bool includeSubtasks,
        CancellationToken cancellationToken)
    {
        TaskDetailSnapshot rootDetail = _boardService.GetTaskDetail(taskId)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

        List<long> targetTaskIds = CollectTargetTaskIds(taskId, includeSubtasks);
        string actionText = archived ? "归档" : "取消归档";

        HashSet<string> processedSessionKeys = new(StringComparer.OrdinalIgnoreCase);
        List<string> allArchivedSessionIds = [];
        int totalUniqueSessions = 0;
        TaskItem? updatedRoot = null;

        foreach (long currentTaskId in targetTaskIds)
        {
            TaskDetailSnapshot? detail = currentTaskId == taskId
                ? rootDetail
                : _boardService.GetTaskDetail(currentTaskId);
            if (detail is null)
            {
                continue;
            }

            IHarnessAdapter? adapter = TryResolveAdapter(detail.Task.AdapterName);
            List<string> taskSessionIds = await CollectTaskSessionIdsAsync(detail, adapter, cancellationToken).ConfigureAwait(false);

            int taskArchivedCount = 0;
            int taskFailedCount = 0;

            foreach (string sessionId in taskSessionIds)
            {
                string dedupKey = $"{detail.Task.AdapterName}:{sessionId}";
                bool firstTime = processedSessionKeys.Add(dedupKey);
                if (firstTime)
                {
                    totalUniqueSessions++;
                }

                if (adapter is null || !adapter.IsAvailable)
                {
                    taskFailedCount++;
                    continue;
                }

                if (!firstTime)
                {
                    if (allArchivedSessionIds.Contains(sessionId, StringComparer.OrdinalIgnoreCase))
                    {
                        taskArchivedCount++;
                    }
                    else
                    {
                        taskFailedCount++;
                    }
                    continue;
                }

                try
                {
                    bool ok = await adapter.ArchiveSessionAsync(sessionId, archived, cancellationToken).ConfigureAwait(false);
                    if (ok)
                    {
                        taskArchivedCount++;
                        allArchivedSessionIds.Add(sessionId);
                    }
                    else
                    {
                        taskFailedCount++;
                    }
                }
                catch (Exception ex)
                {
                    taskFailedCount++;
                    _logger.LogWarning(
                        ex,
                        "同步{Action}工单 #{TaskId} 关联会话 {SessionId} 时发生异常",
                        actionText,
                        currentTaskId,
                        sessionId);
                }
            }

            string taskNote = BuildPerTaskNote(
                detail.Task.AdapterName,
                actionText,
                taskSessionIds,
                taskArchivedCount,
                taskFailedCount);
            TaskItem updated = _boardService.ArchiveTask(currentTaskId, archived, taskNote);
            if (currentTaskId == taskId)
            {
                updatedRoot = updated;
            }
        }

        updatedRoot ??= _boardService.GetTaskDetail(taskId)?.Task ?? rootDetail.Task;
        string summaryMessage = BuildSummaryMessage(
            rootDetail.Task.AdapterName,
            actionText,
            targetTaskIds.Count,
            totalUniqueSessions,
            allArchivedSessionIds);

        return new TaskArchiveResult
        {
            Task = updatedRoot,
            SessionArchived = allArchivedSessionIds.Count > 0,
            ArchivedSessionCount = allArchivedSessionIds.Count,
            TotalSessionCount = totalUniqueSessions,
            ArchivedSessionIds = allArchivedSessionIds,
            ArchivedTaskCount = targetTaskIds.Count,
            ArchivedTaskIds = targetTaskIds,
            Message = summaryMessage
        };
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

    private List<long> CollectTargetTaskIds(long rootTaskId, bool includeSubtasks)
    {
        if (!includeSubtasks)
        {
            return [rootTaskId];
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
        queue.Enqueue(rootTaskId);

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

    private async Task<List<string>> CollectTaskSessionIdsAsync(
        TaskDetailSnapshot detail,
        IHarnessAdapter? adapter,
        CancellationToken cancellationToken)
    {
        List<string> sessionIds = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);

        foreach (string sid in detail.Task.SessionIds)
        {
            AddValidSessionId(sessionIds, seen, sid);
        }

        AddValidSessionId(sessionIds, seen, detail.Task.SessionId);

        foreach (string sid in ExtractSessionIdsFromEvents(detail.Events))
        {
            AddValidSessionId(sessionIds, seen, sid);
        }

        if (adapter is not null && adapter.IsAvailable)
        {
            try
            {
                IReadOnlyList<string> discovered = await adapter
                    .ListTaskSessionIdsAsync(detail.Task.Id, cancellationToken)
                    .ConfigureAwait(false);
                foreach (string sid in discovered)
                {
                    AddValidSessionId(sessionIds, seen, sid);
                }
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "查询工单 #{TaskId} 的外部关联会话列表失败，将仅使用本地记录", detail.Task.Id);
            }
        }

        return sessionIds;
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
