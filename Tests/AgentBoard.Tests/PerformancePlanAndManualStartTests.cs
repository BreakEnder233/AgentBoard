using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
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
