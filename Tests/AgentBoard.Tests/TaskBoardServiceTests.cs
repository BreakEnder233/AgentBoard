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
}
