using System.Text.Json;
using System.Text.RegularExpressions;
using AgentBoard.Cli;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Services.Presets;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class TestBottleneckAdvisoryTests : IDisposable
{
    private readonly string _tempDir;

    public TestBottleneckAdvisoryTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), $"agentboard-bottleneck-{Guid.NewGuid():N}");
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
            // 忽略临时文件句柄延迟释放。
        }
    }

    [Fact]
    public void SlowClassBottleneck_RequiresBothDurationAndWallShareThresholds_AndCapsByMaxItems()
    {
        TestProfilerService profiler = new();

        // 1. 仅满足绝对耗时（36s >= 30s），但挂钟占比 30% < 35% -> 不应触发 SLOW_TEST_CLASS_BOTTLENECK。
        TestRunProfileSummary onlyDurationMet = profiler.RecordRunResults(new TestRunProfileInput
        {
            RunId = "run-dur-only",
            TaskId = 1,
            VerifyPreset = "default",
            TotalWallDurationMs = 120_000,
            DefaultAllocatedCores = 8,
            Steps =
            [
                new TestRunStepResult
                {
                    Command = "dotnet test App.csproj -c Release --no-build",
                    ExitCode = 0,
                    Succeeded = true,
                    DurationMs = 120_000,
                    AllocatedCores = 8,
                    CollectedReport = new ParsedTestReport
                    {
                        Format = "trx",
                        Cases =
                        [
                            new ParsedTestCaseResult { SuiteKey = "App.Tests.LargeSuite", CaseName = "C1", DurationMs = 18_000, Outcome = "Passed" },
                            new ParsedTestCaseResult { SuiteKey = "App.Tests.LargeSuite", CaseName = "C2", DurationMs = 18_000, Outcome = "Passed" }
                        ]
                    }
                }
            ]
        });
        Assert.DoesNotContain(onlyDurationMet.Diagnostics, d => d.Code == "SLOW_TEST_CLASS_BOTTLENECK");

        // 2. 仅满足挂钟占比（20s / 40s = 50% >= 35%），但绝对耗时 20s < 30s -> 不应触发 SLOW_TEST_CLASS_BOTTLENECK。
        TestRunProfileSummary onlyShareMet = profiler.RecordRunResults(new TestRunProfileInput
        {
            RunId = "run-share-only",
            TaskId = 2,
            VerifyPreset = "default",
            TotalWallDurationMs = 40_000,
            DefaultAllocatedCores = 8,
            Steps =
            [
                new TestRunStepResult
                {
                    Command = "dotnet test App.csproj -c Release --no-build",
                    ExitCode = 0,
                    Succeeded = true,
                    DurationMs = 40_000,
                    AllocatedCores = 8,
                    CollectedReport = new ParsedTestReport
                    {
                        Format = "trx",
                        Cases =
                        [
                            new ParsedTestCaseResult { SuiteKey = "App.Tests.MediumSuite", CaseName = "M1", DurationMs = 20_000, Outcome = "Passed" }
                        ]
                    }
                }
            ]
        });
        Assert.DoesNotContain(onlyShareMet.Diagnostics, d => d.Code == "SLOW_TEST_CLASS_BOTTLENECK");

        // 3. 同时满足双门槛且有 3 个慢测试类，MaxSlowAdvisoryItems=2 时仅展示前 2 个（降序）。
        TestRunProfileSummary bothMet = profiler.RecordRunResults(new TestRunProfileInput
        {
            RunId = "run-both-met",
            TaskId = 3,
            VerifyPreset = "default",
            TotalWallDurationMs = 100_000,
            DefaultAllocatedCores = 8,
            ProfilingConfig = new TestProfilingConfig
            {
                AdvisorySlowClassMs = 30_000,
                SlowClassWallSharePercent = 35.0,
                MaxSlowAdvisoryItems = 2
            },
            Steps =
            [
                new TestRunStepResult
                {
                    Command = "dotnet test App.csproj -c Release --no-build",
                    ExitCode = 0,
                    Succeeded = true,
                    DurationMs = 100_000,
                    AllocatedCores = 8,
                    CollectedReport = new ParsedTestReport
                    {
                        Format = "trx",
                        Cases =
                        [
                            new ParsedTestCaseResult { SuiteKey = "App.Tests.ThirdSlow", CaseName = "T1", DurationMs = 36_000, Outcome = "Passed" },
                            new ParsedTestCaseResult { SuiteKey = "App.Tests.FirstSlow", CaseName = "F1", DurationMs = 55_000, Outcome = "Passed" },
                            new ParsedTestCaseResult { SuiteKey = "App.Tests.SecondSlow", CaseName = "S1", DurationMs = 42_000, Outcome = "Passed" }
                        ]
                    }
                }
            ]
        });

        TestDiagnosticItem bottleneck = Assert.Single(bothMet.Diagnostics, d => d.Code == "SLOW_TEST_CLASS_BOTTLENECK");
        Assert.Equal("Warning", bottleneck.Severity);
        Assert.Contains("3 个", bottleneck.Title);
        Assert.Contains("App.Tests.FirstSlow", bottleneck.Message);
        Assert.Contains("App.Tests.SecondSlow", bottleneck.Message);
        Assert.DoesNotContain("App.Tests.ThirdSlow", bottleneck.Message);
        Assert.True(
            bottleneck.Message.IndexOf("App.Tests.FirstSlow", StringComparison.Ordinal) <
            bottleneck.Message.IndexOf("App.Tests.SecondSlow", StringComparison.Ordinal));

        // 4. 并行用例累计耗时大于挂钟耗时（或极短挂钟）时，展示挂钟占比必须封顶 100%，不得输出 >100% 误导文案。
        TestRunProfileSummary overWall = profiler.RecordRunResults(new TestRunProfileInput
        {
            RunId = "run-over-wall",
            TaskId = 4,
            VerifyPreset = "default",
            TotalWallDurationMs = 10,
            DefaultAllocatedCores = 8,
            Steps =
            [
                new TestRunStepResult
                {
                    Command = "dotnet test App.csproj -c Release --no-build",
                    ExitCode = 0,
                    Succeeded = true,
                    DurationMs = 10,
                    AllocatedCores = 8,
                    CollectedReport = new ParsedTestReport
                    {
                        Format = "trx",
                        Cases =
                        [
                            new ParsedTestCaseResult { SuiteKey = "App.Tests.ParallelHeavy", CaseName = "P1", DurationMs = 35_000, Outcome = "Passed" }
                        ]
                    }
                }
            ]
        });

        TestDiagnosticItem clamped = Assert.Single(overWall.Diagnostics, d => d.Code == "SLOW_TEST_CLASS_BOTTLENECK");
        Assert.Contains("占挂钟 100%", clamped.Title);
        Assert.Contains("占挂钟 100%", clamped.Message);
    }

    [Fact]
    public void SlowTestCaseAdvisory_FiltersDescendingAndCapsByMaxItems()
    {
        TestProfilerService profiler = new();

        TestRunProfileSummary profile = profiler.RecordRunResults(new TestRunProfileInput
        {
            RunId = "run-slow-cases",
            TaskId = 10,
            VerifyPreset = "default",
            TotalWallDurationMs = 30_000,
            DefaultAllocatedCores = 4,
            ProfilingConfig = new TestProfilingConfig
            {
                AdvisorySlowClassMs = 0,
                AdvisorySlowCaseMs = 5_000,
                MaxSlowAdvisoryItems = 2
            },
            Steps =
            [
                new TestRunStepResult
                {
                    Command = "dotnet test App.csproj -c Release --no-build",
                    ExitCode = 0,
                    Succeeded = true,
                    DurationMs = 30_000,
                    AllocatedCores = 4,
                    CollectedReport = new ParsedTestReport
                    {
                        Format = "trx",
                        Cases =
                        [
                            new ParsedTestCaseResult { SuiteKey = "S", CaseName = "FastCase", DurationMs = 4_999, Outcome = "Passed" },
                            new ParsedTestCaseResult { SuiteKey = "S", CaseName = "BoundaryCase", DurationMs = 5_000, Outcome = "Passed" },
                            new ParsedTestCaseResult { SuiteKey = "S", CaseName = "MidSlowCase", DurationMs = 8_500, Outcome = "Passed" },
                            new ParsedTestCaseResult { SuiteKey = "S", CaseName = "SlowestCase", DurationMs = 12_000, Outcome = "Passed" }
                        ]
                    }
                }
            ]
        });

        Assert.DoesNotContain(profile.Diagnostics, d => d.Code == "SLOW_TEST_CLASS_BOTTLENECK");
        TestDiagnosticItem caseDiag = Assert.Single(profile.Diagnostics, d => d.Code == "SLOW_TEST_CASE_ADVISORY");
        Assert.Equal("Warning", caseDiag.Severity);
        Assert.Contains("3 个", caseDiag.Title);
        Assert.Contains("S.SlowestCase(12.0s)", caseDiag.Message);
        Assert.Contains("S.MidSlowCase(8.5s)", caseDiag.Message);
        Assert.DoesNotContain("S.BoundaryCase", caseDiag.Message);
        Assert.DoesNotContain("S.FastCase", caseDiag.Message);
        Assert.True(
            caseDiag.Message.IndexOf("S.SlowestCase", StringComparison.Ordinal) <
            caseDiag.Message.IndexOf("S.MidSlowCase", StringComparison.Ordinal));
    }

    [Fact]
    public void SuppressDebugBuildHint_AndNonPositiveThresholds_DisableCorrespondingDiagnostics()
    {
        TestProfilerService profiler = new();

        TestRunProfileInput BuildInput(string runId, TestProfilingConfig cfg) => new()
        {
            RunId = runId,
            TaskId = 20,
            VerifyPreset = "default",
            TotalWallDurationMs = 90_000,
            DefaultAllocatedCores = 8,
            ProfilingConfig = cfg,
            Steps =
            [
                new TestRunStepResult
                {
                    Command = "dotnet test App.csproj -c Debug --no-build",
                    ExitCode = 0,
                    Succeeded = true,
                    DurationMs = 90_000,
                    AllocatedCores = 8,
                    CollectedReport = new ParsedTestReport
                    {
                        Format = "trx",
                        Cases =
                        [
                            new ParsedTestCaseResult { SuiteKey = "App.Tests.Heavy", CaseName = "BigCase", DurationMs = 60_000, Outcome = "Passed" }
                        ]
                    }
                }
            ]
        };

        // 默认配置：三类提示全部触发。
        TestRunProfileSummary defaultProf = profiler.RecordRunResults(BuildInput("run-default", new TestProfilingConfig()));
        Assert.Contains(defaultProf.Diagnostics, d => d.Code == "DEBUG_BUILD_SLOW_SUITE");
        Assert.Contains(defaultProf.Diagnostics, d => d.Code == "SLOW_TEST_CLASS_BOTTLENECK");
        Assert.Contains(defaultProf.Diagnostics, d => d.Code == "SLOW_TEST_CASE_ADVISORY");

        // SuppressDebugBuildHint=true：仅抑制 DEBUG_BUILD_SLOW_SUITE。
        TestRunProfileSummary suppressedDebug = profiler.RecordRunResults(BuildInput("run-no-debug-hint", new TestProfilingConfig
        {
            SuppressDebugBuildHint = true
        }));
        Assert.DoesNotContain(suppressedDebug.Diagnostics, d => d.Code == "DEBUG_BUILD_SLOW_SUITE");
        Assert.Contains(suppressedDebug.Diagnostics, d => d.Code == "SLOW_TEST_CLASS_BOTTLENECK");
        Assert.Contains(suppressedDebug.Diagnostics, d => d.Code == "SLOW_TEST_CASE_ADVISORY");

        // 阈值 <= 0：分别关闭慢测试类与超慢单用例检测。
        TestRunProfileSummary disabledSlow = profiler.RecordRunResults(BuildInput("run-disabled-slow", new TestProfilingConfig
        {
            AdvisorySlowClassMs = 0,
            AdvisorySlowCaseMs = -100,
            SuppressDebugBuildHint = true
        }));
        Assert.DoesNotContain(disabledSlow.Diagnostics, d => d.Code == "DEBUG_BUILD_SLOW_SUITE");
        Assert.DoesNotContain(disabledSlow.Diagnostics, d => d.Code == "SLOW_TEST_CLASS_BOTTLENECK");
        Assert.DoesNotContain(disabledSlow.Diagnostics, d => d.Code == "SLOW_TEST_CASE_ADVISORY");
    }

    [Fact]
    public void SmartTestConfigHealthSnapshot_ExposesThresholds_AndHotReloadPreservesProfilingFields()
    {
        // 1. 未配置 SmartTest 时返回 TestProfilingConfig 默认阈值。
        BoardProjectConfig defaultCfg = new()
        {
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir
        };
        SmartTestConfigHealthSnapshot defaultSnap = SmartTestPresetResolver.BuildConfigHealthSnapshot(
            defaultCfg,
            configSourcePath: null,
            externalSmartTestPath: null,
            hotReloaded: false);
        Assert.Equal(30_000, defaultSnap.AdvisorySlowClassMs);
        Assert.Equal(5_000, defaultSnap.AdvisorySlowCaseMs);

        // 2. 配置自定义阈值时原样透出。
        BoardProjectConfig customCfg = new()
        {
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            SmartTest = new SmartTestConfig
            {
                Profiling = new TestProfilingConfig
                {
                    AdvisorySlowClassMs = 45_000,
                    AdvisorySlowCaseMs = 8_000,
                    SlowClassWallSharePercent = 40.0,
                    MaxSlowAdvisoryItems = 3,
                    SuppressDebugBuildHint = true
                }
            }
        };
        SmartTestConfigHealthSnapshot customSnap = SmartTestPresetResolver.BuildConfigHealthSnapshot(
            customCfg,
            configSourcePath: Path.Combine(_tempDir, ".agentboard.json"),
            externalSmartTestPath: null,
            hotReloaded: true);
        Assert.Equal(45_000, customSnap.AdvisorySlowClassMs);
        Assert.Equal(8_000, customSnap.AdvisorySlowCaseMs);

        // 3. 热重载路径通过 BoardConfigHotReloader 深克隆完整同步新增配置字段。
        string configPath = Path.Combine(_tempDir, ".agentboard.json");
        File.WriteAllText(configPath, """
        {
          "smartTest": {
            "profiling": {
              "advisorySlowClassMs": 22000,
              "advisorySlowCaseMs": 3500,
              "slowClassWallSharePercent": 28.5,
              "maxSlowAdvisoryItems": 4,
              "suppressDebugBuildHint": true
            }
          }
        }
        """);

        BoardProjectConfig liveConfig = new()
        {
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir
        };
        bool refreshed = BoardConfigHotReloader.TryRefreshMainConfigInPlace(liveConfig);
        Assert.True(refreshed);
        Assert.NotNull(liveConfig.SmartTest?.Profiling);
        Assert.Equal(22_000, liveConfig.SmartTest!.Profiling!.AdvisorySlowClassMs);
        Assert.Equal(3_500, liveConfig.SmartTest.Profiling.AdvisorySlowCaseMs);
        Assert.Equal(28.5, liveConfig.SmartTest.Profiling.SlowClassWallSharePercent);
        Assert.Equal(4, liveConfig.SmartTest.Profiling.MaxSlowAdvisoryItems);
        Assert.True(liveConfig.SmartTest.Profiling.SuppressDebugBuildHint);
    }

    [Fact]
    public async Task TestExecutionQueueService_AppendsTaskNoticeAndSummaryHint_WhenBottleneckDiagnosticsHit()
    {
        BoardProjectConfig config = new()
        {
            RepositoryName = "BottleneckQueueRepo",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            MaxConcurrency = 4,
            MaxConcurrentTestRuns = 2,
            EnableTestProfiling = true,
            VerifyCommands = ["dotnet test Sample.Tests.csproj -c Debug --no-build"]
        };

        SqliteTaskRepository repo = new(Path.Combine(_tempDir, "board.db"));
        repo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService boardService = new(repo, config, notifier);
        TestProfilerService profiler = new();

        string slowTrxXml = """
        <?xml version="1.0" encoding="utf-8"?>
        <TestRun xmlns="http://microsoft.com/schemas/VisualStudio/TeamTest/2010">
          <TestDefinitions>
            <UnitTest id="t1" name="VerySlowIntegrationCase">
              <TestMethod className="Sample.Tests.HeavyWorkflowTests, Sample.Tests" name="VerySlowIntegrationCase" />
            </UnitTest>
          </TestDefinitions>
          <Results>
            <UnitTestResult testId="t1" testName="VerySlowIntegrationCase" duration="00:00:35.0000000" outcome="Passed" />
          </Results>
        </TestRun>
        """;

        string fastTrxXml = """
        <?xml version="1.0" encoding="utf-8"?>
        <TestRun xmlns="http://microsoft.com/schemas/VisualStudio/TeamTest/2010">
          <TestDefinitions>
            <UnitTest id="t2" name="QuickUnitCase">
              <TestMethod className="Sample.Tests.FastTests, Sample.Tests" name="QuickUnitCase" />
            </UnitTest>
          </TestDefinitions>
          <Results>
            <UnitTestResult testId="t2" testName="QuickUnitCase" duration="00:00:00.2500000" outcome="Passed" />
          </Results>
        </TestRun>
        """;

        TrxStubProcessRunner runner = new(slowTrxXml);
        await using TestExecutionQueueService queue = new(
            boardService,
            runner,
            notifier,
            NullLogger<TestExecutionQueueService>.Instance,
            testProfiler: profiler);

        TaskItem slowTask = CreateRunningTask(boardService, "慢测试工单");
        TestRunRecord slowRun = queue.EnqueueTaskTestRun(slowTask.Id);
        TestRunRecord? slowCompleted = await queue.WaitForCompletionAsync(slowRun.RunId, CancellationToken.None);

        Assert.NotNull(slowCompleted);
        Assert.Equal(Enum_TestRunStatus.Succeeded, slowCompleted!.Status);
        Assert.Contains(slowCompleted.Diagnostics, d => d.Code == "SLOW_TEST_CLASS_BOTTLENECK");
        Assert.Contains(slowCompleted.Diagnostics, d => d.Code == "SLOW_TEST_CASE_ADVISORY");
        Assert.NotNull(slowCompleted.Summary);
        Assert.Contains("性能短板提示", slowCompleted.Summary);
        Assert.Contains("2 项", slowCompleted.Summary);

        TaskDetailSnapshot? slowDetail = boardService.GetTaskDetail(slowTask.Id);
        Assert.NotNull(slowDetail);
        TaskEvent notice = Assert.Single(
            slowDetail!.Events,
            e => e.Kind == Enum_EventKind.SystemNotice && e.Message.StartsWith("[TestBottleneckAdvisory]", StringComparison.Ordinal));
        Assert.NotNull(notice.Detail);
        Assert.Contains("SLOW_TEST_CLASS_BOTTLENECK", notice.Detail);
        Assert.Contains("SLOW_TEST_CASE_ADVISORY", notice.Detail);

        // 对照组：正常快速用例不触发短板提示，也不写 [TestBottleneckAdvisory] 事件。
        runner.TrxXml = fastTrxXml;
        TaskItem fastTask = CreateRunningTask(boardService, "快测试工单");
        TestRunRecord fastRun = queue.EnqueueTaskTestRun(fastTask.Id);
        TestRunRecord? fastCompleted = await queue.WaitForCompletionAsync(fastRun.RunId, CancellationToken.None);

        Assert.NotNull(fastCompleted);
        Assert.Equal(Enum_TestRunStatus.Succeeded, fastCompleted!.Status);
        Assert.DoesNotContain(fastCompleted.Diagnostics, d => d.Code == "SLOW_TEST_CLASS_BOTTLENECK");
        Assert.DoesNotContain(fastCompleted.Diagnostics, d => d.Code == "SLOW_TEST_CASE_ADVISORY");
        Assert.DoesNotContain("性能短板提示", fastCompleted.Summary ?? string.Empty);

        TaskDetailSnapshot? fastDetail = boardService.GetTaskDetail(fastTask.Id);
        Assert.NotNull(fastDetail);
        Assert.DoesNotContain(
            fastDetail!.Events,
            e => e.Kind == Enum_EventKind.SystemNotice && e.Message.StartsWith("[TestBottleneckAdvisory]", StringComparison.Ordinal));
    }

    [Fact]
    public void WaitClient_WriteTestWaitText_RendersWarningAndErrorDiagnostics_AndSkipsInfoOnly()
    {
        string jsonWithAlerts = """
        {
          "taskId": 111,
          "status": "Succeeded",
          "verifyPreset": "default",
          "summary": "全部 1 步测试验证通过。\n[性能短板提示] 发现 2 项慢测试观察项",
          "reusableForMerge": true,
          "steps": [
            { "command": "dotnet test", "exitCode": 0, "durationMs": 42000, "succeeded": true }
          ],
          "diagnostics": [
            {
              "code": "INFO_ONLY_NOTE",
              "severity": "Info",
              "title": "纯信息条目",
              "message": "不应输出到短板提示区块"
            },
            {
              "code": "SLOW_TEST_CLASS_BOTTLENECK",
              "severity": "Warning",
              "title": "检测到 1 个慢测试类并行短板",
              "message": "Sample.HeavyTests(35.0s, 占挂钟 83%)",
              "suggestion": "拆分重测试类"
            },
            {
              "code": "CONFIG_ERROR",
              "severity": "Error",
              "title": "配置存在错误",
              "message": "请修复测试配置"
            }
          ]
        }
        """;

        using JsonDocument docAlerts = JsonDocument.Parse(jsonWithAlerts);
        using StringWriter writerAlerts = new();
        WaitClient.WriteTestWaitText(docAlerts.RootElement, "run-111", writerAlerts);
        string textAlerts = writerAlerts.ToString();

        Assert.Contains("## 诊断与性能短板提示", textAlerts);
        Assert.Contains("[Warning][SLOW_TEST_CLASS_BOTTLENECK] 检测到 1 个慢测试类并行短板", textAlerts);
        Assert.Contains("Sample.HeavyTests(35.0s, 占挂钟 83%)", textAlerts);
        Assert.Contains("建议：拆分重测试类", textAlerts);
        Assert.Contains("[Error][CONFIG_ERROR] 配置存在错误", textAlerts);
        Assert.DoesNotContain("INFO_ONLY_NOTE", textAlerts);
        Assert.DoesNotContain("纯信息条目", textAlerts);

        string jsonInfoOnly = """
        {
          "taskId": 112,
          "status": "Succeeded",
          "verifyPreset": "default",
          "summary": "全部 1 步测试验证通过。",
          "diagnostics": [
            {
              "code": "INFO_ONLY_NOTE",
              "severity": "Info",
              "title": "纯信息条目",
              "message": "忽略"
            }
          ]
        }
        """;

        using JsonDocument docInfoOnly = JsonDocument.Parse(jsonInfoOnly);
        using StringWriter writerInfoOnly = new();
        WaitClient.WriteTestWaitText(docInfoOnly.RootElement, "run-112", writerInfoOnly);
        string textInfoOnly = writerInfoOnly.ToString();

        Assert.DoesNotContain("## 诊断与性能短板提示", textInfoOnly);
    }

    private TaskItem CreateRunningTask(TaskBoardService boardService, string title)
    {
        TaskItem created = boardService.CreateTask(new CreateTaskRequest
        {
            Title = title,
            Priority = 50,
            PublishImmediately = true
        });
        TaskItem claimed = boardService.TryClaimNextQueuedTask(_ => true)!;
        string wtDir = Path.Combine(_tempDir, $"wt-{claimed.Id}");
        Directory.CreateDirectory(wtDir);
        return boardService.BindExecutionContext(claimed.Id, $"sess-{claimed.Id}", title, $"task/t-{claimed.Id}", wtDir);
    }

    private sealed class TrxStubProcessRunner(string initialTrxXml) : IProcessRunner
    {
        private static readonly Regex ResultsDirRegex = new(
            "--results-directory\\s+(?:\"([^\"]+)\"|(\\S+))",
            RegexOptions.IgnoreCase | RegexOptions.Compiled);

        private static readonly Regex LogFileNameRegex = new(
            "LogFileName=([^\"\\s;]+)",
            RegexOptions.IgnoreCase | RegexOptions.Compiled);

        public string TrxXml { get; set; } = initialTrxXml;

        public Task<CommandExecutionResult> RunAsync(
            string executable,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            if (string.Equals(executable, "dotnet", StringComparison.OrdinalIgnoreCase))
            {
                TryEmitTrxFromArguments(arguments);
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "Passed!" });
            }

            string output = arguments.Count > 0 && arguments[0] == "status" ? string.Empty : "mock-hash";
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = output });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            TryEmitTrxFromShellCommand(shellCommand);
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "Passed!" });
        }

        private void TryEmitTrxFromArguments(IReadOnlyList<string> arguments)
        {
            string? dir = null;
            string fileName = "step-1.trx";
            for (int i = 0; i < arguments.Count; i++)
            {
                if (string.Equals(arguments[i], "--results-directory", StringComparison.OrdinalIgnoreCase) && i + 1 < arguments.Count)
                {
                    dir = arguments[i + 1];
                }
                else if (arguments[i].Contains("LogFileName=", StringComparison.OrdinalIgnoreCase))
                {
                    Match m = LogFileNameRegex.Match(arguments[i]);
                    if (m.Success)
                    {
                        fileName = m.Groups[1].Value;
                    }
                }
            }

            if (!string.IsNullOrWhiteSpace(dir))
            {
                Directory.CreateDirectory(dir);
                File.WriteAllText(Path.Combine(dir, fileName), TrxXml);
            }
        }

        private void TryEmitTrxFromShellCommand(string shellCommand)
        {
            Match dirMatch = ResultsDirRegex.Match(shellCommand);
            if (!dirMatch.Success)
            {
                return;
            }

            string dir = dirMatch.Groups[1].Success ? dirMatch.Groups[1].Value : dirMatch.Groups[2].Value;
            Match fileMatch = LogFileNameRegex.Match(shellCommand);
            string fileName = fileMatch.Success ? fileMatch.Groups[1].Value : "step-1.trx";

            if (!string.IsNullOrWhiteSpace(dir))
            {
                Directory.CreateDirectory(dir);
                File.WriteAllText(Path.Combine(dir, fileName), TrxXml);
            }
        }
    }
}
