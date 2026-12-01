using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;

namespace AgentBoard.Core.Services;

public sealed class TimelineAnalyticsService
{
    private readonly ITaskRepository _taskRepository;
    private readonly ITaskTimelineRepository _timelineRepository;
    private readonly TagService _tagService;
    private readonly BoardRuntimeController _runtimeController;

    public TimelineAnalyticsService(
        ITaskRepository taskRepository,
        ITaskTimelineRepository timelineRepository,
        TagService tagService,
        BoardRuntimeController runtimeController)
    {
        _taskRepository = taskRepository;
        _timelineRepository = timelineRepository;
        _tagService = tagService;
        _runtimeController = runtimeController;
    }

    public TimelineReport BuildReport(
        DateTimeOffset? fromUtc,
        DateTimeOffset? toUtc,
        IReadOnlyList<long>? tagIds = null,
        bool includeChildTags = true)
    {
        DateTimeOffset now = DateTimeOffset.UtcNow;
        IReadOnlyList<TaskItem> allTasks = _taskRepository.GetAllTasks();
        Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(t => t.Id);

        HashSet<long>? expandedTagIds = null;
        if (tagIds is not null && tagIds.Count > 0)
        {
            expandedTagIds = includeChildTags
                ? _tagService.ExpandTagIdsWithDescendants(tagIds)
                : tagIds.ToHashSet();
        }

        IReadOnlyList<TaskStageSpan> rawSpans = (fromUtc.HasValue && toUtc.HasValue)
            ? _timelineRepository.GetSpansOverlappingWindow(fromUtc.Value, toUtc.Value)
            : _timelineRepository.GetAllSpans();

        List<TaskStageSpan> filteredSpans = [];
        foreach (TaskStageSpan span in rawSpans)
        {
            if (!taskById.TryGetValue(span.TaskId, out TaskItem? task))
            {
                continue;
            }

            if (expandedTagIds is not null && !task.TagIds.Any(expandedTagIds.Contains))
            {
                continue;
            }

            if (fromUtc.HasValue && (span.EndedAtUtc ?? now) < fromUtc.Value)
            {
                continue;
            }

            if (toUtc.HasValue && span.StartedAtUtc > toUtc.Value)
            {
                continue;
            }

            filteredSpans.Add(span);
        }

        DateTimeOffset windowStart = fromUtc ?? (filteredSpans.Count > 0
            ? filteredSpans.Min(s => s.StartedAtUtc)
            : now.AddHours(-1));
        DateTimeOffset windowEnd = toUtc ?? now;
        if (windowEnd <= windowStart)
        {
            windowEnd = windowStart.AddMinutes(1);
        }

        List<TimelineStageSummary> stageSummaries = BuildStageSummaries(filteredSpans, windowStart, windowEnd, now);
        (List<TimelineConcurrencyPoint> series, int peakActive, double avgActive) =
            BuildConcurrencySeries(filteredSpans, taskById, windowStart, windowEnd, now);

        List<TimelineTaskRow> rows = filteredSpans
            .GroupBy(s => s.TaskId)
            .Select(group =>
            {
                TaskItem task = taskById[group.Key];
                return new TimelineTaskRow
                {
                    TaskId = task.Id,
                    ParentTaskId = task.ParentTaskId,
                    Title = task.Title,
                    CurrentStatus = task.Status,
                    Model = task.Model,
                    TagIds = [.. task.TagIds],
                    CreatedAtUtc = task.CreatedAtUtc,
                    CompletedAtUtc = task.CompletedAtUtc,
                    Spans = group.OrderBy(s => s.StartedAtUtc).ThenBy(s => s.Id).ToList()
                };
            })
            .OrderByDescending(r => r.Spans.Max(s => s.EndedAtUtc ?? now))
            .ThenByDescending(r => r.TaskId)
            .ToList();

        return new TimelineReport
        {
            WindowStartUtc = windowStart,
            WindowEndUtc = windowEnd,
            MaxConcurrency = _runtimeController.EffectiveMaxConcurrency,
            PeakActiveConcurrency = peakActive,
            AverageActiveConcurrency = Math.Round(avgActive, 2),
            ConcurrencySeries = series,
            StageSummaries = stageSummaries,
            Tasks = rows
        };
    }

    private static List<TimelineStageSummary> BuildStageSummaries(
        IReadOnlyList<TaskStageSpan> spans,
        DateTimeOffset windowStart,
        DateTimeOffset windowEnd,
        DateTimeOffset now)
    {
        Dictionary<Enum_TaskStatus, List<double>> durationsByStatus = [];
        foreach (TaskStageSpan span in spans)
        {
            DateTimeOffset start = span.StartedAtUtc < windowStart ? windowStart : span.StartedAtUtc;
            DateTimeOffset endRaw = span.EndedAtUtc ?? now;
            DateTimeOffset end = endRaw > windowEnd ? windowEnd : endRaw;
            double seconds = Math.Max(0, (end - start).TotalSeconds);

            if (!durationsByStatus.TryGetValue(span.Status, out List<double>? list))
            {
                list = [];
                durationsByStatus[span.Status] = list;
            }
            list.Add(seconds);
        }

        return durationsByStatus
            .OrderBy(kvp => (int)kvp.Key)
            .Select(kvp => new TimelineStageSummary
            {
                Status = kvp.Key,
                SpanCount = kvp.Value.Count,
                TotalSeconds = Math.Round(kvp.Value.Sum(), 1),
                AverageSeconds = Math.Round(kvp.Value.Average(), 1),
                MaxSeconds = Math.Round(kvp.Value.Max(), 1)
            })
            .ToList();
    }

    private static (List<TimelineConcurrencyPoint> Series, int PeakActive, double AvgActive) BuildConcurrencySeries(
        IReadOnlyList<TaskStageSpan> spans,
        Dictionary<long, TaskItem> taskById,
        DateTimeOffset windowStart,
        DateTimeOffset windowEnd,
        DateTimeOffset now)
    {
        // 扫描线事件：按起止时间统计活跃执行槽、等待中、待合入与待批方案并发数。
        SortedDictionary<DateTimeOffset, (int ActiveDelta, int WaitingDelta, int MergeDelta, int PlanReadyDelta)> deltas = [];

        void AddDelta(DateTimeOffset at, int active, int waiting, int merge, int planReady)
        {
            if (deltas.TryGetValue(at, out var current))
            {
                deltas[at] = (
                    current.ActiveDelta + active,
                    current.WaitingDelta + waiting,
                    current.MergeDelta + merge,
                    current.PlanReadyDelta + planReady);
            }
            else
            {
                deltas[at] = (active, waiting, merge, planReady);
            }
        }

        AddDelta(windowStart, 0, 0, 0, 0);
        AddDelta(windowEnd, 0, 0, 0, 0);

        foreach (TaskStageSpan span in spans)
        {
            if (!taskById.TryGetValue(span.TaskId, out TaskItem? task))
            {
                continue;
            }

            DateTimeOffset start = span.StartedAtUtc < windowStart ? windowStart : span.StartedAtUtc;
            DateTimeOffset endRaw = span.EndedAtUtc ?? now;
            DateTimeOffset end = endRaw > windowEnd ? windowEnd : endRaw;
            if (end <= start)
            {
                continue;
            }

            bool isActive = task.ExecutionMode != Enum_ExecutionMode.ExternalSession &&
                            span.Status is Enum_TaskStatus.Planning or Enum_TaskStatus.Running;
            bool isWaiting = span.Status == Enum_TaskStatus.Waiting;
            bool isMerge = span.Status == Enum_TaskStatus.MergeQueued;
            bool isPlanReady = span.Status == Enum_TaskStatus.PlanReady;

            if (!isActive && !isWaiting && !isMerge && !isPlanReady)
            {
                continue;
            }

            AddDelta(start, isActive ? 1 : 0, isWaiting ? 1 : 0, isMerge ? 1 : 0, isPlanReady ? 1 : 0);
            AddDelta(end, isActive ? -1 : 0, isWaiting ? -1 : 0, isMerge ? -1 : 0, isPlanReady ? -1 : 0);
        }

        List<TimelineConcurrencyPoint> series = [];
        int active = 0;
        int waiting = 0;
        int merge = 0;
        int planReady = 0;
        int peakActive = 0;
        double weightedActiveSeconds = 0;
        DateTimeOffset? prevTime = null;

        foreach (KeyValuePair<DateTimeOffset, (int ActiveDelta, int WaitingDelta, int MergeDelta, int PlanReadyDelta)> entry in deltas)
        {
            if (prevTime.HasValue)
            {
                double dt = Math.Max(0, (entry.Key - prevTime.Value).TotalSeconds);
                weightedActiveSeconds += active * dt;
            }

            active = Math.Max(0, active + entry.Value.ActiveDelta);
            waiting = Math.Max(0, waiting + entry.Value.WaitingDelta);
            merge = Math.Max(0, merge + entry.Value.MergeDelta);
            planReady = Math.Max(0, planReady + entry.Value.PlanReadyDelta);
            if (active > peakActive)
            {
                peakActive = active;
            }

            series.Add(new TimelineConcurrencyPoint
            {
                AtUtc = entry.Key,
                ActiveExecutionCount = active,
                WaitingCount = waiting,
                MergeQueuedCount = merge,
                PlanReadyCount = planReady
            });
            prevTime = entry.Key;
        }

        double totalWindowSeconds = Math.Max(1, (windowEnd - windowStart).TotalSeconds);
        return (series, peakActive, weightedActiveSeconds / totalWindowSeconds);
    }
}
