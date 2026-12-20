using System.Globalization;
using System.Text.Json;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Models;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Mcp;

internal sealed class BoardMcpCollaborationHandler
{
    private readonly TaskBoardService _boardService;
    private readonly TaskExecutionCoordinator _coordinator;
    private readonly TagService? _tagService;
    private readonly TimelineAnalyticsService? _timelineService;
    private readonly TaskMessageService? _messageService;
    private readonly ModelCatalogService? _modelCatalog;
    private readonly CollaborationWaitHub? _collabWaitHub;
    private readonly ScheduledTaskService? _scheduledTaskService;
    private readonly TestExecutionQueueService? _testQueueService;
    private readonly AdapterPromptProfileResolver? _promptProfileResolver;
    private readonly ParentEscalationCoordinator? _parentEscalationCoordinator;

    public BoardMcpCollaborationHandler(
        TaskBoardService boardService,
        TaskExecutionCoordinator coordinator,
        TagService? tagService,
        TimelineAnalyticsService? timelineService,
        TaskMessageService? messageService,
        ModelCatalogService? modelCatalog,
        CollaborationWaitHub? collabWaitHub,
        ScheduledTaskService? scheduledTaskService = null,
        TestExecutionQueueService? testQueueService = null,
        AdapterPromptProfileResolver? promptProfileResolver = null,
        ParentEscalationCoordinator? parentEscalationCoordinator = null)
    {
        _boardService = boardService;
        _coordinator = coordinator;
        _tagService = tagService;
        _timelineService = timelineService;
        _messageService = messageService;
        _modelCatalog = modelCatalog;
        _collabWaitHub = collabWaitHub;
        _scheduledTaskService = scheduledTaskService;
        _testQueueService = testQueueService;
        _promptProfileResolver = promptProfileResolver;
        _parentEscalationCoordinator = parentEscalationCoordinator;
    }

    public object HandleManageTags(JsonElement args)
    {
        TagService tagService = _tagService ?? throw new InvalidOperationException("标签服务未启用。");
        string action = (McpJsonArgReader.GetString(args, "action") ?? "list").Trim().ToLowerInvariant();
        return action switch
        {
            "list" => new { tags = tagService.GetAllTags() },
            "create" => tagService.CreateTag(new CreateTagRequest
            {
                Name = McpJsonArgReader.RequireString(args, "name"),
                ParentId = McpJsonArgReader.GetLong(args, "parentId"),
                Color = McpJsonArgReader.GetString(args, "color"),
                Description = McpJsonArgReader.GetString(args, "description") ?? string.Empty,
                DefaultModel = McpJsonArgReader.GetString(args, "defaultModel"),
                DefaultVerifyPreset = McpJsonArgReader.GetString(args, "defaultVerifyPreset"),
                DefaultRequireWalkthrough = McpJsonArgReader.GetBool(args, "defaultRequireWalkthrough"),
                DefaultWorkflowId = McpJsonArgReader.GetString(args, "defaultWorkflowId"),
                DefaultWorkflowInputs = McpJsonArgReader.GetStringDictionary(args, "defaultWorkflowInputs"),
                PromptHint = McpJsonArgReader.GetString(args, "promptHint"),
                SortOrder = McpJsonArgReader.GetInt(args, "sortOrder") ?? 0
            }),
            "update" => tagService.UpdateTag(McpJsonArgReader.RequireLong(args, "tagId"), new UpdateTagRequest
            {
                Name = McpJsonArgReader.GetString(args, "name"),
                ParentId = McpJsonArgReader.GetLong(args, "parentId"),
                ClearParentId = McpJsonArgReader.GetBool(args, "clearParentId") ?? false,
                Color = McpJsonArgReader.GetString(args, "color"),
                Description = McpJsonArgReader.GetString(args, "description"),
                DefaultModel = McpJsonArgReader.GetString(args, "defaultModel"),
                ClearDefaultModel = McpJsonArgReader.GetBool(args, "clearDefaultModel") ?? false,
                DefaultVerifyPreset = McpJsonArgReader.GetString(args, "defaultVerifyPreset"),
                ClearDefaultVerifyPreset = McpJsonArgReader.GetBool(args, "clearDefaultVerifyPreset") ?? false,
                DefaultRequireWalkthrough = McpJsonArgReader.GetBool(args, "defaultRequireWalkthrough"),
                ClearDefaultRequireWalkthrough = McpJsonArgReader.GetBool(args, "clearDefaultRequireWalkthrough") ?? false,
                DefaultWorkflowId = McpJsonArgReader.GetString(args, "defaultWorkflowId"),
                ClearDefaultWorkflowId = McpJsonArgReader.GetBool(args, "clearDefaultWorkflowId") ?? false,
                DefaultWorkflowInputs = McpJsonArgReader.GetStringDictionary(args, "defaultWorkflowInputs"),
                ClearDefaultWorkflowInputs = McpJsonArgReader.GetBool(args, "clearDefaultWorkflowInputs") ?? false,
                PromptHint = McpJsonArgReader.GetString(args, "promptHint"),
                ClearPromptHint = McpJsonArgReader.GetBool(args, "clearPromptHint") ?? false,
                SortOrder = McpJsonArgReader.GetInt(args, "sortOrder")
            }),
            "delete" => DeleteTag(tagService, args),
            "seed_defaults" => SeedDefaultTags(tagService),
            _ => throw new ArgumentException($"不支持的标签操作：{action}")
        };
    }

    private static object SeedDefaultTags(TagService tagService)
    {
        IReadOnlyList<TagItem> created = tagService.SeedDefaultTags();
        return new
        {
            createdCount = created.Count,
            created,
            tags = tagService.GetAllTags()
        };
    }

    public object HandleListModels(JsonElement args)
    {
        ModelCatalogService catalog = _modelCatalog ?? throw new InvalidOperationException("模型表服务未启用。");
        string action = (McpJsonArgReader.GetString(args, "action") ?? "list").Trim().ToLowerInvariant();
        string? adapterName = McpJsonArgReader.GetString(args, "adapterName");

        return action switch
        {
            "list" => string.IsNullOrWhiteSpace(adapterName)
                ? new
                {
                    modelsByAdapter = catalog.GetAllModelsByAdapter(),
                    modelTiers = _boardService.Config.UserModelTiers
                }
                : new { adapterName, models = catalog.GetModelsForAdapter(adapterName) },
            "save" => catalog.SaveCustomModel(
                adapterName ?? _boardService.Config.DefaultAdapter,
                McpJsonArgReader.RequireString(args, "modelId"),
                McpJsonArgReader.GetString(args, "displayName"),
                McpJsonArgReader.GetString(args, "description")),
            "delete" => new
            {
                removed = catalog.DeleteCustomModel(
                    adapterName ?? _boardService.Config.DefaultAdapter,
                    McpJsonArgReader.RequireString(args, "modelId"))
            },
            _ => throw new ArgumentException($"不支持的模型表操作：{action}")
        };
    }

    public object HandleWaitTasks(JsonElement args, long? defaultTaskId = null)
    {
        long callerTaskId = McpJsonArgReader.RequireLong(args, "callerTaskId", defaultTaskId);
        List<long> targetTaskIds = McpJsonArgReader.GetLongList(args, "targetTaskIds");
        Enum_WaitMode mode = McpJsonArgReader.ParseEnum(McpJsonArgReader.GetString(args, "mode"), Enum_WaitMode.All);
        int? timeoutSeconds = McpJsonArgReader.GetInt(args, "timeoutSeconds");
        string? reason = McpJsonArgReader.GetString(args, "reason");

        TaskItem updated = _boardService.BeginWaitingForTasks(callerTaskId, targetTaskIds, mode, timeoutSeconds, reason);
        string serverUrl = Environment.GetEnvironmentVariable("AGENTBOARD_SERVER_URL")
            ?? $"http://{BoardCoreConsts.DEFAULT_HOST}:{BoardCoreConsts.DEFAULT_PORT}";
        List<string> waitArgs = ["--wait-collab", updated.Id.ToString(CultureInfo.InvariantCulture), "--server-url", serverUrl];
        if (!string.IsNullOrWhiteSpace(_boardService.Config.RepositoryId))
        {
            waitArgs.Add("--repo-id");
            waitArgs.Add(_boardService.Config.RepositoryId);
        }

        string waitCommand = ServerHostCommandResolver.ResolveCurrent().FormatCommandLine([.. waitArgs]);
        HarnessPromptProfile profile = _promptProfileResolver?.ResolveForAdapter(updated.AdapterName) ?? HarnessPromptProfile.Generic;
        string instruction = AdapterPromptProfileResolver.BuildWaitCommandInstruction(
            profile,
            "waitCommand",
            "目标工单完成/异常、收到信箱消息、用户强制唤醒或达到超时上限时将自动唤醒并吐出所有未读消息。");

        return new
        {
            updated.Id,
            status = updated.Status.ToString(),
            waitingForTaskIds = updated.WaitingForTaskIds,
            waitMode = updated.WaitMode.ToString(),
            updated.WaitTimeoutAtUtc,
            waitCommand,
            instruction
        };
    }

    public async Task<object> HandleInspectTaskCommitsAsync(JsonElement args, CancellationToken cancellationToken)
    {
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        int maxCommits = McpJsonArgReader.GetInt(args, "maxCommits") ?? BoardCoreConsts.DEFAULT_COMMIT_INSPECT_LIMIT;
        bool includeDiffStat = McpJsonArgReader.GetBool(args, "includeDiffStat") ?? true;
        TaskCommitInspection inspection = await _coordinator.InspectTaskCommitsAsync(taskId, maxCommits, includeDiffStat, cancellationToken).ConfigureAwait(false);
        return inspection;
    }

    public object HandleSendMessage(JsonElement args, long? defaultTaskId = null)
    {
        TaskMessageService messageService = _messageService ?? throw new InvalidOperationException("工单消息服务未启用。");
        long targetTaskId = McpJsonArgReader.RequireLong(args, "targetTaskId");
        long? fromTaskId = McpJsonArgReader.GetLong(args, "fromTaskId")
            ?? (defaultTaskId.HasValue && defaultTaskId.Value > 0 ? defaultTaskId.Value : null);
        SendTaskMessageRequest request = new()
        {
            FromTaskId = fromTaskId,
            FromSessionId = McpJsonArgReader.GetString(args, "fromSessionId"),
            SenderRole = McpJsonArgReader.ParseEnum(McpJsonArgReader.GetString(args, "senderRole"), Enum_MessageSenderRole.Agent),
            Kind = McpJsonArgReader.ParseEnum(McpJsonArgReader.GetString(args, "kind"), Enum_MessageKind.Instruction),
            Content = McpJsonArgReader.GetString(args, "content") ?? string.Empty,
            AttachmentIds = McpJsonArgReader.GetStringList(args, "attachmentIds"),
            AttachmentPaths = McpJsonArgReader.GetStringList(args, "attachmentPaths")
        };

        TaskMessage created = messageService.SendMessage(targetTaskId, request);
        bool waiterActive = _collabWaitHub?.HasActiveWaiter(targetTaskId) ?? false;
        bool parentAutoWakeTriggered = false;
        if (!waiterActive &&
            request.FromTaskId.HasValue &&
            request.SenderRole != Enum_MessageSenderRole.System &&
            request.Kind is Enum_MessageKind.Question or Enum_MessageKind.Instruction)
        {
            TaskItem? senderTask = _boardService.GetTaskDetail(request.FromTaskId.Value)?.Task;
            TaskItem? targetTask = _boardService.GetTaskDetail(targetTaskId)?.Task;
            if (senderTask is not null &&
                targetTask is not null &&
                senderTask.ParentTaskId == targetTaskId &&
                !TaskStateMachine.IsTerminal(targetTask.Status))
            {
                parentAutoWakeTriggered = true;
            }
        }

        string deliveryNote = waiterActive
            ? "消息已写入工单信箱，目标会话正处于等待监听中，将实时唤醒接收。"
            : parentAutoWakeTriggered
                ? $"消息已写入父单 #{targetTaskId} 信箱，服务端将自动唤醒父单设计师会话进行裁决；如需等待回复请调用 board_wait_tasks。"
                : "消息已持久化到工单信箱，目标会话在调用看板工具、提交合并前或等待超时唤醒时会自动收到（若目标处于离线 Waiting 或收到人工指令，服务端将尝试直接追发唤醒）；看板界面也会高亮未读提醒。";

        return new
        {
            message = created,
            targetWaiterConnected = waiterActive,
            parentAutoWakeTriggered,
            deliveryNote
        };
    }

    public object HandleListMessages(JsonElement args, long? defaultTaskId = null)
    {
        TaskMessageService messageService = _messageService ?? throw new InvalidOperationException("工单消息服务未启用。");
        long taskId = McpJsonArgReader.RequireLong(args, "taskId", defaultTaskId);
        bool unreadOnly = McpJsonArgReader.GetBool(args, "unreadOnly") ?? false;
        bool markRead = McpJsonArgReader.GetBool(args, "markRead") ?? true;
        bool ackAll = McpJsonArgReader.GetBool(args, "ackAll") ?? false;

        IReadOnlyList<TaskMessage> messages = messageService.GetMessages(taskId, unreadOnly);
        if (ackAll)
        {
            messageService.AcknowledgeMessages(taskId);
        }
        else if (markRead && messages.Any(m => m.ReadAtUtc is null))
        {
            messageService.ConsumeUnreadMessages(taskId, markAcked: false);
        }

        return new
        {
            taskId,
            count = messages.Count,
            messages
        };
    }

    public async Task<object> HandleForceWakeAsync(JsonElement args, CancellationToken cancellationToken)
    {
        CollaborationWaitHub hub = _collabWaitHub ?? throw new InvalidOperationException("协作等待中心未启用。");
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        string? reason = McpJsonArgReader.GetString(args, "reason");
        CollaborationWaitHub.ForceWakeResult result = hub.ForceWakeWithDetails(taskId, reason);
        if (!result.Found)
        {
            throw new KeyNotFoundException($"找不到工单 #{taskId}。");
        }

        bool sessionWokenDirectly = false;
        if (!result.WokeActiveWaiter && _parentEscalationCoordinator is not null)
        {
            sessionWokenDirectly = await _parentEscalationCoordinator
                .TryWakeOfflineSessionAsync(taskId, result.WakeReason, cancellationToken)
                .ConfigureAwait(false);
        }

        return new
        {
            taskId,
            woken = true,
            wokeActiveWaiter = result.WokeActiveWaiter,
            sessionWokenDirectly
        };
    }

    public object HandleGetTimeline(JsonElement args)
    {
        TimelineAnalyticsService timeline = _timelineService ?? throw new InvalidOperationException("时间轴分析服务未启用。");
        DateTimeOffset? fromUtc = McpJsonArgReader.GetDateTimeOffset(args, "fromUtc");
        DateTimeOffset? toUtc = McpJsonArgReader.GetDateTimeOffset(args, "toUtc");
        List<long> tagIds = McpJsonArgReader.GetLongList(args, "tagIds");
        bool includeChildTags = McpJsonArgReader.GetBool(args, "includeChildTags") ?? true;
        bool includeArchived = McpJsonArgReader.GetBool(args, "includeArchived") ?? false;
        return timeline.BuildReport(fromUtc, toUtc, tagIds.Count > 0 ? tagIds : null, includeChildTags, includeArchived);
    }

    public object HandleUpdateRuntime(JsonElement args)
    {
        bool? dispatchPaused = McpJsonArgReader.GetBool(args, "dispatchPaused");
        int? maxConcurrency = McpJsonArgReader.GetInt(args, "maxConcurrency");
        int? maxConcurrentTestRuns = McpJsonArgReader.GetInt(args, "maxConcurrentTestRuns");
        int? testMaxCpuCores = McpJsonArgReader.GetInt(args, "testMaxCpuCores");
        bool? clearMergeLock = McpJsonArgReader.GetBool(args, "clearMergeLock");
        _boardService.Runtime.UpdateRuntimeSettings(
            dispatchPaused,
            maxConcurrency,
            maxConcurrentTestRuns,
            testMaxCpuCores: testMaxCpuCores,
            clearMergeLock: clearMergeLock);
        if (maxConcurrentTestRuns.HasValue)
        {
            _testQueueService?.NotifyConcurrencyLimitChanged();
        }

        return new
        {
            dispatchPaused = _boardService.Runtime.DispatchPaused,
            mergeLockTaskId = _boardService.Runtime.MergeLockTaskId,
            maxConcurrency = _boardService.Runtime.EffectiveMaxConcurrency,
            maxConcurrentTestRuns = _boardService.Runtime.EffectiveMaxConcurrentTestRuns,
            testMaxCpuCores = _boardService.Runtime.EffectiveTestMaxCpuCores,
            totalLogicalProcessors = _boardService.Runtime.TotalLogicalProcessors
        };
    }

    public async Task<object> HandleManageWorktreesAsync(JsonElement args, CancellationToken cancellationToken)
    {
        string action = (McpJsonArgReader.GetString(args, "action") ?? "list").Trim().ToLowerInvariant();
        if (action == "list")
        {
            IReadOnlyList<OrphanWorktreeInfo> orphans = await _coordinator.ListOrphanWorktreesAsync(cancellationToken).ConfigureAwait(false);
            return new { count = orphans.Count, worktrees = orphans };
        }

        if (action == "cleanup")
        {
            List<string> paths = McpJsonArgReader.GetStringList(args, "worktreePaths");
            bool deleteBranches = McpJsonArgReader.GetBool(args, "deleteBranches") ?? false;
            int cleaned = await _coordinator.CleanupOrphanWorktreesAsync(paths.Count > 0 ? paths : null, deleteBranches, cancellationToken).ConfigureAwait(false);
            return new { cleaned };
        }

        throw new ArgumentException($"不支持的工作树维护操作：{action}");
    }

    private static object DeleteTag(TagService tagService, JsonElement args)
    {
        long tagId = McpJsonArgReader.RequireLong(args, "tagId");
        Enum_TagDeletePolicy policy = McpJsonArgReader.ParseEnum(McpJsonArgReader.GetString(args, "policy"), Enum_TagDeletePolicy.PromoteChildren);
        tagService.DeleteTag(tagId, policy);
        return new { deleted = true, tagId };
    }

    public async Task<object> HandleManageSchedulesAsync(JsonElement args, CancellationToken cancellationToken)
    {
        ScheduledTaskService service = _scheduledTaskService ?? throw new InvalidOperationException("定时任务服务未启用。");
        string action = (McpJsonArgReader.GetString(args, "action") ?? "list").Trim().ToLowerInvariant();
        return action switch
        {
            "list" => new { schedules = service.GetAllSchedules() },
            "create" => service.CreateSchedule(new CreateScheduledTaskRequest
            {
                Name = McpJsonArgReader.RequireString(args, "name"),
                Enabled = McpJsonArgReader.GetBool(args, "enabled") ?? true,
                ScheduleKind = McpJsonArgReader.ParseEnum(McpJsonArgReader.GetString(args, "scheduleKind"), Enum_ScheduleKind.Interval),
                IntervalMinutes = McpJsonArgReader.GetInt(args, "intervalMinutes") ?? BoardCoreConsts.DEFAULT_SCHEDULE_INTERVAL_MINUTES,
                CronExpression = McpJsonArgReader.GetString(args, "cronExpression"),
                TaskTitleTemplate = McpJsonArgReader.RequireString(args, "taskTitleTemplate"),
                TaskDescription = McpJsonArgReader.GetString(args, "taskDescription") ?? string.Empty,
                Priority = McpJsonArgReader.GetInt(args, "priority") ?? BoardCoreConsts.DEFAULT_PRIORITY,
                ExecutionMode = McpJsonArgReader.ParseOptionalEnum<Enum_ExecutionMode>(
                    McpJsonArgReader.GetString(args, "executionMode"),
                    "executionMode"),
                WorkflowId = McpJsonArgReader.GetString(args, "workflowId"),
                WorkflowInputs = McpJsonArgReader.GetStringDictionary(args, "workflowInputs"),
                AutoMerge = McpJsonArgReader.GetBool(args, "autoMerge"),
                AdapterName = McpJsonArgReader.GetString(args, "adapterName"),
                Model = McpJsonArgReader.GetString(args, "model"),
                VerifyPreset = McpJsonArgReader.GetString(args, "verifyPreset"),
                TagIds = McpJsonArgReader.GetLongList(args, "tagIds"),
                PublishImmediately = McpJsonArgReader.GetBool(args, "publishImmediately") ?? true,
                PrecheckCommand = McpJsonArgReader.GetString(args, "precheckCommand"),
                PrecheckTimeoutSeconds = McpJsonArgReader.GetInt(args, "precheckTimeoutSeconds") ?? BoardCoreConsts.DEFAULT_SCHEDULE_PRECHECK_TIMEOUT_SECONDS
            }),
            "update" => UpdateSchedule(service, args),
            "delete" => new
            {
                deleted = service.DeleteSchedule(McpJsonArgReader.RequireLong(args, "scheduleId")),
                scheduleId = McpJsonArgReader.RequireLong(args, "scheduleId")
            },
            "toggle" => service.SetEnabled(
                McpJsonArgReader.RequireLong(args, "scheduleId"),
                McpJsonArgReader.GetBool(args, "enabled") ?? true),
            "trigger_now" => await service
                .TriggerNowAsync(McpJsonArgReader.RequireLong(args, "scheduleId"), cancellationToken: cancellationToken)
                .ConfigureAwait(false),
            "clear_warning" => service.ClearOverlapWarning(McpJsonArgReader.RequireLong(args, "scheduleId")),
            _ => throw new ArgumentException($"不支持的定时任务操作：{action}")
        };
    }

    private static ScheduledTaskItem UpdateSchedule(ScheduledTaskService service, JsonElement args)
    {
        long scheduleId = McpJsonArgReader.RequireLong(args, "scheduleId");
        Enum_ScheduleKind? parsedKind = McpJsonArgReader.ParseOptionalEnum<Enum_ScheduleKind>(
            McpJsonArgReader.GetString(args, "scheduleKind"),
            "scheduleKind");

        Enum_ExecutionMode? parsedMode = McpJsonArgReader.ParseOptionalEnum<Enum_ExecutionMode>(
            McpJsonArgReader.GetString(args, "executionMode"),
            "executionMode");

        return service.UpdateSchedule(scheduleId, new UpdateScheduledTaskRequest
        {
            Name = McpJsonArgReader.GetString(args, "name"),
            Enabled = McpJsonArgReader.GetBool(args, "enabled"),
            ScheduleKind = parsedKind,
            IntervalMinutes = McpJsonArgReader.GetInt(args, "intervalMinutes"),
            CronExpression = McpJsonArgReader.GetString(args, "cronExpression"),
            TaskTitleTemplate = McpJsonArgReader.GetString(args, "taskTitleTemplate"),
            TaskDescription = McpJsonArgReader.GetString(args, "taskDescription"),
            Priority = McpJsonArgReader.GetInt(args, "priority"),
            ExecutionMode = parsedMode,
            WorkflowId = McpJsonArgReader.GetString(args, "workflowId"),
            ClearWorkflowId = McpJsonArgReader.GetBool(args, "clearWorkflowId") ?? false,
            WorkflowInputs = McpJsonArgReader.GetStringDictionary(args, "workflowInputs"),
            ClearWorkflowInputs = McpJsonArgReader.GetBool(args, "clearWorkflowInputs") ?? false,
            AutoMerge = McpJsonArgReader.GetBool(args, "autoMerge"),
            AdapterName = McpJsonArgReader.GetString(args, "adapterName"),
            Model = McpJsonArgReader.GetString(args, "model"),
            VerifyPreset = McpJsonArgReader.GetString(args, "verifyPreset"),
            TagIds = McpJsonArgReader.HasProperty(args, "tagIds") ? McpJsonArgReader.GetLongList(args, "tagIds") : null,
            PublishImmediately = McpJsonArgReader.GetBool(args, "publishImmediately"),
            PrecheckCommand = McpJsonArgReader.GetString(args, "precheckCommand"),
            ClearPrecheckCommand = McpJsonArgReader.GetBool(args, "clearPrecheckCommand") ?? false,
            PrecheckTimeoutSeconds = McpJsonArgReader.GetInt(args, "precheckTimeoutSeconds")
        });
    }
}
