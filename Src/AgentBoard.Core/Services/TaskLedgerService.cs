using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;

namespace AgentBoard.Core.Services;

public sealed class TaskLedgerService
{
    private readonly SqliteTaskLedgerRepository _ledgerRepository;
    private readonly ITaskRepository _taskRepository;
    private readonly BoardChangeNotifier? _notifier;

    public TaskLedgerService(
        SqliteTaskLedgerRepository ledgerRepository,
        ITaskRepository taskRepository,
        BoardChangeNotifier? notifier = null)
    {
        _ledgerRepository = ledgerRepository ?? throw new ArgumentNullException(nameof(ledgerRepository));
        _taskRepository = taskRepository ?? throw new ArgumentNullException(nameof(taskRepository));
        _notifier = notifier;
    }

    public long RecordEntry(TaskLedgerEntry entry)
    {
        long id = _ledgerRepository.UpsertEntry(entry);
        _notifier?.NotifyChanged("task_ledger_updated");
        return id;
    }

    public IReadOnlyList<TaskLedgerEntry> GetTaskLedger(long taskId)
    {
        return _ledgerRepository.GetEntriesByTask(taskId);
    }

    public TaskLedgerSummaryReport BuildAnalyticsReport(
        DateTimeOffset? fromUtc = null,
        DateTimeOffset? toUtc = null,
        long? taskId = null,
        int topTasksLimit = 10)
    {
        IReadOnlyList<TaskLedgerEntry> entries = _ledgerRepository.QueryEntries(fromUtc, toUtc, taskId, limit: 10_000);
        Dictionary<long, string> taskTitles = _taskRepository.GetAllTasks().ToDictionary(t => t.Id, t => t.Title);

        Dictionary<string, TaskLedgerBucket> byModel = new(StringComparer.OrdinalIgnoreCase);
        Dictionary<string, TaskLedgerBucket> byAdapter = new(StringComparer.OrdinalIgnoreCase);
        Dictionary<string, TaskLedgerBucket> byPhase = new(StringComparer.OrdinalIgnoreCase);
        Dictionary<long, TaskLedgerTaskSummary> byTask = [];

        long totalInput = 0;
        long totalOutput = 0;
        long totalCached = 0;
        decimal totalCost = 0m;
        long totalDuration = 0;

        foreach (TaskLedgerEntry e in entries)
        {
            totalInput += e.InputTokens;
            totalOutput += e.OutputTokens;
            totalCached += e.CachedTokens;
            totalCost += e.EstimatedCostUsd;
            totalDuration += e.DurationMs;

            AccumulateBucket(byModel, string.IsNullOrWhiteSpace(e.Model) ? "(default)" : e.Model, e);
            AccumulateBucket(byAdapter, string.IsNullOrWhiteSpace(e.AdapterName) ? "(unknown)" : e.AdapterName, e);
            AccumulateBucket(byPhase, string.IsNullOrWhiteSpace(e.Phase) ? "execution" : e.Phase, e);

            if (!byTask.TryGetValue(e.TaskId, out TaskLedgerTaskSummary? ts))
            {
                ts = new TaskLedgerTaskSummary
                {
                    TaskId = e.TaskId,
                    TaskTitle = taskTitles.TryGetValue(e.TaskId, out string? title) ? title : $"工单 #{e.TaskId}"
                };
                byTask[e.TaskId] = ts;
            }
            ts.EntryCount++;
            ts.InputTokens += e.InputTokens;
            ts.OutputTokens += e.OutputTokens;
            ts.CachedTokens += e.CachedTokens;
            ts.EstimatedCostUsd += e.EstimatedCostUsd;
            ts.DurationMs += e.DurationMs;
        }

        return new TaskLedgerSummaryReport
        {
            FromUtc = fromUtc,
            ToUtc = toUtc,
            FilterTaskId = taskId,
            TotalEntries = entries.Count,
            DistinctTaskCount = byTask.Count,
            TotalInputTokens = totalInput,
            TotalOutputTokens = totalOutput,
            TotalCachedTokens = totalCached,
            TotalEstimatedCostUsd = Math.Round(totalCost, 6),
            TotalDurationMs = totalDuration,
            ByModel = SortBuckets(byModel.Values),
            ByAdapter = SortBuckets(byAdapter.Values),
            ByPhase = SortBuckets(byPhase.Values),
            TopTasks = byTask.Values
                .OrderByDescending(t => t.TotalTokens)
                .ThenByDescending(t => t.EstimatedCostUsd)
                .ThenByDescending(t => t.DurationMs)
                .Take(Math.Clamp(topTasksLimit, 1, 50))
                .ToList()
        };
    }

    private static void AccumulateBucket(
        Dictionary<string, TaskLedgerBucket> buckets,
        string key,
        TaskLedgerEntry e)
    {
        if (!buckets.TryGetValue(key, out TaskLedgerBucket? bucket))
        {
            bucket = new TaskLedgerBucket { Key = key };
            buckets[key] = bucket;
        }
        bucket.EntryCount++;
        bucket.InputTokens += e.InputTokens;
        bucket.OutputTokens += e.OutputTokens;
        bucket.CachedTokens += e.CachedTokens;
        bucket.EstimatedCostUsd += e.EstimatedCostUsd;
        bucket.DurationMs += e.DurationMs;
    }

    private static List<TaskLedgerBucket> SortBuckets(IEnumerable<TaskLedgerBucket> buckets)
    {
        return buckets
            .Select(b => new TaskLedgerBucket
            {
                Key = b.Key,
                EntryCount = b.EntryCount,
                InputTokens = b.InputTokens,
                OutputTokens = b.OutputTokens,
                CachedTokens = b.CachedTokens,
                EstimatedCostUsd = Math.Round(b.EstimatedCostUsd, 6),
                DurationMs = b.DurationMs
            })
            .OrderByDescending(b => b.TotalTokens)
            .ThenByDescending(b => b.DurationMs)
            .ToList();
    }
}
