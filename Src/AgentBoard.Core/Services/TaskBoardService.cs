using System.Collections.Concurrent;
using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Protocol;

namespace AgentBoard.Core.Services;

public sealed record CompiledTaskWorkflowRecipe(
    string RecipeJson,
    string CompiledGraphJson,
    string CompiledSha256,
    string? ResolvedWorkflowId = null);

public delegate CompiledTaskWorkflowRecipe TaskWorkflowRecipeCompiler(string recipeJson, TaskItem? existingTask);

public sealed record TaskPolicyValidationContext(
    TaskItem CandidateTask,
    TaskItem? ExistingTask,
    CompiledTaskWorkflowRecipe? IncomingCompiledRecipe,
    IReadOnlyList<string> ResolvedTagNames,
    bool IsCreate,
    bool IsScopeOrTagExpansionOnActiveTask);

public delegate void TaskPolicyValidator(TaskPolicyValidationContext context);

public sealed class TaskBoardService
{
    private readonly ITaskRepository _repository;
    private readonly BoardProjectConfig _config;
    private readonly BoardChangeNotifier _notifier;
    private readonly TagService? _tagService;
    private readonly ITaskTimelineRepository? _timelineRepository;
    private readonly TaskMessageService? _messageService;
    private readonly IScheduledTaskRepository? _scheduledTaskRepository;
    private readonly TaskAttachmentService? _attachmentService;
    private readonly TaskStorageService _storageService;
    private readonly BoardRuntimeController _runtimeController;
    private readonly TaskGovernanceService? _governanceService;
    private volatile IWorkflowRuntimeStateProbe? _workflowStateProbe;
    private volatile RepoKnowledgeService? _knowledgeService;
    private volatile TaskWorkflowRecipeCompiler? _workflowRecipeCompiler;
    private volatile TaskPolicyValidator? _taskPolicyValidator;
    private volatile InPlaceReadLeaseRegistry? _inPlaceReadLeaseRegistry;
    private readonly ConcurrentDictionary<long, (string SessionId, bool IsReadOnly)> _taskSessionReadOnlyState = new();
    private readonly Lock _mutationLock = new();
    private readonly List<TaskItem> _pendingHumanActionNotifications = [];

    public event Action<TaskItem>? HumanActionReady;

    public TaskBoardService(
        ITaskRepository repository,
        BoardProjectConfig config,
        BoardChangeNotifier notifier,
        TagService? tagService = null,
        ITaskTimelineRepository? timelineRepository = null,
        TaskMessageService? messageService = null,
        BoardRuntimeController? runtimeController = null,
        IScheduledTaskRepository? scheduledTaskRepository = null,
        TaskAttachmentService? attachmentService = null,
        TaskStorageService? storageService = null,
        TaskGovernanceService? governanceService = null,
        IWorkflowRuntimeStateProbe? workflowStateProbe = null,
        InPlaceReadLeaseRegistry? inPlaceReadLeaseRegistry = null)
    {
        _repository = repository;
        _config = config;
        _notifier = notifier;
        _tagService = tagService;
        _timelineRepository = timelineRepository;
        _messageService = messageService;
        _scheduledTaskRepository = scheduledTaskRepository;
        _attachmentService = attachmentService;
        _storageService = storageService ?? new TaskStorageService(repository, config, notifier, attachmentService);
        _runtimeController = runtimeController ?? new BoardRuntimeController(config, notifier);
        _workflowStateProbe = workflowStateProbe;
        _inPlaceReadLeaseRegistry = inPlaceReadLeaseRegistry;
        if (governanceService is not null)
        {
            _governanceService = governanceService;
        }
        else if (repository is ISqliteTransactionScope txScope)
        {
            _governanceService = new TaskGovernanceService(
                repository,
                new SqliteTaskGovernanceRepository(txScope),
                config,
                _storageService,
                notifier,
                messageService);
        }
    }

    public ITaskRepository Repository => _repository;
    public BoardProjectConfig Config => _config;
    public BoardChangeNotifier Notifier => _notifier;
    public BoardRuntimeController Runtime => _runtimeController;
    public TaskStorageService Storage => _storageService;
    public TaskGovernanceService? Governance => _governanceService;
    public IWorkflowRuntimeStateProbe? WorkflowStateProbe => _workflowStateProbe;
    public InPlaceReadLeaseRegistry? InPlaceReadLeaseRegistry => _inPlaceReadLeaseRegistry;

    public void AttachInPlaceReadLeaseRegistry(InPlaceReadLeaseRegistry? registry)
    {
        _inPlaceReadLeaseRegistry = registry;
    }

    public void AttachWorkflowRuntimeStateProbe(IWorkflowRuntimeStateProbe? probe)
    {
        _workflowStateProbe = probe;
    }

    public void AttachKnowledgeService(RepoKnowledgeService? service)
    {
        _knowledgeService = service;
    }

    public void AttachWorkflowRecipeCompiler(TaskWorkflowRecipeCompiler? compiler)
    {
        _workflowRecipeCompiler = compiler;
    }

    public void AttachTaskPolicyValidator(TaskPolicyValidator? validator)
    {
        _taskPolicyValidator = validator;
    }

    private List<string> ResolveTagNames(IReadOnlyCollection<long> tagIds)
    {
        if (_tagService is null || tagIds is null || tagIds.Count == 0)
        {
            return [];
        }

        Dictionary<long, string> tagMap = _tagService.GetAllTags()
            .Where(t => !string.IsNullOrWhiteSpace(t.Name))
            .ToDictionary(t => t.Id, t => t.Name.Trim());
        List<string> names = [];
        foreach (long id in tagIds)
        {
            if (tagMap.TryGetValue(id, out string? name))
            {
                names.Add(name);
            }
        }

        return names;
    }

    public TaskWorkflowRecipeRecord? GetTaskWorkflowRecipe(long taskId)
    {
        return _repository.GetTaskWorkflowRecipe(taskId);
    }

    /// <summary>
    /// 乐观并发校验：若传入 expectedRevision 且与数据库当前 Revision 不一致，抛出 StaleRevisionException（HTTP 409 / retryable=false）。
    /// </summary>
    public void EnsureExpectedRevision(long taskId, long? expectedRevision, string? operationReason = null)
    {
        if (!expectedRevision.HasValue)
        {
            return;
        }

        _repository.EnsureTaskRevision(taskId, expectedRevision.Value, operationReason);
    }

    public long GetTaskRevision(long taskId) => _repository.GetTaskRevision(taskId);

    /// <summary>
    /// 确认工单消息并原子递增工单 Revision（若实际确认条数 > 0）。
    /// </summary>
    public int AcknowledgeTaskMessages(long taskId, IReadOnlyList<long>? messageIds = null, long? expectedRevision = null)
    {
        if (_messageService is null)
        {
            return 0;
        }

        lock (_mutationLock)
        {
            if (expectedRevision.HasValue)
            {
                _repository.EnsureTaskRevision(taskId, expectedRevision.Value, "acknowledge_messages");
            }

            int acked = _messageService.AcknowledgeMessages(taskId, messageIds);
            if (acked > 0)
            {
                _repository.BumpTaskRevision(taskId, expectedRevision, "acknowledge_messages");
            }

            return acked;
        }
    }

    /// <summary>
    /// 工作流引擎专用单向事务入口：严格遵循 _mutationLock → _syncRoot(ExecuteInTransaction) 锁序，
    /// 并在全部锁释放后再发送变更通知，确保 Tasks 与 WorkflowRuns 跨表写入原子且零死锁。
    /// </summary>
    public TResult ExecuteWorkflowTaskTransaction<TResult>(
        Func<ITaskRepository, TResult> action,
        Func<TResult, string?>? notificationReasonSelector = null)
    {
        ArgumentNullException.ThrowIfNull(action);

        TResult result = default!;
        List<TaskItem> readyManualTasks;
        lock (_mutationLock)
        {
            _pendingHumanActionNotifications.Clear();
            try
            {
                _repository.ExecuteInTransaction(() =>
                {
                    result = action(_repository);
                });
                readyManualTasks = DrainPendingHumanActionNotificationsUnderLock();
            }
            catch
            {
                _pendingHumanActionNotifications.Clear();
                throw;
            }
        }

        DispatchHumanActionReadyNotifications(readyManualTasks);

        string? reason = notificationReasonSelector?.Invoke(result);
        if (!string.IsNullOrWhiteSpace(reason))
        {
            long? workflowTaskId = ExtractLeadingTaskIdFromReason(reason);
            long? workflowRevision = workflowTaskId.HasValue ? _repository.GetTask(workflowTaskId.Value)?.Revision : null;
            _notifier.PublishActivity(
                new BoardActivityEvent
                {
                    RepoId = _config.RepositoryId,
                    TaskId = workflowTaskId,
                    Revision = workflowRevision,
                    ActorKind = BoardActivityActorKinds.WORKFLOW,
                    EventKind = ExtractEventKindPrefix(reason, "workflow_step_updated"),
                    TargetType = BoardActivityTargetTypes.WORKFLOW_STEP,
                    TargetId = workflowTaskId.HasValue ? $"task-{workflowTaskId.Value}" : null,
                    Summary = workflowTaskId.HasValue
                        ? $"工单 #{workflowTaskId.Value} 工作流状态已推进"
                        : "工作流状态已推进"
                },
                legacyReason: reason);
        }

        return result;
    }

    public TResult ExecuteWorkflowTaskTransaction<TResult>(
        Func<ITaskRepository, TResult> action,
        string? notificationReason)
    {
        return ExecuteWorkflowTaskTransaction(action, notificationReason is null ? null : _ => notificationReason);
    }

    public void ExecuteWorkflowTaskTransaction(
        Action<ITaskRepository> action,
        string? notificationReason = null)
    {
        ArgumentNullException.ThrowIfNull(action);
        ExecuteWorkflowTaskTransaction<int>(repo =>
        {
            action(repo);
            return 0;
        }, notificationReason);
    }

    public BoardSnapshot GetBoardSnapshot(TaskFilterQuery? filter = null)
    {
        IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
        foreach (TaskItem item in allTasks)
        {
            HydrateSessionReadOnlyFlag(item, events: null);
        }
        IReadOnlyList<TaskItem> visibleTasks = TaskFilterMatcher.Apply(allTasks, filter ?? new TaskFilterQuery(), _tagService);
        int archivedCount = allTasks.Count(task => task.IsArchived);
        int activeTotalCount = allTasks.Count - archivedCount;
        int activeSlots = allTasks.Count(TaskStateMachine.OccupiesExecutionSlot);
        int userPausedTaskCount = allTasks.Count(task =>
            !task.IsArchived &&
            task.ExecutionMode != Enum_ExecutionMode.ExternalSession &&
            task.Status == Enum_TaskStatus.Waiting &&
            task.WaitKind == Enum_WaitKind.UserPaused);
        IReadOnlyList<TagItem> tags = _tagService?.GetAllTags() ?? [];
        IReadOnlyList<ScheduledTaskItem> schedules = LoadEnrichedSchedules(allTasks);
        IReadOnlyDictionary<long, int> unreadCounts = _messageService?.GetUnreadCountsByTask() ?? new Dictionary<long, int>();
        IReadOnlyDictionary<long, int> attachmentCounts = _attachmentService?.GetAttachmentCountsByTask() ?? new Dictionary<long, int>();
        IReadOnlyDictionary<long, SubtaskProgressSummary> subtaskProgressByTaskId = SubtaskProgressCalculator.BuildByParentTaskId(allTasks);
        IReadOnlyDictionary<long, DateTimeOffset> statusEnteredAtUtcByTaskId = _timelineRepository?.GetCurrentStageStartedAtByTask()
            ?? new Dictionary<long, DateTimeOffset>();

        return new BoardSnapshot
        {
            RepositoryName = _config.RepositoryName,
            RepositoryRoot = _config.RepositoryRoot,
            BaseBranch = _config.BaseBranch,
            MaxConcurrency = _runtimeController.EffectiveMaxConcurrency,
            MaxConcurrentTestRuns = _runtimeController.EffectiveMaxConcurrentTestRuns,
            TestMaxCpuCores = _runtimeController.EffectiveTestMaxCpuCores,
            TotalLogicalProcessors = _runtimeController.TotalLogicalProcessors,
            ActiveSlotCount = activeSlots,
            DispatchPaused = _runtimeController.DispatchPaused,
            QueuesPaused = _runtimeController.QueuesPaused,
            HibernateActive = _runtimeController.HibernateActive,
            UserPausedTaskCount = userPausedTaskCount,
            ActiveMergeTaskId = _runtimeController.ActiveMergeTaskId,
            MergeLockTaskId = _runtimeController.MergeLockTaskId,
            TotalTaskCount = allTasks.Count,
            ActiveTotalTaskCount = activeTotalCount,
            ArchivedTaskCount = archivedCount,
            Tasks = visibleTasks,
            Tags = tags,
            ScheduledTasks = schedules,
            UnreadMessageCounts = unreadCounts,
            AttachmentCounts = attachmentCounts,
            SubtaskProgressByTaskId = subtaskProgressByTaskId,
            StaleSessionTaskIds = _runtimeController.GetStaleSessionTaskIds(),
            SessionActivities = _runtimeController.GetSessionActivities(),
            StatusEnteredAtUtcByTaskId = statusEnteredAtUtcByTaskId,
            GeneratedAtUtc = DateTimeOffset.UtcNow
        };
    }

    private IReadOnlyList<ScheduledTaskItem> LoadEnrichedSchedules(IReadOnlyList<TaskItem> allTasks)
    {
        if (_scheduledTaskRepository is null)
        {
            return [];
        }

        IReadOnlyList<ScheduledTaskItem> schedules = _scheduledTaskRepository.GetAllSchedules();
        if (schedules.Count == 0)
        {
            return schedules;
        }

        Dictionary<long, Enum_TaskStatus> statusByTaskId = allTasks.ToDictionary(item => item.Id, item => item.Status);
        foreach (ScheduledTaskItem schedule in schedules)
        {
            if (schedule.LastTaskId.HasValue && statusByTaskId.TryGetValue(schedule.LastTaskId.Value, out Enum_TaskStatus status))
            {
                schedule.LastTaskStatus = status;
            }
            else
            {
                schedule.LastTaskStatus = null;
            }
        }

        return schedules;
    }

    public IReadOnlyList<TaskItem> ListTasks(Enum_TaskStatus? statusFilter = null)
    {
        if (!statusFilter.HasValue)
        {
            IReadOnlyList<TaskItem> all = _repository.GetAllTasks();
            foreach (TaskItem item in all)
            {
                HydrateSessionReadOnlyFlag(item, events: null);
            }
            return all;
        }

        return ListTasks(new TaskFilterQuery { Status = statusFilter.Value });
    }

    public IReadOnlyList<TaskItem> ListTasks(TaskFilterQuery? filter)
    {
        IReadOnlyList<TaskItem> tasks = _repository.GetAllTasks();
        foreach (TaskItem item in tasks)
        {
            HydrateSessionReadOnlyFlag(item, events: null);
        }
        return TaskFilterMatcher.Apply(tasks, filter, _tagService);
    }

    public TaskItem? GetTask(long taskId)
    {
        TaskItem? task = _repository.GetTask(taskId);
        if (task is not null)
        {
            HydrateSessionReadOnlyFlag(task, events: null, allowEventFallback: true);
        }
        return task;
    }

    public TaskDetailSnapshot? GetTaskDetail(long taskId)
    {
        IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
        Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
        if (!taskById.TryGetValue(taskId, out TaskItem? target))
        {
            return null;
        }

        TaskItem? parentTask = target.ParentTaskId.HasValue && taskById.TryGetValue(target.ParentTaskId.Value, out TaskItem? p)
            ? p
            : null;
        List<TaskItem> subtasks = allTasks
            .Where(item => item.ParentTaskId == taskId)
            .OrderBy(item => item.Id)
            .ToList();

        List<TagItem> taskTags = [];
        if (_tagService is not null && target.TagIds.Count > 0)
        {
            Dictionary<long, TagItem> tagMap = _tagService.GetAllTags().ToDictionary(t => t.Id);
            foreach (long tagId in target.TagIds)
            {
                if (tagMap.TryGetValue(tagId, out TagItem? tag))
                {
                    taskTags.Add(tag);
                }
            }
        }

        List<PrerequisiteHandoff> prerequisites = [];
        foreach (long depId in target.DependencyIds)
        {
            if (taskById.TryGetValue(depId, out TaskItem? dep))
            {
                string? depWalkthroughAbs = ResolveExistingTaskStorageAbsolutePath(dep.Id, dep.WalkthroughDocPath);
                TaskReviewRecord? depReview = _governanceService?.GetGovernanceDetail(dep.Id).LatestReview;
                string? reviewSummary = depReview is null
                    ? null
                    : depReview.Findings.Count > 0
                        ? $"{depReview.Verdict}（{depReview.Reviewer}）：{string.Join("；", depReview.Findings.Take(3))}"
                        : $"{depReview.Verdict}（{depReview.Reviewer}）";
                prerequisites.Add(new PrerequisiteHandoff
                {
                    TaskId = dep.Id,
                    Title = dep.Title,
                    Status = dep.Status,
                    MergedCommitHash = dep.MergedCommitHash ?? dep.DeliveredBranchHash,
                    CompletionSummary = dep.CompletionSummary,
                    ChangedFiles = [.. dep.ChangedFiles],
                    ReviewSummary = reviewSummary,
                    WalkthroughAbsolutePath = depWalkthroughAbs
                });
            }
        }

        ParentContextSnapshot? parentContext = parentTask is not null
            ? BuildParentContextSnapshot(parentTask)
            : null;

        List<TaskItem> dependents = allTasks
            .Where(item => item.DependencyIds.Contains(taskId))
            .ToList();

        IReadOnlyList<TaskEvent> events = _repository.GetTaskEvents(taskId, BoardCoreConsts.DEFAULT_EVENT_LIMIT);
        IReadOnlyList<TaskStageSpan> stageSpans = _timelineRepository?.GetSpansForTask(taskId) ?? [];
        IReadOnlyList<TaskMessage> messages = _messageService?.GetMessages(taskId) ?? [];
        IReadOnlyList<TaskAttachment> attachments = _attachmentService?.GetTaskAttachments(taskId) ?? [];
        string storageDirPath = _storageService.GetTaskStorageDir(taskId, createIfMissing: false);
        IReadOnlyList<TaskStorageFileInfo> workspaceFiles = _storageService.ListTaskFiles(taskId, target);
        int unreadCount = messages.Count(m => m.ReadAtUtc is null);
        HydrateSessionReadOnlyFlag(target, events, allowEventFallback: true);

        return new TaskDetailSnapshot
        {
            Task = target,
            ParentTask = parentTask,
            ParentContext = parentContext,
            Subtasks = subtasks,
            SubtaskProgress = SubtaskProgressCalculator.CalculateOrNull(subtasks),
            Tags = taskTags,
            Prerequisites = prerequisites,
            Dependents = dependents,
            Events = events,
            StageSpans = stageSpans,
            Messages = messages,
            Attachments = attachments,
            StorageDirPath = storageDirPath,
            WorkspaceFiles = workspaceFiles,
            UnreadMessageCount = unreadCount,
            Governance = _governanceService?.BuildCompactSummary(target, subtasks: subtasks)
        };
    }

    public TaskItem CreateTask(CreateTaskRequest request)
        => CreateTask(request, out _);

    public TaskItem CreateTask(CreateTaskRequest request, out string? issuedOrchestratorToken)
    {
        ValidateTitleAndPriority(request.Title, request.Priority);
        bool hasAttachments = request.AttachmentIds.Count > 0 || request.AttachmentPaths.Count > 0;
        if (hasAttachments)
        {
            if (_attachmentService is null)
            {
                throw new InvalidOperationException("附件服务未启用，无法为工单添加附件。");
            }
            _attachmentService.ValidateBeforeTaskAttach(null, request.AttachmentIds, request.AttachmentPaths);
        }

        string? resolvedTokenHash;
        if (string.IsNullOrWhiteSpace(request.OrchestratorTokenHash))
        {
            (string plaintextToken, string tokenHash) = OrchestratorTokenHelper.IssueToken();
            issuedOrchestratorToken = plaintextToken;
            resolvedTokenHash = tokenHash;
        }
        else
        {
            issuedOrchestratorToken = null;
            resolvedTokenHash = request.OrchestratorTokenHash.Trim();
        }

        TaskItem created;
        List<TaskItem> readyManualTasks;
        lock (_mutationLock)
        {
            _pendingHumanActionNotifications.Clear();
            try
            {
                created = CreateTaskUnderLock(request, resolvedTokenHash);
                readyManualTasks = DrainPendingHumanActionNotificationsUnderLock();
            }
            catch
            {
                _pendingHumanActionNotifications.Clear();
                throw;
            }
        }

        _ = _storageService.GetTaskStorageDir(created.Id, createIfMissing: true);

        if (!string.IsNullOrWhiteSpace(request.SharedContextContent))
        {
            _storageService.WriteTextDocument(
                created.Id,
                BoardCoreConsts.DEFAULT_SHARED_CONTEXT_FILE_NAME,
                request.SharedContextContent,
                caption: "共享调研上下文底稿",
                bumpTaskRevision: false);
        }

        if (hasAttachments)
        {
            _attachmentService!.AttachToTask(created.Id, request.AttachmentIds, request.AttachmentPaths);
        }

        DispatchHumanActionReadyNotifications(readyManualTasks);
        PublishTaskActivity(
            created,
            BoardActivityActorKinds.HUMAN,
            "task_created",
            BoardActivityTargetTypes.TASK,
            $"task-{created.Id}",
            $"新建工单 #{created.Id}：{created.Title}",
            $"task_created:{created.Id}");
        return created;
    }

    public IReadOnlyList<TaskItem> CreateTaskBatch(IReadOnlyList<BatchTaskSpec> specs)
        => CreateTaskBatch(specs, defaultParentTaskId: null, out _, creatorSessionId: null, creatorAdapterName: null);

    public IReadOnlyList<TaskItem> CreateTaskBatch(IReadOnlyList<BatchTaskSpec> specs, long? defaultParentTaskId)
        => CreateTaskBatch(specs, defaultParentTaskId, out _, creatorSessionId: null, creatorAdapterName: null);

    public IReadOnlyList<TaskItem> CreateTaskBatch(
        IReadOnlyList<BatchTaskSpec> specs,
        long? defaultParentTaskId,
        out string? issuedOrchestratorToken,
        string? creatorSessionId = null,
        string? creatorAdapterName = null)
    {
        IReadOnlyList<BatchTaskSpec> orderedSpecs = DependencyGraphValidator.TopologicalSortBatch(specs);
        foreach (BatchTaskSpec spec in orderedSpecs)
        {
            ValidateTitleAndPriority(spec.Title, spec.Priority);
            bool hasSpecAttachments = spec.AttachmentIds.Count > 0 || spec.AttachmentPaths.Count > 0;
            if (hasSpecAttachments)
            {
                if (_attachmentService is null)
                {
                    throw new InvalidOperationException("附件服务未启用，无法为批量工单添加附件。");
                }
                _attachmentService.ValidateBeforeTaskAttach(null, spec.AttachmentIds, spec.AttachmentPaths);
            }
        }

        (string batchPlaintextToken, string batchTokenHash) = OrchestratorTokenHelper.IssueToken();
        issuedOrchestratorToken = batchPlaintextToken;

        List<(TaskItem Task, BatchTaskSpec Spec)> createdPairs = [];
        List<TaskItem> createdItems = [];
        List<TaskItem> readyManualTasks;
        lock (_mutationLock)
        {
            _pendingHumanActionNotifications.Clear();
            try
            {
                _repository.ExecuteInTransaction(() =>
                {
                    Dictionary<string, long> createdIdsByKey = new(StringComparer.Ordinal);
                    foreach (BatchTaskSpec spec in orderedSpecs)
                    {
                        List<long> resolvedDeps = [.. spec.ExistingDependencyIds];
                        foreach (string depKey in spec.DependsOnTempKeys)
                        {
                            resolvedDeps.Add(createdIdsByKey[depKey.Trim()]);
                        }

                        long? resolvedParentId = spec.ParentTaskId;
                        if (!resolvedParentId.HasValue && !string.IsNullOrWhiteSpace(spec.ParentTempKey))
                        {
                            resolvedParentId = createdIdsByKey[spec.ParentTempKey.Trim()];
                        }
                        if (!resolvedParentId.HasValue && defaultParentTaskId.HasValue)
                        {
                            resolvedParentId = defaultParentTaskId.Value;
                        }

                        string? resolvedCreatorSessionId = !string.IsNullOrWhiteSpace(spec.CreatorSessionId)
                            ? spec.CreatorSessionId
                            : creatorSessionId;
                        string? resolvedCreatorAdapterName = !string.IsNullOrWhiteSpace(spec.CreatorAdapterName)
                            ? spec.CreatorAdapterName
                            : creatorAdapterName;
                        string resolvedTokenHash = !string.IsNullOrWhiteSpace(spec.OrchestratorTokenHash)
                            ? spec.OrchestratorTokenHash.Trim()
                            : batchTokenHash;

                        TaskItem created = CreateTaskUnderLock(new CreateTaskRequest
                        {
                            Title = spec.Title,
                            Description = spec.Description,
                            ParentTaskId = resolvedParentId,
                            Priority = spec.Priority,
                            ExecutionMode = spec.ExecutionMode,
                            WorkflowId = spec.WorkflowId,
                            WorkflowInputs = spec.WorkflowInputs,
                            WorkflowRecipe = spec.WorkflowRecipe,
                            AutoMerge = spec.AutoMerge,
                            RequireWalkthrough = spec.RequireWalkthrough,
                            AdapterName = spec.AdapterName,
                            Model = spec.Model,
                            VerifyPreset = spec.VerifyPreset,
                            ReviewTimeoutSeconds = spec.ReviewTimeoutSeconds,
                            BaseBranchOverride = spec.BaseBranchOverride,
                            DependencyIds = resolvedDeps,
                            TagIds = [.. spec.TagIds],
                            ContextRefs = [.. spec.ContextRefs],
                            ExcludedScopes = [.. spec.ExcludedScopes],
                            AllowedScopes = [.. spec.AllowedScopes],
                            SharedContextContent = spec.SharedContextContent,
                            PublishImmediately = spec.PublishImmediately,
                            CreatorSessionId = resolvedCreatorSessionId,
                            CreatorAdapterName = resolvedCreatorAdapterName,
                            OrchestratorTokenHash = resolvedTokenHash
                        }, resolvedTokenHash);

                        createdIdsByKey[spec.TempKey] = created.Id;
                        createdItems.Add(created);
                        createdPairs.Add((created, spec));
                    }

                    // 批量建单中后创建的子单可能联动将同批已创建的父单自动回退至 Blocked，
                    // 事务提交前同步刷新返回列表中的快照状态。
                    if (createdItems.Count > 1)
                    {
                        Dictionary<long, TaskItem> refreshedById = _repository.GetAllTasks().ToDictionary(item => item.Id);
                        for (int i = 0; i < createdItems.Count; i++)
                        {
                            if (refreshedById.TryGetValue(createdItems[i].Id, out TaskItem? latest))
                            {
                                createdItems[i] = latest;
                                createdPairs[i] = (latest, createdPairs[i].Spec);
                            }
                        }
                    }
                });
                readyManualTasks = DrainPendingHumanActionNotificationsUnderLock();
            }
            catch
            {
                _pendingHumanActionNotifications.Clear();
                throw;
            }
        }

        foreach ((TaskItem item, BatchTaskSpec spec) in createdPairs)
        {
            _ = _storageService.GetTaskStorageDir(item.Id, createIfMissing: true);
            if (!string.IsNullOrWhiteSpace(spec.SharedContextContent))
            {
                _storageService.WriteTextDocument(
                    item.Id,
                    BoardCoreConsts.DEFAULT_SHARED_CONTEXT_FILE_NAME,
                    spec.SharedContextContent,
                    caption: "共享调研上下文底稿",
                    bumpTaskRevision: false);
            }
        }

        if (_attachmentService is not null)
        {
            foreach ((TaskItem task, BatchTaskSpec spec) in createdPairs)
            {
                if (spec.AttachmentIds.Count > 0 || spec.AttachmentPaths.Count > 0)
                {
                    _attachmentService.AttachToTask(task.Id, spec.AttachmentIds, spec.AttachmentPaths);
                }
            }
        }

        DispatchHumanActionReadyNotifications(readyManualTasks);
        _notifier.NotifyChanged($"task_batch_created:{createdItems.Count}");
        return createdItems;
    }

    public TaskItem PublishTask(long taskId)
        => PublishTask(taskId, out _);

    public TaskItem PublishTask(long taskId, out string? warning)
    {
        TaskItem updated;
        List<TaskItem> readyManualTasks;
        warning = null;
        lock (_mutationLock)
        {
            _pendingHumanActionNotifications.Clear();
            try
            {
                IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
                Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
                TaskItem task = RequireTask(taskById, taskId);
                if (!TaskStateMachine.CanPublish(task.Status))
                {
                    throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {task.Status}，不能执行发布操作。");
                }

                string? zeroSubtaskWarning = BuildZeroSubtaskPlanOnlyWarning(task, allTasks);
                warning = zeroSubtaskWarning;

                DateTimeOffset now = DateTimeOffset.UtcNow;
                bool prereqsSatisfied = AreTaskPrerequisitesSatisfied(task, allTasks, taskById);
                ApplyPublishedStatusUnderLock(task, prereqsSatisfied, now);
                task.UpdatedAtUtc = now;
                _repository.ExecuteInTransaction(() =>
                {
                    _repository.UpdateTask(task);
                    _repository.RecordStageTransition(task.Id, task.Status, now, "发布工单");
                    string publishMsg = IsManualHumanActionWaiting(task)
                        ? "人工参与工单已发布，前置已满足，进入待人工处理状态。"
                        : $"工单已发布，进入状态：{task.Status}";
                    _repository.AppendEvent(task.Id, Enum_EventKind.Published, publishMsg);
                    if (!string.IsNullOrWhiteSpace(zeroSubtaskWarning))
                    {
                        _repository.AppendEvent(task.Id, Enum_EventKind.SystemNotice, zeroSubtaskWarning);
                    }
                });
                updated = task;
                readyManualTasks = DrainPendingHumanActionNotificationsUnderLock();
            }
            catch
            {
                _pendingHumanActionNotifications.Clear();
                throw;
            }
        }

        DispatchHumanActionReadyNotifications(readyManualTasks);
        PublishTaskActivity(
            updated,
            BoardActivityActorKinds.HUMAN,
            "task_published",
            BoardActivityTargetTypes.TASK,
            $"task-{updated.Id}",
            $"工单 #{updated.Id} 已发布进入调度",
            $"task_published:{updated.Id}");
        return updated;
    }

    public TaskItem UpdateTask(long taskId, UpdateTaskRequest request)
    {
        TaskItem updated;
        List<TaskItem> readyManualTasks;
        lock (_mutationLock)
        {
            _pendingHumanActionNotifications.Clear();
            try
            {
            IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
            TaskItem task = RequireTask(taskById, taskId);

            if (request.ExpectedRevision.HasValue)
            {
                _repository.EnsureTaskRevision(taskId, request.ExpectedRevision.Value, "update_task");
            }

            if (TaskStateMachine.IsTerminal(task.Status))
            {
                throw new InvalidOperationException($"工单 #{taskId} 已处于终态 {task.Status}，不能再编辑。");
            }

            TaskItem existingTaskSnapshot = new()
            {
                Id = task.Id,
                Title = task.Title,
                Status = task.Status,
                ExecutionMode = task.ExecutionMode,
                WorkflowId = task.WorkflowId,
                WorkflowRunId = task.WorkflowRunId,
                HasWorkflowRecipe = task.HasWorkflowRecipe,
                CompiledRecipeSha256 = task.CompiledRecipeSha256,
                VerifyPreset = task.VerifyPreset,
                Model = task.Model,
                TagIds = [.. task.TagIds],
                AllowedScopes = [.. task.AllowedScopes]
            };

            if (request.Title is not null)
            {
                ValidateTitleAndPriority(request.Title, request.Priority ?? task.Priority);
                task.Title = request.Title.Trim();
            }

            if (request.Description is not null)
            {
                task.Description = request.Description.Trim();
            }

            if (request.Priority.HasValue)
            {
                ValidateTitleAndPriority(task.Title, request.Priority.Value);
                task.Priority = request.Priority.Value;
            }

            bool hasIncomingRecipe = TryExtractWorkflowRecipeJson(request.WorkflowRecipe, out string? incomingRecipeJson);
            CompiledTaskWorkflowRecipe? compiledUpdatedRecipe = null;
            bool shouldDeleteRecipe = false;

            if (hasIncomingRecipe || request.ClearWorkflowRecipe)
            {
                bool isPreExecutionForRecipe = task.Status is Enum_TaskStatus.Draft or Enum_TaskStatus.Blocked or Enum_TaskStatus.Queued;
                if (!isPreExecutionForRecipe || !string.IsNullOrWhiteSpace(task.WorkflowRunId))
                {
                    throw new InvalidOperationException($"工单 #{taskId} 已启动执行或绑定 WorkflowRun，禁止修改 WorkflowRecipe。");
                }
            }

            if (hasIncomingRecipe)
            {
                TaskWorkflowRecipeCompiler compiler = _workflowRecipeCompiler
                    ?? throw new InvalidOperationException("工作流配方编译器未配置，无法编译 WorkflowRecipe。");
                compiledUpdatedRecipe = compiler(incomingRecipeJson!, task);
                task.ExecutionMode = Enum_ExecutionMode.Workflow;
                task.HasWorkflowRecipe = true;
                task.CompiledRecipeSha256 = compiledUpdatedRecipe.CompiledSha256;
                task.WorkflowId = !string.IsNullOrWhiteSpace(request.WorkflowId)
                    ? request.WorkflowId.Trim()
                    : compiledUpdatedRecipe.ResolvedWorkflowId
                        ?? $"recipe:{compiledUpdatedRecipe.CompiledSha256[..Math.Min(12, compiledUpdatedRecipe.CompiledSha256.Length)]}";
            }
            else if (request.ExecutionMode.HasValue || request.ClearWorkflowId || request.WorkflowId is not null || request.ClearWorkflowRecipe)
            {
                if (request.ClearWorkflowRecipe && task.HasWorkflowRecipe)
                {
                    task.HasWorkflowRecipe = false;
                    task.CompiledRecipeSha256 = null;
                    shouldDeleteRecipe = true;
                }

                if (request.ExecutionMode.HasValue || request.ClearWorkflowId || request.WorkflowId is not null)
                {
                    (Enum_ExecutionMode nextExecutionMode, string? nextWorkflowId) =
                        ResolveUpdatedExecutionModeAndWorkflowId(task, request.ExecutionMode, request.WorkflowId, request.ClearWorkflowId);
                    task.ExecutionMode = nextExecutionMode;
                    task.WorkflowId = nextWorkflowId;

                    if (nextExecutionMode != Enum_ExecutionMode.Workflow || request.WorkflowId is not null)
                    {
                        if (task.HasWorkflowRecipe)
                        {
                            task.HasWorkflowRecipe = false;
                            task.CompiledRecipeSha256 = null;
                            shouldDeleteRecipe = true;
                        }
                    }
                }
            }

            if (request.ClearWorkflowInputs || request.WorkflowInputs is not null || task.ExecutionMode != Enum_ExecutionMode.Workflow)
            {
                task.WorkflowInputs = ResolveUpdatedWorkflowInputs(task, task.ExecutionMode, request.WorkflowInputs, request.ClearWorkflowInputs);
            }

            if (request.ClearBaseBranchOverride || request.BaseBranchOverride is not null)
            {
                string? nextBaseBranch = request.ClearBaseBranchOverride
                    ? null
                    : VcsBranchRefValidator.NormalizeOptionalBranchName(request.BaseBranchOverride, nameof(request.BaseBranchOverride));
                bool baseBranchChanged = !string.Equals(nextBaseBranch, task.BaseBranchOverride, StringComparison.Ordinal);
                if (baseBranchChanged && (!string.IsNullOrWhiteSpace(task.WorktreePath) || !string.IsNullOrWhiteSpace(task.BranchName)))
                {
                    throw new InvalidOperationException($"工单 #{taskId} 已创建隔离工作区或分支，禁止修改 BaseBranchOverride。");
                }
                task.BaseBranchOverride = nextBaseBranch;
            }

            if (request.AutoMerge.HasValue)
            {
                task.AutoMerge = request.AutoMerge.Value;
            }

            if (request.RequireWalkthrough.HasValue)
            {
                task.RequireWalkthrough = request.RequireWalkthrough.Value;
            }

            if (request.ClearWalkthroughDocPath)
            {
                task.WalkthroughDocPath = null;
            }
            else if (request.WalkthroughDocPath is not null)
            {
                string trimmedWt = request.WalkthroughDocPath.Trim();
                if (string.IsNullOrEmpty(trimmedWt))
                {
                    task.WalkthroughDocPath = null;
                }
                else
                {
                    string normalizedWt = _storageService.TryNormalizeTaskStoragePath(taskId, trimmedWt)
                        ?? throw new ArgumentException($"Walkthrough 路径必须位于工单 #{taskId} 专属存储空间内：{trimmedWt}");
                    task.WalkthroughDocPath = normalizedWt;
                }
            }

            if (request.PlanDocPath is not null)
            {
                string trimmedPlan = request.PlanDocPath.Trim();
                if (string.IsNullOrEmpty(trimmedPlan))
                {
                    task.PlanDocPath = null;
                }
                else
                {
                    task.PlanDocPath = _storageService.TryNormalizeTaskStoragePath(taskId, trimmedPlan) ?? trimmedPlan;
                }
            }

            TaskModelSourceHelper.TryApplyModelUpdate(
                task,
                _config,
                request.UseDefaultModel,
                request.AdapterName,
                request.Model);

            if (!string.IsNullOrWhiteSpace(request.VerifyPreset))
            {
                task.VerifyPreset = request.VerifyPreset.Trim();
            }

            if (request.ClearReviewTimeoutSeconds)
            {
                task.ReviewTimeoutSeconds = null;
            }
            else if (request.ReviewTimeoutSeconds.HasValue)
            {
                task.ReviewTimeoutSeconds = ReviewTimeoutPolicy.NormalizeOptionalReviewTimeoutSeconds(
                    request.ReviewTimeoutSeconds,
                    nameof(request.ReviewTimeoutSeconds));
            }

            long? previousParentId = task.ParentTaskId;
            if (request.ClearParentTaskId)
            {
                task.ParentTaskId = null;
            }
            else if (request.ParentTaskId.HasValue)
            {
                ParentHierarchyValidator.ValidateParentAssignment(
                    taskById,
                    taskId,
                    request.ParentTaskId.Value,
                    _config.MaxSubtaskDepth,
                    _config.MaxSubtasksPerParent);
                task.ParentTaskId = request.ParentTaskId.Value;
            }

            if (request.TagIds is not null)
            {
                List<long> distinctTags = request.TagIds.Distinct().ToList();
                _tagService?.EnsureTagsExist(distinctTags);
                task.TagIds = distinctTags;
            }

            if (request.ContextRefs is not null)
            {
                task.ContextRefs = NormalizeStringList(request.ContextRefs);
            }

            if (request.ExcludedScopes is not null)
            {
                List<string> nextExcluded = TaskGovernanceService.ValidateAndNormalizeScopePatterns(request.ExcludedScopes, _config.RepositoryRoot, task.WorktreePath);
                bool preExecution = task.Status is Enum_TaskStatus.Draft or Enum_TaskStatus.Blocked or Enum_TaskStatus.Queued;
                if (!preExecution)
                {
                    HashSet<string> nextSet = new(nextExcluded, StringComparer.OrdinalIgnoreCase);
                    List<string> removedExcluded = task.ExcludedScopes
                        .Where(oldItem =>
                        {
                            if (nextSet.Contains(oldItem))
                            {
                                return false;
                            }
                            string normalizedOld = TryNormalizeExistingScopeForCompare(oldItem, task.WorktreePath);
                            return !nextSet.Contains(normalizedOld);
                        })
                        .ToList();
                    if (removedExcluded.Count > 0)
                    {
                        throw new InvalidOperationException(
                            $"工单 #{taskId} 已进入规划/执行阶段，不能直接移除排除黑名单（ExcludedScopes）：{string.Join("、", removedExcluded)}。");
                    }
                }
                task.ExcludedScopes = nextExcluded;
            }

            List<string>? normalizedUpdatedAllowedScopes = null;
            if (request.AllowedScopes is not null)
            {
                bool preExecution = task.Status is Enum_TaskStatus.Draft or Enum_TaskStatus.Blocked or Enum_TaskStatus.Queued;
                if (!preExecution)
                {
                    throw new InvalidOperationException(
                        $"工单 #{taskId} 已进入规划/执行阶段（{task.Status}），不能直接通过 `agentboard task update` 放宽 AllowedScopes；请执行 `agentboard scope expand {taskId} --paths \"...\" --reason \"...\"` 申请扩范围。");
                }

                normalizedUpdatedAllowedScopes = TaskGovernanceService.ValidateAndNormalizeScopePatterns(request.AllowedScopes, _config.RepositoryRoot, task.WorktreePath);
                task.AllowedScopes = normalizedUpdatedAllowedScopes;
            }

            Enum_TaskStatus previousStatus = task.Status;
            Enum_WaitKind previousWaitKind = task.WaitKind;
            DateTimeOffset now = DateTimeOffset.UtcNow;
            if (request.DependencyIds is not null)
            {
                if (!TaskStateMachine.CanEditDependencies(task))
                {
                    throw new InvalidOperationException($"工单 #{taskId} 正在执行中（{task.Status}），当前不允许修改前置依赖。");
                }

                List<long> distinctDeps = request.DependencyIds.Distinct().ToList();
                EnsureDependenciesExist(distinctDeps, taskById);
                DependencyGraphValidator.EnsureNoCycle(
                    allTasks,
                    taskId,
                    distinctDeps,
                    candidateParentTaskId: task.ParentTaskId,
                    hasParentOverride: true,
                    targetIsArchived: task.IsArchived);
                task.DependencyIds = distinctDeps;

                if (task.Status is Enum_TaskStatus.Blocked or Enum_TaskStatus.Queued || IsManualHumanActionWaiting(task))
                {
                    ApplyPublishedStatusUnderLock(task, AreTaskPrerequisitesSatisfied(task, allTasks, taskById), now);
                }
            }
            else
            {
                if (task.ParentTaskId != previousParentId && task.ParentTaskId.HasValue)
                {
                    DependencyGraphValidator.EnsureNoCycle(
                        allTasks,
                        taskId,
                        task.DependencyIds,
                        candidateParentTaskId: task.ParentTaskId,
                        hasParentOverride: true,
                        targetIsArchived: task.IsArchived);
                }

                if (task.ExecutionMode == Enum_ExecutionMode.Manual && task.Status == Enum_TaskStatus.Queued)
                {
                    ApplyPublishedStatusUnderLock(task, AreTaskPrerequisitesSatisfied(task, allTasks, taskById), now);
                }
            }

            if (_config.WorkflowPolicies is { Count: > 0 } && _taskPolicyValidator is not null)
            {
                bool isActiveOrFrozen = !string.IsNullOrWhiteSpace(existingTaskSnapshot.WorkflowRunId)
                    || existingTaskSnapshot.Status is not (Enum_TaskStatus.Draft or Enum_TaskStatus.Blocked or Enum_TaskStatus.Queued);
                bool tagsOrScopesUpdated = request.TagIds is not null || request.AllowedScopes is not null;
                _taskPolicyValidator(new TaskPolicyValidationContext(
                    CandidateTask: task,
                    ExistingTask: existingTaskSnapshot,
                    IncomingCompiledRecipe: compiledUpdatedRecipe,
                    ResolvedTagNames: ResolveTagNames(task.TagIds),
                    IsCreate: false,
                    IsScopeOrTagExpansionOnActiveTask: isActiveOrFrozen && tagsOrScopesUpdated));
            }

            task.UpdatedAtUtc = now;
            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                if (compiledUpdatedRecipe is not null)
                {
                    _repository.UpsertTaskWorkflowRecipe(new TaskWorkflowRecipeRecord(
                        task.Id,
                        compiledUpdatedRecipe.RecipeJson,
                        compiledUpdatedRecipe.CompiledGraphJson,
                        compiledUpdatedRecipe.CompiledSha256,
                        now));
                }
                else if (shouldDeleteRecipe)
                {
                    _repository.DeleteTaskWorkflowRecipe(task.Id);
                }
                if (normalizedUpdatedAllowedScopes is not null && normalizedUpdatedAllowedScopes.Count > 0)
                {
                    _governanceService?.RecordCreatorInitialScopeUnderTransaction(task, normalizedUpdatedAllowedScopes, "更新预执行工单修改范围");
                }
                if (request.DependencyIds is not null)
                {
                    _repository.ReplaceDependencies(task.Id, task.DependencyIds);
                }
                if (request.TagIds is not null)
                {
                    _repository.ReplaceTaskTags(task.Id, task.TagIds);
                }
                if (task.Status != previousStatus || task.WaitKind != previousWaitKind)
                {
                    string reason = IsManualHumanActionWaiting(task)
                        ? "进入待人工处理状态"
                        : "依赖或模式变更导致状态变化";
                    _repository.RecordStageTransition(task.Id, task.Status, now, reason);
                }
                _repository.AppendEvent(task.Id, Enum_EventKind.SystemNotice, "工单信息已更新。");

                if (previousParentId != task.ParentTaskId)
                {
                    List<long> affectedParentIds = [];
                    if (previousParentId.HasValue)
                    {
                        affectedParentIds.Add(previousParentId.Value);
                    }
                    if (task.ParentTaskId.HasValue)
                    {
                        affectedParentIds.Add(task.ParentTaskId.Value);
                    }
                    if (affectedParentIds.Count > 0)
                    {
                        ReconcileParentPrerequisiteStatesUnderLock(
                            affectedParentIds,
                            allTasks,
                            taskById,
                            now,
                            triggerChildTaskId: task.Id,
                            triggerAction: task.ParentTaskId.HasValue ? "挂载/迁移" : "解除父子关系");
                    }
                }
            });

            updated = task;
            readyManualTasks = DrainPendingHumanActionNotificationsUnderLock();
            }
            catch
            {
                _pendingHumanActionNotifications.Clear();
                throw;
            }
        }

        ApplyTaskAttachmentUpdates(taskId, request);

        if (!string.IsNullOrWhiteSpace(request.SharedContextContent))
        {
            _storageService.WriteTextDocument(
                taskId,
                BoardCoreConsts.DEFAULT_SHARED_CONTEXT_FILE_NAME,
                request.SharedContextContent,
                caption: "共享调研上下文底稿",
                bumpTaskRevision: false);
        }

        DispatchHumanActionReadyNotifications(readyManualTasks);
        PublishTaskActivity(
            updated,
            BoardActivityActorKinds.HUMAN,
            "task_updated",
            BoardActivityTargetTypes.TASK,
            $"task-{updated.Id}",
            $"工单 #{updated.Id} 已更新（r{updated.Revision}）",
            $"task_updated:{updated.Id}");
        return updated;
    }

    /// <summary>
    /// 批量修改多个工单：仅修改请求中明确指定的字段，未改动的字段在各个工单内严格维持原样。
    /// </summary>
    public BatchUpdateTasksResult BatchUpdateTasks(BatchUpdateTasksRequest request)
    {
        if (request is null)
        {
            throw new ArgumentNullException(nameof(request));
        }

        List<long> distinctIds = (request.TaskIds ?? [])
            .Where(id => id > 0)
            .Distinct()
            .ToList();
        if (distinctIds.Count == 0)
        {
            throw new ArgumentException("请至少选择一个要修改的工单。", nameof(request));
        }

        bool hasFieldChange = request.Priority.HasValue
            || request.ExecutionMode.HasValue
            || request.ClearWorkflowId
            || request.WorkflowId is not null
            || request.ClearWorkflowInputs
            || request.WorkflowInputs is not null
            || request.AutoMerge.HasValue
            || request.RequireWalkthrough.HasValue
            || request.UseDefaultModel
            || !string.IsNullOrWhiteSpace(request.AdapterName)
            || !string.IsNullOrWhiteSpace(request.Model)
            || !string.IsNullOrWhiteSpace(request.VerifyPreset)
            || request.ClearReviewTimeoutSeconds
            || request.ReviewTimeoutSeconds.HasValue
            || request.ClearBaseBranchOverride
            || request.BaseBranchOverride is not null
            || request.ParentTaskId.HasValue
            || request.ClearParentTaskId
            || request.TagIds is not null
            || request.AddTagIds is { Count: > 0 }
            || request.RemoveTagIds is { Count: > 0 }
            || request.DependencyIds is not null
            || request.AddDependencyIds is { Count: > 0 }
            || request.RemoveDependencyIds is { Count: > 0 }
            || request.AllowedScopes is not null
            || request.ExcludedScopes is not null
            || request.PublishDrafts == true;

        if (!hasFieldChange)
        {
            throw new ArgumentException("未指定任何要修改的字段。", nameof(request));
        }

        if (request.Priority.HasValue)
        {
            ValidateTitleAndPriority("valid", request.Priority.Value);
        }

        if (!request.ClearReviewTimeoutSeconds && request.ReviewTimeoutSeconds.HasValue)
        {
            _ = ReviewTimeoutPolicy.NormalizeOptionalReviewTimeoutSeconds(
                request.ReviewTimeoutSeconds,
                nameof(request.ReviewTimeoutSeconds));
        }

        List<long>? distinctReplaceTags = request.TagIds?.Distinct().ToList();
        List<long>? distinctAddTags = request.AddTagIds?.Distinct().ToList();
        List<long>? distinctRemoveTags = request.RemoveTagIds?.Distinct().ToList();
        if (_tagService is not null)
        {
            if (distinctReplaceTags is { Count: > 0 })
            {
                _tagService.EnsureTagsExist(distinctReplaceTags);
            }
            if (distinctAddTags is { Count: > 0 })
            {
                _tagService.EnsureTagsExist(distinctAddTags);
            }
        }

        string? singleBatchWorktree = distinctIds.Count == 1
            ? _repository.GetTask(distinctIds[0])?.WorktreePath
            : null;
        List<string>? normalizedAllowedScopes = request.AllowedScopes is not null
            ? TaskGovernanceService.ValidateAndNormalizeScopePatterns(request.AllowedScopes, _config.RepositoryRoot, singleBatchWorktree)
            : null;
        List<string>? normalizedExcludedScopes = request.ExcludedScopes is not null
            ? TaskGovernanceService.ValidateAndNormalizeScopePatterns(request.ExcludedScopes, _config.RepositoryRoot, singleBatchWorktree)
            : null;

        List<TaskItem> updatedTasks = [];
        List<BatchUpdateTaskFailure> failures = [];
        List<TaskItem> readyManualTasks;

        lock (_mutationLock)
        {
            _pendingHumanActionNotifications.Clear();
            try
            {
            List<TaskItem> allTasks = _repository.GetAllTasks().ToList();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
            DateTimeOffset now = DateTimeOffset.UtcNow;

            List<(TaskItem Task, bool TagsChanged, bool DepsChanged, Enum_TaskStatus PreviousStatus, bool AllowedScopesChanged)> pendingCommits = [];
            List<(long ParentId, long ChildId, string Action)> affectedParentReconciles = [];

            foreach (long taskId in distinctIds)
            {
                if (!taskById.TryGetValue(taskId, out TaskItem? task))
                {
                    failures.Add(new BatchUpdateTaskFailure { TaskId = taskId, Error = $"找不到工单 #{taskId}。" });
                    continue;
                }

                if (TaskStateMachine.IsTerminal(task.Status))
                {
                    failures.Add(new BatchUpdateTaskFailure { TaskId = taskId, Error = $"工单 #{taskId} 已处于终态 {task.Status}，已跳过。" });
                    continue;
                }

                try
                {
                    Enum_TaskStatus previousStatus = task.Status;
                    bool preExecution = task.Status is Enum_TaskStatus.Draft or Enum_TaskStatus.Blocked or Enum_TaskStatus.Queued;

                    bool modeOrWorkflowRequested = request.ExecutionMode.HasValue || request.ClearWorkflowId || request.WorkflowId is not null;
                    Enum_ExecutionMode nextExecutionMode = task.ExecutionMode;
                    string? nextWorkflowId = task.WorkflowId;
                    if (modeOrWorkflowRequested)
                    {
                        (nextExecutionMode, nextWorkflowId) = ResolveUpdatedExecutionModeAndWorkflowId(
                            task,
                            request.ExecutionMode,
                            request.WorkflowId,
                            request.ClearWorkflowId);
                    }

                    bool workflowInputsTouched = request.ClearWorkflowInputs
                        || request.WorkflowInputs is not null
                        || nextExecutionMode != Enum_ExecutionMode.Workflow;
                    Dictionary<string, string>? nextWorkflowInputs = workflowInputsTouched
                        ? ResolveUpdatedWorkflowInputs(task, nextExecutionMode, request.WorkflowInputs, request.ClearWorkflowInputs)
                        : task.WorkflowInputs;

                    // 先校验所有可能失败的约束，确保单个工单要么全部成功要么完全回滚
                    long? previousParentId = task.ParentTaskId;
                    long? nextParentId = task.ParentTaskId;
                    bool parentChanged = false;
                    if (request.ClearParentTaskId)
                    {
                        nextParentId = null;
                        parentChanged = true;
                    }
                    else if (request.ParentTaskId.HasValue)
                    {
                        ParentHierarchyValidator.ValidateParentAssignment(
                            taskById,
                            taskId,
                            request.ParentTaskId.Value,
                            _config.MaxSubtaskDepth,
                            _config.MaxSubtasksPerParent);
                        nextParentId = request.ParentTaskId.Value;
                        parentChanged = true;
                    }

                    List<string>? nextExcluded = null;
                    if (normalizedExcludedScopes is not null)
                    {
                        if (!preExecution)
                        {
                            HashSet<string> nextSet = new(normalizedExcludedScopes, StringComparer.OrdinalIgnoreCase);
                            List<string> removedExcluded = task.ExcludedScopes
                                .Where(oldItem =>
                                {
                                    if (nextSet.Contains(oldItem))
                                    {
                                        return false;
                                    }
                                    string normalizedOld = TryNormalizeExistingScopeForCompare(oldItem, task.WorktreePath);
                                    return !nextSet.Contains(normalizedOld);
                                })
                                .ToList();
                            if (removedExcluded.Count > 0)
                            {
                                throw new InvalidOperationException(
                                    $"工单 #{taskId} 已进入规划/执行阶段，不能直接移除排除黑名单：{string.Join("、", removedExcluded)}。");
                            }
                        }
                        nextExcluded = [.. normalizedExcludedScopes];
                    }

                    if (normalizedAllowedScopes is not null && !preExecution)
                    {
                        throw new InvalidOperationException(
                            $"工单 #{taskId} 已进入规划/执行阶段（{task.Status}），不能直接修改 AllowedScopes。");
                    }

                    List<long>? nextDeps = null;
                    bool depsTouched = request.DependencyIds is not null
                        || request.AddDependencyIds is { Count: > 0 }
                        || request.RemoveDependencyIds is { Count: > 0 };
                    if (depsTouched)
                    {
                        if (!TaskStateMachine.CanEditDependencies(task))
                        {
                            throw new InvalidOperationException($"工单 #{taskId} 正在执行中（{task.Status}），当前不允许修改前置依赖。");
                        }

                        List<long> computedDeps = request.DependencyIds is not null
                            ? request.DependencyIds.Distinct().ToList()
                            : [.. task.DependencyIds];
                        if (request.AddDependencyIds is { Count: > 0 })
                        {
                            foreach (long depId in request.AddDependencyIds)
                            {
                                if (depId != taskId && !computedDeps.Contains(depId))
                                {
                                    computedDeps.Add(depId);
                                }
                            }
                        }
                        if (request.RemoveDependencyIds is { Count: > 0 })
                        {
                            HashSet<long> removeSet = [.. request.RemoveDependencyIds];
                            computedDeps.RemoveAll(removeSet.Contains);
                        }

                        EnsureDependenciesExist(computedDeps, taskById);
                        DependencyGraphValidator.EnsureNoCycle(
                            allTasks,
                            taskId,
                            computedDeps,
                            candidateParentTaskId: nextParentId,
                            hasParentOverride: true,
                            targetIsArchived: task.IsArchived);
                        nextDeps = computedDeps;
                    }
                    else if (parentChanged && nextParentId != previousParentId && nextParentId.HasValue)
                    {
                        DependencyGraphValidator.EnsureNoCycle(
                            allTasks,
                            taskId,
                            task.DependencyIds,
                            candidateParentTaskId: nextParentId,
                            hasParentOverride: true,
                            targetIsArchived: task.IsArchived);
                    }

                    // 所有校验通过后再落写到内存对象，未改动字段严格维持原样
                    if (request.Priority.HasValue)
                    {
                        task.Priority = request.Priority.Value;
                    }
                    if (modeOrWorkflowRequested)
                    {
                        task.ExecutionMode = nextExecutionMode;
                        task.WorkflowId = nextWorkflowId;
                    }
                    if (workflowInputsTouched)
                    {
                        task.WorkflowInputs = nextWorkflowInputs;
                    }
                    if (request.ClearBaseBranchOverride || request.BaseBranchOverride is not null)
                    {
                        string? nextBaseBranch = request.ClearBaseBranchOverride
                            ? null
                            : VcsBranchRefValidator.NormalizeOptionalBranchName(request.BaseBranchOverride, nameof(request.BaseBranchOverride));
                        bool baseBranchChanged = !string.Equals(nextBaseBranch, task.BaseBranchOverride, StringComparison.Ordinal);
                        if (baseBranchChanged && (!string.IsNullOrWhiteSpace(task.WorktreePath) || !string.IsNullOrWhiteSpace(task.BranchName)))
                        {
                            throw new InvalidOperationException($"工单 #{taskId} 已创建隔离工作区或分支，禁止修改 BaseBranchOverride。");
                        }
                        task.BaseBranchOverride = nextBaseBranch;
                    }
                    if (request.AutoMerge.HasValue)
                    {
                        task.AutoMerge = request.AutoMerge.Value;
                    }
                    if (request.RequireWalkthrough.HasValue)
                    {
                        task.RequireWalkthrough = request.RequireWalkthrough.Value;
                    }

                    TaskModelSourceHelper.TryApplyModelUpdate(
                        task,
                        _config,
                        request.UseDefaultModel,
                        request.AdapterName,
                        request.Model);

                    if (!string.IsNullOrWhiteSpace(request.VerifyPreset))
                    {
                        task.VerifyPreset = request.VerifyPreset.Trim();
                    }
                    if (request.ClearReviewTimeoutSeconds)
                    {
                        task.ReviewTimeoutSeconds = null;
                    }
                    else if (request.ReviewTimeoutSeconds.HasValue)
                    {
                        task.ReviewTimeoutSeconds = ReviewTimeoutPolicy.NormalizeOptionalReviewTimeoutSeconds(
                            request.ReviewTimeoutSeconds,
                            nameof(request.ReviewTimeoutSeconds));
                    }

                    if (parentChanged)
                    {
                        task.ParentTaskId = nextParentId;
                    }

                    bool tagsChanged = false;
                    if (distinctReplaceTags is not null)
                    {
                        task.TagIds = [.. distinctReplaceTags];
                        tagsChanged = true;
                    }
                    else if (distinctAddTags is { Count: > 0 } || distinctRemoveTags is { Count: > 0 })
                    {
                        List<long> nextTags = [.. task.TagIds];
                        if (distinctAddTags is { Count: > 0 })
                        {
                            foreach (long tid in distinctAddTags)
                            {
                                if (!nextTags.Contains(tid))
                                {
                                    nextTags.Add(tid);
                                }
                            }
                        }
                        if (distinctRemoveTags is { Count: > 0 })
                        {
                            HashSet<long> removeSet = [.. distinctRemoveTags];
                            nextTags.RemoveAll(removeSet.Contains);
                        }
                        task.TagIds = nextTags;
                        tagsChanged = true;
                    }

                    if (nextExcluded is not null)
                    {
                        task.ExcludedScopes = nextExcluded;
                    }

                    bool allowedScopesChanged = false;
                    if (normalizedAllowedScopes is not null)
                    {
                        task.AllowedScopes = [.. normalizedAllowedScopes];
                        allowedScopesChanged = true;
                    }

                    if (nextDeps is not null)
                    {
                        task.DependencyIds = nextDeps;
                        if (task.Status is Enum_TaskStatus.Blocked or Enum_TaskStatus.Queued || IsManualHumanActionWaiting(task))
                        {
                            ApplyPublishedStatusUnderLock(task, AreTaskPrerequisitesSatisfied(task, allTasks, taskById), now);
                        }
                    }

                    if (request.PublishDrafts == true && TaskStateMachine.CanPublish(task.Status))
                    {
                        ApplyPublishedStatusUnderLock(task, AreTaskPrerequisitesSatisfied(task, allTasks, taskById), now);
                    }
                    else if (task.ExecutionMode == Enum_ExecutionMode.Manual && task.Status == Enum_TaskStatus.Queued)
                    {
                        ApplyPublishedStatusUnderLock(task, AreTaskPrerequisitesSatisfied(task, allTasks, taskById), now);
                    }

                    if (_config.WorkflowPolicies is { Count: > 0 } && _taskPolicyValidator is not null)
                    {
                        bool isActiveOrFrozen = !string.IsNullOrWhiteSpace(task.WorkflowRunId) || !preExecution;
                        _taskPolicyValidator(new TaskPolicyValidationContext(
                            CandidateTask: task,
                            ExistingTask: null,
                            IncomingCompiledRecipe: null,
                            ResolvedTagNames: ResolveTagNames(task.TagIds),
                            IsCreate: false,
                            IsScopeOrTagExpansionOnActiveTask: isActiveOrFrozen && (tagsChanged || allowedScopesChanged)));
                    }

                    task.UpdatedAtUtc = now;
                    pendingCommits.Add((task, tagsChanged, nextDeps is not null, previousStatus, allowedScopesChanged));
                    if (parentChanged && previousParentId != nextParentId)
                    {
                        if (previousParentId.HasValue)
                        {
                            affectedParentReconciles.Add((previousParentId.Value, task.Id, "批量移出"));
                        }
                        if (nextParentId.HasValue)
                        {
                            affectedParentReconciles.Add((nextParentId.Value, task.Id, "批量挂载"));
                        }
                    }
                }
                catch (Exception ex) when (ex is ArgumentException or InvalidOperationException or KeyNotFoundException)
                {
                    failures.Add(new BatchUpdateTaskFailure { TaskId = taskId, Error = ex.Message });
                }
            }

            if (pendingCommits.Count > 0)
            {
                _repository.ExecuteInTransaction(() =>
                {
                    foreach ((TaskItem task, bool tagsChanged, bool depsChanged, Enum_TaskStatus previousStatus, bool allowedScopesChanged) in pendingCommits)
                    {
                        _repository.UpdateTask(task);
                        if (allowedScopesChanged && task.AllowedScopes.Count > 0)
                        {
                            _governanceService?.RecordCreatorInitialScopeUnderTransaction(task, task.AllowedScopes, "批量更新预执行工单修改范围");
                        }
                        if (depsChanged)
                        {
                            _repository.ReplaceDependencies(task.Id, task.DependencyIds);
                        }
                        if (tagsChanged)
                        {
                            _repository.ReplaceTaskTags(task.Id, task.TagIds);
                        }
                        if (task.Status != previousStatus)
                        {
                            string reason = previousStatus == Enum_TaskStatus.Draft ? "批量发布工单" : "批量编辑依赖导致状态变化";
                            _repository.RecordStageTransition(task.Id, task.Status, now, reason);
                            if (previousStatus == Enum_TaskStatus.Draft)
                            {
                                _repository.AppendEvent(task.Id, Enum_EventKind.Published, $"工单已批量发布，进入状态：{task.Status}");
                            }
                        }
                        _repository.AppendEvent(task.Id, Enum_EventKind.SystemNotice, "工单信息已通过批量操作更新。");
                        updatedTasks.Add(task);
                    }

                    if (affectedParentReconciles.Count > 0)
                    {
                        ReconcileParentPrerequisiteStatesUnderLock(
                            affectedParentReconciles,
                            allTasks,
                            taskById,
                            now);
                    }
                });
            }
            readyManualTasks = DrainPendingHumanActionNotificationsUnderLock();
            }
            catch
            {
                _pendingHumanActionNotifications.Clear();
                throw;
            }
        }

        DispatchHumanActionReadyNotifications(readyManualTasks);

        if (updatedTasks.Count > 0)
        {
            _notifier.NotifyChanged($"tasks_batch_updated:{updatedTasks.Count}");
        }

        string msg = failures.Count == 0
            ? $"已批量更新 {updatedTasks.Count} 条工单。"
            : $"已批量更新 {updatedTasks.Count} 条工单，{failures.Count} 条已跳过。";

        return new BatchUpdateTasksResult
        {
            RequestedCount = distinctIds.Count,
            UpdatedCount = updatedTasks.Count,
            SkippedCount = failures.Count,
            UpdatedTaskIds = updatedTasks.Select(t => t.Id).ToList(),
            UpdatedTasks = updatedTasks,
            FailedTasks = failures,
            Message = msg
        };
    }

    /// <summary>
    /// 当用户级或仓库级默认模型配置发生变更时，自动同步本仓库内所有未开始（Draft/Blocked/Queued 且未归档）
    /// 且原本使用默认项或模型档位的工单。
    /// </summary>
    public int SyncUnstartedTaskModelsForDefaultChange(
        EffectiveModelDefaultsSnapshot oldDefaults,
        EffectiveModelDefaultsSnapshot newDefaults)
    {
        if (oldDefaults is null || newDefaults is null)
        {
            return 0;
        }

        bool defaultChanged =
            !string.Equals(oldDefaults.DefaultAdapter, newDefaults.DefaultAdapter, StringComparison.OrdinalIgnoreCase) ||
            !string.Equals(oldDefaults.DefaultModel, newDefaults.DefaultModel, StringComparison.OrdinalIgnoreCase);

        HashSet<string> changedTiers = TaskModelSourceHelper.ComputeChangedTiers(oldDefaults, newDefaults);

        int updatedCount = 0;
        lock (_mutationLock)
        {
            IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
            DateTimeOffset now = DateTimeOffset.UtcNow;
            List<(TaskItem Task, string OldAdapter, string OldModel, string Reason)> toUpdate = [];

            foreach (TaskItem task in allTasks)
            {
                if (task.IsArchived ||
                    !string.IsNullOrWhiteSpace(task.WorkflowRunId) ||
                    task.Status is not (Enum_TaskStatus.Draft or Enum_TaskStatus.Blocked or Enum_TaskStatus.Queued))
                {
                    continue;
                }

                string oldAdapter = task.AdapterName;
                string oldModel = task.Model;
                if (!TaskModelSourceHelper.TryResolveDefaultSyncTarget(
                        task,
                        oldDefaults,
                        newDefaults,
                        defaultChanged,
                        changedTiers,
                        out string targetAdapter,
                        out string targetModel,
                        out string? nextSource,
                        out string reason))
                {
                    continue;
                }

                task.AdapterName = targetAdapter;
                task.Model = targetModel;
                task.ModelSource = nextSource;
                task.UpdatedAtUtc = now;
                toUpdate.Add((task, oldAdapter, oldModel, reason));
            }

            if (toUpdate.Count > 0)
            {
                _repository.ExecuteInTransaction(() =>
                {
                    foreach ((TaskItem task, string oldAdapter, string oldModel, string reason) in toUpdate)
                    {
                        _repository.UpdateTask(task);
                        _repository.AppendEvent(
                            task.Id,
                            Enum_EventKind.SystemNotice,
                            $"{reason}，未开始工单自动同步环境/模型：{oldAdapter}/{oldModel} → {task.AdapterName}/{task.Model}");
                    }
                });
                updatedCount = toUpdate.Count;
            }
        }

        if (updatedCount > 0)
        {
            _notifier.NotifyChanged($"tasks_model_synced:{updatedCount}");
        }

        return updatedCount;
    }

    private void ApplyTaskAttachmentUpdates(long taskId, UpdateTaskRequest request)
    {
        bool hasSync = request.AttachmentIds is not null;
        bool hasAddPaths = request.AddAttachmentPaths is { Count: > 0 };
        bool hasRemoveIds = request.RemoveAttachmentIds is { Count: > 0 };
        if (!hasSync && !hasAddPaths && !hasRemoveIds)
        {
            return;
        }

        if (_attachmentService is null)
        {
            throw new InvalidOperationException("附件服务未启用，无法更新工单附件。");
        }

        if (hasSync)
        {
            _attachmentService.SyncTaskAttachments(taskId, request.AttachmentIds!);
        }

        if (hasRemoveIds)
        {
            foreach (string removeId in request.RemoveAttachmentIds!)
            {
                if (string.IsNullOrWhiteSpace(removeId))
                {
                    continue;
                }
                TaskAttachment? existing = _attachmentService.GetAttachment(removeId);
                if (existing is not null && existing.TaskId == taskId && existing.OwnerKind == Enum_AttachmentOwnerKind.Task)
                {
                    _attachmentService.DeleteAttachment(existing.Id);
                }
            }
        }

        if (hasAddPaths)
        {
            _attachmentService.AttachToTask(taskId, attachmentIds: null, request.AddAttachmentPaths);
        }
    }

    public IReadOnlyList<TaskItem> CancelTask(long taskId, Enum_CancelCascadePolicy cascadePolicy, string? reason = null)
    {
        List<TaskItem> cancelledTasks = [];
        List<TaskItem> readyManualTasks;
        lock (_mutationLock)
        {
            _pendingHumanActionNotifications.Clear();
            try
            {
            IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
            TaskItem root = RequireTask(taskById, taskId);

            if (!TaskStateMachine.CanCancel(root.Status))
            {
                throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {root.Status}，不能撤销。");
            }

            string? trimmedReason = string.IsNullOrWhiteSpace(reason) ? null : reason.Trim();
            string cancelReason = trimmedReason ?? "用户主动撤销任务。";
            DateTimeOffset now = DateTimeOffset.UtcNow;

            Dictionary<long, List<TaskItem>> childrenByParent = [];
            Dictionary<long, List<TaskItem>> dependentsByDep = [];
            foreach (TaskItem item in allTasks)
            {
                if (item.ParentTaskId.HasValue)
                {
                    if (!childrenByParent.TryGetValue(item.ParentTaskId.Value, out List<TaskItem>? children))
                    {
                        children = [];
                        childrenByParent[item.ParentTaskId.Value] = children;
                    }
                    children.Add(item);
                }

                foreach (long depId in item.DependencyIds)
                {
                    if (!dependentsByDep.TryGetValue(depId, out List<TaskItem>? dependents))
                    {
                        dependents = [];
                        dependentsByDep[depId] = dependents;
                    }
                    dependents.Add(item);
                }
            }

            // 收集全部待撤销工单（严格遵循同一撤销规则）：
            // 1) 目标工单本身；
            // 2) 任意被撤销父单下的全部递归子单（即使某中间层已终结，仍继续遍历其下未终结后代）；
            // 3) 当 cascadePolicy == CancelDependents 时，任意被撤销工单的下游依赖工单（及其子树）一并连带撤销。
            List<(TaskItem Task, string StageNote, string ErrorReason)> cancelPlan = [];
            HashSet<long> plannedCancelIds = [root.Id];
            HashSet<long> traversedSubtreeIds = [root.Id];
            Queue<long> cancelQueue = new();
            cancelQueue.Enqueue(root.Id);
            cancelPlan.Add((root, "撤销工单", cancelReason));

            void EnqueueSubtree(long cancelledAncestorId)
            {
                Queue<long> subQueue = new();
                subQueue.Enqueue(cancelledAncestorId);
                while (subQueue.Count > 0)
                {
                    long currentParentId = subQueue.Dequeue();
                    if (!childrenByParent.TryGetValue(currentParentId, out List<TaskItem>? directChildren))
                    {
                        continue;
                    }

                    foreach (TaskItem sub in directChildren.OrderBy(c => c.Id))
                    {
                        if (traversedSubtreeIds.Add(sub.Id))
                        {
                            subQueue.Enqueue(sub.Id);
                        }

                        if (!TaskStateMachine.CanCancel(sub.Status) || !plannedCancelIds.Add(sub.Id))
                        {
                            continue;
                        }

                        bool directParentCancelled = plannedCancelIds.Contains(currentParentId);
                        string parentRef = directParentCancelled
                            ? $"父工单 #{currentParentId}"
                            : $"上级父工单 #{cancelledAncestorId}";
                        string subReason = trimmedReason is null
                            ? $"因{parentRef}被撤销而连带取消。"
                            : $"因{parentRef}被撤销而连带取消：{trimmedReason}";
                        cancelPlan.Add((sub, "父单级联撤销", subReason));
                        cancelQueue.Enqueue(sub.Id);
                    }
                }
            }

            while (cancelQueue.Count > 0)
            {
                long currentId = cancelQueue.Dequeue();
                EnqueueSubtree(currentId);

                if (cascadePolicy == Enum_CancelCascadePolicy.CancelDependents &&
                    dependentsByDep.TryGetValue(currentId, out List<TaskItem>? dependents))
                {
                    foreach (TaskItem dep in dependents.OrderBy(d => d.Id))
                    {
                        if (!TaskStateMachine.CanCancel(dep.Status) || !plannedCancelIds.Add(dep.Id))
                        {
                            continue;
                        }

                        string depReason = $"因前置工单 #{currentId} 被撤销而连带取消。";
                        cancelPlan.Add((dep, "级联撤销", depReason));
                        cancelQueue.Enqueue(dep.Id);
                    }
                }
            }

            _repository.ExecuteInTransaction(() =>
            {
                foreach (var (target, stageNote, errorReason) in cancelPlan)
                {
                    target.Status = Enum_TaskStatus.Cancelled;
                    target.LastError = errorReason;
                    target.UpdatedAtUtc = now;
                    ClearWaitingFields(target);
                    _repository.UpdateTask(target);
                    _repository.RecordStageTransition(target.Id, target.Status, now, stageNote);
                    _repository.AppendEvent(target.Id, Enum_EventKind.Cancelled, errorReason);
                    _governanceService?.ClosePendingScopeRevisionsOnTerminalUnderTransaction(target.Id, $"工单已撤销：{errorReason}");
                    cancelledTasks.Add(target);
                }

                if (cascadePolicy == Enum_CancelCascadePolicy.DetachDependents)
                {
                    HashSet<long> touchedDependentIds = [];
                    foreach (TaskItem cancelled in cancelledTasks)
                    {
                        if (!dependentsByDep.TryGetValue(cancelled.Id, out List<TaskItem>? dependents))
                        {
                            continue;
                        }

                        foreach (TaskItem dep in dependents)
                        {
                            if (plannedCancelIds.Contains(dep.Id))
                            {
                                continue;
                            }

                            if (dep.DependencyIds.Remove(cancelled.Id))
                            {
                                _repository.RemoveDependencyEdge(dep.Id, cancelled.Id);
                                _repository.AppendEvent(dep.Id, Enum_EventKind.SystemNotice, $"已移除被撤销的前置工单 #{cancelled.Id}。");
                                touchedDependentIds.Add(dep.Id);
                            }
                        }
                    }

                    foreach (long depId in touchedDependentIds.OrderBy(id => id))
                    {
                        TaskItem dep = taskById[depId];
                        if (dep.Status == Enum_TaskStatus.Blocked && AreTaskPrerequisitesSatisfied(dep, allTasks, taskById))
                        {
                            ApplyPublishedStatusUnderLock(dep, prerequisitesSatisfied: true, now);
                            dep.UpdatedAtUtc = now;
                            _repository.UpdateTask(dep);
                            string stageNote = IsManualHumanActionWaiting(dep)
                                ? "解除前置阻塞进入待人工处理"
                                : "解除前置阻塞进入排队";
                            string eventMsg = IsManualHumanActionWaiting(dep)
                                ? "所有前置依赖已解除或完成，进入待人工处理状态。"
                                : "所有前置依赖已解除或完成，进入排队就绪状态。";
                            _repository.RecordStageTransition(dep.Id, dep.Status, now, stageNote);
                            _repository.AppendEvent(dep.Id, Enum_EventKind.StatusChanged, eventMsg);
                        }
                    }
                }

                // 被撤销子单进入终态 Cancelled 后，联动检查其未一起被撤销的父单是否可解除隐式阻塞。
                List<(long ParentId, long ChildId, string Action)> affectedParents = cancelledTasks
                    .Where(t => t.ParentTaskId.HasValue && !plannedCancelIds.Contains(t.ParentTaskId.Value))
                    .Select(t => (t.ParentTaskId!.Value, t.Id, "撤销"))
                    .ToList();
                if (affectedParents.Count > 0)
                {
                    ReconcileParentPrerequisiteStatesUnderLock(affectedParents, allTasks, taskById, now);
                }
            });
            readyManualTasks = DrainPendingHumanActionNotificationsUnderLock();
            }
            catch
            {
                _pendingHumanActionNotifications.Clear();
                throw;
            }
        }

        foreach (TaskItem cancelled in cancelledTasks)
        {
            _runtimeController.ClearMergeLockIfHeldBy(cancelled.Id);
        }

        DispatchHumanActionReadyNotifications(readyManualTasks);
        _notifier.NotifyChanged($"task_cancelled:{taskId}");
        return cancelledTasks;
    }

    public TaskItem RetryTask(
        long taskId,
        string? eventMessageOverride = null,
        string? eventDetail = null,
        bool requireFailedOnly = false,
        long? expectedRevision = null,
        string? revisionOperationName = null,
        bool switchToNewSessionIfNonWorkflow = false)
    {
        TaskItem updated;
        List<TaskItem> readyManualTasks;
        lock (_mutationLock)
        {
            _pendingHumanActionNotifications.Clear();
            try
            {
                IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
                Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
                TaskItem task = RequireTask(taskById, taskId);

                if (expectedRevision.HasValue && task.Revision != expectedRevision.Value)
                {
                    throw new StaleRevisionException(task.Id, expectedRevision.Value, task.Revision, revisionOperationName ?? "retry_task");
                }

                if (requireFailedOnly)
                {
                    if (task.Status != Enum_TaskStatus.Failed)
                    {
                        throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {task.Status}，受控父单重试仅允许 Failed 状态子单（严禁复活 Cancelled 或干扰其他状态工单）。");
                    }
                }
                else if (!TaskStateMachine.CanRetry(task.Status))
                {
                    throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {task.Status}，不能重试。");
                }

                DateTimeOffset now = DateTimeOffset.UtcNow;
                if (switchToNewSessionIfNonWorkflow &&
                    task.ExecutionMode != Enum_ExecutionMode.Workflow &&
                    task.DispatchMode != Enum_SessionDispatchMode.CreateNewSession)
                {
                    task.DispatchMode = Enum_SessionDispatchMode.CreateNewSession;
                }
                task.LastError = null;
                task.RetryCount = 0;
                task.LastMergeConflictBaseHash = null;
                task.UpstreamConflictRetryCount = 0;
                ClearWaitingFields(task);
                ApplyPublishedStatusUnderLock(task, AreTaskPrerequisitesSatisfied(task, allTasks, taskById), now);
                task.UpdatedAtUtc = now;

                _repository.ExecuteInTransaction(() =>
                {
                    _repository.UpdateTask(task);
                    _repository.RecordStageTransition(task.Id, task.Status, now, "重新激活");
                    string msg = !string.IsNullOrWhiteSpace(eventMessageOverride)
                        ? eventMessageOverride.Trim()
                        : IsManualHumanActionWaiting(task)
                            ? "人工参与工单已重新激活，进入待人工处理状态。"
                            : $"工单已重新激活，进入状态：{task.Status}";
                    _repository.AppendEvent(task.Id, Enum_EventKind.Retried, msg, eventDetail);

                    if (task.ParentTaskId.HasValue)
                    {
                        ReconcileParentPrerequisiteStatesUnderLock(
                            [task.ParentTaskId.Value],
                            allTasks,
                            taskById,
                            now,
                            triggerChildTaskId: task.Id,
                            triggerAction: "重激活");
                    }
                });
                updated = task;
                readyManualTasks = DrainPendingHumanActionNotificationsUnderLock();
            }
            catch
            {
                _pendingHumanActionNotifications.Clear();
                throw;
            }
        }

        DispatchHumanActionReadyNotifications(readyManualTasks);
        _notifier.NotifyChanged($"task_retried:{updated.Id}");
        return updated;
    }

    /// <summary>
    /// 原单重开（Option B）：将已完成（Done）工单基于最新主干重开进入排队返工，
    /// 保留历史合入提交记录与原执行会话候选（供支持续跑的 Harness 热续跑），
    /// 并自动将父单（含正在收尾审计中的无工作区 PlanOnly 父单）及未启动的下游依赖回退至 Blocked 等待重新合入。
    /// </summary>
    public TaskItem ReopenTask(
        long taskId,
        string reason,
        bool resumePreviousSession = true,
        long? fromTaskId = null,
        long? expectedRevision = null,
        string? actor = null,
        string? revisionOperationName = null,
        string? preferredResumeSessionIdOverride = null)
    {
        if (string.IsNullOrWhiteSpace(reason))
        {
            throw new ArgumentException("原单重开（reopen）必须填写明确的整改原因或审计阻塞项说明（reason）。", nameof(reason));
        }

        string trimmedReason = reason.Trim();
        string actorLabel = string.IsNullOrWhiteSpace(actor)
            ? (fromTaskId.HasValue ? $"父单 #{fromTaskId.Value}" : "用户")
            : actor.Trim();

        TaskItem updated;
        string? previousCommit;
        string? candidateResumeSessionId;
        List<TaskItem> readyManualTasks;

        lock (_mutationLock)
        {
            _pendingHumanActionNotifications.Clear();
            try
            {
                IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
                Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
                TaskItem task = RequireTask(taskById, taskId);

                if (expectedRevision.HasValue && task.Revision != expectedRevision.Value)
                {
                    throw new StaleRevisionException(task.Id, expectedRevision.Value, task.Revision, revisionOperationName ?? "reopen_task");
                }

                if (task.IsArchived)
                {
                    throw new InvalidOperationException($"工单 #{taskId} 已归档，请先取消归档后再执行原单重开。");
                }

                if (task.ExecutionMode == Enum_ExecutionMode.ExternalSession)
                {
                    throw new InvalidOperationException($"工单 #{taskId} 是外部追踪工单（ExternalSession），不支持原单重开。");
                }

                if (!TaskStateMachine.CanReopen(task.Status))
                {
                    throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {task.Status}，仅已完成（Done）工单支持原单重开（reopen）。");
                }

                DateTimeOffset now = DateTimeOffset.UtcNow;
                previousCommit = !string.IsNullOrWhiteSpace(task.MergedCommitHash)
                    ? task.MergedCommitHash.Trim()
                    : (!string.IsNullOrWhiteSpace(task.DeliveredBranchHash) ? task.DeliveredBranchHash.Trim() : null);

                if (!string.IsNullOrWhiteSpace(previousCommit) &&
                    !task.PreviousMergedCommits.Contains(previousCommit, StringComparer.OrdinalIgnoreCase))
                {
                    task.PreviousMergedCommits.Add(previousCommit);
                }

                candidateResumeSessionId = resumePreviousSession
                    ? (!string.IsNullOrWhiteSpace(preferredResumeSessionIdOverride)
                        ? preferredResumeSessionIdOverride.Trim()
                        : ResolvePreferredReopenWorkerSessionId(task))
                    : null;

                string? previousWorkflowRunId = task.WorkflowRunId;
                task.ReopenCount++;
                task.ReopenReason = trimmedReason;
                task.ReopenResumeSessionId = candidateResumeSessionId;
                task.MergedCommitHash = null;
                task.DeliveredBranchHash = null;
                task.BaselineCommitHash = null;
                task.WorktreePath = null;
                task.BranchName = null;
                task.WorkflowRunId = null;
                task.CompletedAtUtc = null;
                task.LastError = null;
                task.RetryCount = 0;
                task.UpstreamConflictRetryCount = 0;
                task.LastMergeConflictBaseHash = null;
                task.LatestReviewVerdict = Enum_ReviewVerdict.None;
                task.LatestReviewCandidateHash = null;
                ClearWaitingFields(task);

                ApplyPublishedStatusUnderLock(task, AreTaskPrerequisitesSatisfied(task, allTasks, taskById), now);
                task.UpdatedAtUtc = now;

                string detailParts = string.Join("; ", new[]
                {
                    $"ReopenCount={task.ReopenCount}",
                    $"Actor={actorLabel}",
                    !string.IsNullOrWhiteSpace(previousCommit) ? $"PreviousCommit={previousCommit}" : null,
                    !string.IsNullOrWhiteSpace(previousWorkflowRunId) ? $"PreviousWorkflowRunId={previousWorkflowRunId}" : null,
                    !string.IsNullOrWhiteSpace(candidateResumeSessionId) ? $"ResumeCandidateSessionId={candidateResumeSessionId}" : "ResumeCandidateSessionId=none"
                }.Where(s => s is not null));

                _repository.ExecuteInTransaction(() =>
                {
                    _repository.UpdateTask(task);
                    _repository.RecordStageTransition(task.Id, task.Status, now, $"原单重开返工（第 {task.ReopenCount} 次）：{trimmedReason}");
                    _repository.AppendEvent(
                        task.Id,
                        Enum_EventKind.Reopened,
                        $"工单已原单重开返工（第 {task.ReopenCount} 次，来源：{actorLabel}，进入状态：{task.Status}）：{trimmedReason}",
                        detailParts);

                    if (task.ParentTaskId.HasValue)
                    {
                        ReconcileParentPrerequisiteStatesUnderLock(
                            [(task.ParentTaskId.Value, task.Id, "原单重开返工")],
                            allTasks,
                            taskById,
                            now,
                            allowReblockPlanningParent: true);
                    }

                    // 下游显式依赖保护：尚未启动（Queued / Waiting(HumanAction)）的下游回退 Blocked；已运行/终态下游不强行打断，仅补提醒事件。
                    foreach (TaskItem dependent in allTasks)
                    {
                        if (dependent.Id == task.Id || dependent.IsArchived || !dependent.DependencyIds.Contains(task.Id))
                        {
                            continue;
                        }

                        if (dependent.Status == Enum_TaskStatus.Queued ||
                            (dependent.Status == Enum_TaskStatus.Waiting && IsManualHumanActionWaiting(dependent)))
                        {
                            ApplyPublishedStatusUnderLock(dependent, prerequisitesSatisfied: false, now);
                            _pendingHumanActionNotifications.RemoveAll(t => t.Id == dependent.Id);
                            dependent.UpdatedAtUtc = now;
                            _repository.UpdateTask(dependent);
                            _repository.RecordStageTransition(dependent.Id, dependent.Status, now, $"上游工单 #{task.Id} 原单重开返工回退阻塞");
                            _repository.AppendEvent(
                                dependent.Id,
                                Enum_EventKind.StatusChanged,
                                $"因上游依赖工单 #{task.Id} 原单重开返工，本工单已自动回退至阻塞状态等待上游重新交付。");
                        }
                        else if (!TaskStateMachine.IsTerminal(dependent.Status) &&
                                 dependent.Status is not (Enum_TaskStatus.Draft or Enum_TaskStatus.Blocked))
                        {
                            _repository.AppendEvent(
                                dependent.Id,
                                Enum_EventKind.SystemNotice,
                                $"上游依赖工单 #{task.Id} 已原单重开返工（第 {task.ReopenCount} 次）：{trimmedReason}；请注意核对接口或产物变更。");
                        }
                    }
                });

                updated = task;
                readyManualTasks = DrainPendingHumanActionNotificationsUnderLock();
            }
            catch
            {
                _pendingHumanActionNotifications.Clear();
                throw;
            }
        }

        // 写入未读高优返工指令到子单信箱，确保无论热续跑原会话还是降级冷启都能完整获取返工要求与上次合入基线
        if (_messageService is not null)
        {
            try
            {
                string commitHint = !string.IsNullOrWhiteSpace(previousCommit)
                    ? $"\n- 上次已合入提交：`{previousCommit}`（已位于最新主干中，本次重开将基于最新主干分配全新隔离工作区）"
                    : string.Empty;
                string instructionBody =
                    $"[原单重开返工 #{updated.ReopenCount}] 来源：{actorLabel}\n" +
                    $"- 整改要求：{trimmedReason}{commitHint}\n" +
                    "- 请在本次重开分配的新隔离工作区中落实上述整改，跑通托管测试与评审后重新提交交付。";
                Enum_MessageSenderRole senderRole = fromTaskId.HasValue
                    ? Enum_MessageSenderRole.Agent
                    : Enum_MessageSenderRole.User;
                _messageService.SendMessage(
                    updated.Id,
                    new SendTaskMessageRequest
                    {
                        Content = instructionBody,
                        Kind = Enum_MessageKind.Instruction,
                        SenderRole = senderRole,
                        FromTaskId = fromTaskId
                    });
            }
            catch
            {
                // 信箱写入失败不阻断已提交的重开状态转换
            }
        }

        DispatchHumanActionReadyNotifications(readyManualTasks);
        PublishTaskActivity(
            updated,
            fromTaskId.HasValue ? BoardActivityActorKinds.AGENT : BoardActivityActorKinds.HUMAN,
            "task_reopened",
            BoardActivityTargetTypes.TASK,
            $"task-{updated.Id}",
            $"工单 #{updated.Id} 已原单重开返工（第 {updated.ReopenCount} 次）：{trimmedReason}",
            $"task_reopened:{updated.Id}");
        return updated;
    }

    public void ClearReopenResumeSessionId(long taskId)
    {
        lock (_mutationLock)
        {
            TaskItem? task = _repository.GetTask(taskId);
            if (task is null || string.IsNullOrWhiteSpace(task.ReopenResumeSessionId))
            {
                return;
            }

            task.ReopenResumeSessionId = null;
            task.UpdatedAtUtc = DateTimeOffset.UtcNow;
            _repository.ExecuteInTransaction(() => _repository.UpdateTask(task));
        }
    }

    public static string? ResolvePreferredReopenWorkerSessionId(TaskItem task)
    {
        static bool IsNonWorkerPurpose(string? purpose) =>
            !string.IsNullOrWhiteSpace(purpose) &&
            (string.Equals(purpose, "SourceDesign", StringComparison.OrdinalIgnoreCase) ||
             string.Equals(purpose, "OrchestratorBindWait", StringComparison.OrdinalIgnoreCase) ||
             string.Equals(purpose, "ExternalSession", StringComparison.OrdinalIgnoreCase) ||
             string.Equals(purpose, "Attached", StringComparison.OrdinalIgnoreCase) ||
             string.Equals(purpose, "External", StringComparison.OrdinalIgnoreCase) ||
             string.Equals(purpose, "Creator", StringComparison.OrdinalIgnoreCase) ||
             string.Equals(purpose, "Arbitration", StringComparison.OrdinalIgnoreCase));

        static bool IsReadOnlyOrReviewStepId(string? stepId)
        {
            if (string.IsNullOrWhiteSpace(stepId))
            {
                return false;
            }

            string normalized = stepId.Trim().ToLowerInvariant();
            string leaf = normalized.Contains('/', StringComparison.Ordinal)
                ? normalized[(normalized.LastIndexOf('/') + 1)..]
                : normalized;

            return leaf is "review" or "audit_review" or "visual_blind_review" or "adversarial_critique"
                    or "upload_visual_proof" or "explore" or "draft_plan" or "revise_plan"
                    or "summarize_subtasks" or "record_audit_consensus" or "write_walkthrough"
                    or "hotspot_scan" or "deep_diagnosis" or "benchmark_atomic" or "archive_round"
                    or "pareto_decide" or "final_hygiene"
                || leaf.StartsWith("reviewer", StringComparison.Ordinal)
                || leaf.EndsWith("_review", StringComparison.Ordinal)
                || leaf.EndsWith("_reviewer", StringComparison.Ordinal);
        }

        static bool IsEligibleWorkerSid(TaskItem item, string? rawSid)
        {
            if (string.IsNullOrWhiteSpace(rawSid))
            {
                return false;
            }

            string trimmed = rawSid.Trim();
            if (trimmed.StartsWith("bound-", StringComparison.OrdinalIgnoreCase))
            {
                return false;
            }

            if (!string.IsNullOrWhiteSpace(item.CreatorSessionId) &&
                string.Equals(trimmed, item.CreatorSessionId.Trim(), StringComparison.OrdinalIgnoreCase))
            {
                return false;
            }

            if (item.SessionLaunchedReadOnly
                && !string.IsNullOrWhiteSpace(item.SessionId)
                && string.Equals(trimmed, item.SessionId.Trim(), StringComparison.OrdinalIgnoreCase))
            {
                return false;
            }

            foreach (TaskSessionRecord rec in item.SessionRecords)
            {
                if (string.Equals(rec.SessionId, trimmed, StringComparison.OrdinalIgnoreCase)
                    && (IsNonWorkerPurpose(rec.Purpose) || rec.IsReadOnly || IsReadOnlyOrReviewStepId(rec.StepId)))
                {
                    return false;
                }
            }

            return true;
        }

        // 1. 优先当前主 SessionId（仅限非只读、非评审施工会话）
        if (!task.SessionLaunchedReadOnly && IsEligibleWorkerSid(task, task.SessionId))
        {
            return task.SessionId!.Trim();
        }

        // 2. 倒序扫描 SessionRecords 寻找最近的非只读/非评审施工会话
        for (int i = task.SessionRecords.Count - 1; i >= 0; i--)
        {
            TaskSessionRecord rec = task.SessionRecords[i];
            if (IsEligibleWorkerSid(task, rec.SessionId))
            {
                return rec.SessionId.Trim();
            }
        }

        // 3. 兜底扫描 SessionIds（排除只读/评审会话）
        for (int i = task.SessionIds.Count - 1; i >= 0; i--)
        {
            if (IsEligibleWorkerSid(task, task.SessionIds[i]))
            {
                return task.SessionIds[i].Trim();
            }
        }

        return null;
    }

    /// <summary>
    /// 统计工单自上次人工重试以来，连续由父单仲裁触发的重试次数（用于防死循环熔断）。
    /// </summary>
    public int CountConsecutiveParentArbitrationRetries(long taskId)
    {
        IReadOnlyList<TaskEvent> events = _repository.GetTaskEvents(taskId, BoardCoreConsts.DEFAULT_EVENT_LIMIT);
        int count = 0;
        foreach (TaskEvent ev in events.OrderByDescending(e => e.Id))
        {
            if (ev.Kind != Enum_EventKind.Retried)
            {
                continue;
            }

            if (!string.IsNullOrWhiteSpace(ev.Detail) &&
                ev.Detail.Contains(BoardCoreConsts.PARENT_ARBITRATION_RETRY_MARKER, StringComparison.OrdinalIgnoreCase))
            {
                count++;
                continue;
            }

            break;
        }

        return count;
    }

    public bool RequiresInPlaceWorkspace(TaskItem task)
    {
        ArgumentNullException.ThrowIfNull(task);
        if (!string.IsNullOrWhiteSpace(task.WorktreePath))
        {
            return true;
        }

        if (task.ExecutionMode == Enum_ExecutionMode.AutoImplement)
        {
            return true;
        }

        if (task.ExecutionMode == Enum_ExecutionMode.Workflow)
        {
            IWorkflowRuntimeStateProbe? probe = _workflowStateProbe;
            return probe is not null && probe.RequiresInPlaceWorkspace(task);
        }

        return false;
    }

    public bool HasActiveInPlaceWorkspaceHolder(long? excludeTaskId, out long holderTaskId)
    {
        lock (_mutationLock)
        {
            IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
            return HasActiveInPlaceWorkspaceHolder(allTasks, excludeTaskId, out holderTaskId);
        }
    }

    /// <summary>
    /// 在 <c>_mutationLock → InPlaceReadLeaseRegistry._sync</c> 单向锁序下统一检查是否存在原地写持有者或活跃只读委派租约。
    /// </summary>
    public bool HasActiveInPlaceContention(long? excludeTaskId, out long holderTaskId, out bool blockedByReadLease)
    {
        lock (_mutationLock)
        {
            IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
            if (HasActiveInPlaceWorkspaceHolder(allTasks, excludeTaskId, out holderTaskId))
            {
                blockedByReadLease = false;
                return true;
            }

            if (_inPlaceReadLeaseRegistry?.HasActiveReaders == true)
            {
                holderTaskId = 0;
                blockedByReadLease = true;
                return true;
            }

            holderTaskId = 0;
            blockedByReadLease = false;
            return false;
        }
    }

    /// <summary>
    /// 在 <c>_mutationLock → InPlaceReadLeaseRegistry._sync</c> 单向锁序下原子校验并登记只读委派租约：
    /// 若存在活跃原地写工单则拒绝登记并返回写工单 ID。
    /// </summary>
    public bool TryAcquireInPlaceReadLease(string runId, out long activeWriteHolderTaskId)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(runId);
        InPlaceReadLeaseRegistry? registry = _inPlaceReadLeaseRegistry;
        if (registry is null)
        {
            activeWriteHolderTaskId = 0;
            return false;
        }

        lock (_mutationLock)
        {
            IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
            if (HasActiveInPlaceWorkspaceHolder(allTasks, excludeTaskId: null, out activeWriteHolderTaskId))
            {
                return false;
            }

            registry.Register(runId);
            activeWriteHolderTaskId = 0;
            return true;
        }
    }

    private bool HasActiveInPlaceWorkspaceHolder(
        IReadOnlyList<TaskItem> allTasks,
        long? excludeTaskId,
        out long holderTaskId)
    {
        foreach (TaskItem other in allTasks)
        {
            if (excludeTaskId.HasValue && other.Id == excludeTaskId.Value)
            {
                continue;
            }

            if (TaskStateMachine.IsTerminal(other.Status))
            {
                continue;
            }

            bool isActiveWriteTask =
                !string.IsNullOrWhiteSpace(other.WorktreePath) ||
                (other.Status is Enum_TaskStatus.Running or Enum_TaskStatus.MergeQueued &&
                 RequiresInPlaceWorkspace(other));
            if (isActiveWriteTask)
            {
                holderTaskId = other.Id;
                return true;
            }
        }

        holderTaskId = 0;
        return false;
    }

    private int GetQueuedClaimPriorityTier(TaskItem task)
    {
        // Invariant B（4 档续跑优先级）：
        // 1) 已持有工作区（含原地锁持有者恢复），优先完成并释锁防止死锁；
        // 2) 已有活跃 WorkflowRunId 且下一步需要原地工作区的续跑工单；
        // 3) 已有活跃 WorkflowRunId 的其他续跑工单（只读/服务端步骤）；
        // 4) 全新未启动工单。
        if (!string.IsNullOrWhiteSpace(task.WorktreePath))
        {
            return 1;
        }

        if (task.ExecutionMode == Enum_ExecutionMode.Workflow && !string.IsNullOrWhiteSpace(task.WorkflowRunId))
        {
            return RequiresInPlaceWorkspace(task) ? 2 : 3;
        }

        return 4;
    }

    public TaskItem? TryClaimNextQueuedTask(
        Func<TaskItem, bool>? canDispatchTask = null,
        Action<TaskItem>? onClaimed = null)
    {
        if (_runtimeController.HibernateActive || _runtimeController.DispatchPaused)
        {
            return null;
        }

        TaskItem? claimed = null;
        lock (_mutationLock)
        {
            if (_runtimeController.HibernateActive || _runtimeController.DispatchPaused)
            {
                return null;
            }

            IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
            int activeCount = allTasks.Count(TaskStateMachine.OccupiesExecutionSlot);
            bool usesInPlaceWorkspace = _runtimeController.UsesInPlaceWorkspace;

            bool CanDispatchWithInPlaceGate(TaskItem task) =>
                (!usesInPlaceWorkspace ||
                 !RequiresInPlaceWorkspace(task) ||
                 (!HasActiveInPlaceWorkspaceHolder(allTasks, task.Id, out _) &&
                  _inPlaceReadLeaseRegistry?.HasActiveReaders != true)) &&
                (canDispatchTask is null || canDispatchTask(task));

            // 统筹父单收尾（已绑定原会话唤醒或有子单的 PlanOnly 收尾总单）不新开重型 Worktree/编译进程，
            // 只要全部前置与子单均已终结即可优先立即派发，不受开发并发槽位上限阻塞。
            TaskItem? candidate = allTasks
                .Where(task => task.Status == Enum_TaskStatus.Queued &&
                               task.ExecutionMode != Enum_ExecutionMode.Manual &&
                               IsPriorityWrapUpTask(task, allTasks) &&
                               AreTaskPrerequisitesSatisfied(task, allTasks, taskById) &&
                               CanDispatchWithInPlaceGate(task))
                .OrderByDescending(task => task.Priority)
                .ThenBy(task => task.Id)
                .FirstOrDefault();

            if (candidate is null)
            {
                if (activeCount >= _runtimeController.EffectiveMaxConcurrency)
                {
                    return null;
                }

                candidate = allTasks
                    .Where(task => task.Status == Enum_TaskStatus.Queued &&
                                   task.ExecutionMode != Enum_ExecutionMode.Manual &&
                                   !IsPriorityWrapUpTask(task, allTasks) &&
                                   AreTaskPrerequisitesSatisfied(task, allTasks, taskById) &&
                                   CanDispatchWithInPlaceGate(task))
                    .OrderBy(GetQueuedClaimPriorityTier)
                    .ThenByDescending(task => task.Priority)
                    .ThenBy(task => task.Id)
                    .FirstOrDefault();
            }

            if (candidate is null)
            {
                return null;
            }

            // 事务提交前再次双检休眠与暂停状态，避免候选筛选期间并发切入休眠仍认领新工单。
            if (_runtimeController.HibernateActive || _runtimeController.DispatchPaused)
            {
                return null;
            }

            DateTimeOffset now = DateTimeOffset.UtcNow;
            candidate.Status = candidate.ExecutionMode == Enum_ExecutionMode.PlanOnly
                ? Enum_TaskStatus.Planning
                : Enum_TaskStatus.Running;
            candidate.LastError = null;
            candidate.UpdatedAtUtc = now;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(candidate);
                _repository.RecordStageTransition(candidate.Id, candidate.Status, now, "调度器认领开始执行");
                string message = candidate.ExecutionMode switch
                {
                    Enum_ExecutionMode.PlanOnly => "调度器已认领工单，开始制定方案（Plan-only 模式）。",
                    Enum_ExecutionMode.Workflow => "调度器已认领工单，开始执行工作流。",
                    _ => "调度器已认领工单，开始自动开发。"
                };
                _repository.AppendEvent(candidate.Id, Enum_EventKind.StatusChanged, message);
            });

            claimed = candidate;
            onClaimed?.Invoke(claimed);
        }

        if (claimed is not null)
        {
            _notifier.NotifyChanged($"task_claimed:{claimed.Id}");
        }

        return claimed;
    }

    /// <summary>
    /// 手动认领指定排队工单立即开始执行（忽略暂停派发开关，但仍严格校验前置条件、执行槽位上限与适配器可用性）。
    /// </summary>
    public TaskItem ClaimSpecificQueuedTask(
        long taskId,
        Func<TaskItem, bool>? canDispatchTask = null,
        Action<TaskItem>? onClaimed = null)
    {
        TaskItem claimed;
        lock (_mutationLock)
        {
            IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
            if (!taskById.TryGetValue(taskId, out TaskItem? candidate))
            {
                throw new KeyNotFoundException($"找不到工单 #{taskId}。");
            }

            if (candidate.ExecutionMode == Enum_ExecutionMode.Manual)
            {
                throw new InvalidOperationException($"工单 #{taskId} 是【人工参与】类型工单，不自动调度 AI 会话，请由人工处理并确认完成。");
            }

            if (candidate.Status != Enum_TaskStatus.Queued)
            {
                throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {candidate.Status}，仅排队中的工单可手动开始执行。");
            }

            if (!AreTaskPrerequisitesSatisfied(candidate, allTasks, taskById))
            {
                throw new InvalidOperationException($"工单 #{taskId} 仍有未完成的前置依赖或子任务，暂不满足开始条件。");
            }

            int activeCount = allTasks.Count(TaskStateMachine.OccupiesExecutionSlot);
            bool isPriorityWrapUp = IsPriorityWrapUpTask(candidate, allTasks);
            if (!isPriorityWrapUp && activeCount >= _runtimeController.EffectiveMaxConcurrency)
            {
                throw new InvalidOperationException(
                    $"当前执行槽位已满（{activeCount}/{_runtimeController.EffectiveMaxConcurrency}），请等待空闲或调高运行槽上限后再试。");
            }

            if (_runtimeController.UsesInPlaceWorkspace && RequiresInPlaceWorkspace(candidate))
            {
                if (HasActiveInPlaceWorkspaceHolder(allTasks, candidate.Id, out long holderId))
                {
                    throw new InvalidOperationException(
                        $"当前仓库处于原地受影响文件备份模式（串行执行），工单 #{holderId} 正在占用主工作区，请待其完成或撤销后再启动工单 #{taskId}。");
                }

                if (_inPlaceReadLeaseRegistry?.HasActiveReaders == true)
                {
                    throw new InvalidOperationException(
                        $"当前仓库处于原地受影响文件备份模式，存在活跃只读委派租约（{_inPlaceReadLeaseRegistry.ActiveReaderCount} 个），请待只读委派结束后再启动写工单 #{taskId}。");
                }
            }

            if (canDispatchTask is not null && !canDispatchTask(candidate))
            {
                if (_workflowStateProbe is not null
                    && _workflowStateProbe.TryGetResourceLockContentionReason(candidate, out string? lockReason)
                    && !string.IsNullOrWhiteSpace(lockReason))
                {
                    throw new InvalidOperationException($"工单 #{taskId} 暂时无法派发：{lockReason}，请待资源锁释放后再试。");
                }

                string hint = candidate.DispatchMode == Enum_SessionDispatchMode.WakeBoundSession
                    ? "绑定的等待会话当前未连接"
                    : $"执行环境 {candidate.AdapterName} 当前不可用";
                throw new InvalidOperationException($"工单 #{taskId} 暂时无法派发：{hint}。");
            }

            DateTimeOffset now = DateTimeOffset.UtcNow;
            candidate.Status = candidate.ExecutionMode == Enum_ExecutionMode.PlanOnly
                ? Enum_TaskStatus.Planning
                : Enum_TaskStatus.Running;
            candidate.LastError = null;
            candidate.UpdatedAtUtc = now;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(candidate);
                _repository.RecordStageTransition(candidate.Id, candidate.Status, now, "用户手动触发开始执行");
                string message = candidate.ExecutionMode switch
                {
                    Enum_ExecutionMode.PlanOnly => "用户已手动开始工单，正在制定方案（Plan-only 模式）。",
                    Enum_ExecutionMode.Workflow => "用户已手动开始工单，正在派发工作流执行。",
                    _ => "用户已手动开始工单，正在派发自动开发。"
                };
                _repository.AppendEvent(candidate.Id, Enum_EventKind.StatusChanged, message);
            });

            claimed = candidate;
            onClaimed?.Invoke(claimed);
        }

        _notifier.NotifyChanged($"task_claimed:{claimed.Id}");
        return claimed;
    }

    public TaskItem BindWorktreeLocation(
        long taskId,
        string? branchName,
        string? worktreePath,
        string? baselineId = null)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            TaskItem task = RequireTask(taskId);
            bool changed = false;
            if (!string.IsNullOrWhiteSpace(branchName) &&
                !string.Equals(task.BranchName, branchName, StringComparison.Ordinal))
            {
                task.BranchName = branchName;
                changed = true;
            }

            if (!string.IsNullOrWhiteSpace(worktreePath) &&
                !string.Equals(task.WorktreePath, worktreePath, StringComparison.Ordinal))
            {
                task.WorktreePath = worktreePath;
                changed = true;
            }

            if (!string.IsNullOrWhiteSpace(baselineId) &&
                !string.Equals(task.BaselineCommitHash, baselineId, StringComparison.Ordinal))
            {
                task.BaselineCommitHash = baselineId.Trim();
                changed = true;
            }

            if (!changed)
            {
                return task;
            }

            task.UpdatedAtUtc = DateTimeOffset.UtcNow;
            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.AppendEvent(
                    task.Id,
                    Enum_EventKind.SystemNotice,
                    "已预创建专属 Worktree 并落库，正在拉起执行会话。",
                    $"Branch={task.BranchName ?? "(未分配)"}; Worktree={task.WorktreePath ?? "(未分配)"}");
            });
            updated = task;
        }

        _notifier.NotifyChanged($"task_worktree_bound:{updated.Id}");
        return updated;
    }

    /// <summary>
    /// 终态/休眠安全的隔离工作区落库绑定：在 <c>_mutationLock</c> 内拒绝已进入终态或 <c>UserPaused</c> 的工单，
    /// 防止并发取消/休眠后覆盖写回导致隔离区泄漏。
    /// </summary>
    public bool TryBindWorktreeLocationIfActive(
        long taskId,
        string? branchName,
        string? worktreePath,
        string? baselineId = null)
        => TryBindWorktreeLocationIfActive(taskId, branchName, worktreePath, baselineId, out _);

    public bool TryBindWorktreeLocationIfActive(
        long taskId,
        string? branchName,
        string? worktreePath,
        string? baselineId,
        out TaskItem? updatedTask)
    {
        bool changed = false;
        TaskItem? task;
        lock (_mutationLock)
        {
            task = _repository.GetTask(taskId);
            if (task is null || IsTerminalOrUserPaused(task))
            {
                updatedTask = task;
                return false;
            }

            if (!string.IsNullOrWhiteSpace(branchName) &&
                !string.Equals(task.BranchName, branchName, StringComparison.Ordinal))
            {
                task.BranchName = branchName;
                changed = true;
            }

            if (!string.IsNullOrWhiteSpace(worktreePath) &&
                !string.Equals(task.WorktreePath, worktreePath, StringComparison.Ordinal))
            {
                task.WorktreePath = worktreePath;
                changed = true;
            }

            if (!string.IsNullOrWhiteSpace(baselineId) &&
                !string.Equals(task.BaselineCommitHash, baselineId, StringComparison.Ordinal))
            {
                task.BaselineCommitHash = baselineId.Trim();
                changed = true;
            }

            if (changed)
            {
                task.UpdatedAtUtc = DateTimeOffset.UtcNow;
                _repository.ExecuteInTransaction(() =>
                {
                    _repository.UpdateTask(task);
                    _repository.AppendEvent(
                        task.Id,
                        Enum_EventKind.SystemNotice,
                        "已预创建专属 Worktree 并落库，正在拉起执行会话。",
                        $"Branch={task.BranchName ?? "(未分配)"}; Worktree={task.WorktreePath ?? "(未分配)"}");
                });
            }

            updatedTask = task;
        }

        if (changed && task is not null)
        {
            _notifier.NotifyChanged($"task_worktree_bound:{task.Id}");
        }

        return true;
    }

    public TaskItem ClearWorktreeLocation(long taskId, string? note = null)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            TaskItem task = RequireTask(taskId);
            if (string.IsNullOrWhiteSpace(task.WorktreePath))
            {
                return task;
            }

            string previousPath = task.WorktreePath;
            task.WorktreePath = null;
            task.UpdatedAtUtc = DateTimeOffset.UtcNow;
            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                if (!string.IsNullOrWhiteSpace(note))
                {
                    _repository.AppendEvent(task.Id, Enum_EventKind.SystemNotice, note, $"PreviousWorktree={previousPath}");
                }
            });
            updated = task;
        }

        _notifier.NotifyChanged($"task_worktree_cleared:{updated.Id}");
        return updated;
    }

    public static string ResolveCurrentSessionAdapter(TaskItem task, string? sessionId = null)
    {
        ArgumentNullException.ThrowIfNull(task);
        string? targetSessionId = !string.IsNullOrWhiteSpace(sessionId)
            ? sessionId.Trim()
            : task.SessionId?.Trim();

        if (!string.IsNullOrWhiteSpace(targetSessionId) && task.SessionRecords.Count > 0)
        {
            for (int i = task.SessionRecords.Count - 1; i >= 0; i--)
            {
                TaskSessionRecord record = task.SessionRecords[i];
                if (string.Equals(record.SessionId, targetSessionId, StringComparison.OrdinalIgnoreCase) &&
                    !string.IsNullOrWhiteSpace(record.AdapterName))
                {
                    return record.AdapterName.Trim();
                }
            }
        }

        return task.AdapterName;
    }

    public TaskItem BindExecutionContext(
        long taskId,
        string sessionId,
        string sessionTitle,
        string? branchName,
        string? worktreePath,
        string? adapterName = null,
        string? model = null,
        string? stepId = null,
        bool sessionLaunchedReadOnly = false)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            TaskItem task = RequireTask(taskId);
            DateTimeOffset now = DateTimeOffset.UtcNow;
            _repository.ExecuteInTransaction(() =>
            {
                ApplyExecutionContextInTransaction(
                    _repository,
                    task,
                    sessionId,
                    sessionTitle,
                    branchName,
                    worktreePath,
                    adapterName,
                    model,
                    stepId,
                    now,
                    sessionLaunchedReadOnly);
            });
            if (!string.IsNullOrWhiteSpace(sessionId))
            {
                _taskSessionReadOnlyState[task.Id] = (sessionId, sessionLaunchedReadOnly);
            }
            else
            {
                _taskSessionReadOnlyState.TryRemove(task.Id, out _);
            }
            updated = task;
        }

        PublishTaskActivity(
            updated,
            BoardActivityActorKinds.AGENT,
            "task_started",
            BoardActivityTargetTypes.TASK,
            $"task-{updated.Id}",
            $"工单 #{updated.Id} 会话已启动（{updated.Status}）",
            $"task_session_started:{updated.Id}");
        return updated;
    }

    /// <summary>
    /// 终态/休眠/回队安全的执行会话落库绑定：在 <c>_mutationLock</c> 内拒绝已终结、<c>UserPaused</c> 或已退回 <c>Queued/Blocked</c> 的工单，
    /// 调用方在返回 <c>false</c> 时应立即以 <see cref="CancellationToken.None"/> 取消刚拉起的孤儿会话并回收新建隔离区。
    /// </summary>
    public bool TryBindExecutionContextIfActive(
        long taskId,
        string sessionId,
        string sessionTitle,
        string? branchName,
        string? worktreePath,
        out TaskItem? updatedTask,
        string? adapterName = null,
        string? model = null,
        string? stepId = null,
        bool sessionLaunchedReadOnly = false)
    {
        TaskItem? updated;
        lock (_mutationLock)
        {
            TaskItem? task = _repository.GetTask(taskId);
            if (task is null
                || IsTerminalOrUserPaused(task)
                || task.Status is Enum_TaskStatus.Queued or Enum_TaskStatus.Blocked)
            {
                updatedTask = task;
                return false;
            }

            DateTimeOffset now = DateTimeOffset.UtcNow;
            _repository.ExecuteInTransaction(() =>
            {
                ApplyExecutionContextInTransaction(
                    _repository,
                    task,
                    sessionId,
                    sessionTitle,
                    branchName,
                    worktreePath,
                    adapterName,
                    model,
                    stepId,
                    now,
                    sessionLaunchedReadOnly);
            });
            if (!string.IsNullOrWhiteSpace(sessionId))
            {
                _taskSessionReadOnlyState[task.Id] = (sessionId, sessionLaunchedReadOnly);
            }
            else
            {
                _taskSessionReadOnlyState.TryRemove(task.Id, out _);
            }
            updated = task;
            updatedTask = updated;
        }

        PublishTaskActivity(
            updated,
            BoardActivityActorKinds.AGENT,
            "task_started",
            BoardActivityTargetTypes.TASK,
            $"task-{updated.Id}",
            $"工单 #{updated.Id} 会话已启动（{updated.Status}）",
            $"task_session_started:{updated.Id}");
        return true;
    }

    private static bool IsTerminalOrUserPaused(TaskItem task)
    {
        return TaskStateMachine.IsTerminal(task.Status)
            || (task.Status == Enum_TaskStatus.Waiting && task.WaitKind == Enum_WaitKind.UserPaused);
    }

    public static void ApplyExecutionContextInTransaction(
        ITaskRepository repository,
        TaskItem task,
        string sessionId,
        string sessionTitle,
        string? branchName,
        string? worktreePath,
        string? adapterName = null,
        string? model = null,
        string? stepId = null,
        DateTimeOffset? nowUtc = null,
        bool sessionLaunchedReadOnly = false)
    {
        DateTimeOffset now = nowUtc ?? DateTimeOffset.UtcNow;
        RecordAssociatedSession(task, task.SessionId);
        if (!string.IsNullOrWhiteSpace(task.SessionId))
        {
            EnsureSessionRecord(task, task.SessionId, task.AdapterName, task.Model, stepId: null, now);
        }

        task.SessionId = sessionId;
        task.SessionTitle = sessionTitle;
        task.SessionLaunchedReadOnly = sessionLaunchedReadOnly;
        RecordAssociatedSession(task, sessionId);
        UpsertSessionRecord(
            task,
            sessionId,
            string.IsNullOrWhiteSpace(adapterName) ? task.AdapterName : adapterName.Trim(),
            string.IsNullOrWhiteSpace(model) ? task.Model : model.Trim(),
            string.IsNullOrWhiteSpace(stepId) ? null : stepId.Trim(),
            now,
            isReadOnly: sessionLaunchedReadOnly);
        if (!string.IsNullOrWhiteSpace(branchName))
        {
            task.BranchName = branchName;
        }

        if (!string.IsNullOrWhiteSpace(worktreePath))
        {
            task.WorktreePath = worktreePath;
        }

        task.UpdatedAtUtc = now;
        repository.UpdateTask(task);
        repository.AppendEvent(
            task.Id,
            Enum_EventKind.SessionStarted,
            $"已拉起会话：{sessionTitle}",
            $"SessionId={sessionId}; Worktree={worktreePath ?? "(未分配)"}; ReadOnly={(sessionLaunchedReadOnly ? "true" : "false")}");
    }

    public static void RegisterParallelSessionsInTransaction(
        ITaskRepository repository,
        TaskItem task,
        IReadOnlyList<(string SessionId, string SessionTitle, string AdapterName, string Model, string StepId)> branchSessions,
        string? branchName,
        string? worktreePath,
        DateTimeOffset? nowUtc = null)
    {
        ArgumentNullException.ThrowIfNull(repository);
        ArgumentNullException.ThrowIfNull(task);
        ArgumentNullException.ThrowIfNull(branchSessions);

        if (branchSessions.Count == 0)
        {
            return;
        }

        DateTimeOffset now = nowUtc ?? DateTimeOffset.UtcNow;
        RecordAssociatedSession(task, task.SessionId);
        if (!string.IsNullOrWhiteSpace(task.SessionId))
        {
            EnsureSessionRecord(task, task.SessionId, task.AdapterName, task.Model, stepId: null, now);
        }

        foreach (var entry in branchSessions)
        {
            if (string.IsNullOrWhiteSpace(entry.SessionId))
            {
                continue;
            }

            string sid = entry.SessionId.Trim();
            RecordAssociatedSession(task, sid);
            UpsertSessionRecord(
                task,
                sid,
                string.IsNullOrWhiteSpace(entry.AdapterName) ? task.AdapterName : entry.AdapterName.Trim(),
                string.IsNullOrWhiteSpace(entry.Model) ? task.Model : entry.Model.Trim(),
                string.IsNullOrWhiteSpace(entry.StepId) ? null : entry.StepId.Trim(),
                now,
                isReadOnly: true);
        }

        if (string.IsNullOrWhiteSpace(task.SessionId))
        {
            var primary = branchSessions[0];
            task.SessionId = primary.SessionId.Trim();
            task.SessionTitle = primary.SessionTitle;
            task.SessionLaunchedReadOnly = true;
        }

        if (!string.IsNullOrWhiteSpace(branchName))
        {
            task.BranchName = branchName;
        }

        if (!string.IsNullOrWhiteSpace(worktreePath))
        {
            task.WorktreePath = worktreePath;
        }

        task.UpdatedAtUtc = now;
        repository.UpdateTask(task);
        string summary = string.Join(", ", branchSessions.Select(b => $"{b.StepId}={b.SessionId}({b.AdapterName})"));
        repository.AppendEvent(
            task.Id,
            Enum_EventKind.SessionStarted,
            $"已并发拉起 {branchSessions.Count} 个并行只读会话",
            $"ParallelSessions={summary}; Worktree={worktreePath ?? "(主仓库)"}; ReadOnly=true");
    }

    private void HydrateSessionReadOnlyFlag(TaskItem task, IReadOnlyList<TaskEvent>? events, bool allowEventFallback = false)
    {
        if (string.IsNullOrWhiteSpace(task.SessionId))
        {
            task.SessionLaunchedReadOnly = false;
            _taskSessionReadOnlyState.TryRemove(task.Id, out _);
            return;
        }

        if (task.SessionLaunchedReadOnly)
        {
            _taskSessionReadOnlyState[task.Id] = (task.SessionId, true);
            return;
        }

        if (_taskSessionReadOnlyState.TryGetValue(task.Id, out var cached) &&
            string.Equals(cached.SessionId, task.SessionId, StringComparison.OrdinalIgnoreCase))
        {
            task.SessionLaunchedReadOnly = cached.IsReadOnly;
            return;
        }

        if (!allowEventFallback)
        {
            return;
        }

        IReadOnlyList<TaskEvent> candidateEvents = events ?? _repository.GetTaskEvents(task.Id, BoardCoreConsts.DEFAULT_EVENT_LIMIT);
        for (int i = candidateEvents.Count - 1; i >= 0; i--)
        {
            TaskEvent ev = candidateEvents[i];
            if (ev.Kind != Enum_EventKind.SessionStarted || string.IsNullOrWhiteSpace(ev.Detail))
            {
                continue;
            }

            string sessionToken = $"SessionId={task.SessionId}";
            if (ev.Detail.Contains(sessionToken + ";", StringComparison.OrdinalIgnoreCase) ||
                ev.Detail.EndsWith(sessionToken, StringComparison.OrdinalIgnoreCase))
            {
                bool isReadOnly = ev.Detail.Contains("ReadOnly=true", StringComparison.OrdinalIgnoreCase);
                _taskSessionReadOnlyState[task.Id] = (task.SessionId, isReadOnly);
                task.SessionLaunchedReadOnly = isReadOnly;
                return;
            }
        }
    }

    public TaskItem MarkPlanSubmitted(
        long taskId,
        string summary,
        string? planDocPath,
        string? planContent = null,
        IReadOnlyList<string>? proposedScopes = null,
        string? submittedBySessionId = null,
        long? expectedRevision = null)
    {
        lock (_mutationLock)
        {
            TaskItem preCheck = RequireTask(taskId);
            if (expectedRevision.HasValue)
            {
                _repository.EnsureTaskRevision(taskId, expectedRevision.Value, "submit_plan");
            }
            EnsureNotWorkflowApprovalWaiting(preCheck, "提交方案");
            EnsureNotActiveWorkflowLegacyLifecycle(preCheck, "提交方案");
        }

        // 6-VCS InteractiveCli 只读工作区零篡改强校验：在提交方案前验证源码树与派发前基线完全一致。
        _governanceService?.EnsureReadOnlyWorkspaceUntampered(taskId, $"plan:{taskId}");

        string? resolvedPlanPath = string.IsNullOrWhiteSpace(planDocPath) ? null : planDocPath.Trim();
        if (!string.IsNullOrWhiteSpace(planContent))
        {
            string targetRelative = resolvedPlanPath is not null
                ? (_storageService.TryNormalizeTaskStoragePath(taskId, resolvedPlanPath) ?? BoardCoreConsts.DEFAULT_PLAN_FILE_NAME)
                : BoardCoreConsts.DEFAULT_PLAN_FILE_NAME;
            _storageService.WriteTextDocument(taskId, targetRelative, planContent, "工单实现方案", bumpTaskRevision: false);
            resolvedPlanPath = targetRelative;
        }
        else if (resolvedPlanPath is not null)
        {
            string? normalizedInStorage = _storageService.TryNormalizeTaskStoragePath(taskId, resolvedPlanPath);
            if (normalizedInStorage is not null)
            {
                resolvedPlanPath = normalizedInStorage;
            }
        }

        TaskItem updated;
        lock (_mutationLock)
        {
            TaskItem task = RequireTask(taskId);
            if (expectedRevision.HasValue)
            {
                _repository.EnsureTaskRevision(taskId, expectedRevision.Value, "submit_plan");
            }
            EnsureNotManualExecutionMode(task, "提交方案");
            EnsureNotWorkflowApprovalWaiting(task, "提交方案");
            EnsureNotActiveWorkflowLegacyLifecycle(task, "提交方案");
            if (!TaskStateMachine.CanSubmitPlan(task.Status))
            {
                throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {task.Status}，不能提交方案。");
            }

            DateTimeOffset now = DateTimeOffset.UtcNow;
            task.Status = Enum_TaskStatus.PlanReady;
            task.PlanSummary = summary.Trim();
            task.PlanDocPath = resolvedPlanPath;
            task.LastError = null;
            ClearWaitingFields(task);
            task.UpdatedAtUtc = now;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _governanceService?.RecordPlanVersionUnderTransaction(task, task.PlanSummary, resolvedPlanPath, proposedScopes, submittedBySessionId);
                _repository.RecordStageTransition(task.Id, task.Status, now, "方案提交等待审批");
                _repository.AppendEvent(task.Id, Enum_EventKind.PlanSubmitted, "AI 已提交方案，等待人工审阅并决定是否开始开发。", task.PlanDocPath);
            });
            updated = task;
        }

        _governanceService?.ClearReadOnlyWorkspaceBaseline($"plan:{updated.Id}");
        _governanceService?.NotifyParentEscalation(updated, $"子工单 #{updated.Id}《{updated.Title}》已提交方案（v{updated.CurrentPlanVersion}），进入 PlanReady 等待审阅批准。");
        PublishTaskActivity(
            updated,
            BoardActivityActorKinds.AGENT,
            "plan_submitted",
            BoardActivityTargetTypes.PLAN,
            updated.PlanDocPath ?? $"plan-v{updated.CurrentPlanVersion}",
            $"工单 #{updated.Id} 已提交方案 v{updated.CurrentPlanVersion}，等待审批",
            $"task_plan_ready:{updated.Id}");
        return updated;
    }

    public TaskItem SetTaskDocumentRole(long taskId, string relativePath, bool markAsPlan, bool markAsWalkthrough)
    {
        string normalized = _storageService.NormalizeRelativePath(relativePath);
        TaskItem updated;
        lock (_mutationLock)
        {
            TaskItem task = RequireTask(taskId);
            if (markAsPlan)
            {
                task.PlanDocPath = normalized;
            }
            if (markAsWalkthrough)
            {
                task.WalkthroughDocPath = normalized;
            }
            task.UpdatedAtUtc = DateTimeOffset.UtcNow;
            _repository.UpdateTask(task);
            updated = task;
        }

        PublishTaskActivity(
            updated,
            BoardActivityActorKinds.AGENT,
            "file_updated",
            BoardActivityTargetTypes.FILE,
            normalized,
            $"工单 #{updated.Id} 更新文档角色：{normalized}",
            $"task_updated:{updated.Id}");
        return updated;
    }

    public string? PrepareAndValidateWalkthroughForClosure(
        long taskId,
        string? walkthroughDocPath = null,
        string? walkthroughContent = null)
    {
        TaskItem task = RequireTask(taskId);
        string? candidatePath = !string.IsNullOrWhiteSpace(walkthroughDocPath)
            ? walkthroughDocPath.Trim()
            : task.WalkthroughDocPath;

        if (!string.IsNullOrWhiteSpace(walkthroughContent))
        {
            string targetPath = !string.IsNullOrWhiteSpace(candidatePath)
                ? (_storageService.TryNormalizeTaskStoragePath(taskId, candidatePath)
                    ?? throw new ArgumentException($"Walkthrough 文档路径必须位于工单 #{taskId} 专属存储空间内：{candidatePath}"))
                : BoardCoreConsts.DEFAULT_WALKTHROUGH_FILE_NAME;

            _storageService.WriteTextDocument(taskId, targetPath, walkthroughContent, "Walkthrough 交付总结");
            candidatePath = targetPath;
        }

        if (task.RequireWalkthrough && task.ExecutionMode != Enum_ExecutionMode.Manual)
        {
            return _storageService.ValidateExistingNonEmptyFile(taskId, candidatePath, "Walkthrough 文档");
        }

        if (!string.IsNullOrWhiteSpace(candidatePath))
        {
            return _storageService.ValidateExistingNonEmptyFile(taskId, candidatePath, "Walkthrough 文档");
        }

        return null;
    }

    public TaskItem MarkImplementationStarted(
        long taskId,
        string? branchName,
        string worktreePath,
        string? baselineId = null,
        long? planVersionId = null,
        IReadOnlyList<string>? resolvedScopes = null,
        string? approvalText = null,
        string approvedBy = "user",
        string approvalSource = ProtocolConsts.CHANNEL_APPROVAL_SOURCE_USER_UI)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            TaskItem task = RequireTask(taskId);
            EnsureNotManualExecutionMode(task, "启动开发");
            EnsureNotWorkflowApprovalWaiting(task, "启动开发");
            EnsureNotActiveWorkflowLegacyLifecycle(task, "启动开发");
            if (!TaskStateMachine.CanStartImplementation(task.Status) && task.Status != Enum_TaskStatus.Running)
            {
                throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {task.Status}，不能切换到开发状态。");
            }

            if (_runtimeController.UsesInPlaceWorkspace)
            {
                IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
                if (HasActiveInPlaceWorkspaceHolder(allTasks, taskId, out long holderTaskId))
                {
                    throw new InvalidOperationException(
                        $"当前仓库处于原地受影响文件备份模式（串行执行），工单 #{holderTaskId} 正在占用主工作区，请待其完成或撤销后再启动工单 #{taskId}。");
                }

                if (_inPlaceReadLeaseRegistry?.HasActiveReaders == true)
                {
                    throw new InvalidOperationException(
                        $"当前仓库处于原地受影响文件备份模式，存在活跃只读委派租约（{_inPlaceReadLeaseRegistry.ActiveReaderCount} 个），请待只读委派结束后再启动工单 #{taskId}。");
                }
            }

            DateTimeOffset now = DateTimeOffset.UtcNow;
            task.Status = Enum_TaskStatus.Running;
            task.BranchName = branchName;
            task.WorktreePath = worktreePath;
            if (!string.IsNullOrWhiteSpace(baselineId))
            {
                task.BaselineCommitHash = baselineId.Trim();
            }
            task.LastError = null;
            ClearWaitingFields(task);
            task.UpdatedAtUtc = now;

            _repository.ExecuteInTransaction(() =>
            {
                if (_governanceService is not null)
                {
                    _governanceService.CommitStartScopeUnderTransaction(
                        task,
                        planVersionId,
                        resolvedScopes ?? task.AllowedScopes,
                        approvalText,
                        approvedBy,
                        approvalSource);
                }
                _repository.UpdateTask(task);
                _repository.RecordStageTransition(task.Id, task.Status, now, "方案获批开始开发");
                _repository.AppendEvent(
                    task.Id,
                    Enum_EventKind.ImplementationStarted,
                    "方案已获批准，已分配隔离工作区并进入开发阶段。",
                    $"Branch={branchName ?? "(非分支VCS)"}; Worktree={worktreePath}");
            });
            updated = task;
        }

        PublishTaskActivity(
            updated,
            BoardActivityActorKinds.HUMAN,
            "plan_approved",
            BoardActivityTargetTypes.PLAN,
            $"task-{updated.Id}",
            $"工单 #{updated.Id} 方案已批准并开始开发",
            $"task_impl_started:{updated.Id}");
        return updated;
    }

    public TaskItem MarkSubmittedForMerge(
        long taskId,
        string? completionSummary,
        string? walkthroughDocPath = null,
        string? walkthroughContent = null,
        bool allowWorkflowEngineCaller = false)
    {
        string? validatedWalkthroughPath = PrepareAndValidateWalkthroughForClosure(taskId, walkthroughDocPath, walkthroughContent);

        TaskItem updated;
        lock (_mutationLock)
        {
            TaskItem task = RequireTask(taskId);
            EnsureNotManualExecutionMode(task, "提交合并");
            EnsureNotWorkflowApprovalWaiting(task, "提交合并");
            if (!allowWorkflowEngineCaller)
            {
                EnsureNotActiveWorkflowLegacyLifecycle(task, "提交合并");
            }
            if (!TaskStateMachine.CanSubmitForMerge(task.Status))
            {
                throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {task.Status}，不能提交合并。");
            }

            DateTimeOffset now = DateTimeOffset.UtcNow;
            task.Status = Enum_TaskStatus.MergeQueued;
            if (!string.IsNullOrWhiteSpace(completionSummary))
            {
                task.CompletionSummary = completionSummary.Trim();
            }
            if (!string.IsNullOrWhiteSpace(validatedWalkthroughPath))
            {
                task.WalkthroughDocPath = validatedWalkthroughPath;
            }

            task.LastError = null;
            ClearWaitingFields(task);
            task.UpdatedAtUtc = now;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.RecordStageTransition(task.Id, task.Status, now, "进入串行合并队列");
                _repository.AppendEvent(task.Id, Enum_EventKind.MergeSubmitted, "AI 已提交开发成果，进入串行合并与验证队列。", task.CompletionSummary);
            });
            updated = task;
        }

        PublishTaskActivity(
            updated,
            BoardActivityActorKinds.AGENT,
            "task_submitted",
            BoardActivityTargetTypes.TASK,
            $"task-{updated.Id}",
            $"工单 #{updated.Id} 已提交交付进入合并队列",
            $"task_merge_queued:{updated.Id}");
        return updated;
    }

    public TaskItem MarkDeliveredOnBranch(
        long taskId,
        string branchCommitHash,
        string? completionSummary,
        string? walkthroughDocPath = null,
        string? walkthroughContent = null,
        IEnumerable<string>? changedFiles = null,
        bool allowWorkflowEngineCaller = false)
    {
        string? validatedWalkthroughPath = PrepareAndValidateWalkthroughForClosure(taskId, walkthroughDocPath, walkthroughContent);
        List<string>? normalizedChangedFiles = NormalizeChangedFiles(changedFiles);

        TaskItem updated;
        List<TaskItem> readyManualTasks;
        lock (_mutationLock)
        {
            _pendingHumanActionNotifications.Clear();
            try
            {
                IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
                Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
                TaskItem task = RequireTask(taskById, taskId);
                EnsureNotManualExecutionMode(task, "分支交付");
                EnsureNotWorkflowApprovalWaiting(task, "分支交付");
                if (!allowWorkflowEngineCaller)
                {
                    EnsureNotActiveWorkflowLegacyLifecycle(task, "分支交付");
                }
                if (!TaskStateMachine.CanSubmitForMerge(task.Status))
                {
                    throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {task.Status}，不能标记分支交付完成。");
                }

                DateTimeOffset now = DateTimeOffset.UtcNow;
                task.Status = Enum_TaskStatus.Done;
                task.DeliveredBranchHash = branchCommitHash.Trim();
                if (!string.IsNullOrWhiteSpace(completionSummary))
                {
                    task.CompletionSummary = completionSummary.Trim();
                }
                if (!string.IsNullOrWhiteSpace(validatedWalkthroughPath))
                {
                    task.WalkthroughDocPath = validatedWalkthroughPath;
                }
                if (normalizedChangedFiles is not null)
                {
                    task.ChangedFiles = normalizedChangedFiles;
                }

                task.LastError = null;
                task.LastMergeConflictBaseHash = null;
                task.UpstreamConflictRetryCount = 0;
                ClearWaitingFields(task);
                task.UpdatedAtUtc = now;
                task.CompletedAtUtc = now;

                _repository.ExecuteInTransaction(() =>
                {
                    _repository.UpdateTask(task);
                    bool hasBranch = !string.IsNullOrWhiteSpace(task.BranchName);
                    _repository.RecordStageTransition(task.Id, task.Status, now, hasBranch ? "分支独立交付完成" : "工作区独立交付完成");
                    string shortHash = task.DeliveredBranchHash[..Math.Min(12, task.DeliveredBranchHash.Length)];
                    string deliveredMessage = hasBranch
                        ? $"已完成开发并保留在分支 {task.BranchName!.Trim()}（提交：{shortHash}），等待母单或人工验收。"
                        : $"已完成开发并保留在独立隔离工作区（快照：{shortHash}），等待母单或人工验收。";
                    _repository.AppendEvent(
                        task.Id,
                        Enum_EventKind.BranchDelivered,
                        deliveredMessage,
                        task.CompletionSummary);
                    _governanceService?.ClosePendingScopeRevisionsOnTerminalUnderTransaction(
                        task.Id,
                        hasBranch ? "工单已分支交付完成（Done）" : "工单已独立交付完成（Done）");
                    UnlockEligibleDependentsUnderLock(allTasks, taskById, now);
                });
                updated = task;
                readyManualTasks = DrainPendingHumanActionNotificationsUnderLock();
            }
            catch
            {
                _pendingHumanActionNotifications.Clear();
                throw;
            }
        }

        _knowledgeService?.TryIndexTaskQuietly(updated);
        DispatchHumanActionReadyNotifications(readyManualTasks);
        PublishTaskActivity(
            updated,
            BoardActivityActorKinds.AGENT,
            "task_delivered",
            BoardActivityTargetTypes.TASK,
            $"task-{updated.Id}",
            !string.IsNullOrWhiteSpace(updated.BranchName)
                ? $"工单 #{updated.Id} 已完成分支交付"
                : $"工单 #{updated.Id} 已完成独立交付",
            $"task_done:{updated.Id}");
        return updated;
    }

    public TaskItem? PeekNextMergeTask()
    {
        return PeekNextMergeTask(isFastMergeSelector: null, canBypassMergeLock: null);
    }

    public TaskItem? PeekNextMergeTask(
        Func<TaskItem, bool>? isFastMergeSelector,
        Func<TaskItem, TaskItem, bool>? canBypassMergeLock)
    {
        IReadOnlyList<TaskItem> tasks = _repository.GetAllTasks();
        long? lockTaskId = _runtimeController.MergeLockTaskId;
        if (lockTaskId.HasValue)
        {
            TaskItem? owner = tasks.FirstOrDefault(task => task.Id == lockTaskId.Value);
            bool ownerCanStillMerge = owner is not null &&
                                      !owner.IsArchived &&
                                      owner.Status is Enum_TaskStatus.Running
                                          or Enum_TaskStatus.MergeQueued
                                          or Enum_TaskStatus.Queued
                                          or Enum_TaskStatus.Waiting;
            if (!ownerCanStillMerge)
            {
                _runtimeController.ClearMergeLockIfHeldBy(lockTaskId.Value);
            }
            else if (owner!.Status == Enum_TaskStatus.MergeQueued)
            {
                return owner;
            }
            else if (canBypassMergeLock is not null)
            {
                foreach (TaskItem candidate in OrderMergeCandidates(tasks, isFastMergeSelector))
                {
                    if (candidate.Id != owner.Id && canBypassMergeLock(owner, candidate))
                    {
                        return candidate;
                    }
                }

                return null;
            }
            else
            {
                return null;
            }
        }

        return OrderMergeCandidates(tasks, isFastMergeSelector).FirstOrDefault();
    }

    public IReadOnlyList<TaskItem> GetOrderedMergeQueue(Func<TaskItem, bool>? isFastMergeSelector = null)
    {
        IReadOnlyList<TaskItem> tasks = _repository.GetAllTasks();
        long? lockTaskId = _runtimeController.MergeLockTaskId;
        List<TaskItem> ordered = OrderMergeCandidates(tasks, isFastMergeSelector).ToList();
        if (lockTaskId.HasValue)
        {
            int lockIdx = ordered.FindIndex(item => item.Id == lockTaskId.Value);
            if (lockIdx > 0)
            {
                TaskItem lockedTask = ordered[lockIdx];
                ordered.RemoveAt(lockIdx);
                ordered.Insert(0, lockedTask);
            }
        }
        return ordered;
    }

    public int CountMatchingTasks(TaskFilterQuery? filter)
    {
        TaskFilterQuery countQuery = filter is null
            ? new TaskFilterQuery()
            : new TaskFilterQuery
            {
                Status = filter.Status,
                ActiveOnly = filter.ActiveOnly,
                FromUtc = filter.FromUtc,
                ToUtc = filter.ToUtc,
                FilterTerminalOnly = filter.FilterTerminalOnly,
                SearchText = filter.SearchText,
                TagIds = filter.TagIds,
                IncludeChildTags = filter.IncludeChildTags,
                ParentTaskId = filter.ParentTaskId,
                IncludeArchived = filter.IncludeArchived,
                ArchivedOnly = filter.ArchivedOnly
            };
        return TaskFilterMatcher.Apply(_repository.GetAllTasks(), countQuery, _tagService).Count;
    }

    private static IOrderedEnumerable<TaskItem> OrderMergeCandidates(
        IReadOnlyList<TaskItem> tasks,
        Func<TaskItem, bool>? isFastMergeSelector = null)
    {
        return tasks
            .Where(task => task.Status == Enum_TaskStatus.MergeQueued && !task.IsArchived)
            .OrderByDescending(task => task.RetryCount > 0 || task.UpstreamConflictRetryCount > 0 ? 1 : 0)
            .ThenByDescending(task => task.UpstreamConflictRetryCount + task.RetryCount)
            .ThenByDescending(task => isFastMergeSelector is not null && isFastMergeSelector(task) ? 1 : 0)
            .ThenByDescending(task => task.Priority)
            .ThenBy(task => task.UpdatedAtUtc);
    }

    public bool HasPendingMergeTasks()
    {
        if (_runtimeController.ActiveMergeTaskId.HasValue)
        {
            return true;
        }

        IReadOnlyList<TaskItem> tasks = _repository.GetAllTasks();
        long? lockTaskId = _runtimeController.MergeLockTaskId;
        if (lockTaskId.HasValue)
        {
            TaskItem? owner = tasks.FirstOrDefault(task => task.Id == lockTaskId.Value);
            bool ownerCanStillMerge = owner is not null &&
                                      !owner.IsArchived &&
                                      owner.Status is Enum_TaskStatus.Running
                                          or Enum_TaskStatus.MergeQueued
                                          or Enum_TaskStatus.Queued
                                          or Enum_TaskStatus.Waiting;
            if (ownerCanStillMerge)
            {
                return true;
            }

            _runtimeController.ClearMergeLockIfHeldBy(lockTaskId.Value);
        }

        return tasks.Any(task => !task.IsArchived && task.Status == Enum_TaskStatus.MergeQueued);
    }

    /// <summary>
    /// 判定合并队列当前是否存在可执行的工作（正在合入中、无锁下有待合入单，或独占锁持有者已回到 MergeQueued）。
    /// 独占锁持有者在 Running/Queued/Waiting 修复期间返回 false，允许其他工单继续使用测试队列而不空转。
    /// </summary>
    public bool HasExecutableMergeWork()
    {
        if (_runtimeController.ActiveMergeTaskId.HasValue)
        {
            // 隔离工作区模式下，在途合并若已完成测试验证、正纯等待外部 LLM Diff 审查，则不抢占本地测试队列槽位；
            // InPlaceBackup 单工作区模式保持严格独占互斥。
            if (_runtimeController.IsMergeWaitingExternalReview && !_runtimeController.UsesInPlaceWorkspace)
            {
                return false;
            }

            return true;
        }

        return PeekNextMergeTask() is not null;
    }

    public TaskItem MarkMergeSucceeded(
        long taskId,
        string mergedCommitHash,
        string? detail = null,
        bool clearWorktreeLocation = false,
        IEnumerable<string>? changedFiles = null)
    {
        string? validatedWalkthroughPath = PrepareAndValidateWalkthroughForClosure(taskId);
        List<string>? normalizedChangedFiles = NormalizeChangedFiles(changedFiles);

        TaskItem updated;
        List<TaskItem> readyManualTasks;
        lock (_mutationLock)
        {
            _pendingHumanActionNotifications.Clear();
            try
            {
                IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
                Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
                TaskItem task = RequireTask(taskById, taskId);

                DateTimeOffset now = DateTimeOffset.UtcNow;
                task.Status = Enum_TaskStatus.Done;
                task.MergedCommitHash = mergedCommitHash;
                if (!string.IsNullOrWhiteSpace(validatedWalkthroughPath))
                {
                    task.WalkthroughDocPath = validatedWalkthroughPath;
                }
                if (normalizedChangedFiles is not null)
                {
                    task.ChangedFiles = normalizedChangedFiles;
                }
                if (clearWorktreeLocation)
                {
                    task.WorktreePath = null;
                }
                task.LastError = null;
                task.LastMergeConflictBaseHash = null;
                task.UpstreamConflictRetryCount = 0;
                ClearWaitingFields(task);
                task.UpdatedAtUtc = now;
                task.CompletedAtUtc = now;

                _repository.ExecuteInTransaction(() =>
                {
                    _repository.UpdateTask(task);
                    _repository.RecordStageTransition(task.Id, task.Status, now, "合入主分支完成");
                    _repository.AppendEvent(
                        task.Id,
                        Enum_EventKind.MergeSucceeded,
                        $"已合入主分支并推送，提交哈希：{mergedCommitHash}",
                        CapEventDetail(detail));
                    _governanceService?.ClosePendingScopeRevisionsOnTerminalUnderTransaction(task.Id, "工单已合入主分支完成（Done）");

                    UnlockEligibleDependentsUnderLock(allTasks, taskById, now);
                });
                updated = task;
                readyManualTasks = DrainPendingHumanActionNotificationsUnderLock();
            }
            catch
            {
                _pendingHumanActionNotifications.Clear();
                throw;
            }
        }

        _runtimeController.ClearMergeLockIfHeldBy(updated.Id);
        _knowledgeService?.TryIndexTaskQuietly(updated);
        DispatchHumanActionReadyNotifications(readyManualTasks);
        NotifyRootTaskCompletedToCreator(updated, merged: true);
        PublishTaskActivity(
            updated,
            BoardActivityActorKinds.WORKFLOW,
            "task_merged",
            BoardActivityTargetTypes.TASK,
            $"task-{updated.Id}",
            $"工单 #{updated.Id} 已验证合并至主分支",
            $"task_done:{updated.Id}");
        return updated;
    }

    public MergeRetryOutcome MarkMergeRetryNeededWithOutcome(
        long taskId,
        string failureReason,
        string? outputLog,
        Enum_MergeFailureKind failureKind,
        string? baseHeadHash)
    {
        MergeRetryOutcome outcome;
        lock (_mutationLock)
        {
            TaskItem task = RequireTask(taskId);
            DateTimeOffset now = DateTimeOffset.UtcNow;
            string? normalizedBaseHash = string.IsNullOrWhiteSpace(baseHeadHash) ? null : baseHeadHash.Trim();

            bool isUpstreamConflict = false;
            if (failureKind == Enum_MergeFailureKind.RebaseConflict)
            {
                if (normalizedBaseHash is not null &&
                    !string.Equals(task.LastMergeConflictBaseHash, normalizedBaseHash, StringComparison.OrdinalIgnoreCase))
                {
                    isUpstreamConflict = true;
                    task.LastMergeConflictBaseHash = normalizedBaseHash;
                }
            }
            else if (failureKind == Enum_MergeFailureKind.PushRejected)
            {
                isUpstreamConflict = true;
                task.LastMergeConflictBaseHash = null;
            }
            else if (failureKind == Enum_MergeFailureKind.VerifyFailed)
            {
                task.LastMergeConflictBaseHash = null;
            }

            bool canAutoRetry;
            bool countedAsFailure;
            string stageNote;
            string eventMessage;

            if (failureKind == Enum_MergeFailureKind.TransientNetworkFailed)
            {
                countedAsFailure = false;
                canAutoRetry = false;
                stageNote = "远端推送/提交遇瞬时网络故障待恢复";
                eventMessage = $"远端推送/提交遇纯网络故障（自动退避重试耗尽，不计入代码修复失败次数，不会拉起 LLM 修复会话；请待网络恢复后重试合入）：{failureReason}";
            }
            else if (failureKind == Enum_MergeFailureKind.DeliveryVerificationFailed)
            {
                task.RetryCount++;
                countedAsFailure = true;
                canAutoRetry = false;
                stageNote = task.ParentTaskId.HasValue
                    ? "交付范围或字节校验失败待父单审核"
                    : "交付范围或字节校验失败需人工介入";
                eventMessage = task.ParentTaskId.HasValue
                    ? $"交付校验未通过（不自动循环修复，已升级至父单 #{task.ParentTaskId.Value} 审核）：{failureReason}"
                    : $"交付校验未通过（不自动循环修复，请人工复核）：{failureReason}";
            }
            else if (isUpstreamConflict)
            {
                task.UpstreamConflictRetryCount++;
                countedAsFailure = false;
                bool withinLimit = _config.MaxUpstreamConflictRetries == 0 ||
                                   task.UpstreamConflictRetryCount <= _config.MaxUpstreamConflictRetries;
                canAutoRetry = withinLimit;
                stageNote = canAutoRetry ? "上游主干推进冲突退回修复（不计入失败次数）" : "上游主干推进冲突超上限需人工介入";

                string conflictLabel = failureKind == Enum_MergeFailureKind.PushRejected
                    ? "上游主干已推进导致推送被拒"
                    : "上游主干推进导致变基冲突";
                string limitSuffix = _config.MaxUpstreamConflictRetries > 0
                    ? $"/{_config.MaxUpstreamConflictRetries}"
                    : string.Empty;
                eventMessage = canAutoRetry
                    ? $"{conflictLabel}（不计入失败次数，上游冲突第 {task.UpstreamConflictRetryCount}{limitSuffix} 次，当前失败计数 {task.RetryCount}/{_config.MaxMergeRetries}），已退回修复：{failureReason}"
                    : $"{conflictLabel}且超过保护上限（{_config.MaxUpstreamConflictRetries} 次），需人工介入：{failureReason}";
            }
            else
            {
                task.RetryCount++;
                countedAsFailure = true;
                canAutoRetry = task.RetryCount <= _config.MaxMergeRetries;
                stageNote = canAutoRetry ? "合入失败退回修复" : "合入失败超上限需人工介入";
                eventMessage = canAutoRetry
                    ? $"合入或验证失败（第 {task.RetryCount}/{_config.MaxMergeRetries} 次重试），已退回修复：{failureReason}"
                    : $"合入或验证失败且超过重试上限（{_config.MaxMergeRetries} 次），需人工介入：{failureReason}";
            }

            task.LastError = failureReason;
            task.UpdatedAtUtc = now;
            task.Status = canAutoRetry ? Enum_TaskStatus.Running : Enum_TaskStatus.Failed;

            bool isConflictFailure = failureKind is Enum_MergeFailureKind.RebaseConflict or Enum_MergeFailureKind.PushRejected;
            if (canAutoRetry && isConflictFailure)
            {
                _runtimeController.SetMergeLockTaskId(task.Id);
                eventMessage = $"{eventMessage}（已独占合并队列，暂停其他工单合入，直至本单合入成功或转为需介入）";
            }
            else if (!canAutoRetry)
            {
                _runtimeController.ClearMergeLockIfHeldBy(task.Id);
            }

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.RecordStageTransition(task.Id, task.Status, now, stageNote);
                Enum_EventKind kind = failureKind == Enum_MergeFailureKind.DeliveryVerificationFailed
                    ? Enum_EventKind.DeliveryMismatch
                    : (canAutoRetry ? Enum_EventKind.MergeRetried : Enum_EventKind.MergeFailed);
                _repository.AppendEvent(task.Id, kind, eventMessage, CapEventDetail(outputLog, BoardCoreConsts.MAX_FAILURE_EVENT_DETAIL_CHARS));
            });

            outcome = new MergeRetryOutcome
            {
                Task = task,
                FailureKind = failureKind,
                CountedAsFailure = countedAsFailure,
                IsUpstreamConflict = isUpstreamConflict
            };
        }

        if (outcome.Task.Status == Enum_TaskStatus.Failed)
        {
            bool isDeliveryVerification = failureKind == Enum_MergeFailureKind.DeliveryVerificationFailed;
            bool isTransientNetwork = failureKind == Enum_MergeFailureKind.TransientNetworkFailed;
            string escalationKind = isDeliveryVerification
                ? "DeliveryVerificationFailed"
                : (isTransientNetwork ? "TransientNetworkFailed" : "MergeFailed");
            string escalationMessage = isDeliveryVerification
                ? $"子工单 #{outcome.Task.Id}《{outcome.Task.Title}》交付校验失败需要审核：{failureReason}"
                : isTransientNetwork
                    ? $"子工单 #{outcome.Task.Id}《{outcome.Task.Title}》远端推送/提交遇纯网络故障（代码无异常，未拉起修复会话）：{failureReason}"
                    : $"子工单 #{outcome.Task.Id}《{outcome.Task.Title}》合并失败需要介入：{failureReason}";
            _governanceService?.NotifyParentEscalation(
                outcome.Task,
                escalationMessage,
                escalationKind: escalationKind,
                reason: failureReason);
        }

        PublishTaskActivity(
            outcome.Task,
            BoardActivityActorKinds.WORKFLOW,
            "task_merge_failed",
            BoardActivityTargetTypes.TASK,
            $"task-{outcome.Task.Id}",
            $"工单 #{outcome.Task.Id} 合并或验证未通过：{failureReason}",
            $"task_merge_failed:{outcome.Task.Id}");
        return outcome;
    }

    public TaskItem MarkBlockedOrFailed(long taskId, string reason, bool isBlockedReport)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            TaskItem task = RequireTask(taskId);
            EnsureNotWorkflowApprovalWaiting(task, isBlockedReport ? "上报阻塞" : "标记失败");
            DateTimeOffset now = DateTimeOffset.UtcNow;
            task.Status = Enum_TaskStatus.Failed;
            task.LastError = reason.Trim();
            ClearWaitingFields(task);
            task.UpdatedAtUtc = now;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.RecordStageTransition(task.Id, task.Status, now, isBlockedReport ? "主动上报阻塞" : "执行异常失败");
                Enum_EventKind kind = isBlockedReport ? Enum_EventKind.BlockedReported : Enum_EventKind.SystemNotice;
                _repository.AppendEvent(task.Id, kind, task.LastError);
            });
            updated = task;
        }

        _runtimeController.ClearMergeLockIfHeldBy(updated.Id);
        _governanceService?.NotifyParentEscalation(
            updated,
            $"子工单 #{updated.Id}《{updated.Title}》已标记失败：{updated.LastError}",
            escalationKind: isBlockedReport ? "ChildBlocked" : "ChildFailed",
            reason: updated.LastError);
        PublishTaskActivity(
            updated,
            BoardActivityActorKinds.AGENT,
            "task_failed",
            BoardActivityTargetTypes.TASK,
            $"task-{updated.Id}",
            $"工单 #{updated.Id} {(isBlockedReport ? "上报阻塞" : "执行失败")}：{updated.LastError}",
            $"task_failed:{updated.Id}");
        return updated;
    }

    public void AppendTaskNotice(long taskId, string message, string? detail = null)
    {
        lock (_mutationLock)
        {
            _repository.AppendEvent(taskId, Enum_EventKind.SystemNotice, message, detail);
        }

        _notifier.NotifyChanged($"task_notice:{taskId}");
    }

    public void RegisterAssociatedSession(
        long taskId,
        string sessionId,
        string? notice = null,
        string? adapterName = null,
        string? purpose = null,
        string? orchestratorTokenHash = null)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return;
        }

        string trimmed = sessionId.Trim();
        lock (_mutationLock)
        {
            TaskItem? task = _repository.GetTask(taskId);
            if (task is null)
            {
                return;
            }

            string resolvedAdapter = string.IsNullOrWhiteSpace(adapterName) ? task.AdapterName : adapterName.Trim();
            string? normalizedPurpose = string.IsNullOrWhiteSpace(purpose) ? null : purpose.Trim();
            DateTimeOffset now = DateTimeOffset.UtcNow;
            RecordAssociatedSession(task, trimmed);
            EnsureSessionRecord(task, trimmed, resolvedAdapter, task.Model, stepId: null, now, normalizedPurpose, orchestratorTokenHash);
            task.UpdatedAtUtc = now;
            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                if (!string.IsNullOrWhiteSpace(notice))
                {
                    _repository.AppendEvent(task.Id, Enum_EventKind.SystemNotice, notice.Trim(), $"SessionId={trimmed}");
                }
            });
        }

        _notifier.NotifyChanged($"task_session_associated:{taskId}");
    }

    public TaskItem AttachExistingSession(
        AttachSessionTaskRequest request,
        string resolvedTitle,
        string? baselineCommitHash)
    {
        if (string.IsNullOrWhiteSpace(request.SessionId))
        {
            throw new ArgumentException("现有会话 ID 不能为空。", nameof(request));
        }

        string title = string.IsNullOrWhiteSpace(resolvedTitle)
            ? $"外部会话 {request.SessionId[..Math.Min(8, request.SessionId.Length)]}"
            : resolvedTitle.Trim();
        ValidateTitleAndPriority(title, request.Priority);

        TaskItem created;
        lock (_mutationLock)
        {
            DateTimeOffset now = DateTimeOffset.UtcNow;
            string adapterName = string.IsNullOrWhiteSpace(request.AdapterName)
                ? _config.DefaultAdapter
                : request.AdapterName.Trim();

            created = new TaskItem
            {
                Title = title,
                Description = request.Description.Trim(),
                Priority = request.Priority,
                ExecutionMode = Enum_ExecutionMode.ExternalSession,
                Status = Enum_TaskStatus.Running,
                AutoMerge = false,
                AdapterName = adapterName,
                Model = _config.DefaultModel,
                VerifyPreset = BoardCoreConsts.VERIFY_PRESET_SKIP,
                SessionId = request.SessionId.Trim(),
                SessionTitle = title,
                SessionIds = [request.SessionId.Trim()],
                SessionRecords = [new TaskSessionRecord(request.SessionId.Trim(), adapterName, _config.DefaultModel, null, now)],
                BaselineCommitHash = string.IsNullOrWhiteSpace(baselineCommitHash) ? null : baselineCommitHash.Trim(),
                AutoCompleteOnIdlePush = request.AutoCompleteOnIdlePush,
                CreatedAtUtc = now,
                UpdatedAtUtc = now
            };

            _repository.ExecuteInTransaction(() =>
            {
                _repository.InsertTask(created);
                string autoPart = created.AutoCompleteOnIdlePush
                    ? "已开启自动监听（会话空闲且主分支出现新提交时自动标记完成）。"
                    : "等待人工点击“标记已完成”或由会话主动回报完成。";
                string baselinePart = string.IsNullOrWhiteSpace(created.BaselineCommitHash)
                    ? "无"
                    : created.BaselineCommitHash[..Math.Min(12, created.BaselineCommitHash.Length)];
                _repository.AppendEvent(
                    created.Id,
                    Enum_EventKind.SessionStarted,
                    $"已基于现有会话创建追踪工单：{created.SessionId}",
                    $"Adapter={created.AdapterName}; BaselineCommit={baselinePart}; {autoPart}");
            });
        }

        _notifier.NotifyChanged($"task_attached:{created.Id}");
        return created;
    }

    public TaskItem MarkCompletedManually(
        long taskId,
        string? commitHash,
        string? completionSummary,
        bool autoDetected = false,
        string? walkthroughDocPath = null,
        string? walkthroughContent = null,
        bool skipParentAuditValidation = false,
        string? parentCandidateFingerprint = null)
    {
        if (!skipParentAuditValidation && _governanceService is not null)
        {
            IReadOnlyList<TaskItem> preTasks = _repository.GetAllTasks();
            TaskItem preTask = RequireTask(preTasks.ToDictionary(item => item.Id), taskId);
            if (preTask.ExecutionMode != Enum_ExecutionMode.Manual)
            {
                List<TaskItem> preSubtasks = preTasks.Where(t => t.ParentTaskId == taskId).ToList();
                _governanceService.ValidateParentAuditForClosure(preTask, preSubtasks, parentCandidateFingerprint);
            }
        }

        string? validatedWalkthroughPath = PrepareAndValidateWalkthroughForClosure(taskId, walkthroughDocPath, walkthroughContent);

        TaskItem updated;
        List<TaskItem> readyManualTasks;
        lock (_mutationLock)
        {
            _pendingHumanActionNotifications.Clear();
            try
            {
                IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
                Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
                TaskItem task = RequireTask(taskById, taskId);
                EnsureNotWorkflowApprovalWaiting(task, "手动标记完成");

                if (!TaskStateMachine.CanMarkCompletedManually(task.Status))
                {
                    throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {task.Status}，不能直接标记为已完成。");
                }

                if (!skipParentAuditValidation && _governanceService is not null && task.ExecutionMode != Enum_ExecutionMode.Manual)
                {
                    List<TaskItem> subtasks = allTasks.Where(t => t.ParentTaskId == taskId).ToList();
                    _governanceService.ValidateParentAuditForClosure(task, subtasks, parentCandidateFingerprint);
                }

                DateTimeOffset now = DateTimeOffset.UtcNow;
                task.Status = Enum_TaskStatus.Done;
                if (!string.IsNullOrWhiteSpace(commitHash))
                {
                    task.MergedCommitHash = commitHash.Trim();
                }

                if (!string.IsNullOrWhiteSpace(completionSummary))
                {
                    task.CompletionSummary = completionSummary.Trim();
                }
                if (!string.IsNullOrWhiteSpace(validatedWalkthroughPath))
                {
                    task.WalkthroughDocPath = validatedWalkthroughPath;
                }

                task.LastError = null;
                ClearWaitingFields(task);
                task.UpdatedAtUtc = now;
                task.CompletedAtUtc = now;

                _repository.ExecuteInTransaction(() =>
                {
                    _repository.UpdateTask(task);
                    _repository.RecordStageTransition(task.Id, task.Status, now, autoDetected ? "外部会话自动检测完成" : "人工标记完成");
                    string hashPart = string.IsNullOrWhiteSpace(task.MergedCommitHash)
                        ? "无"
                        : task.MergedCommitHash[..Math.Min(12, task.MergedCommitHash.Length)];
                    string msg = autoDetected
                        ? $"已自动监听到外部会话完成并推送主分支（提交：{hashPart}），标记为已完成并解锁下游工单。"
                        : task.ExecutionMode == Enum_ExecutionMode.Manual
                            ? $"【人工参与】工单已由人工确认完成（提交：{hashPart}），并解锁所有下游依赖工单。"
                            : $"已手动标记为已完成（提交：{hashPart}），并解锁所有下游依赖工单。";
                    _repository.AppendEvent(task.Id, Enum_EventKind.MergeSucceeded, msg, task.CompletionSummary);
                    _governanceService?.ClosePendingScopeRevisionsOnTerminalUnderTransaction(
                        task.Id,
                        autoDetected ? "外部会话自动检测完成（Done）" : "工单已手动标记完成（Done）");

                    UnlockEligibleDependentsUnderLock(allTasks, taskById, now);
                });

                updated = task;
                readyManualTasks = DrainPendingHumanActionNotificationsUnderLock();
            }
            catch
            {
                _pendingHumanActionNotifications.Clear();
                throw;
            }
        }

        _runtimeController.ClearMergeLockIfHeldBy(updated.Id);
        _knowledgeService?.TryIndexTaskQuietly(updated);
        DispatchHumanActionReadyNotifications(readyManualTasks);
        NotifyRootTaskCompletedToCreator(updated, merged: false);
        PublishTaskActivity(
            updated,
            autoDetected ? BoardActivityActorKinds.AGENT : BoardActivityActorKinds.HUMAN,
            "task_completed",
            BoardActivityTargetTypes.TASK,
            $"task-{updated.Id}",
            $"工单 #{updated.Id} 已标记完成",
            $"task_done:{updated.Id}");
        return updated;
    }

    private void NotifyRootTaskCompletedToCreator(TaskItem task, bool merged)
    {
        if (_governanceService is null
            || task.ParentTaskId.HasValue
            || string.IsNullOrWhiteSpace(task.CreatorSessionId))
        {
            return;
        }

        string creatorSid = task.CreatorSessionId.Trim();
        if (!string.IsNullOrWhiteSpace(task.SessionId)
            && string.Equals(creatorSid, task.SessionId.Trim(), StringComparison.OrdinalIgnoreCase))
        {
            return;
        }

        string hashPreview = string.IsNullOrWhiteSpace(task.MergedCommitHash)
            ? "无"
            : task.MergedCommitHash.Trim()[..Math.Min(12, task.MergedCommitHash.Trim().Length)];
        string actionDesc = merged ? $"已验证并合入主分支（提交：{hashPreview}）" : $"已完成（提交：{hashPreview}）";
        string summary = $"工单 #{task.Id}《{task.Title}》{actionDesc}。";
        string? reason = !string.IsNullOrWhiteSpace(task.CompletionSummary)
            ? task.CompletionSummary
            : (string.IsNullOrWhiteSpace(task.MergedCommitHash) ? null : $"MergedCommit={task.MergedCommitHash}");

        _governanceService.NotifyParentEscalation(
            task,
            summary,
            escalationKind: "ROOT_TASK_COMPLETED",
            reason: reason,
            eventGroup: "root_terminal",
            correlationId: $"done:{task.Id}:{hashPreview}");
    }

    public IReadOnlyList<TaskItem> GetActiveExternalSessionTasks()
    {
        return _repository.GetAllTasks()
            .Where(item => item.ExecutionMode == Enum_ExecutionMode.ExternalSession &&
                           item.Status == Enum_TaskStatus.Running &&
                           !string.IsNullOrWhiteSpace(item.SessionId))
            .ToList();
    }

    public IReadOnlyList<TaskItem> GetActiveManagedSessionTasks()
    {
        return _repository.GetAllTasks()
            .Where(item => item.ExecutionMode != Enum_ExecutionMode.ExternalSession &&
                           item.Status is Enum_TaskStatus.Running or Enum_TaskStatus.Planning &&
                           !string.IsNullOrWhiteSpace(item.SessionId))
            .ToList();
    }

    public IReadOnlyList<TaskItem> GetActiveManagedExecutionTasks()
    {
        List<TaskItem> active = _repository.GetAllTasks()
            .Where(item => item.ExecutionMode != Enum_ExecutionMode.ExternalSession &&
                           item.Status is Enum_TaskStatus.Running or Enum_TaskStatus.Planning)
            .ToList();
        foreach (TaskItem item in active)
        {
            HydrateSessionReadOnlyFlag(item, events: null, allowEventFallback: true);
        }
        return active;
    }

    public IReadOnlyList<TaskItem> GetWaitingTasks()
    {
        return _repository.GetAllTasks()
            .Where(item => item.Status == Enum_TaskStatus.Waiting)
            .ToList();
    }

    public TaskItem BeginWaitingForTasks(
        long callerTaskId,
        IReadOnlyList<long> targetTaskIds,
        Enum_WaitMode mode,
        int? timeoutSeconds,
        string? reason)
    {
        int minWaitSeconds = BoardCoreConsts.MIN_WAIT_TIMEOUT_SECONDS;
        int requestedWaitSeconds = timeoutSeconds ?? _config.DefaultWaitTimeoutSeconds;
        int clampedTimeout = _config.MaxWaitTimeoutSeconds > 0
            ? Math.Clamp(
                requestedWaitSeconds,
                minWaitSeconds,
                Math.Max(minWaitSeconds, _config.MaxWaitTimeoutSeconds))
            : Math.Max(minWaitSeconds, requestedWaitSeconds);

        TaskItem updated;
        lock (_mutationLock)
        {
            IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
            TaskItem caller = RequireTask(taskById, callerTaskId);
            if (caller.Status == Enum_TaskStatus.Waiting && caller.WaitKind == Enum_WaitKind.WorkflowApproval)
            {
                throw new InvalidOperationException($"工单 #{callerTaskId} 正在等待工作流审批（WorkflowApproval），禁止通过协作等待覆盖。");
            }
            if (caller.Status == Enum_TaskStatus.Waiting && caller.WaitKind == Enum_WaitKind.UserPaused)
            {
                throw new InvalidOperationException($"工单 #{callerTaskId} 当前处于休眠挂起状态（UserPaused），禁止通过协作等待覆盖。");
            }
            if (!TaskStateMachine.CanEnterWaiting(caller.Status))
            {
                throw new InvalidOperationException($"工单 #{callerTaskId} 当前状态为 {caller.Status}，不能进入等待状态。");
            }

            List<long> distinctTargets = targetTaskIds.Distinct().Where(id => id != callerTaskId).ToList();
            foreach (long targetId in distinctTargets)
            {
                if (!taskById.ContainsKey(targetId))
                {
                    throw new KeyNotFoundException($"等待目标工单 #{targetId} 不存在。");
                }
            }

            DateTimeOffset now = DateTimeOffset.UtcNow;
            if (caller.Status != Enum_TaskStatus.Waiting)
            {
                caller.WaitResumeStatus = caller.Status;
            }
            caller.Status = Enum_TaskStatus.Waiting;
            caller.WaitKind = Enum_WaitKind.Collaboration;
            caller.WaitingSinceUtc = now;
            caller.WaitTimeoutAtUtc = now.AddSeconds(clampedTimeout);
            caller.WaitingForTaskIds = distinctTargets;
            caller.WaitMode = mode;
            caller.WaitReason = string.IsNullOrWhiteSpace(reason) ? null : reason.Trim();
            caller.UpdatedAtUtc = now;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(caller);
                _repository.RecordStageTransition(caller.Id, Enum_TaskStatus.Waiting, now, caller.WaitReason ?? "进入限时等待并释放执行槽");
                string targetDesc = distinctTargets.Count > 0
                    ? string.Join(", ", distinctTargets.Select(id => $"#{id}"))
                    : "信箱消息";
                _repository.AppendEvent(
                    caller.Id,
                    Enum_EventKind.WaitingStarted,
                    $"已进入限时等待（目标：{targetDesc}，模式：{mode}，超时：{clampedTimeout}s），已临时释放并发执行槽。",
                    caller.WaitReason);
            });

            updated = caller;
        }

        _notifier.NotifyChanged($"task_waiting:{updated.Id}");
        return updated;
    }

    public TaskItem ResumeFromWaiting(long taskId, string resumeReason)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            TaskItem task = RequireTask(taskId);
            if (task.Status != Enum_TaskStatus.Waiting)
            {
                return task;
            }

            if (task.WaitKind == Enum_WaitKind.WorkflowApproval)
            {
                throw new InvalidOperationException($"工单 #{taskId} 正在等待工作流审批（WorkflowApproval），禁止通过常规等待唤醒绕过审批门禁。");
            }

            if (task.WaitKind == Enum_WaitKind.UserPaused)
            {
                throw new InvalidOperationException($"工单 #{taskId} 当前处于休眠挂起状态（UserPaused），请通过休眠恢复流程恢复执行。");
            }

            DateTimeOffset now = DateTimeOffset.UtcNow;
            Enum_TaskStatus restoredStatus = task.WaitResumeStatus ?? Enum_TaskStatus.Running;
            task.Status = restoredStatus;
            ClearWaitingFields(task);
            task.UpdatedAtUtc = now;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.RecordStageTransition(task.Id, task.Status, now, resumeReason);
                _repository.AppendEvent(task.Id, Enum_EventKind.WaitingResumed, $"已结束等待并恢复为 {task.Status}：{resumeReason}");
            });

            updated = task;
        }

        _notifier.NotifyChanged($"task_resumed:{updated.Id}");
        return updated;
    }

    public TaskItem BeginWorkflowApprovalWait(long taskId, string? reason = null)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            TaskItem task = RequireTask(taskId);
            if (!TaskStateMachine.CanEnterWaiting(task.Status))
            {
                throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {task.Status}，不能进入工作流审批等待状态。");
            }

            DateTimeOffset now = DateTimeOffset.UtcNow;
            if (task.Status != Enum_TaskStatus.Waiting)
            {
                task.WaitResumeStatus = task.Status;
            }
            task.Status = Enum_TaskStatus.Waiting;
            task.WaitKind = Enum_WaitKind.WorkflowApproval;
            task.WaitingSinceUtc = now;
            task.WaitTimeoutAtUtc = null;
            task.WaitingForTaskIds = [];
            task.WaitReason = string.IsNullOrWhiteSpace(reason) ? "等待工作流审批" : reason.Trim();
            task.UpdatedAtUtc = now;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.RecordStageTransition(task.Id, Enum_TaskStatus.Waiting, now, task.WaitReason);
                _repository.AppendEvent(
                    task.Id,
                    Enum_EventKind.WaitingStarted,
                    $"已进入工作流审批等待（已释放并发执行槽）：{task.WaitReason}");
            });

            updated = task;
        }

        PublishTaskActivity(
            updated,
            BoardActivityActorKinds.WORKFLOW,
            "workflow_approval_waiting",
            BoardActivityTargetTypes.WORKFLOW_STEP,
            $"task-{updated.Id}",
            $"工单 #{updated.Id} 进入工作流人工审批关卡：{updated.WaitReason}",
            $"task_workflow_approval_waiting:{updated.Id}");
        return updated;
    }

    public TaskItem ResumeFromWorkflowApproval(
        long taskId,
        string resumeReason,
        Enum_TaskStatus? targetStatusOverride = null)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            TaskItem task = RequireTask(taskId);
            if (task.Status != Enum_TaskStatus.Waiting || task.WaitKind != Enum_WaitKind.WorkflowApproval)
            {
                throw new InvalidOperationException($"工单 #{taskId} 当前未处于工作流审批等待状态（Status={task.Status}, WaitKind={task.WaitKind}）。");
            }

            DateTimeOffset now = DateTimeOffset.UtcNow;
            Enum_TaskStatus restoredStatus = targetStatusOverride ?? task.WaitResumeStatus ?? Enum_TaskStatus.Running;
            task.Status = restoredStatus;
            ClearWaitingFields(task);
            task.UpdatedAtUtc = now;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.RecordStageTransition(task.Id, task.Status, now, resumeReason);
                _repository.AppendEvent(task.Id, Enum_EventKind.WaitingResumed, $"工作流审批已裁决，状态恢复为 {task.Status}：{resumeReason}");
            });

            updated = task;
        }

        PublishTaskActivity(
            updated,
            BoardActivityActorKinds.HUMAN,
            "workflow_approval_resolved",
            BoardActivityTargetTypes.WORKFLOW_STEP,
            $"task-{updated.Id}",
            $"工单 #{updated.Id} 工作流审批已裁决：{resumeReason}",
            $"task_workflow_approval_resumed:{updated.Id}");
        return updated;
    }

    public TaskItem MarkTaskUserPaused(long taskId, string? reason = null, string? suspendedBy = null)
    {
        TaskItem updated;
        bool transitioned;
        lock (_mutationLock)
        {
            TaskItem task = RequireTask(taskId);
            if (task.ExecutionMode == Enum_ExecutionMode.ExternalSession)
            {
                throw new InvalidOperationException($"工单 #{taskId} 是外部追踪工单（ExternalSession），不支持休眠挂起。");
            }

            if (task.ExecutionMode == Enum_ExecutionMode.Manual)
            {
                throw new InvalidOperationException($"工单 #{taskId} 是【人工参与】类型工单，不占并发执行槽，不支持休眠挂起。");
            }

            if (task.Status == Enum_TaskStatus.Waiting && task.WaitKind == Enum_WaitKind.UserPaused)
            {
                updated = task;
                transitioned = false;
            }
            else
            {
                if (!TaskStateMachine.CanMarkUserPaused(task.Status))
                {
                    throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {task.Status}，仅 Running 或 Planning 状态支持休眠挂起。");
                }

                DateTimeOffset now = DateTimeOffset.UtcNow;
                string normalizedReason = string.IsNullOrWhiteSpace(reason) ? "用户或性能计划主动休眠挂起" : reason.Trim();
                string actorText = string.IsNullOrWhiteSpace(suspendedBy) ? "系统" : suspendedBy.Trim();

                task.WaitResumeStatus = task.Status;
                task.Status = Enum_TaskStatus.Waiting;
                task.WaitKind = Enum_WaitKind.UserPaused;
                task.WaitingSinceUtc = now;
                task.WaitTimeoutAtUtc = null;
                task.WaitingForTaskIds = [];
                task.WaitReason = normalizedReason;
                task.UpdatedAtUtc = now;

                _repository.ExecuteInTransaction(() =>
                {
                    _repository.UpdateTask(task);
                    _repository.RecordStageTransition(task.Id, Enum_TaskStatus.Waiting, now, $"休眠挂起：{normalizedReason}");
                    _repository.AppendEvent(
                        task.Id,
                        Enum_EventKind.WaitingStarted,
                        $"已休眠挂起（来源：{actorText}，挂起前状态：{task.WaitResumeStatus}，已保留工作区与会话上下文）：{normalizedReason}",
                        normalizedReason);
                });

                updated = task;
                transitioned = true;
            }
        }

        if (transitioned)
        {
            _runtimeController.RemoveStaleSessionTaskId(updated.Id);
            _notifier.NotifyChanged($"task_user_paused:{updated.Id}");
        }

        return updated;
    }

    public IReadOnlyList<TaskItem> ListUserPausedTasks()
    {
        return _repository.GetAllTasks()
            .Where(item => !item.IsArchived &&
                           item.ExecutionMode != Enum_ExecutionMode.ExternalSession &&
                           item.Status == Enum_TaskStatus.Waiting &&
                           item.WaitKind == Enum_WaitKind.UserPaused)
            .OrderByDescending(item => item.Priority)
            .ThenBy(item => item.WaitingSinceUtc ?? item.UpdatedAtUtc)
            .ThenBy(item => item.Id)
            .ToList();
    }

    public TaskItem RestoreUserPausedTaskForResume(long taskId, string? reason = null)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            TaskItem task = RequireTask(taskId);
            if (task.Status != Enum_TaskStatus.Waiting || task.WaitKind != Enum_WaitKind.UserPaused)
            {
                throw new InvalidOperationException($"工单 #{taskId} 当前未处于休眠挂起状态（Status={task.Status}, WaitKind={task.WaitKind}）。");
            }

            DateTimeOffset now = DateTimeOffset.UtcNow;
            Enum_TaskStatus restoredStatus = task.WaitResumeStatus is Enum_TaskStatus.Planning or Enum_TaskStatus.Running
                ? task.WaitResumeStatus.Value
                : Enum_TaskStatus.Running;
            string normalizedReason = string.IsNullOrWhiteSpace(reason) ? "休眠恢复继续执行" : reason.Trim();

            task.Status = restoredStatus;
            ClearWaitingFields(task);
            task.UpdatedAtUtc = now;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.RecordStageTransition(task.Id, task.Status, now, $"休眠恢复：{normalizedReason}");
                _repository.AppendEvent(
                    task.Id,
                    Enum_EventKind.WaitingResumed,
                    $"已从休眠挂起恢复为 {task.Status}：{normalizedReason}",
                    normalizedReason);
            });

            updated = task;
        }

        _notifier.NotifyChanged($"task_user_resumed:{updated.Id}");
        return updated;
    }

    public TaskItem RegisterSourceSessionForWrapUp(
        long taskId,
        string sessionId,
        string? sessionTitle = null,
        string? adapterName = null)
        => RegisterSourceSessionForWrapUp(taskId, sessionId, sessionTitle, adapterName, out _, out _, out _);

    public TaskItem RegisterSourceSessionForWrapUp(
        long taskId,
        string sessionId,
        string? sessionTitle,
        string? adapterName,
        out string? issuedOrchestratorToken,
        out string? warning)
        => RegisterSourceSessionForWrapUp(taskId, sessionId, sessionTitle, adapterName, out issuedOrchestratorToken, out warning, out _);

    public TaskItem RegisterSourceSessionForWrapUp(
        long taskId,
        string sessionId,
        string? sessionTitle,
        string? adapterName,
        out string? issuedOrchestratorToken,
        out string? warning,
        out bool preservedWakeExisting)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            throw new ArgumentException("会话 ID 不能为空。", nameof(sessionId));
        }

        TaskItem updated;
        warning = null;
        preservedWakeExisting = false;
        (string plaintextToken, string tokenHash) = OrchestratorTokenHelper.IssueToken();
        issuedOrchestratorToken = plaintextToken;

        lock (_mutationLock)
        {
            IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
            TaskItem task = RequireTask(taskById, taskId);
            if (!TaskStateMachine.CanEditDependencies(task.Status))
            {
                throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {task.Status}，不能登记原设计会话。");
            }

            if (task.ExecutionMode == Enum_ExecutionMode.ExternalSession)
            {
                throw new InvalidOperationException($"工单 #{taskId} 是外部追踪工单，不能改为自动拉起收尾会话模式。");
            }

            string trimmedId = sessionId.Trim();
            string resolvedAdapter = string.IsNullOrWhiteSpace(adapterName) ? task.AdapterName : adapterName.Trim();
            DateTimeOffset now = DateTimeOffset.UtcNow;

            bool isSameBoundWakeSession =
                task.DispatchMode == Enum_SessionDispatchMode.WakeBoundSession &&
                !string.IsNullOrWhiteSpace(task.SessionId) &&
                string.Equals(task.SessionId.Trim(), trimmedId, StringComparison.OrdinalIgnoreCase);

            if (isSameBoundWakeSession)
            {
                preservedWakeExisting = true;
                RecordAssociatedSession(task, trimmedId);
                UpsertSessionRecord(task, trimmedId, resolvedAdapter, task.Model, stepId: null, now, purpose: "OrchestratorBindWait");
            }
            else
            {
                task.DispatchMode = Enum_SessionDispatchMode.CreateNewSession;
                RecordAssociatedSession(task, task.SessionId);
                RecordAssociatedSession(task, trimmedId);
                UpsertSessionRecord(task, trimmedId, resolvedAdapter, task.Model, stepId: null, now, purpose: "SourceDesign");
            }

            task.OrchestratorTokenHash = tokenHash;
            if (!string.IsNullOrWhiteSpace(sessionTitle))
            {
                task.SessionTitle = sessionTitle.Trim();
            }
            task.UpdatedAtUtc = now;

            string? zeroSubtaskWarning = BuildZeroSubtaskPlanOnlyWarning(task, allTasks);
            warning = zeroSubtaskWarning;
            bool preserved = preservedWakeExisting;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.AppendEvent(
                    task.Id,
                    Enum_EventKind.SystemNotice,
                    preserved
                        ? $"工单已绑定原会话唤醒模式（{trimmedId}），重复登记同一会话已保持 WakeBoundSession 模式不被静默降级。"
                        : $"已登记原设计会话：{trimmedId}（全部前置完成后将自动拉起干净的收尾会话，新旧会话均记入本工单下以便一并归档）。",
                    preserved
                        ? $"SessionId={trimmedId}; Adapter={resolvedAdapter}; Purpose=OrchestratorBindWait; PreservedWakeExisting=true"
                        : $"SessionId={trimmedId}; Adapter={resolvedAdapter}; Purpose=SourceDesign");
                if (!string.IsNullOrWhiteSpace(zeroSubtaskWarning))
                {
                    _repository.AppendEvent(task.Id, Enum_EventKind.SystemNotice, zeroSubtaskWarning);
                }
            });

            updated = task;
        }

        _notifier.NotifyChanged($"task_wrapup_session_registered:{updated.Id}");
        return updated;
    }

    public TaskItem BindWaitingSession(long taskId, string sessionId, string? sessionTitle, string? adapterName = null)
        => BindWaitingSession(taskId, sessionId, sessionTitle, adapterName, out _, out _);

    public TaskItem BindWaitingSession(
        long taskId,
        string sessionId,
        string? sessionTitle,
        string? adapterName,
        out string? issuedOrchestratorToken,
        out string? warning)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            throw new ArgumentException("会话 ID 不能为空。", nameof(sessionId));
        }

        TaskItem updated;
        warning = null;
        (string plaintextToken, string tokenHash) = OrchestratorTokenHelper.IssueToken();
        issuedOrchestratorToken = plaintextToken;

        lock (_mutationLock)
        {
            IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
            TaskItem task = RequireTask(taskById, taskId);
            if (!TaskStateMachine.CanEditDependencies(task.Status))
            {
                throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {task.Status}，不能绑定等待唤醒会话。");
            }

            if (task.ExecutionMode == Enum_ExecutionMode.ExternalSession)
            {
                throw new InvalidOperationException($"工单 #{taskId} 是外部追踪工单，不能切换为等待唤醒模式。");
            }

            string trimmedId = sessionId.Trim();
            string resolvedAdapter = !string.IsNullOrWhiteSpace(adapterName)
                ? adapterName.Trim()
                : task.AdapterName;
            DateTimeOffset now = DateTimeOffset.UtcNow;
            task.DispatchMode = Enum_SessionDispatchMode.WakeBoundSession;
            RecordAssociatedSession(task, task.SessionId);
            task.SessionId = trimmedId;
            task.SessionLaunchedReadOnly = false;
            RecordAssociatedSession(task, task.SessionId);
            UpsertSessionRecord(task, trimmedId, resolvedAdapter, task.Model, stepId: null, now, purpose: "OrchestratorBindWait");
            task.OrchestratorTokenHash = tokenHash;
            task.SessionTitle = string.IsNullOrWhiteSpace(sessionTitle)
                ? $"[#{task.Id}][等待唤醒] {task.Title}"
                : sessionTitle.Trim();
            task.UpdatedAtUtc = now;

            string? zeroSubtaskWarning = BuildZeroSubtaskPlanOnlyWarning(task, allTasks);
            warning = zeroSubtaskWarning;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.AppendEvent(
                    task.Id,
                    Enum_EventKind.SystemNotice,
                    $"已绑定现有会话等待唤醒：{task.SessionId}（前置满足后将直接唤醒该会话，不再新开会话）。",
                    $"SessionId={trimmedId}; Adapter={resolvedAdapter}; Purpose=OrchestratorBindWait");
                if (!string.IsNullOrWhiteSpace(zeroSubtaskWarning))
                {
                    _repository.AppendEvent(task.Id, Enum_EventKind.SystemNotice, zeroSubtaskWarning);
                }
            });

            updated = task;
        }

        _notifier.NotifyChanged($"task_wait_bound:{updated.Id}");
        return updated;
    }

    public string? GetPlanOnlyZeroSubtaskWarning(long taskId)
    {
        lock (_mutationLock)
        {
            IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
            TaskItem? task = allTasks.FirstOrDefault(item => item.Id == taskId);
            return task is null ? null : BuildZeroSubtaskPlanOnlyWarning(task, allTasks);
        }
    }

    private static string? BuildZeroSubtaskPlanOnlyWarning(TaskItem task, IReadOnlyList<TaskItem> allTasks)
    {
        if (task.ExecutionMode != Enum_ExecutionMode.PlanOnly)
        {
            return null;
        }

        int activeSubtaskCount = allTasks.Count(t => t.ParentTaskId == task.Id && !t.IsArchived);
        if (activeSubtaskCount > 0)
        {
            return null;
        }

        return $"警告：PlanOnly 工单 #{task.Id} 当前未挂接任何子工单（subtasks == 0），若意图作为父单汇总等待子单完成，请确认子单已正确设置 parentTaskId。";
    }

    public TaskItem SwitchDispatchToNewSession(long taskId)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            TaskItem task = RequireTask(taskId);
            if (TaskStateMachine.IsTerminal(task.Status))
            {
                throw new InvalidOperationException($"工单 #{taskId} 已终结（{task.Status}），不能切换派发模式。");
            }

            task.DispatchMode = Enum_SessionDispatchMode.CreateNewSession;
            task.UpdatedAtUtc = DateTimeOffset.UtcNow;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.AppendEvent(task.Id, Enum_EventKind.SystemNotice, "已切换为“由调度器新开会话启动”模式。");
            });

            updated = task;
        }

        _notifier.NotifyChanged($"task_switch_new_session:{updated.Id}");
        return updated;
    }

    public TaskItem ReturnClaimedTaskToQueued(long taskId, string reason)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
            TaskItem task = RequireTask(taskById, taskId);
            EnsureNotWorkflowApprovalWaiting(task, "回退排队");
            if (TaskStateMachine.IsTerminal(task.Status))
            {
                return task;
            }

            DateTimeOffset now = DateTimeOffset.UtcNow;
            task.Status = AreTaskPrerequisitesSatisfied(task, allTasks, taskById)
                ? Enum_TaskStatus.Queued
                : Enum_TaskStatus.Blocked;
            ClearWaitingFields(task);
            task.UpdatedAtUtc = now;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.RecordStageTransition(task.Id, task.Status, now, "回退排队等待");
                _repository.AppendEvent(task.Id, Enum_EventKind.StatusChanged, reason);
            });

            updated = task;
        }

        _runtimeController.RemoveStaleSessionTaskId(updated.Id);
        _notifier.NotifyChanged($"task_requeued:{updated.Id}");
        return updated;
    }

    /// <summary>
    /// 原子 CAS 孤儿工单回收：
    /// 仅在 <c>_mutationLock</c> 内确认当前仍处于 Running/Planning、未绑定 SessionId、非工作流服务端步骤且不在途派发时，
    /// 才回退为 Queued/Blocked；否则无副作用返回 false，彻底消除巡检持过时快照误回收导致的双会话竞态。
    /// </summary>
    public bool TryReturnOrphanedClaimedTaskToQueued(
        long taskId,
        string reason,
        Func<long, bool>? isInFlightCheck = null)
    {
        TaskItem? updated = null;
        lock (_mutationLock)
        {
            IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
            if (!taskById.TryGetValue(taskId, out TaskItem? task))
            {
                return false;
            }

            if (task.ExecutionMode == Enum_ExecutionMode.ExternalSession ||
                task.Status is not (Enum_TaskStatus.Running or Enum_TaskStatus.Planning) ||
                !string.IsNullOrWhiteSpace(task.SessionId) ||
                (_workflowStateProbe is not null && _workflowStateProbe.IsServerSideStepActive(task.Id)) ||
                (isInFlightCheck is not null && isInFlightCheck(task.Id)))
            {
                return false;
            }

            DateTimeOffset now = DateTimeOffset.UtcNow;
            task.Status = AreTaskPrerequisitesSatisfied(task, allTasks, taskById)
                ? Enum_TaskStatus.Queued
                : Enum_TaskStatus.Blocked;
            ClearWaitingFields(task);
            task.UpdatedAtUtc = now;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.RecordStageTransition(task.Id, task.Status, now, "回退排队等待");
                _repository.AppendEvent(task.Id, Enum_EventKind.StatusChanged, reason);
            });

            updated = task;
        }

        _runtimeController.RemoveStaleSessionTaskId(updated.Id);
        _notifier.NotifyChanged($"task_requeued:{updated.Id}");
        return true;
    }

    public IReadOnlyList<TaskItem> RecoverOrphanedClaimedTasks(
        string reason,
        IReadOnlySet<long>? excludeTaskIds = null)
    {
        List<TaskItem> recovered = [];
        lock (_mutationLock)
        {
            IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
            List<TaskItem> orphans = allTasks
                .Where(item => item.ExecutionMode is not (Enum_ExecutionMode.ExternalSession or Enum_ExecutionMode.Manual) &&
                               item.Status is Enum_TaskStatus.Running or Enum_TaskStatus.Planning &&
                               string.IsNullOrWhiteSpace(item.SessionId) &&
                               (_workflowStateProbe is null || !_workflowStateProbe.IsServerSideStepActive(item.Id)) &&
                               (excludeTaskIds is null || !excludeTaskIds.Contains(item.Id)))
                .ToList();

            if (orphans.Count == 0)
            {
                return recovered;
            }

            DateTimeOffset now = DateTimeOffset.UtcNow;
            _repository.ExecuteInTransaction(() =>
            {
                foreach (TaskItem task in orphans)
                {
                    task.Status = AreTaskPrerequisitesSatisfied(task, allTasks, taskById)
                        ? Enum_TaskStatus.Queued
                        : Enum_TaskStatus.Blocked;
                    ClearWaitingFields(task);
                    task.UpdatedAtUtc = now;
                    _repository.UpdateTask(task);
                    _repository.RecordStageTransition(task.Id, task.Status, now, "自动恢复无会话执行工单");
                    _repository.AppendEvent(task.Id, Enum_EventKind.StatusChanged, reason);
                    recovered.Add(task);
                }
            });
        }

        foreach (TaskItem item in recovered)
        {
            _runtimeController.RemoveStaleSessionTaskId(item.Id);
        }

        if (recovered.Count > 0)
        {
            _notifier.NotifyChanged($"orphan_tasks_recovered:{recovered.Count}");
        }

        return recovered;
    }

    public TaskItem RequeueActiveOrStaleTask(long taskId, string? reason = null)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
            TaskItem task = RequireTask(taskById, taskId);

            if (task.ExecutionMode == Enum_ExecutionMode.ExternalSession)
            {
                throw new InvalidOperationException($"工单 #{taskId} 是外部追踪工单，不支持重置回排队。");
            }

            if (task.ExecutionMode == Enum_ExecutionMode.Manual)
            {
                throw new InvalidOperationException($"工单 #{taskId} 是【人工参与】类型工单，不自动调度 AI 会话，不支持重置回排队。");
            }

            if (task.Status == Enum_TaskStatus.Waiting && task.WaitKind == Enum_WaitKind.WorkflowApproval)
            {
                throw new InvalidOperationException($"工单 #{taskId} 正在等待工作流审批（WorkflowApproval），禁止直接重置回排队绕过审批门禁。");
            }

            if (task.Status is not (Enum_TaskStatus.Running or Enum_TaskStatus.Planning or Enum_TaskStatus.Waiting or Enum_TaskStatus.Failed))
            {
                throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {task.Status}，不支持重置回排队。");
            }

            DateTimeOffset now = DateTimeOffset.UtcNow;
            RecordAssociatedSession(task, task.SessionId);
            if (task.DispatchMode != Enum_SessionDispatchMode.WakeBoundSession)
            {
                task.SessionId = null;
                task.SessionTitle = null;
                task.SessionLaunchedReadOnly = false;
                _taskSessionReadOnlyState.TryRemove(task.Id, out _);
            }

            task.Status = AreTaskPrerequisitesSatisfied(task, allTasks, taskById)
                ? Enum_TaskStatus.Queued
                : Enum_TaskStatus.Blocked;
            task.LastError = null;
            ClearWaitingFields(task);
            task.UpdatedAtUtc = now;

            string eventReason = string.IsNullOrWhiteSpace(reason)
                ? $"已手动重置回排队（状态：{task.Status}），原有会话已保留在历史记录中，等待调度器重新派发。"
                : reason.Trim();

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.RecordStageTransition(task.Id, task.Status, now, "重置回排队");
                _repository.AppendEvent(task.Id, Enum_EventKind.StatusChanged, eventReason);
            });

            updated = task;
        }

        _runtimeController.RemoveStaleSessionTaskId(updated.Id);
        _notifier.NotifyChanged($"task_requeued:{updated.Id}");
        return updated;
    }

    public TaskItem ArchiveTask(long taskId, bool archived, string? note = null)
    {
        TaskItem updated;
        List<TaskItem> readyManualTasks;
        lock (_mutationLock)
        {
            _pendingHumanActionNotifications.Clear();
            try
            {
                IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
                Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
                TaskItem task = RequireTask(taskById, taskId);

                if (!archived && task.ParentTaskId.HasValue)
                {
                    DependencyGraphValidator.EnsureNoCycle(
                        allTasks,
                        task.Id,
                        task.DependencyIds,
                        candidateParentTaskId: task.ParentTaskId,
                        hasParentOverride: true,
                        targetIsArchived: false);
                }

                DateTimeOffset now = DateTimeOffset.UtcNow;
                task.IsArchived = archived;
                task.ArchivedAtUtc = archived ? now : null;
                task.UpdatedAtUtc = now;

                string defaultMsg = archived ? "工单已归档。" : "工单已取消归档并重新显示在看板中。";
                string eventMsg = string.IsNullOrWhiteSpace(note) ? defaultMsg : note.Trim();

                _repository.ExecuteInTransaction(() =>
                {
                    _repository.UpdateTask(task);
                    _repository.AppendEvent(
                        task.Id,
                        archived ? Enum_EventKind.Archived : Enum_EventKind.Unarchived,
                        eventMsg);

                    if (task.ParentTaskId.HasValue)
                    {
                        ReconcileParentPrerequisiteStatesUnderLock(
                            [task.ParentTaskId.Value],
                            allTasks,
                            taskById,
                            now,
                            triggerChildTaskId: task.Id,
                            triggerAction: archived ? "归档" : "取消归档");
                    }
                });

                updated = task;
                readyManualTasks = DrainPendingHumanActionNotificationsUnderLock();
            }
            catch
            {
                _pendingHumanActionNotifications.Clear();
                throw;
            }
        }

        if (archived)
        {
            _messageService?.MarkAllMessagesRead(updated.Id);
        }

        DispatchHumanActionReadyNotifications(readyManualTasks);
        PublishTaskActivity(
            updated,
            BoardActivityActorKinds.HUMAN,
            archived ? "task_archived" : "task_unarchived",
            BoardActivityTargetTypes.TASK,
            $"task-{updated.Id}",
            archived ? $"工单 #{updated.Id} 已归档" : $"工单 #{updated.Id} 已取消归档",
            archived ? $"task_archived:{updated.Id}" : $"task_unarchived:{updated.Id}");
        return updated;
    }

    private void PublishTaskActivity(
        TaskItem task,
        string actorKind,
        string eventKind,
        string targetType,
        string? targetId,
        string summary,
        string legacyReason)
    {
        _notifier.PublishActivity(
            new BoardActivityEvent
            {
                RepoId = _config.RepositoryId,
                TaskId = task.Id,
                Revision = task.Revision,
                ActorKind = actorKind,
                EventKind = eventKind,
                TargetType = targetType,
                TargetId = targetId,
                Summary = summary
            },
            legacyReason: legacyReason);
    }

    private static long? ExtractLeadingTaskIdFromReason(string reason)
    {
        int sepIdx = reason.IndexOf(':');
        if (sepIdx < 0 || sepIdx >= reason.Length - 1)
        {
            return null;
        }

        string tail = reason[(sepIdx + 1)..].Trim();
        int nextSep = tail.IndexOf(':');
        string candidate = nextSep > 0 ? tail[..nextSep] : tail;
        return long.TryParse(candidate, out long id) && id > 0 ? id : null;
    }

    private static string ExtractEventKindPrefix(string reason, string fallback)
    {
        int sepIdx = reason.IndexOf(':');
        string prefix = (sepIdx > 0 ? reason[..sepIdx] : reason).Trim();
        return string.IsNullOrWhiteSpace(prefix) ? fallback : prefix;
    }

    public static string? CapEventDetail(string? detail, int maxChars = BoardCoreConsts.MAX_EVENT_DETAIL_CHARS)
    {
        if (string.IsNullOrEmpty(detail) || detail.Length <= maxChars)
        {
            return detail;
        }

        const string suffix = "\n...(已截断，完整构建日志请见 test-logs/)";
        int sliceLen = Math.Max(0, maxChars - suffix.Length);
        return string.Concat(detail.AsSpan(0, sliceLen), suffix);
    }

    private TaskItem CreateTaskUnderLock(CreateTaskRequest request, string? orchestratorTokenHashOverride = null)
    {
        List<TaskItem> allTasks = _repository.GetAllTasks().ToList();
        Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
        List<long> distinctDeps = request.DependencyIds.Distinct().ToList();
        EnsureDependenciesExist(distinctDeps, taskById);

        if (request.ParentTaskId.HasValue)
        {
            ParentHierarchyValidator.ValidateParentAssignment(
                taskById,
                childTaskId: null,
                request.ParentTaskId.Value,
                _config.MaxSubtaskDepth,
                _config.MaxSubtasksPerParent);

            DependencyGraphValidator.EnsureNoCycle(
                allTasks,
                targetTaskId: 0,
                distinctDeps,
                candidateParentTaskId: request.ParentTaskId,
                hasParentOverride: true,
                targetIsArchived: false);
        }

        List<long> distinctTags = request.TagIds.Distinct().ToList();
        _tagService?.EnsureTagsExist(distinctTags);
        (string? inheritedModel, string? inheritedPreset, string? inheritedWorkflowId, Dictionary<string, string>? inheritedWorkflowInputs) = _tagService is not null
            ? _tagService.ResolveInheritedDefaults(distinctTags)
            : (null, null, null, null);

        string? effectiveInheritedWorkflowId = !string.IsNullOrWhiteSpace(inheritedWorkflowId)
            ? inheritedWorkflowId
            : _config.DefaultWorkflowId;
        Dictionary<string, string>? effectiveInheritedWorkflowInputs = MergeWorkflowInputs(
            _config.DefaultWorkflowInputs,
            inheritedWorkflowInputs);

        bool hasWorkflowRecipe = TryExtractWorkflowRecipeJson(request.WorkflowRecipe, out string? rawRecipeJson);
        CompiledTaskWorkflowRecipe? compiledRecipe = null;
        Enum_ExecutionMode resolvedExecutionMode;
        string? resolvedWorkflowId;
        if (hasWorkflowRecipe)
        {
            TaskWorkflowRecipeCompiler compiler = _workflowRecipeCompiler
                ?? throw new InvalidOperationException("工作流配方编译器未配置，无法编译 WorkflowRecipe。");
            compiledRecipe = compiler(rawRecipeJson!, null);
            resolvedExecutionMode = Enum_ExecutionMode.Workflow;
            resolvedWorkflowId = !string.IsNullOrWhiteSpace(request.WorkflowId)
                ? request.WorkflowId.Trim()
                : compiledRecipe.ResolvedWorkflowId
                    ?? $"recipe:{compiledRecipe.CompiledSha256[..Math.Min(12, compiledRecipe.CompiledSha256.Length)]}";
        }
        else
        {
            (resolvedExecutionMode, resolvedWorkflowId) =
                ResolveExecutionModeAndWorkflowId(request.ExecutionMode, request.WorkflowId, effectiveInheritedWorkflowId);
        }
        Dictionary<string, string>? resolvedWorkflowInputs = resolvedExecutionMode == Enum_ExecutionMode.Workflow
            ? MergeWorkflowInputs(effectiveInheritedWorkflowInputs, request.WorkflowInputs)
            : null;
        string? normalizedBaseBranchOverride = VcsBranchRefValidator.NormalizeOptionalBranchName(
            request.BaseBranchOverride,
            nameof(request.BaseBranchOverride));

        DateTimeOffset now = DateTimeOffset.UtcNow;
        bool isManual = resolvedExecutionMode == Enum_ExecutionMode.Manual;
        bool depsReadyOnCreate = request.PublishImmediately && AreAllDependenciesDone(distinctDeps, taskById);
        Enum_TaskStatus initialStatus = !request.PublishImmediately
            ? Enum_TaskStatus.Draft
            : depsReadyOnCreate
                ? (isManual ? Enum_TaskStatus.Waiting : Enum_TaskStatus.Queued)
                : Enum_TaskStatus.Blocked;
        Enum_WaitKind initialWaitKind = isManual && depsReadyOnCreate
            ? Enum_WaitKind.HumanAction
            : Enum_WaitKind.None;

        (string resolvedAdapter, string resolvedModel) = _config.UserModelTiers.ResolveAdapterAndModel(
            request.AdapterName,
            request.Model,
            inheritedModel,
            _config.DefaultAdapter,
            _config.DefaultModel);
        string resolvedModelSource = TaskModelSourceHelper.ResolveModelSource(request.AdapterName, request.Model, inheritedModel);
        string resolvedPreset = !string.IsNullOrWhiteSpace(request.VerifyPreset)
            ? request.VerifyPreset.Trim()
            : inheritedPreset ?? BoardCoreConsts.VERIFY_PRESET_DEFAULT;
        int? normalizedReviewTimeoutSeconds = ReviewTimeoutPolicy.NormalizeOptionalReviewTimeoutSeconds(
            request.ReviewTimeoutSeconds,
            nameof(request.ReviewTimeoutSeconds));

        string? normalizedIssueKey = string.IsNullOrWhiteSpace(request.ScheduledIssueKey)
            ? null
            : request.ScheduledIssueKey.Trim();
        if (normalizedIssueKey is not null && normalizedIssueKey.Length > BoardCoreConsts.MAX_SCHEDULED_ISSUE_KEY_LENGTH)
        {
            normalizedIssueKey = normalizedIssueKey[..BoardCoreConsts.MAX_SCHEDULED_ISSUE_KEY_LENGTH];
        }

        bool? inheritedRequireWalkthrough = request.ParentTaskId.HasValue
            ? null
            : _tagService?.ResolveInheritedRequireWalkthrough(distinctTags);
        bool resolvedRequireWalkthrough = isManual
            ? (request.RequireWalkthrough ?? false)
            : (request.RequireWalkthrough
                ?? (request.ParentTaskId.HasValue
                    ? false
                    : inheritedRequireWalkthrough ?? _config.RequireWalkthroughByDefault));

        List<string> effectiveAllowedScopes = request.AllowedScopes is { Count: > 0 }
            ? request.AllowedScopes
            : _config.DefaultAllowedScopes;
        List<string> validatedAllowedScopes = TaskGovernanceService.ValidateAndNormalizeScopePatterns(effectiveAllowedScopes, _config.RepositoryRoot);
        List<string> validatedExcludedScopes = TaskGovernanceService.ValidateAndNormalizeScopePatterns(request.ExcludedScopes, _config.RepositoryRoot);

        TaskItem item = new()
        {
            ParentTaskId = request.ParentTaskId,
            ScheduledTaskId = request.ScheduledTaskId,
            ScheduledIssueKey = normalizedIssueKey,
            Title = request.Title.Trim(),
            Description = request.Description.Trim(),
            Priority = request.Priority,
            ExecutionMode = resolvedExecutionMode,
            WorkflowId = resolvedWorkflowId,
            WorkflowInputs = resolvedWorkflowInputs,
            HasWorkflowRecipe = compiledRecipe is not null,
            CompiledRecipeSha256 = compiledRecipe?.CompiledSha256,
            Status = initialStatus,
            WaitKind = initialWaitKind,
            WaitingSinceUtc = initialWaitKind == Enum_WaitKind.HumanAction ? now : null,
            WaitReason = initialWaitKind == Enum_WaitKind.HumanAction ? "等待人工处理" : null,
            AutoMerge = isManual ? (request.AutoMerge ?? false) : (request.AutoMerge ?? _config.AutoMergeByDefault),
            RequireWalkthrough = resolvedRequireWalkthrough,
            AdapterName = resolvedAdapter,
            Model = resolvedModel,
            ModelSource = resolvedModelSource,
            VerifyPreset = resolvedPreset,
            ReviewTimeoutSeconds = normalizedReviewTimeoutSeconds,
            CreatorSessionId = string.IsNullOrWhiteSpace(request.CreatorSessionId) ? null : request.CreatorSessionId.Trim(),
            CreatorAdapterName = string.IsNullOrWhiteSpace(request.CreatorAdapterName) ? null : request.CreatorAdapterName.Trim(),
            OrchestratorTokenHash = !string.IsNullOrWhiteSpace(orchestratorTokenHashOverride)
                ? orchestratorTokenHashOverride.Trim()
                : (string.IsNullOrWhiteSpace(request.OrchestratorTokenHash) ? null : request.OrchestratorTokenHash.Trim()),
            BaseBranchOverride = normalizedBaseBranchOverride,
            DependencyIds = distinctDeps,
            TagIds = distinctTags,
            ContextRefs = NormalizeStringList(request.ContextRefs),
            ExcludedScopes = validatedExcludedScopes,
            AllowedScopes = validatedAllowedScopes,
            CurrentScopeRevision = validatedAllowedScopes.Count > 0 && _governanceService is not null ? 1 : 0,
            CreatedAtUtc = now,
            UpdatedAtUtc = now
        };

        if (_config.WorkflowPolicies is { Count: > 0 } && _taskPolicyValidator is not null)
        {
            _taskPolicyValidator(new TaskPolicyValidationContext(
                CandidateTask: item,
                ExistingTask: null,
                IncomingCompiledRecipe: compiledRecipe,
                ResolvedTagNames: ResolveTagNames(distinctTags),
                IsCreate: true,
                IsScopeOrTagExpansionOnActiveTask: false));
        }

        _repository.ExecuteInTransaction(() =>
        {
            _repository.InsertTask(item);
            if (compiledRecipe is not null)
            {
                _repository.UpsertTaskWorkflowRecipe(new TaskWorkflowRecipeRecord(
                    item.Id,
                    compiledRecipe.RecipeJson,
                    compiledRecipe.CompiledGraphJson,
                    compiledRecipe.CompiledSha256,
                    now));
            }
            if (validatedAllowedScopes.Count > 0)
            {
                _governanceService?.RecordCreatorInitialScopeUnderTransaction(item, validatedAllowedScopes, updateTaskRow: false);
            }
            if (initialWaitKind == Enum_WaitKind.HumanAction)
            {
                _repository.RecordStageTransition(item.Id, item.Status, now, "人工参与工单创建并就绪");
            }
            string msg = !request.PublishImmediately
                ? "工单已创建为草稿。"
                : initialWaitKind == Enum_WaitKind.HumanAction
                    ? "【人工参与】工单已创建并发布，进入待人工处理状态。"
                    : $"工单已创建并发布，初始状态：{item.Status}";
            _repository.AppendEvent(item.Id, Enum_EventKind.Created, msg);

            allTasks.Add(item);
            taskById[item.Id] = item;
            if (item.ParentTaskId.HasValue)
            {
                ReconcileParentPrerequisiteStatesUnderLock(
                    [item.ParentTaskId.Value],
                    allTasks,
                    taskById,
                    now,
                    triggerChildTaskId: item.Id,
                    triggerAction: "追加");
            }
        });

        if (initialWaitKind == Enum_WaitKind.HumanAction)
        {
            _pendingHumanActionNotifications.Add(item);
        }

        return item;
    }

    public void UnlockEligibleDependentsInTransaction(DateTimeOffset now)
    {
        IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
        Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
        UnlockEligibleDependentsUnderLock(allTasks, taskById, now);
    }

    private void UnlockEligibleDependentsUnderLock(
        IReadOnlyList<TaskItem> allTasks,
        Dictionary<long, TaskItem> taskById,
        DateTimeOffset now)
    {
        foreach (TaskItem candidate in allTasks.Where(item => item.Status == Enum_TaskStatus.Blocked))
        {
            if (AreTaskPrerequisitesSatisfied(candidate, allTasks, taskById))
            {
                UnlockBlockedTaskUnderLock(candidate, now);
            }
        }
    }

    private void UnlockBlockedTaskUnderLock(TaskItem candidate, DateTimeOffset now)
    {
        ApplyPublishedStatusUnderLock(candidate, prerequisitesSatisfied: true, now);
        candidate.UpdatedAtUtc = now;
        _repository.UpdateTask(candidate);
        bool isHumanReady = IsManualHumanActionWaiting(candidate);
        _repository.RecordStageTransition(
            candidate.Id,
            candidate.Status,
            now,
            isHumanReady ? "前置全部完成进入待人工处理" : "前置全部完成自动解锁");
        _repository.AppendEvent(
            candidate.Id,
            Enum_EventKind.StatusChanged,
            isHumanReady
                ? "所有前置工单已完成，已自动进入待人工处理状态。"
                : "所有前置工单已完成，自动解锁并进入排队就绪状态。");
    }

    /// <summary>
    /// 供工作流事务回调（已在 <see cref="ExecuteWorkflowTaskTransaction"/> 持有 <c>_mutationLock</c> 与数据库事务内）
    /// 同步重算受影响父单的隐式子单前置状态。
    /// </summary>
    public void ReconcileParentPrerequisiteStatesInTransaction(
        IEnumerable<long> affectedParentIds,
        IReadOnlyList<TaskItem> allTasks,
        Dictionary<long, TaskItem> taskById,
        DateTimeOffset now,
        long? triggerChildTaskId = null,
        string? triggerAction = null)
    {
        ReconcileParentPrerequisiteStatesUnderLock(
            affectedParentIds,
            allTasks,
            taskById,
            now,
            triggerChildTaskId,
            triggerAction);
    }

    private void ReconcileParentPrerequisiteStatesUnderLock(
        IEnumerable<long> affectedParentIds,
        IReadOnlyList<TaskItem> allTasks,
        Dictionary<long, TaskItem> taskById,
        DateTimeOffset now,
        long? triggerChildTaskId = null,
        string? triggerAction = null)
    {
        List<(long ParentId, long ChildId, string Action)> triggers = affectedParentIds
            .Where(id => id > 0)
            .Distinct()
            .OrderBy(id => id)
            .Select(id => (id, triggerChildTaskId ?? 0L, triggerAction ?? string.Empty))
            .ToList();
        ReconcileParentPrerequisiteStatesUnderLock(triggers, allTasks, taskById, now);
    }

    private void ReconcileParentPrerequisiteStatesUnderLock(
        IEnumerable<(long ParentId, long ChildId, string Action)> triggers,
        IReadOnlyList<TaskItem> allTasks,
        Dictionary<long, TaskItem> taskById,
        DateTimeOffset now,
        bool allowReblockPlanningParent = false)
    {
        Queue<(long ParentId, long ChildId, string Action)> queue = new();
        HashSet<long> queued = [];
        foreach ((long parentId, long childId, string action) in triggers.OrderBy(item => item.ParentId))
        {
            if (parentId > 0 && queued.Add(parentId))
            {
                queue.Enqueue((parentId, childId, action));
            }
        }

        HashSet<long> processed = [];
        while (queue.Count > 0)
        {
            (long parentId, long childId, string action) = queue.Dequeue();
            if (!processed.Add(parentId) || !taskById.TryGetValue(parentId, out TaskItem? parent))
            {
                continue;
            }

            bool hasActiveChild = HasActiveUnarchivedDirectChild(parent.Id, allTasks);
            bool prereqsSatisfied = AreTaskPrerequisitesSatisfied(parent, allTasks, taskById);
            string childRef = childId > 0 ? $" #{childId}" : string.Empty;

            switch (parent.Status)
            {
                case Enum_TaskStatus.Draft:
                    // Draft 保持 Draft，发布时由 AreTaskPrerequisitesSatisfied 自动进入 Blocked/Queued
                    break;

                case Enum_TaskStatus.Blocked:
                    if (prereqsSatisfied)
                    {
                        UnlockBlockedTaskUnderLock(parent, now);
                    }
                    break;

                case Enum_TaskStatus.Queued:
                    if (!prereqsSatisfied)
                    {
                        ApplyPublishedStatusUnderLock(parent, prerequisitesSatisfied: false, now);
                        _pendingHumanActionNotifications.RemoveAll(t => t.Id == parent.Id);
                        parent.UpdatedAtUtc = now;
                        _repository.UpdateTask(parent);
                        string actionLabel = string.IsNullOrWhiteSpace(action) ? "新增/重激活" : action;
                        _repository.RecordStageTransition(parent.Id, parent.Status, now, "存在未终结子单回退阻塞");
                        _repository.AppendEvent(
                            parent.Id,
                            Enum_EventKind.StatusChanged,
                            $"因{actionLabel}子工单{childRef}，父单自动回退至阻塞状态并等待子单完成。");
                    }
                    break;

                case Enum_TaskStatus.Waiting when IsManualHumanActionWaiting(parent):
                    if (!prereqsSatisfied)
                    {
                        ApplyPublishedStatusUnderLock(parent, prerequisitesSatisfied: false, now);
                        _pendingHumanActionNotifications.RemoveAll(t => t.Id == parent.Id);
                        parent.UpdatedAtUtc = now;
                        _repository.UpdateTask(parent);
                        string actionLabel = string.IsNullOrWhiteSpace(action) ? "新增/重激活" : action;
                        _repository.RecordStageTransition(parent.Id, parent.Status, now, "存在未终结子单回退阻塞");
                        _repository.AppendEvent(
                            parent.Id,
                            Enum_EventKind.StatusChanged,
                            $"因{actionLabel}子工单{childRef}，人工参与父单自动回退至阻塞状态并等待子单完成。");
                    }
                    break;

                case Enum_TaskStatus.Done:
                    if (!parent.IsArchived && hasActiveChild)
                    {
                        ClearWaitingFields(parent);
                        parent.Status = Enum_TaskStatus.Blocked;
                        parent.CompletedAtUtc = null;
                        parent.UpdatedAtUtc = now;
                        _repository.UpdateTask(parent);
                        string actionLabel = string.IsNullOrWhiteSpace(action) ? "追加/重激活" : action;
                        _repository.RecordStageTransition(parent.Id, parent.Status, now, "子单变更导致父单自动重开阻塞");
                        _repository.AppendEvent(
                            parent.Id,
                            Enum_EventKind.StatusChanged,
                            $"因{actionLabel}子工单{childRef}，父单自动重开并等待子单完成。");

                        // 父单从终态 Done 重开为非终态 Blocked 后，若其自身仍有父单，继续向上联动
                        if (parent.ParentTaskId.HasValue && queued.Add(parent.ParentTaskId.Value))
                        {
                            queue.Enqueue((parent.ParentTaskId.Value, parent.Id, "重开"));
                        }
                    }
                    break;

                case Enum_TaskStatus.Planning when allowReblockPlanningParent
                    && parent.ExecutionMode == Enum_ExecutionMode.PlanOnly
                    && string.IsNullOrWhiteSpace(parent.WorktreePath):
                    if (!prereqsSatisfied)
                    {
                        ClearWaitingFields(parent);
                        parent.Status = Enum_TaskStatus.Blocked;
                        parent.UpdatedAtUtc = now;
                        _repository.UpdateTask(parent);
                        string actionLabel = string.IsNullOrWhiteSpace(action) ? "原单重开返工" : action;
                        _repository.RecordStageTransition(parent.Id, parent.Status, now, "子单重开返工，父单回退阻塞等待复审");
                        _repository.AppendEvent(
                            parent.Id,
                            Enum_EventKind.StatusChanged,
                            $"因{actionLabel}子工单{childRef}，收尾中的父单已自动回退至阻塞状态（释放执行槽）；待子单重新交付后将自动解锁复审。");

                        if (parent.ParentTaskId.HasValue && queued.Add(parent.ParentTaskId.Value))
                        {
                            queue.Enqueue((parent.ParentTaskId.Value, parent.Id, "回退阻塞"));
                        }
                    }
                    break;

                default:
                    // Planning(非无工作区 PlanOnly) / PlanReady / Running / MergeQueued / Waiting(Collaboration/WorkflowApproval/UserPaused) / Failed / Cancelled
                    // 运行中不强制打断，Failed/Cancelled 不自动变更
                    break;
            }
        }
    }

    public TaskItem BindAssistSessionForManualTask(
        long taskId,
        string sessionId,
        string sessionTitle,
        string adapterName,
        string model,
        string? userInstruction = null)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            TaskItem task = RequireTask(taskId);
            if (task.ExecutionMode != Enum_ExecutionMode.Manual)
            {
                throw new InvalidOperationException($"工单 #{taskId} 不是【人工参与】类型工单，无法绑定人工协助会话。");
            }

            if (TaskStateMachine.IsTerminal(task.Status))
            {
                throw new InvalidOperationException($"工单 #{taskId} 已处于终态 {task.Status}，无法再拉起协助会话。");
            }

            DateTimeOffset now = DateTimeOffset.UtcNow;
            task.SessionId = sessionId.Trim();
            task.SessionTitle = sessionTitle.Trim();
            RecordAssociatedSession(task, task.SessionId);
            UpsertSessionRecord(
                task,
                task.SessionId,
                string.IsNullOrWhiteSpace(adapterName) ? task.AdapterName : adapterName.Trim(),
                string.IsNullOrWhiteSpace(model) ? task.Model : model.Trim(),
                stepId: "manual-assist",
                now);
            task.UpdatedAtUtc = now;

            string msg = $"人工已拉起 AI 协助会话（{adapterName} / {model}）：{task.SessionTitle}";
            string? detail = string.IsNullOrWhiteSpace(userInstruction) ? null : $"人工补充指示：{userInstruction.Trim()}";
            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.AppendEvent(task.Id, Enum_EventKind.SystemNotice, msg, detail);
            });

            updated = task;
        }

        _notifier.NotifyChanged($"task_assist_session:{updated.Id}");
        return updated;
    }

    private static bool IsManualHumanActionWaiting(TaskItem task)
    {
        return task.ExecutionMode == Enum_ExecutionMode.Manual
            && task.Status == Enum_TaskStatus.Waiting
            && task.WaitKind == Enum_WaitKind.HumanAction;
    }

    private void ApplyPublishedStatusUnderLock(
        TaskItem task,
        bool prerequisitesSatisfied,
        DateTimeOffset now,
        string? humanReason = null)
    {
        if (!prerequisitesSatisfied)
        {
            if (IsManualHumanActionWaiting(task))
            {
                ClearWaitingFields(task);
            }
            task.Status = Enum_TaskStatus.Blocked;
            return;
        }

        if (task.ExecutionMode == Enum_ExecutionMode.Manual)
        {
            bool alreadyWaiting = IsManualHumanActionWaiting(task);
            task.Status = Enum_TaskStatus.Waiting;
            task.WaitKind = Enum_WaitKind.HumanAction;
            if (!alreadyWaiting || !task.WaitingSinceUtc.HasValue)
            {
                task.WaitingSinceUtc = now;
            }
            task.WaitTimeoutAtUtc = null;
            task.WaitingForTaskIds = [];
            task.WaitResumeStatus = null;
            task.WaitReason = string.IsNullOrWhiteSpace(humanReason) ? "等待人工处理" : humanReason.Trim();
            if (!alreadyWaiting)
            {
                _pendingHumanActionNotifications.Add(task);
            }
            return;
        }

        ClearWaitingFields(task);
        task.Status = Enum_TaskStatus.Queued;
    }

    private List<TaskItem> DrainPendingHumanActionNotificationsUnderLock()
    {
        if (_pendingHumanActionNotifications.Count == 0)
        {
            return [];
        }

        List<TaskItem> drained = [.. _pendingHumanActionNotifications];
        _pendingHumanActionNotifications.Clear();
        return drained;
    }

    private void DispatchHumanActionReadyNotifications(IReadOnlyList<TaskItem> readyManualTasks)
    {
        Action<TaskItem>? handler = HumanActionReady;
        if (handler is null || readyManualTasks.Count == 0)
        {
            return;
        }

        foreach (TaskItem item in readyManualTasks)
        {
            try
            {
                handler(item);
            }
            catch
            {
                // 系统通知失败绝不阻断核心状态流转。
            }
        }
    }

    private static void EnsureNotManualExecutionMode(TaskItem task, string actionDescription)
    {
        if (task.ExecutionMode == Enum_ExecutionMode.Manual)
        {
            throw new InvalidOperationException(
                $"工单 #{task.Id} 是【人工参与】类型工单，不支持 AI 生命周期操作「{actionDescription}」，请由人类处理后在看板界面确认完成。");
        }
    }

    private static void ClearWaitingFields(TaskItem task)
    {
        task.WaitKind = Enum_WaitKind.None;
        task.WaitingSinceUtc = null;
        task.WaitTimeoutAtUtc = null;
        task.WaitingForTaskIds = [];
        task.WaitResumeStatus = null;
        task.WaitReason = null;
    }

    private static void RecordAssociatedSession(TaskItem task, string? sessionId)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return;
        }

        string trimmed = sessionId.Trim();
        if (!task.SessionIds.Contains(trimmed, StringComparer.OrdinalIgnoreCase))
        {
            task.SessionIds.Add(trimmed);
        }
    }

    private static void EnsureSessionRecord(
        TaskItem task,
        string? sessionId,
        string adapterName,
        string model,
        string? stepId,
        DateTimeOffset createdAtUtc,
        string? purpose = null,
        string? orchestratorTokenHash = null)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return;
        }

        string trimmed = sessionId.Trim();
        string? normalizedPurpose = string.IsNullOrWhiteSpace(purpose) ? null : purpose.Trim();
        string? normalizedTokenHash = string.IsNullOrWhiteSpace(orchestratorTokenHash) ? null : orchestratorTokenHash.Trim();
        int existingIndex = task.SessionRecords.FindIndex(r =>
            string.Equals(r.SessionId, trimmed, StringComparison.OrdinalIgnoreCase));
        if (existingIndex >= 0)
        {
            TaskSessionRecord existing = task.SessionRecords[existingIndex];
            string? effectivePurpose = !string.IsNullOrWhiteSpace(normalizedPurpose) && string.IsNullOrWhiteSpace(existing.Purpose)
                ? normalizedPurpose
                : existing.Purpose;
            string? effectiveTokenHash = !string.IsNullOrWhiteSpace(normalizedTokenHash)
                ? normalizedTokenHash
                : existing.OrchestratorTokenHash;
            if (!string.Equals(effectivePurpose, existing.Purpose, StringComparison.Ordinal)
                || !string.Equals(effectiveTokenHash, existing.OrchestratorTokenHash, StringComparison.Ordinal))
            {
                task.SessionRecords[existingIndex] = existing with
                {
                    Purpose = effectivePurpose,
                    OrchestratorTokenHash = effectiveTokenHash
                };
            }
            return;
        }

        task.SessionRecords.Add(new TaskSessionRecord(
            trimmed,
            adapterName,
            model,
            stepId,
            createdAtUtc,
            normalizedPurpose,
            IsReadOnly: false,
            OrchestratorTokenHash: normalizedTokenHash));
    }

    public static void RecordReusedSessionInTransaction(
        TaskItem task,
        string? sessionId,
        string adapterName,
        string model,
        string? stepId,
        DateTimeOffset nowUtc,
        bool isReadOnly = false)
    {
        UpsertSessionRecord(task, sessionId, adapterName, model, stepId, nowUtc, purpose: null, isReadOnly: isReadOnly);
    }

    private static void UpsertSessionRecord(
        TaskItem task,
        string? sessionId,
        string adapterName,
        string model,
        string? stepId,
        DateTimeOffset nowUtc,
        string? purpose = null,
        bool? isReadOnly = null)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return;
        }

        string trimmed = sessionId.Trim();
        string? normalizedPurpose = string.IsNullOrWhiteSpace(purpose) ? null : purpose.Trim();
        int existingIndex = task.SessionRecords.FindIndex(r =>
            string.Equals(r.SessionId, trimmed, StringComparison.OrdinalIgnoreCase));
        if (existingIndex >= 0)
        {
            TaskSessionRecord existing = task.SessionRecords[existingIndex];
            DateTimeOffset originalCreated = existing.CreatedAtUtc == default
                ? nowUtc
                : existing.CreatedAtUtc;
            string? effectivePurpose = !string.IsNullOrWhiteSpace(normalizedPurpose)
                ? normalizedPurpose
                : (string.IsNullOrWhiteSpace(existing.Purpose) ? null : existing.Purpose);
            bool effectiveReadOnly = isReadOnly ?? existing.IsReadOnly;
            task.SessionRecords[existingIndex] = new TaskSessionRecord(trimmed, adapterName, model, stepId, originalCreated, effectivePurpose, effectiveReadOnly);
        }
        else
        {
            task.SessionRecords.Add(new TaskSessionRecord(trimmed, adapterName, model, stepId, nowUtc, normalizedPurpose, isReadOnly ?? false));
        }
    }

    public static string? NormalizeOptionalWorkflowId(string? workflowId)
    {
        return string.IsNullOrWhiteSpace(workflowId) ? null : workflowId.Trim();
    }

    public static Dictionary<string, string>? NormalizeWorkflowInputs(IReadOnlyDictionary<string, string>? inputs)
    {
        if (inputs is null || inputs.Count == 0)
        {
            return null;
        }

        Dictionary<string, string> normalized = new(StringComparer.Ordinal);
        foreach ((string key, string value) in inputs)
        {
            string trimmedKey = key?.Trim() ?? string.Empty;
            if (!string.IsNullOrEmpty(trimmedKey))
            {
                normalized[trimmedKey] = value ?? string.Empty;
            }
        }

        return normalized.Count > 0 ? normalized : null;
    }

    public static Dictionary<string, string>? MergeWorkflowInputs(
        IReadOnlyDictionary<string, string>? inherited,
        IReadOnlyDictionary<string, string>? explicitInputs)
    {
        Dictionary<string, string> merged = new(StringComparer.Ordinal);
        if (inherited is { Count: > 0 })
        {
            foreach ((string key, string value) in inherited)
            {
                string trimmedKey = key?.Trim() ?? string.Empty;
                if (!string.IsNullOrEmpty(trimmedKey))
                {
                    merged[trimmedKey] = value ?? string.Empty;
                }
            }
        }

        if (explicitInputs is { Count: > 0 })
        {
            foreach ((string key, string value) in explicitInputs)
            {
                string trimmedKey = key?.Trim() ?? string.Empty;
                if (!string.IsNullOrEmpty(trimmedKey))
                {
                    merged[trimmedKey] = value ?? string.Empty;
                }
            }
        }

        return merged.Count > 0 ? merged : null;
    }

    public static bool AreWorkflowInputsEqual(
        IReadOnlyDictionary<string, string>? left,
        IReadOnlyDictionary<string, string>? right)
    {
        int leftCount = left?.Count ?? 0;
        int rightCount = right?.Count ?? 0;
        if (leftCount != rightCount)
        {
            return false;
        }

        if (leftCount == 0)
        {
            return true;
        }

        foreach ((string key, string value) in left!)
        {
            if (!right!.TryGetValue(key, out string? otherVal) || !string.Equals(value, otherVal, StringComparison.Ordinal))
            {
                return false;
            }
        }

        return true;
    }

    private static void EnsureNotWorkflowApprovalWaiting(TaskItem task, string actionDescription)
    {
        if (task.Status == Enum_TaskStatus.Waiting && task.WaitKind == Enum_WaitKind.WorkflowApproval)
        {
            throw new InvalidOperationException(
                $"工单 #{task.Id} 当前处于工作流人工审批门禁（Waiting/WorkflowApproval），禁止通过「{actionDescription}」绕过审批。");
        }
    }

    private static void EnsureNotActiveWorkflowLegacyLifecycle(TaskItem task, string actionDescription)
    {
        if (task.ExecutionMode == Enum_ExecutionMode.Workflow && !string.IsNullOrWhiteSpace(task.WorkflowRunId))
        {
            throw new InvalidOperationException(
                $"工单 #{task.Id} 正由活跃工作流运行 {task.WorkflowRunId} 编排，禁止直接调用旧生命周期操作「{actionDescription}」。");
        }
    }

    private static Dictionary<string, string>? ResolveUpdatedWorkflowInputs(
        TaskItem task,
        Enum_ExecutionMode nextMode,
        IReadOnlyDictionary<string, string>? requestedInputs,
        bool clearWorkflowInputs)
    {
        bool inputsSpecified = clearWorkflowInputs || requestedInputs is not null;
        Dictionary<string, string>? nextInputs = clearWorkflowInputs
            ? null
            : requestedInputs is not null
                ? NormalizeWorkflowInputs(requestedInputs)
                : task.WorkflowInputs;

        if (nextMode != Enum_ExecutionMode.Workflow)
        {
            if (!inputsSpecified)
            {
                nextInputs = null;
            }
            else if (nextInputs is { Count: > 0 })
            {
                throw new ArgumentException($"非 Workflow 执行模式（{nextMode}）不能设置 WorkflowInputs。");
            }
        }

        bool inputsActuallyChanged = !AreWorkflowInputsEqual(nextInputs, task.WorkflowInputs);
        bool isPreExecution = task.Status is Enum_TaskStatus.Draft or Enum_TaskStatus.Blocked or Enum_TaskStatus.Queued;
        bool isWorkflowRunLocked = !string.IsNullOrWhiteSpace(task.WorkflowRunId);
        if ((!isPreExecution || isWorkflowRunLocked) && inputsActuallyChanged)
        {
            string lockReason = isWorkflowRunLocked
                ? $"已绑定活跃工作流运行 {task.WorkflowRunId}"
                : $"已进入执行阶段（{task.Status}）";
            throw new InvalidOperationException($"工单 #{task.Id} {lockReason}，禁止修改 WorkflowInputs。");
        }

        return nextInputs;
    }

    private static bool TryExtractWorkflowRecipeJson(JsonElement? recipe, out string? recipeJson)
    {
        recipeJson = null;
        if (!recipe.HasValue)
        {
            return false;
        }

        JsonElement value = recipe.Value;
        if (value.ValueKind is JsonValueKind.Undefined or JsonValueKind.Null)
        {
            return false;
        }

        if (value.ValueKind == JsonValueKind.String)
        {
            string? text = value.GetString()?.Trim();
            if (string.IsNullOrWhiteSpace(text))
            {
                return false;
            }

            recipeJson = text;
            return true;
        }

        if (value.ValueKind == JsonValueKind.Object)
        {
            recipeJson = value.GetRawText();
            return true;
        }

        throw new ArgumentException("WorkflowRecipe 必须为 JSON 对象或非空 JSON 字符串。");
    }

    public static (Enum_ExecutionMode ExecutionMode, string? WorkflowId) ResolveExecutionModeAndWorkflowId(
        Enum_ExecutionMode? requestedMode,
        string? requestedWorkflowId,
        string? inheritedWorkflowId)
    {
        string? explicitWorkflowId = NormalizeOptionalWorkflowId(requestedWorkflowId);
        string? normalizedInherited = NormalizeOptionalWorkflowId(inheritedWorkflowId);

        // 优先级：显式 workflowId -> Workflow > executionMode == null && 标签继承 DefaultWorkflowId -> Workflow > executionMode ?? AutoImplement
        if (explicitWorkflowId is not null)
        {
            return (Enum_ExecutionMode.Workflow, explicitWorkflowId);
        }

        if (requestedMode is null && normalizedInherited is not null)
        {
            return (Enum_ExecutionMode.Workflow, normalizedInherited);
        }

        if (requestedMode == Enum_ExecutionMode.Workflow)
        {
            if (normalizedInherited is not null)
            {
                return (Enum_ExecutionMode.Workflow, normalizedInherited);
            }

            throw new ArgumentException("Workflow 执行模式必须指定有效的 WorkflowId（或通过标签继承 DefaultWorkflowId）。");
        }

        return (requestedMode ?? Enum_ExecutionMode.AutoImplement, null);
    }

    private static (Enum_ExecutionMode NextMode, string? NextWorkflowId) ResolveUpdatedExecutionModeAndWorkflowId(
        TaskItem task,
        Enum_ExecutionMode? requestedMode,
        string? requestedWorkflowId,
        bool clearWorkflowId)
    {
        string? normalizedRequestedWorkflowId = requestedWorkflowId is not null
            ? NormalizeOptionalWorkflowId(requestedWorkflowId)
            : null;

        bool modeSpecified = requestedMode.HasValue;
        bool workflowSpecified = clearWorkflowId || requestedWorkflowId is not null;

        Enum_ExecutionMode nextMode = task.ExecutionMode;
        string? nextWorkflowId = task.WorkflowId;

        if (clearWorkflowId)
        {
            nextWorkflowId = null;
        }
        else if (requestedWorkflowId is not null)
        {
            nextWorkflowId = normalizedRequestedWorkflowId;
        }

        if (modeSpecified)
        {
            nextMode = requestedMode!.Value;
            if (nextMode != Enum_ExecutionMode.Workflow && !workflowSpecified)
            {
                nextWorkflowId = null;
            }
        }
        else if (nextWorkflowId is not null && workflowSpecified)
        {
            nextMode = Enum_ExecutionMode.Workflow;
        }
        else if (clearWorkflowId && task.ExecutionMode == Enum_ExecutionMode.Workflow)
        {
            throw new ArgumentException("Workflow 执行模式不能清空 WorkflowId；如需退出工作流模式，请同时切换 ExecutionMode。");
        }

        bool modeActuallyChanged = nextMode != task.ExecutionMode;
        bool workflowActuallyChanged = !string.Equals(nextWorkflowId, task.WorkflowId, StringComparison.Ordinal);

        bool isPreExecution = task.Status is Enum_TaskStatus.Draft or Enum_TaskStatus.Blocked or Enum_TaskStatus.Queued;
        bool isWorkflowRunLocked = !string.IsNullOrWhiteSpace(task.WorkflowRunId);
        bool isExecutionLocked = !isPreExecution || isWorkflowRunLocked;

        if (isExecutionLocked)
        {
            if (modeActuallyChanged)
            {
                string lockReason = isWorkflowRunLocked
                    ? $"已绑定活跃工作流运行 {task.WorkflowRunId}"
                    : $"已进入执行阶段（{task.Status}）";
                throw new InvalidOperationException($"工单 #{task.Id} {lockReason}，禁止修改 ExecutionMode。");
            }

            if (workflowActuallyChanged)
            {
                string lockReason = isWorkflowRunLocked
                    ? $"已绑定活跃工作流运行 {task.WorkflowRunId}"
                    : $"已进入执行阶段（{task.Status}）";
                throw new InvalidOperationException($"工单 #{task.Id} {lockReason}，禁止修改 WorkflowId。");
            }
        }

        if (nextMode == Enum_ExecutionMode.Workflow && string.IsNullOrWhiteSpace(nextWorkflowId))
        {
            throw new ArgumentException("Workflow 执行模式必须指定有效的 WorkflowId。");
        }

        if (nextMode != Enum_ExecutionMode.Workflow && !string.IsNullOrWhiteSpace(nextWorkflowId))
        {
            throw new ArgumentException($"非 Workflow 执行模式（{nextMode}）不能同时设置 WorkflowId。");
        }

        return (nextMode, nextWorkflowId);
    }

    private TaskItem RequireTask(long taskId)
    {
        TaskItem? task = _repository.GetTask(taskId);
        return task ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
    }

    private static TaskItem RequireTask(Dictionary<long, TaskItem> taskById, long taskId)
    {
        return taskById.TryGetValue(taskId, out TaskItem? task)
            ? task
            : throw new KeyNotFoundException($"找不到工单 #{taskId}。");
    }

    private static void ValidateTitleAndPriority(string title, int priority)
    {
        if (string.IsNullOrWhiteSpace(title))
        {
            throw new ArgumentException("工单标题不能为空。", nameof(title));
        }

        if (title.Trim().Length > BoardCoreConsts.MAX_TITLE_LENGTH)
        {
            throw new ArgumentException($"工单标题不能超过 {BoardCoreConsts.MAX_TITLE_LENGTH} 个字符。", nameof(title));
        }

        if (priority < BoardCoreConsts.MIN_PRIORITY || priority > BoardCoreConsts.MAX_PRIORITY)
        {
            throw new ArgumentOutOfRangeException(
                nameof(priority),
                $"优先级必须在 {BoardCoreConsts.MIN_PRIORITY} 到 {BoardCoreConsts.MAX_PRIORITY} 之间。");
        }
    }

    private static void EnsureDependenciesExist(IReadOnlyList<long> dependencyIds, Dictionary<long, TaskItem> taskById)
    {
        foreach (long depId in dependencyIds)
        {
            if (!taskById.ContainsKey(depId))
            {
                throw new KeyNotFoundException($"前置工单 #{depId} 不存在。");
            }
        }
    }

    private static Enum_TaskStatus DeterminePublishedStatus(IReadOnlyList<long> dependencyIds, Dictionary<long, TaskItem> taskById)
    {
        return AreAllDependenciesDone(dependencyIds, taskById)
            ? Enum_TaskStatus.Queued
            : Enum_TaskStatus.Blocked;
    }

    public static bool AreTaskPrerequisitesSatisfied(
        TaskItem task,
        IReadOnlyList<TaskItem> allTasks,
        Dictionary<long, TaskItem> taskById)
    {
        if (!AreAllDependenciesDone(task.DependencyIds, taskById))
        {
            return false;
        }

        // 全部父单类型（PlanOnly / Workflow / AutoImplement / Manual 等）自动隐式依赖名下所有未归档直接子单：
        // 只要存在任一未归档且非终态（非 Done/Cancelled）的直接子单，即判定前置未满足。
        return !HasActiveUnarchivedDirectChild(task.Id, allTasks);
    }

    private static bool HasActiveUnarchivedDirectChild(long parentTaskId, IReadOnlyList<TaskItem> allTasks)
    {
        foreach (TaskItem child in allTasks)
        {
            if (child.ParentTaskId == parentTaskId && !child.IsArchived && !TaskStateMachine.IsTerminal(child.Status))
            {
                return true;
            }
        }

        return false;
    }

    private static bool IsPriorityWrapUpTask(TaskItem task, IReadOnlyList<TaskItem> allTasks)
    {
        if (task.DispatchMode == Enum_SessionDispatchMode.WakeBoundSession)
        {
            return true;
        }

        if (task.ExecutionMode == Enum_ExecutionMode.PlanOnly &&
            allTasks.Any(child => child.ParentTaskId == task.Id && !child.IsArchived))
        {
            return true;
        }

        return false;
    }

    private ParentContextSnapshot BuildParentContextSnapshot(TaskItem parentTask)
    {
        string parentStorageDir = _storageService.GetTaskStorageDir(parentTask.Id, createIfMissing: false);
        IReadOnlyList<TaskStorageFileInfo> parentFiles = _storageService.ListTaskFiles(parentTask.Id, parentTask);

        TaskStorageFileInfo? sharedDoc = parentFiles.FirstOrDefault(f =>
            string.Equals(f.RelativePath, BoardCoreConsts.DEFAULT_SHARED_CONTEXT_FILE_NAME, StringComparison.OrdinalIgnoreCase));

        if (sharedDoc is null && !string.IsNullOrWhiteSpace(parentTask.PlanDocPath))
        {
            string? normalizedPlan = _storageService.TryNormalizeTaskStoragePath(parentTask.Id, parentTask.PlanDocPath);
            if (!string.IsNullOrWhiteSpace(normalizedPlan))
            {
                sharedDoc = parentFiles.FirstOrDefault(f =>
                    string.Equals(f.RelativePath, normalizedPlan, StringComparison.OrdinalIgnoreCase));
            }
        }

        if (sharedDoc is null)
        {
            sharedDoc = parentFiles.FirstOrDefault(f =>
                string.Equals(f.RelativePath, BoardCoreConsts.DEFAULT_PLAN_FILE_NAME, StringComparison.OrdinalIgnoreCase));
        }

        string? inlineContent = null;
        bool truncated = false;
        int totalLines = 0;
        long totalBytes = 0;

        if (sharedDoc is not null && !string.IsNullOrWhiteSpace(sharedDoc.StoragePath) && File.Exists(sharedDoc.StoragePath))
        {
            int maxInlineBytes = Math.Max(512, _config.ParentSharedContextMaxInlineBytes);
            (string content, bool isTruncated, int lines, long bytes) =
                TaskContextHydrator.ReadBoundedDocument(sharedDoc.StoragePath, maxInlineBytes);
            if (!string.IsNullOrWhiteSpace(content))
            {
                inlineContent = content;
                truncated = isTruncated;
                totalLines = lines;
                totalBytes = bytes;
            }
        }

        List<TaskStorageFileInfo> referenceFiles = parentFiles
            .Where(f =>
                !string.Equals(f.Role, "walkthrough", StringComparison.OrdinalIgnoreCase) &&
                (sharedDoc is null || !string.Equals(f.RelativePath, sharedDoc.RelativePath, StringComparison.OrdinalIgnoreCase)))
            .ToList();

        return new ParentContextSnapshot
        {
            ParentTaskId = parentTask.Id,
            ParentTitle = parentTask.Title,
            ParentStorageDirPath = parentStorageDir,
            SharedContextDocRelativePath = sharedDoc?.RelativePath,
            SharedContextDocAbsolutePath = sharedDoc?.StoragePath,
            SharedContextInlineContent = inlineContent,
            SharedContextTruncated = truncated,
            SharedContextTotalLines = totalLines,
            SharedContextTotalBytes = totalBytes,
            ReferenceFiles = referenceFiles
        };
    }

    private string? ResolveExistingTaskStorageAbsolutePath(long taskId, string? rawDocPath)
    {
        if (string.IsNullOrWhiteSpace(rawDocPath))
        {
            return null;
        }

        string? rel = _storageService.TryNormalizeTaskStoragePath(taskId, rawDocPath);
        if (string.IsNullOrWhiteSpace(rel))
        {
            return null;
        }

        string taskDir = Path.GetFullPath(_storageService.GetTaskStorageDir(taskId, createIfMissing: false));
        string fullPath = TaskAttachmentService.ResolvePathWithinTaskDir(taskDir, rel);
        return File.Exists(fullPath) ? fullPath.Replace('\\', '/') : null;
    }

    private static List<string> NormalizeStringList(IEnumerable<string>? items)
    {
        if (items is null)
        {
            return [];
        }

        List<string> result = [];
        HashSet<string> seen = new(StringComparer.Ordinal);
        foreach (string raw in items)
        {
            if (string.IsNullOrWhiteSpace(raw))
            {
                continue;
            }

            string trimmed = raw.Trim();
            if (seen.Add(trimmed))
            {
                result.Add(trimmed);
            }
        }
        return result;
    }

    private static List<string>? NormalizeChangedFiles(IEnumerable<string>? changedFiles)
    {
        if (changedFiles is null)
        {
            return null;
        }

        List<string> normalized = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);
        foreach (string raw in changedFiles)
        {
            if (string.IsNullOrWhiteSpace(raw))
            {
                continue;
            }

            string clean = raw.Trim().Replace('\\', '/');
            if (seen.Add(clean))
            {
                normalized.Add(clean);
            }
        }

        normalized.Sort(StringComparer.OrdinalIgnoreCase);
        if (normalized.Count > BoardCoreConsts.MAX_STORED_CHANGED_FILES)
        {
            normalized = normalized.Take(BoardCoreConsts.MAX_STORED_CHANGED_FILES).ToList();
        }
        return normalized;
    }

    private string TryNormalizeExistingScopeForCompare(string rawScope, string? worktreePath = null)
    {
        try
        {
            return ScopePathMatcher.NormalizeAndValidateScopePattern(rawScope, _config.RepositoryRoot, worktreePath);
        }
        catch
        {
            return ScopePathMatcher.NormalizePath(rawScope, allowTrailingSlash: true);
        }
    }

    private static bool AreAllDependenciesDone(IReadOnlyList<long> dependencyIds, Dictionary<long, TaskItem> taskById)
    {
        foreach (long depId in dependencyIds)
        {
            if (!taskById.TryGetValue(depId, out TaskItem? dep) || dep.Status != Enum_TaskStatus.Done)
            {
                return false;
            }
        }
        return true;
    }
}
