using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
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

public sealed class ScheduledTaskServiceTests : IDisposable
{
    private readonly string _tempDir;
    private readonly string _dbPath;
    private readonly BoardProjectConfig _config;
    private readonly BoardChangeNotifier _notifier = new();
    private readonly SqliteTaskRepository _taskRepo;
    private readonly SqliteTagRepository _tagRepo;
    private readonly SqliteScheduledTaskRepository _scheduleRepo;
    private readonly TagService _tagService;
    private readonly TaskBoardService _boardService;
    private readonly ScheduledTaskService _scheduleService;
    private readonly HttpClient _httpClient = new(new SocketsHttpHandler { UseProxy = false });
    private readonly BoardMcpToolDispatcher _mcp;
    private readonly TimeZoneInfo _utcTz = TimeZoneInfo.Utc;

    public ScheduledTaskServiceTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "AgentBoardScheduleTests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);
        _dbPath = Path.Combine(_tempDir, "board.db");

        _config = new BoardProjectConfig
        {
            RepositoryName = "ScheduleTest",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            MaxConcurrency = 4
        };

        _taskRepo = new SqliteTaskRepository(_dbPath);
        _taskRepo.Initialize();
        _tagRepo = new SqliteTagRepository(_dbPath);
        _scheduleRepo = new SqliteScheduledTaskRepository(_dbPath);

        _tagService = new TagService(_tagRepo, _notifier);
        _boardService = new TaskBoardService(
            _taskRepo,
            _config,
            _notifier,
            _tagService,
            scheduledTaskRepository: _scheduleRepo);
        _scheduleService = new ScheduledTaskService(
            _scheduleRepo,
            _taskRepo,
            _boardService,
            _config,
            _notifier,
            _tagService,
            _utcTz);

        AntigravityConnectionStore agStore = new();
        HarnessAdapterRegistry registry = new([new AntigravityHarnessAdapter(agStore, _httpClient)]);
        SessionWakeHub wakeHub = new(_notifier);
        TaskExecutionCoordinator coordinator = new(
            _boardService,
            registry,
            wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            new NoopVcsWorkspaceProvider(),
            _tagService);
        _mcp = new BoardMcpToolDispatcher(
            _boardService,
            coordinator,
            registry,
            wakeHub,
            _tagService,
            scheduledTaskService: _scheduleService);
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
            // 忽略临时文件释放延迟。
        }
    }

    // 行为: AgentBoard/定时任务Cron表达式解析与校验
    [Theory]
    [InlineData("0 9 * * *", "2026-12-02T08:30:00Z", "2026-12-02T09:00:00Z")]
    [InlineData("0 9 * * *", "2026-12-02T09:00:00Z", "2026-12-03T09:00:00Z")]
    [InlineData("*/15 * * * *", "2026-12-02T09:14:00Z", "2026-12-02T09:15:00Z")]
    [InlineData("30 10 * * 1-5", "2026-12-05T08:00:00Z", "2026-12-07T10:30:00Z")] // 周六跳到周一
    [InlineData("0 8 * * 7", "2026-12-05T08:00:00Z", "2026-12-06T08:00:00Z")] // 周日=7
    public void ScheduleExpressionParser_ComputesExpectedNextCronUtc(string cron, string afterIso, string expectedIso)
    {
        DateTimeOffset after = DateTimeOffset.Parse(afterIso);
        DateTimeOffset expected = DateTimeOffset.Parse(expectedIso);

        DateTimeOffset actual = ScheduleExpressionParser.ComputeNextCronRunUtc(cron, after, _utcTz);

        Assert.Equal(expected, actual);
    }

    // 行为: AgentBoard/定时任务非法规则校验
    [Theory]
    [InlineData(Enum_ScheduleKind.Interval, 0, null)]
    [InlineData(Enum_ScheduleKind.Interval, 50000, null)]
    [InlineData(Enum_ScheduleKind.Cron, 60, "")]
    [InlineData(Enum_ScheduleKind.Cron, 60, "0 9 * *")]
    [InlineData(Enum_ScheduleKind.Cron, 60, "65 9 * * *")]
    [InlineData(Enum_ScheduleKind.Cron, 60, "*/0 * * * *")]
    public void ScheduleExpressionParser_RejectsInvalidRules(Enum_ScheduleKind kind, int interval, string? cron)
    {
        Assert.Throws<ArgumentException>(() => ScheduleExpressionParser.Validate(kind, interval, cron));
    }

    // 行为: AgentBoard/定时任务按期建单并继承标签默认模型
    [Fact]
    public void ProcessDueSchedules_CreatesTaskOnDueTimeAndInheritsTagDefaults()
    {
        TagItem inspectTag = _tagService.CreateTag(new CreateTagRequest
        {
            Name = "巡检",
            DefaultModel = "flash",
            DefaultVerifyPreset = "skip"
        });

        DateTimeOffset t0 = DateTimeOffset.Parse("2026-12-02T08:00:00Z");
        ScheduledTaskItem schedule = _scheduleService.CreateSchedule(new CreateScheduledTaskRequest
        {
            Name = "每日巡检",
            ScheduleKind = Enum_ScheduleKind.Interval,
            IntervalMinutes = 60,
            TaskTitleTemplate = "[巡检#{run}] {date} {time}",
            TaskDescription = "执行代码质量巡检",
            TagIds = [inspectTag.Id],
            PublishImmediately = true
        }, t0);

        Assert.Equal(t0.AddMinutes(60), schedule.NextRunAtUtc);
        Assert.Equal("flash", schedule.Model);
        Assert.Equal("skip", schedule.VerifyPreset);
        Assert.Empty(_scheduleService.ProcessDueSchedules(t0.AddMinutes(30)));

        IReadOnlyList<ScheduleTriggerResult> firstTick = _scheduleService.ProcessDueSchedules(t0.AddMinutes(60));
        Assert.Single(firstTick);
        Assert.True(firstTick[0].Created);
        Assert.False(firstTick[0].BlockedByUnfinishedTask);
        Assert.Equal("[巡检#1] 2026-12-02 09:00", firstTick[0].CreatedTask!.Title);
        Assert.Equal(schedule.Id, firstTick[0].CreatedTask!.ScheduledTaskId);
        Assert.Equal(Enum_TaskStatus.Queued, firstTick[0].CreatedTask!.Status);
    }

    // 行为: AgentBoard/上个工单未完成时禁止创建下个工单并在看板留下警告标识直到完成恢复
    [Fact]
    public void ProcessDueSchedules_BlocksOverlapWithWarningUntilPreviousTaskTerminal()
    {
        DateTimeOffset t0 = DateTimeOffset.Parse("2026-12-02T08:00:00Z");
        ScheduledTaskItem schedule = _scheduleService.CreateSchedule(new CreateScheduledTaskRequest
        {
            Name = "每小时体检",
            ScheduleKind = Enum_ScheduleKind.Interval,
            IntervalMinutes = 60,
            TaskTitleTemplate = "[体检#{run}]",
            PublishImmediately = true
        }, t0);

        DateTimeOffset t1 = t0.AddMinutes(60);
        TaskItem firstTask = _scheduleService.ProcessDueSchedules(t1)[0].CreatedTask!;

        // 跳过多个周期（模拟休眠恢复）但上个工单未完成：仅拦截一次、写警告事件、不连环补发
        DateTimeOffset t2 = t1.AddHours(3);
        IReadOnlyList<ScheduleTriggerResult> blockedTick = _scheduleService.ProcessDueSchedules(t2);
        Assert.Single(blockedTick);
        Assert.False(blockedTick[0].Created);
        Assert.True(blockedTick[0].BlockedByUnfinishedTask);
        Assert.Equal(firstTask.Id, blockedTick[0].BlockingTaskId);
        Assert.Single(_boardService.ListTasks());

        ScheduledTaskItem snapshotSchedule = Assert.Single(_boardService.GetBoardSnapshot().ScheduledTasks);
        Assert.True(snapshotSchedule.HasOverlapWarning);
        Assert.Equal(1, snapshotSchedule.SkippedCount);
        Assert.Equal(Enum_TaskStatus.Queued, snapshotSchedule.LastTaskStatus);
        Assert.Equal(t2.AddMinutes(60), snapshotSchedule.NextRunAtUtc);
        Assert.Contains(_taskRepo.GetTaskEvents(firstTask.Id, 20), ev => ev.Kind == Enum_EventKind.ScheduleOverlapWarning);

        // 上个工单处于 Failed（仍未终结）同样禁止建单
        _boardService.MarkBlockedOrFailed(firstTask.Id, "执行失败", isBlockedReport: false);
        Assert.True(_scheduleService.TriggerNow(schedule.Id, t2.AddMinutes(10)).BlockedByUnfinishedTask);

        // 上个工单终结后下周期自动恢复并清除警告
        _boardService.MarkCompletedManually(firstTask.Id, "abc1234", "手动完成");
        IReadOnlyList<ScheduleTriggerResult> resumedTick = _scheduleService.ProcessDueSchedules(t2.AddMinutes(60));
        Assert.True(resumedTick[0].Created);
        Assert.False(resumedTick[0].Schedule.HasOverlapWarning);
        Assert.Equal(0, resumedTick[0].Schedule.SkippedCount);
        Assert.Equal(2, _boardService.ListTasks().Count);
    }

    // 行为: AgentBoard/通过MCP工具完整管理定时任务与警告清除
    [Fact]
    public async Task McpManageSchedules_SupportsFullLifecycleAndOverlapWarningClear()
    {
        JsonDocument createResp = await CallMcpToolAsync("board_manage_schedules", new
        {
            action = "create",
            name = "夜间回归测试",
            scheduleKind = "Cron",
            cronExpression = "0 2 * * *",
            taskTitleTemplate = "[夜间回归] {date}",
            taskDescription = "运行全量测试",
            publishImmediately = false
        });
        long scheduleId = createResp.RootElement.GetProperty("id").GetInt64();
        Assert.True(scheduleId > 0);

        // 手动触发第 1 次 -> 创建草稿工单
        JsonDocument trigger1 = await CallMcpToolAsync("board_manage_schedules", new
        {
            action = "trigger_now",
            scheduleId
        });
        Assert.True(trigger1.RootElement.GetProperty("created").GetBoolean());

        // 草稿工单未完成，再次触发 -> 拦截并挂警告
        JsonDocument trigger2 = await CallMcpToolAsync("board_manage_schedules", new
        {
            action = "trigger_now",
            scheduleId
        });
        Assert.False(trigger2.RootElement.GetProperty("created").GetBoolean());
        Assert.True(trigger2.RootElement.GetProperty("blockedByUnfinishedTask").GetBoolean());

        // 消除警告
        JsonDocument cleared = await CallMcpToolAsync("board_manage_schedules", new
        {
            action = "clear_warning",
            scheduleId
        });
        Assert.False(cleared.RootElement.GetProperty("hasOverlapWarning").GetBoolean());

        // 停用并删除
        JsonDocument toggled = await CallMcpToolAsync("board_manage_schedules", new
        {
            action = "toggle",
            scheduleId,
            enabled = false
        });
        Assert.False(toggled.RootElement.GetProperty("enabled").GetBoolean());

        JsonDocument deleted = await CallMcpToolAsync("board_manage_schedules", new
        {
            action = "delete",
            scheduleId
        });
        Assert.True(deleted.RootElement.GetProperty("deleted").GetBoolean());
    }

    private async Task<JsonDocument> CallMcpToolAsync(string toolName, object arguments)
    {
        string body = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new { name = toolName, arguments }
        });
        string? raw = await _mcp.HandleJsonRpcAsync(body, CancellationToken.None);
        Assert.NotNull(raw);
        using JsonDocument envelope = JsonDocument.Parse(raw!);
        JsonElement result = envelope.RootElement.GetProperty("result");
        Assert.False(result.GetProperty("isError").GetBoolean());
        return JsonDocument.Parse(result.GetProperty("structuredContent").GetRawText());
    }

    private sealed class NoopVcsWorkspaceProvider : IVcsWorkspaceProvider
    {
        public VcsCapabilities Capabilities => VcsCapabilities.GitDefault;
        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) =>
            Task.FromResult<string?>("deadbeef");
        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsWorkspaceLease { BranchName = $"task/t-{task.Id}", WorkspacePath = Path.GetTempPath(), BaselineId = "deadbeef" });
        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken) =>
            Task.CompletedTask;
        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlySet<string>?>(null);
        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsCandidateSnapshot { BaselineId = "deadbeef", Fingerprint = "deadbeef", CommitOrRevision = "deadbeef", IsClean = true });
        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) =>
            Task.FromResult<byte[]?>(null);
        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmittedCandidate,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken) =>
            Task.FromResult(new VcsApplyResult { Succeeded = true, DeliveredRef = "deadbeef" });
        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<string?> VerifyReadyForDeliveryAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<string?>("deadbeef");
        public Task<VcsCommitInspection?> InspectCommitsAsync(TaskItem task, int maxCommits, bool includeDiffStat, CancellationToken cancellationToken) =>
            Task.FromResult<VcsCommitInspection?>(new VcsCommitInspection { TaskId = task.Id });
    }
}
