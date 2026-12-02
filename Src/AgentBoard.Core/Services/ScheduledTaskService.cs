using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;

namespace AgentBoard.Core.Services;

/// <summary>
/// 定时任务管理与调度执行服务：负责定时创建工单，并在上个工单未完成时拦截创建并记录警告标识。
/// </summary>
public sealed class ScheduledTaskService
{
    private readonly IScheduledTaskRepository _scheduleRepository;
    private readonly ITaskRepository _taskRepository;
    private readonly TaskBoardService _boardService;
    private readonly BoardProjectConfig _config;
    private readonly BoardChangeNotifier _notifier;
    private readonly TagService? _tagService;
    private readonly TimeZoneInfo _timeZone;
    private readonly Lock _syncLock = new();

    public ScheduledTaskService(
        IScheduledTaskRepository scheduleRepository,
        ITaskRepository taskRepository,
        TaskBoardService boardService,
        BoardProjectConfig config,
        BoardChangeNotifier notifier,
        TagService? tagService = null,
        TimeZoneInfo? timeZone = null)
    {
        _scheduleRepository = scheduleRepository;
        _taskRepository = taskRepository;
        _boardService = boardService;
        _config = config;
        _notifier = notifier;
        _tagService = tagService;
        _timeZone = timeZone ?? TimeZoneInfo.Local;
    }

    public IReadOnlyList<ScheduledTaskItem> GetAllSchedules()
    {
        IReadOnlyList<ScheduledTaskItem> schedules = _scheduleRepository.GetAllSchedules();
        if (schedules.Count == 0)
        {
            return schedules;
        }

        Dictionary<long, Enum_TaskStatus> statusById = _taskRepository
            .GetAllTasks()
            .ToDictionary(item => item.Id, item => item.Status);

        foreach (ScheduledTaskItem schedule in schedules)
        {
            EnrichLastTaskStatus(schedule, statusById);
        }

        return schedules;
    }

    public ScheduledTaskItem? GetSchedule(long scheduleId)
    {
        ScheduledTaskItem? schedule = _scheduleRepository.GetSchedule(scheduleId);
        if (schedule is not null)
        {
            EnrichSingleLastTaskStatus(schedule);
        }
        return schedule;
    }

    public ScheduledTaskItem CreateSchedule(CreateScheduledTaskRequest request, DateTimeOffset? nowUtc = null)
    {
        ValidateNameAndTemplate(request.Name, request.TaskTitleTemplate, request.Priority);
        ScheduleExpressionParser.Validate(request.ScheduleKind, request.IntervalMinutes, request.CronExpression);

        List<long> distinctTags = request.TagIds.Distinct().ToList();
        _tagService?.EnsureTagsExist(distinctTags);
        (string? inheritedModel, string? inheritedPreset) = _tagService is not null
            ? _tagService.ResolveInheritedDefaults(distinctTags)
            : (null, null);

        DateTimeOffset now = nowUtc ?? DateTimeOffset.UtcNow;
        DateTimeOffset? nextRunAtUtc = request.Enabled
            ? ScheduleExpressionParser.ComputeNextRunUtc(request.ScheduleKind, request.IntervalMinutes, request.CronExpression, now, _timeZone)
            : null;

        ScheduledTaskItem item = new()
        {
            Name = request.Name.Trim(),
            Enabled = request.Enabled,
            ScheduleKind = request.ScheduleKind,
            IntervalMinutes = request.ScheduleKind == Enum_ScheduleKind.Interval
                ? request.IntervalMinutes
                : BoardCoreConsts.DEFAULT_SCHEDULE_INTERVAL_MINUTES,
            CronExpression = request.ScheduleKind == Enum_ScheduleKind.Cron ? request.CronExpression!.Trim() : null,
            TaskTitleTemplate = request.TaskTitleTemplate.Trim(),
            TaskDescription = request.TaskDescription.Trim(),
            Priority = request.Priority,
            ExecutionMode = request.ExecutionMode,
            AutoMerge = request.AutoMerge ?? _config.AutoMergeByDefault,
            AdapterName = string.IsNullOrWhiteSpace(request.AdapterName) ? _config.DefaultAdapter : request.AdapterName.Trim(),
            Model = !string.IsNullOrWhiteSpace(request.Model) ? request.Model.Trim() : inheritedModel ?? _config.DefaultModel,
            VerifyPreset = !string.IsNullOrWhiteSpace(request.VerifyPreset) ? request.VerifyPreset.Trim() : inheritedPreset ?? BoardCoreConsts.VERIFY_PRESET_DEFAULT,
            TagIds = distinctTags,
            PublishImmediately = request.PublishImmediately,
            NextRunAtUtc = nextRunAtUtc,
            CreatedAtUtc = now,
            UpdatedAtUtc = now
        };

        lock (_syncLock)
        {
            _scheduleRepository.InsertSchedule(item);
        }

        _notifier.NotifyChanged($"schedule_created:{item.Id}");
        return item;
    }

    public ScheduledTaskItem UpdateSchedule(long scheduleId, UpdateScheduledTaskRequest request, DateTimeOffset? nowUtc = null)
    {
        ScheduledTaskItem updated;
        lock (_syncLock)
        {
            ScheduledTaskItem schedule = RequireSchedule(scheduleId);
            DateTimeOffset now = nowUtc ?? DateTimeOffset.UtcNow;

            string nextName = request.Name is not null ? request.Name.Trim() : schedule.Name;
            string nextTitle = request.TaskTitleTemplate is not null ? request.TaskTitleTemplate.Trim() : schedule.TaskTitleTemplate;
            int nextPriority = request.Priority ?? schedule.Priority;
            ValidateNameAndTemplate(nextName, nextTitle, nextPriority);

            Enum_ScheduleKind nextKind = request.ScheduleKind ?? schedule.ScheduleKind;
            int nextInterval = request.IntervalMinutes ?? schedule.IntervalMinutes;
            string? nextCron = request.CronExpression is not null ? request.CronExpression.Trim() : schedule.CronExpression;
            ScheduleExpressionParser.Validate(nextKind, nextInterval, nextCron);

            bool scheduleRuleChanged =
                nextKind != schedule.ScheduleKind ||
                nextInterval != schedule.IntervalMinutes ||
                !string.Equals(nextCron, schedule.CronExpression, StringComparison.Ordinal);

            bool nextEnabled = request.Enabled ?? schedule.Enabled;
            bool becameEnabled = !schedule.Enabled && nextEnabled;

            if (request.TagIds is not null)
            {
                List<long> distinctTags = request.TagIds.Distinct().ToList();
                _tagService?.EnsureTagsExist(distinctTags);
                schedule.TagIds = distinctTags;
            }

            schedule.Name = nextName;
            schedule.Enabled = nextEnabled;
            schedule.ScheduleKind = nextKind;
            schedule.IntervalMinutes = nextKind == Enum_ScheduleKind.Interval
                ? nextInterval
                : BoardCoreConsts.DEFAULT_SCHEDULE_INTERVAL_MINUTES;
            schedule.CronExpression = nextKind == Enum_ScheduleKind.Cron ? nextCron : null;
            schedule.TaskTitleTemplate = nextTitle;
            if (request.TaskDescription is not null)
            {
                schedule.TaskDescription = request.TaskDescription.Trim();
            }
            schedule.Priority = nextPriority;
            if (request.ExecutionMode.HasValue)
            {
                schedule.ExecutionMode = request.ExecutionMode.Value;
            }
            if (request.AutoMerge.HasValue)
            {
                schedule.AutoMerge = request.AutoMerge.Value;
            }
            if (!string.IsNullOrWhiteSpace(request.AdapterName))
            {
                schedule.AdapterName = request.AdapterName.Trim();
            }
            if (!string.IsNullOrWhiteSpace(request.Model))
            {
                schedule.Model = request.Model.Trim();
            }
            if (!string.IsNullOrWhiteSpace(request.VerifyPreset))
            {
                schedule.VerifyPreset = request.VerifyPreset.Trim();
            }
            if (request.PublishImmediately.HasValue)
            {
                schedule.PublishImmediately = request.PublishImmediately.Value;
            }

            if (!schedule.Enabled)
            {
                schedule.NextRunAtUtc = null;
            }
            else if (scheduleRuleChanged || becameEnabled || schedule.NextRunAtUtc is null)
            {
                schedule.NextRunAtUtc = ScheduleExpressionParser.ComputeNextRunUtc(
                    schedule.ScheduleKind,
                    schedule.IntervalMinutes,
                    schedule.CronExpression,
                    now,
                    _timeZone);
            }

            schedule.UpdatedAtUtc = now;
            _scheduleRepository.UpdateSchedule(schedule);
            EnrichSingleLastTaskStatus(schedule);
            updated = schedule;
        }

        _notifier.NotifyChanged($"schedule_updated:{updated.Id}");
        return updated;
    }

    public ScheduledTaskItem SetEnabled(long scheduleId, bool enabled, DateTimeOffset? nowUtc = null)
    {
        return UpdateSchedule(scheduleId, new UpdateScheduledTaskRequest { Enabled = enabled }, nowUtc);
    }

    public bool DeleteSchedule(long scheduleId)
    {
        bool deleted;
        lock (_syncLock)
        {
            deleted = _scheduleRepository.DeleteSchedule(scheduleId);
        }

        if (deleted)
        {
            _notifier.NotifyChanged($"schedule_deleted:{scheduleId}");
        }
        return deleted;
    }

    public ScheduledTaskItem ClearOverlapWarning(long scheduleId, DateTimeOffset? nowUtc = null)
    {
        ScheduledTaskItem updated;
        lock (_syncLock)
        {
            ScheduledTaskItem schedule = RequireSchedule(scheduleId);
            schedule.HasOverlapWarning = false;
            schedule.OverlapWarningMessage = null;
            schedule.OverlapWarningAtUtc = null;
            schedule.SkippedCount = 0;
            schedule.UpdatedAtUtc = nowUtc ?? DateTimeOffset.UtcNow;
            _scheduleRepository.UpdateSchedule(schedule);
            EnrichSingleLastTaskStatus(schedule);
            updated = schedule;
        }

        _notifier.NotifyChanged($"schedule_warning_cleared:{updated.Id}");
        return updated;
    }

    public ScheduleTriggerResult TriggerNow(long scheduleId, DateTimeOffset? nowUtc = null)
    {
        ScheduleTriggerResult result;
        lock (_syncLock)
        {
            ScheduledTaskItem schedule = RequireSchedule(scheduleId);
            DateTimeOffset now = nowUtc ?? DateTimeOffset.UtcNow;
            result = ExecuteTriggerUnderLock(schedule, now, isScheduledTick: false);
        }

        _notifier.NotifyChanged(result.Created
            ? $"schedule_triggered:{scheduleId}"
            : $"schedule_overlap_warning:{scheduleId}");
        return result;
    }

    public IReadOnlyList<ScheduleTriggerResult> ProcessDueSchedules(DateTimeOffset? nowUtc = null)
    {
        DateTimeOffset now = nowUtc ?? DateTimeOffset.UtcNow;
        List<ScheduleTriggerResult> results = [];

        lock (_syncLock)
        {
            IReadOnlyList<ScheduledTaskItem> all = _scheduleRepository.GetAllSchedules();
            foreach (ScheduledTaskItem schedule in all)
            {
                if (!schedule.Enabled)
                {
                    continue;
                }

                if (!schedule.NextRunAtUtc.HasValue)
                {
                    schedule.NextRunAtUtc = ScheduleExpressionParser.ComputeNextRunUtc(
                        schedule.ScheduleKind,
                        schedule.IntervalMinutes,
                        schedule.CronExpression,
                        now,
                        _timeZone);
                    schedule.UpdatedAtUtc = now;
                    _scheduleRepository.UpdateSchedule(schedule);
                    continue;
                }

                if (schedule.NextRunAtUtc.Value > now)
                {
                    continue;
                }

                ScheduleTriggerResult result = ExecuteTriggerUnderLock(schedule, now, isScheduledTick: true);
                results.Add(result);
            }
        }

        if (results.Count > 0)
        {
            _notifier.NotifyChanged($"schedule_tick:{results.Count}");
        }

        return results;
    }

    private ScheduleTriggerResult ExecuteTriggerUnderLock(
        ScheduledTaskItem schedule,
        DateTimeOffset now,
        bool isScheduledTick)
    {
        // 如果由定时巡检触发，或者原有计划点已过期，将下次触发点推进到严格晚于 now 的时间，防止休眠/重启后连环补发。
        if (schedule.Enabled && (isScheduledTick || !schedule.NextRunAtUtc.HasValue || schedule.NextRunAtUtc.Value <= now))
        {
            schedule.NextRunAtUtc = ScheduleExpressionParser.ComputeNextRunUtc(
                schedule.ScheduleKind,
                schedule.IntervalMinutes,
                schedule.CronExpression,
                now,
                _timeZone);
        }

        TaskItem? lastTask = schedule.LastTaskId.HasValue
            ? _taskRepository.GetTask(schedule.LastTaskId.Value)
            : null;

        if (lastTask is not null && !TaskStateMachine.IsTerminal(lastTask.Status))
        {
            schedule.SkippedCount++;
            schedule.HasOverlapWarning = true;
            schedule.OverlapWarningAtUtc = now;
            string localTimeText = TimeZoneInfo.ConvertTime(now, _timeZone).ToString("MM-dd HH:mm");
            string statusText = FormatStatusText(lastTask.Status);
            string triggerKindText = isScheduledTick ? "按计划触发" : "手动触发";
            schedule.OverlapWarningMessage =
                $"定时任务「{schedule.Name}」于 {localTimeText} {triggerKindText}时，上次工单 #{lastTask.Id}（{statusText}）尚未完成，已禁止创建新工单（连续跳过 {schedule.SkippedCount} 次）。";
            schedule.UpdatedAtUtc = now;
            schedule.LastTaskStatus = lastTask.Status;

            _scheduleRepository.UpdateSchedule(schedule);
            _taskRepository.AppendEvent(
                lastTask.Id,
                Enum_EventKind.ScheduleOverlapWarning,
                schedule.OverlapWarningMessage);

            return new ScheduleTriggerResult
            {
                Schedule = schedule,
                Created = false,
                BlockedByUnfinishedTask = true,
                BlockingTaskId = lastTask.Id,
                Message = schedule.OverlapWarningMessage
            };
        }

        int nextRunNumber = schedule.TriggerCount + 1;
        string title = RenderTitleTemplate(schedule.TaskTitleTemplate, now, nextRunNumber);

        TaskItem createdTask = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = title,
            Description = schedule.TaskDescription,
            ScheduledTaskId = schedule.Id,
            Priority = schedule.Priority,
            ExecutionMode = schedule.ExecutionMode,
            AutoMerge = schedule.AutoMerge,
            AdapterName = schedule.AdapterName,
            Model = schedule.Model,
            VerifyPreset = schedule.VerifyPreset,
            TagIds = [.. schedule.TagIds],
            PublishImmediately = schedule.PublishImmediately
        });

        schedule.LastTaskId = createdTask.Id;
        schedule.LastTaskStatus = createdTask.Status;
        schedule.LastTriggeredAtUtc = now;
        schedule.TriggerCount = nextRunNumber;
        schedule.HasOverlapWarning = false;
        schedule.OverlapWarningMessage = null;
        schedule.OverlapWarningAtUtc = null;
        schedule.SkippedCount = 0;
        schedule.UpdatedAtUtc = now;

        _scheduleRepository.UpdateSchedule(schedule);

        return new ScheduleTriggerResult
        {
            Schedule = schedule,
            Created = true,
            BlockedByUnfinishedTask = false,
            CreatedTask = createdTask,
            Message = $"定时任务「{schedule.Name}」已创建工单 #{createdTask.Id}（{createdTask.Title}）。"
        };
    }

    private string RenderTitleTemplate(string template, DateTimeOffset nowUtc, int runNumber)
    {
        DateTimeOffset local = TimeZoneInfo.ConvertTime(nowUtc, _timeZone);
        string rendered = template
            .Replace("{date}", local.ToString("yyyy-MM-dd"), StringComparison.OrdinalIgnoreCase)
            .Replace("{time}", local.ToString("HH:mm"), StringComparison.OrdinalIgnoreCase)
            .Replace("{datetime}", local.ToString("yyyy-MM-dd HH:mm"), StringComparison.OrdinalIgnoreCase)
            .Replace("{run}", runNumber.ToString(), StringComparison.OrdinalIgnoreCase)
            .Trim();

        if (rendered.Length > BoardCoreConsts.MAX_TITLE_LENGTH)
        {
            rendered = rendered[..BoardCoreConsts.MAX_TITLE_LENGTH];
        }
        return rendered;
    }

    private ScheduledTaskItem RequireSchedule(long scheduleId)
    {
        return _scheduleRepository.GetSchedule(scheduleId)
            ?? throw new KeyNotFoundException($"找不到定时任务 #{scheduleId}。");
    }

    private void EnrichSingleLastTaskStatus(ScheduledTaskItem schedule)
    {
        if (schedule.LastTaskId.HasValue)
        {
            TaskItem? lastTask = _taskRepository.GetTask(schedule.LastTaskId.Value);
            schedule.LastTaskStatus = lastTask?.Status;
        }
        else
        {
            schedule.LastTaskStatus = null;
        }
    }

    private static void EnrichLastTaskStatus(ScheduledTaskItem schedule, Dictionary<long, Enum_TaskStatus> statusById)
    {
        if (schedule.LastTaskId.HasValue && statusById.TryGetValue(schedule.LastTaskId.Value, out Enum_TaskStatus status))
        {
            schedule.LastTaskStatus = status;
        }
        else
        {
            schedule.LastTaskStatus = null;
        }
    }

    private static void ValidateNameAndTemplate(string name, string titleTemplate, int priority)
    {
        if (string.IsNullOrWhiteSpace(name))
        {
            throw new ArgumentException("定时任务名称不能为空。");
        }
        if (name.Trim().Length > BoardCoreConsts.MAX_SCHEDULE_NAME_LENGTH)
        {
            throw new ArgumentException($"定时任务名称不能超过 {BoardCoreConsts.MAX_SCHEDULE_NAME_LENGTH} 个字符。");
        }
        if (string.IsNullOrWhiteSpace(titleTemplate))
        {
            throw new ArgumentException("工单标题模板不能为空。");
        }
        if (titleTemplate.Trim().Length > BoardCoreConsts.MAX_TITLE_LENGTH)
        {
            throw new ArgumentException($"工单标题模板不能超过 {BoardCoreConsts.MAX_TITLE_LENGTH} 个字符。");
        }
        if (priority < BoardCoreConsts.MIN_PRIORITY || priority > BoardCoreConsts.MAX_PRIORITY)
        {
            throw new ArgumentException($"优先级必须介于 {BoardCoreConsts.MIN_PRIORITY} 到 {BoardCoreConsts.MAX_PRIORITY} 之间。");
        }
    }

    private static string FormatStatusText(Enum_TaskStatus status)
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
}
