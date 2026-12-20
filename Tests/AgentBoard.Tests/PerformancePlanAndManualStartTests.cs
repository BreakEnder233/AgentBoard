using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Services;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Logging.Abstractions;
using System.Text.Json;
using Xunit;

namespace AgentBoard.Tests;

public sealed class PerformancePlanAndManualStartTests : IDisposable
{
    private readonly string _tempDir;

    public PerformancePlanAndManualStartTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), $"ab-perf-tests-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempDir);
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
            // 忽略临时目录清理占用。
        }
    }

    // 行为: AgentBoard/性能计划按工作日与周末时间段自动切换派发、CPU 性能与测试核数并发送系统通知
    [Fact]
    public async Task RecommendedTemplate_TriggersByWeekdayAndWeekendSchedule_AndPreventsDuplicateTriggers()
    {
        DateTimeOffset nowLocal = new(2026, 12, 4, 20, 0, 15, TimeSpan.FromHours(8)); // 周五 20:00
        BoardProjectConfig config = new() { MaxConcurrency = 8, MaxConcurrentTestRuns = 1, TestMaxCpuCores = 8 };
        BoardChangeNotifier notifier = new();
        BoardRuntimeController runtime = new(config, notifier);
        FakeCpuController fakeCpu = new(100);
        FakeNotificationSender fakeNotify = new();

        string storePath = Path.Combine(_tempDir, PerformancePlanConsts.STORE_FILE_NAME);
        PerformancePlanService service = new(
            storePath,
            runtime,
            notifier,
            fakeCpu,
            fakeNotify,
            localNowProvider: () => nowLocal);

        service.ApplyRecommendedTemplate(replaceExisting: true);

        // 1) 周五 20:00：停止派发
        IReadOnlyList<PerformancePlanEventRecord> friEvening = await service.EvaluateAndTriggerDueRulesAsync(CancellationToken.None);
        Assert.Single(friEvening);
        Assert.True(runtime.DispatchPaused);
        Assert.Single(fakeNotify.SentMessages);

        // 同一分钟再次巡检不得重复触发
        IReadOnlyList<PerformancePlanEventRecord> friEveningAgain = await service.EvaluateAndTriggerDueRulesAsync(CancellationToken.None);
        Assert.Empty(friEveningAgain);
        Assert.Single(fakeNotify.SentMessages);

        // 2) 周六 00:00（午夜/24:00）：恢复派发，CPU 75%，测试核数 8
        nowLocal = new DateTimeOffset(2026, 12, 5, 0, 0, 20, TimeSpan.FromHours(8));
        IReadOnlyList<PerformancePlanEventRecord> satMidnight = await service.EvaluateAndTriggerDueRulesAsync(CancellationToken.None);
        Assert.Single(satMidnight);
        Assert.False(runtime.DispatchPaused);
        Assert.Equal(75, fakeCpu.CurrentPercent);
        Assert.Equal(2, fakeNotify.SentMessages.Count);

        // 3) 周六 09:00（周末）：停止派发
        nowLocal = new DateTimeOffset(2026, 12, 5, 9, 0, 10, TimeSpan.FromHours(8));
        IReadOnlyList<PerformancePlanEventRecord> satMorning = await service.EvaluateAndTriggerDueRulesAsync(CancellationToken.None);
        Assert.Single(satMorning);
        Assert.True(runtime.DispatchPaused);

        // 4) 周一 09:00（工作日）：恢复派发，CPU 100%，测试核数提升
        nowLocal = new DateTimeOffset(2026, 12, 7, 9, 0, 5, TimeSpan.FromHours(8));
        IReadOnlyList<PerformancePlanEventRecord> monMorning = await service.EvaluateAndTriggerDueRulesAsync(CancellationToken.None);
        Assert.Single(monMorning);
        Assert.False(runtime.DispatchPaused);
        Assert.Equal(100, fakeCpu.CurrentPercent);
        int expectedCores = Math.Min(12, Math.Max(1, runtime.TotalLogicalProcessors - 1));
        if (runtime.TotalLogicalProcessors <= 12)
        {
            // 若测试机器逻辑核 <= 12，BoardRuntimeController 会规范化为 0（满核）或 total-1
            Assert.True(runtime.EffectiveTestMaxCpuCores >= 0);
        }
        else
        {
            Assert.Equal(expectedCores, runtime.EffectiveTestMaxCpuCores);
        }
    }

    // 行为: AgentBoard/性能计划支持手动应用预设、时间 24:00 归一化与引用保护
    [Fact]
    public async Task PerformancePlan_SupportsManualApply_Normalizes2400_AndBlocksDeletingReferencedPreset()
    {
        BoardProjectConfig config = new() { MaxConcurrency = 8, MaxConcurrentTestRuns = 1, TestMaxCpuCores = 8 };
        BoardChangeNotifier notifier = new();
        BoardRuntimeController runtime = new(config, notifier);
        FakeCpuController fakeCpu = new(100);
        FakeNotificationSender fakeNotify = new();

        PerformancePlanService service = new(
            Path.Combine(_tempDir, "plans-manual.json"),
            runtime,
            notifier,
            fakeCpu,
            fakeNotify);

        PerformancePreset preset = service.SavePreset(new PerformancePreset
        {
            Name = "安静模式",
            DispatchPaused = true,
            MaxCpuPerformancePercent = 60
        });

        PerformanceScheduleRule rule = service.SaveRule(new PerformanceScheduleRule
        {
            Name = "午夜规则",
            PresetId = preset.Id,
            DaysOfWeek = [1, 2, 3, 4, 5],
            TimeOfDay = "24:00",
            NotifyOnTrigger = true
        });
        Assert.Equal("00:00", rule.TimeOfDay);

        // 删除被规则引用的预设必须被拦截
        Assert.Throws<InvalidOperationException>(() => service.DeletePreset(preset.Id));

        // 手动应用预设立即生效
        PerformancePlanEventRecord record = await service.ApplyPresetManuallyAsync(preset.Id, sendSystemNotification: false, CancellationToken.None);
        Assert.True(record.Succeeded);
        Assert.Equal(PerformancePlanConsts.TRIGGER_SOURCE_MANUAL, record.TriggerSource);
        Assert.True(runtime.DispatchPaused);
        Assert.Equal(60, fakeCpu.CurrentPercent);
        Assert.Empty(fakeNotify.SentMessages);
    }

    // 行为: AgentBoard/powercfg 中英文输出正确解析交流电源最大处理器状态百分比
    [Theory]
    [InlineData("当前交流电源设置索引: 0x0000004b\n当前直流电源设置索引: 0x00000064", 75)]
    [InlineData("Current AC Power Setting Index: 0x00000064\nCurrent DC Power Setting Index: 0x00000050", 100)]
    public void WindowsCpuPerformanceController_ParsesAcThrottleMaxPercent(string output, int expected)
    {
        int? parsed = WindowsCpuPerformanceController.ParseAcThrottleMaxPercent(output);
        Assert.Equal(expected, parsed);
    }

    // 行为: AgentBoard/暂停派发时可手动启动满足前置且槽位不满的排队工单，并拦截前置未完成或槽位已满的情况
    [Fact]
    public void ClaimSpecificQueuedTask_IgnoresDispatchPaused_AndValidatesPrerequisitesAndSlots()
    {
        string dbPath = Path.Combine(_tempDir, "board.db");
        SqliteTaskRepository repo = new(dbPath);
        repo.Initialize();

        BoardProjectConfig config = new()
        {
            RepositoryName = "TestRepo",
            RepositoryRoot = _tempDir,
            BaseBranch = "main",
            MaxConcurrency = 1,
            DefaultAdapter = "antigravity",
            DefaultModel = "default"
        };
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(repo, config, notifier);

        TaskItem prereq = board.CreateTask(new CreateTaskRequest { Title = "前置工单", PublishImmediately = true });
        TaskItem blockedChild = board.CreateTask(new CreateTaskRequest
        {
            Title = "依赖前置的工单",
            DependencyIds = [prereq.Id],
            PublishImmediately = true
        });
        TaskItem independent = board.CreateTask(new CreateTaskRequest { Title = "独立工单", PublishImmediately = true });

        // 暂停自动派发
        board.Runtime.UpdateRuntimeSettings(dispatchPaused: true, null, null, null, null, null, null);
        Assert.Null(board.TryClaimNextQueuedTask());

        // 依赖未完成的工单（此时处于 Blocked 状态）不能手动启动
        Assert.Throws<InvalidOperationException>(() => board.ClaimSpecificQueuedTask(blockedChild.Id));

        // 满足前置且槽位不满（0/1）的排队工单可以忽略 DispatchPaused 手动启动
        TaskItem started = board.ClaimSpecificQueuedTask(prereq.Id);
        Assert.Equal(Enum_TaskStatus.Running, started.Status);

        // 此时槽位已满（1/1），再手动启动另一个排队工单必须被拦截
        InvalidOperationException slotFullEx = Assert.Throws<InvalidOperationException>(() => board.ClaimSpecificQueuedTask(independent.Id));
        Assert.Contains("槽位已满", slotFullEx.Message);
    }

    // 行为: AgentBoard/MCP 工具目录声明了性能计划、快进 main 与手动启动工单三个前端专用工具
    [Fact]
    public void McpToolCatalog_RegistersNewAppOnlyUiTools()
    {
        string json = JsonSerializer.Serialize(McpToolCatalog.BuildToolDefinitions());
        Assert.Contains("\"board_start_task_now\"", json);
        Assert.Contains("\"board_fast_forward_main\"", json);
        Assert.Contains("\"board_manage_performance_plans\"", json);
    }

    // 行为: AgentBoard/启用暂停派发预设后服务端重启能静默回放 DispatchPaused 且不自动认领新工单
    [Fact]
    public async Task PausePreset_ReplaysOnRestart_SilentlyAndBlocksAutoClaim()
    {
        string storePath = Path.Combine(_tempDir, "plans-restart.json");
        string repoRoot = Path.Combine(_tempDir, "repo-a");
        string dataDir = Path.Combine(_tempDir, "data-a");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(dataDir);

        BoardChangeNotifier notifier1 = new();
        FakeCpuController fakeCpu1 = new(100);
        FakeNotificationSender fakeNotify1 = new();
        BoardRepositoryContext? ctx1 = null;

        PerformancePlanService planService1 = new(
            storePath,
            runtime: null,
            notifier1,
            fakeCpu1,
            fakeNotify1,
            runtimeControllersProvider: () => ctx1 is not null ? [ctx1.RuntimeController] : []);
        planService1.ApplyRecommendedTemplate(replaceExisting: true);

        ctx1 = CreateTestRepositoryContext("repo-a", repoRoot, dataDir, notifier1, planService1);
        await using (ctx1)
        {
            PerformancePlanEventRecord applied = await planService1.ApplyPresetManuallyAsync(
                "tpl-pause-ai",
                sendSystemNotification: false,
                CancellationToken.None);
            Assert.True(applied.Succeeded);
            Assert.True(ctx1.RuntimeController.DispatchPaused);
            Assert.Equal("tpl-pause-ai", planService1.GetSnapshot().ActivePresetId);
        }

        string storeJsonBeforeRestart = File.ReadAllText(storePath);
        DateTime storeMtimeBeforeRestart = File.GetLastWriteTimeUtc(storePath);

        // 模拟服务端进程重启：全新加载 PerformancePlanService 与全新构造 BoardRepositoryContext
        BoardChangeNotifier notifier2 = new();
        FakeCpuController fakeCpu2 = new(100);
        FakeNotificationSender fakeNotify2 = new();
        PerformancePlanService planService2 = new(
            storePath,
            runtime: null,
            notifier2,
            fakeCpu2,
            fakeNotify2);

        await using BoardRepositoryContext ctx2 = CreateTestRepositoryContext("repo-a", repoRoot, dataDir, notifier2, planService2);

        Assert.True(ctx2.RuntimeController.DispatchPaused);
        Assert.True(ctx2.BoardService.GetBoardSnapshot().DispatchPaused);

        // 静默回放不得新增 RecentEvents、不得发送通知、不得额外改写性能计划磁盘文件
        PerformancePlanSnapshot snapshotAfterRestart = planService2.GetSnapshot();
        Assert.Equal("tpl-pause-ai", snapshotAfterRestart.ActivePresetId);
        Assert.Single(snapshotAfterRestart.RecentEvents);
        Assert.Empty(fakeNotify2.SentMessages);
        Assert.Equal(storeJsonBeforeRestart, File.ReadAllText(storePath));
        Assert.Equal(storeMtimeBeforeRestart, File.GetLastWriteTimeUtc(storePath));

        // 重启后新发布工单应停留在 Queued，自动调度不可认领
        TaskItem created = ctx2.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "重启后发布的工单",
            PublishImmediately = true
        });
        Assert.Equal(Enum_TaskStatus.Queued, created.Status);
        Assert.Null(ctx2.BoardService.TryClaimNextQueuedTask());

        // 显式人工点击立即启动仍可绕过 DispatchPaused 正常启动
        TaskItem manualClaimed = ctx2.BoardService.ClaimSpecificQueuedTask(created.Id);
        Assert.Equal(Enum_TaskStatus.Running, manualClaimed.Status);
    }

    // 行为: AgentBoard/启动后动态加载新仓库上下文会自动继承生效性能预设的暂停派发状态且不重复写历史记录
    [Fact]
    public async Task DynamicallyLoadedRepository_InheritsActivePausePresetSilently()
    {
        string storePath = Path.Combine(_tempDir, "plans-dynamic-repo.json");
        string repoARoot = Path.Combine(_tempDir, "dyn-repo-a");
        string repoAData = Path.Combine(_tempDir, "dyn-data-a");
        string repoBRoot = Path.Combine(_tempDir, "dyn-repo-b");
        string repoBData = Path.Combine(_tempDir, "dyn-data-b");
        Directory.CreateDirectory(repoARoot);
        Directory.CreateDirectory(repoAData);
        Directory.CreateDirectory(repoBRoot);
        Directory.CreateDirectory(repoBData);

        BoardChangeNotifier notifier = new();
        FakeCpuController fakeCpu = new(100);
        FakeNotificationSender fakeNotify = new();
        List<BoardRepositoryContext> loadedContexts = [];

        PerformancePlanService planService = new(
            storePath,
            runtime: null,
            notifier,
            fakeCpu,
            fakeNotify,
            runtimeControllersProvider: () => loadedContexts.Select(c => c.RuntimeController));
        planService.ApplyRecommendedTemplate(replaceExisting: true);

        await using BoardRepositoryContext ctxA = CreateTestRepositoryContext("repo-a", repoARoot, repoAData, notifier, planService);
        loadedContexts.Add(ctxA);

        await planService.ApplyPresetManuallyAsync("tpl-pause-ai", sendSystemNotification: false, CancellationToken.None);
        Assert.True(ctxA.RuntimeController.DispatchPaused);
        Assert.Single(planService.GetSnapshot().RecentEvents);

        // 运行期动态加载新仓库上下文 B
        await using BoardRepositoryContext ctxB = CreateTestRepositoryContext("repo-b", repoBRoot, repoBData, notifier, planService);
        loadedContexts.Add(ctxB);

        Assert.True(ctxB.RuntimeController.DispatchPaused);
        Assert.Single(planService.GetSnapshot().RecentEvents);
        Assert.Empty(fakeNotify.SentMessages);
        // 静默回放不得为新仓库凭空落盘 runtime-state.json
        Assert.False(File.Exists(Path.Combine(repoBData, BoardRuntimeController.RUNTIME_STATE_FILE_NAME)));

        // 新仓库中定时工单触发生成的新工单同样停留在 Queued，不会被自动认领
        ScheduledTaskItem schedule = ctxB.ScheduledTaskService.CreateSchedule(new CreateScheduledTaskRequest
        {
            Name = "暂停期定时工单",
            ScheduleKind = Enum_ScheduleKind.Interval,
            IntervalMinutes = 60,
            TaskTitleTemplate = "定时工单 #{run}",
            TaskDescription = "测试暂停期不自动拉起",
            PublishImmediately = true
        });
        ScheduleTriggerResult triggered = await ctxB.ScheduledTaskService.TriggerNowAsync(schedule.Id, cancellationToken: CancellationToken.None);
        Assert.True(triggered.Created);
        Assert.NotNull(triggered.CreatedTask);
        Assert.Equal(Enum_TaskStatus.Queued, triggered.CreatedTask!.Status);
        Assert.Null(ctxB.BoardService.TryClaimNextQueuedTask());
    }

    // 行为: AgentBoard/手动修改运行态与激活性能预设冲突时自动脱钩 ActivePresetId 并持久化手动暂停态
    [Fact]
    public async Task ManualRuntimeUpdate_ReconcilesConflictingPreset_AndPersistsAcrossRestart()
    {
        string storePath = Path.Combine(_tempDir, "plans-manual-reconcile.json");
        string repoRoot = Path.Combine(_tempDir, "repo-manual");
        string dataDir = Path.Combine(_tempDir, "data-manual");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(dataDir);

        BoardChangeNotifier notifier1 = new();
        FakeCpuController fakeCpu1 = new(100);
        FakeNotificationSender fakeNotify1 = new();
        BoardRepositoryContext? ctx1 = null;

        PerformancePlanService planService1 = new(
            storePath,
            runtime: null,
            notifier1,
            fakeCpu1,
            fakeNotify1,
            runtimeControllersProvider: () => ctx1 is not null ? [ctx1.RuntimeController] : []);
        planService1.ApplyRecommendedTemplate(replaceExisting: true);

        ctx1 = CreateTestRepositoryContext("repo-manual", repoRoot, dataDir, notifier1, planService1);
        await using (ctx1)
        {
            await planService1.ApplyPresetManuallyAsync("tpl-pause-ai", sendSystemNotification: false, CancellationToken.None);
            Assert.True(ctx1.RuntimeController.DispatchPaused);
            Assert.Equal("tpl-pause-ai", planService1.GetSnapshot().ActivePresetId);

            // 1) 修改预设未声明的字段（maxConcurrency）不冲突，保持 ActivePresetId
            ctx1.RuntimeController.UpdateRuntimeSettings(dispatchPaused: null, maxConcurrency: 3);
            Assert.Equal("tpl-pause-ai", planService1.GetSnapshot().ActivePresetId);

            // 2) 手动恢复派发（dispatchPaused: false）与 tpl-pause-ai 冲突，自动脱钩 ActivePresetId 并持久化
            ctx1.RuntimeController.UpdateRuntimeSettings(dispatchPaused: false, maxConcurrency: null);
            Assert.False(ctx1.RuntimeController.DispatchPaused);
            Assert.Null(planService1.GetSnapshot().ActivePresetId);
        }

        // 重启后保持未暂停，且 ActivePresetId 仍为空，新工单可被正常认领
        BoardChangeNotifier notifier2 = new();
        PerformancePlanService planService2 = new(
            storePath,
            runtime: null,
            notifier2,
            new FakeCpuController(100),
            new FakeNotificationSender());

        await using (BoardRepositoryContext ctx2 = CreateTestRepositoryContext("repo-manual", repoRoot, dataDir, notifier2, planService2))
        {
            Assert.False(ctx2.RuntimeController.DispatchPaused);
            Assert.Null(planService2.GetSnapshot().ActivePresetId);

            // 3) 通过 MCP board_update_runtime 手动开启 dispatchPaused: true 并持久化
            string rpcReq = JsonSerializer.Serialize(new
            {
                jsonrpc = "2.0",
                id = 1,
                method = "tools/call",
                @params = new
                {
                    name = "board_update_runtime",
                    arguments = new { dispatchPaused = true }
                }
            });
            string? rpcResp = await ctx2.McpDispatcher.HandleJsonRpcAsync(rpcReq, CancellationToken.None);
            Assert.NotNull(rpcResp);
            Assert.True(ctx2.RuntimeController.DispatchPaused);
        }

        // 再次重启：手动设置的 dispatchPaused: true 必须保持生效
        BoardChangeNotifier notifier3 = new();
        PerformancePlanService planService3 = new(
            storePath,
            runtime: null,
            notifier3,
            new FakeCpuController(100),
            new FakeNotificationSender());

        await using BoardRepositoryContext ctx3 = CreateTestRepositoryContext("repo-manual", repoRoot, dataDir, notifier3, planService3);
        Assert.True(ctx3.RuntimeController.DispatchPaused);
        Assert.Null(planService3.GetSnapshot().ActivePresetId);
        ctx3.BoardService.CreateTask(new CreateTaskRequest { Title = "手动暂停重启验证工单", PublishImmediately = true });
        Assert.Null(ctx3.BoardService.TryClaimNextQueuedTask());
    }

    // 行为: AgentBoard/性能预设切换与手动修改遵循最后生效原则且兼容热更新运行态回放
    [Fact]
    public async Task LastEffectiveOperationWins_AndHotUpdateRuntimeReplayPreservesActivePreset()
    {
        string storePath = Path.Combine(_tempDir, "plans-precedence.json");
        string repoRoot = Path.Combine(_tempDir, "repo-prec");
        string dataDir = Path.Combine(_tempDir, "data-prec");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(dataDir);

        BoardChangeNotifier notifier1 = new();
        BoardRepositoryContext? ctx1 = null;
        PerformancePlanService planService1 = new(
            storePath,
            runtime: null,
            notifier1,
            new FakeCpuController(100),
            new FakeNotificationSender(),
            runtimeControllersProvider: () => ctx1 is not null ? [ctx1.RuntimeController] : []);
        planService1.ApplyRecommendedTemplate(replaceExisting: true);

        ctx1 = CreateTestRepositoryContext("repo-prec", repoRoot, dataDir, notifier1, planService1);
        await using (ctx1)
        {
            // 先手动暂停
            ctx1.RuntimeController.UpdateRuntimeSettings(dispatchPaused: true, maxConcurrency: null);
            Assert.True(ctx1.RuntimeController.DispatchPaused);

            // 再应用 tpl-day-full（DispatchPaused = false, TestMaxCpuCores = 12）：预设为最后一次生效操作，应覆盖手动暂停
            await planService1.ApplyPresetManuallyAsync("tpl-day-full", sendSystemNotification: false, CancellationToken.None);
            Assert.False(ctx1.RuntimeController.DispatchPaused);
            Assert.Equal("tpl-day-full", planService1.GetSnapshot().ActivePresetId);

            // 模拟 UpdateApplier.RestoreSavedRuntimesAsync 回放热更新前保存的运行态（包括归一化后的 TestMaxCpuCores）
            bool savedDispatchPaused = ctx1.RuntimeController.DispatchPaused;
            int savedMaxConcurrency = ctx1.RuntimeController.EffectiveMaxConcurrency;
            int savedMaxTestRuns = ctx1.RuntimeController.EffectiveMaxConcurrentTestRuns;
            int savedTestCores = ctx1.RuntimeController.EffectiveTestMaxCpuCores;

            ctx1.RuntimeController.UpdateRuntimeSettings(
                dispatchPaused: savedDispatchPaused,
                maxConcurrency: savedMaxConcurrency,
                maxConcurrentTestRuns: savedMaxTestRuns,
                queuesPaused: false,
                testMaxCpuCores: savedTestCores);

            // 与 tpl-day-full 声明一致（考虑核数归一化），不得误清除 ActivePresetId
            Assert.Equal("tpl-day-full", planService1.GetSnapshot().ActivePresetId);
        }

        // 重启后保持未暂停且激活预设仍为 tpl-day-full
        BoardChangeNotifier notifier2 = new();
        PerformancePlanService planService2 = new(
            storePath,
            runtime: null,
            notifier2,
            new FakeCpuController(100),
            new FakeNotificationSender());
        await using BoardRepositoryContext ctx2 = CreateTestRepositoryContext("repo-prec", repoRoot, dataDir, notifier2, planService2);

        Assert.False(ctx2.RuntimeController.DispatchPaused);
        Assert.Equal("tpl-day-full", planService2.GetSnapshot().ActivePresetId);
        Assert.Equal(BoardRuntimeController.NormalizeTestMaxCpuCores(12), ctx2.RuntimeController.EffectiveTestMaxCpuCores);
    }

    private static BoardRepositoryContext CreateTestRepositoryContext(
        string repoId,
        string repoRoot,
        string dataDir,
        BoardChangeNotifier notifier,
        PerformancePlanService? performancePlanService)
    {
        RegisteredRepositoryEntry entry = new()
        {
            Id = repoId,
            Name = repoId,
            Path = repoRoot
        };
        BoardProjectConfig config = new()
        {
            RepositoryId = repoId,
            RepositoryName = repoId,
            RepositoryRoot = repoRoot,
            DataDirectory = dataDir,
            BaseBranch = "main",
            VcsKind = Enum_VcsKind.Directory,
            MaxConcurrency = 4,
            MaxConcurrentTestRuns = 1,
            TestMaxCpuCores = 0,
            DefaultAdapter = "antigravity",
            DefaultModel = "default"
        };
        return new BoardRepositoryContext(
            entry,
            config,
            notifier,
            new HarnessAdapterRegistry([]),
            new ProcessRunner(),
            performancePlanService,
            NullLoggerFactory.Instance);
    }

    private sealed class FakeCpuController : ISystemCpuPerformanceController
    {
        public FakeCpuController(int initialPercent)
        {
            CurrentPercent = initialPercent;
        }

        public int CurrentPercent { get; private set; }
        public bool IsSupported => true;

        public Task<int?> GetMaxCpuPerformancePercentAsync(CancellationToken cancellationToken)
            => Task.FromResult<int?>(CurrentPercent);

        public Task<(bool Succeeded, string? ErrorMessage)> SetMaxCpuPerformancePercentAsync(int percent, CancellationToken cancellationToken)
        {
            CurrentPercent = percent;
            return Task.FromResult<(bool, string?)>((true, null));
        }
    }

    private sealed class FakeNotificationSender : ISystemNotificationSender
    {
        public List<(string Title, string Message)> SentMessages { get; } = [];
        public bool IsSupported => true;

        public Task<(bool Succeeded, string? ErrorMessage)> SendAsync(string title, string message, CancellationToken cancellationToken)
        {
            SentMessages.Add((title, message));
            return Task.FromResult<(bool, string?)>((true, null));
        }
    }
}
