using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;

namespace AgentBoard.Core.Services;

/// <summary>
/// 负责将本地前置检查的执行结果与协议报告应用到定时任务状态，执行按问题类型建单及同类型防重。
/// </summary>
internal sealed class ScheduledPrecheckApplier
{
    private readonly IScheduledTaskRepository _scheduleRepository;
    private readonly ITaskRepository _taskRepository;
    private readonly TaskBoardService _boardService;
    private readonly TagService? _tagService;
    private readonly TimeZoneInfo _timeZone;

    public ScheduledPrecheckApplier(
        IScheduledTaskRepository scheduleRepository,
        ITaskRepository taskRepository,
        TaskBoardService boardService,
        TagService? tagService,
        TimeZoneInfo timeZone)
    {
        _scheduleRepository = scheduleRepository;
        _taskRepository = taskRepository;
        _boardService = boardService;
        _tagService = tagService;
        _timeZone = timeZone;
    }

    public ScheduleTriggerResult ApplyExecutionResultUnderLock(
        ScheduledTaskItem schedule,
        ScheduledPrecheckExecutionResult execResult,
        int precheckTimeoutSeconds,
        DateTimeOffset now,
        bool isScheduledTick)
    {
        AdvanceNextRunIfNeeded(schedule, now, isScheduledTick, _timeZone);

        if (execResult.TimedOut)
        {
            return ApplyFailure(schedule, BuildTimeoutErrorSummary(precheckTimeoutSeconds, execResult.StandardError), now);
        }

        if (execResult.StartFailed)
        {
            return ApplyFailure(schedule, BuildStartFailedSummary(execResult.ErrorMessage), now);
        }

        if (!ScheduledPrecheckReportParser.TryParse(execResult.StandardOutput, out ScheduledPrecheckReport? report, out string? parseError))
        {
            return ApplyFailure(schedule, BuildProtocolFailureSummary(execResult, parseError), now);
        }

        return ApplyReport(schedule, report!, now, isScheduledTick);
    }

    public static void AdvanceNextRunIfNeeded(
        ScheduledTaskItem schedule,
        DateTimeOffset now,
        bool isScheduledTick,
        TimeZoneInfo timeZone)
    {
        // 定时巡检触发或原计划点已过期时推进到严格晚于 now 的时间，防止休眠或重启后连环补发。
        if (schedule.Enabled && (isScheduledTick || !schedule.NextRunAtUtc.HasValue || schedule.NextRunAtUtc.Value <= now))
        {
            schedule.NextRunAtUtc = ScheduleExpressionParser.ComputeNextRunUtc(
                schedule.ScheduleKind,
                schedule.IntervalMinutes,
                schedule.CronExpression,
                now,
                timeZone);
        }
    }

    public static string RenderTitleTemplate(string template, DateTimeOffset nowUtc, int runNumber, TimeZoneInfo timeZone)
    {
        DateTimeOffset local = TimeZoneInfo.ConvertTime(nowUtc, timeZone);
        string rendered = template
            .Replace("{date}", local.ToString("yyyy-MM-dd"), StringComparison.OrdinalIgnoreCase)
            .Replace("{time}", local.ToString("HH:mm"), StringComparison.OrdinalIgnoreCase)
            .Replace("{datetime}", local.ToString("yyyy-MM-dd HH:mm"), StringComparison.OrdinalIgnoreCase)
            .Replace("{run}", runNumber.ToString(), StringComparison.OrdinalIgnoreCase)
            .Trim();

        return rendered.Length > BoardCoreConsts.MAX_TITLE_LENGTH
            ? rendered[..BoardCoreConsts.MAX_TITLE_LENGTH]
            : rendered;
    }

    public static string FormatStatusText(Enum_TaskStatus status)
    {
        return status switch
        {
            Enum_TaskStatus.Draft => "草稿",
            Enum_TaskStatus.Blocked => "等待前置",
            Enum_TaskStatus.Queued => "待派发",
            Enum_TaskStatus.Planning => "方案设计中",
            Enum_TaskStatus.PlanReady => "待人工批方案",
            Enum_TaskStatus.Running => "开发中",
            Enum_TaskStatus.Waiting => "限时等待中",
            Enum_TaskStatus.MergeQueued => "合并队列中",
            Enum_TaskStatus.Failed => "失败待处理",
            Enum_TaskStatus.Done => "已完成",
            Enum_TaskStatus.Cancelled => "已撤销",
            _ => status.ToString()
        };
    }

    private ScheduleTriggerResult ApplyFailure(ScheduledTaskItem schedule, string failureSummary, DateTimeOffset now)
    {
        string conciseError = TruncateSummary(failureSummary);
        schedule.LastPrecheckAtUtc = now;
        schedule.LastPrecheckOutcome = Enum_PrecheckOutcome.Failed;
        schedule.LastPrecheckSummary = conciseError;
        schedule.UpdatedAtUtc = now;

        _scheduleRepository.UpdateSchedule(schedule);
        EnrichLastTaskStatus(schedule);

        return new ScheduleTriggerResult
        {
            Schedule = schedule,
            Created = false,
            BlockedByUnfinishedTask = false,
            PrecheckOutcome = Enum_PrecheckOutcome.Failed,
            PrecheckSummary = conciseError,
            Message = $"定时任务「{schedule.Name}」前置检查失败：{conciseError}"
        };
    }

    private ScheduleTriggerResult ApplyReport(
        ScheduledTaskItem schedule,
        ScheduledPrecheckReport report,
        DateTimeOffset now,
        bool isScheduledTick)
    {
        if (!report.HasIssues || report.Tasks.Count == 0)
        {
            string healthySummary = string.IsNullOrWhiteSpace(report.Summary)
                ? "前置检查通过，未发现异常。"
                : TruncateSummary(report.Summary);

            schedule.LastPrecheckAtUtc = now;
            schedule.LastPrecheckOutcome = Enum_PrecheckOutcome.Healthy;
            schedule.LastPrecheckSummary = healthySummary;
            schedule.HealthySkipCount++;
            schedule.HasOverlapWarning = false;
            schedule.OverlapWarningMessage = null;
            schedule.OverlapWarningAtUtc = null;
            schedule.SkippedCount = 0;
            schedule.UpdatedAtUtc = now;

            _scheduleRepository.UpdateSchedule(schedule);
            EnrichLastTaskStatus(schedule);

            return new ScheduleTriggerResult
            {
                Schedule = schedule,
                Created = false,
                BlockedByUnfinishedTask = false,
                PrecheckOutcome = Enum_PrecheckOutcome.Healthy,
                PrecheckSummary = healthySummary,
                Message = $"定时任务「{schedule.Name}」前置检查健康，已跳过建单：{healthySummary}"
            };
        }

        IReadOnlyList<TaskItem> allTasks = _taskRepository.GetAllTasks();
        List<TaskItem> preExistingActive = allTasks
            .Where(t => t.ScheduledTaskId == schedule.Id && !TaskStateMachine.IsTerminal(t.Status))
            .ToList();

        int nextRunNumber = schedule.TriggerCount + 1;
        List<(ScheduledPrecheckTaskDraft Draft, string? IssueKey, List<long> TagIds)> pendingCreations = [];
        List<(string IssueKey, TaskItem BlockingTask)> blockedEntries = [];
        HashSet<string> batchKeysSeen = new(StringComparer.OrdinalIgnoreCase);

        foreach (ScheduledPrecheckTaskDraft draft in report.Tasks)
        {
            string? issueKey = NormalizeIssueKey(draft.IssueKey);
            TaskItem? blockingTask = FindBlockingTask(issueKey, preExistingActive);
            if (blockingTask is not null)
            {
                blockedEntries.Add((issueKey ?? "(默认)", blockingTask));
                continue;
            }

            if (issueKey is not null && !batchKeysSeen.Add(issueKey))
            {
                continue;
            }

            List<long> resolvedTags = draft.TagIds is { Count: > 0 }
                ? draft.TagIds.Distinct().ToList()
                : [.. schedule.TagIds];
            if (resolvedTags.Count > 0)
            {
                _tagService?.EnsureTagsExist(resolvedTags);
            }

            pendingCreations.Add((draft, issueKey, resolvedTags));
        }

        List<TaskItem> createdTasks = CreateTasksFromDrafts(schedule, pendingCreations, now, nextRunNumber);
        string reportSummary = string.IsNullOrWhiteSpace(report.Summary)
            ? $"发现 {report.Tasks.Count} 类问题"
            : TruncateSummary(report.Summary);

        schedule.LastPrecheckAtUtc = now;
        schedule.LastPrecheckOutcome = Enum_PrecheckOutcome.Triggered;
        schedule.LastPrecheckSummary = reportSummary;

        RecordOverlapWarningsIfAny(schedule, blockedEntries, now, isScheduledTick);

        if (createdTasks.Count > 0)
        {
            TaskItem newestTask = createdTasks[^1];
            schedule.LastTaskId = newestTask.Id;
            schedule.LastTaskStatus = newestTask.Status;
            schedule.LastTriggeredAtUtc = now;
            schedule.TriggerCount = nextRunNumber;

            if (blockedEntries.Count == 0)
            {
                schedule.HasOverlapWarning = false;
                schedule.OverlapWarningMessage = null;
                schedule.OverlapWarningAtUtc = null;
                schedule.SkippedCount = 0;
            }
        }
        else if (blockedEntries.Count > 0)
        {
            TaskItem primaryBlocking = blockedEntries[0].BlockingTask;
            schedule.LastTaskId = primaryBlocking.Id;
            schedule.LastTaskStatus = primaryBlocking.Status;
        }

        schedule.UpdatedAtUtc = now;
        _scheduleRepository.UpdateSchedule(schedule);

        List<long> blockedTaskIds = blockedEntries.Select(e => e.BlockingTask.Id).Distinct().ToList();
        return new ScheduleTriggerResult
        {
            Schedule = schedule,
            Created = createdTasks.Count > 0,
            BlockedByUnfinishedTask = createdTasks.Count == 0 && blockedEntries.Count > 0,
            CreatedTask = createdTasks.Count > 0 ? createdTasks[0] : null,
            CreatedTasks = createdTasks,
            BlockingTaskId = blockedTaskIds.Count > 0 ? blockedTaskIds[0] : null,
            BlockedTaskIds = blockedTaskIds,
            SkippedIssueKeys = blockedEntries.Select(e => e.IssueKey).ToList(),
            PrecheckOutcome = Enum_PrecheckOutcome.Triggered,
            PrecheckSummary = reportSummary,
            Message = BuildTriggeredResultMessage(schedule.Name, createdTasks, blockedEntries, schedule.OverlapWarningMessage)
        };
    }

    private List<TaskItem> CreateTasksFromDrafts(
        ScheduledTaskItem schedule,
        IReadOnlyList<(ScheduledPrecheckTaskDraft Draft, string? IssueKey, List<long> TagIds)> pendingCreations,
        DateTimeOffset now,
        int nextRunNumber)
    {
        List<TaskItem> createdTasks = [];
        foreach (var (draft, issueKey, resolvedTags) in pendingCreations)
        {
            string? resolvedWorkflowId = !string.IsNullOrWhiteSpace(draft.WorkflowId)
                ? draft.WorkflowId.Trim()
                : (draft.ExecutionMode.HasValue && draft.ExecutionMode.Value != Enum_ExecutionMode.Workflow
                    ? null
                    : schedule.WorkflowId);
            Enum_ExecutionMode? resolvedExecutionMode = !string.IsNullOrWhiteSpace(resolvedWorkflowId)
                ? Enum_ExecutionMode.Workflow
                : (draft.ExecutionMode ?? schedule.ExecutionMode);
            Dictionary<string, string>? resolvedWorkflowInputs = resolvedExecutionMode == Enum_ExecutionMode.Workflow
                ? TaskBoardService.MergeWorkflowInputs(schedule.WorkflowInputs, draft.WorkflowInputs)
                : null;

            TaskItem created = _boardService.CreateTask(new CreateTaskRequest
            {
                Title = !string.IsNullOrWhiteSpace(draft.Title)
                    ? RenderTitleTemplate(draft.Title, now, nextRunNumber, _timeZone)
                    : RenderTitleTemplate(schedule.TaskTitleTemplate, now, nextRunNumber, _timeZone),
                Description = !string.IsNullOrWhiteSpace(draft.Description) ? draft.Description.Trim() : schedule.TaskDescription,
                ScheduledTaskId = schedule.Id,
                ScheduledIssueKey = issueKey,
                Priority = draft.Priority.HasValue
                    ? Math.Clamp(draft.Priority.Value, BoardCoreConsts.MIN_PRIORITY, BoardCoreConsts.MAX_PRIORITY)
                    : schedule.Priority,
                ExecutionMode = resolvedExecutionMode,
                WorkflowId = resolvedWorkflowId,
                WorkflowInputs = resolvedWorkflowInputs,
                AutoMerge = draft.AutoMerge ?? schedule.AutoMerge,
                AdapterName = !string.IsNullOrWhiteSpace(draft.AdapterName) ? draft.AdapterName.Trim() : schedule.AdapterName,
                Model = !string.IsNullOrWhiteSpace(draft.Model) ? draft.Model.Trim() : schedule.Model,
                VerifyPreset = !string.IsNullOrWhiteSpace(draft.VerifyPreset) ? draft.VerifyPreset.Trim() : schedule.VerifyPreset,
                TagIds = resolvedTags,
                PublishImmediately = draft.PublishImmediately ?? schedule.PublishImmediately
            });
            createdTasks.Add(created);
        }
        return createdTasks;
    }

    private void RecordOverlapWarningsIfAny(
        ScheduledTaskItem schedule,
        IReadOnlyList<(string IssueKey, TaskItem BlockingTask)> blockedEntries,
        DateTimeOffset now,
        bool isScheduledTick)
    {
        if (blockedEntries.Count == 0)
        {
            return;
        }

        schedule.SkippedCount++;
        schedule.HasOverlapWarning = true;
        schedule.OverlapWarningAtUtc = now;
        string localTimeText = TimeZoneInfo.ConvertTime(now, _timeZone).ToString("MM-dd HH:mm");
        string triggerKindText = isScheduledTick ? "按计划检查" : "手动触发检查";
        string detailParts = string.Join("、", blockedEntries.Select(e =>
            $"{e.IssueKey}→#{e.BlockingTask.Id}({FormatStatusText(e.BlockingTask.Status)})"));
        schedule.OverlapWarningMessage =
            $"定时任务「{schedule.Name}」于 {localTimeText} {triggerKindText}时，{blockedEntries.Count} 类问题已有未完成工单（{detailParts}），已按类型跳过重复建单（连续跳过 {schedule.SkippedCount} 次）。";

        foreach (TaskItem blockingTask in blockedEntries.Select(e => e.BlockingTask).DistinctBy(t => t.Id))
        {
            _taskRepository.AppendEvent(
                blockingTask.Id,
                Enum_EventKind.ScheduleOverlapWarning,
                schedule.OverlapWarningMessage);
        }
    }

    private void EnrichLastTaskStatus(ScheduledTaskItem schedule)
    {
        schedule.LastTaskStatus = schedule.LastTaskId.HasValue
            ? _taskRepository.GetTask(schedule.LastTaskId.Value)?.Status
            : null;
    }

    private static TaskItem? FindBlockingTask(string? issueKey, IReadOnlyList<TaskItem> activeTasks)
    {
        return issueKey is null
            ? activeTasks.FirstOrDefault(t => string.IsNullOrWhiteSpace(t.ScheduledIssueKey))
            : activeTasks.FirstOrDefault(t => string.Equals(t.ScheduledIssueKey, issueKey, StringComparison.OrdinalIgnoreCase));
    }

    private static string? NormalizeIssueKey(string? issueKey)
    {
        if (string.IsNullOrWhiteSpace(issueKey))
        {
            return null;
        }
        string trimmed = issueKey.Trim();
        return trimmed.Length > BoardCoreConsts.MAX_SCHEDULED_ISSUE_KEY_LENGTH
            ? trimmed[..BoardCoreConsts.MAX_SCHEDULED_ISSUE_KEY_LENGTH]
            : trimmed;
    }

    private static string BuildTimeoutErrorSummary(int timeoutSeconds, string stderr)
    {
        string extra = string.IsNullOrWhiteSpace(stderr) ? string.Empty : $" | {SingleLineExcerpt(stderr, 200)}";
        return $"命令执行超时（超过 {timeoutSeconds} 秒）{extra}";
    }

    private static string BuildStartFailedSummary(string? errorMessage)
    {
        string detail = string.IsNullOrWhiteSpace(errorMessage) ? "未知启动错误" : SingleLineExcerpt(errorMessage, 300);
        return $"命令启动失败：{detail}";
    }

    private static string BuildProtocolFailureSummary(ScheduledPrecheckExecutionResult result, string? parseError)
    {
        string stderrPart = string.IsNullOrWhiteSpace(result.StandardError)
            ? string.Empty
            : $" stderr={SingleLineExcerpt(result.StandardError, 240)}";
        string stdoutPart = string.IsNullOrWhiteSpace(result.StandardOutput)
            ? string.Empty
            : $" stdout={SingleLineExcerpt(result.StandardOutput, 240)}";

        return result.ExitCode != 0
            ? $"命令退出码 {result.ExitCode} 且未输出合法协议 JSON（{parseError}）。{stderrPart}{stdoutPart}".Trim()
            : $"命令未输出合法协议 JSON（{parseError}）。{stdoutPart}{stderrPart}".Trim();
    }

    private static string BuildTriggeredResultMessage(
        string scheduleName,
        IReadOnlyList<TaskItem> createdTasks,
        IReadOnlyList<(string IssueKey, TaskItem BlockingTask)> blockedEntries,
        string? overlapWarningMessage)
    {
        if (createdTasks.Count == 0 && blockedEntries.Count > 0)
        {
            return overlapWarningMessage ?? $"定时任务「{scheduleName}」发现的问题均有未完成工单，已全部跳过。";
        }

        string idList = string.Join("、", createdTasks.Select(t => $"#{t.Id}"));
        if (blockedEntries.Count == 0)
        {
            return createdTasks.Count == 1
                ? $"定时任务「{scheduleName}」前置检查发现问题，已创建工单 #{createdTasks[0].Id}（{createdTasks[0].Title}）。"
                : $"定时任务「{scheduleName}」前置检查发现问题，已创建 {createdTasks.Count} 张工单（{idList}）。";
        }

        return $"定时任务「{scheduleName}」已创建 {createdTasks.Count} 张工单（{idList}），另有 {blockedEntries.Count} 类问题因存在未完成工单已防重跳过。";
    }

    private static string SingleLineExcerpt(string text, int maxLength)
    {
        string singleLine = text.Replace("\r", " ").Replace("\n", " ").Trim();
        return singleLine.Length <= maxLength ? singleLine : $"{singleLine[..(maxLength - 1)]}…";
    }

    private static string TruncateSummary(string text)
    {
        string cleaned = text.Replace("\r\n", "\n").Trim();
        return cleaned.Length <= BoardCoreConsts.MAX_PRECHECK_SUMMARY_LENGTH
            ? cleaned
            : $"{cleaned[..(BoardCoreConsts.MAX_PRECHECK_SUMMARY_LENGTH - 1)]}…";
    }
}
