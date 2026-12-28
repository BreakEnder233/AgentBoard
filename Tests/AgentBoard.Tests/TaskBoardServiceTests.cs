using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;

namespace AgentBoard.Tests;

public sealed class TaskBoardServiceTests : IDisposable
{
    private readonly string _tempDir;
    private readonly TaskBoardService _service;

    public TaskBoardServiceTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "AgentBoardTests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);

        BoardProjectConfig config = new()
        {
            RepositoryName = "TestRepo",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            MaxConcurrency = 2,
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

    [Fact]
    public void Dependencies_UnlockDownstreamAfterDone_AndClaimFollowsPriorityAndConcurrency()
    {
        TaskItem lowPrio = _service.CreateTask(new CreateTaskRequest { Title = "低优先级", Priority = 10, PublishImmediately = true });
        TaskItem highPrio = _service.CreateTask(new CreateTaskRequest { Title = "高优先级", Priority = 90, PublishImmediately = true });
        TaskItem child = _service.CreateTask(new CreateTaskRequest
        {
            Title = "依赖高优先级任务",
            Priority = 100,
            DependencyIds = [highPrio.Id],
            PublishImmediately = true
        });

        Assert.Equal(Enum_TaskStatus.Blocked, child.Status);

        TaskItem? first = _service.TryClaimNextQueuedTask();
        TaskItem? second = _service.TryClaimNextQueuedTask();
        TaskItem? third = _service.TryClaimNextQueuedTask();

        Assert.NotNull(first);
        Assert.NotNull(second);
        Assert.Equal(highPrio.Id, first.Id);
        Assert.Equal(lowPrio.Id, second.Id);
        Assert.Null(third);

        _service.MarkSubmittedForMerge(highPrio.Id, "完成核心接口");
        _service.MarkMergeSucceeded(highPrio.Id, "abcdef1234567890");

        TaskDetailSnapshot? childDetail = _service.GetTaskDetail(child.Id);
        Assert.NotNull(childDetail);
        Assert.Equal(Enum_TaskStatus.Queued, childDetail.Task.Status);
        Assert.Single(childDetail.Prerequisites);
        Assert.Equal("abcdef1234567890", childDetail.Prerequisites[0].MergedCommitHash);
    }

    [Fact]
    public void CycleDetection_RejectsUpdateCycleAndBatchCycleAtomically()
    {
        TaskItem taskA = _service.CreateTask(new CreateTaskRequest { Title = "A", PublishImmediately = false });
        TaskItem taskB = _service.CreateTask(new CreateTaskRequest
        {
            Title = "B",
            DependencyIds = [taskA.Id],
            PublishImmediately = false
        });

        Assert.Throws<InvalidOperationException>(() =>
            _service.UpdateTask(taskA.Id, new UpdateTaskRequest { DependencyIds = [taskB.Id] }));

        int countBefore = _service.ListTasks().Count;
        Assert.Throws<InvalidOperationException>(() => _service.CreateTaskBatch(
        [
            new BatchTaskSpec { TempKey = "x", Title = "X", DependsOnTempKeys = ["y"] },
            new BatchTaskSpec { TempKey = "y", Title = "Y", DependsOnTempKeys = ["x"] }
        ]));
        Assert.Equal(countBefore, _service.ListTasks().Count);
    }

    [Fact]
    public void CancelTask_AppliesDetachAndCascadePoliciesCorrectly()
    {
        TaskItem root = _service.CreateTask(new CreateTaskRequest { Title = "根任务", PublishImmediately = true });
        TaskItem mid = _service.CreateTask(new CreateTaskRequest
        {
            Title = "中间任务",
            DependencyIds = [root.Id],
            PublishImmediately = true
        });
        TaskItem leaf = _service.CreateTask(new CreateTaskRequest
        {
            Title = "叶子任务",
            DependencyIds = [mid.Id],
            PublishImmediately = true
        });

        _service.CancelTask(root.Id, Enum_CancelCascadePolicy.DetachDependents);
        Assert.Equal(Enum_TaskStatus.Queued, _service.GetTaskDetail(mid.Id)!.Task.Status);

        IReadOnlyList<TaskItem> cancelled = _service.CancelTask(mid.Id, Enum_CancelCascadePolicy.CancelDependents);
        Assert.Equal(2, cancelled.Count);
        Assert.Equal(Enum_TaskStatus.Cancelled, _service.GetTaskDetail(mid.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Cancelled, _service.GetTaskDetail(leaf.Id)!.Task.Status);
    }

    [Fact]
    public void PlanOnlyTask_ReleasesSlotAtPlanReady_AndCannotCancelAfterDone()
    {
        TaskItem planTask = _service.CreateTask(new CreateTaskRequest
        {
            Title = "仅出方案任务",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            Priority = 80,
            PublishImmediately = true
        });
        TaskItem dev1 = _service.CreateTask(new CreateTaskRequest { Title = "开发1", Priority = 50, PublishImmediately = true });
        TaskItem dev2 = _service.CreateTask(new CreateTaskRequest { Title = "开发2", Priority = 40, PublishImmediately = true });

        TaskItem? claimedPlan = _service.TryClaimNextQueuedTask();
        Assert.Equal(planTask.Id, claimedPlan!.Id);
        Assert.Equal(Enum_TaskStatus.Planning, claimedPlan.Status);

        _service.MarkPlanSubmitted(planTask.Id, "拟拆分服务层", "Temp/plan.md");
        Assert.Equal(Enum_TaskStatus.PlanReady, _service.GetTaskDetail(planTask.Id)!.Task.Status);

        // PlanReady 不再占用执行槽，后续两个开发任务均可立即被认领。
        Assert.Equal(dev1.Id, _service.TryClaimNextQueuedTask()!.Id);
        Assert.Equal(dev2.Id, _service.TryClaimNextQueuedTask()!.Id);

        _service.MarkImplementationStarted(planTask.Id, "task/t-1", "D:/wt/t-1");
        _service.MarkSubmittedForMerge(planTask.Id, "按方案完成");
        _service.MarkMergeSucceeded(planTask.Id, "112233445566");

        Assert.Throws<InvalidOperationException>(() =>
            _service.CancelTask(planTask.Id, Enum_CancelCascadePolicy.KeepDependentsBlocked));
    }

    [Fact]
    public void CancelTask_ParentTask_CascadesToAllRecursiveSubtasks_WithConsistentDependencyRules()
    {
        // 场景 1：KeepDependentsBlocked — 父单撤销连带撤销全部未终结子单与跨已终结中间层的孙单，已完成子单保持 Done，外部下游保持 Blocked
        TaskItem parent1 = _service.CreateTask(new CreateTaskRequest { Title = "父单1", PublishImmediately = false });
        TaskItem subActive = _service.CreateTask(new CreateTaskRequest { Title = "活跃子单", ParentTaskId = parent1.Id, PublishImmediately = true });
        TaskItem grandChildActive = _service.CreateTask(new CreateTaskRequest { Title = "活跃孙单", ParentTaskId = subActive.Id, PublishImmediately = true });
        TaskItem subDone = _service.CreateTask(new CreateTaskRequest { Title = "已完成子单", ParentTaskId = parent1.Id, PublishImmediately = true });
        TaskItem externalBlocked = _service.CreateTask(new CreateTaskRequest
        {
            Title = "依赖子单的外部工单",
            DependencyIds = [subActive.Id],
            PublishImmediately = true
        });

        // 先让 subDone 进入 Running，再在其下派发活跃孙单（运行中父单不强制打断），随后手动标记 subDone 为 Done，
        // 精准构造“已终结中间层下存在活跃孙单”的夹具状态。
        TaskItem? claimedDone = _service.TryClaimNextQueuedTask(t => t.Id == subDone.Id);
        Assert.Equal(subDone.Id, claimedDone!.Id);
        TaskItem grandChildUnderDone = _service.CreateTask(new CreateTaskRequest { Title = "已完成子单下的活跃孙单", ParentTaskId = subDone.Id, PublishImmediately = true });
        // 本用例专注测试父单级联撤销对跨已终结中间层孙单的处理，跳过中层夹具节点的父单审计门禁
        _service.MarkCompletedManually(subDone.Id, "done-hash", "已完成", autoDetected: false, skipParentAuditValidation: true);

        IReadOnlyList<TaskItem> cancelled1 = _service.CancelTask(parent1.Id, Enum_CancelCascadePolicy.KeepDependentsBlocked, "需求取消");
        Assert.Equal(4, cancelled1.Count);
        Assert.Equal(Enum_TaskStatus.Cancelled, _service.GetTaskDetail(parent1.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Cancelled, _service.GetTaskDetail(subActive.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Cancelled, _service.GetTaskDetail(grandChildActive.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Done, _service.GetTaskDetail(subDone.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Cancelled, _service.GetTaskDetail(grandChildUnderDone.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Blocked, _service.GetTaskDetail(externalBlocked.Id)!.Task.Status);

        // 场景 2：DetachDependents — 父单及全部子单撤销后，子单间的依赖不回弹排队，外部同时依赖父单与子单的工单被统一解除阻塞进入 Queued
        TaskItem parent2 = _service.CreateTask(new CreateTaskRequest { Title = "父单2", PublishImmediately = false });
        TaskItem subA = _service.CreateTask(new CreateTaskRequest { Title = "子单A", ParentTaskId = parent2.Id, PublishImmediately = true });
        TaskItem subB = _service.CreateTask(new CreateTaskRequest
        {
            Title = "依赖子单A的子单B",
            ParentTaskId = parent2.Id,
            DependencyIds = [subA.Id],
            PublishImmediately = true
        });
        TaskItem externalMultiDep = _service.CreateTask(new CreateTaskRequest
        {
            Title = "同时依赖父单2与子单A的外部工单",
            DependencyIds = [parent2.Id, subA.Id],
            PublishImmediately = true
        });

        IReadOnlyList<TaskItem> cancelled2 = _service.CancelTask(parent2.Id, Enum_CancelCascadePolicy.DetachDependents, "作废");
        Assert.Equal(3, cancelled2.Count);
        Assert.Equal(Enum_TaskStatus.Cancelled, _service.GetTaskDetail(parent2.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Cancelled, _service.GetTaskDetail(subA.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Cancelled, _service.GetTaskDetail(subB.Id)!.Task.Status);
        TaskItem detachedExternal = _service.GetTaskDetail(externalMultiDep.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Queued, detachedExternal.Status);
        Assert.Empty(detachedExternal.DependencyIds);

        // 场景 3：CancelDependents — 撤销上游工单连带取消下游父单时，下游父单的子单也必须按相同规则一并撤销
        TaskItem upstream = _service.CreateTask(new CreateTaskRequest { Title = "上游工单", PublishImmediately = true });
        TaskItem downstreamParent = _service.CreateTask(new CreateTaskRequest
        {
            Title = "下游父单",
            DependencyIds = [upstream.Id],
            PublishImmediately = true
        });
        TaskItem downstreamSub = _service.CreateTask(new CreateTaskRequest
        {
            Title = "下游父单的子单",
            ParentTaskId = downstreamParent.Id,
            PublishImmediately = true
        });

        IReadOnlyList<TaskItem> cancelled3 = _service.CancelTask(upstream.Id, Enum_CancelCascadePolicy.CancelDependents);
        Assert.Equal(3, cancelled3.Count);
        Assert.Equal(Enum_TaskStatus.Cancelled, _service.GetTaskDetail(upstream.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Cancelled, _service.GetTaskDetail(downstreamParent.Id)!.Task.Status);
        Assert.Equal(Enum_TaskStatus.Cancelled, _service.GetTaskDetail(downstreamSub.Id)!.Task.Status);
    }
}
