using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;

namespace AgentBoard.Tests;

public sealed class TestReportParserAndProfilerRadarTests : IDisposable
{
    private readonly string _tempDir;

    public TestReportParserAndProfilerRadarTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), $"agentboard-profiler-{Guid.NewGuid():N}");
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
    public void TestReportParser_ParsesTrxJUnitAndGoTestJsonAccurately()
    {
        string trxXml = """
        <?xml version="1.0" encoding="utf-8"?>
        <TestRun xmlns="http://microsoft.com/schemas/VisualStudio/TeamTest/2010">
          <TestDefinitions>
            <UnitTest id="t1" name="SlowMethod">
              <TestMethod className="Demo.Tests.Physics.CollisionTests, Demo.Tests" name="SlowMethod" />
            </UnitTest>
            <UnitTest id="t2" name="FlakyMethod">
              <TestMethod className="Demo.Tests.Server.UdpTests, Demo.Tests" name="FlakyMethod" />
            </UnitTest>
          </TestDefinitions>
          <Results>
            <UnitTestResult testId="t1" testName="SlowMethod" duration="00:00:12.5000000" outcome="Passed" />
            <UnitTestResult testId="t2" testName="FlakyMethod" duration="00:00:03.2500000" outcome="Failed">
              <Output><ErrorInfo><Message>Timed out waiting for packet</Message></ErrorInfo></Output>
            </UnitTestResult>
          </Results>
        </TestRun>
        """;

        ParsedTestReport trx = TestReportParser.ParseTrxContent(trxXml);
        Assert.Equal("trx", trx.Format);
        Assert.Equal(2, trx.Cases.Count);
        Assert.Equal("Demo.Tests.Physics.CollisionTests", trx.Cases[0].SuiteKey);
        Assert.Equal(12_500, trx.Cases[0].DurationMs);
        Assert.Equal("Passed", trx.Cases[0].Outcome);
        Assert.Equal("Demo.Tests.Server.UdpTests", trx.Cases[1].SuiteKey);
        Assert.Equal(3_250, trx.Cases[1].DurationMs);
        Assert.Equal("Failed", trx.Cases[1].Outcome);
        Assert.Contains("Timed out", trx.Cases[1].ErrorSummary);

        string junitXml = """
        <testsuites>
          <testsuite name="pytest">
            <testcase classname="tests.auth.test_login" name="test_token_refresh" time="1.75" />
            <testcase classname="tests.auth.test_login" name="test_revoked" time="0.25"><skipped /></testcase>
          </testsuite>
        </testsuites>
        """;
        ParsedTestReport junit = TestReportParser.ParseJUnitContent(junitXml);
        Assert.Equal("junit", junit.Format);
        Assert.Equal(2, junit.Cases.Count);
        Assert.Equal(1_750, junit.Cases[0].DurationMs);
        Assert.Equal("Skipped", junit.Cases[1].Outcome);

        string goJson = string.Join("\n",
        [
            """{"Time":"2026-12-12T10:00:00Z","Action":"output","Package":"example.com/app/net","Test":"TestDial","Output":"dial timeout\n"}""",
            """{"Time":"2026-12-12T10:00:02Z","Action":"fail","Package":"example.com/app/net","Test":"TestDial","Elapsed":2.1}""",
            """{"Time":"2026-12-12T10:00:03Z","Action":"pass","Package":"example.com/app/core","Test":"TestAdd","Elapsed":0.5}"""
        ]);
        ParsedTestReport go = TestReportParser.ParseGoTestJson(goJson);
        Assert.Equal("go-json", go.Format);
        Assert.Equal(2, go.Cases.Count);
        Assert.Equal("Failed", go.Cases[0].Outcome);
        Assert.Equal(2_100, go.Cases[0].DurationMs);
        Assert.Contains("dial timeout", go.Cases[0].ErrorSummary);
        Assert.Equal("Passed", go.Cases[1].Outcome);
    }

    [Fact]
    public void TestReportCollector_InjectsBeforeDoubleDashOutsideWorktreeAndCleansUp()
    {
        string worktree = Path.Combine(_tempDir, "wt");
        string dataReports = Path.Combine(_tempDir, "data", "test-reports", "run-1");
        Directory.CreateDirectory(worktree);

        ExpandedVerifyStep argsStep = new()
        {
            DisplayCommand = "智能测试 [Core] dotnet test Core.csproj --no-build",
            Executable = "dotnet",
            Arguments = ["test", "Core.csproj", "--no-build", "--", "xUnit.MaxParallelThreads=6"]
        };

        PreparedReportStep prepArgs = TestReportCollector.PrepareStepForReportCollection(argsStep, dataReports, 0, enabled: true);
        Assert.NotNull(prepArgs.TempReportDir);
        Assert.StartsWith(Path.GetFullPath(dataReports), prepArgs.TempReportDir!, StringComparison.OrdinalIgnoreCase);
        Assert.False(prepArgs.TempReportDir!.StartsWith(Path.GetFullPath(worktree), StringComparison.OrdinalIgnoreCase));

        List<string> argList = prepArgs.EffectiveStep.Arguments!.ToList();
        int resultsDirIdx = argList.IndexOf("--results-directory");
        int doubleDashIdx = argList.IndexOf("--");
        Assert.True(resultsDirIdx >= 0 && resultsDirIdx < doubleDashIdx, "--logger/--results-directory 必须插入在 -- 之前");
        Assert.Equal(prepArgs.TempReportDir, argList[resultsDirIdx + 1]);

        ExpandedVerifyStep shellStep = new()
        {
            DisplayCommand = "dotnet test Core.csproj --no-build -- xUnit.MaxParallelThreads=4",
            ShellCommand = "dotnet test Core.csproj --no-build -- xUnit.MaxParallelThreads=4"
        };
        PreparedReportStep prepShell = TestReportCollector.PrepareStepForReportCollection(shellStep, dataReports, 1, enabled: true);
        Assert.Contains("--logger \"trx;LogFileName=step-2.trx\"", prepShell.EffectiveStep.ShellCommand);
        Assert.True(
            prepShell.EffectiveStep.ShellCommand!.IndexOf("--logger", StringComparison.Ordinal) <
            prepShell.EffectiveStep.ShellCommand!.IndexOf(" -- ", StringComparison.Ordinal));

        // 写一份 .trx 到外部目录，验证 CollectStepReport 读取后会自动清理临时报告目录，Worktree 保持空白。
        Directory.CreateDirectory(prepArgs.TempReportDir!);
        File.WriteAllText(Path.Combine(prepArgs.TempReportDir!, "step-1.trx"), """
        <TestRun><Results><UnitTestResult testId="1" testName="Ns.Cls.M" duration="00:00:01.0000000" outcome="Passed" /></Results></TestRun>
        """);
        ParsedTestReport? collected = TestReportCollector.CollectStepReport(prepArgs, standardOutput: null, worktree);
        Assert.NotNull(collected);
        Assert.Single(collected!.Cases);
        Assert.False(Directory.Exists(prepArgs.TempReportDir));
        Assert.Empty(Directory.EnumerateFileSystemEntries(worktree));
    }

    [Fact]
    public void TestProfilerService_DetectsBottlenecksRegressionsAndFlakyTransitionsWithSqlitePersistence()
    {
        string dbPath = Path.Combine(_tempDir, "profiler.db");
        SqliteTestQueueStateRepository repo = new(dbPath);
        repo.Initialize();
        TestProfilerService profiler = new(repo);

        // 第 1、2 轮建立正常基线 (~20s，FlakyCase 先 Passed)
        for (int r = 1; r <= 2; r++)
        {
            profiler.RecordRunResults(new TestRunProfileInput
            {
                RunId = $"run-{r}",
                TaskId = r,
                VerifyPreset = "default",
                TotalWallDurationMs = 20_000,
                DefaultAllocatedCores = 8,
                Steps =
                [
                    new TestRunStepResult
                    {
                        Command = "dotnet test App.csproj -c Release --no-build",
                        ExitCode = 0,
                        Succeeded = true,
                        DurationMs = 20_000,
                        AllocatedCores = 8,
                        CollectedReport = new ParsedTestReport
                        {
                            Format = "trx",
                            Cases =
                            [
                                new ParsedTestCaseResult { SuiteKey = "App.Tests.Fast", CaseName = "T1", DurationMs = 8_000, Outcome = "Passed" },
                                new ParsedTestCaseResult { SuiteKey = "App.Tests.Flaky", CaseName = "PortBind", DurationMs = 1_500, Outcome = "Passed" }
                            ]
                        }
                    }
                ]
            });
        }

        // 第 3 轮：未指定 -c Release，总耗时跳到 75s，步骤并行度仅 ~1.2x (16核下严重串行瓶颈)，且 Flaky 翻转 Failed，且单步占比>60%！
        TestRunProfileSummary prof3 = profiler.RecordRunResults(new TestRunProfileInput
        {
            RunId = "run-3",
            TaskId = 3,
            VerifyPreset = "default",
            TotalWallDurationMs = 75_000,
            DefaultAllocatedCores = 12,
            Steps =
            [
                new TestRunStepResult
                {
                    Command = "dotnet test Heavy.csproj --no-build",
                    ExitCode = 1,
                    Succeeded = false,
                    DurationMs = 62_000,
                    AllocatedCores = 12,
                    CollectedReport = new ParsedTestReport
                    {
                        Format = "trx",
                        Cases =
                        [
                            new ParsedTestCaseResult { SuiteKey = "App.Tests.Fast", CaseName = "T1", DurationMs = 60_000, Outcome = "Passed" },
                            new ParsedTestCaseResult { SuiteKey = "App.Tests.Flaky", CaseName = "PortBind", DurationMs = 2_000, Outcome = "Failed", ErrorSummary = "Address in use" }
                        ]
                    }
                },
                new TestRunStepResult
                {
                    Command = "dotnet test Light.csproj --no-build",
                    ExitCode = 0,
                    Succeeded = true,
                    DurationMs = 13_000,
                    AllocatedCores = 12,
                    CollectedReport = new ParsedTestReport
                    {
                        Format = "trx",
                        Cases =
                        [
                            new ParsedTestCaseResult { SuiteKey = "App.Tests.Light", CaseName = "L1", DurationMs = 12_000, Outcome = "Passed" }
                        ]
                    }
                }
            ]
        });

        Assert.Contains(prof3.Diagnostics, d => d.Code == "SHARD_IMBALANCE");
        Assert.Contains(prof3.Diagnostics, d => d.Code == "DEBUG_BUILD_SLOW_SUITE");
        Assert.Contains(prof3.Diagnostics, d => d.Code == "LOW_PARALLELISM_EFFICIENCY");
        Assert.Contains(prof3.Diagnostics, d => d.Code == "DURATION_REGRESSION");
        Assert.Contains(prof3.Diagnostics, d => d.Code == "FLAKY_TEST_DETECTED");

        // 重建服务从 SQLite 读取历史，确认持久化、历史中位数与 Flaky 计数完整保留。
        TestProfilerService reloaded = new(repo);
        IReadOnlyDictionary<string, long> medians = reloaded.GetHistoricalSuiteMedians();
        Assert.True(medians.ContainsKey("App.Tests.Fast"));
        TestProfilerRadarReport radar = reloaded.GetRepositoryRadar(10, 10);
        Assert.NotNull(radar.LatestProfile);
        Assert.Equal("run-3", radar.LatestProfile!.RunId);
        Assert.Single(radar.FlakyTests, f => f.SuiteKey == "App.Tests.Flaky" && f.FlakyTransitions == 1);
    }
}
