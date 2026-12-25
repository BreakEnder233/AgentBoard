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
        bool includeChildTags = true,
        bool includeArchived = false)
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

        IReadOnlyList<TestRunSpan> rawTestSpans = (fromUtc.HasValue && toUtc.HasValue)
            ? _timelineRepository.GetTestRunSpansOverlappingWindow(fromUtc.Value, toUtc.Value)
            : _timelineRepository.GetAllTestRunSpans();

        List<TaskStageSpan> filteredSpans = [];
        HashSet<long> excludedArchivedTaskIds = [];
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

            if (!includeArchived && task.IsArchived)
            {
                excludedArchivedTaskIds.Add(task.Id);
                continue;
            }

            filteredSpans.Add(span);
        }

        List<TestRunSpan> filteredTestSpans = [];
        foreach (TestRunSpan testSpan in rawTestSpans)
        {
            bool hasTask = taskById.TryGetValue(testSpan.TaskId, out TaskItem? task);
            if (expandedTagIds is not null && (!hasTask || !task!.TagIds.Any(expandedTagIds.Contains)))
            {
                continue;
            }

            if (fromUtc.HasValue && (testSpan.EndedAtUtc ?? now) < fromUtc.Value)
            {
                continue;
            }

            if (toUtc.HasValue && testSpan.EnqueuedAtUtc > toUtc.Value)
            {
                continue;
            }

            if (!includeArchived && hasTask && task!.IsArchived)
            {
                excludedArchivedTaskIds.Add(task.Id);
                continue;
            }

            filteredTestSpans.Add(testSpan);
        }

        DateTimeOffset windowStart = fromUtc ?? (filteredSpans.Count > 0
            ? filteredSpans.Min(s => s.StartedAtUtc)
            : filteredTestSpans.Count > 0
                ? filteredTestSpans.Min(s => s.EnqueuedAtUtc)
                : now.AddHours(-1));
        DateTimeOffset windowEnd = toUtc ?? now;
        if (windowEnd <= windowStart)
        {
            windowEnd = windowStart.AddMinutes(1);
        }

        List<TimelineStageSummary> stageSummaries = BuildStageSummaries(filteredSpans, windowStart, windowEnd, now);
        (List<TimelineConcurrencyPoint> series, int peakActive, double avgActive, int peakTest, double avgTest, int peakQueuedTest, double avgQueuedTest) =
            BuildConcurrencySeries(filteredSpans, filteredTestSpans, taskById, windowStart, windowEnd, now);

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
            MaxConcurrentTestRuns = _runtimeController.EffectiveMaxConcurrentTestRuns,
            PeakActiveConcurrency = peakActive,
            AverageActiveConcurrency = Math.Round(avgActive, 2),
            PeakTestConcurrency = peakTest,
            AverageTestConcurrency = Math.Round(avgTest, 2),
            PeakQueuedTestCount = peakQueuedTest,
            AverageQueuedTestCount = Math.Round(avgQueuedTest, 2),
            ExcludedArchivedTaskCount = excludedArchivedTaskIds.Count,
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

    private static (List<TimelineConcurrencyPoint> Series, int PeakActive, double AvgActive, int PeakTest, double AvgTest, int PeakQueuedTest, double AvgQueuedTest) BuildConcurrencySeries(
        IReadOnlyList<TaskStageSpan> spans,
        IReadOnlyList<TestRunSpan> testSpans,
        Dictionary<long, TaskItem> taskById,
        DateTimeOffset windowStart,
        DateTimeOffset windowEnd,
        DateTimeOffset now)
    {
        // 扫描线事件：按起止时间统计活跃执行槽、等待中、待合入、待批方案、测试并发槽位与测试排队长度。
        SortedDictionary<DateTimeOffset, (int ActiveDelta, int WaitingDelta, int MergeDelta, int PlanReadyDelta, int TestDelta, int QueuedTestDelta)> deltas = [];

        void AddDelta(DateTimeOffset at, int active, int waiting, int merge, int planReady, int test, int queuedTest)
        {
            if (deltas.TryGetValue(at, out var current))
            {
                deltas[at] = (
                    current.ActiveDelta + active,
                    current.WaitingDelta + waiting,
                    current.MergeDelta + merge,
                    current.PlanReadyDelta + planReady,
                    current.TestDelta + test,
                    current.QueuedTestDelta + queuedTest);
            }
            else
            {
                deltas[at] = (active, waiting, merge, planReady, test, queuedTest);
            }
        }

        AddDelta(windowStart, 0, 0, 0, 0, 0, 0);
        AddDelta(windowEnd, 0, 0, 0, 0, 0, 0);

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

            bool isActive = task.ExecutionMode is not (Enum_ExecutionMode.ExternalSession or Enum_ExecutionMode.Manual) &&
                            span.Status is Enum_TaskStatus.Planning or Enum_TaskStatus.Running;
            bool isWaiting = span.Status == Enum_TaskStatus.Waiting;
            bool isMerge = span.Status == Enum_TaskStatus.MergeQueued;
            bool isPlanReady = span.Status == Enum_TaskStatus.PlanReady;

            if (!isActive && !isWaiting && !isMerge && !isPlanReady)
            {
                continue;
            }

            AddDelta(start, isActive ? 1 : 0, isWaiting ? 1 : 0, isMerge ? 1 : 0, isPlanReady ? 1 : 0, 0, 0);
            AddDelta(end, isActive ? -1 : 0, isWaiting ? -1 : 0, isMerge ? -1 : 0, isPlanReady ? -1 : 0, 0, 0);
        }

        foreach (TestRunSpan testSpan in testSpans)
        {
            DateTimeOffset queueStart = testSpan.EnqueuedAtUtc < windowStart ? windowStart : testSpan.EnqueuedAtUtc;
            DateTimeOffset queueEndRaw = testSpan.StartedAtUtc ?? testSpan.EndedAtUtc ?? now;
            DateTimeOffset queueEnd = queueEndRaw > windowEnd ? windowEnd : queueEndRaw;
            if (queueEnd > queueStart)
            {
                AddDelta(queueStart, 0, 0, 0, 0, 0, 1);
                AddDelta(queueEnd, 0, 0, 0, 0, 0, -1);
            }

            if (testSpan.StartedAtUtc.HasValue)
            {
                DateTimeOffset start = testSpan.StartedAtUtc.Value < windowStart ? windowStart : testSpan.StartedAtUtc.Value;
                DateTimeOffset endRaw = testSpan.EndedAtUtc ?? now;
                DateTimeOffset end = endRaw > windowEnd ? windowEnd : endRaw;
                if (end > start)
                {
                    AddDelta(start, 0, 0, 0, 0, 1, 0);
                    AddDelta(end, 0, 0, 0, 0, -1, 0);
                }
            }
        }

        List<TimelineConcurrencyPoint> series = [];
        int active = 0;
        int waiting = 0;
        int merge = 0;
        int planReady = 0;
        int activeTest = 0;
        int queuedTest = 0;
        int peakActive = 0;
        int peakTest = 0;
        int peakQueuedTest = 0;
        double weightedActiveSeconds = 0;
        double weightedTestSeconds = 0;
        double weightedQueuedTestSeconds = 0;
        DateTimeOffset? prevTime = null;

        foreach (var entry in deltas)
        {
            if (prevTime.HasValue)
            {
                double dt = Math.Max(0, (entry.Key - prevTime.Value).TotalSeconds);
                weightedActiveSeconds += active * dt;
                weightedTestSeconds += activeTest * dt;
                weightedQueuedTestSeconds += queuedTest * dt;
            }

            active = Math.Max(0, active + entry.Value.ActiveDelta);
            waiting = Math.Max(0, waiting + entry.Value.WaitingDelta);
            merge = Math.Max(0, merge + entry.Value.MergeDelta);
            planReady = Math.Max(0, planReady + entry.Value.PlanReadyDelta);
            activeTest = Math.Max(0, activeTest + entry.Value.TestDelta);
            queuedTest = Math.Max(0, queuedTest + entry.Value.QueuedTestDelta);
            if (active > peakActive)
            {
                peakActive = active;
            }
            if (activeTest > peakTest)
            {
                peakTest = activeTest;
            }
            if (queuedTest > peakQueuedTest)
            {
                peakQueuedTest = queuedTest;
            }

            series.Add(new TimelineConcurrencyPoint
            {
                AtUtc = entry.Key,
                ActiveExecutionCount = active,
                WaitingCount = waiting,
                MergeQueuedCount = merge,
                PlanReadyCount = planReady,
                ActiveTestCount = activeTest,
                QueuedTestCount = queuedTest
            });
            prevTime = entry.Key;
        }

        double totalWindowSeconds = Math.Max(1, (windowEnd - windowStart).TotalSeconds);
        return (
            series,
            peakActive,
            weightedActiveSeconds / totalWindowSeconds,
            peakTest,
            weightedTestSeconds / totalWindowSeconds,
            peakQueuedTest,
            weightedQueuedTestSeconds / totalWindowSeconds);
    }
}
