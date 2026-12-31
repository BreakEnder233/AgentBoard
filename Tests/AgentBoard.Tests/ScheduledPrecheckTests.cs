using System.Collections.Concurrent;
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
using AgentBoard.Tests.TestHelpers;
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class ScheduledPrecheckTests : IDisposable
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
    private readonly StubPrecheckRunner _stubRunner = new();
    private readonly ScheduledTaskService _scheduleService;
    private readonly HttpClient _httpClient = new(new SocketsHttpHandler { UseProxy = false });
    private readonly BoardMcpToolDispatcher _mcp;
    private readonly TimeZoneInfo _utcTz = TimeZoneInfo.Utc;

    public ScheduledPrecheckTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "AgentBoardPrecheckTests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);
        _dbPath = Path.Combine(_tempDir, "board.db");

        _config = new BoardProjectConfig
        {
            RepositoryName = "PrecheckTest",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            MaxConcurrency = 4
        };

        _taskRepo = new SqliteTaskRepository(_dbPath);
        _taskRepo.Initialize();
        _tagRepo = new SqliteTagRepository(_dbPath);
        _scheduleRepo = new SqliteScheduledTaskRepository(_dbPath);
        _tagService = new TagService(_tagRepo, _notifier);
        _boardService = new TaskBoardService(_taskRepo, _config, _notifier, _tagService, scheduledTaskRepository: _scheduleRepo);
        _scheduleService = new ScheduledTaskService(
            _scheduleRepo,
            _taskRepo,
            _boardService,
            _config,
            _notifier,
            _tagService,
            _utcTz,
            _stubRunner);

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
            // 忽略临时文件句柄延迟释放。
        }
    }

    // 行为: AgentBoard/前置检查健康时静默跳过建单并递增健康跳过计数
    [Theory]
    [InlineData("{\"hasIssues\":false,\"summary\":\"全部文档健康\",\"tasks\":[]}", "全部文档健康")]
    [InlineData("{\"hasIssues\":true,\"summary\":\"问题列表为空\",\"tasks\":[]}", "问题列表为空")]
    public async Task Precheck_HealthyResult_SkipsTaskCreationAndClearsOverlapWarning(string stdout, string expectedSummary)
    {
        DateTimeOffset t0 = DateTimeOffset.Parse("2026-12-05T08:00:00Z");
        ScheduledTaskItem schedule = CreatePrecheckSchedule(t0, "check-health");
        SeedOverlapWarning(schedule);
        _stubRunner.Enqueue(new ScheduledPrecheckExecutionResult { ExitCode = 0, StandardOutput = stdout });

        IReadOnlyList<ScheduleTriggerResult> results = await _scheduleService.ProcessDueSchedulesAsync(t0.AddMinutes(60));

        ScheduleTriggerResult result = Assert.Single(results);
        Assert.False(result.Created);
        Assert.False(result.BlockedByUnfinishedTask);
        Assert.Equal(Enum_PrecheckOutcome.Healthy, result.PrecheckOutcome);
        Assert.Equal(Enum_PrecheckOutcome.Healthy, result.Schedule.LastPrecheckOutcome);
        Assert.Equal(1, result.Schedule.HealthySkipCount);
        Assert.Equal(expectedSummary, result.Schedule.LastPrecheckSummary);
        Assert.False(result.Schedule.HasOverlapWarning);
        Assert.Equal(t0.AddMinutes(120), result.Schedule.NextRunAtUtc);
        Assert.Empty(_boardService.ListTasks());
    }

    // 行为: AgentBoard/前置检查发现多类问题时跳过前置日志并按类型分模型自动建单且缺省字段回退默认配置
    [Fact]
    public async Task Precheck_MultipleIssues_ParsesPrefixedOutputAndCreatesTypedTasksWithFallbackDefaults()
    {
        TagItem inspectTag = _tagService.CreateTag(new CreateTagRequest { Name = "体检" });
        DateTimeOffset t0 = DateTimeOffset.Parse("2026-12-05T08:00:00Z");
        ScheduledTaskItem schedule = CreatePrecheckSchedule(t0, "pwsh check.ps1", [inspectTag.Id], defaultModel: "pro", defaultPreset: "default");

        string stdout = """
            [INFO] scanning {workspace} files...
            [WARN] found 2 categories
            {
              "hasIssues": true,
              "summary": "发现 2 类问题",
              "tasks": [
                {
                  "issueKey": "docs-links",
                  "title": "[定期体检/文档断链] 修复失效路径",
                  "description": "修复 3 处断链",
                  "model": "flash_lite",
                  "executionMode": "AutoImplement",
                  "priority": 45,
                  "verifyPreset": "docs-only",
                  "autoMerge": true,
                  "tagIds": []
                },
                {
                  "issueKey": "api-drift"
                }
              ]
            }
            """;
        _stubRunner.Enqueue(new ScheduledPrecheckExecutionResult { ExitCode = 2, StandardOutput = stdout });

        ScheduleTriggerResult result = (await _scheduleService.ProcessDueSchedulesAsync(t0.AddMinutes(60)))[0];

        Assert.True(result.Created);
        Assert.Equal(2, result.CreatedTasks.Count);
        Assert.Equal(Enum_PrecheckOutcome.Triggered, result.Schedule.LastPrecheckOutcome);
        Assert.Equal("发现 2 类问题", result.Schedule.LastPrecheckSummary);
        Assert.Equal(1, result.Schedule.TriggerCount);

        TaskItem first = result.CreatedTasks[0];
        Assert.Equal("docs-links", first.ScheduledIssueKey);
        Assert.Equal("flash_lite", first.Model);
        Assert.Equal(45, first.Priority);
        Assert.Equal("docs-only", first.VerifyPreset);
        Assert.Equal([inspectTag.Id], first.TagIds);

        TaskItem second = result.CreatedTasks[1];
        Assert.Equal("api-drift", second.ScheduledIssueKey);
        Assert.Equal("[默认体检#1] 2026-12-05", second.Title);
        Assert.Equal("默认说明", second.Description);
        Assert.Equal("pro", second.Model);
        Assert.Equal(Enum_ExecutionMode.AutoImplement, second.ExecutionMode);
        Assert.Equal("default", second.VerifyPreset);
        Assert.Equal([inspectTag.Id], second.TagIds);
    }

    // 行为: AgentBoard/同类型未终结工单防重拦截时不阻塞其他问题类型建单并在全部拦截时保持警告
    [Fact]
    public async Task Precheck_DeduplicatesPerIssueKeyWithoutBlockingOtherTypes()
    {
        DateTimeOffset t0 = DateTimeOffset.Parse("2026-12-05T08:00:00Z");
        ScheduledTaskItem schedule = CreatePrecheckSchedule(t0, "check.ps1");
        string twoIssuesJson = """{"hasIssues":true,"summary":"2类","tasks":[{"issueKey":"type-a","title":"A","model":"flash_lite"},{"issueKey":"type-b","title":"B","model":"flash"}]}""";
        string onlyAJson = """{"hasIssues":true,"summary":"仅A","tasks":[{"issueKey":"type-a","title":"A"}]}""";

        EnqueueJson(twoIssuesJson);
        ScheduleTriggerResult run1 = await _scheduleService.TriggerNowAsync(schedule.Id, t0.AddMinutes(10));
        TaskItem taskA = run1.CreatedTasks[0];
        CompleteTask(run1.CreatedTasks[1].Id);

        EnqueueJson(twoIssuesJson);
        ScheduleTriggerResult run2 = await _scheduleService.TriggerNowAsync(schedule.Id, t0.AddMinutes(20));
        Assert.True(run2.Created);
        Assert.False(run2.BlockedByUnfinishedTask);
        Assert.Equal("type-b", Assert.Single(run2.CreatedTasks).ScheduledIssueKey);
        Assert.Equal([taskA.Id], run2.BlockedTaskIds);
        Assert.Equal(["type-a"], run2.SkippedIssueKeys);
        Assert.True(run2.Schedule.HasOverlapWarning);
        Assert.Equal(2, run2.Schedule.TriggerCount);
        Assert.Contains(_taskRepo.GetTaskEvents(taskA.Id, 20), ev => ev.Kind == Enum_EventKind.ScheduleOverlapWarning);

        CompleteTask(run2.CreatedTasks[0].Id);
        EnqueueJson(onlyAJson);
        ScheduleTriggerResult run3 = await _scheduleService.TriggerNowAsync(schedule.Id, t0.AddMinutes(30));
        Assert.False(run3.Created);
        Assert.True(run3.BlockedByUnfinishedTask);
        Assert.Equal(2, run3.Schedule.TriggerCount);
        Assert.True(run3.Schedule.HasOverlapWarning);

        CompleteTask(taskA.Id);
        EnqueueJson(onlyAJson);
        ScheduleTriggerResult run4 = await _scheduleService.TriggerNowAsync(schedule.Id, t0.AddMinutes(40));
        Assert.True(run4.Created);
        Assert.False(run4.Schedule.HasOverlapWarning);
        Assert.Equal(3, run4.Schedule.TriggerCount);
    }

    // 行为: AgentBoard/前置检查命令失败或格式非法或超时时记录失败摘要并推进下次运行时间且不建单
    [Theory]
    [InlineData(1, "plain error output", "boom", false, false)]
    [InlineData(0, "not a json object", "", false, false)]
    [InlineData(0, "{\"hasIssues\":\"yes\"}", "", false, false)]
    [InlineData(-1, "", "timed out", true, false)]
    [InlineData(-1, "", "", false, true)]
    public async Task Precheck_FailureOrTimeout_RecordsFailedOutcomeAndAdvancesNextRun(
        int exitCode,
        string stdout,
        string stderr,
        bool timedOut,
        bool startFailed)
    {
        DateTimeOffset t0 = DateTimeOffset.Parse("2026-12-05T08:00:00Z");
        ScheduledTaskItem schedule = CreatePrecheckSchedule(t0, "check.ps1");
        _stubRunner.Enqueue(new ScheduledPrecheckExecutionResult
        {
            ExitCode = exitCode,
            StandardOutput = stdout,
            StandardError = stderr,
            TimedOut = timedOut,
            StartFailed = startFailed,
            ErrorMessage = startFailed ? "启动失败" : null
        });

        DateTimeOffset tickTime = t0.AddMinutes(60);
        ScheduleTriggerResult result = Assert.Single(await _scheduleService.ProcessDueSchedulesAsync(tickTime));

        Assert.False(result.Created);
        Assert.False(result.BlockedByUnfinishedTask);
        Assert.Equal(Enum_PrecheckOutcome.Failed, result.PrecheckOutcome);
        Assert.Equal(Enum_PrecheckOutcome.Failed, result.Schedule.LastPrecheckOutcome);
        Assert.False(string.IsNullOrWhiteSpace(result.Schedule.LastPrecheckSummary));
        Assert.Equal(0, result.Schedule.HealthySkipCount);
        Assert.Equal(0, result.Schedule.TriggerCount);
        Assert.Equal(tickTime.AddMinutes(60), result.Schedule.NextRunAtUtc);
        Assert.Empty(_boardService.ListTasks());
    }

    // 行为: AgentBoard/真实子进程前置检查支持中文UTF8输出与超时强杀进程树
    [Fact]
    public async Task ProcessScheduledPrecheckRunner_SupportsUtf8OutputAndKillsTimedOutProcessTree()
    {
        ProcessScheduledPrecheckRunner runner = new();

        // 验证 Windows PowerShell 参数包装统一注入无 BOM UTF-8 输出编码，不依赖宿主控制台默认代码页（如 GBK 936）
        string[] pwshArgs = ProcessRunner.BuildWindowsShellArguments("pwsh.exe", "Write-Output '健康检查通过'");
        Assert.Equal("-NoProfile", pwshArgs[0]);
        Assert.Equal("-Command", pwshArgs[1]);
        Assert.Contains("[Console]::OutputEncoding", pwshArgs[2]);
        Assert.Contains("$OutputEncoding", pwshArgs[2]);
        Assert.EndsWith("\nWrite-Output '健康检查通过'", pwshArgs[2]);

        string[] cmdArgs = ProcessRunner.BuildWindowsShellArguments("cmd.exe", "echo ok");
        Assert.Equal(["/c", "echo ok"], cmdArgs);

        string okScript = OperatingSystem.IsWindows()
            ? "Write-Output \"[CP] $([Console]::OutputEncoding.CodePage)/$($OutputEncoding.CodePage)\"; Write-Output '{\"hasIssues\":false,\"summary\":\"健康检查通过\",\"tasks\":[]}'"
            : "echo '[LOG] start'; echo '{\"hasIssues\":false,\"summary\":\"健康检查通过\",\"tasks\":[]}'";
        ScheduledPrecheckExecutionResult okRes = await runner.RunAsync(okScript, _tempDir, TimeSpan.FromSeconds(30), CancellationToken.None);

        Assert.Equal(0, okRes.ExitCode);
        Assert.False(okRes.TimedOut);
        Assert.False(okRes.StandardOutput.StartsWith('\uFEFF'));
        if (OperatingSystem.IsWindows())
        {
            Assert.Contains("[CP] 65001/65001", okRes.StandardOutput);
        }
        Assert.True(ScheduledPrecheckReportParser.TryParse(okRes.StandardOutput, out ScheduledPrecheckReport? report, out _));
        Assert.False(report!.HasIssues);
        Assert.Equal("健康检查通过", report.Summary);

        string slowScript = OperatingSystem.IsWindows() ? "Start-Sleep -Seconds 30" : "sleep 30";
        ScheduledPrecheckExecutionResult timeoutRes = await runner.RunAsync(slowScript, _tempDir, TimeSpan.FromSeconds(1), CancellationToken.None);
        Assert.True(timeoutRes.TimedOut);
        Assert.Equal(-1, timeoutRes.ExitCode);

        ScheduledPrecheckExecutionResult missingDirRes = await runner.RunAsync("echo ok", Path.Combine(_tempDir, "non-existent"), TimeSpan.FromSeconds(5), CancellationToken.None);
        Assert.True(missingDirRes.StartFailed);
    }

    // 行为: AgentBoard/锁外异步执行前置检查不阻塞定时任务读写并防止同任务重入
    [Fact]
    public async Task Precheck_ExecutesOutsideSyncLockAndPreventsReentrantExecution()
    {
        DateTimeOffset t0 = DateTimeOffset.Parse("2026-12-05T08:00:00Z");
        ScheduledTaskItem slowSchedule = CreatePrecheckSchedule(t0, "slow-check");
        TaskCompletionSource<ScheduledPrecheckExecutionResult> gate = new(TaskCreationOptions.RunContinuationsAsynchronously);
        _stubRunner.EnqueueWaiter(gate.Task);

        Task<ScheduleTriggerResult> runningTrigger = _scheduleService.TriggerNowAsync(slowSchedule.Id, t0.AddMinutes(10));
        await _stubRunner.WaitUntilEnteredAsync(TestAsyncWaitHelper.DefaultTimeout);

        // 锁外异步执行期间，查询、更新和认领均不被阻塞，且不会重复认领正在跑的定时任务
        IReadOnlyList<ScheduledTaskItem> all = _scheduleService.GetAllSchedules();
        Assert.Single(all);
        ScheduledTaskItem updated = _scheduleService.UpdateSchedule(slowSchedule.Id, new UpdateScheduledTaskRequest { Priority = 88 });
        Assert.Equal(88, updated.Priority);
        Assert.Empty(_scheduleService.ClaimDueScheduleIdsForTick(t0.AddMinutes(65)));
        await Assert.ThrowsAsync<InvalidOperationException>(() => _scheduleService.TriggerNowAsync(slowSchedule.Id));

        gate.SetResult(new ScheduledPrecheckExecutionResult
        {
            ExitCode = 0,
            StandardOutput = """{"hasIssues":false,"summary":"恢复","tasks":[]}"""
        });
        ScheduleTriggerResult finished = await runningTrigger;
        Assert.Equal(Enum_PrecheckOutcome.Healthy, finished.PrecheckOutcome);
        Assert.Equal(88, finished.Schedule.Priority);
    }

    // 行为: AgentBoard/未配置前置检查时完全沿用旧版直接建单与上单未完成拦截行为
    [Fact]
    public async Task LegacySchedule_WithoutPrecheckCommand_PreservesExactLegacyBehavior()
    {
        DateTimeOffset t0 = DateTimeOffset.Parse("2026-12-05T08:00:00Z");
        ScheduledTaskItem legacy = _scheduleService.CreateSchedule(new CreateScheduledTaskRequest
        {
            Name = "旧模式定时任务",
            IntervalMinutes = 60,
            TaskTitleTemplate = "[旧#{run}]",
            PublishImmediately = true
        }, t0);

        Assert.Null(legacy.PrecheckCommand);
        Assert.Equal(0, legacy.PrecheckTimeoutSeconds);

        ScheduleTriggerResult first = Assert.Single(await _scheduleService.ProcessDueSchedulesAsync(t0.AddMinutes(60)));
        Assert.True(first.Created);
        Assert.Equal(Enum_PrecheckOutcome.None, first.Schedule.LastPrecheckOutcome);
        Assert.Equal(0, first.Schedule.HealthySkipCount);

        ScheduleTriggerResult second = Assert.Single(await _scheduleService.ProcessDueSchedulesAsync(t0.AddMinutes(120)));
        Assert.False(second.Created);
        Assert.True(second.BlockedByUnfinishedTask);
        Assert.True(second.Schedule.HasOverlapWarning);
    }

    private const string LEGACY_SCHEMA_SQL = """
        CREATE TABLE Tasks (
            Id INTEGER PRIMARY KEY AUTOINCREMENT,
            ParentTaskId INTEGER NULL,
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
        CREATE TABLE ScheduledTasks (
            Id INTEGER PRIMARY KEY AUTOINCREMENT,
            Name TEXT NOT NULL,
            Enabled INTEGER NOT NULL DEFAULT 1,
            ScheduleKind INTEGER NOT NULL DEFAULT 0,
            IntervalMinutes INTEGER NOT NULL DEFAULT 60,
            CronExpression TEXT NULL,
            TaskTitleTemplate TEXT NOT NULL,
            TaskDescription TEXT NOT NULL DEFAULT '',
            Priority INTEGER NOT NULL DEFAULT 50,
            ExecutionMode INTEGER NOT NULL DEFAULT 0,
            AutoMerge INTEGER NOT NULL DEFAULT 1,
            AdapterName TEXT NOT NULL,
            Model TEXT NOT NULL,
            VerifyPreset TEXT NOT NULL,
            TagIdsJson TEXT NOT NULL DEFAULT '[]',
            PublishImmediately INTEGER NOT NULL DEFAULT 1,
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
        INSERT INTO ScheduledTasks (Name, TaskTitleTemplate, AdapterName, Model, VerifyPreset, CreatedAtUtc, UpdatedAtUtc)
        VALUES ('老定时任务', '[老任务]', 'antigravity', 'pro', 'default', '2026-12-01T00:00:00Z', '2026-12-01T00:00:00Z');
        """;

    // 行为: AgentBoard/老版本SQLite库初始化时平滑补充新列并保留已有数据
    [Fact]
    public void SqliteRepository_MigratesLegacySchemaSmoothly()
    {
        string legacyDb = Path.Combine(_tempDir, "legacy.db");
        string connStr = new SqliteConnectionStringBuilder { DataSource = legacyDb, Mode = SqliteOpenMode.ReadWriteCreate }.ToString();
        using (SqliteConnection conn = new(connStr))
        {
            conn.Open();
            using SqliteCommand cmd = conn.CreateCommand();
            cmd.CommandText = LEGACY_SCHEMA_SQL;
            cmd.ExecuteNonQuery();
        }

        SqliteTaskRepository migratedTaskRepo = new(legacyDb);
        migratedTaskRepo.Initialize();
        SqliteScheduledTaskRepository migratedSchRepo = new(legacyDb);

        ScheduledTaskItem loaded = Assert.Single(migratedSchRepo.GetAllSchedules());
        Assert.Equal("老定时任务", loaded.Name);
        Assert.Null(loaded.PrecheckCommand);
        Assert.Equal(0, loaded.PrecheckTimeoutSeconds);
        Assert.Equal(Enum_PrecheckOutcome.None, loaded.LastPrecheckOutcome);
        Assert.Equal(0, loaded.HealthySkipCount);

        TaskItem inserted = new()
        {
            Title = "带 issueKey 的新单",
            ScheduledTaskId = loaded.Id,
            ScheduledIssueKey = "docs-links",
            CreatedAtUtc = DateTimeOffset.UtcNow,
            UpdatedAtUtc = DateTimeOffset.UtcNow
        };
        long newId = migratedTaskRepo.InsertTask(inserted);
        Assert.Equal("docs-links", migratedTaskRepo.GetTask(newId)!.ScheduledIssueKey);
    }

    // 行为: AgentBoard/通过MCP工具创建更新清除与试跑带PrecheckCommand的定时任务
    [Fact]
    public async Task McpManageSchedules_SupportsPrecheckLifecycleAndClearCommand()
    {
        JsonDocument created = await CallMcpToolAsync("board_manage_schedules", new
        {
            action = "create",
            name = "MCP前置体检",
            taskTitleTemplate = "[MCP体检#{run}]",
            precheckCommand = "pwsh -File check.ps1",
            precheckTimeoutSeconds = 90
        });
        long scheduleId = created.RootElement.GetProperty("id").GetInt64();
        Assert.Equal("pwsh -File check.ps1", created.RootElement.GetProperty("precheckCommand").GetString());
        Assert.Equal(90, created.RootElement.GetProperty("precheckTimeoutSeconds").GetInt32());

        _stubRunner.Enqueue(new ScheduledPrecheckExecutionResult
        {
            ExitCode = 0,
            StandardOutput = """{"hasIssues":false,"summary":"MCP试跑健康","tasks":[]}"""
        });
        JsonDocument triggered = await CallMcpToolAsync("board_manage_schedules", new
        {
            action = "trigger_now",
            scheduleId
        });
        Assert.False(triggered.RootElement.GetProperty("created").GetBoolean());
        Assert.Equal("Healthy", triggered.RootElement.GetProperty("precheckOutcome").GetString());

        JsonDocument cleared = await CallMcpToolAsync("board_manage_schedules", new
        {
            action = "update",
            scheduleId,
            clearPrecheckCommand = true
        });
        Assert.Equal(JsonValueKind.Null, cleared.RootElement.GetProperty("precheckCommand").ValueKind);

        JsonDocument listed = await CallMcpToolAsync("board_manage_schedules", new { action = "list" });
        JsonElement item = listed.RootElement.GetProperty("schedules")[0];
        Assert.Equal("Healthy", item.GetProperty("lastPrecheckOutcome").GetString());
        Assert.Equal(1, item.GetProperty("healthySkipCount").GetInt32());
        Assert.Equal("MCP试跑健康", item.GetProperty("lastPrecheckSummary").GetString());

        Assert.Throws<ArgumentException>(() => _scheduleService.CreateSchedule(new CreateScheduledTaskRequest
        {
            Name = "非法负超时",
            TaskTitleTemplate = "[测试]",
            PrecheckTimeoutSeconds = -1
        }));

        ScheduledTaskItem unlimited = _scheduleService.CreateSchedule(new CreateScheduledTaskRequest
        {
            Name = "不限时前置检查",
            TaskTitleTemplate = "[不限时]",
            PrecheckTimeoutSeconds = 0
        });
        Assert.Equal(0, unlimited.PrecheckTimeoutSeconds);

        ScheduledTaskItem longCustom = _scheduleService.CreateSchedule(new CreateScheduledTaskRequest
        {
            Name = "超长自定义超时",
            TaskTitleTemplate = "[长超时]",
            PrecheckTimeoutSeconds = 7200
        });
        Assert.Equal(7200, longCustom.PrecheckTimeoutSeconds);
    }

    // 行为: AgentBoard/后台巡检服务异步触发慢前置检查时不阻塞同批其他定时任务
    [Fact]
    public async Task BackgroundService_DispatchesSlowPrecheckWithoutBlockingFastSchedules()
    {
        DateTimeOffset past = DateTimeOffset.UtcNow.AddMinutes(-90);
        ScheduledTaskItem slow = CreatePrecheckSchedule(past, "slow-task");
        ScheduledTaskItem fast = _scheduleService.CreateSchedule(new CreateScheduledTaskRequest
        {
            Name = "快速任务",
            IntervalMinutes = 60,
            TaskTitleTemplate = "[快任务#{run}]",
            PublishImmediately = true
        }, past);

        TaskCompletionSource<ScheduledPrecheckExecutionResult> gate = new(TaskCreationOptions.RunContinuationsAsynchronously);
        _stubRunner.EnqueueWaiter(gate.Task);

        using ScheduledTaskBackgroundService bg = new(_scheduleService, NullLogger<ScheduledTaskBackgroundService>.Instance);
        using CancellationTokenSource cts = new();
        await bg.StartAsync(cts.Token);

        await TestAsyncWaitHelper.WaitUntilAsync(
            () => _boardService.ListTasks().Any(t => t.ScheduledTaskId == fast.Id) && _stubRunner.EnteredCount == 1,
            failureMessage: "等待快速定时任务落库与慢任务进入前置检查超时");
        TaskItem createdFast = Assert.Single(_boardService.ListTasks());
        Assert.Equal(fast.Id, createdFast.ScheduledTaskId);

        gate.SetResult(new ScheduledPrecheckExecutionResult
        {
            ExitCode = 0,
            StandardOutput = """{"hasIssues":false,"summary":"慢任务完成","tasks":[]}"""
        });
        await TestAsyncWaitHelper.WaitUntilAsync(
            () => _scheduleService.GetSchedule(slow.Id)!.HealthySkipCount == 1,
            failureMessage: "等待慢定时任务记录 HealthySkipCount == 1 超时");

        cts.Cancel();
        await bg.StopAsync(CancellationToken.None);
    }

    private ScheduledTaskItem CreatePrecheckSchedule(
        DateTimeOffset createdAt,
        string command,
        List<long>? tagIds = null,
        string defaultModel = "pro",
        string defaultPreset = "default")
    {
        return _scheduleService.CreateSchedule(new CreateScheduledTaskRequest
        {
            Name = "自动化体检",
            IntervalMinutes = 60,
            TaskTitleTemplate = "[默认体检#{run}] {date}",
            TaskDescription = "默认说明",
            Model = defaultModel,
            VerifyPreset = defaultPreset,
            TagIds = tagIds ?? [],
            PrecheckCommand = command,
            PrecheckTimeoutSeconds = 60,
            PublishImmediately = true
        }, createdAt);
    }

    private void EnqueueJson(string stdout, int exitCode = 0) =>
        _stubRunner.Enqueue(new ScheduledPrecheckExecutionResult { ExitCode = exitCode, StandardOutput = stdout });

    private void CompleteTask(long taskId)
    {
        _boardService.MarkBlockedOrFailed(taskId, "准备完成", isBlockedReport: false);
        _boardService.MarkCompletedManually(taskId, $"hash-{taskId}", "已完成");
    }

    private void SeedOverlapWarning(ScheduledTaskItem schedule)
    {
        schedule.HasOverlapWarning = true;
        schedule.OverlapWarningMessage = "旧重叠警告";
        schedule.SkippedCount = 2;
        _scheduleRepo.UpdateSchedule(schedule);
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

    private static Task WaitUntilAsync(Func<bool> predicate, TimeSpan timeout)
        => TestAsyncWaitHelper.WaitUntilAsync(
            predicate,
            timeout: timeout < TestAsyncWaitHelper.DefaultTimeout ? TestAsyncWaitHelper.DefaultTimeout : timeout,
            failureMessage: "等待后台任务状态超时");

    private sealed class StubPrecheckRunner : IScheduledPrecheckRunner
    {
        private readonly ConcurrentQueue<Func<Task<ScheduledPrecheckExecutionResult>>> _queue = new();
        private readonly SemaphoreSlim _enteredSignal = new(0);
        private int _enteredCount;

        public int EnteredCount => Volatile.Read(ref _enteredCount);

        public void Enqueue(ScheduledPrecheckExecutionResult result) =>
            _queue.Enqueue(() => Task.FromResult(result));

        public void EnqueueWaiter(Task<ScheduledPrecheckExecutionResult> waiter) =>
            _queue.Enqueue(() => waiter);

        public async Task WaitUntilEnteredAsync(TimeSpan timeout)
        {
            bool acquired = await _enteredSignal.WaitAsync(timeout);
            Assert.True(acquired, "等待前置检查开始执行超时。");
        }

        public Task<ScheduledPrecheckExecutionResult> RunAsync(
            string command,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            Interlocked.Increment(ref _enteredCount);
            _enteredSignal.Release();
            if (_queue.TryDequeue(out Func<Task<ScheduledPrecheckExecutionResult>>? factory))
            {
                return factory();
            }
            throw new InvalidOperationException("StubPrecheckRunner 队列为空。");
        }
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
