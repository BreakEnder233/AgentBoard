using System.Net;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Adapters.RemoteBridge;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using Microsoft.Data.Sqlite;

namespace AgentBoard.Tests;

public sealed class WorkflowCoreVcsAdapterTests : IDisposable
{
    private readonly string _tempRoot;

    public WorkflowCoreVcsAdapterTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"agentboard-wf-p2a-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理异常。
        }
    }

    // 行为: AgentBoard/Core工作流执行模式与WorkflowId按显式WorkflowId>空模式标签继承>默认AutoImplement优先级解析
    [Fact]
    public void CreateTaskAndBatchAndSchedule_ResolveExecutionModeAndWorkflowIdByPrecedence()
    {
        using TestBoardHarness h = CreateBoardHarness();

        TagItem parentTag = h.TagService.CreateTag(new CreateTagRequest
        {
            Name = "研发流",
            DefaultModel = "pro",
            DefaultVerifyPreset = "fast",
            DefaultWorkflowId = "builtin:plan-review-implement"
        });
        TagItem childTag = h.TagService.CreateTag(new CreateTagRequest
        {
            Name = "后端特性",
            ParentId = parentTag.Id
        });

        // 1) 标签继承解析返回四元组（含父标签继承的 DefaultWorkflowId 与 DefaultWorkflowInputs）
        (string? inheritedModel, string? inheritedPreset, string? inheritedWf, Dictionary<string, string>? inheritedInputs) =
            h.TagService.ResolveInheritedDefaults([childTag.Id]);
        Assert.Equal("pro", inheritedModel);
        Assert.Equal("fast", inheritedPreset);
        Assert.Equal("builtin:plan-review-implement", inheritedWf);
        Assert.Null(inheritedInputs);

        // 2) ExecutionMode == null 且带继承标签 -> 自动落为 Workflow
        TaskItem inheritedTask = h.Board.CreateTask(new CreateTaskRequest
        {
            Title = "继承工作流工单",
            TagIds = [childTag.Id]
        });
        Assert.Equal(Enum_ExecutionMode.Workflow, inheritedTask.ExecutionMode);
        Assert.Equal("builtin:plan-review-implement", inheritedTask.WorkflowId);

        // 3) 显式 ExecutionMode = PlanOnly 压过标签 DefaultWorkflowId
        TaskItem explicitPlanTask = h.Board.CreateTask(new CreateTaskRequest
        {
            Title = "显式方案模式",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            TagIds = [childTag.Id]
        });
        Assert.Equal(Enum_ExecutionMode.PlanOnly, explicitPlanTask.ExecutionMode);
        Assert.Null(explicitPlanTask.WorkflowId);

        // 4) 显式 WorkflowId 优先级最高，即使 ExecutionMode 传了 AutoImplement 也强制归为 Workflow
        TaskItem explicitWfTask = h.Board.CreateTask(new CreateTaskRequest
        {
            Title = "显式指定工作流",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            WorkflowId = "repo:custom-flow",
            TagIds = [childTag.Id]
        });
        Assert.Equal(Enum_ExecutionMode.Workflow, explicitWfTask.ExecutionMode);
        Assert.Equal("repo:custom-flow", explicitWfTask.WorkflowId);

        // 5) 显式 ExecutionMode == null 且无继承 -> 默认 AutoImplement
        TaskItem defaultTask = h.Board.CreateTask(new CreateTaskRequest
        {
            Title = "默认自动开发"
        });
        Assert.Equal(Enum_ExecutionMode.AutoImplement, defaultTask.ExecutionMode);
        Assert.Null(defaultTask.WorkflowId);

        // 6) 显式 Workflow 但无 WorkflowId 且无继承 -> 抛 ArgumentException
        Assert.Throws<ArgumentException>(() => h.Board.CreateTask(new CreateTaskRequest
        {
            Title = "缺流程ID",
            ExecutionMode = Enum_ExecutionMode.Workflow
        }));

        // 7) 批量建单同样遵守优先级并透传 WorkflowId
        IReadOnlyList<TaskItem> batch = h.Board.CreateTaskBatch(
        [
            new BatchTaskSpec { TempKey = "a", Title = "批量继承", TagIds = [childTag.Id], PublishImmediately = true },
            new BatchTaskSpec { TempKey = "b", Title = "批量显式", WorkflowId = "global:team-flow", PublishImmediately = true }
        ]);
        Assert.Equal(Enum_ExecutionMode.Workflow, batch[0].ExecutionMode);
        Assert.Equal("builtin:plan-review-implement", batch[0].WorkflowId);
        Assert.Equal(Enum_ExecutionMode.Workflow, batch[1].ExecutionMode);
        Assert.Equal("global:team-flow", batch[1].WorkflowId);

        // 8) 定时任务创建、触发与前置检查草案解析均透传 WorkflowId
        ScheduledTaskItem schedule = h.ScheduleService.CreateSchedule(new CreateScheduledTaskRequest
        {
            Name = "工作流巡检",
            TaskTitleTemplate = "巡检 #{run}",
            TaskDescription = "定时触发工作流",
            TagIds = [childTag.Id],
            PublishImmediately = true
        });
        Assert.Equal(Enum_ExecutionMode.Workflow, schedule.ExecutionMode);
        Assert.Equal("builtin:plan-review-implement", schedule.WorkflowId);

        ScheduledTaskItem? reloadedSchedule = h.ScheduleService.GetSchedule(schedule.Id);
        Assert.NotNull(reloadedSchedule);
        Assert.Equal("builtin:plan-review-implement", reloadedSchedule!.WorkflowId);

        ScheduleTriggerResult triggered = h.ScheduleService.TriggerNow(schedule.Id);
        Assert.True(triggered.Created);
        Assert.NotNull(triggered.CreatedTask);
        Assert.Equal(Enum_ExecutionMode.Workflow, triggered.CreatedTask!.ExecutionMode);
        Assert.Equal("builtin:plan-review-implement", triggered.CreatedTask.WorkflowId);

        // 9) 前置检查 JSON 协议支持任务级 workflowId 覆盖
        string precheckJson = """
            {
              "hasIssues": true,
              "summary": "发现 1 项需走工作流修复",
              "tasks": [
                {
                  "issueKey": "wf-issue-1",
                  "title": "修复问题",
                  "workflowId": "repo:hotfix-flow"
                }
              ]
            }
            """;
        Assert.True(ScheduledPrecheckReportParser.TryParse(precheckJson, out ScheduledPrecheckReport? parsedReport, out _));
        Assert.NotNull(parsedReport);
        Assert.Equal("repo:hotfix-flow", parsedReport!.Tasks[0].WorkflowId);
    }

    // 行为: AgentBoard/Core工作流事务方法严守单向锁序并在锁外发送变更通知且支持回滚
    [Fact]
    public void ExecuteWorkflowTaskTransaction_CommitsAtomicallyNotifiesOutsideLockAndRollsBackOnError()
    {
        using TestBoardHarness h = CreateBoardHarness();
        TaskItem task = h.Board.CreateTask(new CreateTaskRequest
        {
            Title = "工作流事务工单",
            WorkflowId = "builtin:plan-review-implement"
        });

        (Guid subId, var reader) = h.Notifier.Subscribe();
        try
        {
            string runId = h.Board.ExecuteWorkflowTaskTransaction(repo =>
            {
                TaskItem current = repo.GetTask(task.Id)!;
                current.WorkflowRunId = "wft_01ARZ3NDEKTSV4RRFFQ69G5FAV";
                repo.UpdateTask(current);
                return current.WorkflowRunId;
            }, id => $"workflow_bound:{id}");

            Assert.Equal("wft_01ARZ3NDEKTSV4RRFFQ69G5FAV", runId);
            Assert.True(reader.TryRead(out string? notifiedReason));
            Assert.Equal("workflow_bound:wft_01ARZ3NDEKTSV4RRFFQ69G5FAV", notifiedReason);
            Assert.Equal("wft_01ARZ3NDEKTSV4RRFFQ69G5FAV", h.TaskRepository.GetTask(task.Id)!.WorkflowRunId);

            // 事务异常时完整回滚且不发送通知
            Assert.Throws<InvalidOperationException>(() => h.Board.ExecuteWorkflowTaskTransaction(repo =>
            {
                TaskItem current = repo.GetTask(task.Id)!;
                current.WorkflowRunId = "wft_SHOULD_ROLLBACK";
                repo.UpdateTask(current);
                throw new InvalidOperationException("模拟事务中断");
            }, "should_not_notify"));

            Assert.False(reader.TryRead(out _));
            Assert.Equal("wft_01ARZ3NDEKTSV4RRFFQ69G5FAV", h.TaskRepository.GetTask(task.Id)!.WorkflowRunId);
        }
        finally
        {
            h.Notifier.Unsubscribe(subId);
        }
    }

    // 行为: AgentBoard/Core工作流原地门控接入三处检查且排队认领遵守4档续跑优先级
    [Fact]
    public void InPlaceGatesAndFourTierClaimPriority_RespectWorkflowProbeAndWorkspaceOwnership()
    {
        using TestBoardHarness h = CreateBoardHarness();
        h.Runtime.SetWorkspaceIsolationState(Enum_WorkspaceIsolationMode.InPlaceBackup, usesInPlaceWorkspace: true, "test");
        StubWorkflowProbe probe = new();
        h.Board.AttachWorkflowRuntimeStateProbe(probe);

        // 创建 4 个排队工单（刻意给全新工单最高 Priority 以验证 4 档优先于 Priority）
        TaskItem freshHighPrio = h.Board.CreateTask(new CreateTaskRequest
        {
            Title = "全新高优工单",
            Priority = 900,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            PublishImmediately = true
        });
        TaskItem wfReadOnlyResume = h.Board.CreateTask(new CreateTaskRequest
        {
            Title = "活跃工作流只读续跑",
            Priority = 100,
            WorkflowId = "builtin:plan-review-implement",
            PublishImmediately = true
        });
        TaskItem wfNeedsInPlaceResume = h.Board.CreateTask(new CreateTaskRequest
        {
            Title = "活跃工作流待原地锁续跑",
            Priority = 50,
            WorkflowId = "builtin:plan-review-implement",
            PublishImmediately = true
        });
        TaskItem wfWorkspaceHolderResume = h.Board.CreateTask(new CreateTaskRequest
        {
            Title = "已持原地锁续跑工单",
            Priority = 10,
            WorkflowId = "builtin:plan-review-implement",
            PublishImmediately = true
        });

        h.Board.ExecuteWorkflowTaskTransaction(repo =>
        {
            TaskItem tReadOnly = repo.GetTask(wfReadOnlyResume.Id)!;
            tReadOnly.WorkflowRunId = "wft_ro";
            repo.UpdateTask(tReadOnly);

            TaskItem tNeedInPlace = repo.GetTask(wfNeedsInPlaceResume.Id)!;
            tNeedInPlace.WorkflowRunId = "wft_need_ip";
            repo.UpdateTask(tNeedInPlace);

            TaskItem tHolder = repo.GetTask(wfWorkspaceHolderResume.Id)!;
            tHolder.WorkflowRunId = "wft_holder";
            tHolder.WorktreePath = h.Config.RepositoryRoot;
            repo.UpdateTask(tHolder);
        });

        probe.InPlaceRequiredTaskIds.Add(wfNeedsInPlaceResume.Id);

        // 1) 当 wfWorkspaceHolderResume 已持 WorktreePath 时：
        //    - HasActiveInPlaceWorkspaceHolder 对其他工单返回 true
        Assert.True(h.Board.HasActiveInPlaceWorkspaceHolder(freshHighPrio.Id, out long holderId));
        Assert.Equal(wfWorkspaceHolderResume.Id, holderId);

        //    - ClaimSpecificQueuedTask 拦截需要原地工作区的 Workflow 工单
        Assert.Throws<InvalidOperationException>(() => h.Board.ClaimSpecificQueuedTask(wfNeedsInPlaceResume.Id));

        //    - TryClaimNextQueuedTask 档 1 优先认领已持工作区的续跑工单（哪怕它 Priority 最低）
        TaskItem? firstClaimed = h.Board.TryClaimNextQueuedTask();
        Assert.NotNull(firstClaimed);
        Assert.Equal(wfWorkspaceHolderResume.Id, firstClaimed!.Id);

        //    - 原地锁被占用期间，只读步骤的活跃 Workflow 仍可并发认领（不被原地锁挡住）
        TaskItem? secondClaimed = h.Board.TryClaimNextQueuedTask();
        Assert.NotNull(secondClaimed);
        Assert.Equal(wfReadOnlyResume.Id, secondClaimed!.Id);

        //    - 原地锁仍被占，待原地锁续跑工单与全新写工单均不能被认领（Invariant A：不占槽等锁）
        Assert.Null(h.Board.TryClaimNextQueuedTask());

        // 2) 完成原持有者释放原地锁后，档 2（已有 WorkflowRunId 且需原地工作区）优先于档 4（高优全新工单）
        h.Board.MarkCompletedManually(wfWorkspaceHolderResume.Id, commitHash: null, completionSummary: "完成");
        TaskItem? thirdClaimed = h.Board.TryClaimNextQueuedTask();
        Assert.NotNull(thirdClaimed);
        Assert.Equal(wfNeedsInPlaceResume.Id, thirdClaimed!.Id);

        //    - 此时 wfNeedsInPlaceResume（Running + RequiresInPlaceWorkspace=true，即使尚未落盘 WorktreePath）立即生效为原地持有者，阻断全新写工单
        Assert.True(h.Board.HasActiveInPlaceWorkspaceHolder(freshHighPrio.Id, out long newHolderId));
        Assert.Equal(wfNeedsInPlaceResume.Id, newHolderId);
        Assert.Null(h.Board.TryClaimNextQueuedTask());

        // 3) 完成后档 4 全新工单获得认领
        h.Board.MarkCompletedManually(wfNeedsInPlaceResume.Id, commitHash: null, completionSummary: "完成");
        TaskItem? fourthClaimed = h.Board.TryClaimNextQueuedTask();
        Assert.NotNull(fourthClaimed);
        Assert.Equal(freshHighPrio.Id, fourthClaimed!.Id);
    }

    // 行为: AgentBoard/Core工作流审批等待拦截协作覆盖与常规唤醒与重置回排队且仅允许审批专用入口恢复
    [Fact]
    public void WorkflowApprovalWait_BlocksCollabOverwriteResumeAndRequeueUntilApprovalResolved()
    {
        using TestBoardHarness h = CreateBoardHarness();
        TaskItem task = h.Board.CreateTask(new CreateTaskRequest
        {
            Title = "等待人工审批工单",
            WorkflowId = "builtin:plan-review-implement",
            PublishImmediately = true
        });
        h.Board.TryClaimNextQueuedTask();

        TaskItem waiting = h.Board.BeginWorkflowApprovalWait(task.Id, "请审批实施方案");
        Assert.Equal(Enum_TaskStatus.Waiting, waiting.Status);
        Assert.Equal(Enum_WaitKind.WorkflowApproval, waiting.WaitKind);

        Assert.Throws<InvalidOperationException>(() =>
            h.Board.BeginWaitingForTasks(task.Id, [], Enum_WaitMode.All, 60, "试图覆盖审批等待"));
        Assert.Throws<InvalidOperationException>(() =>
            h.Board.ResumeFromWaiting(task.Id, "试图用协作唤醒绕过审批"));
        Assert.Throws<InvalidOperationException>(() =>
            h.Board.RequeueActiveOrStaleTask(task.Id, "试图用重置排队绕过审批"));

        TaskItem resumed = h.Board.ResumeFromWorkflowApproval(task.Id, "人工已批准方案");
        Assert.Equal(Enum_TaskStatus.Running, resumed.Status);
        Assert.Equal(Enum_WaitKind.None, resumed.WaitKind);
    }

    // 行为: AgentBoard/Core工作流领域层写保护按实际值变更锁定并跳过活跃WorkflowRun默认模型同步及保护服务端步骤
    [Fact]
    public void WriteProtectionModelSyncSessionRecordsAndOrphanProbe_EnforceWorkflowContracts()
    {
        using TestBoardHarness h = CreateBoardHarness();
        StubWorkflowProbe probe = new();
        h.Board.AttachWorkflowRuntimeStateProbe(probe);

        TaskItem preExecTask = h.Board.CreateTask(new CreateTaskRequest
        {
            Title = "预执行工单",
            PublishImmediately = true
        });
        // 预执行阶段允许修改为 Workflow 模式
        TaskItem switched = h.Board.UpdateTask(preExecTask.Id, new UpdateTaskRequest
        {
            WorkflowId = "builtin:plan-review-implement"
        });
        Assert.Equal(Enum_ExecutionMode.Workflow, switched.ExecutionMode);
        Assert.Equal("builtin:plan-review-implement", switched.WorkflowId);

        // 绑定活跃 WorkflowRunId（即使仍处于 Queued）后触发写保护与实际值变更锁定
        h.Board.ExecuteWorkflowTaskTransaction(repo =>
        {
            TaskItem current = repo.GetTask(preExecTask.Id)!;
            current.WorkflowRunId = "wft_active_lock";
            repo.UpdateTask(current);
        });

        // 1) 原样回传相同 ExecutionMode 与 WorkflowId 允许更新标题（实际值未变）
        TaskItem sameValueUpdate = h.Board.UpdateTask(preExecTask.Id, new UpdateTaskRequest
        {
            Title = "预执行工单（补标题）",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "builtin:plan-review-implement"
        });
        Assert.Equal("预执行工单（补标题）", sameValueUpdate.Title);

        // 2) 实际变更 ExecutionMode 或 WorkflowId 被拒绝
        Assert.Throws<InvalidOperationException>(() => h.Board.UpdateTask(preExecTask.Id, new UpdateTaskRequest
        {
            ExecutionMode = Enum_ExecutionMode.AutoImplement
        }));
        Assert.Throws<InvalidOperationException>(() => h.Board.UpdateTask(preExecTask.Id, new UpdateTaskRequest
        {
            WorkflowId = "repo:another-flow"
        }));

        // 3) BatchUpdateTasks 对受锁定工单记入失败，不影响同批其他预执行工单
        TaskItem normalTask = h.Board.CreateTask(new CreateTaskRequest
        {
            Title = "普通未启动工单",
            PublishImmediately = true
        });
        BatchUpdateTasksResult batchRes = h.Board.BatchUpdateTasks(new BatchUpdateTasksRequest
        {
            TaskIds = [preExecTask.Id, normalTask.Id],
            WorkflowId = "repo:batch-flow"
        });
        Assert.Equal(1, batchRes.UpdatedCount);
        Assert.Equal(1, batchRes.SkippedCount);
        Assert.Equal(normalTask.Id, batchRes.UpdatedTaskIds[0]);
        Assert.Equal(preExecTask.Id, batchRes.FailedTasks[0].TaskId);

        // 4) SyncUnstartedTaskModelsForDefaultChange 跳过有活跃 WorkflowRunId 的 Queued 工单，同步无 RunId 的工单
        EffectiveModelDefaultsSnapshot oldDefaults = new() { DefaultAdapter = "antigravity", DefaultModel = "pro" };
        EffectiveModelDefaultsSnapshot newDefaults = new() { DefaultAdapter = "paseo", DefaultModel = "gemini-4-neon" };
        int synced = h.Board.SyncUnstartedTaskModelsForDefaultChange(oldDefaults, newDefaults);
        Assert.Equal(1, synced);
        Assert.Equal("antigravity", h.TaskRepository.GetTask(preExecTask.Id)!.AdapterName);
        Assert.Equal("paseo", h.TaskRepository.GetTask(normalTask.Id)!.AdapterName);

        // 5) RecoverOrphanedClaimedTasks 跳过处于服务端步骤的 Running 无会话工单
        h.Board.ClaimSpecificQueuedTask(preExecTask.Id);
        probe.ServerSideStepTaskIds.Add(preExecTask.Id);
        IReadOnlyList<TaskItem> recoveredWhenActive = h.Board.RecoverOrphanedClaimedTasks("测试回收");
        Assert.Empty(recoveredWhenActive);

        probe.ServerSideStepTaskIds.Remove(preExecTask.Id);
        IReadOnlyList<TaskItem> recoveredWhenIdle = h.Board.RecoverOrphanedClaimedTasks("测试回收");
        Assert.Single(recoveredWhenIdle);
        Assert.Equal(preExecTask.Id, recoveredWhenIdle[0].Id);

        // 6) BindExecutionContext 写入 SessionRecords 且 ResolveCurrentSessionAdapter 精准识别跨 Adapter 会话
        h.Board.ClaimSpecificQueuedTask(preExecTask.Id);
        TaskItem afterStep1 = h.Board.BindExecutionContext(
            preExecTask.Id,
            "sess-step-1",
            "[#1][Flow:explore] 探索",
            branchName: null,
            worktreePath: null,
            adapterName: "claude-code",
            model: "sonnet",
            stepId: "explore");
        TaskItem afterStep2 = h.Board.BindExecutionContext(
            preExecTask.Id,
            "sess-step-2",
            "[#1][Flow:implement] 实现",
            branchName: "task/t-1",
            worktreePath: null,
            adapterName: "paseo",
            model: "codex/gpt-5.4",
            stepId: "implement");

        TaskItem reloaded = h.TaskRepository.GetTask(preExecTask.Id)!;
        Assert.Equal(2, reloaded.SessionRecords.Count);
        Assert.Equal("paseo", TaskBoardService.ResolveCurrentSessionAdapter(reloaded));
        Assert.Equal("claude-code", TaskBoardService.ResolveCurrentSessionAdapter(reloaded, "sess-step-1"));
        Assert.Equal("antigravity", TaskBoardService.ResolveCurrentSessionAdapter(reloaded, "unknown-session"));
        Assert.Equal("explore", afterStep1.SessionRecords[0].StepId);
        Assert.Equal("implement", afterStep2.SessionRecords[1].StepId);
    }

    // 行为: AgentBoard/CoreSQLite增量迁移在旧表缺Workflow列时自动补列并可无损读写
    [Fact]
    public void SqliteIncrementalMigration_AddsWorkflowColumnsToLegacySchema()
    {
        string dbPath = Path.Combine(_tempRoot, "legacy.db");
        using (SqliteConnection conn = new($"Data Source={dbPath}"))
        {
            conn.Open();
            using SqliteCommand cmd = conn.CreateCommand();
            cmd.CommandText = """
                CREATE TABLE Tasks (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    Title TEXT NOT NULL,
                    Description TEXT NOT NULL,
                    Priority INTEGER NOT NULL,
                    ExecutionMode INTEGER NOT NULL,
                    Status INTEGER NOT NULL,
                    AutoMerge INTEGER NOT NULL,
                    AdapterName TEXT NOT NULL,
                    Model TEXT NOT NULL,
                    VerifyPreset TEXT NOT NULL,
                    SessionId TEXT NULL,
                    SessionTitle TEXT NULL,
                    BranchName TEXT NULL,
                    WorktreePath TEXT NULL,
                    PlanSummary TEXT NULL,
                    PlanDocPath TEXT NULL,
                    CompletionSummary TEXT NULL,
                    MergedCommitHash TEXT NULL,
                    LastError TEXT NULL,
                    RetryCount INTEGER NOT NULL DEFAULT 0,
                    CreatedAtUtc TEXT NOT NULL,
                    UpdatedAtUtc TEXT NOT NULL,
                    CompletedAtUtc TEXT NULL
                );
                CREATE TABLE Tags (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    Name TEXT NOT NULL,
                    ParentId INTEGER NULL,
                    Color TEXT NOT NULL,
                    Description TEXT NOT NULL,
                    DefaultModel TEXT NULL,
                    DefaultVerifyPreset TEXT NULL,
                    PromptHint TEXT NULL,
                    SortOrder INTEGER NOT NULL DEFAULT 0,
                    CreatedAtUtc TEXT NOT NULL,
                    UpdatedAtUtc TEXT NOT NULL
                );
                CREATE TABLE ScheduledTasks (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    Name TEXT NOT NULL,
                    Enabled INTEGER NOT NULL,
                    ScheduleKind INTEGER NOT NULL,
                    IntervalMinutes INTEGER NOT NULL,
                    CronExpression TEXT NULL,
                    TaskTitleTemplate TEXT NOT NULL,
                    TaskDescription TEXT NOT NULL,
                    Priority INTEGER NOT NULL,
                    ExecutionMode INTEGER NOT NULL,
                    AutoMerge INTEGER NOT NULL,
                    AdapterName TEXT NOT NULL,
                    Model TEXT NOT NULL,
                    VerifyPreset TEXT NOT NULL,
                    TagIdsJson TEXT NOT NULL,
                    PublishImmediately INTEGER NOT NULL,
                    LastTaskId INTEGER NULL,
                    LastTriggeredAtUtc TEXT NULL,
                    NextRunAtUtc TEXT NULL,
                    TriggerCount INTEGER NOT NULL DEFAULT 0,
                    HasOverlapWarning INTEGER NOT NULL DEFAULT 0,
                    OverlapWarningMessage TEXT NULL,
                    OverlapWarningAtUtc TEXT NULL,
                    SkippedCount INTEGER NOT NULL DEFAULT 0,
                    CreatedAtUtc TEXT NOT NULL,
                    UpdatedAtUtc TEXT NOT NULL
                );
                """;
            cmd.ExecuteNonQuery();
        }

        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();

        SqliteTagRepository tagRepo = new(dbPath);
        tagRepo.InsertTag(new TagItem
        {
            Name = "迁移标签",
            DefaultWorkflowId = "builtin:plan-review-implement",
            CreatedAtUtc = DateTimeOffset.UtcNow,
            UpdatedAtUtc = DateTimeOffset.UtcNow
        });
        Assert.Equal("builtin:plan-review-implement", tagRepo.GetAllTags()[0].DefaultWorkflowId);

        long taskId = taskRepo.InsertTask(new TaskItem
        {
            Title = "迁移后工单",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "builtin:plan-review-implement",
            WorkflowRunId = "wft_migrated",
            WaitKind = Enum_WaitKind.WorkflowApproval,
            SessionRecords = [new TaskSessionRecord("s1", "paseo", "pro", "explore", DateTimeOffset.UtcNow)],
            CreatedAtUtc = DateTimeOffset.UtcNow,
            UpdatedAtUtc = DateTimeOffset.UtcNow
        });

        TaskItem? loaded = taskRepo.GetTask(taskId);
        Assert.NotNull(loaded);
        Assert.Equal("builtin:plan-review-implement", loaded!.WorkflowId);
        Assert.Equal("wft_migrated", loaded.WorkflowRunId);
        Assert.Equal(Enum_WaitKind.WorkflowApproval, loaded.WaitKind);
        Assert.Single(loaded.SessionRecords);
        Assert.Equal("paseo", loaded.SessionRecords[0].AdapterName);
    }

    // 行为: AgentBoard/Git三类VCS提供者准确判定独立隔离与原地租约的HasActiveWorkspaceAsync状态
    [Fact]
    public async Task VcsProviders_HasActiveWorkspaceAsync_TracksIsolatedAndInPlaceLeasesAcrossGitDirSvn()
    {
        // 1) DirectorySnapshotWorkspaceProvider: 独立隔离与原地模式
        string dirRepo = Path.Combine(_tempRoot, "dir-repo");
        Directory.CreateDirectory(dirRepo);
        await File.WriteAllTextAsync(Path.Combine(dirRepo, "a.txt"), "hello");

        BoardProjectConfig dirIsoConfig = new()
        {
            RepositoryRoot = dirRepo,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            DataDirectory = Path.Combine(_tempRoot, "dir-iso-data"),
            WorktreeRoot = Path.Combine(_tempRoot, "dir-iso-wt")
        };
        DirectorySnapshotWorkspaceProvider dirIsoProvider = new(dirIsoConfig);
        TaskItem dirTask = new() { Id = 101, Title = "DirIso" };
        Assert.False(await dirIsoProvider.HasActiveWorkspaceAsync(dirTask, CancellationToken.None));

        VcsWorkspaceLease dirLease = await dirIsoProvider.IsolateAsync(dirTask, CancellationToken.None);
        dirTask.WorktreePath = dirLease.WorkspacePath;
        Assert.True(await dirIsoProvider.HasActiveWorkspaceAsync(dirTask, CancellationToken.None));

        await dirIsoProvider.ReleaseIsolationAsync(dirTask, deleteBranch: false, CancellationToken.None);
        Assert.False(await dirIsoProvider.HasActiveWorkspaceAsync(dirTask, CancellationToken.None));

        BoardProjectConfig dirInPlaceConfig = new()
        {
            RepositoryRoot = dirRepo,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
            DataDirectory = Path.Combine(_tempRoot, "dir-ip-data"),
            WorktreeRoot = Path.Combine(_tempRoot, "dir-ip-wt")
        };
        DirectorySnapshotWorkspaceProvider dirInPlaceProvider = new(dirInPlaceConfig);
        TaskItem dirIpTask = new() { Id = 102, Title = "DirInPlace", WorktreePath = dirRepo };
        // 未真正获取原地租约前，即使 WorktreePath 指向主目录也必须返回 false
        Assert.False(await dirInPlaceProvider.HasActiveWorkspaceAsync(dirIpTask, CancellationToken.None));

        VcsWorkspaceLease dirIpLease = await dirInPlaceProvider.IsolateAsync(dirIpTask, CancellationToken.None);
        dirIpTask.WorktreePath = dirIpLease.WorkspacePath;
        Assert.True(await dirInPlaceProvider.HasActiveWorkspaceAsync(dirIpTask, CancellationToken.None));

        await dirInPlaceProvider.ReleaseIsolationAsync(dirIpTask, deleteBranch: false, CancellationToken.None);
        Assert.False(await dirInPlaceProvider.HasActiveWorkspaceAsync(dirIpTask, CancellationToken.None));

        // 2) SvnWorkspaceProvider: 原地模式租约状态检查（无需外部 svn 命令成功，空状态回退）
        string svnRepo = Path.Combine(_tempRoot, "svn-repo");
        Directory.CreateDirectory(svnRepo);
        await File.WriteAllTextAsync(Path.Combine(svnRepo, "s.txt"), "svn");
        BoardProjectConfig svnConfig = new()
        {
            RepositoryRoot = svnRepo,
            VcsKind = Enum_VcsKind.Svn,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
            DataDirectory = Path.Combine(_tempRoot, "svn-ip-data"),
            WorktreeRoot = Path.Combine(_tempRoot, "svn-ip-wt")
        };
        SvnWorkspaceProvider svnProvider = new(svnConfig, new FakeSvnProcessRunner());
        TaskItem svnTask = new() { Id = 201, Title = "SvnInPlace", WorktreePath = svnRepo };
        Assert.False(await svnProvider.HasActiveWorkspaceAsync(svnTask, CancellationToken.None));

        VcsWorkspaceLease svnLease = await svnProvider.IsolateAsync(svnTask, CancellationToken.None);
        svnTask.WorktreePath = svnLease.WorkspacePath;
        Assert.True(await svnProvider.HasActiveWorkspaceAsync(svnTask, CancellationToken.None));

        await svnProvider.ReleaseIsolationAsync(svnTask, deleteBranch: false, CancellationToken.None);
        Assert.False(await svnProvider.HasActiveWorkspaceAsync(svnTask, CancellationToken.None));

        // 3) GitVcsWorkspaceProvider + GitInPlaceWorkspaceManager.HasActiveLease
        string gitRepo = Path.Combine(_tempRoot, "git-repo");
        Directory.CreateDirectory(gitRepo);
        ProcessRunner realRunner = new();
        await RunGitOrSkipAsync(realRunner, gitRepo, ["init", "-b", "main"]);
        await RunGitOrSkipAsync(realRunner, gitRepo, ["config", "user.email", "test@example.com"]);
        await RunGitOrSkipAsync(realRunner, gitRepo, ["config", "user.name", "Tester"]);
        await File.WriteAllTextAsync(Path.Combine(gitRepo, "README.md"), "init\n");
        await RunGitOrSkipAsync(realRunner, gitRepo, ["add", "."]);
        await RunGitOrSkipAsync(realRunner, gitRepo, ["commit", "-m", "initial"]);

        BoardProjectConfig gitIpConfig = new()
        {
            RepositoryRoot = gitRepo,
            BaseBranch = "main",
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
            DataDirectory = Path.Combine(_tempRoot, "git-ip-data"),
            WorktreeRoot = Path.Combine(_tempRoot, "git-ip-wt")
        };
        GitWorkspaceManager gitManager = new(gitIpConfig, realRunner);
        GitVcsWorkspaceProvider gitProvider = new(gitManager, gitIpConfig, realRunner);

        TaskItem gitTask = new() { Id = 301, Title = "GitInPlace", WorktreePath = gitRepo };
        Assert.False(await gitProvider.HasActiveWorkspaceAsync(gitTask, CancellationToken.None));

        VcsWorkspaceLease gitLease = await gitProvider.IsolateAsync(gitTask, CancellationToken.None);
        gitTask.WorktreePath = gitLease.WorkspacePath;
        gitTask.BranchName = gitLease.BranchName;
        Assert.True(await gitProvider.HasActiveWorkspaceAsync(gitTask, CancellationToken.None));

        await gitProvider.ReleaseIsolationAsync(gitTask, deleteBranch: true, CancellationToken.None);
        Assert.False(await gitProvider.HasActiveWorkspaceAsync(gitTask, CancellationToken.None));
    }

    // 行为: AgentBoard/Adapters四类适配器全量生效ModelOverride且Codex非GUID会话诚实拒绝原地续发
    [Fact]
    public async Task AllAdapters_HonorModelOverride_AndCodexHonestNoResume()
    {
        TaskItem baseTask = new() { Id = 55, Title = "模型覆盖测试", Model = "pro" };

        // 1) AntigravityHarnessAdapter
        string? agCapturedBody = null;
        AntigravityConnectionStore agStore = new();
        agStore.Update("http://127.0.0.1:49999", "csrf-token", "proj-1", "env-1");
        using HttpClient agHttp = new(new StubHttpHandler(req =>
        {
            agCapturedBody = req.Content?.ReadAsStringAsync().GetAwaiter().GetResult();
            return new HttpResponseMessage(HttpStatusCode.OK)
            {
                Content = new StringContent("""{"conversation":{"id":"ag-conv-1"}}""", Encoding.UTF8, "application/json")
            };
        }));
        AntigravityHarnessAdapter agAdapter = new(agStore, agHttp);
        await agAdapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = baseTask,
            SessionTitle = "[#55][Flow:review] 模型覆盖",
            Prompt = "审查",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            ModelOverride = "flash"
        }, CancellationToken.None);
        Assert.NotNull(agCapturedBody);
        using (JsonDocument doc = JsonDocument.Parse(agCapturedBody!))
        {
            Assert.Equal("flash", doc.RootElement.GetProperty("model").GetString());
        }

        // 2) RemoteBridgeHarnessAdapter (DeepSeek Harness)
        string? rbCapturedBody = null;
        StubHttpClientFactory rbFactory = new(new StubHttpHandler(req =>
        {
            rbCapturedBody = req.Content?.ReadAsStringAsync().GetAwaiter().GetResult();
            return new HttpResponseMessage(HttpStatusCode.OK)
            {
                Content = new StringContent("""{"sessionId":"dsh-1"}""", Encoding.UTF8, "application/json")
            };
        }));
        RemoteBridgeHarnessAdapter rbAdapter = new(new RemoteBridgeRegistration
        {
            AdapterName = "deepseek-harness",
            BaseUrl = "http://127.0.0.1:48888"
        }, rbFactory, initiallyAvailable: true);
        await rbAdapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = baseTask,
            SessionTitle = "[#55][Flow:review] 模型覆盖",
            Prompt = "审查",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            ModelOverride = "deepseek-reasoner"
        }, CancellationToken.None);
        Assert.NotNull(rbCapturedBody);
        using (JsonDocument doc = JsonDocument.Parse(rbCapturedBody!))
        {
            Assert.Equal("deepseek-reasoner", doc.RootElement.GetProperty("model").GetString());
        }

        // 3) PaseoHarnessAdapter
        FakePaseoRunner paseoRunner = new();
        paseoRunner.Enqueue(new PaseoCliResult(0, "[]", string.Empty));
        paseoRunner.Enqueue(new PaseoCliResult(0, "[]", string.Empty));
        paseoRunner.Enqueue(new PaseoCliResult(0, """{"workspaceId":"wks_55"}""", string.Empty));
        paseoRunner.Enqueue(new PaseoCliResult(0, """{"agent":{"id":"ag_55"}}""", string.Empty));
        PaseoHarnessAdapter paseoAdapter = new(paseoRunner, _tempRoot);
        await paseoAdapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = baseTask,
            SessionTitle = "[#55][Flow:review] 模型覆盖",
            Prompt = "审查",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            ModelOverride = "codex/gpt-5.4"
        }, CancellationToken.None);
        IReadOnlyList<string> runArgs = paseoRunner.Invocations[^1];
        Assert.Contains("codex", runArgs);
        Assert.Contains("gpt-5.4", runArgs);

        // 4) CliHarnessAdapter: ModelOverride 生效，且 !UseGuidSessionId (Codex) 使 SendPromptToSessionAsync 返回 false
        string cliOut = Path.Combine(_tempRoot, "cli-model.txt");
        string exe;
        IReadOnlyList<string> launchTemplates;
        if (OperatingSystem.IsWindows())
        {
            string scriptPath = Path.Combine(_tempRoot, "capture-model.cmd");
            await File.WriteAllTextAsync(
                scriptPath,
                "@echo off\r\nsetlocal DisableDelayedExpansion\r\n> \"%~1\" echo %~2\r\nexit /b 0\r\n",
                new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
            exe = scriptPath;
            launchTemplates = [cliOut, "{model}"];
        }
        else
        {
            exe = "sh";
            launchTemplates = ["-c", $"printf '%s' '{{model}}' > \"{cliOut}\""];
        }

        CliHarnessProfile codexLikeProfile = new()
        {
            Name = "codex",
            Executable = exe,
            ArgumentTemplates = launchTemplates,
            ResumeArgumentTemplates = ["-NoProfile", "-Command", "echo should-not-run"],
            UseGuidSessionId = false
        };
        Assert.False(codexLikeProfile.SupportsSessionResume);

        CliHarnessAdapter codexAdapter = new(codexLikeProfile, _tempRoot);
        AdapterLaunchResult cliLaunched = await codexAdapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = baseTask,
            SessionTitle = "[#55][Flow:review] Codex 覆盖",
            Prompt = "审查",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            ModelOverride = "o3-mini",
            RepositoryRoot = _tempRoot
        }, CancellationToken.None);

        for (int i = 0; i < 400; i++)
        {
            AdapterSessionStatus status = await codexAdapter.GetSessionStatusAsync(cliLaunched.SessionId, CancellationToken.None);
            if (status.RunState == Enum_SessionRunState.Exited && File.Exists(cliOut))
            {
                break;
            }

            await Task.Delay(50);
        }
        Assert.True(File.Exists(cliOut), $"等待子进程写入模型覆盖输出文件超时：{cliOut}");
        Assert.Equal("o3-mini", (await File.ReadAllTextAsync(cliOut)).Trim());

        // Codex 非 GUID 会话必须诚实返回 false
        bool resumed = await codexAdapter.SendPromptToSessionAsync(cliLaunched.SessionId, "继续执行", CancellationToken.None);
        Assert.False(resumed);
    }

    // 行为: AgentBoard/Paseo复用工单共享工作区时单步失败与首个会话归档均不误毁共享工作区
    [Fact]
    public async Task PaseoSharedWorkspace_ProtectsWorkspaceOnStepFailureAndNonFinalSessionArchive()
    {
        string repoRoot = _tempRoot;
        string escapedRoot = repoRoot.Replace("\\", "\\\\");
        TaskItem task = new() { Id = 88, Title = "多步骤工作流", Model = "pro" };

        // 场景 A: 已存在 [#88] 工作区 -> FindOrCreate 复用 (NewlyCreated=false)，后续启动失败时不归档共享工作区
        FakePaseoRunner runnerReuseFail = new();
        runnerReuseFail.Enqueue(new PaseoCliResult(
            0,
            $$"""[{"workspaceId":"wks_shared_88","title":"[#88][Flow:explore] 多步骤工作流","path":"{{escapedRoot}}"}]""",
            string.Empty));
        runnerReuseFail.Enqueue(new PaseoCliResult(1, string.Empty, """{"error":{"message":"run boom"}}"""));

        PaseoHarnessAdapter adapterA = new(runnerReuseFail, repoRoot);
        await Assert.ThrowsAsync<InvalidOperationException>(() => adapterA.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = task,
            SessionTitle = "[#88][Flow:review] 多步骤工作流",
            Prompt = "单步失败测试",
            ExecutionMode = Enum_ExecutionMode.Workflow
        }, CancellationToken.None));

        Assert.DoesNotContain(runnerReuseFail.Invocations, inv => inv.Count >= 2 && inv[0] == "workspace" && inv[1] == "create");
        Assert.DoesNotContain(runnerReuseFail.Invocations, inv => inv.Count >= 2 && inv[0] == "workspace" && inv[1] == "archive");

        // 场景 B: 共享工作区有 ag_step1 和 ag_step2 两个未归档会话 -> 归档首个会话时不归档共享工作区
        FakePaseoRunner runnerArchiveFirst = new();
        runnerArchiveFirst.Enqueue(new PaseoCliResult(
            0,
            """[{"id":"ag_step1","workspaceId":"wks_shared_88","archived":false},{"id":"ag_step2","workspaceId":"wks_shared_88","archived":false}]""",
            string.Empty));
        runnerArchiveFirst.Enqueue(new PaseoCliResult(0, """{"ok":true}""", string.Empty));

        PaseoHarnessAdapter adapterB = new(runnerArchiveFirst, repoRoot);
        Assert.True(await adapterB.ArchiveSessionAsync("ag_step1", archived: true, CancellationToken.None));
        Assert.DoesNotContain(runnerArchiveFirst.Invocations, inv => inv.Count >= 2 && inv[0] == "workspace" && inv[1] == "archive");

        // 场景 C: 其余会话均已归档，仅剩 ag_step2 -> 归档最后会话后清理共享工作区
        FakePaseoRunner runnerArchiveLast = new();
        runnerArchiveLast.Enqueue(new PaseoCliResult(
            0,
            """[{"id":"ag_step1","workspaceId":"wks_shared_88","archived":true},{"id":"ag_step2","workspaceId":"wks_shared_88","archived":false}]""",
            string.Empty));
        runnerArchiveLast.Enqueue(new PaseoCliResult(0, """{"ok":true}""", string.Empty));
        runnerArchiveLast.Enqueue(new PaseoCliResult(0, """[{"workspaceId":"wks_shared_88","title":"[#88][Flow:explore] 多步骤工作流"}]""", string.Empty));
        runnerArchiveLast.Enqueue(new PaseoCliResult(0, """{"ok":true}""", string.Empty));

        PaseoHarnessAdapter adapterC = new(runnerArchiveLast, repoRoot);
        Assert.True(await adapterC.ArchiveSessionAsync("ag_step2", archived: true, CancellationToken.None));
        Assert.Contains(runnerArchiveLast.Invocations, inv => inv.SequenceEqual(["workspace", "archive", "wks_shared_88", "--json"]));
    }

    // 行为: AgentBoard/TaskPromptBuilder工作流步骤提示词保留共享上下文并彻底剥离旧生命周期指令
    [Fact]
    public void BuildWorkflowStepInitialPrompt_StripsLegacyLifecycleInstructions()
    {
        BoardProjectConfig config = new()
        {
            RepositoryId = "repo-wf-test",
            RepositoryName = "AgentBoard",
            RepositoryRoot = _tempRoot,
            BaseBranch = "main",
            ReviewPolicy = Enum_ReviewPolicy.Agent
        };
        TaskItem task = new()
        {
            Id = 77,
            ParentTaskId = 1,
            Title = "实现新功能",
            Description = "需要实现工作流底座",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "builtin:plan-review-implement",
            AllowedScopes = ["Src/AgentBoard.Core/**"],
            ExcludedScopes = ["Src/AgentBoard.Server/**"]
        };
        TaskDetailSnapshot detail = new()
        {
            Task = task,
            Prerequisites = [],
            Dependents = [],
            Events = [],
            StorageDirPath = Path.Combine(_tempRoot, "storage-77")
        };

        string prompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
            detail,
            config,
            stepId: "plan_review/review",
            stepPrompt: "请独立审查 plan.md 并输出审查结论。",
            worktreePath: null,
            branchName: null,
            workspaceMode: "read_only");

        Assert.Contains("plan_review/review", prompt);
        Assert.Contains("请独立审查 plan.md 并输出审查结论。", prompt);
        Assert.Contains("Src/AgentBoard.Core/**", prompt);
        Assert.Contains("Src/AgentBoard.Server/**", prompt);
        Assert.Contains("只读（read_only）", prompt);

        // 严格确认已剥离旧生命周期工具指引
        Assert.DoesNotContain("board_submit_plan", prompt, StringComparison.Ordinal);
        Assert.DoesNotContain("board_submit_for_merge", prompt, StringComparison.Ordinal);
        Assert.DoesNotContain("board_complete_task", prompt, StringComparison.Ordinal);
        Assert.DoesNotContain("board_start_implementation", prompt, StringComparison.Ordinal);
        Assert.DoesNotContain("board_run_tests", prompt, StringComparison.Ordinal);
        Assert.DoesNotContain("agentboard plan submit", prompt, StringComparison.Ordinal);
        Assert.DoesNotContain("agentboard submit", prompt, StringComparison.Ordinal);
        Assert.DoesNotContain("agentboard test run", prompt, StringComparison.Ordinal);

        Assert.Equal("[#77][Flow] 实现新功能", TaskPromptBuilder.BuildSessionTitle(task));
        Assert.Equal("[#77][Flow:plan_review/review] 实现新功能", TaskPromptBuilder.BuildWorkflowStepSessionTitle(task, "plan_review/review"));
    }

    private TestBoardHarness CreateBoardHarness()
    {
        string caseRoot = Path.Combine(_tempRoot, $"board-{Guid.NewGuid():N}");
        Directory.CreateDirectory(caseRoot);
        string dbPath = Path.Combine(caseRoot, "board.db");

        BoardProjectConfig config = new()
        {
            RepositoryId = "repo-test",
            RepositoryName = "TestRepo",
            RepositoryRoot = caseRoot,
            DataDirectory = caseRoot,
            DefaultAdapter = "antigravity",
            DefaultModel = "pro"
        };
        BoardChangeNotifier notifier = new();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTagRepository tagRepo = new(dbPath);
        SqliteScheduledTaskRepository scheduleRepo = new(dbPath);
        TagService tagService = new(tagRepo, notifier);
        BoardRuntimeController runtime = new(config, notifier);
        TaskBoardService board = new(taskRepo, config, notifier, tagService: tagService, runtimeController: runtime, scheduledTaskRepository: scheduleRepo);
        ScheduledTaskService scheduleService = new(scheduleRepo, taskRepo, board, config, notifier, tagService: tagService);
        return new TestBoardHarness(config, notifier, taskRepo, tagService, runtime, board, scheduleService);
    }

    private static async Task RunGitOrSkipAsync(IProcessRunner runner, string workDir, IReadOnlyList<string> args)
    {
        var result = await runner.RunAsync("git", args, workDir, TimeSpan.FromSeconds(15), CancellationToken.None);
        Assert.True(result.Succeeded, $"git {string.Join(' ', args)} failed: {result.StandardError}");
    }

    private sealed record TestBoardHarness(
        BoardProjectConfig Config,
        BoardChangeNotifier Notifier,
        SqliteTaskRepository TaskRepository,
        TagService TagService,
        BoardRuntimeController Runtime,
        TaskBoardService Board,
        ScheduledTaskService ScheduleService) : IDisposable
    {
        public void Dispose()
        {
        }
    }

    private sealed class StubWorkflowProbe : IWorkflowRuntimeStateProbe
    {
        public HashSet<long> ServerSideStepTaskIds { get; } = [];
        public HashSet<long> InPlaceRequiredTaskIds { get; } = [];
        public HashSet<long> WaitingVerifyTaskIds { get; } = [];

        public bool IsServerSideStepActive(long taskId) => ServerSideStepTaskIds.Contains(taskId);
        public bool RequiresInPlaceWorkspace(TaskItem task) => InPlaceRequiredTaskIds.Contains(task.Id);
        public bool IsWaitingVerify(long taskId) => WaitingVerifyTaskIds.Contains(taskId);
    }

    private sealed class FakeSvnProcessRunner : IProcessRunner
    {
        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            return Task.FromResult(new CommandExecutionResult
            {
                ExitCode = 0,
                StandardOutput = string.Empty,
                StandardError = string.Empty
            });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            return Task.FromResult(new CommandExecutionResult
            {
                ExitCode = 0,
                StandardOutput = string.Empty,
                StandardError = string.Empty
            });
        }
    }

    private sealed class StubHttpHandler(Func<HttpRequestMessage, HttpResponseMessage> handler) : HttpMessageHandler
    {
        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
            => Task.FromResult(handler(request));
    }

    private sealed class StubHttpClientFactory(HttpMessageHandler handler) : IHttpClientFactory
    {
        public HttpClient CreateClient(string name) => new(handler, disposeHandler: false);
    }

    private sealed class FakePaseoRunner : IPaseoCliRunner
    {
        private readonly Queue<PaseoCliResult> _queue = new();
        public List<IReadOnlyList<string>> Invocations { get; } = [];
        public bool IsCliInstalled => true;
        public bool SupportsDirectMultiLineArgs => true;
        public string? ResolvedCliPath => "paseo";

        public void Enqueue(PaseoCliResult result) => _queue.Enqueue(result);

        public Task<PaseoCliResult> RunAsync(IReadOnlyList<string> arguments, string? workingDirectory, CancellationToken cancellationToken)
        {
            Invocations.Add(arguments.ToList());
            return Task.FromResult(_queue.Count > 0 ? _queue.Dequeue() : new PaseoCliResult(0, "{}", string.Empty));
        }
    }
}
