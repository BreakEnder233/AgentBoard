using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;

namespace AgentBoard.Core.Services;

/// <summary>
/// 定时任务管理与调度执行服务：支持直接按模板建单（上单未完成时拦截告警），
/// 也支持先在锁外执行本地前置检查命令，再按问题类型动态选模型建单并按类型防重。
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
    private readonly IScheduledPrecheckRunner? _precheckRunner;
    private readonly ScheduledPrecheckApplier _precheckApplier;
    private readonly Lock _syncLock = new();
    private readonly HashSet<long> _inFlightScheduleIds = [];

    public ScheduledTaskService(
        IScheduledTaskRepository scheduleRepository,
        ITaskRepository taskRepository,
        TaskBoardService boardService,
        BoardProjectConfig config,
        BoardChangeNotifier notifier,
        TagService? tagService = null,
        TimeZoneInfo? timeZone = null,
        IScheduledPrecheckRunner? precheckRunner = null)
    {
        _scheduleRepository = scheduleRepository;
        _taskRepository = taskRepository;
        _boardService = boardService;
        _config = config;
        _notifier = notifier;
        _tagService = tagService;
        _timeZone = timeZone ?? TimeZoneInfo.Local;
        _precheckRunner = precheckRunner;
        _precheckApplier = new ScheduledPrecheckApplier(scheduleRepository, taskRepository, boardService, tagService, _timeZone);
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

        string? precheckCommand = NormalizePrecheckCommand(request.PrecheckCommand);
        ValidatePrecheckSettings(precheckCommand, request.PrecheckTimeoutSeconds);

        List<long> distinctTags = request.TagIds.Distinct().ToList();
        _tagService?.EnsureTagsExist(distinctTags);
        (string? inheritedModel, string? inheritedPreset, string? inheritedWorkflowId, Dictionary<string, string>? inheritedWorkflowInputs) = _tagService is not null
            ? _tagService.ResolveInheritedDefaults(distinctTags)
            : (null, null, null, null);

        (Enum_ExecutionMode resolvedExecutionMode, string? resolvedWorkflowId) =
            TaskBoardService.ResolveExecutionModeAndWorkflowId(request.ExecutionMode, request.WorkflowId, inheritedWorkflowId);
        Dictionary<string, string>? resolvedWorkflowInputs = resolvedExecutionMode == Enum_ExecutionMode.Workflow
            ? TaskBoardService.MergeWorkflowInputs(inheritedWorkflowInputs, request.WorkflowInputs)
            : null;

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
            ExecutionMode = resolvedExecutionMode,
            WorkflowId = resolvedWorkflowId,
            WorkflowInputs = resolvedWorkflowInputs,
            AutoMerge = request.AutoMerge ?? _config.AutoMergeByDefault,
            AdapterName = string.IsNullOrWhiteSpace(request.AdapterName)
                ? (UserModelTiersConfig.TryNormalizeTierKey(
                    !string.IsNullOrWhiteSpace(request.Model) ? request.Model : inheritedModel,
                    out _)
                    ? UserConfigConsts.ADAPTER_AUTO
                    : _config.DefaultAdapter)
                : request.AdapterName.Trim(),
            Model = !string.IsNullOrWhiteSpace(request.Model) ? request.Model.Trim() : inheritedModel ?? _config.DefaultModel,
            VerifyPreset = !string.IsNullOrWhiteSpace(request.VerifyPreset) ? request.VerifyPreset.Trim() : inheritedPreset ?? BoardCoreConsts.VERIFY_PRESET_DEFAULT,
            TagIds = distinctTags,
            PublishImmediately = request.PublishImmediately,
            PrecheckCommand = precheckCommand,
            PrecheckTimeoutSeconds = request.PrecheckTimeoutSeconds,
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

            string? nextPrecheckCmd = request.ClearPrecheckCommand
                ? null
                : request.PrecheckCommand is not null
                    ? NormalizePrecheckCommand(request.PrecheckCommand)
                    : schedule.PrecheckCommand;
            int nextPrecheckTimeout = request.PrecheckTimeoutSeconds ?? schedule.PrecheckTimeoutSeconds;
            ValidatePrecheckSettings(nextPrecheckCmd, nextPrecheckTimeout);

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
            if (request.ExecutionMode.HasValue || request.ClearWorkflowId || request.WorkflowId is not null)
            {
                string? nextWorkflowId = request.ClearWorkflowId
                    ? null
                    : request.WorkflowId is not null
                        ? TaskBoardService.NormalizeOptionalWorkflowId(request.WorkflowId)
                        : schedule.WorkflowId;
                Enum_ExecutionMode nextExecutionMode = request.ExecutionMode ?? schedule.ExecutionMode;

                if (request.ExecutionMode.HasValue &&
                    request.ExecutionMode.Value != Enum_ExecutionMode.Workflow &&
                    !request.ClearWorkflowId &&
                    request.WorkflowId is null)
                {
                    nextWorkflowId = null;
                }
                else if (!request.ExecutionMode.HasValue &&
                         !request.ClearWorkflowId &&
                         nextWorkflowId is not null &&
                         request.WorkflowId is not null)
                {
                    nextExecutionMode = Enum_ExecutionMode.Workflow;
                }
                else if (request.ClearWorkflowId &&
                         !request.ExecutionMode.HasValue &&
                         nextExecutionMode == Enum_ExecutionMode.Workflow)
                {
                    throw new ArgumentException("Workflow 执行模式不能清空 WorkflowId；如需退出工作流模式，请同时切换 ExecutionMode。");
                }

                if (nextExecutionMode == Enum_ExecutionMode.Workflow && string.IsNullOrWhiteSpace(nextWorkflowId))
                {
                    throw new ArgumentException("Workflow 执行模式必须指定有效的 WorkflowId。");
                }

                if (nextExecutionMode != Enum_ExecutionMode.Workflow && !string.IsNullOrWhiteSpace(nextWorkflowId))
                {
                    throw new ArgumentException($"非 Workflow 执行模式（{nextExecutionMode}）不能同时设置 WorkflowId。");
                }

                schedule.ExecutionMode = nextExecutionMode;
                schedule.WorkflowId = nextWorkflowId;
            }
            if (request.ClearWorkflowInputs)
            {
                schedule.WorkflowInputs = null;
            }
            else if (request.WorkflowInputs is not null)
            {
                Dictionary<string, string>? normalizedInputs = TaskBoardService.NormalizeWorkflowInputs(request.WorkflowInputs);
                if (schedule.ExecutionMode != Enum_ExecutionMode.Workflow && normalizedInputs is { Count: > 0 })
                {
                    throw new ArgumentException($"非 Workflow 执行模式（{schedule.ExecutionMode}）不能设置 WorkflowInputs。");
                }
                schedule.WorkflowInputs = normalizedInputs;
            }
            else if (schedule.ExecutionMode != Enum_ExecutionMode.Workflow)
            {
                schedule.WorkflowInputs = null;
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
            schedule.PrecheckCommand = nextPrecheckCmd;
            schedule.PrecheckTimeoutSeconds = nextPrecheckTimeout;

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
        return TriggerNowAsync(scheduleId, nowUtc, CancellationToken.None).GetAwaiter().GetResult();
    }

    public async Task<ScheduleTriggerResult> TriggerNowAsync(
        long scheduleId,
        DateTimeOffset? nowUtc = null,
        CancellationToken cancellationToken = default)
    {
        ScheduleTriggerResult? result = await ExecuteTriggerCoreAsync(
            scheduleId,
            nowUtc,
            isScheduledTick: false,
            alreadyClaimed: false,
            notifyOnComplete: true,
            cancellationToken).ConfigureAwait(false);

        return result ?? throw new KeyNotFoundException($"找不到定时任务 #{scheduleId}。");
    }

    public IReadOnlyList<ScheduleTriggerResult> ProcessDueSchedules(DateTimeOffset? nowUtc = null)
    {
        return ProcessDueSchedulesAsync(nowUtc, CancellationToken.None).GetAwaiter().GetResult();
    }

    public async Task<IReadOnlyList<ScheduleTriggerResult>> ProcessDueSchedulesAsync(
        DateTimeOffset? nowUtc = null,
        CancellationToken cancellationToken = default)
    {
        DateTimeOffset effectiveNow = nowUtc ?? DateTimeOffset.UtcNow;
        IReadOnlyList<long> dueIds = ClaimDueScheduleIdsForTick(effectiveNow);
        if (dueIds.Count == 0)
        {
            return [];
        }

        List<ScheduleTriggerResult> results = [];
        if (dueIds.Count == 1)
        {
            ScheduleTriggerResult? single = await ExecuteTriggerCoreAsync(
                dueIds[0],
                nowUtc,
                isScheduledTick: true,
                alreadyClaimed: true,
                notifyOnComplete: false,
                cancellationToken).ConfigureAwait(false);
            if (single is not null)
            {
                results.Add(single);
            }
        }
        else
        {
            Task<ScheduleTriggerResult?>[] tasks = dueIds
                .Select(id => ExecuteTriggerCoreAsync(
                    id,
                    nowUtc,
                    isScheduledTick: true,
                    alreadyClaimed: true,
                    notifyOnComplete: false,
                    cancellationToken))
                .ToArray();
            ScheduleTriggerResult?[] completed = await Task.WhenAll(tasks).ConfigureAwait(false);
            foreach (ScheduleTriggerResult? item in completed)
            {
                if (item is not null)
                {
                    results.Add(item);
                }
            }
        }

        if (results.Count > 0)
        {
            _notifier.NotifyChanged($"schedule_tick:{results.Count}");
        }

        return results;
    }

    /// <summary>
    /// 在锁内认领所有已到期且当前未在执行中的定时任务 ID，避免后台轮询重复拉起同一个长耗时检查。
    /// </summary>
    public IReadOnlyList<long> ClaimDueScheduleIdsForTick(DateTimeOffset? nowUtc = null)
    {
        DateTimeOffset now = nowUtc ?? DateTimeOffset.UtcNow;
        List<long> claimedIds = [];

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

                if (_inFlightScheduleIds.Add(schedule.Id))
                {
                    claimedIds.Add(schedule.Id);
                }
            }
        }

        return claimedIds;
    }

    /// <summary>
    /// 执行已被 <see cref="ClaimDueScheduleIdsForTick"/> 认领的定时任务，并在完成后释放认领标记并通知看板刷新。
    /// </summary>
    public Task<ScheduleTriggerResult?> ExecuteClaimedDueScheduleAsync(
        long scheduleId,
        DateTimeOffset? nowUtc = null,
        CancellationToken cancellationToken = default)
    {
        return ExecuteTriggerCoreAsync(
            scheduleId,
            nowUtc,
            isScheduledTick: true,
            alreadyClaimed: true,
            notifyOnComplete: true,
            cancellationToken);
    }

    private async Task<ScheduleTriggerResult?> ExecuteTriggerCoreAsync(
        long scheduleId,
        DateTimeOffset? nowUtc,
        bool isScheduledTick,
        bool alreadyClaimed,
        bool notifyOnComplete,
        CancellationToken cancellationToken)
    {
        bool ownsClaim = alreadyClaimed;
        try
        {
            string? precheckCommand;
            int precheckTimeoutSeconds = BoardCoreConsts.DEFAULT_SCHEDULE_PRECHECK_TIMEOUT_SECONDS;
            string workingDirectory = _config.RepositoryRoot;
            ScheduleTriggerResult? legacyResult = null;
            DateTimeOffset initialNow = nowUtc ?? DateTimeOffset.UtcNow;

            lock (_syncLock)
            {
                if (!alreadyClaimed)
                {
                    if (!_inFlightScheduleIds.Add(scheduleId))
                    {
                        if (isScheduledTick)
                        {
                            return null;
                        }

                        ScheduledTaskItem? existing = _scheduleRepository.GetSchedule(scheduleId);
                        string displayName = existing?.Name ?? $"#{scheduleId}";
                        throw new InvalidOperationException($"定时任务「{displayName}」的前置检查正在执行中，请稍后再试。");
                    }

                    ownsClaim = true;
                }

                ScheduledTaskItem? schedule = _scheduleRepository.GetSchedule(scheduleId);
                if (schedule is null)
                {
                    if (isScheduledTick)
                    {
                        return null;
                    }
                    throw new KeyNotFoundException($"找不到定时任务 #{scheduleId}。");
                }

                if (isScheduledTick && !schedule.Enabled)
                {
                    return null;
                }

                precheckCommand = NormalizePrecheckCommand(schedule.PrecheckCommand);
                if (precheckCommand is null)
                {
                    legacyResult = ExecuteLegacyTriggerUnderLock(schedule, initialNow, isScheduledTick);
                }
                else
                {
                    precheckTimeoutSeconds = Math.Max(0, schedule.PrecheckTimeoutSeconds);
                    workingDirectory = _config.RepositoryRoot;
                }
            }

            if (legacyResult is not null)
            {
                if (notifyOnComplete)
                {
                    NotifySingleResult(legacyResult);
                }
                return legacyResult;
            }

            // 在 _syncLock 锁外异步运行外部检查命令，防止耗时检查阻塞看板接口与其它定时任务。
            ScheduledPrecheckExecutionResult execResult = await ExecutePrecheckOutsideLockAsync(
                precheckCommand!,
                workingDirectory,
                precheckTimeoutSeconds,
                cancellationToken).ConfigureAwait(false);

            ScheduleTriggerResult? finalResult;
            lock (_syncLock)
            {
                ScheduledTaskItem? latestSchedule = _scheduleRepository.GetSchedule(scheduleId);
                if (latestSchedule is null)
                {
                    if (isScheduledTick)
                    {
                        return null;
                    }
                    throw new KeyNotFoundException($"找不到定时任务 #{scheduleId}。");
                }

                if (isScheduledTick && !latestSchedule.Enabled)
                {
                    return null;
                }

                DateTimeOffset applyTime = nowUtc ?? DateTimeOffset.UtcNow;
                finalResult = _precheckApplier.ApplyExecutionResultUnderLock(
                    latestSchedule,
                    execResult,
                    precheckTimeoutSeconds,
                    applyTime,
                    isScheduledTick);
            }

            if (finalResult is not null && notifyOnComplete)
            {
                NotifySingleResult(finalResult);
            }

            return finalResult;
        }
        finally
        {
            if (ownsClaim)
            {
                lock (_syncLock)
                {
                    _inFlightScheduleIds.Remove(scheduleId);
                }
            }
        }
    }

    private async Task<ScheduledPrecheckExecutionResult> ExecutePrecheckOutsideLockAsync(
        string precheckCommand,
        string workingDirectory,
        int precheckTimeoutSeconds,
        CancellationToken cancellationToken)
    {
        if (_precheckRunner is null)
        {
            return new ScheduledPrecheckExecutionResult
            {
                ExitCode = -1,
                StartFailed = true,
                ErrorMessage = "系统未注册前置检查执行器 IScheduledPrecheckRunner。"
            };
        }

        try
        {
            TimeSpan timeout = precheckTimeoutSeconds > 0
                ? TimeSpan.FromSeconds(precheckTimeoutSeconds)
                : Timeout.InfiniteTimeSpan;
            return await _precheckRunner.RunAsync(
                precheckCommand,
                workingDirectory,
                timeout,
                cancellationToken).ConfigureAwait(false);
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception ex)
        {
            return new ScheduledPrecheckExecutionResult
            {
                ExitCode = -1,
                StartFailed = true,
                ErrorMessage = ex.Message
            };
        }
    }

    private ScheduleTriggerResult ExecuteLegacyTriggerUnderLock(
        ScheduledTaskItem schedule,
        DateTimeOffset now,
        bool isScheduledTick)
    {
        ScheduledPrecheckApplier.AdvanceNextRunIfNeeded(schedule, now, isScheduledTick, _timeZone);

        TaskItem? lastTask = schedule.LastTaskId.HasValue
            ? _taskRepository.GetTask(schedule.LastTaskId.Value)
            : null;

        if (lastTask is not null && !TaskStateMachine.IsTerminal(lastTask.Status))
        {
            schedule.SkippedCount++;
            schedule.HasOverlapWarning = true;
            schedule.OverlapWarningAtUtc = now;
            string localTimeText = TimeZoneInfo.ConvertTime(now, _timeZone).ToString("MM-dd HH:mm");
            string statusText = ScheduledPrecheckApplier.FormatStatusText(lastTask.Status);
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
                BlockedTaskIds = [lastTask.Id],
                Message = schedule.OverlapWarningMessage
            };
        }

        int nextRunNumber = schedule.TriggerCount + 1;
        string title = ScheduledPrecheckApplier.RenderTitleTemplate(schedule.TaskTitleTemplate, now, nextRunNumber, _timeZone);

        TaskItem createdTask = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = title,
            Description = schedule.TaskDescription,
            ScheduledTaskId = schedule.Id,
            Priority = schedule.Priority,
            ExecutionMode = schedule.ExecutionMode,
            WorkflowId = schedule.WorkflowId,
            WorkflowInputs = schedule.WorkflowInputs is { Count: > 0 }
                ? new Dictionary<string, string>(schedule.WorkflowInputs, StringComparer.Ordinal)
                : null,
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
            CreatedTasks = [createdTask],
            Message = $"定时任务「{schedule.Name}」已创建工单 #{createdTask.Id}（{createdTask.Title}）。"
        };
    }

    private void NotifySingleResult(ScheduleTriggerResult result)
    {
        long id = result.Schedule.Id;
        string reason = result.Created
            ? $"schedule_triggered:{id}"
            : result.BlockedByUnfinishedTask
                ? $"schedule_overlap_warning:{id}"
                : result.PrecheckOutcome switch
                {
                    Enum_PrecheckOutcome.Healthy => $"schedule_precheck_healthy:{id}",
                    Enum_PrecheckOutcome.Failed => $"schedule_precheck_failed:{id}",
                    _ => $"schedule_updated:{id}"
                };
        _notifier.NotifyChanged(reason);
    }

    private ScheduledTaskItem RequireSchedule(long scheduleId)
    {
        return _scheduleRepository.GetSchedule(scheduleId)
            ?? throw new KeyNotFoundException($"找不到定时任务 #{scheduleId}。");
    }

    private void EnrichSingleLastTaskStatus(ScheduledTaskItem schedule)
    {
        schedule.LastTaskStatus = schedule.LastTaskId.HasValue
            ? _taskRepository.GetTask(schedule.LastTaskId.Value)?.Status
            : null;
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

    private static void ValidatePrecheckSettings(string? precheckCommand, int timeoutSeconds)
    {
        if (precheckCommand is not null && precheckCommand.Length > BoardCoreConsts.MAX_PRECHECK_COMMAND_LENGTH)
        {
            throw new ArgumentException($"前置检查命令不能超过 {BoardCoreConsts.MAX_PRECHECK_COMMAND_LENGTH} 个字符。");
        }
        if (timeoutSeconds < BoardCoreConsts.MIN_SCHEDULE_PRECHECK_TIMEOUT_SECONDS)
        {
            throw new ArgumentException(
                "前置检查超时秒数不能小于 0（0 表示不限时）。");
        }
    }

    private static string? NormalizePrecheckCommand(string? command)
    {
        return string.IsNullOrWhiteSpace(command) ? null : command.Trim();
    }
}
