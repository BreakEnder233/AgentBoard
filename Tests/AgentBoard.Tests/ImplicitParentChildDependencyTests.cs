using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;

namespace AgentBoard.Tests;

public sealed class ImplicitParentChildDependencyTests : IDisposable
{
    private readonly string _tempDir;
    private readonly TaskBoardService _service;

    public ImplicitParentChildDependencyTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "AgentBoardTests", "ImplicitParentChild", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);

        BoardProjectConfig config = new()
        {
            RepositoryName = "ImplicitDepRepo",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            MaxConcurrency = 4,
            MaxMergeRetries = 2
        };

        SqliteTaskRepository repository = new(config.ResolveDatabasePath());
        repository.Initialize();
        _service = new TaskBoardService(repository, config, new BoardChangeNotifier());
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempDir))
            {
                Directory.Delete(_tempDir, recursive: true);
            }
        }
        catch
        {
            // SQLite 句柄释放延迟时忽略临时目录清理错误。
        }
    }

    private void ClaimAndComplete(long taskId, string hash, string summary = "done")
    {
        TaskItem current = _service.GetTaskDetail(taskId)!.Task;
        if (current.Status == Enum_TaskStatus.Queued)
        {
            _service.ClaimSpecificQueuedTask(taskId);
        }

        _service.MarkCompletedManually(taskId, hash, summary, autoDetected: false, skipParentAuditValidation: true);
    }

    // 行为: PlanOnly/Workflow/AutoImplement/Manual 全类型父单均自动隐式依赖未归档直接子单并随子单终结自动解锁
    [Theory]
    [InlineData(Enum_ExecutionMode.PlanOnly, null, Enum_TaskStatus.Queued, Enum_WaitKind.None)]
    [InlineData(Enum_ExecutionMode.Workflow, "builtin:standard", Enum_TaskStatus.Queued, Enum_WaitKind.None)]
    [InlineData(Enum_ExecutionMode.AutoImplement, null, Enum_TaskStatus.Queued, Enum_WaitKind.None)]
    [InlineData(Enum_ExecutionMode.Manual, null, Enum_TaskStatus.Waiting, Enum_WaitKind.HumanAction)]
    public void AllParentExecutionModes_ImplicitlyBlockOnActiveChildren_AndAutoUnlockWhenAllChildrenTerminal(
        Enum_ExecutionMode mode,
        string? workflowId,
        Enum_TaskStatus expectedUnlockedStatus,
        Enum_WaitKind expectedUnlockedWaitKind)
    {
        TaskItem parent = _service.CreateTask(new CreateTaskRequest
        {
            Title = $"父单-{mode}",
            ExecutionMode = mode,
            WorkflowId = workflowId,
            PublishImmediately = false
        });
        TaskItem child1 = _service.CreateTask(new CreateTaskRequest
        {
            Title = "子单1",
            ParentTaskId = parent.Id,
            PublishImmediately = true
        });
        TaskItem child2 = _service.CreateTask(new CreateTaskRequest
        {
            Title = "子单2",
            ParentTaskId = parent.Id,
            PublishImmediately = true
        });

        // 零触碰 parent.DependencyIds，发布父单即因隐式依赖进入 Blocked
        TaskItem publishedParent = _service.PublishTask(parent.Id);
        Assert.Equal(Enum_TaskStatus.Blocked, publishedParent.Status);
        Assert.Empty(publishedParent.DependencyIds);

        // 调度器不得错误认领存在未完成子单的父单
        Assert.Null(_service.TryClaimNextQueuedTask(t => t.Id == parent.Id));
        Assert.Throws<InvalidOperationException>(() => _service.ClaimSpecificQueuedTask(parent.Id));

        // 第一个子单完成后仍应保持 Blocked
        ClaimAndComplete(child1.Id, "hash-c1", "c1 done");
        Assert.Equal(Enum_TaskStatus.Blocked, _service.GetTaskDetail(parent.Id)!.Task.Status);

        // 第二个子单撤销（终态 Cancelled）后，全部未归档直接子单均终结 -> 父单自动解锁
        _service.CancelTask(child2.Id, Enum_CancelCascadePolicy.KeepDependentsBlocked, "无需执行");
        TaskItem unlockedParent = _service.GetTaskDetail(parent.Id)!.Task;
        Assert.Equal(expectedUnlockedStatus, unlockedParent.Status);
        Assert.Equal(expectedUnlockedWaitKind, unlockedParent.WaitKind);
        Assert.Empty(unlockedParent.DependencyIds);
    }

    // 行为: UpdateTask 与 BatchUpdateTasks 编辑显式依赖时统一校验隐式子单前置，不会提前放行存在未终结子单的父单
    [Fact]
    public void UpdateTask_And_BatchUpdateTasks_RespectImplicitChildPrerequisites_WhenEditingExplicitDependencies()
    {
        TaskItem external = _service.CreateTask(new CreateTaskRequest { Title = "外部已完结单", PublishImmediately = true });
        ClaimAndComplete(external.Id, "ext-hash", "done");

        TaskItem parentA = _service.CreateTask(new CreateTaskRequest
        {
            Title = "AutoImplement 父单 A",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            PublishImmediately = true
        });
        TaskItem childA = _service.CreateTask(new CreateTaskRequest
        {
            Title = "子单 A1",
            ParentTaskId = parentA.Id,
            PublishImmediately = true
        });
        Assert.Equal(Enum_TaskStatus.Blocked, _service.GetTaskDetail(parentA.Id)!.Task.Status);

        // 单条 UpdateTask 设置已完成的外部依赖，但因仍有未终结子单，父单必须维持 Blocked
        TaskItem updatedA = _service.UpdateTask(parentA.Id, new UpdateTaskRequest
        {
            DependencyIds = [external.Id]
        });
        Assert.Equal(Enum_TaskStatus.Blocked, updatedA.Status);
        Assert.Equal([external.Id], updatedA.DependencyIds);

        // 批量 BatchUpdateTasks 移除外部依赖，但因仍有未终结子单，父单仍必须维持 Blocked
        BatchUpdateTasksResult batchRes = _service.BatchUpdateTasks(new BatchUpdateTasksRequest
        {
            TaskIds = [parentA.Id],
            RemoveDependencyIds = [external.Id]
        });
        Assert.Empty(batchRes.FailedTasks);
        Assert.Single(batchRes.UpdatedTasks);
        Assert.Equal(Enum_TaskStatus.Blocked, batchRes.UpdatedTasks[0].Status);
        Assert.Empty(batchRes.UpdatedTasks[0].DependencyIds);

        // 子单完成后自动解锁
        ClaimAndComplete(childA.Id, "a1-hash", "done");
        Assert.Equal(Enum_TaskStatus.Queued, _service.GetTaskDetail(parentA.Id)!.Task.Status);
    }

    // 行为: 向 Blocked/Queued/Waiting(HumanAction)/Done/Draft/Running 父单动态追加子单时按规则自动联动且零触碰 DependencyIds
    [Fact]
    public void AppendingChild_ReconcilesParentStates_AcrossDraftQueuedWaitingHumanRunningDoneArchived_WithoutTouchingDependencyIds()
    {
        List<long> humanNotifications = [];
        _service.HumanActionReady += t => humanNotifications.Add(t.Id);

        // 1. Draft 父单：保持 Draft，发布时自动进入 Blocked
        TaskItem draftParent = _service.CreateTask(new CreateTaskRequest { Title = "Draft父单", PublishImmediately = false });
        _service.CreateTask(new CreateTaskRequest { Title = "Draft下子单", ParentTaskId = draftParent.Id, PublishImmediately = false });
        Assert.Equal(Enum_TaskStatus.Draft, _service.GetTaskDetail(draftParent.Id)!.Task.Status);
        Assert.Empty(_service.GetTaskDetail(draftParent.Id)!.Task.DependencyIds);
        Assert.Equal(Enum_TaskStatus.Blocked, _service.PublishTask(draftParent.Id).Status);

        // 2. Queued 父单：追加子单自动回退至 Blocked
        TaskItem queuedParent = _service.CreateTask(new CreateTaskRequest { Title = "Queued父单", PublishImmediately = true });
        Assert.Equal(Enum_TaskStatus.Queued, queuedParent.Status);
        TaskItem queuedChild = _service.CreateTask(new CreateTaskRequest { Title = "Queued下新子单", ParentTaskId = queuedParent.Id, PublishImmediately = true });
        TaskItem queuedParentAfter = _service.GetTaskDetail(queuedParent.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Blocked, queuedParentAfter.Status);
        Assert.Empty(queuedParentAfter.DependencyIds);
        Assert.Null(_service.TryClaimNextQueuedTask(t => t.Id == queuedParent.Id));

        // 3. Waiting(HumanAction) 人工父单：追加子单自动回退至 Blocked，子单完成后重新进入 Waiting(HumanAction)
        TaskItem manualParent = _service.CreateTask(new CreateTaskRequest
        {
            Title = "人工父单",
            ExecutionMode = Enum_ExecutionMode.Manual,
            PublishImmediately = true
        });
        Assert.Equal(Enum_TaskStatus.Waiting, manualParent.Status);
        Assert.Equal(Enum_WaitKind.HumanAction, manualParent.WaitKind);
        humanNotifications.Clear();

        TaskItem manualChild = _service.CreateTask(new CreateTaskRequest { Title = "人工父单新子单", ParentTaskId = manualParent.Id, PublishImmediately = true });
        TaskItem manualParentBlocked = _service.GetTaskDetail(manualParent.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Blocked, manualParentBlocked.Status);
        Assert.Equal(Enum_WaitKind.None, manualParentBlocked.WaitKind);
        Assert.Empty(manualParentBlocked.DependencyIds);

        ClaimAndComplete(manualChild.Id, "mc-hash", "done");
        TaskItem manualParentReady = _service.GetTaskDetail(manualParent.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Waiting, manualParentReady.Status);
        Assert.Equal(Enum_WaitKind.HumanAction, manualParentReady.WaitKind);
        Assert.Contains(manualParent.Id, humanNotifications);

        // 4. Running 与 Waiting(Collaboration) 父单：动态派发子单不强制打断
        TaskItem runningParent = _service.CreateTask(new CreateTaskRequest { Title = "Running父单", PublishImmediately = true });
        TaskItem? claimedRunning = _service.TryClaimNextQueuedTask(t => t.Id == runningParent.Id);
        Assert.NotNull(claimedRunning);
        Assert.Equal(Enum_TaskStatus.Running, claimedRunning.Status);
        TaskItem runningSub = _service.CreateTask(new CreateTaskRequest { Title = "Running动态子单", ParentTaskId = runningParent.Id, PublishImmediately = true });
        Assert.Equal(Enum_TaskStatus.Running, _service.GetTaskDetail(runningParent.Id)!.Task.Status);

        _service.BeginWaitingForTasks(runningParent.Id, [runningSub.Id], Enum_WaitMode.All, timeoutSeconds: 120, reason: "等待动态子单");
        Assert.Equal(Enum_TaskStatus.Waiting, _service.GetTaskDetail(runningParent.Id)!.Task.Status);
        Assert.Equal(Enum_WaitKind.Collaboration, _service.GetTaskDetail(runningParent.Id)!.Task.WaitKind);
        _service.CreateTask(new CreateTaskRequest { Title = "Waiting协作期间再追加子单", ParentTaskId = runningParent.Id, PublishImmediately = true });
        Assert.Equal(Enum_TaskStatus.Waiting, _service.GetTaskDetail(runningParent.Id)!.Task.Status);
        Assert.Equal(Enum_WaitKind.Collaboration, _service.GetTaskDetail(runningParent.Id)!.Task.WaitKind);

        // 5. Done（未归档）父单：追加新子单自动重开至 Blocked（清空 CompletedAtUtc、记事件、零改 DependencyIds），新子单完成后再次解锁
        TaskItem doneParent = _service.CreateTask(new CreateTaskRequest
        {
            Title = "已完结父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = true
        });
        ClaimAndComplete(doneParent.Id, "done-v1", "v1 完成");
        TaskItem doneSnapshot = _service.GetTaskDetail(doneParent.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Done, doneSnapshot.Status);
        Assert.NotNull(doneSnapshot.CompletedAtUtc);

        TaskItem appendedChild = _service.CreateTask(new CreateTaskRequest
        {
            Title = "需求扩范围追加子单",
            ParentTaskId = doneParent.Id,
            PublishImmediately = true
        });
        TaskDetailSnapshot reopenedDetail = _service.GetTaskDetail(doneParent.Id)!;
        Assert.Equal(Enum_TaskStatus.Blocked, reopenedDetail.Task.Status);
        Assert.Null(reopenedDetail.Task.CompletedAtUtc);
        Assert.Empty(reopenedDetail.Task.DependencyIds);
        Assert.Contains(reopenedDetail.Events, ev =>
            ev.Kind == Enum_EventKind.StatusChanged &&
            ev.Message.Contains($"#{appendedChild.Id}") &&
            ev.Message.Contains("自动重开"));

        ClaimAndComplete(appendedChild.Id, "done-v2-child", "扩范围完成");
        Assert.Equal(Enum_TaskStatus.Queued, _service.GetTaskDetail(doneParent.Id)!.Task.Status);

        // 6. Done（已归档）父单：不自动重开
        TaskItem archivedDoneParent = _service.CreateTask(new CreateTaskRequest { Title = "已归档完结父单", PublishImmediately = true });
        ClaimAndComplete(archivedDoneParent.Id, "arch-done", "done");
        _service.ArchiveTask(archivedDoneParent.Id, archived: true);
        _service.CreateTask(new CreateTaskRequest { Title = "已归档父单下新单", ParentTaskId = archivedDoneParent.Id, PublishImmediately = true });
        Assert.Equal(Enum_TaskStatus.Done, _service.GetTaskDetail(archivedDoneParent.Id)!.Task.Status);

        // 清理 queuedChild 顺便验证解锁
        ClaimAndComplete(queuedChild.Id, "qc-hash", "done");
        Assert.Equal(Enum_TaskStatus.Queued, _service.GetTaskDetail(queuedParent.Id)!.Task.Status);
    }

    // 行为: CreateTaskBatch 同批创建立即发布父单与子单时，父单自动联动回退 Blocked 且返回快照同步最新状态
    [Fact]
    public void CreateTaskBatch_PublishedParentAndChildInSameBatch_AutoBlocksParentWithoutManualNotificationLeak()
    {
        List<long> humanNotifications = [];
        _service.HumanActionReady += t => humanNotifications.Add(t.Id);

        IReadOnlyList<TaskItem> created = _service.CreateTaskBatch(
        [
            new BatchTaskSpec
            {
                TempKey = "parent",
                Title = "同批人工父单",
                ExecutionMode = Enum_ExecutionMode.Manual,
                PublishImmediately = true
            },
            new BatchTaskSpec
            {
                TempKey = "child",
                Title = "同批子单",
                ParentTempKey = "parent",
                PublishImmediately = true
            }
        ]);

        Assert.Equal(2, created.Count);
        TaskItem parent = created.Single(t => t.Title == "同批人工父单");
        Assert.Equal(Enum_TaskStatus.Blocked, parent.Status);
        Assert.Equal(Enum_WaitKind.None, parent.WaitKind);
        Assert.Empty(parent.DependencyIds);
        Assert.DoesNotContain(parent.Id, humanNotifications);
    }

    // 行为: UpdateTask 与 BatchUpdateTasks 换父单或 ClearParentTaskId 时，双向联动旧父单解锁与新父单阻塞/重开
    [Fact]
    public void ReparentingAndClearingParent_ReconcilesOldAndNewParentsBidirectionally()
    {
        TaskItem oldParent = _service.CreateTask(new CreateTaskRequest { Title = "旧父单", PublishImmediately = false });
        TaskItem newParent = _service.CreateTask(new CreateTaskRequest { Title = "新父单", PublishImmediately = true });
        TaskItem child = _service.CreateTask(new CreateTaskRequest { Title = "待迁移子单", ParentTaskId = oldParent.Id, PublishImmediately = true });
        _service.PublishTask(oldParent.Id);

        Assert.Equal(Enum_TaskStatus.Blocked, _service.GetTaskDetail(oldParent.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Queued, _service.GetTaskDetail(newParent.Id)!.Task.Status);

        // 1. UpdateTask 迁移至 newParent：oldParent 解锁，newParent 回退 Blocked
        _service.UpdateTask(child.Id, new UpdateTaskRequest { ParentTaskId = newParent.Id });
        Assert.Equal(Enum_TaskStatus.Queued, _service.GetTaskDetail(oldParent.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Blocked, _service.GetTaskDetail(newParent.Id)!.Task.Status);
        Assert.Empty(_service.GetTaskDetail(oldParent.Id)!.Task.DependencyIds);
        Assert.Empty(_service.GetTaskDetail(newParent.Id)!.Task.DependencyIds);

        // 2. UpdateTask 解除父子关系 ClearParentTaskId：newParent 解锁
        _service.UpdateTask(child.Id, new UpdateTaskRequest { ClearParentTaskId = true });
        Assert.Equal(Enum_TaskStatus.Queued, _service.GetTaskDetail(newParent.Id)!.Task.Status);

        // 3. BatchUpdateTasks 重新挂回 Done 的 oldParent：oldParent 自动重开至 Blocked
        ClaimAndComplete(oldParent.Id, "old-done", "done");
        Assert.Equal(Enum_TaskStatus.Done, _service.GetTaskDetail(oldParent.Id)!.Task.Status);

        BatchUpdateTasksResult batchAttach = _service.BatchUpdateTasks(new BatchUpdateTasksRequest
        {
            TaskIds = [child.Id],
            ParentTaskId = oldParent.Id
        });
        Assert.Empty(batchAttach.FailedTasks);
        TaskItem reopenedOldParent = _service.GetTaskDetail(oldParent.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Blocked, reopenedOldParent.Status);
        Assert.Null(reopenedOldParent.CompletedAtUtc);

        // 4. BatchUpdateTasks ClearParentTaskId：oldParent 立即解锁
        BatchUpdateTasksResult batchDetach = _service.BatchUpdateTasks(new BatchUpdateTasksRequest
        {
            TaskIds = [child.Id],
            ClearParentTaskId = true
        });
        Assert.Empty(batchDetach.FailedTasks);
        Assert.Equal(Enum_TaskStatus.Queued, _service.GetTaskDetail(oldParent.Id)!.Task.Status);
    }

    // 行为: 归档未终结子单可解锁父单，取消归档未终结子单则自动回退/重开父单至 Blocked；终态子单归档操作不误干扰父单
    [Fact]
    public void ArchiveAndUnarchiveChild_ReconcilesParentStatusCorrectly()
    {
        TaskItem parent = _service.CreateTask(new CreateTaskRequest { Title = "父单", PublishImmediately = false });
        TaskItem activeChild = _service.CreateTask(new CreateTaskRequest { Title = "活跃子单", ParentTaskId = parent.Id, PublishImmediately = true });
        TaskItem doneChild = _service.CreateTask(new CreateTaskRequest { Title = "已完成子单", ParentTaskId = parent.Id, PublishImmediately = true });
        ClaimAndComplete(doneChild.Id, "dc-hash", "done");
        _service.PublishTask(parent.Id);
        Assert.Equal(Enum_TaskStatus.Blocked, _service.GetTaskDetail(parent.Id)!.Task.Status);

        // 归档活跃子单 -> 父单解锁进入 Queued
        _service.ArchiveTask(activeChild.Id, archived: true);
        Assert.Equal(Enum_TaskStatus.Queued, _service.GetTaskDetail(parent.Id)!.Task.Status);

        // 取消归档活跃子单 -> 父单回退至 Blocked
        _service.ArchiveTask(activeChild.Id, archived: false);
        Assert.Equal(Enum_TaskStatus.Blocked, _service.GetTaskDetail(parent.Id)!.Task.Status);

        // 归档活跃子单使父单解锁并标记父单 Done，再取消归档已完成子单 -> 父单保持 Done
        _service.ArchiveTask(activeChild.Id, archived: true);
        ClaimAndComplete(parent.Id, "p-done", "done");
        _service.ArchiveTask(doneChild.Id, archived: true);
        _service.ArchiveTask(doneChild.Id, archived: false);
        Assert.Equal(Enum_TaskStatus.Done, _service.GetTaskDetail(parent.Id)!.Task.Status);

        // 取消归档未终结子单 -> 未归档 Done 父单自动重开至 Blocked
        _service.ArchiveTask(activeChild.Id, archived: false);
        TaskItem reopenedParent = _service.GetTaskDetail(parent.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Blocked, reopenedParent.Status);
        Assert.Null(reopenedParent.CompletedAtUtc);
    }

    // 行为: 重试 Cancelled 或 Failed 子单时自动重锁/重开父单至 Blocked，且不修改父单显式 DependencyIds
    [Fact]
    public void RetryChild_RelocksOrReopensParent_WithoutTouchingParentDependencies()
    {
        TaskItem parent = _service.CreateTask(new CreateTaskRequest { Title = "父单", PublishImmediately = false });
        TaskItem child = _service.CreateTask(new CreateTaskRequest { Title = "子单", ParentTaskId = parent.Id, PublishImmediately = true });
        _service.PublishTask(parent.Id);
        Assert.Equal(Enum_TaskStatus.Blocked, _service.GetTaskDetail(parent.Id)!.Task.Status);

        // 子单撤销 -> 父单自动解锁至 Queued
        _service.CancelTask(child.Id, Enum_CancelCascadePolicy.KeepDependentsBlocked, "暂时取消");
        Assert.Equal(Enum_TaskStatus.Queued, _service.GetTaskDetail(parent.Id)!.Task.Status);

        // 重试已撤销子单 -> Queued 父单自动回退至 Blocked
        _service.RetryTask(child.Id);
        Assert.Equal(Enum_TaskStatus.Queued, _service.GetTaskDetail(child.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Blocked, _service.GetTaskDetail(parent.Id)!.Task.Status);
        Assert.Empty(_service.GetTaskDetail(parent.Id)!.Task.DependencyIds);

        // 再次撤销子单 -> 父单解锁 -> 父单标记 Done -> 再次重试子单 -> Done 父单自动重开至 Blocked
        _service.CancelTask(child.Id, Enum_CancelCascadePolicy.KeepDependentsBlocked, "二次取消");
        ClaimAndComplete(parent.Id, "p-done", "done");
        Assert.Equal(Enum_TaskStatus.Done, _service.GetTaskDetail(parent.Id)!.Task.Status);

        _service.RetryTask(child.Id);
        TaskItem reopenedParent = _service.GetTaskDetail(parent.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Blocked, reopenedParent.Status);
        Assert.Null(reopenedParent.CompletedAtUtc);
        Assert.Empty(reopenedParent.DependencyIds);

        // Failed 子单重试（含父单控重 requireFailedOnly=true）：父单维持 Blocked 且不改显式依赖
        _service.ClaimSpecificQueuedTask(child.Id);
        _service.MarkBlockedOrFailed(child.Id, "模拟瞬时失败", isBlockedReport: false);
        Assert.Equal(Enum_TaskStatus.Failed, _service.GetTaskDetail(child.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Blocked, _service.GetTaskDetail(parent.Id)!.Task.Status);

        _service.RetryTask(child.Id, requireFailedOnly: true);
        Assert.Equal(Enum_TaskStatus.Queued, _service.GetTaskDetail(child.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Blocked, _service.GetTaskDetail(parent.Id)!.Task.Status);
        Assert.Empty(_service.GetTaskDetail(parent.Id)!.Task.DependencyIds);
    }

    // 行为: 嵌套三层父子关系中，向已完结中间父单追加孙单时向上级联重开未归档的祖父单
    [Fact]
    public void NestedGrandChildAppend_CascadesReopenToGrandParent()
    {
        TaskItem grandParent = _service.CreateTask(new CreateTaskRequest { Title = "祖父单", PublishImmediately = true });
        TaskItem parent = _service.CreateTask(new CreateTaskRequest { Title = "父单", ParentTaskId = grandParent.Id, PublishImmediately = true });
        ClaimAndComplete(parent.Id, "p-hash", "done");
        ClaimAndComplete(grandParent.Id, "gp-hash", "done");

        Assert.Equal(Enum_TaskStatus.Done, _service.GetTaskDetail(parent.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Done, _service.GetTaskDetail(grandParent.Id)!.Task.Status);

        // 追加孙单 -> 父单重开至 Blocked -> 祖父单也自动重开至 Blocked
        _service.CreateTask(new CreateTaskRequest { Title = "孙单", ParentTaskId = parent.Id, PublishImmediately = true });
        Assert.Equal(Enum_TaskStatus.Blocked, _service.GetTaskDetail(parent.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Blocked, _service.GetTaskDetail(grandParent.Id)!.Task.Status);
    }

    // 行为: 防隐式循环死锁——拦截子单及其下游反向依赖祖先父单，并向后兼容历史显式传入子单到父单 DependencyIds
    [Fact]
    public void ImplicitCycleDetection_BlocksChildOrDescendantDependingOnAncestor_AndKeepsLegacyParentDependsOnChildCompatible()
    {
        TaskItem grandParent = _service.CreateTask(new CreateTaskRequest { Title = "祖父单", PublishImmediately = false });
        TaskItem parent = _service.CreateTask(new CreateTaskRequest { Title = "父单", ParentTaskId = grandParent.Id, PublishImmediately = false });
        TaskItem child = _service.CreateTask(new CreateTaskRequest { Title = "子单", ParentTaskId = parent.Id, PublishImmediately = false });

        // 1. 新建子单直接显式依赖父单 -> 拦截
        Assert.Throws<InvalidOperationException>(() => _service.CreateTask(new CreateTaskRequest
        {
            Title = "反向依赖父单的子单",
            ParentTaskId = parent.Id,
            DependencyIds = [parent.Id],
            PublishImmediately = false
        }));

        // 2. 更新子单反向依赖父单或祖父单 -> 拦截
        Assert.Throws<InvalidOperationException>(() => _service.UpdateTask(child.Id, new UpdateTaskRequest
        {
            DependencyIds = [parent.Id]
        }));
        Assert.Throws<InvalidOperationException>(() => _service.UpdateTask(child.Id, new UpdateTaskRequest
        {
            DependencyIds = [grandParent.Id]
        }));

        // 3. 间接环：外部单 X 依赖祖父单，再让子单依赖 X -> 形成 GrandParent -> Parent -> Child -> X -> GrandParent 环，拦截
        TaskItem externalAfterGrandParent = _service.CreateTask(new CreateTaskRequest
        {
            Title = "依赖祖父单的外部单",
            DependencyIds = [grandParent.Id],
            PublishImmediately = false
        });
        Assert.Throws<InvalidOperationException>(() => _service.UpdateTask(child.Id, new UpdateTaskRequest
        {
            DependencyIds = [externalAfterGrandParent.Id]
        }));

        // 4. 反向建立间接环：先让独立单 Y 成为子单前置（Child -> Y），再让 Y 依赖 Parent -> 拦截
        TaskItem standaloneY = _service.CreateTask(new CreateTaskRequest { Title = "独立前置Y", PublishImmediately = false });
        _service.UpdateTask(child.Id, new UpdateTaskRequest { DependencyIds = [standaloneY.Id] });
        Assert.Throws<InvalidOperationException>(() => _service.UpdateTask(standaloneY.Id, new UpdateTaskRequest
        {
            DependencyIds = [parent.Id]
        }));

        // 5. 先有显式依赖 A -> B，再通过 UpdateTask / BatchUpdateTasks 将 A 挂到 B 名下 -> 拦截
        TaskItem taskB = _service.CreateTask(new CreateTaskRequest { Title = "B", PublishImmediately = false });
        TaskItem taskA = _service.CreateTask(new CreateTaskRequest { Title = "A", DependencyIds = [taskB.Id], PublishImmediately = false });
        Assert.Throws<InvalidOperationException>(() => _service.UpdateTask(taskA.Id, new UpdateTaskRequest
        {
            ParentTaskId = taskB.Id
        }));
        BatchUpdateTasksResult batchCycle = _service.BatchUpdateTasks(new BatchUpdateTasksRequest
        {
            TaskIds = [taskA.Id],
            ParentTaskId = taskB.Id
        });
        Assert.Single(batchCycle.FailedTasks);
        Assert.Empty(batchCycle.UpdatedTasks);

        // 6. CreateTaskBatch 批量内隐式环（直接与间接）原子拦截
        int countBeforeBatch = _service.ListTasks().Count;
        Assert.Throws<InvalidOperationException>(() => _service.CreateTaskBatch(
        [
            new BatchTaskSpec { TempKey = "p", Title = "批量父单" },
            new BatchTaskSpec { TempKey = "c", Title = "批量子单反向依赖父单", ParentTempKey = "p", DependsOnTempKeys = ["p"] }
        ]));
        Assert.Throws<InvalidOperationException>(() => _service.CreateTaskBatch(
        [
            new BatchTaskSpec { TempKey = "p", Title = "批量父单" },
            new BatchTaskSpec { TempKey = "x", Title = "中间单依赖父单", DependsOnTempKeys = ["p"] },
            new BatchTaskSpec { TempKey = "c", Title = "子单依赖中间单", ParentTempKey = "p", DependsOnTempKeys = ["x"] }
        ]));
        Assert.Equal(countBeforeBatch, _service.ListTasks().Count);

        // 7. 向后兼容：历史调用方仍显式将子单传入父单 DependencyIds -> 幂等通过不报错
        TaskItem legacyParent = _service.UpdateTask(parent.Id, new UpdateTaskRequest
        {
            DependencyIds = [child.Id]
        });
        Assert.Equal([child.Id], legacyParent.DependencyIds);
    }
}
