using System.Text;
using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Server.Services;

namespace AgentBoard.Tests;

public sealed class ProgressSummaryAndCollabNoticeTests : IDisposable
{
    private readonly string _rootDir;
    private readonly string _dbPath;

    public ProgressSummaryAndCollabNoticeTests()
    {
        _rootDir = Path.Combine(Path.GetTempPath(), $"agentboard-progress-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_rootDir);
        _dbPath = Path.Combine(_rootDir, "board.db");
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_rootDir))
            {
                Directory.Delete(_rootDir, recursive: true);
            }
        }
        catch
        {
            // 忽略清理延迟。
        }
    }

    [Theory]
    [InlineData(512)]
    [InlineData(1024)]
    [InlineData(2048)]
    public void ProgressSummaryService_StrictlyRespectsWireUtf8ByteBudget_WithChineseAndManySubtasks(int budgetBytes)
    {
        (TaskBoardService board, TaskGovernanceService gov, ProgressSummaryService progressSvc, _) = CreateServices();

        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "统筹复杂跨模块大重构与验收总单：" + new string('构', 40),
            Description = "描述正文不会膨胀到进度摘要中",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AllowedScopes = Enumerable.Range(0, 15).Select(i => $"Src/Module{i}/Feature{i}.cs").ToList()
        });

        for (int i = 0; i < 14; i++)
        {
            TaskItem child = board.CreateTask(new CreateTaskRequest
            {
                ParentTaskId = parent.Id,
                Title = $"子任务 #{i + 1}：处理超长中文模块名称与复杂边界验证场景 {new string('验', 15)}",
                PublishImmediately = false
            });

            if (i % 3 == 0)
            {
                board.PublishTask(child.Id);
                board.TryClaimNextQueuedTask(_ => true);
                board.MarkBlockedOrFailed(child.Id, $"超长中文错误原因说明：{new string('错', 60)}", isBlockedReport: false);
            }
        }

        TaskProgressSummary summary = progressSvc.BuildProgress(
            parent.Id,
            budgetBytes: budgetBytes,
            liveChangedPaths: Enumerable.Range(0, 20).Select(i => $"Src/Module{i}/File{i}.cs").ToHashSet(),
            latestVerifyStatus: "default:Succeeded");

        byte[] wireBytes = JsonSerializer.SerializeToUtf8Bytes(summary, BoardJsonOptions.McpCompact);
        Assert.True(
            wireBytes.Length <= budgetBytes,
            $"序列化结果实际 UTF-8 字节数为 {wireBytes.Length}，超过预算 {budgetBytes}！摘要：{Encoding.UTF8.GetString(wireBytes)}");
        if (budgetBytes >= 1024)
        {
            Assert.NotNull(summary.SubtaskRollup);
            Assert.Equal(14, summary.SubtaskRollup!.Total);
            Assert.True(summary.SubtaskRollup.Failed > 0);
        }
        Assert.NotNull(gov);
    }

    [Fact]
    public async Task CollaborationWaitHub_IgnoresRoutineSelfNotices_AndWakesOnActionableMessages()
    {
        (TaskBoardService board, _, _, TaskMessageService msgSvc) = CreateServices();
        BoardChangeNotifier notifier = new();
        CollaborationWaitHub hub = new(board, msgSvc, notifier);

        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "协作等待滤波验证父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = true
        });
        TaskItem claimedParent = board.TryClaimNextQueuedTask(_ => true)!;

        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            ParentTaskId = claimedParent.Id,
            Title = "运行中子单",
            PublishImmediately = true
        });

        board.BeginWaitingForTasks(claimedParent.Id, [child.Id], Enum_WaitMode.All, timeoutSeconds: 300, reason: "等待子单");

        Task<CollaborationWakeSignal> waitTask = hub.WaitAsync(claimedParent.Id, CancellationToken.None);

        // 1. 写入例行系统自身通知（SenderRole=System, FromTaskId=null, Kind=Notice）
        msgSvc.SendMessage(claimedParent.Id, new SendTaskMessageRequest
        {
            SenderRole = Enum_MessageSenderRole.System,
            Kind = Enum_MessageKind.Notice,
            Content = "例行心跳巡检提示：等待队列无异常"
        });
        notifier.NotifyChanged($"task_message:{claimedParent.Id}");

        await Task.Delay(120);
        Assert.False(waitTask.IsCompleted, "例行系统自通知不应在 WaitMode.All 下提前唤醒等待中的父单！");

        // 2. 写入来自子单的门禁升级通知（FromTaskId=child.Id, Kind=Notice）-> 必须立即唤醒
        msgSvc.SendMessage(claimedParent.Id, new SendTaskMessageRequest
        {
            FromTaskId = child.Id,
            SenderRole = Enum_MessageSenderRole.System,
            Kind = Enum_MessageKind.Notice,
            Content = $"子工单 #{child.Id} 交卷被范围门禁拦截，请求裁决"
        });
        notifier.NotifyChanged($"task_message:{claimedParent.Id}");

        CollaborationWakeSignal wakeSignal = await waitTask.WaitAsync(TimeSpan.FromSeconds(5));
        Assert.Equal("MESSAGE_RECEIVED", wakeSignal.Outcome);
        Assert.Contains(wakeSignal.UnreadMessages, m => m.FromTaskId == child.Id);
    }

    [Fact]
    public void ReportExportService_ExportsSingleDeliveryReportAndWalkthroughSkeleton()
    {
        (TaskBoardService board, TaskGovernanceService gov, _, _) = CreateServices();
        ITaskRepository repo = new SqliteTaskRepository(_dbPath);
        TaskReportExportService exporter = new(repo, gov, board.Storage);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "报告导出工单",
            AllowedScopes = ["Src/A.cs"],
            PublishImmediately = false
        });
        gov.RecordReview(task.Id, Enum_ReviewVerdict.Passed, "main", "abc1234567890", null, null, "Reviewed OK", null, "agent", "agent");

        var (reportFile, walkthroughFile) = exporter.ExportReport(task.Id, writeWalkthroughSkeleton: true, testSummary: "249/249 passed");

        Assert.True(File.Exists(reportFile.StoragePath));
        string reportContent = File.ReadAllText(reportFile.StoragePath);
        Assert.Contains("报告导出工单", reportContent);
        Assert.Contains("249/249 passed", reportContent);
        Assert.Contains("Src/A.cs", reportContent);

        Assert.NotNull(walkthroughFile);
        Assert.True(File.Exists(walkthroughFile!.StoragePath));
        Assert.Contains("核心结论", File.ReadAllText(walkthroughFile.StoragePath));
    }

    private (TaskBoardService Board, TaskGovernanceService Governance, ProgressSummaryService Progress, TaskMessageService Messages) CreateServices()
    {
        BoardProjectConfig config = new()
        {
            RepositoryRoot = _rootDir,
            DataDirectory = _rootDir,
            RepositoryName = "ProgressTestRepo"
        };
        SqliteTaskRepository taskRepo = new(_dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService attSvc = new(new SqliteTaskAttachmentRepository(_dbPath), taskRepo, config, notifier);
        TaskStorageService storage = new(taskRepo, config, notifier, attSvc);
        TaskMessageService msgSvc = new(taskRepo, new SqliteTaskMessageRepository(_dbPath), notifier);
        TaskGovernanceService govSvc = new(taskRepo, govRepo, config, storage, notifier, msgSvc);
        ProgressSummaryService progress = new(taskRepo, govRepo, govSvc);
        TaskBoardService board = new(taskRepo, config, notifier, messageService: msgSvc, attachmentService: attSvc, storageService: storage, governanceService: govSvc);
        return (board, govSvc, progress, msgSvc);
    }
}
