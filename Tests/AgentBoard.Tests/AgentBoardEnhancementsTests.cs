using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class AgentBoardEnhancementsTests : IDisposable
{
    private readonly string _tempDir;
    private readonly string _dbPath;
    private readonly BoardProjectConfig _config;
    private readonly BoardChangeNotifier _notifier = new();
    private readonly BoardRuntimeController _runtime;
    private readonly SqliteTaskRepository _taskRepo;
    private readonly SqliteTagRepository _tagRepo;
    private readonly SqliteTaskTimelineRepository _timelineRepo;
    private readonly SqliteTaskMessageRepository _messageRepo;
    private readonly SqliteAdapterModelRepository _modelRepo;
    private readonly TagService _tagService;
    private readonly TaskMessageService _messageService;
    private readonly TimelineAnalyticsService _timelineService;
    private readonly TaskBoardService _boardService;
    private readonly CollaborationWaitHub _collabWaitHub;
    private readonly ModelCatalogService _modelCatalog;
    private readonly AntigravityConnectionStore _agStore = new();
    private readonly HttpClient _httpClient = new(new SocketsHttpHandler { UseProxy = false });
    private readonly BoardMcpToolDispatcher _mcp;

    public AgentBoardEnhancementsTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "AgentBoardEnhancementsTests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);
        _dbPath = Path.Combine(_tempDir, "board.db");

        _config = new BoardProjectConfig
        {
            RepositoryName = "EnhancementTest",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            MaxConcurrency = 1,
            DefaultWaitTimeoutSeconds = 300,
            MaxWaitTimeoutSeconds = 3600,
            AdapterModels = new Dictionary<string, List<ConfiguredModelOption>>(StringComparer.OrdinalIgnoreCase)
            {
                ["antigravity"] =
                [
                    new ConfiguredModelOption { Id = "gemini-4-neon", DisplayName = "Gemini 4 Neon", Description = "配置模型" }
                ]
            }
        };

        _taskRepo = new SqliteTaskRepository(_dbPath);
        _taskRepo.Initialize();
        _tagRepo = new SqliteTagRepository(_dbPath);
        _timelineRepo = new SqliteTaskTimelineRepository(_dbPath);
        _messageRepo = new SqliteTaskMessageRepository(_dbPath);
        _modelRepo = new SqliteAdapterModelRepository(_dbPath);

        _runtime = new BoardRuntimeController(_config, _notifier);
        _tagService = new TagService(_tagRepo, _notifier);
        _messageService = new TaskMessageService(_taskRepo, _messageRepo, _notifier);
        _timelineService = new TimelineAnalyticsService(_taskRepo, _timelineRepo, _tagService, _runtime);
        _boardService = new TaskBoardService(_taskRepo, _config, _notifier, _tagService, _timelineRepo, _messageService, _runtime);
        _collabWaitHub = new CollaborationWaitHub(_boardService, _messageService, _notifier);

        AntigravityHarnessAdapter agAdapter = new(_agStore, _httpClient);
        HarnessAdapterRegistry registry = new([agAdapter]);
        _modelCatalog = new ModelCatalogService(registry, _config, _modelRepo, _notifier);

        SessionWakeHub wakeHub = new(_notifier);
        TaskExecutionCoordinator coordinator = new(
            _boardService,
            registry,
            wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            new StubVcsWorkspaceProvider(),
            _tagService,
            _collabWaitHub);

        _mcp = new BoardMcpToolDispatcher(
            _boardService,
            coordinator,
            registry,
            wakeHub,
            _tagService,
            _timelineService,
            _messageService,
            _modelCatalog,
            _collabWaitHub);
    }

    public void Dispose()
    {
        _httpClient.Dispose();
        try
        {
            if (Directory.Exists(_tempDir))
            {
                Directory.Delete(_tempDir, recursive: true);
            }
        }
        catch
        {
            // SQLite 文件句柄释放延迟时忽略。
        }
    }

    [Fact]
    public void TagTree_CrudCycleGuardDefaultsAndDescendantFilter_WorkAsExpected()
    {
        TagItem root = _tagService.CreateTag(new CreateTagRequest
        {
            Name = "内容包",
            Color = "#ff9900",
            DefaultModel = "flash",
            DefaultVerifyPreset = "skip",
            PromptHint = "遵循内容包规范"
        });
        TagItem child = _tagService.CreateTag(new CreateTagRequest
        {
            Name = "美术资产",
            ParentId = root.Id,
            PromptHint = "先读 galaxybox-assets"
        });
        TagItem grandChild = _tagService.CreateTag(new CreateTagRequest
        {
            Name = "图标",
            ParentId = child.Id
        });

        // 防环检测
        Assert.Throws<InvalidOperationException>(() => _tagService.UpdateTag(root.Id, new UpdateTagRequest { ParentId = grandChild.Id }));

        // 创建工单只打子标签，自动继承祖先默认模型与验证预设
        TaskItem task = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "生成火把图标",
            TagIds = [grandChild.Id],
            PublishImmediately = false
        });
        Assert.Equal("flash", task.Model);
        Assert.Equal("skip", task.VerifyPreset);

        // 按父标签筛选（含子标签）可命中子孙工单；精确匹配则不命中
        IReadOnlyList<TaskItem> withChildren = _boardService.ListTasks(new TaskFilterQuery
        {
            TagIds = [root.Id],
            IncludeChildTags = true
        });
        Assert.Single(withChildren);

        IReadOnlyList<TaskItem> exactOnly = _boardService.ListTasks(new TaskFilterQuery
        {
            TagIds = [root.Id],
            IncludeChildTags = false
        });
        Assert.Empty(exactOnly);

        // 删除中间节点并选择子标签上移一级
        _tagService.DeleteTag(child.Id, Enum_TagDeletePolicy.PromoteChildren);
        TagItem? promoted = _tagService.GetTag(grandChild.Id);
        Assert.NotNull(promoted);
        Assert.Equal(root.Id, promoted.ParentId);
    }

    [Fact]
    public void ParentChildHierarchy_EnforcesDepthLimit_AndSupportsBatchParentTempKey()
    {
        IReadOnlyList<TaskItem> batch = _boardService.CreateTaskBatch(
        [
            new BatchTaskSpec { TempKey = "root", Title = "总单", PublishImmediately = false },
            new BatchTaskSpec { TempKey = "sub1", Title = "子单1", ParentTempKey = "root", PublishImmediately = false }
        ]);

        TaskItem root = batch.Single(t => t.Title == "总单");
        TaskItem sub1 = batch.Single(t => t.Title == "子单1");
        Assert.Equal(root.Id, sub1.ParentTaskId);

        TaskItem sub2 = _boardService.CreateTask(new CreateTaskRequest { Title = "孙单", ParentTaskId = sub1.Id, PublishImmediately = false });
        TaskItem sub3 = _boardService.CreateTask(new CreateTaskRequest { Title = "曾孙单", ParentTaskId = sub2.Id, PublishImmediately = false });

        // MaxSubtaskDepth 默认为 3，再往深拆应被拦截
        Assert.Throws<InvalidOperationException>(() => _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "超深子单",
            ParentTaskId = sub3.Id,
            PublishImmediately = false
        }));
    }

    [Fact]
    public async Task TimedWait_ReleasesSlotPreventsDeadlock_AndFlushesUnreadMessagesOnTimeoutOrForceWake()
    {
        // MaxConcurrency = 1：母单认领后占满唯一并发槽
        TaskItem parent = _boardService.CreateTask(new CreateTaskRequest { Title = "母单", PublishImmediately = true });
        TaskItem? claimedParent = _boardService.TryClaimNextQueuedTask();
        Assert.NotNull(claimedParent);
        Assert.Equal(parent.Id, claimedParent.Id);

        // 派发子单，但此时唯一槽被母单占着，子单无法被认领
        TaskItem child = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "美术资源生成子单",
            ParentTaskId = parent.Id,
            PublishImmediately = true
        });
        Assert.Null(_boardService.TryClaimNextQueuedTask());

        // 母单进入限时等待：自动释放并发槽，子单立刻可被认领（无死锁！）
        TaskItem waitingParent = _boardService.BeginWaitingForTasks(parent.Id, [child.Id], Enum_WaitMode.All, timeoutSeconds: 120, reason: "等待资源生成");
        Assert.Equal(Enum_TaskStatus.Waiting, waitingParent.Status);
        Assert.Equal(0, _boardService.GetBoardSnapshot().ActiveSlotCount);

        TaskItem? claimedChild = _boardService.TryClaimNextQueuedTask();
        Assert.NotNull(claimedChild);
        Assert.Equal(child.Id, claimedChild.Id);

        // 启动协作等待连接，并在其等待期间写入一条消息 -> 应立即唤醒并吐出该消息
        Task<CollaborationWakeSignal> waitTask = _collabWaitHub.WaitAsync(parent.Id, CancellationToken.None);
        Assert.True(_collabWaitHub.HasActiveWaiter(parent.Id));
        _messageService.SendMessage(parent.Id, new SendTaskMessageRequest
        {
            FromTaskId = child.Id,
            Kind = Enum_MessageKind.Question,
            Content = "火把底座尺寸按 8x8 还是 16x16？"
        });

        CollaborationWakeSignal msgSignal = await waitTask.WaitAsync(TimeSpan.FromSeconds(15));
        Assert.Equal("MESSAGE_RECEIVED", msgSignal.Outcome);
        Assert.Single(msgSignal.UnreadMessages);
        Assert.Contains("8x8", msgSignal.UnreadMessages[0].Content);
        Assert.Equal(Enum_TaskStatus.Running, _boardService.GetTaskDetail(parent.Id)!.Task.Status);

        // 再次进入等待并测试 UI 强制唤醒
        _boardService.BeginWaitingForTasks(parent.Id, [child.Id], Enum_WaitMode.All, timeoutSeconds: 300, reason: "继续等子单");
        Task<CollaborationWakeSignal> forceWaitTask = _collabWaitHub.WaitAsync(parent.Id, CancellationToken.None);
        Assert.True(_collabWaitHub.HasActiveWaiter(parent.Id));
        Assert.True(_collabWaitHub.ForceWake(parent.Id, "人工强行唤醒继续"));

        CollaborationWakeSignal forceSignal = await forceWaitTask.WaitAsync(TimeSpan.FromSeconds(15));
        Assert.Equal("FORCE_WOKEN", forceSignal.Outcome);
        Assert.Equal(Enum_TaskStatus.Running, _boardService.GetTaskDetail(parent.Id)!.Task.Status);

        // 超时唤醒验证：把截止时间设为已过期并写入未读消息，超时唤醒必须固定把消息吐给会话
        TaskItem expiredWait = _boardService.BeginWaitingForTasks(parent.Id, [child.Id], Enum_WaitMode.All, timeoutSeconds: 10, reason: "超时测试");
        expiredWait.WaitTimeoutAtUtc = DateTimeOffset.UtcNow.AddSeconds(-1);
        _taskRepo.UpdateTask(expiredWait);
        _messageService.SendMessage(parent.Id, new SendTaskMessageRequest
        {
            SenderRole = Enum_MessageSenderRole.User,
            Kind = Enum_MessageKind.Notice,
            Content = "超时后请先跳过缺失资产继续联调"
        });
        CollaborationWakeSignal timeoutSignal = await _collabWaitHub.WaitAsync(parent.Id, CancellationToken.None);
        Assert.Equal("TIMEOUT", timeoutSignal.Outcome);
        Assert.Single(timeoutSignal.UnreadMessages);
        Assert.Contains("跳过缺失资产", timeoutSignal.UnreadMessages[0].Content);
        Assert.Equal(Enum_TaskStatus.Running, _boardService.GetTaskDetail(parent.Id)!.Task.Status);
    }

    [Fact]
    public async Task InboxInstruction_BlocksMergeUntilAcknowledged_AndBranchDeliveryWorks()
    {
        TaskItem task = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "分支交付子单",
            AutoMerge = false,
            PublishImmediately = true
        });
        _boardService.TryClaimNextQueuedTask();

        // 写入一条紧急指令
        _messageService.SendMessage(task.Id, new SendTaskMessageRequest
        {
            SenderRole = Enum_MessageSenderRole.User,
            Kind = Enum_MessageKind.Instruction,
            Content = "请把输出文件名改为 torch_v2.png"
        });

        // 未确认指令时，提交交付应被拦住并吐出指令
        using JsonDocument blockedResp = await CallMcpToolAsync("board_submit_for_merge", new { taskId = task.Id, summary = "已生成" });
        JsonElement blockedPayload = blockedResp.RootElement.GetProperty("result").GetProperty("structuredContent");
        Assert.True(blockedPayload.GetProperty("blockedByUnreadMessages").GetBoolean());
        Assert.Equal(1, blockedPayload.GetProperty("unreadInstructions").GetArrayLength());

        // 确认后再次提交：AutoMerge=false 应直接进入分支交付完成状态 Done
        using JsonDocument okResp = await CallMcpToolAsync("board_submit_for_merge", new
        {
            taskId = task.Id,
            summary = "已按指令更新为 torch_v2.png",
            acknowledgeMessages = true
        });
        JsonElement okPayload = okResp.RootElement.GetProperty("result").GetProperty("structuredContent");
        Assert.Equal("Done", okPayload.GetProperty("status").GetString());
        Assert.Equal("branchcommit999", okPayload.GetProperty("deliveredBranchHash").GetString());
    }

    [Fact]
    public async Task TimelineSpans_TimeFilter_ModelCatalog_AndRuntimePause_WorkTogether()
    {
        // 运行期暂停派发
        _runtime.UpdateRuntimeSettings(dispatchPaused: true, maxConcurrency: 3);
        TaskItem t1 = _boardService.CreateTask(new CreateTaskRequest { Title = "测试工单1", PublishImmediately = true });
        Assert.Null(_boardService.TryClaimNextQueuedTask());

        _runtime.UpdateRuntimeSettings(dispatchPaused: false, maxConcurrency: 3);
        Assert.NotNull(_boardService.TryClaimNextQueuedTask());
        _boardService.MarkSubmittedForMerge(t1.Id, "完成");
        _boardService.MarkMergeSucceeded(t1.Id, "abc1234567");

        // 阶段耗时记录应覆盖 Queued -> Running -> MergeQueued
        TaskDetailSnapshot detail = _boardService.GetTaskDetail(t1.Id)!;
        Assert.True(detail.StageSpans.Count >= 3);

        TimelineReport report = _timelineService.BuildReport(DateTimeOffset.UtcNow.AddMinutes(-10), DateTimeOffset.UtcNow.AddMinutes(1));
        Assert.Equal(3, report.MaxConcurrency);
        Assert.Single(report.Tasks);
        Assert.NotEmpty(report.ConcurrencySeries);

        // 时间过滤：未来窗口下 FilterTerminalOnly=true 隐藏已完成单，但保留活跃单
        TaskItem active = _boardService.CreateTask(new CreateTaskRequest { Title = "进行中工单", PublishImmediately = true });
        IReadOnlyList<TaskItem> filtered = _boardService.ListTasks(new TaskFilterQuery
        {
            FromUtc = DateTimeOffset.UtcNow.AddHours(1),
            FilterTerminalOnly = true
        });
        Assert.Single(filtered);
        Assert.Equal(active.Id, filtered[0].Id);

        // ActiveOnly 过滤：排除 Done/Cancelled 等已终结工单，仅保留未完成工单（含 Failed）
        TaskItem cancelled = _boardService.CreateTask(new CreateTaskRequest { Title = "已取消工单", PublishImmediately = false });
        _boardService.CancelTask(cancelled.Id, Enum_CancelCascadePolicy.KeepDependentsBlocked, "无需执行");
        IReadOnlyList<TaskItem> activeOnly = _boardService.ListTasks(new TaskFilterQuery { ActiveOnly = true });
        Assert.Single(activeOnly);
        Assert.Equal(active.Id, activeOnly[0].Id);

        using JsonDocument mcpActiveResp = await CallMcpToolAsync("board_list_tasks", new { activeOnly = true });
        JsonElement mcpActiveTasks = mcpActiveResp.RootElement.GetProperty("result").GetProperty("structuredContent").GetProperty("tasks");
        Assert.Equal(1, mcpActiveTasks.GetArrayLength());
        Assert.Equal(active.Id, mcpActiveTasks[0].GetProperty("id").GetInt64());

        // 模型表融合：内置 + 配置 + 自定义持久化 + 握手同步
        _agStore.Update("127.0.0.1:12345", "tok", "proj", null, [new AdapterModelOption { ModelId = "antigravity-live-1", DisplayName = "Live Model" }]);
        _modelCatalog.SaveCustomModel("antigravity", "my-custom-model", "我的定制模型", "测试用");
        IReadOnlyList<AdapterModelOption> models = _modelCatalog.GetModelsForAdapter("antigravity");
        Assert.Contains(models, m => m.ModelId == "pro");
        Assert.Contains(models, m => m.ModelId == "gemini-4-neon");
        Assert.Contains(models, m => m.ModelId == "antigravity-live-1");
        Assert.Contains(models, m => m.ModelId == "my-custom-model");
        Assert.True(_modelCatalog.DeleteCustomModel("antigravity", "my-custom-model"));
    }

    [Fact]
    public void SubtaskProgress_CalculatesCompletionPercentExcludingCancelled_AndPreservesArchivedSubtasks()
    {
        TaskItem parent = _boardService.CreateTask(new CreateTaskRequest { Title = "总控父单", PublishImmediately = false });
        TaskItem subDone1 = _boardService.CreateTask(new CreateTaskRequest { Title = "子单1", ParentTaskId = parent.Id, Priority = 90, PublishImmediately = true });
        TaskItem subDone2 = _boardService.CreateTask(new CreateTaskRequest { Title = "子单2", ParentTaskId = parent.Id, Priority = 80, PublishImmediately = true });
        TaskItem subActive = _boardService.CreateTask(new CreateTaskRequest { Title = "子单3", ParentTaskId = parent.Id, Priority = 70, PublishImmediately = true });
        TaskItem subFailed = _boardService.CreateTask(new CreateTaskRequest { Title = "子单4", ParentTaskId = parent.Id, Priority = 60, PublishImmediately = true });
        TaskItem subCancelled = _boardService.CreateTask(new CreateTaskRequest { Title = "子单5", ParentTaskId = parent.Id, Priority = 50, PublishImmediately = true });

        TaskItem? claimed1 = _boardService.TryClaimNextQueuedTask();
        Assert.Equal(subDone1.Id, claimed1?.Id);
        _boardService.MarkCompletedManually(subDone1.Id, "hash1", "done1", autoDetected: false);

        TaskItem? claimed2 = _boardService.TryClaimNextQueuedTask();
        Assert.Equal(subDone2.Id, claimed2?.Id);
        _boardService.MarkCompletedManually(subDone2.Id, "hash2", "done2", autoDetected: false);

        _boardService.MarkBlockedOrFailed(subFailed.Id, "测试失败", isBlockedReport: false);
        _boardService.CancelTask(subCancelled.Id, Enum_CancelCascadePolicy.DetachDependents, "作废");
        _boardService.ArchiveTask(subDone1.Id, archived: true, "归档已完成子单");

        // 默认看板快照隐藏已归档子单，但父单进度统计仍应包含全部历史子单，且分母排除 Cancelled。
        BoardSnapshot snapshot = _boardService.GetBoardSnapshot();
        Assert.True(snapshot.SubtaskProgressByTaskId.TryGetValue(parent.Id, out SubtaskProgressSummary? progress));
        Assert.NotNull(progress);
        Assert.Equal(5, progress.TotalCount);
        Assert.Equal(4, progress.EffectiveTotalCount);
        Assert.Equal(2, progress.CompletedCount);
        Assert.Equal(1, progress.ActiveCount);
        Assert.Equal(1, progress.FailedCount);
        Assert.Equal(1, progress.CancelledCount);
        Assert.Equal(50.0, progress.CompletionPercent);

        TaskDetailSnapshot? detail = _boardService.GetTaskDetail(parent.Id);
        Assert.NotNull(detail?.SubtaskProgress);
        Assert.Equal(50.0, detail.SubtaskProgress.CompletionPercent);

        // 全部子单都已撤销时不应除零，百分比为 0。
        TaskItem cancelledParent = _boardService.CreateTask(new CreateTaskRequest { Title = "全撤销父单" });
        TaskItem onlySub = _boardService.CreateTask(new CreateTaskRequest { Title = "唯一子单", ParentTaskId = cancelledParent.Id });
        _boardService.CancelTask(onlySub.Id, Enum_CancelCascadePolicy.DetachDependents, "作废");

        BoardSnapshot snapshot2 = _boardService.GetBoardSnapshot();
        Assert.True(snapshot2.SubtaskProgressByTaskId.TryGetValue(cancelledParent.Id, out SubtaskProgressSummary? zeroProgress));
        Assert.NotNull(zeroProgress);
        Assert.Equal(0, zeroProgress.EffectiveTotalCount);
        Assert.Equal(0.0, zeroProgress.CompletionPercent);
    }

    private async Task<JsonDocument> CallMcpToolAsync(string name, object arguments)
    {
        string rpc = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new { name, arguments }
        });
        string? raw = await _mcp.HandleJsonRpcAsync(rpc, CancellationToken.None);
        Assert.NotNull(raw);
        return JsonDocument.Parse(raw);
    }

    private sealed class StubVcsWorkspaceProvider : IVcsWorkspaceProvider
    {
        public VcsCapabilities Capabilities => VcsCapabilities.GitDefault;
        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) => Task.FromResult<string?>("base001");
        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsWorkspaceLease { BranchName = $"task/t-{task.Id}", WorkspacePath = $"D:/wt/t-{task.Id}", BaselineId = "base001" });
        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken) => Task.CompletedTask;
        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlySet<string>?>(null);
        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsCandidateSnapshot { BaselineId = "base001", Fingerprint = "fp001", CommitOrRevision = "branchcommit999", IsClean = true });
        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) =>
            Task.FromResult<byte[]?>(null);
        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmittedCandidate,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken) =>
            Task.FromResult(new VcsApplyResult { Succeeded = true, DeliveredRef = "merged999", PushedToRemote = true });
        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<string?> VerifyReadyForDeliveryAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<string?>("branchcommit999");
        public Task<VcsCommitInspection?> InspectCommitsAsync(TaskItem task, int maxCommits, bool includeDiffStat, CancellationToken cancellationToken) =>
            Task.FromResult<VcsCommitInspection?>(new VcsCommitInspection { TaskId = task.Id, BranchName = task.BranchName });
    }
}
