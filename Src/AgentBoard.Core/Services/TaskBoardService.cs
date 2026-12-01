using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;

namespace AgentBoard.Core.Services;

public sealed class TaskBoardService
{
    private readonly ITaskRepository _repository;
    private readonly BoardProjectConfig _config;
    private readonly BoardChangeNotifier _notifier;
    private readonly Lock _mutationLock = new();

    public TaskBoardService(
        ITaskRepository repository,
        BoardProjectConfig config,
        BoardChangeNotifier notifier)
    {
        _repository = repository;
        _config = config;
        _notifier = notifier;
    }

    public BoardProjectConfig Config => _config;

    public BoardSnapshot GetBoardSnapshot()
    {
        IReadOnlyList<TaskItem> tasks = _repository.GetAllTasks();
        int activeSlots = tasks.Count(TaskStateMachine.OccupiesExecutionSlot);
        return new BoardSnapshot
        {
            RepositoryName = _config.RepositoryName,
            RepositoryRoot = _config.RepositoryRoot,
            BaseBranch = _config.BaseBranch,
            MaxConcurrency = _config.MaxConcurrency,
            ActiveSlotCount = activeSlots,
            Tasks = tasks,
            GeneratedAtUtc = DateTimeOffset.UtcNow
        };
    }

    public IReadOnlyList<TaskItem> ListTasks(Enum_TaskStatus? statusFilter = null)
    {
        IReadOnlyList<TaskItem> tasks = _repository.GetAllTasks();
        if (!statusFilter.HasValue)
        {
            return tasks;
        }

        return tasks.Where(task => task.Status == statusFilter.Value).ToList();
    }

    public TaskDetailSnapshot? GetTaskDetail(long taskId)
    {
        IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
        Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
        if (!taskById.TryGetValue(taskId, out TaskItem? target))
        {
            return null;
        }

        List<PrerequisiteHandoff> prerequisites = [];
        foreach (long depId in target.DependencyIds)
        {
            if (taskById.TryGetValue(depId, out TaskItem? dep))
            {
                prerequisites.Add(new PrerequisiteHandoff
                {
                    TaskId = dep.Id,
                    Title = dep.Title,
                    Status = dep.Status,
                    MergedCommitHash = dep.MergedCommitHash,
                    CompletionSummary = dep.CompletionSummary
                });
            }
        }

        List<TaskItem> dependents = allTasks
            .Where(item => item.DependencyIds.Contains(taskId))
            .ToList();

        IReadOnlyList<TaskEvent> events = _repository.GetTaskEvents(taskId, BoardCoreConsts.DEFAULT_EVENT_LIMIT);
        return new TaskDetailSnapshot
        {
            Task = target,
            Prerequisites = prerequisites,
            Dependents = dependents,
            Events = events
        };
    }

    public TaskItem CreateTask(CreateTaskRequest request)
    {
        ValidateTitleAndPriority(request.Title, request.Priority);

        TaskItem created;
        lock (_mutationLock)
        {
            created = CreateTaskUnderLock(request);
        }

        _notifier.NotifyChanged($"task_created:{created.Id}");
        return created;
    }

    public IReadOnlyList<TaskItem> CreateTaskBatch(IReadOnlyList<BatchTaskSpec> specs)
    {
        IReadOnlyList<BatchTaskSpec> orderedSpecs = DependencyGraphValidator.TopologicalSortBatch(specs);
        foreach (BatchTaskSpec spec in orderedSpecs)
        {
            ValidateTitleAndPriority(spec.Title, spec.Priority);
        }

        List<TaskItem> createdItems = [];
        lock (_mutationLock)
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

                    TaskItem created = CreateTaskUnderLock(new CreateTaskRequest
                    {
                        Title = spec.Title,
                        Description = spec.Description,
                        Priority = spec.Priority,
                        ExecutionMode = spec.ExecutionMode,
                        AutoMerge = spec.AutoMerge,
                        AdapterName = spec.AdapterName,
                        Model = spec.Model,
                        VerifyPreset = spec.VerifyPreset,
                        DependencyIds = resolvedDeps,
                        PublishImmediately = spec.PublishImmediately
                    });

                    createdIdsByKey[spec.TempKey] = created.Id;
                    createdItems.Add(created);
                }
            });
        }

        _notifier.NotifyChanged($"task_batch_created:{createdItems.Count}");
        return createdItems;
    }

    public TaskItem PublishTask(long taskId)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
            TaskItem task = RequireTask(taskById, taskId);
            if (!TaskStateMachine.CanPublish(task.Status))
            {
                throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {task.Status}，不能执行发布操作。");
            }

            task.Status = DeterminePublishedStatus(task.DependencyIds, taskById);
            task.UpdatedAtUtc = DateTimeOffset.UtcNow;
            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.AppendEvent(task.Id, Enum_EventKind.Published, $"工单已发布，进入状态：{task.Status}");
            });
            updated = task;
        }

        _notifier.NotifyChanged($"task_published:{updated.Id}");
        return updated;
    }

    public TaskItem UpdateTask(long taskId, UpdateTaskRequest request)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
            TaskItem task = RequireTask(taskById, taskId);

            if (TaskStateMachine.IsTerminal(task.Status))
            {
                throw new InvalidOperationException($"工单 #{taskId} 已处于终态 {task.Status}，不能再编辑。");
            }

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

            if (request.ExecutionMode.HasValue)
            {
                task.ExecutionMode = request.ExecutionMode.Value;
            }

            if (request.AutoMerge.HasValue)
            {
                task.AutoMerge = request.AutoMerge.Value;
            }

            if (!string.IsNullOrWhiteSpace(request.AdapterName))
            {
                task.AdapterName = request.AdapterName.Trim();
            }

            if (!string.IsNullOrWhiteSpace(request.Model))
            {
                task.Model = request.Model.Trim();
            }

            if (!string.IsNullOrWhiteSpace(request.VerifyPreset))
            {
                task.VerifyPreset = request.VerifyPreset.Trim();
            }

            if (request.DependencyIds is not null)
            {
                if (!TaskStateMachine.CanEditDependencies(task.Status))
                {
                    throw new InvalidOperationException($"工单 #{taskId} 正在执行中（{task.Status}），当前不允许修改前置依赖。");
                }

                List<long> distinctDeps = request.DependencyIds.Distinct().ToList();
                EnsureDependenciesExist(distinctDeps, taskById);
                DependencyGraphValidator.EnsureNoCycle(allTasks, taskId, distinctDeps);
                task.DependencyIds = distinctDeps;

                if (task.Status is Enum_TaskStatus.Blocked or Enum_TaskStatus.Queued)
                {
                    task.Status = DeterminePublishedStatus(distinctDeps, taskById);
                }
            }

            task.UpdatedAtUtc = DateTimeOffset.UtcNow;
            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                if (request.DependencyIds is not null)
                {
                    _repository.ReplaceDependencies(task.Id, task.DependencyIds);
                }
                _repository.AppendEvent(task.Id, Enum_EventKind.SystemNotice, "工单信息已更新。");
            });

            updated = task;
        }

        _notifier.NotifyChanged($"task_updated:{updated.Id}");
        return updated;
    }

    public IReadOnlyList<TaskItem> CancelTask(long taskId, Enum_CancelCascadePolicy cascadePolicy, string? reason = null)
    {
        List<TaskItem> cancelledTasks = [];
        lock (_mutationLock)
        {
            IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
            TaskItem root = RequireTask(taskById, taskId);

            if (!TaskStateMachine.CanCancel(root.Status))
            {
                throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {root.Status}，不能撤销。");
            }

            string cancelReason = string.IsNullOrWhiteSpace(reason) ? "用户主动撤销任务。" : reason.Trim();
            DateTimeOffset now = DateTimeOffset.UtcNow;

            _repository.ExecuteInTransaction(() =>
            {
                root.Status = Enum_TaskStatus.Cancelled;
                root.LastError = cancelReason;
                root.UpdatedAtUtc = now;
                _repository.UpdateTask(root);
                _repository.AppendEvent(root.Id, Enum_EventKind.Cancelled, cancelReason);
                cancelledTasks.Add(root);

                if (cascadePolicy == Enum_CancelCascadePolicy.CancelDependents)
                {
                    IReadOnlyList<long> descendants = DependencyGraphValidator.CollectTransitiveDependents(allTasks, root.Id);
                    foreach (long childId in descendants)
                    {
                        TaskItem child = taskById[childId];
                        if (!TaskStateMachine.CanCancel(child.Status))
                        {
                            continue;
                        }

                        child.Status = Enum_TaskStatus.Cancelled;
                        child.LastError = $"因前置工单 #{root.Id} 被撤销而连带取消。";
                        child.UpdatedAtUtc = now;
                        _repository.UpdateTask(child);
                        _repository.AppendEvent(child.Id, Enum_EventKind.Cancelled, child.LastError);
                        cancelledTasks.Add(child);
                    }
                }
                else if (cascadePolicy == Enum_CancelCascadePolicy.DetachDependents)
                {
                    foreach (TaskItem child in allTasks.Where(item => item.DependencyIds.Contains(root.Id)))
                    {
                        child.DependencyIds.Remove(root.Id);
                        _repository.RemoveDependencyEdge(child.Id, root.Id);
                        _repository.AppendEvent(child.Id, Enum_EventKind.SystemNotice, $"已移除被撤销的前置工单 #{root.Id}。");

                        if (child.Status == Enum_TaskStatus.Blocked && AreAllDependenciesDone(child.DependencyIds, taskById))
                        {
                            child.Status = Enum_TaskStatus.Queued;
                            child.UpdatedAtUtc = now;
                            _repository.UpdateTask(child);
                            _repository.AppendEvent(child.Id, Enum_EventKind.StatusChanged, "所有前置依赖已解除或完成，进入排队就绪状态。");
                        }
                    }
                }
            });
        }

        _notifier.NotifyChanged($"task_cancelled:{taskId}");
        return cancelledTasks;
    }

    public TaskItem RetryTask(long taskId)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
            TaskItem task = RequireTask(taskById, taskId);

            if (!TaskStateMachine.CanRetry(task.Status))
            {
                throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {task.Status}，不能重试。");
            }

            task.Status = DeterminePublishedStatus(task.DependencyIds, taskById);
            task.LastError = null;
            task.RetryCount = 0;
            task.UpdatedAtUtc = DateTimeOffset.UtcNow;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.AppendEvent(task.Id, Enum_EventKind.Retried, $"工单已重新激活，进入状态：{task.Status}");
            });
            updated = task;
        }

        _notifier.NotifyChanged($"task_retried:{updated.Id}");
        return updated;
    }

    public TaskItem? TryClaimNextQueuedTask(Func<TaskItem, bool>? canDispatchTask = null)
    {
        TaskItem? claimed = null;
        lock (_mutationLock)
        {
            IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
            int activeCount = allTasks.Count(TaskStateMachine.OccupiesExecutionSlot);
            if (activeCount >= _config.MaxConcurrency)
            {
                return null;
            }

            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
            TaskItem? candidate = allTasks
                .Where(task => task.Status == Enum_TaskStatus.Queued &&
                               AreAllDependenciesDone(task.DependencyIds, taskById) &&
                               (canDispatchTask is null || canDispatchTask(task)))
                .OrderByDescending(task => task.Priority)
                .ThenBy(task => task.Id)
                .FirstOrDefault();

            if (candidate is null)
            {
                return null;
            }

            candidate.Status = candidate.ExecutionMode == Enum_ExecutionMode.PlanOnly
                ? Enum_TaskStatus.Planning
                : Enum_TaskStatus.Running;
            candidate.LastError = null;
            candidate.UpdatedAtUtc = DateTimeOffset.UtcNow;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(candidate);
                string message = candidate.ExecutionMode == Enum_ExecutionMode.PlanOnly
                    ? "调度器已认领工单，开始制定方案（Plan-only 模式）。"
                    : "调度器已认领工单，开始自动开发。";
                _repository.AppendEvent(candidate.Id, Enum_EventKind.StatusChanged, message);
            });

            claimed = candidate;
        }

        if (claimed is not null)
        {
            _notifier.NotifyChanged($"task_claimed:{claimed.Id}");
        }

        return claimed;
    }

    public TaskItem BindExecutionContext(
        long taskId,
        string sessionId,
        string sessionTitle,
        string? branchName,
        string? worktreePath)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            TaskItem task = RequireTask(taskId);
            task.SessionId = sessionId;
            task.SessionTitle = sessionTitle;
            if (!string.IsNullOrWhiteSpace(branchName))
            {
                task.BranchName = branchName;
            }

            if (!string.IsNullOrWhiteSpace(worktreePath))
            {
                task.WorktreePath = worktreePath;
            }

            task.UpdatedAtUtc = DateTimeOffset.UtcNow;
            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.AppendEvent(
                    task.Id,
                    Enum_EventKind.SessionStarted,
                    $"已拉起会话：{sessionTitle}",
                    $"SessionId={sessionId}; Worktree={worktreePath ?? "(未分配)"}");
            });
            updated = task;
        }

        _notifier.NotifyChanged($"task_session_started:{updated.Id}");
        return updated;
    }

    public TaskItem MarkPlanSubmitted(long taskId, string summary, string? planDocPath)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            TaskItem task = RequireTask(taskId);
            if (!TaskStateMachine.CanSubmitPlan(task.Status))
            {
                throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {task.Status}，不能提交方案。");
            }

            task.Status = Enum_TaskStatus.PlanReady;
            task.PlanSummary = summary.Trim();
            task.PlanDocPath = string.IsNullOrWhiteSpace(planDocPath) ? null : planDocPath.Trim();
            task.LastError = null;
            task.UpdatedAtUtc = DateTimeOffset.UtcNow;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.AppendEvent(task.Id, Enum_EventKind.PlanSubmitted, "AI 已提交方案，等待人工审阅并决定是否开始开发。", task.PlanDocPath);
            });
            updated = task;
        }

        _notifier.NotifyChanged($"task_plan_ready:{updated.Id}");
        return updated;
    }

    public TaskItem MarkImplementationStarted(long taskId, string branchName, string worktreePath)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            TaskItem task = RequireTask(taskId);
            if (!TaskStateMachine.CanStartImplementation(task.Status) && task.Status != Enum_TaskStatus.Running)
            {
                throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {task.Status}，不能切换到开发状态。");
            }

            task.Status = Enum_TaskStatus.Running;
            task.BranchName = branchName;
            task.WorktreePath = worktreePath;
            task.LastError = null;
            task.UpdatedAtUtc = DateTimeOffset.UtcNow;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.AppendEvent(
                    task.Id,
                    Enum_EventKind.ImplementationStarted,
                    "方案已获批准，已分配最新 Worktree 并进入开发阶段。",
                    $"Branch={branchName}; Worktree={worktreePath}");
            });
            updated = task;
        }

        _notifier.NotifyChanged($"task_impl_started:{updated.Id}");
        return updated;
    }

    public TaskItem MarkSubmittedForMerge(long taskId, string? completionSummary)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            TaskItem task = RequireTask(taskId);
            if (!TaskStateMachine.CanSubmitForMerge(task.Status))
            {
                throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {task.Status}，不能提交合并。");
            }

            task.Status = Enum_TaskStatus.MergeQueued;
            if (!string.IsNullOrWhiteSpace(completionSummary))
            {
                task.CompletionSummary = completionSummary.Trim();
            }

            task.LastError = null;
            task.UpdatedAtUtc = DateTimeOffset.UtcNow;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.AppendEvent(task.Id, Enum_EventKind.MergeSubmitted, "AI 已提交开发成果，进入串行合并与验证队列。", task.CompletionSummary);
            });
            updated = task;
        }

        _notifier.NotifyChanged($"task_merge_queued:{updated.Id}");
        return updated;
    }

    public TaskItem? PeekNextMergeTask()
    {
        IReadOnlyList<TaskItem> tasks = _repository.GetAllTasks();
        return tasks
            .Where(task => task.Status == Enum_TaskStatus.MergeQueued)
            .OrderByDescending(task => task.Priority)
            .ThenBy(task => task.UpdatedAtUtc)
            .FirstOrDefault();
    }

    public TaskItem MarkMergeSucceeded(long taskId, string mergedCommitHash, string? detail = null)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
            TaskItem task = RequireTask(taskById, taskId);

            DateTimeOffset now = DateTimeOffset.UtcNow;
            task.Status = Enum_TaskStatus.Done;
            task.MergedCommitHash = mergedCommitHash;
            task.LastError = null;
            task.UpdatedAtUtc = now;
            task.CompletedAtUtc = now;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.AppendEvent(
                    task.Id,
                    Enum_EventKind.MergeSucceeded,
                    $"已合入主分支并推送，提交哈希：{mergedCommitHash}",
                    detail);

                UnlockEligibleDependentsUnderLock(allTasks, taskById, now);
            });
            updated = task;
        }

        _notifier.NotifyChanged($"task_done:{updated.Id}");
        return updated;
    }

    public TaskItem MarkMergeRetryNeeded(long taskId, string failureReason, string? outputLog)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            TaskItem task = RequireTask(taskId);
            task.RetryCount++;
            task.LastError = failureReason;
            task.UpdatedAtUtc = DateTimeOffset.UtcNow;

            bool canAutoRetry = task.RetryCount <= _config.MaxMergeRetries;
            task.Status = canAutoRetry ? Enum_TaskStatus.Running : Enum_TaskStatus.Failed;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                Enum_EventKind kind = canAutoRetry ? Enum_EventKind.MergeRetried : Enum_EventKind.MergeFailed;
                string message = canAutoRetry
                    ? $"合入或验证失败（第 {task.RetryCount}/{_config.MaxMergeRetries} 次重试），已退回修复：{failureReason}"
                    : $"合入或验证失败且超过重试上限（{_config.MaxMergeRetries} 次），需人工介入：{failureReason}";
                _repository.AppendEvent(task.Id, kind, message, outputLog);
            });
            updated = task;
        }

        _notifier.NotifyChanged($"task_merge_failed:{updated.Id}");
        return updated;
    }

    public TaskItem MarkBlockedOrFailed(long taskId, string reason, bool isBlockedReport)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            TaskItem task = RequireTask(taskId);
            task.Status = Enum_TaskStatus.Failed;
            task.LastError = reason.Trim();
            task.UpdatedAtUtc = DateTimeOffset.UtcNow;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                Enum_EventKind kind = isBlockedReport ? Enum_EventKind.BlockedReported : Enum_EventKind.SystemNotice;
                _repository.AppendEvent(task.Id, kind, task.LastError);
            });
            updated = task;
        }

        _notifier.NotifyChanged($"task_failed:{updated.Id}");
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
        bool autoDetected = false)
    {
        TaskItem updated;
        lock (_mutationLock)
        {
            IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
            Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
            TaskItem task = RequireTask(taskById, taskId);

            if (!TaskStateMachine.CanMarkCompletedManually(task.Status))
            {
                throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {task.Status}，不能直接标记为已完成。");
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

            task.LastError = null;
            task.UpdatedAtUtc = now;
            task.CompletedAtUtc = now;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                string hashPart = string.IsNullOrWhiteSpace(task.MergedCommitHash)
                    ? "无"
                    : task.MergedCommitHash[..Math.Min(12, task.MergedCommitHash.Length)];
                string msg = autoDetected
                    ? $"已自动监听到外部会话完成并推送主分支（提交：{hashPart}），标记为已完成并解锁下游工单。"
                    : $"已手动标记为已完成（提交：{hashPart}），并解锁所有下游依赖工单。";
                _repository.AppendEvent(task.Id, Enum_EventKind.MergeSucceeded, msg, task.CompletionSummary);

                UnlockEligibleDependentsUnderLock(allTasks, taskById, now);
            });

            updated = task;
        }

        _notifier.NotifyChanged($"task_done:{updated.Id}");
        return updated;
    }

    public IReadOnlyList<TaskItem> GetActiveExternalSessionTasks()
    {
        return _repository.GetAllTasks()
            .Where(item => item.ExecutionMode == Enum_ExecutionMode.ExternalSession &&
                           item.Status == Enum_TaskStatus.Running &&
                           !string.IsNullOrWhiteSpace(item.SessionId))
            .ToList();
    }

    public TaskItem BindWaitingSession(long taskId, string sessionId, string? sessionTitle)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            throw new ArgumentException("会话 ID 不能为空。", nameof(sessionId));
        }

        TaskItem updated;
        lock (_mutationLock)
        {
            TaskItem task = RequireTask(taskId);
            if (!TaskStateMachine.CanEditDependencies(task.Status))
            {
                throw new InvalidOperationException($"工单 #{taskId} 当前状态为 {task.Status}，不能绑定等待唤醒会话。");
            }

            if (task.ExecutionMode == Enum_ExecutionMode.ExternalSession)
            {
                throw new InvalidOperationException($"工单 #{taskId} 是外部追踪工单，不能切换为等待唤醒模式。");
            }

            task.DispatchMode = Enum_SessionDispatchMode.WakeBoundSession;
            task.SessionId = sessionId.Trim();
            task.SessionTitle = string.IsNullOrWhiteSpace(sessionTitle)
                ? $"[#{task.Id}][等待唤醒] {task.Title}"
                : sessionTitle.Trim();
            task.UpdatedAtUtc = DateTimeOffset.UtcNow;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.AppendEvent(
                    task.Id,
                    Enum_EventKind.SystemNotice,
                    $"已绑定现有会话等待唤醒：{task.SessionId}（前置满足后将直接唤醒该会话，不再新开会话）。");
            });

            updated = task;
        }

        _notifier.NotifyChanged($"task_wait_bound:{updated.Id}");
        return updated;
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
            TaskItem task = RequireTask(taskId);
            task.Status = Enum_TaskStatus.Queued;
            task.UpdatedAtUtc = DateTimeOffset.UtcNow;

            _repository.ExecuteInTransaction(() =>
            {
                _repository.UpdateTask(task);
                _repository.AppendEvent(task.Id, Enum_EventKind.StatusChanged, reason);
            });

            updated = task;
        }

        _notifier.NotifyChanged($"task_requeued:{updated.Id}");
        return updated;
    }

    private TaskItem CreateTaskUnderLock(CreateTaskRequest request)
    {
        IReadOnlyList<TaskItem> allTasks = _repository.GetAllTasks();
        Dictionary<long, TaskItem> taskById = allTasks.ToDictionary(item => item.Id);
        List<long> distinctDeps = request.DependencyIds.Distinct().ToList();
        EnsureDependenciesExist(distinctDeps, taskById);

        DateTimeOffset now = DateTimeOffset.UtcNow;
        Enum_TaskStatus initialStatus = request.PublishImmediately
            ? DeterminePublishedStatus(distinctDeps, taskById)
            : Enum_TaskStatus.Draft;

        TaskItem item = new()
        {
            Title = request.Title.Trim(),
            Description = request.Description.Trim(),
            Priority = request.Priority,
            ExecutionMode = request.ExecutionMode,
            Status = initialStatus,
            AutoMerge = request.AutoMerge ?? _config.AutoMergeByDefault,
            AdapterName = string.IsNullOrWhiteSpace(request.AdapterName) ? _config.DefaultAdapter : request.AdapterName.Trim(),
            Model = string.IsNullOrWhiteSpace(request.Model) ? _config.DefaultModel : request.Model.Trim(),
            VerifyPreset = string.IsNullOrWhiteSpace(request.VerifyPreset) ? BoardCoreConsts.VERIFY_PRESET_DEFAULT : request.VerifyPreset.Trim(),
            DependencyIds = distinctDeps,
            CreatedAtUtc = now,
            UpdatedAtUtc = now
        };

        _repository.ExecuteInTransaction(() =>
        {
            _repository.InsertTask(item);
            string msg = request.PublishImmediately
                ? $"工单已创建并发布，初始状态：{item.Status}"
                : "工单已创建为草稿。";
            _repository.AppendEvent(item.Id, Enum_EventKind.Created, msg);
        });

        return item;
    }

    private void UnlockEligibleDependentsUnderLock(
        IReadOnlyList<TaskItem> allTasks,
        Dictionary<long, TaskItem> taskById,
        DateTimeOffset now)
    {
        foreach (TaskItem candidate in allTasks.Where(item => item.Status == Enum_TaskStatus.Blocked))
        {
            if (AreAllDependenciesDone(candidate.DependencyIds, taskById))
            {
                candidate.Status = Enum_TaskStatus.Queued;
                candidate.UpdatedAtUtc = now;
                _repository.UpdateTask(candidate);
                _repository.AppendEvent(candidate.Id, Enum_EventKind.StatusChanged, "所有前置工单已完成，自动解锁并进入排队就绪状态。");
            }
        }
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
